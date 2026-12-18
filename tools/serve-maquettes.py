#!/usr/bin/env python3
"""Sert les maquettes Claude Design en local, telles que le canvas les affiche.

- `./support.js` -> `_runtime/dc-runtime.js` (runtime de l'outil de maquette)
- `/_blob/<id>`  -> `assets/<id>.<ext>` (images téléversées sur la maquette)

Usage : python3 tools/serve-maquettes.py [port]   (défaut 4401)
Puis http://localhost:4401/C-Pervenche.dc.html
"""
import glob, http.server, os, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'maquettes')
ROOT = os.path.abspath(ROOT)


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def translate_path(self, path):
        clean = path.split('?', 1)[0].split('#', 1)[0]
        if clean.endswith('/support.js'):
            return os.path.join(ROOT, '_runtime', 'dc-runtime.js')
        if clean.startswith('/_blob/'):
            blob_id = clean[len('/_blob/'):].strip('/')
            hits = glob.glob(os.path.join(ROOT, 'assets', blob_id + '.*'))
            if hits:
                return hits[0]
        return super().translate_path(path)

    def log_message(self, *a):
        pass


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 4401
    http.server.ThreadingHTTPServer(('127.0.0.1', port), Handler).serve_forever()
