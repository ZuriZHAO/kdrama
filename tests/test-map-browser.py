"""UI regression: serve project on 8044 and start test Chrome with CDP on 9246.
Requires Python websocket-client. Optional arguments: base URL, CDP port.
"""
import json
import sys
import time
import urllib.request
import websocket

base = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8044/'
port = sys.argv[2] if len(sys.argv) > 2 else '9246'
page = next(p for p in json.load(urllib.request.urlopen(f'http://127.0.0.1:{port}/json')) if p.get('type') == 'page')
ws = websocket.create_connection(page['webSocketDebuggerUrl'], origin='http://localhost', http_proxy_host=None, timeout=20)
seq = 0

def cmd(method, params=None):
    global seq
    seq += 1
    ws.send(json.dumps({'id': seq, 'method': method, 'params': params or {}}))
    while True:
        result = json.loads(ws.recv())
        if result.get('id') == seq:
            assert 'error' not in result, result
            return result.get('result', {})

def ev(code):
    result = cmd('Runtime.evaluate', {'expression': code, 'returnByValue': True, 'awaitPromise': True})
    assert 'exceptionDetails' not in result, result
    return result.get('result', {}).get('value')

def wait(code):
    for _ in range(150):
        if ev('Boolean(' + code + ')'):
            return
        time.sleep(.1)
    raise AssertionError('Timeout: ' + code)

cmd('Emulation.setDeviceMetricsOverride', {'width': 1440, 'height': 1000, 'deviceScaleFactor': 1, 'mobile': False})
cmd('Page.navigate', {'url': base})
wait("typeof window.renderMapDiscovery==='function' && markers.size > 0 && map")
# The overview must frame Korea even when the catalogue contains overseas shoots.
def korea_in_view():
    return ev("""[[37.5665,126.9780],[35.1796,129.0756]].every(ll => {
      const p=map.latLngToContainerPoint(ll), rect=$('map').getBoundingClientRect();
      const sidebar=document.querySelector('.sidebar').getBoundingClientRect();
      const x=rect.left+p.x, y=rect.top+p.y;
      return map.getZoom()>=5 && map.getBounds().contains(ll)
        && !(x>=sidebar.left && x<sidebar.right && y>=sidebar.top && y<sidebar.bottom);
    })""")

assert korea_in_view()
assert ev("document.body.dataset.sidebar==='idle' && $('place-list').hidden")
ev("$('search').click()")
assert ev("""series.every(work => {
  const card = document.querySelector(`[data-work="${work.id}"] .work-main small:last-child`);
  return card && parseInt(card.textContent, 10) === places.filter(p => p.workId === work.id).length;
})""")
ev("document.querySelector('[data-browse=recent]').click()")
assert ev("""places.filter(p => /^(kcisa-|research-)/.test(p.id))
  .every(p => document.querySelector(`[data-work="${p.workId}"]`))""")
overseas = ev("places.find(p => p.lng < 0).id")
cmd('Page.navigate', {'url': base + '#place=' + overseas})
wait("typeof selectedPlace !== 'undefined' && selectedPlace===" + json.dumps(overseas) + " && map.getBounds().contains(markers.get(selectedPlace).getLatLng())")
cmd('Emulation.setDeviceMetricsOverride', {'width':390,'height':844,'deviceScaleFactor':1,'mobile':True})
cmd('Page.navigate', {'url': base})
wait("typeof window.renderMapDiscovery==='function' && map.getSize().x===390")
assert korea_in_view()
ev("map.setView([50,-50],2,{animate:false});document.querySelector('.brand').click()")
wait("map.getZoom()>=5 && map.getBounds().contains([37.5665,126.978])")
assert korea_in_view()
cmd('Emulation.setDeviceMetricsOverride', {'width':1440,'height':1000,'deviceScaleFactor':1,'mobile':False})
cmd('Page.navigate', {'url': base})
wait("typeof window.renderMapDiscovery==='function' && map.getSize().x===1440")
# Dense areas must keep one independent marker per landmark at every zoom.
for zoom in [5, 10, 15]:
    ev(f"map.setView([37.55,126.99],{zoom},{{animate:false}});renderMarkers()")
    assert ev("document.querySelectorAll('.cluster-marker,.cluster-list').length===0")
    wait("""!markerFrame && visiblePlaces().filter(p=>map.getBounds().pad(.2).contains([p.lat,p.lng])).every(p=>{
      const marker=markers.get(p.id), at=marker.getLatLng();
      return map.hasLayer(marker) && at.lat===p.lat && at.lng===p.lng && marker.getElement().textContent==='';
    })""")
