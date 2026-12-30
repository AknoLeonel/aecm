import { ArrowUpRight } from 'lucide-react';
import ArteArea from './ArteArea.jsx';
import { PILLARS, whatsappLink } from '../data/institution.js';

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

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
          {PILLARS.map((area) => (
            <li key={area.id} data-reveal className="flex">
              <a
                href={whatsappLink(`Olá! Quero participar da área "${area.title}" da AECM.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full flex-col overflow-hidden rounded-2xl bg-fundo"
              >
                <div className="overflow-hidden">
                  <ArteArea
                    id={area.id}
                    className="block aspect-[16/9] w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="text-2xl">{area.title}</h3>
                  <p className="mt-3 flex-1">{area.description}</p>
                  <div className="mt-6 flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 font-semibold text-link">
                      Quero participar
                      <ArrowUpRight
                        className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                      <span className="sr-only">(WhatsApp, abre em nova aba)</span>
                    </span>
                    <span className="text-sm text-mut">CNAE {area.cnae}</span>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
