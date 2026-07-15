export default function SellerDashboard() {
  return (
    <div style={{ padding: '3rem 5%', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>Freelancer Dashboard</h1>
        <button style={{ background: 'transparent', color: 'var(--foreground)', border: '1px solid var(--glass-border)', padding: '0.75rem 1.5rem', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}>
          Create New Service (Gig)
        </button>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Earnings to Date</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>$12,450</p>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Active Orders</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>4</p>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Completed Orders</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>38</p>
        </div>
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ color: '#a1a1aa', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Rating</h3>
          <p style={{ fontSize: '2rem', fontWeight: 700 }}>4.9 <span style={{ color: '#f59e0b', fontSize: '1.5rem' }}>★</span></p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>Active Orders</h2>
          <div className="glass-panel">
            <p style={{ color: '#a1a1aa' }}>You have 4 active orders in progress. Keep up the great work!</p>
          </div>
        </div>
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>Messages</h2>
          <div className="glass-panel">
            <p style={{ color: '#a1a1aa' }}>No new messages.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
