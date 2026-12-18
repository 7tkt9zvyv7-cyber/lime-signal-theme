# LIME SIGNAL · 荧光信号

**An industrial-neon theme for DeepSeek Harness — a living paint mural, a blue star-signal splash, and a complete interface that switches between obsidian night and acid-paper daylight.**

![LIME SIGNAL — new-conversation hero in dark mode](docs/screenshots/hero.png)

LIME SIGNAL dresses DSH like a late-night radio console: hand-sprayed graffiti behind a terminal-style transcript card, framed instrument keycaps, a precise blue star-signal boot animation and a draggable reasoning-effort slider. It follows **Appearance** across dark, light and system with no separate theme id or extra steps.

**中文简介：** LIME SIGNAL · 荧光信号是一套适用于 DeepSeek Harness 的工业霓虹主题：动态喷漆涂鸦、终端感对话卡片、仪器键帽式侧栏、蓝色星芒开机与无缝 Logo 接续，以及输入栏里的「思考强度」滑条。主题随「外观」设置切换深色／浅色两套皮肤，不改变模型和工具。

## Highlights

- **Two coordinated editions** — obsidian night and acid-paper daylight, both driven by the same theme-token layer and switched live by **Appearance → Light / Dark / System**.
- **Animated paint mural in SVG** — chalk arrows, tape, the sprayed smiley, the lightning and stray specks drift and reset. The **DEEPSEEK** wordmark stays still so reading is unaffected.
- **Blue star-signal boot** — star, split **DEEPSEEK** wordmark, orbit rings, twelve dots, beam, scan band, a 00→100% signal meter, a live seven-line parameter log and three phase captions. The real whale + **deepseek HARNESS** lockup sits above the star, then glides into its exact sidebar slot; the veil fades while the workspace comes back into focus.
- **A composer that can think** — a **THINKING // 思考强度** slider turns the current model's reasoning levels into Low / High / Max steps, with escalating sparks, bolts and shockwaves.
- **The whole surface, not just colours** — terminal transcript cards, numbered sidebar keycaps, new-session key, session rows, plugin console, menu and focus states, syntax colours and 148 colour tokens.
- **Quiet when you need it** — motion is slow and clipped to the mural, hover glints stop under `prefers-reduced-motion`, and the theme makes no network requests, adds no telemetry and uses only local system fonts.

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
3. With the theme enabled, **Appearance → Light / Dark / System** keeps the skin active and simply switches between the daylight edition, the after-dark edition and whichever of the two the system chooses. The two editions are applied from the same `theme.overrideTokens` layer using each token's `light` and `dark` values.
4. The on/off choice is a local preference in this browser profile. It survives reasoning-effort changes, settings syncs and client HMR. The skin keys its markup with `data-dsh-lime-signal` and its daylight palette with `data-ls-scheme="light"`; disabling the bundle removes both and DSH's normal appearance returns.

