export default function BuyerDashboard() {
  return (
    <div style={{ padding: '3rem 5%', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Client Dashboard</h1>
        <button style={{ background: 'var(--primary)', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>
          Post a Project
        </button>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Active Orders</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>3</p>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Pending Proposals</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>12</p>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Total Spent</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>$4,520</p>
        </div>
      </div>

      <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>Recent Activity</h2>
      <div className="glass-panel">
        <p style={{ color: '#a1a1aa' }}>No recent activity. Start by posting a new project or browsing services.</p>
      </div>
    </div>
  );
}
