import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ChatProvider } from './context/ChatContext';
import HomePage from './pages/HomePage';
import NewChatPage from './pages/NewChatPage';
import ProfilePage from './pages/ProfilePage';

function App() {
  return (
    <ChatProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/chat/:chatId" element={<HomePage />} />
          <Route path="/nuevo-chat" element={<NewChatPage />} />
          <Route path="/perfil" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ChatProvider>
  );
}

export default App;
