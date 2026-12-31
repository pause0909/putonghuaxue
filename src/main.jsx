import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './components/lucian/lucian-tokens.css';
import './styles/base.css';
import './styles/overrides.css';
import './components/lucian/lucian-core.css';
import './components/tools/calc-fab.css';
import './components/symbols/sym-trigger.css';
import './styles/mobile-fixes.css';
import './styles/theme-claude.css';
import './styles/adaptive-scale.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
