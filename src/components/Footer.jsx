import { ArrowUp } from 'lucide-react';
import Faixas from './Faixas.jsx';
import Logo from './Logo.jsx';
import { useToday } from '../hooks/useToday.js';
import { useNavLinks } from '../hooks/useAgenda.js';
import { FULL_ADDRESS, INSTITUTION } from '../data/institution.js';

const link = 'inline-flex min-h-[44px] items-center underline-offset-4 hover:underline';

export default function Footer({ conferido }) {
  const links = useNavLinks();
  const ano = useToday().slice(0, 4);
  return (
    <footer>
      <Faixas />
      <div className="sobre-petroleo bg-petroleo text-white">
        <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.4fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo className="h-20" />
            <p className="mt-5 max-w-xs font-semibold">{INSTITUTION.fullName}</p>
            <p className="mt-1">CNPJ {INSTITUTION.cnpj}</p>
            <p>Presidente: {INSTITUTION.president}</p>
          </div>
          <nav aria-label="Rodapé">
            <h2 className="text-lg">Navegação</h2>
            <ul className="mt-2">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={link}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="text-lg">Contato</h2>
            <address className="mt-2 not-italic">
              <p className="py-2">{FULL_ADDRESS}</p>
              <a href={INSTITUTION.phoneHref} className={link}>
                {INSTITUTION.phone}
              </a>
              {INSTITUTION.emails.map((email) => (
                <a key={email} href={`mailto:${email}`} className={`${link} w-full break-all`}>
                  {email}
                </a>
              ))}
            </address>
          </div>
        </div>
        <div className="border-t border-white/25">
          <div className="container-page flex flex-col justify-between gap-2 py-5 text-sm sm:flex-row sm:items-center">
            <p>{conferido ?? `© ${ano} ${INSTITUTION.fullName}`}</p>
            <a href="#conteudo" className={`${link} gap-2 font-semibold`}>
              Voltar ao topo
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
