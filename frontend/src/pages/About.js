import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnnouncementBar from '../components/AnnouncementBar';

export const About = () => (
  <div>
    <AnnouncementBar />
    <Navbar />
    <div style={{ background: 'linear-gradient(135deg, var(--green-dark), var(--blue-dark))', padding: '60px 20px', textAlign: 'center' }}>
      <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 42, color: 'white', marginBottom: 14 }}>About EmpowerHub</h1>
      <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, maxWidth: 600, margin: '0 auto' }}>Nigeria's premier youth empowerment platform, connecting opportunities to ambition</p>
    </div>

    <div className="page-wrapper" style={{ maxWidth: 900 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, marginBottom: 40 }}>
        <div className="card" style={{ padding: 30 }}>
          <h2 style={{ fontSize: 24, marginBottom: 14 }}>Our Mission</h2>
          <p style={{ color: 'var(--gray-500)', lineHeight: 1.8 }}>
            EmpowerHub is committed to transforming the lives of Nigerian youth by providing access to skills development programs, agricultural training, ICT education, and employment opportunities. We bridge the gap between potential and possibility.
          </p>
        </div>
        <div className="card" style={{ padding: 30 }}>
          <h2 style={{ fontSize: 24, marginBottom: 14 }}>Our Vision</h2>
          <p style={{ color: 'var(--gray-500)', lineHeight: 1.8 }}>
            A Nigeria where every young person, regardless of background or location, has access to quality empowerment programs that equip them to build sustainable livelihoods and contribute to national development.
          </p>
        </div>
      </div>

      <div className="card" style={{ padding: 36, marginBottom: 30 }}>
        <h2 style={{ fontSize: 28, marginBottom: 24, textAlign: 'center' }}>Why EmpowerHub?</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 24 }}>
          {[
            { icon: '🏛️', title: 'Government Backed', desc: 'Official programs with verified funding and oversight' },
            { icon: '🌍', title: 'Nationwide Reach', desc: 'Programs available across all 36 states and FCT' },
            { icon: '🆓', title: 'Free Registration', desc: 'No cost to apply — opportunities are for everyone' },
            { icon: '📱', title: 'Digital First', desc: 'Apply from anywhere using your phone or computer' },
            { icon: '✅', title: 'Transparent Process', desc: 'Track your application status in real-time' },
            { icon: '🤝', title: 'Mentorship Support', desc: 'Connect with mentors and industry professionals' },
          ].map(item => (
            <div key={item.title} style={{ textAlign: 'center', padding: 20 }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>{item.icon}</div>
              <h4 style={{ fontSize: 15, color: 'var(--gray-900)', marginBottom: 6, fontFamily: 'DM Sans, sans-serif', fontWeight: 700 }}>{item.title}</h4>
              <p style={{ fontSize: 13, color: 'var(--gray-500)', lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
    <Footer />
  </div>
);

export const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! We will get back to you within 2 working days.');
    e.target.reset();
  };

  return (
    <div>
      <AnnouncementBar />
      <Navbar />
      <div style={{ background: 'linear-gradient(135deg, var(--green-dark), var(--blue-dark))', padding: '60px 20px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 42, color: 'white', marginBottom: 14 }}>Contact Us</h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16 }}>We're here to help. Reach out to us anytime.</p>
      </div>

      <div className="page-wrapper" style={{ maxWidth: 900 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30 }}>
          <div>
            <div className="card" style={{ padding: 30, marginBottom: 20 }}>
              <h3 style={{ fontSize: 20, marginBottom: 20 }}>Get In Touch</h3>
              {[
                { icon: '📍', label: 'Address', value: 'Federal Secretariat Complex, Phase III, Abuja, FCT, Nigeria' },
                { icon: '📞', label: 'Phone', value: '+234 800 EMPOWER (0800-367-6937)' },
                { icon: '✉️', label: 'Email', value: 'info@empowerhub.gov.ng' },
                { icon: '🕐', label: 'Office Hours', value: 'Monday – Friday: 8:00 AM – 5:00 PM WAT' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', gap: 14, marginBottom: 18 }}>
                  <div style={{ width: 40, height: 40, background: 'var(--green-soft)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--gray-500)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>{item.label}</div>
                    <div style={{ fontSize: 14, color: 'var(--gray-700)', marginTop: 2 }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ padding: 30 }}>
            <h3 style={{ fontSize: 20, marginBottom: 20 }}>Send a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input className="form-control" placeholder="Your name" required />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="your@email.com" required />
              </div>
              <div className="form-group">
                <label className="form-label">Subject</label>
                <input className="form-control" placeholder="Subject" required />
              </div>
              <div className="form-group">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows={5} placeholder="Your message..." required style={{ resize: 'vertical' }}></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Send Message 📨</button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
