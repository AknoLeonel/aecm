import { useEffect, useRef, useState } from 'react';
import { SECOES } from '../../data/mundo-azul.js';

// Índice fixo no topo que acompanha a leitura.
export default function NavSecoes() {
  const [atual, setAtual] = useState(null);
  const listaRef = useRef(null);

  useEffect(() => {
    // A seção atual é a que cruza a linha a 30% do topo da tela.
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const { isIntersecting, target } of entradas) {
          if (isIntersecting) setAtual(target.id);
          else setAtual((a) => (a === target.id ? null : a));
        }
      },
      { rootMargin: '-30% 0px -70% 0px' },
    );
    SECOES.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observador.observe(el);
    });
    return () => observador.disconnect();
  }, []);

  // No celular, mantém o item atual visível dentro da fileira.
  useEffect(() => {
    const lista = listaRef.current;
    const ativo = lista.querySelector('[aria-current]');
    if (ativo) lista.scrollTo({ left: ativo.offsetLeft - 20 });
  }, [atual]);

  return (
    <nav aria-label="Seções da transparência" className="nao-imprime sticky top-0 z-30 border-b border-linha bg-fundo">
      <ul ref={listaRef} className="container-page relative flex gap-6 overflow-x-auto [scrollbar-width:none]">
        {SECOES.map((s) => (
          <li key={s.id} className="shrink-0">
            <a
              href={`#${s.id}`}
              aria-current={atual === s.id ? 'true' : undefined}
              className="flex min-h-[52px] items-center border-b-4 border-transparent pt-1 font-semibold text-mut transition-colors hover:text-link aria-[current]:border-laranja aria-[current]:text-ink"
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
