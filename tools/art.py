"""Мотивы для иллюстраций глав (SVG 400×300, земля на y=278).

Каждая функция возвращает кусок SVG. Строка попадает в JS-шаблон `...` движка,
поэтому можно вставлять ${note(...)}, ${grooves(...)}, ${ground}.
Собирать главу: art(band(...), sun(...), eiffel(...), notes(...)).
"""
import random

GROUND = '${ground}'
DARK = '#0d0b1c'


def art(*parts):
    return '\n'.join(p for p in parts if p) + GROUND


def N(x, y, c, o=1):
    return f'${{note({x},{y},"{c}",{o})}}'


def notes(*pts):
    return '<g class="float">' + ''.join(N(*p) for p in pts) + '</g>'


def _g(x, y, s=1, r=0, body=''):
    t = f'translate({x} {y})'
    if r:
        t += f' rotate({r})'
    if s != 1:
        t += f' scale({s})'
    return f'<g transform="{t}">{body}</g>'


# ---------- фон ----------
def band(c, o=.16, kind=0):
    d = ['M0 300L400 40V112L0 300Z', 'M0 60L400 300H300L0 140Z', 'M0 0H400V70Q200 130 0 70Z',
         'M0 210Q200 120 400 210V300H0Z', 'M120 0H220L60 300H-40Z'][kind]
    return f'<path d="{d}" fill="{c}" opacity="{o}"/>'


def sun(cx, cy, r, c, o=.85, pulse=True, dur=5):
    cl = ' class="pulse"' if pulse else ''
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{c}" opacity="{o}"{cl} style="animation-duration:{dur}s"/>'


def moon(cx, cy, r, c='var(--cream)'):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{c}"/><circle cx="{cx + r * .45:.0f}" cy="{cy - r * .2:.0f}" r="{r * .9:.0f}" fill="var(--night)"/>'


def stars(seed=1, n=14, y1=10, y2=120, c='var(--cream)'):
    rnd = random.Random(seed)
    return ''.join(f'<circle cx="{rnd.randint(8, 392)}" cy="{rnd.randint(y1, y2)}" r="{rnd.choice([1.5, 2, 2.5])}" fill="{c}" opacity="{rnd.choice([.5, .7, .9])}"/>' for _ in range(n))


def rays(cx, cy, c, n=10, r1=40, r2=90, o=.5):
    import math
    s = ''
    for i in range(n):
        a = i * 2 * math.pi / n
        s += f'<path d="M{cx + math.cos(a) * r1:.0f} {cy + math.sin(a) * r1:.0f}L{cx + math.cos(a) * r2:.0f} {cy + math.sin(a) * r2:.0f}" stroke="{c}" stroke-width="5" stroke-linecap="round"/>'
    return f'<g class="pulse" opacity="{o}">{s}</g>'


def spotlight(x, c='var(--cream)', w=70, o=.14):
    return f'<path d="M{x - 12} 0H{x + 12}L{x + w} 278H{x - w}Z" fill="{c}" opacity="{o}"/>'


def waves(y, c, o=.45, amp=10):
    d = f'M0 {y}' + ''.join(f'q25 {-amp} 50 0t50 0' for _ in range(4)) + 'V300H0Z'
    return f'<path d="{d}" fill="{c}" opacity="{o}"/>'


def hills(c, o=.4, kind=0):
    d = ['M0 278L80 150L140 220L210 110L290 230L340 170L400 240V278Z',
         'M0 278Q100 170 200 230T400 200V278Z',
         'M0 278L60 200L120 250L200 160L270 240L330 190L400 260V278Z'][kind]
    return f'<path d="{d}" fill="{c}" opacity="{o}"/>'


def snowcaps():
    return ('<path d="M210 110L228 140L214 136L200 146L196 130Z" fill="var(--cream)" opacity=".9"/>'
            '<path d="M80 150L94 172L82 168L70 176L68 166Z" fill="var(--cream)" opacity=".9"/>')


def aurora(c1='var(--jade)', c2='var(--violet)'):
    return (f'<g class="float"><path d="M0 70Q100 20 200 60T400 40" stroke="{c1}" stroke-width="14" fill="none" opacity=".45"/>'
            f'<path d="M0 100Q120 50 220 90T400 70" stroke="{c2}" stroke-width="10" fill="none" opacity=".35"/></g>')


