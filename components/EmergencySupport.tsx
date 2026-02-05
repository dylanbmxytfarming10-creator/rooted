'use client';

import { useState } from 'react';
import prayerTemplates from '@/data/prayer-templates.json';

const emergencyCategories = [
    { id: 'anxiety', label: 'I feel anxious', icon: '😰' },
    { id: 'forgiveness', label: 'I feel guilty', icon: '😔' },
    { id: 'distant', label: 'I feel alone', icon: '💔' },
    { id: 'strength', label: "I'm tired spiritually", icon: '😓' },
];

export default function EmergencySupport() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const selectedContent = selectedCategory
        ? prayerTemplates[selectedCategory as keyof typeof prayerTemplates]
        : null;

    return (
        <>
            {/* Floating Button */}
            <button className="emergency-btn" onClick={() => setIsOpen(true)}>
                🆘 Need Help Right Now
            </button>

            {/* Modal */}
            {isOpen && (
                <div className="modal-backdrop" onClick={() => setIsOpen(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-modal" onClick={() => setIsOpen(false)}>
                            ✕
                        </button>

                        {!selectedCategory ? (
                            <div className="category-select">
                                <h2>How are you feeling?</h2>
                                <p>Choose what's on your heart right now:</p>

                                <div className="options">
                                    {emergencyCategories.map((cat) => (
                                        <button
                                            key={cat.id}
                                            className="option-btn"
                                            onClick={() => setSelectedCategory(cat.id)}
                                        >
                                            <span className="opt-icon">{cat.icon}</span>
                                            <span>{cat.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="comfort-content">
                                <button
                                    className="back-link"
                                    onClick={() => setSelectedCategory(null)}
                                >
                                    ← Choose different topic
                                </button>

                                <h2>{selectedContent?.title}</h2>

                                <div className="comfort-verse">
                                    <h3>🕊️ God's Comfort for You:</h3>
                                    <p className="ref">{selectedContent?.verse}</p>
                                    <p className="text">"{selectedContent?.verseText}"</p>
                                </div>

                                <div className="comfort-message">
                                    <h3>💬 You Are Not Alone:</h3>
                                    <p>{selectedContent?.encouragement}</p>
                                </div>

                                <div className="emergency-prayer">
                                    <h3>🙏 A Prayer for You:</h3>
                                    <p>{selectedContent?.guidedPrayer}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <style jsx>{`
        .emergency-btn {
          position: fixed;
          bottom: var(--space-24);
          left: var(--space-6);
          padding: var(--space-4) var(--space-6);
          background: linear-gradient(135deg, #c75b5b, #a84a4a);
          color: white;
          border: none;
          border-radius: var(--radius-full);
          font-size: var(--font-size-base);
          font-weight: var(--font-weight-bold);
          cursor: pointer;
          box-shadow: var(--shadow-2xl);
          transition: all var(--transition-base);
          z-index: var(--z-fixed);
          animation: pulse 2s infinite;
        }

        .emergency-btn:hover {
          transform: scale(1.05);
          box-shadow: 0 8px 30px rgba(199, 91, 91, 0.4);
        }

        @keyframes pulse {
          0%, 100% {
            box-shadow: 0 4px 20px rgba(199, 91, 91, 0.3);
          }
          50% {
            box-shadow: 0 8px 30px rgba(199, 91, 91, 0.5);
          }
        }

        .modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: var(--z-modal-backdrop);
          padding: var(--space-6);
        }

        .modal-content {
          background: var(--color-bg-primary);
          border-radius: var(--radius-2xl);
          padding: var(--space-8);
          max-width: 600px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: var(--shadow-2xl);
          position: relative;
          animation: slideUp 0.3s ease-out;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .close-modal {
          position: absolute;
          top: var(--space-4);
          right: var(--space-4);
          background: none;
          border: none;
          font-size: var(--font-size-3xl);
          color: var(--color-text-tertiary);
          cursor: pointer;
          padding: var(--space-2);
        }

        .close-modal:hover {
          color: var(--color-text-primary);
        }

        .category-select h2 {
          font-size: var(--font-size-3xl);
          color: var(--color-emergency);
          margin-bottom: var(--space-3);
        }

        .category-select p {
          color: var(--color-text-secondary);
          margin-bottom: var(--space-6);
        }

        .options {
          display: grid;
          gap: var(--space-3);
        }

        .option-btn {
          display: flex;
          align-items: center;
          gap: var(--space-4);
          padding: var(--space-4);
          background: var(--color-surface);
          border: 2px solid var(--color-neutral-300);
          border-radius: var(--radius-lg);
          font-size: var(--font-size-lg);
          text-align: left;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .option-btn:hover {
          border-color: var(--color-emergency);
          transform: translateX(4px);
        }

        .opt-icon {
          font-size: var(--font-size-3xl);
        }

        .back-link {
          background: none;
          border: none;
          color: var(--color-primary-600);
          font-size: var(--font-size-sm);
          cursor: pointer;
          margin-bottom: var(--space-4);
        }

        .back-link:hover {
          text-decoration: underline;
        }

        .comfort-content h2 {
          font-size: var(--font-size-2xl);
          color: var(--color-emergency);
          margin-bottom: var(--space-6);
        }

        .comfort-verse,
        .comfort-message,
        .emergency-prayer {
          background: var(--color-surface);
          padding: var(--space-5);
          border-radius: var(--radius-lg);
          margin-bottom: var(--space-5);
        }

        .comfort-verse h3,
        .comfort-message h3,
        .emergency-prayer h3 {
          font-size: var(--font-size-lg);
          margin-bottom: var(--space-3);
          color: var(--color-primary-700);
        }

        .comfort-verse .ref {
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-semibold);
          color: var(--color-primary-600);
          margin-bottom: var(--space-2);
        }

        .comfort-verse .text {
          font-family: var(--font-family-heading);
          font-size: var(--font-size-lg);
          font-style: italic;
          line-height: var(--line-height-relaxed);
          margin: 0;
        }

        .comfort-message p,
        .emergency-prayer p {
          line-height: var(--line-height-relaxed);
          margin: 0;
        }

        @media (max-width: 768px) {
          .emergency-btn {
            bottom: var(--space-20);
            left: 50%;
            transform: translateX(-50%);
          }

          .emergency-btn:hover {
            transform: translateX(-50%) scale(1.05);
          }
        }
      `}</style>
        </>
    );
}
