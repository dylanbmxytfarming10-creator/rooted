'use client';

import { useState, useEffect } from 'react';
import { getBibleChapter, getBibleVerse } from '@/lib/bible-api';
import type { BibleVerse } from '@/lib/bible-api';

interface VerseInsight {
    explanation: string;
    whatThisShows: string;
    application: string;
    reflection: string;
}

interface BibleReaderProps {
    version?: string;
    book: string;
    chapter: number;
    onSaveNote?: (verseRef: string, note: string, highlight: string) => void;
}

export default function BibleReader({
    version = 'WEB',
    book,
    chapter,
    onSaveNote,
}: BibleReaderProps) {
    const [verses, setVerses] = useState<BibleVerse[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedVerse, setSelectedVerse] = useState<number | null>(null);
    const [showInsightPanel, setShowInsightPanel] = useState(false);
    const [noteText, setNoteText] = useState('');
    const [highlightColor, setHighlightColor] = useState('yellow');

    useEffect(() => {
        loadChapter();
    }, [version, book, chapter]);

    async function loadChapter() {
        setLoading(true);
        const chapterData = await getBibleChapter(version, book, chapter);
        if (chapterData) {
            setVerses(chapterData.verses);
        }
        setLoading(false);
    }

    function handleVerseClick(verseNumber: number) {
        setSelectedVerse(verseNumber);
        setShowInsightPanel(true);
    }

    function getVerseInsight(verseNumber: number): VerseInsight {
        // In a real app, this would fetch from a database or API
        // For now, returning generic insights
        return {
            explanation: `This verse teaches us about God's character and His plan for our lives.`,
            whatThisShows: `This reveals God's love, faithfulness, and sovereignty.`,
            application: `You can apply this by trusting God in your daily circumstances and seeking His guidance.`,
            reflection: `What does this verse reveal about God? How can you live this out today?`,
        };
    }

    function handleSaveNote() {
        if (selectedVerse && noteText.trim() && onSaveNote) {
            const verseRef = `${book} ${chapter}:${selectedVerse}`;
            onSaveNote(verseRef, noteText, highlightColor);
            setNoteText('');
            alert('Note saved!');
        }
    }

    if (loading) {
        return (
            <div className="bible-reader-loading">
                <div className="loading-spinner">Loading Scripture...</div>
            </div>
        );
    }

    const insight = selectedVerse ? getVerseInsight(selectedVerse) : null;

    return (
        <div className="bible-reader">
            <div className="bible-text">
                <h2 className="chapter-heading">
                    {book} {chapter}
                </h2>

                <div className="verses">
                    {verses.map((verse) => (
                        <span
                            key={verse.verse}
                            className={`verse ${selectedVerse === verse.verse ? 'selected' : ''}`}
                            onClick={() => handleVerseClick(verse.verse)}
                        >
                            <sup className="verse-number">{verse.verse}</sup>
                            {verse.text}{' '}
                        </span>
                    ))}
                </div>
            </div>

            {showInsightPanel && insight && selectedVerse && (
                <div className="insight-panel">
                    <div className="insight-header">
                        <h3>
                            {book} {chapter}:{selectedVerse}
                        </h3>
                        <button onClick={() => setShowInsightPanel(false)} className="close-btn">
                            ✕
                        </button>
                    </div>

                    <div className="insight-section">
                        <h4>📖 Simple Explanation</h4>
                        <p>{insight.explanation}</p>
                    </div>

                    <div className="insight-section">
                        <h4>✨ What This Shows About God</h4>
                        <p>{insight.whatThisShows}</p>
                    </div>

                    <div className="insight-section">
                        <h4>🎯 How This Applies to Your Life</h4>
                        <p>{insight.application}</p>
                    </div>

                    <div className="insight-section">
                        <h4>💭 Reflection Question</h4>
                        <p>{insight.reflection}</p>
                    </div>

                    <div className="note-section">
                        <h4>📝 Your Notes</h4>
                        <textarea
                            className="note-textarea"
                            placeholder="Write your thoughts, prayers, or reflections..."
                            value={noteText}
                            onChange={(e) => setNoteText(e.target.value)}
                        />

                        <div className="highlight-selector">
                            <label>Highlight Color:</label>
                            <div className="color-options">
                                {['yellow', 'green', 'purple'].map((color) => (
                                    <button
                                        key={color}
                                        className={`color-btn ${color} ${highlightColor === color ? 'selected' : ''}`}
                                        onClick={() => setHighlightColor(color)}
                                    />
                                ))}
                            </div>
                        </div>

                        <button className="btn btn-primary" onClick={handleSaveNote}>
                            Save Note
                        </button>
                    </div>
                </div>
            )}

            <style jsx>{`
        .bible-reader {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: var(--space-8);
          max-width: 1400px;
          margin: 0 auto;
        }

        .bible-text {
          background: var(--color-bg-secondary);
          padding: var(--space-8);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-md);
        }

        .chapter-heading {
          font-family: var(--font-family-heading);
          font-size: var(--font-size-3xl);
          color: var(--color-primary-700);
          margin-bottom: var(--space-6);
          border-bottom: 2px solid var(--color-primary-200);
          padding-bottom: var(--space-4);
        }

        .verses {
          font-family: var(--font-family-heading);
          font-size: var(--font-size-lg);
          line-height: var(--line-height-relaxed);
          color: var(--color-text-primary);
        }

        .verse {
          cursor: pointer;
          transition: background-color var(--transition-fast);
          padding: 2px 4px;
          margin: -2px -4px;
          border-radius: var(--radius-sm);
        }

        .verse:hover {
          background-color: rgba(212, 175, 55, 0.15);
        }

        .verse.selected {
          background-color: rgba(212, 175, 55, 0.3);
        }

        .verse-number {
          font-size: 0.7em;
          color: var(--color-primary-600);
          font-weight: var(--font-weight-semibold);
          margin-right: var(--space-2);
        }

        .insight-panel {
          background: var(--color-surface);
          backdrop-filter: blur(10px);
          padding: var(--space-6);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-lg);
          position: sticky;
          top: 100px;
          max-height: calc(100vh - 120px);
          overflow-y: auto;
        }

        .insight-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--space-6);
          padding-bottom: var(--space-4);
          border-bottom: 2px solid var(--color-accent-200);
        }

        .insight-header h3 {
          font-size: var(--font-size-xl);
          color: var(--color-accent-700);
          margin: 0;
        }

        .close-btn {
          background: none;
          border: none;
          font-size: var(--font-size-2xl);
          color: var(--color-text-tertiary);
          cursor: pointer;
          padding: var(--space-2);
          transition: color var(--transition-fast);
        }

        .close-btn:hover {
          color: var(--color-text-primary);
        }

        .insight-section {
          margin-bottom: var(--space-6);
        }

        .insight-section h4 {
          font-size: var(--font-size-base);
          font-weight: var(--font-weight-semibold);
          color: var(--color-primary-700);
          margin-bottom: var(--space-3);
        }

        .insight-section p {
          font-size: var(--font-size-sm);
          line-height: var(--line-height-relaxed);
          color: var(--color-text-secondary);
          margin: 0;
        }

        .note-section {
          margin-top: var(--space-8);
          padding-top: var(--space-6);
          border-top: 2px solid var(--color-neutral-200);
        }

        .note-section h4 {
          font-size: var(--font-size-base);
          font-weight: var(--font-weight-semibold);
          margin-bottom: var(--space-3);
        }

        .note-textarea {
          width: 100%;
          min-height: 120px;
          padding: var(--space-3);
          border: 2px solid var(--color-neutral-300);
          border-radius: var(--radius-md);
          font-family: var(--font-family-body);
          font-size: var(--font-size-sm);
          resize: vertical;
          margin-bottom: var(--space-4);
        }

        .note-textarea:focus {
          outline: none;
          border-color: var(--color-primary-600);
        }

        .highlight-selector {
          display: flex;
          align-items: center;
          gap: var(--space-3);
          margin-bottom: var(--space-4);
        }

        .highlight-selector label {
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
        }

        .color-options {
          display: flex;
          gap: var(--space-2);
        }

        .color-btn {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-md);
          border: 2px solid transparent;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .color-btn.yellow {
          background-color: rgba(212, 175, 55, 0.3);
        }

        .color-btn.green {
          background-color: rgba(74, 124, 48, 0.3);
        }

        .color-btn.purple {
          background-color: rgba(123, 104, 166, 0.3);
        }

        .color-btn.selected {
          border-color: var(--color-primary-700);
          transform: scale(1.1);
        }

        .bible-reader-loading {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 400px;
        }

        .loading-spinner {
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
        }

        @media (max-width: 1024px) {
          .bible-reader {
            grid-template-columns: 1fr;
          }

          .insight-panel {
            position: static;
            max-height: none;
          }
        }
      `}</style>
        </div>
    );
}
