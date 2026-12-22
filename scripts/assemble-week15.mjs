import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const dir = 'media/week15'
const film = Buffer.concat(readdirSync(dir).filter(name => /^clip-\d+$/.test(name)).sort()
  .map(name => readFileSync(dir + '/' + name)))
if (createHash('sha256').update(film).digest('hex') !== '937ff118ac64c3c6965efcc7709f389bf98fd5d3844420fd796fb0be1deef78a') {
  throw new Error('Incomplete Week 15 film')
}
writeFileSync('public/week-15-first-meeting.mp4', film)
