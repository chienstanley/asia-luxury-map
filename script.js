// ═══════════════════════════════════════════════════════════
//  LANGUAGE DETECTION & I18N
// ═══════════════════════════════════════════════════════════
var LANG = localStorage.getItem('asia-luxury-lang') || (function() {
  var lang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
  if (lang.indexOf('zh') === 0 && (lang.indexOf('tw') > -1 || lang.indexOf('hk') > -1 || lang.indexOf('hant') > -1)) {
    return 'zh-TW';
  }
  return 'en';
})();

var i18n = {
  'en': {
    appTitle: 'Asia Luxury Map',
    appSubtitle: 'Hotels · Ryokans · Michelin Keys · FHR · Chase Edit',
    tabExplore: 'Explore',
    tabShortlist: 'Shortlist',
    tabStays: 'Stays',
    searchPlaceholder: 'Search hotels, ryokans, cities...',
    filterCountry: 'Country',
    filterRegion: 'Region / City',
    filterType: 'Property Type',
    filterProgram: 'Prestige & Card Programs',
    filterChain: 'Hotel Loyalty Chain',
    showing: 'Showing',
    properties: 'properties',
    resetFilters: 'Reset',
    shortlistEmpty: 'No saved properties yet.<br>Tap the heart on any hotel to build your trip shortlist.',
    staysEmpty: 'No stays recorded yet.<br>Open any hotel and tap "Been There" to start tracking your travels.',
    exportCSV: 'Export CSV',
    exportJSON: 'Export JSON',
    beenThere: 'Been There',
    beenThereDone: 'Been There \u2713',
    saveToTrip: 'Save to Trip',
    saved: 'Saved \u2713',
    website: 'Website',
    maps: 'Maps',
    viewDetails: 'View Details \u2192',
    yourRating: 'Your Rating:',
    listButton: 'List',
    propertyList: 'Property List',
    activeFilters: 'Active Filters:',
    clearAll: 'Clear All',
    sortName: 'Sort: Name',
    sortCountry: 'Sort: Country',
    sortMichelin: 'Sort: Michelin Keys',
    sortCity: 'Sort: City',
    sortNewest: 'Sort: Newest',
    sortOldest: 'Sort: Oldest',
    sortMyRating: 'Sort: My Rating',
    propertiesInView: 'properties in view',
    privateOnsen: 'Private Onsen',
    quickOnsen: 'Onsen',
    quickStayed: 'Stayed',
    quick3Keys: '3 Keys',
    quick2Keys: '2 Keys',
    quick1Key: '1 Key',
    quickFHR: 'Amex FHR',
    quickEdit: 'Chase Edit',
    opened: 'Opened',
    newLabel: 'New',
    historicLabel: 'Historic',
    yearsLabel: 'yr',
    hotel: 'Hotel',
    ryokan: 'Ryokan',
    resort: 'Resort',
    staysAcross: 'stays across',
    countryLabel: 'country',
    countriesLabel: 'countries',
    averageRating: 'Average rating:',
    removedShortlist: 'Removed from shortlist',
    savedShortlist: 'Saved to your shortlist!',
    markedVisited: 'Marked as visited! Tap stars below to rate (optional).',
    removedStays: 'Removed from your stays',
    exportedAs: 'Shortlist exported as',
    staysExported: 'Stays exported as',
    noMatch: 'No properties match your filters or current map view.<br>Try zooming out or adjusting filters.',
    legendTitle: 'Pin Legend',
    legendVisited: 'Been There (Stayed)',
    legendMichelin: 'Michelin Key',
    legendFHR: 'Amex FHR',
    legendEdit: 'Chase The Edit',
    legendMulti: 'Multi-Program',
    legendOther: 'Other Luxury',
    michelinKeySingular: 'Michelin Key',
    michelinKeyPlural: 'Michelin Keys',
    otherLuxury: 'Other Luxury',
    independent: 'Independent / Boutique',
    passportKicker: 'Asia Luxury Passport',
    showMyPins: 'Show My Pins on Map',
    showAllPins: 'Show All Hotels',
    nextRankPrefix: 'Next rank:',
    moreStays: 'more',
    maxRankReached: 'Highest collector rank unlocked',
    keysStayed: 'Michelin Keys',
    newCountryPrefix: 'New country unlocked:',
    stayedCountSuffix: 'pinned',
    optionalRatingHint: 'Optional \u2014 tap stars to rate',
    unratedLabel: 'Not rated',
    pinStyleLabel: 'Visited Pin Style',
    pinStylePushpin: 'Pushpin',
    pinStyleSeal: 'Check Seal'
  },
  'zh-TW': {
    appTitle: '\u4e9e\u6d32\u9802\u7d1a\u9152\u5e97\u5730\u5716',
    appSubtitle: '\u9152\u5e97\u8207\u5ea6\u5047\u6751 \u00B7 \u7c73\u5176\u6797\u9470\u5319 \u00B7 Amex FHR \u00B7 Chase Edit',
    tabExplore: '\u63a2\u7d22',
    tabShortlist: '\u6e05\u55ae',
    tabStays: '\u4f4f\u5bbf\u7d00\u9304',
    searchPlaceholder: '\u641c\u5c0b\u9152\u5e97\u3001\u65e5\u5f0f\u65c5\u9928\u3001\u57ce\u5e02...',
    filterCountry: '\u570b\u5bb6 / \u5730\u5340',
    filterRegion: '\u5340\u57df / \u57ce\u5e02',
    filterType: '\u7269\u696d\u985e\u578b',
    filterProgram: '\u5c0a\u69ae\u79ae\u9047\u8207\u4fe1\u7528\u5361\u8a08\u756b',
    filterChain: '\u9152\u5e97\u96c6\u5718\u6703\u54e1',
    showing: '\u986f\u793a',
    properties: '\u9593\u7269\u696d',
    resetFilters: '\u91cd\u8a2d',
    shortlistEmpty: '\u5c1a\u672a\u5132\u5b58\u4efb\u4f55\u7269\u696d\u3002<br>\u9ede\u64ca\u4efb\u4f55\u9152\u5e97\u7684\u611b\u5fc3\u5716\u793a\u52a0\u5165\u65c5\u884c\u6e05\u55ae\u3002',
    staysEmpty: '\u5c1a\u672a\u8a18\u9304\u4efb\u4f55\u4f4f\u5bbf\u3002<br>\u958b\u555f\u9152\u5e97\u4e26\u9ede\u64ca\u300c\u53bb\u904e\u300d\u958b\u59cb\u8ffd\u8e64\u60a8\u7684\u65c5\u7a0b\u3002',
    exportCSV: '\u532f\u51fa CSV',
    exportJSON: '\u532f\u51fa JSON',
    beenThere: '\u53bb\u904e',
    beenThereDone: '\u53bb\u904e \u2713',
    saveToTrip: '\u52a0\u5165\u6e05\u55ae',
    saved: '\u5df2\u5132\u5b58 \u2713',
    website: '\u5b98\u7db2',
    maps: 'Google \u5730\u5716',
    viewDetails: '\u67e5\u770b\u8a73\u60c5 \u2192',
    yourRating: '\u60a8\u7684\u8a55\u5206\uff1a',
    listButton: '\u6e05\u55ae',
    propertyList: '\u7269\u696d\u6e05\u55ae',
    activeFilters: '\u5df2\u555f\u7528\u7be9\u9078\uff1a',
    clearAll: '\u5168\u90e8\u6e05\u9664',
    sortName: '\u6392\u5e8f\uff1a\u540d\u7a31',
    sortCountry: '\u6392\u5e8f\uff1a\u570b\u5bb6',
    sortMichelin: '\u6392\u5e8f\uff1a\u7c73\u5176\u6797\u9470\u5319',
    sortCity: '\u6392\u5e8f\uff1a\u57ce\u5e02',
    sortNewest: '\u6392\u5e8f\uff1a\u6700\u65b0',
    sortOldest: '\u6392\u5e8f\uff1a\u6700\u820a',
    sortMyRating: '\u6392\u5e8f\uff1a\u6211\u7684\u8a55\u5206',
    propertiesInView: '\u9593\u7269\u696d\u5728\u756b\u9762\u4e2d',
    privateOnsen: '\u79c1\u4eba\u6eab\u6cc9',
    quickOnsen: '\u79c1\u4eba\u6eab\u6cc9',
    quickStayed: '\u53bb\u904e',
    quick3Keys: '3 \u628a\u9470\u5319',
    quick2Keys: '2 \u628a\u9470\u5319',
    quick1Key: '1 \u628a\u9470\u5319',
    quickFHR: 'Amex FHR',
    quickEdit: 'Chase Edit',
    opened: '\u958b\u5e55\u65bc',
    newLabel: '\u65b0\u958b\u5e55',
    historicLabel: '\u7d93\u5178\u540d\u5bbf',
    yearsLabel: '\u5e74',
    hotel: '\u9152\u5e97',
    ryokan: '\u65e5\u5f0f\u65c5\u9928',
    resort: '\u5ea6\u5047\u6751',
    staysAcross: '\u6b21\u4f4f\u5bbf\u904d\u53ca',
    countryLabel: '\u500b\u570b\u5bb6',
    countriesLabel: '\u500b\u570b\u5bb6',
    averageRating: '\u5e73\u5747\u8a55\u5206\uff1a',
    removedShortlist: '\u5df2\u5f9e\u6e05\u55ae\u4e2d\u79fb\u9664',
    savedShortlist: '\u5df2\u5132\u5b58\u5230\u60a8\u7684\u6e05\u55ae\uff01',
    markedVisited: '\u5df2\u6a19\u8a18\u70ba\u53bb\u904e\uff01\u8a55\u5206\u70ba\u9078\u586b\u3002',
    removedStays: '\u5df2\u5f9e\u4f4f\u5bbf\u7d00\u9304\u4e2d\u79fb\u9664',
    exportedAs: '\u6e05\u55ae\u5df2\u532f\u51fa\u70ba',
    staysExported: '\u4f4f\u5bbf\u7d00\u9304\u5df2\u532f\u51fa\u70ba',
    noMatch: '\u6c92\u6709\u7269\u696d\u7b26\u5408\u7be9\u9078\u6216\u7576\u524d\u5730\u5716\u7bc4\u570d\u3002<br>\u8acb\u5617\u8a66\u7e2e\u5c0f\u5730\u5716\u6216\u8abf\u6574\u7be9\u9078\u3002',
    legendTitle: '\u5716\u4f8b',
    legendVisited: '\u53bb\u904e\uff08\u5df2\u5165\u4f4f\uff09',
    legendMichelin: '\u7c73\u5176\u6797\u9470\u5319',
    legendFHR: 'Amex FHR',
    legendEdit: 'Chase The Edit',
    legendMulti: '\u591a\u9805\u79ae\u9047',
    legendOther: '\u5176\u4ed6\u9802\u7d1a\u9152\u5e97',
    michelinKeySingular: '\u628a\u7c73\u5176\u6797\u9470\u5319',
    michelinKeyPlural: '\u628a\u7c73\u5176\u6797\u9470\u5319',
    otherLuxury: '\u5176\u4ed6\u9802\u7d1a\u9152\u5e97',
    independent: '\u7368\u7acb / \u7cbe\u54c1\u9152\u5e97',
    passportKicker: '\u4e9e\u6d32\u5962\u83ef\u65c5\u5bbf\u8b77\u7167',
    showMyPins: '\u5728\u5730\u5716\u986f\u793a\u6211\u7684\u8db3\u8de1',
    showAllPins: '\u986f\u793a\u5168\u90e8\u9152\u5e97',
    nextRankPrefix: '\u4e0b\u4e00\u7b49\u7d1a\uff1a',
    moreStays: '\u9593\u9054\u6210',
    maxRankReached: '\u5df2\u89e3\u9396\u6700\u9ad8\u6536\u85cf\u5bb6\u7b49\u7d1a',
    keysStayed: '\u7c73\u5176\u6797\u9470\u5319',
    newCountryPrefix: '\u89e3\u9396\u65b0\u570b\u5bb6\uff1a',
    stayedCountSuffix: '\u9593\u5df2\u6536\u96c6',
    optionalRatingHint: '\u9078\u586b\uff1a\u9ede\u64ca\u661f\u661f\u8a55\u5206',
    unratedLabel: '\u672a\u8a55\u5206',
    pinStyleLabel: '\u53bb\u904e\u5716\u91dd\u6a23\u5f0f',
    pinStylePushpin: '\u5716\u91dd',
    pinStyleSeal: '\u5370\u7ae0'
  }
};

