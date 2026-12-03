const catalog = window.KDRAMA_CATALOG;
if (!catalog) throw new Error(tr("取景地数据未能加载"));
const series = catalog.works;
const places = catalog.landmarks;
const scenesByLandmark = new Map();
const sourcesById = Object.fromEntries(catalog.sources.map(source => [source.id, source]));
[...catalog.scenes].sort((a,b)=>(a.order??100000)-(b.order??100000)).forEach(scene => {
  const group = scenesByLandmark.get(scene.landmarkId) || [];
  group.push(scene);
  scenesByLandmark.set(scene.landmarkId, group);
});
const $ = (id) => document.getElementById(id);
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const safeColor = value => /^#[0-9a-f]{6}$/i.test(value || '') ? value : '#617d8d';
let restoringView = false;
let groupViewInitialized = false;
let panelMode = 'half';
let detailMode = false;
const collapsedGroups = new Set();
let markerFrame = 0;
let selectedSeries = 'all';
const selectedWorkIds = new Set();
let browseMode = 'popular';
let searchOpen = false;
let selectedRegion = null;
let workTab = 'group';
let selectedPlace = null;
let selectedSceneId = null;
let favoritesOnly = false;
const typeKeys = ['drama', 'movie', 'variety'];
const selectedTypes = new Set(typeKeys);
const typeTerms = {
  drama: ['电视剧','電視劇','韩剧','韓劇','드라마','tv series','tv drama','drama','dramas','series'],
  movie: ['电影','電影','영화','movie','movies','film','films'],
  variety: ['综艺','綜藝','综艺节目','예능','예능 프로그램','variety','variety show','variety shows']
};
const workType = work => ['movie', 'variety'].includes(work.type) ? work.type : 'drama';
const placesByWork = new Map(series.map(work => [work.id, []]));
for (const place of places) placesByWork.get(place.workId)?.push(place);
const favoriteIds = new Set((() => {
  try { const saved = JSON.parse(localStorage.getItem('kdrama-favorites') || '[]'); return Array.isArray(saved) ? saved.filter(id => typeof id === 'string').map(id=>catalog.redirects?.[id]||id) : []; }
  catch { return []; }
})());
const visitDates = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem('kdrama-visits') || '{}');
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch { return {}; }
})();
const checkinDates = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem('kdrama-checkins') || '{}');
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch { return {}; }
})();
let map = null;
let locationMarker = null;
let galleryImages = [];
let galleryIndex = 0;
let galleryPlaceId = null;
let streetMapReady = false;
let koreaBounds = null;
const markers = new Map();
const seriesById = Object.fromEntries(series.map(item => [item.id, item]));
const placesById = Object.fromEntries(places.map(item => [item.id, item]));
const regionLabels = {Seoul:'首尔市',Busan:'釜山市',Daegu:'大邱市',Incheon:'仁川市',Gwangju:'光州市',Daejeon:'大田市',Ulsan:'蔚山市',Sejong:'世宗市',Gyeonggi:'京畿道',Gangwon:'江原道','North Chungcheong':'忠清北道','South Chungcheong':'忠清南道','North Jeolla':'全罗北道','South Jeolla':'全罗南道','North Gyeongsang':'庆尚北道','South Gyeongsang':'庆尚南道',Jeju:'济州岛',overseas:'韩国境外'};
const regionNames = Object.fromEntries(Object.entries(regionLabels).map(([key,label]) => [key,tr(label)]));
function regionSelected(key) {
  return (selectedRegion || '').split(',').includes(key);
}
function selectedRegionLabel() {
  return (selectedRegion || '').split(',').filter(Boolean).map(key => regionNames[key]).join('、');
}
function regionForQuery(value) {
  const term = value.trim().toLocaleLowerCase();
  return Object.keys(regionLabels).find(key => {
    const zh = regionLabels[key], ko = mapMessages[zh]?.[0] || '';
    return [key, zh, zh.replace(/市$/, ''), ko, ko.replace(/시$/, ''), regionNames[key]].some(label => label && label.toLocaleLowerCase() === term);
  }) || null;
}
const regionFeatures = window.KDRAMA_MAP_DATA?.regions?.features || [];
function insideRing(lng, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i], b = ring[j];
    if ((a[1] > lat) !== (b[1] > lat) && lng < (b[0] - a[0]) * (lat - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
  }
  return inside;
}
function inGeometry(lng, lat, geometry) {
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.type === 'MultiPolygon' ? geometry.coordinates : [];
  return polygons.some(rings => rings.length && insideRing(lng, lat, rings[0]) && !rings.slice(1).some(hole => insideRing(lng, lat, hole)));
}
const regionByPlace = new Map(places.map(place => [place.id, place.region || regionFeatures.find(feature => inGeometry(place.lng, place.lat, feature.geometry))?.properties?.name || 'overseas']));
const approvedUpdates = Array.isArray(catalog.updates) ? catalog.updates : [];
const updatedAtByWork = new Map(series.filter(work => work.locationsUpdatedAt)
  .map(work => [work.id, work.locationsUpdatedAt]));
for (const update of approvedUpdates) {
  const workId = update.workId || placesById[update.landmarkId]?.workId;
  if (workId && update.reviewedAt && (!updatedAtByWork.has(workId) || updatedAtByWork.get(workId) < update.reviewedAt)) updatedAtByWork.set(workId, update.reviewedAt);
}
for (const id of favoriteIds) if (!placesById[id]) favoriteIds.delete(id);

function matchesTitle(work, term) {
  return [work.title, work.original, work.titleEn, work.year, ...(work.aliases || [])]
    .filter(Boolean).some(value => String(value).toLocaleLowerCase().includes(term));
}

function searchType(term) {
  return typeKeys.find(type => typeTerms[type].includes(term));
}

// Common visitor names for landmarks whose catalogue entries use a different spelling.
const landmarkSynonyms = [
  ['南山塔','南山首尔塔','N首尔塔','N Seoul Tower','Namsan Tower','N서울타워','남산타워'],
  ['爱宝乐园','Everland','에버랜드']
];
function landmarkNameMatches(place, term) {
  const names = [place.name, place.ko, place.nameEn, place.romanized].filter(Boolean).map(name => name.toLocaleLowerCase());
  if (names.some(name => name.includes(term))) return true;
  return landmarkSynonyms.some(group => group.some(alias => alias.toLocaleLowerCase() === term)
    && group.some(alias => names.some(name => name.includes(alias.toLocaleLowerCase()))));
}
function textMatches(place, term) {
  const work = seriesById[place.workId], category = searchType(term);
  if (category) return workType(work) === category;
  if (matchesTitle(work, term) || landmarkNameMatches(place, term)) return true;
  const scenes = scenesByLandmark.get(place.id) || [];
  return [place.city,areaLabel(place.city),place.address,...scenes.map(scene => scene.description)]
    .join(' ').toLocaleLowerCase().includes(term);
}

function matchesFilters(place, term) {
  return selectedTypes.has(workType(seriesById[place.workId]))
    && (!selectedRegion || regionSelected(regionByPlace.get(place.id)))
    && (!favoritesOnly || favoriteIds.has(place.id))
    && (selectedRegion || !term || textMatches(place, term));
}

function activeSearchTerm() {
  return selectedSeries === 'all' ? $('search').value.trim().toLocaleLowerCase() : '';
}

function visiblePlaces() {
  const term = activeSearchTerm();
  return places.filter(p => (selectedWorkIds.size ? selectedWorkIds.has(p.workId) : selectedSeries === 'all' || p.workId === selectedSeries) && matchesFilters(p, term));
}

function visibleWorks() {
  const term = $('search').value.trim().toLocaleLowerCase(), category = searchType(term);
  return series.filter(work => {
    if (!selectedTypes.has(workType(work)) || (selectedWorkIds.size && !selectedWorkIds.has(work.id))) return false;
    if (category && category !== workType(work)) return false;
    if (!selectedRegion && !favoritesOnly && (!term || category || matchesTitle(work, term))) return true;
    return (placesByWork.get(work.id) || []).some(place => matchesFilters(place, term));
  });
}

function comparePopular(a, b) {
  return Number(workType(a) === 'variety') - Number(workType(b) === 'variety')
    || (Number(b.year) || 0) - (Number(a.year) || 0)
    || (b.releaseMonth || 0) - (a.releaseMonth || 0)
    || (placesByWork.get(b.id)?.length || 0) - (placesByWork.get(a.id)?.length || 0)
    || workTitle(a).localeCompare(workTitle(b), mapLanguage);
}

