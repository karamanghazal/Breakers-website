import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import '@fontsource/bebas-neue/latin-400.css';
import '@fontsource/figtree/latin-400.css';
import '@fontsource/figtree/latin-600.css';
import '@fontsource/alexandria/arabic-400.css';
import '@fontsource/alexandria/arabic-700.css';
import '@fontsource/alexandria/latin-400.css';
import './styles/main.css';
import App from './App.jsx';
import { LanguageProvider } from './i18n.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <HashRouter><App /></HashRouter>
    </LanguageProvider>
  </React.StrictMode>,
);
