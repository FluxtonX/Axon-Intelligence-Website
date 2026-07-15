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
            <div className={`${styles.heroBadge} animate-fade-in`}>The Professional Network</div>
            <h1 className={`${styles.heroTitle} animate-fade-in delay-1`}>
              Find the right freelance service, right away.
            </h1>
            <p className={`${styles.heroSubtitle} animate-fade-in delay-2`}>
              Connect with verified professionals and agencies for your most important projects. Real experts. Real results.
            </p>
            
            <div className={`${styles.searchWrapper} animate-fade-in delay-3`}>
              <input type="text" placeholder="What are you looking for?" className={styles.heroSearch} />
              <button className={styles.heroSearchBtn}>Search</button>
            </div>

            <div className={`${styles.popularSearches} animate-fade-in delay-3`}>
              <span className={styles.popularLabel}>Popular:</span>
              <button className={styles.tagBtn}>Software Engineering</button>
              <button className={styles.tagBtn}>Product Design</button>
              <button className={styles.tagBtn}>Technical Writing</button>
            </div>
          </div>
        </section>

        {/* TRUST BANNER */}
        <div className={styles.trustBanner}>
          <span className={styles.trustLabel}>Trusted by engineering teams at</span>
          <div className={styles.trustLogos}>
            <span className={styles.trustLogo}>Acme Corp</span>
            <span className={styles.trustLogo}>GlobalTech</span>
            <span className={styles.trustLogo}>NextGen</span>
            <span className={styles.trustLogo}>Vertex</span>
          </div>
        </div>

        {/* POPULAR GIGS */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Explore services</h2>
            <Link href="#" className={styles.viewAll}>View all →</Link>
          </div>
          <div className={styles.gigGrid}>
            {[ 
              { title: "Full-stack Next.js application development", image: "/images/gig_web.png", seller: "Alex Turner", rating: "4.9", price: 1500, avatar: "AT" },
              { title: "Brand identity and logo design for startups", image: "/images/gig_logo.png", seller: "Sarah Chen", rating: "5.0", price: 850, avatar: "SC" },
              { title: "Technical documentation and API guides", image: "/images/gig_voice.png", seller: "David Miller", rating: "4.8", price: 300, avatar: "DM" },
              { title: "Mobile app development with Flutter", image: "/images/gig_web.png", seller: "Elena Rostova", rating: "4.9", price: 2000, avatar: "ER" },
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
                  <span className={styles.priceLabel}>FROM</span>
                  <span className={styles.price}>${gig.price}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* VALUE PROP */}
        <section className={styles.valueSection}>
          <div className={styles.valueContent}>
            <div className={styles.featuresList}>
              <div className={styles.featureItem}>
                <div className={styles.featureIcon}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
                </div>
                <h3>Verified Professionals</h3>
                <p>Every freelancer on our platform undergoes a strict vetting process. You only work with proven experts.</p>
              </div>
              <div className={styles.featureItem}>
                <div className={styles.featureIcon}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
                </div>
                <h3>Secure Collaboration</h3>
                <p>Manage requirements, milestones, and deliverables in one secure, unified workspace.</p>
              </div>
              <div className={styles.featureItem}>
                <div className={styles.featureIcon}>
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                </div>
                <h3>Protected Payments</h3>
                <p>Your funds are held safely in escrow and only released when you approve the final work.</p>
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