function toggleFavorite(id) {
  if (favoriteIds.has(id)) favoriteIds.delete(id); else favoriteIds.add(id);
  try { localStorage.setItem('kdrama-favorites', JSON.stringify([...favoriteIds])); } catch {}
  const button = $('favorite-place');
  if (button) { button.textContent = favoriteIds.has(id) ? tr("★ 已收藏") : tr("☆ 收藏地点"); button.setAttribute('aria-pressed', String(favoriteIds.has(id))); }
  render();
}

function toggleVisit(id) {
  if (checkinDates[id]) return;
  if (visitDates[id]) delete visitDates[id];
  else visitDates[id] = localDate();
  try { localStorage.setItem('kdrama-visits', JSON.stringify(visitDates)); } catch {}
  const button = $('visit-place');
  if (button) { button.textContent = visitDates[id] ? tr("✓ 已到访 {0}", visitDates[id]) : tr("记录到访"); button.setAttribute('aria-pressed', String(!!visitDates[id])); }
  if ($('route-dialog').open) renderRoute();
}

function localDate() {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
}

function finishCheckIn(place, position) {
  if (selectedPlace !== place.id) return;
  const status = $('checkin-status');
  const button = $('checkin-place');
  button.disabled = false;
  button.textContent = checkinDates[place.id] ? tr("✓ 已定位签到 {0}", checkinDates[place.id]) : tr("现场定位签到");
  const accuracy = position.coords.accuracy;
  if (!Number.isFinite(accuracy) || accuracy > 200) {
    status.textContent = tr("定位误差约 {0} 米，精度不足；请到室外重试。", Math.round(accuracy || 0));
    return;
  }
  const radius = place.coordinateStatus === 'approximate' ? 700 : 300;
  const distance = straightDistanceKm({lat:position.coords.latitude,lng:position.coords.longitude}, place) * 1000;
  if (distance > radius + accuracy) {
    status.textContent = tr("当前位置距点位约 {0} 米，尚未进入约 {1} 米的签到范围。", Math.round(distance), radius);
    return;
  }
  const date = localDate();
  checkinDates[place.id] = date;
  if (!visitDates[place.id]) visitDates[place.id] = date;
  try {
    localStorage.setItem('kdrama-checkins', JSON.stringify(checkinDates));
    localStorage.setItem('kdrama-visits', JSON.stringify(visitDates));
  } catch {}
  button.textContent = tr("✓ 已定位签到 {0}", date);
  $('visit-place').textContent = tr("✓ 已到访 {0}", visitDates[place.id]);
  $('visit-place').setAttribute('aria-pressed', 'true');
  $('visit-place').disabled = true;
  status.textContent = tr("本机已记录签到。点位约 {0} 米处；此记录不证明拍摄机位准确。", Math.round(distance));
}

function checkInPlace(place) {
  const status = $('checkin-status');
  const button = $('checkin-place');
  if (!window.isSecureContext || !navigator.geolocation) {
    status.textContent = tr("定位签到需要 HTTPS 或 localhost，并且浏览器支持位置权限。");
    return;
  }
  button.disabled = true;
  button.textContent = tr("定位中…");
  status.textContent = tr("正在请求当前位置；坐标不会上传或保存。");
  navigator.geolocation.getCurrentPosition(
    position => finishCheckIn(place, position),
    error => { if (selectedPlace !== place.id) return; button.disabled = false; button.textContent = checkinDates[place.id] ? tr("✓ 已定位签到 {0}", checkinDates[place.id]) : tr("现场定位签到"); status.textContent = tr("定位失败：{0}", error.message || tr("请检查浏览器的位置权限")); },
    {enableHighAccuracy:true,timeout:15000,maximumAge:0}
  );
}

function routePlaces() {
  return [...favoriteIds].map(id => placesById[id]).filter(Boolean);
}

function straightDistanceKm(a, b) {
  const rad = degrees => degrees * Math.PI / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const value = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

function naverTransitLink(a, b) {
  const appname = location.protocol === 'https:' || location.protocol === 'http:' ? location.origin + location.pathname : 'https://github.com/';
  const query = new URLSearchParams({ slat:a.lat, slng:a.lng, sname:a.ko || a.name, dlat:b.lat, dlng:b.lng, dname:b.ko || b.name, appname });
  return `nmap://route/public?${query}`;
}

function showNearby(position) {
  if (!map || !places.length) return;
  const point = { lat: position.coords.latitude, lng: position.coords.longitude };
  const nearest = visiblePlaces().map(place => ({place, distance:straightDistanceKm(point, place)})).sort((a,b) => a.distance - b.distance).slice(0,5);
  if (!nearest.length) { $('nearby-button').textContent = tr('没有符合条件的地点'); return; }
  const closeEnough = nearest[0].distance <= 100;
  if (locationMarker) map.removeLayer(locationMarker);
  if (closeEnough) locationMarker = L.circleMarker([point.lat,point.lng], {radius:7,color:'#fff',weight:2,fillColor:'#315f78',fillOpacity:1}).addTo(map);
  else locationMarker = null;
  const popup = document.createElement('div');
  popup.className = 'nearby-popup';
  const heading = document.createElement('strong');
  heading.textContent = closeEnough ? tr("当前位置附近的取景地") : tr("最近的取景地（当前位置较远）");
  popup.append(heading);
  nearest.forEach(({place,distance}) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = tr("{0} · 约 {1} km", placeName(place), distance.toFixed(1));
    button.addEventListener('click', () => openPlace(place.id));
    popup.append(button);
  });
  const center = closeEnough ? [point.lat,point.lng] : [nearest[0].place.lat,nearest[0].place.lng];
  map.setView(center, closeEnough && streetMapReady ? 13 : 9, {animate:true});
  L.popup({maxWidth:280}).setLatLng(center).setContent(popup).openOn(map);
}

function locateNearby() {
  const button = $('nearby-button');
  if (!navigator.geolocation) { button.textContent = tr("不支持定位"); return; }
  button.disabled = true;
  button.textContent = tr("定位中…");
  navigator.geolocation.getCurrentPosition(
    position => { button.disabled = false; button.textContent = tr("附近取景地"); showNearby(position); },
    error => { button.disabled = false; button.textContent = tr("定位失败，重试"); button.title = error.message; },
    {enableHighAccuracy:false,timeout:10000,maximumAge:60000}
  );
}

function moveRouteStop(id, direction) {
  const order = [...favoriteIds];
  const index = order.indexOf(id);
  const target = index + direction;
  if (index < 0 || target < 0 || target >= order.length) return;
  [order[index], order[target]] = [order[target], order[index]];
  favoriteIds.clear();
  order.forEach(item => favoriteIds.add(item));
  try { localStorage.setItem('kdrama-favorites', JSON.stringify(order)); } catch {}
  renderRoute();
}

function renderRoute() {
  const stops = routePlaces();
  $('route-content').innerHTML = stops.length ? stops.map((place, index) => {
    const previous = stops[index - 1];
    const leg = previous
      ? `<div class="route-leg"><span>${tr("上一站直线距离约 {0} km", straightDistanceKm(previous, place).toFixed(1))}</span><a href="${escapeHtml(naverTransitLink(previous, place))}">${tr("NAVER App 公交路线 ↗")}</a></div>` : '';
    return `${leg}<div class="route-stop"><span class="route-number">${index + 1}</span><div class="route-stop-main"><strong>${escapeHtml(placeName(place))}</strong><small>${escapeHtml(workTitle(seriesById[place.workId]))} · ${escapeHtml(areaLabel(place.city))}${visitDates[place.id] ? tr(" · 已到访 {0}", escapeHtml(visitDates[place.id])) : ''}</small><div class="route-stop-links"><button type="button" data-route-place="${escapeHtml(place.id)}">${tr("查看地点")}</button><a href="https://map.naver.com/p/search/${encodeURIComponent(place.query || place.ko || place.name)}" target="_blank" rel="noopener noreferrer">${tr("NAVER 地图 ↗")}</a></div></div><div class="route-order"><button type="button" data-route-move="${escapeHtml(place.id)}" data-direction="-1" aria-label="${tr("上移{0}", escapeHtml(placeName(place)))}" ${index === 0 ? 'disabled' : ''}>↑</button><button type="button" data-route-move="${escapeHtml(place.id)}" data-direction="1" aria-label="${tr("下移{0}", escapeHtml(placeName(place)))}" ${index === stops.length - 1 ? 'disabled' : ''}>↓</button></div></div>`;
  }).join('') : `<p class="route-empty">${tr("还没有收藏地点。在地点详情点击「收藏地点」即可添加行程站点。")}</p>`;
  $('route-content').querySelectorAll('[data-route-place]').forEach(button => button.addEventListener('click', () => { $('route-dialog').close(); openPlace(button.dataset.routePlace); }));
  $('route-content').querySelectorAll('[data-route-move]').forEach(button => button.addEventListener('click', () => moveRouteStop(button.dataset.routeMove, Number(button.dataset.direction))));
}

