import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

if (import.meta.env.DEV) {
  (async () => {
    try {
      const axe = await import('@axe-core/react');
      const React = await import('react');
      const ReactDOM = await import('react-dom');
      axe.default(React.default, ReactDOM.default, 1000);
    } catch {
      // axe-core setup is non-critical
    }
  })();
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
