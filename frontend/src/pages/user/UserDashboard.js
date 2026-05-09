import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import { useAuth } from '../../context/AuthContext';
import api from '../../utils/api';

const UserDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0, rejected: 0 });
  const [recentApps, setRecentApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/applications').then(({ data }) => {
      setStats({
        total: data.length,
        pending: data.filter(a => a.status === 'pending').length,
        approved: data.filter(a => a.status === 'approved').length,
        rejected: data.filter(a => a.status === 'rejected').length,
      });
      setRecentApps(data.slice(0, 4));
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28 }}>Welcome back, {user?.name?.split(' ')[0]}! 👋</h1>
          <p style={{ color: 'var(--gray-500)', marginTop: 4 }}>Here's an overview of your EmpowerHub activity</p>
        </div>

        <div className="stats-grid">
          {[
            { label: 'Total Applications', value: stats.total, icon: '📋', color: '#1a4a7a', bg: '#e8f0fb' },
            { label: 'Pending Review', value: stats.pending, icon: '⏳', color: '#d97706', bg: '#fffbeb' },
            { label: 'Approved', value: stats.approved, icon: '✅', color: '#059669', bg: '#ecfdf5' },
            { label: 'Rejected', value: stats.rejected, icon: '❌', color: '#dc2626', bg: '#fef2f2' },
          ].map(s => (
            <div key={s.label} className="stat-card" style={{ borderLeftColor: s.color }}>
              <div className="stat-icon" style={{ background: s.bg }}>
                <span style={{ fontSize: 22 }}>{s.icon}</span>
              </div>
              <div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 24 }}>
          {/* Recent Applications */}
          <div className="card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontSize: 18 }}>Recent Applications</h3>
              <Link to="/dashboard/applications" style={{ color: 'var(--green)', fontSize: 13, fontWeight: 600 }}>View All →</Link>
            </div>
            {loading ? <div className="loading-center" style={{ minHeight: 120 }}><div className="spinner"></div></div> : recentApps.length === 0 ? (
              <div className="empty-state" style={{ padding: 30 }}>
                <div className="icon">📭</div>
                <p>No applications yet</p>
                <Link to="/programs" className="btn btn-primary btn-sm" style={{ marginTop: 12 }}>Browse Programs</Link>
              </div>
            ) : recentApps.map(app => (
              <div key={app._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid var(--gray-100)' }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{app.programId?.title || 'Program'}</div>
                  <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>{new Date(app.dateApplied).toLocaleDateString('en-NG')}</div>
                </div>
                <span className={`badge badge-${app.status}`}>{app.status}</span>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div>
            <div className="card" style={{ padding: 24, marginBottom: 20 }}>
              <h3 style={{ fontSize: 16, marginBottom: 16 }}>Quick Actions</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { to: '/programs', icon: '🔍', label: 'Find Programs' },
                  { to: '/dashboard/applications', icon: '📋', label: 'My Applications' },
                  { to: '/dashboard/chat', icon: '💬', label: 'Chat with Admin' },
                  { to: '/dashboard/feedback', icon: '📩', label: 'Send Feedback' },
                  { to: '/donate', icon: '❤️', label: 'Make a Donation' },
                ].map(action => (
                  <Link key={action.to} to={action.to} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', background: 'var(--gray-50)', borderRadius: 10, color: 'var(--gray-700)', fontSize: 14, fontWeight: 500, transition: 'all 0.2s', textDecoration: 'none' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--green-soft)'; e.currentTarget.style.color = 'var(--green)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'var(--gray-50)'; e.currentTarget.style.color = 'var(--gray-700)'; }}>
                    <span>{action.icon}</span>{action.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: 24, background: 'linear-gradient(135deg, var(--green-dark), var(--blue-dark))', color: 'white' }}>
              <h4 style={{ fontSize: 15, fontWeight: 700, marginBottom: 10, fontFamily: 'DM Sans' }}>💡 Tip</h4>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
                Upload a professional CV to strengthen your applications and increase your approval chances!
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
