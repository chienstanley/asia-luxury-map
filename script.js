// ═══════════════════════════════════════════════════════════
//  LANGUAGE DETECTION — Traditional Chinese if system is zh-TW/zh-Hant, else English
//  User can toggle via the EN / 繁 button
// ═══════════════════════════════════════════════════════════
var LANG = localStorage.getItem('asia-luxury-lang') || (function() {
  var lang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
  if (lang.indexOf('zh') === 0 && (lang.indexOf('tw') > -1 || lang.indexOf('hk') > -1 || lang.indexOf('hant') > -1)) {
    return 'zh-TW';
  }
  return 'en';
})();

function toggleLanguage() {
  LANG = LANG === 'en' ? 'zh-TW' : 'en';
  localStorage.setItem('asia-luxury-lang', LANG);
  applyLanguage();
  // Re-render dynamic content
  renderFilters();
  applyFilters();
  renderShortlist();
  renderStays();
  if (document.getElementById('list-overlay').classList.contains('open')) renderListOverlay();
}

var i18n = {
  'en': {
    appTitle: 'Asia Luxury Map',
    appSubtitle: 'Hotels & Resorts · Michelin Keys · FHR · Chase Edit',
    tabExplore: 'Explore',
    tabShortlist: 'My Shortlist',
    tabStays: 'My Stays',
    searchPlaceholder: 'Search hotels, ryokans, cities...',
    filterCountry: 'Country',
    filterRegion: 'Region / City',
    filterType: 'Property Type',
    filterProgram: 'Prestige & Card Programs',
    filterChain: 'Hotel Loyalty Chain',
    showing: 'Showing',
    properties: 'properties',
    resetFilters: 'Reset',
    shortlistEmpty: 'No saved properties yet.<br>Click the heart on any hotel to add it to your trip shortlist.',
    staysEmpty: 'No stays recorded yet.<br>Open any hotel and tap "Been There" to start tracking your travels.',
    exportCSV: 'Export CSV',
    exportJSON: 'Export JSON',
    beenThere: 'Been There',
    beenThereDone: 'Been There ✓',
    saveToTrip: 'Save to Trip',
    saved: 'Saved ✓',
    website: 'Website',
    viewDetails: 'View Details →',
    yourRating: 'Your Rating:',
    listButton: 'List',
    propertyList: 'Property List',
    activeFilters: 'Active Filters:',
    clearAll: 'Clear All',
    sortBy: 'Sort by',
    sortName: 'Name',
    sortCountry: 'Country',
    sortMichelin: 'Michelin Keys',
    sortCity: 'City',
    sortNewest: 'Newest',
    sortOldest: 'Oldest',
    sortMyRating: 'My Rating',
    propertiesInView: 'properties in view',
    privateOnsen: 'Private Onsen',
    opened: 'Opened',
    newLabel: 'New',
    historicLabel: 'Historic',
    yearsLabel: 'years',
    hotel: 'Hotel',
    ryokan: 'Ryokan',
    resort: 'Resort',
    staysAcross: 'stays across',
    countryLabel: 'country',
    countriesLabel: 'countries',
    averageRating: 'Average rating:',
    removedShortlist: 'Removed from shortlist',
    savedShortlist: 'Saved to your shortlist!',
    markedVisited: 'Marked as visited! Rate your stay below.',
    removedStays: 'Removed from your stays',
    exportedAs: 'Shortlist exported as',
    staysExported: 'Stays exported as',
    noMatch: 'No properties match your filters or current map view.<br>Try zooming out or adjusting filters.',
    legendTitle: 'Pin Legend',
    legendMichelin: 'Michelin Key',
    legendFHR: 'Amex FHR',
    legendEdit: 'Chase The Edit',
    legendMulti: 'Multi-Program',
    legendOther: 'Other Luxury'
  },
  'zh-TW': {
    appTitle: '亞洲頂級酒店地圖',
    appSubtitle: '酒店與度假村 · 米其林鑰匙 · 運通Fine Hotels · Chase The Edit',
    tabExplore: '探索',
    tabShortlist: '我的清單',
    tabStays: '我的住宿',
    searchPlaceholder: '搜尋酒店、日式旅館、城市...',
    filterCountry: '國家/地區',
    filterRegion: '地區/城市',
    filterType: '物業類型',
    filterProgram: ' prestige與信用卡計劃',
    filterChain: '酒店忠誠度計劃',
    showing: '顯示',
    properties: '間物業',
    resetFilters: '重設',
    shortlistEmpty: '尚未儲存任何物業。<br>點擊任何酒店的愛心圖示将其加入您的旅行清單。',
    staysEmpty: '尚未記錄任何住宿。<br>打開任何酒店並點擊「去過」開始追蹤您的旅行。',
    exportCSV: '匯出 CSV',
    exportJSON: '匯出 JSON',
    beenThere: '去過',
    beenThereDone: '去過 ✓',
    saveToTrip: '加入旅行',
    saved: '已儲存 ✓',
    website: '網站',
    viewDetails: '查看詳情 →',
    yourRating: '您的評分：',
    listButton: '清單',
    propertyList: '物業清單',
    activeFilters: '已啟用篩選：',
    clearAll: '全部清除',
    sortBy: '排序方式',
    sortName: '名稱',
    sortCountry: '國家',
    sortMichelin: '米其林鑰匙',
    sortCity: '城市',
    sortNewest: '最新',
    sortOldest: '最舊',
    sortMyRating: '我的評分',
    propertiesInView: '間物業在視圖中',
    privateOnsen: '私人溫泉',
    opened: '開幕於',
    newLabel: '新',
    historicLabel: '歷史悠久',
    yearsLabel: '年',
    hotel: '酒店',
    ryokan: '日式旅館',
    resort: '度假村',
    staysAcross: '次住宿遍歷',
    countryLabel: '個國家',
    countriesLabel: '個國家',
    averageRating: '平均評分：',
    removedShortlist: '已從清單中移除',
    savedShortlist: '已儲存到您的清單！',
    markedVisited: '已標記為去過！請在下方評分。',
    removedStays: '已從住宿記錄中移除',
    exportedAs: '清單已匯出為',
    staysExported: '住宿記錄已匯出為',
    noMatch: '沒有物業符合您的篩選或當前地圖視圖。<br>請嘗試縮小或調整篩選。',
    legendTitle: '圖例',
    legendMichelin: '米其林鑰匙',
    legendFHR: '運通Fine Hotels',
    legendEdit: 'Chase The Edit',
    legendMulti: '多計劃',
    legendOther: '其他頂級'
  }
};

var t = i18n[LANG] || i18n['en'];

// Helper to get current translation (updates when LANG changes)
function getT() { return i18n[LANG] || i18n['en']; }

