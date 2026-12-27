'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './signin.module.css';

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError(result.error);
      } else if (result?.ok) {
        router.replace('/dashboard');
      }
    } catch {
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className={styles.page}>
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className={styles.shell}
      >
        <aside className={styles.brandPanel}>
          <div className={styles.grid} aria-hidden />
          <div className={styles.orbOne} aria-hidden />
          <div className={styles.orbTwo} aria-hidden />

          <div className={styles.brand}>
            <span className={styles.brandMark}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 3 4.5 7.2v9.6L12 21l7.5-4.2V7.2L12 3Z" />
                <path d="m8.2 12 2.4 2.4 5.2-5.2" />
              </svg>
            </span>
            <span>ARC TECH</span>
          </div>

          <div className={styles.brandCopy}>
            <span className={styles.eyebrow}>Admin control center</span>
            <h1>
              One secure place
              <span>to run everything.</span>
            </h1>
            <p>
              Manage projects, content, users, and services from a single
              focused workspace.
            </p>
          </div>

          <div className={styles.status}>
            <span className={styles.statusDot} />
            Protected workspace
          </div>
        </aside>

        <div className={styles.formPanel}>
          <div className={styles.mobileBrand}>
            <span className={styles.brandMark}>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 3 4.5 7.2v9.6L12 21l7.5-4.2V7.2L12 3Z" />
                <path d="m8.2 12 2.4 2.4 5.2-5.2" />
              </svg>
            </span>
            <span>ARC TECH</span>
          </div>

          <div className={styles.formWrap}>
            <header className={styles.formHeader}>
              <span className={styles.formEyebrow}>Secure login</span>
              <h2>Welcome back</h2>
              <p>Sign in with your administrator credentials.</p>
            </header>

            {error && (
              <div role="alert" className={styles.error}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label htmlFor="email">Email address</label>
                <div className={styles.inputWrap}>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M4 6.5h16v11H4v-11Z" />
                    <path d="m4.5 7 7.5 6 7.5-6" />
                  </svg>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@arctech.com"
                    required
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="password">Password</label>
                <div className={styles.inputWrap}>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden>
                    <rect x="5" y="10" width="14" height="10" rx="2" />
                    <path d="M8.5 10V7.5a3.5 3.5 0 1 1 7 0V10" />
                  </svg>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    className={styles.passwordToggle}
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
                        <path d="M3 3 21 21M10.7 10.7A2 2 0 0 0 12 14a2 2 0 0 0 1.3-.5M9.9 5.2A10.8 10.8 0 0 1 12 5c5.5 0 9 7 9 7a16 16 0 0 1-2.1 3M6.6 6.6C4.2 8.2 3 12 3 12s3.5 7 9 7c1.5 0 2.8-.5 3.9-1.1" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden>
                        <path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7Z" />
                        <circle cx="12" cy="12" r="2.5" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={styles.submit}
              >
                {isLoading ? 'Signing in...' : 'Access dashboard'}
                {!isLoading && (
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M5 12h14m-5-5 5 5-5 5" />
                  </svg>
                )}
              </button>
            </form>

            <p className={styles.signup}>
              Need an account?{' '}
              <Link href="/auth/signup">Request access</Link>
            </p>
          </div>

          <footer className={styles.footer}>
            Authorized personnel only
          </footer>
        </div>
      </motion.section>
    </main>
  );
}
