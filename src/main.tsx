import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import './styles/site.css';
import './styles/play.css';

const root = document.getElementById('root')!;
const app = <StrictMode><App pathname={window.location.pathname} /></StrictMode>;

// Built pages already contain their HTML. The dev server starts with an empty root.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

// Remembered so index.html can recognise a hard refresh.
navigator.serviceWorker?.ready.then(() => { sessionStorage.offlineReady = 'yes'; }).catch(() => {});