// ═══════════════════════════════════════════════════════════
//  APP STATE
// ═══════════════════════════════════════════════════════════
var state = {
  filters: {
    country: new Set(),
    region: new Set(),
    type: new Set(),
    program: new Set(),
    chain: new Set()
  },
  searchQuery: '',
  shortlist: JSON.parse(localStorage.getItem('asia-luxury-shortlist') || '[]'),
  stays: JSON.parse(localStorage.getItem('asia-luxury-stays') || '{}'),
  markers: {},
  currentProperty: null
};

// ═══════════════════════════════════════════════════════════
//  MAP SETUP
// ═══════════════════════════════════════════════════════════
var map = L.map('map', {
  center: [10.0, 110.0],
  zoom: 4,
  minZoom: 3,
  maxZoom: 15,
  zoomControl: false,
  tap: true,
  bounceAtZoomLimits: false
});

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors',
  maxZoom: 19
}).addTo(map);

L.control.zoom({ position: 'topright' }).addTo(map);

var markerClusterGroup = L.markerClusterGroup({
  maxClusterRadius: 50,
  spiderfyOnMaxZoom: true,
  showCoverageOnHover: false,
  iconCreateFunction: function(cluster) {
    var count = cluster.getChildCount();
    var size = 'small';
    if (count > 20) size = 'large';
    else if (count > 8) size = 'medium';
    return L.divIcon({
      html: '<div><span>' + count + '</span></div>',
      className: 'marker-cluster marker-cluster-' + size,
      iconSize: L.point(40, 40)
    });
  }
});
map.addLayer(markerClusterGroup);

// ═══════════════════════════════════════════════════════════
//  SEARCH ALIASES — English + Japanese + Chinese (Simplified & Traditional)
// ═══════════════════════════════════════════════════════════
var searchAliases = {
  "japan-tokyo": ["東京","东京","東京","tokyo","しんじゅく","新宿","ぎんざ","銀座","ろっぽんぎ","六本木","とらのもん","虎ノ門","まるのうち","丸の内","おてまち","大手町","しぶや","渋谷","いけぶくろ","池袋","しながわ","品川","あかさか","赤坂","汐留","日本橋","表参道"],
  "japan-kyoto": ["京都","京都","kyoto","きおと","祇園","ぎおん","あらしやま","嵐山","鴨川","also","清水寺","金阁寺","金閣寺","伏见稻荷","伏見稻荷","东山","東山"],
  "japan-osaka": ["大阪","大阪","osaka","うめだ","梅田","なんば","難波","心斎橋","しんさいばし","堂島","どうじま","天保山","てんぽうざん","道顿堀","道頓堀"],
  "japan-hakone": ["箱根","箱根","はこね","hakone","ふじさん","富士山","fuji","河口湖","かわぐちこ","kawaguchiko","伊豆","いず","izu","強羅","ごうら","gora","仙石原","せんごくはら","芦ノ湖","芦之湖","大涌谷","おおうくだに","富士山","fuji mountain"],
  "japan-hokkaido": ["北海道","北海道","hokkaido","にせこ","ニセコ","niseko","さっぽろ","札幌","sapporo","とまむ","トマム","tomamu","のぼりべつ","登別","noboribetsu","きのさき","城崎","kinosaki","くさつ","草津","kusatsu","旭川","asahikawa"],
  "japan-okinawa": ["沖縄","冲绳","おきなわ","okinawa","なは","那覇","naha","石垣","いしかがき","ishigaki","宮古島","みやこじま","miyakojima","竹富","たけとみ","taketomi","恩納","おんな","onna","万座","まんざ","zanpa"],
  "japan-kyushu": ["九州","九州","きゅうしゅう","kyushu","ふくおか","福岡","fukuoka","はかた","博多","hakata","べっぷ","別府","beppu","ゆふいん","由布院","yufuin","由布","ゆふ","yufu","黒川","くろかわ","kurokawa","大分","おおいた","oita","熊本","くまもと","kumamoto","長崎","ながさき","nagasaki","鹿児島","かごしま","kagoshima","宮崎","みやざき","miyazaki","高千穂","たかちほ","takachiho","五島","ごとう","goto","安比","appi"],
  "japan-other": ["日光","にっこう","nikko","奈良","なら","nara","直島","なおしま","naoshima","軽井沢","かるいざわ","karuizawa","宮田","miyota","伊勢志摩","いせしま","ise-shima","熱海","あたみ","atami","静岡","しずおかわ","shizuoka","広島","ひろしま","hiroshima","宮島","みやじま","miyajima","高山","たかやま","takayama","白川郷","しらかわごう","shirakawa","下呂","げせんこう","gero"],
  "singapore": ["新加坡","新加坡","singapore","滨海湾","滨海湾","marina bay","乌节路","乌节路","orchard","圣淘沙","聖淘沙","sentosa","牛车水","牛車水","chinatown","武吉士","bugis","东陵","東陵","tanglin"],
  "thailand-bangkok": ["曼谷","曼谷","bangkok","湄南河","湄南河","chao phraya","素坤逸","素坤逸","sukhumvit","是隆","是隆","silom","河畔","riverside"],
  "thailand-phuket": ["普吉","普吉島","普吉岛","phuket","巴东","巴東","patong","卡伦","卡倫","karon","卡塔","卡塔","kata"],
  "thailand-chiangmai": ["清迈","清邁","chiang mai","兰纳","蘭納","lanna","古城","old city"],
  "thailand-samui": ["苏梅岛","蘇梅島","苏梅","koh samui","samui","拉帕诺伊","ラパノイ","lipa noi"],
  "thailand-krabi": ["甲米","甲米府","krabi","アオナン","ao nang"],
  "thailand-phangnga": ["攀牙","攀牙灣","phang nga","ファンガ湾","phang nga bay"],
  "indonesia-bali": ["巴厘岛","峇里島","bali","乌布","烏布","ubud","水明漾","SEMINYAK","金巴兰","Jimbaran","canggu","努沙杜瓦","ヌサドゥア","nusadua","海神庙","タナロット","tanah lot","金塔马尼","kintamani"],
  "indonesia-jakarta": ["雅加达","雅加達","jakarta","塔曼","thamrin"],
  "indonesia-jogja": ["日惹","yogyakarta","jogja","婆罗浮屠","婆羅浮屠","borobudur","prambanan"],
  "indonesia-sumbawa": ["松巴哇","sumbawa","amanwana"],
  "vietnam-hcmc": ["胡志明市","胡志明市","ho chi minh","saigon","西贡","西貢","第一郡","district 1","ben thanh","滨城market","ベンターイン"],
  "vietnam-hanoi": ["河内","河內","hanoi","老城区","舊城區","old quarter","还剑湖","還劍湖","hoan kiem"],
  "vietnam-hoian": ["会安","會安","hoi an","古镇","古鎮","ancient town"],
  "vietnam-danang": ["岘港","峴港","da nang","五行山","marble mountains","美溪","my khe"],
  "vietnam-ninavan": ["金兰湾","金蘭灣","ninh van","nha trang","芽庄","峴港"],
  "vietnam-condao": ["富国岛","富國島","con dao"],
  "vietnam-baria": ["头顿","頭頓","vung tau","ba ria"],
  "malaysia-kuala-lumpur": ["吉隆坡","吉隆坡","kuala lumpur","petronas","双子塔","雙子塔","bukit bintang","武吉免登","klcc","suria"],
  "malaysia-langkawi": ["兰卡威","蘭卡威","langkawi","pulang tiang","berjaya","datai"],
  "philippines-manila": ["马尼拉","馬尼拉","manila","makati","马卡蒂","馬卡蒂","bonifacio","bgc","intramuros"],
  "philippines-cebu": ["宿务","宿霧","cebu","麦克坦","麥克坦","mactan","moalboal"],
  "philippines-elnido": ["爱妮岛","愛妮島","el nido","palawan","巴拉望","coron"],
  "philippines-sipalay": ["sipalay"],
  "taipei": ["台北","臺北","taipei","台北101","taipei 101","信義","xinyi","松山","songshan","大安","daan","谷關","guguan","日月潭","sun moon lake","九份","jiufen","高雄","kaohsiung","野柳","yehliu","太鲁阁","太魯閣","taroko"],
  "cambodia-phnompenh": ["金边","金邊","phnom penh"],
  "cambodia-siemreap": ["暹粒","吴哥窟","吳哥窟","吴哥","吳哥","siem reap","angkor","angkor wat"],
  "cambodia-krabey": ["koh rong","高龙岛","高龍島","krabey"],
  "laos-luangprabang": ["琅勃拉邦","luang prabang","mekong","湄公河","メコン川"],
  "bhutan": ["不丹","bhutan","paro","thimphu"]
};

