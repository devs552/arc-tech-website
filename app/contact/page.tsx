'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('Request failed');
      setSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSuccess(false), 5000);
    } catch {
      setError('We could not send your message. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="public-neon-shell min-h-screen text-white">
      <Navbar />
      <main>
        <section className="relative overflow-hidden px-5 pb-24 pt-24 sm:px-8 lg:pt-32">
          <div className="neon-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pointer-events-none absolute right-[-10%] top-0 h-[34rem] w-[34rem] rounded-full bg-fuchsia-500/15 blur-[130px]" />
          <div className="pointer-events-none absolute bottom-0 left-[-10%] h-[28rem] w-[28rem] rounded-full bg-cyan-400/12 blur-[130px]" />

          <div className="relative mx-auto max-w-7xl">
            <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl">
              <p className="mb-5 text-xs font-bold uppercase tracking-[.28em] text-cyan-300">Start a conversation</p>
              <h1 className="text-balance text-5xl font-black leading-[.94] tracking-[-.055em] sm:text-7xl lg:text-[6.5rem]">
                Have a bold idea?
                <span className="block bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">Let&apos;s make it real.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-white/55">Share the ambition, challenge or opportunity in front of you. We will respond with thoughtful next steps.</p>
            </motion.div>

            <div className="mt-16 grid gap-5 lg:grid-cols-[.75fr_1.25fr]">
              <motion.aside
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: .15 }}
                className="flex flex-col rounded-[2rem] border border-violet-300/15 bg-gradient-to-br from-violet-500/10 via-white/[.04] to-cyan-400/10 p-7 backdrop-blur-2xl sm:p-9"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-[.22em] text-fuchsia-300">Contact details</p>
                  <h2 className="mt-4 text-3xl font-black tracking-[-.035em]">A direct line to our team.</h2>
                  <p className="mt-4 text-sm leading-7 text-white/45">Prefer email or a call? Choose whichever feels easiest.</p>
                </div>

                <div className="mt-10 space-y-3">
                  {[
                    ['Email', 'contact@arctech.pk', 'mailto:contact@arctech.pk', '@'],
                    ['Location', 'Islamabad, Pakistan', '#', '⌖'],
                    ['Phone', '+92 (51) XXXX-XXXX', 'tel:+9251XXXXXXX', '◌'],
                  ].map(([label, value, href, icon], i) => (
                    <motion.a
                      key={label}
                      href={href}
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:border-cyan-300/30"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/[.08] text-lg text-cyan-300">{icon}</span>
                      <span>
                        <span className="block text-[10px] uppercase tracking-[.18em] text-white/35">{label}</span>
                        <span className="mt-1 block text-sm font-semibold">{value}</span>
                      </span>
                    </motion.a>
                  ))}
                </div>

                <div className="mt-auto pt-10">
                  <div className="flex items-center gap-3 rounded-2xl border border-emerald-300/15 bg-emerald-300/[.06] p-4">
                    <motion.span animate={{ opacity: [.45, 1, .45], scale: [.85, 1.1, .85] }} transition={{ duration: 2.2, repeat: Infinity }} className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
                    <span className="text-xs text-emerald-100/70">Currently accepting new projects</span>
                  </div>
                </div>
              </motion.aside>

              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: .22 }}
                className="rounded-[2rem] border border-cyan-300/15 bg-gradient-to-br from-white/[.075] to-white/[.025] p-7 backdrop-blur-2xl sm:p-9"
              >
                <div className="mb-8">
                  <p className="text-xs font-bold uppercase tracking-[.22em] text-cyan-300">Project enquiry</p>
                  <h2 className="mt-3 text-3xl font-black tracking-[-.035em]">Tell us about your idea.</h2>
                  <p className="mt-3 text-sm text-white/45">The more context you share, the more useful our first response can be.</p>
                </div>

                {success && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-6 rounded-xl border border-emerald-300/20 bg-emerald-300/[.08] p-4 text-sm text-emerald-200">Message sent successfully — we will be in touch soon.</motion.div>}
                {error && <div className="mb-6 rounded-xl border border-red-300/20 bg-red-300/[.08] p-4 text-sm text-red-200">{error}</div>}

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-[.14em] text-white/45">Your name</span>
                    <input name="name" value={formData.name} onChange={handleChange} placeholder="Jane Smith" required className="w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3.5 text-sm text-white outline-none transition focus:border-cyan-300/50 focus:shadow-[0_0_24px_rgba(0,245,255,.08)]" />
                  </label>
                  <label className="space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-[.14em] text-white/45">Email address</span>
                    <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="jane@company.com" required className="w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3.5 text-sm text-white outline-none transition focus:border-cyan-300/50 focus:shadow-[0_0_24px_rgba(0,245,255,.08)]" />
                  </label>
                </div>

                <label className="mt-5 block space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-[.14em] text-white/45">What can we help with?</span>
                  <input name="subject" value={formData.subject} onChange={handleChange} placeholder="A new website, product, campaign..." required className="w-full rounded-xl border border-white/10 bg-black/25 px-4 py-3.5 text-sm text-white outline-none transition focus:border-cyan-300/50 focus:shadow-[0_0_24px_rgba(0,245,255,.08)]" />
                </label>

                <label className="mt-5 block space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-[.14em] text-white/45">Project details</span>
                  <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Goals, timing, audience, budget or anything else..." rows={6} required className="w-full resize-none rounded-xl border border-white/10 bg-black/25 px-4 py-3.5 text-sm text-white outline-none transition focus:border-cyan-300/50 focus:shadow-[0_0_24px_rgba(0,245,255,.08)]" />
                </label>

                <button type="submit" disabled={isLoading} className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400 px-6 py-4 text-sm font-black text-slate-950 shadow-[0_0_32px_rgba(0,245,255,.16)] transition hover:-translate-y-1 hover:shadow-[0_0_38px_rgba(255,0,204,.18)] disabled:cursor-not-allowed disabled:opacity-50">
                  {isLoading ? 'Sending your message...' : 'Send project enquiry'} <span>↗</span>
                </button>
              </motion.form>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ['01', 'Tell us the vision', 'A few clear details are all we need to begin.'],
                ['02', 'We explore together', 'A focused call helps us understand goals and priorities.'],
                ['03', 'You get a clear route', 'We outline practical next steps with no pressure.'],
              ].map(([number, title, description]) => (
                <motion.div key={number} whileHover={{ y: -5 }} className="rounded-2xl border border-white/10 bg-white/[.035] p-5">
                  <span className="text-xs text-cyan-300">{number}</span>
                  <h3 className="mt-4 font-bold">{title}</h3>
                  <p className="mt-2 text-xs leading-6 text-white/45">{description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
