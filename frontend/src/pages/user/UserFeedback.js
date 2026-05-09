import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const UserFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ subject: '', message: '' });
  const [showForm, setShowForm] = useState(false);

  const fetchFeedbacks = () => {
    api.get('/responses')
      .then(({ data }) => setFeedbacks(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchFeedbacks(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.subject.trim() || !form.message.trim()) return toast.error('Fill all fields');
    setSubmitting(true);
    try {
      await api.post('/responses', form);
      toast.success('Feedback sent! We will reply soon.');
      setForm({ subject: '', message: '' });
      setShowForm(false);
      fetchFeedbacks();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send feedback');
    } finally {
      setSubmitting(false);
    }
  };

  const statusBadge = { open: { label: 'Open', color: 'var(--warning)', bg: 'var(--warning-soft)' }, replied: { label: 'Replied', color: 'var(--success)', bg: 'var(--success-soft)' }, closed: { label: 'Closed', color: 'var(--gray-500)', bg: 'var(--gray-100)' } };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
          <div>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28 }}>Feedback & Messages</h1>
            <p style={{ color: 'var(--gray-500)', marginTop: 4 }}>Send messages to admins and track their replies</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowForm(s => !s)}>
            {showForm ? '✕ Cancel' : '✉️ New Message'}
          </button>
        </div>

        {/* New Feedback Form */}
        {showForm && (
          <div className="card" style={{ padding: 28, marginBottom: 24 }}>
            <h3 style={{ fontSize: 18, marginBottom: 20 }}>Send a Message to Admin</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <input className="form-control" value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} placeholder="Brief description of your message" required />
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows={5} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Describe your issue, question, or suggestion..." required style={{ resize: 'vertical' }} />
              </div>
              <div style={{ display: 'flex', gap: 12 }}>
                <button type="button" className="btn btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? '⏳ Sending...' : '📨 Send Message'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Feedback list */}
        {loading ? (
          <div className="loading-center"><div className="spinner"></div></div>
        ) : feedbacks.length === 0 ? (
          <div className="empty-state">
            <div className="icon">💬</div>
            <h3>No messages yet</h3>
            <p style={{ marginBottom: 20 }}>Have a question or suggestion? Send us a message!</p>
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>Send First Message</button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 750 }}>
            {feedbacks.map(fb => {
              const s = statusBadge[fb.status] || statusBadge.open;
              return (
                <div key={fb._id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
                  <div style={{ padding: '18px 22px', borderBottom: fb.reply ? '1px solid var(--gray-100)' : 'none' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                      <h3 style={{ fontSize: 16 }}>{fb.subject}</h3>
                      <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 600, background: s.bg, color: s.color }}>
                        {s.label}
                      </span>
                    </div>
                    <p style={{ fontSize: 14, color: 'var(--gray-600)', lineHeight: 1.6 }}>{fb.message}</p>
                    <div style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 10 }}>
                      Sent: {new Date(fb.createdAt).toLocaleString('en-NG', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>

                  {fb.reply && (
                    <div style={{ padding: '16px 22px', background: 'var(--success-soft)', borderLeft: '4px solid var(--success)' }}>
                      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--success)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 }}>
                        ✅ Admin Reply
                      </div>
                      <p style={{ fontSize: 14, color: 'var(--gray-700)', lineHeight: 1.6 }}>{fb.reply}</p>
                      {fb.repliedAt && (
                        <div style={{ fontSize: 12, color: 'var(--gray-400)', marginTop: 8 }}>
                          Replied: {new Date(fb.repliedAt).toLocaleString('en-NG', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </div>
                      )}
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

export default UserFeedback;
