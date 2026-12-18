// Texte d'un document Word (.docx) ou OpenDocument (.odt) sans outil du système : ces fichiers sont des
// zips qui contiennent le texte en XML. Sert hors de macOS (Windows), où `textutil` n'existe pas.
import { readFile } from 'node:fs/promises'
import { inflateRawSync } from 'node:zlib'

/** contenu d'un fichier d'un zip (format : répertoire central en fin de fichier) */
function fichierDuZip(zip, nom) {
  const fin = zip.lastIndexOf(Buffer.from([0x50, 0x4B, 0x05, 0x06]))
  if (fin === -1) throw new Error('zip illisible')
  let p = zip.readUInt32LE(fin + 16)
  for (let n = zip.readUInt16LE(fin + 10); n > 0; n--) {
    const methode = zip.readUInt16LE(p + 10)
    const taille = zip.readUInt32LE(p + 20)
    const lNom = zip.readUInt16LE(p + 28)
    const lExtra = zip.readUInt16LE(p + 30)
    const lCommentaire = zip.readUInt16LE(p + 32)
    const local = zip.readUInt32LE(p + 42)
    if (zip.toString('utf8', p + 46, p + 46 + lNom) === nom) {
      const debut = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28)
      const brut = zip.subarray(debut, debut + taille)
      return methode === 0 ? brut : inflateRawSync(brut)
    }
    p += 46 + lNom + lExtra + lCommentaire
  }
  throw new Error(`${nom} absent du document`)
}

const ENTITES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: '\'' }
const sansBalises = xml => xml
  .replace(/<[^>]+>/g, '')
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
  .replace(/&(amp|lt|gt|quot|apos);/g, (_, e) => ENTITES[e])
  .replace(/^\s+/, '') // le saut de ligne qui suit l'en-tête XML

/** un paragraphe par ligne, tabulations et retours à la ligne gardés */
export async function texteDocument(chemin, extension) {
  const zip = await readFile(chemin)
  if (extension === '.docx') {
    const xml = fichierDuZip(zip, 'word/document.xml').toString('utf8')
    return sansBalises(xml.replace(/<w:tab\/>/g, '\t').replace(/<w:(br|cr)\b[^>]*\/>/g, '\n').replace(/<\/w:p>/g, '\n'))
  }
  if (extension === '.odt') {
    const xml = fichierDuZip(zip, 'content.xml').toString('utf8')
    return sansBalises(xml.replace(/<text:tab\/>/g, '\t').replace(/<text:s\/>/g, ' ').replace(/<text:line-break\/>/g, '\n').replace(/<\/text:(p|h)>/g, '\n'))
  }
  throw new Error(`${chemin} : sur cet ordinateur, ce format ne se lit pas. L'enregistrer en .docx ou en .txt.`)
}
