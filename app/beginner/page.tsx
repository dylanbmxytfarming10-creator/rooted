import Navigation from '@/components/Navigation';
import MusicPlayer from '@/components/MusicPlayer';
import EmergencySupport from '@/components/EmergencySupport';
import Link from 'next/link';
import glossary from '@/data/glossary.json';

export default function BeginnerPage() {
    const terms = Object.values(glossary);

    return (
        <>
            <Navigation />

            <main className="beginner-page">
                <div className="container">
                    <div className="welcome-section">
                        <h1>🌱 Welcome to Your Faith Journey!</h1>
                        <p className="intro">
                            We're so glad you're here. If you're brand new to the Bible or Christianity,
                            this is the perfect place to start. We'll guide you step by step.
                        </p>
                    </div>

                    <div className="getting-started">
                        <h2>📖 Getting Started</h2>
                        <div className="steps-grid">
                            <div className="step-card">
                                <span className="step-number">1</span>
                                <h3>Start with the Gospel of John</h3>
                                <p>The best place to begin is learning about Jesus. The Gospel of John tells His story in a beautiful, accessible way.</p>
                                <Link href="/read?book=John&chapter=1" className="btn btn-primary">
                                    Begin Reading →
                                </Link>
                            </div>

                            <div className="step-card">
                                <span className="step-number">2</span>
                                <h3>Learn How to Pray</h3>
                                <p>Prayer is simply talking to God. We'll guide you with templates and examples to help you get started.</p>
                                <Link href="/courses/how-to-pray/lesson-1" className="btn btn-primary">
                                    Learn to Pray →
                                </Link>
                            </div>

                            <div className="step-card">
                                <span className="step-number">3</span>
                                <h3>Who Is Jesus?</h3>
                                <p>Take our beginner course to understand who Jesus is, why He came, and what it means to follow Him.</p>
                                <Link href="/courses/who-is-jesus/lesson-1" className="btn btn-primary">
                                    Start Course →
                                </Link>
                            </div>
                        </div>
                    </div>

                    <div className="glossary-section">
                        <h2>📚 Christian Terms Explained</h2>
                        <p className="section-subtitle">
                            Christianity has its own vocabulary. Here are simple explanations of common terms:
                        </p>

                        <div className="glossary-grid">
                            {terms.map((item) => (
                                <div key={item.term} className="glossary-card">
                                    <h3>{item.term}</h3>
                                    <p className="simple-explanation">{item.simpleExplanation}</p>
                                    <p className="scripture-ref">📖 {item.scripture}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="encouragement-section">
                        <h2>💚 You Belong Here</h2>
                        <p>
                            Everyone starts somewhere. There are no silly questions, and you don't need to know
                            everything. God meets you right where you are. Take your time, explore at your own pace,
                            and know that you're loved and welcomed.
                        </p>
                    </div>
                </div>
            </main>

            <MusicPlayer />
            <EmergencySupport />

            <style jsx>{`
        .beginner-page {
          padding: var(--space-8) 0 var(--space-20);
          min-height: 100vh;
        }

        .welcome-section {
          text-align: center;
          margin-bottom: var(--space-16);
        }

        .welcome-section h1 {
          font-size: var(--font-size-5xl);
          color: var(--color-primary-700);
          margin-bottom: var(--space-4);
        }

        .intro {
          font-size: var(--font-size-xl);
          color: var(--color-text-secondary);
          line-height: var(--line-height-relaxed);
          max-width: 800px;
          margin: 0 auto;
        }

        .getting-started {
          margin-bottom: var(--space-16);
        }

        .getting-started h2 {
          font-size: var(--font-size-3xl);
          color: var(--color-primary-700);
          text-align: center;
          margin-bottom: var(--space-8);
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--space-6);
        }

        .step-card {
          background: var(--color-surface);
          backdrop-filter: blur(10px);
          padding: var(--space-8);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-md);
          position: relative;
          transition: all var(--transition-base);
        }

        .step-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-xl);
        }

        .step-number {
          position: absolute;
          top: var(--space-6);
          right: var(--space-6);
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, var(--color-accent-600), var(--color-accent-700));
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: var(--font-size-xl);
          font-weight: var(--font-weight-bold);
        }

        .step-card h3 {
          font-size: var(--font-size-xl);
          color: var(--color-primary-800);
          margin-bottom: var(--space-3);
        }

        .step-card p {
          font-size: var(--font-size-base);
          line-height: var(--line-height-relaxed);
          color: var(--color-text-secondary);
          margin-bottom: var(--space-6);
        }

        .glossary-section {
          margin-bottom: var(--space-16);
        }

        .glossary-section h2 {
          font-size: var(--font-size-3xl);
          color: var(--color-primary-700);
          text-align: center;
          margin-bottom: var(--space-3);
        }

        .section-subtitle {
          text-align: center;
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
          margin-bottom: var(--space-8);
        }

        .glossary-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: var(--space-4);
        }

        .glossary-card {
          background: var(--color-surface);
          padding: var(--space-5);
          border-radius: var(--radius-lg);
          border-left: 4px solid var(--color-primary-600);
        }

        .glossary-card h3 {
          font-size: var(--font-size-lg);
          color: var(--color-primary-700);
          margin-bottom: var(--space-2);
        }

        .simple-explanation {
          font-size: var(--font-size-sm);
          line-height: var(--line-height-relaxed);
          color: var(--color-text-primary);
          margin-bottom: var(--space-2);
        }

        .scripture-ref {
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
          font-weight: var(--font-weight-medium);
          margin: 0;
        }

        .encouragement-section {
          background: linear-gradient(135deg, 
            rgba(74, 124, 48, 0.1),
            rgba(212, 175, 55, 0.1)
          );
          padding: var(--space-10);
          border-radius: var(--radius-2xl);
          text-align: center;
        }

        .encouragement-section h2 {
          font-size: var(--font-size-3xl);
          color: var(--color-primary-800);
          margin-bottom: var(--space-4);
        }

        .encouragement-section p {
          font-size: var(--font-size-lg);
          line-height: var(--line-height-relaxed);
          color: var(--color-text-secondary);
          max-width: 700px;
          margin: 0 auto;
        }

        @media (max-width: 768px) {
          .steps-grid {
            grid-template-columns: 1fr;
          }

          .glossary-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </>
    );
}
