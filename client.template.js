/* LIME SIGNAL client entry. Built into client.js by scripts/build.mjs. */
window.__ModuleLoader__.load({
  id: '@local/lime-signal-theme',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const THEME_ID = 'lime-signal';
    const ROOT_ATTRIBUTE = 'data-dsh-lime-signal';
    const STORAGE_KEY = 'dsh.lime-signal.theme';
    const LOCALE_NS = 'lime-signal-theme';
    const CSS = __THEME_CSS__;

    const TOKENS = {
      '--dsw-alias-bg-base': '#050809',
      '--dsw-alias-bg-document-preview': '#060b0c',
      '--dsw-alias-bg-document-selection': 'rgba(85, 124, 231, 0.24)',
      '--dsw-alias-bg-presentation-stage': '#020405',
      '--dsw-alias-label-document-preview': '#c9c4c0',
      '--dsw-alias-bg-layer-1': '#0a1113',
      '--dsw-alias-bg-layer-2': '#0e1719',
      '--dsw-alias-bg-layer-3': '#132123',
      '--dsw-alias-bg-mask-1': 'rgba(0, 0, 0, 0.68)',
      '--dsw-alias-bg-mask-2': 'rgba(0, 0, 0, 0.36)',
      '--dsw-alias-bg-mask-3': 'rgba(0, 0, 0, 0.62)',
      '--dsw-alias-bg-mask-photo': 'rgba(0, 0, 0, 0.9)',
      '--dsw-alias-bg-mask-drop': 'rgba(6, 12, 14, 0.75)',
      '--dsw-alias-bg-module-platform': '#0b1314',
      '--dsw-alias-appearance-selected-fill': 'rgba(85, 124, 231, 0.14)',
      '--dsw-alias-appearance-selected-border': '#557ce7',
      '--dsw-alias-bg-multi-select': '#101c1b',
      '--dsw-alias-bg-overlay': '#111d1e',
      '--dsw-alias-bg-skeleton': 'rgba(85, 124, 231, 0.08)',
      '--dsw-alias-border-inverted2': 'rgba(85, 124, 231, 0.08)',
      '--dsw-alias-border-inverted': 'rgba(85, 124, 231, 0.05)',
      '--dsw-alias-border-l1': 'rgba(210, 196, 186, 0.08)',
      '--dsw-alias-border-l2-darkmode-thin': 'rgba(210, 196, 186, 0.07)',
      '--dsw-alias-border-l2': 'rgba(210, 196, 186, 0.15)',
      '--dsw-alias-border-l3': 'rgba(200, 205, 220, 0.22)',
      '--dsw-alias-border-l4': 'rgba(200, 235, 190, 0.3)',
      '--dsw-alias-border-selected': '#557ce7',
      '--dsw-alias-brand-primary-invert': '#050809',
      '--dsw-alias-brand-primary-new-colorprimary-new-color': '#5a86ff',
      '--dsw-alias-brand-primary': '#557ce7',
      '--dsw-alias-brand-text': '#557ce7',
      '--dsw-alias-button-contrast-fill': '#e8f0e5',
      '--dsw-alias-button-elevated-fill': '#0f1a1b',
      '--dsw-alias-button-floating-fill': '#0d1819',
      '--dsw-alias-button-floating-hover': '#172828',
      '--dsw-alias-button-ghost-active-border': 'rgba(85, 124, 231, 0.5)',
      '--dsw-alias-button-ghost-active-fill': 'rgba(85, 124, 231, 0.12)',
      '--dsw-alias-button-ghost-active-hover': 'rgba(85, 124, 231, 0.2)',
      '--dsw-alias-button-info-fill': '#557ce7',
      '--dsw-alias-button-info-hover': '#c7cee0',
      '--dsw-alias-button-primary-dimmed': '#253226',
      '--dsw-alias-button-primary-fill': '#557ce7',
      '--dsw-alias-button-primary-hover': '#c7cee0',
      '--dsw-alias-button-tool-bar-fill-invisible': 'rgba(2, 5, 6, 0.4)',
      '--dsw-alias-button-tool-bar-fill': 'rgba(17, 28, 27, 0.72)',
      '--dsw-alias-button-tool-bar-hover': 'rgba(27, 43, 40, 0.84)',
      '--dsw-alias-card-fill': '#0c1416',
      '--dsw-alias-card-fill-hover': '#112022',
      '--dsw-alias-card-tile-fill': 'rgba(85, 124, 231, 0.04)',
      '--dsw-alias-chart-messages': '#5a86ff',
      '--dsw-alias-chart-system': '#9f9a96',
      '--dsw-alias-chart-tools': '#8b9dcf',
      '--dsw-alias-hovercard-bg': '#0c1718',
      '--dsw-alias-hovercard-label-primary': '#f1f7ef',
      '--dsw-alias-hovercard-label-secondary': '#c5c0bc',
      '--dsw-alias-hovercard-label-tertiary': '#91949b',
      '--dsw-alias-hovercard-state-done': '#8b9dcf',
      '--dsw-alias-hovercard-state-error': '#5980eb',
      '--dsw-alias-illustration-background': '#0b1415',
      '--dsw-alias-illustration-backing': '#1b2a2a',
      '--dsw-alias-illustration-detail': '#676a73',
      '--dsw-alias-illustration-inset': '#1b2a2a',
      '--dsw-alias-illustration-shadow': '#1b2a2a',
      '--dsw-alias-illustration-surface': '#1c2d2e',
      '--dsw-alias-interactive-bg-active': 'rgba(85, 124, 231, 0.18)',
      '--dsw-alias-interactive-bg-hover-accent': 'rgba(77, 124, 255, 0.16)',
      '--dsw-alias-interactive-bg-hover-danger': 'rgba(40, 97, 255, 0.14)',
      '--dsw-alias-interactive-bg-hover-solid': '#142624',
      '--dsw-alias-interactive-bg-hover': 'rgba(85, 124, 231, 0.08)',
      '--dsw-alias-json-tree-hover': 'rgba(85, 124, 231, 0.05)',
      '--dsw-alias-json-tree-icon': '#968f8a',
      '--dsw-alias-json-tree-keyword': '#5a86ff',
      '--dsw-alias-json-tree-number': '#587ee6',
      '--dsw-alias-json-tree-property': '#98a5ca',
      '--dsw-alias-json-tree-punctuation': '#c9d6cf',
      '--dsw-alias-json-tree-string': '#7c92cf',
      '--dsw-alias-label-caption': '#98939a',
      '--dsw-alias-label-deep-diving': '#d1bea1',
      '--dsw-alias-label-deep-diving-shimmer': '#5a86ff',
      '--dsw-alias-label-dimmed': '#273532',
      '--dsw-alias-label-on-color': '#050809',
      '--dsw-alias-label-primary-bluish': '#9ca8ca',
      '--dsw-alias-label-primary-dimmed': '#e3eee7',
      '--dsw-alias-label-primary-foreground': '#050809',
      '--dsw-alias-label-primary-inverted': '#0a1112',
      '--dsw-alias-label-primary': '#e7f0e8',
      '--dsw-alias-label-secondary': '#a8abb2',
      '--dsw-alias-label-shimmer': 'rgba(85, 124, 231, 0.35)',
      '--dsw-alias-label-tertiary': '#84878e',
      '--dsw-alias-menu-icon': '#d0e2d7',
      '--dsw-alias-link': '#5a86ff',
      '--dsw-alias-markdown-citation': '#12211f',
      '--dsw-alias-markdown-code-block-banner': '#0c1716',
      '--dsw-alias-markdown-code-block': '#08110f',
      '--dsw-alias-markdown-code-segment-selected': '#152a1c',
      '--dsw-alias-markdown-code-segment-unselected': '#0a1513',
      '--dsw-alias-markdown-inline-code': '#0d1a16',
      '--dsw-alias-markdown-placeholder': '#0f1b18',
      '--dsw-alias-markdown-tag': '#12251c',
      '--dsw-alias-scrollbar-bg-l1': '#1a2b28',
      '--dsw-alias-scrollbar-bg-l2': '#203530',
      '--dsw-alias-scrollbar-hover-l1': '#3d4251',
      '--dsw-alias-scrollbar-hover-l2': '#4b5160',
      '--dsw-alias-state-business-primary': '#557ce7',
      '--dsw-alias-state-business-tertiary': 'rgba(85, 124, 231, 0.12)',
      // Semantic colours stay distinct from the cobalt chrome: green = added or
      // successful, red = error or deleted, amber = warning, violet = done.
      '--dsw-alias-code-diff-added': 'rgba(74, 222, 128, 0.13)',
      '--dsw-alias-code-diff-deleted': 'rgba(248, 113, 113, 0.13)',
      '--dsw-alias-file-diff-added-bg': '#11291c',
      '--dsw-alias-file-diff-added-gutter': '#0d2116',
      '--dsw-alias-file-diff-added-marker': '#6ee7a0',
      '--dsw-alias-file-diff-deleted-bg': '#30191c',
      '--dsw-alias-file-diff-deleted-gutter': '#251316',
      '--dsw-alias-file-diff-deleted-marker': '#f87171',
      '--dsw-alias-state-done-primary': '#a78bfa',
      '--dsw-alias-state-error-primary': '#f87171',
      '--dsw-alias-state-error-secondary': '#fca5a5',
      '--dsw-alias-state-idle-primary': '#6b7280',
      '--dsw-alias-state-success-primary': '#8bf59b',
      '--dsw-alias-state-success-secondary': '#72e58a',
      '--dsw-alias-state-success-tertiary': '#163523',
      '--dsw-alias-state-warn-label': '#fbbf24',
      '--dsw-alias-state-warn-primary': '#f59e0b',
      '--dsw-alias-state-warn-secondary': '#fbbf24',
      '--dsw-alias-state-warn-tertiary': '#35240e',
      '--dsw-alias-switch-thumb': '#e7f0e8',
      '--dsw-alias-toast-action': '#5a86ff',
      '--dsw-alias-toast-bg': '#132223',
      '--dsw-alias-toast-label': '#f2f7ef',
      '--dsw-alias-tooltip-bg': '#102021',
      '--dsw-alias-tooltip-key-bg': '#263b36',
      '--dsw-alias-tooltip-label': '#eff7ec',
      '--dsw-alias-trajectory-accent': '#5a86ff',
      '--dsw-alias-turn-trigger-bg': '#0d1718',
      '--dsw-alias-turn-trigger-bg-hover': '#152828',
      '--dsw-specific-bubble-highlight': '#294221',
      '--dsw-specific-bubble': '#0f1e17',
      '--dsw-specific-file-upload-track': 'rgba(85, 124, 231, 0.12)',
      '--dsw-specific-guide-hero': '#152322',
      '--dsw-specific-sidebar-right-flash': '#557ce7',
      '--dsw-specific-input-major': '#0a1213',
      '--dsw-specific-login-input': '#0a1213',
      '--dsw-specific-selector': '#122221',
      '--dsw-specific-sidebar-fill': '#060a0b',
      '--dsw-specific-sidebar-nav-item-active-accent': '#14211d',
      '--dsw-specific-sidebar-nav-item-active': 'rgba(85, 124, 231, 0.12)',
      '--dsw-specific-tip': '#0f1b1c',
      '--dsw-alias-settings-card-fill': '#0c1517',
      '--dsw-alias-settings-card-stroke': 'rgba(196, 202, 220, 0.22)',
    };

    const LIGHT_TOKENS = __LIGHT_TOKENS__;

    // LIME SIGNAL rides both built-in schemes through the official token
    // override layer. Its own on/off flag lives in localStorage; the Host's
    // Light/Dark/System preference stays untouched, so settings syncs can no
    // longer reset the skin and switching to Light gets a real light palette.
    const TOKEN_MODES = Object.fromEntries(Object.keys(TOKENS).map(name => [
      name, { light: LIGHT_TOKENS[name], dark: TOKENS[name] },
    ]));

    const ZH = {
      title: 'LIME SIGNAL · 荧光信号',
      kicker: 'THEME 01',
      description: '深黑与酸纸双外观的工业霓虹主题：统一的钴蓝强调色、终端卡片、仪器键帽与原创喷漆涂鸦。它只更换外观：跟随「外观」自动切换浅色 / 深色，不添加功能控件，也不改变模型或会话设置。',
      stateOn: '已启用',
      stateOff: '未启用',
      turnOn: '启用主题',
      turnOff: '关闭主题',
      enableHint: '启用荧光信号主题',
      turnOffHint: '关闭荧光信号主题，保留当前外观',
      activeNote: '启用中：跟随「外观」的浅色 / 深色自动换肤。关闭主题只移除皮肤并保留当前外观；主题不添加功能控件，也不会改变模型、会话或输入行为。',
      compatLabel: 'DSH 版本适配',
      compatDegraded: '部分装饰已降级',
    };

    const EN = {
      title: 'LIME SIGNAL · Neon industrial',
      kicker: 'THEME 01',
      description: 'An industrial-neon theme with a unified cobalt accent, terminal-style cards, instrument keycaps and original spray-paint art. It only changes appearance: follows Light or Dark automatically, adds no functional controls and does not change model or session settings.',
      stateOn: 'On',
      stateOff: 'Off',
      turnOn: 'Enable theme',
      turnOff: 'Turn theme off',
      enableHint: 'Enable the Lime Signal theme',
      turnOffHint: 'Turn off Lime Signal and keep the current appearance',
      activeNote: 'Active: follows Light or Dark automatically. Turning it off removes the skin and keeps your current appearance. The theme adds no functional controls and does not change model, session or input behaviour.',
      compatLabel: 'DSH compatibility',
      compatDegraded: 'some decoration degraded',
    };

    function readPreference() {
      try {
        return localStorage.getItem(STORAGE_KEY);
      } catch {
        return null;
      }
    }

    function writePreference(value) {
      try {
        if (value === null) localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, value);
      } catch {
        // Storage can be unavailable in hardened browser contexts; the theme still
        // works for the current session.
      }
    }

    // ── DSH version adapter ────────────────────────────────────────────────
    // The decorative selectors below were authored against DSH 0.3.0-rc.4's
    // CSS Module names. A new DSH build changes the hash prefix (for example
    // `wtg9ga_root` → `Xy12ab_root`) even when the component's local class
    // names stay the same. At startup we read the host's loaded stylesheets,
    // identify each module namespace by its distinctive local class names,
    // and rewrite our own selectors to the current prefixes. If a module
    // cannot be identified unambiguously it is left unmapped: only its
    // decoration is skipped, while the public theme-token palette keeps
    // working. No host DOM is modified.
    const STYLE_ID = 'dsh-lime-signal-theme-style';
    const MODULE_HINTS = {
      AhNOcG: ['infostring'],
      GAkraW: ['searchButton', 'sectionHeader', 'sectionLabel', 'iconButton'],
      GRA1Wq: ['tableScroll', 'fileMention', 'linkIcon', 'compact', 'markdown'],
      GRgSLq: ['primary', 'placeholder', 'add', 'select', 'input', 'card'],
      LOmM4q: ['userRow'],
      V4vHZW: ['runningDivider', 'toBottom', 'running', 'hint', 'column', 'frame', 'root', 'scroll'],
      V7pFBG: ['installedPanel', 'groupTitle', 'groupHead', 'group', 'page'],
      VJlF5q: ['summaryText', 'summary', 'title', 'root'],
      WOwLGG: ['previewBadge', 'titleGroup', 'headline', 'workspace', 'stack', 'body', 'fish', 'folder', 'root'],
      _2ImnHa: ['badgeTotal', 'section', 'head', 'title', 'fold'],
      an3WzG: ['composerHero', 'composerSeat', 'heroWorkspaceRow', 'headerBlank', 'viewTabs', 'crumbCurrent', 'tabs', 'header', 'root', 'tab', 'tabActive', 'crumb', 'crumbSep', 'viewsMore'],
      hE4tRW: ['durationNumber', 'label', 'root'],
      'mP3x-q': ['centerCol', 'sidebarCol', 'rightbarCol', 'bottomRow', 'frame'],
      wnFoaW: ['projectRow', 'sessionRow', 'selected', 'time', 'title', 'slot', 'folder', 'chevron'],
      wtg9ga: ['brandIdentity', 'newSession', 'panelEntry', 'brandMark', 'brandName', 'logoRow', 'panelList', 'panelRow', 'panelEntryActive', 'newSessionContent', 'newSessionShortcut', 'newSessionRow', 'panelGlyph', 'panelUnpin', 'scrollFade', 'iconButton', 'collapsed', 'fallbackBrandName', 'localBuildTitle', 'root'],
    };
    const MODULE_TOTAL = Object.keys(MODULE_HINTS).length;
    // Hash prefixes may contain underscores (real rc.3 layout: `pI_x6G_frame`),
    // so allow the whole prefix up to the final underscore before the local.
    const MODULE_CLASS_RE = /\.(([A-Za-z0-9_-]+)_([A-Za-z][A-Za-z0-9]*))/g;

    function collectHostModuleTokens(doc) {
      const tokens = new Set();
      const scanText = (text) => {
        for (const match of text.matchAll(new RegExp(MODULE_CLASS_RE.source, 'g'))) tokens.add(match[1]);
      };
      const visitRules = (rules) => {
        if (!rules) return;
        for (const rule of rules) {
          if (rule.selectorText) scanText(rule.selectorText);
          if (rule.cssRules && rule.cssRules.length) visitRules(rule.cssRules);
        }
      };
      const sheets = [...Array.from(doc.styleSheets || []), ...Array.from(doc.adoptedStyleSheets || [])];
      for (const sheet of sheets) {
        if (sheet.ownerNode && sheet.ownerNode.id === STYLE_ID) continue;
        try {
          visitRules(sheet.cssRules);
          if (!sheet.cssRules.length) {
            // Cross-origin or not-yet-populated sheets can still expose their
            // text through ownerNode in same-origin Electron/Web builds.
            if (sheet.ownerNode && sheet.ownerNode.textContent) scanText(sheet.ownerNode.textContent);
          }
        } catch {
          try {
            if (sheet.ownerNode && sheet.ownerNode.textContent) scanText(sheet.ownerNode.textContent);
          } catch { /* unreadable host stylesheet: leave that module unmapped */ }
        }
      }
      // Mounted markup is a useful fallback for CSS-in-JS hosts that do not
      // publish readable rules through CSSOM.
      try {
        for (const node of doc.querySelectorAll('[class]')) {
          for (const token of node.classList) {
            if (/^[A-Za-z0-9_-]+_[A-Za-z][A-Za-z0-9]*$/.test(token)) tokens.add(token);
          }
        }
      } catch { /* DOM may be partially mounted during startup */ }
      return tokens;
    }

    function resolveModuleAliases(tokens) {
      const byPrefix = new Map();
      for (const token of tokens) {
        const localAt = token.lastIndexOf('_');
        if (localAt <= 0) continue;
        const prefix = token.slice(0, localAt);
        const localName = token.slice(localAt + 1);
        if (!/^[A-Za-z][A-Za-z0-9]*$/.test(localName)) continue;
        if (!byPrefix.has(prefix)) byPrefix.set(prefix, new Set());
        byPrefix.get(prefix).add(localName);
      }
      const aliases = new Map();
      const missing = [];
      for (const [oldPrefix, hints] of Object.entries(MODULE_HINTS)) {
        // Same build as the authored profile: keep the exact known namespace.
        if (byPrefix.has(oldPrefix)) {
          aliases.set(oldPrefix, oldPrefix);
          continue;
        }
        let best = null;
        let bestScore = 0;
        let tied = false;
        for (const [candidate, locals] of byPrefix) {
          let score = 0;
          for (const hint of hints) if (locals.has(hint)) score += 1;
          if (score === 0) continue;
          if (score > bestScore) {
            best = candidate;
            bestScore = score;
            tied = false;
          } else if (score === bestScore) {
            tied = true;
          }
        }
        if (best !== null && !tied) aliases.set(oldPrefix, best);
        else missing.push(oldPrefix);
      }
      return { aliases, missing };
    }

    function rewriteThemeCSS(css, aliases) {
      return css.replace(new RegExp(MODULE_CLASS_RE.source, 'g'), (whole, token, _prefix, localName) => {
        const prefix = token.slice(0, token.length - localName.length - 1);
        const target = aliases.get(prefix);
        return target && target !== prefix ? '.' + target + '_' + localName : whole;
      });
    }

    function createModuleAdapter(doc) {
      let aliases = new Map();
      let missing = [];
      let revision = 0;
      const refresh = () => {
        const next = resolveModuleAliases(collectHostModuleTokens(doc));
        const nextKeys = [...next.aliases.keys()].sort();
        const prevKeys = [...aliases.keys()].sort();
        let changed = nextKeys.length !== prevKeys.length || next.missing.length !== missing.length;
        if (!changed) {
          changed = nextKeys.some((key, index) => key !== prevKeys[index] || next.aliases.get(key) !== aliases.get(key))
            || next.missing.some((key, index) => key !== missing[index]);
        }
        if (changed) {
          aliases = next.aliases;
          missing = next.missing;
          revision += 1;
        }
        return changed;
      };
      refresh();
      return {
        refresh,
        get revision() { return revision; },
        get mapped() { return aliases.size; },
        get missing() { return [...missing]; },
        rewrite: (css) => rewriteThemeCSS(css, aliases),
      };
    }

    function hostClassSelector(adapter, oldToken) {
      // Rewrite a one-class selector through the same alias map used for CSS.
      const rewritten = adapter.rewrite('.' + oldToken);
      return '[class~="' + rewritten.slice(1) + '"]';
    }

    function apply(ctx) {
      const theme = ctx.theme;
      const locale = ctx.locale;
      const moduleAdapter = createModuleAdapter(document);

      let skinOn = false;
      let removeTokenLayer;

      const setScheme = (snapshot) => {
        document.documentElement.setAttribute('data-ls-scheme', snapshot.active.colorScheme);
      };

      const activate = () => {
        setScheme(theme.getTheme());
        if (skinOn) return;
        skinOn = true;
        document.documentElement.setAttribute(ROOT_ATTRIBUTE, '');
        removeTokenLayer = theme.overrideTokens(THEME_ID, TOKEN_MODES);
      };

      const deactivate = () => {
        document.documentElement.removeAttribute(ROOT_ATTRIBUTE);
        document.documentElement.removeAttribute('data-ls-scheme');
        if (!skinOn) return;
        skinOn = false;
        const remove = removeTokenLayer;
        removeTokenLayer = undefined;
        if (remove) remove();
      };

      ctx.effect(() => {
        const style = document.createElement('style');
        style.id = STYLE_ID;
        const paint = () => {
          const text = moduleAdapter.rewrite(CSS);
          if (style.textContent !== text) style.textContent = text;
          // Diagnostic hooks are read-only and useful in bug reports / tests.
          document.documentElement.setAttribute('data-ls-compat', moduleAdapter.mapped + '/' + MODULE_TOTAL);
          if (moduleAdapter.missing.length) {
            document.documentElement.setAttribute('data-ls-compat-missing', moduleAdapter.missing.join(','));
          } else {
            document.documentElement.removeAttribute('data-ls-compat-missing');
          }
        };
        paint();
        document.head.appendChild(style);
        // A lazy DSH package may add its stylesheet after this theme mounts.
        // Re-scan when <head> gains/loses nodes so newly loaded modules map
        // without a reload; ignore our own style via STYLE_ID.
        let scheduled = 0;
        const observer = new MutationObserver(() => {
          if (scheduled) return;
          scheduled = window.setTimeout(() => {
            scheduled = 0;
            if (moduleAdapter.refresh()) paint();
          }, 120);
        });
        observer.observe(document.head, { childList: true });
        return () => {
          observer.disconnect();
          if (scheduled) window.clearTimeout(scheduled);
          style.remove();
          document.documentElement.removeAttribute('data-ls-compat');
          document.documentElement.removeAttribute('data-ls-compat-missing');
        };
      }, 'lime-signal: install stylesheet');

      ctx.effect(() => locale.register(LOCALE_NS, { zh: ZH, en: EN }), 'lime-signal: register locale');

      function ThemeRow(props) {
        const [, setRevision] = React.useState(0);
        React.useEffect(() => ctx.on('theme/change', () => {
          setRevision(value => value + 1);
        }), []);

        const active = skinOn;
        const t = typeof props.t === 'function' ? props.t : locale.bind(LOCALE_NS);
        const compat = document.documentElement.getAttribute('data-ls-compat');
        const compatMissing = document.documentElement.getAttribute('data-ls-compat-missing');
        const toggle = () => {
          if (active) {
            writePreference('off');
            deactivate();
          } else {
            writePreference('on');
            activate();
          }
          setRevision(value => value + 1);
        };

        return h('div', { className: 'ls-theme-row', 'data-lime-signal-settings': '' },
          h('span', { className: 'ls-theme-swatch', 'aria-hidden': 'true' }),
          h('div', { className: 'ls-theme-copy' },
            h('div', { className: 'ls-theme-title' },
              h('span', null, t('title')),
              h('span', { className: 'ls-theme-kicker' }, t('kicker')),
            ),
            h('div', { className: 'ls-theme-description' }, t('description')),
            active ? h('div', { className: 'ls-theme-active-note' }, t('activeNote')) : null,
            compat ? h('div', { className: 'ls-theme-compat' },
              t('compatLabel') + ' · ' + compat + (compatMissing ? ' · ' + t('compatDegraded') : ''),
            ) : null,
          ),
          h('div', { className: 'ls-theme-controls' },
            h('span', {
              className: 'ls-theme-state' + (active ? ' is-on' : ''),
              role: 'status',
              'aria-live': 'polite',
            }, active ? t('stateOn') : t('stateOff')),
            h('button', {
              type: 'button',
              'aria-label': active ? t('turnOff') : t('turnOn'),
              title: active ? t('turnOffHint') : t('enableHint'),
              className: 'ls-theme-action' + (active ? ' is-on' : ''),
              onClick: toggle,
            }, active ? t('turnOff') : t('turnOn')),
          ),
        );
      }

      ctx.slots.inject('settings.general.item', () => ctx.slots.register({
        name: 'settings.general.item',
        id: 'lime-signal-theme',
        order: 9,
        locale: LOCALE_NS,
      }, ThemeRow));

      ctx.effect(() => {
        const skinToken = {};
        window.__dshLimeSignalSkin = skinToken;
        const stop = ctx.on('theme/change', (snapshot) => {
          if (readPreference() !== 'off') {
            setScheme(snapshot);
            activate();
          } else {
            deactivate();
          }
        });
        try {
          localStorage.removeItem('dsh.lime-signal.previous-theme');
        } catch {
          // Older builds used this key; the adaptive skin no longer needs it.
        }
        if (readPreference() === null) writePreference('on');
        if (readPreference() !== 'off') activate();
        else deactivate();
        return () => {
          stop();
          if (window.__dshLimeSignalSkin === skinToken) {
            delete window.__dshLimeSignalSkin;
            deactivate();
          }
        };
      }, 'lime-signal: layer tokens and mark document');
    }

    return {
      inject: ['slots', 'theme', 'locale'],
      apply,
    };
  },
});
