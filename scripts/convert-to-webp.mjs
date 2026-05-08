import { readdir, stat, unlink } from 'node:fs/promises'
import { join, extname, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..', 'public')
const QUALITY = 82

async function walk(dir) {
  const out = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) out.push(...await walk(full))
    else out.push(full)
  }
  return out
}

const files = (await walk(ROOT)).filter(f =>
  ['.jpg', '.jpeg', '.png'].includes(extname(f).toLowerCase())
)

let totalIn = 0, totalOut = 0
for (const file of files) {
  const out = file.replace(/\.(jpg|jpeg|png)$/i, '.webp')
  const inSize = (await stat(file)).size
  await sharp(file).webp({ quality: QUALITY }).toFile(out)
  const outSize = (await stat(out)).size
  totalIn += inSize
  totalOut += outSize
  console.log(`${file.replace(ROOT, '')}  ${(inSize/1024).toFixed(1)}KB → ${(outSize/1024).toFixed(1)}KB`)
  await unlink(file)
}
console.log(`\nTotal: ${(totalIn/1024).toFixed(1)}KB → ${(totalOut/1024).toFixed(1)}KB  (${((1-totalOut/totalIn)*100).toFixed(1)}% smaller)`)
console.log(`${files.length} files converted.`)
