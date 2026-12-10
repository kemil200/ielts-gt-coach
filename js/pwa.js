// Installed-app behaviour: when launched from the home screen (standalone PWA), the screen is
// "frozen" like a native app — no pinch zoom, no double-tap zoom, no ctrl+wheel / ctrl+± zoom on
// desktop, no iOS auto-zoom on form fields. In a normal browser tab, zoom stays available.
const MODES = ['standalone', 'fullscreen', 'minimal-ui'];

export const isStandalone = () =>
  MODES.some(m => window.matchMedia(`(display-mode: ${m})`).matches) || window.navigator.standalone === true;

let locked = false;

export function lockZoom() {
  if (locked) return;
  locked = true;
  document.documentElement.classList.add('pwa');

  const vp = document.querySelector('meta[name="viewport"]');
  if (vp) vp.setAttribute('content', 'width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover');

  const block = e => e.preventDefault();
  // iOS Safari pinch gestures
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(t => document.addEventListener(t, block, { passive: false }));
  // Any multi-finger move is a pinch
  document.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  // Desktop installed app: ctrl/⌘ + wheel or trackpad pinch, and ctrl/⌘ + + - 0
  document.addEventListener('wheel', e => { if (e.ctrlKey || e.metaKey) e.preventDefault(); }, { passive: false });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && ['+', '-', '=', '0', 'Add', 'Subtract'].includes(e.key)) e.preventDefault();
  });
}

export function initPwaMode() {
  if (isStandalone()) lockZoom();
  // The page can switch into app mode (e.g. right after "Install" on desktop)
  MODES.forEach(m => window.matchMedia(`(display-mode: ${m})`).addEventListener?.('change', e => e.matches && lockZoom()));
}
