import { useState } from 'react';
import { Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import ContactForm from './ContactForm.jsx';
import { FULL_ADDRESS, INSTITUTION, MAPS_QUERY, whatsappLink } from '../data/institution.js';

const CANAIS = [
  { icone: MessageCircle, titulo: 'WhatsApp', valor: INSTITUTION.phone, href: whatsappLink(), externo: true },
  { icone: Phone, titulo: 'Telefone', valor: INSTITUTION.phone, href: INSTITUTION.phoneHref },
  ...INSTITUTION.emails.map((email) => ({ icone: Mail, titulo: 'E-mail', valor: email, href: `mailto:${email}` })),
];

export default function Contact() {
  // O mapa só carrega quando a pessoa pede: economiza dados móveis e evita cookies de terceiros.
  const [mapa, setMapa] = useState(false);

  return (
    <section id="contato" aria-labelledby="contato-titulo" className="secao bg-suave">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div data-reveal>
          <h2 id="contato-titulo" className="h-section">
            Fale com a AECM
          </h2>
          <p className="mt-4 max-w-[62ch] text-mut">Dúvidas sobre projetos, parcerias ou voluntariado? Chame a gente.</p>

          <address className="mt-8 not-italic">
            <ul className="border-b border-linha">
              {CANAIS.map(({ icone: Icone, titulo, valor, href, externo }) => (
                <li key={titulo + valor} className="border-t border-linha">
                  <a
                    href={href}
                    {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="flex items-center gap-4 py-3 transition-colors hover:text-link"
                  >
                    <Icone className="h-6 w-6 shrink-0 text-link" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="rotulo block">{titulo}</span>
                      <span className="block break-words font-semibold">{valor}</span>
                    </span>
                    {externo && <span className="sr-only">(abre em nova aba)</span>}
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-4 border-t border-linha py-3">
                <MapPin className="mt-1 h-6 w-6 shrink-0 text-link" aria-hidden="true" />
                <div>
                  <span className="rotulo block">Sede</span>
                  <span className="block font-semibold">{FULL_ADDRESS}</span>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex min-h-[44px] items-center gap-2"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    Como chegar
                    <span className="sr-only">(Google Maps, abre em nova aba)</span>
                  </a>
                </div>
              </li>
            </ul>
            {mapa ? (
              <iframe
                title={`Mapa da sede da AECM no ${INSTITUTION.district}`}
                src={`https://www.google.com/maps?q=${MAPS_QUERY}&output=embed`}
                className="mt-6 h-72 w-full rounded-lg border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <button type="button" onClick={() => setMapa(true)} className="btn-ghost mt-6 w-full sm:w-auto">
                <MapPin className="h-5 w-5" aria-hidden="true" />
                Mostrar mapa aqui
              </button>
            )}
          </address>
        </div>

        <div data-reveal className="self-start rounded-2xl bg-fundo p-6 sm:p-8">
          <h3 className="text-2xl">Envie uma mensagem</h3>
          <p className="mb-6 mt-1 text-mut">Respondemos em até 2 dias úteis.</p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