var regionAliasMap = {};
for (var key in searchAliases) {
  regionAliasMap[key] = searchAliases[key];
}

// ═══════════════════════════════════════════════════════════
//  FILTER CONFIG
// ═══════════════════════════════════════════════════════════
var filterConfig = [
  {
    key: 'country',
    title: 'Country',
    options: [
      { value: 'Japan', label: 'Japan', color: '' },
      { value: 'South Korea', label: 'South Korea', color: '' },
      { value: 'Singapore', label: 'Singapore', color: '' },
      { value: 'Thailand', label: 'Thailand', color: '' },
      { value: 'Indonesia', label: 'Indonesia', color: '' },
      { value: 'Vietnam', label: 'Vietnam', color: '' },
      { value: 'Malaysia', label: 'Malaysia', color: '' },
      { value: 'Philippines', label: 'Philippines', color: '' },
      { value: 'Taiwan', label: 'Taiwan', color: '' },
      { value: 'Cambodia', label: 'Cambodia', color: '' },
      { value: 'Laos', label: 'Laos', color: '' },
      { value: 'Bhutan', label: 'Bhutan', color: '' }
    ]
  },
  {
    key: 'region',
    title: 'Region / City',
    options: [
      { value: 'japan-tokyo', label: 'Tokyo', color: '' },
      { value: 'japan-kyoto', label: 'Kyoto', color: '' },
      { value: 'japan-osaka', label: 'Osaka', color: '' },
      { value: 'japan-hakone', label: 'Hakone & Mt. Fuji', color: '' },
      { value: 'japan-hokkaido', label: 'Hokkaido', color: '' },
      { value: 'japan-okinawa', label: 'Okinawa', color: '' },
      { value: 'japan-kyushu', label: 'Kyushu', color: '' },
      { value: 'japan-other', label: 'Japan Other', color: '' },
      { value: 'korea-seoul', label: 'Seoul', color: '' },
      { value: 'korea-busan', label: 'Busan', color: '' },
      { value: 'korea-jeju', label: 'Jeju', color: '' },
      { value: 'singapore', label: 'Singapore', color: '' },
      { value: 'thailand-bangkok', label: 'Bangkok', color: '' },
      { value: 'thailand-phuket', label: 'Phuket', color: '' },
      { value: 'thailand-chiangmai', label: 'Chiang Mai', color: '' },
      { value: 'thailand-samui', label: 'Koh Samui', color: '' },
      { value: 'thailand-krabi', label: 'Krabi', color: '' },
      { value: 'indonesia-bali', label: 'Bali', color: '' },
      { value: 'indonesia-jakarta', label: 'Jakarta', color: '' },
      { value: 'indonesia-jogja', label: 'Yogyakarta', color: '' },
      { value: 'vietnam-hcmc', label: 'Ho Chi Minh City', color: '' },
      { value: 'vietnam-danang', label: 'Da Nang', color: '' },
      { value: 'vietnam-hoian', label: 'Hoi An', color: '' },
      { value: 'malaysia-kuala-lumpur', label: 'Kuala Lumpur', color: '' },
      { value: 'malaysia-langkawi', label: 'Langkawi', color: '' },
      { value: 'philippines-manila', label: 'Manila', color: '' },
      { value: 'philippines-elnido', label: 'El Nido', color: '' },
      { value: 'taipei', label: 'Taipei', color: '' },
      { value: 'cambodia-phnompenh', label: 'Phnom Penh', color: '' },
      { value: 'cambodia-siemreap', label: 'Siem Reap', color: '' },
      { value: 'laos-luangprabang', label: 'Luang Prabang', color: '' },
      { value: 'bhutan', label: 'Bhutan', color: '' }
    ]
  },
  {
    key: 'type',
    title: 'Property Type',
    options: [
      { value: 'hotel', label: 'Hotel', color: '' },
      { value: 'ryokan', label: 'Ryokan', color: '' },
      { value: 'resort', label: 'Resort', color: '' }
    ]
  },
  {
    key: 'program',
    title: 'Prestige & Card Programs',
    options: [
      { value: 'michelin-key', label: 'Michelin Key', color: 'gold' },
      { value: 'michelin-3', label: '3 Keys', color: 'gold' },
      { value: 'michelin-2', label: '2 Keys', color: 'gold' },
      { value: 'michelin-1', label: '1 Key', color: 'gold' },
      { value: 'amex-fhr', label: 'Amex FHR', color: 'navy' },
      { value: 'chase-edit', label: 'Chase The Edit', color: 'emerald' },
      { value: 'other-luxury', label: 'Other Luxury', color: 'slate' }
    ]
  },
  {
    key: 'chain',
    title: 'Hotel Loyalty Chain',
    options: [
      { value: 'world-of-hyatt', label: 'World of Hyatt', color: '' },
      { value: 'marriott-bonvoy', label: 'Marriott Bonvoy', color: '' },
      { value: 'hilton-honors', label: 'Hilton Honors', color: '' },
      { value: 'ihg-one-rewards', label: 'IHG One Rewards', color: '' },
      { value: 'independent', label: 'Independent / Boutique', color: '' }
    ]
  }
];

