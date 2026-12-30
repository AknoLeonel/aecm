import { useToday } from './useToday.js';
import { EVENTS, NAV_LINKS } from '../data/institution.js';

// Eventos de hoje em diante, em ordem de data.
export function useProximosEventos() {
  const hoje = useToday();
  return EVENTS.filter((e) => e.date >= hoje).sort((a, b) => a.date.localeCompare(b.date));
}

// Menu do site. "Agenda" entra antes de "Transparência" só quando há evento futuro.
export function useNavLinks() {
  const temAgenda = useProximosEventos().length > 0;
  return NAV_LINKS.filter((l) => l.href !== '/#agenda' || temAgenda);
}
