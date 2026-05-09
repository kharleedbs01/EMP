import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import api from '../../utils/api';

const DonationsList = () => {
  const [donations, setDonations] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/donations')
      .then(({ data }) => { setDonations(data.donations); setTotalAmount(data.totalAmount); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28 }}>Donations</h1>
          <p style={{ color: 'var(--gray-500)', marginTop: 4 }}>All platform donations and contributions</p>
        </div>

        <div className="stats-grid" style={{ marginBottom: 28 }}>
          {[
            { label: 'Total Donations', value: donations.length, icon: '📋', color: 'var(--blue)', bg: 'var(--blue-soft)' },
            { label: 'Total Amount Raised', value: `₦${totalAmount.toLocaleString()}`, icon: '💰', color: 'var(--success)', bg: 'var(--success-soft)' },
            { label: 'Average Donation', value: donations.length > 0 ? `₦${Math.round(totalAmount / donations.length).toLocaleString()}` : '₦0', icon: '📊', color: 'var(--green)', bg: 'var(--green-soft)' },
            { label: 'This Month', value: `₦${donations.filter(d => new Date(d.createdAt).getMonth() === new Date().getMonth()).reduce((s, d) => s + d.amount, 0).toLocaleString()}`, icon: '📅', color: 'var(--warning)', bg: 'var(--warning-soft)' },
          ].map(s => (
            <div key={s.label} className="stat-card" style={{ borderLeftColor: s.color }}>
              <div className="stat-icon" style={{ background: s.bg }}><span style={{ fontSize: 22 }}>{s.icon}</span></div>
              <div><div className="stat-value" style={{ fontSize: s.value.length > 8 ? 20 : 28 }}>{s.value}</div><div className="stat-label">{s.label}</div></div>
            </div>
          ))}
        </div>

        <div className="card" style={{ padding: 0 }}>
          {loading ? (
            <div className="loading-center" style={{ padding: 50 }}><div className="spinner"></div></div>
          ) : donations.length === 0 ? (
            <div className="empty-state" style={{ padding: 50 }}>
              <div className="icon">💳</div>
              <h3>No donations yet</h3>
              <p>Donations will appear here once submitted</p>
            </div>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Donor</th>
                    <th>Email</th>
                    <th>Amount</th>
                    <th>Message</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((d, i) => (
                    <tr key={d._id}>
                      <td style={{ fontSize: 13, color: 'var(--gray-500)' }}>{i + 1}</td>
                      <td style={{ fontWeight: 600, fontSize: 14 }}>{d.name}</td>
                      <td style={{ fontSize: 13, color: 'var(--gray-500)' }}>{d.email}</td>
                      <td>
                        <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--success)' }}>₦{d.amount.toLocaleString()}</span>
                      </td>
                      <td style={{ fontSize: 13, color: 'var(--gray-600)', maxWidth: 200 }}>
                        {d.message || <span style={{ color: 'var(--gray-400)', fontStyle: 'italic' }}>No message</span>}
                      </td>
                      <td style={{ fontSize: 12, color: 'var(--gray-500)' }}>
                        {new Date(d.createdAt).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr style={{ background: 'var(--gray-50)' }}>
                    <td colSpan={3} style={{ padding: '14px 16px', fontWeight: 700, fontSize: 14 }}>TOTAL</td>
                    <td style={{ padding: '14px 16px', fontWeight: 700, fontSize: 16, color: 'var(--success)' }}>₦{totalAmount.toLocaleString()}</td>
                    <td colSpan={2}></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default DonationsList;
