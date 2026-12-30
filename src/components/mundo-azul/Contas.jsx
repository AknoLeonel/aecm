import Secao from './Secao.jsx';
import Dados from './Dados.jsx';
import { useToday } from '../../hooks/useToday.js';
import { PENDENTES, PRAZOS } from '../../data/mundo-azul.js';
import { dataBR } from '../../lib/format.js';

export default function Contas() {
  const hoje = useToday();
  return (
    <Secao
      id="contas"
      suave
      titulo="Prestação de contas"
      texto="Prazos calculados pelo Decreto Distrital nº 37.843/2016, a partir do fim da vigência."
    >
      <ol data-reveal className="mt-10 grid gap-y-8 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
        {PRAZOS.map((p) => (
          <li key={p.data}>
            {/* Faixa cheia: a data já passou. Faixa clara: ainda vai chegar. */}
            <span aria-hidden="true" className="trilho block h-2">
              {p.data <= hoje && <span className={`barra block h-full ${p.destaque ? 'bg-vermelho' : 'bg-petroleo dark:bg-link'}`} />}
            </span>
            <time dateTime={p.data} className="mt-4 block font-display text-2xl font-bold">
              {dataBR(p.data)}
            </time>
            <p className="mt-1">{p.texto}</p>
          </li>
        ))}
      </ol>
      <Dados
        className="mt-12 sm:grid-cols-3"
        itens={[PENDENTES.dataApresentacao, PENDENTES.situacaoAnalise, PENDENTES.resultadoAnalise]}
      />
    </Secao>
  );
}
