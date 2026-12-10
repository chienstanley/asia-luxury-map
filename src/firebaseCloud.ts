import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  OAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  collection,
  query,
  where,
  limit,
  getDoc,
  getDocs,
  getDocFromServer,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

// ── Blueprint Validation Constants (Synced with firebase-blueprint.json) ──
const UID_REGEX = /^[a-zA-Z0-9_-]{1,128}$/;
const STAY_DATE_REGEX = /^[0-9]{4}-[0-9]{2}$/;
const MAX_DISPLAY_NAME = 120;
const MAX_PHOTO_URL = 500;
const MIN_PROP_ID = 1;
const MAX_PROP_ID = 999999;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export interface StayEntry {
  rating: number;
  date: string;
}

export interface CloudUserInfo {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
}

export interface CloudSyncResult {
  stays: Record<string, StayEntry>;
  shortlist: number[];
  pinStyle: 'pushpin' | 'seal';
  mergedLocalCount: number;
}

export interface AsiaLuxuryCloudBridge {
  ready: boolean;
  getUser: () => CloudUserInfo | null;
  signInWithGoogle: () => Promise<CloudUserInfo>;
  signInWithApple: () => Promise<CloudUserInfo>;
  signOutUser: () => Promise<void>;
  syncAfterSignIn: (
    localStays: Record<string, StayEntry>,
    localShortlist: number[],
    localPinStyle: 'pushpin' | 'seal'
  ) => Promise<CloudSyncResult>;
  createStay: (propertyId: number, rating: number, stayDate: string) => Promise<void>;
  updateStayRating: (propertyId: number, rating: number) => Promise<void>;
  deleteStay: (propertyId: number) => Promise<void>;
  addShortlistItem: (propertyId: number) => Promise<void>;
  removeShortlistItem: (propertyId: number) => Promise<void>;
  updatePinStyle: (pinStyle: 'pushpin' | 'seal') => Promise<void>;
  onAuthChange: (cb: (user: CloudUserInfo | null, isReady: boolean) => void) => void;
}

declare global {
  interface Window {
    AsiaLuxuryCloud?: AsiaLuxuryCloudBridge;
  }
}

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });
const appleProvider = new OAuthProvider('apple.com');
appleProvider.addScope('email');
appleProvider.addScope('name');

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

if (typeof window !== 'undefined') {
  testConnection();
}

// ── Defensive Payload Sanitizers ────────────────────────────
function sanitizeUid(uid: string): string {
  if (!UID_REGEX.test(uid)) {
    throw new Error('Invalid user UID format.');
  }
  return uid;
}

function sanitizeDisplayName(name: string | null | undefined): string {
  return String(name || '').trim().slice(0, MAX_DISPLAY_NAME);
}

function sanitizePhotoURL(url: string | null | undefined): string {
  return String(url || '').trim().slice(0, MAX_PHOTO_URL);
}

function sanitizePinStyle(style: string | null | undefined): 'pushpin' | 'seal' {
  return style === 'seal' ? 'seal' : 'pushpin';
}

function sanitizePropertyId(id: number | string): number {
  const parsed = typeof id === 'number' ? Math.trunc(id) : parseInt(String(id), 10);
  if (!Number.isInteger(parsed) || parsed < MIN_PROP_ID || parsed > MAX_PROP_ID) {
    throw new Error('Invalid property ID: ' + String(id));
  }
  return parsed;
}

function sanitizeRating(rating: number | undefined): number {
  const parsed = Math.trunc(Number(rating) || 0);
  if (parsed < 0) return 0;
  if (parsed > 5) return 5;
  return parsed;
}

function sanitizeStayDate(dateStr: string | undefined): string {
  const candidate = String(dateStr || '').trim().slice(0, 7);
  if (STAY_DATE_REGEX.test(candidate)) return candidate;
  return new Date().toISOString().slice(0, 7);
}

function toCloudUserInfo(user: User | null): CloudUserInfo | null {
  if (!user) return null;
  return {
    uid: user.uid,
    displayName: sanitizeDisplayName(user.displayName || user.email || 'Traveler'),
    email: user.email || '',
    photoURL: sanitizePhotoURL(user.photoURL),
  };
}

let currentUser: User | null = null;
let authReady = false;
let profileReadyPromise: Promise<void> | null = null;
const authListeners: Array<(user: CloudUserInfo | null, isReady: boolean) => void> = [];

