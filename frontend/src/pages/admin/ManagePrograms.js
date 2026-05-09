import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const ManagePrograms = () => {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  const fetchPrograms = () => {
    api.get('/programs').then(({ data }) => setPrograms(data))
      .catch(console.error).finally(() => setLoading(false));
  };

  useEffect(() => { fetchPrograms(); }, []);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"? This action cannot be undone.`)) return;
    setDeleting(id);
    try {
      await api.delete(`/programs/${id}`);
      toast.success('Program deleted');
      setPrograms(p => p.filter(prog => prog._id !== id));
    } catch (err) {
      toast.error('Failed to delete program');
    } finally { setDeleting(null); }
  };

  const isPast = (deadline) => new Date(deadline) < new Date();

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
          <div>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28 }}>Manage Programs</h1>
            <p style={{ color: 'var(--gray-500)', marginTop: 4 }}>{programs.length} program{programs.length !== 1 ? 's' : ''} total</p>
          </div>
          <Link to="/admin/programs/new" className="btn btn-primary">➕ Add Program</Link>
        </div>

        <div className="card" style={{ padding: 0 }}>
          {loading ? (
            <div className="loading-center" style={{ padding: 50 }}><div className="spinner"></div></div>
          ) : programs.length === 0 ? (
            <div className="empty-state" style={{ padding: 50 }}>
              <div className="icon">📭</div>
              <h3>No programs yet</h3>
              <Link to="/admin/programs/new" className="btn btn-primary" style={{ marginTop: 16 }}>Create First Program</Link>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Program</th>
                    <th>Category</th>
                    <th>Slots</th>
                    <th>Deadline</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {programs.map(p => (
                    <tr key={p._id}>
                      <td>
                        <div style={{ fontWeight: 600, fontSize: 14 }}>{p.title}</div>
                        <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>📍 {p.location}</div>
                      </td>
                      <td><span className={`badge badge-${p.category.toLowerCase()}`}>{p.category}</span></td>
                      <td style={{ fontSize: 14 }}>👥 {p.slots}</td>
                      <td style={{ fontSize: 13, color: isPast(p.deadline) ? 'var(--danger)' : 'var(--gray-700)' }}>
                        {new Date(p.deadline).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </td>
                      <td>
                        <span style={{
                          padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600,
                          background: isPast(p.deadline) ? 'var(--danger-soft)' : 'var(--success-soft)',
                          color: isPast(p.deadline) ? 'var(--danger)' : 'var(--success)',
                        }}>
                          {isPast(p.deadline) ? 'Expired' : 'Active'}
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <Link to={`/programs/${p._id}`} className="btn btn-sm" style={{ background: 'var(--gray-100)', color: 'var(--gray-700)', border: '2px solid var(--gray-200)' }}>
                            👁️ View
                          </Link>
                          <Link to={`/admin/programs/edit/${p._id}`} className="btn btn-sm btn-secondary">
                            ✏️ Edit
                          </Link>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(p._id, p.title)}
                            disabled={deleting === p._id}
                          >
                            {deleting === p._id ? '⏳' : '🗑️'}
                          </button>
                        </div>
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

export default ManagePrograms;
