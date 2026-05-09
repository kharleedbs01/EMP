import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnnouncementBar from '../components/AnnouncementBar';
import Countdown from '../components/Countdown';
import api from '../utils/api';

const CATEGORIES = ['All', 'ICT', 'Agriculture', 'Skills', 'Jobs'];

const Programs = () => {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const category = searchParams.get('category') || 'All';

  const fetchPrograms = async () => {
    setLoading(true);
    try {
      const params = {};
      if (category !== 'All') params.category = category;
      if (search) params.search = search;
      const { data } = await api.get('/programs', { params });
      setPrograms(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPrograms(); }, [category, search]);

  return (
    <div>
      <AnnouncementBar />
      <Navbar />

      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, var(--green-dark), var(--blue-dark))', padding: '50px 20px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 38, color: 'white', marginBottom: 10 }}>All Programs</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)' }}>Discover empowerment opportunities across Nigeria</p>
          <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="🔍 Search programs..."
              style={{ padding: '10px 16px', borderRadius: 10, border: 'none', fontSize: 14, width: 280, background: 'rgba(255,255,255,0.15)', color: 'white', outline: 'none' }}
            />
          </div>
        </div>
      </div>

      <div className="page-wrapper">
        {/* Category filters */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 28, flexWrap: 'wrap' }}>
          {CATEGORIES.map(cat => (
            <button key={cat}
              onClick={() => setSearchParams(cat === 'All' ? {} : { category: cat })}
              className="btn btn-sm"
              style={{
                background: category === cat ? 'var(--green)' : 'white',
                color: category === cat ? 'white' : 'var(--gray-700)',
                border: category === cat ? '2px solid var(--green)' : '2px solid var(--gray-200)',
              }}>
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading-center"><div className="spinner"></div><p style={{ color: 'var(--gray-500)' }}>Loading programs...</p></div>
        ) : programs.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📭</div>
            <h3>No Programs Found</h3>
            <p>Try a different category or search term</p>
          </div>
        ) : (
          <>
            <p style={{ color: 'var(--gray-500)', marginBottom: 20, fontSize: 14 }}>{programs.length} program{programs.length !== 1 ? 's' : ''} found</p>
            <div className="programs-grid">
              {programs.map(p => {
                const isPast = new Date(p.deadline) < new Date();
                return (
                  <div key={p._id} className="program-card" style={{ opacity: isPast ? 0.75 : 1 }}>
                    <div className="program-card-header">
                      <h3 className="program-title">{p.title}</h3>
                      <span className={`badge badge-${p.category.toLowerCase()}`}>{p.category}</span>
                    </div>
                    <div className="program-card-body">
                      <p className="program-desc">{p.description}</p>
                      {p.location && (
                        <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginTop: 10, color: 'var(--gray-500)', fontSize: 12 }}>
                          <span>📍</span><span>{p.location}</span>
                          {p.slots && <><span style={{ margin: '0 4px' }}>·</span><span>👥 {p.slots} slots</span></>}
                        </div>
                      )}
                      <div style={{ marginTop: 14 }}>
                        <Countdown deadline={p.deadline} />
                      </div>
                    </div>
                    <div className="program-card-footer">
                      <span style={{ fontSize: 12, color: 'var(--gray-500)' }}>Deadline: {new Date(p.deadline).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      <Link to={`/programs/${p._id}`} className="btn btn-primary btn-sm" style={isPast ? { background: 'var(--gray-300)', borderColor: 'var(--gray-300)' } : {}}>
                        {isPast ? 'View Details' : 'Apply Now'}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Programs;