function requireVerifiedUid(): string {
  if (!currentUser || !currentUser.uid) {
    throw new Error('Not signed in.');
  }
  return sanitizeUid(currentUser.uid);
}

async function ensureProfileReady(fallbackPinStyle: 'pushpin' | 'seal' = 'pushpin'): Promise<'pushpin' | 'seal'> {
  const uid = requireVerifiedUid();
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);
  const displayName = sanitizeDisplayName(currentUser?.displayName || currentUser?.email || 'Traveler');
  const photoURL = sanitizePhotoURL(currentUser?.photoURL);

  let snap;
  try {
    snap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  if (!snap.exists()) {
    const pinStyle = sanitizePinStyle(fallbackPinStyle);
    try {
      await setDoc(userRef, {
        uid,
        displayName,
        photoURL,
        pinStyle,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, userPath);
    }
    return pinStyle;
  }

  const data = snap.data();
  const existingPinStyle = sanitizePinStyle(data?.pinStyle);
  if (data?.displayName !== displayName || data?.photoURL !== photoURL) {
    try {
      await updateDoc(userRef, {
        displayName,
        photoURL,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, userPath);
    }
  }
  return existingPinStyle;
}

async function syncAfterSignIn(
  localStays: Record<string, StayEntry>,
  localShortlist: number[],
  localPinStyle: 'pushpin' | 'seal'
): Promise<CloudSyncResult> {
  const uid = requireVerifiedUid();

  const readyTask = ensureProfileReady(localPinStyle);
  profileReadyPromise = readyTask.then(() => undefined);
  const resolvedPinStyle = await readyTask;

  const staysPath = `users/${uid}/stays`;
  const shortlistPath = `users/${uid}/shortlist`;

  let staysSnap;
  try {
    const staysQuery = query(collection(db, staysPath), where('uid', '==', uid), limit(500));
    staysSnap = await getDocs(staysQuery);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, staysPath);
  }

  let shortlistSnap;
  try {
    const shortlistQuery = query(collection(db, shortlistPath), where('uid', '==', uid), limit(500));
    shortlistSnap = await getDocs(shortlistQuery);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, shortlistPath);
  }

  const cloudStays: Record<string, StayEntry> = {};
  staysSnap.forEach((d) => {
    const data = d.data();
    if (typeof data.propertyId === 'number') {
      cloudStays[String(data.propertyId)] = {
        rating: sanitizeRating(data.rating),
        date: sanitizeStayDate(data.stayDate),
      };
    }
  });

  const cloudShortlistSet = new Set<number>();
  shortlistSnap.forEach((d) => {
    const data = d.data();
    if (typeof data.propertyId === 'number') {
      cloudShortlistSet.add(data.propertyId);
    }
  });

  // Merge any local-only guest stays or shortlist items into Firestore in batches
  let mergedLocalCount = 0;

  type BatchOp =
    | { kind: 'stay'; propertyId: number; rating: number; stayDate: string }
    | { kind: 'shortlist'; propertyId: number };

  const ops: BatchOp[] = [];

  if (localStays && typeof localStays === 'object') {
    for (const rawId of Object.keys(localStays)) {
      try {
        const propertyId = sanitizePropertyId(rawId);
        const key = String(propertyId);
        if (!cloudStays[key]) {
          const entry = localStays[rawId];
          const rating = sanitizeRating(entry?.rating);
          const stayDate = sanitizeStayDate(entry?.date);
          cloudStays[key] = { rating, date: stayDate };
          ops.push({ kind: 'stay', propertyId, rating, stayDate });
          mergedLocalCount++;
        }
      } catch {
        // Skip invalid local IDs cleanly
      }
    }
  }

  if (Array.isArray(localShortlist)) {
    for (const rawId of localShortlist) {
      try {
        const propertyId = sanitizePropertyId(rawId);
        if (!cloudShortlistSet.has(propertyId)) {
          cloudShortlistSet.add(propertyId);
          ops.push({ kind: 'shortlist', propertyId });
          mergedLocalCount++;
        }
      } catch {
        // Skip invalid local IDs cleanly
      }
    }
  }

  const BATCH_LIMIT = 400;
  for (let i = 0; i < ops.length; i += BATCH_LIMIT) {
    const chunk = ops.slice(i, i + BATCH_LIMIT);
    const batch = writeBatch(db);
    for (const op of chunk) {
      if (op.kind === 'stay') {
        const ref = doc(db, staysPath, String(op.propertyId));
        batch.set(ref, {
          uid,
          propertyId: op.propertyId,
          rating: op.rating,
          stayDate: op.stayDate,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else {
        const ref = doc(db, shortlistPath, String(op.propertyId));
        batch.set(ref, {
          uid,
          propertyId: op.propertyId,
          createdAt: serverTimestamp(),
        });
      }
    }
    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${uid}`);
    }
  }

  return {
    stays: cloudStays,
    shortlist: Array.from(cloudShortlistSet),
    pinStyle: resolvedPinStyle,
    mergedLocalCount,
  };
}

async function createStay(propertyId: number, rating: number, stayDate: string): Promise<void> {
  const uid = requireVerifiedUid();
  if (profileReadyPromise) await profileReadyPromise;
  const propId = sanitizePropertyId(propertyId);
  const path = `users/${uid}/stays/${propId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'stays', String(propId)), {
      uid,
      propertyId: propId,
      rating: sanitizeRating(rating),
      stayDate: sanitizeStayDate(stayDate),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

async function updateStayRating(propertyId: number, rating: number): Promise<void> {
  const uid = requireVerifiedUid();
  if (profileReadyPromise) await profileReadyPromise;
  const propId = sanitizePropertyId(propertyId);
  const path = `users/${uid}/stays/${propId}`;
  try {
    await updateDoc(doc(db, 'users', uid, 'stays', String(propId)), {
      rating: sanitizeRating(rating),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

async function deleteStay(propertyId: number): Promise<void> {
  const uid = requireVerifiedUid();
  if (profileReadyPromise) await profileReadyPromise;
  const propId = sanitizePropertyId(propertyId);
  const path = `users/${uid}/stays/${propId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'stays', String(propId)));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

async function addShortlistItem(propertyId: number): Promise<void> {
  const uid = requireVerifiedUid();
  if (profileReadyPromise) await profileReadyPromise;
  const propId = sanitizePropertyId(propertyId);
  const path = `users/${uid}/shortlist/${propId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'shortlist', String(propId)), {
      uid,
      propertyId: propId,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

async function removeShortlistItem(propertyId: number): Promise<void> {
  const uid = requireVerifiedUid();
  if (profileReadyPromise) await profileReadyPromise;
  const propId = sanitizePropertyId(propertyId);
  const path = `users/${uid}/shortlist/${propId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'shortlist', String(propId)));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

async function updatePinStyle(pinStyle: 'pushpin' | 'seal'): Promise<void> {
  const uid = requireVerifiedUid();
  if (profileReadyPromise) await profileReadyPromise;
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      pinStyle: sanitizePinStyle(pinStyle),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

async function signInWithGoogle(): Promise<CloudUserInfo> {
  const result = await signInWithPopup(auth, googleProvider);
  currentUser = result.user;
  const info = toCloudUserInfo(result.user);
  if (!info) throw new Error('Sign-in did not return a user.');
  return info;
}

async function signInWithApple(): Promise<CloudUserInfo> {
  const result = await signInWithPopup(auth, appleProvider);
  currentUser = result.user;
  const info = toCloudUserInfo(result.user);
  if (!info) throw new Error('Sign-in did not return a user.');
  return info;
}

async function signOutUser(): Promise<void> {
  profileReadyPromise = null;
  await signOut(auth);
  currentUser = null;
}

onAuthStateChanged(auth, (user) => {
  currentUser = user;
  authReady = true;
  if (!user) {
    profileReadyPromise = null;
  }
  const info = toCloudUserInfo(user);
  authListeners.forEach((cb) => {
    try {
      cb(info, authReady);
    } catch (e) {
      console.error('Auth listener error:', e);
    }
  });
});

const bridge: AsiaLuxuryCloudBridge = {
  get ready() {
    return authReady;
  },
  getUser: () => toCloudUserInfo(currentUser),
  signInWithGoogle,
  signInWithApple,
  signOutUser,
  syncAfterSignIn,
  createStay,
  updateStayRating,
  deleteStay,
  addShortlistItem,
  removeShortlistItem,
  updatePinStyle,
  onAuthChange: (cb) => {
    authListeners.push(cb);
    if (authReady) {
      cb(toCloudUserInfo(currentUser), true);
    }
  },
};

if (typeof window !== 'undefined') {
  window.AsiaLuxuryCloud = bridge;
  window.dispatchEvent(new CustomEvent('asia-luxury-cloud-ready'));
}
