import { useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import Secao from './Secao.jsx';
import Valor from './Valor.jsx';
import { ITENS, NOTAS, PENDENTES, REPASSE } from '../../data/mundo-azul.js';
import { dataBR, reais } from '../../lib/format.js';

export default function Notas() {
  // Quem chega pelo link de uma nota (#nota-43) já a encontra aberta.
  useEffect(() => {
    const abrir = () => {
      const alvo = /^#nota-\d+$/.test(location.hash) && document.querySelector(location.hash);
      if (alvo) alvo.querySelector('details').open = true;
    };
    abrir();
    window.addEventListener('hashchange', abrir);
    return () => window.removeEventListener('hashchange', abrir);
  }, []);

  return (
    <Secao
      id="notas"
      titulo="Quatro notas fiscais cobrem todo o repasse"
      texto="Notas fiscais de serviço eletrônicas emitidas em nome da AECM para este termo de fomento. Abra cada nota para ver os itens que ela cobre."
    >
      <ul className="mt-10 border-b border-linha">
        {NOTAS.map((n) => {
          const itens = ITENS.filter((i) => i.nota === n.numero);
          return (
            <li key={n.numero} id={`nota-${n.numero}`} data-reveal className="border-t border-linha target:bg-suave">
              <details className="group">
                <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-5 transition-colors hover:bg-link/5 sm:px-3 lg:grid-cols-[7rem_1fr_auto_1.5rem] [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-lg font-bold">NFS-e {n.numero}</span>
                  <span className="order-last col-span-2 lg:order-none lg:col-span-1">
                    <span className="block font-semibold">{n.fornecedor}</span>
                    <span className="block text-sm text-mut">
                      <span className="whitespace-nowrap">CNPJ {n.cnpj}</span>,{' '}
                      <span className="whitespace-nowrap">emitida em {dataBR(n.emissao)}</span>
                    </span>
                  </span>
                  <span className="num flex items-center gap-2 text-lg font-bold">
                    {reais(n.valor)}
                    <ChevronDown className="h-5 w-5 text-link transition-transform duration-300 group-open:rotate-180 lg:hidden" aria-hidden="true" />
                  </span>
                  <ChevronDown className="hidden h-5 w-5 text-link transition-transform duration-300 group-open:rotate-180 lg:block" aria-hidden="true" />
                </summary>
                <ul className="pb-6 sm:px-3 lg:pl-[8.75rem] lg:pr-[3.25rem]" aria-label={`Itens da nota ${n.numero}`}>
                  {itens.map((i) => (
                    <li key={i.nome} className="flex items-baseline justify-between gap-4 py-1.5">
                      <span>{i.nome}</span>
                      <span className="num">{reais(i.total)}</span>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          );
        })}
      </ul>
      <p className="flex justify-between gap-4 py-5 text-lg font-bold sm:px-3 lg:pr-[3.25rem]">
        <span>Total das notas</span>
        <span className="num">{reais(REPASSE)}</span>
      </p>
      <p>
        {PENDENTES.comprovantes.rotulo}: <Valor>{PENDENTES.comprovantes.valor}</Valor>
      </p>
    </Secao>
  );
}
