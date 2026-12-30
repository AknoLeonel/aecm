// Confere se os números publicados fecham entre si. Roda antes de todo build.
import { CATEGORIAS, CONTRAPARTIDA, DIAS_DE_AULA, EQUIPE, ITENS, METAS, NOTAS, REPASSE, TURMAS } from '../src/data/mundo-azul.js';

const soma = (lista, campo) => lista.reduce((t, x) => t + x[campo], 0);
const erros = [];
const confere = (nome, obtido, esperado) => {
  if (obtido !== esperado) erros.push(`${nome}: ${obtido}, esperado ${esperado}`);
};

confere('Soma dos itens', soma(ITENS, 'total'), REPASSE);
confere('Soma das notas', soma(NOTAS, 'valor'), REPASSE);
confere('Soma das categorias', soma(CATEGORIAS, 'total'), REPASSE);
confere('Soma da contrapartida', soma(CONTRAPARTIDA.itens, 'valor'), CONTRAPARTIDA.total);
for (const n of NOTAS) confere(`Itens da nota ${n.numero}`, soma(ITENS.filter((i) => i.nota === n.numero), 'total'), n.valor);
for (const c of CATEGORIAS) confere(`Itens de ${c.nome}`, soma(ITENS.filter((i) => i.categoria === c.id), 'total'), c.total);
for (const i of ITENS) {
  if (!NOTAS.some((n) => n.numero === i.nota)) erros.push(`${i.nome}: nota ${i.nota} não existe`);
  if (!CATEGORIAS.some((c) => c.id === i.categoria)) erros.push(`${i.nome}: categoria ${i.categoria} não existe`);
}
for (const e of EQUIPE) confere(`${e.funcao} (3 meses)`, e.pessoas * e.porMes * 3, ITENS.find((i) => i.nome === e.funcao)?.total);
confere('Alunos das turmas', String(soma(TURMAS, 'alunos')), METAS[0].valor);
confere('Dias de aula', String(soma(DIAS_DE_AULA, 'dias')), METAS[1].valor);

if (erros.length) {
  console.error(`Dados do Mundo Azul não fecham:\n- ${erros.join('\n- ')}`);
  process.exit(1);
}
console.log('Dados do Mundo Azul: todas as somas fecham.');
