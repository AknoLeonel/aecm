import { ExternalLink } from 'lucide-react';
import Layout from '../components/Layout.jsx';
import Abertura from '../components/Abertura.jsx';
import NavSecoes from '../components/mundo-azul/NavSecoes.jsx';
import Secao from '../components/mundo-azul/Secao.jsx';
import Dados from '../components/mundo-azul/Dados.jsx';
import Recursos from '../components/mundo-azul/Recursos.jsx';
import Notas from '../components/mundo-azul/Notas.jsx';
import Equipe from '../components/mundo-azul/Equipe.jsx';
import Metas from '../components/mundo-azul/Metas.jsx';
import Contas from '../components/mundo-azul/Contas.jsx';
import { CONFERIDO_EM, CONSULTA, CONTRAPARTIDA, OBJETO, PARCERIA, REPASSE } from '../data/mundo-azul.js';
import { dataBR, reais } from '../lib/format.js';

export default function MundoAzul() {
  return (
    <Layout
      cabecalhoFixo={false}
      atual="/mundo-azul/"
      conferido={`Dados conferidos em ${dataBR(CONFERIDO_EM)} no plano de trabalho e nas notas fiscais.`}
    >
      <Abertura id="inicio" titulo="Mundo Azul: transparência do projeto">
        <p className="anim-sobe mt-5 max-w-[46ch] text-lg" style={{ '--d': '0.1s' }}>
          Aulas gratuitas de karatê e capoeira adaptadas para 60 crianças e adolescentes de 4 a 14 anos com Transtorno
          do Espectro Autista, em Santa Maria, DF.
        </p>
        <p className="anim-sobe mt-8" style={{ '--d': '0.2s' }}>
          <strong className="num block font-display text-4xl font-bold sm:text-5xl">{reais(REPASSE)}</strong>
          <span className="mt-2 block max-w-[46ch]">
            em recursos públicos do Distrito Federal, pelo Termo de Fomento TF-41-SEL/2026
          </span>
        </p>
      </Abertura>
      <NavSecoes />

      <Secao id="parceria" titulo="Dados da parceria">
        <Dados itens={PARCERIA} className="mt-8 lg:grid-cols-2" />
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <h3 className="text-xl">Objeto</h3>
            <p className="mt-3 max-w-[60ch] text-lg">{OBJETO}</p>
          </div>
          <div data-reveal>
            <h3 className="text-xl">Contrapartida da AECM: {reais(CONTRAPARTIDA.total)}</h3>
            <p className="mt-3">Com recursos próprios, para o evento de abertura previsto para 5 a 7 de junho de 2026.</p>
            <ul className="mt-3 border-b border-linha">
              {CONTRAPARTIDA.itens.map((i) => (
                <li key={i.nome} className="flex justify-between gap-4 border-t border-linha py-2.5">
                  <span>{i.nome}</span>
                  <span className="num">{reais(i.valor)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 font-semibold">
              O valor total da parceria soma {reais(REPASSE + CONTRAPARTIDA.total)}.
            </p>
          </div>
        </div>
      </Secao>

      <Recursos />
      <Notas />
      <Equipe />
      <Metas />
      <Contas />

      <Secao id="documentos" titulo="Documentos e consulta">
        <ul className="mt-8 grid gap-x-12 lg:grid-cols-2">
          {CONSULTA.map((c) => (
            <li key={c.href} data-reveal className="border-t border-linha">
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="group block py-6">
                <span className="flex items-center justify-between gap-4 font-display text-xl font-bold text-link">
                  <span className="underline decoration-link/40 underline-offset-4 group-hover:decoration-link">{c.titulo}</span>
                  <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
                </span>
                <span className="mt-2 block">{c.texto}</span>
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          Dúvidas sobre o projeto:{' '}
          <a href="mailto:contato.aecm@gmail.com" className="link -my-3 inline-block py-3">
            contato.aecm@gmail.com
          </a>
        </p>
      </Secao>
    </Layout>
  );
}
