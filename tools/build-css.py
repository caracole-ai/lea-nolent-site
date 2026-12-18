#!/usr/bin/env python3
"""Construit la CSS globale du site à partir des feuilles de style des maquettes desktop.

Chaque maquette (`maquettes/*.dc.html`, hors mobile et grand écran) embarque sa propre
feuille, presque identique d'une page à l'autre. Ce script en fait l'union, dans l'ordre
de la cascade d'origine, puis :
  - remplace `/_blob/<id>` par le fichier renommé de `public/images` (fonds : WebP de `bg/`) ;
  - retire les règles mortes listées dans `tools/css-dead.json` (aucun élément ne les porte
    dans aucune maquette, vérifié dans le navigateur par `tools/css-dead.mjs`) ;
  - découpe le résultat en fichiers thématiques contigus, importés dans l'ordre par
    `app/assets/css/main.css`, ce qui conserve l'ordre exact de la cascade.

Usage : python3 tools/build-css.py          (écrit app/assets/css/maquette/*.css)
        python3 tools/build-css.py --rules  (écrit seulement tools/.css-rules.json, pour css-dead.mjs)
"""
import glob, json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
MAQ = os.path.join(ROOT, 'maquettes')
OUT = os.path.join(ROOT, 'app', 'assets', 'css', 'maquette')

BASE = 'Page-Guide-Prix-Architecte.dc.html'
# ordre de fusion : chaque fichier apporte les règles que la base n'a pas
MERGE = ['C-Pervenche.dc.html', 'Page-Projet-Garbin.dc.html', 'Page-Projet-HouseVT.dc.html',
         'Page-SEO-Architecte-Aix.dc.html']

# fichier de sortie selon le dernier commentaire de section rencontré
SECTIONS = [
    ('Grain :', 'base'),
    ('Footer —', 'footer'),
    ('Instagram —', 'instagram'),
    ('Nav —', 'header'),
    ('Typo T1', 'home'),
    ('Trois formules :', 'prestations-colonnes'),
    ('Les visuels passent', 'base-calques'),
    ('===== Pages intérieures', 'pages'),
    ('Pré-footer 3A', 'prefooter'),
    ('Deux façons de rénover', 'formules'),
    ('Pages SEO :', 'seo'),
    ('Guides : article', 'guides'),
    ('Tarifs : la carte', 'carte'),
]

BG = {'texture-grain', 'sejour-colore-banquette', 'visite-avant-achat-salon-cheminee',
      'croquis-coupe-alcove', 'studio-mezzanine-verriere', 'studio-33-sejour-bureau-canape'}


def style_of(name):
    t = open(os.path.join(MAQ, name), encoding='utf8').read()
    return '\n'.join(re.findall(r'<style>(.*?)</style>', t, re.S))


def parse(css, media=''):
    """Liste d'éléments : ('c', texte) | ('r', media, sélecteur, corps) | ('k', entête, corps)."""
    items, i, n = [], 0, len(css)
    while i < n:
        while i < n and css[i].isspace():
            i += 1
        if i >= n:
            break
        if css.startswith('/*', i):
            j = css.index('*/', i) + 2
            items.append(('c', css[i:j]))
            i = j
            continue
        j = css.find('{', i)
        if j < 0:
            break
        sel = re.sub(r'\s+', ' ', css[i:j].strip())
        if sel.startswith('@'):
            depth, k = 1, j + 1
            while depth and k < n:
                depth += {'{': 1, '}': -1}.get(css[k], 0)
                k += 1
            body = css[j + 1:k - 1]
            if sel.startswith('@keyframes'):
                items.append(('k', sel, re.sub(r'\s+', ' ', body.strip())))
            else:
                ctx = (media + ' and ' if media else '') + sel
                items.extend(x for x in parse(body, ctx) if x[0] != 'c')
            i = k
        else:
            k = css.index('}', j)
            items.append(('r', media, sel, re.sub(r'\s+', ' ', css[j + 1:k].strip())))
            i = k + 1
    return items


def merged():
    out = parse(style_of(BASE))
    for name in MERGE:
        pos = {it: p for p, it in enumerate(out)}
        last = -1
        for it in parse(style_of(name)):
            if it[0] == 'c':
                continue
            if it in pos:
                last = pos[it]
                continue
            if it in out[last + 1:last + 2]:
                continue
            out.insert(last + 1, it)
            last += 1
            pos = {x: p for p, x in enumerate(out)}
    # doublons exacts (la landing répète quelques règles) : on garde la dernière occurrence
    seen, dedup = set(), []
    for it in reversed(out):
        if it[0] != 'c' and it in seen:
            continue
        seen.add(it)
        dedup.append(it)
    return list(reversed(dedup))


