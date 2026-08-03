import Image from 'next/image';
import Link from 'next/link';
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.container}>
      <main className={styles.main}>
        {/* HERO SECTION */}
        <section className={styles.hero}>
          <div className={styles.heroBg}>
            <Image 
              src="/images/hero.png" 
              alt="Hero Background" 
              fill 
              priority
              style={{ objectFit: 'cover' }}
            />
          </div>
          <div className={styles.heroContent}>
            <h1 className={`${styles.heroTitle} animate-fade-in delay-1`}>
              Find the right freelance service, right away
            </h1>
            <div className={`${styles.searchWrapper} animate-fade-in delay-3`}>
              <input type="text" placeholder="Search for any service..." className={styles.heroSearch} />
              <button className={styles.heroSearchBtn}>
                <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </button>
            </div>

            <div className={`${styles.popularSearches} animate-fade-in delay-3`}>
              <span className={styles.popularLabel}>Popular:</span>
              <button className={styles.tagBtn}>Website Design</button>
              <button className={styles.tagBtn}>WordPress</button>
              <button className={styles.tagBtn}>Logo Design</button>
              <button className={styles.tagBtn}>AI Services</button>
            </div>
          </div>
        </section>

        {/* TRUST BANNER */}
        <div className={styles.trustBanner}>
          <span className={styles.trustLabel}>Trusted by</span>
          <div className={styles.trustLogos}>
            <span className={styles.trustLogo}>Meta</span>
            <span className={styles.trustLogo}>Google</span>
            <span className={styles.trustLogo}>Netflix</span>
            <span className={styles.trustLogo}>P&G</span>
            <span className={styles.trustLogo}>PayPal</span>
          </div>
        </div>

        {/* POPULAR GIGS */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Popular Professional Services</h2>
            <Link href="/explore" className={styles.viewAll}>View all →</Link>
          </div>
          <div className={styles.gigGrid}>
            {[ 
              { title: "I will build a custom Next.js web application", seller: "Alex Turner", rating: "4.9", price: 1500, avatar: "AT", image: "/images/gig_web.png" },
              { title: "I will create a modern minimalist logo design", seller: "Sarah Chen", rating: "5.0", price: 850, avatar: "SC", image: "/images/gig_logo.png" },
              { title: "I will write technical documentation and APIs", seller: "David Miller", rating: "4.8", price: 300, avatar: "DM", image: "/images/gig_doc.png" },
              { title: "I will develop a mobile app with Flutter", seller: "Elena Rostova", rating: "4.9", price: 2000, avatar: "ER", image: "/images/gig_mobile.png" },
            ].map((gig, i) => (
              <div key={i} className={styles.gigCard}>
                <div className={styles.gigImageWrapper}>
                  <Image src={gig.image} alt={gig.title} fill style={{ objectFit: 'cover' }} />
                </div>
                <div className={styles.gigInfo}>
                  <div className={styles.sellerInfo}>
                    <div className={styles.avatar}>{gig.avatar}</div>
                    <span className={styles.sellerName}>{gig.seller}</span>
                  </div>
                  <Link href="#" className={styles.gigTitle}>
                    {gig.title}
                  </Link>
                  <div className={styles.gigRating}>
                    <span className={styles.star}>★</span>
                    <span className={styles.ratingNumber}>{gig.rating}</span>
                    <span className={styles.reviews}>(124)</span>
                  </div>
                </div>
                <div className={styles.gigFooter}>
                  <span className={styles.priceLabel}>From</span>
                  <span className={styles.price}>${gig.price}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* VALUE PROP */}
        <section className={styles.valueSection}>
          <div className={styles.valueContent}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>A whole world of freelance talent at your fingertips</h2>
            </div>
            <div className={styles.featuresList}>
              <div className={styles.featureItem}>
                <div className={styles.featureIcon}>
                  <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 8v4l3 3"></path></svg>
                </div>
                <h3>The best for every budget</h3>
                <p>Find high-quality services at every price point. No hourly rates, just project-based pricing.</p>
              </div>
              <div className={styles.featureItem}>
                <div className={styles.featureIcon}>
                  <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>
                </div>
                <h3>Quality work done quickly</h3>
                <p>Find the right freelancer to begin working on your project within minutes.</p>
              </div>
              <div className={styles.featureItem}>
                <div className={styles.featureIcon}>
                  <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                </div>
                <h3>Protected payments, every time</h3>
                <p>Always know what you&apos;ll pay upfront. Your payment isn&apos;t released until you approve the work.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Axon Intelligence Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}
