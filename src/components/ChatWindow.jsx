import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import Avatar from './Avatar';
import MessageBubble from './MessageBubble';

function ChatWindow({ chat }) {
  const { sendMessage, markAsRead } = useChat();
  const [messageText, setMessageText] = useState('');
  const [searchParams] = useSearchParams();
  const messagesEndRef = useRef(null);

  const queryString = searchParams.toString();
  const backUrl = queryString ? `/?${queryString}` : '/';

  useEffect(() => {
    if (chat?.id && chat.unreadCount > 0) {
      markAsRead(chat.id);
    }
  }, [chat?.id, chat?.unreadCount, markAsRead]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat?.id, chat?.messages?.length]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!messageText.trim()) return;
    sendMessage(chat.id, messageText);
    setMessageText('');
  };

  return (
    <section className="chat-window" aria-label={`Conversación con ${chat.name}`}>
      <header className="chat-window__header">
        <Link
          to={backUrl}
          className="icon-btn chat-window__back-btn"
          aria-label="Volver a la lista de chats"
        >
          <ArrowLeft size={20} />
        </Link>

        <Avatar name={chat.name} color={chat.avatarColor} size={40} />

        <div className="chat-window__contact-info">
          <h1 className="chat-window__contact-name">{chat.name}</h1>
          <p className="chat-window__contact-status">
            {chat.status} · {chat.phone}
          </p>
        </div>
      </header>

      <div className="chat-window__messages">
        {chat.messages.length > 0 ? (
          chat.messages.map((msg) => <MessageBubble key={msg.id} message={msg} />)
        ) : (
          <div className="chat-window__no-messages">
            <p>Todavía no hay mensajes en esta conversación. ¡Escribí el primero!</p>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-window__form" onSubmit={handleSubmit}>
        <label htmlFor="message-input" className="sr-only">
          Escribir un mensaje
        </label>
        <input
          id="message-input"
          type="text"
          className="chat-window__input"
          placeholder="Escribí un mensaje..."
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          autoComplete="off"
        />
        <button
          type="submit"
          className="btn btn--primary chat-window__send-btn"
          disabled={!messageText.trim()}
          aria-label="Enviar mensaje"
        >
          <Send size={18} />
          <span className="chat-window__send-label">Enviar</span>
        </button>
      </form>
    </section>
  );
}

export default ChatWindow;
