import sharp from 'sharp'
import { stat } from 'node:fs/promises'

const jobs = [
  {
    src: 'C:/Users/User/Downloads/itgel.jpg',
    dst: 'C:/Users/User/Documents/7-2 taniltsuulga/public/images/students/boys/itgel.webp',
    label: 'Итгэл.М',
  },
]

for (const { src, dst, label } of jobs) {
  const meta = await sharp(src).metadata()
  const inSize = (await stat(src)).size
  await sharp(src)
    .rotate()
    .resize({ width: 800, height: 1000, fit: 'cover', position: 'attention' })
    .webp({ quality: 86 })
    .toFile(dst)
  const outSize = (await stat(dst)).size
  console.log(`${label}: ${meta.width}x${meta.height} ${(inSize/1024).toFixed(1)}KB → 800x1000 ${(outSize/1024).toFixed(1)}KB`)
}