function getT() { return i18n[LANG] || i18n['en']; }
// ── Bilingual Property Helpers (EN / zh-TW) ──────────────
var COUNTRY_ZH = {
  'Japan': '\u65e5\u672c', 'Thailand': '\u6cf0\u570b', 'Singapore': '\u65b0\u52a0\u5761',
  'South Korea': '\u97d3\u570b', 'Indonesia': '\u5370\u5c3c', 'Malaysia': '\u99ac\u4f86\u897f\u4e9e',
  'Taiwan': '\u53f0\u7063', 'Vietnam': '\u8d8a\u5357', 'Philippines': '\u83f2\u5f8b\u8cd3',
  'Cambodia': '\u67ec\u57d4\u5be8', 'Laos': '\u5bee\u570b', 'Bhutan': '\u4e0d\u4e39'
};
var REGION_ZH = {
  'japan-tokyo': '\u6771\u4eac', 'japan-kyoto': '\u4eac\u90fd', 'japan-osaka': '\u5927\u962a',
  'japan-hakone': '\u7bb1\u6839\u8207\u5bcc\u58eb\u5c71', 'japan-hokkaido': '\u5317\u6d77\u9053',
  'japan-okinawa': '\u6c96\u7e69', 'japan-kyushu': '\u4e5d\u5dde', 'japan-other': '\u65e5\u672c\u5176\u4ed6',
  'korea-seoul': '\u9996\u723e', 'korea-busan': '\u91dc\u5c71', 'korea-jeju': '\u6fdf\u5dde',
  'korea-other': '\u97d3\u570b\u5176\u4ed6', 'singapore': '\u65b0\u52a0\u5761',
  'thailand-bangkok': '\u66fc\u8c37', 'thailand-phuket': '\u666e\u5409\u5cf6',
  'thailand-chiangmai': '\u6e05\u9081', 'thailand-samui': '\u8607\u6885\u5cf6',
  'thailand-krabi': '\u7532\u7c73', 'thailand-phangnga': '\u6500\u7259\u7063',
  'thailand-huahin': '\u83ef\u6b23', 'thailand-chiangrai': '\u6e05\u840a',
  'thailand-other': '\u6cf0\u570b\u5176\u4ed6', 'indonesia-bali': '\u5cc7\u91cc\u5cf6',
  'indonesia-jakarta': '\u96c5\u52a0\u9054', 'indonesia-jogja': '\u65e5\u60f9',
  'indonesia-sumbawa': '\u677e\u5df4\u54c7\u5cf6', 'vietnam-hcmc': '\u80e1\u5fd7\u660e\u5e02',
  'vietnam-hanoi': '\u6cb3\u5167', 'vietnam-danang': '\u5cf4\u6e2f', 'vietnam-hoian': '\u6703\u5b89',
  'vietnam-ninavan': '\u5be7\u51e1\u7063', 'vietnam-condao': '\u5d11\u5d19\u5cf6',
  'vietnam-baria': '\u5ddd\u5d11 / \u982d\u9813', 'malaysia-kuala-lumpur': '\u5409\u9686\u5761',
  'malaysia-langkawi': '\u862d\u5361\u5a01', 'malaysia-penang': '\u6ab3\u57ce',
  'malaysia-johor': '\u8fea\u6c99\u9b6f\u6d77\u5cb8', 'philippines-manila': '\u99ac\u5c3c\u62c9',
  'philippines-cebu': '\u5bbf\u9727', 'philippines-elnido': '\u611b\u59ae\u5cf6',
  'philippines-sipalay': '\u897f\u5e15\u840a', 'taipei': '\u53f0\u7063 / \u53f0\u5317',
  'cambodia-phnompenh': '\u91d1\u908a', 'cambodia-siemreap': '\u66b9\u7c92',
  'cambodia-krabey': '\u514b\u62c9\u8c9d\u5cf6', 'laos-luangprabang': '\u7405\u52c3\u62c9\u90a6',
  'bhutan': '\u4e0d\u4e39'
};
function getPropName(p) {
  if (LANG === 'zh-TW' && p.nameZh) {
    var zh = p.nameZh.trim();
    var en = (p.name || '').trim();
    if (!en || zh.toLowerCase() === en.toLowerCase()) return zh;
    if (zh.toLowerCase().indexOf(en.toLowerCase()) !== -1 || /\([A-Za-z0-9]/.test(zh)) return zh;
    return zh + ' (' + en + ')';
  }
  return p.name;
}
function getPropCity(p) { return (LANG === 'zh-TW' && p.cityZh) ? p.cityZh : p.city; }
function getPropCountry(p) { return (LANG === 'zh-TW' && (p.countryZh || COUNTRY_ZH[p.country])) ? (p.countryZh || COUNTRY_ZH[p.country]) : p.country; }
function getPropHighlight(p) { return (LANG === 'zh-TW' && p.highlightZh) ? p.highlightZh : p.highlight; }


function toggleLanguage() {
  LANG = LANG === 'en' ? 'zh-TW' : 'en';
  localStorage.setItem('asia-luxury-lang', LANG);
  applyLanguage();
  renderFilters();
  applyFilters();
  renderShortlist();
  renderStays();
  if (state.currentProperty && document.getElementById('detail-panel').classList.contains('open')) {
    openDetail(state.currentProperty.id, true);
  }
  if (document.getElementById('list-overlay').classList.contains('open')) renderListOverlay();
}

// ═══════════════════════════════════════════════════════════
//  APP STATE
// ═══════════════════════════════════════════════════════════
var state = {
  filters: {
    country: new Set(),
    region: new Set(),
    type: new Set(),
    program: new Set(),
    chain: new Set(),
    onsenOnly: false,
    stayedOnly: false,
    travelMonth: 0,
    primeMonthOnly: false
  },
  sectionOpen: {
    country: true,
    region: false,
    type: false,
    program: true,
    chain: false
  },
  searchQuery: '',
  shortlist: JSON.parse(localStorage.getItem('asia-luxury-shortlist') || '[]'),
  stays: JSON.parse(localStorage.getItem('asia-luxury-stays') || '{}'),
  pinStyle: localStorage.getItem('asia-luxury-pin-style') || 'pushpin',
  markers: {},
  currentProperty: null
};

// ═══════════════════════════════════════════════════════════
//  MAP SETUP (CartoDB Voyager — clean editorial cartography)
// ═══════════════════════════════════════════════════════════
var map = L.map('map', {
  center: [16.0, 114.0],
  zoom: 4,
  minZoom: 3,
  maxZoom: 16,
  maxBounds: [[-85, -180], [85, 180]],
  maxBoundsViscosity: 0.8,
  zoomControl: false,
  tap: true,
  bounceAtZoomLimits: false
});

var currentBaseLayers = [];
var savedMapStyle = localStorage.getItem('asia-luxury-map-style-v2') || 'street';

function setMapStyle(styleKey) {
  currentBaseLayers.forEach(function(lyr) {
    if (map.hasLayer(lyr)) map.removeLayer(lyr);
  });
  currentBaseLayers = [];

  var vectorStyles = {
    liberty: 'https://tiles.openfreemap.org/styles/liberty',
    bright: 'https://tiles.openfreemap.org/styles/bright',
    positron: 'https://tiles.openfreemap.org/styles/positron',
    fiord: 'https://tiles.openfreemap.org/styles/fiord'
  };

  if (vectorStyles[styleKey] && typeof L.maplibreGL === 'function') {
    try {
      var glLayer = L.maplibreGL({
        style: vectorStyles[styleKey],
        attribution: '&copy; <a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank">OSM</a>'
      }).addTo(map);
      currentBaseLayers.push(glLayer);
      localStorage.setItem('asia-luxury-map-style-v2', styleKey);
      return;
    } catch (err) {
      styleKey = 'street';
    }
  }

  if (styleKey === 'satellite') {
    var sat = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri &mdash; World Imagery',
      maxZoom: 18
    }).addTo(map);
    var labels = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 18,
      pane: 'overlayPane'
    }).addTo(map);
    currentBaseLayers.push(sat, labels);
  } else {
    var esriStreet = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri',
      maxZoom: 18
    }).addTo(map);
    currentBaseLayers.push(esriStreet);
  }
  localStorage.setItem('asia-luxury-map-style-v2', styleKey);
}

setMapStyle(savedMapStyle);
var styleSelectEl = document.getElementById('map-style-select');
if (styleSelectEl) {
  styleSelectEl.value = savedMapStyle;
  styleSelectEl.addEventListener('change', function(e) {
    setMapStyle(e.target.value);
  });
}

L.control.zoom({ position: 'topright' }).addTo(map);

var markerClusterGroup = L.markerClusterGroup({
  maxClusterRadius: 58,
  disableClusteringAtZoom: 13,
  spiderfyOnMaxZoom: true,
  showCoverageOnHover: false,
  iconCreateFunction: function(cluster) {
    var count = cluster.getChildCount();
    var visitedCount = 0;
    cluster.getAllChildMarkers().forEach(function(m) {
      if (m && m.propertyId && state.stays[m.propertyId]) visitedCount++;
    });
    var size = 'small';
    if (count > 25) size = 'large';
    else if (count > 9) size = 'medium';
    var isPushpin = state.pinStyle === 'pushpin';
    var extraClass = '';
    if (visitedCount > 0) {
      extraClass = visitedCount === count ? ' has-visited all-visited' : ' has-visited';
      if (isPushpin) extraClass += ' pin-pushpin';
    }
    var badgeHTML = visitedCount > 0
      ? '<span class="cluster-visited-badge' + (isPushpin ? ' is-pushpin' : '') + '" title="' + visitedCount + ' visited">' +
        (isPushpin ? '<i class="fas fa-thumbtack" style="font-size:7px;margin-right:2px;"></i>' : '\u2713') + visitedCount + '</span>'
      : '';
    return L.divIcon({
      html: '<div><span>' + count + '</span>' + badgeHTML + '</div>',
      className: 'marker-cluster marker-cluster-' + size + extraClass,
      iconSize: L.point(34, 34)
    });
  }
});
map.addLayer(markerClusterGroup);

// ═══════════════════════════════════════════════════════════
//  SEARCH ALIASES (EN + JA + ZH)
// ═══════════════════════════════════════════════════════════
var searchAliases = {
  "japan-tokyo": ["\u6771\u4eac","\u4e1c\u4eac","tokyo","\u3057\u3093\u3058\u3085\u304f","\u65b0\u5bbf","\u304e\u3093\u3056","\u9280\u5ea7","\u516d\u672c\u6728","\u864e\u30ce\u9580","\u4e38\u306e\u5185","\u5927\u624b\u753a","\u6e0b\u8c37","\u54c1\u5ddd","\u8d64\u5742","\u6c50\u7559","\u65e5\u672c\u6a4b","\u8868\u53c2\u9053"],
  "japan-kyoto": ["\u4eac\u90fd","kyoto","\u7947\u5712","\u5d50\u5c71","\u9d28\u5ddd","\u6e05\u6c34\u5bfa","\u91d1\u95a3\u5bfa","\u6771\u5c71"],
  "japan-osaka": ["\u5927\u962a","osaka","\u6885\u7530","\u96e3\u6ce2","\u5fc3\u658e\u6a4b","\u5802\u5cf6"],
  "japan-hakone": ["\u7bb1\u6839","hakone","\u5bcc\u58eb\u5c71","fuji","\u6cb3\u53e3\u6e56","kawaguchiko","\u4f0a\u8c46","izu","\u5f37\u7f85","gora","\u4ed9\u77f3\u539f"],
  "japan-hokkaido": ["\u5317\u6d77\u9053","hokkaido","\u30cb\u30bb\u30b3","niseko","\u672d\u5e4c","sapporo","\u30c8\u30de\u30e0","tomamu","\u767b\u5225","noboribetsu","\u51fd\u9928","hakodate"],
  "japan-okinawa": ["\u6c96\u7e04","\u51b2\u7ef3","okinawa","\u90a3\u8987","naha","\u77f3\u57a3","ishigaki","\u5bae\u53e4\u5cf6","miyakojima","\u7af9\u5bcc","taketomi","\u6069\u7d0d","onna"],
  "japan-kyushu": ["\u4e5d\u5dde","kyushu","\u798f\u5ca1","fukuoka","\u535a\u591a","\u5225\u5e9c","beppu","\u7531\u5e03\u9662","yufuin","\u9ed2\u5ddd","kurokawa","\u718a\u672c","\u9577\u5d0e","\u9e7f\u5152\u5cf6","\u9ad8\u5343\u7a42","\u4e94\u5cf6"],
  "japan-other": ["\u65e5\u5149","nikko","\u5948\u826f","nara","\u76f4\u5cf6","naoshima","\u8efd\u4e95\u6fa4","karuizawa","\u4f0a\u52e2\u5fd7\u6469","\u71b1\u6d77","atami","\u9759\u5ca1","\u5e83\u5cf6","\u9ad8\u5c71","\u91d1\u6fa4","kanazawa"],
  "singapore": ["\u65b0\u52a0\u5761","singapore","marina bay","\u6ff1\u6d77\u7063","orchard","\u70cf\u7bc0\u8def","sentosa","\u8056\u6dd8\u6c99"],
  "thailand-bangkok": ["\u66fc\u8c37","bangkok","chao phraya","\u6e44\u5357\u6cb3","sukhumvit"],
  "thailand-phuket": ["\u666e\u5409","phuket"],
  "thailand-chiangmai": ["\u6e05\u9081","chiang mai"],
  "thailand-samui": ["\u8607\u6885\u5cf6","\u82cf\u6885\u5c9b","koh samui","samui"],
  "thailand-krabi": ["\u7532\u7c73","krabi"],
  "thailand-phangnga": ["\u6500\u7259","phang nga"],
  "indonesia-bali": ["\u5cc7\u91cc\u5cf6","\u5df4\u5398\u5c9b","bali","\u70cf\u5e03","ubud","seminyak","jimbaran","canggu","uluwatu","nusa dua"],
  "indonesia-jogja": ["\u65e5\u60f9","borobudur","yogyakarta"],
  "indonesia-sumbawa": ["\u677e\u5df4\u54c7","sumbawa"],
  "vietnam-hcmc": ["\u80e1\u5fd7\u660e\u5e02","ho chi minh","saigon","\u897f\u8ca2"],
  "vietnam-hanoi": ["\u6cb3\u5167","\u6cb3\u5185","hanoi"],
  "vietnam-hoian": ["\u6703\u5b89","\u4f1a\u5b89","hoi an"],
  "vietnam-danang": ["\u5cf4\u6e2f","da nang"],
  "vietnam-ninavan": ["\u5be7\u51e1\u7063","ninh van","nha trang"],
  "vietnam-condao": ["\u5d11\u5d19","con dao"],
  "vietnam-baria": ["\u982d\u9813","ho tram"],
  "malaysia-kuala-lumpur": ["\u5409\u9686\u5761","kuala lumpur"],
  "malaysia-langkawi": ["\u862d\u5361\u5a01","\u5170\u5361\u5a01","langkawi"],
  "philippines-manila": ["\u99ac\u5c3c\u62c9","manila","makati"],
  "philippines-cebu": ["\u5bbf\u9727","\u5bbf\u52a1","cebu","mactan"],
  "philippines-elnido": ["\u611b\u59ae\u5cf6","\u7231\u59ae\u5c9b","el nido","palawan"],
  "taipei": ["\u53f0\u5317","\u81fa\u5317","taipei","\u8c37\u95dc","\u65e5\u6708\u6f6d","\u9ad8\u96c4","kaohsiung"],
  "cambodia-phnompenh": ["\u91d1\u908a","phnom penh"],
  "cambodia-siemreap": ["\u66b9\u7c92","\u5433\u54e5","siem reap"],
  "cambodia-krabey": ["krabey","koh rong"],
  "laos-luangprabang": ["\u7405\u52c3\u62c9\u90a6","luang prabang"],
  "bhutan": ["\u4e0d\u4e39","bhutan","paro","thimphu"]
};

