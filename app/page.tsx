import Link from 'next/link';

export default function HomePage() {
    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content">
                        <span className="hero-icon">🌱</span>
                        <h1 className="hero-title">Rooted</h1>
                        <p className="hero-tagline">
                            Grow deeper in faith.<br />
                            One step, one verse, one prayer at a time.
                        </p>
                        <div className="hero-actions">
                            <Link href="/auth/signup" className="btn btn-primary btn-lg">
                                Start Growing Today →
                            </Link>
                            <Link href="/auth/login" className="btn btn-secondary btn-lg">
                                Sign In
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="section features">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Everything You Need to Grow</h2>
                        <p className="section-subtitle">
                            A complete spiritual growth platform designed to help you deepen your relationship with God
                        </p>
                    </div>

                    <div className="features-grid">
                        <div className="feature-card">
                            <span className="feature-icon">📖</span>
                            <h3>Guided Bible Reading</h3>
                            <p>Read Scripture with simple explanations, reflections, and applications. Like having a gentle Bible teacher with you.</p>
                        </div>

                        <div className="feature-card">
                            <span className="feature-icon">🙏</span>
                            <h3>Prayer Help</h3>
                            <p>Learn how to pray with guided templates for anxiety, gratitude, guidance, and more. Never feel lost in prayer again.</p>
                        </div>

                        <div className="feature-card">
                            <span className="feature-icon">🎓</span>
                            <h3>Faith Courses</h3>
                            <p>Short, simple courses like "Who Is Jesus?" and "How to Pray" that build your understanding step by step.</p>
                        </div>

                        <div className="feature-card">
                            <span className="feature-icon">🌱</span>
                            <h3>Beginner Mode</h3>
                            <p>Brand new to faith? Start here with a gentle introduction to the Bible, prayer, and Christian life.</p>
                        </div>

                        <div className="feature-card">
                            <span className="feature-icon">🎧</span>
                            <h3>Focus Music</h3>
                            <p>Soft worship music to help you pray, reflect, and stay focused during your quiet time with God.</p>
                        </div>

                        <div className="feature-card">
                            <span className="feature-icon">📝</span>
                            <h3>Spiritual Journal</h3>
                            <p>Highlight verses, write notes, save prayers, and track what God is teaching you on your journey.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <div className="cta-card">
                        <h2>Ready to Grow Deeper?</h2>
                        <p>Join thousands growing in their faith, one step at a time.</p>
                        <Link href="/auth/signup" className="btn btn-accent btn-lg">
                            Get Started Free
                        </Link>
                    </div>
                </div>
            </section>

            <style jsx>{`
        .landing-page {
          min-height: 100vh;
        }

        .hero {
          min-height: 90vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, 
            var(--color-primary-50) 0%, 
            var(--color-accent-50) 100%);
          position: relative;
          overflow: hidden;
        }

        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-image: 
            radial-gradient(circle at 20% 50%, rgba(74, 124, 48, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(212, 175, 55, 0.1) 0%, transparent 50%);
          pointer-events: none;
        }

        .hero-content {
          text-align: center;
          position: relative;
          z-index: 1;
          animation: fadeIn 1s ease-out;
        }

        .hero-icon {
          font-size: 5rem;
          display: block;
          margin-bottom: var(--space-4);
        }

        .hero-title {
          font-size: var(--font-size-6xl);
          font-family: var(--font-family-heading);
          color: var(--color-primary-800);
          margin-bottom: var(--space-4);
        }

        .hero-tagline {
          font-size: var(--font-size-2xl);
          color: var(--color-text-secondary);
          margin-bottom: var(--space-10);
          line-height: var(--line-height-relaxed);
        }

        .hero-actions {
          display: flex;
          gap: var(--space-4);
          justify-content: center;
          flex-wrap: wrap;
        }

        .features {
          background: var(--color-bg-primary);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--space-6);
        }

        .feature-card {
          background: var(--color-surface);
          backdrop-filter: blur(10px);
          padding: var(--space-8);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-md);
          transition: all var(--transition-base);
          text-align: center;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-2xl);
        }

        .feature-icon {
          font-size: 4rem;
          display: block;
          margin-bottom: var(--space-4);
        }

        .feature-card h3 {
          font-size: var(--font-size-xl);
          color: var(--color-primary-700);
          margin-bottom: var(--space-3);
        }

        .feature-card p {
          color: var(--color-text-secondary);
          line-height: var(--line-height-relaxed);
          margin: 0;
        }

        .cta-section {
          background: linear-gradient(135deg, 
            var(--color-primary-700) 0%, 
            var(--color-primary-900) 100%);
          color: white;
        }

        .cta-card {
          text-align: center;
          max-width: 600px;
          margin: 0 auto;
        }

        .cta-card h2 {
          font-size: var(--font-size-4xl);
          color: white;
          margin-bottom: var(--space-4);
        }

        .cta-card p {
          font-size: var(--font-size-lg);
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: var(--space-8);
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: var(--font-size-4xl);
          }

          .hero-tagline {
            font-size: var(--font-size-lg);
          }

          .hero-actions {
            flex-direction: column;
            align-items: center;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </div>
    );
}
