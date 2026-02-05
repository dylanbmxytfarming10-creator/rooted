import Navigation from '@/components/Navigation';
import MusicPlayer from '@/components/MusicPlayer';
import EmergencySupport from '@/components/EmergencySupport';
import Link from 'next/link';
import devotionals from '@/data/devotionals.json';

export default function DashboardPage() {
    // Get today's devotional (for demo, using first one)
    const todaysDevo = devotionals[0];

    return (
        <>
            <Navigation />

            <main className="dashboard">
                <div className="container">
                    <div className="dashboard-header">
                        <h1>Today's Walk With God</h1>
                        <p className="date">{new Date().toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}</p>
                    </div>

                    <div className="dashboard-grid">
                        {/* Today's Devotional */}
                        <div className="devotional-card card-elevated">
                            <span className="card-badge badge-reading">Today's Devotional</span>
                            <h2>{todaysDevo.title}</h2>
                            <p className="scripture-ref">{todaysDevo.scripture_reference}</p>
                            <p className="devotional-content">{todaysDevo.content}</p>

                            <div className="reflection">
                                <h4>💭 Reflect:</h4>
                                <p>{todaysDevo.reflection_question}</p>
                            </div>

                            <div className="prayer-topic">
                                <h4>🙏 Pray About:</h4>
                                <p>{todaysDevo.prayer_topic}</p>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="quick-actions">
                            <Link href="/read" className="action-card">
                                <span className="action-icon">📖</span>
                                <div>
                                    <h3>Continue Reading</h3>
                                    <p>Pick up where you left off</p>
                                </div>
                            </Link>

                            <Link href="/pray" className="action-card">
                                <span className="action-icon">🙏</span>
                                <div>
                                    <h3>Pray</h3>
                                    <p>Guided prayer assistance</p>
                                </div>
                            </Link>

                            <Link href="/courses" className="action-card">
                                <span className="action-icon">🎓</span>
                                <div>
                                    <h3>Learn</h3>
                                    <p>Continue your course</p>
                                </div>
                            </Link>

                            <Link href="/journal" className="action-card">
                                <span className="action-icon">📝</span>
                                <div>
                                    <h3>Journal</h3>
                                    <p>Your notes and reflections</p>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <MusicPlayer />
            <EmergencySupport />

            <style jsx>{`
        .dashboard {
          padding: var(--space-8) 0;
          min-height: calc(100vh - 80px);
        }

        .dashboard-header {
          text-align: center;
          margin-bottom: var(--space-12);
        }

        .dashboard-header h1 {
          font-size: var(--font-size-4xl);
          color: var(--color-primary-700);
          margin-bottom: var(--space-2);
        }

        .date {
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
          margin: 0;
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: var(--space-8);
        }

        .devotional-card {
          position: relative;
          padding: var(--space-8);
        }

        .card-badge {
          position: absolute;
          top: var(--space-6);
          right: var(--space-6);
        }

        .devotional-card h2 {
          font-size: var(--font-size-3xl);
          color: var(--color-primary-800);
          margin-bottom: var(--space-3);
        }

        .scripture-ref {
          font-size: var(--font-size-base);
          font-weight: var(--font-weight-semibold);
          color: var(--color-primary-600);
          margin-bottom: var(--space-6);
        }

        .devotional-content {
          font-size: var(--font-size-base);
          line-height: var(--line-height-relaxed);
          color: var(--color-text-primary);
          margin-bottom: var(--space-6);
        }

        .reflection,
        .prayer-topic {
          background: var(--color-primary-50);
          padding: var(--space-4);
          border-radius: var(--radius-md);
          margin-bottom: var(--space-4);
        }

        .reflection h4,
        .prayer-topic h4 {
          font-size: var(--font-size-base);
          font-weight: var(--font-weight-semibold);
          color: var(--color-primary-700);
          margin-bottom: var(--space-2);
        }

        .reflection p,
        .prayer-topic p {
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
          margin: 0;
        }

        .quick-actions {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
        }

        .action-card {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          padding: var(--space-5);
          background: var(--color-surface);
          backdrop-filter: blur(10px);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-md);
          transition: all var(--transition-base);
          text-decoration: none;
          color: var(--color-text-primary);
        }

        .action-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-xl);
          text-decoration: none;
        }

        .action-icon {
          font-size: var(--font-size-4xl);
        }

        .action-card h3 {
          font-size: var(--font-size-lg);
          font-weight: var(--font-weight-semibold);
          color: var(--color-primary-700);
          margin-bottom: var(--space-1);
        }

        .action-card p {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
          margin: 0;
        }

        @media (max-width: 1024px) {
          .dashboard-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </>
    );
}
