import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, X } from 'lucide-react';
import { useChat } from '../context/ChatContext';

function NewChatModal({ onClose }) {
  const { createChat } = useChat();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [initialMessage, setInitialMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (name.trim().length < 2) {
      setError('Por favor, ingresá un nombre de al menos 2 caracteres.');
      return;
    }

    const newChatId = createChat({ name, phone, initialMessage });
    onClose();
    navigate(`/chat/${newChatId}`);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-chat-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h2 id="new-chat-modal-title" className="modal-title">
            Nuevo chat
          </h2>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Cerrar ventana"
            title="Cerrar"
          >
            <X size={20} />
          </button>
        </header>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="modal-contact-name" className="form-label">
              Nombre del contacto *
            </label>
            <input
              id="modal-contact-name"
              type="text"
              className="form-input"
              placeholder="Ej: Lucas"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              autoFocus
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="modal-contact-phone" className="form-label">
              Teléfono o descripción
            </label>
            <input
              id="modal-contact-phone"
              type="text"
              className="form-input"
              placeholder="Ej: +54 9 11 1234-5678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="modal-initial-message" className="form-label">
              Mensaje inicial (opcional)
            </label>
            <textarea
              id="modal-initial-message"
              className="form-input form-textarea"
              placeholder="Escribí un saludo para iniciar la conversación..."
              rows={3}
              value={initialMessage}
              onChange={(e) => setInitialMessage(e.target.value)}
            />
          </div>

          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn btn--secondary"
              onClick={onClose}
            >
              Cancelar
            </button>
            <button type="submit" className="btn btn--primary">
              <UserPlus size={18} />
              <span>Crear chat</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NewChatModal;
