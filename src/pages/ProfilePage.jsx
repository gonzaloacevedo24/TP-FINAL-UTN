import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, Moon, Save, Sun } from 'lucide-react';
import { useChat } from '../context/ChatContext';
import Avatar from '../components/Avatar';

function ProfilePage() {
  const { userProfile, updateProfile, theme, toggleTheme } = useChat();

  const [name, setName] = useState(userProfile.name);
  const [status, setStatus] = useState(userProfile.status);
  const [phone, setPhone] = useState(userProfile.phone);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    updateProfile({ name, status, phone });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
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
          <h1 className="subpage-title">Mi perfil</h1>
        </header>

        <div className="profile-preview">
          <Avatar name={name || userProfile.name} color="#1d4ed8" size={76} />
          <div>
            <p className="profile-preview__name">
              {name || userProfile.name}
            </p>
            <p className="profile-preview__status">
              {status || userProfile.status}
            </p>
          </div>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="profile-name" className="form-label">
              Tu nombre
            </label>
            <input
              id="profile-name"
              type="text"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="profile-status" className="form-label">
              Estado
            </label>
            <input
              id="profile-status"
              type="text"
              className="form-input"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="profile-phone" className="form-label">
              Teléfono
            </label>
            <input
              id="profile-phone"
              type="text"
              className="form-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="theme-box">
            <div>
              <p className="theme-box__title">Apariencia accesible</p>
              <p className="theme-box__subtitle">
                Tema actual: {theme === 'light' ? 'Claro' : 'Oscuro'}
              </p>
            </div>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={toggleTheme}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              <span>{theme === 'light' ? 'Modo oscuro' : 'Modo claro'}</span>
            </button>
          </div>

          {saved && (
            <p className="form-success" role="status">
              <Check size={16} />
              <span>¡Perfil actualizado correctamente!</span>
            </p>
          )}

          <div className="form-actions">
            <Link to="/" className="btn btn--secondary">
              Volver al chat
            </Link>
            <button type="submit" className="btn btn--primary">
              <Save size={18} />
              <span>Guardar cambios</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProfilePage;
