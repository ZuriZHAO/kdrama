"""Check the public map via the same Chrome CDP harness as test-map-browser.py."""
from pathlib import Path

exec(Path(__file__).with_name('test-map-browser.py').read_text(encoding='utf8').split("cmd('Emulation.setDeviceMetricsOverride'")[0])

def search(term):
    ev("document.querySelector('#search').value=" + json.dumps(term) + ";document.querySelector('#search').dispatchEvent(new Event('input'))")
    wait("new URL(location).searchParams.get('q')===" + json.dumps(term))

def check_cards_match(expected):
    return ev("""(() => {
      const expectedIDs = new Set(series.filter(w=>""" + expected + """).map(w=>w.id));
      const cards = [...document.querySelectorAll('.work-card')];
      return cards.length===expectedIDs.size && cards.every(el=>expectedIDs.has(el.dataset.work));
    })()""")

def choose_language(language):
    ev("$('map-language').value=" + json.dumps(language) + ";$('map-language').dispatchEvent(new Event('change'))")
    wait("typeof window.renderMapDiscovery==='function' && document.documentElement.lang===" + json.dumps('zh-CN' if language=='zh' else language))

def toggle(category):
    ev("document.querySelector('#type-menu input[value=" + category + "]').click()")
    wait("!markerFrame")

cmd('Network.enable')
cmd('Network.setCacheDisabled', {'cacheDisabled':True})
cmd('Emulation.setDeviceMetricsOverride', {'width':390,'height':844,'deviceScaleFactor':1,'mobile':True})
cmd('Page.navigate',{'url':base.split('?')[0]+'?lang=zh'})
wait("typeof window.renderMapDiscovery==='function' && document.querySelectorAll('.work-card').length===154")
assert ev("!!document.querySelector('.brand') && document.querySelector('.brand').textContent.includes('Kdrama') && !$('reset-map') && !$('thumbnail-toggle')")
assert ev("series.every(w=>w.title && w.original && w.titleEn)")
assert ev("document.querySelector('#type-menu').getBoundingClientRect().right<=390 && document.querySelector('.map-discovery').getBoundingClientRect().right<=document.querySelector('#type-menu').getBoundingClientRect().left")
assert ev("document.querySelector('.work-card').dataset.work==='love-in-disguise'")
for term in ['我的有罪之人','伪装恋爱','나의 유죄인간','Love in Disguise']:
    search(term)
    assert check_cards_match("w.id==='love-in-disguise'")
    assert ev("document.querySelector('.work-main strong').textContent==='我的有罪之人'")
search('综艺')
assert check_cards_match("workType(w)==='variety'")
assert ev("visiblePlaces().length>0 && visiblePlaces().every(p=>workType(seriesById[p.workId])==='variety')")
search('电影')
assert check_cards_match("workType(w)==='movie'")
ev("$('search').value='';$('search').dispatchEvent(new Event('input'))")
wait("!new URL(location).searchParams.has('q')")
toggle('drama')
assert check_cards_match("workType(w)!=='drama'")
assert ev("visiblePlaces().every(p=>workType(seriesById[p.workId])!=='drama') && [...markers].every(([id,m])=>!map.hasLayer(m)||workType(seriesById[placesById[id].workId])!=='drama')")
assert ev("[...document.querySelectorAll('[data-discover-work]')].every(b=>workType(seriesById[b.dataset.discoverWork])!=='drama')")
choose_language('ko')
assert check_cards_match("workType(w)!=='drama'")
assert ev("document.querySelector('[data-browse=popular]').textContent==='인기 작품'")
toggle('movie')
toggle('variety')
assert check_cards_match("false")
assert ev("visiblePlaces().length===0 && !document.querySelector('[data-discover-work]')")
toggle('drama')
ev("document.querySelector('[data-work=love-in-disguise]').click()")
assert ev("document.querySelector('.work-title-name').textContent==='나의 유죄인간'")
choose_language('en')
assert ev("document.querySelector('.work-title-name').textContent==='Love in Disguise' && document.querySelector('.brand').textContent.includes('Kdrama')")
assert ev("$('search').placeholder.includes('categories') && $('nearby-button').textContent==='Nearby locations'")
ev("document.querySelector('.brand').click()")
search('伪装恋爱')
assert ev("document.querySelector('.work-main strong').textContent==='Love in Disguise'")
choose_language('zh')
assert ev("document.querySelector('.work-main strong').textContent==='我的有罪之人'")
print('PASS: localized controls, 154 titles, ranking, aliases, category search, combined filters, empty selection and language persistence.')
ws.close()
