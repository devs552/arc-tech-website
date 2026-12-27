'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';

interface PortfolioItem {
  _id: string;
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  link?: string;
}

export default function PortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetch('/api/portfolio')
      .then((res) => res.json())
      .then((data) => setItems(data.data || []))
      .catch(() => setError('Portfolio is temporarily unavailable.'))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const techs = items.flatMap((item) => item.technologies || []);
    return ['All', ...Array.from(new Set(techs)).slice(0, 5)];
  }, [items]);

  const filtered = filter === 'All'
    ? items
    : items.filter((item) => item.technologies?.includes(filter));

  return (
    <div className="public-neon-shell min-h-screen text-white">
      <Navbar />
      <main>
        <section className="relative overflow-hidden px-5 pb-20 pt-24 sm:px-8 lg:pb-28 lg:pt-32">
          <div className="neon-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pointer-events-none absolute right-[10%] top-10 h-80 w-80 rounded-full bg-violet-500/15 blur-[120px]" />
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} className="relative mx-auto max-w-7xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[.28em] text-fuchsia-300">Selected work / 2026</p>
            <div className="grid gap-8 lg:grid-cols-[1.25fr_.75fr] lg:items-end">
              <h1 className="text-balance text-5xl font-black leading-[.95] tracking-[-.055em] sm:text-7xl lg:text-[6.5rem]">
                Work that turns
                <span className="block bg-gradient-to-r from-cyan-300 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">attention into action.</span>
              </h1>
              <div className="border-l border-fuchsia-300/20 pl-6">
                <p className="text-base leading-8 text-white/55">Digital experiences shaped by insight, expressive design and robust engineering.</p>
                <div className="mt-6 flex gap-7 text-xs uppercase tracking-[.16em] text-white/35">
                  <span><b className="mr-2 text-cyan-300">01</b>Strategy</span>
                  <span><b className="mr-2 text-fuchsia-300">02</b>Craft</span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.24em] text-cyan-300">Case studies</p>
                <h2 className="mt-4 text-4xl font-black tracking-[-.04em] sm:text-5xl">Built with intention.</h2>
              </div>
              {categories.length > 1 && (
                <div className="flex max-w-full gap-2 overflow-x-auto pb-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setFilter(category)}
                      className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition ${
                        filter === category
                          ? 'border-violet-300/40 bg-gradient-to-r from-violet-500/25 to-cyan-400/15 text-violet-100 shadow-[0_0_18px_rgba(139,92,246,.14)]'
                          : 'border-white/10 bg-white/[.04] text-white/45 hover:border-cyan-300/25 hover:text-cyan-200'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {loading ? (
              <div className="grid gap-6 md:grid-cols-2">
                {[1,2,3,4].map((i) => <div key={i} className="h-[520px] animate-pulse rounded-[2rem] border border-white/10 bg-white/[.04]" />)}
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-red-400/20 bg-red-400/[.08] p-6 text-red-200">{error}</div>
            ) : filtered.length === 0 ? (
              <div className="rounded-3xl border border-white/10 bg-white/[.04] p-16 text-center text-white/45">No projects found in this category.</div>
            ) : (
              <motion.div layout className="grid gap-6 md:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {filtered.map((item, i) => (
                    <motion.article
                      layout
                      key={item._id}
                      initial={{ opacity: 0, scale: .96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: .96 }}
                      whileHover={{ y: -8 }}
                      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[.075] to-white/[.025] backdrop-blur-xl"
                    >
                      <div className="relative h-72 overflow-hidden border-b border-white/10 bg-gradient-to-br from-cyan-400/15 via-violet-500/10 to-fuchsia-500/15 sm:h-80">
                        {item.image ? (
                          <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                        ) : (
                          <div className="flex h-full items-center justify-center text-7xl text-cyan-300/40">✦</div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050a12]/70 via-transparent to-transparent" />
                        <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[10px] uppercase tracking-[.18em] text-white/70 backdrop-blur-xl">Project / 0{i + 1}</span>
                      </div>
                      <div className="p-7">
                        <h3 className="text-2xl font-bold">{item.title}</h3>
                        <p className="mt-3 line-clamp-3 text-sm leading-7 text-white/45">{item.description}</p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {item.technologies?.map((tech) => (
                            <span key={tech} className="rounded-full border border-cyan-300/15 bg-cyan-300/[.06] px-3 py-1 text-[10px] text-cyan-200">{tech}</span>
                          ))}
                        </div>
                        {item.link && (
                          <a href={item.link} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition hover:gap-3 hover:text-fuchsia-300">
                            View live project <span>↗</span>
                          </a>
                        )}
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>

        <section className="px-5 pb-24 pt-10 sm:px-8">
          <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-violet-300/15 bg-gradient-to-br from-violet-500/10 via-white/[.03] to-cyan-400/10 p-8 backdrop-blur-2xl sm:p-12">
            <div className="grid gap-10 lg:grid-cols-[1fr_.8fr] lg:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.24em] text-cyan-300">Have something in mind?</p>
                <h2 className="mt-4 text-4xl font-black tracking-[-.045em] sm:text-6xl">Let&apos;s create your next <span className="text-fuchsia-300">standout project.</span></h2>
              </div>
              <div>
                <p className="text-sm leading-7 text-white/50">From a focused MVP to an immersive digital platform, we will help you build it with clarity and confidence.</p>
                <Link href="/contact" className="mt-7 inline-flex rounded-xl bg-gradient-to-r from-cyan-300 to-fuchsia-400 px-7 py-4 text-sm font-bold text-slate-950 transition hover:-translate-y-1">Start a project →</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
