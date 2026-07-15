import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link href="/">Axon <span className={styles.logoDot}>.</span></Link>
      </div>
      
      <div className={styles.searchBar}>
        <input type="text" placeholder="What service are you looking for today?" className={styles.searchInput} />
        <button className={styles.searchBtn}>
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>
      </div>

      <nav className={styles.nav}>
        <Link href="/dashboard" className={styles.navLink}>Dashboard</Link>
        <Link href="/login" className={styles.navLink}>Sign In</Link>
        <Link href="/signup" className={styles.primaryBtn}>Join</Link>
      </nav>
    </header>
  );
}
