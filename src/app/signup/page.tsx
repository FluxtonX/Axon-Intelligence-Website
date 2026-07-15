import Link from 'next/link';
import styles from '../login/login.module.css';

export default function Signup() {
  return (
    <div className={styles.container}>
      <div className={styles.formWrapper}>
        <h1 className={styles.title}>Join Axon</h1>
        <p className={styles.subtitle}>Create an account to hire or work as a freelancer</p>
        
        <form className={styles.form}>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className={styles.inputGroup} style={{ flex: 1 }}>
              <label htmlFor="firstName">First Name</label>
              <input type="text" id="firstName" placeholder="John" required />
            </div>
            <div className={styles.inputGroup} style={{ flex: 1 }}>
              <label htmlFor="lastName">Last Name</label>
              <input type="text" id="lastName" placeholder="Doe" required />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="you@example.com" required />
          </div>
          
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="••••••••" required />
          </div>

          <div className={styles.inputGroup}>
            <label>I want to:</label>
            <select 
              style={{ 
                padding: '0.75rem 1rem', 
                borderRadius: '8px', 
                background: 'rgba(255, 255, 255, 0.03)', 
                border: '1px solid var(--glass-border)', 
                color: 'var(--foreground)' 
              }}
            >
              <option value="buyer">Hire freelancers (Client)</option>
              <option value="seller">Work as a freelancer (Talent)</option>
            </select>
          </div>
          
          <button type="submit" className={styles.submitBtn}>Create Account</button>
        </form>
        
        <div className={styles.footer}>
          Already have an account? <Link href="/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
}
