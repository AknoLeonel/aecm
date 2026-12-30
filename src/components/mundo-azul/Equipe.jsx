import Secao from './Secao.jsx';
import { EQUIPE } from '../../data/mundo-azul.js';
import { reais } from '../../lib/format.js';

export default function Equipe() {
  return (
    <Secao
      id="equipe"
      suave
      titulo="Equipe prevista no plano"
      texto="Funções ligadas às aulas e à gestão, com a remuneração mensal prevista por pessoa durante três meses. O coordenador do projeto é o presidente da AECM, como voluntário."
    >
      <table className="tabela mt-8" data-reveal>
        <thead>
          <tr>
            <th scope="col">Função</th>
            <th scope="col" className="dir">Pessoas</th>
            <th scope="col" className="dir">Por mês</th>
          </tr>
        </thead>
        <tbody>
          {EQUIPE.map((e) => (
            <tr key={e.funcao}>
              <th scope="row">{e.funcao}</th>
              <td className="dir num">{e.pessoas}</td>
              <td className="dir num font-semibold">{reais(e.porMes)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Secao>
  );
}
