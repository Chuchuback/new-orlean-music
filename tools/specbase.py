"""Помощники для спецификаций веток: короче писать главы, музыкантов, радио и треки.

Все тексты — пары (русский, английский). Треки описываются запросом для поиска
на YouTube; найденные коды видео лежат в tools/<ветка>_ids.json.
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))


def life(a=None, b=None, since=None, until=None):
    """Годы жизни или существования группы."""
    if since and until:
        return (f'{since}–{until}', f'{since}–{until}')
    if since:
        return (f'с {since}', f'since {since}')
    if a and b:
        return (f'{a}–{b}', f'{a}–{b}')
    return (f'р. {a}', f'b. {a}')


def mu(name, b, ch, ins, lf, role, bio, tracks=()):
    return {'name': name, 'b': b, 'ch': ch, 'ins': ins, 'life': lf, 'role': role, 'bio': bio, 'tracks': list(tracks)}


def era(id, year, rng, label, c, title, chip, text, facts, people, tracks, art):
    return {'id': id, 'year': year, 'range': rng, 'label': label, 'c': c, 'title': title, 'chip': chip,
            'text': text, 'facts': facts, 'people': people, 'tracks': tracks, 'art': art}


def station(name, freq, tag, url, site, d):
    return {'name': name, 'freq': freq, 'tag': tag, 'url': url, 'site': site, 'd': d}


def tracks(key, Q):
    """Q: {id: (запрос для поиска, (артист ru, en), название, год)} -> треки с найденными кодами видео."""
    p = os.path.join(HERE, f'{key}_ids.json')
    ids = json.load(open(p, encoding='utf-8')) if os.path.exists(p) else {}
    return {k: (ids[k], a, t, y) for k, (q, a, t, y) in Q.items() if ids.get(k)}
