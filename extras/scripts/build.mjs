import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
let template = readFileSync(join(root, 'client.template.js'), 'utf8')
const css = readFileSync(join(root, 'extras.css'), 'utf8')
if (!template.includes('__EXTRAS_CSS__')) {
  throw new Error('client.template.js is missing the __EXTRAS_CSS__ marker')
}
template = template.replace('__EXTRAS_CSS__', JSON.stringify(css))
writeFileSync(join(root, 'client.js'), template, 'utf8')
console.log(`built extras client.js (${template.length} chars, ${css.length} chars of CSS)`)