var regionLabelMap = {
  'japan-tokyo': 'Tokyo',
  'japan-kyoto': 'Kyoto',
  'japan-osaka': 'Osaka',
  'japan-hakone': 'Hakone & Mt. Fuji',
  'japan-hokkaido': 'Hokkaido',
  'japan-okinawa': 'Okinawa',
  'japan-kyushu': 'Kyushu',
  'japan-other': 'Japan Other',
  'korea-seoul': 'Seoul',
  'korea-busan': 'Busan',
  'korea-jeju': 'Jeju',
  'korea-other': 'South Korea Other',
  'singapore': 'Singapore',
  'thailand-bangkok': 'Bangkok',
  'thailand-phuket': 'Phuket',
  'thailand-chiangmai': 'Chiang Mai',
  'thailand-samui': 'Koh Samui',
  'thailand-krabi': 'Krabi',
  'thailand-phangnga': 'Phang Nga',
  'thailand-huahin': 'Hua Hin',
  'thailand-chiangrai': 'Chiang Rai',
  'thailand-other': 'Thailand Other',
  'indonesia-bali': 'Bali',
  'indonesia-jakarta': 'Jakarta',
  'indonesia-jogja': 'Yogyakarta',
  'indonesia-sumbawa': 'Sumbawa',
  'vietnam-hcmc': 'Ho Chi Minh City',
  'vietnam-hanoi': 'Hanoi',
  'vietnam-danang': 'Da Nang',
  'vietnam-hoian': 'Hoi An',
  'vietnam-ninavan': 'Ninh Van Bay',
  'vietnam-condao': 'Con Dao',
  'vietnam-baria': 'Ho Tram / Ba Ria',
  'malaysia-kuala-lumpur': 'Kuala Lumpur',
  'malaysia-langkawi': 'Langkawi',
  'malaysia-penang': 'Penang',
  'malaysia-johor': 'Desaru Coast',
  'philippines-manila': 'Manila',
  'philippines-cebu': 'Cebu',
  'philippines-elnido': 'El Nido',
  'philippines-sipalay': 'Sipalay',
  'taipei': 'Taiwan / Taipei',
  'cambodia-phnompenh': 'Phnom Penh',
  'cambodia-siemreap': 'Siem Reap',
  'cambodia-krabey': 'Krabey Island',
  'laos-luangprabang': 'Luang Prabang',
  'bhutan': 'Bhutan'
};

