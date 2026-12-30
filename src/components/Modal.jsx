import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

// <dialog> nativo: foco preso, Esc fecha e o foco volta ao botão de origem sem código extra.
export default function Modal({ open, onClose, title, description, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialogo = ref.current;
    if (open && !dialogo.open) {
      dialogo.showModal();
      dialogo.querySelector('[data-autofocus]')?.focus();
    }
    if (!open && dialogo.open) dialogo.close();
  }, [open]);

  // Compara com o retângulo da janela: a barra de rolagem também é "alvo" do <dialog>.
  const fecharNoFundo = (e) => {
    const { left, right, top, bottom } = ref.current.getBoundingClientRect();
    const dentro = e.clientX >= left && e.clientX <= right && e.clientY >= top && e.clientY <= bottom;
    if (e.target === ref.current && !dentro) ref.current.close();
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onMouseDown={fecharNoFundo}
      aria-labelledby="modal-titulo"
      aria-describedby={description ? 'modal-descricao' : undefined}
      className="modal mx-auto mb-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto overscroll-contain rounded-t-2xl bg-fundo p-0 text-ink sm:my-auto sm:max-w-xl sm:rounded-2xl"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="modal-titulo" className="text-2xl">
              {title}
            </h2>
            {description && (
              <p id="modal-descricao" className="mt-1 text-mut">
                {description}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-lg transition-colors hover:bg-link/10"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </dialog>
  );
}