// ═══════════════════════════════════════════════════════════
//  MARKER HELPERS
// ═══════════════════════════════════════════════════════════
function getMarkerColor(prop) {
  var hasMichelin = prop.programs.indexOf('michelin-key') !== -1;
  var hasFHR = prop.programs.indexOf('amex-fhr') !== -1;
  var hasEdit = prop.programs.indexOf('chase-edit') !== -1;
  var programCount = [hasMichelin, hasFHR, hasEdit].filter(Boolean).length;
  if (programCount >= 2) return { color: '#7C3AED', icon: 'star' };
  if (hasMichelin) return { color: '#C6A94E', icon: 'key' };
  if (hasFHR) return { color: '#1B2A4A', icon: '' };
  if (hasEdit) return { color: '#047857', icon: '' };
  return { color: '#64748B', icon: '' };
}

function createMarkerIcon(prop) {
  var mc = getMarkerColor(prop);
  var iconHTML = '';
  if (mc.icon === 'key') iconHTML = '\uD83D\uDD11';
  else if (mc.icon === 'star') iconHTML = '\u2B50';

  var glowFilter = '';
  if (prop.openYear) {
    var age = 2026 - prop.openYear;
    if (age <= 2) glowFilter = 'drop-shadow(0 0 6px rgba(4,120,87,.8))';
    else if (age <= 5) glowFilter = 'drop-shadow(0 0 4px rgba(146,64,14,.5))';
  }

  var stayRing = '';
  if (state.stays[prop.id]) {
    stayRing = '<circle cx="16" cy="14" r="12" stroke="#047857" stroke-width="3" fill="none"/>';
  }

  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="42" viewBox="0 0 32 42" style="' + (glowFilter ? 'filter:' + glowFilter : '') + '">' +
    '<path d="M16 0C7.163 0 0 7.163 0 16c0 12 16 26 16 26s16-14 16-26C32 7.163 24.837 0 16 0z" fill="' + mc.color + '"/>' +
    '<circle cx="16" cy="14" r="9" fill="rgba(255,255,255,.25)"/>' +
    '<text x="16" y="18" text-anchor="middle" font-size="12" fill="white">' + iconHTML + '</text>' +
    stayRing + '</svg>';

  return L.divIcon({
    html: svg,
    className: 'custom-marker',
    iconSize: [32, 42],
    iconAnchor: [16, 42],
    popupAnchor: [0, -42]
  });
}

function getProgramBadges(prop) {
  var badges = [];
  if (prop.michelinKeys > 0) {
    badges.push({ text: prop.michelinKeys + ' Michelin Key' + (prop.michelinKeys > 1 ? 's' : ''), cls: 'michelin' });
  }
  if (prop.programs.indexOf('amex-fhr') !== -1) badges.push({ text: 'Amex FHR', cls: 'fhr' });
  if (prop.programs.indexOf('chase-edit') !== -1) badges.push({ text: 'Chase The Edit', cls: 'edit' });
  if (prop.programs.indexOf('other-luxury') !== -1) badges.push({ text: 'Other Luxury', cls: 'other' });
  return badges;
}

function getChainLabel(chain) {
  var labels = {
    'world-of-hyatt': 'World of Hyatt',
    'marriott-bonvoy': 'Marriott Bonvoy',
    'hilton-honors': 'Hilton Honors',
    'ihg-one-rewards': 'IHG One Rewards',
    'independent': 'Independent / Boutique'
  };
  return labels[chain] || chain;
}

// ═══════════════════════════════════════════════════════════
//  MARKERS
// ═══════════════════════════════════════════════════════════
function createMarkers() {
  asiaLuxuryProperties.forEach(function(prop) {
    var marker = L.marker([prop.lat, prop.lng], { icon: createMarkerIcon(prop) });
    marker.propertyId = prop.id;

    var badges = getProgramBadges(prop);
    var chainBadges = prop.chains.map(function(c) { return { text: getChainLabel(c), cls: 'chain' }; });
    var allBadges = badges.concat(chainBadges);

    var imgURL = getHotelImage(prop);
    var popupHTML = '<div class="popup-content">' +
      '<div style="height:120px;background-image:url(' + imgURL + ');background-size:cover;background-position:center;border-radius:8px 8px 0 0;margin:-12px -16px 12px -16px;"></div>' +
      '<h3>' + prop.name + '</h3>' +
      '<div class="popup-city">' + prop.city + ' \u00B7 ' + (prop.type === 'ryokan' ? '\uD83C\uDFEF Ryokan' : '\uD83C\uDFE8 Hotel') + '</div>' +
      '<div class="popup-badges">' +
      allBadges.map(function(b) { return '<span class="popup-badge program-badge ' + b.cls + '" style="padding:2px 8px;border-radius:10px;font-size:10px;font-weight:600;">' + b.text + '</span>'; }).join('') +
      '</div>' +
      '<button class="view-btn" onclick="openDetail(' + prop.id + ')">View Details \u2192</button>' +
      '</div>';

    marker.bindPopup(popupHTML, { maxWidth: 280, closeButton: true });
    marker.on('click', function() { state.currentProperty = prop; });
    state.markers[prop.id] = marker;
  });
}

// ═══════════════════════════════════════════════════════════
//  FILTERS
// ═══════════════════════════════════════════════════════════
function renderFilters() {
  var container = document.getElementById('filters-container');
  container.innerHTML = filterConfig.map(function(section) {
    return '<div class="filter-section">' +
      '<div class="filter-section-header" onclick="toggleSection(this)">' +
      '<h3>' + section.title + '</h3>' +
      '<i class="fas fa-chevron-down chevron open"></i></div>' +
      '<div class="filter-options" data-section="' + section.key + '">' +
      section.options.map(function(opt) {
        return '<button class="filter-chip ' + opt.color + '" data-filter="' + section.key + '" data-value="' + opt.value + '">' + opt.label + '</button>';
      }).join('') +
      '</div></div>';
  }).join('');

  container.querySelectorAll('.filter-chip').forEach(function(chip) {
    chip.addEventListener('click', function() {
      var section = chip.dataset.filter;
      var value = chip.dataset.value;
      chip.classList.toggle('active');
      if (state.filters[section].has(value)) {
        state.filters[section].delete(value);
      } else {
        state.filters[section].add(value);
      }
      applyFilters(true);
    });
  });
}