function formatRegionLabel(slug) {
  if (LANG === 'zh-TW' && REGION_ZH[slug]) return REGION_ZH[slug];
  if (regionLabelMap[slug]) return regionLabelMap[slug];
  return slug.split('-').map(function(w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' ');
}

function getFilterSections() {
  var t = getT();

  // Compute counts across full DB
  var countryCounts = {}, regionCounts = {}, typeCounts = {}, progCounts = {}, chainCounts = {};
  var regionCountries = {};
  asiaLuxuryProperties.forEach(function(p) {
    countryCounts[p.country] = (countryCounts[p.country] || 0) + 1;
    regionCounts[p.region] = (regionCounts[p.region] || 0) + 1;
    if (!regionCountries[p.region]) regionCountries[p.region] = new Set();
    regionCountries[p.region].add(p.country);
    typeCounts[p.type] = (typeCounts[p.type] || 0) + 1;
    (p.programs || []).forEach(function(pr) { progCounts[pr] = (progCounts[pr] || 0) + 1; });
    if (p.michelinKeys === 3) progCounts['michelin-3'] = (progCounts['michelin-3'] || 0) + 1;
    if (p.michelinKeys === 2) progCounts['michelin-2'] = (progCounts['michelin-2'] || 0) + 1;
    if (p.michelinKeys === 1) progCounts['michelin-1'] = (progCounts['michelin-1'] || 0) + 1;
    (p.chains || []).forEach(function(c) { chainCounts[c] = (chainCounts[c] || 0) + 1; });
  });

  var countryOrder = ['Japan','Thailand','Singapore','South Korea','Indonesia','Malaysia','Taiwan','Vietnam','Philippines','Cambodia','Laos','Bhutan'];
  var countryOpts = countryOrder
    .filter(function(c) { return countryCounts[c] > 0; })
    .map(function(c) { return { value: c, label: (LANG === 'zh-TW' && COUNTRY_ZH[c]) ? COUNTRY_ZH[c] : c, count: countryCounts[c], color: '' }; });

  // Narrow Region options when Country filter is active
  var regionSlugs = Object.keys(regionCounts).filter(function(slug) {
    if (state.filters.country.size === 0) return true;
    var ok = false;
    state.filters.country.forEach(function(c) {
      if (regionCountries[slug] && regionCountries[slug].has(c)) ok = true;
    });
    return ok;
  }).sort(function(a, b) { return (regionCounts[b] || 0) - (regionCounts[a] || 0); });

  var regionOpts = regionSlugs.map(function(slug) {
    return { value: slug, label: formatRegionLabel(slug), count: regionCounts[slug], color: '' };
  });

  return [
    { key: 'country', title: t.filterCountry, options: countryOpts },
    { key: 'region', title: t.filterRegion, options: regionOpts },
    {
      key: 'type',
      title: t.filterType,
      options: [
        { value: 'hotel', label: t.hotel, count: typeCounts['hotel'] || 0, color: '' },
        { value: 'ryokan', label: t.ryokan, count: typeCounts['ryokan'] || 0, color: '' },
        { value: 'resort', label: t.resort, count: typeCounts['resort'] || 0, color: '' }
      ].filter(function(o) { return o.count > 0; })
    },
    {
      key: 'program',
      title: t.filterProgram,
      options: [
        { value: 'michelin-key', label: t.legendMichelin, count: progCounts['michelin-key'] || 0, color: 'gold' },
        { value: 'amex-fhr', label: 'Amex FHR', count: progCounts['amex-fhr'] || 0, color: 'navy' },
        { value: 'chase-edit', label: 'Chase The Edit', count: progCounts['chase-edit'] || 0, color: 'emerald' },
        { value: 'other-luxury', label: t.otherLuxury, count: progCounts['other-luxury'] || 0, color: 'slate' }
      ]
    },
    {
      key: 'chain',
      title: t.filterChain,
      options: [
        { value: 'world-of-hyatt', label: 'World of Hyatt', count: chainCounts['world-of-hyatt'] || 0, color: '' },
        { value: 'marriott-bonvoy', label: 'Marriott Bonvoy', count: chainCounts['marriott-bonvoy'] || 0, color: '' },
        { value: 'hilton-honors', label: 'Hilton Honors', count: chainCounts['hilton-honors'] || 0, color: '' },
        { value: 'ihg-one-rewards', label: 'IHG One Rewards', count: chainCounts['ihg-one-rewards'] || 0, color: '' },
        { value: 'independent', label: t.independent, count: chainCounts['independent'] || 0, color: '' }
      ].filter(function(o) { return o.count > 0; })
    }
  ];
}

// ═══════════════════════════════════════════════════════════
//  MARKER HELPERS
// ═══════════════════════════════════════════════════════════
function getMarkerColor(prop) {
  var hasMichelin = prop.programs.indexOf('michelin-key') !== -1;
  var hasFHR = prop.programs.indexOf('amex-fhr') !== -1;
  var hasEdit = prop.programs.indexOf('chase-edit') !== -1;
  var programCount = [hasMichelin, hasFHR, hasEdit].filter(Boolean).length;
  if (programCount >= 2) return { color: '#6D3BB8', icon: 'star' };
  if (hasMichelin) return { color: '#B69140', icon: 'key' };
  if (hasFHR) return { color: '#142038', icon: '' };
  if (hasEdit) return { color: '#0A6C4D', icon: '' };
  return { color: '#5B6475', icon: '' };
}

function createMarkerIcon(prop, justStamped) {
  var stay = state.stays[prop.id];
  var extraSvgStyle = '';
  if (state.filters.travelMonth > 0 && seasonalIndex[String(prop.id)]) {
    var mRating = seasonalIndex[String(prop.id)].r[state.filters.travelMonth - 1];
    if (mRating === 3) extraSvgStyle = 'filter:drop-shadow(0 0 6px rgba(182,145,64,.95));';
    else if (mRating <= 1) extraSvgStyle = 'opacity:0.45;';
  }

  // Visited "Been There" marker: Luxury Ruby-Lacquer Travel Pushpin (default) OR Brushed-Gold Check Seal
  if (stay) {
    var gid = 'v' + prop.id;
    var isFiveStar = (stay.rating || 0) >= 5;

    if (state.pinStyle === 'pushpin') {
      var capStar = isFiveStar
        ? '<path d="M20 7.2 L20.9 9.5 L23.2 10.4 L20.9 11.3 L20 13.6 L19.1 11.3 L16.8 10.4 L19.1 9.5 Z" fill="#FFF7DE" stroke="#7C5C14" stroke-width="0.6"/>'
        : '';
      var pushpinSvg =
        '<span class="pin-svg-wrap">' +
        (justStamped ? '<span class="stamp-ripple"></span>' : '') +
        '<svg xmlns="http://www.w3.org/2000/svg" width="34" height="44" viewBox="0 0 38 48"' +
        (extraSvgStyle ? ' style="' + extraSvgStyle + '"' : '') + '>' +
        '<defs>' +
        '<linearGradient id="pNeedle-' + gid + '" x1="0%" y1="0%" x2="100%" y2="0%">' +
        '<stop offset="0%" stop-color="#FFFFFF"/><stop offset="45%" stop-color="#B8C2D1"/><stop offset="100%" stop-color="#4B5565"/>' +
        '</linearGradient>' +
        '<linearGradient id="pBrass-' + gid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
        '<stop offset="0%" stop-color="#F6E09B"/><stop offset="50%" stop-color="#C89F43"/><stop offset="100%" stop-color="#7C5C14"/>' +
        '</linearGradient>' +
        '<linearGradient id="pRuby-' + gid + '" x1="15%" y1="0%" x2="85%" y2="100%">' +
        '<stop offset="0%" stop-color="#E23E51"/><stop offset="55%" stop-color="#B31F31"/><stop offset="100%" stop-color="#70101D"/>' +
        '</linearGradient>' +
        '</defs>' +
        // Ground shadow & puncture point anchored right at the needle tip (14, 43)
        '<ellipse cx="18.2" cy="43.8" rx="6.6" ry="2.2" fill="rgba(20,32,56,0.28)"/>' +
        '<circle cx="14" cy="43" r="1.45" fill="rgba(20,32,56,0.55)"/>' +
        // Tapered polished steel needle piercing straight into (14, 43)
        '<polygon points="18.2,26.6 21.1,27.6 14.0,43.0" fill="url(#pNeedle-' + gid + ')" stroke="#334155" stroke-width="0.55" stroke-linejoin="round"/>' +
        '<line x1="18.9" y1="27.4" x2="14.5" y2="41.4" stroke="rgba(255,255,255,0.75)" stroke-width="0.7" stroke-linecap="round"/>' +
        // Sculpted tilted ruby-lacquer & brushed-gold pushpin body
        '<g transform="rotate(19 20 20)">' +
        // Outer white halo silhouette for crisp contrast over every map style
        '<path d="M12.4 24.4 C12.4 26.8 27.6 26.8 27.6 24.4 L27.6 22.8 C27.6 21.1 25.0 20.1 23.8 19.7 L23.5 14.7 C26.0 13.8 27.4 11.9 27.4 9.7 C27.4 6.6 24.1 4.4 20.0 4.4 C15.9 4.4 12.6 6.6 12.6 9.7 C12.6 11.9 14.0 13.8 16.5 14.7 L16.2 19.7 C15.0 20.1 12.4 21.1 12.4 22.8 Z" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="2.4" stroke-linejoin="round"/>' +
        // Brushed-gold brass lower flange
        '<ellipse cx="20" cy="24.3" rx="7.6" ry="2.55" fill="url(#pBrass-' + gid + ')" stroke="#7C5C14" stroke-width="0.55"/>' +
        '<ellipse cx="20" cy="23.0" rx="7.6" ry="2.35" fill="url(#pRuby-' + gid + ')"/>' +
        // Tapered lacquer neck
        '<path d="M16.5 14.2 L23.5 14.2 L24.1 22.6 C22.5 23.4 17.5 23.4 15.9 22.6 Z" fill="url(#pRuby-' + gid + ')"/>' +
        '<path d="M17.4 14.8 L18.5 14.8 L18.1 22.2 L17.0 22.0 Z" fill="rgba(255,255,255,0.22)"/>' +
        // Brushed-gold collar ring under dome
        '<ellipse cx="20" cy="14.3" rx="4.2" ry="1.25" fill="url(#pBrass-' + gid + ')"/>' +
        // Glossy ruby-crimson domed cap
        '<ellipse cx="20" cy="10.2" rx="7.5" ry="5.4" fill="url(#pRuby-' + gid + ')" stroke="url(#pBrass-' + gid + ')" stroke-width="1.05"/>' +
        // Specular lacquer highlight crescent
        '<path d="M14.7 8.8 C15.4 6.5 18.6 5.6 21.8 6.1" fill="none" stroke="rgba(255,255,255,0.52)" stroke-width="1.5" stroke-linecap="round"/>' +
        capStar +
        '</g>' +
        '</svg></span>';

      return L.divIcon({
        html: pushpinSvg,
        className: 'custom-marker is-visited is-pushpin' + (justStamped ? ' just-stamped' : ''),
        iconSize: [34, 44],
        iconAnchor: [13, 40],
        popupAnchor: [4, -36]
      });
    }

    var crownStar = isFiveStar
      ? '<path d="M18 1.2 L19.1 4.1 L22 5.2 L19.1 6.3 L18 9.2 L16.9 6.3 L14 5.2 L16.9 4.1 Z" fill="#FFF7DE" stroke="#8C6D27" stroke-width="0.7"/>'
      : '';
    var visitedSvg =
      '<span class="pin-svg-wrap">' +
      (justStamped ? '<span class="stamp-ripple"></span>' : '') +
      '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="42" viewBox="0 0 36 47"' +
      (extraSvgStyle ? ' style="' + extraSvgStyle + '"' : '') + '>' +
      '<defs>' +
      '<linearGradient id="gRim-' + gid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="#F0D588"/><stop offset="48%" stop-color="#C69D42"/><stop offset="100%" stop-color="#8B6920"/>' +
      '</linearGradient>' +
      '<linearGradient id="gGem-' + gid + '" x1="15%" y1="0%" x2="85%" y2="100%">' +
      '<stop offset="0%" stop-color="#118E66"/><stop offset="100%" stop-color="#064A34"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<path d="M18 4C9.716 4 3 10.716 3 19c0 11.2 15 26 15 26s15-14.8 15-26C33 10.716 26.284 4 18 4z" fill="url(#gRim-' + gid + ')" stroke="#FFFFFF" stroke-width="1.9"/>' +
      '<circle cx="18" cy="18.8" r="10.4" fill="url(#gGem-' + gid + ')" stroke="#FAF8F4" stroke-width="1.35"/>' +
      '<path d="M13.1 19.0 L16.4 22.3 L23.3 15.2" fill="none" stroke="#FFFFFF" stroke-width="2.55" stroke-linecap="round" stroke-linejoin="round"/>' +
      crownStar +
      '</svg></span>';

    return L.divIcon({
      html: visitedSvg,
      className: 'custom-marker is-visited' + (justStamped ? ' just-stamped' : ''),
      iconSize: [32, 42],
      iconAnchor: [16, 41],
      popupAnchor: [0, -37]
    });
  }

  var mc = getMarkerColor(prop);
  var innerText = '';
  if (prop.michelinKeys > 0 && mc.icon === 'key') {
    innerText = String(prop.michelinKeys);
  } else if (mc.icon === 'star') {
    innerText = prop.michelinKeys > 0 ? String(prop.michelinKeys) : '\u2605';
  }

  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="31" viewBox="0 0 32 42"' +
    (extraSvgStyle ? ' style="' + extraSvgStyle + '"' : '') + '>' +
    '<path d="M16 1C7.716 1 1 7.716 1 16c0 11.4 15 25 15 25s15-13.6 15-25C31 7.716 24.284 1 16 1z" fill="' + mc.color + '" stroke="rgba(255,255,255,.9)" stroke-width="1.8"/>' +
    '<circle cx="16" cy="14" r="7" fill="rgba(255,255,255,.22)"/>' +
    (innerText ? '<text x="16" y="18" text-anchor="middle" font-size="11" font-weight="700" font-family="Inter,sans-serif" fill="#fff">' + innerText + '</text>' : '') +
    '</svg>';

  return L.divIcon({
    html: svg,
    className: 'custom-marker',
    iconSize: [24, 31],
    iconAnchor: [12, 31],
    popupAnchor: [0, -29]
  });
}

function getProgramBadges(prop) {
  var t = getT();
  var badges = [];
  if (prop.michelinKeys > 0) {
    badges.push({
      text: prop.michelinKeys + ' ' + (prop.michelinKeys > 1 ? t.michelinKeyPlural : t.michelinKeySingular),
      cls: 'michelin'
    });
  }
  if (prop.programs.indexOf('amex-fhr') !== -1) badges.push({ text: 'Amex FHR', cls: 'fhr' });
  if (prop.programs.indexOf('chase-edit') !== -1) badges.push({ text: 'Chase The Edit', cls: 'edit' });
  if (prop.programs.indexOf('other-luxury') !== -1) badges.push({ text: t.otherLuxury, cls: 'other' });
  return badges;
}

function getChainLabel(chain) {
  var labels = {
    'world-of-hyatt': 'World of Hyatt',
    'marriott-bonvoy': 'Marriott Bonvoy',
    'hilton-honors': 'Hilton Honors',
    'ihg-one-rewards': 'IHG One Rewards',
    'independent': getT().independent
  };
  return labels[chain] || chain;
}

function getTypeLabel(type) {
  var t = getT();
  if (type === 'ryokan') return t.ryokan;
  if (type === 'resort') return t.resort;
  return t.hotel;
}

// ═══════════════════════════════════════════════════════════
//  MARKERS & POPUPS (Dynamic Language)
// ═══════════════════════════════════════════════════════════
function buildPopupHTML(prop) {
  var mc = getMarkerColor(prop);
  var t = getT();
  var badges = getProgramBadges(prop);
  var chainBadges = prop.chains.map(function(c) { return { text: getChainLabel(c), cls: 'chain' }; });
  var allBadges = badges.concat(chainBadges);
  var stay = state.stays[prop.id];
  var visitedLine = '';
  if (stay) {
    var parts = [t.beenThereDone];
    if (stay.rating > 0) {
      var stars = '';
      for (var s = 0; s < 5; s++) stars += s < stay.rating ? '\u2605' : '\u2606';
      parts.push(stars);
    }
    if (stay.date) parts.push(stay.date);
    var vIcon = state.pinStyle === 'pushpin' ? 'fa-thumbtack' : 'fa-check-circle';
    visitedLine = '<div class="popup-visited-line"><i class="fas ' + vIcon + '"></i> <span>' + parts.join(' \u00B7 ') + '</span></div>';
  }

  return '<div class="popup-content">' +
    '<div class="popup-accent' + (stay ? ' is-visited' : '') + '" style="background:' + mc.color + '"></div>' +
    '<h3>' + getPropName(prop) + '</h3>' +
    '<div class="popup-city">' + getPropCity(prop) + ', ' + getPropCountry(prop) + ' \u00B7 ' + getTypeLabel(prop.type) + '</div>' +
    visitedLine +
    '<div class="popup-badges">' +
    allBadges.map(function(b) { return '<span class="program-badge ' + b.cls + '" style="padding:2px 8px;font-size:10px;">' + b.text + '</span>'; }).join('') +
    '</div>' +
    '<div class="popup-actions">' +
    '<button class="view-btn" onclick="openDetail(' + prop.id + ')">' + t.viewDetails + '</button>' +
    '<button class="popup-been-btn' + (stay ? ' active' : '') + '" onclick="event.stopPropagation(); toggleBeenThere(' + prop.id + ', this)" title="' + t.beenThere + '">' +
    '<i class="fas ' + (stay ? (state.pinStyle === 'pushpin' ? 'fa-thumbtack' : 'fa-check') : 'fa-thumbtack') + '"></i> ' + (stay ? t.beenThereDone : t.beenThere) +
    '</button>' +
    '</div>' +
    '</div>';
}

function createMarkers() {
  asiaLuxuryProperties.forEach(function(prop) {
    var isVisited = !!state.stays[prop.id];
    var marker = L.marker([prop.lat, prop.lng], {
      icon: createMarkerIcon(prop),
      zIndexOffset: isVisited ? 650 : 0
    });
    marker.propertyId = prop.id;
    marker.bindPopup(function() { return buildPopupHTML(prop); }, { maxWidth: 295, closeButton: true });
    marker.on('click', function() { state.currentProperty = prop; });
    state.markers[prop.id] = marker;
  });
}

// ═══════════════════════════════════════════════════════════
//  RENDER FILTERS (Preserves Active State + Smart Country->Region)
// ═══════════════════════════════════════════════════════════
function renderFilters() {
  var container = document.getElementById('filters-container');
  var sections = getFilterSections();

  container.innerHTML = sections.map(function(section) {
    var hasActive = state.filters[section.key] && state.filters[section.key].size > 0;
    var isOpen = state.sectionOpen[section.key] || hasActive || (section.key === 'region' && state.filters.country.size > 0);

    return '<div class="filter-section">' +
      '<div class="filter-section-header" data-sec="' + section.key + '" onclick="toggleSection(this)">' +
      '<h3>' + section.title + ' <span class="filter-active-dot' + (hasActive ? ' show' : '') + '"></span></h3>' +
      '<i class="fas fa-chevron-down chevron' + (isOpen ? ' open' : '') + '"></i></div>' +
      '<div class="filter-options' + (isOpen ? '' : ' collapsed') + '" data-section="' + section.key + '">' +
      section.options.map(function(opt) {
        var active = state.filters[section.key].has(opt.value) ? ' active' : '';
        return '<button class="filter-chip ' + opt.color + active + '" data-filter="' + section.key + '" data-value="' + opt.value + '">' +
          opt.label + ' <span class="chip-count">' + opt.count + '</span></button>';
      }).join('') +
      '</div></div>';
  }).join('');

  container.querySelectorAll('.filter-chip').forEach(function(chip) {
    chip.addEventListener('click', function() {
      var section = chip.dataset.filter;
      var value = chip.dataset.value;
      if (state.filters[section].has(value)) {
        state.filters[section].delete(value);
      } else {
        state.filters[section].add(value);
      }
      // If Country changed, prune regions outside selected countries & refresh region chips
      if (section === 'country') {
        if (state.filters.country.size > 0) {
          var allowedRegions = new Set();
          asiaLuxuryProperties.forEach(function(p) {
            if (state.filters.country.has(p.country)) allowedRegions.add(p.region);
          });
          state.filters.region.forEach(function(r) {
            if (!allowedRegions.has(r)) state.filters.region.delete(r);
          });
          state.sectionOpen.region = true;
        }
        renderFilters();
      } else {
        chip.classList.toggle('active');
        var dot = chip.closest('.filter-section').querySelector('.filter-active-dot');
        if (dot) dot.classList.toggle('show', state.filters[section].size > 0);
      }
      applyFilters(true);
    });
  });
}

function toggleSection(header) {
  var key = header.dataset.sec;
  var options = header.nextElementSibling;
  var chevron = header.querySelector('.chevron');
  var willOpen = options.classList.contains('collapsed');
  options.classList.toggle('collapsed');
  chevron.classList.toggle('open');
  if (key) state.sectionOpen[key] = willOpen;
}

// ═══════════════════════════════════════════════════════════
//  FILTERING LOGIC
// ═══════════════════════════════════════════════════════════
function matchesFilter(prop) {
  var f = state.filters;

  if (f.country.size > 0 && !f.country.has(prop.country)) return false;
  if (f.region.size > 0 && !f.region.has(prop.region)) return false;
  if (f.type.size > 0 && !f.type.has(prop.type)) return false;
  if (f.onsenOnly && !prop.privateOnsen) return false;
  if (f.stayedOnly && !state.stays[prop.id]) return false;
  if (f.primeMonthOnly && f.travelMonth > 0) {
    var sEntry = seasonalIndex[String(prop.id)];
    if (!sEntry || sEntry.r[f.travelMonth - 1] !== 3) return false;
  }

  if (f.program.size > 0) {
    var programMatch = false;
    f.program.forEach(function(p) {
      if (p === 'michelin-key' && prop.programs.indexOf('michelin-key') !== -1) programMatch = true;
      if (p === 'michelin-3' && prop.michelinKeys === 3) programMatch = true;
      if (p === 'michelin-2' && prop.michelinKeys === 2) programMatch = true;
      if (p === 'michelin-1' && prop.michelinKeys === 1) programMatch = true;
      if (p === 'amex-fhr' && prop.programs.indexOf('amex-fhr') !== -1) programMatch = true;
      if (p === 'chase-edit' && prop.programs.indexOf('chase-edit') !== -1) programMatch = true;
      if (p === 'other-luxury' && prop.programs.indexOf('other-luxury') !== -1) programMatch = true;
    });
    if (!programMatch) return false;
  }

  if (f.chain.size > 0) {
    var chainMatch = false;
    f.chain.forEach(function(c) {
      if (prop.chains.indexOf(c) !== -1) chainMatch = true;
    });
    if (!chainMatch) return false;
  }

  if (state.searchQuery) {
    var q = state.searchQuery.toLowerCase().trim();
    if (q) {
      var searchable = (prop.name + ' ' + (prop.nameZh || '') + ' ' + prop.city + ' ' + (prop.cityZh || '') + ' ' + prop.country + ' ' + (COUNTRY_ZH[prop.country] || '') + ' ' + prop.region + ' ' + prop.type + ' ' + prop.highlight + ' ' + (prop.highlightZh || '')).toLowerCase();
      if (searchable.indexOf(q) === -1) {
        var aliases = searchAliases[prop.region] || [];
        var aliasMatch = aliases.some(function(a) { return a.toLowerCase().indexOf(q) !== -1; });
        if (!aliasMatch) return false;
      }
    }
  }

  return true;
}

function applyFilters(flyToRegion) {
  markerClusterGroup.clearLayers();
  var count = 0;
  var matchedBounds = [];

  asiaLuxuryProperties.forEach(function(prop) {
    if (matchesFilter(prop)) {
      markerClusterGroup.addLayer(state.markers[prop.id]);
      matchedBounds.push([prop.lat, prop.lng]);
      count++;
    }
  });

  var mc = document.getElementById('match-count');
  if (mc) mc.textContent = count;
  updateQuickPills();
  updateFilterBar();

  if (flyToRegion && matchedBounds.length > 0) {
    var bounds = L.latLngBounds(matchedBounds);
    map.flyToBounds(bounds, { padding: [60, 60], maxZoom: 11, duration: 0.7 });
  }

  if (document.getElementById('list-overlay').classList.contains('open')) {
    renderListOverlay();
  }
}

// ═══════════════════════════════════════════════════════════
//  QUICK FILTER PILLS & ACTIVE FILTER BAR
// ═══════════════════════════════════════════════════════════
function updateQuickPills() {
  document.querySelectorAll('.quick-pill').forEach(function(pill) {
    var q = pill.dataset.quick;
    var active = false;
    if (q === 'prime-month') {
      active = state.filters.primeMonthOnly;
      pill.style.display = state.filters.travelMonth > 0 ? 'inline-flex' : 'none';
    } else if (q === 'onsen') active = state.filters.onsenOnly;
    else if (q === 'stayed') active = state.filters.stayedOnly;
    else active = state.filters.program.has(q);
    pill.classList.toggle('active', active);
  });
}

document.getElementById('quick-filters').addEventListener('click', function(e) {
  var pill = e.target.closest('.quick-pill');
  if (!pill) return;
  var q = pill.dataset.quick;
  if (q === 'prime-month') {
    state.filters.primeMonthOnly = !state.filters.primeMonthOnly;
  } else if (q === 'onsen') {
    state.filters.onsenOnly = !state.filters.onsenOnly;
  } else if (q === 'stayed') {
    state.filters.stayedOnly = !state.filters.stayedOnly;
  } else {
    if (state.filters.program.has(q)) state.filters.program.delete(q);
    else state.filters.program.add(q);
    renderFilters();
  }
  applyFilters(false);
});

function updateFilterBar() {
  var bar = document.getElementById('filter-bar');
  var chipsContainer = document.getElementById('filter-bar-chips');
  var t = getT();

  var hasFilters = state.filters.onsenOnly || state.filters.stayedOnly || Boolean(state.searchQuery.trim());
  ['country', 'region', 'type', 'program', 'chain'].forEach(function(k) {
    if (state.filters[k].size > 0) hasFilters = true;
  });

  if (!hasFilters) {
    bar.style.display = 'none';
    return;
  }

  bar.style.display = 'flex';
  var chipsHTML = '';
  var labelMap = {};
  getFilterSections().forEach(function(sec) {
    sec.options.forEach(function(opt) {
      labelMap[sec.key + '|' + opt.value] = opt.label;
    });
  });

  ['country', 'region', 'type', 'program', 'chain'].forEach(function(sectionKey) {
    state.filters[sectionKey].forEach(function(val) {
      var label = labelMap[sectionKey + '|' + val] || formatRegionLabel(val);
      chipsHTML += '<span class="filter-bar-chip" data-section="' + sectionKey + '" data-value="' + val + '">' + label + ' <span class="chip-x">\u2715</span></span>';
    });
  });

  if (state.filters.onsenOnly) {
    chipsHTML += '<span class="filter-bar-chip" data-section="onsen" data-value="1">' + t.privateOnsen + ' <span class="chip-x">\u2715</span></span>';
  }
  if (state.filters.stayedOnly) {
    chipsHTML += '<span class="filter-bar-chip" data-section="stayed" data-value="1">' + t.quickStayed + ' <span class="chip-x">\u2715</span></span>';
  }
  if (state.searchQuery.trim()) {
    chipsHTML += '<span class="filter-bar-chip" data-section="search" data-value="1">"' + state.searchQuery.replace(/</g, '&lt;') + '" <span class="chip-x">\u2715</span></span>';
  }

  chipsContainer.innerHTML = chipsHTML;
  chipsContainer.querySelectorAll('.filter-bar-chip').forEach(function(chip) {
    chip.addEventListener('click', function() {
      var sec = chip.dataset.section;
      var val = chip.dataset.value;
      if (sec === 'search') {
        state.searchQuery = '';
        document.getElementById('search-input').value = '';
        document.getElementById('search-clear').classList.remove('visible');
      } else if (sec === 'onsen') {
        state.filters.onsenOnly = false;
      } else if (sec === 'stayed') {
        state.filters.stayedOnly = false;
      } else {
        state.filters[sec].delete(val);
        renderFilters();
      }
      applyFilters();
    });
  });
}

function applyLanguage() {
  var t = getT();
  document.getElementById('app-title').textContent = t.appTitle;
  document.getElementById('app-subtitle').textContent = t.appSubtitle;
  document.querySelector('[data-tab="explore"]').innerHTML = '<i class="fas fa-compass"></i> ' + t.tabExplore;
  document.querySelector('[data-tab="shortlist"]').innerHTML = '<i class="fas fa-heart"></i> ' + t.tabShortlist + ' <span class="badge" id="shortlist-count">' + state.shortlist.length + '</span>';
  document.querySelector('[data-tab="stays"]').innerHTML = '<i class="fas fa-suitcase"></i> ' + t.tabStays + ' <span class="badge" id="stays-count">' + Object.keys(state.stays).length + '</span>';
  document.getElementById('search-input').placeholder = t.searchPlaceholder;
  document.getElementById('list-toggle').innerHTML = '<i class="fas fa-list"></i> <span>' + t.listButton + '</span>';
  document.querySelector('.list-overlay-title').innerHTML = '<i class="fas fa-list"></i> ' + t.propertyList + ' <span class="list-overlay-count" id="list-overlay-count">0 ' + t.propertiesInView + '</span>';
  document.getElementById('filter-bar').querySelector('.filter-bar-label').innerHTML = '<i class="fas fa-filter"></i> ' + t.activeFilters;
  document.getElementById('filter-bar-clear').innerHTML = '<i class="fas fa-times"></i> ' + t.clearAll;
  document.getElementById('detail-website').innerHTML = '<i class="fas fa-external-link-alt"></i> ' + t.website;
  document.getElementById('detail-gmaps').innerHTML = '<i class="fas fa-map-marked-alt"></i> ' + t.maps;
  document.querySelector('.rating-label').textContent = t.yourRating;
  document.querySelector('.legend h4').textContent = t.legendTitle;

  var legendSpans = document.querySelectorAll('.legend-item span');
  var legendLabels = [t.legendVisited, t.legendMichelin, t.legendFHR, t.legendEdit, t.legendMulti, t.legendOther];
  legendSpans.forEach(function(el, i) { if (legendLabels[i]) el.textContent = legendLabels[i]; });
  syncPinStyleUI();

  var quickMap = {
    'michelin-key': (LANG === 'zh-TW' ? '\u7c73\u5176\u6797\u9470\u5319' : 'Key'),
    'amex-fhr': t.quickFHR,
    'chase-edit': t.quickEdit,
    'onsen': t.quickOnsen,
    'stayed': t.quickStayed
  };
  document.querySelectorAll('.quick-pill').forEach(function(pill) {
    var span = pill.querySelector('span');
    if (span && quickMap[pill.dataset.quick]) span.textContent = quickMap[pill.dataset.quick];
  });

  var langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.textContent = LANG === 'en' ? 'EN / \u7e41' : '\u7e41 / EN';
    langBtn.className = 'lang-toggle' + (LANG === 'zh-TW' ? ' zh' : '');
  }

  var matchSpan = document.getElementById('match-count');
  var curCount = matchSpan ? matchSpan.textContent : '0';
  var resultCount = document.querySelector('.result-count');
  if (resultCount) {
    resultCount.innerHTML = t.showing + ' <span id="match-count">' + curCount + '</span> ' + t.properties;
  }

  var resetBtn = document.getElementById('reset-btn');
  if (resetBtn) resetBtn.innerHTML = '<i class="fas fa-undo"></i> ' + t.resetFilters;

  var sortSelect = document.getElementById('list-sort');
  if (sortSelect) {
    var prevVal = sortSelect.value || 'name';
    sortSelect.innerHTML = '<option value="name">' + t.sortName + '</option>' +
      '<option value="country">' + t.sortCountry + '</option>' +
      '<option value="michelinKeys">' + t.sortMichelin + '</option>' +
      '<option value="city">' + t.sortCity + '</option>' +
      '<option value="newest">' + t.sortNewest + '</option>' +
      '<option value="oldest">' + t.sortOldest + '</option>' +
      '<option value="myRating">' + t.sortMyRating + '</option>';
    sortSelect.value = prevVal;
  }
}

