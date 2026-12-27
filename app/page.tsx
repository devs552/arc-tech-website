'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';

interface Service {
  _id: string;
  title: string;
  description: string;
  icon: string;
}

const defaultServices: Service[] = [
  {
    _id: 'web',
    title: 'Web Development',
    description: 'Fast, secure and scalable web platforms built around your business.',
    icon: '⌁',
  },
  {
    _id: 'mobile',
    title: 'Mobile Experiences',
    description: 'Polished cross-platform apps with intuitive journeys and native speed.',
    icon: '◇',
  },
  {
    _id: 'cloud',
    title: 'Cloud Solutions',
    description: 'Reliable infrastructure, seamless deployments and effortless scale.',
    icon: '◫',
  },
];

const capabilities = [
  ['Strategy', 'Research-led product direction'],
  ['UX / UI', 'Interfaces people remember'],
  ['Engineering', 'Clean, scalable architecture'],
  ['Growth', 'Analytics and optimization'],
];

const process = [
  ['01', 'Discover', 'We map your goals, audience and product opportunities.'],
  ['02', 'Design', 'We shape a clear visual system and frictionless journey.'],
  ['03', 'Build', 'Our engineers turn the experience into production-ready code.'],
  ['04', 'Evolve', 'We measure, improve and scale what works.'],
];

const stats = [
  ['120+', 'Projects delivered'],
  ['98%', 'Client satisfaction'],
  ['35+', 'Digital specialists'],
  ['6 yrs', 'Building products'],
];

