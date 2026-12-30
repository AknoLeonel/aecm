import { useCallback } from 'react';

const STORAGE_KEY = 'aecm-theme';

// O site abre no tema claro, o da marca. O escuro só aparece para quem o escolhe no botão.
// A classe `dark` no <html> é a única fonte do tema; o script do index.html a aplica antes da pintura.
export function useTheme() {
  return useCallback(() => {
    const escuro = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem(STORAGE_KEY, escuro ? 'dark' : 'light');
    } catch {
      // Sem armazenamento, o tema vale só para esta visita.
    }
  }, []);
}
