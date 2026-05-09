import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import api from '../../utils/api';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    api.get('/applications')
      .then(({ data }) => setApplications(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all' ? applications : applications.filter(a => a.status === filter);

  const statusConfig = {
    pending:  { label: 'Pending',  emoji: '⏳', color: 'var(--warning)',  bg: 'var(--warning-soft)' },
    approved: { label: 'Approved', emoji: '✅', color: 'var(--success)',  bg: 'var(--success-soft)' },
    rejected: { label: 'Rejected', emoji: '❌', color: 'var(--danger)',   bg: 'var(--danger-soft)'  },
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28 }}>My Applications</h1>
          <p style={{ color: 'var(--gray-500)', marginTop: 4 }}>Track the status of all your program applications</p>
        </div>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {['all', 'pending', 'approved', 'rejected'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className="btn btn-sm"
              style={{
                background: filter === f ? 'var(--green)' : 'white',
                color: filter === f ? 'white' : 'var(--gray-700)',
                border: '2px solid',
                borderColor: filter === f ? 'var(--green)' : 'var(--gray-200)',
                textTransform: 'capitalize',
              }}>
              {f === 'all' ? `All (${applications.length})` : `${f} (${applications.filter(a => a.status === f).length})`}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading-center"><div className="spinner"></div></div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📭</div>
            <h3>No {filter === 'all' ? '' : filter} applications found</h3>
            <p style={{ marginBottom: 20 }}>
              {filter === 'all' ? "You haven't applied to any programs yet." : `No ${filter} applications.`}
            </p>
            <Link to="/programs" className="btn btn-primary">Browse Programs</Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {filtered.map(app => {
              const s = statusConfig[app.status];
              return (
                <div key={app._id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                  <div style={{ display: 'flex', borderLeft: `4px solid ${s.color}` }}>
                    <div style={{ flex: 1, padding: '20px 24px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                        <div>
                          <h3 style={{ fontSize: 17, marginBottom: 4 }}>
                            {app.programId?.title || 'Program'}
                          </h3>
                          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                            {app.programId?.category && (
                              <span className={`badge badge-${app.programId.category.toLowerCase()}`}>
                                {app.programId.category}
                              </span>
                            )}
                            <span style={{ fontSize: 12, color: 'var(--gray-500)' }}>
                              📅 Applied: {new Date(app.dateApplied).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
                            </span>
                            {app.programId?.deadline && (
                              <span style={{ fontSize: 12, color: 'var(--gray-500)' }}>
                                ⏰ Deadline: {new Date(app.programId.deadline).toLocaleDateString('en-NG')}
                              </span>
                            )}
                          </div>
                        </div>
                        <span className={`badge badge-${app.status}`} style={{ fontSize: 13, padding: '5px 14px' }}>
                          {s.emoji} {s.label}
                        </span>
                      </div>

                      {app.coverLetter && (
                        <div style={{ fontSize: 13, color: 'var(--gray-500)', background: 'var(--gray-50)', borderRadius: 8, padding: '10px 14px', marginTop: 10, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          "{app.coverLetter}"
                        </div>
                      )}

                      {app.status !== 'pending' && app.reviewNote && (
                        <div style={{ marginTop: 12, padding: '10px 14px', background: s.bg, borderRadius: 8 }}>
                          <span style={{ fontSize: 12, fontWeight: 700, color: s.color }}>Admin Note: </span>
                          <span style={{ fontSize: 13, color: 'var(--gray-700)' }}>{app.reviewNote}</span>
                        </div>
                      )}

                      <div style={{ display: 'flex', gap: 10, marginTop: 14, alignItems: 'center' }}>
                        {app.cvUrl && (
                          <a href={app.cvUrl} target="_blank" rel="noreferrer" className="btn btn-sm btn-outline">
                            📄 View CV
                          </a>
                        )}
                        {app.programId?._id && (
                          <Link to={`/programs/${app.programId._id}`} className="btn btn-sm" style={{ background: 'var(--gray-100)', color: 'var(--gray-700)', border: '2px solid var(--gray-200)' }}>
                            View Program
                          </Link>
                        )}
                        {app.reviewedAt && (
                          <span style={{ fontSize: 12, color: 'var(--gray-500)', marginLeft: 'auto' }}>
                            Reviewed: {new Date(app.reviewedAt).toLocaleDateString('en-NG')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default MyApplications;
