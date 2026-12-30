import { INSTITUTION } from '../data/institution.js';

const TRAJETORIA = [
  { ano: '2019', texto: 'Fundação da AECM no Guará II, em 10 de outubro.' },
  { ano: '2026', texto: 'Mundo Azul: karatê e capoeira adaptados para crianças e adolescentes com autismo, em Santa Maria.' },
];

export default function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="secao">
      <div className="container-page grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <div data-reveal>
          <h2 id="sobre-titulo" className="h-section">
            Uma associação do Guará a serviço do DF desde {INSTITUTION.foundedYear}
          </h2>
          <p className="mt-6 max-w-[62ch] text-lg">
            A {INSTITUTION.fullName} é uma instituição sem fins lucrativos com sede no Guará II, em Brasília. Usa o
            esporte, a arte e a cultura para aproximar crianças, jovens e famílias de oportunidades de lazer, formação
            e garantia de direitos.
          </p>
          <p className="mt-4 max-w-[62ch] text-mut">
            Quem preside a associação é {INSTITUTION.president}, à frente dos projetos esportivos, culturais e sociais
            junto com voluntários e a comunidade.
          </p>
        </div>
        <ol className="self-center" aria-label="Trajetória" data-reveal>
          {TRAJETORIA.map((t) => (
            <li key={t.ano} className="grid grid-cols-[6rem_1fr] items-baseline gap-6 border-t border-linha py-6">
              <span className="font-display text-3xl font-bold text-link sm:text-4xl">{t.ano}</span>
              <span>{t.texto}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
