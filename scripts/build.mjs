import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const rawAsset = name => readFileSync(join(root, 'assets', name), 'utf8')
const dataUri = svg => 'data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64')
const asset = name => dataUri(rawAsset(name))
// Reduced-motion backgrounds use static twins built from the same artwork:
// no CSS keyframes and no SMIL animation remain inside them.
const staticAsset = name => dataUri(rawAsset(name)
  .replace(/<style>[\s\S]*?<\/style>\s*/g, '')
  .replace(/<animateTransform\b[^>]*\/>\s*/g, ''))
let css = readFileSync(join(root, 'theme.css'), 'utf8')
let template = readFileSync(join(root, 'client.template.js'), 'utf8')
const lightTokens = JSON.parse(readFileSync(join(root, 'assets', 'light-tokens.json'), 'utf8'))

if (!template.includes('__THEME_CSS__')) {
  throw new Error('client.template.js is missing the __THEME_CSS__ marker')
}
if (!template.includes('__LIGHT_TOKENS__')) {
  throw new Error('client.template.js is missing the __LIGHT_TOKENS__ marker')
}

css = css
  .replaceAll('__LS_GRAFFITI_MAIN__', asset('graffiti-main.svg'))
  .replaceAll('__LS_GRAFFITI_SIDE__', asset('graffiti-side.svg'))
  .replaceAll('__LS_GRAFFITI_MAIN_LIGHT__', asset('graffiti-main-light.svg'))
  .replaceAll('__LS_GRAFFITI_SIDE_LIGHT__', asset('graffiti-side-light.svg'))
  .replaceAll('__LS_GRAFFITI_MAIN_STATIC__', staticAsset('graffiti-main.svg'))
  .replaceAll('__LS_GRAFFITI_SIDE_STATIC__', staticAsset('graffiti-side.svg'))
  .replaceAll('__LS_GRAFFITI_MAIN_LIGHT_STATIC__', staticAsset('graffiti-main-light.svg'))
  .replaceAll('__LS_GRAFFITI_SIDE_LIGHT_STATIC__', staticAsset('graffiti-side-light.svg'))

if (/__LS_[A-Z_]+__/.test(css)) {
  throw new Error('theme.css still contains an unresolved asset placeholder')
}

template = template
  .replace('__LIGHT_TOKENS__', JSON.stringify(lightTokens))
  .replace('__THEME_CSS__', JSON.stringify(css))
const output = template
writeFileSync(join(root, 'client.js'), output, 'utf8')
console.log(`built client.js (${output.length} chars, ${css.length} chars of CSS, ${Object.keys(lightTokens).length} light tokens)`)
