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
    const BOOT_SEEN_KEY = 'dsh.lime-signal.boot-seen';
const BOOT_VERSION = '1.22.0';
const DEEPSEEK_FISH_PATH = "M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z";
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
      '--dsw-alias-label-caption': '#716c68',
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
      '--dsw-alias-code-diff-added': 'rgba(112, 240, 135, 0.12)',
      '--dsw-alias-code-diff-deleted': 'rgba(40, 97, 255, 0.12)',
      '--dsw-alias-file-diff-added-bg': '#10281a',
      '--dsw-alias-file-diff-added-gutter': '#0c2114',
      '--dsw-alias-file-diff-added-marker': '#7bf79a',
      '--dsw-alias-file-diff-deleted-bg': '#141b2d',
      '--dsw-alias-file-diff-deleted-gutter': '#101522',
      '--dsw-alias-file-diff-deleted-marker': '#5980eb',
      '--dsw-alias-state-done-primary': '#8b9dcf',
      '--dsw-alias-state-error-primary': '#5980eb',
      '--dsw-alias-state-error-secondary': '#5980eb',
      '--dsw-alias-state-idle-primary': '#4f5259',
      '--dsw-alias-state-success-primary': '#8bf59b',
      '--dsw-alias-state-success-secondary': '#72e58a',
      '--dsw-alias-state-success-tertiary': '#163523',
      '--dsw-alias-state-warn-label': '#5e89ff',
      '--dsw-alias-state-warn-primary': '#5e89ff',
      '--dsw-alias-state-warn-secondary': '#5e89ff',
      '--dsw-alias-state-warn-tertiary': '#3b2d14',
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
      description: '深黑底、荧光黄绿、青色扫描线与终端卡片，也适配浅色外观。启用后会跟随「外观」自动换肤；关闭主题只移除皮肤，保留当前浅色或深色模式。',
      stateOn: '已启用',
      stateOff: '未启用',
      turnOn: '启用主题',
      turnOff: '关闭主题',
      enableHint: '启用荧光信号主题',
      turnOffHint: '关闭荧光信号主题，保留当前外观',
      activeNote: '启用中：会跟随「外观」的浅色 / 深色 / 跟随系统自动换肤；点「关闭主题」可退出，不会改写你的外观选择。',
      effortLabel: 'THINKING // 思考强度',
      effortAria: '思考强度',
      effortTitle: '拖动调节思考强度，方向键可逐步调整',
    };

    const EN = {
      title: 'LIME SIGNAL · Neon industrial',
      kicker: 'THEME 01',
      description: 'Obsidian surfaces, acid-lime signals, cyan scan lines and terminal-style cards — with a matching light palette. When enabled it follows Appearance automatically; turning it off keeps your current Light or Dark choice.',
      stateOn: 'On',
      stateOff: 'Off',
      turnOn: 'Enable theme',
      turnOff: 'Turn theme off',
      enableHint: 'Enable the Lime Signal theme',
      turnOffHint: 'Turn off Lime Signal and keep the current appearance',
      activeNote: 'Active: the skin follows Light / Dark / System automatically. Use “Turn theme off” to exit without changing your appearance choice.',
      effortLabel: 'THINKING // REASONING',
      effortAria: 'Reasoning effort',
      effortTitle: 'Drag to adjust reasoning effort; arrow keys step through levels',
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

    function apply(ctx) {
      const theme = ctx.theme;
      const locale = ctx.locale;
      const modelDirectories = ctx.get('modelDirectories');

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
        style.id = 'dsh-lime-signal-theme-style';
        style.textContent = CSS;
        document.head.appendChild(style);
        return () => { style.remove(); };
      }, 'lime-signal: install stylesheet');

      ctx.effect(() => locale.register(LOCALE_NS, { zh: ZH, en: EN }), 'lime-signal: register locale');

      function playBootScreen() {
        try {
          if (sessionStorage.getItem(BOOT_SEEN_KEY) === BOOT_VERSION) return () => {};
        } catch {
          // If storage is blocked the intro simply plays again on this load.
        }
        if (!document.body) return () => {};
        try {
          sessionStorage.setItem(BOOT_SEEN_KEY, BOOT_VERSION);
        } catch {
          // The intro is decorative; missing storage must not stop the app.
        }
        const previous = document.querySelector('.ls-boot-screen');
        if (previous) previous.remove();
        const screen = document.createElement('div');
        screen.className = 'ls-boot-screen';
        screen.setAttribute('aria-hidden', 'true');
        const sparks = Array.from({ length: 12 }, (_, i) => '<i style="--i:' + i + '"></i>').join('');
        const scheme = (document.documentElement.getAttribute('data-ls-scheme') || 'dark').toUpperCase();
        const motionMode = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'REDUCED' : 'FULL';
        const accent = (getComputedStyle(document.documentElement).getPropertyValue('--ls-lime').trim() || '#557ce7').toUpperCase();
        const params = [
          ['THEME LAYER', 'LIME SIGNAL'],
          ['APPEARANCE', scheme],
          ['VIEWPORT', window.innerWidth + ' × ' + window.innerHeight],
          ['PIXEL RATIO', Math.round((window.devicePixelRatio || 1) * 100) / 100 + '×'],
          ['MOTION', motionMode],
          ['ACCENT', accent],
          ['WORKSPACE', 'READY'],
        ];
        const logRows = params.map(([name, value], i) => (
          '<span style="animation-delay:' + (620 + i * 220) + 'ms"><i>' + String(i + 1).padStart(2, '0') + '</i> ' + name + ' <b>' + value + '</b></span>'
        )).join('');
        screen.innerHTML = [
          '<div class="ls-boot-grid"></div>',
          '<div class="ls-boot-wash"></div>',
          '<div class="ls-boot-pulses"><i></i><i></i></div>',
          '<div class="ls-boot-stars">' + sparks + '</div>',
          '<div class="ls-boot-scan"></div>',
          '<div class="ls-boot-beam"></div>',
          '<div class="ls-boot-flash"></div>',
          '<div class="ls-boot-corner ls-boot-corner-tl">LIME SIGNAL // DIVE DEEP</div>',
          '<div class="ls-boot-corner ls-boot-corner-tr">SIGNAL 01 / LIVE</div>',
          '<div class="ls-boot-center">',
            '<div class="ls-boot-brand"></div>',
            '<div class="ls-boot-star"></div>',
            '<div class="ls-boot-kicker">LIME SIGNAL <i>//</i> 荧光信号</div>',
            '<div class="ls-boot-word"><span class="ls-boot-deep">DEEP</span><span class="ls-boot-seek">SEEK</span></div>',
            '<div class="ls-boot-caption">SIGNAL ACQUISITION <span>//</span> 07 CHANNELS</div>',
            '<div class="ls-boot-meter"><span class="ls-boot-meter-label">SIGNAL LOCK</span><span class="ls-boot-count">00%</span><i class="ls-boot-meter-fill"></i></div>',
            '<div class="ls-boot-status"><span class="ls-boot-step ls-boot-step-1">BOOTING THE SIGNAL</span><span class="ls-boot-step ls-boot-step-2">WAKING THE CANVAS</span><span class="ls-boot-step ls-boot-step-3">TUNING THE CARRIER</span><span class="ls-boot-status-live">SIGNAL LIVE</span></div>',
          '</div>',
          '<div class="ls-boot-log">' + logRows + '</div>',
          '<div class="ls-boot-footer"><span>CLICK // ANY KEY TO SKIP</span><span>LIME SIGNAL · 01</span></div>',
        ].join('');
        document.body.appendChild(screen);
        const liveBrand = document.querySelector('.wtg9ga_brandIdentity');
        const brandSlot = screen.querySelector('.ls-boot-brand');
        if (liveBrand && brandSlot) {
          const brandClone = liveBrand.cloneNode(true);
          brandClone.classList.add('ls-boot-brand-clone');
          brandClone.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
          brandSlot.appendChild(brandClone);
        } else if (brandSlot) {
          brandSlot.innerHTML = '<span class="ls-boot-brand-fallback"><svg viewBox="0 0 23.16 17.04" aria-hidden="true"><path d="' + DEEPSEEK_FISH_PATH + '" fill="currentColor"></path></svg><span>deepseek</span><b>HARNESS</b></span>';
        }
        document.documentElement.setAttribute('data-ls-booting', '');
        let gone = false;
        let hideTimer = 0;
        let removeTimer = 0;
        let countFrame = 0;
        const countNode = screen.querySelector('.ls-boot-count');
        const bootStart = performance.now();
        const countTick = (now) => {
          if (gone || countNode === null) return;
          const progress = Math.min(100, Math.round(Math.max(0, now - bootStart - 250) / 2000 * 100));
          countNode.textContent = String(progress).padStart(2, '0') + '%';
          if (progress < 100) countFrame = window.requestAnimationFrame(countTick);
        };
        countFrame = window.requestAnimationFrame(countTick);
        const stopListening = () => {
          document.removeEventListener('keydown', onKey, true);
          screen.removeEventListener('pointerdown', skip);
        };
        const cleanup = () => {
          window.clearTimeout(hideTimer);
          window.clearTimeout(removeTimer);
          window.cancelAnimationFrame(countFrame);
          document.documentElement.removeAttribute('data-ls-booting');
          stopListening();
          screen.remove();
        };
        const dismiss = () => {
          if (gone) return;
          gone = true;
          window.clearTimeout(hideTimer);
          window.cancelAnimationFrame(countFrame);
          stopListening();
          document.documentElement.removeAttribute('data-ls-booting');
          screen.classList.add('is-out');
          removeTimer = window.setTimeout(cleanup, 900);
        };
        const dockLogo = () => {
          if (gone) return;
          gone = true;
          window.cancelAnimationFrame(countFrame);
          stopListening();
          screen.classList.add('is-docking');
          const fadeTargets = screen.querySelectorAll('.ls-boot-corner, .ls-boot-log, .ls-boot-footer, .ls-boot-center > :not(.ls-boot-brand)');
          for (const node of fadeTargets) {
            try {
              node.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 400, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' });
            } catch {
              node.style.opacity = '0';
            }
          }
          const brand = screen.querySelector('.ls-boot-brand');
          let target = null;
          if (liveBrand) {
            const identityRect = liveBrand.getBoundingClientRect();
            if (identityRect.width > 0 && identityRect.height > 0) {
              target = identityRect;
            }
          }
          if (!target) {
            const mark = document.querySelector('.wtg9ga_brandMark');
            const name = document.querySelector('.wtg9ga_brandName');
            if (mark && name) {
              const markRect = mark.getBoundingClientRect();
              const nameRect = name.getBoundingClientRect();
              if (markRect.width > 0 && nameRect.width > 0) {
                target = {
                  left: Math.min(markRect.left, nameRect.left),
                  top: Math.min(markRect.top, nameRect.top),
                  right: Math.max(markRect.right, nameRect.right),
                  bottom: Math.max(markRect.bottom, nameRect.bottom),
                };
                target.width = target.right - target.left;
                target.height = target.bottom - target.top;
              }
            }
          }
          if (!target) {
            const fallbackTarget = document.querySelector('.wtg9ga_brandIdentity') || document.querySelector('.wtg9ga_logoRow');
            if (fallbackTarget) target = fallbackTarget.getBoundingClientRect();
          }
          let landing = null;
          if (brand && target && typeof brand.animate === 'function') {
            const from = brand.getBoundingClientRect();
            const to = target;
            if (from.width > 0 && to.width > 0) {
              const scale = to.width / from.width;
              // The CSS `scale` on the brand multiplies the transform translation too.
              const zoom = from.width / Math.max(1, brand.offsetWidth);
              const dx = ((to.left + to.right) / 2 - (from.left + from.right) / 2) / zoom;
              const dy = ((to.top + to.bottom) / 2 - (from.top + from.bottom) / 2) / zoom;
              landing = brand.animate([
                { transform: 'translate(0px, 0px) scale(1)' },
                { transform: 'translate(' + dx + 'px, ' + dy + 'px) scale(' + scale + ')' },
              ], { duration: 860, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' });
            }
          }
          let settled = false;
          const settleDock = () => {
            if (settled) return;
            settled = true;
            removeTimer = window.setTimeout(() => {
              screen.classList.add('is-out');
              document.documentElement.removeAttribute('data-ls-booting');
              removeTimer = window.setTimeout(cleanup, 920);
            }, 110);
          };
          if (landing && landing.finished) landing.finished.then(settleDock, settleDock);
          else window.setTimeout(settleDock, landing ? 880 : 0);
        };
        const skip = (event) => {
          if (event) {
            event.preventDefault();
            event.stopPropagation();
          }
          dismiss();
        };
        const onKey = (event) => {
          if (event.repeat || event.ctrlKey || event.metaKey || event.altKey) return;
          event.preventDefault();
          event.stopPropagation();
          dismiss();
        };
        screen.addEventListener('pointerdown', skip);
        document.addEventListener('keydown', onKey, true);
        hideTimer = window.setTimeout(dockLogo, 2800);
        return cleanup;
      }

      function ThemeRow(props) {
        const [, setRevision] = React.useState(0);
        React.useEffect(() => ctx.on('theme/change', () => {
          setRevision(value => value + 1);
        }), []);

        const active = skinOn;
        const t = typeof props.t === 'function' ? props.t : locale.bind(LOCALE_NS);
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
          ),
          h('div', { className: 'ls-theme-controls' },
            h('span', {
              className: 'ls-theme-state' + (active ? ' is-on' : ''),
              role: 'status',
              'aria-live': 'polite',
            }, active ? t('stateOn') : t('stateOff')),
            h('button', {
              type: 'button',
              'aria-pressed': active,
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

      function EffortSlider(props) {
        const t = typeof props.t === 'function' ? props.t : locale.bind(LOCALE_NS);
        const directory = React.useMemo(() => {
          if (modelDirectories === undefined) return null;
          try {
            return modelDirectories.directoryFor(props.sessionId);
          } catch {
            return null;
          }
        }, [props.sessionId]);
        if (directory === null) return null;
        return h(EffortControl, { directory, t });
      }

      function EffortControl({ directory, t }) {
        const subscribe = React.useCallback(listener => directory.store.subscribe(listener), [directory]);
        const getSnapshot = React.useCallback(() => directory.store.getSnapshot(), [directory]);
        const state = React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
        const [pulse, setPulse] = React.useState(0);

        React.useEffect(() => {
          const snapshot = directory.store.getSnapshot();
          if (snapshot.status === 'idle' || (snapshot.groups.length === 0 && snapshot.status !== 'error')) {
            directory.load().catch(() => { /* the model trigger and our error state surface failures */ });
          }
        }, [directory]);

        const current = state.current;
        const group = current === null ? undefined : state.groups.find(candidate => candidate.id === current.provider);
        const model = group?.models.find(candidate => candidate.id === current.model);
        const reasoning = model?.reasoning;

        if (current === null || reasoning === undefined) return null;

        const hidesOff = current.provider === 'deepseek-account' || current.provider === 'deepseek-official';
        const efforts = reasoning.efforts.filter(effort =>
          !hidesOff || effort.id !== 'off' || effort.id === reasoning.defaultEffort);
        if (efforts.length === 0) return null;

        const pendingTarget = state.pending !== null
          && state.pending.provider === current.provider
          && state.pending.model === current.model
          ? state.pending.reasoningEffort
          : undefined;
        const effective = pendingTarget ?? current.reasoningEffort ?? reasoning.defaultEffort;
        let index = efforts.findIndex(effort => effort.id === effective);
        if (index < 0) {
          const fallback = efforts.findIndex(effort => effort.id === reasoning.defaultEffort);
          index = fallback >= 0 ? fallback : 0;
        }

        const count = efforts.length;
        const percent = count <= 1 ? 0 : Math.round((index / (count - 1)) * 1000) / 10;
        const stopAt = position => `${count <= 1 ? 0 : Math.round((position / (count - 1)) * 1000) / 10}%`;
        const tone = index === 0 ? 'low' : index === count - 1 && count > 2 ? 'max' : 'mid';
        const power = tone === 'max' ? 3 : tone === 'mid' ? 2 : 1;
        const pending = state.pending !== null;
        const effort = efforts[index];
        const label = effort.name || effort.id;
        const hasError = state.error !== null;
        const particleCount = power === 3 ? 16 : power === 2 ? 10 : 6;
        const particles = Array.from({ length: particleCount }, (_, position) => ({
          angle: Math.round((360 / particleCount) * position + (position % 2 ? 6 : -3)),
          reach: power === 3 ? 24 + (position % 5) * 8 : power === 2 ? 19 + (position % 4) * 6 : 14 + (position % 3) * 4,
          delay: power === 1 ? 0 : (position % 4) * 0.012,
        }));
        const boltAngles = power === 3 ? [-66, -33, 0, 33, 66] : power === 2 ? [-28, 28] : [];

        const changeEffort = (event) => {
          const next = Number(event.currentTarget.value);
          if (!Number.isInteger(next) || next === index || efforts[next] === undefined) return;
          setPulse(value => value + 1);
          try {
            void directory.select({
              provider: current.provider,
              model: current.model,
              reasoningEffort: efforts[next].id,
            }).catch(() => { /* the directory stores the failure for the next render */ });
          } catch {
            // A read-only session can reject before a request is issued; the
            // slider simply stays at the durable effort in that case.
          }
        };

        return h('div', {
          className: 'ls-effort',
          'data-tone': tone,
          'data-force': power,
          'data-effort-id': effort.id,
          'data-pending': pending ? '' : undefined,
          'data-error': hasError ? '' : undefined,
        },
        pulse > 0 ? h('span', {
          key: `blast-${pulse}`,
          className: 'ls-effort-blast',
          'data-force': power,
          style: { '--ls-effort-blast-x': `${percent}%` },
          'aria-hidden': 'true',
        }) : null,
        h('div', { className: 'ls-effort-head' },
          h('span', { className: 'ls-effort-label' },
            h('svg', { viewBox: '0 0 16 16', width: 11, height: 11, 'aria-hidden': 'true' },
              h('path', {
                d: 'M8 .8 9.7 5.9 14.8 6 10.6 9.2 12.1 14.4 8 11.2 3.9 14.4 5.4 9.2 1.2 6 6.3 5.9Z',
                fill: 'currentColor',
              }),
            ),
            h('span', null, t('effortLabel')),
          ),
          h('span', { className: 'ls-effort-meter' },
            h('span', { className: 'ls-effort-pips', 'aria-hidden': 'true' },
              [0, 1, 2].map(position => h('i', {
                key: position,
                className: position < power ? 'is-on' : '',
              })),
            ),
            h('span', {
              key: pulse,
              className: 'ls-effort-value' + (pulse > 0 ? ' is-pulsing' : ''),
            }, label),
          ),
        ),
        h('div', { className: 'ls-effort-rail' },
          h('div', { className: 'ls-effort-track', 'aria-hidden': 'true' },
            h('span', { className: 'ls-effort-fill', style: { width: `${percent}%` } }),
            efforts.map((option, position) => h('span', {
              key: option.id,
              className: 'ls-effort-stop' + (position <= index ? ' is-past' : ''),
              style: { left: stopAt(position) },
            })),
          ),
          h('span', { className: 'ls-effort-orb', style: { left: `${percent}%` }, 'aria-hidden': 'true' }),
          pulse > 0 ? h('span', {
            key: `burst-${pulse}`,
            className: 'ls-effort-burst',
            'data-force': power,
            style: { left: `${percent}%` },
            'aria-hidden': 'true',
          },
          particles.map((particle, position) => h('i', {
            key: `particle-${position}`,
            style: {
              '--a': `${particle.angle}deg`,
              '--r': `${particle.reach}px`,
              '--d': `${particle.delay}s`,
            },
          })),
          boltAngles.map((angle, position) => h('span', {
            key: `bolt-${position}`,
            className: 'ls-effort-bolt',
            style: {
              '--a': `${angle}deg`,
              '--h': `${power === 3 ? 32 + (position % 3) * 6 : 26 + (position % 2) * 5}px`,
              '--d': `${position * 0.012}s`,
            },
          }))) : null,
          h('input', {
            className: 'ls-effort-range',
            type: 'range',
            min: 0,
            max: Math.max(0, count - 1),
            step: 1,
            value: index,
            disabled: count < 2,
            'aria-label': t('effortAria'),
            'aria-valuetext': label,
            'aria-invalid': hasError ? true : undefined,
            title: hasError ? state.error : t('effortTitle'),
            onChange: changeEffort,
          }),
        ),
        h('div', { className: 'ls-effort-ticks', 'aria-hidden': 'true' },
          efforts.map((option, position) => h('span', {
            key: option.id,
            className: position === index ? 'is-active' : '',
            style: { '--stop-pos': stopAt(position) },
          }, option.name || option.id)),
        ));
      }

      ctx.slots.inject('conversation.input.right', () => ctx.slots.register({
        name: 'conversation.input.right',
        id: 'lime-signal-effort',
        order: 10,
        locale: LOCALE_NS,
      }, EffortSlider));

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
        let stopBoot;
        if (readPreference() !== 'off') {
          activate();
          stopBoot = playBootScreen();
        } else {
          deactivate();
        }
        return () => {
          stop();
          if (stopBoot) stopBoot();
          if (window.__dshLimeSignalSkin === skinToken) {
            delete window.__dshLimeSignalSkin;
            deactivate();
          }
        };
      }, 'lime-signal: layer tokens and mark document');
    }

    return {
      inject: ['slots', 'theme', 'locale', 'modelDirectories'],
      apply,
    };
  },
});
