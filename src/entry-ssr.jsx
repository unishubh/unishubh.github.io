import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { SEO_ROUTES } from './seo/seoConfig.js';
import { buildStructuredDataGraph } from './seo/structuredData.js';

export function getPrerenderRoutes() {
  return SEO_ROUTES;
}

export function renderRoute(tabId) {
  const html = renderToString(<App initialTab={tabId} />);
  const jsonLd = buildStructuredDataGraph(tabId);
  return { html, jsonLd };
}
