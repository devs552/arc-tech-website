'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Home',      href: '/' },
  { label: 'About Us',  href: '/about' },
  { label: 'Services',  href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Gallery',   href: '/gallery' },
  { label: 'Blogs',     href: '/blogs' },
  { label: 'Career',    href: '/career' },
  { label: 'Contact',   href: '/contact' },
];

/* ── Hamburger icon ─────────────────────────────────────────── */
function MenuIcon({ open }: { open: boolean }) {
  return (
    <div className="relative h-5 w-5" aria-hidden>
      <span
        className={`absolute left-0 top-0.5 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
          open ? 'top-2 rotate-45' : ''
        }`}
      />
      <span
        className={`absolute left-0 top-2 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
          open ? 'opacity-0' : ''
        }`}
      />
      <span
        className={`absolute left-0 top-3.5 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${
          open ? 'top-2 -rotate-45' : ''
        }`}
      />
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  /* Shadow on scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Close mobile menu on route change */
  useEffect(() => { setIsOpen(false); }, [pathname]);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`neon-nav
        sticky top-0 z-50
        border-b border-cyan-300/10
        bg-[#03060d]/80 backdrop-blur-2xl
        relative overflow-hidden
        transition-all duration-300
        ${scrolled ? 'shadow-[0_12px_55px_rgba(0,0,0,.42),0_0_40px_rgba(0,245,255,.08)]' : ''}
      `}
    >
      {/* Ambient glow orbs */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-cyan-400 blur-[130px]" />
        <div className="absolute -top-20 right-20 h-56 w-56 rounded-full bg-fuchsia-500 blur-[140px]" />
      </div>

      <div className="neon-nav-inner relative mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">

        {/* Logo */}
        <Link
          href="/"
          className="group flex items-center gap-3 text-xl font-bold tracking-tight"
        >
          <motion.span
            animate={{ rotate: [0, 3, 0, -3, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-300/30 bg-gradient-to-br from-cyan-300 to-fuchsia-500 shadow-[0_0_22px_rgba(0,245,255,.22)] transition-all duration-300 group-hover:rotate-6 group-hover:scale-110"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4 fill-white" aria-hidden>
              <path d="M10 2L2 7v6l8 5 8-5V7L10 2zm0 2.3L16 8l-6 3.7L4 8l6-3.7zM3 9.1l6 3.7v5.1L3 14.2V9.1zm8 8.8v-5.1l6-3.7v5.1l-6 3.7z"/>
            </svg>
          </motion.span>
          <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent font-black tracking-[0.08em]">
            Arc Tech
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-md px-3 py-1.5 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? 'text-violet-100 bg-gradient-to-r from-violet-500/20 via-fuchsia-500/10 to-cyan-400/10 border border-violet-300/25 shadow-[0_0_22px_rgba(139,92,246,.16)]'
                    : 'text-white/55 hover:text-violet-100 hover:bg-violet-400/[0.08]'
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-md bg-primary/8"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-4 lg:flex">
          <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-white/35">
            <motion.span
              animate={{ opacity: [0.45, 1, 0.45], scale: [0.85, 1.15, 0.85] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]"
            />
            Available
          </span>
          <Link
            href="/contact"
            className="rounded-xl border border-cyan-300/25 bg-gradient-to-r from-cyan-300/[0.12] to-fuchsia-400/[0.12] px-5 py-2.5 text-sm font-bold text-cyan-100 shadow-[0_0_20px_rgba(0,245,255,.08)] transition-all hover:-translate-y-0.5 hover:border-cyan-300/50 hover:shadow-[0_0_28px_rgba(0,245,255,.14)]"
          >
            Let&apos;s talk ↗
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 transition-all hover:border-cyan-300/30 hover:text-cyan-200 lg:hidden"
        >
          <MenuIcon open={isOpen} />
        </button>
      </div>

      {/* ── Mobile drawer ──────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="relative overflow-hidden border-t border-cyan-300/10 bg-[#03060d]/95 backdrop-blur-2xl lg:hidden"
          >
            {/* Subtle bottom glow */}
            <div className="pointer-events-none absolute bottom-0 left-1/2 h-32 w-64 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[60px]" />

            <div className="relative px-4 py-3 space-y-0.5">
              {navItems.map((item, i) => {
                const active = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.2 }}
                  >
                    <Link
                      href={item.href}
                      className={`flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-150 ${
                        active
                          ? 'bg-gradient-to-r from-violet-500/20 via-fuchsia-500/10 to-cyan-400/10 border-l-2 border-violet-300 text-violet-100 shadow-[0_0_16px_rgba(139,92,246,.14)]'
                          : 'text-white/60 hover:bg-violet-400/[0.08] hover:text-violet-100'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}