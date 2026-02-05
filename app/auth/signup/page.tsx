'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
    const router = useRouter();
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleSignup(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);

        // In production, this would call Supabase auth
        // For now, simulate signup
        setTimeout(() => {
            router.push('/beginner');
        }, 1000);
    }

    return (
        <div className="auth-card">
            <h1>Start Growing Today</h1>
            <p className="subtitle">Create your free account to begin your spiritual journey</p>

            <form onSubmit={handleSignup}>
                <div className="form-group">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                        id="fullName"
                        type="text"
                        className="input"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        className="input"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        className="input"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="At least 8 characters"
                        required
                        minLength={8}
                    />
                </div>

                <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                    {loading ? 'Creating account...' : 'Create Account'}
                </button>
            </form>

            <p className="auth-footer">
                Already have an account?{' '}
                <Link href="/auth/login">Sign in</Link>
            </p>

            <style jsx>{`
        .auth-card {
          background: var(--color-bg-secondary);
          padding: var(--space-10);
          border-radius: var(--radius-2xl);
          box-shadow: var(--shadow-2xl);
        }

        .auth-card h1 {
          font-size: var(--font-size-3xl);
          color: var(--color-primary-700);
          text-align: center;
          margin-bottom: var(--space-2);
        }

        .subtitle {
          text-align: center;
          color: var(--color-text-secondary);
          margin-bottom: var(--space-8);
        }

        .form-group {
          margin-bottom: var(--space-5);
        }

        .form-group label {
          display: block;
          font-weight: var(--font-weight-medium);
          color: var(--color-text-primary);
          margin-bottom: var(--space-2);
        }

        .btn-full {
          width: 100%;
        }

        .auth-footer {
          text-align: center;
          margin-top: var(--space-6);
          font-size: var(--font-size-sm);
          color: var(--color-text-secondary);
        }

        .auth-footer a {
          color: var(--color-primary-600);
          font-weight: var(--font-weight-medium);
        }
      `}</style>
        </div>
    );
}