function toggleSection(header) {
  var options = header.nextElementSibling;
  var chevron = header.querySelector('.chevron');
  options.classList.toggle('collapsed');
  chevron.classList.toggle('open');
}

// ═══════════════════════════════════════════════════════════
//  FILTERING LOGIC
// ═══════════════════════════════════════════════════════════
function matchesFilter(prop) {
  var f = state.filters;

  if (f.country.size > 0 && !f.country.has(prop.country)) return false;
  if (f.region.size > 0 && !f.region.has(prop.region)) return false;
  if (f.type.size > 0 && !f.type.has(prop.type)) return false;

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
    var q = state.searchQuery.toLowerCase();
    var searchable = (prop.name + ' ' + prop.city + ' ' + prop.country + ' ' + prop.region + ' ' + prop.type + ' ' + prop.highlight).toLowerCase();
    if (searchable.indexOf(q) === -1) {
      var aliases = regionAliasMap[prop.region] || [];
      var aliasMatch = aliases.some(function(a) { return a.toLowerCase().indexOf(q) !== -1; });
      if (!aliasMatch) return false;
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

  var mc = document.getElementById('match-count'); if (mc) mc.textContent = count;
  updateFilterBar();

  if (flyToRegion && matchedBounds.length > 0) {
    var bounds = L.latLngBounds(matchedBounds);
    map.flyToBounds(bounds, { padding: [60, 60], maxZoom: 11, duration: 0.8 });
  }

  if (document.getElementById('list-overlay').classList.contains('open')) {
    renderListOverlay();
  }
}

// ═══════════════════════════════════════════════════════════
//  FILTER BAR (active filter indicator on map)
// ═══════════════════════════════════════════════════════════
function updateFilterBar() {
  var bar = document.getElementById('filter-bar');
  var chipsContainer = document.getElementById('filter-bar-chips');
  var hasFilters = false;
  for (var key in state.filters) {
    if (state.filters[key].size > 0) { hasFilters = true; break; }
  }
  if (state.searchQuery) hasFilters = true;

  if (!hasFilters) {
    bar.style.display = 'none';
    return;
  }

  bar.style.display = 'flex';
  var chipsHTML = '';

  var labelMap = {};
  filterConfig.forEach(function(section) {
    section.options.forEach(function(opt) {
      labelMap[section.key + '|' + opt.value] = opt.label;
    });
  });

  for (var sectionKey in state.filters) {
    state.filters[sectionKey].forEach(function(val) {
      var label = labelMap[sectionKey + '|' + val] || val;
      chipsHTML += '<span class="filter-bar-chip" data-section="' + sectionKey + '" data-value="' + val + '">' + label + ' <span class="chip-x">\u2715</span></span>';
    });
  }

  if (state.searchQuery) {
    chipsHTML += '<span class="filter-bar-chip" data-section="search" data-value="' + state.searchQuery.replace(/"/g, '&quot;') + '">"' + state.searchQuery + '" <span class="chip-x">\u2715</span></span>';
  }

  chipsContainer.innerHTML = chipsHTML;

  chipsContainer.querySelectorAll('.filter-bar-chip').forEach(function(chip) {
    chip.addEventListener('click', function() {
      var section = chip.dataset.section;
      var value = chip.dataset.value;
      if (section === 'search') {
        state.searchQuery = '';
        document.getElementById('search-input').value = '';
      } else {
        state.filters[section].delete(value);
        var sidebarChip = document.querySelector('.filter-chip[data-filter="' + section + '"][data-value="' + value + '"]');
        if (sidebarChip) sidebarChip.classList.remove('active');
      }
      applyFilters();
    });
  });
}

// Update static UI text based on language
function applyLanguage() {
  var t = getT();
  document.getElementById('app-title').textContent = t.appTitle;
  document.getElementById('app-subtitle').textContent = t.appSubtitle;
  document.querySelector('[data-tab="explore"]').innerHTML = '<i class="fas fa-compass"></i> ' + t.tabExplore;
  document.querySelector('[data-tab="shortlist"]').innerHTML = '<i class="fas fa-heart"></i> ' + t.tabShortlist + ' <span class="badge" id="shortlist-count">' + state.shortlist.length + '</span>';
  document.querySelector('[data-tab="stays"]').innerHTML = '<i class="fas fa-suitcase"></i> ' + t.tabStays + ' <span class="badge" id="stays-count">' + Object.keys(state.stays).length + '</span>';
  document.getElementById('search-input').placeholder = t.searchPlaceholder;
  document.getElementById('list-toggle').innerHTML = '<i class="fas fa-list"></i> ' + t.listButton;
  document.querySelector('.list-overlay-title').innerHTML = '<i class="fas fa-list"></i> ' + t.propertyList + ' <span class="list-overlay-count" id="list-overlay-count">0 ' + t.properties + '</span>';
  document.getElementById('filter-bar').querySelector('.filter-bar-label').innerHTML = '<i class="fas fa-filter"></i> ' + t.activeFilters;
  document.getElementById('filter-bar-clear').innerHTML = '<i class="fas fa-times"></i> ' + t.clearAll;
  document.getElementById('detail-save').innerHTML = '<i class="far fa-heart"></i> ' + t.saveToTrip;
  document.getElementById('detail-website').innerHTML = '<i class="fas fa-external-link-alt"></i> ' + t.website;
  document.getElementById('detail-been-there').innerHTML = '<i class="fas fa-suitcase"></i> ' + t.beenThere;
  document.querySelector('.rating-label').textContent = t.yourRating;
  document.querySelector('.legend h4').textContent = t.legendTitle;
  
  // Update language toggle button
  var langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.textContent = LANG === 'en' ? 'EN / 繁' : 'EN / 繁';
    langBtn.className = 'lang-toggle' + (LANG === 'zh-TW' ? ' zh' : '');
  }
  
  // Update filter section titles
  var sections = document.querySelectorAll('.filter-section-header h3');
  var titles = [t.filterCountry, t.filterRegion, t.filterType, t.filterProgram, t.filterChain];
  sections.forEach(function(s, i) { if (titles[i]) s.textContent = titles[i]; });
  
  // Update result count text
  var resultCount = document.querySelector('.result-count');
  if (resultCount) {
    resultCount.innerHTML = t.showing + ' <span id="match-count">' + document.getElementById('match-count').textContent + '</span> ' + t.properties;
  }
  
  // Update reset button
  var resetBtn = document.getElementById('reset-btn');
  if (resetBtn) resetBtn.innerHTML = '<i class="fas fa-undo"></i> ' + t.resetFilters;
  
  // Update sort dropdown
  var sortSelect = document.getElementById('list-sort');
  if (sortSelect) {
    sortSelect.innerHTML = '<option value="name">' + t.sortName + '</option>' +
      '<option value="country">' + t.sortCountry + '</option>' +
      '<option value="michelinKeys">' + t.sortMichelin + '</option>' +
      '<option value="city">' + t.sortCity + '</option>' +
      '<option value="newest">' + t.sortNewest + '</option>' +
      '<option value="oldest">' + t.sortOldest + '</option>' +
      '<option value="myRating">' + t.sortMyRating + '</option>';
  }
}

document.getElementById('filter-bar-clear').addEventListener('click', function() {
  document.getElementById('reset-btn').click();
});

// ═══════════════════════════════════════════════════════════
//  SEARCH
// ═══════════════════════════════════════════════════════════
document.getElementById('search-input').addEventListener('input', function(e) {
  state.searchQuery = e.target.value;
  applyFilters();
});

document.getElementById('search-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && state.searchQuery.trim()) {
    applyFilters(true);
  }
});

