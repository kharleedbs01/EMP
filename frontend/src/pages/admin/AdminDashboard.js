import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import api from '../../utils/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentApps, setRecentApps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/applications/stats/overview'),
      api.get('/applications'),
    ]).then(([statsRes, appsRes]) => {
      setStats(statsRes.data);
      setRecentApps(appsRes.data.slice(0, 6));
    }).catch(console.error).finally(() => setLoading(false));
  }, []);

  const statCards = stats ? [
    { label: 'Total Applications', value: stats.total, icon: '📋', color: 'var(--blue)', bg: 'var(--blue-soft)', to: '/admin/applications' },
    { label: 'Approved', value: stats.approved, icon: '✅', color: 'var(--success)', bg: 'var(--success-soft)', to: '/admin/applications' },
    { label: 'Pending Review', value: stats.pending, icon: '⏳', color: 'var(--warning)', bg: 'var(--warning-soft)', to: '/admin/applications' },
    { label: 'Approval Rate', value: `${stats.approvalRate}%`, icon: '📈', color: 'var(--green)', bg: 'var(--green-soft)', to: '/admin/analytics' },
  ] : [];

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28 }}>Admin Dashboard</h1>
          <p style={{ color: 'var(--gray-500)', marginTop: 4 }}>Overview of EmpowerHub platform activity</p>
        </div>

        {loading ? (
          <div className="loading-center"><div className="spinner"></div></div>
        ) : (
          <>
            <div className="stats-grid">
              {statCards.map(s => (
                <Link key={s.label} to={s.to} style={{ textDecoration: 'none' }}>
                  <div className="stat-card" style={{ borderLeftColor: s.color }}>
                    <div className="stat-icon" style={{ background: s.bg }}>
                      <span style={{ fontSize: 22 }}>{s.icon}</span>
                    </div>
                    <div>
                      <div className="stat-value">{s.value}</div>
                      <div className="stat-label">{s.label}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 24 }}>
              {/* Recent Applications */}
              <div className="card" style={{ padding: 24 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                  <h3 style={{ fontSize: 18 }}>Recent Applications</h3>
                  <Link to="/admin/applications" style={{ color: 'var(--green)', fontSize: 13, fontWeight: 600 }}>View All →</Link>
                </div>
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Applicant</th>
                        <th>Program</th>
                        <th>Date</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentApps.map(app => (
                        <tr key={app._id}>
                          <td>
                            <div style={{ fontWeight: 600, fontSize: 13 }}>{app.userId?.name}</div>
                            <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>{app.userId?.email}</div>
                          </td>
                          <td style={{ fontSize: 13 }}>{app.programId?.title?.slice(0, 30)}...</td>
                          <td style={{ fontSize: 12, color: 'var(--gray-500)' }}>{new Date(app.createdAt).toLocaleDateString('en-NG')}</td>
                          <td><span className={`badge badge-${app.status}`}>{app.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {recentApps.length === 0 && (
                    <div className="empty-state" style={{ padding: 30 }}>
                      <p>No applications yet</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Actions */}
              <div>
                <div className="card" style={{ padding: 24 }}>
                  <h3 style={{ fontSize: 16, marginBottom: 16 }}>Quick Actions</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      { to: '/admin/programs/new', icon: '➕', label: 'Add New Program' },
                      { to: '/admin/applications', icon: '📋', label: 'Review Applications' },
                      { to: '/admin/announcements', icon: '📢', label: 'Post Announcement' },
                      { to: '/admin/feedback', icon: '💬', label: 'Reply Feedbacks' },
                      { to: '/admin/analytics', icon: '📊', label: 'View Analytics' },
                      { to: '/admin/users', icon: '👥', label: 'Manage Users' },
                    ].map(a => (
                      <Link key={a.to} to={a.to} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: 'var(--gray-50)', borderRadius: 10, color: 'var(--gray-700)', fontSize: 14, fontWeight: 500, textDecoration: 'none', transition: 'all 0.2s' }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'var(--green-soft)'; e.currentTarget.style.color = 'var(--green)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'var(--gray-50)'; e.currentTarget.style.color = 'var(--gray-700)'; }}>
                        <span>{a.icon}</span>{a.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
