import { useState } from 'react';
import { Download } from 'lucide-react';
import Secao from './Secao.jsx';
import { CATEGORIAS, ITENS, REPASSE } from '../../data/mundo-azul.js';
import { porcento, reais } from '../../lib/format.js';
import { baixarPlanilha } from '../../lib/planilha.js';

export default function Recursos() {
  const [filtro, setFiltro] = useState(null);
  const categoria = CATEGORIAS.find((c) => c.id === filtro);
  const itens = categoria ? ITENS.filter((i) => i.categoria === filtro) : ITENS;

  return (
    <Secao
      id="recursos"
      suave
      titulo="Para onde vai o recurso"
      texto={`Classificação do plano de trabalho aprovado. Os ${ITENS.length} itens somam ${reais(REPASSE)}, e cada barra mostra a parte do total. Toque em uma categoria para ver só os itens dela.`}
    >
      <div data-reveal role="group" aria-label="Filtrar itens por categoria" className="mt-8 grid gap-x-12 gap-y-2 lg:grid-cols-2">
        {CATEGORIAS.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={filtro === c.id}
            onClick={() => setFiltro((f) => (f === c.id ? null : c.id))}
            className={`-mx-3 rounded-lg px-3 py-3 text-left transition-[background-color,opacity] hover:bg-fundo/60 aria-pressed:bg-fundo ${filtro && filtro !== c.id ? 'opacity-70' : ''}`}
          >
            <span className="flex flex-wrap items-baseline justify-between gap-x-4 font-semibold">
              <span>{c.nome}</span>
              <span className="num">{reais(c.total)}</span>
            </span>
            <span className="mt-2 flex items-center gap-3">
              <span className="block trilho h-5 flex-1">
                <span className="barra block h-full" style={{ width: `${(c.total / REPASSE) * 100}%`, background: c.cor }} />
              </span>
              <span className="num w-14 text-right text-sm text-mut">{porcento(c.total, REPASSE)}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl" aria-live="polite">
          {categoria ? `${categoria.nome}: ${itens.length} itens` : `Todos os ${ITENS.length} itens`}
        </h3>
        <div className="nao-imprime flex flex-wrap gap-2">
          {categoria && (
            <button type="button" onClick={() => setFiltro(null)} className="btn-ghost">
              Ver todos
            </button>
          )}
          <button type="button" onClick={baixarPlanilha} className="btn-ghost">
            <Download className="h-5 w-5" aria-hidden="true" />
            Baixar planilha
          </button>
        </div>
      </div>

      <table role="table" className="tabela empilha mt-4">
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">Item</th>
            <th role="columnheader" scope="col">Quantidade</th>
            <th role="columnheader" scope="col" className="dir">Valor unitário</th>
            <th role="columnheader" scope="col" className="dir">Total</th>
            <th role="columnheader" scope="col" className="dir">Nota</th>
          </tr>
        </thead>
        <tbody role="rowgroup">
          {itens.map((i) => (
            <tr role="row" key={i.nome}>
              <th role="rowheader" scope="row" className="max-sm:order-1">{i.nome}</th>
              <td role="cell" className="text-mut max-sm:order-3 sm:text-ink">
                {i.qtd} {i.unidade}
                <span className="sm:hidden"> de {reais(i.unitario)}</span>
              </td>
              <td role="cell" className="dir num max-sm:!hidden">{reais(i.unitario)}</td>
              <td role="cell" className="dir num font-semibold max-sm:order-2">{reais(i.total)}</td>
              <td role="cell" className="dir max-sm:order-4">
                <a href={`#nota-${i.nota}`} className="link num -my-3 inline-block py-3">
                  <span className="sm:sr-only">Nota </span>
                  {i.nota}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot role="rowgroup">
          <tr role="row">
            <th role="rowheader" scope="row" colSpan={3}>{categoria ? 'Total da categoria' : 'Total'}</th>
            <td role="cell" className="dir num">{reais(categoria?.total ?? REPASSE)}</td>
            <td role="cell" className="vazio" />
          </tr>
        </tfoot>
      </table>
    </Secao>
  );
}
