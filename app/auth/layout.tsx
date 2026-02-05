'use client';

import Navigation from '@/components/Navigation';
import MusicPlayer from '@/components/MusicPlayer';
import EmergencySupport from '@/components/EmergencySupport';
import Link from 'next/link';

export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="auth-layout">
            <div className="auth-container">
                <Link href="/" className="auth-logo">
                    <span className="logo-icon">🌱</span>
                    <span className="logo-text">Rooted</span>
                </Link>

                {children}
            </div>

            <style jsx>{`
        .auth-layout {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, 
            var(--color-primary-50) 0%, 
            var(--color-accent-50) 100%);
          padding: var(--space-8);
        }

        .auth-container {
          width: 100%;
          max-width: 450px;
        }

        .auth-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: var(--space-2);
          font-family: var(--font-family-heading);
          font-size: var(--font-size-3xl);
          font-weight: var(--font-weight-bold);
          color: var(--color-primary-700);
          text-decoration: none;
          margin-bottom: var(--space-8);
        }

        .logo-icon {
          font-size: var(--font-size-4xl);
        }
      `}</style>
        </div>
    );
}
