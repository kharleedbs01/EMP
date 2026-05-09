import { useState, useEffect } from 'react';
import Sidebar from '../../components/Sidebar';
import api from '../../utils/api';

const AnalyticsDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/applications/stats/overview')
      .then(({ data }) => setStats(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const barWidth = (count) => stats?.total > 0 ? `${(count / stats.total) * 100}%` : '0%';

  const categoryColors = { ICT: '#1a4a7a', Agriculture: '#065f46', Skills: '#92400e', Jobs: '#5b21b6' };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <main className="main-content">
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28 }}>Analytics Dashboard</h1>
          <p style={{ color: 'var(--gray-500)', marginTop: 4 }}>Real-time platform performance metrics</p>
        </div>

        {loading ? (
          <div className="loading-center"><div className="spinner"></div></div>
        ) : !stats ? (
          <div className="empty-state"><div className="icon">📊</div><h3>No data yet</h3></div>
        ) : (
          <>
            {/* KPI Cards */}
            <div className="stats-grid" style={{ marginBottom: 30 }}>
              {[
                { label: 'Total Applications', value: stats.total, icon: '📋', color: 'var(--blue)', bg: 'var(--blue-soft)' },
                { label: 'Approved', value: stats.approved, icon: '✅', color: 'var(--success)', bg: 'var(--success-soft)' },
                { label: 'Rejected', value: stats.rejected, icon: '❌', color: 'var(--danger)', bg: 'var(--danger-soft)' },
                { label: 'Pending', value: stats.pending, icon: '⏳', color: 'var(--warning)', bg: 'var(--warning-soft)' },
              ].map(s => (
                <div key={s.label} className="stat-card" style={{ borderLeftColor: s.color }}>
                  <div className="stat-icon" style={{ background: s.bg }}><span style={{ fontSize: 22 }}>{s.icon}</span></div>
                  <div><div className="stat-value">{s.value}</div><div className="stat-label">{s.label}</div></div>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              {/* Approval Rate visual */}
              <div className="card" style={{ padding: 28 }}>
                <h3 style={{ fontSize: 18, marginBottom: 24 }}>Application Outcomes</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {[
                    { label: 'Approved', count: stats.approved, color: 'var(--success)' },
                    { label: 'Rejected', count: stats.rejected, color: 'var(--danger)' },
                    { label: 'Pending', count: stats.pending, color: 'var(--warning)' },
                  ].map(item => (
                    <div key={item.label}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                        <span style={{ fontSize: 14, color: 'var(--gray-700)' }}>{item.label}</span>
                        <span style={{ fontSize: 14, fontWeight: 700, color: item.color }}>{item.count} ({stats.total > 0 ? ((item.count / stats.total) * 100).toFixed(1) : 0}%)</span>
                      </div>
                      <div style={{ background: 'var(--gray-100)', borderRadius: 8, height: 10, overflow: 'hidden' }}>
                        <div style={{ width: barWidth(item.count), height: '100%', background: item.color, borderRadius: 8, transition: 'width 1s ease' }} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Approval rate ring */}
                <div style={{ marginTop: 28, textAlign: 'center', padding: '20px', background: 'var(--green-soft)', borderRadius: 12 }}>
                  <div style={{ fontSize: 52, fontWeight: 700, color: 'var(--green)', fontFamily: 'DM Sans, sans-serif', lineHeight: 1 }}>
                    {stats.approvalRate}%
                  </div>
                  <div style={{ fontSize: 14, color: 'var(--gray-500)', marginTop: 6 }}>Overall Approval Rate</div>
                </div>
              </div>

              {/* Applications by Category */}
              <div className="card" style={{ padding: 28 }}>
                <h3 style={{ fontSize: 18, marginBottom: 24 }}>Applications by Category</h3>
                {stats.byCategory.length === 0 ? (
                  <div style={{ textAlign: 'center', color: 'var(--gray-500)', padding: 30 }}>No category data yet</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {stats.byCategory.map(cat => {
                      const color = categoryColors[cat._id] || 'var(--gray-500)';
                      return (
                        <div key={cat._id}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <div style={{ width: 12, height: 12, borderRadius: 3, background: color }} />
                              <span style={{ fontSize: 14 }}>{cat._id}</span>
                            </div>
                            <span style={{ fontSize: 14, fontWeight: 700, color }}>
                              {cat.count} ({stats.total > 0 ? ((cat.count / stats.total) * 100).toFixed(1) : 0}%)
                            </span>
                          </div>
                          <div style={{ background: 'var(--gray-100)', borderRadius: 8, height: 10, overflow: 'hidden' }}>
                            <div style={{ width: barWidth(cat.count), height: '100%', background: color, borderRadius: 8, transition: 'width 1s ease' }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div style={{ marginTop: 24, padding: '16px', background: 'var(--blue-soft)', borderRadius: 10 }}>
                  <p style={{ fontSize: 13, color: 'var(--blue)', margin: 0, lineHeight: 1.6 }}>
                    📊 <strong>Insight:</strong> {stats.byCategory.length > 0
                      ? `${stats.byCategory.sort((a, b) => b.count - a.count)[0]?._id} has the highest demand with ${stats.byCategory.sort((a, b) => b.count - a.count)[0]?.count} applications.`
                      : 'No category data available yet.'}
                  </p>
                </div>
              </div>

              {/* Summary table */}
              <div className="card" style={{ padding: 28, gridColumn: '1 / -1' }}>
                <h3 style={{ fontSize: 18, marginBottom: 20 }}>Summary Report</h3>
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>Value</th>
                        <th>Percentage</th>
                        <th>Trend</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { metric: 'Total Applications Received', value: stats.total, pct: '100%', trend: '📈 Growing' },
                        { metric: 'Applications Approved', value: stats.approved, pct: `${stats.approvalRate}%`, trend: '✅ Positive' },
                        { metric: 'Applications Rejected', value: stats.rejected, pct: `${stats.total > 0 ? ((stats.rejected / stats.total) * 100).toFixed(1) : 0}%`, trend: '📊 Normal' },
                        { metric: 'Awaiting Review', value: stats.pending, pct: `${stats.total > 0 ? ((stats.pending / stats.total) * 100).toFixed(1) : 0}%`, trend: '⏳ Pending' },
                      ].map(row => (
                        <tr key={row.metric}>
                          <td style={{ fontWeight: 500 }}>{row.metric}</td>
                          <td style={{ fontWeight: 700, fontSize: 16 }}>{row.value}</td>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                              <div style={{ flex: 1, background: 'var(--gray-100)', borderRadius: 4, height: 6, overflow: 'hidden' }}>
                                <div style={{ width: row.pct, height: '100%', background: 'var(--green)', borderRadius: 4 }} />
                              </div>
                              <span style={{ fontSize: 13, fontWeight: 600, width: 45, textAlign: 'right' }}>{row.pct}</span>
                            </div>
                          </td>
                          <td style={{ fontSize: 13 }}>{row.trend}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default AnalyticsDashboard;
