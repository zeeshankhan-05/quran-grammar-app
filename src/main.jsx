import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

/**
 * Global styles — applied via a style element injected into the head.
 * Covers:
 * - CSS custom properties (design tokens)
 * - Base resets
 * - Custom scrollbar styling
 * - Animation keyframes for Layer 5
 */
const globalCSS = `
  :root {
    --parchment: #F5EDD6;
    --parchment-light: #FDFAF0;
    --ink: #1A1208;
    --gold: #C9A84C;
    --gold-light: rgba(201,168,76,0.15);
    --verb-green: #2D6A4F;
    --noun-blue: #1B4F72;
    --particle-amber: #D4860B;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body, #root {
    height: 100%;
    width: 100%;
    overflow: hidden;
  }

  body {
    font-family: 'EB Garamond', serif;
    background: var(--parchment);
    color: var(--ink);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  button {
    font-family: inherit;
  }

  /* Custom scrollbar */
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  ::-webkit-scrollbar-track {
    background: #efe4c4;
  }

  ::-webkit-scrollbar-thumb {
    background: #C9A84C;
    border-radius: 3px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #b8933e;
  }

  /* Firefox scrollbar */
  * {
    scrollbar-width: thin;
    scrollbar-color: #C9A84C #efe4c4;
  }

  /* Layer 5 animations */
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes slideUp {
    from { transform: translateY(100%); }
    to { transform: translateY(0); }
  }

  /* Selection styling */
  ::selection {
    background: rgba(201,168,76,0.3);
    color: var(--ink);
  }
`;

// Inject global styles
const styleEl = document.createElement('style');
styleEl.textContent = globalCSS;
document.head.appendChild(styleEl);

// Mount the app
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
