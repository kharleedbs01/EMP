import { Link } from 'react-router-dom';

const Footer = () => (
  <footer style={{ background: 'var(--blue-dark)', color: 'rgba(255,255,255,0.8)', paddingTop: 50 }}>
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, paddingBottom: 40 }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <div style={{ width: 38, height: 38, background: 'var(--gold)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 700, color: 'var(--blue-dark)' }}>E</div>
          <span style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, fontWeight: 700, color: 'white' }}>EmpowerHub</span>
        </div>
        <p style={{ fontSize: 13, lineHeight: 1.7, color: 'rgba(255,255,255,0.6)' }}>
          Empowering Nigerian youth with skills, opportunities, and resources for a prosperous future.
        </p>
        <div style={{ display: 'flex', gap: 12, marginTop: 20 }}>
          {['📘', '🐦', '📷', '▶️'].map((icon, i) => (
            <a key={i} href="#" style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.1)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, textDecoration: 'none', transition: 'background 0.2s' }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.2)'}
              onMouseLeave={e => e.target.style.background = 'rgba(255,255,255,0.1)'}>{icon}</a>
          ))}
        </div>
      </div>

      <div>
        <h4 style={{ color: 'white', fontSize: 15, fontWeight: 700, marginBottom: 16, fontFamily: 'DM Sans, sans-serif', textTransform: 'uppercase', letterSpacing: 1 }}>Quick Links</h4>
        {[
          { to: '/', label: 'Home' },
          { to: '/programs', label: 'All Programs' },
          { to: '/about', label: 'About Us' },
          { to: '/contact', label: 'Contact' },
          { to: '/donate', label: 'Donate' },
        ].map(link => (
          <Link key={link.to} to={link.to} style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: 14, marginBottom: 10, transition: 'color 0.2s' }}
            onMouseEnter={e => e.target.style.color = 'var(--gold-light)'}
            onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>{link.label}</Link>
        ))}
      </div>

      <div>
        <h4 style={{ color: 'white', fontSize: 15, fontWeight: 700, marginBottom: 16, fontFamily: 'DM Sans, sans-serif', textTransform: 'uppercase', letterSpacing: 1 }}>Programs</h4>
        {['ICT & Technology', 'Agriculture', 'Skills Training', 'Job Placement'].map(cat => (
          <Link key={cat} to={`/programs?category=${cat.split(' ')[0]}`} style={{ display: 'block', color: 'rgba(255,255,255,0.6)', fontSize: 14, marginBottom: 10 }}>{cat}</Link>
        ))}
      </div>

      <div>
        <h4 style={{ color: 'white', fontSize: 15, fontWeight: 700, marginBottom: 16, fontFamily: 'DM Sans, sans-serif', textTransform: 'uppercase', letterSpacing: 1 }}>Contact Info</h4>
        {[
          { icon: '📍', text: 'Federal Secretariat, Abuja, FCT, Nigeria' },
          { icon: '📞', text: '+234 706 4444 737' },
          { icon: '✉️', text: 'info@empowerhub.gov.ng' },
          { icon: '🕐', text: 'Mon–Fri: 8:00 AM – 5:00 PM WAT' },
        ].map((item, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 12, alignItems: 'flex-start' }}>
            <span style={{ fontSize: 14 }}>{item.icon}</span>
            <span style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>{item.text}</span>
          </div>
        ))}
      </div>
    </div>

    <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', padding: '20px', textAlign: 'center' }}>
      <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
        © {new Date().getFullYear()} EmpowerHub Nigeria. All rights reserved. | Built with ❤️ for Nigerian Youth
      </p>
    </div>
  </footer>
);

export default Footer;
