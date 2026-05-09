import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnnouncementBar from '../components/AnnouncementBar';
import Countdown from '../components/Countdown';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const ProgramDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [program, setProgram] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasApplied, setHasApplied] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await api.get(`/programs/${id}`);
        setProgram(data);
        if (user) {
          const apps = await api.get('/applications');
          const applied = apps.data.some(a => a.programId?._id === id || a.programId === id);
          setHasApplied(applied);
        }
      } catch (e) {
        navigate('/programs');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id, user]);

  if (loading) return <div className="loading-center"><div className="spinner"></div></div>;
  if (!program) return null;

  const isPast = new Date(program.deadline) < new Date();

  return (
    <div>
      <AnnouncementBar />
      <Navbar />

      <div className="page-wrapper" style={{ maxWidth: 900 }}>
        <Link to="/programs" style={{ color: 'var(--green)', fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: 24 }}>← Back to Programs</Link>

        <div className="card" style={{ padding: 0 }}>
          {/* Header */}
          <div style={{ background: 'linear-gradient(135deg, var(--green-dark), var(--blue-dark))', padding: '40px 36px', borderRadius: '16px 16px 0 0' }}>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 16 }}>
              <span className={`badge badge-${program.category.toLowerCase()}`} style={{ fontSize: 13 }}>{program.category}</span>
              {isPast && <span className="badge" style={{ background: 'rgba(220,38,38,0.2)', color: '#fca5a5' }}>Expired</span>}
            </div>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(24px, 4vw, 38px)', color: 'white', marginBottom: 16 }}>{program.title}</h1>
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              {program.location && <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>📍 {program.location}</span>}
              {program.slots && <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>👥 {program.slots} slots available</span>}
            </div>
          </div>

          {/* Body */}
          <div style={{ padding: '36px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 36 }}>
              <div>
                <h3 style={{ fontSize: 18, color: 'var(--gray-900)', marginBottom: 12 }}>About This Program</h3>
                <p style={{ color: 'var(--gray-500)', lineHeight: 1.8, fontSize: 15 }}>{program.description}</p>

                <h3 style={{ fontSize: 18, color: 'var(--gray-900)', marginBottom: 12, marginTop: 28 }}>Requirements</h3>
                <div style={{ background: 'var(--gray-50)', borderRadius: 10, padding: 20, fontSize: 14, color: 'var(--gray-700)', lineHeight: 1.8, whiteSpace: 'pre-wrap' }}>
                  {program.requirements}
                </div>
              </div>

              <div>
                <div style={{ background: 'var(--gray-50)', borderRadius: 12, padding: 24 }}>
                  <h4 style={{ fontSize: 14, fontWeight: 700, color: 'var(--gray-700)', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 16 }}>Program Details</h4>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div>
                      <div style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 4 }}>DEADLINE</div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: isPast ? 'var(--danger)' : 'var(--gray-900)' }}>
                        {new Date(program.deadline).toLocaleDateString('en-NG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: 12, color: 'var(--gray-500)', marginBottom: 8 }}>TIME REMAINING</div>
                      <Countdown deadline={program.deadline} />
                    </div>
                  </div>

                  <div style={{ marginTop: 24, borderTop: '1px solid var(--gray-200)', paddingTop: 20 }}>
                    {!user ? (
                      <div style={{ textAlign: 'center' }}>
                        <p style={{ fontSize: 13, color: 'var(--gray-500)', marginBottom: 12 }}>Login to apply for this program</p>
                        <Link to="/login" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Login to Apply</Link>
                      </div>
                    ) : hasApplied ? (
                      <div style={{ textAlign: 'center', padding: '16px', background: 'var(--success-soft)', borderRadius: 10 }}>
                        <div style={{ fontSize: 24, marginBottom: 6 }}>✅</div>
                        <p style={{ color: 'var(--success)', fontWeight: 600, fontSize: 14 }}>Already Applied</p>
                        <Link to="/dashboard/applications" style={{ fontSize: 12, color: 'var(--green)', marginTop: 4, display: 'block' }}>View My Applications</Link>
                      </div>
                    ) : isPast ? (
                      <div style={{ textAlign: 'center', padding: '16px', background: 'var(--danger-soft)', borderRadius: 10 }}>
                        <p style={{ color: 'var(--danger)', fontWeight: 600 }}>Application Closed</p>
                      </div>
                    ) : (
                      <Link to={`/apply/${program._id}`} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
                        Apply Now →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProgramDetail;
