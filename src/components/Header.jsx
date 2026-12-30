import { useEffect, useRef, useState } from 'react';
import { HandHeart, Menu, Moon, Sun, X } from 'lucide-react';
import Logo from './Logo.jsx';
import { useNavLinks } from '../hooks/useAgenda.js';

export default function Header({ onToggleTheme, onOpenJoin, fixo = true, atual }) {
  const links = useNavLinks();
  const [aberto, setAberto] = useState(false);
  const botaoRef = useRef(null);

  // Fecha o menu com Esc ou ao passar para o layout de computador.
  useEffect(() => {
    if (!aberto) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setAberto(false);
      botaoRef.current?.focus();
    };
    const media = window.matchMedia('(min-width: 1024px)');
    const onResize = (e) => e.matches && setAberto(false);
    document.addEventListener('keydown', onKey);
    media.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      media.removeEventListener('change', onResize);
    };
  }, [aberto]);

  const fechar = () => setAberto(false);
  const corrente = (href) => (href === atual ? 'page' : undefined);

  return (
    <header className={`nao-imprime z-40 border-b border-linha bg-fundo ${fixo ? 'sticky top-0' : 'relative'}`}>
      <div className="container-page flex items-center justify-between gap-4">
        <a href="/" className="-ml-3" aria-label="AECM, página inicial">
          <Logo className="h-14 lg:h-[72px]" />
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={corrente(link.href)}
                  className="inline-flex min-h-[44px] items-center rounded-lg px-3 font-semibold transition-colors hover:bg-link/10 hover:text-link aria-[current]:text-link"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="grid h-12 w-12 place-items-center rounded-lg transition-colors hover:bg-link/10 hover:text-link"
            aria-label="Alternar entre tema claro e escuro"
          >
            <Moon className="h-5 w-5 dark:hidden" aria-hidden="true" />
            <Sun className="hidden h-5 w-5 dark:block" aria-hidden="true" />
          </button>

          <span className="hidden lg:block">
            <button type="button" onClick={onOpenJoin} className="btn-primary">
              <HandHeart className="h-5 w-5" aria-hidden="true" />
              Seja voluntário
            </button>
          </span>

          <button
            ref={botaoRef}
            type="button"
            onClick={() => setAberto((v) => !v)}
            className="grid h-12 w-12 place-items-center rounded-lg border border-linha lg:hidden"
            aria-expanded={aberto}
            aria-controls="menu-celular"
            aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
          >
            {aberto ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="menu-celular" className="dobra absolute inset-x-0 top-full bg-fundo lg:hidden" data-aberto={aberto} inert={!aberto}>
        <nav aria-label="Navegação principal (celular)" className="max-h-[calc(100dvh-5.5rem)] !overflow-y-auto">
          <ul className="container-page border-b border-linha pb-6">
            {links.map((link) => (
              <li key={link.href} className="border-t border-linha">
                <a
                  href={link.href}
                  onClick={fechar}
                  aria-current={corrente(link.href)}
                  className="block py-3.5 font-display text-xl font-bold aria-[current]:text-link"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <button
                type="button"
                onClick={() => {
                  fechar();
                  onOpenJoin();
                }}
                className="btn-primary w-full"
              >
                <HandHeart className="h-5 w-5" aria-hidden="true" />
                Seja voluntário ou apoie
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
