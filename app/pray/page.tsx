'use client';

import Navigation from '@/components/Navigation';
import PrayerHelper from '@/components/PrayerHelper';
import MusicPlayer from '@/components/MusicPlayer';
import EmergencySupport from '@/components/EmergencySupport';

export default function PrayPage() {
    // In production, save to Supabase
    function handleSavePrayer(category: string, prayerText: string) {
        console.log('Saving prayer:', { category, prayerText });
    }

    return (
        <>
            <Navigation />

            <main className="pray-page">
                <div className="container">
                    <div className="page-header">
                        <h1>🙏 Prayer Helper</h1>
                        <p>Let us pray with you and guide you in conversation with God</p>
                    </div>

                    <PrayerHelper onSavePrayer={handleSavePrayer} />
                </div>
            </main>

            <MusicPlayer />
            <EmergencySupport />

            <style jsx>{`
        .pray-page {
          padding: var(--space-8) 0 var(--space-20);
          min-height: 100vh;
        }

        .page-header {
          text-align: center;
          margin-bottom: var(--space-12);
        }

        .page-header h1 {
          font-size: var(--font-size-4xl);
          color: var(--color-prayer);
          margin-bottom: var(--space-3);
        }

        .page-header p {
          font-size: var(--font-size-lg);
          color: var(--color-text-secondary);
          margin: 0;
        }
      `}</style>
        </>
    );
}