def skyline(c='var(--ink2)', seed=3, y=278, n=9, x0=0, x1=400, win='var(--brass)'):
    rnd = random.Random(seed)
    s, x, w = '', x0, (x1 - x0) / n
    for i in range(n):
        h = rnd.randint(50, 130)
        s += f'<rect x="{x:.0f}" y="{y - h}" width="{w - 4:.0f}" height="{h}" fill="{c}" stroke="var(--line)" stroke-width="2"/>'
        for j in range(rnd.randint(1, 4)):
            s += f'<rect x="{x + 6 + rnd.randint(0, int(w) - 18):.0f}" y="{y - h + 10 + j * 22}" width="7" height="9" fill="{win}" opacity="{rnd.choice([.4, .7, .9])}"/>'
        x += w
    return s


def stripes(cols, x=40, y=40, w=150, h=96, r=-8, o=.9):
    hh = h / len(cols)
    body = ''.join(f'<rect x="0" y="{i * hh:.1f}" width="{w}" height="{hh + .5:.1f}" fill="{c}"/>' for i, c in enumerate(cols))
    return f'<g transform="translate({x} {y}) rotate({r})" opacity="{o}">{body}</g>'


def vstripes(cols, x=40, y=40, w=150, h=96, r=-8, o=.9):
    ww = w / len(cols)
    body = ''.join(f'<rect x="{i * ww:.1f}" y="0" width="{ww + .5:.1f}" height="{h}" fill="{c}"/>' for i, c in enumerate(cols))
    return f'<g transform="translate({x} {y}) rotate({r})" opacity="{o}">{body}</g>'


# ---------- инструменты ----------
def disc(cx, cy, r, c, dur=3):
    return (f'<g class="spin" style="animation-duration:{dur}s"><circle cx="{cx}" cy="{cy}" r="{r}" fill="{DARK}"/>'
            f'${{grooves({cx},{cy},{r * .34:.0f},{r * .92:.0f},5)}}<circle cx="{cx}" cy="{cy}" r="{r * .28:.0f}" fill="{c}"/>'
            f'<circle cx="{cx}" cy="{cy}" r="3" fill="{DARK}"/></g>')


def sax(x, y, s=1, c='var(--brass)', r=0):
    body = (f'<path d="M0 0V102Q0 146 42 146Q80 146 80 110V90" fill="none" stroke="{c}" stroke-width="16" stroke-linecap="round"/>'
            f'<path d="M64 78H98L92 98H70Z" fill="{c}"/><path d="M0 0L-20 -16" stroke="{c}" stroke-width="7" stroke-linecap="round"/>'
            + ''.join(f'<circle cx="0" cy="{24 + i * 20}" r="5" fill="var(--cream)"/>' for i in range(4)))
    return _g(x, y, s, r, body)


def trumpet(x, y, s=1, c='var(--brass)', r=0):
    body = (f'<rect x="0" y="-5" width="120" height="10" rx="5" fill="{c}"/><path d="M118 -6L168 -32V32L118 6Z" fill="{c}"/>'
            f'<path d="M30 5Q30 28 60 28H100Q112 28 112 6" fill="none" stroke="{c}" stroke-width="6"/>'
            + ''.join(f'<rect x="{42 + i * 16}" y="-24" width="8" height="20" fill="{c}"/>' for i in range(3))
            + f'<rect x="-16" y="-3" width="18" height="6" fill="{c}"/>')
    return _g(x, y, s, r, body)


def trombone(x, y, s=1, c='var(--brass)', r=0):
    body = (f'<path d="M0 0H170M0 22H150Q166 22 166 11Q166 0 150 0" fill="none" stroke="{c}" stroke-width="6"/>'
            f'<path d="M-4 -2L-52 -26V48L-4 24Z" fill="{c}"/><path d="M60 0V22" stroke="{c}" stroke-width="6"/>')
    return _g(x, y, s, r, body)


def clarinet(x, y, s=1, c=DARK, r=0):
    body = (f'<rect x="-7" y="0" width="14" height="150" rx="5" fill="{c}" stroke="var(--line)" stroke-width="2"/>'
            f'<path d="M-7 150L-18 176H18L7 150Z" fill="{c}" stroke="var(--line)" stroke-width="2"/>'
            + ''.join(f'<circle cx="0" cy="{24 + i * 22}" r="4" fill="var(--brass)"/>' for i in range(5)))
    return _g(x, y, s, r, body)


