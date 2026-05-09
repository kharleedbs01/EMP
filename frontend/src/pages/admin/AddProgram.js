import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import Sidebar from '../../components/Sidebar';
import api from '../../utils/api';
import toast from 'react-hot-toast';

const AddProgram = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditing);
  const [form, setForm] = useState({
    title: '', description: '', requirements: '',
    deadline: '', category: 'ICT', slots: 100, location: 'Nationwide',
  });

  useEffect(() => {
    if (!isEditing) return;
    api.get(`/programs/${id}`).then(({ data }) => {
      setForm({
        title: data.title, description: data.description,
        requirements: data.requirements, category: data.category,
        slots: data.slots, location: data.location,
        deadline: data.deadline ? new Date(data.deadline).toISOString().split('T')[0] : '',
      });
    }).catch(() => { toast.error('Program not found'); navigate('/admin/programs'); })
      .finally(() => setFetching(false));
  }, [id]);

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEditing) {
        await api.put(`/programs/${id}`, form);
        toast.success('Program updated successfully!');
      } else {
        await api.post('/programs', form);
        toast.success('Program created successfully!');
      }
      navigate('/admin/programs');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save program');
    } finally { setLoading(false); }
  };

  if (fetching) return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content"><div className="loading-center"><div className="spinner"></div></div></main>
    </div>
  );

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <Link to="/admin/programs" style={{ color: 'var(--green)', fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 24 }}>
          ← Back to Programs
        </Link>

        <div style={{ maxWidth: 750 }}>
          <div style={{ marginBottom: 28 }}>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28 }}>
              {isEditing ? 'Edit Program' : 'Add New Program'}
            </h1>
            <p style={{ color: 'var(--gray-500)', marginTop: 4 }}>
              {isEditing ? 'Update the program details below' : 'Fill in the details to create a new empowerment program'}
            </p>
          </div>

          <div className="card" style={{ padding: 36 }}>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Program Title <span style={{ color: 'var(--danger)' }}>*</span></label>
                <input className="form-control" value={form.title} onChange={set('title')} placeholder="e.g. Digital Skills Training for Nigerian Youth" required />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div className="form-group">
                  <label className="form-label">Category <span style={{ color: 'var(--danger)' }}>*</span></label>
                  <select className="form-control" value={form.category} onChange={set('category')} required>
                    {['ICT', 'Agriculture', 'Skills', 'Jobs'].map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Application Deadline <span style={{ color: 'var(--danger)' }}>*</span></label>
                  <input type="date" className="form-control" value={form.deadline} onChange={set('deadline')} min={new Date().toISOString().split('T')[0]} required />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div className="form-group">
                  <label className="form-label">Available Slots</label>
                  <input type="number" className="form-control" value={form.slots} onChange={set('slots')} min={1} />
                </div>
                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input className="form-control" value={form.location} onChange={set('location')} placeholder="e.g. Lagos, Abuja, Nationwide" />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Description <span style={{ color: 'var(--danger)' }}>*</span></label>
                <textarea className="form-control" rows={5} value={form.description} onChange={set('description')} placeholder="Provide a detailed description of the program, its objectives, and what participants will gain..." required style={{ resize: 'vertical' }} />
              </div>

              <div className="form-group">
                <label className="form-label">Requirements <span style={{ color: 'var(--danger)' }}>*</span></label>
                <p style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 8 }}>List eligibility criteria, one per line</p>
                <textarea className="form-control" rows={5} value={form.requirements} onChange={set('requirements')} placeholder="- Must be a Nigerian citizen&#10;- Age between 18 and 35 years&#10;- Must have at least SSCE/WAEC&#10;- Must be unemployed or underemployed" required style={{ resize: 'vertical', fontFamily: 'monospace' }} />
              </div>

              <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                <button type="button" className="btn btn-outline" onClick={() => navigate('/admin/programs')}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', padding: 14 }} disabled={loading}>
                  {loading ? '⏳ Saving...' : isEditing ? '💾 Update Program' : '✅ Create Program'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddProgram;
