import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const FeedbackResponses = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    api.get('/responses').then(({ data }) => setFeedbacks(data))
      .catch(console.error).finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'all' ? feedbacks : feedbacks.filter(f => f.status === filter);

  const handleReply = async (id) => {
    if (!replyText.trim()) return toast.error('Reply cannot be empty');
    setSubmitting(true);
    try {
      await api.put(`/responses/${id}`, { reply: replyText, status: 'replied' });
      toast.success('Reply sent!');
      setFeedbacks(fbs => fbs.map(f => f._id === id ? { ...f, reply: replyText, status: 'replied', repliedAt: new Date() } : f));
      setReplyingTo(null);
      setReplyText('');
    } catch (err) {
      toast.error('Failed to send reply');
    } finally { setSubmitting(false); }
  };

  const statusColors = {
    open: { bg: 'var(--warning-soft)', color: 'var(--warning)', label: 'Open' },
    replied: { bg: 'var(--success-soft)', color: 'var(--success)', label: 'Replied' },
    closed: { bg: 'var(--gray-100)', color: 'var(--gray-500)', label: 'Closed' },
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28 }}>Feedback & Responses</h1>
          <p style={{ color: 'var(--gray-500)', marginTop: 4 }}>{feedbacks.filter(f => f.status === 'open').length} open messages awaiting reply</p>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {['all', 'open', 'replied', 'closed'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className="btn btn-sm"
              style={{
                background: filter === f ? 'var(--green)' : 'white',
                color: filter === f ? 'white' : 'var(--gray-700)',
                border: '2px solid', borderColor: filter === f ? 'var(--green)' : 'var(--gray-200)',
                textTransform: 'capitalize',
              }}>
              {f === 'all' ? `All (${feedbacks.length})` : `${f} (${feedbacks.filter(fb => fb.status === f).length})`}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading-center"><div className="spinner"></div></div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="icon">💬</div>
            <h3>No {filter === 'all' ? '' : filter} messages</h3>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {filtered.map(fb => {
              const s = statusColors[fb.status] || statusColors.open;
              return (
                <div key={fb._id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                  {/* User message */}
                  <div style={{ padding: '20px 24px', borderBottom: (fb.reply || replyingTo === fb._id) ? '1px solid var(--gray-100)' : 'none' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                      <div>
                        <h3 style={{ fontSize: 16, marginBottom: 4 }}>{fb.subject}</h3>
                        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                          <span style={{ fontSize: 13, color: 'var(--gray-500)' }}>👤 {fb.userId?.name}</span>
                          <span style={{ fontSize: 13, color: 'var(--gray-500)' }}>✉️ {fb.userId?.email}</span>
                          <span style={{ fontSize: 12, color: 'var(--gray-400)' }}>
                            {new Date(fb.createdAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </span>
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                        <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: s.bg, color: s.color }}>{s.label}</span>
                        {fb.status !== 'replied' && (
                          <button className="btn btn-sm btn-secondary"
                            onClick={() => { setReplyingTo(replyingTo === fb._id ? null : fb._id); setReplyText(''); }}>
                            {replyingTo === fb._id ? 'Cancel' : '↩️ Reply'}
                          </button>
                        )}
                      </div>
                    </div>
                    <p style={{ fontSize: 14, color: 'var(--gray-700)', lineHeight: 1.7, background: 'var(--gray-50)', padding: '12px 16px', borderRadius: 8 }}>{fb.message}</p>
                  </div>

                  {/* Admin reply */}
                  {fb.reply && (
                    <div style={{ padding: '16px 24px', background: 'var(--success-soft)' }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--success)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        ✅ Your Reply {fb.repliedAt && `· ${new Date(fb.repliedAt).toLocaleDateString('en-NG')}`}
                      </div>
                      <p style={{ fontSize: 14, color: 'var(--gray-700)', lineHeight: 1.6 }}>{fb.reply}</p>
                    </div>
                  )}

                  {/* Reply form */}
                  {replyingTo === fb._id && (
                    <div style={{ padding: '16px 24px', background: 'var(--blue-soft)', borderTop: '1px solid var(--gray-100)' }}>
                      <label className="form-label">Your Reply</label>
                      <textarea className="form-control" rows={4} value={replyText}
                        onChange={e => setReplyText(e.target.value)}
                        placeholder="Type your reply to this message..."
                        style={{ resize: 'none', marginBottom: 12 }} />
                      <div style={{ display: 'flex', gap: 10 }}>
                        <button className="btn btn-primary" onClick={() => handleReply(fb._id)} disabled={submitting || !replyText.trim()}>
                          {submitting ? '⏳ Sending...' : '📨 Send Reply'}
                        </button>
                        <button className="btn btn-outline" onClick={() => { setReplyingTo(null); setReplyText(''); }}>Cancel</button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default FeedbackResponses;
