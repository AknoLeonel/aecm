// Figuras em fitas coloridas: um chute de karatê e um movimento de capoeira sobre o tatame.
const LINHAS = [350, 385, 428, 480];
const x = (coluna, y) => 300 + (coluna - 4) * (95 + (y - 350) * 0.55);
const TATAME = LINHAS.slice(0, -1).flatMap((topo, l) => {
  const base = LINHAS[l + 1];
  return Array.from({ length: 16 }, (_, i) => i - 4).map((c) => ({
    id: `${l}${c}`,
    d: `M${x(c, topo)} ${topo}L${x(c + 1, topo)} ${topo}L${x(c + 1, base)} ${base}L${x(c, base)} ${base}Z`,
    cor: (l + c + 4) % 2 ? '#d8171c' : '#0a7a85',
  }));
});
const d = (s) => ({ '--d': `${s}s` });

export default function Cena({ className = '' }) {
  return (
    <svg
      viewBox="0 0 600 480"
      preserveAspectRatio="xMidYMax meet"
      role="img"
      aria-label="Duas figuras em fitas coloridas, uma em chute de karatê e outra em movimento de capoeira, sobre um tatame turquesa e vermelho"
      className={`cena block ${className}`}
    >
      <defs>
        <linearGradient id="cena-azul" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#0a7a85" />
          <stop offset="1" stopColor="#4be3e4" />
        </linearGradient>
        <linearGradient id="cena-fogo" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fd4e01" />
          <stop offset="1" stopColor="#ce0424" />
        </linearGradient>
        <linearGradient id="cena-ceu" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#0a7a85" />
          <stop offset="1" stopColor="#04c8ce" />
        </linearGradient>
      </defs>
      <path fill="url(#cena-ceu)" d="M-600 0h1800v480H-600z" />
      <circle className="surge" cx="330" cy="215" r="165" fill="#fff" opacity=".28" />
      <g stroke="#075660" strokeWidth="2">
        {TATAME.map((t) => (
          <path key={t.id} d={t.d} fill={t.cor} />
        ))}
      </g>
      <ellipse cx="190" cy="402" rx="95" ry="12" fill="#053b40" opacity=".4" />
      <ellipse cx="435" cy="422" rx="110" ry="12" fill="#053b40" opacity=".4" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path className="fita" style={d(0.2)} pathLength="1" stroke="#fff" strokeWidth="30" d="M182 205C172 250 176 285 184 315C192 345 186 372 180 396" />
        <path className="fita" style={d(0.6)} pathLength="1" stroke="#fff" strokeWidth="28" d="M182 300C225 290 265 255 312 205" />
        <path className="fita" style={d(1)} pathLength="1" stroke="url(#cena-fogo)" strokeWidth="13" d="M160 288C178 298 196 298 208 288" />
        <path className="fita" style={d(1.1)} pathLength="1" stroke="url(#cena-fogo)" strokeWidth="13" d="M196 296l10 34" />
        <path className="fita" style={d(0.8)} pathLength="1" stroke="url(#cena-azul)" strokeWidth="20" d="M180 215C205 235 225 232 240 208" />
        <path className="fita" style={d(0.8)} pathLength="1" stroke="url(#cena-azul)" strokeWidth="20" d="M180 215C150 228 138 246 152 262" />
        <path className="fita" style={d(0.5)} pathLength="1" stroke="url(#cena-fogo)" strokeWidth="28" d="M440 330C470 290 455 245 430 215" />
        <path className="fita" style={d(1)} pathLength="1" stroke="url(#cena-azul)" strokeWidth="26" d="M432 218C400 180 360 180 322 150" />
        <path className="fita" style={d(1)} pathLength="1" stroke="url(#cena-azul)" strokeWidth="26" d="M432 218C470 190 510 200 548 172" />
        <path className="fita" style={d(0.3)} pathLength="1" stroke="url(#cena-fogo)" strokeWidth="20" d="M440 325C415 345 400 375 392 412" />
        <path className="fita" style={d(0.3)} pathLength="1" stroke="url(#cena-fogo)" strokeWidth="20" d="M442 325C468 350 482 380 490 414" />
      </g>
      <circle className="surge" style={d(1.1)} cx="186" cy="166" r="27" fill="#e82d8b" />
      <circle className="surge" style={d(1.2)} cx="441" cy="376" r="25" fill="#fff" />
    </svg>
  );
}
