import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnnouncementBar from '../components/AnnouncementBar';
import api from '../utils/api';

const StatBox = ({ value, label, icon }) => (
  <div style={{ textAlign: 'center', padding: '30px 20px' }}>
    <div style={{ fontSize: 40, marginBottom: 6 }}>{icon}</div>
    <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 42, fontWeight: 700, color: 'white', lineHeight: 1 }}>{value}</div>
    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14, marginTop: 6 }}>{label}</div>
  </div>
);

const categories = [
  { name: 'ICT', icon: '💻', desc: 'Technology training and digital skills', color: '#1a4a7a' },
  { name: 'Agriculture', icon: '🌱', desc: 'Modern farming and agribusiness', color: '#065f46' },
  { name: 'Skills', icon: '🔧', desc: 'Vocational and technical training', color: '#92400e' },
  { name: 'Jobs', icon: '💼', desc: 'Employment placement programs', color: '#5b21b6' },
];

const Home = () => {
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/programs').then(({ data }) => {
      setPrograms(data.slice(0, 3));
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <AnnouncementBar />
      <Navbar />

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, var(--green-dark) 0%, var(--blue-dark) 60%, #0d1f3a 100%)',
        padding: '90px 20px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(29,184,112,0.12) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(26,74,122,0.2) 0%, transparent 50%)' }} />
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <div style={{ display: 'inline-block', background: 'rgba(212,160,23,0.15)', color: 'var(--gold-light)', border: '1px solid rgba(212,160,23,0.3)', borderRadius: 20, padding: '6px 18px', fontSize: 13, fontWeight: 600, marginBottom: 24, letterSpacing: 1 }}>
            🇳🇬 OFFICIAL YOUTH EMPOWERMENT PORTAL
          </div>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(36px, 6vw, 68px)', fontWeight: 700, color: 'white', lineHeight: 1.1, marginBottom: 24 }}>
            Empowering Nigeria's<br />
            <span style={{ color: 'var(--gold-light)' }}>Next Generation</span>
          </h1>
          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.75)', maxWidth: 600, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Access government-backed skills training, agricultural support, ICT programs, and employment opportunities designed to transform young Nigerian lives.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/programs" className="btn btn-lg" style={{ background: 'var(--gold)', color: 'var(--green-dark)', border: 'none', fontWeight: 700, boxShadow: '0 4px 20px rgba(212,160,23,0.4)' }}>
              Browse Programs →
            </Link>
            <Link to="/register" className="btn btn-lg" style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '2px solid rgba(255,255,255,0.3)' }}>
              Register Free
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: 'var(--green)', padding: '0 20px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0 }}>
          {[
            { value: '50K+', label: 'Registered Youths', icon: '👥' },
            { value: '200+', label: 'Active Programs', icon: '📚' },
            { value: '36', label: 'States Covered', icon: '🗺️' },
            { value: '₦2B+', label: 'Funds Disbursed', icon: '💰' },
          ].map(stat => <StatBox key={stat.label} {...stat} />)}
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '80px 20px', background: 'var(--off-white)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 50 }}>
            <h2 className="section-title" style={{ fontSize: 36 }}>Program Categories</h2>
            <p style={{ color: 'var(--gray-500)', fontSize: 16, marginTop: 10 }}>Find opportunities tailored to your interests and skills</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
            {categories.map(cat => (
              <Link key={cat.name} to={`/programs?category=${cat.name}`} style={{ textDecoration: 'none' }}>
                <div style={{ background: 'white', borderRadius: 16, padding: 30, boxShadow: 'var(--shadow)', textAlign: 'center', transition: 'all 0.3s', border: '2px solid transparent', cursor: 'pointer' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = cat.color; e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.12)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'var(--shadow)'; }}>
                  <div style={{ fontSize: 40, marginBottom: 14 }}>{cat.icon}</div>
                  <h3 style={{ fontSize: 18, color: cat.color, marginBottom: 8, fontFamily: 'DM Sans, sans-serif', fontWeight: 700 }}>{cat.name}</h3>
                  <p style={{ fontSize: 13, color: 'var(--gray-500)' }}>{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section style={{ padding: '60px 20px', background: 'white' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 36 }}>
            <div>
              <h2 className="section-title" style={{ fontSize: 32 }}>Latest Programs</h2>
              <p style={{ color: 'var(--gray-500)', marginTop: 6 }}>Recently added opportunities</p>
            </div>
            <Link to="/programs" className="btn btn-outline">View All →</Link>
          </div>
          {loading ? (
            <div className="loading-center"><div className="spinner"></div></div>
          ) : (
            <div className="programs-grid">
              {programs.map(p => (
                <div key={p._id} className="program-card">
                  <div className="program-card-header">
                    <h3 className="program-title">{p.title}</h3>
                    <span className={`badge badge-${p.category.toLowerCase()}`}>{p.category}</span>
                  </div>
                  <div className="program-card-body">
                    <p className="program-desc">{p.description}</p>
                  </div>
                  <div className="program-card-footer">
                    <span style={{ fontSize: 12, color: 'var(--gray-500)' }}>📅 {new Date(p.deadline).toLocaleDateString('en-NG')}</span>
                    <Link to={`/programs/${p._id}`} className="btn btn-primary btn-sm">Apply Now</Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'linear-gradient(135deg, var(--blue-dark), var(--green-dark))', padding: '70px 20px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 36, color: 'white', marginBottom: 16 }}>Ready to Transform Your Life?</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, marginBottom: 32, maxWidth: 500, margin: '0 auto 32px' }}>Join thousands of Nigerian youth already benefiting from EmpowerHub programs.</p>
        <Link to="/register" className="btn btn-lg" style={{ background: 'var(--gold)', color: 'var(--green-dark)', border: 'none', fontWeight: 700 }}>Get Started Today →</Link>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
