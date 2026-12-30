// Grava o conteúdo das páginas dentro do HTML final, para buscadores e para abrir rápido no celular.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const MARCA = '<!--app-->';
const { render } = await import(pathToFileURL(resolve('.ssr/entry-server.js')).href);

for (const [pagina, arquivo] of [
  ['home', 'dist/index.html'],
  ['mundo-azul', 'dist/mundo-azul/index.html'],
]) {
  const html = await readFile(arquivo, 'utf8');
  if (!html.includes(MARCA)) throw new Error(`${arquivo} não tem ${MARCA}`);
  await writeFile(arquivo, html.replace(MARCA, () => render(pagina)));
  console.log(`Pré-renderizado: ${arquivo}`);
}
await rm('.ssr', { recursive: true, force: true });
