import { useEffect, useState } from 'react';

// Data de hoje (AAAA-MM-DD, horário local). Começa com a data do build, igual ao HTML
// pré-renderizado, e se corrige assim que a página abre.
export function useToday() {
  const [hoje, setHoje] = useState(__BUILD_DATE__);
  useEffect(() => {
    const d = new Date();
    setHoje([d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-'));
  }, []);
  return hoje;
}
