'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import '../app/globals.css';

export default function Navigation() {
    const pathname = usePathname();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navLinks = [
        { href: '/dashboard', label: 'Dashboard', icon: '🏠' },
        { href: '/read', label: 'Read', icon: '📖' },
        { href: '/pray', label: 'Pray', icon: '🙏' },
        { href: '/courses', label: 'Courses', icon: '🎓' },
        { href: '/journal', label: 'Journal', icon: '📝' },
    ];

    const isActive = (href: string) => pathname === href;

    return (
        <nav className="navigation">
            <div className="container">
                <div className="nav-wrapper">
                    {/* Logo */}
                    <Link href="/dashboard" className="logo">
                        <span className="logo-icon">🌱</span>
                        <span className="logo-text">Rooted</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="nav-links desktop-only">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`nav-link ${isActive(link.href) ? 'active' : ''}`}
                            >
                                <span className="nav-icon">{link.icon}</span>
                                <span>{link.label}</span>
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="mobile-menu-btn mobile-only"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? '✕' : '☰'}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="mobile-nav">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`nav-link ${isActive(link.href) ? 'active' : ''}`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <span className="nav-icon">{link.icon}</span>
                                <span>{link.label}</span>
                            </Link>
                        ))}
                    </div>
                )}
            </div>

            <style jsx>{`
        .navigation {
          background: var(--color-surface-elevated);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid var(--color-neutral-200);
          position: sticky;
          top: 0;
          z-index: var(--z-sticky);
        }

        .nav-wrapper {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--space-4) 0;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          font-family: var(--font-family-heading);
          font-size: var(--font-size-2xl);
          font-weight: var(--font-weight-bold);
          color: var(--color-primary-700);
          text-decoration: none;
          transition: transform var(--transition-fast);
        }

        .logo:hover {
          transform: scale(1.05);
          text-decoration: none;
        }

        .logo-icon {
          font-size: var(--font-size-3xl);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: var(--space-2);
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: var(--space-2);
          padding: var(--space-3) var(--space-4);
          border-radius: var(--radius-lg);
          color: var(--color-text-secondary);
          text-decoration: none;
          transition: all var(--transition-fast);
          font-weight: var(--font-weight-medium);
        }

        .nav-link:hover {
          background: var(--color-neutral-100);
          color: var(--color-primary-700);
          text-decoration: none;
        }

        .nav-link.active {
          background: var(--color-primary-100);
          color: var(--color-primary-800);
          font-weight: var(--font-weight-semibold);
        }

        .nav-icon {
          font-size: var(--font-size-lg);
        }

        .mobile-menu-btn {
          display: none;
          padding: var(--space-2);
          background: none;
          border: none;
          font-size: var(--font-size-2xl);
          color: var(--color-text-primary);
          cursor: pointer;
        }

        .mobile-nav {
          display: flex;
          flex-direction: column;
          gap: var(--space-2);
          padding: var(--space-4) 0;
          border-top: 1px solid var(--color-neutral-200);
        }

        .desktop-only {
          display: flex;
        }

        .mobile-only {
          display: none;
        }

        @media (max-width: 768px) {
          .desktop-only {
            display: none;
          }

          .mobile-only {
            display: block;
          }

          .mobile-menu-btn {
            display: block;
          }
        }
      `}</style>
        </nav>
    );
}
