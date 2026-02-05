import Navigation from '@/components/Navigation';
import MusicPlayer from '@/components/MusicPlayer';
import EmergencySupport from '@/components/EmergencySupport';

export default function JournalPage() {
    // In production, these would load from Supabase
    const sampleNotes = [
        { id: 1, verse: 'John 3:16', text: 'This verse reminds me of God\'s incredible love...', date: '2026-02-04', highlight: 'yellow' },
        { id: 2, verse: 'Psalm 23:1', text: 'The Lord is my shepherd - I need to trust Him more in my daily life.', date: '2026-02-03', highlight: 'green' },
    ];

    const samplePrayers = [
        { id: 1, category: 'gratitude', text: 'Thank you God for...', date: '2026-02-04' },
        { id: 2, category: 'guidance', text: 'Lord, please guide me in...', date: '2026-02-03' },
    ];

    return (
        <>
            <Navigation />

            <main className="journal-page">
                <div className="container">
                    <div className="page-header">
                        <h1>📝 Your Spiritual Journal</h1>
                        <p>Track your journey with God through notes, highlights, and prayers</p>
                    </div>

                    <div className="journal-grid">
                        {/* Notes Section */}
                        <section className="journal-section">
                            <h2>Highlighted Verses & Notes</h2>

                            <div className="notes-list">
                                {sampleNotes.map((note) => (
                                    <div key={note.id} className={`note-card highlight-${note.highlight}`}>
                                        <p className="note-verse">{note.verse}</p>
                                        <p className="note-text">{note.text}</p>
                                        <p className="note-date">{new Date(note.date).toLocaleDateString()}</p>
                                    </div>
                                ))}
                            </div>

                            <p className="empty-state">
                                💡 Tip: Click any verse while reading to add notes and highlights
                            </p>
                        </section>

                        {/* Prayers Section */}
                        <section className="journal-section">
                            <h2>Saved Prayers</h2>

                            <div className="prayers-list">
                                {samplePrayers.map((prayer) => (
                                    <div key={prayer.id} className="prayer-card">
                                        <span className="prayer-category badge badge-prayer">{prayer.category}</span>
                                        <p className="prayer-text">{prayer.text}</p>
                                        <p className="prayer-date">{new Date(prayer.date).toLocaleDateString()}</p>
                                    </div>
                                ))}
                            </div>

                            <p className="empty-state">
                                💡 Tip: Save your personal prayers from the Prayer Helper
                            </p>
                        </section>
                    </div>
                </div>
            </main>

            <MusicPlayer />
            <EmergencySupport />

            <style jsx>{`
        .journal-page {
          padding: var(--space-8) 0 var(--space-20);
          min-height: 100vh;
        }

        .page-header {
          text-align: center;
          margin-bottom: var(--space-12);
        }

        .page-header h1 {
          font-size: var(--font-size-4xl);
          color: var(--color-journal);
          margin-bottom: var(--space-3);
        }

        .page-header p {
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
          margin: 0;
        }

        .journal-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: var(--space-8);
        }

        .journal-section h2 {
          font-size: var(--font-size-2xl);
          color: var(--color-primary-700);
          margin-bottom: var(--space-6);
        }

        .notes-list,
        .prayers-list {
          display: flex;
          flex-direction: column;
          gap: var(--space-4);
          margin-bottom: var(--space-4);
        }

        .note-card,
        .prayer-card {
          background: var(--color-surface);
          padding: var(--space-5);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          transition: all var(--transition-fast);
        }

        .note-card:hover,
        .prayer-card:hover {
          box-shadow: var(--shadow-md);
        }

        .note-card.highlight-yellow {
          border-left: 4px solid rgba(212, 175, 55, 0.8);
        }

        .note-card.highlight-green {
          border-left: 4px solid rgba(74, 124, 48, 0.8);
        }

        .note-card.highlight-purple {
          border-left: 4px solid rgba(123, 104, 166, 0.8);
        }

        .note-verse {
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-semibold);
          color: var(--color-primary-600);
          margin-bottom: var(--space-2);
        }

        .note-text,
        .prayer-text {
          font-size: var(--font-size-base);
          line-height: var(--line-height-relaxed);
          color: var(--color-text-primary);
          margin-bottom: var(--space-3);
        }

        .note-date,
        .prayer-date {
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
          margin: 0;
        }

        .prayer-card {
          position: relative;
        }

        .prayer-category {
          position: absolute;
          top: var(--space-4);
          right: var(--space-4);
        }

        .empty-state {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
          font-style: italic;
          text-align: center;
          padding: var(--space-6);
          background: var(--color-neutral-100);
          border-radius: var(--radius-md);
          margin: 0;
        }

        @media (max-width: 900px) {
          .journal-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </>
    );
}
