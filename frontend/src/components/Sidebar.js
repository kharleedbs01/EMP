import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const userLinks = [
  { to: '/dashboard', icon: '🏠', label: 'Dashboard' },
  { to: '/programs', icon: '📚', label: 'Browse Programs' },
  { to: '/dashboard/applications', icon: '📝', label: 'My Applications' },
  { to: '/dashboard/notifications', icon: '🔔', label: 'Notifications' },
  { to: '/dashboard/chat', icon: '💬', label: 'Chat with Admin' },
  { to: '/dashboard/feedback', icon: '📩', label: 'Feedback' },
];

const adminLinks = [
  { to: '/admin', icon: '📊', label: 'Dashboard' },
  { to: '/admin/programs', icon: '📚', label: 'Manage Programs' },
  { to: '/admin/programs/new', icon: '➕', label: 'Add Program' },
  { to: '/admin/applications', icon: '📋', label: 'Applications' },
  { to: '/admin/users', icon: '👥', label: 'Users' },
  { to: '/admin/analytics', icon: '📈', label: 'Analytics' },
  { to: '/admin/announcements', icon: '📢', label: 'Announcements' },
  { to: '/admin/feedback', icon: '💬', label: 'Feedback' },
  { to: '/admin/chat', icon: '🗨️', label: 'Chat Panel' },
  { to: '/admin/donations', icon: '💳', label: 'Donations' },
];

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const links = user?.role === 'admin' ? adminLinks : userLinks;

  const handleLogout = () => {
    logout();
    toast.success('Logged out');
    navigate('/');
  };

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{ width: 36, height: 36, background: 'var(--gold)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, color: 'var(--blue-dark)' }}>E</div>
          <span style={{ fontFamily: 'Playfair Display, serif', fontSize: 17, fontWeight: 700, color: 'white' }}>EmpowerHub</span>
        </Link>
      </div>

      {/* User info */}
      <div style={{ padding: '18px 20px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ width: 42, height: 42, background: 'linear-gradient(135deg, var(--green), var(--blue))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, color: 'white', marginBottom: 10 }}>
          {user?.name?.[0]?.toUpperCase()}
        </div>
        <div style={{ color: 'white', fontSize: 14, fontWeight: 600 }}>{user?.name}</div>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>{user?.email}</div>
        <span style={{ display: 'inline-block', marginTop: 6, background: user?.role === 'admin' ? 'var(--gold)' : 'var(--green-mid)', color: user?.role === 'admin' ? 'var(--blue-dark)' : 'white', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 12, textTransform: 'uppercase' }}>
          {user?.role}
        </span>
      </div>

      {/* Nav links */}
      <nav style={{ padding: '12px 0' }}>
        {links.map(link => {
          const active = location.pathname === link.to;
          return (
            <Link key={link.to} to={link.to} style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '11px 20px',
              color: active ? 'white' : 'rgba(255,255,255,0.55)',
              background: active ? 'rgba(255,255,255,0.12)' : 'transparent',
              borderLeft: active ? '3px solid var(--gold)' : '3px solid transparent',
              fontSize: 14,
              fontWeight: active ? 600 : 400,
              transition: 'all 0.2s',
              textDecoration: 'none',
            }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
            >
              <span style={{ fontSize: 16 }}>{link.icon}</span>
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div style={{ position: 'absolute', bottom: 0, width: '100%', padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,0.55)', fontSize: 13, marginBottom: 10, textDecoration: 'none' }}>🌐 Visit Site</Link>
        <button onClick={handleLogout} style={{ width: '100%', background: 'rgba(220,38,38,0.15)', color: '#fca5a5', border: '1px solid rgba(220,38,38,0.3)', padding: '10px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
          🚪 Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
