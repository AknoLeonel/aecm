import Valor from './Valor.jsx';

export default function Dados({ itens, className = '' }) {
  return (
    <dl className={`grid gap-x-12 ${className}`}>
      {itens.map((d) => (
        <div key={d.rotulo} className="border-t border-linha py-3.5">
          <dt className="rotulo">{d.rotulo}</dt>
          <dd className="mt-0.5 break-words font-semibold">
            <Valor>{d.valor}</Valor>
          </dd>
        </div>
      ))}
    </dl>
  );
}
