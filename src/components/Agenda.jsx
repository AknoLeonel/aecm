import { useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import FilterChips from './FilterChips.jsx';
import { useProximosEventos } from '../hooks/useAgenda.js';
import { CATEGORIES } from '../data/institution.js';

const instante = (evt) => new Date(`${evt.date}T${evt.time}:00-03:00`);
const FUSO = { timeZone: 'America/Sao_Paulo' };
const formata = (evt, opcoes) => instante(evt).toLocaleDateString('pt-BR', { ...FUSO, ...opcoes });

function googleCalendarLink(evt) {
  const inicio = instante(evt);
  const fim = new Date(inicio.getTime() + 3 * 60 * 60 * 1000);
  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${evt.title} – AECM`,
    dates: `${fmt(inicio)}/${fmt(fim)}`,
    details: evt.description,
    location: `${evt.location}, Brasília-DF`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

// Só aparece quando há evento de hoje em diante.
export default function Agenda({ onSignup }) {
  const proximos = useProximosEventos();
  const [filtro, setFiltro] = useState('todos');

  if (!proximos.length) return null;

  const opcoes = CATEGORIES.map((c) => ({
    ...c,
    count: c.id === 'todos' ? proximos.length : proximos.filter((e) => e.category === c.id).length,
  })).filter((c) => c.count);
  const ativo = opcoes.some((o) => o.id === filtro) ? filtro : 'todos';
  const visiveis = ativo === 'todos' ? proximos : proximos.filter((e) => e.category === ativo);

  return (
    <section id="agenda" aria-labelledby="agenda-titulo" className="secao">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="agenda-titulo" className="h-section">
            Próximos eventos
          </h2>
          <FilterChips label="Filtrar eventos por área" value={ativo} onChange={setFiltro} options={opcoes} />
        </div>
        <p className="sr-only" aria-live="polite">
          {visiveis.length} {visiveis.length === 1 ? 'evento exibido' : 'eventos exibidos'}
        </p>

        <ol className="mt-10 border-b border-linha">
          {visiveis.map((evt) => (
            <li key={evt.id} className="anim-sobe grid gap-5 border-t border-linha py-7 md:grid-cols-[8rem_1fr_auto] md:items-center">
              <time dateTime={`${evt.date}T${evt.time}-03:00`} className="font-display font-bold text-link">
                <span className="text-4xl">{formata(evt, { day: '2-digit' })}</span>{' '}
                <span className="text-lg">{formata(evt, { month: 'long' })}</span>
              </time>
              <div>
                <h3 className="text-xl">{evt.title}</h3>
                <p className="mt-1">{evt.description}</p>
                <p className="mt-2 text-sm text-mut">
                  {formata(evt, { weekday: 'long' })}, {evt.time.replace(':', 'h')}, {evt.location}. {evt.status}.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 md:flex-col">
                <button type="button" onClick={() => onSignup(evt)} className="btn-primary flex-1">
                  Inscrever-se<span className="sr-only"> em {evt.title}</span>
                </button>
                <a href={googleCalendarLink(evt)} target="_blank" rel="noopener noreferrer" className="btn-ghost flex-1">
                  <CalendarPlus className="h-5 w-5" aria-hidden="true" />
                  Salvar data<span className="sr-only"> de {evt.title} no Google Agenda (abre em nova aba)</span>
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
