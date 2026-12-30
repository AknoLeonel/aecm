// Revela blocos [data-reveal] conforme entram na tela. Quem já está visível não é escondido.
export function iniciarReveal(raiz = document) {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};

  const pendentes = [...raiz.querySelectorAll('[data-reveal]')].filter(
    (el) => el.getBoundingClientRect().top > window.innerHeight,
  );
  const mostrar = (el) => {
    el.classList.add('chegou');
    el.classList.remove('espera');
  };
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const { isIntersecting, boundingClientRect, target } of entradas) {
        // Também mostra o que ficou para trás em um salto de âncora.
        if (!isIntersecting && boundingClientRect.top > 0) continue;
        mostrar(target);
        observador.unobserve(target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  pendentes.forEach((el) => {
    el.classList.add('espera');
    observador.observe(el);
  });
  return () => {
    observador.disconnect();
    pendentes.forEach(mostrar);
  };
}
