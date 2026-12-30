const numero = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const reais = (valor) => `R$\u00a0${numero.format(valor)}`;
export const dataBR = (iso) => iso.split('-').reverse().join('/');
export const porcento = (parte, total) => `${((parte / total) * 100).toFixed(1).replace('.', ',')}%`;
