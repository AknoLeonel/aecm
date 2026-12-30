import { useCallback, useEffect, useState } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Modal from './Modal.jsx';
import ContactForm from './ContactForm.jsx';
import { useTheme } from '../hooks/useTheme.js';
import { iniciarReveal } from '../lib/reveal.js';

// Estrutura comum às páginas. `children` recebe a função que abre o formulário em janela.
export default function Layout({ children, cabecalhoFixo, atual, conferido }) {
  const alternarTema = useTheme();
  const [modal, setModal] = useState({ open: false, key: 0 });

  useEffect(() => iniciarReveal(), []);

  const abrir = useCallback((dados) => setModal((m) => ({ ...dados, open: true, key: m.key + 1 })), []);
  const fechar = useCallback(() => setModal((m) => ({ ...m, open: false })), []);
  const abrirVoluntario = () =>
    abrir({
      title: 'Faça parte do movimento',
      description: 'Seja voluntário, apoie um projeto ou proponha uma parceria.',
      interest: 'voluntario',
      message: '',
    });

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-[60] rounded-lg bg-petroleo px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Pular para o conteúdo
      </a>
      <Header onToggleTheme={alternarTema} onOpenJoin={abrirVoluntario} fixo={cabecalhoFixo} atual={atual} />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        {typeof children === 'function' ? children(abrir) : children}
      </main>
      <Footer conferido={conferido} />
      <Modal open={modal.open} onClose={fechar} title={modal.title} description={modal.description}>
        {modal.key > 0 && (
          <ContactForm key={modal.key} initialInterest={modal.interest} initialMessage={modal.message} autoFocus />
        )}
      </Modal>
    </>
  );
}
