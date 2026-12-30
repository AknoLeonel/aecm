import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import Home from './pages/Home.jsx';
import MundoAzul from './pages/MundoAzul.jsx';

const PAGINAS = { home: Home, 'mundo-azul': MundoAzul };

export function render(pagina) {
  const Pagina = PAGINAS[pagina];
  return renderToString(
    <StrictMode>
      <Pagina />
    </StrictMode>,
  );
}