const coordinateLabels = {approximate:tr("示意点"),venue:tr("地点已核实"),camera:tr("机位已核实")};
const coordinateLabel = (place) => coordinateLabels[place.coordinateStatus] || tr("示意点");
const workTypeLabels = {drama:tr("电视剧"),movie:tr("电影"),variety:tr("综艺")};


function workCardContent(work) {
  const locations = (placesByWork.get(work.id) || []).filter(p => (!selectedRegion || regionSelected(regionByPlace.get(p.id))) && (!favoritesOnly || favoriteIds.has(p.id)));
  const stills = locations.reduce((count, p) => count + (scenesByLandmark.get(p.id) || []).filter(scene => sceneImageUrl(scene)).length, 0);
  const counts = tr('{0}取景地 · {1}截图', locations.length, stills);
  const title = escapeHtml(workTitle(work)), color = safeColor(work.color), poster = safePosterUrl(work.poster), type = workType(work);
  return `<span class="work-accent" style="background:${color}"></span><span class="work-poster" style="background:${color}">${poster ? `<img src="${escapeHtml(poster)}" alt="" loading="lazy">` : title.slice(0,2)}</span><span class="work-main"><strong class="work-title-name">${title}</strong><small>${counts}</small></span><span class="work-type work-type-${type}">${workTypeLabels[type]}</span>`;
}

function landmarkResult(place) {
  const work = seriesById[place.workId], scene = sceneForPlace(place), url = scene && sceneImageUrl(scene);
  const thumbnail = url ? `<img class="place-card-image" ${sceneImageAttrs(scene)} src="${escapeHtml(url)}" alt="" loading="lazy">` : escapeHtml(tr('暂无截图'));
  return `<button class="place-card landmark-result" type="button" data-place="${escapeHtml(place.id)}" data-scene="${escapeHtml(scene?.id || '')}"><span class="place-card-picture">${thumbnail}</span><span class="card-main"><strong class="card-title">${escapeHtml(placeName(place))}</strong><small class="card-sub">${escapeHtml(workTitle(work))}</small></span></button>`;
}

function renderList() {
  const showingWorks = selectedSeries === 'all', browsing = showingWorks && searchOpen;
  const term = activeSearchTerm();
  const sidebarMode = showingWorks ? (browsing ? 'search' : 'idle') : 'work';
  if (document.body.dataset.sidebar !== sidebarMode) {
    document.body.dataset.sidebar = sidebarMode;
    if (map && !map.getSize().equals([$('map').clientWidth, $('map').clientHeight])) map.invalidateSize();
  }
  $('search-form').hidden = !showingWorks;
  $('search').setAttribute('aria-expanded', String(browsing));
  $('clear-search').hidden = !term;
  $('search-panel').hidden = !browsing;
  $('place-list').hidden = showingWorks && !browsing;
  $('back-to-works').hidden = showingWorks;
  $('work-header').hidden = showingWorks;
  $('work-tabs').hidden = showingWorks;
  $('list-title').textContent = selectedRegion ? selectedRegionLabel() : tr('作品');
  document.querySelectorAll('[data-region]').forEach(button => button.setAttribute('aria-pressed',String(regionSelected(button.dataset.region))));
  document.querySelectorAll('[data-browse]').forEach(button => button.classList.toggle('active', button.dataset.browse === browseMode));
  document.querySelectorAll('[data-work-tab]').forEach(button => button.classList.toggle('active', button.dataset.workTab === workTab));
  if (showingWorks) {
    $('work-header').replaceChildren();
    if (!browsing) { $('place-list').replaceChildren(); return; }
    let filtered = visibleWorks();
    const titleSearch = term && !selectedRegion && !searchType(term);
    const titles = titleSearch ? filtered.filter(work => matchesTitle(work,term)) : filtered;
    const exactTitle = titleSearch && titles.some(work => [work.title,work.original,work.titleEn,...(work.aliases || [])].some(name => name?.toLocaleLowerCase() === term));
    let hits = [];
    if (titleSearch && !exactTitle) {
      const candidates = visiblePlaces();
      hits = candidates.filter(place => landmarkNameMatches(place,term));
      if (!hits.length && !titles.length) hits = candidates;
    }
    if (titleSearch) filtered = titles;
    if (browseMode === 'recent') filtered = filtered.filter(work => updatedAtByWork.has(work.id)).sort((a,b) => updatedAtByWork.get(b.id).localeCompare(updatedAtByWork.get(a.id)) || comparePopular(a,b));
    else filtered.sort(comparePopular);
    hits.sort((a,b) => comparePopular(seriesById[a.workId],seriesById[b.workId]));
    const cards = filtered.map(work => `<button type="button" class="work-card" data-work="${escapeHtml(work.id)}">${workCardContent(work)}<span class="work-arrow" aria-hidden="true">›</span></button>`);
    $('place-list').innerHTML = [...cards,...hits.map(landmarkResult)].join('') || `<div class="empty-state">${tr("没有找到相关作品。")}</div>`;
    return;
  }
  $('work-header').innerHTML = workCardContent(seriesById[selectedSeries]);
  const filtered = visiblePlaces().filter(p=>p.workId===selectedSeries).sort((a,b)=>(a.order??100000)-(b.order??100000));
  const groups = new Map();
  for (const place of filtered) {
    const scenes = scenesByLandmark.get(place.id) || [];
    const keys = KdramaMapCore.groupKeys(place, scenes, workTab);
    for (const key of keys.length ? keys : ['未分组']) { if (!groups.has(key)) groups.set(key, []); groups.get(key).push(place); }
  }
  const entries = [...groups].sort((a,b) => {
    if(a[0]==='未分组')return 1;
    if(b[0]==='未分组')return -1;
    if(workTab==='episode') {
      const aNumber=a[0].match(/^第 (\d+) 集$/), bNumber=b[0].match(/^第 (\d+) 集$/);
      return aNumber && bNumber ? Number(aNumber[1])-Number(bNumber[1]) : aNumber ? -1 : bNumber ? 1 : a[0].localeCompare(b[0],'zh');
    }
    return Math.min(...a[1].map(p=>p.order??100000))-Math.min(...b[1].map(p=>p.order??100000));
  });
  if (!groupViewInitialized) {
    collapsedGroups.clear();
    entries.slice(1).forEach(([key]) => collapsedGroups.add(key));
    groupViewInitialized = true;
  }
  $('collapse-groups').disabled = !entries.some(([key]) => !collapsedGroups.has(key));
  $('expand-groups').disabled = !entries.some(([key]) => collapsedGroups.has(key));
  $('place-list').innerHTML = entries.length ? entries.map(([heading, items], index) => `<section class="place-group"><button class="group-heading" type="button" data-collapse="${escapeHtml(heading)}" aria-expanded="${!collapsedGroups.has(heading)}" aria-controls="place-group-${index}"><span class="group-chevron" aria-hidden="true">${collapsedGroups.has(heading) ? "▸" : "▾"}</span><span class="group-name">${escapeHtml(areaLabel(heading))}</span><small>${items.length}</small></button><div id="place-group-${index}" ${collapsedGroups.has(heading) ? "hidden" : ""}>${items.map(place => {
    const scenes = (scenesByLandmark.get(place.id) || []).filter(scene => workTab !== 'episode' || KdramaMapCore.groupKeys(place, [scene], 'episode').includes(heading));
    const scene = scenes.find(item => sceneImageUrl(item)) || scenes[0] || null;
    const image = scene && sceneImageUrl(scene);
    const allScenes = scenesByLandmark.get(place.id) || [];
    const count = allScenes.filter(item => sceneImageUrl(item)).length;
    const picture = image ? `<span class="place-card-picture"><img class="place-card-image" ${sceneImageAttrs(scene)} src="${escapeHtml(image)}" alt="${escapeHtml(placeName(place))}" loading="lazy" referrerpolicy="no-referrer"></span>` : '<span class="place-card-dot" aria-hidden="true"></span>';
    return `<button type="button" class="place-card ${image ? 'has-image' : ''} ${selectedPlace === place.id ? 'active' : ''}" style="--work-color:${safeColor(seriesById[place.workId]?.color)}" data-place="${escapeHtml(place.id)}" data-scene="${escapeHtml(scene?.id || '')}" aria-label="${tr("查看{0}", escapeHtml(placeName(place)))}">${picture}<span class="card-main"><span class="card-title">${escapeHtml(placeName(place))}</span><span class="card-sub">${tr("{0}截图 · 查看详情", count)}</span>${place.coordinateStatus === 'approximate' ? `<span class="card-status">${tr("示意点")}</span>` : ''}</span></button>`;

  }).join('')}</div></section>`).join('') : `<div class="empty-state">${tr("这部作品还没有地点，欢迎投稿。")}</div>`;
  $('place-list').querySelectorAll('[data-collapse]').forEach(button => button.addEventListener('click', () => {
    const key = button.dataset.collapse;
    if (collapsedGroups.has(key)) collapsedGroups.delete(key); else collapsedGroups.add(key);
    const scrollTop = $('place-list').scrollTop;
    renderList();
    [...$('place-list').querySelectorAll('[data-collapse]')].find(item => item.dataset.collapse === key)?.focus({preventScroll:true});
    $('place-list').scrollTop = scrollTop;
    saveView();
  }));

}

