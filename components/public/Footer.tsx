'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface Settings {
  companyEmail?: string;
  companyPhone?: string;
  companyLocation?: string;
  socialLinks?: { facebook?: string; twitter?: string; linkedin?: string; instagram?: string };
}

const links = [
  ['About', '/about'], ['Services', '/services'], ['Portfolio', '/portfolio'],
  ['Gallery', '/gallery'], ['Blogs', '/blogs'], ['Career', '/career'],
  ['Contact', '/contact'], ['Privacy', '/privacy'],
];

export default function Footer() {
  const [settings, setSettings] = useState<Settings | null>(null);

  useEffect(() => {
    fetch('/api/settings')
      .then((res) => res.json())
      .then(setSettings)
      .catch((error) => console.error('Error fetching settings:', error));
  }, []);

  const socials = [
    ['Facebook', settings?.socialLinks?.facebook, 'f'],
    ['X / Twitter', settings?.socialLinks?.twitter, '𝕏'],
    ['LinkedIn', settings?.socialLinks?.linkedin, 'in'],
    ['Instagram', settings?.socialLinks?.instagram, 'ig'],
  ].filter(([, href]) => Boolean(href));

  return (
    <footer className="relative overflow-hidden border-t border-cyan-300/10 bg-[#03060d] px-5 pb-8 pt-16 text-white sm:px-8">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-28 bottom-[-9rem] h-80 w-80 rounded-full bg-cyan-400/10 blur-[110px]" />
        <div className="absolute -right-28 top-[-8rem] h-80 w-80 rounded-full bg-fuchsia-500/10 blur-[110px]" />
        <div className="neon-grid absolute inset-0 opacity-25" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 flex flex-col justify-between gap-7 rounded-[2rem] border border-cyan-300/15 bg-gradient-to-r from-cyan-300/[.07] via-violet-500/[.06] to-fuchsia-400/[.07] p-7 backdrop-blur-2xl sm:p-9 lg:flex-row lg:items-center"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[.22em] text-cyan-300">Ready when you are</p>
            <h2 className="mt-3 text-3xl font-black tracking-[-.04em] sm:text-4xl">Let&apos;s build the next thing people remember.</h2>
          </div>
          <Link href="/contact" className="inline-flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-300 to-fuchsia-400 px-7 py-4 text-sm font-black text-slate-950 shadow-[0_0_28px_rgba(0,245,255,.15)] transition hover:-translate-y-1">
            Start a project ↗
          </Link>
        </motion.div>

        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_.7fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-300/30 bg-gradient-to-br from-cyan-300 to-fuchsia-500 shadow-[0_0_22px_rgba(0,245,255,.18)]">
                <svg viewBox="0 0 20 20" className="h-5 w-5 fill-white" aria-hidden><path d="M10 2L2 7v6l8 5 8-5V7L10 2zm0 2.3L16 8l-6 3.7L4 8l6-3.7zM3 9.1l6 3.7v5.1L3 14.2V9.1zm8 8.8v-5.1l6-3.7v5.1l-6 3.7z"/></svg>
              </span>
              <span className="bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400 bg-clip-text text-xl font-black tracking-[.08em] text-transparent">ARC TECH</span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/45">A digital product studio crafting thoughtful websites, apps and experiences for ambitious teams.</p>
            <div className="mt-6 flex gap-2">
              {socials.map(([label, href, icon]) => (
                <a key={String(label)} href={String(href)} target="_blank" rel="noopener noreferrer" aria-label={String(label)} className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[.04] text-xs font-bold text-white/55 transition hover:-translate-y-1 hover:border-cyan-300/35 hover:bg-cyan-300/[.08] hover:text-cyan-200">
                  {String(icon)}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[.22em] text-fuchsia-300">Explore</h3>
            <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3">
              {links.map(([label, href]) => (
                <Link key={href} href={href} className="text-sm text-white/45 transition hover:translate-x-1 hover:text-cyan-200">{label}</Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[.22em] text-cyan-300">Connect</h3>
            <div className="mt-5 space-y-4 text-sm">
              <a href={`mailto:${settings?.companyEmail || 'contact@arctech.pk'}`} className="flex items-center gap-3 text-white/45 transition hover:text-cyan-200">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-300/15 bg-cyan-300/[.06] text-cyan-300">@</span>
                {settings?.companyEmail || 'contact@arctech.pk'}
              </a>
              {settings?.companyPhone && (
                <a href={`tel:${settings.companyPhone}`} className="flex items-center gap-3 text-white/45 transition hover:text-cyan-200">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-300/15 bg-cyan-300/[.06] text-cyan-300">◌</span>
                  {settings.companyPhone}
                </a>
              )}
              <p className="flex items-center gap-3 text-white/45">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-fuchsia-300/15 bg-fuchsia-300/[.06] text-fuchsia-300">⌖</span>
                {settings?.companyLocation || 'Islamabad, Pakistan'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-xs text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Arc Tech. Built with purpose.</p>
          <p className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />All systems operational</p>
        </div>
      </div>
    </footer>
  );
}
