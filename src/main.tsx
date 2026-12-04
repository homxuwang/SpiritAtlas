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

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