document.getElementById('filter-bar-clear').addEventListener('click', function() {
  document.getElementById('reset-btn').click();
});

// ═══════════════════════════════════════════════════════════
//  SEARCH & KEYBOARD SHORTCUTS
// ═══════════════════════════════════════════════════════════
var searchInput = document.getElementById('search-input');
var searchClear = document.getElementById('search-clear');

searchInput.addEventListener('input', function(e) {
  state.searchQuery = e.target.value;
  searchClear.classList.toggle('visible', Boolean(state.searchQuery));
  applyFilters();
});

searchInput.addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && state.searchQuery.trim()) {
    applyFilters(true);
  }
});

searchClear.addEventListener('click', function() {
  state.searchQuery = '';
  searchInput.value = '';
  searchClear.classList.remove('visible');
  applyFilters();
  searchInput.focus();
});

document.addEventListener('keydown', function(e) {
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'SELECT') {
    e.preventDefault();
    if (document.getElementById('sidebar').classList.contains('collapsed')) openSidebar();
    searchInput.focus();
  } else if (e.key === 'Escape') {
    if (document.getElementById('detail-panel').classList.contains('open')) closeDetail();
    else if (document.getElementById('list-overlay').classList.contains('open')) closeListView();
    else if (isMobile() && !document.getElementById('sidebar').classList.contains('collapsed')) closeSidebar();
  }
});

// ═══════════════════════════════════════════════════════════
//  RESET & FIT ALL
// ═══════════════════════════════════════════════════════════
document.getElementById('reset-btn').addEventListener('click', function() {
  state.filters = { country: new Set(), region: new Set(), type: new Set(), program: new Set(), chain: new Set(), onsenOnly: false, stayedOnly: false, travelMonth: 0, primeMonthOnly: false };
  var ms = document.getElementById('month-select'); if (ms) ms.value = '0';
  var mp = document.getElementById('month-select-pill'); if (mp) mp.classList.remove('active');
  state.searchQuery = '';
  searchInput.value = '';
  searchClear.classList.remove('visible');
  renderFilters();
  applyFilters();
  map.setView([16.0, 114.0], 4);
});

function fitMatchedBounds() {
  var bounds = [];
  asiaLuxuryProperties.forEach(function(prop) { if (matchesFilter(prop)) bounds.push([prop.lat, prop.lng]); });
  if (bounds.length > 0) map.flyToBounds(L.latLngBounds(bounds), { padding: [50, 50], maxZoom: 11, duration: 0.7 });
  else map.setView([16.0, 114.0], 4);
}
var fitCtrl = L.control({ position: 'topright' });
fitCtrl.onAdd = function() {
  var div = L.DomUtil.create('div', 'leaflet-bar leaflet-control');
  div.innerHTML = '<a href="#" class="leaflet-fit-btn" title="Fit / Reset View"><i class="fas fa-expand-arrows-alt"></i></a>';
  div.querySelector('a').addEventListener('click', function(e) { e.preventDefault(); fitMatchedBounds(); });
  return div;
};
fitCtrl.addTo(map);

var inlineClear = document.getElementById('inline-clear-btn');
if (inlineClear) {
  inlineClear.addEventListener('click', function() { document.getElementById('reset-btn').click(); });
}

var _origUpdateFilterBar = updateFilterBar;
updateFilterBar = function() {
  _origUpdateFilterBar();
  var cnt = 0;
  ['country', 'region', 'type', 'program', 'chain'].forEach(function(k) { cnt += state.filters[k].size; });
  if (state.filters.onsenOnly) cnt++;
  if (state.filters.stayedOnly) cnt++;
  if (state.filters.primeMonthOnly) cnt++;
  if (state.filters.travelMonth > 0) cnt++;
  if (state.searchQuery.trim()) cnt++;
  var btn = document.getElementById('inline-clear-btn');
  if (btn) {
    btn.style.display = cnt > 0 ? 'inline-flex' : 'none';
    var sp = btn.querySelector('span');
    if (sp) sp.textContent = (LANG === 'zh-TW' ? '\u6e05\u9664' : 'Clear') + ' (' + cnt + ')';
  }
};

var fitOldEl = document.getElementById('fit-all-btn');
if (fitOldEl) fitOldEl.addEventListener('click', function() {
  var bounds = [];
  asiaLuxuryProperties.forEach(function(prop) {
    if (matchesFilter(prop)) bounds.push([prop.lat, prop.lng]);
  });
  if (bounds.length > 0) {
    map.flyToBounds(L.latLngBounds(bounds), { padding: [50, 50], maxZoom: 11, duration: 0.7 });
  } else {
    map.setView([16.0, 114.0], 4);
  }
});

// ═══════════════════════════════════════════════════════════
//  DETAIL PANEL
// ═══════════════════════════════════════════════════════════
function openDetail(id, skipFly) {
  var prop = asiaLuxuryProperties.find(function(p) { return p.id === id; });
  if (!prop) return;
  state.currentProperty = prop;
  map.closePopup();

  var t = getT();
  var heroEl = document.querySelector('.detail-hero');
  heroEl.className = 'detail-hero ' + (prop.michelinKeys > 0 ? 'michelin' : prop.type);

  document.getElementById('detail-name').textContent = getPropName(prop);
  document.getElementById('detail-location').querySelector('span').textContent = getPropCity(prop) + ', ' + getPropCountry(prop);

  var typeBadge = document.getElementById('detail-type');
  typeBadge.textContent = getTypeLabel(prop.type);
  typeBadge.className = 'type-badge ' + prop.type;

  var badgesContainer = document.getElementById('detail-badges');
  var programBadges = getProgramBadges(prop);
  var chainBadges = prop.chains.map(function(c) { return { text: getChainLabel(c), cls: 'chain' }; });
  badgesContainer.innerHTML = programBadges.concat(chainBadges).map(function(b) {
    return '<span class="program-badge ' + b.cls + '">' + b.text + '</span>';
  }).join('');

  document.getElementById('detail-highlight').textContent = getPropHighlight(prop);

  var metaContainer = document.getElementById('detail-meta');
  var metaHTML = '';
  if (prop.openYear) {
    var age = 2026 - prop.openYear;
    var cls = 'year';
    if (age <= 2) cls = 'year new';
    else if (age > 50) cls = 'year historic';
    var suffix = age <= 2 ? (' \u00B7 ' + t.newLabel) : age > 50 ? (' \u00B7 ' + t.historicLabel) : (' \u00B7 ' + age + ' ' + t.yearsLabel);
    metaHTML += '<span class="detail-meta-item ' + cls + '"><i class="fas fa-calendar"></i> ' + t.opened + ' ' + prop.openYear + suffix + '</span>';
  }
  if (prop.privateOnsen) {
    metaHTML += '<span class="detail-meta-item onsen"><i class="fas fa-hot-tub"></i> ' + t.privateOnsen + '</span>';
  }
  metaContainer.innerHTML = metaHTML;

  var websiteBtn = document.getElementById('detail-website');
  if (prop.website) {
    websiteBtn.href = prop.website;
    websiteBtn.style.display = 'inline-flex';
  } else {
    websiteBtn.style.display = 'none';
  }

  var gmapsBtn = document.getElementById('detail-gmaps');
  gmapsBtn.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(prop.name + ' ' + prop.city + ' ' + prop.country) + '&center=' + prop.lat + ',' + prop.lng;

  renderDetailSeasonal(prop);
  updateSaveButton(prop.id);
  updateStaySection(prop.id);

  if (isMobile()) closeSidebar();

  document.getElementById('detail-overlay').classList.add('open');
  document.getElementById('detail-panel').classList.add('open');

  if (!skipFly) map.flyTo([prop.lat, prop.lng], 13, { duration: 0.7 });
}

function closeDetail() {
  document.getElementById('detail-overlay').classList.remove('open');
  document.getElementById('detail-panel').classList.remove('open');
}

document.getElementById('detail-close').addEventListener('click', closeDetail);
document.getElementById('detail-overlay').addEventListener('click', closeDetail);

// Mobile swipe-to-close
(function() {
  var startY = 0, currentY = 0, dragging = false;
  var panel = document.getElementById('detail-panel');
  panel.addEventListener('touchstart', function(e) {
    if (!panel.classList.contains('open')) return;
    if (!e.target.closest('.detail-hero')) return;
    startY = e.touches[0].clientY;
    dragging = true;
    panel.style.transition = 'none';
  }, { passive: true });
  panel.addEventListener('touchmove', function(e) {
    if (!dragging) return;
    currentY = e.touches[0].clientY;
    var diff = currentY - startY;
    if (diff > 0) panel.style.transform = 'translateY(' + diff + 'px)';
  }, { passive: true });
  panel.addEventListener('touchend', function() {
    if (!dragging) return;
    dragging = false;
    panel.style.transition = '';
    if (currentY - startY > 90) closeDetail();
    panel.style.transform = '';
    startY = 0; currentY = 0;
  });
})();

// ═══════════════════════════════════════════════════════════
//  SHORTLIST
// ═══════════════════════════════════════════════════════════
function updateSaveButton(id) {
  var btn = document.getElementById('detail-save');
  var t = getT();
  var isSaved = state.shortlist.indexOf(id) !== -1;
  btn.className = 'save-btn' + (isSaved ? ' saved' : '');
  btn.innerHTML = isSaved ? '<i class="fas fa-heart"></i> ' + t.saved : '<i class="far fa-heart"></i> ' + t.saveToTrip;
}

document.getElementById('detail-save').addEventListener('click', function() {
  if (!state.currentProperty) return;
  var id = state.currentProperty.id;
  var idx = state.shortlist.indexOf(id);
  if (idx > -1) {
    state.shortlist.splice(idx, 1);
    showToast(getT().removedShortlist);
  } else {
    state.shortlist.push(id);
    showToast(getT().savedShortlist);
  }
  localStorage.setItem('asia-luxury-shortlist', JSON.stringify(state.shortlist));
  updateSaveButton(id);
  renderShortlist();
  updateShortlistCount();
});

