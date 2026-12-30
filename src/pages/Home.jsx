import { ArrowRight, MessageCircle } from 'lucide-react';
import Layout from '../components/Layout.jsx';
import Abertura from '../components/Abertura.jsx';
import ProjetoDestaque from '../components/ProjetoDestaque.jsx';
import About from '../components/About.jsx';
import Areas from '../components/Areas.jsx';
import Agenda from '../components/Agenda.jsx';
import Transparency from '../components/Transparency.jsx';
import Contact from '../components/Contact.jsx';
import { whatsappLink } from '../data/institution.js';
import { dataBR } from '../lib/format.js';

export default function Home() {
  return (
    <Layout>
      {(abrirFormulario) => (
        <>
          <Abertura id="inicio" titulo="Esporte e cultura em movimento no Distrito Federal">
            <p className="anim-sobe mt-5 max-w-[46ch] text-lg" style={{ '--d': '0.1s' }}>
              A AECM leva esporte, arte e inclusão a crianças, jovens e famílias. No projeto Mundo Azul, karatê e
              capoeira são adaptados para crianças e adolescentes com autismo.
            </p>
            <div className="anim-sobe mt-8 flex flex-col gap-3 sm:flex-row" style={{ '--d': '0.2s' }}>
              <a href="/mundo-azul/" className="btn-claro">
                Conhecer o Mundo Azul
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-contorno">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Falar no WhatsApp
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </div>
          </Abertura>
          <ProjetoDestaque />
          <About />
          <Areas />
          <Agenda
            onSignup={(evt) =>
              abrirFormulario({
                title: 'Inscrição no evento',
                description: evt.title,
                interest: 'inscricao',
                message: `Quero me inscrever em: ${evt.title} (${dataBR(evt.date)}).`,
              })
            }
          />
          <Transparency />
          <Contact />
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar com a AECM no WhatsApp (abre em nova aba)"
            className="anim-sobe nao-imprime fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full border-2 border-white bg-petroleo text-white transition-transform active:scale-90 md:hidden"
            style={{ '--d': '1.2s' }}
          >
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
          </a>
        </>
      )}
    </Layout>
  );
}
