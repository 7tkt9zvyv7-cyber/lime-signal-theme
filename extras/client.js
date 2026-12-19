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
    const CSS = "html[data-dsh-lime-signal] .mP3x-q_frame {\r\n  transition: filter 900ms cubic-bezier(0.22, 0.8, 0.25, 1);\r\n}\r\n\r\nhtml[data-dsh-lime-signal][data-ls-booting] .mP3x-q_frame {\r\n  filter: blur(10px) saturate(0.8) brightness(0.78);\r\n}\r\n\r\n.ls-effort {\r\n  --ls-effort-accent: var(--ls-lime, var(--dsw-alias-state-business-primary, #3c70ff));\r\n  position: relative;\r\n  box-sizing: border-box;\r\n  flex: 0 1 254px;\r\n  width: clamp(184px, 19vw, 254px);\r\n  min-width: 176px;\r\n  margin-right: 2px;\r\n  padding: 2px 9px 1px 12px;\r\n  border-left: 1px solid color-mix(in srgb, var(--ls-effort-accent) 42%, transparent);\r\n  color: var(--dsw-alias-label-primary);\r\n  font-family: \"Bahnschrift\", \"Microsoft YaHei UI\", \"Segoe UI\", sans-serif;\r\n  user-select: none;\r\n  -webkit-user-select: none;\r\n  transition: background 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;}\r\n.ls-effort[data-tone=\"low\"] {\r\n  --ls-effort-accent: var(--ls-cyan, var(--dsw-alias-state-business-primary, #3c70ff));}\r\n.ls-effort[data-tone=\"off\"] {\r\n  --ls-effort-accent: var(--dsw-alias-label-tertiary);}\r\n.ls-effort[data-tone=\"mid\"] {\r\n  --ls-effort-accent: var(--ls-lime, var(--dsw-alias-state-business-primary, #3c70ff));}\r\n.ls-effort[data-tone=\"max\"] {\r\n  --ls-effort-accent: var(--ls-magenta, #2861ff);}\r\n.ls-effort[data-error] {\r\n  --ls-effort-accent: var(--dsw-alias-state-error-primary, #2b64ff);}\r\n.ls-effort:hover {\r\n  background: linear-gradient(90deg, color-mix(in srgb, var(--ls-effort-accent) 7%, transparent), transparent 78%);}\r\n.ls-effort[data-tone=\"max\"] {\r\n  background: linear-gradient(90deg, color-mix(in srgb, var(--ls-effort-accent) 14%, transparent), transparent 82%);\r\n  box-shadow: inset 2px 0 0 var(--ls-effort-accent);}\r\n.ls-effort[data-tone=\"mid\"] .ls-effort-orb {\r\n  width: 40px;\r\n  height: 40px;\r\n  margin: -20px 0 0 -20px;\r\n  opacity: 0.85;}\r\n.ls-effort[data-tone=\"max\"] .ls-effort-orb {\r\n  width: 56px;\r\n  height: 56px;\r\n  margin: -28px 0 0 -28px;\r\n  opacity: 0.95;\r\n  filter: blur(3px);\r\n  animation-duration: 1.55s;}\r\n.ls-effort[data-tone=\"max\"] .ls-effort-label svg {\r\n  animation: ls-effort-star-throb 1.4s ease-in-out infinite;}\r\n.ls-effort-head {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  height: 14px;\r\n  white-space: nowrap;}\r\n.ls-effort-label {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  color: var(--ls-cyan, var(--dsw-alias-label-tertiary));\r\n  font: 600 11px/1.15 Consolas, \"Microsoft YaHei UI\", monospace;\r\n  letter-spacing: 0.065em;\r\n  text-transform: uppercase;}\r\n.ls-effort-label > span {\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;}\r\n.ls-effort-label svg {\r\n  flex: none;\r\n  color: var(--ls-effort-accent);\r\n  filter: drop-shadow(0 0 5px color-mix(in srgb, var(--ls-effort-accent) 45%, transparent));\r\n  transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);}\r\n.ls-effort:hover .ls-effort-label svg {\r\n  transform: rotate(22deg) scale(1.16);}\r\n.ls-effort-meter {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  flex: none;\r\n  gap: 6px;}\r\n.ls-effort-pips {\r\n  display: inline-flex;\r\n  align-items: flex-end;\r\n  flex: none;\r\n  gap: 2px;\r\n  height: 11px;}\r\n.ls-effort-pips i {\r\n  display: block;\r\n  width: 3px;\r\n  border-radius: 1px;\r\n  background: color-mix(in srgb, var(--dsw-alias-label-tertiary) 48%, transparent);\r\n  transition: background-color 0.18s, box-shadow 0.18s, transform 0.18s;}\r\n.ls-effort-pips i:nth-child(1) { height: 5px;}\r\n.ls-effort-pips i:nth-child(2) { height: 8px;}\r\n.ls-effort-pips i:nth-child(3) { height: 11px;}\r\n.ls-effort-pips i.is-on {\r\n  background: var(--ls-effort-accent);\r\n  box-shadow: 0 0 6px color-mix(in srgb, var(--ls-effort-accent) 60%, transparent);}\r\n.ls-effort[data-tone=\"max\"] .ls-effort-pips i.is-on {\r\n  animation: ls-effort-pip-pulse 0.72s ease-in-out infinite alternate;}\r\n.ls-effort-value {\r\n  flex: none;\r\n  color: var(--ls-effort-accent);\r\n  font: 700 12.5px/1 \"Bahnschrift\", Consolas, sans-serif;\r\n  letter-spacing: 0.08em;\r\n  text-transform: uppercase;\r\n  text-shadow: 0 0 12px color-mix(in srgb, var(--ls-effort-accent) 50%, transparent);}\r\n.ls-effort-value.is-pulsing {\r\n  animation: ls-effort-value-pop 0.42s cubic-bezier(0.16, 1, 0.3, 1) both;}\r\n.ls-effort[data-pending] .ls-effort-value {\r\n  animation: ls-effort-blink 0.7s ease-in-out infinite alternate;}\r\n.ls-effort-rail {\r\n  position: relative;\r\n  height: 19px;\r\n  margin-top: 1px;}\r\n.ls-effort-track {\r\n  position: absolute;\r\n  top: 50%;\r\n  right: 0;\r\n  left: 0;\r\n  height: 4px;\r\n  margin-top: -2px;\r\n  overflow: hidden;\r\n  border-radius: 1px;\r\n  background: rgba(168, 171, 178, 0.18);\r\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.05);\r\n  pointer-events: none;}\r\nhtml[data-dsh-lime-signal] .ls-effort-track {\r\n  background: rgba(161, 166, 180, 0.14);\r\n  box-shadow: inset 0 0 0 1px rgba(196, 202, 220, 0.08);}\r\n.ls-effort-fill {\r\n  position: absolute;\r\n  top: 0;\r\n  bottom: 0;\r\n  left: 0;\r\n  border-radius: 1px;\r\n  background: linear-gradient(90deg, color-mix(in srgb, var(--ls-effort-accent) 30%, transparent), var(--ls-effort-accent));\r\n  box-shadow: 0 0 14px color-mix(in srgb, var(--ls-effort-accent) 60%, transparent);\r\n  transition: width 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);}\r\n.ls-effort-stop {\r\n  position: absolute;\r\n  top: 50%;\r\n  width: 5px;\r\n  height: 5px;\r\n  margin: -2.5px 0 0 -2.5px;\r\n  border: 1px solid color-mix(in srgb, var(--ls-effort-accent) 58%, transparent);\r\n  border-radius: 50%;\r\n  background: var(--dsw-alias-bg-base, #fff);}\r\n.ls-effort-stop.is-past {\r\n  border-color: var(--ls-effort-accent);\r\n  background: var(--ls-effort-accent);}\r\n.ls-effort-orb {\r\n  position: absolute;\r\n  top: 50%;\r\n  z-index: 1;\r\n  width: 32px;\r\n  height: 32px;\r\n  margin: -16px 0 0 -16px;\r\n  border-radius: 50%;\r\n  background: radial-gradient(circle, color-mix(in srgb, var(--ls-effort-accent) 52%, transparent) 0%, transparent 68%);\r\n  filter: blur(2px);\r\n  opacity: 0.75;\r\n  pointer-events: none;\r\n  animation: ls-effort-breathe 2.8s ease-in-out infinite;\r\n  transition: left 0.2s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.2s;}\r\n.ls-effort:hover .ls-effort-orb {\r\n  opacity: 0.95;}\r\n.ls-effort-range {\r\n  position: absolute;\r\n  z-index: 2;\r\n  inset: 0;\r\n  box-sizing: border-box;\r\n  width: 100%;\r\n  height: 19px;\r\n  margin: 0;\r\n  padding: 0;\r\n  appearance: none;\r\n  -webkit-appearance: none;\r\n  background: transparent;\r\n  cursor: pointer;\r\n  outline: none;}\r\n.ls-effort-range::-webkit-slider-runnable-track {\r\n  height: 19px;\r\n  border: none;\r\n  background: transparent;}\r\n.ls-effort-range::-webkit-slider-thumb {\r\n  width: 16px;\r\n  height: 16px;\r\n  margin-top: 1.5px;\r\n  border: 2px solid var(--ls-void, #080e10);\r\n  border-radius: 50%;\r\n  appearance: none;\r\n  -webkit-appearance: none;\r\n  background: radial-gradient(circle at 36% 30%, #fff 0 8%, var(--ls-effort-accent) 45%, color-mix(in srgb, var(--ls-effort-accent) 40%, #050809) 100%);\r\n  box-shadow: 0 0 0 1px color-mix(in srgb, var(--ls-effort-accent) 88%, transparent), 0 0 16px color-mix(in srgb, var(--ls-effort-accent) 64%, transparent);\r\n  cursor: grab;\r\n  transition: transform 0.14s ease, box-shadow 0.14s ease;}\r\n.ls-effort-range:hover::-webkit-slider-thumb {\r\n  transform: scale(1.14);\r\n  box-shadow: 0 0 0 1px var(--ls-effort-accent), 0 0 22px color-mix(in srgb, var(--ls-effort-accent) 80%, transparent);}\r\n.ls-effort-range:active::-webkit-slider-thumb {\r\n  transform: scale(1.25);\r\n  cursor: grabbing;}\r\n.ls-effort-range::-moz-range-track {\r\n  height: 19px;\r\n  border: none;\r\n  background: transparent;}\r\n.ls-effort-range::-moz-range-thumb {\r\n  width: 13px;\r\n  height: 13px;\r\n  border: 2px solid var(--ls-void, #080e10);\r\n  border-radius: 50%;\r\n  background: var(--ls-effort-accent);\r\n  box-shadow: 0 0 0 1px var(--ls-effort-accent), 0 0 16px var(--ls-effort-accent);\r\n  cursor: grab;}\r\n.ls-effort:has(.ls-effort-range:focus-visible) {\r\n  border-radius: 2px;\r\n  outline: 1px solid var(--ls-cyan, var(--dsw-alias-state-business-primary));\r\n  outline-offset: 2px;}\r\n.ls-effort-ticks {\r\n  position: relative;\r\n  height: 10px;\r\n  margin-top: -1px;\r\n  color: var(--dsw-alias-label-tertiary);\r\n  font: 600 10.5px/1 Consolas, \"Microsoft YaHei UI\", monospace;\r\n  letter-spacing: 0.045em;\r\n  text-transform: uppercase;\r\n  pointer-events: none;}\r\n.ls-effort-ticks > span {\r\n  position: absolute;\r\n  left: var(--stop-pos);\r\n  white-space: nowrap;\r\n  transition: color 0.18s, text-shadow 0.18s;\r\n  transform: translateX(-50%);}\r\n.ls-effort-ticks > span:first-child {\r\n  transform: none;}\r\n.ls-effort-ticks > span:last-child {\r\n  transform: translateX(-100%);}\r\n.ls-effort-ticks > span.is-active {\r\n  color: var(--ls-effort-accent);\r\n  text-shadow: 0 0 8px color-mix(in srgb, var(--ls-effort-accent) 55%, transparent);}\r\n.ls-effort-error {\r\n  display: block;\r\n  margin-top: 4px;\r\n  color: var(--dsw-alias-state-error-primary, #f87171);\r\n  font: 600 12px/15px \"Microsoft YaHei UI\", \"Segoe UI\", sans-serif;\r\n  letter-spacing: 0;\r\n  text-transform: none;\r\n  white-space: nowrap;}\r\n.ls-effort[data-pending] .ls-effort-track::after {\r\n  content: \"\";\r\n  position: absolute;\r\n  top: -1px;\r\n  bottom: -1px;\r\n  left: -36%;\r\n  width: 32%;\r\n  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.75), transparent);\r\n  animation: ls-effort-scan 0.95s linear infinite;\r\n  pointer-events: none;}\r\n.ls-effort-burst {\r\n  --ls-burst-end: 2.6;\r\n  --ls-burst-duration: 0.55s;\r\n  --ls-particle-duration: 0.55s;\r\n  position: absolute;\r\n  top: 50%;\r\n  z-index: 4;\r\n  width: 0;\r\n  height: 0;\r\n  pointer-events: none;}\r\n.ls-effort-burst[data-force=\"2\"] {\r\n  --ls-burst-end: 3.4;\r\n  --ls-burst-duration: 0.8s;\r\n  --ls-particle-duration: 0.8s;}\r\n.ls-effort-burst[data-force=\"3\"] {\r\n  --ls-burst-end: 4.8;\r\n  --ls-burst-duration: 1.05s;\r\n  --ls-particle-duration: 1.05s;}\r\n.ls-effort-burst::before,\r\n.ls-effort-burst::after {\r\n  content: \"\";\r\n  position: absolute;\r\n  top: 0;\r\n  left: 0;\r\n  width: 16px;\r\n  height: 16px;\r\n  margin: -8px;\r\n  border: 1px solid var(--ls-effort-accent);\r\n  border-radius: 50%;\r\n  animation: ls-effort-ripple var(--ls-burst-duration) ease-out both;}\r\n.ls-effort-burst::after {\r\n  animation-delay: calc(var(--ls-burst-duration) * 0.18);}\r\n.ls-effort-burst i {\r\n  position: absolute;\r\n  top: 0;\r\n  left: 0;\r\n  width: 4px;\r\n  height: 4px;\r\n  margin: -2px;\r\n  border-radius: 50%;\r\n  background: var(--ls-effort-accent);\r\n  box-shadow: 0 0 8px color-mix(in srgb, var(--ls-effort-accent) 65%, transparent);\r\n  transform: rotate(var(--a)) translateY(0);\r\n  animation: ls-effort-particle var(--ls-particle-duration) cubic-bezier(0.16, 0.7, 0.3, 1) both;\r\n  animation-delay: var(--d, 0s);}\r\n.ls-effort-burst[data-force=\"1\"] i {\r\n  width: 3px;\r\n  height: 3px;\r\n  margin: -1.5px;}\r\n.ls-effort-burst[data-force=\"3\"] i {\r\n  width: 5px;\r\n  height: 5px;\r\n  margin: -2.5px;\r\n  box-shadow: 0 0 12px color-mix(in srgb, var(--ls-effort-accent) 80%, transparent);}\r\n.ls-effort-bolt {\r\n  position: absolute;\r\n  bottom: 0;\r\n  left: -2.5px;\r\n  width: 5px;\r\n  height: var(--h, 28px);\r\n  opacity: 0;\r\n  background: var(--ls-effort-accent);\r\n  clip-path: polygon(48% 0, 100% 30%, 60% 42%, 94% 67%, 57% 70%, 80% 100%, 0 63%, 40% 53%, 16% 35%, 44% 23%);\r\n  filter: drop-shadow(0 0 5px color-mix(in srgb, var(--ls-effort-accent) 70%, transparent));\r\n  transform-origin: 50% 100%;\r\n  animation: ls-effort-bolt 0.72s cubic-bezier(0.16, 0.7, 0.3, 1) both;\r\n  animation-delay: var(--d, 0s);}\r\n.ls-effort-blast {\r\n  position: absolute;\r\n  z-index: 6;\r\n  inset: -7px -11px -8px -13px;\r\n  border-radius: 4px;\r\n  pointer-events: none;\r\n  background: radial-gradient(\r\n    ellipse 54% 92% at var(--ls-effort-blast-x, 50%) 55%,\r\n    color-mix(in srgb, var(--ls-effort-accent) 54%, transparent) 0%,\r\n    color-mix(in srgb, var(--ls-effort-accent) 18%, transparent) 34%,\r\n    transparent 72%\r\n  );\r\n  opacity: 0;\r\n  animation: ls-effort-blast 0.62s cubic-bezier(0.16, 0.8, 0.3, 1) both;}\r\n.ls-effort-blast[data-force=\"1\"] {\r\n  animation-duration: 0.42s;\r\n  background: radial-gradient(\r\n    ellipse 36% 70% at var(--ls-effort-blast-x, 50%) 55%,\r\n    color-mix(in srgb, var(--ls-effort-accent) 26%, transparent) 0%,\r\n    transparent 72%\r\n  );}\r\n.ls-effort-blast[data-force=\"2\"] {\r\n  animation-duration: 0.62s;}\r\n.ls-effort-blast[data-force=\"3\"] {\r\n  animation-duration: 0.92s;\r\n  box-shadow:\r\n    0 0 0 1px var(--ls-effort-accent),\r\n    0 0 26px color-mix(in srgb, var(--ls-effort-accent) 55%, transparent),\r\n    inset 0 0 24px color-mix(in srgb, var(--ls-effort-accent) 28%, transparent);\r\n  background: radial-gradient(\r\n    ellipse 62% 104% at var(--ls-effort-blast-x, 50%) 55%,\r\n    color-mix(in srgb, var(--ls-effort-accent) 66%, transparent) 0%,\r\n    color-mix(in srgb, var(--ls-effort-accent) 24%, transparent) 38%,\r\n    transparent 76%\r\n  );}\r\n@keyframes ls-effort-breathe {\r\n  0%, 100% { opacity: 0.55; transform: scale(0.9); }\r\n  50% { opacity: 0.95; transform: scale(1.12); }}\r\n@keyframes ls-effort-star-throb {\r\n  0%, 100% { transform: rotate(0deg) scale(1); }\r\n  50% { transform: rotate(28deg) scale(1.28); filter: drop-shadow(0 0 9px var(--ls-effort-accent)); }}\r\n@keyframes ls-effort-pip-pulse {\r\n  from { opacity: 0.58; transform: scaleY(0.82); }\r\n  to { opacity: 1; transform: scaleY(1.08); }}\r\n@keyframes ls-effort-value-pop {\r\n  0% { opacity: 0.4; filter: blur(2px); transform: translateY(4px) scale(0.86); }\r\n  60% { opacity: 1; filter: blur(0); transform: translateY(-1px) scale(1.08); }\r\n  100% { opacity: 1; filter: blur(0); transform: none; }}\r\n@keyframes ls-effort-blink {\r\n  from { opacity: 0.45; }\r\n  to { opacity: 1; }}\r\n@keyframes ls-effort-scan {\r\n  from { left: -36%; }\r\n  to { left: 104%; }}\r\n@keyframes ls-effort-ripple {\r\n  0% { opacity: 0.9; transform: scale(0.35); }\r\n  100% { opacity: 0; transform: scale(var(--ls-burst-end, 2.5)); }}\r\n@keyframes ls-effort-particle {\r\n  0% { opacity: 1; transform: rotate(var(--a)) translateY(-2px) scale(1); }\r\n  100% { opacity: 0; transform: rotate(var(--a)) translateY(calc(-1 * var(--r, 25px))) scale(0.35); }}\r\n@keyframes ls-effort-bolt {\r\n  0% { opacity: 0; transform: rotate(var(--a)) scaleY(0.12); }\r\n  18% { opacity: 1; }\r\n  48% { opacity: 1; transform: rotate(var(--a)) scaleY(1); }\r\n  100% { opacity: 0; transform: rotate(var(--a)) scaleY(1.16); }}\r\n@keyframes ls-effort-blast {\r\n  0% { opacity: 0; transform: scale(0.94); }\r\n  16% { opacity: 1; }\r\n  100% { opacity: 0; transform: scale(1.05); }}\r\n.ls-theme-options {\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n  margin-top: 9px;}\r\n.ls-theme-options-label {\r\n  margin-right: 2px;\r\n  color: var(--dsw-alias-label-tertiary);\r\n  font-size: 12px;\r\n  line-height: 24px;}\r\n.ls-theme-option {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  box-sizing: border-box;\r\n  height: 29px;\r\n  padding: 0 9px;\r\n  border: 1px solid var(--dsw-alias-border-l2);\r\n  border-radius: 3px;\r\n  background: transparent;\r\n  color: var(--dsw-alias-label-secondary);\r\n  font: inherit;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n  line-height: 1;\r\n  cursor: pointer;}\r\n.ls-theme-option:hover {\r\n  border-color: var(--dsw-alias-border-l3);\r\n  background: var(--dsw-alias-interactive-bg-hover);}\r\n.ls-theme-option:focus-visible {\r\n  outline: 2px solid var(--dsw-alias-state-business-primary);\r\n  outline-offset: 2px;}\r\n.ls-theme-option-dot {\r\n  width: 5px;\r\n  height: 5px;\r\n  border-radius: 50%;\r\n  background: var(--dsw-alias-label-tertiary);\r\n  opacity: 0.62;}\r\n.ls-theme-option b {\r\n  color: var(--dsw-alias-label-tertiary);\r\n  font-size: 11.5px;\r\n  font-weight: 600;\r\n  letter-spacing: 0.02em;}\r\n.ls-theme-option.is-on {\r\n  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 48%, transparent);\r\n  background: var(--dsw-alias-state-business-tertiary);\r\n  color: var(--dsw-alias-label-primary);}\r\n.ls-theme-option.is-on .ls-theme-option-dot {\r\n  background: var(--dsw-alias-state-business-primary);\r\n  opacity: 1;}\r\n.ls-theme-option.is-on b {\r\n  color: var(--dsw-alias-state-business-primary);}\r\nhtml[data-dsh-lime-signal][data-ls-scheme=\"light\"] .ls-effort[data-tone=\"mid\"] {\r\n  --ls-effort-accent: var(--ls-lime-ink);}\r\nhtml[data-dsh-lime-signal][data-ls-scheme=\"light\"] .ls-effort-track {\r\n  background: rgba(32, 59, 43, 0.14);\r\n  box-shadow: inset 0 0 0 1px rgba(20, 48, 30, 0.06);}\r\nhtml[data-dsh-lime-signal] .ls-boot-screen {\r\n  position: fixed;\r\n  z-index: 2147483600;\r\n  inset: 0;\r\n  overflow: hidden;\r\n  isolation: isolate;\r\n  clip-path: circle(160% at 50% 48%);\r\n  color: var(--ls-text);\r\n  background:\r\n    radial-gradient(ellipse 64% 62% at 50% 50%, color-mix(in srgb, var(--ls-cyan) 20%, transparent) 0%, transparent 70%),\r\n    radial-gradient(ellipse 70% 66% at 18% 10%, color-mix(in srgb, var(--ls-violet) 24%, transparent) 0%, transparent 65%),\r\n    radial-gradient(ellipse 62% 62% at 82% 88%, color-mix(in srgb, var(--ls-lime) 18%, transparent) 0%, transparent 70%),\r\n    var(--ls-void);\r\n  font-family: \"Bahnschrift\", \"Microsoft YaHei UI\", \"Segoe UI\", sans-serif;\r\n  animation: ls-boot-screen-in 180ms ease-out both;\r\n  transition: clip-path 820ms cubic-bezier(0.62, 0, 0.18, 1);\r\n  will-change: clip-path;}\r\nhtml[data-dsh-lime-signal] .ls-boot-screen.is-out {\r\n  clip-path: circle(0% at 50% 48%);\r\n  animation: none;\r\n  pointer-events: none;}\r\nhtml[data-dsh-lime-signal] .ls-boot-screen.is-out .ls-boot-center {\r\n  opacity: 0;\r\n  transform: translateY(-10px) scale(1.08);}\r\nhtml[data-dsh-lime-signal] .ls-boot-screen.is-out .ls-boot-wash::after {\r\n  animation: ls-boot-spin 560ms linear infinite;}\r\nhtml[data-dsh-lime-signal] .ls-boot-grid {\r\n  position: absolute;\r\n  inset: 0;\r\n  background-image:\r\n    linear-gradient(color-mix(in srgb, var(--ls-cyan) 8%, transparent) 1px, transparent 1px),\r\n    linear-gradient(90deg, color-mix(in srgb, var(--ls-cyan) 8%, transparent) 1px, transparent 1px);\r\n  background-size: 44px 44px;\r\n  -webkit-mask-image: radial-gradient(ellipse 68% 62% at 50% 50%, #000 20%, transparent 85%);\r\n  mask-image: radial-gradient(ellipse 68% 62% at 50% 50%, #000 20%, transparent 85%);\r\n  opacity: 0.6;\r\n  animation: ls-boot-grid-in 900ms ease-out both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-wash {\r\n  position: absolute;\r\n  top: 50%;\r\n  left: 50%;\r\n  width: min(76vw, 82vh);\r\n  aspect-ratio: 1;\r\n  transform: translate(-50%, -50%);\r\n  border: 1px solid color-mix(in srgb, var(--ls-cyan) 24%, transparent);\r\n  border-radius: 50%;\r\n  pointer-events: none;\r\n  opacity: 0.62;\r\n  animation: ls-boot-ring-in 1.1s cubic-bezier(0.16, 1, 0.3, 1) both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-wash::before,\r\nhtml[data-dsh-lime-signal] .ls-boot-wash::after {\r\n  content: \"\";\r\n  position: absolute;\r\n  border-radius: 50%;\r\n  pointer-events: none;}\r\nhtml[data-dsh-lime-signal] .ls-boot-wash::before {\r\n  inset: 10%;\r\n  border: 1px dashed color-mix(in srgb, var(--ls-cyan) 28%, transparent);\r\n  animation: ls-boot-spin 14s linear infinite;}\r\nhtml[data-dsh-lime-signal] .ls-boot-wash::after {\r\n  inset: 1.5%;\r\n  border: 2px solid transparent;\r\n  border-top-color: var(--ls-lime);\r\n  border-right-color: color-mix(in srgb, var(--ls-cyan) 55%, transparent);\r\n  filter: drop-shadow(0 0 10px color-mix(in srgb, var(--ls-lime) 35%, transparent));\r\n  animation: ls-boot-spin 2.6s linear infinite;}\r\nhtml[data-dsh-lime-signal] .ls-boot-beam {\r\n  position: absolute;\r\n  inset: -24% -32%;\r\n  pointer-events: none;\r\n  opacity: 0;\r\n  background: linear-gradient(108deg,\r\n    transparent 43%,\r\n    color-mix(in srgb, var(--ls-cyan) 18%, transparent) 48%,\r\n    color-mix(in srgb, var(--ls-lime) 25%, transparent) 50%,\r\n    transparent 57%);\r\n  transform: translateX(-65%) skewX(-9deg);\r\n  animation: ls-boot-beam 1.45s cubic-bezier(0.25, 0.5, 0.2, 1) 0.18s both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-pulses {\r\n  position: absolute;\r\n  top: 50%;\r\n  left: 50%;\r\n  width: min(76vw, 82vh);\r\n  aspect-ratio: 1;\r\n  transform: translate(-50%, -50%);\r\n  pointer-events: none;}\r\nhtml[data-dsh-lime-signal] .ls-boot-pulses i {\r\n  position: absolute;\r\n  inset: 18%;\r\n  border: 1px solid color-mix(in srgb, var(--ls-cyan) 40%, transparent);\r\n  border-radius: 50%;\r\n  opacity: 0;\r\n  animation: ls-boot-pulse 2.8s cubic-bezier(0.2, 0.65, 0.25, 1) infinite;}\r\nhtml[data-dsh-lime-signal] .ls-boot-pulses i:nth-child(2) {\r\n  border-color: color-mix(in srgb, var(--ls-lime) 42%, transparent);\r\n  animation-delay: 1.4s;}\r\nhtml[data-dsh-lime-signal] .ls-boot-stars {\r\n  position: absolute;\r\n  inset: 0;\r\n  pointer-events: none;}\r\nhtml[data-dsh-lime-signal] .ls-boot-stars i {\r\n  position: absolute;\r\n  width: 3px;\r\n  height: 3px;\r\n  border-radius: 50%;\r\n  background: var(--ls-lime);\r\n  box-shadow: 0 0 10px color-mix(in srgb, var(--ls-lime) 70%, transparent);\r\n  opacity: 0;\r\n  animation: ls-boot-twinkle 2.4s ease-in-out infinite;\r\n  animation-delay: calc(0.18s + var(--i, 0) * 0.16s);}\r\nhtml[data-dsh-lime-signal] .ls-boot-stars i:nth-child(2n) {\r\n  background: var(--ls-cyan);\r\n  box-shadow: 0 0 10px color-mix(in srgb, var(--ls-cyan) 70%, transparent);}\r\nhtml[data-dsh-lime-signal] .ls-boot-stars i:nth-child(1) { top: 24%; left: 8%;}\r\nhtml[data-dsh-lime-signal] .ls-boot-stars i:nth-child(2) { top: 63%; left: 13%;}\r\nhtml[data-dsh-lime-signal] .ls-boot-stars i:nth-child(3) { top: 83%; left: 22%;}\r\nhtml[data-dsh-lime-signal] .ls-boot-stars i:nth-child(4) { top: 18%; left: 78%;}\r\nhtml[data-dsh-lime-signal] .ls-boot-stars i:nth-child(5) { top: 40%; left: 89%;}\r\nhtml[data-dsh-lime-signal] .ls-boot-stars i:nth-child(6) { top: 72%; left: 94%;}\r\nhtml[data-dsh-lime-signal] .ls-boot-stars i:nth-child(7) { top: 84%; left: 71%;}\r\nhtml[data-dsh-lime-signal] .ls-boot-stars i:nth-child(8) { top: 11%; left: 37%;}\r\nhtml[data-dsh-lime-signal] .ls-boot-stars i:nth-child(9) { top: 7%; left: 60%;}\r\nhtml[data-dsh-lime-signal] .ls-boot-stars i:nth-child(10) { top: 44%; left: 14%;}\r\nhtml[data-dsh-lime-signal] .ls-boot-stars i:nth-child(11) { top: 62%; left: 82%;}\r\nhtml[data-dsh-lime-signal] .ls-boot-stars i:nth-child(12) { top: 26%; left: 35%;}\r\nhtml[data-dsh-lime-signal] .ls-boot-scan {\r\n  position: absolute;\r\n  z-index: 1;\r\n  top: -30vh;\r\n  right: 0;\r\n  left: 0;\r\n  height: 30vh;\r\n  pointer-events: none;\r\n  opacity: 0;\r\n  background: linear-gradient(to bottom,\r\n    transparent,\r\n    color-mix(in srgb, var(--ls-cyan) 9%, transparent) 44%,\r\n    color-mix(in srgb, var(--ls-lime) 13%, transparent) 50%,\r\n    transparent);\r\n  animation: ls-boot-scan 1.9s cubic-bezier(0.45, 0, 0.3, 1) 120ms both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-corner {\r\n  position: absolute;\r\n  top: 46px;\r\n  z-index: 2;\r\n  color: var(--ls-cyan);\r\n  font: 600 11px/1 Consolas, \"Microsoft YaHei UI\", monospace;\r\n  letter-spacing: 0.16em;\r\n  text-transform: uppercase;\r\n  animation: ls-boot-rise 500ms ease 180ms both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-corner::before {\r\n  content: \"● \";\r\n  color: var(--ls-lime);}\r\nhtml[data-dsh-lime-signal] .ls-boot-corner-tl {\r\n  left: 30px;}\r\nhtml[data-dsh-lime-signal] .ls-boot-corner-tr {\r\n  right: 30px;\r\n  color: var(--ls-muted);}\r\nhtml[data-dsh-lime-signal] .ls-boot-center {\r\n  position: absolute;\r\n  inset: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 0 24px;\r\n  text-align: center;\r\n  pointer-events: none;\r\n  transition: opacity 420ms ease, transform 720ms cubic-bezier(0.2, 0.8, 0.2, 1);}\r\nhtml[data-dsh-lime-signal] .ls-boot-star {\r\n  width: 42px;\r\n  height: 42px;\r\n  margin-bottom: 21px;\r\n  background: var(--ls-lime);\r\n  clip-path: polygon(50% 0, 61% 38%, 100% 50%, 61% 62%, 50% 100%, 39% 62%, 0 50%, 38% 38%);\r\n  filter: drop-shadow(0 0 20px color-mix(in srgb, var(--ls-lime) 58%, transparent));\r\n  animation: ls-boot-star 900ms cubic-bezier(0.16, 1, 0.3, 1) 100ms both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-kicker {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  color: var(--ls-cyan);\r\n  font: 600 12px/1 Consolas, \"Microsoft YaHei UI\", monospace;\r\n  letter-spacing: 0.22em;\r\n  text-transform: uppercase;\r\n  animation: ls-boot-rise 480ms ease 210ms both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-kicker i {\r\n  color: var(--ls-dim);\r\n  font-style: normal;}\r\nhtml[data-dsh-lime-signal] .ls-boot-word {\r\n  display: flex;\r\n  align-items: baseline;\r\n  margin: 12px 0 0;\r\n  font-family: Impact, \"Arial Black\", \"Bahnschrift\", \"Microsoft YaHei UI\", sans-serif;\r\n  font-size: clamp(72px, 13.5vw, 190px);\r\n  font-weight: 400;\r\n  line-height: 0.86;\r\n  letter-spacing: 0.01em;\r\n  text-transform: uppercase;\r\n  transform: skewX(-4deg);}\r\nhtml[data-dsh-lime-signal] .ls-boot-word span {\r\n  display: inline-block;\r\n  opacity: 0;\r\n  animation: ls-boot-word-in 620ms cubic-bezier(0.16, 1, 0.3, 1) both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-deep {\r\n  color: var(--ls-lime-ink);\r\n  text-shadow: 5px 5px 0 color-mix(in srgb, var(--ls-magenta) 64%, transparent);\r\n  animation-delay: 250ms !important;}\r\nhtml[data-dsh-lime-signal] .ls-boot-seek {\r\n  color: var(--ls-cyan);\r\n  text-shadow: 5px 5px 0 color-mix(in srgb, var(--ls-lime) 22%, transparent);\r\n  animation-delay: 380ms !important;}\r\nhtml[data-dsh-lime-signal] .ls-boot-caption {\r\n  margin-top: 13px;\r\n  color: var(--ls-muted);\r\n  font: 600 12px/1 Consolas, \"Microsoft YaHei UI\", monospace;\r\n  letter-spacing: 0.24em;\r\n  text-transform: uppercase;\r\n  animation: ls-boot-rise 480ms ease 560ms both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-caption span {\r\n  color: var(--ls-lime-ink);}\r\nhtml[data-dsh-lime-signal] .ls-boot-meter {\r\n  position: relative;\r\n  width: min(360px, 62vw);\r\n  height: 2px;\r\n  margin-top: 29px;\r\n  background: color-mix(in srgb, var(--ls-cyan) 22%, transparent);\r\n  overflow: visible;\r\n  animation: ls-boot-rise 480ms ease 280ms both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-meter-label,\r\nhtml[data-dsh-lime-signal] .ls-boot-count {\r\n  position: absolute;\r\n  top: -19px;\r\n  font: 600 10.5px/1 Consolas, \"Microsoft YaHei UI\", monospace;\r\n  letter-spacing: 0.14em;}\r\nhtml[data-dsh-lime-signal] .ls-boot-meter-label {\r\n  left: 0;\r\n  color: var(--ls-dim);}\r\nhtml[data-dsh-lime-signal] .ls-boot-count {\r\n  right: 0;\r\n  color: var(--ls-cyan);\r\n  font-variant-numeric: tabular-nums;}\r\nhtml[data-dsh-lime-signal] .ls-boot-meter-fill {\r\n  position: absolute;\r\n  inset: 0;\r\n  background: linear-gradient(90deg, var(--ls-cyan), var(--ls-lime));\r\n  box-shadow: 0 0 14px color-mix(in srgb, var(--ls-lime) 50%, transparent);\r\n  transform-origin: left;\r\n  animation: ls-boot-fill 2s cubic-bezier(0.22, 0.8, 0.25, 1) 250ms both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-status {\r\n  position: relative;\r\n  width: min(360px, 62vw);\r\n  height: 14px;\r\n  margin-top: 9px;\r\n  color: var(--ls-dim);\r\n  font: 600 10.5px/14px Consolas, \"Microsoft YaHei UI\", monospace;\r\n  letter-spacing: 0.16em;\r\n  text-align: left;\r\n  text-transform: uppercase;\r\n  animation: ls-boot-rise 480ms ease 260ms both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-step {\r\n  position: absolute;\r\n  top: 0;\r\n  left: 0;\r\n  opacity: 0;\r\n  animation: ls-boot-step 700ms ease both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-step-1 {\r\n  animation-delay: 300ms;}\r\nhtml[data-dsh-lime-signal] .ls-boot-step-2 {\r\n  animation-delay: 1000ms;}\r\nhtml[data-dsh-lime-signal] .ls-boot-step-3 {\r\n  animation-delay: 1700ms;\r\n  animation-duration: 400ms;}\r\nhtml[data-dsh-lime-signal] .ls-boot-status-live {\r\n  position: absolute;\r\n  top: 0;\r\n  right: 0;\r\n  color: var(--ls-lime-ink);\r\n  opacity: 0;\r\n  animation: ls-boot-live-in 300ms ease 2200ms both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-status-live::after {\r\n  content: \"\";\r\n  display: inline-block;\r\n  width: 5px;\r\n  height: 5px;\r\n  margin-left: 6px;\r\n  border-radius: 50%;\r\n  background: var(--ls-lime-ink);\r\n  box-shadow: 0 0 7px color-mix(in srgb, var(--ls-lime-ink) 65%, transparent);\r\n  vertical-align: 1px;}\r\nhtml[data-dsh-lime-signal] .ls-boot-footer {\r\n  position: absolute;\r\n  right: 30px;\r\n  bottom: 23px;\r\n  left: 30px;\r\n  z-index: 2;\r\n  display: flex;\r\n  justify-content: space-between;\r\n  color: var(--ls-dim);\r\n  font: 600 10.5px/1 Consolas, \"Microsoft YaHei UI\", monospace;\r\n  letter-spacing: 0.15em;\r\n  text-transform: uppercase;\r\n  animation: ls-boot-rise 500ms ease 300ms both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-footer span:last-child {\r\n  color: var(--ls-cyan);}\r\nhtml[data-dsh-lime-signal] .ls-boot-log {\r\n  position: absolute;\r\n  z-index: 2;\r\n  bottom: 55px;\r\n  left: 30px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n  color: var(--ls-dim);\r\n  font: 600 10.5px/1.4 Consolas, \"Microsoft YaHei UI\", monospace;\r\n  letter-spacing: 0.13em;\r\n  text-transform: uppercase;\r\n  pointer-events: none;}\r\nhtml[data-dsh-lime-signal] .ls-boot-log span {\r\n  opacity: 0;\r\n  animation: ls-boot-rise 420ms ease both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-log span:nth-child(1) { animation-delay: 620ms;}\r\nhtml[data-dsh-lime-signal] .ls-boot-log span:nth-child(2) { animation-delay: 960ms;}\r\nhtml[data-dsh-lime-signal] .ls-boot-log span:nth-child(3) { animation-delay: 1380ms;}\r\nhtml[data-dsh-lime-signal] .ls-boot-log i {\r\n  margin-right: 8px;\r\n  color: var(--ls-cyan);\r\n  font-style: normal;}\r\nhtml[data-dsh-lime-signal] .ls-boot-log b {\r\n  color: var(--ls-lime-ink);\r\n  font-weight: 600;}\r\nhtml[data-dsh-lime-signal] .ls-boot-flash {\r\n  position: absolute;\r\n  inset: 0;\r\n  pointer-events: none;\r\n  background: var(--ls-lime);\r\n  opacity: 0;\r\n  animation: ls-boot-flash 520ms ease 2.18s both;}\r\n@keyframes ls-boot-screen-in {\r\n  from { opacity: 0; }\r\n  to { opacity: 1; }}\r\n@keyframes ls-boot-grid-in {\r\n  from { opacity: 0; transform: scale(1.035); }\r\n  to { opacity: 0.6; transform: scale(1); }}\r\n@keyframes ls-boot-ring-in {\r\n  from { opacity: 0; transform: translate(-50%, -50%) scale(0.72); }\r\n  to { opacity: 0.62; transform: translate(-50%, -50%) scale(1); }}\r\n@keyframes ls-boot-spin {\r\n  to { transform: rotate(360deg); }}\r\n@keyframes ls-boot-pulse {\r\n  0% { opacity: 0; transform: scale(0.44); }\r\n  16% { opacity: 0.62; }\r\n  100% { opacity: 0; transform: scale(1.42); }}\r\n@keyframes ls-boot-twinkle {\r\n  0%, 100% { opacity: 0; transform: scale(0.4); }\r\n  42% { opacity: 0.9; transform: scale(1.35); }}\r\n@keyframes ls-boot-scan {\r\n  0% { opacity: 0; transform: translateY(0); }\r\n  10% { opacity: 1; }\r\n  100% { opacity: 0; transform: translateY(130vh); }}\r\n@keyframes ls-boot-beam {\r\n  0% { opacity: 0; transform: translateX(-65%) skewX(-9deg); }\r\n  15% { opacity: 0.9; }\r\n  100% { opacity: 0; transform: translateX(65%) skewX(-9deg); }}\r\n@keyframes ls-boot-star {\r\n  0% { opacity: 0; transform: scale(0.2) rotate(-135deg); }\r\n  55% { opacity: 1; }\r\n  100% { opacity: 1; transform: scale(1) rotate(0); }}\r\n@keyframes ls-boot-rise {\r\n  from { opacity: 0; transform: translateY(9px); }\r\n  to { opacity: 1; transform: translateY(0); }}\r\n@keyframes ls-boot-word-in {\r\n  from { opacity: 0; transform: translateY(24px) scaleX(0.84); }\r\n  to { opacity: 1; transform: translateY(0) scaleX(1); }}\r\n@keyframes ls-boot-fill {\r\n  from { transform: scaleX(0); }\r\n  to { transform: scaleX(1); }}\r\n@keyframes ls-boot-step {\r\n  0% { opacity: 0; transform: translateY(4px); }\r\n  12%, 80% { opacity: 1; transform: translateY(0); }\r\n  100% { opacity: 0; transform: translateY(-4px); }}\r\n@keyframes ls-boot-live-in {\r\n  from { opacity: 0; transform: translateX(6px); }\r\n  to { opacity: 1; transform: translateX(0); }}\r\n@keyframes ls-boot-flash {\r\n  0%, 100% { opacity: 0; }\r\n  28% { opacity: 0.12; }}\r\n@media (prefers-reduced-motion: reduce) {html[data-dsh-lime-signal] .ls-boot-screen {\r\n    display: none !important;}\r\n.ls-effort-range:hover::-webkit-slider-thumb,\r\n  .ls-effort-range:active::-webkit-slider-thumb {\r\n    transform: none !important;}\r\n.ls-effort,\r\n  .ls-effort *,\r\n  .ls-effort *::before,\r\n  .ls-effort *::after {\r\n    transition: none !important;}\r\n.ls-effort-orb,\r\n  .ls-effort-value,\r\n  .ls-effort[data-tone=\"max\"] .ls-effort-label svg,\r\n  .ls-effort[data-tone=\"max\"] .ls-effort-pips i.is-on,\r\n  .ls-effort[data-pending] .ls-effort-value,\r\n  .ls-effort[data-pending] .ls-effort-track::after,\r\n  .ls-effort-bolt,\r\n  .ls-effort-blast,\r\n  .ls-effort-burst,\r\n  .ls-effort-burst::before,\r\n  .ls-effort-burst::after,\r\n  .ls-effort-burst i {\r\n    animation: none !important;}\r\n.ls-effort-burst {\r\n    display: none;}\r\n.ls-effort-bolt,\r\n  .ls-effort-blast {\r\n    display: none;}\r\n.ls-effort-orb {\r\n    opacity: 0.55;}\r\n.ls-effort[data-pending] .ls-effort-track::after {\r\n    display: none;}}\r\nhtml[data-dsh-lime-signal] .ls-boot-screen {\r\n  clip-path: none;\r\n  transition: opacity 900ms cubic-bezier(0.22, 0.8, 0.25, 1);\r\n  will-change: opacity;\r\n  animation: ls-boot-screen-in 380ms cubic-bezier(0.16, 1, 0.3, 1) both;}\r\nhtml[data-dsh-lime-signal] .ls-boot-screen.is-out {\r\n  clip-path: none;\r\n  opacity: 0;}\r\nhtml[data-dsh-lime-signal] .ls-boot-brand {\r\n  display: block;\r\n  flex: none;\r\n  margin: 0 0 17px;\r\n  color: var(--ls-text);\r\n  transform-origin: center center;\r\n  scale: 1.34;\r\n  will-change: transform;}\r\nhtml[data-dsh-lime-signal] .ls-boot-brand .wtg9ga_brandIdentity {\r\n  display: flex;\r\n  align-items: center;\r\n  width: max-content;}\r\nhtml[data-dsh-lime-signal] .ls-boot-brand-fallback {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  color: var(--ls-text);}\r\nhtml[data-dsh-lime-signal] .ls-boot-brand-fallback svg {\r\n  width: 50px;\r\n  height: auto;\r\n  color: var(--ls-lime);}\r\nhtml[data-dsh-lime-signal] .ls-boot-brand-fallback span {\r\n  font-family: \"Bahnschrift\", \"Microsoft YaHei UI\", sans-serif;\r\n  font-size: 29px;\r\n  font-weight: 600;\r\n  line-height: 1;}\r\nhtml[data-dsh-lime-signal] .ls-boot-brand-fallback b {\r\n  padding: 3px 5px 2px;\r\n  border: 1px solid var(--ls-cyan);\r\n  color: var(--ls-cyan);\r\n  font: 600 10px/1 Consolas, monospace;\r\n  letter-spacing: 0.12em;}\r\n@media (forced-colors: active) {html[data-dsh-lime-signal] .ls-effort {\r\n    border-color: CanvasText !important;\r\n    background: Canvas !important;\r\n    background-image: none !important;\r\n    color: CanvasText !important;\r\n    box-shadow: none !important;\r\n    text-shadow: none !important;\r\n    backdrop-filter: none !important;}\r\nhtml[data-dsh-lime-signal] .ls-theme-option {\r\n    border: 1px solid ButtonText !important;\r\n    background: ButtonFace !important;\r\n    color: ButtonText !important;\r\n    box-shadow: none !important;}\r\nhtml[data-dsh-lime-signal] .ls-theme-option.is-on {\r\n    border-color: Highlight !important;\r\n    background: Highlight !important;\r\n    color: HighlightText !important;}\r\nhtml[data-dsh-lime-signal] .ls-theme-option.is-on b,\r\n  html[data-dsh-lime-signal] .ls-theme-option.is-on .ls-theme-option-dot,\r\n  html[data-dsh-lime-signal] .ls-theme-option-dot {\r\n    color: inherit !important;\r\n    background: currentColor !important;\r\n    box-shadow: none !important;\r\n    opacity: 1;}\r\nhtml[data-dsh-lime-signal] .ls-effort-orb {\r\n    display: none !important;}\r\nhtml[data-dsh-lime-signal] .ls-effort-track {\r\n    border: 1px solid CanvasText;\r\n    background: Canvas !important;\r\n    box-shadow: none !important;}\r\nhtml[data-dsh-lime-signal] .ls-effort-fill,\r\n  html[data-dsh-lime-signal] .ls-effort-pips i.is-on {\r\n    background: Highlight !important;\r\n    box-shadow: none !important;}\r\nhtml[data-dsh-lime-signal] .ls-effort-label,\r\n  html[data-dsh-lime-signal] .ls-effort-value,\r\n  html[data-dsh-lime-signal] .ls-effort-ticks > span.is-active,\r\n  html[data-dsh-lime-signal] .ls-effort-error {\r\n    color: CanvasText !important;\r\n    text-shadow: none !important;}\r\nhtml[data-dsh-lime-signal] .ls-effort-range::-webkit-slider-thumb {\r\n    border-color: CanvasText !important;\r\n    background: Highlight !important;\r\n    box-shadow: none !important;}}\r\n";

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
