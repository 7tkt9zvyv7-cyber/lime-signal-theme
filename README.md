# LIME SIGNAL · 荧光信号

**An industrial-neon theme for DeepSeek Harness — original spray-paint graffiti, terminal-style reading surfaces, instrument-keycap sidebar chrome and one cobalt accent across obsidian night and acid-paper daylight.**

![LIME SIGNAL — new-conversation hero in dark mode](docs/screenshots/hero.png)

LIME SIGNAL dresses DSH like a late-night radio console: hand-sprayed graffiti behind an opaque terminal-style transcript card, framed sidebar keys, a numbered panel list and a coherent medium-blue accent (`#557ce7` dark, deeper cobalt on paper). The skin follows **Appearance → Light / Dark / System** through the public theme-token layer; there is no third-party theme id.

**中文简介：** LIME SIGNAL · 荧光信号是一套适用于 DeepSeek Harness 的工业霓虹主题：原创喷漆涂鸦、终端感对话卡片、仪器键帽式侧栏与统一的钴蓝强调色，深色黑曜石和酸纸浅色两套外观随「外观」设置自动切换。默认只改视觉；星芒开机动画与「思考强度」滑条均为可选项且默认关闭。

## Install

### From the plugin market

Open **插件市场 / Plugins → Discover**, choose the **主题与外观 / Themes & Appearance** category, find **LIME SIGNAL · 荧光信号**, then install and enable it.

### From GitHub

```sh
dsh plugin --profile web add github:7tkt9zvyv7-cyber/lime-signal-theme
```

Use your host's profile name in place of `web`. In the DSH Plugins page you can also open **Add plugin** and paste `github:7tkt9zvyv7-cyber/lime-signal-theme`.

### Use

1. Open **Settings → General** (设置 → 通用设置) and find the **LIME SIGNAL** card.
2. Use **启用主题** to enable or **关闭主题** to turn it off. Turning off removes the token layer and the theme marker but leaves your current appearance alone — it does not switch back to an older preference.
3. With the theme enabled, **Appearance → Light / Dark / System** keeps the skin active and simply switches between the daylight edition, the after-dark edition and whichever of the two the system chooses.

The on/off choice is a local preference in this browser profile. It survives reasoning-effort changes, settings syncs and client HMR. The skin keys its markup with `data-dsh-lime-signal` and its daylight palette with `data-ls-scheme="light"`; disabling the bundle removes both and DSH's normal appearance returns.

## What it changes

- **One cobalt accent, not a rainbow.** Interface chrome — buttons, links, selection rings, sidebar rails, focus rings, keycaps and the settings swatch — uses the same medium-blue family in both palettes. The original yellow-green/pink/cyan paint on the mural stays as artwork only.
- **Semantic colours stay semantic.** Added/diff-success is green, error and deleted diff are red, warnings are amber and the done state is violet. The theme does not recolour an error into the brand blue.
- **Opaque reading surfaces.** The transcript card and header use solid ink/paper gradients instead of live backdrop blur, so the animated mural never forces a full-card re-blur on every frame.
- **Two coordinated editions.** Obsidian night and warm acid-paper daylight, both driven by the same `theme.overrideTokens` layer with 148 tokens per palette.
- **No layout ownership.** Tabs, menus, dialogs, switches and scrolling geometry are left to the product. Decoration selectors refer to DSH CSS-module namespaces through a runtime adapter (described below); the palette-based skin applies through public tokens.

## Optional effects (both off by default)

The theme card in **Settings → General** has two independent switches. Both default to **off** and are stored per browser profile, so an upgrade never turns them on by itself.

### Boot intro

A blue star-signal splash: star, split **DEEPSEEK** wordmark, orbit rings, signal dots, beam, scan band, a 00→100% meter and a live parameter log. The real whale + **deepseek HARNESS** lockup is cloned from the sidebar brand (never redrawn), then docks into its exact sidebar slot while the veil fades.

- Enabling it previews it immediately; afterwards it plays once per new app window (`sessionStorage`-scoped).
- Click anywhere or press any non-modifier key to skip it.
- It never plays when the system requests reduced motion.
- The exit is a real hand-off: the brand docks, the veil fades and the softly blurred workspace racks back into focus. Timers, listeners and the overlay are removed on exit and on HMR/theme cleanup.

### Reasoning-effort slider

A compact **THINKING // 思考强度** control before the model selector that maps the current model's advertised reasoning levels to a native range input (Low / High / Max for current DeepSeek models).

