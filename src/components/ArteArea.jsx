// Uma cena por área, no mesmo traço de fitas da abertura. Decorativas: o texto ao lado diz tudo.
const fita = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };

const CENAS = {
  esporte: {
    fundo: '#00b1aa',
    arte: (
      <>
        <circle cx="285" cy="95" r="105" fill="#fff" opacity=".22" />
        <path d="M-10 212h420v60H-10z" fill="#0a7a85" />
        <path d="M-10 226h420" stroke="#fff" strokeWidth="4" opacity=".7" />
        <g {...fita}>
          <path d="M150 92C146 122 152 142 146 162" stroke="#fff" strokeWidth="26" />
          <path d="M146 162C128 178 112 190 94 214" stroke="#075660" strokeWidth="20" />
          <path d="M148 162C182 164 204 172 232 188" stroke="#075660" strokeWidth="20" />
          <path d="M150 96C126 104 112 116 104 134M150 96C174 108 190 106 206 90" stroke="#f34009" strokeWidth="15" />
        </g>
        <circle cx="156" cy="56" r="21" fill="#e82d8b" />
        <circle cx="284" cy="176" r="24" fill="#fff" />
        <path d="M284 165l11 8-4 13h-14l-4-13z" fill="#12302f" />
        <path d="M284 165v-13M295 173l12-4M291 186l8 11M277 186l-8 11M273 173l-12-4" stroke="#12302f" strokeWidth="2.5" />
      </>
    ),
  },
  arte: {
    fundo: '#f34009',
    arte: (
      <>
        <circle cx="120" cy="130" r="112" fill="#fff" opacity=".16" />
        <g {...fita}>
          <path d="M-20 214C60 120 120 250 190 176S300 120 420 176" stroke="#d8171c" strokeWidth="38" />
          <path d="M-20 178C60 84 120 214 190 140" stroke="#04c8ce" strokeWidth="30" />
          <path d="M-20 142C50 60 110 170 176 112" stroke="#fff" strokeWidth="22" />
        </g>
        <g transform="rotate(40 210 120)">
          <path d="M196 118c0 26-14 32-10 52 24-4 38-22 38-52z" fill="#12302f" />
          <path d="M194 88h32v32h-32z" fill="#bfdcda" />
          <path d="M197 88C192 40 200-10 210-46c10 36 18 86 13 134z" fill="#0a7a85" />
        </g>
        <circle cx="338" cy="78" r="17" fill="#fff" />
        <circle cx="366" cy="116" r="10" fill="#04c8ce" />
      </>
    ),
  },
  espetaculos: {
    fundo: '#075660',
    arte: (
      <>
        <path d="M200-30L92 226h216z" fill="#fff" opacity=".18" />
        <ellipse cx="200" cy="222" rx="112" ry="16" fill="#04c8ce" />
        <g {...fita}>
          <path d="M200 98C188 124 210 142 200 166" stroke="#f34009" strokeWidth="25" />
          <path d="M200 166C196 184 200 200 198 216M202 164C230 160 248 146 262 124" stroke="#fff" strokeWidth="17" />
          <path d="M200 100C176 92 164 72 152 44M200 100C224 96 238 78 246 52" stroke="#04c8ce" strokeWidth="15" />
        </g>
        <circle cx="200" cy="62" r="20" fill="#e82d8b" />
        <path d="M-10-10h108C104 70 82 160 34 250H-10z" fill="#d8171c" />
        <path d="M30-10C40 80 28 170 4 250M66-10C72 70 58 160 26 236" {...fita} stroke="#a30f14" strokeWidth="7" />
        <path d="M410-10H302c-6 80 16 170 64 260h44z" fill="#d8171c" />
        <path d="M370-10c-10 90 2 180 26 260M334-10c-6 80 8 170 40 246" {...fita} stroke="#a30f14" strokeWidth="7" />
      </>
    ),
  },
  direitos: {
    fundo: '#0a7a85',
    arte: (
      <>
        <circle cx="200" cy="150" r="118" fill="#fff" opacity=".18" />
        <path d="M-10 222h420v40H-10z" fill="#075660" />
        <g {...fita}>
          <path d="M112 124C108 152 114 184 110 218" stroke="#04c8ce" strokeWidth="32" />
          <path d="M200 146C198 170 202 192 200 218" stroke="#fff" strokeWidth="28" />
          <path d="M288 124C292 152 286 184 290 218" stroke="#f34009" strokeWidth="32" />
          <path d="M112 134C134 168 160 178 198 158" stroke="#4be3e4" strokeWidth="15" />
          <path d="M288 134C266 168 240 178 202 158" stroke="#fd6a2b" strokeWidth="15" />
        </g>
        <circle cx="112" cy="80" r="24" fill="#fff" />
        <circle cx="200" cy="106" r="20" fill="#e82d8b" />
        <circle cx="288" cy="80" r="24" fill="#fff" />
      </>
    ),
  },
};

export default function ArteArea({ id, className = '' }) {
  const cena = CENAS[id];
  if (!cena) return null;
  return (
    <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className} style={{ background: cena.fundo }}>
      {cena.arte}
    </svg>
  );
}
