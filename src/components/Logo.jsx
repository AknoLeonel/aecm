// Logomarca oficial. Manual: 56 a 190 px de altura, respiro de 1/6 da altura, sem sombra nem giro
// e sempre sobre branco (o retângulo branco garante isso no tema escuro e sobre o petróleo).
export default function Logo({ className = 'h-14' }) {
  return (
    <span className="inline-block shrink-0 bg-white p-3">
      <img src="/marca/logo-aecm.png" alt="AECM" width="298" height="378" className={`${className} w-auto`} />
    </span>
  );
}