assert ev("[...document.querySelectorAll('.pin')].every(p=>p.getBoundingClientRect().width<=10)")
# Use temporary browser-only group labels, never modify the published catalogue.
ev("""window.fixtureWork=places.find(p=>(scenesByLandmark.get(p.id)||[]).some(scene=>sceneImageUrl(scene))
  && places.filter(x=>x.workId===p.workId).length>=3).workId;
window.fixturePlaces=places.filter(p=>p.workId===fixtureWork);
window.originalGroups=fixturePlaces.map(p=>p.group);
fixturePlaces.forEach((p,i)=>p.group=i%2?'测试组乙':'测试组甲');selectWork(fixtureWork);""")
assert ev("!$('thumbnail-toggle') && !$('reset-map')")
ev("window.withStill=fixturePlaces.find(p=>(scenesByLandmark.get(p.id)||[]).some(s=>sceneImageUrl(s)));map.setView([withStill.lat,withStill.lng],13,{animate:false});void 0")
wait("document.querySelectorAll('.scene-thumbnail-marker').length>0")
ev("map.setZoom(10,{animate:false});void 0")
wait("!document.querySelector('.scene-thumbnail-marker') && !!document.querySelector('.pin')")
cmd('Page.reload')
wait("typeof markers !== 'undefined' && markers.size>0 && map")
assert ev("!document.querySelector('.scene-thumbnail-marker')")
ev("window.fixtureWork=selectedSeries;window.fixturePlaces=places.filter(p=>p.workId===fixtureWork);window.originalGroups=fixturePlaces.map(p=>p.group);fixturePlaces.forEach((p,i)=>p.group=i%2?'测试组乙':'测试组甲');renderList();")
assert ev("document.querySelectorAll('[data-collapse]').length===2")
assert ev("[...document.querySelectorAll('[data-collapse]')].every((b,i)=>b.getAttribute('aria-expanded')===String(i===0))")
ev("window.beforeIds=visiblePlaces().map(p=>p.id).join();window.beforeView=JSON.stringify([map.getCenter(),map.getZoom()]);document.querySelector('[data-collapse]').click()")
assert ev("document.querySelector('[data-collapse]').getAttribute('aria-expanded')==='false'")
assert ev("visiblePlaces().map(p=>p.id).join()===beforeIds && JSON.stringify([map.getCenter(),map.getZoom()])===beforeView")
assert ev("document.activeElement.matches('[data-collapse]')")
cmd('Page.reload')
wait("typeof groupViewInitialized !== 'undefined' && groupViewInitialized && map")
assert ev("collapsedGroups.has('测试组甲')")
# Recreate browser-only fixture after reload; persisted folder state remains valid.
ev("window.fixtureWork=selectedSeries;window.fixturePlaces=places.filter(p=>p.workId===fixtureWork);window.originalGroups=fixturePlaces.map(p=>p.group);fixturePlaces.forEach((p,i)=>p.group=i%2?'测试组乙':'测试组甲');renderList();")
ev("$('collapse-groups').click()")
assert ev("[...document.querySelectorAll('[data-collapse]')].every(b=>b.getAttribute('aria-expanded')==='false')")
ev("$('expand-groups').click()")
assert ev("[...document.querySelectorAll('[data-collapse]')].every(b=>b.getAttribute('aria-expanded')==='true')")
ev("window.beforeIds=visiblePlaces().map(p=>p.id).join();window.beforeView=JSON.stringify([map.getCenter(),map.getZoom()]);document.querySelector('[data-work-tab=episode]').click()")
assert ev("visiblePlaces().map(p=>p.id).join()===beforeIds && JSON.stringify([map.getCenter(),map.getZoom()])===beforeView")
ev("history.back()")
wait("workTab==='group'")
# A landmark in several episodes uses that episode's screenshot and never
# appears under Ungrouped merely because another screenshot has no episode.
ev("""window.sceneFixtureId=fixturePlaces[0].id;window.savedScenes=scenesByLandmark.get(sceneFixtureId);
window.episodeImages=[...new Set(catalog.scenes.map(s=>s.image).filter(url=>url?.startsWith('./assets/')))].slice(0,3);
scenesByLandmark.set(sceneFixtureId,episodeImages.map((image,i)=>({episode:[1,2,null][i],image})));
document.querySelector('[data-work-tab=episode]').click();""")
assert ev("""[1,2].every(n=>{
const heading=[...document.querySelectorAll('[data-collapse]')].find(b=>b.dataset.collapse===`第 ${n} 集`);
return episodeImages.length===3 && heading?.nextElementSibling.querySelector(`[data-place="${sceneFixtureId}"] img`)?.getAttribute('src')===episodeImages[n-1];
})""")
assert ev("![...document.querySelectorAll('[data-collapse]')].find(b=>b.dataset.collapse==='未分组')?.nextElementSibling.querySelector(`[data-place=\"${sceneFixtureId}\"]`)")
ev("scenesByLandmark.set(sceneFixtureId,savedScenes||[]);document.querySelector('[data-work-tab=group]').click()")
ev("$('expand-groups').click();document.querySelector('[data-place]').click()")
assert ev("!!selectedPlace && !detailMode && !!document.querySelector('.place-popup')")
ev("document.querySelector('.place-popup-actions button').click()")
assert ev('detailMode')
ev("hideDetail();$('collapse-groups').click();focusPlace(selectedPlace)")
assert ev("!document.querySelector('.place-card.active').parentElement.hidden")
# 100+ landmarks default to the first folder open, independent of map filtering.
ev("""window.fixtureAdded=[];for(let i=0;i<101;i++){const p={...fixturePlaces[0],id:'browser-test-'+i,group:'大组'+i};fixtureAdded.push(p);places.push(p);}
groupViewInitialized=false;renderList();""")
assert ev("[...document.querySelectorAll('[data-collapse]')].filter(b=>b.getAttribute('aria-expanded')==='true').length===1")
ev("places.splice(places.length-fixtureAdded.length);fixturePlaces.forEach((p,i)=>p.group=originalGroups[i]);groupViewInitialized=false;render();")
cmd('Emulation.setDeviceMetricsOverride', {'width': 390, 'height': 844, 'deviceScaleFactor': 1, 'mobile': True})
ev("document.querySelector('[data-panel-mode=half]').click()")
time.sleep(.4)
assert ev('document.documentElement.scrollWidth<=390')
assert ev("$('work-tabs').getBoundingClientRect().right<=390")
ev("document.querySelector('[data-panel-mode=collapsed]').click()")
time.sleep(.4)
assert ev("document.querySelector('.map-panel').getBoundingClientRect().height>780")
print('PASS: independent small markers at all zooms, automatic screenshots on zoom, folds preserve map, episode screenshots, popup and mobile layout.')
ws.close()
