'use client';

import { motion } from 'framer-motion';

interface Detail {
  label: string;
  title: string;
  description: string;
}

export default function PageDetailStrip({ details }: { details: Detail[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55 }}
      className="mt-12 grid gap-4 sm:grid-cols-3"
    >
      {details.map((detail, index) => (
        <motion.div
          key={detail.title}
          whileHover={{ y: -7, rotateX: 2, rotateY: index === 1 ? 0 : index === 0 ? 2 : -2 }}
          transition={{ type: 'spring', stiffness: 280, damping: 22 }}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-300/[0.07] via-white/[0.035] to-fuchsia-400/[0.07] p-5 backdrop-blur-xl"
          style={{ transformPerspective: 900 }}
        >
          <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-cyan-300/10 blur-3xl transition-colors group-hover:bg-fuchsia-400/15" />
          <p className="relative text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300">{detail.label}</p>
          <h3 className="relative mt-3 text-base font-bold text-white">{detail.title}</h3>
          <p className="relative mt-2 text-xs leading-6 text-white/45">{detail.description}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
