// 원본 사진을 홈페이지에 쓰는 크기로 만든다: 본 사진(원래 비율 그대로)과 책상·목록에 쓰는 작은 사진(긴 변 720, `-s`).
//   node scripts/photos.mjs <원본 폴더>     원본 폴더: {시리즈}/{1,2,3…}.png, about/{wide,tall}.png
import { mkdirSync, readdirSync } from 'node:fs'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const [source] = process.argv.slice(2)
if (!source) throw new Error('사용법: node scripts/photos.mjs <원본 폴더>')
mkdirSync('public/site', { recursive: true })

const folders = readdirSync(source, { withFileTypes: true }).filter((entry) => entry.isDirectory())
for (const { name: folder } of folders)
  for (const file of readdirSync(join(source, folder)).filter((file) => /\.(png|jpe?g|webp)$/.test(file))) {
    const { name } = parse(file)
    if (/^ref\d/.test(name)) continue
    const photo = sharp(join(source, folder, file)).rotate()
    const out = `public/site/${folder}-${name}`
    const large = await photo.clone().webp({ quality: 86 }).toFile(`${out}.webp`)
    const small = await photo
      .clone()
      .resize(720, 720, { fit: 'inside' })
      .webp({ quality: 84, smartSubsample: true })
      .toFile(`${out}-s.webp`)
    console.log(out, `${large.width}x${large.height}`, `${Math.round(large.size / 1024)}KB`, `${Math.round(small.size / 1024)}KB`)
  }
