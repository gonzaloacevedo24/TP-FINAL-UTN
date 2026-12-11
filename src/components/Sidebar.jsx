import { Link, useSearchParams } from 'react-router-dom';
import { MessageSquarePlus, Moon, Search, Sun, User, X } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import Avatar from './Avatar';
import ChatItem from './ChatItem';

function Sidebar({ activeChatId, onOpenNewChat }) {
  const { chats, userProfile, theme, toggleTheme } = useChat();
  const [searchParams, setSearchParams] = useSearchParams();

  const searchQuery = searchParams.get('q') || '';
  const filterType = searchParams.get('filter') || 'all';

  const handleSearchChange = (event) => {
    const value = event.target.value;
    const nextParams = new URLSearchParams(searchParams);
    if (value) {
      nextParams.set('q', value);
    } else {
      nextParams.delete('q');
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleClearSearch = () => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('q');
    setSearchParams(nextParams, { replace: true });
  };

  const handleFilterChange = (nextFilter) => {
    const nextParams = new URLSearchParams(searchParams);
    if (nextFilter === 'all') {
      nextParams.delete('filter');
    } else {
      nextParams.set('filter', nextFilter);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const filteredChats = chats.filter((chat) => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const matchesName = chat.name.toLowerCase().includes(normalizedQuery);
    const matchesMessage = chat.messages.some((msg) =>
      msg.text.toLowerCase().includes(normalizedQuery)
    );
    const matchesSearch = !normalizedQuery || matchesName || matchesMessage;
    const matchesFilter =
      filterType === 'unread' ? chat.unreadCount > 0 : true;

    return matchesSearch && matchesFilter;
  });

  return (
    <aside className="sidebar" aria-label="Lista de conversaciones">
      <header className="sidebar__header">
        <Link
          to="/perfil"
          className="sidebar__user-link"
          title="Ir a mi perfil"
          aria-label="Editar mi perfil"
        >
          <Avatar name={userProfile.name} color="#1d4ed8" size={40} />
          <div className="sidebar__user-info">
            <span className="sidebar__user-name">{userProfile.name}</span>
            <span className="sidebar__user-status">{userProfile.status}</span>
          </div>
        </Link>

        <div className="sidebar__actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={
              theme === 'light'
                ? 'Activar modo oscuro'
                : 'Activar modo claro'
            }
            title={theme === 'light' ? 'Modo oscuro' : 'Modo claro'}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <Link
            to="/perfil"
            className="icon-btn"
            aria-label="Mi perfil"
            title="Mi perfil"
          >
            <User size={20} />
          </Link>

          <button
            type="button"
            className="icon-btn icon-btn--primary"
            onClick={onOpenNewChat}
            aria-label="Nuevo chat"
            title="Nuevo chat"
          >
            <MessageSquarePlus size={20} />
          </button>
        </div>
      </header>

      <div className="sidebar__search-box">
        <div className="search-input-wrapper">
          <Search size={18} className="search-input-icon" aria-hidden="true" />
          <label htmlFor="chat-search" className="sr-only">
            Buscar chat o mensaje
          </label>
          <input
            id="chat-search"
            type="search"
            className="search-input"
            placeholder="Buscar chat o mensaje..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={handleClearSearch}
              aria-label="Limpiar búsqueda"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="filter-pills" role="group" aria-label="Filtrar chats">
          <button
            type="button"
            className={`filter-pill ${filterType === 'all' ? 'filter-pill--active' : ''}`}
            onClick={() => handleFilterChange('all')}
          >
            Todos
          </button>
          <button
            type="button"
            className={`filter-pill ${filterType === 'unread' ? 'filter-pill--active' : ''}`}
            onClick={() => handleFilterChange('unread')}
          >
            No leídos
          </button>
        </div>
      </div>

      <nav className="sidebar__list" aria-label="Chats">
        {filteredChats.length > 0 ? (
          filteredChats.map((chat) => (
            <ChatItem
              key={chat.id}
              chat={chat}
              isActive={chat.id === activeChatId}
            />
          ))
        ) : (
          <div className="sidebar__empty">
            <p>No se encontraron chats con ese criterio.</p>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={onOpenNewChat}
            >
              Crear nuevo chat
            </button>
          </div>
        )}
      </nav>
    </aside>
  );
}

export default Sidebar;
