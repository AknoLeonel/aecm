// Dados do Termo de Fomento TF-41-SEL/2026, conferidos no plano de trabalho e nas notas fiscais.
// Não altere valores ou datas sem conferir os documentos: `npm run check` barra o build se as somas não fecharem.
//
// Campos com `null` aparecem no site como "A informar". Para preencher, troque null pelo texto,
// por exemplo: dataAssinatura: '20/05/2026'.

export const PENDENTES = {
  dataAssinatura: { rotulo: 'Data de assinatura', valor: null },
  dataLiberacao: { rotulo: 'Data de liberação do recurso', valor: null },
  comprovantes: { rotulo: 'Comprovantes de pagamento', valor: null },
  resultados: { rotulo: 'Número de atendidos, frequência apurada e registro das atividades', valor: null },
  dataApresentacao: { rotulo: 'Data de apresentação', valor: null },
  situacaoAnalise: { rotulo: 'Situação da análise pela SEL/DF', valor: null },
  resultadoAnalise: { rotulo: 'Resultado', valor: null },
};

export const CONFERIDO_EM = '2026-12-23';
export const REPASSE = 250000;

export const PARCERIA = [
  { rotulo: 'Instrumento', valor: 'Termo de Fomento TF-41-SEL/2026, Plano de Trabalho nº 2671' },
  PENDENTES.dataAssinatura,
  { rotulo: 'Órgão responsável', valor: 'Secretaria de Estado de Esporte e Lazer do Distrito Federal (SEL/DF)' },
  { rotulo: 'Organização', valor: 'Associação Esporte e Cultura em Movimento (AECM)' },
  { rotulo: 'CNPJ', valor: '35.155.169/0001-03' },
  { rotulo: 'Representante legal', valor: 'Pedro Terra de Farias, presidente' },
  { rotulo: 'Processo MROSC', valor: '0010-01-900000002671/2026-00' },
  {
    rotulo: 'Origem do recurso',
    valor: 'Emenda parlamentar nº 00017.01/2026, articulada com o gabinete do deputado distrital Martins Machado',
  },
  { rotulo: 'Vigência', valor: '29/05/2026 a 29/09/2026' },
  { rotulo: 'Local das aulas', valor: 'AC 219, Conjunto D, Lote 11, Santa Maria/DF' },
  { rotulo: 'Valor do repasse', valor: 'R$ 250.000,00, em parcela única prevista para maio de 2026' },
  PENDENTES.dataLiberacao,
];

export const OBJETO =
  'Promover aulas, oficinas e competições adaptadas de karatê e capoeira para o desenvolvimento motor, a inclusão social e o fortalecimento de vínculos de crianças e adolescentes com autismo.';

export const CONTRAPARTIDA = {
  total: 3950,
  itens: [
    { nome: 'Palestrantes', valor: 2500 },
    { nome: '60 cartilhas', valor: 900 },
    { nome: '30 kits lanche', valor: 450 },
    { nome: 'Transporte', valor: 100 },
  ],
};

export const CATEGORIAS = [
  { id: 'servicos', nome: 'Serviços especializados', total: 108525, cor: '#0a7a85' },
  { id: 'locacao', nome: 'Locação de som e estrutura', total: 91000, cor: '#f34009' },
  { id: 'comunicacao', nome: 'Comunicação visual e divulgação', total: 34975, cor: '#00b1aa' },
  { id: 'material', nome: 'Material esportivo, uniformes e medalhas', total: 15500, cor: '#e82d8b' },
];

const item = (nome, qtd, unidade, por, unitario, nota, categoria) => ({
  nome,
  qtd,
  unidade,
  por,
  unitario,
  nota,
  categoria,
  total: qtd * unitario,
});

export const ITENS = [
  item('Auxiliar administrativo', 6, 'meses', 'mês', 2500, 43, 'servicos'),
  item('Produtor geral', 3, 'meses', 'mês', 5500, 43, 'servicos'),
  item('Equipe de limpeza', 70, 'diárias', 'diária', 250, 43, 'servicos'),
  item('Assessoria contábil', 3, 'serviços', 'serviço', 2925, 58, 'servicos'),
  item('Assessoria de projetos', 3, 'serviços', 'serviço', 4100, 43, 'servicos'),
  item('Professor de karatê', 3, 'meses', 'mês', 2950, 43, 'servicos'),
  item('Auxiliar de professor de karatê', 3, 'meses', 'mês', 1500, 43, 'servicos'),
  item('Professor de capoeira', 3, 'meses', 'mês', 2950, 43, 'servicos'),
  item('Auxiliar de professor de capoeira', 3, 'meses', 'mês', 1500, 43, 'servicos'),
  item('Profissional de educação física', 3, 'meses', 'mês', 2950, 43, 'servicos'),
  item('Assessoria jurídica', 1, 'serviço', 'serviço', 2900, 99, 'servicos'),
  item('Tatame', 40, 'unidades', 'unidade', 128, 42, 'material'),
  item('Kimonos de karatê', 40, 'unidades', 'unidade', 180, 58, 'material'),
  item('Uniformes para colaboradores', 40, 'unidades', 'unidade', 48, 58, 'material'),
  item('Medalhas de participação', 60, 'unidades', 'unidade', 21, 58, 'material'),
  item('Social mídia', 3, 'serviços', 'serviço', 3580, 58, 'comunicacao'),
  item('Fotógrafo', 20, 'diárias', 'diária', 545, 58, 'comunicacao'),
  item('Design gráfico', 3, 'serviços', 'serviço', 3875, 58, 'comunicacao'),
  item('Banner em lona', 18, 'm²', 'm²', 95, 58, 'comunicacao'),
  item('Equipamento de som', 35, 'diárias', 'diária', 1650, 42, 'locacao'),
  item('Estrutura box truss Q15', 875, 'metros × dia', 'metro × dia', 38, 42, 'locacao'),
];

