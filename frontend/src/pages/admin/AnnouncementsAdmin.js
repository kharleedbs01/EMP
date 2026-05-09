import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const AnnouncementsAdmin = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ text: '', type: 'info', active: true });
  const [submitting, setSubmitting] = useState(false);

  const fetchAnnouncements = () => {
    api.get('/announcements?all=true').then(({ data }) => setAnnouncements(data))
      .catch(console.error).finally(() => setLoading(false));
  };

  useEffect(() => { fetchAnnouncements(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/announcements', form);
      toast.success('Announcement created!');
      setForm({ text: '', type: 'info', active: true });
      setShowForm(false);
      fetchAnnouncements();
    } catch (err) {
      toast.error('Failed to create announcement');
    } finally { setSubmitting(false); }
  };

  const toggleActive = async (id, active) => {
    try {
      await api.put(`/announcements/${id}`, { active: !active });
      setAnnouncements(ann => ann.map(a => a._id === id ? { ...a, active: !active } : a));
      toast.success(`Announcement ${!active ? 'activated' : 'deactivated'}`);
    } catch { toast.error('Failed to update'); }
  };

  const deleteAnn = async (id) => {
    if (!window.confirm('Delete this announcement?')) return;
    try {
      await api.delete(`/announcements/${id}`);
      setAnnouncements(ann => ann.filter(a => a._id !== id));
      toast.success('Announcement deleted');
    } catch { toast.error('Delete failed'); }
  };

  const typeColors = {
    info: { border: 'var(--blue)', bg: 'var(--blue-soft)', label: '🔵 Info' },
    success: { border: 'var(--success)', bg: 'var(--success-soft)', label: '🟢 Success' },
    warning: { border: 'var(--warning)', bg: 'var(--warning-soft)', label: '🟡 Warning' },
    urgent: { border: 'var(--danger)', bg: 'var(--danger-soft)', label: '🔴 Urgent' },
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
          <div>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28 }}>Announcements</h1>
            <p style={{ color: 'var(--gray-500)', marginTop: 4 }}>Manage platform-wide announcements and banners</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowForm(s => !s)}>
            {showForm ? '✕ Cancel' : '📢 New Announcement'}
          </button>
        </div>

        {showForm && (
          <div className="card" style={{ padding: 28, marginBottom: 24 }}>
            <h3 style={{ fontSize: 18, marginBottom: 20 }}>Create Announcement</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Announcement Text</label>
                <textarea className="form-control" rows={3} value={form.text}
                  onChange={e => setForm(f => ({ ...f, text: e.target.value }))}
                  placeholder="Enter the announcement message that will appear on all pages..." required
                  style={{ resize: 'none' }} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div className="form-group">
                  <label className="form-label">Type</label>
                  <select className="form-control" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))}>
                    <option value="info">🔵 Info</option>
                    <option value="success">🟢 Success</option>
                    <option value="warning">🟡 Warning</option>
                    <option value="urgent">🔴 Urgent</option>
                  </select>
                </div>
                <div className="form-group" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', paddingBottom: 11 }}>
                    <input type="checkbox" checked={form.active} onChange={e => setForm(f => ({ ...f, active: e.target.checked }))} style={{ width: 18, height: 18 }} />
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-700)' }}>Active (show now)</span>
                  </label>
                </div>
              </div>
              {/* Preview */}
              {form.text && (
                <div style={{ marginBottom: 16 }}>
                  <label className="form-label">Preview</label>
                  <div style={{ background: typeColors[form.type]?.bg, borderLeft: `4px solid ${typeColors[form.type]?.border}`, borderRadius: 8, padding: '12px 16px', fontSize: 14 }}>
                    <strong>📢 ANNOUNCEMENT</strong> {form.text}
                  </div>
                </div>
              )}
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? '⏳ Publishing...' : '📢 Publish Announcement'}
              </button>
            </form>
          </div>
        )}

        <div className="card" style={{ padding: 0 }}>
          {loading ? (
            <div className="loading-center" style={{ padding: 50 }}><div className="spinner"></div></div>
          ) : announcements.length === 0 ? (
            <div className="empty-state" style={{ padding: 50 }}>
              <div className="icon">📢</div>
              <h3>No announcements yet</h3>
              <p>Create an announcement to display on all pages</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Announcement</th>
                    <th>Type</th>
                    <th>Created</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {announcements.map(ann => {
                    const t = typeColors[ann.type] || typeColors.info;
                    return (
                      <tr key={ann._id}>
                        <td style={{ maxWidth: 400 }}>
                          <p style={{ fontSize: 14, color: 'var(--gray-700)', margin: 0 }}>{ann.text}</p>
                        </td>
                        <td>
                          <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: t.bg, color: t.border }}>{t.label}</span>
                        </td>
                        <td style={{ fontSize: 12, color: 'var(--gray-500)' }}>
                          {new Date(ann.createdAt).toLocaleDateString('en-NG')}
                        </td>
                        <td>
                          <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: ann.active ? 'var(--success-soft)' : 'var(--gray-100)', color: ann.active ? 'var(--success)' : 'var(--gray-500)' }}>
                            {ann.active ? '● Live' : '○ Inactive'}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', gap: 8 }}>
                            <button className="btn btn-sm" style={{ background: ann.active ? 'var(--warning-soft)' : 'var(--success-soft)', color: ann.active ? 'var(--warning)' : 'var(--success)', border: 'none' }}
                              onClick={() => toggleActive(ann._id, ann.active)}>
                              {ann.active ? '⏸ Deactivate' : '▶ Activate'}
                            </button>
                            <button className="btn btn-sm btn-danger" onClick={() => deleteAnn(ann._id)}>🗑️</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AnnouncementsAdmin;