function updateShortlistCount() {
  var el = document.getElementById('shortlist-count');
  if (el) el.textContent = state.shortlist.length;
}

function renderShortlist() {
  var container = document.getElementById('shortlist-content');
  var t = getT();
  if (state.shortlist.length === 0) {
    container.innerHTML = '<div class="shortlist-empty"><i class="far fa-heart"></i><p>' + t.shortlistEmpty + '</p></div>';
    return;
  }
  var items = state.shortlist.map(function(id) {
    var prop = asiaLuxuryProperties.find(function(p) { return p.id === id; });
    if (!prop) return '';
    var mc = getMarkerColor(prop);
    return '<div class="shortlist-item" onclick="openDetail(' + prop.id + ')">' +
      '<div class="sl-pin" style="background:' + mc.color + '"></div>' +
      '<div class="sl-info"><div class="sl-name">' + getPropName(prop) + '</div><div class="sl-city">' + getPropCity(prop) + ', ' + getPropCountry(prop) + ' \u00B7 ' + getTypeLabel(prop.type) + '</div></div>' +
      '<button class="sl-remove" onclick="event.stopPropagation(); removeFromShortlist(' + prop.id + ')" title="Remove"><i class="fas fa-times"></i></button></div>';
  }).join('');

  container.innerHTML = items + '<div class="export-btns">' +
    '<button class="export-btn" onclick="exportShortlist(\'csv\')"><i class="fas fa-file-csv"></i> ' + t.exportCSV + '</button>' +
    '<button class="export-btn" onclick="exportShortlist(\'json\')"><i class="fas fa-code"></i> ' + t.exportJSON + '</button></div>';
}

function removeFromShortlist(id) {
  state.shortlist = state.shortlist.filter(function(i) { return i !== id; });
  localStorage.setItem('asia-luxury-shortlist', JSON.stringify(state.shortlist));
  renderShortlist();
  updateShortlistCount();
  if (state.currentProperty && state.currentProperty.id === id) updateSaveButton(id);
  showToast(getT().removedShortlist);
}

function exportShortlist(format) {
  var items = state.shortlist.map(function(id) { return asiaLuxuryProperties.find(function(p) { return p.id === id; }); }).filter(Boolean);
  if (items.length === 0) return;
  var blob, filename;
  if (format === 'csv') {
    var headers = ['Name', 'City', 'Country', 'Type', 'Chains', 'Programs', 'Michelin Keys', 'Latitude', 'Longitude', 'Website'];
    var rows = items.map(function(p) {
      return ['"' + p.name + '"', p.city, p.country, p.type, '"' + p.chains.map(getChainLabel).join('; ') + '"', '"' + p.programs.join('; ') + '"', p.michelinKeys, p.lat, p.lng, p.website];
    });
    var csv = [headers.join(',')].concat(rows.map(function(r) { return r.join(','); })).join('\n');
    blob = new Blob([csv], { type: 'text/csv' });
    filename = 'asia-luxury-shortlist.csv';
  } else {
    blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
    filename = 'asia-luxury-shortlist.json';
  }
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
  showToast(getT().exportedAs + ' ' + format.toUpperCase());
}

// ═══════════════════════════════════════════════════════════
//  BEEN THERE & RATING
// ═══════════════════════════════════════════════════════════
function updateStaySection(id) {
  var stay = state.stays[id];
  var t = getT();
  var beenBtn = document.getElementById('detail-been-there');
  var ratingDiv = document.getElementById('detail-rating');
  var ratingText = document.getElementById('rating-text');
  var stars = document.querySelectorAll('#star-rating i');

  if (stay) {
    var r = stay.rating || 0;
    beenBtn.classList.add('active');
    beenBtn.innerHTML = '<i class="fas ' + (state.pinStyle === 'pushpin' ? 'fa-thumbtack' : 'fa-check-circle') + '"></i> ' + t.beenThereDone;
    ratingDiv.style.display = 'flex';
    stars.forEach(function(s, i) {
      s.className = i < r ? 'fas fa-star active' : 'far fa-star';
    });
    ratingText.textContent = r > 0
      ? (r + '/5' + (stay.date ? ' \u00B7 ' + stay.date : ''))
      : (t.optionalRatingHint + (stay.date ? ' \u00B7 ' + stay.date : ''));
  } else {
    beenBtn.classList.remove('active');
    beenBtn.innerHTML = '<i class="fas fa-suitcase"></i> ' + t.beenThere;
    ratingDiv.style.display = 'none';
    stars.forEach(function(s) { s.className = 'far fa-star'; });
    ratingText.textContent = '';
  }
}

function syncPinStyleUI() {
  var t = getT();
  var isPushpin = state.pinStyle === 'pushpin';
  var dot = document.getElementById('legend-visited-dot');
  if (dot) {
    dot.classList.toggle('is-pushpin', isPushpin);
    dot.innerHTML = '<i class="fas ' + (isPushpin ? 'fa-thumbtack' : 'fa-check') + '" style="font-size:7px"></i>';
  }
  var titleEl = document.getElementById('legend-style-title');
  if (titleEl) titleEl.textContent = t.pinStyleLabel;
  document.querySelectorAll('[data-pin-style]').forEach(function(btn) {
    var st = btn.dataset.pinStyle;
    btn.classList.toggle('active', st === state.pinStyle);
    var sp = btn.querySelector('span');
    if (sp) sp.textContent = st === 'pushpin' ? t.pinStylePushpin : t.pinStyleSeal;
  });
}

function setVisitedPinStyle(style) {
  if (style !== 'pushpin' && style !== 'seal') return;
  state.pinStyle = style;
  localStorage.setItem('asia-luxury-pin-style', style);
  syncPinStyleUI();
  updateMapMarkers();
  renderStays();
  if (state.currentProperty && document.getElementById('detail-panel').classList.contains('open')) {
    updateStaySection(state.currentProperty.id);
  }
  if (state.currentProperty) {
    var m = state.markers[state.currentProperty.id];
    if (m && m.isPopupOpen && m.isPopupOpen()) {
      m.setPopupContent(buildPopupHTML(state.currentProperty));
    }
  }
  if (document.getElementById('list-overlay').classList.contains('open')) {
    renderListOverlay();
  }
}

function getCollectorTier(count) {
  var isZh = LANG === 'zh-TW';
  var tiers = [
    { min: 1, next: 3, en: 'First Stamp', zh: '\u521d\u555f\u884c\u65c5' },
    { min: 3, next: 6, en: 'Discerning Traveler', zh: '\u54c1\u5473\u884c\u5bb6' },
    { min: 6, next: 15, en: 'Grand Connoisseur', zh: '\u5962\u83ef\u9451\u8cde\u5bb6' },
    { min: 15, next: 30, en: 'Asia Luminary', zh: '\u4e9e\u6d32\u540d\u5bbf\u6536\u85cf\u5bb6' },
    { min: 30, next: null, en: 'Master Collector', zh: '\u6bbf\u5802\u7d1a\u65c5\u5bbf\u5927\u5e2b' }
  ];
  var current = tiers[0];
  for (var i = 0; i < tiers.length; i++) {
    if (count >= tiers[i].min) current = tiers[i];
  }
  var nextTier = null;
  for (var j = 0; j < tiers.length; j++) {
    if (tiers[j].min > count) { nextTier = tiers[j]; break; }
  }
  return {
    name: isZh ? current.zh : current.en,
    nextName: nextTier ? (isZh ? nextTier.zh : nextTier.en) : null,
    nextTarget: nextTier ? nextTier.min : null,
    prevTarget: current.min
  };
}

function playStampChime() {
  try {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    var ctx = new AudioCtx();
    var now = ctx.currentTime;
    [587.33, 880.0].forEach(function(freq, idx) {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.065);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.065);
      gain.gain.exponentialRampToValueAtTime(0.055, now + idx * 0.065 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.065 + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.065);
      osc.stop(now + idx * 0.065 + 0.38);
    });
    setTimeout(function() { if (ctx.close) ctx.close(); }, 600);
  } catch (e) {}
}

function spawnStampBurst(el) {
  if (!el || !el.getBoundingClientRect) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var rect = el.getBoundingClientRect();
  var cx = rect.left + rect.width / 2;
  var cy = rect.top + rect.height / 2;
  var colors = state.pinStyle === 'pushpin'
    ? ['#DFC178', '#C82D3F', '#F5E1A4', '#B69140']
    : ['#DFC178', '#B69140', '#0D825D', '#F5E1A4'];
  for (var i = 0; i < 8; i++) {
    var angle = (Math.PI * 2 * i) / 8 + (Math.random() * 0.25 - 0.12);
    var dist = 24 + Math.random() * 18;
    var dot = document.createElement('span');
    dot.className = 'stamp-burst-dot';
    dot.style.left = cx + 'px';
    dot.style.top = cy + 'px';
    dot.style.background = colors[i % colors.length];
    dot.style.setProperty('--dx', Math.round(Math.cos(angle) * dist) + 'px');
    dot.style.setProperty('--dy', Math.round(Math.sin(angle) * dist) + 'px');
    document.body.appendChild(dot);
    setTimeout(function(node) { if (node && node.parentNode) node.parentNode.removeChild(node); }, 620, dot);
  }
}

function toggleBeenThere(id, triggerEl) {
  var prop = asiaLuxuryProperties.find(function(p) { return p.id === id; });
  if (!prop) return;
  var t = getT();
  var wasVisited = !!state.stays[id];

  var hadCountryBefore = false;
  if (!wasVisited) {
    Object.keys(state.stays).forEach(function(sid) {
      var sp = asiaLuxuryProperties.find(function(p) { return p.id === parseInt(sid, 10); });
      if (sp && sp.country === prop.country) hadCountryBefore = true;
    });
  }

  if (wasVisited) {
    delete state.stays[id];
    showToast(t.removedStays);
  } else {
    state.stays[id] = { rating: 0, date: new Date().toISOString().slice(0, 7) };
    playStampChime();
    spawnStampBurst(triggerEl);
    var totalStays = Object.keys(state.stays).length;
    if (!hadCountryBefore) {
      showToast(t.newCountryPrefix + ' ' + getPropCountry(prop) + '! \u00B7 ' + totalStays + ' ' + t.stayedCountSuffix);
    } else if (totalStays === 3 || totalStays === 6 || totalStays === 15 || totalStays === 30) {
      var tier = getCollectorTier(totalStays);
      showToast('\u2605 ' + tier.name + ' \u00B7 ' + totalStays + ' ' + t.stayedCountSuffix);
    } else {
      showToast(t.markedVisited);
    }
  }

  localStorage.setItem('asia-luxury-stays', JSON.stringify(state.stays));
  if (state.currentProperty && state.currentProperty.id === id) updateStaySection(id);
  updateStaysCount();
  renderStays();
  updateMapMarkers(wasVisited ? null : id);
  applyFilters();

  var marker = state.markers[id];
  if (marker && marker.isPopupOpen && marker.isPopupOpen()) {
    marker.setPopupContent(buildPopupHTML(prop));
  }
}

document.getElementById('detail-been-there').addEventListener('click', function() {
  if (!state.currentProperty) return;
  toggleBeenThere(state.currentProperty.id, this);
});

document.getElementById('star-rating').addEventListener('click', function(e) {
  var star = e.target.closest('i');
  if (!star || !state.currentProperty) return;
  var rating = parseInt(star.dataset.star, 10);
  var id = state.currentProperty.id;
  if (!state.stays[id]) return;
  // Tap the currently selected star again to clear rating back to unrated (0)
  state.stays[id].rating = state.stays[id].rating === rating ? 0 : rating;
  localStorage.setItem('asia-luxury-stays', JSON.stringify(state.stays));
  updateStaySection(id);
  renderStays();
  updateMapMarkers();
  var marker = state.markers[id];
  if (marker && marker.isPopupOpen && marker.isPopupOpen()) {
    marker.setPopupContent(buildPopupHTML(state.currentProperty));
  }
});

document.getElementById('star-rating').addEventListener('mouseover', function(e) {
  var star = e.target.closest('i');
  if (!star) return;
  var rating = parseInt(star.dataset.star, 10);
  document.querySelectorAll('#star-rating i').forEach(function(s, i) {
    s.className = i < rating ? 'fas fa-star hover' : 'far fa-star';
  });
});

document.getElementById('star-rating').addEventListener('mouseout', function() {
  if (!state.currentProperty) return;
  var stay = state.stays[state.currentProperty.id];
  if (!stay) return;
  document.querySelectorAll('#star-rating i').forEach(function(s, i) {
    s.className = i < stay.rating ? 'fas fa-star active' : 'far fa-star';
  });
});

// ═══════════════════════════════════════════════════════════
//  MY STAYS & PASSPORT COLLECTOR PROGRESS
// ═══════════════════════════════════════════════════════════
function updateStaysCount() {
  var el = document.getElementById('stays-count');
  if (el) el.textContent = Object.keys(state.stays).length;
}

function showMyVisitedPins() {
  state.filters.stayedOnly = !state.filters.stayedOnly;
  applyFilters();
  renderStays();
  if (state.filters.stayedOnly) {
    var coords = [];
    Object.keys(state.stays).forEach(function(id) {
      var p = asiaLuxuryProperties.find(function(x) { return x.id === parseInt(id, 10); });
      if (p) coords.push([p.lat, p.lng]);
    });
    if (coords.length === 1) {
      map.setView(coords[0], 12, { animate: true });
    } else if (coords.length > 1) {
      map.fitBounds(L.latLngBounds(coords), { padding: [55, 55], maxZoom: 12 });
    }
    if (isMobile()) closeSidebar();
  }
}

