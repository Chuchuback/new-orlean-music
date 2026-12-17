"""Builds a branch folder of the Jazz Tree from a bilingual spec.

Usage (from the repo root): python3 tools/gen.py russia japan
Reads tools/<name>_spec.py and tools/tracks_sel.py, writes <folder>/ next to nola-music/.
"""
import json, re, sys, os, shutil, importlib
sys.path.insert(0, os.path.dirname(__file__))
from tracks_sel import RU_TRACKS, JP_TRACKS

TREE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EN = {}

def T(x):
    """(ru, en) -> ru, remembering the English. Plain strings pass through."""
    if isinstance(x, tuple):
        ru, en = x
        if ru != en:
            if ru in EN and EN[ru] != en:
                print('  ! two translations for', ru[:60])
            EN[ru] = en
        return ru
    return x

def js(o):
    return json.dumps(o, ensure_ascii=False)

def initials(name):
    w = [x for x in re.split(r'[\s\-–]+', re.sub(r'[«»“”"()&.]', ' ', name)) if x]
    if not w:
        return '?'
    return (w[0][0] + (w[-1][0] if len(w) > 1 else '')).upper()

def build(name):
    global EN
    EN = {}
    mod = importlib.import_module(name + '_spec')
    S = mod.SPEC
    out = os.path.join(TREE, S['folder'])
    os.makedirs(os.path.join(out, 'photos'), exist_ok=True)
    tracks_src = getattr(mod, 'TRACKS', None) or {'russia': RU_TRACKS, 'japan': JP_TRACKS}[name]

    # ---- tracks.js
    tracks = {}
    for k, (vid, a, t, y) in tracks_src.items():
        tracks[k] = {'a': T(a), 't': T(t), 'y': y, 'id': vid}
    used = set()

    # ---- eras
    eras, ch, art, chip = [], {}, [], {}
    for e in S['eras']:
        eras.append({'id': e['id'], 'year': e['year'], 'range': T(e['range']), 'label': T(e['label']),
                     'c': e['c'], 'title': T(e['title']), 'text': [T(x) for x in e['text']],
                     'facts': [[f[0] if not isinstance(f[0], tuple) else T(f[0]), T(f[1])] for f in e['facts']], 'songs': []})
        ch[e['id']] = [k for k in e['tracks'] if k in tracks]
        used.update(ch[e['id']])
        art.append(f"{e['id']}:()=>`{e['art'].strip()}`")
        chip[e['id']] = T(e['chip'])
    people = {e['id']: e['people'] for e in S['eras']}

    bands = [{'x': 0, 'w': 0, 't': T(b[0]), 'c': b[1]} for b in S['bands']]

    M, AT, INS = {}, {}, {}
    for mid, m in S['musicians'].items():
        nm = T(m['name'])
        M[mid] = {'name': nm, 'ini': m.get('ini') or initials(nm), 'x': 0, 'y': 0, 'b': m['b'],
                  'life': T(m['life']), 'role': T(m['role']), 'ch': m['ch'], 'bio': T(m['bio'])}
        AT[mid] = [k for k in m.get('tracks', []) if k in tracks]
        used.update(AT[mid])
        INS[mid] = m.get('ins', 'mic')
    edges = [[a, b, T(l)] for a, b, l in S['edges']]
    for a, b, _ in edges:
        assert a in M and b in M, (a, b)
    for e in S['eras']:
        for p in e['people']:
            assert p in M, p
    gloss = [[T(g[0]), T(g[1]), T(g[2])] for g in S['gloss']]
    quiz = []
    for q in S['quiz']:
        d = {'q': T(q['q']), 'a': [T(x) for x in q['a']]}
        if q.get('e'): d['e'] = T(q['e'])
        if q.get('k'): d['k'] = q['k']; assert q['k'] in tracks, q['k']
        quiz.append(d)
    order = S['map_order']
    for i, col in enumerate(order):
        for mid in col:
            assert M[mid]['b'] == i, (mid, i)
    missing = [k for k in tracks if k not in used]
    if missing:
        print('  tracks not linked anywhere:', missing)

    data = f"""/* Ветка «{T(S['title'])}»: данные. Собрано gen.py — правьте спецификацию и пересобирайте. */
const ART={{
{(','+chr(10)).join(art)}
}};
const ERAS={js(eras)};
const BANDS={js(bands)};
const M={js(M)};
const EDGES={js(edges)};
const PEOPLE={js(people)};
const AT={js(AT)};
const CH={js(ch)};
const MGI_LIST=[];
const CHIPNAMES={js(chip)};
const INS={js(INS)};
const GLOSS={js(gloss)};
const ROOTS=[];
const QUIZ={js(quiz)};
const MAP_ORDER={js(order)};
const DEFAULT_M={js(S['default_m'])};
"""
    radio = S.get('radio')
    if radio:
        st = [{'name': T(x['name']), 'freq': x['freq'], 'tag': T(x['tag']), 'url': x['url'], 'site': x['site'], 'd': T(x['d'])}
              for x in radio['stations']]
        data += f"const RADIO={js({'tz': radio['tz'], 'stations': st})};\n"
    open(os.path.join(out, 'data.js'), 'w', encoding='utf-8').write(data)
    open(os.path.join(out, 'tracks.js'), 'w', encoding='utf-8').write(
        '/* Треки ветки: id — код видео YouTube; embed:"https://..." — вставка ВК/Яндекса вместо YouTube */\nwindow.TRACKS={\n' +
        ',\n'.join(f' {js(k)}:{js(v)}' for k, v in tracks.items()) + '\n};\n')
    # Фото-файлы ветки (photos.js, манифест, сами фото) генератор не перезаписывает
    if not os.path.exists(os.path.join(out, 'photos.js')):
        open(os.path.join(out, 'photos.js'), 'w', encoding='utf-8').write('window.PHOTO_CREDITS={};\n')
    if not os.path.exists(os.path.join(out, 'photo_manifest.json')):
        open(os.path.join(out, 'photo_manifest.json'), 'w', encoding='utf-8').write('{}\n')
    shutil.copy(os.path.join(TREE, 'nola-music', 'download_photos.py'), os.path.join(out, 'download_photos.py'))
    lines = [f"Фотографии для ветки «{T(S['title'])}» / Photos for “{EN.get(S['title'][0], S['title'][1])}”", '',
             'Положите фото в эту папку под именем <id>.jpg (.png или .webp тоже подходят),',
             'или впишите их в ../photo_manifest.json и запустите python3 download_photos.py.', '',
             'id — имя / name']
    for mid, m in S['musicians'].items():
        lines.append(f"{mid} — {m['name'][0]} / {m['name'][1]}")
    open(os.path.join(out, 'photos', 'README.txt'), 'w', encoding='utf-8').write('\n'.join(lines) + '\n')

    # ---- page from the New Orleans template
    page = open(os.path.join(TREE, 'nola-music', 'index.html'), encoding='utf-8').read()
    def rep(a, b):
        nonlocal page
        assert a in page, a[:80]
        page = page.replace(a, b, 1)
    rep('<title>Звук Нового Орлеана</title>', f"<title>{T(S['page_title'])}</title>")
    rep('<div class="kicker">Музыкальный гид · 1718 — сегодня</div>', f"<div class=\"kicker\">{T(S['kicker'])}</div>")
    rep('<h1>Звук <em>Нового</em><br>Орлеана</h1>', f"<h1>{T(S['h1'])}</h1>")
    i = page.index('<p class="lede">'); j = page.index('</p>', i)
    page = page[:i] + f"<p class=\"lede\">{T(S['lede'])}" + page[j:]
    i = page.index('      <button class="mgi-btn"'); j = page.index('\n', i)
    page = page[:i] + page[j + 1:]
    rep('<small>Second line, Spy Boy, баунс и другие слова</small>', f"<small>{T(S['dict_hint'])}</small>")
    i = page.index('  <button role="menuitem" type="button" data-open="rodoslovnye">'); j = page.index('\n', i)
    page = page[:i] + page[j + 1:]
    rep('<span class="count" id="count">1 / 11</span>', f'<span class="count" id="count">1 / {len(eras)}</span>')
    i = page.index('<div class="sheet" id="sh-mgi"'); j = page.index('<section class="people"')
    page = page[:i] + page[j:]
    i = page.index('<div class="sheet" id="sh-roots"'); j = page.index('<div class="sheet" id="sh-quiz"')
    page = page[:i] + page[j:]
    rep('<script src="mgi.js"></script>\n', '')
    # ---- radio of this branch (or no radio at all)
    menu_old = '<button role="menuitem" type="button" data-open="radio"><b>Радио Нового Орлеана</b><small>WWOZ, Jazz WWNO и WTUL в прямом эфире</small></button>'
    if radio:
        menu = f"<b>{T(radio['title'])}</b><small>{T(radio['small'])}</small>"
        EN[menu] = f"<b>{radio['title'][1]}</b><small>{radio['small'][1]}</small>"
        rep(menu_old, f'<button role="menuitem" type="button" data-open="radio">{menu}</button>')
        rep('<h2 id="oz-h">Радио Нового Орлеана</h2>', f"<h2 id=\"oz-h\">{T(radio['title'])}</h2>")
        city = f"{radio['now'][0]} <b id=\"ozTime\"></b>"
        EN[city] = f"{radio['now'][1]} <b id=\"ozTime\"></b>"
        rep('В Новом Орлеане сейчас: <b id="ozTime"></b>', city)
        rep('<span id="ozFreq">90.7</span>', f"<span id=\"ozFreq\">{radio['stations'][0]['freq']}</span>")
    else:
        i = page.index(menu_old); j = page.index('\n', i)
        page = page[:i] + page[j + 1:]
    open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(page)
    # static strings for EN
    EN[re.sub(r'\s+', ' ', S['dict_hint'][0])] = S['dict_hint'][1]
    EN[f"<b>Словарь</b><small>{S['dict_hint'][0]}</small>"] = f"<b>Glossary</b><small>{S['dict_hint'][1]}</small>"
    open(os.path.join(out, 'en.js'), 'w', encoding='utf-8').write(
        '/* Английский перевод ветки: «русская строка» → English */\nwindow.EN=' + json.dumps(EN, ensure_ascii=False, indent=0) + ';\n')
    print(f"{name}: {len(eras)} chapters, {len(M)} musicians, {len(edges)} links, {len(tracks)} tracks, {len(gloss)} terms, {len(quiz)} questions, {len(EN)} EN strings")

if __name__ == '__main__':
    for n in sys.argv[1:]:
        build(n)
