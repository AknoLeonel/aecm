import Secao from './Secao.jsx';
import Valor from './Valor.jsx';
import { DIAS_DE_AULA, METAS, PENDENTES, TURMAS } from '../../data/mundo-azul.js';

const MAIOR_MES = Math.max(...DIAS_DE_AULA.map((m) => m.dias));

export default function Metas() {
  return (
    <Secao id="metas" titulo="O que o plano prevê entregar">
      <dl data-reveal className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {METAS.map((m) => (
          <div key={m.texto} className="flex flex-col-reverse justify-end">
            <dt>{m.texto}</dt>
            <dd className="font-display text-5xl font-bold text-link sm:text-6xl">{m.valor}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div data-reveal>
          <h3 className="text-xl">Turmas</h3>
          <ul className="mt-4 border-b border-linha">
            {TURMAS.map((t) => (
              <li key={t.nome} className="flex items-baseline justify-between gap-4 border-t border-linha py-3">
                <span>
                  <strong>Turma {t.nome}</strong>, {t.modalidade.toLowerCase()}
                </span>
                <span className="num">{t.alunos} alunos</span>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal>
          <h3 className="text-xl">Dias de aula</h3>
          <p className="mt-2 text-mut">Às terças, sábados e domingos.</p>
          <ul className="mt-4 space-y-3">
            {DIAS_DE_AULA.map((m) => (
              <li key={m.mes} className="grid grid-cols-[4.5rem_1fr_4rem] items-center gap-3">
                <span className="font-semibold">{m.mes}</span>
                <span className="block h-6">
                  <span className="barra block h-full bg-turquesa" style={{ width: `${(m.dias / MAIOR_MES) * 100}%` }} />
                </span>
                <span className="num text-right">{m.dias} dias</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div data-reveal className="mt-12 border-t border-linha pt-6">
        <h3 className="text-xl">Resultados alcançados</h3>
        <p className="mt-2">
          {PENDENTES.resultados.rotulo}: <Valor>{PENDENTES.resultados.valor}</Valor>
        </p>
      </div>
    </Secao>
  );
}