// ═══════════════════════════════════════════════════════════
//  RESET
// ═══════════════════════════════════════════════════════════
document.getElementById('reset-btn').addEventListener('click', function() {
  state.filters = { country: new Set(), region: new Set(), type: new Set(), program: new Set(), chain: new Set() };
  state.searchQuery = '';
  document.getElementById('search-input').value = '';
  document.querySelectorAll('.filter-chip').forEach(function(c) { c.classList.remove('active'); });
  applyFilters();
  map.setView([10.0, 110.0], 4);
});

// ═══════════════════════════════════════════════════════════
//  DETAIL PANEL
// ═══════════════════════════════════════════════════════════
function getHotelImage(prop) {
  // Use Unsplash for hotel/luxury/travel images
  // This gives relevant imagery even if not the exact hotel
  var categories = {
    'ryokan': 'japanese-ryokan,onsen,traditional,japan',
    'resort': 'luxury-resort,tropical,resort,pool',
    'hotel': 'luxury-hotel,hotel,interior,design'
  };
  
  var category = categories[prop.type] || categories['hotel'];
  var seed = 0;
  for (var i = 0; i < prop.name.length; i++) {
    seed = ((seed << 5) - seed) + prop.name.charCodeAt(i);
    seed = seed & seed;
  }
  seed = Math.abs(seed) % 100;
  
  return 'https://source.unsplash.com/800x400/?' + category + '&seed=' + seed;
}

function openDetail(id) {
  var prop = asiaLuxuryProperties.find(function(p) { return p.id === id; });
  if (!prop) return;
  state.currentProperty = prop;
  map.closePopup();

  // Set hero image
  var heroEl = document.querySelector('.detail-hero');
  var imgURL = getHotelImage(prop);
  heroEl.style.backgroundImage = 'url(' + imgURL + ')';
  heroEl.style.backgroundSize = 'cover';
  heroEl.style.backgroundPosition = 'center';

  document.getElementById('detail-name').textContent = prop.name;
  document.getElementById('detail-location').querySelector('span').textContent = prop.city + ', ' + prop.country;

  var typeBadge = document.getElementById('detail-type');
  typeBadge.textContent = prop.type === 'ryokan' ? '\uD83C\uDFEF Ryokan' : '\uD83C\uDFE8 Hotel';
  typeBadge.className = 'type-badge ' + prop.type;

  var badgesContainer = document.getElementById('detail-badges');
  var programBadges = getProgramBadges(prop);
  var chainBadges = prop.chains.map(function(c) { return { text: getChainLabel(c), cls: 'chain' }; });
  badgesContainer.innerHTML = programBadges.concat(chainBadges).map(function(b) {
    return '<span class="program-badge ' + b.cls + '">' + b.text + '</span>';
  }).join('');

  document.getElementById('detail-highlight').textContent = prop.highlight;

  var metaContainer = document.getElementById('detail-meta');
  var metaHTML = '';
  if (prop.openYear) {
    var age = 2026 - prop.openYear;
    var cls = 'year';
    if (age <= 2) cls = 'year new';
    else if (age > 50) cls = 'year historic';
    metaHTML += '<span class="detail-meta-item ' + cls + '"><i class="fas fa-calendar"></i> Opened ' + prop.openYear + (age <= 2 ? ' \u00B7 New' : age > 50 ? ' \u00B7 Historic' : ' \u00B7 ' + age + ' years') + '</span>';
  }
  if (prop.privateOnsen) {
    metaHTML += '<span class="detail-meta-item onsen"><i class="fas fa-hot-tub"></i> ' + getT().privateOnsen + '</span>';
  }
  metaContainer.innerHTML = metaHTML;

  var websiteBtn = document.getElementById('detail-website');
  websiteBtn.href = prop.website || '#';

  updateSaveButton(prop.id);
  updateStaySection(prop.id);

  if (isMobile()) closeSidebar();

  document.getElementById('detail-overlay').classList.add('open');
  document.getElementById('detail-panel').classList.add('open');

  map.flyTo([prop.lat, prop.lng], 12, { duration: 0.8 });
}

function closeDetail() {
  document.getElementById('detail-overlay').classList.remove('open');
  document.getElementById('detail-panel').classList.remove('open');
}

document.getElementById('detail-close').addEventListener('click', closeDetail);
document.getElementById('detail-overlay').addEventListener('click', closeDetail);

// Swipe-to-close on mobile
(function() {
  var startY = 0, currentY = 0, dragging = false;
  var panel = document.getElementById('detail-panel');
  panel.addEventListener('touchstart', function(e) {
    if (!panel.classList.contains('open')) return;
    var hero = e.target.closest('.detail-hero');
    if (!hero && !e.target.closest('.detail-close')) return;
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
    if (currentY - startY > 100) closeDetail();
    panel.style.transform = '';
    startY = 0; currentY = 0;
  });
})();

// ═══════════════════════════════════════════════════════════
//  SHORTLIST
// ═══════════════════════════════════════════════════════════
function updateSaveButton(id) {
  var btn = document.getElementById('detail-save');
  var isSaved = state.shortlist.indexOf(id) !== -1;
  btn.className = 'save-btn' + (isSaved ? ' saved' : '');
  btn.innerHTML = isSaved ? '<i class="fas fa-heart"></i> Saved \u2713' : '<i class="far fa-heart"></i> Save to Trip';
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
  document.getElementById('shortlist-count').textContent = state.shortlist.length;
}

