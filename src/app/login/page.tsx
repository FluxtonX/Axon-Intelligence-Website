import Link from 'next/link';
import styles from './login.module.css';

export default function Login() {
  return (
    <div className={styles.container}>
      <div className={styles.formWrapper}>
        <h1 className={styles.title}>Welcome Back</h1>
        <p className={styles.subtitle}>Sign in to your Axon Intelligence account</p>
        
        <form className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="you@example.com" required />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" placeholder="••••••••" required />
          </div>
          
          <div className={styles.forgotPassword}>
            <a href="#">Forgot password?</a>
          </div>
          
          <button type="submit" className={styles.submitBtn}>Sign In</button>
        </form>
        
        <div className={styles.footer}>
          Don't have an account? <Link href="/signup">Join now</Link>
        </div>
      </div>
    </div>
  );
}
