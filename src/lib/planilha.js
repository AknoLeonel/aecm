import { CATEGORIAS, ITENS } from '../data/mundo-azul.js';

const decimal = (n) => n.toFixed(2).replace('.', ',');

// CSV com ponto e vírgula e BOM: abre com acentos e colunas certas no Excel em português.
export function baixarPlanilha() {
  const linhas = [
    ['Item', 'Categoria', 'Quantidade', 'Unidade', 'Valor unitário (R$)', 'Total (R$)', 'NFS-e'],
    ...ITENS.map((i) => [
      i.nome,
      CATEGORIAS.find((c) => c.id === i.categoria).nome,
      i.qtd,
      i.unidade,
      decimal(i.unitario),
      decimal(i.total),
      i.nota,
    ]),
  ];
  const csv = `\ufeff${linhas.map((l) => l.join(';')).join('\r\n')}`;
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'mundo-azul-TF-41-SEL-2026-itens.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