- It reads and writes the **same per-session model directory** as the model menu, so both controls always agree; a change made in the menu moves the slider too.
- A previously saved **Off** stays visible while it is the real current value instead of being misrepresented as a higher level; moving the slider away removes it again.
- The control is keyboard operable (arrows, Home/End), carries `aria-label`/`aria-valuetext`, and announces failures with a visible alert line while keeping the previous value.
- Turning the theme off does not remove an explicitly enabled slider — the two switches are independent. Disabling the bundle removes the slot entirely.

## Motion and reduced-motion

Motion is slow (4–30 s cycles), small, clipped to the background artwork, and never overlaps the **DEEPSEEK** wordmark or interface chrome. Under `prefers-reduced-motion: reduce`:

- the animated SVG backgrounds are swapped for static twins at build time, so no SMIL or CSS animation keeps running inside the image;
- the boot intro is not created at all;
- sidebar sweeps, glints, lift and breathing lamps stop;
- the slider keeps state colours but drops sparks, bolts, ripples and its breathing orb;
- scroll behaviour falls back to auto.

## Readability and accessibility

- **Type scale.** Persistent secondary labels that were 8–11 px are raised to 10.5–12 px: sidebar shortcut keys, numbered route indices, section headings, timestamps, conversation tabs, preview stamps, composer labels, session-panel text, slider label/ticks and the settings-card options. The optional boot log and corner labels are raised as well. Primary body copy keeps the user's configured content size.
- **Contrast.** Muted/dim text is stronger in both palettes; dark caption contrast is 6.67:1 and light caption 5.52:1 on their base surfaces. The light `--ls-dim` and `--ls-lime-hot` colours were darkened so secondary and hover text clear 5:1 on paper. Brand and semantic colours remain distinct.
- **System preferences.** `prefers-contrast: more` further strengthens muted/dim text, darkens light-edition secondary colours and removes decorative opacity from small functional labels. Under `forced-colors: active` (Windows Contrast Themes) paint gradients/backgrounds are dropped in favour of Canvas/CanvasText/Highlight system colours, and visible `Highlight` focus outlines are kept for buttons, links, inputs and summary controls.
- **Semantics.** Theme on/off is an action button with a live status ("On"/"Off"); the two optional effects are real `aria-pressed` toggles with stable names. A failed reasoning change sets `aria-invalid`, links the input to its alert through `aria-describedby`, and keeps the previous value.
- The slider is a native range input with a 254 px preferred width and a larger label; keyboard users can Tab to it and use arrows, Home/End. Focus is shown by the themed outline on its wrapper. Decorative artwork is hidden from assistive tech, and the optional boot is skipped entirely for reduced motion.

## Compatibility

Authored and verified against **DeepSeek Harness `0.3.0-rc.4`**; the manifest accepts the `0.3.x` line (`^0.3.0-rc.4`).

The palette and most control styles ride the public theme-token API. Decoration selectors originally target that release's CSS-module namespace hashes (`wtg9ga_*`, `an3WzG_*`, `GRgSLq_*` and twelve others). A **runtime version adapter** reads the host's loaded stylesheets at startup, identifies each module by its distinctive local class names, and rewrites the theme's selectors to the current hash prefixes; it rescans when DSH lazily loads another style. The boot brand lookup uses the same mapping. If a future DSH build changes a module so it cannot be identified unambiguously, that module's decorations are skipped — the public-token palette and remaining mapped modules keep working, and the theme toggle is unaffected. `data-ls-compat="mapped/15"` on `<html>` reports coverage for diagnostics.

The adapter covers CSS-module hash changes, not arbitrary DOM or API redesigns; a future minor release still deserves a visual pass before updating the version range.

Validation at release time: `0.3.0-rc.4` was the npm `latest`/`next`; there was no newer build to install. As a real-version cross-check, the adapter was also run against the compiled client bundles of the published `0.3.0-rc.3` release (eight UI packages from npm). All 15 module hashes differed there and all 15 were identified after the underscore-prefix and markdown-anchor fixes this check surfaced. That is a compiled-bundle mapping validation, not a full rendered-window pass on a newer DSH; repeat the visual check when the next release ships.

## Development

`theme.css` holds the skin, `assets/` holds the graffiti SVGs and the light token map, and `client.template.js` holds the theme lifecycle, the optional boot, the settings card and the optional reasoning slider. The build inlines every paint asset (including reduced-motion static twins) as a data URI:

```sh
node scripts/build.mjs
node --check client.js
```

The bundle contains no network requests, telemetry, remote assets or build scripts. It uses local system fonts (Bahnschrift, Consolas and the platform CJK fallback), and a font chosen in **Settings → General → Fonts** always leads the stack.

## License

[MIT](LICENSE) © 2026 7tkt9zvyv7-cyber. The theme's code and artwork are released under the MIT License. DeepSeek Harness and the DeepSeek name and whale mark belong to their respective owner and are used here only to match the host application.
