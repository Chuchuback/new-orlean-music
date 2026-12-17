"""Делает «скоро»-узел дерева на главной живой веткой и добавляет её карточку.

Использование (из корня репозитория): python3 tools/hub.py france britain
Данные веток — в BR ниже. Повторный запуск ничего не ломает.
"""
import os, re, sys

TREE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BR = {
 'france': dict(soon='France', code=('FRA', 'FRA'), color='#9d8cff', name=('Франция', 'France'), years=('1918 — сегодня', '1918 — today'),
   title=('Джаз во Франции', 'Jazz in France'), k=('Ветка · 1918 — сегодня', 'Branch · 1918 — today'),
   soonlist='France: Django Reinhardt and manouche',
   p=('«Хеллфайтерс», Жозефина Бейкер, Джанго и Граппелли, погреба Сен-Жермена, Сидни Беше, «Лифт на эшафот», Петруччиани и St Germain.',
      'The Hellfighters, Josephine Baker, Django and Grappelli, the Saint-Germain cellars, Sidney Bechet, “Lift to the Scaffold”, Petrucciani and St Germain.')),
 'britain': dict(pos=(95, 365), soon='Britain', code=('GBR', 'GBR'), color='#5b8bd9', name=('Британия', 'Britain'), years=('1919 — сегодня', '1919 — today'),
   title=('Джаз в Британии', 'Jazz in Britain'), k=('Ветка · 1919 — сегодня', 'Branch · 1919 — today'),
   soonlist='Britain: from trad to the new London scene',
   p=('Танцевальные оркестры Би-би-си, трад и скиффл, клуб Ронни Скотта, свободная импровизация, Soft Machine, эйсид-джаз и новая лондонская сцена.',
      'BBC dance bands, trad and skiffle, Ronnie Scott’s, free improvisation, Soft Machine, acid jazz and the new London scene.')),
 'germany': dict(soon='Germany', code=('GER', 'GER'), color='#ec8f5f', name=('Германия', 'Germany'), years=('1920-е — сегодня', '1920s — today'),
   title=('Джаз в Германии', 'Jazz in Germany'), k=('Ветка · 1920-е — сегодня', 'Branch · 1920s — today'),
   soonlist='Germany: swing under the Nazis, free jazz, ECM',
   p=('Веймарский Берлин, «свинг-югенд» при нацистах, американское радио, джаз за стеной, фри-джаз, ECM и Мюнхен, Берлин сегодня.',
      'Weimar Berlin, the swing kids under the Nazis, American radio, jazz behind the Wall, free jazz, ECM and Munich, Berlin today.')),
 'brazil-cuba': dict(pos=(345, 85), soon='Brazil · Cuba', code=('BR·CU', 'BR·CU'), color='#7fd36b', name=('Бразилия · Куба', 'Brazil · Cuba'), years=('1910-е — сегодня', '1910s — today'),
   title=('Бразилия и Куба', 'Brazil and Cuba'), k=('Ветка · 1910-е — сегодня', 'Branch · 1910s — today'),
   soonlist='Brazil and Cuba',
   p=('Шоро и самба, мамбо и кубоп, босса-нова, Irakere, тропикалия, Buena Vista Social Club и новая латинская сцена.',
      'Choro and samba, mambo and cubop, bossa nova, Irakere, Tropicália, the Buena Vista Social Club and the new Latin scene.')),
 'scandinavia': dict(pos=(690, 120), side='right', soon='Scandinavia', code=('NORD', 'NORD'), color='#8fd3ff', name=('Скандинавия', 'Scandinavia'), years=('1920-е — сегодня', '1920s — today'),
   title=('Джаз Скандинавии', 'Jazz in Scandinavia'), k=('Ветка · 1920-е — сегодня', 'Branch · 1920s — today'),
   soonlist='Scandinavia: the Nordic sound',
   p=('Шведский свинг, американцы в Копенгагене, «Ack Värmeland, du sköna», северный звук ECM, Гарбарек, Свенссон и новая норвежская сцена.',
      'Swedish swing, Americans in Copenhagen, “Ack Värmeland, du sköna”, the Nordic sound of ECM, Garbarek, Svensson and the new Norwegian scene.')),
 'africa': dict(pos=(500, 52), side='right', soon='Africa today', code=('AFR', 'AFR'), color='#d9824a', name=('Африка', 'Africa'), years=('1920-е — сегодня', '1920s — today'),
   title=('Джаз в Африке', 'Jazz in Africa'), k=('Ветка · 1920-е — сегодня', 'Branch · 1920s — today'),
   soonlist='Africa',
   p=('Мараби и квела, Софиатаун, хайлайф, эфиоджаз, афробит Фелы Кути, Ману Дибанго, джаз в изгнании и новая сцена Южной Африки.',
      'Marabi and kwela, Sophiatown, highlife, Ethio-jazz, Fela Kuti’s Afrobeat, Manu Dibango, jazz in exile and the new South African scene.')),
}


