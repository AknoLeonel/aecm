import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import Faixas from './Faixas.jsx';
import Logo from './Logo.jsx';
import { useToday } from '../hooks/useToday.js';
import { useNavLinks } from '../hooks/useAgenda.js';
import { FULL_ADDRESS, INSTITUTION, MAPS_QUERY, whatsappLink } from '../data/institution.js';

const CONTATOS = [
  { icone: MapPin, texto: FULL_ADDRESS, href: `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`, externo: true },
  { icone: Phone, texto: INSTITUTION.phone, href: INSTITUTION.phoneHref },
  ...INSTITUTION.emails.map((email) => ({ icone: Mail, texto: email, href: `mailto:${email}` })),
];

// Como no papel timbrado: a logomarca em um bloco branco, que vai até a borda da tela, ao lado do petróleo.
export default function Footer({ conferido }) {
  const links = useNavLinks();
  const ano = useToday().slice(0, 4);
  return (
    <footer>
      <div className="tema-claro">
        <Faixas />
      </div>
      <div className="lg:grid lg:grid-cols-[minmax(20rem,34%)_1fr]">
        <div className="tema-claro flex items-center gap-6 bg-white px-5 py-8 text-ink sm:px-8 lg:flex-col lg:justify-center lg:gap-8 lg:py-16 lg:text-center">
          <Logo className="h-28 sm:h-36 lg:h-[190px]" />
          <div>
            <p className="font-display text-lg font-bold leading-snug lg:max-w-[16rem] lg:text-xl">{INSTITUTION.fullName}</p>
            <p className="mt-2 text-sm text-mut">CNPJ {INSTITUTION.cnpj}</p>
            <p className="text-sm text-mut">Presidente: {INSTITUTION.president}</p>
          </div>
        </div>

        <div className="sobre-petroleo flex flex-col bg-petroleo text-white">
          <div className="px-5 pb-12 pt-12 sm:px-8 lg:px-16 lg:pb-14 lg:pt-16">
            <h2 className="max-w-[18ch] text-3xl leading-[1.1] sm:text-[2.5rem]">Quer participar ou apoiar um projeto?</h2>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-claro">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Chamar no WhatsApp
                <span className="sr-only">(abre em nova aba)</span>
              </a>
              <a href="/mundo-azul/" className="btn-contorno">
                Ver as contas do Mundo Azul
              </a>
            </div>
          </div>

          <div className="grid gap-8 border-t border-white/20 px-5 py-10 sm:px-8 lg:px-16 xl:grid-cols-[1fr_1.3fr]">
            <nav aria-label="Rodapé">
              <ul className="grid grid-cols-2 gap-x-8">
                {links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="inline-flex min-h-[44px] items-center font-semibold underline-offset-4 hover:underline">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <address className="not-italic">
              <ul>
                {CONTATOS.map(({ icone: Icone, texto, href, externo }) => (
                  <li key={href}>
                    <a
                      href={href}
                      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="flex min-h-[44px] items-center gap-3 py-1.5 underline-offset-4 hover:underline"
                    >
                      <Icone className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span className="min-w-0 break-words">{texto}</span>
                      {externo && <span className="sr-only">(Google Maps, abre em nova aba)</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </address>
          </div>

          <div className="mt-auto flex flex-col justify-between gap-2 bg-petroleo-escuro px-5 py-4 text-sm sm:flex-row sm:items-center sm:px-8 lg:px-16">
            <p>{conferido ?? `© ${ano} ${INSTITUTION.fullName}`}</p>
            <a href="#conteudo" className="inline-flex min-h-[44px] shrink-0 items-center gap-2 font-semibold underline-offset-4 hover:underline">
              Voltar ao topo
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
