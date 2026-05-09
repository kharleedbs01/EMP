import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const ApplicationsReview = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [reviewing, setReviewing] = useState(null);
  const [reviewNote, setReviewNote] = useState('');
  const [actionLoading, setActionLoading] = useState(null);

  const fetchApplications = () => {
    api.get('/applications').then(({ data }) => setApplications(data))
      .catch(console.error).finally(() => setLoading(false));
  };

  useEffect(() => { fetchApplications(); }, []);

  const filtered = filter === 'all' ? applications : applications.filter(a => a.status === filter);

  const handleAction = async (id, status) => {
    setActionLoading(id);
    try {
      await api.put(`/applications/${id}`, { status, reviewNote });
      toast.success(`Application ${status}!`);
      setApplications(apps => apps.map(a => a._id === id ? { ...a, status, reviewNote } : a));
      setReviewing(null);
      setReviewNote('');
    } catch (err) {
      toast.error('Action failed');
    } finally { setActionLoading(null); }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28 }}>Review Applications</h1>
          <p style={{ color: 'var(--gray-500)', marginTop: 4 }}>{applications.filter(a => a.status === 'pending').length} pending reviews</p>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {['all', 'pending', 'approved', 'rejected'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className="btn btn-sm"
              style={{
                background: filter === f ? 'var(--green)' : 'white',
                color: filter === f ? 'white' : 'var(--gray-700)',
                border: '2px solid', borderColor: filter === f ? 'var(--green)' : 'var(--gray-200)',
                textTransform: 'capitalize',
              }}>
              {f === 'all' ? `All (${applications.length})` : `${f} (${applications.filter(a => a.status === f).length})`}
            </button>
          ))}
        </div>

        <div className="card" style={{ padding: 0 }}>
          {loading ? (
            <div className="loading-center" style={{ padding: 50 }}><div className="spinner"></div></div>
          ) : filtered.length === 0 ? (
            <div className="empty-state" style={{ padding: 50 }}><div className="icon">📭</div><h3>No applications</h3></div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Applicant</th>
                    <th>Program</th>
                    <th>Applied</th>
                    <th>CV</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(app => (
                    <>
                      <tr key={app._id}>
                        <td>
                          <div style={{ fontWeight: 600, fontSize: 13 }}>{app.userId?.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>{app.userId?.email}</div>
                          {app.userId?.phone && <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>{app.userId.phone}</div>}
                          {app.userId?.state && <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>📍 {app.userId.state}</div>}
                        </td>
                        <td>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>{app.programId?.title}</div>
                          {app.programId?.category && <span className={`badge badge-${app.programId.category.toLowerCase()}`} style={{ marginTop: 4 }}>{app.programId.category}</span>}
                        </td>
                        <td style={{ fontSize: 12, color: 'var(--gray-500)' }}>
                          {new Date(app.dateApplied).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </td>
                        <td>
                          {app.cvUrl ? (
                            <a href={app.cvUrl} target="_blank" rel="noreferrer" className="btn btn-sm" style={{ background: 'var(--blue-soft)', color: 'var(--blue)', border: 'none' }}>
                              📄 View CV
                            </a>
                          ) : <span style={{ fontSize: 12, color: 'var(--gray-400)' }}>None</span>}
                        </td>
                        <td><span className={`badge badge-${app.status}`}>{app.status}</span></td>
                        <td>
                          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                            <button className="btn btn-sm" style={{ background: 'var(--gray-100)', color: 'var(--gray-700)', border: '2px solid var(--gray-200)' }}
                              onClick={() => setReviewing(reviewing === app._id ? null : app._id)}>
                              💬 Note
                            </button>
                            {app.status !== 'approved' && (
                              <button className="btn btn-sm" style={{ background: 'var(--success-soft)', color: 'var(--success)', border: '2px solid var(--success)' }}
                                onClick={() => handleAction(app._id, 'approved')}
                                disabled={actionLoading === app._id}>
                                {actionLoading === app._id ? '⏳' : '✅'} Approve
                              </button>
                            )}
                            {app.status !== 'rejected' && (
                              <button className="btn btn-sm btn-danger"
                                onClick={() => handleAction(app._id, 'rejected')}
                                disabled={actionLoading === app._id}>
                                {actionLoading === app._id ? '⏳' : '❌'} Reject
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                      {/* Review note row */}
                      {reviewing === app._id && (
                        <tr key={`${app._id}-note`}>
                          <td colSpan={6} style={{ background: 'var(--gray-50)', padding: '12px 16px' }}>
                            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
                              <div style={{ flex: 1 }}>
                                <label style={{ fontSize: 12, fontWeight: 700, color: 'var(--gray-500)', display: 'block', marginBottom: 6 }}>Review Note (visible to applicant)</label>
                                <input className="form-control" value={reviewNote} onChange={e => setReviewNote(e.target.value)} placeholder="Optional note for the applicant..." style={{ fontSize: 13 }} />
                              </div>
                              <button className="btn btn-sm" style={{ background: 'var(--success)', color: 'white', border: 'none' }}
                                onClick={() => handleAction(app._id, 'approved')} disabled={actionLoading === app._id}>
                                ✅ Approve with note
                              </button>
                              <button className="btn btn-sm btn-danger"
                                onClick={() => handleAction(app._id, 'rejected')} disabled={actionLoading === app._id}>
                                ❌ Reject with note
                              </button>
                              <button className="btn btn-sm" onClick={() => { setReviewing(null); setReviewNote(''); }}
                                style={{ background: 'white', color: 'var(--gray-500)', border: '2px solid var(--gray-200)' }}>
                                Cancel
                              </button>
                            </div>
                            {app.coverLetter && (
                              <div style={{ marginTop: 12, padding: '10px 14px', background: 'white', borderRadius: 8, border: '1px solid var(--gray-200)' }}>
                                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--gray-500)', marginBottom: 6 }}>COVER LETTER:</div>
                                <p style={{ fontSize: 13, color: 'var(--gray-700)', lineHeight: 1.6 }}>{app.coverLetter}</p>
                              </div>
                            )}
                          </td>
                        </tr>
                      )}
                    </>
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

export default ApplicationsReview;
