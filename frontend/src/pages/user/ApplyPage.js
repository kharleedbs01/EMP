import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const ApplyPage = () => {
  const { programId } = useParams();
  const navigate = useNavigate();
  const [program, setProgram] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({ coverLetter: '', cvUrl: '' });
  const [cvFileName, setCvFileName] = useState('');

  useEffect(() => {
    api.get(`/programs/${programId}`)
      .then(({ data }) => setProgram(data))
      .catch(() => navigate('/programs'))
      .finally(() => setLoading(false));
  }, [programId]);

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const { data } = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setForm(f => ({ ...f, cvUrl: data.url }));
      setCvFileName(file.name);
      toast.success('CV uploaded successfully!');
    } catch (err) {
      toast.error('Upload failed. Check file size/type.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.coverLetter.trim()) return toast.error('Please write a cover letter');
    setSubmitting(true);
    try {
      await api.post('/applications', { programId, ...form });
      toast.success('Application submitted successfully! 🎉');
      navigate('/dashboard/applications');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div className="loading-center"><div className="spinner"></div></div>
      </main>
    </div>
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Link to={`/programs/${programId}`} style={{ color: 'var(--green)', fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 24 }}>
          ← Back to Program
        </Link>

        <div style={{ maxWidth: 700 }}>
          {/* Program Summary */}
          <div className="card" style={{ padding: 24, marginBottom: 24, borderLeft: '4px solid var(--green)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ fontSize: 12, color: 'var(--gray-500)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>Applying For</p>
                <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 22 }}>{program?.title}</h2>
                <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                  <span className={`badge badge-${program?.category?.toLowerCase()}`}>{program?.category}</span>
                  <span style={{ fontSize: 12, color: 'var(--gray-500)' }}>
                    📅 Deadline: {new Date(program?.deadline).toLocaleDateString('en-NG', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Application Form */}
          <div className="card" style={{ padding: 32 }}>
            <h3 style={{ fontSize: 20, marginBottom: 6 }}>Application Form</h3>
            <p style={{ color: 'var(--gray-500)', fontSize: 14, marginBottom: 24 }}>Complete all fields carefully. Make sure your information is accurate.</p>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Cover Letter <span style={{ color: 'var(--danger)' }}>*</span></label>
                <p style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 8 }}>
                  Explain why you are the ideal candidate, your skills, and how this program will benefit you.
                </p>
                <textarea
                  className="form-control"
                  rows={8}
                  value={form.coverLetter}
                  onChange={e => setForm(f => ({ ...f, coverLetter: e.target.value }))}
                  placeholder="Dear Selection Committee,&#10;&#10;I am writing to express my interest in this program because..."
                  required
                  style={{ resize: 'vertical' }}
                />
                <div style={{ textAlign: 'right', fontSize: 12, color: form.coverLetter.length < 100 ? 'var(--danger)' : 'var(--gray-500)', marginTop: 4 }}>
                  {form.coverLetter.length} characters {form.coverLetter.length < 100 ? '(min. 100)' : '✓'}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Upload CV / Resume (Optional)</label>
                <p style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 10 }}>
                  Accepted formats: PDF, DOC, DOCX. Max size: 5MB
                </p>

                {cvFileName ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'var(--success-soft)', border: '1px solid #a7f3d0', borderRadius: 10 }}>
                    <span style={{ fontSize: 20 }}>📄</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--success)' }}>{cvFileName}</div>
                      <div style={{ fontSize: 12, color: 'var(--gray-500)' }}>Uploaded successfully</div>
                    </div>
                    <button type="button" onClick={() => { setForm(f => ({ ...f, cvUrl: '' })); setCvFileName(''); }}
                      style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontSize: 18 }}>✕</button>
                  </div>
                ) : (
                  <label style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                    padding: '28px', border: '2px dashed var(--gray-300)', borderRadius: 10,
                    cursor: 'pointer', background: 'var(--gray-50)', transition: 'all 0.2s',
                  }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--green)'; e.currentTarget.style.background = 'var(--green-soft)'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--gray-300)'; e.currentTarget.style.background = 'var(--gray-50)'; }}>
                    <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileUpload} style={{ display: 'none' }} />
                    {uploading ? (
                      <>
                        <div className="spinner" style={{ width: 28, height: 28, marginBottom: 10 }}></div>
                        <span style={{ fontSize: 14, color: 'var(--gray-500)' }}>Uploading...</span>
                      </>
                    ) : (
                      <>
                        <span style={{ fontSize: 32, marginBottom: 10 }}>📤</span>
                        <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--gray-700)' }}>Click to upload CV</span>
                        <span style={{ fontSize: 12, color: 'var(--gray-500)', marginTop: 4 }}>PDF, DOC, DOCX up to 5MB</span>
                      </>
                    )}
                  </label>
                )}
              </div>

              <div style={{ background: 'var(--warning-soft)', border: '1px solid #fcd34d', borderRadius: 10, padding: '14px 18px', marginBottom: 24 }}>
                <p style={{ fontSize: 13, color: 'var(--warning)', margin: 0 }}>
                  ⚠️ By submitting this application, you confirm that all information provided is accurate. False information will lead to disqualification.
                </p>
              </div>

              <div style={{ display: 'flex', gap: 12 }}>
                <button type="button" className="btn btn-outline" onClick={() => navigate(-1)}>Cancel</button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ flex: 1, justifyContent: 'center', padding: 14 }}
                  disabled={submitting || uploading || form.coverLetter.length < 100}
                >
                  {submitting ? '⏳ Submitting...' : '🚀 Submit Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ApplyPage;
