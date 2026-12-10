import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/cormorant-garamond/wght.css';
import '@fontsource-variable/cormorant-garamond/wght-italic.css';
import '@fontsource/gfs-didot/latin-400.css';
import '@fontsource/marcellus/400.css';
import '@fontsource-variable/jost/wght.css';
import './styles/tokens.css';
import './styles/main.css';
import App from './App';

// A refresh always starts at the home page (and replays the logo opening), not where you left off.
// Links to a section, such as /#gallery, still work when they are first opened.
history.scrollRestoration = 'manual';
const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
if (navigation?.type === 'reload') {
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  window.scrollTo(0, 0);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
