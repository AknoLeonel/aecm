// Filtro em botões. No celular a fileira rola para o lado sem mexer na página.
export default function FilterChips({ value, onChange, options, label }) {
  return (
    <div role="group" aria-label={label} className="-mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          onClick={() => onChange(o.id)}
          aria-pressed={value === o.id}
          className="min-h-[44px] shrink-0 whitespace-nowrap rounded-lg border border-linha bg-cartao px-4 font-semibold transition-colors hover:border-link aria-pressed:border-petroleo aria-pressed:bg-petroleo aria-pressed:text-white"
        >
          {o.label} <span className="font-normal opacity-80">{o.count}</span>
        </button>
      ))}
    </div>
  );
}