function safePosterUrl(value) { return typeof value === 'string' && (/^https:\/\//.test(value) || /^\.\/assets\//.test(value)) ? value : ''; }

function selectWork(id) {
  if (!seriesById[id] || !selectedTypes.has(workType(seriesById[id]))) return;
  if (!selectedWorkIds.has(id)) selectedWorkIds.clear(); selectedSceneId=null;
  clearTimeout(searchTimer); workTab = 'group';
  selectedSeries = id; groupViewInitialized = false; selectedPlace = null; collapsedGroups.clear(); hideDetail(); map?.closePopup();
  render();
  if (!selectedWorkIds.size) fitVisible();
  saveView(true);
}

function showAllWorks() {
  clearTimeout(searchTimer); searchOpen = false; browseMode = 'popular'; favoritesOnly = false; panelMode = 'half'; syncControls();
  selectedWorkIds.clear(); selectedSceneId=null;
  selectedSeries = 'all'; selectedRegion = null; groupViewInitialized = false; selectedPlace = null; collapsedGroups.clear(); hideDetail(); map?.closePopup();
  $('search').value = '';
  render();
  fitVisible();
  saveView(true);
}

function renderMarkers() {
  if (!map) return;
  if (markerFrame) cancelAnimationFrame(markerFrame);
  markerFrame = requestAnimationFrame(updateMarkers);
}

function updateMarkers() {
  markerFrame = 0;
  const bounds = map.getBounds().pad(.2);
  const points = visiblePlaces().filter(p => bounds.contains([p.lat, p.lng])).map(place => {
    const pixel = map.latLngToContainerPoint([place.lat, place.lng]);
    return { id: place.id, x: pixel.x, y: pixel.y, place };
  });
  // Every landmark keeps its own marker. Only screenshot cards avoid collisions;
  // landmarks without room for a card remain small dots at their true coordinates.
  const thumbIds = map.getZoom() >= 12
    ? KdramaMapCore.thumbnails(points.filter(p => (scenesByLandmark.get(p.id) || []).some(scene => sceneImageUrl(scene))), selectedPlace) : new Set();
  const shown = new Set();
  for (const point of points) {
    const place = point.place, marker = markers.get(place.id);
    const key = `${thumbIds.has(place.id)}:${selectedPlace === place.id}:${selectedPlace === place.id ? selectedSceneId : ''}`;
    if (marker._displayKey !== key) {
      const popupOpen = marker.isPopupOpen();
      marker.setIcon(iconFor(place, thumbIds.has(place.id))); marker._displayKey = key;
      if (popupOpen) marker.openPopup();
    }
    if (!map.hasLayer(marker)) marker.addTo(map);
    marker.setZIndexOffset(selectedPlace === place.id ? 1000 : thumbIds.has(place.id) ? 100 : 0);
    shown.add(place.id);
  }
  markers.forEach((marker,id) => { if (!shown.has(id) && map.hasLayer(marker)) marker.remove(); });
  window.renderMapDiscovery?.();
}

function iconFor(place, thumbnail = false) {
  const color = seriesById[place.workId].color;
  const imageScene = sceneForPlace(place);
  if (thumbnail && imageScene && sceneImageUrl(imageScene)) {
    return L.divIcon({className:`scene-thumbnail-marker ${selectedPlace === place.id ? 'selected' : ''}`,html:`<span class="thumbnail-frame" style="border-color:${safeColor(color)}"><img ${sceneImageAttrs(imageScene,'thumb',true)} src="${escapeHtml(sceneImageUrl(imageScene))}" alt="" loading="lazy" referrerpolicy="no-referrer"></span><span class="thumbnail-anchor" style="background:${safeColor(color)}"></span>`,iconSize:[70,50],iconAnchor:[35,50]});
  }
  return L.divIcon({className:'place-marker',html:`<span class="pin ${selectedPlace === place.id ? 'selected' : ''}" style="background:${safeColor(color)}"></span>`,iconSize:[24,24],iconAnchor:[12,12]});
}

function sceneForPlace(place, sceneId = selectedPlace === place.id ? selectedSceneId : null) {
  const scenes = scenesByLandmark.get(place.id) || [];
  return scenes.find(scene => scene.id === sceneId) || scenes.find(scene => sceneImageUrl(scene)) || scenes[0] || null;
}

function selectScene(place, sceneId, record = true) {
  const scene = sceneForPlace(place, sceneId);
  selectedPlace = place.id; selectedSceneId = scene?.id || null;
  for (const key of KdramaMapCore.groupKeys(place,scene ? [scene] : [],workTab)) collapsedGroups.delete(key);
  renderList(); renderMarkers();
  const marker = markers.get(place.id);
  if (marker?.isPopupOpen()) marker.setPopupContent(() => placePopup(place));
  $('detail-content').querySelectorAll('[data-scene-record]').forEach(row => row.classList.toggle('active', row.dataset.sceneRecord === selectedSceneId));
  if (record) saveView(true);
}

function focusPlace(id, record = true, sceneId = null) {
  const place = placesById[id]; if (!place) return;
  clearTimeout(searchTimer);
  selectedTypes.add(workType(seriesById[place.workId]));
  if (selectedWorkIds.size) selectedWorkIds.add(place.workId);
  if (selectedSeries !== place.workId) { selectedSeries = place.workId; groupViewInitialized = false; collapsedGroups.clear(); }
  if (selectedRegion && !regionSelected(regionByPlace.get(id))) selectedRegion = null;
  if (favoritesOnly && !favoriteIds.has(id)) favoritesOnly = false;
  const scene = sceneForPlace(place, sceneId || (selectedPlace === id ? selectedSceneId : null));
  selectedPlace = id; selectedSceneId = scene?.id || null;
  renderList(); // Initialize default folds before revealing a selected landmark.
  for (const key of KdramaMapCore.groupKeys(place, scene ? [scene] : [],workTab)) collapsedGroups.delete(key);
  hideDetail(); render(); syncControls();
  if (map) {
    const marker = markers.get(id); marker.addTo(map); map.panTo([place.lat,place.lng]); marker.openPopup();
  }
  requestAnimationFrame(() => $('place-list').querySelector('.place-card.active')?.scrollIntoView({block:'nearest'}));
  if (record) saveView(true);
}

function placePopup(place) {
  const work = seriesById[place.workId];
  const scenes = scenesByLandmark.get(place.id) || [];
  const scene = sceneForPlace(place);
  const image = scene && sceneImageUrl(scene) ? scene : null;
  const imageUrl = image && sceneImageUrl(image);
  const card = document.createElement('div');
  card.className = 'place-popup';
  // Switching a scene replaces this DOM node during the click. Stop the old
  // click path explicitly so Leaflet cannot reinterpret it as a map click.
  card.addEventListener('click', event => event.stopPropagation());
  card.innerHTML = `${imageUrl
    ? `<button type="button" class="popup-image-open" aria-label="${tr("放大当前场景截图")}"><img class="place-popup-image" ${sceneImageAttrs(image)} src="${escapeHtml(imageUrl)}" alt="${escapeHtml(image.description || tr("{0} 场景图片", placeName(place)))}" loading="lazy" referrerpolicy="no-referrer"></button>`
    : `<div class="place-popup-placeholder">${tr("暂无截图")}</div>`}
    <div class="place-popup-body"><small>${escapeHtml(workTitle(work))} · ${escapeHtml(areaLabel(place.city))}</small>
    <strong>${escapeHtml(placeName(place))}</strong>
    ${scene ? `<small class="popup-scene-meta">${escapeHtml(sceneMeta(scene))}</small>` : ''}
    <p>${escapeHtml(sceneDescription(scene, place) || place.coordinateNote || tr("查看地点资料与导航信息"))}</p>
    ${scenes.length > 1 ? `<div class="popup-scene-controls"><button type="button" data-scene-step="-1" ${scenes.indexOf(scene) <= 0 ? 'disabled' : ''}>${tr("← 上一场景")}</button><span>${scenes.indexOf(scene)+1} / ${scenes.length}</span><button type="button" data-scene-step="1" ${scenes.indexOf(scene) >= scenes.length-1 ? 'disabled' : ''}>${tr("下一场景 →")}</button></div>` : ''}
    <div class="place-popup-actions">${imageUrl ? `<a href="./compare.html?scene=${encodeURIComponent(scene.id)}">${tr("制作对比图")}</a>` : ''}<button type="button" data-popup-detail>${tr("查看详情")}</button><a href="https://map.naver.com/p/search/${encodeURIComponent(place.query || place.ko || place.name)}" target="_blank" rel="noopener noreferrer">${tr("NAVER 地图 ↗")}</a></div></div>`;
  card.querySelector('[data-popup-detail]').addEventListener('click', () => { map.closePopup(); openPlace(place.id); });
  card.querySelector('.popup-image-open')?.addEventListener('click', () => openGallery(place, scene.id));
  card.querySelectorAll('[data-scene-step]').forEach(button => button.addEventListener('click', () => {
    const next = scenes[scenes.indexOf(scene) + Number(button.dataset.sceneStep)];
    if (next) selectScene(place, next.id);
  }));
  return card;
}

function render() { renderList(); renderMarkers(); }

function mapViewPadding() {
  const rect=$('map').getBoundingClientRect();let left=28,top=28;
  const sidebar=document.querySelector('.sidebar').getBoundingClientRect();
  if(document.body.dataset.sidebar !== 'idle' && sidebar.top<rect.bottom&&sidebar.bottom>rect.top&&sidebar.right<rect.right-100)left=Math.max(left,sidebar.right-rect.left+18);
  const discovery=$('map-discovery').getBoundingClientRect();
  if(!$('map-discovery').hidden&&discovery.width&&discovery.top<rect.bottom&&discovery.bottom>rect.top)top=Math.max(top,discovery.bottom-rect.top+18);
  return {paddingTopLeft:[Math.min(left,rect.width-100),Math.min(top,rect.height-100)],paddingBottomRight:[28,28]};
}
function fitVisible() {
  if (!map) return;
  const filtered=visiblePlaces(),options={...mapViewPadding(),animate:true};
  if(selectedSeries==='all'&&!selectedWorkIds.size&&!selectedRegion&&!favoritesOnly&&!$('search').value.trim()&&koreaBounds)map.fitBounds(koreaBounds,options);
  else if(filtered.length===1)map.fitBounds(L.latLngBounds([[filtered[0].lat,filtered[0].lng]]),{...options,maxZoom:streetMapReady?15:9});
  else if(filtered.length>1)map.fitBounds(L.latLngBounds(filtered.map(p=>[p.lat,p.lng])).pad(.15),{...options,maxZoom:selectedSeries==='all'?9:14});
}

function syncControls() {
  $('favorites-filter').setAttribute('aria-pressed', String(favoritesOnly));
  $('favorites-filter').textContent = favoritesOnly ? tr("★ 收藏中") : tr("☆ 收藏");
  document.querySelectorAll('[data-map-language]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.mapLanguage === mapLanguage));
  });
  document.querySelectorAll('[data-map-type]').forEach(button => {
    button.setAttribute('aria-pressed', String(selectedTypes.has(button.dataset.mapType)));
  });
  document.body.dataset.panel = panelMode;
  document.querySelectorAll('[data-panel-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.panelMode === panelMode)));
}
function viewUrl() {
  const url = new URL(location.href), params = url.searchParams;
  params.delete('thumb');
  params.delete('group'); // Older links used a group filter; folders now only organize the list.
  for (const [key,value] of Object.entries({works:[...selectedWorkIds].join(','),scene:selectedPlace ? selectedSceneId || '' : '',region:selectedRegion||'',search:searchOpen?'1':'',browse:browseMode,tab:workTab,q:$('search').value,fav:favoritesOnly?'1':'',types:selectedTypes.size===typeKeys.length?'':[...selectedTypes].join(',')||'none',panel:panelMode,detail:detailMode?'1':'',collapsed:JSON.stringify([...collapsedGroups])})) {
    if (value) params.set(key,value); else params.delete(key);
  }
  if (map) { const c=map.getCenter(); params.set('mLat',c.lat.toFixed(5));params.set('mLng',c.lng.toFixed(5));params.set('mZoom',String(map.getZoom())); }
  url.hash = selectedPlace ? `place=${selectedPlace}` : selectedSeries !== 'all' ? `work=${selectedSeries}` : 'explore';
  return url.pathname + url.search + url.hash;
}
function saveView(push = false) {
  if (restoringView || (!push && location.hash.startsWith('#route='))) return;
  const url=viewUrl();
  if (url !== location.pathname + location.search + location.hash) history[push?'pushState':'replaceState'](null,'',url);
}
function hideDetail() { detailMode=false; $('detail-overlay').hidden=true;document.body.style.overflow=''; }
function restoreView() {
  restoringView=true;
  const url=new URL(location.href), p=url.searchParams;
  selectedPlace=null; selectedSceneId=null; $('image-dialog').close(); hideDetail(); map?.closePopup();
  const match=url.hash.match(/^#(work|place)=([\w-]+)$/);
  selectedSeries=match?.[1]==='work' && Object.hasOwn(seriesById,match[2]) ? match[2] : 'all';
  if(match?.[1]==='place')match[2]=catalog.redirects?.[match[2]]||match[2];
  if (match?.[1]==='place' && Object.hasOwn(placesById,match[2])) {selectedPlace=match[2];selectedSeries=placesById[selectedPlace].workId;}
  if (selectedPlace) selectedSceneId = sceneForPlace(placesById[selectedPlace],p.get('scene'))?.id || null;
  selectedWorkIds.clear();(p.get('works')||'').split(',').filter(id=>Object.hasOwn(seriesById,id)).forEach(id=>selectedWorkIds.add(id));
  if(selectedPlace && selectedWorkIds.size)selectedWorkIds.add(placesById[selectedPlace].workId);
  selectedRegion=(p.get('region') || '').split(',').filter(key => Object.hasOwn(regionNames,key)).join(',') || null;
  browseMode = p.get('browse') === 'recent' ? 'recent' : 'popular';
  searchOpen = p.get('search') === '1' || !!(selectedRegion || p.get('q') || selectedWorkIds.size || browseMode === 'recent' || p.get('browse') === 'regions' || p.get('fav') === '1');
  workTab=p.get('tab')==='episode'?'episode':'group'; groupViewInitialized=false;
  favoritesOnly=p.get('fav')==='1';
  selectedTypes.clear();
  const requestedTypes = p.has('types') ? p.get('types').split(',') : typeKeys;
  typeKeys.filter(type => requestedTypes.includes(type)).forEach(type => selectedTypes.add(type));
  if (selectedSeries !== 'all' && !selectedTypes.has(workType(seriesById[selectedSeries]))) {
    selectedSeries = 'all'; selectedPlace = null; selectedSceneId = null;
  }
  for (const id of selectedWorkIds) if (!selectedTypes.has(workType(seriesById[id]))) selectedWorkIds.delete(id);
  panelMode=['collapsed','half','expanded'].includes(p.get('panel'))?p.get('panel'):'half';
  collapsedGroups.clear();try {const keys=JSON.parse(p.get('collapsed'));if(Array.isArray(keys)){groupViewInitialized=true;keys.filter(k=>typeof k==='string').slice(0,300).forEach(k=>collapsedGroups.add(k));}}catch{}
  $('search').value = selectedRegion && selectedSeries === 'all' ? selectedRegionLabel() : p.get('q') || '';
  if (!selectedRegion) selectedRegion = regionForQuery($('search').value);
  syncControls();render();
  const lat=Number(p.get('mLat')),lng=Number(p.get('mLng')),zoom=Number(p.get('mZoom'));
  const hasView=['mLat','mLng','mZoom'].every(k=>p.has(k)) && Number.isFinite(lat)&&Number.isFinite(lng)&&Math.abs(lat)<=90&&Math.abs(lng)<=180&&Number.isInteger(zoom)&&zoom>=2&&zoom<=18;
  map?.invalidateSize({pan:false});
  if (hasView) map?.setView([lat,lng],zoom,{animate:false}); else fitVisible();
  if(selectedPlace){
    const id=selectedPlace;
    if(p.get('detail')==='1'||!p.has('panel'))openPlace(id);
    else { const marker=markers.get(id); if(marker){marker.addTo(map);marker.openPopup();} }
    if(hasView)map?.setView([lat,lng],zoom,{animate:false});
  }
  restoringView=false;
}

function navLinks(place) {
  const q = encodeURIComponent(place.query);
  return `<div class="nav-links"><a href="https://map.naver.com/p/search/${q}" target="_blank" rel="noopener noreferrer">${tr("NAVER 地图")} <span>↗</span></a><a href="https://map.kakao.com/?q=${q}" target="_blank" rel="noopener noreferrer">${tr("Kakao 地图")} <span>↗</span></a></div>`;
}

function sceneMeta(scene) {
  const parts = [];
  if (scene.episode != null && scene.episode !== '') parts.push(typeof scene.episode === 'number' ? tr("第 {0} 集", scene.episode) : scene.episode);
  if (Number.isFinite(scene.timeSeconds)) {
    const minutes = Math.floor(scene.timeSeconds / 60);
    const seconds = String(scene.timeSeconds % 60).padStart(2,'0');
    parts.push(`${minutes}:${seconds}`);
  }
  return parts.length ? parts.join(' · ') : tr("集数与时间点待核实");
}

function sceneImageUrl(scene, size = 'thumb') {
  const url = size === 'original' ? scene.image : size === 'medium' ? (scene.mediumImage || scene.image) : (scene.thumbnail || scene.image);
  if (typeof url !== 'string') return '';
  if (/^\.\/assets\//.test(url)) return url;
  try { const parsed = new URL(url); return parsed.protocol === 'https:' && !parsed.username && !parsed.password ? parsed.href : ''; }
  catch { return ''; }
}
function sceneImageAttrs(scene,size='thumb',fill=false) {
  const derived=size==='thumb'?scene.thumbnail:scene.mediumImage;
  const crop=derived?{x:50,y:50}:(scene.crop||{x:50,y:50});
  const x=Number.isFinite(crop.x)?Math.max(0,Math.min(100,crop.x)):50,y=Number.isFinite(crop.y)?Math.max(0,Math.min(100,crop.y)):50;
  const position=`object-position:${x}% ${fill?0:y}%`;
  return `data-fallback="${escapeHtml(sceneImageUrl(scene,'original'))}" style="${fill?'width:100%;height:100%;object-fit:cover;':''}${position}"`;
}

function showGalleryImage() {
  const scene = galleryImages[galleryIndex];
  if (!scene) return;
  $('large-scene-image').src = sceneImageUrl(scene,'original');$('large-scene-image').classList.remove('image-unavailable');
  $('large-scene-image').alt = scene.description;
  $('image-caption').textContent = [sceneMeta(scene), scene.description || tr("场景图片"), scene.imageCredit].filter(Boolean).join(' · ');
  $('image-position').textContent = `${galleryIndex + 1} / ${galleryImages.length}`;
  $('previous-image').disabled = galleryIndex === 0;
  $('next-image').disabled = galleryIndex === galleryImages.length - 1;
  if (placesById[galleryPlaceId]) selectScene(placesById[galleryPlaceId],scene.id);
}

function openGallery(place, sceneId) {
  galleryPlaceId = place.id;
  galleryImages = (scenesByLandmark.get(place.id) || []).filter(scene => sceneImageUrl(scene));
  galleryIndex = galleryImages.findIndex(scene => scene.id === sceneId);
  if (galleryIndex < 0) return;
  showGalleryImage();
  $('image-dialog').showModal();
}

function renderScenes(place) {
  const scenes = scenesByLandmark.get(place.id) || [];
  return scenes.map((scene,index) => {
    const source = sourcesById[scene.sourceId];
    const episodeSource = sourcesById[scene.episodeSourceId];
    const separateSource = source && scene.sourceId !== place.sourceId
      ? `<a class="source-link" href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${tr("场景来源：{0} ↗", escapeHtml(source.title))}</a>` : '';
    const separateEpisodeSource = episodeSource
      ? `<a class="source-link" href="${escapeHtml(episodeSource.url)}" target="_blank" rel="noopener noreferrer">${tr("集数依据：{0} ↗", escapeHtml(episodeSource.title))}</a>` : '';
    const imageUrl = sceneImageUrl(scene,'medium');
    const image = imageUrl
      ? `<figure class="scene-image"><button class="scene-image-open" type="button" data-scene-image="${escapeHtml(scene.id)}" aria-label="${tr("放大查看场景图片")}"><img ${sceneImageAttrs(scene,'medium')} src="${escapeHtml(imageUrl)}" alt="${escapeHtml(scene.description)}" loading="lazy" referrerpolicy="no-referrer"></button><figcaption>${escapeHtml(scene.imageCredit || '')}</figcaption></figure>` : '';
    const description = scene.description ? `<p class="detail-description">${escapeHtml(sceneDescription(scene, place))}</p>` : '';
    return `<section class="scene-record ${scene.id === selectedSceneId ? 'active' : ''}" data-scene-record="${escapeHtml(scene.id)}"><p class="scene-meta">${tr("场景 {0} · {1}", String(index+1).padStart(2,'0'), escapeHtml(sceneMeta(scene)))}</p>${image}${imageUrl ? `<a class="source-link" href="./compare.html?scene=${encodeURIComponent(scene.id)}">${tr("制作实拍对比图 ↗")}</a>` : ''}${description}${separateSource}${separateEpisodeSource}</section>`;
  }).join('');
}

function openPlace(id) {
  id = catalog.redirects?.[id] || id;
  const place = places.find(p => p.id === id);
  if (!place) return;
  selectedTypes.add(workType(seriesById[place.workId]));
  if (selectedWorkIds.size) selectedWorkIds.add(place.workId);
  if (selectedSeries !== place.workId) {
    selectedSeries = place.workId;
    groupViewInitialized = false;
  }
  if (selectedRegion && !regionSelected(regionByPlace.get(id))) selectedRegion = null;
  if (favoritesOnly && !favoriteIds.has(id)) favoritesOnly = false;
  const scene = sceneForPlace(place);
  selectedPlace = id; selectedSceneId = scene?.id || null;
  detailMode = true;
  syncControls();
  const work = seriesById[place.workId];
  const source = sourcesById[place.sourceId];
  const coordinateSource = sourcesById[place.coordinateSourceId];
  const latestRevision = (catalog.revisions || []).filter(item => item.landmarkId === place.id).at(-1);
  const revisionSource = latestRevision && sourcesById[latestRevision.sourceId];
  const revisionEvidence = latestRevision && revisionSource
    ? `<div class="detail-row"><b>${tr("最近更正")}</b><span>${escapeHtml(latestRevision.date)} · ${escapeHtml(latestRevision.reason)}<br><a class="source-link" href="${escapeHtml(revisionSource.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(revisionSource.title)} ↗</a></span></div>` : '';
  const coordinateEvidence = coordinateSource
    ? `<a class="source-link" href="${escapeHtml(coordinateSource.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(coordinateSource.title)} ↗</a>`
    : tr("坐标依据待核实");
  const coordinateNote = place.coordinateStatus === 'approximate'
    ? tr("地图点位仅用于探索地点附近，不代表精确拍摄机位。出发前请在导航地图中核对位置与开放情况。")
    : tr("请按资料来源与现场情况核对入口、拍摄位置和开放状态。");
  const updateLink = `./submit.html?${new URLSearchParams({kind:'update',landmarkId:place.id})}`;
  const sourceEvidence = source
    ? `<a class="source-link" href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title)} ↗</a>`
    : tr("暂无来源，待核实");
  $('detail-content').innerHTML = `<p class="detail-overline">${escapeHtml(work.year)} · ${escapeHtml(workTitle(work))}</p><h2 id="detail-title">${escapeHtml(placeName(place))}</h2><p class="detail-hangul">${escapeHtml(mapLanguage === 'ko' ? place.name : place.ko)} · ${escapeHtml(areaLabel(place.city))}</p><div class="detail-actions"><button id="favorite-place" type="button" aria-pressed="${favoriteIds.has(place.id)}">${favoriteIds.has(place.id) ? tr("★ 已收藏") : tr("☆ 收藏地点")}</button><button id="visit-place" type="button" aria-pressed="${!!visitDates[place.id]}">${visitDates[place.id] ? tr("✓ 已到访 {0}", escapeHtml(visitDates[place.id])) : tr("记录到访")}</button><a href="${escapeHtml(updateLink)}">${tr("补充／更正")}</a></div>${renderScenes(place)}<div class="detail-grid"><div class="detail-row"><b>${tr("韩文地址")}</b><span>${escapeHtml(place.address)}</span></div><div class="detail-row"><b>${tr("到访提示")}</b><span>${escapeHtml(tr(place.visit || ''))}</span></div></div>${navLinks(place)}<details class="detail-evidence"><summary>${tr("资料来源与点位核验")}</summary><div class="detail-grid"><div class="detail-row"><b>${tr("点位状态")}</b><span>${coordinateLabel(place)}</span></div><div class="detail-row"><b>${tr("取景来源")}</b><span>${sourceEvidence}</span></div><div class="detail-row"><b>${tr("坐标依据")}</b><span>${coordinateEvidence}</span></div><div class="detail-row"><b>${tr("核验日期")}</b><span>${escapeHtml(place.verifiedAt || tr("待核实"))}</span></div>${revisionEvidence}</div><p class="detail-note">${escapeHtml(place.coordinateNote || coordinateNote)}</p></details>`;
  $('favorite-place').addEventListener('click', () => toggleFavorite(place.id));
  $('visit-place').addEventListener('click', () => toggleVisit(place.id));
  $('visit-place').disabled = !!checkinDates[place.id];
  const checkinButton = document.createElement('button');
  checkinButton.id = 'checkin-place';
  checkinButton.type = 'button';
  checkinButton.textContent = checkinDates[place.id] ? tr("✓ 已定位签到 {0}", checkinDates[place.id]) : tr("现场定位签到");
  const checkinStatus = document.createElement('p');
  checkinStatus.id = 'checkin-status';
  checkinStatus.className = 'checkin-status';
  checkinStatus.setAttribute('role', 'status');
  checkinStatus.textContent = checkinDates[place.id] ? tr("本机已保存定位签到记录，不作为公开点位核验。") : tr("定位签到只记录日期。示意点范围约 700 米，已核实地点范围约 300 米。");
  $('detail-content').querySelector('.detail-actions').append(checkinButton);
  $('detail-content').querySelector('.detail-actions').after(checkinStatus);
  checkinButton.addEventListener('click', () => checkInPlace(place));
  $('detail-content').querySelectorAll('[data-scene-image]').forEach(button => button.addEventListener('click', () => openGallery(place, button.dataset.sceneImage)));
  $('detail-overlay').hidden = false;
  document.body.style.overflow = 'hidden';
  if (map) { map.setView([place.lat,place.lng],streetMapReady ? 15 : 9,{animate:true}); renderMarkers(); }
  renderList();
  $('detail-overlay').querySelector('.detail-drawer').focus();
  requestAnimationFrame(() => $('detail-content').querySelector('.scene-record.active')?.scrollIntoView({block:'nearest'}));
  saveView(true);
}

function closePlace() {
  hideDetail();
  renderList();renderMarkers();saveView(true);
}

function preferMapLabels(style) {
  style.layers.forEach(layer => {
    const original = layer.layout?.['text-field'];
    if (layer.type !== 'symbol' || !original || !JSON.stringify(original).includes('name')) return;
    layer.layout['text-field'] = [
      'coalesce',
      ...(mapLanguage === 'zh' ? [['get', 'name:zh-Hans'], ['get', 'name:zh']] : [['get', 'name:' + mapLanguage]]),
      ['get', 'name'],
      original
    ];
  });
  return style;
}

async function initStreetMap(cityMarkers, attribution) {
  const sourceLabel = $('map-source');
  if (!window.maplibregl || !L.maplibreGL) {
    sourceLabel.textContent = tr("本地轮廓地图");
    return;
  }

  let streetLayer;
  let streetMap;
  let finished = false;
  let errors = 0;
  let lastError = '';
  let timeout;
  const controller = new AbortController();
  const fallback = (reason = lastError || 'timeout') => {
    if (finished) return;
    finished = true;
    clearTimeout(timeout);
    controller.abort();
    if (streetLayer && map.hasLayer(streetLayer)) map.removeLayer(streetLayer);
    sourceLabel.textContent = tr("本地轮廓地图（街道图暂不可用）");
    sourceLabel.dataset.error = reason;
  };

  try {
    timeout = setTimeout(fallback, 15000);
    const response = await fetch('https://tiles.openfreemap.org/styles/liberty', {signal: controller.signal});
    if (!response.ok) throw new Error(tr("地图样式请求失败：{0}", response.status));
    const style = preferMapLabels(await response.json());
    if (finished) return;
    streetLayer = L.maplibreGL({style}).addTo(map);
    streetMap = streetLayer.getMaplibreMap();
    streetMap.on('error', event => {
      errors += 1;
      lastError = event.error?.message || 'map resource error';
      console.warn('OpenFreeMap 资源加载失败：', lastError);
      if (errors >= 3) fallback(lastError);
    });
    streetMap.once('idle', () => {
      if (finished) return;
      finished = true;
      streetMapReady = true;
      clearTimeout(timeout);
      cityMarkers.forEach(marker => map.removeLayer(marker));
      attribution.removeAttribution(tr("地图边界：Natural Earth / geoBoundaries"));
      sourceLabel.textContent = tr("OpenFreeMap 街道地图");
    });
  } catch (error) {
    console.warn('OpenFreeMap 街道图加载失败，使用本地轮廓地图。', error);
    fallback(error.message);
  }
}

function initMap() {
  if (!window.L || !window.KDRAMA_MAP_DATA) { $('map-fallback').hidden = false; return; }
  const geography = window.KDRAMA_MAP_DATA;
  map = L.map('map',{zoomControl:true,scrollWheelZoom:true,touchZoom:true,minZoom:2,maxZoom:18,attributionControl:false});
  map.createPane('fallbackPane').style.zIndex = 180;
  L.geoJSON(geography.neighbors,{pane:'fallbackPane',interactive:false,style:{color:'#bbc8c1',weight:1,fillColor:'#d9e0d9',fillOpacity:1}}).addTo(map);
  const regions = L.geoJSON(geography.regions,{pane:'fallbackPane',interactive:false,style:{color:'#aebfb3',weight:1.15,fillColor:'#f4f0e7',fillOpacity:1}}).addTo(map);
  koreaBounds = regions.getBounds();
  const cityLabels = [
    [tr("首尔"),37.5665,126.9780],[tr("仁川"),37.4563,126.7052],[tr("江陵"),37.7519,128.8761],
    [tr("大田"),36.3504,127.3845],[tr("大邱"),35.8714,128.6014],[tr("浦项"),36.0190,129.3435],
    [tr("釜山"),35.1796,129.0756],[tr("济州"),33.4996,126.5312]
  ];
  const cityMarkers = cityLabels.map(([name,lat,lng]) => L.marker([lat,lng],{interactive:false,icon:L.divIcon({className:'city-label',html:name,iconSize:[46,20],iconAnchor:[0,10]})}).addTo(map));
  places.forEach(place => {
    const marker = L.marker([place.lat,place.lng],{icon:iconFor(place),title:placeName(place)});
    marker.bindPopup(() => placePopup(place), {maxWidth:280, minWidth:240, className:'place-popup-shell', offset:[0,-8]});
    marker.on('click', () => focusPlace(place.id));
    markers.set(place.id,marker);
  });
  map.on('click', event => {
    const query = new URLSearchParams({ lat: event.latlng.lat.toFixed(6), lng: event.latlng.lng.toFixed(6) });
    if (selectedSeries !== 'all') query.set('workId', selectedSeries);
    L.popup().setLatLng(event.latlng).setContent(`<a class="map-submit-popup" href="./submit.html?${query}">${tr("在此提交取景地 ↗")}</a>`).openOn(map);
  });
  const attribution = L.control.attribution({prefix:false}).addAttribution(tr("地图边界：Natural Earth / geoBoundaries")).addTo(map);
  renderMarkers();
  map.fitBounds(koreaBounds,{...mapViewPadding(),animate:false});
  let viewTimer;
  map.on('click', () => {
    if (selectedSeries === 'all' && searchOpen) {
      searchOpen = false; $('search').blur(); renderList(); saveView();
    }
  });
  map.on('moveend', () => { clearTimeout(viewTimer); viewTimer=setTimeout(() => saveView(),0); renderMarkers(); });
  map.on('zoomend', renderMarkers);
  initStreetMap(cityMarkers, attribution);
}

let searchTimer;
function openSearch() {
  if (searchOpen && document.body.dataset.sidebar === 'search') return;
  searchOpen = true;
  if (panelMode === 'collapsed') { panelMode = 'half'; syncControls(); }
  renderList(); saveView(true);
}
function updateSearch(region = null, push = false) {
  clearTimeout(searchTimer);
  searchOpen = true; selectedRegion = region || regionForQuery($('search').value);
  if (region) $('search').value = selectedRegionLabel();
  selectedSeries = 'all'; selectedWorkIds.clear(); selectedPlace = null; selectedSceneId = null;
  browseMode = 'popular'; groupViewInitialized = false;
  hideDetail(); map?.closePopup(); render(); fitVisible(); window.renderMapDiscovery?.(); saveView(push);
  $('place-list').scrollTop = 0;
}
$('search').addEventListener('focus', openSearch);
$('search').addEventListener('click', openSearch);
$('search').addEventListener('input', () => {
  clearTimeout(searchTimer); searchTimer = setTimeout(updateSearch,150);
});
$('search').addEventListener('keydown', event => {
  if (event.key === 'Escape') { event.preventDefault(); showAllWorks(); $('search').blur(); }
});
$('clear-search').addEventListener('click', () => { $('search').value = ''; updateSearch(null,true); $('search').focus(); });
$('region-tags').innerHTML = Object.entries(regionNames).map(([id,label]) => `<button type="button" data-region="${escapeHtml(id)}" aria-pressed="false">${escapeHtml(label)}</button>`).join('');
$('region-tags').addEventListener('click', event => {
  const button = event.target.closest('[data-region]');
  if (!button) return;
  const regions = new Set((selectedRegion || '').split(',').filter(Boolean));
  if (regions.has(button.dataset.region)) regions.delete(button.dataset.region);
  else regions.add(button.dataset.region);
  $('search').value = '';
  updateSearch([...regions].join(',') || null, true);
});
$('place-list').addEventListener('click', event => {
  const button = event.target.closest('[data-work],[data-place]');
  if (button?.dataset.work) selectWork(button.dataset.work);
  else if (button?.dataset.place) focusPlace(button.dataset.place,true,button.dataset.scene);
});
document.querySelectorAll('[data-browse]').forEach(button => button.addEventListener('click', () => {
  browseMode = button.dataset.browse; renderList(); $('place-list').scrollTop = 0; saveView(true);
}));
document.querySelectorAll('[data-work-tab]').forEach(button => button.addEventListener('click', () => {
  if (workTab === button.dataset.workTab) return;
  workTab = button.dataset.workTab; groupViewInitialized=false; collapsedGroups.clear();renderList();saveView(true);
}));
$('favorites-filter').addEventListener('click', () => {
  favoritesOnly = !favoritesOnly;
  $('favorites-filter').setAttribute('aria-pressed', String(favoritesOnly));
  $('favorites-filter').textContent = favoritesOnly ? tr("★ 收藏中") : tr("☆ 收藏");
  render(); fitVisible(); saveView(true);
});
$('nearby-button').addEventListener('click', locateNearby);
function chooseMapLanguage(next) {
  if (next === mapLanguage) return;
  try { localStorage.setItem('kdrama-language', next); } catch {}
  const url = new URL(location.href);
  url.searchParams.set('lang', next);
  location.assign(url);
}
function toggleMapType(type) {
  if (selectedTypes.has(type)) selectedTypes.delete(type); else selectedTypes.add(type);
  for (const id of selectedWorkIds) if (!selectedTypes.has(workType(seriesById[id]))) selectedWorkIds.delete(id);
  if (selectedSeries !== 'all' && !selectedTypes.has(workType(seriesById[selectedSeries]))) {
    selectedSeries = 'all'; selectedPlace = null; selectedSceneId = null; groupViewInitialized = false;
    hideDetail();
  }
  map?.closePopup(); syncControls(); render(); window.renderMapDiscovery?.(); saveView(true);
}
document.querySelectorAll('[data-map-language]').forEach(button => {
  button.addEventListener('click', () => chooseMapLanguage(button.dataset.mapLanguage));
});
document.querySelectorAll('[data-map-type]').forEach(button => {
  button.addEventListener('click', () => toggleMapType(button.dataset.mapType));
});
$('open-route').addEventListener('click', () => { renderRoute(); $('route-dialog').showModal(); });
$('close-route').addEventListener('click', () => $('route-dialog').close());
$('route-dialog').addEventListener('click', event => { if (event.target === $('route-dialog')) $('route-dialog').close(); });
$('back-to-works').addEventListener('click', () => {
  selectedSeries = 'all'; selectedPlace = null; selectedSceneId = null; groupViewInitialized = false;
  searchOpen = Boolean($('search').value || selectedRegion || selectedWorkIds.size || favoritesOnly);
  if (selectedRegion) $('search').value = selectedRegionLabel();
  hideDetail(); map?.closePopup(); render();
  if (!selectedWorkIds.size) fitVisible();
  saveView(true);
});
$('close-detail').addEventListener('click',closePlace);
$('close-image').addEventListener('click', () => $('image-dialog').close());
$('previous-image').addEventListener('click', () => { galleryIndex -= 1; showGalleryImage(); });
$('next-image').addEventListener('click', () => { galleryIndex += 1; showGalleryImage(); });
$('image-dialog').addEventListener('click', event => { if (event.target === $('image-dialog')) $('image-dialog').close(); });
$('detail-overlay').addEventListener('click',e => {if(e.target.dataset.close) closePlace();});
document.addEventListener('keydown',e => {if(e.key === 'Escape' && !$('image-dialog').open && !$('detail-overlay').hidden) closePlace();});
for (const [id, collapse] of [['collapse-groups',true],['expand-groups',false]]) $(id).addEventListener('click',()=>{
  $('place-list').querySelectorAll('[data-collapse]').forEach(button=>{if(collapse)collapsedGroups.add(button.dataset.collapse);else collapsedGroups.delete(button.dataset.collapse);});
  renderList();saveView();
});
document.querySelectorAll('[data-panel-mode]').forEach(b=>b.addEventListener('click',()=>{panelMode=b.dataset.panelMode;syncControls();map?.invalidateSize({pan:false});renderMarkers();saveView(true);}));
$('detail-collapse').addEventListener('click',closePlace);
document.querySelector('.brand').addEventListener('click',event=>{event.preventDefault();showAllWorks();});
window.addEventListener('popstate',restoreView);
window.addEventListener('hashchange',restoreView);
render(); initMap(); restoreView(); saveView(); initPersonalTools(); initMapDiscovery();
