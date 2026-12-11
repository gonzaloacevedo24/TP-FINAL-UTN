import { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_CHATS, INITIAL_USER } from '../data/initialChats';

const ChatContext = createContext();

const STORAGE_KEYS = {
  CHATS: 'chatlink_gonzalo_chats_v1',
  USER: 'chatlink_gonzalo_user_v1',
  THEME: 'chatlink_gonzalo_theme_v1',
};

const AVATAR_COLORS = ['#1d4ed8', '#0f766e', '#6d28d9', '#b45309', '#be123c', '#0369a1'];

function getCurrentTime() {
  return new Date().toLocaleTimeString('es-AR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function ChatProvider({ children }) {
  const [chats, setChats] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CHATS);
      return saved ? JSON.parse(saved) : INITIAL_CHATS;
    } catch {
      return INITIAL_CHATS;
    }
  });

  const [userProfile, setUserProfile] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : INITIAL_USER;
    } catch {
      return INITIAL_USER;
    }
  });

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CHATS, JSON.stringify(chats));
    } catch {
      // noop
    }
  }, [chats]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(userProfile));
    } catch {
      // noop
    }
  }, [userProfile]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {
      // noop
    }
  }, [theme]);

  const sendMessage = (chatId, text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const newMessage = {
      id: `m-${Date.now()}`,
      text: trimmed,
      sender: 'me',
      time: getCurrentTime(),
    };

    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              unreadCount: 0,
              messages: [...chat.messages, newMessage],
            }
          : chat
      )
    );
  };

  const markAsRead = (chatId) => {
    setChats((prevChats) =>
      prevChats.map((chat) =>
        chat.id === chatId && chat.unreadCount > 0
          ? { ...chat, unreadCount: 0 }
          : chat
      )
    );
  };

  const createChat = ({ name, phone, initialMessage }) => {
    const newId = `${Date.now()}`;
    const color = AVATAR_COLORS[chats.length % AVATAR_COLORS.length];
    const messages = initialMessage?.trim()
      ? [
          {
            id: `m-${Date.now()}`,
            text: initialMessage.trim(),
            sender: 'me',
            time: getCurrentTime(),
          },
        ]
      : [];

    const newChat = {
      id: newId,
      name: name.trim(),
      phone: phone.trim() || 'Contacto nuevo',
      status: 'En línea',
      avatarColor: color,
      unreadCount: 0,
      messages,
    };

    setChats((prevChats) => [newChat, ...prevChats]);
    return newId;
  };

  const updateProfile = ({ name, status, phone }) => {
    setUserProfile((prev) => ({
      ...prev,
      name: name.trim() || prev.name,
      status: status.trim() || prev.status,
      phone: phone.trim() || prev.phone,
    }));
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ChatContext.Provider
      value={{
        chats,
        userProfile,
        theme,
        sendMessage,
        markAsRead,
        createChat,
        updateProfile,
        toggleTheme,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat debe usarse dentro de un ChatProvider');
  }
  return context;
}