![LIME SIGNAL's blue star-signal boot splash with DeepSeek logo, parameter log and count-up meter](docs/screenshots/star-boot.png)

![The DeepSeek brand docking into the top-left sidebar slot](docs/screenshots/logo-dock.png)

## Blue interface accent

The interface accent is a **medium blue** (`#557ce7`) drawn from the blue paint already in the mural: `#5865FF` / `#445CFF` dark, and `#4958c5` / `#304ec8` on the light paper edition. It is neither a deep navy nor a neon cyan. Cyan, violet and magenta chrome accents, button glow, hover tint, keycap rail and tinted literal in `theme.css`, the DSH alias token block in `client.template.js`, and `icon.svg` uses the same blue family. The `--ls-lime*` token names remain as compatibility aliases for the hashed rules. Dark edition: `#557ce7` primary, `#8baaff` hot, `#5a86ff` secondary, `#4f7eff` violet, `#2861ff` magenta; paper edition: `#1447d2` accent, `#3f6dea` hot, `#2a57d4` secondary, `#224dc5` violet, `#1643bd` magenta.

All four graffiti SVGs are deliberately untouched: the yellow-green paint on the mural is original artwork and remains as it was. The accent remap only affects UI chrome, text accents, buttons, panels, the startup screen and the theme icon.

## Startup sequence

When the theme is active, a new app window opens on the original **star / split DEEPSEEK splash** — now in the theme's medium-blue accent. The layered grid, halo wash with its rotating orbit and dashed ring, pulsing circles, twelve twinkling signal dots, diagonal light beam, falling scan band, star, large split-colour **DEEPSEEK** wordmark, top-right `SIGNAL 01 / LIVE`, bottom-right `LIME SIGNAL · 01`, corner brackets and cooling flash are all the first startup language returned to service.

Two pieces are new on top of that splash:

- The actual **DeepSeek whale + deepseek HARNESS** lockup is cloned from the sidebar's `.wtg9ga_brandIdentity` and sits above the star. It is not redrawn, so it always matches the live brand in the app header.
- A seven-line live parameter log sits bottom-left: `THEME LAYER`, `APPEARANCE`, `VIEWPORT`, `PIXEL RATIO`, `MOTION`, `ACCENT`, `WORKSPACE` with their current values. The meter counts `00%` → `100%` and the phase line reads `BOOTING THE SIGNAL` → `WAKING THE CANVAS` → `TUNING THE CARRIER` → `SIGNAL LIVE`.

At 2.8s the brand lockup glides into the top-left slot. Its translation and scale are measured from the live `.wtg9ga_brandIdentity` rectangle (including its `// 01` suffix; never hard-coded pixels). The cloned logo includes the same suffix, so the final silhouette is identical. The centre copy fades in a 400ms beat; the 860ms slide eases with `cubic-bezier(0.16, 1, 0.3, 1)` around a centre-origin and lands on the real sidebar brand without a size jump. A 110ms settle separates arrival from the 900ms veil fade, which is synchronized with the 900ms `data-ls-booting` focus-rack; the overlay is cleaned up 20ms after both end. The real sidebar logo stays exactly in that spot, so the overlay copy and the page logo read as one continuous element.

- Click anywhere or press a key (apart from Ctrl/Alt/Meta shortcuts) to skip it; a skip takes the short veil fade.
- It shows once per app window. The `dsh.lime-signal.boot-seen` value lives in `sessionStorage`, so reloads and client HMR in the same window do not replay it; closing and reopening the app window brings it back.
- The overlay is inserted only after the theme layer is active and uses the current palette.
- The exit is a real hand-off rather than an abrupt hide: the brand docks, the veil fades, and the softly blurred workspace (`data-ls-booting`) racks back into focus over 0.9 s. The overlay is removed only after that.
- The animation is purely visual: it does not change preferences, takes no focus, and its timers/listeners are removed with the overlay (or on HMR/theme cleanup). `BOOT_VERSION` in `client.template.js` is the current boot marker (bump it while previewing the intro through HMR).

## New-conversation hero

The empty conversation is its own screen, scoped to `[data-phase="hero"]` so it can never leak into a live transcript. In LIME SIGNAL it becomes a **TRANSMISSION** console while keeping the mural open behind it — there is deliberately no filled panel around the composer:

- a single hairline runs along the top edge, carrying the **TRANSMISSION // 新对话** label on the left and **● SIGNAL 01 / READY** on the right; the space beside the input bar stays clear;
- the active conversation's composer-seat fade scrim is switched off for this phase (`[data-phase="hero"] .an3WzG_composerSeat`), so no dark band sits behind or below the input bar — the mural runs all the way down;
- the mural itself is left untouched: no tint, desaturation, blur or box is layered over it. To take the glare off, only the foreground is quieter: the headline is a little smaller (`clamp(29px, 2.75vw, 43px)`) with a soft dark backing shadow and only a whisper of blue glow; the whale is 48px with a smaller blue glow; the hairline, dashed rules, labels and blue accents sit at a lower opacity;
- the headline gains the tracked subline **EXPLORE THE UNCHARTED**;
- the preview badge becomes a slightly tilted, blue-inked stamp; the workspace row is re-framed with **TARGET //**, dashed blue rules and a left-to-right signal tint;
- the light palette gets its own softer top-rule and glow values.

When the first message is sent the hero phase yields to the normal transcript and the composer-seat scrim returns. The rest of the interface is unchanged.

## Plugin console

The Plugins manager is a reading page, not a poster. Its main-column mural is kept in place; while `.V7pFBG_page` is mounted a `:has()`-scoped inset scrim (`.mP3x-q_centerCol:has(.V7pFBG_page)`) softens the artwork just enough to become a backdrop. The plugin groups then sit on quiet, inset console cards with a blue hairline, a deep top-right corner and a dashed rule under the group heading. Tabs, descriptions, switches and scrolling geometry are left to the product; the underlying type stays native. A lighter scrim and card treatment follows the daylight palette. Leaving the Plugins page removes the scrim immediately.

## Sidebar keycaps

The sidebar is a bank of dark instrument keycaps now, not solid acid blocks. No mural or page-background style is changed by this layer.

- **New Session** is a framed panel key: dark glass surface, blue left rail, a deep top-right corner, a thin specular highlight, a light sweep that travels across on hover, and a small icon glow that tilts in at the same time. Its shortcut is shown as a real `CTRL + N` keycap. Hover lifts it by 1px; press settles it back.
- The **numbered routes** are raised dark keys with a 1px blue hairline. Hover runs a skewed highlight across the key; the active route keeps an blue rail + glow, a slow glint cycle, and a small pulsing signal lamp on the right instead of a giant accent fill. The number takes a blue tint with it.
- **Workspace tools** (search, filter, add) are 24px framed key buttons; **session rows** get a quiet key surface, blue hover wash and a blue-rail selection; the right-hand **LIVE SIGNAL** panel swaps its full-blue heading strip for a dark signal header with a status dot, and its rows share the hover language.
- The sidebar type scale is raised one notch: brand and New Session 15px, numbered routes 14.5px, session titles 14.5px, times 11px, workspace section label 11.5px, panel rows 13px / details 12px. The palette-aware rules get light-theme overrides so the keys stay readable on acid paper too.
- Hover glints, the active lamp and its glint cycle are disabled under `prefers-reduced-motion`.

## Reasoning-effort slider

The composer row starts with a compact `THINKING // 思考强度` control before the model selector. It reads the live model catalog for the session and turns that model's advertised reasoning levels into a native range input — for the current DeepSeek-V4.1-Flash the steps are **Low / High / Max**.

- Drag the rail, click a position, or use Left/Right and Home/End on the focused slider. Three little level pips show 1 / 2 / 3 lit bars.
- Changes go through the same session model directory as the model menu, so both controls always agree; changing effort in the model menu moves the slider too.
- Low is blue and sends out six small sparks and a short ripple.
- High shifts to blue, enlarges the breathing orb, and fires ten sparks plus twin zigzag bolts and a stronger double shockwave.
- Max shifts to deep blue with a large glowing orb, a pulsing star, 16 fast-out spark trails, five jagged bolts, wider/longer shockwaves and a full-control flash that spills beyond the composer edge.
- A change briefly flashes the rail; a selection in progress adds a scanning highlight and a subtle blink. With `prefers-reduced-motion`, the sparks, bolts and flash are suppressed and only the state colours remain.
- If the selected model does not advertise reasoning levels, the control stays out of the composer. A rejected selection keeps the resolved value and shows the error state.
- The control works under any built-in appearance: when the LIME SIGNAL colours are absent it falls back to DSH's semantic tokens.

## Animated background mural

The motion lives in the drawing itself, not in the interface. The **DeepSeek** wordmark stays still and the transcript, composer, sidebar and all controls remain calm at rest so reading and coding are unaffected. Behind them, the paint gently comes alive:

- the top-left starburst is back to its original sharp four-point outline and no longer moves;
- the paint is still where it meets the wordmark: the earlier animated runs and drops are gone, and a few larger static dripping-paint shapes now hang in the outer left margin instead;
- the cyan marker arrow and the pink/lime scribbles redraw themselves, then relax back;
- the sprayed smiley bobs slightly, its dotted halo orbits, and its two X-shaped eyes take turns scaling and rotating with the same breath the star corners used to have;
- the halftone panel sways a couple of degrees, the paper tape rocks a touch, the big `01` floats a few pixels, the spray wash drifts, the lightning softly flickers and the overspray specks drift and twinkle;
- the sidebar companion doodle follows suit: its wash sways, the small starburst turns and the tiny `01` drifts.

All of this is authored as CSS and SVG animation inside the two graffiti SVGs, so it is clipped to the background image layer and cannot cover text or intercept clicks. No animated decoration overlaps the **DeepSeek** wordmark or any interface chrome. Periods are slow (4–30 s) and travels are small; there are no full-screen sweeps or scanlines. The light edition carries the same movement with its own pigment palette.

## What it styles

- The shell background, grid, ambient light and original **DeepSeek** spray graffiti — two stacked, rough-edged words with splatter, static dripping paint in the outer margin, a paint-shop tape reading `DEEP / SEEK / REPEAT`, an offset `01` and a sprayed smiley. A separate pigment-recoloured artwork is used for the light edition.
- The sidebar brand block, blue New Session key, numbered panel list and session paper tape, adapted for both dark and light surfaces.
- Conversation tabs, the inset transcript card, user bubbles, headings, markdown tables, code blocks and process rows. Headings and emphasis switch to deep olive ink in light mode instead of using pale accents on paper.
- The composer with its labelled blue edge and square send key, panel surfaces, menus, focus rings, scrollbars and syntax colours through the `--dsw-*` token layer.
- Every button-like control now gets a theme reaction: a blue outline and soft glow on hover, a blue press tick with a tiny dip on click, and a blue focus ring. Keyboard-shortcut keycaps use the same blue keycap treatment. At rest the chrome stays calm.
- In light mode the token layer covers 148 DSH colour aliases (`assets/light-tokens.json`): paper background, secondary/tertiary surfaces, ink, muted text, borders, blue accent, blue, deep blue and the code syntax palette. The hashed overrides in `theme.css` supply the paper-specific surfaces and ink choices that the tokens cannot reach.

The plugin uses only local system fonts (Bahnschrift, Consolas and the configured CJK fallback) and adds no network requests, telemetry or credentials.

## Compatibility

Built for DeepSeek Harness `0.3.0-rc.4`. The palette and most control styles ride the public theme-token API. A small number of decoration selectors use the hashed CSS-module names of that build, so a future DSH upgrade may remove some flourishes; the palette-based skin will still apply.

## Development

`theme.css` holds the skin, `assets/` holds the original SVG graffiti (including the `<style>` animation layers inside both artworks) and the light token map, and `client.template.js` holds the theme lifecycle, settings card and reasoning-effort slider. The single-source dark and light SVGs are `graffiti-main.svg` / `graffiti-side.svg` and `graffiti-main-light.svg` / `graffiti-side-light.svg`; every paint asset is inlined as a data URI by the build. Regenerate the browser module with:

```sh
node scripts/build.mjs
node --check client.js
```

The installed profile links to this directory, so changing `client.js` on disk lets HMR pick up the new client module on the next recomposition.

## License

[MIT](LICENSE) © 2026 7tkt9zvyv7-cyber. The theme's code and artwork are released under the MIT License. DeepSeek Harness and the DeepSeek name and whale mark belong to their respective owner and are used here only to match the host application.
