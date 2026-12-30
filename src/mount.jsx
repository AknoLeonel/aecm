import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/montserrat/wght.css';
import '@fontsource-variable/open-sans/wght.css';
import './index.css';

export function mount(Pagina) {
  const root = document.getElementById('root');
  const app = (
    <StrictMode>
      <Pagina />
    </StrictMode>
  );
  // No build o HTML já vem pronto; no `npm run dev` a página nasce no navegador.
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