function renderStays() {
  var container = document.getElementById('stays-content');
  var stayIds = Object.keys(state.stays);
  var t = getT();

  if (stayIds.length === 0) {
    container.innerHTML = '<div class="shortlist-empty"><i class="fas fa-suitcase"></i><p>' + t.staysEmpty + '</p></div>';
    return;
  }

  var stays = stayIds.map(function(id) {
    var prop = asiaLuxuryProperties.find(function(p) { return p.id === parseInt(id, 10); });
    return prop ? { prop: prop, stay: state.stays[id] } : null;
  }).filter(Boolean).sort(function(a, b) {
    return (b.stay.rating || 0) - (a.stay.rating || 0) || a.prop.name.localeCompare(b.prop.name);
  });

  var isPushpin = state.pinStyle === 'pushpin';
  var pinDotStyle = isPushpin
    ? 'background:linear-gradient(145deg,#C82D3F,#861624);border:1.5px solid #F0D588;'
    : 'background:linear-gradient(145deg,#0D7D59,#074F38);border:1.5px solid #D8B25E;';

  var items = stays.map(function(entry) {
    var prop = entry.prop, stay = entry.stay;
    var r = stay.rating || 0;
    var ratingRowHTML = '';
    if (r > 0) {
      var starsHTML = '';
      for (var i = 0; i < 5; i++) {
        starsHTML += '<i class="' + (i < r ? 'fas' : 'far') + ' fa-star" style="font-size:13px;color:' + (i < r ? '#E59D1C' : '#D4CFC4') + '"></i>';
      }
      ratingRowHTML = '<div style="margin-top:4px;display:flex;align-items:center;gap:6px;">' + starsHTML +
        '<span style="font-size:10.5px;color:#888E99;">' + r + '/5' + (stay.date ? ' \u00B7 ' + stay.date : '') + '</span></div>';
    } else {
      ratingRowHTML = '<div style="margin-top:4px;font-size:10.5px;color:#888E99;">' +
        t.unratedLabel + (stay.date ? ' \u00B7 ' + stay.date : '') + '</div>';
    }
    return '<div class="shortlist-item" onclick="openDetail(' + prop.id + ')">' +
      '<div class="sl-pin" style="' + pinDotStyle + '"></div>' +
      '<div class="sl-info"><div class="sl-name">' + getPropName(prop) + '</div><div class="sl-city">' + getPropCity(prop) + ', ' + getPropCountry(prop) + '</div>' +
      ratingRowHTML + '</div>' +
      '<button class="sl-remove" onclick="event.stopPropagation(); removeStay(' + prop.id + ')" title="Remove"><i class="fas fa-times"></i></button></div>';
  }).join('');

  var ratedStays = stays.filter(function(s) { return (s.stay.rating || 0) > 0; });
  var avgRatingText = ratedStays.length > 0
    ? ('\u2605 ' + (ratedStays.reduce(function(sum, s) { return sum + s.stay.rating; }, 0) / ratedStays.length).toFixed(1) + '/5')
    : '';
  var totalKeys = stays.reduce(function(sum, s) { return sum + (s.prop.michelinKeys || 0); }, 0);
  var countries = [];
  stays.forEach(function(s) {
    var cName = getPropCountry(s.prop);
    if (countries.indexOf(cName) === -1) countries.push(cName);
  });

  var allCountries = {};
  asiaLuxuryProperties.forEach(function(p) { allCountries[p.country] = true; });
  var totalCountryCount = Object.keys(allCountries).length;

  var tier = getCollectorTier(stays.length);
  var pct = tier.nextTarget
    ? Math.min(100, Math.round(((stays.length - tier.prevTarget + 1) / (tier.nextTarget - tier.prevTarget + 1)) * 100))
    : 100;
  var progressLabel = tier.nextTarget
    ? (t.nextRankPrefix + ' ' + tier.nextName + ' (' + (tier.nextTarget - stays.length) + ' ' + t.moreStays + ')')
    : t.maxRankReached;

  var passportHTML =
    '<div class="passport-card">' +
      '<div class="passport-top">' +
        '<div>' +
          '<div class="passport-kicker">' + t.passportKicker + '</div>' +
          '<div class="passport-tier">' + tier.name + '</div>' +
        '</div>' +
        '<div class="passport-seal' + (isPushpin ? ' is-pushpin' : '') + '" aria-hidden="true"><i class="fas ' + (isPushpin ? 'fa-thumbtack' : 'fa-check') + '"></i></div>' +
      '</div>' +
      '<div class="passport-metrics">' +
        '<span><strong>' + stays.length + '</strong> / ' + asiaLuxuryProperties.length + ' ' + t.properties + '</span>' +
        '<span class="passport-sep">\u00B7</span>' +
        '<span><strong>' + countries.length + '</strong> / ' + totalCountryCount + ' ' + (countries.length === 1 ? t.countryLabel : t.countriesLabel) + '</span>' +
        (totalKeys > 0 ? '<span class="passport-sep">\u00B7</span><span><strong>' + totalKeys + '</strong> ' + t.keysStayed + '</span>' : '') +
      '</div>' +
      '<div class="passport-bar-wrap">' +
        '<div class="passport-bar-track"><div class="passport-bar-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="passport-bar-meta"><span>' + progressLabel + '</span>' + (avgRatingText ? '<span>' + avgRatingText + '</span>' : '') + '</div>' +
      '</div>' +
      '<button class="passport-show-btn" onclick="showMyVisitedPins()">' +
        '<i class="fas fa-thumbtack"></i> ' + (state.filters.stayedOnly ? t.showAllPins : t.showMyPins) +
      '</button>' +
      '<div class="passport-style-row">' +
        '<span class="passport-style-label">' + t.pinStyleLabel + '</span>' +
        '<div class="pin-style-switch">' +
          '<button type="button" data-pin-style="pushpin" class="' + (isPushpin ? 'active' : '') + '" onclick="setVisitedPinStyle(\'pushpin\')"><i class="fas fa-thumbtack"></i> <span>' + t.pinStylePushpin + '</span></button>' +
          '<button type="button" data-pin-style="seal" class="' + (!isPushpin ? 'active' : '') + '" onclick="setVisitedPinStyle(\'seal\')"><i class="fas fa-check"></i> <span>' + t.pinStyleSeal + '</span></button>' +
        '</div>' +
      '</div>' +
    '</div>';

  container.innerHTML = passportHTML +
    items + '<div class="export-btns">' +
    '<button class="export-btn" onclick="exportStays(\'csv\')"><i class="fas fa-file-csv"></i> ' + t.exportCSV + '</button>' +
    '<button class="export-btn" onclick="exportStays(\'json\')"><i class="fas fa-code"></i> ' + t.exportJSON + '</button></div>';
}

function removeStay(id) {
  delete state.stays[id];
  localStorage.setItem('asia-luxury-stays', JSON.stringify(state.stays));
  updateStaysCount();
  renderStays();
  updateMapMarkers();
  applyFilters();
  if (state.currentProperty && state.currentProperty.id === id) updateStaySection(id);
  showToast(getT().removedStays);
}

function exportStays(format) {
  var stayIds = Object.keys(state.stays);
  if (stayIds.length === 0) return;
  var items = stayIds.map(function(id) {
    var prop = asiaLuxuryProperties.find(function(p) { return p.id === parseInt(id, 10); });
    if (!prop) return null;
    return Object.assign({}, prop, { myRating: state.stays[id].rating || null, stayDate: state.stays[id].date });
  }).filter(Boolean);

  var blob, filename;
  if (format === 'csv') {
    var headers = ['Name', 'City', 'Country', 'Type', 'Michelin Keys', 'Programs', 'Open Year', 'Private Onsen', 'My Rating', 'Stay Date', 'Latitude', 'Longitude'];
    var rows = items.map(function(p) {
      return ['"' + p.name + '"', p.city, p.country, p.type, p.michelinKeys, '"' + p.programs.join('; ') + '"', p.openYear || '', p.privateOnsen ? 'Yes' : 'No', p.myRating || '', p.stayDate, p.lat, p.lng];
    });
    var csv = [headers.join(',')].concat(rows.map(function(r) { return r.join(','); })).join('\n');
    blob = new Blob([csv], { type: 'text/csv' });
    filename = 'my-hotel-stays.csv';
  } else {
    blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
    filename = 'my-hotel-stays.json';
  }
  var url = URL.createObjectURL(blob);
  var a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click();
  document.body.removeChild(a); URL.revokeObjectURL(url);
  showToast(getT().staysExported + ' ' + format.toUpperCase());
}

function updateMapMarkers(justStampedId) {
  asiaLuxuryProperties.forEach(function(prop) {
    var marker = state.markers[prop.id];
    if (marker) {
      var isVisited = !!state.stays[prop.id];
      marker.setIcon(createMarkerIcon(prop, justStampedId === prop.id));
      marker.setZIndexOffset(isVisited ? 650 : 0);
    }
  });
  if (markerClusterGroup && markerClusterGroup.refreshClusters) {
    markerClusterGroup.refreshClusters();
  }
}

// ═══════════════════════════════════════════════════════════
//  TABS & SIDEBAR
// ═══════════════════════════════════════════════════════════
document.querySelectorAll('.tab-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.tab-btn').forEach(function(b) { b.classList.remove('active'); });
    document.querySelectorAll('.tab-content').forEach(function(tc) { tc.classList.remove('active'); });
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
});

function isMobile() { return window.innerWidth <= 768; }

function openSidebar() {
  document.getElementById('sidebar').classList.remove('collapsed');
  if (isMobile()) document.getElementById('sidebar-overlay').classList.add('visible');
  setTimeout(function() { map.invalidateSize(); }, 350);
}

function closeSidebar() {
  document.getElementById('sidebar').classList.add('collapsed');
  document.getElementById('sidebar-overlay').classList.remove('visible');
  setTimeout(function() { map.invalidateSize(); }, 350);
}

document.getElementById('sidebar-toggle').addEventListener('click', function() {
  var sidebar = document.getElementById('sidebar');
  if (sidebar.classList.contains('collapsed')) openSidebar();
  else closeSidebar();
});

document.getElementById('sidebar-overlay').addEventListener('click', closeSidebar);

map.on('click', function() {
  if (isMobile() && !document.getElementById('sidebar').classList.contains('collapsed')) closeSidebar();
});

map.on('moveend', function() {
  if (document.getElementById('list-overlay').classList.contains('open')) renderListOverlay();
});

if (isMobile()) document.getElementById('sidebar').classList.add('collapsed');

window.addEventListener('resize', function() {
  if (!isMobile()) {
    document.getElementById('sidebar-overlay').classList.remove('visible');
    document.getElementById('sidebar').classList.remove('collapsed');
  }
  setTimeout(function() { map.invalidateSize(); }, 120);
});

// ═══════════════════════════════════════════════════════════
//  TOAST
// ═══════════════════════════════════════════════════════════
function showToast(msg) {
  var toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.add('show');
  setTimeout(function() { toast.classList.remove('show'); }, 2400);
}

// ═══════════════════════════════════════════════════════════
//  LIST VIEW (Viewport-Filtered Responsive Grid)
// ═══════════════════════════════════════════════════════════
function openListView() {
  document.getElementById('list-overlay').classList.add('open');
  document.getElementById('list-toggle').classList.add('active');
  renderListOverlay();
}

function closeListView() {
  document.getElementById('list-overlay').classList.remove('open');
  document.getElementById('list-toggle').classList.remove('active');
}

function renderListOverlay() {
  var container = document.getElementById('list-overlay-body');
  var countEl = document.getElementById('list-overlay-count');
  var sortSelect = document.getElementById('list-sort');
  var t = getT();

  var bounds = map.getBounds();
  var filtered = asiaLuxuryProperties.filter(function(p) {
    if (!matchesFilter(p)) return false;
    return bounds.contains([p.lat, p.lng]);
  });

  var sortBy = sortSelect.value;
  filtered.sort(function(a, b) {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'country') return a.country.localeCompare(b.country) || a.name.localeCompare(b.name);
    if (sortBy === 'michelinKeys') return b.michelinKeys - a.michelinKeys || a.name.localeCompare(b.name);
    if (sortBy === 'city') return a.city.localeCompare(b.city) || a.name.localeCompare(b.name);
    if (sortBy === 'newest') return (b.openYear || 0) - (a.openYear || 0) || a.name.localeCompare(b.name);
    if (sortBy === 'oldest') return (a.openYear || 9999) - (b.openYear || 9999) || a.name.localeCompare(b.name);
    if (sortBy === 'myRating') {
      var ra = state.stays[a.id] ? (state.stays[a.id].rating || 0) : -1;
      var rb = state.stays[b.id] ? (state.stays[b.id].rating || 0) : -1;
      return rb - ra || a.name.localeCompare(b.name);
    }
    return 0;
  });

  countEl.textContent = filtered.length + ' ' + t.propertiesInView;

  if (filtered.length === 0) {
    container.innerHTML = '<div class="shortlist-empty"><i class="fas fa-search"></i><p>' + t.noMatch + '</p></div>';
    return;
  }

  var cardsHTML = filtered.map(function(prop) {
    var mc = getMarkerColor(prop);
    var isSaved = state.shortlist.indexOf(prop.id) !== -1;
    var stay = state.stays[prop.id];
    var badges = getProgramBadges(prop);
    var chainBadges = prop.chains.map(function(c) { return { text: getChainLabel(c), cls: 'chain' }; });
    var allBadges = badges.concat(chainBadges);

    var yearBadge = '';
    if (prop.openYear) {
      var age = 2026 - prop.openYear;
      var cls = 'established';
      var label = prop.openYear + ' \u00B7 ' + age + t.yearsLabel;
      if (age <= 2) { cls = 'new'; label = prop.openYear + ' \u00B7 ' + t.newLabel; }
      else if (age <= 5) { cls = 'recent'; }
      else if (age > 50) { cls = 'historic'; label = prop.openYear + ' \u00B7 ' + t.historicLabel; }
      yearBadge = '<span class="list-card-year ' + cls + '">' + label + '</span>';
    }

    var onsenBadge = prop.privateOnsen
      ? '<span class="list-card-onsen"><i class="fas fa-hot-tub"></i> ' + t.privateOnsen + '</span>'
      : '';

    var seasonBadge = '';
    if (state.filters.travelMonth > 0 && seasonalIndex[String(prop.id)]) {
      var sInf = seasonalIndex[String(prop.id)];
      var sr = sInf.r[state.filters.travelMonth - 1];
      var mLbl = getMonthShort(state.filters.travelMonth);
      var rText = sr === 3 ? getT().primeLabel : sr === 2 ? getT().shoulderLabel : sr === 0 ? getT().closedLabel : getT().avoidLabel;
      seasonBadge = '<span class="list-card-season r' + sr + '">' + mLbl + ' \u00B7 ' + (sr > 0 ? sr + '/3 ' : '') + rText + '</span>';
    }
    var stayBadge = '';
    if (stay) {
      var starsHTML = '';
      if ((stay.rating || 0) > 0) {
        starsHTML = ' ';
        for (var i = 0; i < 5; i++) {
          starsHTML += '<i class="' + (i < stay.rating ? 'fas' : 'far') + ' fa-star" style="font-size:9px;color:' + (i < stay.rating ? '#E59D1C' : '#D4CFC4') + '"></i>';
        }
      }
      var sbIcon = state.pinStyle === 'pushpin' ? 'fa-thumbtack' : 'fa-check-circle';
      stayBadge = '<span class="stay-badge"><i class="fas ' + sbIcon + '"></i> ' + t.beenThereDone + starsHTML + '</span>';
    }

    return '<div class="list-card" onclick="openDetail(' + prop.id + '); closeListView();">' +
      '<div class="list-card-pin" style="background:' + mc.color + '"></div>' +
      '<div class="list-card-info">' +
      '<div class="list-card-name">' + getPropName(prop) + '</div>' +
      '<div class="list-card-location"><i class="fas fa-map-marker-alt"></i> ' + getPropCity(prop) + ', ' + getPropCountry(prop) + ' \u00B7 ' + getTypeLabel(prop.type) + '</div>' +
      '<div class="list-card-badges">' + allBadges.map(function(b) { return '<span class="list-card-badge ' + b.cls + '">' + b.text + '</span>'; }).join('') + '</div>' +
      ((yearBadge || onsenBadge || stayBadge || seasonBadge) ? '<div class="list-card-meta">' + seasonBadge + yearBadge + onsenBadge + stayBadge + '</div>' : '') +
      '<div class="list-card-highlight">' + getPropHighlight(prop) + '</div></div>' +
      '<button class="list-card-heart ' + (isSaved ? 'saved' : '') + '" onclick="event.stopPropagation(); toggleShortlistFromList(' + prop.id + ')" title="' + (isSaved ? t.saved : t.saveToTrip) + '"><i class="' + (isSaved ? 'fas' : 'far') + ' fa-heart"></i></button></div>';
  }).join('');

  container.innerHTML = '<div class="list-grid">' + cardsHTML + '</div>';
}