export const NOTAS = [
  { numero: 42, emissao: '2026-06-03', fornecedor: 'Neto Organização de Eventos e Locações Ltda', cnpj: '62.244.489/0001-02', valor: 96120 },
  { numero: 43, emissao: '2026-06-09', fornecedor: 'Neto Organização de Eventos e Locações Ltda', cnpj: '62.244.489/0001-02', valor: 96850 },
  { numero: 58, emissao: '2026-06-16', fornecedor: 'BGT Consultoria Financeira e Eventos Ltda', cnpj: '45.748.645/0001-45', valor: 54130 },
  { numero: 99, emissao: '2026-09-14', fornecedor: 'Razão Assessoria e Gestão Ltda', cnpj: '55.758.286/0001-60', valor: 2900 },
];

export const EQUIPE = [
  { funcao: 'Produtor geral', pessoas: 1, porMes: 5500 },
  { funcao: 'Auxiliar administrativo', pessoas: 2, porMes: 2500 },
  { funcao: 'Professor de karatê', pessoas: 1, porMes: 2950 },
  { funcao: 'Professor de capoeira', pessoas: 1, porMes: 2950 },
  { funcao: 'Profissional de educação física', pessoas: 1, porMes: 2950 },
  { funcao: 'Auxiliar de professor de karatê', pessoas: 1, porMes: 1500 },
  { funcao: 'Auxiliar de professor de capoeira', pessoas: 1, porMes: 1500 },
];

export const METAS = [
  { valor: '60', texto: 'crianças e adolescentes atendidos diretamente' },
  { valor: '35', texto: 'dias de aula entre junho e agosto de 2026' },
  { valor: '70%', texto: 'de frequência mínima dos participantes' },
  { valor: '500', texto: 'pessoas alcançadas indiretamente' },
];

export const TURMAS = [
  { nome: 'A', modalidade: 'Karatê adaptado', alunos: 20 },
  { nome: 'B', modalidade: 'Karatê adaptado', alunos: 20 },
  { nome: 'C', modalidade: 'Capoeira adaptada', alunos: 10 },
  { nome: 'D', modalidade: 'Capoeira adaptada', alunos: 10 },
];

export const DIAS_DE_AULA = [
  { mes: 'Junho', dias: 10 },
  { mes: 'Julho', dias: 12 },
  { mes: 'Agosto', dias: 13 },
];

export const PRAZOS = [
  { data: '2026-08-29', texto: 'Fim previsto das atividades' },
  { data: '2026-09-29', texto: 'Fim da vigência' },
  {
    data: '2026-12-28',
    texto: 'Prazo de 90 dias para apresentar o relatório final, prorrogável por até 30 dias a pedido',
    destaque: true,
  },
  { data: '2027-03-28', texto: 'Até esta data, no mínimo, estas informações ficam publicadas' },
];

export const CONSULTA = [
  {
    titulo: 'Plano de trabalho assinado',
    texto: 'Conferência de autenticidade no portal de parcerias do Governo do Distrito Federal.',
    href: 'https://parcerias.df.gov.br/consulta/arquivos_assinados/chave/35aedd9c9cc66bda5ed38eabe3fdbcc7',
  },
  {
    titulo: 'Pasta de prestação de contas',
    texto: 'Endereço de transparência indicado no plano de trabalho, no Google Drive.',
    href: 'https://drive.google.com/drive/folders/1srm2T8b0Xy0cP2y2c9_jk_Nr_BO8J47l',
  },
];

export const SECOES = [
  { id: 'parceria', label: 'Parceria' },
  { id: 'recursos', label: 'Recursos' },
  { id: 'notas', label: 'Notas fiscais' },
  { id: 'equipe', label: 'Equipe' },
  { id: 'metas', label: 'Metas' },
  { id: 'contas', label: 'Prestação de contas' },
  { id: 'documentos', label: 'Documentos' },
];
