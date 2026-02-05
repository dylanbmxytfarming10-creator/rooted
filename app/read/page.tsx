'use client';

import Navigation from '@/components/Navigation';
import BibleReader from '@/components/BibleReader';
import MusicPlayer from '@/components/MusicPlayer';
import EmergencySupport from '@/components/EmergencySupport';
import { useState } from 'react';
import readingPaths from '@/data/reading-paths.json';

export default function ReadPage() {
    const [selectedBook, setSelectedBook] = useState('John');
    const [selectedChapter, setSelectedChapter] = useState(1);

    // In production, this would save to Supabase
    function handleSaveNote(verseRef: string, note: string, highlight: string) {
        console.log('Saving note:', { verseRef, note, highlight });
    }

    return (
        <>
            <Navigation />

            <main className="read-page">
                <div className="container container-wide">
                    <div className="page-header">
                        <h1>📖 Guided Bible Reading</h1>
                        <p>Click any verse to explore its meaning and application</p>
                    </div>

                    <div className="reading-controls">
                        <div className="book-selector">
                            <label>Book:</label>
                            <select
                                value={selectedBook}
                                onChange={(e) => setSelectedBook(e.target.value)}
                                className="input"
                            >
                                <option value="John">John</option>
                                <option value="Genesis">Genesis</option>
                                <option value="Psalm">Psalms</option>
                                <option value="Matthew">Matthew</option>
                                <option value="Romans">Romans</option>
                            </select>
                        </div>

                        <div className="chapter-selector">
                            <label>Chapter:</label>
                            <input
                                type="number"
                                min="1"
                                max="50"
                                value={selectedChapter}
                                onChange={(e) => setSelectedChapter(parseInt(e.target.value))}
                                className="input"
                            />
                        </div>
                    </div>

                    <BibleReader
                        book={selectedBook}
                        chapter={selectedChapter}
                        onSaveNote={handleSaveNote}
                    />
                </div>
            </main>

            <MusicPlayer />
            <EmergencySupport />

            <style jsx>{`
        .read-page {
          padding: var(--space-8) 0 var(--space-20);
          min-height: 100vh;
        }

        .page-header {
          text-align: center;
          margin-bottom: var(--space-8);
        }

        .page-header h1 {
          font-size: var(--font-size-4xl);
          color: var(--color-reading);
          margin-bottom: var(--space-3);
        }

        .page-header p {
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
          margin: 0;
        }

        .reading-controls {
          display: flex;
          gap: var(--space-4);
          margin-bottom: var(--space-8);
          justify-content: center;
          flex-wrap: wrap;
        }

        .book-selector,
        .chapter-selector {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .book-selector label,
        .chapter-selector label {
          font-weight: var(--font-weight-medium);
          color: var(--color-text-secondary);
        }

        .book-selector select {
          min-width: 150px;
        }

        .chapter-selector input {
          width: 100px;
        }
      `}</style>
        </>
    );
}
