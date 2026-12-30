export default function Secao({ id, titulo, texto, suave = false, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={`secao ${suave ? 'bg-suave' : ''}`}>
      <div className="container-page">
        <div data-reveal>
          <h2 id={`${id}-titulo`} className="h-section">
            {titulo}
          </h2>
          {texto && <p className="mt-4 max-w-[66ch] text-mut">{texto}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
