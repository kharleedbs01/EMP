import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const typeIcon = { info: 'ℹ️', success: '🎉', warning: '⚠️', error: '❌' };

const UserNotifications = () => {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unread, setUnread] = useState(0);

  const fetchNotifications = () => {
    api.get(`/notifications/${user._id}`)
      .then(({ data }) => {
        setNotifications(data.notifications);
        setUnread(data.unreadCount);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchNotifications(); }, []);

  const markRead = async (id) => {
    try {
      await api.put(`/notifications/${id}`);
      setNotifications(n => n.map(notif => notif._id === id ? { ...notif, read: true } : notif));
      setUnread(u => Math.max(0, u - 1));
    } catch (e) { console.error(e); }
  };

  const markAllRead = async () => {
    try {
      await api.put(`/notifications/markall/${user._id}`);
      setNotifications(n => n.map(notif => ({ ...notif, read: true })));
      setUnread(0);
      toast.success('All notifications marked as read');
    } catch (e) { console.error(e); }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
          <div>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28 }}>
              Notifications {unread > 0 && <span style={{ background: 'var(--danger)', color: 'white', borderRadius: '50%', width: 28, height: 28, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, verticalAlign: 'middle', marginLeft: 8 }}>{unread}</span>}
            </h1>
            <p style={{ color: 'var(--gray-500)', marginTop: 4 }}>Stay updated on your applications and announcements</p>
          </div>
          {unread > 0 && (
            <button className="btn btn-outline btn-sm" onClick={markAllRead}>
              ✅ Mark All Read
            </button>
          )}
        </div>

        {loading ? (
          <div className="loading-center"><div className="spinner"></div></div>
        ) : notifications.length === 0 ? (
          <div className="empty-state">
            <div className="icon">🔔</div>
            <h3>No notifications yet</h3>
            <p>You'll see updates about your applications here</p>
          </div>
        ) : (
          <div style={{ maxWidth: 700, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {notifications.map(n => (
              <div key={n._id}
                onClick={() => !n.read && markRead(n._id)}
                style={{
                  display: 'flex', gap: 16, padding: '16px 20px',
                  background: n.read ? 'white' : 'var(--blue-soft)',
                  border: `1px solid ${n.read ? 'var(--gray-100)' : 'var(--blue-light)'}`,
                  borderRadius: 12, cursor: n.read ? 'default' : 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { if (!n.read) e.currentTarget.style.transform = 'translateX(4px)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; }}
              >
                <div style={{ fontSize: 24, lineHeight: 1.2 }}>{typeIcon[n.type] || 'ℹ️'}</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, color: 'var(--gray-800)', lineHeight: 1.6, marginBottom: 4, fontWeight: n.read ? 400 : 600 }}>
                    {n.message}
                  </p>
                  <span style={{ fontSize: 12, color: 'var(--gray-500)' }}>
                    {new Date(n.createdAt).toLocaleString('en-NG', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                {!n.read && (
                  <div style={{ width: 8, height: 8, background: 'var(--blue)', borderRadius: '50%', flexShrink: 0, marginTop: 6 }} />
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default UserNotifications;