function toggleShortlistFromList(id) {
  var idx = state.shortlist.indexOf(id);
  if (idx > -1) {
    state.shortlist.splice(idx, 1);
    showToast(getT().removedShortlist);
  } else {
    state.shortlist.push(id);
    showToast(getT().savedShortlist);
  }
  localStorage.setItem('asia-luxury-shortlist', JSON.stringify(state.shortlist));
  updateShortlistCount();
  renderShortlist();
  if (document.getElementById('list-overlay').classList.contains('open')) renderListOverlay();
  if (state.currentProperty && state.currentProperty.id === id) updateSaveButton(id);
}

document.getElementById('list-toggle').addEventListener('click', function() {
  if (document.getElementById('list-overlay').classList.contains('open')) closeListView();
  else openListView();
});

document.getElementById('list-overlay-close').addEventListener('click', closeListView);
document.getElementById('list-sort').addEventListener('change', renderListOverlay);

// ═══════════════════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════════════════
applyLanguage();
createMarkers();
renderFilters();
applyFilters();
renderShortlist();
updateShortlistCount();
renderStays();
updateStaysCount();

// ═══════════════════════════════════════════════════════════
//  V1.2 SEASONAL CULTURAL GUIDE & TRAVEL MONTH MODULE
// ═══════════════════════════════════════════════════════════
var seasonalIndex = {};
var seasonalCache = {};

Object.assign(i18n['en'], {
  anyMonth: 'Any Month',
  seasonalGuideTitle: 'Seasonal & Cultural Guide',
  primeLabel: 'Prime',
  shoulderLabel: 'Good / Shoulder',
  avoidLabel: 'Low Season',
  closedLabel: 'Closed',
  crowdsLow: 'Low Crowds',
  crowdsMod: 'Moderate Crowds',
  crowdsHigh: 'High Crowds',
  crowdsPeak: 'Peak Crowds',
  rainLow: 'Low Rain',
  rainMod: 'Mod. Rain',
  rainHigh: 'High Rain',
  upcomingEvents: 'Upcoming Dated Events',
  topExperiences: 'Top Cultural Experiences',
  insiderTipLabel: 'Insider Tip:',
  scopeOnProperty: 'On-Property',
  scopeConcierge: 'Concierge Access',
  scopeNearby: 'Nearby Cultural',
  prime3Only: '3\u2605 Prime',
  loadingGuide: 'Loading seasonal guide...'
});

Object.assign(i18n['zh-TW'], {
  anyMonth: '\u4efb\u4f55\u6708\u4efd',
  seasonalGuideTitle: '\u5b63\u7bc0\u8207\u6df1\u5ea6\u6587\u5316\u6307\u5357',
  primeLabel: '\u6700\u4f73\u5b63\u7bc0',
  shoulderLabel: '\u5e73\u5b63\u4f73\u9078',
  avoidLabel: '\u5b63\u7bc0\u8f03\u5f31',
  closedLabel: '\u4f11\u9928',
  crowdsLow: '\u4eba\u6f6e\u5c11',
  crowdsMod: '\u4eba\u6f6e\u9069\u4e2d',
  crowdsHigh: '\u4eba\u6f6e\u8f03\u591a',
  crowdsPeak: '\u65fa\u5b63\u5c16\u5cf0',
  rainLow: '\u5c11\u96e8',
  rainMod: '\u9069\u4e2d\u964d\u96e8',
  rainHigh: '\u591a\u96e8',
  upcomingEvents: '\u8fd1\u671f\u9650\u5b9a\u6d3b\u52d5',
  topExperiences: '\u7cbe\u9078\u6587\u5316\u9ad4\u9a57',
  insiderTipLabel: '\u884c\u5bb6\u5efa\u8b70\uff1a',
  scopeOnProperty: '\u9928\u5167\u9ad4\u9a57',
  scopeConcierge: '\u79ae\u8cd3\u79c1\u623f',
  scopeNearby: '\u5468\u908a\u6587\u5316',
  prime3Only: '3\u2605 \u6700\u4f73',
  loadingGuide: '\u8f09\u5165\u5b63\u7bc0\u6307\u5357\u4e2d...'
});

var MONTH_SHORT_EN = ['','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
var MONTH_SHORT_ZH = ['','1\u6708','2\u6708','3\u6708','4\u6708','5\u6708','6\u6708','7\u6708','8\u6708','9\u6708','10\u6708','11\u6708','12\u6708'];
function getMonthShort(m) { return LANG === 'zh-TW' ? MONTH_SHORT_ZH[m] : MONTH_SHORT_EN[m]; }

function syncSeasonalLang() {
  var t = getT();
  var ms = document.getElementById('month-select');
  if (ms) {
    var prev = ms.value || '0';
    var opts = '<option value="0">' + t.anyMonth + '</option>';
    for (var m = 1; m <= 12; m++) opts += '<option value="' + m + '">' + getMonthShort(m) + '</option>';
    ms.innerHTML = opts;
    ms.value = prev;
  }
  var pp = document.getElementById('prime-month-pill');
  if (pp && pp.querySelector('span')) pp.querySelector('span').textContent = t.prime3Only;
  if (state.currentProperty && document.getElementById('detail-panel').classList.contains('open')) {
    renderDetailSeasonal(state.currentProperty);
  }
}

var _origApplyLanguage = applyLanguage;
applyLanguage = function() {
  _origApplyLanguage();
  syncSeasonalLang();
};

var _origToggleLanguage = toggleLanguage;
toggleLanguage = function() {
  _origToggleLanguage();
  syncSeasonalLang();
};

var monthSel = document.getElementById('month-select');
if (monthSel) {
  monthSel.addEventListener('change', function(e) {
    var val = parseInt(e.target.value, 10) || 0;
    state.filters.travelMonth = val;
    if (val === 0) state.filters.primeMonthOnly = false;
    var pill = document.getElementById('month-select-pill');
    if (pill) pill.classList.toggle('active', val > 0);
    updateMapMarkers();
    applyFilters(false);
  });
}

function renderDetailSeasonal(prop, selectedMonth) {
  var box = document.getElementById('detail-seasonal');
  if (!box) return;
  var idx = seasonalIndex[String(prop.id)];
  if (!idx) {
    box.style.display = 'none';
    box.innerHTML = '';
    return;
  }
  box.style.display = 'block';
  var t = getT();

  var activeM = selectedMonth || (state.filters.travelMonth > 0 ? state.filters.travelMonth : (idx.best && idx.best[0]) || (new Date().getMonth() + 1));

  function draw(guide) {
    var stripHTML = '';
    for (var m = 1; m <= 12; m++) {
      var r = idx.r[m - 1];
      var st = idx.s ? idx.s[m - 1] : 'o';
      var cls = st === 'c' ? 'r0' : ('r' + r);
      var sel = m === activeM ? ' selected' : '';
      var scoreLbl = st === 'c' ? '\u00D7' : (r === 3 ? '\u26053' : String(r));
      stripHTML += '<button class="month-cell ' + cls + sel + '" data-m="' + m + '"><span class="m-abbr">' + getMonthShort(m) + '</span><span class="m-score">' + scoreLbl + '</span></button>';
    }

    var bodyHTML = '';
    if (!guide) {
      bodyHTML = '<div style="font-size:12px;color:var(--text-muted);padding:8px 0;">' + t.loadingGuide + '</div>';
    } else {
      var mo = guide.months[String(activeM)];
      var rateCls = mo.propertyStatus === 'closed' ? 'rate-1' : ('rate-' + mo.visitRating);
      var rateTxt = mo.propertyStatus === 'closed' ? t.closedLabel : (mo.visitRating === 3 ? ('3/3 ' + t.primeLabel) : mo.visitRating === 2 ? ('2/3 ' + t.shoulderLabel) : ('1/3 ' + t.avoidLabel));
      var crowdMap = { low: t.crowdsLow, moderate: t.crowdsMod, high: t.crowdsHigh, peak: t.crowdsPeak };
      var rainMap = { low: t.rainLow, moderate: t.rainMod, high: t.rainHigh };
      var w = mo.weather || {};

      var todayISO = new Date().toISOString().slice(0, 10);
      var activeEvents = (mo.oneTimeEvents || []).filter(function(ev) {
        return !ev.endDate || ev.endDate >= todayISO;
      });

      var eventsHTML = activeEvents.length ? ('<div class="s-subhead"><i class="fas fa-star"></i> ' + t.upcomingEvents + '</div>' + activeEvents.map(function(ev) {
        return '<div class="s-event"><div class="s-event-dates">' + ev.startDate + (ev.endDate && ev.endDate !== ev.startDate ? ' \u2013 ' + ev.endDate : '') + '</div><div class="s-event-title">' + ev.title + '</div><div class="s-event-note">' + ev.note + '</div></div>';
      }).join('')) : '';

      var scopeLbl = { 'on-property': t.scopeOnProperty, 'concierge-access': t.scopeConcierge, 'nearby-cultural': t.scopeNearby };
      var actsHTML = (mo.topActivities && mo.topActivities.length) ? ('<div class="s-subhead"><i class="fas fa-compass"></i> ' + t.topExperiences + '</div>' + mo.topActivities.map(function(a) {
        return '<div class="s-activity"><div class="s-act-head"><span class="s-act-title">' + a.title + '</span><span class="s-scope ' + a.scope + '">' + (scopeLbl[a.scope] || a.scope) + '</span></div><div class="s-act-detail">' + a.detail + '</div></div>';
      }).join('')) : '';

      var tagZhMap = {
        'cherry-blossom': '\u8cde\u6afb', 'autumn-foliage': '\u8cde\u6953', 'festivals': '\u796d\u5178\u6176\u5178',
        'culinary-peak': '\u65ec\u5473\u7f8e\u98df', 'onsen-season': '\u540d\u6e6f\u6ce1\u6e6f', 'beach-weather': '\u6d77\u6ff1\u5ea6\u5047',
        'ski-snow': '\u96ea\u666f\u7c89\u96ea', 'wildlife-nature': '\u81ea\u7136\u79d8\u5883', 'art-design': '\u85dd\u8853\u5efa\u7bc9',
        'wellness-retreat': '\u8eab\u5fc3\u7642\u7652', 'shoulder-sweet-spot': '\u5e73\u5b63\u79d8\u5883', 'monsoon-risk': '\u96e8\u5b63\u98a8\u96aa',
        'extreme-heat': '\u9177\u6691\u7559\u610f', 'seasonal-closure': '\u5b63\u7bc0\u4f11\u9928'
      };
      var tagsHTML = (mo.tags || []).map(function(tg) {
        var lbl = (LANG === 'zh-TW' && tagZhMap[tg]) ? tagZhMap[tg] : tg.replace(/-/g, ' ');
        return '<span class="s-tag">#' + lbl + '</span>';
      }).join('');

      bodyHTML = '<div class="seasonal-card">' +
        '<div class="seasonal-card-top"><div class="seasonal-month-name">' + mo.monthName + '</div></div>' +
        '<div class="seasonal-pills">' +
        '<span class="s-pill ' + rateCls + '">' + rateTxt + '</span>' +
        '<span class="s-pill crowd"><i class="fas fa-users"></i> ' + (crowdMap[mo.crowdLevel] || mo.crowdLevel) + '</span>' +
        '<span class="s-pill weather"><i class="fas fa-cloud-sun"></i> ' + w.tempMinC + '\u2013' + w.tempMaxC + '\u00B0C \u00B7 ' + (rainMap[w.rainLevel] || '') + '</span>' +
        '</div>' +
        (tagsHTML ? '<div class="s-tags">' + tagsHTML + '</div>' : '') +
        '<div class="s-reason">' + mo.ratingReason + '</div>' +
        '<div class="s-body">' + mo.seasonalHighlights + '</div>' +
        eventsHTML + actsHTML +
        (mo.insiderTip ? '<div class="s-tip"><strong><i class="fas fa-lightbulb"></i> ' + t.insiderTipLabel + '</strong> ' + mo.insiderTip + '</div>' : '') +
        '</div>';
    }

    box.innerHTML = '<div class="seasonal-header"><div class="seasonal-title"><i class="fas fa-calendar-check"></i> ' + t.seasonalGuideTitle + '</div></div>' +
      (guide && guide.annualOverview ? '<div class="seasonal-overview">' + guide.annualOverview + '</div>' : '') +
      '<div class="month-strip">' + stripHTML + '</div>' +
      bodyHTML;

    box.querySelectorAll('.month-cell').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var m = parseInt(btn.dataset.m, 10);
        renderDetailSeasonal(prop, m);
      });
    });
  }

  var cacheKey = LANG + ':' + prop.id;
  if (seasonalCache[cacheKey]) {
    draw(seasonalCache[cacheKey]);
  } else {
    draw(null);
    var primaryUrl = (LANG === 'zh-TW' ? 'seasonal/guides-zh/' : 'seasonal/guides/') + prop.id + '.json';
    fetch(primaryUrl)
      .then(function(r) {
        if (r.ok) return r.json();
        if (LANG === 'zh-TW') return fetch('seasonal/guides/' + prop.id + '.json').then(function(r2) { return r2.ok ? r2.json() : null; });
        return null;
      })
      .then(function(data) {
        if (data) {
          seasonalCache[cacheKey] = data;
          if (state.currentProperty && state.currentProperty.id === prop.id) draw(data);
        }
      }).catch(function() {});
  }
}

fetch('seasonal/index.json')
  .then(function(r) { return r.ok ? r.json() : {}; })
  .then(function(data) {
    seasonalIndex = data || {};
    syncSeasonalLang();
    updateMapMarkers();
    if (document.getElementById('list-overlay').classList.contains('open')) renderListOverlay();
  }).catch(function() {});
