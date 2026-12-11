import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, UserPlus } from 'lucide-react';
import { useChat } from '../context/ChatContext';

function NewChatPage() {
  const { createChat } = useChat();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [initialMessage, setInitialMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (name.trim().length < 2) {
      setError('Por favor, ingresá un nombre de al menos 2 caracteres.');
      return;
    }

    const newChatId = createChat({ name, phone, initialMessage });
    navigate(`/chat/${newChatId}`);
  };

  return (
    <div className="subpage-shell">
      <div className="subpage-card">
        <header className="subpage-header">
          <Link
            to="/"
            className="icon-btn"
            aria-label="Volver a los chats"
            title="Volver"
          >
            <ArrowLeft size={20} />
          </Link>
          <h1 className="subpage-title">Nuevo chat</h1>
        </header>

        <form className="form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="contact-name" className="form-label">
              Nombre del contacto *
            </label>
            <input
              id="contact-name"
              type="text"
              className="form-input"
              placeholder="Ej: María Pérez"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-phone" className="form-label">
              Teléfono o descripción
            </label>
            <input
              id="contact-phone"
              type="text"
              className="form-input"
              placeholder="Ej: +54 9 11 1234-5678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="initial-message" className="form-label">
              Mensaje inicial (opcional)
            </label>
            <textarea
              id="initial-message"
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
            <Link to="/" className="btn btn--secondary">
              Cancelar
            </Link>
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

export default NewChatPage;
