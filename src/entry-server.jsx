import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Used only at build time by scripts/prerender.js to bake each page into its HTML file.
export const render = (page = 'home') => renderToString(<App page={page} />);
