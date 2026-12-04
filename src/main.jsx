import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

const renderApp = () => {
  const rootElement = document.getElementById('root');
  if (!rootElement) return;

  const app = (
    <React.StrictMode>
      <App page={rootElement.dataset.page || 'home'} />
    </React.StrictMode>
  );

  // The hosted build ships prerendered markup: attach to it instead of redrawing.
  if (rootElement.hasChildNodes()) {
    ReactDOM.hydrateRoot(rootElement, app);
  } else {
    ReactDOM.createRoot(rootElement).render(app);
  }
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderApp);
} else {
  renderApp();
}
