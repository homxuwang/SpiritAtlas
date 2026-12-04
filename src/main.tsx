import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

/**
 * Chrome 61 CSS compatibility behavioral check for Flexbox gap (css-compatibility.md §4).
 */
function detectFlexGapSupport(): void {
  try {
    const flex = document.createElement('div');
    flex.style.position = 'absolute';
    flex.style.visibility = 'hidden';
    flex.style.display = 'flex';
    flex.style.flexDirection = 'column';
    flex.style.rowGap = '1px';
    flex.appendChild(document.createElement('div'));
    flex.appendChild(document.createElement('div'));
    document.body.appendChild(flex);
    const supported = flex.scrollHeight === 1;
    if (flex.parentNode) flex.parentNode.removeChild(flex);
    if (supported) {
      document.documentElement.classList.add('supports-flex-gap');
    }
  } catch {
    // Keep Chrome 61 margin baseline
  }
}

detectFlexGapSupport();

/**
 * Calibrates top clearance using Xiaohongshu getWindowInfo (status bar + native capsule).
 * Falls back cleanly to CSS --xhs-safe-top (96px on mobile) when unavailable.
 */
function calibrateXhsTopSafeArea(): void {
  try {
    const xhs = window.xhs as
      | {
          miniTool?: {
            getWindowInfo?: () => Promise<{
              statusBarHeight?: number;
              safeArea?: { top?: number };
              capsuleButtonBoundingClientRect?: { bottom?: number };
              menuButtonBoundingClientRect?: { bottom?: number };
            }>;
          };
        }
      | undefined;

    const getWindowInfo = xhs?.miniTool?.getWindowInfo;
    if (typeof getWindowInfo !== 'function') return;

    void getWindowInfo()
      .then((info) => {
        if (!info) return;
        const capsuleBottom =
          info.capsuleButtonBoundingClientRect?.bottom ??
          info.menuButtonBoundingClientRect?.bottom ??
          0;
        const statusTop = Math.max(info.statusBarHeight ?? 0, info.safeArea?.top ?? 0);
        const targetTop = Math.max(96, Math.ceil(capsuleBottom > 0 ? capsuleBottom + 14 : statusTop + 54));
        document.documentElement.style.setProperty('--xhs-safe-top', `${targetTop}px`);
      })
      .catch(() => {});
  } catch {
    // Keep CSS baseline
  }
}

calibrateXhsTopSafeArea();

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
