import { ArrowUpRight } from 'lucide-react';
import { PILLARS, whatsappLink } from '../data/institution.js';

const CORES = ['bg-turquesa', 'bg-laranja', 'bg-vermelho', 'bg-petroleo'];

export default function Areas() {
  return (
    <section id="areas" aria-labelledby="areas-titulo" className="secao bg-suave">
      <div className="container-page">
        <div data-reveal>
          <h2 id="areas-titulo" className="h-section">
            Quatro áreas de atuação
          </h2>
          <p className="mt-4 max-w-[62ch] text-mut">
            Cada área corresponde a uma atividade registrada no CNPJ da associação.
          </p>
        </div>

        <ul className="mt-10 border-b border-linha">
          {PILLARS.map((area, i) => (
            <li key={area.id} data-reveal className="relative border-t border-linha">
              <span aria-hidden="true" className={`barra absolute -top-[3px] left-0 h-[6px] w-20 ${CORES[i % CORES.length]}`} />
              <a
                href={whatsappLink(`Olá! Quero participar da área "${area.title}" da AECM.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-x-10 gap-y-2 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_auto] md:items-center"
              >
                <h3 className="text-xl transition-colors group-hover:text-link sm:text-2xl">
                  {area.title}
                  <span className="mt-1 block font-sans text-sm font-normal text-mut">CNAE {area.cnae}</span>
                </h3>
                <p>{area.description}</p>
                <span className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-link">
                  Quero participar
                  <ArrowUpRight
                    className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                  <span className="sr-only">(WhatsApp, abre em nova aba)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
