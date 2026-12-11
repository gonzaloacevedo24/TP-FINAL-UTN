import { Link, useSearchParams } from 'react-router-dom';
import Avatar from './Avatar';

function ChatItem({ chat, isActive }) {
  const [searchParams] = useSearchParams();
  const lastMessage = chat.messages[chat.messages.length - 1];
  const queryString = searchParams.toString();
  const targetUrl = queryString
    ? `/chat/${chat.id}?${queryString}`
    : `/chat/${chat.id}`;

  return (
    <Link
      to={targetUrl}
      className={`chat-item ${isActive ? 'chat-item--active' : ''}`}
      aria-current={isActive ? 'page' : undefined}
    >
      <Avatar name={chat.name} color={chat.avatarColor} size={46} />

      <div className="chat-item__body">
        <div className="chat-item__top">
          <span className="chat-item__name">{chat.name}</span>
          <span className="chat-item__time">
            {lastMessage ? lastMessage.time : ''}
          </span>
        </div>

        <div className="chat-item__bottom">
          <p className="chat-item__preview">
            {lastMessage
              ? `${lastMessage.sender === 'me' ? 'Tú: ' : ''}${lastMessage.text}`
              : 'Sin mensajes todavía'}
          </p>

          {chat.unreadCount > 0 && (
            <span
              className="chat-item__badge"
              aria-label={`${chat.unreadCount} mensajes sin leer`}
            >
              {chat.unreadCount}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}

export default ChatItem;
