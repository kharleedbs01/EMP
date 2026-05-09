import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import toast from 'react-hot-toast';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (user) {
      api.get(`/notifications/${user._id}`)
        .then(({ data }) => setUnread(data.unreadCount))
        .catch(() => {});
    }
  }, [user, location.pathname]);

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 999,
      background: scrolled ? 'rgba(10, 77, 46, 0.97)' : 'var(--green-dark)',
      backdropFilter: 'blur(10px)',
      boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.2)' : 'none',
      transition: 'all 0.3s ease',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{ width: 38, height: 38, background: 'var(--gold)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700, color: 'var(--green-dark)' }}>E</div>
          <span style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, fontWeight: 700, color: 'white', letterSpacing: '-0.3px' }}>EmpowerHub</span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }} className="desktop-nav">
          {[
            { to: '/', label: 'Home' },
            { to: '/programs', label: 'Programs' },
            { to: '/about', label: 'About' },
            { to: '/contact', label: 'Contact' },
            { to: '/donate', label: '❤️ Donate' },
          ].map(link => (
            <Link key={link.to} to={link.to} style={{
              color: location.pathname === link.to ? 'var(--gold-light)' : 'rgba(255,255,255,0.85)',
              padding: '6px 12px',
              borderRadius: 8,
              fontSize: 14,
              fontWeight: 500,
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.1)'}
              onMouseLeave={e => e.target.style.background = 'transparent'}
            >{link.label}</Link>
          ))}
        </div>

        {/* Auth buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {user ? (
            <>
              {user.role === 'admin' ? (
                <Link to="/admin" className="btn btn-sm" style={{ background: 'var(--gold)', color: 'var(--green-dark)', borderColor: 'var(--gold)', fontWeight: 700 }}>⚙ Admin</Link>
              ) : (
                <Link to="/dashboard" className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)' }}>Dashboard</Link>
              )}
              {user.role !== 'admin' && (
                <Link to="/dashboard/notifications" style={{ position: 'relative', color: 'white', display: 'flex', alignItems: 'center', padding: '6px 10px' }}>
                  🔔
                  {unread > 0 && (
                    <span style={{ position: 'absolute', top: 2, right: 2, background: 'var(--danger)', color: 'white', borderRadius: '50%', width: 16, height: 16, fontSize: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{unread}</span>
                  )}
                </Link>
              )}
              <button onClick={handleLogout} style={{ background: 'rgba(220,38,38,0.2)', color: '#fca5a5', border: '1px solid rgba(220,38,38,0.4)', padding: '6px 14px', borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, fontWeight: 500, padding: '6px 12px' }}>Login</Link>
              <Link to="/register" className="btn btn-sm" style={{ background: 'var(--gold)', color: 'var(--green-dark)', border: 'none', fontWeight: 700 }}>Register Free</Link>
            </>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
