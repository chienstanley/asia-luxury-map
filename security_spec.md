# Security Specification — Asia Luxury Map Firestore Rules

## 1. Data Invariants
1. **Strict Ownership**: Every document under `/users/{userId}`, `/users/{userId}/stays/{propertyId}`, and `/users/{userId}/shortlist/{propertyId}` belongs exclusively to `request.auth.uid == userId`. No cross-user reads, writes, or directory listings are permitted.
2. **Verified Identity**: All authenticated reads and writes require `request.auth != null && request.auth.token.email_verified == true`.
3. **Master Gate (Relational Sync)**: Subcollection records (`stays`, `shortlist`) may only be created, read, updated, or deleted when the parent `/users/{userId}` document exists (or is created in the same atomic batch via `existsAfter` on `create`).
4. **Validation Blueprints & Anti-Update-Gap**: Every `create` and `update` calls a standalone `isValid*` helper enforcing exact keys (`hasAll` + `hasOnly`), strict types, size bounds on every string, numeric ranges (`rating` integer `0..5`, `propertyId` integer `1..999999`), regex guards (`stayDate` `^[0-9]{4}-[0-9]{2}$`), and immutable fields (`uid`, `propertyId`, `createdAt`).
5. **Temporal Integrity**: `createdAt == request.time` on create; `updatedAt == request.time` and `createdAt == existing().createdAt` on update.
6. **Path Variable Hardening**: Document IDs (`userId`, `propertyId`) are validated with strict regex and length limits on single-document operations (`get`, `create`, `update`, `delete`), and `string(data.propertyId) == propertyId` prevents mismatched IDs.
7. **Secure List Queries**: `allow list` on `stays` and `shortlist` explicitly evaluates `resource.data.uid == request.auth.uid` in addition to parent path ownership; `allow list` on `/users` is denied (`false`).

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Return `PERMISSION_DENIED`)
1. **Unauthenticated Read**: `GET /users/alice/stays/101` with `auth == null`.
2. **Unverified Email Write**: `CREATE /users/alice` with `auth.uid == 'alice'`, `email_verified == false`.
3. **Cross-User Read (PII/Private Data Leak)**: `GET /users/alice` or `GET /users/alice/stays/101` by `auth.uid == 'bob'`.
4. **Identity Spoofing on Create**: `CREATE /users/alice/stays/101` by `auth.uid == 'alice'` with `{ uid: 'bob', propertyId: 101, ... }`.
5. **Shadow / Ghost Field Injection**: `CREATE /users/alice` with valid fields plus `{ isAdmin: true }` or `{ role: 'admin' }`.
6. **Orphaned Subcollection Write**: `CREATE /users/alice/stays/101` when `/users/alice` does not exist and is not created in the same batch.
7. **Out-of-Range Rating Poisoning**: `UPDATE /users/alice/stays/101` with `{ rating: 99, updatedAt: request.time }` or `{ rating: 4.5 }` or `{ rating: '5' }`.
8. **Immutable Field Tampering**: `UPDATE /users/alice/stays/101` changing `createdAt`, `uid`, or `propertyId`.
9. **Client-Spoofed Timestamp**: `CREATE /users/alice/shortlist/42` with `createdAt` set to a client-chosen past timestamp instead of `request.time`.
10. **Denial-of-Wallet Oversized String / Path ID Poisoning**: `CREATE /users/alice` with 2,000-character `displayName` or `CREATE /users/alice/stays/invalid$id_1500chars`.
11. **Property ID Mismatch**: `CREATE /users/alice/stays/101` with `{ propertyId: 202 }`.
12. **User Directory Scraping / Unscoped List**: `LIST /users` by any signed-in user, or `LIST /users/alice/stays` by `bob`.
