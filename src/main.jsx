import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/base.css';
import './styles/overrides.css';
import './components/dawnui/dawnui.css';
import './components/tools/tools.css';
import './components/splash.css';
import './styles/concept-card.css';
import './styles/mobile-fixes.css';
import './styles/theme-claude.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
