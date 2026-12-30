import Cena from './Cena.jsx';
import Faixas from './Faixas.jsx';

// Abertura das duas páginas: texto sobre petróleo, a cena ao lado e as faixas do timbrado embaixo.
export default function Abertura({ id, titulo, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`}>
      <div className="sobre-petroleo grid bg-petroleo text-white lg:grid-cols-2 lg:pl-[max(0px,calc((100%-1200px)/2))]">
        <div className="flex flex-col justify-center px-5 py-12 sm:px-8 sm:py-16 lg:min-h-[34rem] lg:py-20 lg:pr-10">
          <h1 id={`${id}-titulo`} className="anim-sobe text-[2.125rem] leading-[1.08] sm:text-5xl xl:text-[3.25rem]">
            {titulo}
          </h1>
          {children}
        </div>
        <Cena className="h-72 w-full sm:h-96 lg:h-full lg:[mask-image:linear-gradient(to_right,transparent,black_28%)]" />
      </div>
      <Faixas />
    </section>
  );
}
