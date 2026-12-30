// Mostra o dado ou, se ainda não houver, o aviso "A informar" na cor de avisos da marca.
export default function Valor({ children }) {
  return children ?? <span className="font-bold text-aviso">A informar</span>;
}