def flute(x, y, s=1, c='var(--cream)', r=0):
    body = (f'<rect x="0" y="-5" width="190" height="10" rx="5" fill="{c}"/>'
            + ''.join(f'<circle cx="{60 + i * 20}" cy="0" r="3.5" fill="{DARK}"/>' for i in range(6))
            + f'<circle cx="18" cy="0" r="4" fill="{DARK}"/>')
    return _g(x, y, s, r, body)


def piano(x, y, w=180, h=58, c='var(--cream)'):
    n = max(7, int(w // 20))
    kw = w / n
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4" fill="{c}"/>'
    s += ''.join(f'<path d="M{x + i * kw:.1f} {y}V{y + h}" stroke="{DARK}" stroke-opacity=".35" stroke-width="2"/>' for i in range(1, n))
    for i in range(n - 1):
        if i % 7 in (0, 1, 3, 4, 5):
            s += f'<rect x="{x + (i + 1) * kw - kw * .3:.1f}" y="{y}" width="{kw * .6:.1f}" height="{h * .6:.1f}" fill="{DARK}"/>'
    return s


def grand(x, y, s=1, c=DARK):
    body = (f'<path d="M0 0H150Q190 0 200 30Q210 60 170 62H0Z" fill="{c}" stroke="var(--line)" stroke-width="3"/>'
            f'<path d="M10 0L150 -70" stroke="{c}" stroke-width="6"/><rect x="0" y="62" width="8" height="50" fill="{c}"/>'
            f'<rect x="150" y="62" width="8" height="50" fill="{c}"/><rect x="0" y="40" width="80" height="12" fill="var(--cream)"/>')
    return _g(x, y, s, 0, body)


def guitar(x, y, s=1, c='var(--rose)', r=0):
    body = (f'<circle cx="0" cy="0" r="38" fill="{c}"/><circle cx="0" cy="-44" r="30" fill="{c}"/>'
            f'<circle cx="0" cy="-14" r="12" fill="{DARK}"/><rect x="-6" y="-150" width="12" height="110" fill="{c}"/>'
            f'<rect x="-10" y="-178" width="20" height="30" rx="4" fill="{c}"/><rect x="-14" y="16" width="28" height="6" fill="{DARK}" opacity=".6"/>'
            + ''.join(f'<path d="M{-3 + i * 2} -150V18" stroke="var(--cream)" stroke-width=".8" opacity=".8"/>' for i in range(4)))
    return _g(x, y, s, r, body)


def bass(x, y, s=1, c='#b7713e', r=0):
    body = (f'<ellipse cx="0" cy="40" rx="46" ry="48" fill="{c}"/><ellipse cx="0" cy="-34" rx="36" ry="40" fill="{c}"/>'
            f'<rect x="-6" y="-176" width="12" height="150" fill="{DARK}"/><circle cx="0" cy="-182" r="10" fill="{c}"/>'
            f'<path d="M-18 10Q-24 30 -18 50M18 10Q24 30 18 50" stroke="{DARK}" stroke-width="4" fill="none"/>'
            f'<path d="M0 88V112" stroke="var(--mute)" stroke-width="4"/>')
    return _g(x, y, s, r, body)


def drums(x, y, s=1, c='var(--rose)'):
    body = (f'<circle cx="0" cy="0" r="46" fill="var(--cream)"/><circle cx="0" cy="0" r="46" fill="none" stroke="{c}" stroke-width="8"/>'
            f'<rect x="44" y="-22" width="60" height="22" fill="{c}" opacity=".85"/><ellipse cx="74" cy="-22" rx="30" ry="8" fill="var(--cream)"/>'
            f'<rect x="-66" y="-62" width="4" height="108" fill="var(--mute)"/><ellipse cx="-64" cy="-62" rx="36" ry="6" fill="var(--brass)" class="pulse"/>')
    return _g(x, y, s, 0, body)


def conga(x, y, s=1, c='#b7713e'):
    body = (f'<path d="M-26 -60H26L36 40Q0 54 -36 40Z" fill="{c}"/><ellipse cx="0" cy="-60" rx="26" ry="8" fill="var(--cream)"/>'
            f'<path d="M-30 -20H30M-34 10H34" stroke="var(--brass)" stroke-width="4"/>')
    return _g(x, y, s, 0, body)


def talkingdrum(x, y, s=1, c='#b7713e'):
    body = (f'<path d="M-30 -50H30L8 0L30 50H-30L-8 0Z" fill="{c}"/>'
            f'<ellipse cx="0" cy="-50" rx="30" ry="7" fill="var(--cream)"/><ellipse cx="0" cy="50" rx="30" ry="7" fill="var(--cream)"/>'
            + ''.join(f'<path d="M{-28 + i * 8} -48L{-6 + i * 3} 0L{-28 + i * 8} 48" stroke="var(--cream)" stroke-width="1.5" fill="none" opacity=".7"/>' for i in range(8)))
    return _g(x, y, s, 0, body)


def kora(x, y, s=1, c='#c98b4a'):
    body = (f'<circle cx="0" cy="40" r="44" fill="{c}"/><circle cx="0" cy="40" r="26" fill="none" stroke="{DARK}" stroke-width="3" opacity=".4"/>'
            f'<rect x="-4" y="-150" width="8" height="200" fill="{DARK}"/>'
            + ''.join(f'<path d="M0 -140L{-30 + i * 6} 50" stroke="var(--cream)" stroke-width="1" opacity=".8"/>' for i in range(11)))
    return _g(x, y, s, 0, body)


def berimbau(x, y, s=1, c='var(--cream)'):
    body = (f'<path d="M0 -150Q40 0 0 150" stroke="#b7713e" stroke-width="7" fill="none"/><path d="M2 -148V148" stroke="{c}" stroke-width="1.5"/>'
            f'<circle cx="18" cy="80" r="26" fill="#c98b4a"/><circle cx="12" cy="80" r="10" fill="{DARK}"/>')
    return _g(x, y, s, 0, body)


def mic(x, y, s=1, c='var(--cream)'):
    body = (f'<rect x="-22" y="-60" width="44" height="66" rx="20" fill="{c}"/>'
            + ''.join(f'<path d="M-16 {-48 + i * 10}H16" stroke="{DARK}" stroke-opacity=".35" stroke-width="3"/>' for i in range(5))
            + f'<rect x="-3" y="6" width="6" height="110" fill="var(--mute)"/><rect x="-30" y="114" width="60" height="8" rx="3" fill="var(--mute)"/>')
    return _g(x, y, s, 0, body)


def headphones(x, y, s=1, c='var(--cream)'):
    body = (f'<path d="M-50 0Q-50 -60 0 -60Q50 -60 50 0" stroke="{c}" stroke-width="9" fill="none"/>'
            f'<rect x="-64" y="-6" width="26" height="44" rx="10" fill="{c}"/><rect x="38" y="-6" width="26" height="44" rx="10" fill="{c}"/>')
    return _g(x, y, s, 0, body)


def speaker(x, y, s=1, c='var(--ink2)'):
    body = (f'<rect x="-40" y="-90" width="80" height="140" rx="6" fill="{c}" stroke="var(--line)" stroke-width="3"/>'
            f'<circle cx="0" cy="-56" r="18" fill="{DARK}"/><circle cx="0" cy="10" r="30" fill="{DARK}" class="pulse"/>'
            f'<circle cx="0" cy="10" r="10" fill="var(--mute)"/>')
    return _g(x, y, s, 0, body)


def turntable(x, y, s=1, c='var(--rose)'):
    body = (f'<rect x="-70" y="-50" width="140" height="100" rx="8" fill="var(--ink2)" stroke="var(--line)" stroke-width="3"/>'
            f'<g class="spin" style="animation-duration:2.4s"><circle cx="-10" cy="0" r="40" fill="{DARK}"/>${{grooves(-10,0,12,36,5)}}<circle cx="-10" cy="0" r="11" fill="{c}"/></g>'
            f'<path d="M52 -38V18L30 30" stroke="var(--mute)" stroke-width="4" fill="none"/>')
    return _g(x, y, s, 0, body)


def radio(x, y, s=1, c='#b7713e'):
    body = (f'<path d="M-70 40V-20Q-70 -70 0 -70Q70 -70 70 -20V40Z" fill="{c}"/>'
            f'<path d="M-50 30V-14Q-50 -50 0 -50Q50 -50 50 -14V30Z" fill="var(--cream)" opacity=".85"/>'
            + ''.join(f'<path d="M{-40 + i * 10} -40V24" stroke="{DARK}" stroke-opacity=".3" stroke-width="3"/>' for i in range(9))
            + f'<circle cx="-40" cy="52" r="7" fill="var(--brass)"/><circle cx="40" cy="52" r="7" fill="var(--brass)"/><rect x="-74" y="40" width="148" height="24" fill="{c}"/>')
    return _g(x, y, s, 0, body)


def cassette(x, y, s=1, c='var(--cream)'):
    body = (f'<rect x="-60" y="-38" width="120" height="76" rx="6" fill="{c}"/><rect x="-44" y="-22" width="88" height="30" rx="4" fill="{DARK}"/>'
            f'<g class="spin" style="animation-duration:3s"><circle cx="-22" cy="-7" r="9" fill="var(--cream)"/></g><g class="spin" style="animation-duration:3s"><circle cx="22" cy="-7" r="9" fill="var(--cream)"/></g>')
    return _g(x, y, s, 0, body)


def film(x, y, w=170, c='var(--ink2)', r=0):
    body = f'<rect x="0" y="0" width="{w}" height="56" fill="{c}" stroke="var(--line)" stroke-width="2"/>'
    body += ''.join(f'<rect x="{6 + i * 14}" y="5" width="7" height="7" fill="var(--cream)" opacity=".7"/><rect x="{6 + i * 14}" y="44" width="7" height="7" fill="var(--cream)" opacity=".7"/>' for i in range(int(w // 14)))
    body += ''.join(f'<rect x="{8 + i * 54}" y="16" width="46" height="24" fill="var(--mute)" opacity=".35"/>' for i in range(int(w // 54)))
    return _g(x, y, 1, r, body)


def cup(x, y, s=1, c='var(--cream)'):
    body = (f'<ellipse cx="0" cy="22" rx="46" ry="8" fill="{c}" opacity=".6"/><path d="M-26 -10H26L20 20H-20Z" fill="{c}"/>'
            f'<path d="M26 -4Q40 -4 38 8Q36 16 24 14" stroke="{c}" stroke-width="5" fill="none"/>'
            f'<g class="float"><path d="M-8 -20Q-16 -34 -8 -48M8 -20Q0 -34 8 -48" stroke="{c}" stroke-width="3" fill="none" opacity=".6"/></g>')
    return _g(x, y, s, 0, body)


# ---------- город и природа ----------
def eiffel(x, y=278, h=200, c='var(--ink2)'):
    body = (f'<path d="M0 -200L6 -150L14 -100L30 -50L55 0H33Q0 -40 -33 0H-55L-30 -50L-14 -100L-6 -150Z" fill="{c}" stroke="var(--line)" stroke-width="3"/>'
            f'<rect x="-20" y="-104" width="40" height="6" fill="var(--brass)"/><rect x="-36" y="-54" width="72" height="7" fill="var(--brass)"/>')
    return _g(x, y, h / 200, 0, body)


def bigben(x, y=278, h=220, c='var(--ink2)'):
    body = (f'<rect x="-20" y="-170" width="40" height="170" fill="{c}" stroke="var(--line)" stroke-width="3"/>'
            f'<rect x="-26" y="-196" width="52" height="30" fill="{c}" stroke="var(--line)" stroke-width="3"/>'
            f'<circle cx="0" cy="-181" r="11" fill="var(--cream)"/><path d="M0 -181V-189M0 -181H6" stroke="{DARK}" stroke-width="2"/>'
            f'<path d="M-24 -196L0 -238L24 -196Z" fill="{c}" stroke="var(--line)" stroke-width="3"/>'
            + ''.join(f'<rect x="-10" y="{-150 + i * 30}" width="20" height="14" fill="var(--brass)" opacity=".5"/>' for i in range(5)))
    return _g(x, y, h / 238, 0, body)


def tvtower(x, y=278, h=230, c='var(--ink2)'):
    body = (f'<rect x="-6" y="-200" width="12" height="200" fill="{c}" stroke="var(--line)" stroke-width="2"/>'
            f'<circle cx="0" cy="-150" r="24" fill="{c}" stroke="var(--line)" stroke-width="3"/><rect x="-24" y="-152" width="48" height="5" fill="var(--brass)" opacity=".7"/>'
            f'<rect x="-2" y="-240" width="4" height="44" fill="var(--rose)"/><circle cx="0" cy="-242" r="4" fill="var(--rose)" class="pulse"/>')
    return _g(x, y, h / 242, 0, body)


def wall(y=278, h=70, c='var(--mute)', x0=0, x1=400):
    s = ''
    for x in range(x0, x1, 40):
        s += f'<path d="M{x} {y}V{y - h + 10}Q{x} {y - h} {x + 10} {y - h}H{x + 38}V{y}Z" fill="{c}" opacity=".55" stroke="var(--night)" stroke-width="2"/>'
    return s


def palm(x, y=278, s=1, c='var(--jade)'):
    body = (f'<path d="M0 0Q-10 -70 8 -140" stroke="#8a6a3a" stroke-width="10" fill="none"/>'
            + ''.join(f'<path d="M8 -140Q{40 * dx} {-170 + dy} {70 * dx} {-120 + dy}" stroke="{c}" stroke-width="9" fill="none" stroke-linecap="round"/>'
                      for dx, dy in [(1, 0), (-1, 0), (.7, -40), (-.7, -40), (1, 30), (-1, 30)]))
    return _g(x, y, s, 0, body)


def sugarloaf(c='var(--ink2)', o=.9):
    return (f'<path d="M150 278Q200 100 262 116Q306 132 340 278Z" fill="{c}" opacity="{o}" stroke="var(--line)" stroke-width="3"/>'
            f'<path d="M0 278Q70 200 130 278Z" fill="{c}" opacity="{o}"/>')


def baobab(x, y=278, s=1, c='#6b4a2a', leaf='var(--jade)'):
    body = (f'<path d="M-26 0Q-20 -60 -22 -110H22Q20 -60 26 0Z" fill="{c}"/>'
            f'<path d="M-20 -106L-60 -150M-8 -110L-20 -170M8 -110L24 -168M20 -106L64 -146" stroke="{c}" stroke-width="9" stroke-linecap="round"/>'
            + ''.join(f'<ellipse cx="{cx}" cy="{cy}" rx="26" ry="12" fill="{leaf}" opacity=".85"/>' for cx, cy in [(-62, -156), (-20, -178), (26, -176), (66, -152)]))
    return _g(x, y, s, 0, body)


def ship(x, y, s=1, c='var(--cream)'):
    body = (f'<path d="M-100 0H100L80 30H-84Z" fill="{c}"/><rect x="-60" y="-22" width="110" height="22" fill="{c}" opacity=".85"/>'
            f'<rect x="-30" y="-56" width="20" height="34" fill="var(--rose)"/><rect x="6" y="-56" width="20" height="34" fill="var(--rose)"/>'
            + ''.join(f'<circle cx="{-50 + i * 18}" cy="-11" r="4" fill="{DARK}"/>' for i in range(6)))
    return _g(x, y, s, 0, body)


def dancer(x, y=278, s=1, c='var(--cream)'):
    body = (f'<circle cx="0" cy="-120" r="12" fill="{c}"/><path d="M0 -106L-4 -60L-26 0M-4 -60L22 -2M0 -96L-34 -120M0 -96L30 -76" '
            f'stroke="{c}" stroke-width="9" stroke-linecap="round" fill="none"/>')
    return _g(x, y, s, 0, body)


def bigband(x, y, n=4, c='var(--ink2)', txt='', tc='var(--brass)'):
    s = ''
    for i in range(n):
        s += (f'<rect x="{x + i * 82}" y="{y}" width="64" height="48" rx="4" fill="{c}" stroke="var(--line)" stroke-width="3"/>'
              f'<rect x="{x + 29 + i * 82}" y="{y + 48}" width="6" height="{278 - y - 48}" fill="var(--mute)"/>')
        if txt:
            s += f'<text x="{x + 32 + i * 82}" y="{y + 31}" text-anchor="middle" font-family="Unbounded,sans-serif" font-weight="800" font-size="18" fill="{tc}">{txt[i % len(txt)]}</text>'
    return s


def word(x, y, t, c='var(--cream)', size=34, r=0, o=1):
    tr = f' transform="rotate({r} {x} {y})"' if r else ''
    return f'<text x="{x}" y="{y}" font-family="Unbounded,sans-serif" font-weight="800" font-size="{size}" fill="{c}" opacity="{o}"{tr}>{t}</text>'
