/* LIME SIGNAL client entry. Built into client.js by scripts/build.mjs. */
window.__ModuleLoader__.load({
  id: '@local/lime-signal-extras',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    const LOCALE_NS = 'lime-signal-extras';
    const BOOT_SEEN_KEY = 'dsh.lime-signal.boot-seen';
const BOOT_VERSION = '1.0.0';
const DEEPSEEK_FISH_PATH = "M22.9168 1.43018C22.6713 1.31018 22.5658 1.53918 22.4223 1.65519C22.3733 1.69269 22.3318 1.74169 22.2903 1.78669C21.9317 2.1697 21.5127 2.42121 20.9657 2.39121C20.1657 2.34621 19.4827 2.59771 18.8787 3.20973C18.7502 2.45521 18.3236 2.0047 17.6746 1.71569C17.3351 1.56568 16.9916 1.41518 16.7536 1.08867C16.5876 0.856163 16.5421 0.597155 16.4591 0.341647C16.4061 0.187643 16.3536 0.0301382 16.1761 0.00363739C15.9836 -0.0263635 15.9081 0.135141 15.8326 0.270145C15.5306 0.822162 15.4136 1.43018 15.4251 2.0462C15.4516 3.43174 16.0366 4.53527 17.1991 5.3203C17.3311 5.4103 17.3651 5.5003 17.3236 5.63181C17.2441 5.90231 17.1501 6.16482 17.0671 6.43533C17.0141 6.60784 16.9351 6.64584 16.7501 6.57033C16.1121 6.30383 15.5611 5.90931 15.074 5.4328C14.2475 4.63328 13.5 3.75075 12.568 3.05973C12.349 2.89822 12.13 2.74822 11.9034 2.60522C10.9524 1.68169 12.028 0.923165 12.277 0.833162C12.5375 0.739159 12.3675 0.41615 11.5259 0.42015C10.6844 0.42365 9.91439 0.705658 8.93286 1.08117C8.78935 1.13767 8.63835 1.17867 8.48384 1.21267C7.59332 1.04367 6.66829 1.00617 5.70226 1.11517C3.88321 1.31768 2.43016 2.1777 1.36213 3.64575C0.0790928 5.4103 -0.222916 7.41536 0.146595 9.50642C0.535106 11.7105 1.66014 13.535 3.38869 14.9616C5.18125 16.4406 7.24581 17.1657 9.60138 17.0266C11.0319 16.9441 12.6245 16.7526 14.421 15.2321C14.874 15.4576 15.3496 15.5476 16.1381 15.6151C16.7456 15.6716 17.3306 15.5851 17.7836 15.4911C18.4931 15.3411 18.4441 14.6841 18.1876 14.5636C16.1081 13.595 16.5646 13.9891 16.1496 13.67C17.2061 12.42 18.8202 10.1979 19.3182 7.17235C19.3672 6.83834 19.4297 6.36783 19.4222 6.09732C19.4182 5.93231 19.4562 5.86831 19.6447 5.84931C20.1657 5.78931 20.6712 5.64681 21.1357 5.3913C22.4833 4.65528 23.0268 3.44624 23.1548 1.9972C23.1738 1.77569 23.1508 1.54668 22.9168 1.43018ZM11.1749 14.4736C9.15936 12.889 8.18184 12.3675 7.77832 12.39C7.40081 12.4125 7.46881 12.8445 7.55182 13.126C7.63882 13.404 7.75182 13.5955 7.91033 13.8396C8.01983 14.0011 8.09533 14.2411 7.80083 14.4216C7.15181 14.8231 6.02327 14.2866 5.97027 14.2601C4.65673 13.4865 3.5587 12.4655 2.78467 11.069C2.03715 9.72493 1.60314 8.28289 1.53164 6.74384C1.51264 6.37233 1.62214 6.24082 1.99215 6.17332C2.47916 6.08332 2.98118 6.06432 3.46769 6.13582C5.52476 6.43633 7.27581 7.35586 8.74385 8.8129C9.58188 9.64243 10.2159 10.634 10.8689 11.6025C11.5634 12.631 12.3105 13.611 13.262 14.4146C13.598 14.6961 13.866 14.9101 14.1225 15.0681C13.349 15.1546 12.058 15.1731 11.1749 14.4746L11.1749 14.4736ZM12.141 8.25988C12.141 8.09488 12.273 7.96338 12.439 7.96338C12.4765 7.96338 12.5105 7.97088 12.541 7.98188C12.5825 7.99688 12.6205 8.01938 12.6505 8.05338C12.7035 8.10588 12.7335 8.18088 12.7335 8.25988C12.7335 8.42489 12.6015 8.55639 12.4355 8.55639C12.2695 8.55639 12.141 8.42489 12.141 8.25988ZM15.1415 9.79893C14.949 9.87793 14.7565 9.94544 14.5715 9.95294C14.2845 9.96794 13.9715 9.85143 13.8015 9.70893C13.5375 9.48742 13.3485 9.36342 13.2695 8.97691C13.2355 8.8119 13.2545 8.55639 13.2845 8.40989C13.3525 8.09438 13.277 7.89187 13.0545 7.70787C12.8735 7.55786 12.643 7.51636 12.39 7.51636C12.2955 7.51636 12.209 7.47486 12.1445 7.44136C12.039 7.38886 11.9519 7.25735 12.035 7.09585C12.0615 7.04335 12.19 6.91584 12.22 6.89334C12.5635 6.69784 12.9595 6.76184 13.326 6.90834C13.6655 7.04735 13.9225 7.30236 14.292 7.66287C14.6695 8.09838 14.7375 8.21838 14.9525 8.54539C15.1225 8.8009 15.277 9.06341 15.3831 9.36392C15.4471 9.55142 15.3641 9.70493 15.1415 9.79893Z";
    const CSS = __EXTRAS_CSS__;

    const ZH = {
      title: 'LIME SIGNAL · 可选扩展',
      kicker: 'EXTRAS 01',
      description: '为荧光信号主题准备的独立扩展：星芒开机演出与输入栏思考强度滑条。两项都默认关闭；主题关闭或未启用时不显示。',
      optionsLabel: '可选效果',
      bootName: '开机演出',
      sliderName: '思考强度滑条',
      on: '开',
      off: '关',
      bootHint: '新窗口首次打开时播放星芒入场。默认关闭；开启后会立即预览一次，减少动态效果时不会播放。',
      sliderHint: '在输入栏增加一个会真实改变模型推理强度的滑条。默认关闭，仅在主题启用并开启此项后显示。',
      effortLabel: 'THINKING // 思考强度',
      effortAria: '思考强度',
      effortTitle: '拖动调节思考强度，方向键可逐步调整',
      effortError: '切换失败，已保留原值',
    };

    const EN = {
      title: 'LIME SIGNAL · Optional extras',
      kicker: 'EXTRAS 01',
      description: 'Independent add-ons for the Lime Signal theme: the star-signal boot intro and a reasoning-effort slider in the composer. Both are off by default and hidden while the theme is off or absent.',
      optionsLabel: 'Optional effects',
      bootName: 'Boot intro',
      sliderName: 'Reasoning slider',
      on: 'On',
      off: 'Off',
      bootHint: 'Plays the star-signal intro once in a new window. Off by default; enabling previews it now and is skipped when motion is reduced.',
      sliderHint: 'Adds an opt-in composer slider that really changes the model reasoning effort. Off by default; shown only while the theme is active.',
      effortLabel: 'THINKING // REASONING',
      effortAria: 'Reasoning effort',
      effortTitle: 'Drag to adjust reasoning effort; arrow keys step through levels',
      effortError: 'Change failed; kept the previous value',
    };

    // Optional effects are deliberately opt-in. They are independent of the
    // skin: turning the theme off does not silently change a functional
    // control the user chose to enable, and an upgrade never switches either
    // one on by itself.
    const FEATURES = {
      boot: { key: 'dsh.lime-signal.boot', fallback: false },
      effort: { key: 'dsh.lime-signal.effort-slider', fallback: false },
    };
    const featureListeners = new Set();
    const featureMemory = { boot: FEATURES.boot.fallback, effort: FEATURES.effort.fallback };

    function readFeature(name) {
      try {
        const stored = localStorage.getItem(FEATURES[name].key);
        if (stored === 'on') return true;
        if (stored === 'off') return false;
      } catch {
        // Fall through to the in-memory value in hardened browser contexts.
      }
      return featureMemory[name];
    }

    function writeFeature(name, on) {
      featureMemory[name] = on;
      try {
        localStorage.setItem(FEATURES[name].key, on ? 'on' : 'off');
      } catch {
        // The choice still applies for this window; only persistence is lost.
      }
      for (const listener of featureListeners) listener();
    }

    function subscribeFeatures(listener) {
      featureListeners.add(listener);
      return () => { featureListeners.delete(listener); };
    }

    function useFeature(name) {
      return React.useSyncExternalStore(
        subscribeFeatures,
        () => readFeature(name),
        () => featureMemory[name],
      );
    }

    function prefersReducedMotion() {
      return typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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
    const STYLE_ID = 'dsh-lime-signal-extras-style';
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

    function readThemeActive() {
      return document.documentElement.hasAttribute('data-dsh-lime-signal');
    }

    function useThemeActive() {
      const [active, setActive] = React.useState(readThemeActive);
      React.useEffect(() => {
        const observer = new MutationObserver(() => setActive(readThemeActive()));
        observer.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ['data-dsh-lime-signal'],
        });
        setActive(readThemeActive());
        return () => observer.disconnect();
      }, []);
      return active;
    }

    function apply(ctx) {
      const locale = ctx.locale;
      const modelDirectories = ctx.get('modelDirectories');
      const moduleAdapter = createModuleAdapter(document);

      ctx.effect(() => {
        const style = document.createElement('style');
        style.id = STYLE_ID;
        const paint = () => {
          const text = moduleAdapter.rewrite(CSS);
          if (style.textContent !== text) style.textContent = text;
        };
        paint();
        document.head.appendChild(style);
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
        };
      }, 'lime-signal-extras: install optional styles');

      ctx.effect(() => locale.register(LOCALE_NS, { zh: ZH, en: EN }), 'lime-signal-extras: register locale');

      function playBootScreen() {
        if (prefersReducedMotion()) return () => {};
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
        const liveBrand = document.querySelector(hostClassSelector(moduleAdapter, 'wtg9ga_brandIdentity'));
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
            const mark = document.querySelector(hostClassSelector(moduleAdapter, 'wtg9ga_brandMark'));
            const name = document.querySelector(hostClassSelector(moduleAdapter, 'wtg9ga_brandName'));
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
            const fallbackTarget = document.querySelector(hostClassSelector(moduleAdapter, 'wtg9ga_brandIdentity'))
              || document.querySelector(hostClassSelector(moduleAdapter, 'wtg9ga_logoRow'));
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

      function ExtrasRow(props) {
        const themeActive = useThemeActive();
        const bootOn = useFeature('boot');
        const effortOn = useFeature('effort');
        const t = typeof props.t === 'function' ? props.t : locale.bind(LOCALE_NS);
        if (!themeActive) return null;

        const toggleFeature = (name) => () => {
          const next = !readFeature(name);
          writeFeature(name, next);
          // Enabling the boot is an explicit request: preview it immediately.
          if (name === 'boot' && next) playBootScreen();
        };
        const option = (name, enabled, labelKey, hintKey) => h('button', {
          type: 'button',
          className: 'ls-theme-option' + (enabled ? ' is-on' : ''),
          'aria-pressed': enabled,
          'aria-label': t(labelKey),
          title: t(hintKey),
          onClick: toggleFeature(name),
        },
          h('span', { className: 'ls-theme-option-dot', 'aria-hidden': 'true' }),
          h('span', null, t(labelKey)),
          h('b', null, enabled ? t('on') : t('off')),
        );

        return h('div', { className: 'ls-theme-row ls-extras-row', 'data-lime-signal-extras-settings': '' },
          h('span', { className: 'ls-theme-swatch', 'aria-hidden': 'true' }),
          h('div', { className: 'ls-theme-copy' },
            h('div', { className: 'ls-theme-title' },
              h('span', null, t('title')),
              h('span', { className: 'ls-theme-kicker' }, t('kicker')),
            ),
            h('div', { className: 'ls-theme-description' }, t('description')),
            h('div', { className: 'ls-theme-options' },
              h('span', { className: 'ls-theme-options-label' }, t('optionsLabel')),
              option('boot', bootOn, 'bootName', 'bootHint'),
              option('effort', effortOn, 'sliderName', 'sliderHint'),
            ),
          ),
        );
      }

      ctx.slots.inject('settings.general.item', () => ctx.slots.register({
        name: 'settings.general.item',
        id: 'lime-signal-extras',
        order: 10,
        locale: LOCALE_NS,
      }, ExtrasRow));

      function EffortSlider(props) {
        const t = typeof props.t === 'function' ? props.t : locale.bind(LOCALE_NS);
        const enabled = useFeature('effort');
        const themeActive = useThemeActive();
        const directory = React.useMemo(() => {
          if (!enabled || !themeActive || modelDirectories === undefined) return null;
          try {
            return modelDirectories.directoryFor(props.sessionId);
          } catch {
            return null;
          }
        }, [props.sessionId, enabled, themeActive]);
        if (!enabled || !themeActive || directory === null) return null;
        return h(EffortControl, { directory, t });
      }

      function EffortControl({ directory, t }) {
        const subscribe = React.useCallback(listener => directory.store.subscribe(listener), [directory]);
        const getSnapshot = React.useCallback(() => directory.store.getSnapshot(), [directory]);
        const state = React.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
        const [pulse, setPulse] = React.useState(0);
        const [failure, setFailure] = React.useState(null);
        const errorId = React.useId();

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

        const pendingTarget = state.pending !== null
          && state.pending.provider === current.provider
          && state.pending.model === current.model
          ? state.pending.reasoningEffort
          : undefined;
        const effective = pendingTarget ?? current.reasoningEffort ?? reasoning.defaultEffort;
        const hidesOff = current.provider === 'deepseek-account' || current.provider === 'deepseek-official';
        const advertised = reasoning.efforts.filter(effort =>
          !hidesOff || effort.id !== 'off' || effort.id === reasoning.defaultEffort);
        // DeepSeek hides Off from its picker, but a previously saved Off is
        // still the real current value. Keep it visible while active so the
        // slider never claims the model is at a higher effort than it is.
        const savedOff = effective === 'off'
          ? reasoning.efforts.find(effort => effort.id === 'off')
          : undefined;
        const efforts = savedOff && !advertised.some(effort => effort.id === 'off')
          ? [savedOff, ...advertised]
          : advertised;
        if (efforts.length === 0) return null;

        let index = efforts.findIndex(effort => effort.id === effective);
        if (index < 0) {
          const fallback = efforts.findIndex(effort => effort.id === reasoning.defaultEffort);
          index = fallback >= 0 ? fallback : 0;
        }

        const count = efforts.length;
        const percent = count <= 1 ? 0 : Math.round((index / (count - 1)) * 1000) / 10;
        const stopAt = position => `${count <= 1 ? 0 : Math.round((position / (count - 1)) * 1000) / 10}%`;
        const effort = efforts[index];
        const leadingOff = efforts[0]?.id === 'off';
        const levelIndex = effort.id === 'off' ? -1 : index - (leadingOff ? 1 : 0);
        const levelCount = count - (leadingOff ? 1 : 0);
        const tone = effort.id === 'off'
          ? 'off'
          : levelIndex === 0 ? 'low' : levelIndex === levelCount - 1 && levelCount > 2 ? 'max' : 'mid';
        const power = tone === 'off' ? 0 : tone === 'max' ? 3 : tone === 'mid' ? 2 : 1;
        const pending = state.pending !== null;
        const label = effort.name || effort.id;
        const hasError = state.error !== null || failure !== null;
        const particleCount = power === 3 ? 16 : power === 2 ? 10 : power === 1 ? 6 : 0;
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
          setFailure(null);
          try {
            void directory.select({
              provider: current.provider,
              model: current.model,
              reasoningEffort: efforts[next].id,
            }).then((result) => {
              if (result && result.ok === false) setFailure(result.error?.message || t('effortError'));
            }, (error) => {
              // A read-only session rejects before a request is issued.
              setFailure(error && error.message ? error.message : t('effortError'));
            });
          } catch (error) {
            setFailure(error && error.message ? error.message : t('effortError'));
          }
        };

        return h('div', {
          className: 'ls-effort',
          'data-tone': tone,
          'data-force': power,
          'data-effort-id': effort.id,
          'data-pending': pending ? '' : undefined,
          'data-error': hasError ? '' : undefined,
          'aria-busy': pending ? true : undefined,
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
            'aria-describedby': hasError ? errorId : undefined,
            title: hasError ? (failure || state.error || t('effortError')) : t('effortTitle'),
            onChange: changeEffort,
          }),
        ),
        h('div', { className: 'ls-effort-ticks', 'aria-hidden': 'true' },
          efforts.map((option, position) => h('span', {
            key: option.id,
            className: position === index ? 'is-active' : '',
            style: { '--stop-pos': stopAt(position) },
          }, option.name || option.id)),
        ),
        hasError ? h('div', { id: errorId, className: 'ls-effort-error', role: 'alert' }, t('effortError')) : null);
      }

      ctx.slots.inject('conversation.input.right', () => ctx.slots.register({
        name: 'conversation.input.right',
        id: 'lime-signal-effort',
        order: 10,
        locale: LOCALE_NS,
      }, EffortSlider));

      ctx.slots.inject('conversation.input.right', () => ctx.slots.register({
        name: 'conversation.input.right',
        id: 'lime-signal-extras-effort',
        order: 10,
        locale: LOCALE_NS,
      }, EffortSlider));

      ctx.effect(() => {
        if (!readFeature('boot')) return;
        let cancelled = false;
        let timer = 0;
        let stopBoot;
        let attempts = 0;
        const start = () => {
          if (cancelled) return;
          if (readThemeActive()) {
            // The companion only decorates a theme that is actually active.
            stopBoot = playBootScreen();
            return;
          }
          if (attempts++ < 40) timer = window.setTimeout(start, 50);
        };
        start();
        return () => {
          cancelled = true;
          if (timer) window.clearTimeout(timer);
          if (stopBoot) stopBoot();
        };
      }, 'lime-signal-extras: optional boot intro');
    }

    return {
      inject: ['slots', 'locale', 'modelDirectories'],
      apply,
    };
  },
});
