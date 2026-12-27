'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';

type Service = { _id: string; title: string; description: string; image: string };

const pillars = [
  ['01', 'Product strategy', 'Clear priorities, user insight and a roadmap designed around measurable outcomes.'],
  ['02', 'Experience design', 'Elegant, accessible journeys that make complex products feel effortless.'],
  ['03', 'Engineering', 'Fast, secure and maintainable systems built with modern production-grade tools.'],
  ['04', 'Growth & support', 'Analytics, optimization and long-term care that keep your product moving forward.'],
];

export default function ServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/services')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch services');
        return res.json();
      })
      .then((data) => setServices(data.data || []))
      .catch(() => setError('Services are temporarily unavailable.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="public-neon-shell min-h-screen text-white">
      <Navbar />
      <main>
        <section className="relative overflow-hidden px-5 pb-20 pt-24 sm:px-8 lg:pb-28 lg:pt-32">
          <div className="neon-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-fuchsia-500/15 blur-[120px]" />
          <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-cyan-400/15 blur-[120px]" />

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .7 }}
            className="relative mx-auto max-w-7xl"
          >
            <div className="grid items-end gap-10 lg:grid-cols-[1.25fr_.75fr]">
              <div>
                <p className="mb-5 text-xs font-bold uppercase tracking-[.28em] text-cyan-300">Capabilities / 2026</p>
                <h1 className="text-balance text-5xl font-black leading-[.95] tracking-[-.055em] sm:text-7xl lg:text-[6.5rem]">
                  Solutions built to
                  <span className="block bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">move you forward.</span>
                </h1>
              </div>
              <div className="border-l border-cyan-300/20 pl-6 lg:mb-3">
                <p className="text-base leading-8 text-white/55">
                  We unite strategy, design and engineering to create digital products that feel exceptional and perform beautifully.
                </p>
                <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition hover:gap-3 hover:text-fuchsia-300">
                  Discuss your project <span>↗</span>
                </Link>
              </div>
            </div>

            <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {['Strategy', 'UX / UI', 'Development', 'Launch'].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: .35 + i * .08 }}
                  className="bg-[#071019]/90 px-6 py-7 backdrop-blur-xl"
                >
                  <span className="text-xs text-fuchsia-300">0{i + 1}</span>
                  <p className="mt-3 font-semibold">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.24em] text-fuchsia-300">What we deliver</p>
                <h2 className="mt-4 text-4xl font-black tracking-[-.04em] sm:text-5xl">Expertise for every stage.</h2>
              </div>
              <p className="max-w-sm text-sm leading-7 text-white/45">Flexible engagements for focused launches, ambitious platforms and everything between.</p>
            </div>

            {loading ? (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {[1,2,3].map((i) => <div key={i} className="h-[420px] animate-pulse rounded-3xl border border-white/10 bg-white/[.04]" />)}
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-red-400/20 bg-red-400/[.08] p-6 text-red-200">{error}</div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {services.map((service, i) => (
                  <motion.article
                    key={service._id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ delay: i * .08 }}
                    whileHover={{ y: -9, rotateX: 2, rotateY: i % 2 ? -2 : 2 }}
                    className="group relative flex min-h-[420px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[.075] to-white/[.025] p-6 backdrop-blur-xl"
                    style={{ transformPerspective: 900 }}
                  >
                    <div className="relative h-52 overflow-hidden rounded-2xl border border-cyan-300/15 bg-gradient-to-br from-cyan-400/15 via-violet-500/10 to-fuchsia-500/15">
                      {service.image ? (
                        <img src={service.image} alt={service.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-6xl text-cyan-300/70">✦</div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050a12]/80 to-transparent" />
                    </div>
                    <div className="flex flex-1 flex-col pt-6">
                      <span className="text-[10px] font-bold uppercase tracking-[.22em] text-cyan-300">Service / 0{i + 1}</span>
                      <h3 className="mt-3 text-2xl font-bold">{service.title}</h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-7 text-white/45">{service.description}</p>
                      <Link href="/contact" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-cyan-300 transition group-hover:gap-3 group-hover:text-fuchsia-300">
                        Start a conversation <span>→</span>
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="rounded-[2.5rem] border border-violet-300/15 bg-gradient-to-br from-cyan-300/[.06] via-white/[.03] to-fuchsia-400/[.07] p-7 backdrop-blur-2xl sm:p-12">
              <p className="text-xs font-bold uppercase tracking-[.24em] text-cyan-300">A complete partnership</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-black tracking-[-.04em] sm:text-5xl">One team, from first idea to lasting impact.</h2>
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {pillars.map(([number, title, description], i) => (
                  <motion.div key={title} whileHover={{ y: -5 }} className="rounded-2xl border border-white/10 bg-black/20 p-6">
                    <span className="text-xs text-fuchsia-300">{number}</span>
                    <h3 className="mt-5 text-xl font-bold">{title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/45">{description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 pb-24 pt-10 sm:px-8">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-cyan-300/20 bg-gradient-to-r from-cyan-400/10 via-violet-500/10 to-fuchsia-500/10 px-7 py-16 text-center backdrop-blur-2xl sm:px-12">
            <h2 className="text-4xl font-black tracking-[-.045em] sm:text-6xl">Need a team that can <span className="text-cyan-300">see the whole picture?</span></h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/50">Tell us what you are building. We will show you the clearest path from idea to launch.</p>
            <Link href="/contact" className="mt-8 inline-flex rounded-xl bg-gradient-to-r from-cyan-300 to-fuchsia-400 px-8 py-4 text-sm font-bold text-slate-950 shadow-[0_0_35px_rgba(0,245,255,.18)] transition hover:-translate-y-1">Plan your project →</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
