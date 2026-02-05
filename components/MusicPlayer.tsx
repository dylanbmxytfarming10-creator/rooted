'use client';

import { useState, useRef, useEffect } from 'react';

type MusicCategory = 'instrumental' | 'piano' | 'ambient' | 'off';

export default function MusicPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentCategory, setCurrentCategory] = useState<MusicCategory>('off');
    const [volume, setVolume] = useState(0.5);
    const [isMinimized, setIsMinimized] = useState(true);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const categories = [
        { id: 'instrumental' as MusicCategory, label: 'Soft Instrumental', icon: '🎸' },
        { id: 'piano' as MusicCategory, label: 'Peaceful Piano', icon: '🎹' },
        { id: 'ambient' as MusicCategory, label: 'Ambient Worship', icon: '🌌' },
        { id: 'off' as MusicCategory, label: 'Off', icon: '🔕' },
    ];

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
        }
    }, [volume]);

    function handleCategoryChange(category: MusicCategory) {
        setCurrentCategory(category);

        if (category === 'off') {
            setIsPlaying(false);
            if (audioRef.current) {
                audioRef.current.pause();
            }
        } else {
            // In production, load the actual audio file for this category
            setIsPlaying(true);
        }
    }

    function togglePlay() {
        if (currentCategory === 'off') return;

        setIsPlaying(!isPlaying);

        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
        }
    }

    return (
        <div className={`music-player ${isMinimized ? 'minimized' : 'expanded'}`}>
            <button
                className="toggle-btn"
                onClick={() => setIsMinimized(!isMinimized)}
                aria-label={isMinimized ? 'Expand music player' : 'Minimize music player'}
            >
                {isMinimized ? '🎵 Music' : '−'}
            </button>

            {!isMinimized && (
                <div className="player-content">
                    <h3>🎧 Focus Music</h3>
                    <p className="subtitle">Background worship to help you pray and reflect</p>

                    <div className="category-buttons">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                className={`category-btn ${currentCategory === cat.id ? 'active' : ''}`}
                                onClick={() => handleCategoryChange(cat.id)}
                            >
                                <span className="cat-icon">{cat.icon}</span>
                                <span>{cat.label}</span>
                            </button>
                        ))}
                    </div>

                    {currentCategory !== 'off' && (
                        <>
                            <div className="controls">
                                <button className="play-btn" onClick={togglePlay}>
                                    {isPlaying ? '⏸️ Pause' : '▶️ Play'}
                                </button>
                            </div>

                            <div className="volume-control">
                                <label>🔊 Volume</label>
                                <input
                                    type="range"
                                    min="0"
                                    max="1"
                                    step="0.1"
                                    value={volume}
                                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                                    className="volume-slider"
                                />
                            </div>

                            <p className="note">
                                Note: Audio files need to be added to /public/audio/ for playback
                            </p>
                        </>
                    )}
                </div>
            )}

            {/* Hidden audio element - in production would have src to actual audio files */}
            <audio ref={audioRef} loop />

            <style jsx>{`
        .music-player {
          position: fixed;
          bottom: var(--space-6);
          right: var(--space-6);
          background: var(--color-surface-elevated);
          backdrop-filter: blur(10px);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-2xl);
          z-index: var(--z-fixed);
          transition: all var(--transition-base);
        }

        .music-player.minimized {
          width: auto;
        }

        .music-player.expanded {
          width: 350px;
          max-height: 90vh;
          overflow-y: auto;
        }

        .toggle-btn {
          padding: var(--space-3) var(--space-4);
          background: linear-gradient(135deg, var(--color-primary-600), var(--color-primary-700));
          color: white;
          border: none;
          border-radius: var(--radius-lg);
          font-weight: var(--font-weight-semibold);
          cursor: pointer;
          font-size: var(--font-size-sm);
          transition: all var(--transition-fast);
          width: 100%;
        }

        .toggle-btn:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        .player-content {
          padding: var(--space-6);
          padding-top: var(--space-4);
        }

        .player-content h3 {
          font-size: var(--font-size-xl);
          color: var(--color-primary-700);
          margin-bottom: var(--space-2);
        }

        .subtitle {
          font-size: var(--font-size-sm);
          color: var(--color-text-tertiary);
          margin-bottom: var(--space-6);
        }

        .category-buttons {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--space-2);
          margin-bottom: var(--space-6);
        }

        .category-btn {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-3);
          background: var(--color-bg-secondary);
          border: 2px solid var(--color-neutral-300);
          border-radius: var(--radius-md);
          font-size: var(--font-size-sm);
          cursor: pointer;
          transition: all var(--transition-fast);
          text-align: left;
        }

        .category-btn:hover {
          border-color: var(--color-primary-600);
        }

        .category-btn.active {
          background: var(--color-primary-100);
          border-color: var(--color-primary-600);
          color: var(--color-primary-800);
          font-weight: var(--font-weight-semibold);
        }

        .cat-icon {
          font-size: var(--font-size-lg);
        }

        .controls {
          display: flex;
          justify-content: center;
          margin-bottom: var(--space-6);
        }

        .play-btn {
          padding: var(--space-3) var(--space-6);
          background: linear-gradient(135deg, var(--color-accent-600), var(--color-accent-700));
          color: var(--color-text-on-accent);
          border: none;
          border-radius: var(--radius-lg);
          font-weight: var(--font-weight-semibold);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .play-btn:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .volume-control {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
        }

        .volume-control label {
          font-size: var(--font-size-sm);
          font-weight: var(--font-weight-medium);
          color: var(--color-text-secondary);
        }

        .volume-slider {
          width: 100%;
          height: 6px;
          border-radius: var(--radius-full);
          background: var(--color-neutral-300);
          outline: none;
          -webkit-appearance: none;
        }

        .volume-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: var(--color-primary-600);
          cursor: pointer;
        }

        .volume-slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: var(--color-primary-600);
          cursor: pointer;
          border: none;
        }

        .note {
          font-size: var(--font-size-xs);
          color: var(--color-text-tertiary);
          font-style: italic;
          margin-top: var(--space-4);
          margin-bottom: 0;
        }

        @media (max-width: 768px) {
          .music-player {
            bottom: var(--space-4);
            right: var(--space-4);
          }

          .music-player.expanded {
            width: calc(100vw - var(--space-8));
          }
        }
      `}</style>
        </div>
    );
}
