const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './mundo-azul/index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Open Sans Variable"', '"Open Sans"', 'system-ui', 'sans-serif'],
        display: ['"Montserrat Variable"', 'Montserrat', '"Open Sans Variable"', 'sans-serif'],
      },
      colors: {
        // Manual da marca AECM (papel timbrado e logomarca)
        petroleo: { DEFAULT: '#0a7a85', escuro: '#075660' },
        turquesa: '#00b1aa',
        vermelho: '#d8171c',
        laranja: '#f34009',
        magenta: '#e82d8b',
        ciano: '#04c8ce',
        // Cores por função: mudam sozinhas entre claro e escuro (src/index.css)
        fundo: v('fundo'),
        suave: v('suave'),
        cartao: v('cartao'),
        ink: v('ink'),
        mut: v('mut'),
        linha: v('linha'),
        link: v('link'),
        aviso: v('aviso'),
      },
    },
  },
  plugins: [],
};