function renderShortlist() {
  var container = document.getElementById('shortlist-content');
  if (state.shortlist.length === 0) {
    container.innerHTML = '<div class="shortlist-empty"><i class="far fa-heart"></i><p>' + getT().shortlistEmpty + '</p></div>';
    return;
  }
  var items = state.shortlist.map(function(id) {
    var prop = asiaLuxuryProperties.find(function(p) { return p.id === id; });
    if (!prop) return '';
    var mc = getMarkerColor(prop);
    return '<div class="shortlist-item" onclick="openDetail(' + prop.id + ')">' +
      '<div class="sl-pin" style="background:' + mc.color + '"></div>' +
      '<div class="sl-info"><div class="sl-name">' + prop.name + '</div><div class="sl-city">' + prop.city + ' \u00B7 ' + (prop.type === 'ryokan' ? 'Ryokan' : 'Hotel') + '</div></div>' +
      '<button class="sl-remove" onclick="event.stopPropagation(); removeFromShortlist(' + prop.id + ')" title="Remove"><i class="fas fa-times"></i></button></div>';
  }).join('');

  container.innerHTML = items + '<div class="export-btns">' +
    '<button class="export-btn" onclick="exportShortlist(\'csv\')"><i class="fas fa-file-csv"></i> ' + getT().exportCSV + '</button>' +
    '<button class="export-btn" onclick="exportShortlist(\'json\')"><i class="fas fa-code"></i> ' + getT().exportJSON + '</button></div>';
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
    var csv = [headers.join(','), ...rows.map(function(r) { return r.join(','); })].join('\n');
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
  var beenBtn = document.getElementById('detail-been-there');
  var ratingDiv = document.getElementById('detail-rating');
  var ratingText = document.getElementById('rating-text');
  var stars = document.querySelectorAll('#star-rating i');

  if (stay) {
    beenBtn.classList.add('active');
    beenBtn.innerHTML = '<i class="fas fa-check-circle"></i> Been There \u2713';
    ratingDiv.style.display = 'flex';
    stars.forEach(function(s, i) {
      s.className = i < stay.rating ? 'fas fa-star active' : 'far fa-star';
    });
    ratingText.textContent = stay.rating + '/5' + (stay.date ? ' \u00B7 ' + stay.date : '');
  } else {
    beenBtn.classList.remove('active');
    beenBtn.innerHTML = '<i class="fas fa-suitcase"></i> ' + getT().beenThere;
    ratingDiv.style.display = 'none';
    stars.forEach(function(s) { s.className = 'far fa-star'; });
    ratingText.textContent = '';
  }
}

document.getElementById('detail-been-there').addEventListener('click', function() {
  if (!state.currentProperty) return;
  var id = state.currentProperty.id;
  if (state.stays[id]) {
    delete state.stays[id];
    showToast(getT().removedStays);
  } else {
    state.stays[id] = { rating: 5, date: new Date().toISOString().slice(0, 7) };
    showToast(getT().markedVisited);
  }
  localStorage.setItem('asia-luxury-stays', JSON.stringify(state.stays));
  updateStaySection(id);
  updateStaysCount();
  renderStays();
  updateMapMarkers();
});

document.getElementById('star-rating').addEventListener('click', function(e) {
  var star = e.target.closest('i');
  if (!star || !state.currentProperty) return;
  var rating = parseInt(star.dataset.star);
  var id = state.currentProperty.id;
  if (!state.stays[id]) return;
  state.stays[id].rating = rating;
  localStorage.setItem('asia-luxury-stays', JSON.stringify(state.stays));
  updateStaySection(id);
  renderStays();
  updateMapMarkers();
});

