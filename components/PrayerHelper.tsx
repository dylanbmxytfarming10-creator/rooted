'use client';

import { useState } from 'react';
import prayerTemplates from '@/data/prayer-templates.json';

interface PrayerHelperProps {
    onSavePrayer?: (category: string, prayerText: string) => void;
}

export default function PrayerHelper({ onSavePrayer }: PrayerHelperProps) {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [personalPrayer, setPersonalPrayer] = useState('');

    const categories = [
        { id: 'anxiety', title: 'Feeling Anxious', icon: '😰', color: '#7b68a6' },
        { id: 'forgiveness', title: 'Seeking Forgiveness', icon: '🙏', color: '#4a7c30' },
        { id: 'gratitude', title: 'Expressing Gratitude', icon: '❤️', color: '#d4af37' },
        { id: 'guidance', title: 'Seeking Guidance', icon: '🧭', color: '#5a9142' },
        { id: 'distant', title: 'Feeling Distant from God', icon: '💔', color: '#c75b5b' },
        { id: 'strength', title: 'Needing Strength', icon: '💪', color: '#c17c5a' },
    ];

    const selectedTemplate = selectedCategory
        ? prayerTemplates[selectedCategory as keyof typeof prayerTemplates]
        : null;

    function handleSave() {
        if (selectedCategory && personalPrayer.trim() && onSavePrayer) {
            onSavePrayer(selectedCategory, personalPrayer);
            setPersonalPrayer('');
            alert('Prayer saved!');
        }
    }

    return (
        <div className="prayer-helper">
            {!selectedCategory ? (
                <div className="category-selection">
                    <h2>How can we pray with you today?</h2>
                    <p className="subtitle">Choose what's on your heart:</p>

                    <div className="category-grid">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                className="category-card"
                                onClick={() => setSelectedCategory(cat.id)}
                                style={{ borderColor: cat.color }}
                            >
                                <span className="category-icon">{cat.icon}</span>
                                <span className="category-title">{cat.title}</span>
                            </button>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="prayer-template">
                    <button className="back-btn" onClick={() => setSelectedCategory(null)}>
                        ← Back to Categories
                    </button>

                    <h2>{selectedTemplate?.title}</h2>

                    <div className="scripture-card">
                        <h3>📖 God's Word Says:</h3>
                        <p className="verse-reference">{selectedTemplate?.verse}</p>
                        <p className="verse-text">"{selectedTemplate?.verseText}"</p>
                    </div>

                    <div className="guided-prayer-card">
                        <h3>🙏 A Prayer to Guide You:</h3>
                        <p className="guided-prayer">{selectedTemplate?.guidedPrayer}</p>
                    </div>

                    <div className="encouragement-card">
                        <h3>💬 Encouragement:</h3>
                        <p>{selectedTemplate?.encouragement}</p>
                    </div>

                    <div className="personal-prayer-section">
                        <h3>✍️ Your Personal Prayer:</h3>
                        <p className="helper-text">
                            Use the prayer above as a guide, or write your own prayer from your heart:
                        </p>
                        <textarea
                            className="prayer-textarea"
                            placeholder="Dear God, I come to You today..."
                            value={personalPrayer}
                            onChange={(e) => setPersonalPrayer(e.target.value)}
                        />
                        <button className="btn btn-primary" onClick={handleSave}>
                            Save My Prayer
                        </button>
                    </div>
                </div>
            )}

            <style jsx>{`
        .prayer-helper {
          max-width: 900px;
          margin: 0 auto;
        }

        .category-selection {
          text-align: center;
        }

        .category-selection h2 {
          font-size: var(--font-size-3xl);
          color: var(--color-primary-700);
          margin-bottom: var(--space-3);
        }

        .subtitle {
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
          margin-bottom: var(--space-8);
        }

        .category-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--space-4);
        }

        .category-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--space-3);
          padding: var(--space-6);
          background: var(--color-surface);
          backdrop-filter: blur(10px);
          border: 3px solid;
          border-radius: var(--radius-xl);
          cursor: pointer;
          transition: all var(--transition-base);
          text-align: center;
        }

        .category-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-xl);
        }

        .category-icon {
          font-size: var(--font-size-5xl);
        }

        .category-title {
          font-size: var(--font-size-lg);
          font-weight: var(--font-weight-semibold);
          color: var(--color-text-primary);
        }

        .prayer-template {
          animation: fadeIn var(--transition-slow) ease-out;
        }

        .back-btn {
          background: none;
          border: none;
          color: var(--color-primary-600);
          font-size: var(--font-size-base);
          font-weight: var(--font-weight-medium);
          cursor: pointer;
          margin-bottom: var(--space-6);
          transition: color var(--transition-fast);
        }

        .back-btn:hover {
          color: var(--color-primary-700);
          text-decoration: underline;
        }

        .prayer-template h2 {
          font-size: var(--font-size-3xl);
          color: var(--color-prayer);
          margin-bottom: var(--space-6);
        }

        .scripture-card,
        .guided-prayer-card,
        .encouragement-card,
        .personal-prayer-section {
          background: var(--color-surface);
          backdrop-filter: blur(10px);
          padding: var(--space-6);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-md);
          margin-bottom: var(--space-6);
        }

        .scripture-card {
          border-left: 4px solid var(--color-primary-600);
        }

        .guided-prayer-card {
          border-left: 4px solid var(--color-prayer);
        }

        .encouragement-card {
          border-left: 4px solid var(--color-accent-600);
        }

        .scripture-card h3,
        .guided-prayer-card h3,
        .encouragement-card h3,
        .personal-prayer-section h3 {
          font-size: var(--font-size-lg);
          font-weight: var(--font-weight-semibold);
          margin-bottom: var(--space-4);
          color: var(--color-primary-700);
        }

        .verse-reference {
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-semibold);
          color: var(--color-primary-600);
          margin-bottom: var(--space-2);
        }

        .verse-text {
          font-family: var(--font-family-heading);
          font-size: var(--font-size-lg);
          line-height: var(--line-height-relaxed);
          font-style: italic;
          color: var(--color-text-primary);
          margin: 0;
        }

        .guided-prayer {
          font-size: var(--font-size-base);
          line-height: var(--line-height-relaxed);
          color: var(--color-text-secondary);
          white-space: pre-line;
          margin: 0;
        }

        .encouragement-card p {
          font-size: var(--font-size-base);
          line-height: var(--line-height-relaxed);
          color: var(--color-text-secondary);
          margin: 0;
        }

        .helper-text {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
          margin-bottom: var(--space-4);
        }

        .prayer-textarea {
          width: 100%;
          min-height: 200px;
          padding: var(--space-4);
          border: 2px solid var(--color-neutral-300);
          border-radius: var(--radius-md);
          font-family: var(--font-family-body);
          font-size: var(--font-size-base);
          line-height: var(--line-height-relaxed);
          resize: vertical;
          margin-bottom: var(--space-4);
        }

        .prayer-textarea:focus {
          outline: none;
          border-color: var(--color-prayer);
          box-shadow: 0 0 0 3px rgba(123, 104, 166, 0.1);
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </div>
    );
}
