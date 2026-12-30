import { ArrowRight, Download, ExternalLink, Mail } from 'lucide-react';
import { DOCUMENTS, FULL_ADDRESS, INSTITUTION } from '../data/institution.js';

// Consulta pública oficial do CNPJ, para que qualquer pessoa confirme a situação cadastral.
const RECEITA_URL = 'https://solucoes.receita.fazenda.gov.br/Servicos/cnpjreva/Cnpjreva_Solicitacao.asp';

const CADASTRO = [
  { rotulo: 'Razão social', valor: INSTITUTION.fullName },
  { rotulo: 'CNPJ', valor: INSTITUTION.cnpj },
  { rotulo: 'Fundação', valor: INSTITUTION.founded },
  { rotulo: 'Natureza jurídica', valor: 'Associação privada sem fins lucrativos' },
  { rotulo: 'Sede', valor: FULL_ADDRESS },
];

export default function Transparency() {
  return (
    <section id="transparencia" aria-labelledby="transparencia-titulo" className="secao">
      <div className="container-page">
        <div data-reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="transparencia-titulo" className="h-section">
              Contas abertas para a comunidade
            </h2>
            <p className="mt-4 max-w-[62ch] text-mut">
              Confira os dados da associação, peça documentos e acompanhe cada real do projeto Mundo Azul.
            </p>
          </div>
          <a href="/mundo-azul/" className="btn-primary shrink-0">
            Transparência do Mundo Azul
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div data-reveal>
            <h3 className="text-xl">Dados cadastrais</h3>
            <dl className="mt-4 border-b border-linha">
              {CADASTRO.map((f) => (
                <div key={f.rotulo} className="border-t border-linha py-3">
                  <dt className="rotulo">{f.rotulo}</dt>
                  <dd className="font-semibold">{f.valor}</dd>
                </div>
              ))}
            </dl>
            <a href={RECEITA_URL} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-flex min-h-[44px] items-center gap-2">
              Verificar na Receita Federal
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">(abre em nova aba)</span>
            </a>
          </div>

          <div data-reveal>
            <h3 className="text-xl">Documentos institucionais</h3>
            <ul className="mt-4 border-b border-linha">
              {DOCUMENTS.map((doc) => {
                const Icone = doc.file ? Download : Mail;
                const href =
                  doc.file ??
                  `mailto:${INSTITUTION.emails[0]}?subject=${encodeURIComponent(`Solicitação de documento: ${doc.title}`)}`;
                return (
                  <li key={doc.id} className="flex items-center justify-between gap-4 border-t border-linha py-3">
                    <div>
                      <p className="font-semibold">{doc.title}</p>
                      <p className="rotulo">{doc.description}</p>
                    </div>
                    <a href={href} download={doc.file ? true : undefined} className="link inline-flex min-h-[44px] shrink-0 items-center gap-2">
                      <Icone className="h-4 w-4" aria-hidden="true" />
                      {doc.file ? 'Baixar' : 'Solicitar'}
                      <span className="sr-only">
                        {doc.title} {doc.file ? '(PDF)' : 'por e-mail'}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
