import { CheckCheck } from 'lucide-react';

function MessageBubble({ message }) {
  const isMe = message.sender === 'me';

  return (
    <div className={`message-row ${isMe ? 'message-row--me' : 'message-row--contact'}`}>
      <div className={`message-bubble ${isMe ? 'message-bubble--me' : 'message-bubble--contact'}`}>
        <p className="message-bubble__text">{message.text}</p>
        <div className="message-bubble__meta">
          <span className="message-bubble__time">{message.time}</span>
          {isMe && (
            <CheckCheck
              size={15}
              className="message-bubble__checks"
              aria-label="Leído"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default MessageBubble;