# Règles qui lisaient l'attribut style des maquettes : le site n'a plus de style en ligne.
# Une couleur posée à la main sur un mot souligné devient une classe modificatrice `u--*`
# (app/assets/css/utilities.css) ; la règle « mot en italique du h1 » n'a plus de cible.
STYLE_ATTR = [
    (':not([style*="color"])', ':not([class*="u--"])'),
    # sur le site, les sections d'une page sont dans <main> (la page Vue), lui-même dans .grainy
    ('.grainy > section', '.grainy > main > section'),
]
DROP_SELECTORS = {'#accueil h1 > span[style*="italic"]'}


def fix_urls(text, names):
    def repl(m):
        name = names[m.group(1)]
        if name in BG:
            return f'/images/bg/{name}.webp'
        ext = os.path.splitext(glob.glob(os.path.join(MAQ, 'assets', m.group(1) + '.*'))[0])[1]
        return f'/images/{name}{ext}'
    return re.sub(r'/_blob/([a-f0-9]{32})', repl, text)


def main():
    items = merged()
    if '--rules' in sys.argv:
        rules = [{'i': p, 'media': it[1], 'sel': it[2]} for p, it in enumerate(items) if it[0] == 'r']
        json.dump(rules, open(os.path.join(ROOT, 'tools', '.css-rules.json'), 'w'), ensure_ascii=False)
        print(len(rules), 'règles')
        return
    names = json.load(open(os.path.join(ROOT, 'tools', 'image-names.json')))
    dead_path = os.path.join(ROOT, 'tools', 'css-dead.json')
    dead = {(d['media'], d['sel']) for d in json.load(open(dead_path))} if os.path.exists(dead_path) else set()

    kept = [it for it in items if not (it[0] == 'r' and ((it[1], it[2]) in dead or it[2] in DROP_SELECTORS))]
    for old, new in STYLE_ATTR:
        kept = [('r', it[1], it[2].replace(old, new), it[3]) if it[0] == 'r' else it for it in kept]
    used_kf = ' '.join(it[3] for it in kept if it[0] == 'r')
    kept = [it for it in kept
            if it[0] != 'k' or re.search(r'\b' + re.escape(it[1].split()[1]) + r'\b', used_kf)]
    # commentaires de section qui ne précèdent plus aucune règle
    kept = [it for p, it in enumerate(kept)
            if it[0] != 'c' or (p + 1 < len(kept) and kept[p + 1][0] != 'c')
            or any(it[1].startswith('/* ' + s) for s, _ in SECTIONS)]

    files, current = {}, 'base'
    order = []
    for it in kept:
        if it[0] == 'c':
            for prefix, fname in SECTIONS:
                if it[1].startswith('/* ' + prefix):
                    current = fname
        if current not in files:
            files[current] = []
            order.append(current)
        files[current].append(it)

    os.makedirs(OUT, exist_ok=True)
    for f in glob.glob(os.path.join(OUT, '*.css')):
        os.remove(f)
    for idx, fname in enumerate(order):
        lines, media = [], None
        for it in files[fname]:
            m = it[1] if it[0] == 'r' else ''
            if media and m != media:
                lines.append('}')
                media = None
            if it[0] == 'c':
                lines.append(it[1])
            elif it[0] == 'k':
                lines.append(f'{it[1]}{{{it[2]}}}')
            elif m:
                if media != m:
                    lines.append(f'{m}{{')
                    media = m
                lines.append(f'  {it[2]}{{{it[3]}}}')
            else:
                lines.append(f'{it[2]}{{{it[3]}}}')
        if media:
            lines.append('}')
        head = ('/* Généré par tools/build-css.py depuis les maquettes : ne pas éditer à la main.\n'
                '   Les adaptations responsives vivent dans ../responsive/. */\n')
        text = fix_urls('\n'.join(lines), names)
        open(os.path.join(OUT, f'{idx:02d}-{fname}.css'), 'w', encoding='utf8').write(head + text + '\n')
    total = sum(1 for it in kept if it[0] == 'r')
    print(f'{total} règles gardées sur {sum(1 for it in items if it[0] == "r")}, {len(order)} fichiers')
    for idx, fname in enumerate(order):
        print(f'  {idx:02d}-{fname}.css', sum(1 for it in files[fname] if it[0] == 'r'))


if __name__ == '__main__':
    main()
