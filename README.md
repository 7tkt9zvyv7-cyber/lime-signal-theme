# LIME SIGNAL · 荧光信号

**A purely visual industrial-neon theme for DeepSeek Harness — original spray-paint graffiti, terminal-style reading surfaces, instrument-keycap sidebar chrome and one cobalt accent across obsidian night and acid-paper daylight.**

![LIME SIGNAL — new-conversation hero in dark mode](docs/screenshots/hero.png)

LIME SIGNAL dresses DSH like a late-night radio console: hand-sprayed graffiti behind an opaque terminal-style transcript card, framed sidebar keys, a numbered panel list and a coherent cobalt accent (`#557ce7` dark, deeper cobalt on paper). The skin follows **Appearance → Light / Dark / System** through the public theme-token layer; there is no third-party theme id.

**中文简介：** LIME SIGNAL · 荧光信号是一套适用于 DeepSeek Harness 的**纯视觉**工业霓虹主题：原创喷漆涂鸦、终端感对话卡片、仪器键帽式侧栏与统一的钴蓝强调色，深色黑曜石和酸纸浅色两套外观随「外观」设置自动切换。它只更换外观，不添加功能控件，也不改变模型、会话或输入行为。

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
2. Use **启用主题** to enable or **关闭主题** to turn it off. Turning off removes the token layer and the theme marker but leaves your current appearance alone.
3. With the theme enabled, **Appearance → Light / Dark / System** keeps the skin active and switches between the daylight edition, the after-dark edition and whichever of the two the system chooses.

The on/off choice is a local preference in this browser profile. The skin keys its markup with `data-dsh-lime-signal` and its daylight palette with `data-ls-scheme="light"`; disabling the bundle removes both and DSH's normal appearance returns.

## What it changes

- **One cobalt accent, not a rainbow.** Interface chrome — buttons, links, selection rings, sidebar rails, focus rings, keycaps and the settings swatch — uses the same medium-blue family in both palettes. The original yellow-green/pink/cyan paint on the mural stays as artwork only.
- **Semantic colours stay semantic.** Added/diff-success is green, error and deleted diff are red, warnings are amber and the done state is violet. The theme does not recolour an error into the brand blue.
- **Opaque reading surfaces.** The transcript card and header use solid ink/paper gradients instead of live backdrop blur, so the animated mural never forces a full-card re-blur on every frame.
- **Two coordinated editions.** Obsidian night and warm acid-paper daylight, both driven by the same `theme.overrideTokens` layer with 148 tokens per palette.
- **No layout ownership.** Tabs, menus, dialogs, switches and scrolling geometry are left to the product. Decoration selectors refer to DSH CSS-module namespaces through a runtime adapter (described below); the palette-based skin applies through public tokens.

## Product boundary

LIME SIGNAL is a skin and nothing else:

- It does **not** register composer controls, menu items, commands or model settings. There is no reasoning-effort slider, no model-directory access and no input-formatting behaviour in this package.
- It does **not** ship or register a startup overlay or the reasoning slider. In 1.26.0 those opt-in experiments moved to the separate [`extras/`](extras/README.md) companion package, together with their CSS, slots and model-directory dependency. The theme core has no functional controls, no dormant copies of them and does not clear the companion's saved preferences. Install that companion only if you explicitly want those extras.
- It does **not** read or write conversations, prompts, files, model state or session content. Runtime code is limited to theme tokens, CSS-module selector aliases, the settings row plus its locale strings and the on/off preference.
- It makes **no network requests**, has no telemetry, no remote assets, no analytics, no install scripts and no native dependencies. Fonts are local system fonts; a font chosen in **Settings → General → Fonts** always leads the stack.
- The only ambient motion is background artwork and small CSS chrome transitions, all of which stop or become static under reduced-motion. Nothing animates over the conversation or blocks input.

## Motion and reduced-motion

Motion is slow, clipped to the background artwork, and never overlaps the **DEEPSEEK** wordmark or conversation content. Under `prefers-reduced-motion: reduce`:

- the animated SVG backgrounds are swapped for static twins at build time, so no SMIL or CSS animation keeps running inside the image;
- sidebar sweeps, glints, lift and breathing lamps stop;
- scroll behaviour falls back to auto;
- hover transforms are removed.

## Readability and accessibility

- **Type scale.** Persistent secondary labels that were 8–11 px are raised to 10.5–12 px: sidebar shortcut keys, numbered route indices, section headings, timestamps, conversation tabs, preview stamps, composer labels, session-panel text and settings-card options. Primary body copy keeps the user's configured content size.
- **Contrast.** Muted/dim text is stronger in both palettes; dark caption contrast is 6.67:1 and light caption 5.52:1 on their base surfaces. The light `--ls-dim` and `--ls-lime-hot` colours were darkened so secondary and hover text clear 5:1 on paper. Brand and semantic colours remain distinct.
- **System preferences.** `prefers-contrast: more` strengthens muted/dim text, darkens light-edition secondary colours and removes decorative opacity from small functional labels. Under `forced-colors: active` (Windows Contrast Themes) paint gradients/backgrounds are dropped in favour of Canvas/CanvasText/Highlight system colours, and visible `Highlight` focus outlines are kept.
- **Semantics.** Theme on/off is an action button with a live status ("On"/"Off"); it is not a misleading toggle button. Decorative artwork is hidden from assistive technology.

## Compatibility

Authored and verified against **DeepSeek Harness `0.3.0-rc.4`**; the manifest accepts the `0.3.x` line (`^0.3.0-rc.4`).

The palette and most control styles ride the public theme-token API. Decoration selectors originally target that release's CSS-module namespace hashes (`wtg9ga_*`, `an3WzG_*`, `GRgSLq_*` and twelve others). A **runtime version adapter** reads the host's loaded stylesheets at startup, identifies each module by its distinctive local class names, and rewrites the theme's selectors to the current hash prefixes; it rescans when DSH lazily loads another style. If a future DSH build changes a module so it cannot be identified unambiguously, that module's decorations are skipped — the public-token palette and remaining mapped modules keep working, and the theme toggle is unaffected. `data-ls-compat="mapped/15"` on `<html>` reports coverage for diagnostics.

The adapter covers CSS-module hash changes, not arbitrary DOM or API redesigns; a future minor release still deserves a visual pass before updating the version range.

Validation at release time: `0.3.0-rc.4` was the npm `latest`/`next`; there was no newer build to install. As a real-version cross-check, the adapter was also run against the compiled client bundles of the published `0.3.0-rc.3` release (eight UI packages from npm). All 15 module hashes differed there and all 15 were identified. That is a compiled-bundle mapping validation, not a full rendered-window pass on a newer DSH; repeat the visual check when the next release ships.

## Development

`theme.css` holds the skin, `assets/` holds the graffiti SVGs and the light token map, and `client.template.js` holds only the theme lifecycle, version adapter and settings row. The build inlines every paint asset (including reduced-motion static twins) as a data URI:

```sh
node scripts/build.mjs
node --check client.js
```

The generated `client.js`, theme CSS and assets are the whole shipped theme artifact. The optional boot intro and reasoning slider live in `extras/` as a second, independently installable DSH bundle (`@local/lime-signal-extras`). `extras/` is excluded from the theme tarball and is not loaded merely by installing the theme.

## License

[MIT](LICENSE) © 2026 7tkt9zvyv7-cyber. The theme's code and artwork are released under the MIT License. DeepSeek Harness and the DeepSeek name and whale mark belong to their respective owner and are used here only to match the host application.
