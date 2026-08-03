import Link from 'next/link';
import Image from 'next/image';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.topNav}>
        <div className={styles.logoContainer}>
          <Link href="/">
            <Image 
              src="/logo_axon.png" 
              alt="Axon Intelligence Logo" 
              width={140} 
              height={40} 
              className={styles.logoImage}
              priority
            />
          </Link>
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

        <nav className={styles.navLinks}>
          <Link href="/pro" className={styles.navLink}>Axon Pro</Link>
          <Link href="/explore" className={styles.navLink}>Explore</Link>
          <Link href="/seller" className={styles.navLink}>Become a Seller</Link>
          <Link href="/login" className={styles.navLink}>Sign In</Link>
          <Link href="/signup" className={`btn-primary ${styles.joinBtn}`}>Join</Link>
        </nav>
      </div>
      
      <div className={styles.bottomNav}>
        <div className={styles.categories}>
          <Link href="/categories/graphics">Graphics & Design</Link>
          <Link href="/categories/programming">Programming & Tech</Link>
          <Link href="/categories/marketing">Digital Marketing</Link>
          <Link href="/categories/video">Video & Animation</Link>
          <Link href="/categories/writing">Writing & Translation</Link>
          <Link href="/categories/music">Music & Audio</Link>
          <Link href="/categories/business">Business</Link>
          <Link href="/categories/data">Data</Link>
        </div>
      </div>
    </header>
  );
}
