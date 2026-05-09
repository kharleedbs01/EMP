import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import api from '../../utils/api';

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    api.get('/users').then(({ data }) => setUsers(data))
      .catch(console.error).finally(() => setLoading(false));
  }, []);

  const filtered = users.filter(u =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase()) ||
    u.state?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28 }}>Registered Users</h1>
          <p style={{ color: 'var(--gray-500)', marginTop: 4 }}>{users.length} registered youth</p>
        </div>

        <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
          <input
            className="form-control"
            style={{ maxWidth: 320 }}
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Search by name, email, state..."
          />
          <div style={{ display: 'flex', gap: 10 }}>
            {[
              { label: 'Total', value: users.length, color: 'var(--blue)' },
              { label: 'States', value: [...new Set(users.map(u => u.state).filter(Boolean))].length, color: 'var(--green)' },
            ].map(s => (
              <div key={s.label} style={{ padding: '8px 16px', background: 'white', borderRadius: 10, boxShadow: 'var(--shadow)', textAlign: 'center' }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 11, color: 'var(--gray-500)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 0 }}>
          {loading ? (
            <div className="loading-center" style={{ padding: 50 }}><div className="spinner"></div></div>
          ) : filtered.length === 0 ? (
            <div className="empty-state" style={{ padding: 50 }}>
              <div className="icon">👥</div>
              <h3>{search ? 'No users match search' : 'No users yet'}</h3>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>User</th>
                    <th>Phone</th>
                    <th>State</th>
                    <th>Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((u, i) => (
                    <tr key={u._id}>
                      <td style={{ fontSize: 13, color: 'var(--gray-500)' }}>{i + 1}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, var(--green), var(--blue))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 14, flexShrink: 0 }}>
                            {u.name?.[0]?.toUpperCase()}
                          </div>
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 14 }}>{u.name}</div>
                            <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>{u.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontSize: 13 }}>{u.phone || <span style={{ color: 'var(--gray-400)', fontStyle: 'italic' }}>—</span>}</td>
                      <td>
                        {u.state ? (
                          <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: 'var(--blue-soft)', color: 'var(--blue)' }}>📍 {u.state}</span>
                        ) : <span style={{ color: 'var(--gray-400)', fontSize: 13 }}>—</span>}
                      </td>
                      <td style={{ fontSize: 12, color: 'var(--gray-500)' }}>
                        {new Date(u.createdAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default UsersList;
