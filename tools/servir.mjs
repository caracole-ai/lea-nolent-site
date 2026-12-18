// Sert le site généré (.output/public) en local, pour la recette avant publication (deploy/publier.sh).
// Node seul, sans dépendance : même commande sur Mac et sur Windows.
//
// Usage : node tools/servir.mjs <dossier> <port>
//   Un dossier répond par son index.html ; un chemin absent répond 404 (la recette s'en sert pour
//   vérifier les pages hors ligne).
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize, resolve, sep } from 'node:path'

const [dir, portArg] = process.argv.slice(2)
const port = Number(portArg)
if (!dir || !Number.isInteger(port)) {
  console.error('Usage : node tools/servir.mjs <dossier> <port>')
  process.exit(1)
}
const root = resolve(dir)

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
}

createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname)
    let file = normalize(join(root, pathname))
    if (file !== root && !file.startsWith(root + sep)) throw new Error('hors du dossier')
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html')
    const body = await readFile(file)
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
    res.end(body)
  }
  catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' })
    res.end('404')
  }
}).listen(port, '127.0.0.1')