def main(keys):
    p = os.path.join(TREE, 'index.html')
    s = open(p, encoding='utf-8').read()
    if '#tree a.live.sm' not in s:
        s = s.replace('#tree a.live:hover .lbl{fill:var(--brass)}',
                      '#tree a.live:hover .lbl{fill:var(--brass)}\n#tree a.live.sm:hover circle.core,#tree a.live.sm:focus circle.core{r:40}', 1)
    for i, key in enumerate(keys):
        b = BR[key]
        if f'href="{key}/"' in s:
            print(key, 'already live'); continue
        m = re.search(r'    <circle cx="(\d+)" cy="(\d+)" r="22" fill="#9d8cff"/><text class="lbl" x="(\d+)" y="(\d+)"( text-anchor="middle")? data-en="' + re.escape(b['soon']) + r'">[^<]*</text>\n', s)
        assert m, key
        x0, y0 = int(m.group(1)), int(m.group(2))
        x, y = b.get('pos', (x0, y0))
        if (x, y) != (x0, y0):  # двигаем и конец ветки на дереве
            s = s.replace(f'{x0} {y0}"/>', f'{x} {y}"/>', 1)
        mm = re.search(r'<path d="(M[^"]* ' + f'{x} {y}' + r')"/>', s)
        if mm:  # тонкая ветка становится цветной
            s = s.replace(mm.group(0), '', 1)
            s = s.replace('    <path d="M492 322Q360 270 220 230" stroke="#46bfa3"/>\n',
                          '    <path d="M492 322Q360 270 220 230" stroke="#46bfa3"/>\n' + f'    <path d="{mm.group(1)}" stroke="{b["color"]}" stroke-width="5"/>\n', 1)
        lx, ly1, ly2, anc = (x + 50, y - 4, y + 12, 'start') if b.get('side') == 'right' else (x, y + 56, y + 72, 'middle')
        fs = 13 if len(b['code'][0]) <= 3 else 11
        node = (f'  <a class="live sm" href="{key}/"><circle class="ring" cx="{x}" cy="{y}" r="42" fill="{b["color"]}" style="animation-delay:{(i % 5) * .4:.1f}s"/>'
                f'<circle class="core" cx="{x}" cy="{y}" r="30" fill="{b["color"]}"/>\n'
                f'    <text x="{x}" y="{y + 5}" text-anchor="middle" font-family="Unbounded" font-weight="800" font-size="{fs}" fill="#14112a" data-en="{b["code"][1]}">{b["code"][0]}</text>\n'
                f'    <text class="lbl" x="{lx}" y="{ly1}" text-anchor="{anc}" data-en="{b["name"][1]}">{b["name"][0]}</text>'
                f'<text class="sub" x="{lx}" y="{ly2}" text-anchor="{anc}" data-en="{b["years"][1]} · 11 chapters">{b["years"][0]} · 11 глав</text></a>\n')
        s = s.replace(m.group(0), '', 1)
        s = s.replace('  <!-- coming soon -->\n', node + '  <!-- coming soon -->\n', 1)
        card = (f'  <a class="card" href="{key}/" style="--c:{b["color"]}"><span class="k" data-en="{b["k"][1]}">{b["k"][0]}</span><h3 data-en="{b["title"][1]}">{b["title"][0]}</h3>\n'
                f'    <p data-en="{b["p"][1]} {{N_EN}}">{b["p"][0]} {{N_RU}}</p><span class="go" data-en="Open the branch →">Открыть ветку →</span></a>\n')
        n = count(key)
        card = card.replace('{N_EN}', f'11 chapters, {n} musicians.').replace('{N_RU}', f'11 глав, {n} {plural(n)}.')
        s = s.replace('</section>\n\n<section class="sect">\n  <div class="kicker" data-en="The trunk">', card + '</section>\n\n<section class="sect">\n  <div class="kicker" data-en="The trunk">', 1)
        s = re.sub(r'    <span data-en="' + re.escape(b['soonlist']) + r'">[^<]*</span>\n', '', s)
        print(key, 'live at', x, y, n, 'musicians')
    open(p, 'w', encoding='utf-8').write(s)


def count(key):
    d = open(os.path.join(TREE, key, 'data.js'), encoding='utf-8').read()
    m = re.search(r'^const M=(\{.*\});$', d, re.M)
    import json
    return len(json.loads(m.group(1)))


def plural(n):
    if n % 10 == 1 and n % 100 != 11:
        return 'музыкант'
    if 2 <= n % 10 <= 4 and not 12 <= n % 100 <= 14:
        return 'музыканта'
    return 'музыкантов'


if __name__ == '__main__':
    main(sys.argv[1:])