export default function HomePage() {
  const [services, setServices] = useState<Service[]>(defaultServices);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch('/api/services?limit=3')
      .then((res) => res.json())
      .then((data) => {
        if (data.data?.length) setServices(data.data);
      })
      .catch((error) => console.error('Error fetching services:', error))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="public-neon-shell min-h-screen overflow-hidden text-white">
      <Navbar />

      <main>
        <section className="relative min-h-[calc(100vh-64px)] overflow-hidden px-5 pb-20 pt-20 sm:px-8 lg:flex lg:items-center lg:pt-24">
          <div className="pointer-events-none absolute inset-0">
            <div className="neon-orb absolute -right-24 top-10 h-80 w-80 rounded-full bg-fuchsia-500/20" />
            <div className="neon-orb absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-cyan-400/15" />
            <div className="neon-grid absolute inset-0 opacity-70" />
          </div>

          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_.92fr]">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-center lg:text-left"
            >
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200 backdrop-blur-xl">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_14px_#34d399]" />
                Digital products, engineered to lead
              </div>

              <h1 className="text-balance text-5xl font-black leading-[0.95] tracking-[-0.055em] sm:text-6xl lg:text-[clamp(4.2rem,7vw,7.2rem)]">
                Build beyond
                <span className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent">
                  the ordinary.
                </span>
              </h1>

              <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/60 sm:text-lg lg:mx-0">
                Arc Tech creates immersive websites, apps and digital platforms
                where bold design meets high-performance engineering.
              </p>

              <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
                <Link
                  href="/contact"
                  className="group w-full rounded-xl bg-gradient-to-r from-cyan-300 via-blue-500 to-fuchsia-500 px-7 py-4 text-center text-sm font-bold text-slate-950 shadow-[0_0_35px_rgba(0,245,255,.24)] transition-all hover:-translate-y-1 hover:shadow-[0_0_45px_rgba(255,0,204,.26)] sm:w-auto"
                >
                  Start a project
                  <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">↗</span>
                </Link>
                <Link
                  href="/portfolio"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-7 py-4 text-center text-sm font-semibold text-white backdrop-blur-xl transition-all hover:border-cyan-300/40 hover:bg-cyan-300/[0.08] sm:w-auto"
                >
                  Explore our work
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs text-white/45 lg:justify-start">
                {['Strategy', 'Design', 'Development', 'Launch'].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <span className="text-cyan-300">✦</span>{item}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotateY: -8 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.85, delay: 0.15 }}
              className="relative mx-auto w-full max-w-xl lg:max-w-none"
              style={{ perspective: 1200 }}
            >
              <div className="absolute -inset-10 rounded-full bg-gradient-to-r from-cyan-400/10 to-fuchsia-500/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-white/[0.10] to-white/[0.03] p-3 shadow-[0_35px_100px_rgba(0,0,0,.55),0_0_55px_rgba(0,245,255,.10)] backdrop-blur-2xl">
                <div className="rounded-[1.55rem] border border-white/10 bg-[#050a12]/90 p-5 sm:p-7">
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-cyan-300" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-white/40">
                      Live system
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-2 rounded-2xl border border-cyan-300/15 bg-gradient-to-br from-cyan-300/[0.10] to-fuchsia-400/[0.06] p-5">
                      <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/55">Project velocity</p>
                      <div className="mt-5 flex items-end justify-between">
                        <span className="text-5xl font-black text-white">94<span className="text-xl text-cyan-300">%</span></span>
                        <div className="flex h-14 items-end gap-1.5">
                          {[32, 48, 42, 68, 58, 84, 92].map((h, i) => (
                            <motion.span
                              key={i}
                              initial={{ height: 0 }}
                              animate={{ height: `${h}%` }}
                              transition={{ delay: 0.5 + i * 0.06 }}
                              className="w-2 rounded-full bg-gradient-to-t from-cyan-400 to-fuchsia-400"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                      <span className="text-2xl">✦</span>
                      <p className="mt-8 text-3xl font-bold">A+</p>
                      <p className="mt-1 text-xs text-white/40">Experience score</p>
                    </div>
                    <div className="rounded-2xl border border-fuchsia-300/15 bg-fuchsia-300/[0.05] p-5">
                      <span className="text-2xl text-fuchsia-300">◉</span>
                      <p className="mt-8 text-3xl font-bold">3.2×</p>
                      <p className="mt-1 text-xs text-white/40">Faster growth</p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300">✓</span>
                    <div>
                      <p className="text-sm font-semibold">Systems online</p>
                      <p className="text-xs text-white/35">Optimized for every screen</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="relative px-5 py-10 sm:px-8">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
            {stats.map(([value, label]) => (
              <div key={label} className="bg-[#071018]/90 px-5 py-7 text-center backdrop-blur-xl sm:px-8">
                <p className="text-2xl font-black text-cyan-200 sm:text-3xl">{value}</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-white/40">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-cyan-300">What we create</p>
                <h2 className="max-w-2xl text-4xl font-black tracking-[-0.04em] sm:text-5xl">
                  Digital experiences with <span className="text-cyan-300">real impact.</span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-white/50">
                One senior team from first sketch to final deployment — clear, collaborative and built for long-term growth.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {isLoading ? (
                [...Array(3)].map((_, i) => <div key={i} className="h-72 animate-pulse rounded-3xl border border-white/10 bg-white/[0.04]" />)
              ) : (
                services.map((service, i) => (
                  <motion.article
                    key={service._id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -10, rotateX: 2, rotateY: i === 1 ? 0 : i === 0 ? 2 : -2 }}
                    className="group relative min-h-72 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-7 backdrop-blur-xl"
                    style={{ transformPerspective: 900 }}
                  >
                    <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-cyan-400/10 blur-3xl transition-colors group-hover:bg-fuchsia-400/15" />
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.08] text-2xl text-cyan-200">
                      {service.icon || '✦'}
                    </span>
                    <h3 className="mt-8 text-2xl font-bold">{service.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-white/50">{service.description}</p>
                    <Link href="/services" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300">
                      Learn more <span className="transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  </motion.article>
                ))
              )}
            </div>
          </div>
        </section>

        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl rounded-[2.5rem] border border-cyan-300/15 bg-gradient-to-br from-cyan-300/[0.07] via-white/[0.03] to-fuchsia-400/[0.07] p-7 backdrop-blur-2xl sm:p-12 lg:p-16">
            <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
              <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-fuchsia-300">Our advantage</p>
                <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-5xl">Small team.<br /><span className="text-fuchsia-300">Big outcomes.</span></h2>
                <p className="mt-6 max-w-md text-sm leading-7 text-white/50">
                  Senior thinking, direct communication and zero unnecessary layers. Every decision has a purpose.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {capabilities.map(([title, desc], i) => (
                  <motion.div
                    key={title}
                    whileHover={{ scale: 1.025 }}
                    className="rounded-2xl border border-white/10 bg-black/20 p-6"
                  >
                    <span className="text-xs text-cyan-300">0{i + 1}</span>
                    <h3 className="mt-5 text-lg font-bold">{title}</h3>
                    <p className="mt-2 text-sm text-white/45">{desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-cyan-300">How it works</p>
              <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-5xl">From idea to impact.</h2>
            </div>
            <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {process.map(([number, title, desc], i) => (
                <motion.div
                  key={number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.09 }}
                  className="relative rounded-3xl border border-white/10 bg-white/[0.035] p-7"
                >
                  <span className="text-5xl font-black text-white/[0.07]">{number}</span>
                  <h3 className="mt-8 text-xl font-bold">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/45">{desc}</p>
                  {i < 3 && <span className="absolute -right-3 top-1/2 hidden h-px w-6 bg-gradient-to-r from-cyan-300 to-fuchsia-400 lg:block" />}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-24 sm:px-8 lg:py-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-cyan-300/25 bg-gradient-to-r from-cyan-400/15 via-blue-500/10 to-fuchsia-500/15 px-7 py-16 text-center backdrop-blur-2xl sm:px-12 sm:py-20"
          >
            <div className="neon-grid absolute inset-0 opacity-40" />
            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-300">Have a project in mind?</p>
              <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-black tracking-[-0.05em] sm:text-6xl">
                Let&apos;s make something <span className="text-transparent bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text">unforgettable.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/50">
                Tell us where you want to go. We&apos;ll help you build the most compelling path there.
              </p>
              <Link href="/contact" className="mt-9 inline-flex rounded-xl bg-white px-8 py-4 text-sm font-bold text-slate-950 shadow-[0_0_35px_rgba(255,255,255,.18)] transition-all hover:-translate-y-1 hover:shadow-[0_0_45px_rgba(0,245,255,.28)]">
                Start your project →
              </Link>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
