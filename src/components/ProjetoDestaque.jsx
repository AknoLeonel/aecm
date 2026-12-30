import { ArrowRight } from 'lucide-react';
import { CATEGORIAS, METAS, OBJETO, REPASSE } from '../data/mundo-azul.js';
import { porcento, reais } from '../lib/format.js';

export default function ProjetoDestaque() {
  return (
    <section id="projeto" aria-labelledby="projeto-titulo" className="secao bg-suave">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div data-reveal>
          <h2 id="projeto-titulo" className="h-section">
            Mundo Azul: karatê e capoeira para crianças com autismo
          </h2>
          <p className="mt-6 max-w-[62ch] text-lg">{OBJETO}</p>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6">
            {METAS.map((m) => (
              <div key={m.texto} className="flex flex-col-reverse justify-end">
                <dt className="text-mut">{m.texto}</dt>
                <dd className="font-display text-4xl font-bold text-link sm:text-5xl">{m.valor}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-mut">Metas previstas no plano de trabalho do projeto.</p>
        </div>

        <div data-reveal className="self-center">
          <h3 className="text-xl">Para onde vai o recurso público</h3>
          <p className="mt-2 font-display text-4xl font-bold sm:text-5xl">{reais(REPASSE)}</p>
          <ul className="mt-8 space-y-5">
            {CATEGORIAS.map((c) => (
              <li key={c.id}>
                <p className="flex items-baseline justify-between gap-4">
                  <span className="font-semibold">{c.nome}</span>
                  <span className="num">{porcento(c.total, REPASSE)}</span>
                </p>
                <div className="mt-2 h-3 trilho" aria-hidden="true">
                  <div className="barra h-full" style={{ width: `${(c.total / REPASSE) * 100}%`, background: c.cor }} />
                </div>
              </li>
            ))}
          </ul>
          <a href="/mundo-azul/" className="btn-primary mt-9 w-full sm:w-auto">
            Ver item por item e notas fiscais
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
