import { MessageSquarePlus, MessagesSquare } from 'lucide-react';

function EmptyChat({ onOpenNewChat }) {
  return (
    <section className="empty-chat" aria-label="Inicio">
      <div className="empty-chat__card">
        <div className="empty-chat__icon" aria-hidden="true">
          <MessagesSquare size={46} />
        </div>
        <h1 className="empty-chat__title">ChatLink</h1>
        <p className="empty-chat__subtitle">
          Elegí un chat de la izquierda para leer los mensajes o iniciá una
          conversación nueva.
        </p>
        <button
          type="button"
          className="btn btn--primary"
          onClick={onOpenNewChat}
        >
          <MessageSquarePlus size={18} />
          <span>Nuevo chat</span>
        </button>
      </div>
    </section>
  );
}

export default EmptyChat;
