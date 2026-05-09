import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AnnouncementBar from '../components/AnnouncementBar';
import api from '../utils/api';
import toast from 'react-hot-toast';

const AMOUNTS = [1000, 5000, 10000, 25000, 50000, 100000];

const DonationPage = () => {
  const [form, setForm] = useState({ name: '', email: '', amount: '', message: '' });
  const [customAmount, setCustomAmount] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.amount || form.amount <= 0) return toast.error('Please select or enter a valid amount');
    setLoading(true);
    try {
      await api.post('/donations', form);
      setSuccess(true);
      toast.success('Thank you for your generous donation! 🙏');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Donation failed. Please try again.');
    } finally { setLoading(false); }
  };

  if (success) return (
    <div>
      <AnnouncementBar /><Navbar />
      <div style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
        <div style={{ textAlign: 'center', maxWidth: 500 }}>
          <div style={{ fontSize: 80, marginBottom: 20 }}>🎉</div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 34, marginBottom: 14 }}>Thank You!</h2>
          <p style={{ color: 'var(--gray-500)', fontSize: 16, lineHeight: 1.7, marginBottom: 28 }}>Your donation of <strong style={{ color: 'var(--green)' }}>₦{Number(form.amount).toLocaleString()}</strong> has been received. Together, we are building a stronger Nigeria, one youth at a time.</p>
          <a href="/" className="btn btn-primary btn-lg">Return to Home</a>
        </div>
      </div>
      <Footer />
    </div>
  );

  return (
    <div>
      <AnnouncementBar />
      <Navbar />
      <div style={{ background: 'linear-gradient(135deg, var(--green-dark), var(--blue-dark))', padding: '60px 20px', textAlign: 'center' }}>
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 42, color: 'white', marginBottom: 14 }}>Support Nigerian Youth</h1>
        <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 16, maxWidth: 500, margin: '0 auto' }}>Your donation funds skills training, agricultural programs, and empowerment initiatives across Nigeria</p>
      </div>

      <div className="page-wrapper" style={{ maxWidth: 700 }}>
        <div className="card" style={{ padding: 40 }}>
          <h2 style={{ fontSize: 24, marginBottom: 24 }}>Make a Donation</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input className="form-control" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Full name" required />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-control" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="your@email.com" required />
            </div>

            <div className="form-group">
              <label className="form-label">Donation Amount (₦)</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 12 }}>
                {AMOUNTS.map(amt => (
                  <button type="button" key={amt}
                    onClick={() => { setForm(f => ({ ...f, amount: amt })); setCustomAmount(false); }}
                    style={{
                      padding: '12px', borderRadius: 10, border: '2px solid',
                      borderColor: form.amount === amt && !customAmount ? 'var(--green)' : 'var(--gray-200)',
                      background: form.amount === amt && !customAmount ? 'var(--green-soft)' : 'white',
                      color: form.amount === amt && !customAmount ? 'var(--green)' : 'var(--gray-700)',
                      fontWeight: 600, fontSize: 14, cursor: 'pointer',
                    }}>
                    ₦{amt.toLocaleString()}
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => { setCustomAmount(true); setForm(f => ({ ...f, amount: '' })); }}
                style={{ background: customAmount ? 'var(--blue-soft)' : 'var(--gray-100)', color: customAmount ? 'var(--blue)' : 'var(--gray-500)', border: '2px solid', borderColor: customAmount ? 'var(--blue)' : 'var(--gray-200)', padding: '10px 18px', borderRadius: 10, fontWeight: 600, fontSize: 13, cursor: 'pointer', marginBottom: 10, width: '100%' }}>
                Other Amount
              </button>
              {customAmount && (
                <input type="number" className="form-control" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} placeholder="Enter custom amount in ₦" min="100" />
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Message (Optional)</label>
              <textarea className="form-control" rows={3} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Leave a message of encouragement..." style={{ resize: 'none' }}></textarea>
            </div>

            {form.amount > 0 && (
              <div style={{ background: 'var(--green-soft)', borderRadius: 10, padding: '14px 18px', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--green)', fontWeight: 600 }}>Total Donation:</span>
                <span style={{ color: 'var(--green)', fontWeight: 700, fontSize: 20 }}>₦{Number(form.amount || 0).toLocaleString()}</span>
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
              {loading ? '⏳ Processing...' : '❤️ Donate Now'}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default DonationPage;
