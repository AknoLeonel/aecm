import { useCallback, useEffect } from 'react';

const STORAGE_KEY = 'aecm-theme';
const raiz = () => document.documentElement;

const lerSalvo = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // Armazenamento indisponível (modo privado)
  }
};

// A classe `dark` no <html> é a única fonte do tema; o script do index.html a aplica antes da pintura.
export function useTheme() {
  // Acompanha o sistema enquanto a pessoa não escolheu um tema manualmente.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      if (!lerSalvo()) raiz().classList.toggle('dark', e.matches);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return useCallback(() => {
    const escuro = raiz().classList.toggle('dark');
    try {
      localStorage.setItem(STORAGE_KEY, escuro ? 'dark' : 'light');
    } catch {
      // Sem armazenamento, o tema vale só para esta visita.
    }
  }, []);
}
