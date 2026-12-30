# AECM – Associação Esporte e Cultura em Movimento

Site da AECM: página inicial (`/`) e transparência do projeto Mundo Azul (`/mundo-azul/`).
React 19, Vite e Tailwind CSS. O build grava o conteúdo pronto no HTML, para buscadores e celulares.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run check    # confere se os valores do Mundo Azul fecham entre si
npm run build    # confere os dados e gera dist/
npm run preview  # abre o resultado do build
```

Na Vercel, importe o repositório: `vercel.json` já traz as configurações.

## Onde editar o conteúdo

`src/data/mundo-azul.js`: termo de fomento, itens, notas fiscais, equipe, metas e prazos.
Os sete campos ainda sem informação ficam no topo, em `PENDENTES`. Troque `null` pelo texto e o aviso
"A informar" some da página:

1. Data de assinatura
2. Data de liberação do recurso
3. Comprovantes de pagamento
4. Resultados alcançados
5. Data de apresentação da prestação de contas
6. Situação da análise pela SEL/DF
7. Resultado da análise

Não altere valores ou datas sem conferir o plano de trabalho e as notas fiscais. Ao conferir de novo,
atualize `CONFERIDO_EM`. Se uma soma não fechar, o build para e diz qual.

`src/data/institution.js`: CNPJ, endereço, contatos, áreas de atuação, agenda e documentos.

- `EVENTS`: datas `AAAA-MM-DD`. Eventos passados somem sozinhos e, sem eventos futuros, a seção não aparece.
- `DOCUMENTS`: coloque o PDF em `public/docs/` e preencha `file: '/docs/arquivo.pdf'`. Sem arquivo, o botão
  vira "Solicitar" por e-mail.

Título, descrição e dados estruturados (Schema.org) ficam em `index.html` e `mundo-azul/index.html`.
O endereço `https://www.aecm.com.br` aparece neles, em `public/robots.txt` e em `public/sitemap.xml`.

## Marca

Cores em `tailwind.config.js` e `src/index.css`, conforme o manual da AECM. A logomarca fica sempre sobre
branco, com 56 a 190 px de altura, sem sombra e sem giro. Não use texto branco sobre turquesa ou ciano.

## Formulário de contato

Sem configuração, o formulário abre o WhatsApp ou o e-mail com a mensagem escrita. Para receber direto na
caixa de entrada, crie um formulário no [Formspree](https://formspree.io) (ou similar) e defina:

```bash
# .env
VITE_FORM_ENDPOINT=https://formspree.io/f/SEU_ID
```

## Acessibilidade

Link para pular ao conteúdo, foco visível, erros anunciados por leitor de tela e alvos de toque de 44 px.
As animações rodam uma vez, sem repetição, e se desligam quando o sistema pede menos movimento.
Sem JavaScript, todo o conteúdo continua legível.
