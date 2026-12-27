'use client';

import { motion } from 'framer-motion';
import Sidebar from '@/components/dashboard/Sidebar';
import Header from '@/components/dashboard/Header';

// ── Design tokens — Midnight Aurora palette ───────────────────────────────────
const T = {
  pageBg:   'linear-gradient(125deg, #03040c 0%, #06131b 42%, #13051b 72%, #05040d 100%)',
  mainText: '#effcff',
} as const;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="neon-dashboard neon-rgb-flow"
      style={{
        display: 'flex',
        minHeight: '100vh',
        position: 'relative',
        isolation: 'isolate',
      }}
    >
      <div
        className="neon-grid"
        aria-hidden
        style={{ position: 'fixed', inset: 0, zIndex: -2 }}
      />
      <div
        className="neon-orb"
        aria-hidden
        style={{
          position: 'fixed',
          width: 420,
          height: 420,
          right: '8%',
          top: '12%',
          zIndex: -1,
          borderRadius: '50%',
          background: 'rgba(255,0,204,0.13)',
        }}
      />
      <div
        className="neon-orb"
        aria-hidden
        style={{
          position: 'fixed',
          width: 360,
          height: 360,
          left: '18%',
          bottom: '8%',
          zIndex: -1,
          borderRadius: '50%',
          background: 'rgba(0,245,255,0.12)',
          animationDelay: '-3.5s',
        }}
      />
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <Header />
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          style={{
            flex: 1,
            padding: 'clamp(20px, 3vw, 40px)',
            overflowY: 'auto',
            overflowX: 'hidden',
            color: T.mainText,
          }}
        >
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            {children}
          </div>
        </motion.main>
      </div>
    </div>
  );
}