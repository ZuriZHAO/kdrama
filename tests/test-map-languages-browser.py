"""Check the public map via the same Chrome CDP harness as test-map-browser.py."""
from pathlib import Path

exec(Path(__file__).with_name('test-map-browser.py').read_text(encoding='utf8').split("cmd('Emulation.setDeviceMetricsOverride'")[0])

def search(term):
    ev("document.querySelector('#search').value=" + json.dumps(term) + ";document.querySelector('#search').dispatchEvent(new Event('input'))")
    wait("new URL(location).searchParams.get('q')===" + json.dumps(term))

def wait_for_cards(expected):
    wait("""(() => {
      const expectedIDs = new Set(series.filter(w=>""" + expected + """).map(w=>w.id));
      const cards = [...document.querySelectorAll('.work-card')];
      return cards.length===expectedIDs.size && cards.every(el=>expectedIDs.has(el.dataset.work));
    })()""")

def choose_language(language):
    ev("document.querySelector('[data-map-language=" + language + "]').click()")
    wait("typeof window.renderMapDiscovery==='function' && document.documentElement.lang===" + json.dumps('zh-CN' if language=='zh' else language))
    assert ev("document.querySelectorAll('[data-map-language][aria-pressed=true]').length===1 && document.querySelector('[data-map-language=" + language + "]').getAttribute('aria-pressed')==='true'")

def toggle(category):
    button = "document.querySelector('[data-map-type=" + category + "]')"
    before = ev(button + ".getAttribute('aria-pressed')")
    ev(button + ".click()")
    wait("!markerFrame")
    assert ev(button + ".getAttribute('aria-pressed')") == ('false' if before=='true' else 'true')

def check_toolbar():
    assert ev("""(() => {
      const toolbar = document.querySelector('.map-options');
      const buttons = [...toolbar.querySelectorAll('button')];
      const rect = toolbar.getBoundingClientRect();
      const discovery = document.querySelector('.map-discovery').getBoundingClientRect();
      const languages = [...toolbar.querySelectorAll('[data-map-language]')].map(b => b.getBoundingClientRect());
      const types = [...toolbar.querySelectorAll('[data-map-type]')].map(b => b.getBoundingClientRect());
      return languages.length === 3 && types.length === 3 && buttons.length === 6 && !toolbar.querySelector('input, select, details')
        && languages[0].bottom < types[0].top
        && [languages, types].every(row => row.every((r, i) => r.top === row[0].top && (i === 0 || r.left >= row[i-1].right)))
        && rect.bottom <= document.querySelector('#nearby-button').getBoundingClientRect().top
        && rect.left >= 0 && rect.right <= innerWidth
        && (discovery.left >= rect.right || discovery.right <= rect.left || discovery.top >= rect.bottom)
        && buttons.every(button => {
          const r = button.getBoundingClientRect();
          return document.elementFromPoint(r.left + r.width/2, r.top + r.height/2) === button;
        });
    })()""")

cmd('Network.enable')
cmd('Network.setCacheDisabled', {'cacheDisabled':True})
cmd('Emulation.setDeviceMetricsOverride', {'width':390,'height':844,'deviceScaleFactor':1,'mobile':True})
cmd('Page.navigate',{'url':base.split('?')[0]+'?lang=zh'})
wait("typeof window.renderMapDiscovery==='function' && document.querySelectorAll('.work-card').length===154")
assert ev("!!document.querySelector('.brand') && document.querySelector('.brand').textContent.includes('Kdrama') && !$('reset-map') && !$('thumbnail-toggle')")
assert ev("series.every(w=>w.title && w.original && w.titleEn)")
for width in [1440, 901, 900, 741, 740, 421, 420, 390, 320]:
    cmd('Emulation.setDeviceMetricsOverride', {'width':width,'height':844,'deviceScaleFactor':1,'mobile':width<=740})
    check_toolbar()
assert ev("document.querySelectorAll('[data-map-type][aria-pressed=true]').length===3")
assert ev("document.querySelector('.work-card').dataset.work==='love-in-disguise'")
for term in ['我的有罪之人','伪装恋爱','나의 유죄인간','Love in Disguise']:
    search(term)
    wait_for_cards("w.id==='love-in-disguise'")
    assert ev("document.querySelector('.work-main strong').textContent==='我的有罪之人'")
for term in ['灵指', 'Spirit Fingers', '스피릿 핑거스']:
    search(term)
    wait_for_cards("w.id==='spirit-fingers'")
    assert ev("document.querySelector('.work-main strong').textContent==='灵指'")
for term in ['钢铁少女团', 'Iron Girls', '무쇠소녀단']:
    search(term)
    wait_for_cards("w.id.startsWith('iron-girls')")
    assert ev("['钢铁少女团','钢铁少女团 第二季','钢铁少女团 第三季'].every(title=>[...document.querySelectorAll('.work-main strong')].some(el=>el.textContent===title))")
for name, terms in [
    ('现在拨打的电话', ['现在拨打的电话', '您拨打的电话是', 'When the Phone Rings']),
    ('向你奔去的速度493km', ['向你奔去的速度493km', '由零开始爱上你', '从零开始爱上你', 'Love All Play']),
    ('昆池岩', ['昆池岩', '疯人院逐个捉', 'Gonjiam: Haunted Asylum']),
    ('出差十五夜', ['出差十五夜', 'The Game Caterers']),
]:
    for term in terms:
        search(term)
        assert ev("[...document.querySelectorAll('.work-main strong')].some(el=>el.textContent===" + json.dumps(name) + ")")
search('综艺')
wait_for_cards("workType(w)==='variety'")
assert ev("visiblePlaces().length>0 && visiblePlaces().every(p=>workType(seriesById[p.workId])==='variety')")
search('电影')
wait_for_cards("workType(w)==='movie'")
ev("$('search').value='';$('search').dispatchEvent(new Event('input'))")
wait("!new URL(location).searchParams.has('q')")
toggle('drama')
wait_for_cards("workType(w)!=='drama'")
assert ev("visiblePlaces().every(p=>workType(seriesById[p.workId])!=='drama') && [...markers].every(([id,m])=>!map.hasLayer(m)||workType(seriesById[placesById[id].workId])!=='drama')")
assert ev("[...document.querySelectorAll('[data-discover-work]')].every(b=>workType(seriesById[b.dataset.discoverWork])!=='drama')")
choose_language('ko')
check_toolbar()
wait_for_cards("workType(w)!=='drama'")
assert ev("document.querySelector('[data-browse=popular]').textContent==='인기 작품'")
toggle('movie')
toggle('variety')
wait_for_cards("false")
assert ev("visiblePlaces().length===0 && !document.querySelector('[data-discover-work]')")
toggle('drama')
ev("document.querySelector('[data-work=love-in-disguise]').click()")
assert ev("document.querySelector('.work-title-name').textContent==='나의 유죄인간'")
choose_language('en')
check_toolbar()
assert ev("document.querySelector('.work-title-name').textContent==='Love in Disguise' && document.querySelector('.brand').textContent.includes('Kdrama')")
assert ev("$('search').placeholder.includes('categories') && $('nearby-button').textContent==='Nearby locations'")
ev("document.querySelector('.brand').click()")
search('伪装恋爱')
assert ev("document.querySelector('.work-main strong').textContent==='Love in Disguise'")
choose_language('zh')
assert ev("document.querySelector('.work-main strong').textContent==='我的有罪之人'")
print('PASS: localized controls, 154 titles, ranking, aliases, category search, combined filters, empty selection and language persistence.')
ws.close()
