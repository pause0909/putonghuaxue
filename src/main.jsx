import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/base.css';
import './styles/overrides.css';
import './components/dawnui/dawnui.css';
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