document.getElementById('star-rating').addEventListener('mouseover', function(e) {
  var star = e.target.closest('i');
  if (!star) return;
  var rating = parseInt(star.dataset.star);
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
//  MY STAYS
// ═══════════════════════════════════════════════════════════
function updateStaysCount() {
  document.getElementById('stays-count').textContent = Object.keys(state.stays).length;
}

function renderStays() {
  var container = document.getElementById('stays-content');
  var stayIds = Object.keys(state.stays);

  if (stayIds.length === 0) {
    container.innerHTML = '<div class="shortlist-empty"><i class="fas fa-suitcase"></i><p>' + getT().staysEmpty + '</p></div>';
    return;
  }

  var stays = stayIds.map(function(id) {
    var prop = asiaLuxuryProperties.find(function(p) { return p.id === parseInt(id); });
    return prop ? { prop: prop, stay: state.stays[id] } : null;
  }).filter(Boolean).sort(function(a, b) { return b.stay.rating - a.stay.rating || a.prop.name.localeCompare(b.prop.name); });

  var items = stays.map(function(entry) {
    var prop = entry.prop, stay = entry.stay;
    var mc = getMarkerColor(prop);
    var starsHTML = '';
    for (var i = 0; i < 5; i++) {
      starsHTML += '<i class="' + (i < stay.rating ? 'fas' : 'far') + ' fa-star" style="font-size:14px;color:' + (i < stay.rating ? '#F59E0B' : '#cbd5e1') + '"></i>';
    }
    return '<div class="shortlist-item" onclick="openDetail(' + prop.id + ')">' +
      '<div class="sl-pin" style="background:' + mc.color + '"></div>' +
      '<div class="sl-info"><div class="sl-name">' + prop.name + '</div><div class="sl-city">' + prop.city + ' \u00B7 ' + prop.country + '</div>' +
      '<div style="margin-top:4px;display:flex;align-items:center;gap:6px;">' + starsHTML +
      '<span style="font-size:10px;color:#94a3b8;">' + stay.rating + '/5' + (stay.date ? ' \u00B7 ' + stay.date : '') + '</span></div></div>' +
      '<button class="sl-remove" onclick="event.stopPropagation(); removeStay(' + prop.id + ')" title="Remove"><i class="fas fa-times"></i></button></div>';
  }).join('');

  var avgRating = (stays.reduce(function(sum, s) { return sum + s.stay.rating; }, 0) / stays.length).toFixed(1);
  var countries = [];
  stays.forEach(function(s) { if (countries.indexOf(s.prop.country) === -1) countries.push(s.prop.country); });

  container.innerHTML = '<div style="padding:12px 16px;background:#f0fdf4;border-radius:10px;margin-bottom:12px;">' +
    '<div style="font-size:13px;font-weight:700;color:#047857;margin-bottom:4px;"><i class="fas fa-suitcase"></i> ' + stays.length + ' ' + getT().staysAcross + ' ' + countries.length + ' ' + (countries.length === 1 ? getT().countryLabel : getT().countriesLabel) + '</div>' +
    '<div style="font-size:12px;color:#059669;">Average rating: ' + avgRating + '/5 \u00B7 ' + countries.join(', ') + '</div></div>' +
    items + '<div class="export-btns">' +
    '<button class="export-btn" onclick="exportStays(\'csv\')"><i class="fas fa-file-csv"></i> ' + getT().exportCSV + '</button>' +
    '<button class="export-btn" onclick="exportStays(\'json\')"><i class="fas fa-code"></i> ' + getT().exportJSON + '</button></div>';
}

function removeStay(id) {
  delete state.stays[id];
  localStorage.setItem('asia-luxury-stays', JSON.stringify(state.stays));
  updateStaysCount();
  renderStays();
  updateMapMarkers();
  if (state.currentProperty && state.currentProperty.id === id) updateStaySection(id);
  showToast(getT().removedStays);
}

function exportStays(format) {
  var stayIds = Object.keys(state.stays);
  if (stayIds.length === 0) return;
  var items = stayIds.map(function(id) {
    var prop = asiaLuxuryProperties.find(function(p) { return p.id === parseInt(id); });
    if (!prop) return null;
    return Object.assign({}, prop, { myRating: state.stays[id].rating, stayDate: state.stays[id].date });
  }).filter(Boolean);

  var blob, filename;
  if (format === 'csv') {
    var headers = ['Name', 'City', 'Country', 'Type', 'Michelin Keys', 'Programs', 'Open Year', 'Private Onsen', 'My Rating', 'Stay Date', 'Latitude', 'Longitude'];
    var rows = items.map(function(p) {
      return ['"' + p.name + '"', p.city, p.country, p.type, p.michelinKeys, '"' + p.programs.join('; ') + '"', p.openYear || '', p.privateOnsen ? 'Yes' : 'No', p.myRating, p.stayDate, p.lat, p.lng];
    });
    var csv = [headers.join(','), ...rows.map(function(r) { return r.join(','); })].join('\n');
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

function updateMapMarkers() {
  asiaLuxuryProperties.forEach(function(prop) {
    var marker = state.markers[prop.id];
    if (!marker) return;
    marker.setIcon(createMarkerIcon(prop));
  });
}

// ═══════════════════════════════════════════════════════════
//  TABS
// ═══════════════════════════════════════════════════════════
document.querySelectorAll('.tab-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.tab-btn').forEach(function(b) { b.classList.remove('active'); });
    document.querySelectorAll('.tab-content').forEach(function(t) { t.classList.remove('active'); });
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
});

// ═══════════════════════════════════════════════════════════
//  SIDEBAR
// ═══════════════════════════════════════════════════════════
function isMobile() { return window.innerWidth <= 768; }

function openSidebar() {
  document.getElementById('sidebar').classList.remove('collapsed');
  if (isMobile()) document.getElementById('sidebar-overlay').classList.add('visible');
  setTimeout(function() { map.invalidateSize(); }, 400);
}

function closeSidebar() {
  document.getElementById('sidebar').classList.add('collapsed');
  document.getElementById('sidebar-overlay').classList.remove('visible');
  setTimeout(function() { map.invalidateSize(); }, 400);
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
  setTimeout(function() { map.invalidateSize(); }, 100);
});

// ═══════════════════════════════════════════════════════════
//  TOAST
// ═══════════════════════════════════════════════════════════
function showToast(msg) {
  var toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.add('show');
  setTimeout(function() { toast.classList.remove('show'); }, 2500);
}

// ═══════════════════════════════════════════════════════════
//  LIST VIEW (full-screen overlay)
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
      var ra = state.stays[a.id] ? state.stays[a.id].rating : 0;
      var rb = state.stays[b.id] ? state.stays[b.id].rating : 0;
      return rb - ra || a.name.localeCompare(b.name);
    }
    return 0;
  });

  countEl.textContent = filtered.length + ' ' + getT().propertiesInView;

  if (filtered.length === 0) {
    container.innerHTML = '<div class="shortlist-empty"><i class="fas fa-search"></i><p>' + getT().noMatch + '</p></div>';
    return;
  }

  container.innerHTML = filtered.map(function(prop) {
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
      var label = prop.openYear;
      if (age <= 2) { cls = 'new'; label = prop.openYear + ' \u00B7 New'; }
      else if (age <= 5) { cls = 'recent'; label = prop.openYear + ' \u00B7 ' + age + 'yr'; }
      else if (age <= 20) { cls = 'established'; label = prop.openYear + ' \u00B7 ' + age + 'yr'; }
      else { cls = 'historic'; label = prop.openYear + ' \u00B7 Historic'; }
      yearBadge = '<span class="list-card-year ' + cls + '">' + label + '</span>';
    }

    var onsenBadge = '';
    if (prop.privateOnsen) onsenBadge = '<span class="list-card-onsen"><i class="fas fa-hot-tub"></i> ' + getT().privateOnsen + '</span>';

    var stayBadge = '';
    if (stay) {
      var starsHTML = '';
      for (var i = 0; i < 5; i++) {
        starsHTML += '<i class="' + (i < stay.rating ? 'fas' : 'far') + ' fa-star" style="font-size:9px;color:' + (i < stay.rating ? '#F59E0B' : '#cbd5e1') + '"></i>';
      }
      stayBadge = '<span class="stay-badge"><i class="fas fa-check-circle"></i> ' + getT().beenThereDone + ' ' + starsHTML + '</span>';
    }

    var listImgURL = getHotelImage(prop);
    return '<div class="list-card" onclick="openDetail(' + prop.id + '); closeListView();">' +
      '<div class="list-card-pin" style="background:' + mc.color + '"></div>' +
      '<div style="width:80px;height:60px;background-image:url(' + listImgURL + ');background-size:cover;background-position:center;border-radius:6px;flex-shrink:0;"></div>' +
      '<div class="list-card-info">' +
      '<div class="list-card-name">' + prop.name + '</div>' +
      '<div class="list-card-location"><i class="fas fa-map-marker-alt"></i> ' + prop.city + ', ' + prop.country + ' \u00B7 ' + (prop.type === 'ryokan' ? getT().ryokan : prop.type === 'resort' ? getT().resort : getT().hotel) + '</div>' +
      '<div class="list-card-badges">' + allBadges.map(function(b) { return '<span class="list-card-badge ' + b.cls + '">' + b.text + '</span>'; }).join('') + '</div>' +
      '<div class="list-card-meta">' + yearBadge + onsenBadge + stayBadge + '</div>' +
      '<div class="list-card-highlight">' + prop.highlight + '</div></div>' +
      '<button class="list-card-heart ' + (isSaved ? 'saved' : '') + '" onclick="event.stopPropagation(); toggleShortlistFromList(' + prop.id + ')" title="' + (isSaved ? 'Remove from shortlist' : 'Save to shortlist') + '"><i class="' + (isSaved ? 'fas' : 'far') + ' fa-heart"></i></button></div>';
  }).join('');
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