import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useChat } from '../context/ChatContext';
import Sidebar from '../components/Sidebar';
import ChatWindow from '../components/ChatWindow';
import EmptyChat from '../components/EmptyChat';
import NewChatModal from '../components/NewChatModal';

function HomePage() {
  const { chatId } = useParams();
  const { chats } = useChat();
  const [isNewChatOpen, setIsNewChatOpen] = useState(false);

  const activeChat = chatId
    ? chats.find((chat) => chat.id === chatId)
    : null;

  return (
    <div className="app-shell">
      <div
        className={`app-layout ${activeChat ? 'app-layout--has-chat' : ''}`}
      >
        <Sidebar
          activeChatId={activeChat?.id || null}
          onOpenNewChat={() => setIsNewChatOpen(true)}
        />

        <main className="main-panel">
          {activeChat ? (
            <ChatWindow chat={activeChat} />
          ) : (
            <EmptyChat onOpenNewChat={() => setIsNewChatOpen(true)} />
          )}
        </main>
      </div>

      {isNewChatOpen && (
        <NewChatModal onClose={() => setIsNewChatOpen(false)} />
      )}
    </div>
  );
}

export default HomePage;
