// Logomarca oficial. Manual: 56 a 190 px de altura, respiro de 1/6 da altura, sem sombra nem giro
// e sempre sobre branco. Quem usa este componente garante o fundo branco e o respiro.
export default function Logo({ className = 'h-14' }) {
  return <img src="/marca/logo-aecm.png" alt="AECM" width="298" height="378" className={`${className} w-auto shrink-0`} />;
}
