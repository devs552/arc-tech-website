// ── Midnight Aurora — shared design tokens ────────────────────────────────────
// Import this in every admin page: import { T, PageShell, PageHeader, Card, GlowButton, ActionBtn, Badge } from './_theme';

import { useState } from 'react';
import { motion } from 'framer-motion';

export const T = {
  // Page
  pageBg:           'linear-gradient(125deg, #03040c 0%, #06131b 42%, #13051b 72%, #05040d 100%)',

  // Text
  headingText:      '#effcff',
  mutedText:        '#82a8b6',
  dimText:          '#5a7d8a',

  // Card / glass panel
  cardBg:           'linear-gradient(145deg, rgba(7,22,31,.94), rgba(18,7,28,.90))',
  cardBorder:       'rgba(139,92,246,.24)',
  cardShadow:       '0 24px 60px rgba(0,0,0,.42), inset 0 1px 0 rgba(255,255,255,.08)',
  cardHoverBorder:  '#a78bfa',
  cardHoverGlow:    '0 24px 70px rgba(0,245,255,.18), 0 0 26px rgba(255,0,204,.12), inset 0 1px 0 rgba(255,255,255,.12)',

  // Form panel (slightly lighter)
  formBg:           'linear-gradient(145deg, rgba(7,20,29,.90), rgba(18,6,27,.86))',
  formBorder:       'rgba(139,92,246,.22)',
  formShadow:       '0 28px 80px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.07)',

  // Section divider
  divider:          'rgba(0,245,255,.14)',

  // Input
  inputBg:          'rgba(3,8,15,.82)',
  inputBorder:      'rgba(139,92,246,.22)',
  inputFocusBorder: '#a78bfa',
  inputText:        '#effcff',
  inputPlaceholder: '#5a7d8a',

  // Glow button (primary CTA)
  glowBg:           'linear-gradient(110deg, #22d3ee, #8b5cf6 52%, #f0abfc)',
  glowHoverBg:      'linear-gradient(110deg, #06b6d4, #7c3aed 52%, #e879f9)',
  glowShadow:       '0 8px 28px rgba(0,245,255,.28), 0 0 24px rgba(255,0,204,.18)',

  // Cancel button
  cancelBg:         'rgba(255,255,255,0.04)',
  cancelBorder:     'rgba(139,92,246,.24)',
  cancelText:       '#a9b8ca',
  cancelHover:      'rgba(139,92,246,.12)',

  // Action buttons
  editBg:           'rgba(139,92,246,0.12)',
  editBorder:       'rgba(139,92,246,0.28)',
  editText:         '#c4b5fd',
  editHover:        'rgba(139,92,246,0.22)',

  deleteBg:         'rgba(239,68,68,0.08)',
  deleteBorder:     'rgba(239,68,68,0.20)',
  deleteText:       '#f87171',
  deleteHover:      'rgba(239,68,68,0.16)',

  successBg:        'rgba(16,217,138,0.08)',
  successBorder:    'rgba(16,217,138,0.20)',
  successText:      '#10d98a',
  successHover:     'rgba(16,217,138,0.16)',

  warningBg:        'rgba(251,191,36,0.08)',
  warningBorder:    'rgba(251,191,36,0.20)',
  warningText:      '#fbbf24',

  // Table
  tableHeaderText:  '#9b8fc1',
  tableRowHover:    'rgba(139,92,246,0.07)',
  tableRowBorder:   'rgba(139,92,246,.12)',

  // Image ring
  imgRing:          '#1e4060',

  // Tech badge
  techBg:           'rgba(139,92,246,0.12)',
  techBorder:       'rgba(139,92,246,0.24)',
  techText:         '#c4b5fd',

  // Error alert
  errorAlertBg:     'rgba(239,68,68,0.08)',
  errorAlertBorder: '#ef4444',
  errorAlertText:   '#f87171',

  // Skeleton
  skeletonBg:       '#071722',

  // Expand panel bg
  expandBg:         'rgba(3,8,15,.86)',
} as const;

// ── Reusable primitives ───────────────────────────────────────────────────────

/** Full-page wrapper — no Sidebar/Header (those are in the layout) */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="admin-page-shell"
      style={{
        padding: 'clamp(20px, 3vw, 40px)',
        maxWidth: 1180,
        margin: '0 auto',
        width: '100%',
        position: 'relative',
      }}
    >
      {children}
    </div>
  );
}

/** Page title + subtitle */
export function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .45 }}
      style={{ marginBottom: 32, position: 'relative' }}
    >
      <div style={{
        width: 38,
        height: 3,
        borderRadius: 99,
        marginBottom: 14,
        background: 'linear-gradient(90deg, #22d3ee, #8b5cf6, #f0abfc)',
        boxShadow: '0 0 18px rgba(139,92,246,.36)',
      }} />
      <h1 style={{
        fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 800, letterSpacing: '-.045em',
        color: T.headingText, margin: '0 0 8px',
      }}>
        {title}
      </h1>
      <p style={{ fontSize: 13, color: T.mutedText, margin: 0 }}>{subtitle}</p>
    </motion.div>
  );
}

/** Glass card */
export function Card({
  children,
  style,
  hoverable = false,
  onClick,
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  hoverable?: boolean;
  onClick?: () => void;
}) {
  const [hov, setHov] = useState(false);
  return (
    <motion.div
      onClick={onClick}
      onMouseEnter={() => hoverable && setHov(true)}
      onMouseLeave={() => hoverable && setHov(false)}
      whileHover={hoverable ? { y: -5, rotateX: 1.5, rotateY: -1.5 } : undefined}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      style={{
        background: T.cardBg,
        border: `1px solid ${hov ? T.cardHoverBorder : T.cardBorder}`,
        boxShadow: hov ? T.cardHoverGlow : T.cardShadow,
        borderRadius: 18,
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        transition: 'border 0.2s, box-shadow 0.2s',
        transformPerspective: 900,
        cursor: onClick ? 'pointer' : undefined,
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

/** Glass form panel */
export function FormPanel({ children, onSubmit }: { children: React.ReactNode; onSubmit: (e: React.FormEvent) => void }) {
  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .35 }}
      style={{
        background: T.formBg,
        border: `1px solid ${T.formBorder}`,
        boxShadow: T.formShadow,
        borderRadius: 20,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        padding: 'clamp(20px, 3vw, 30px)',
        marginBottom: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      {children}
    </motion.form>
  );
}

/** Primary gradient CTA */
export function GlowButton({
  children,
  onClick,
  type = 'button',
  disabled,
  style,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  style?: React.CSSProperties;
}) {
  const [hov, setHov] = useState(false);
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { y: -2, scale: 1.015 } : undefined}
      whileTap={!disabled ? { scale: .98 } : undefined}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov && !disabled ? T.glowHoverBg : T.glowBg,
        boxShadow: disabled ? 'none' : T.glowShadow,
        border: 'none',
        borderRadius: 11,
        color: '#fff',
        fontSize: 13,
        fontWeight: 600,
        padding: '10px 20px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'background 0.15s, box-shadow 0.15s',
        ...style,
      }}
    >
      {children}
    </motion.button>
  );
}

/** Cancel / secondary button */
export function CancelButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  const [hov, setHov] = useState(false);
  return (
    <motion.button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      whileHover={{ y: -1 }}
      whileTap={{ scale: .98 }}
      style={{
        background: hov ? T.cancelHover : T.cancelBg,
        border: `1px solid ${T.cancelBorder}`,
        borderRadius: 9,
        color: T.cancelText,
        fontSize: 13,
        fontWeight: 500,
        padding: '10px 20px',
        cursor: 'pointer',
        transition: 'background 0.15s',
      }}
    >
      {children}
    </motion.button>
  );
}

type ActionVariant = 'edit' | 'delete' | 'success' | 'warning';

const ACTION_STYLES: Record<ActionVariant, { bg: string; hover: string; text: string; border: string }> = {
  edit:    { bg: T.editBg,    hover: T.editHover,    text: T.editText,    border: T.editBorder    },
  delete:  { bg: T.deleteBg,  hover: T.deleteHover,  text: T.deleteText,  border: T.deleteBorder  },
  success: { bg: T.successBg, hover: T.successHover, text: T.successText, border: T.successBorder },
  warning: { bg: T.warningBg, hover: T.warningBg,    text: T.warningText, border: T.warningBorder },
};

/** Small action button (Edit / Delete / Mark …) */
export function ActionBtn({
  children,
  variant,
  onClick,
  disabled,
  fullWidth,
}: {
  children: React.ReactNode;
  variant: ActionVariant;
  onClick?: (e: React.MouseEvent) => void;
  disabled?: boolean;
  fullWidth?: boolean;
}) {
  const [hov, setHov] = useState(false);
  const s = ACTION_STYLES[variant];
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      whileHover={!disabled ? { y: -1 } : undefined}
      whileTap={!disabled ? { scale: .98 } : undefined}
      style={{
        background: hov && !disabled ? s.hover : s.bg,
        border: `1px solid ${s.border}`,
        borderRadius: 7,
        color: s.text,
        fontSize: 12,
        fontWeight: 500,
        padding: '6px 14px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'background 0.15s',
        width: fullWidth ? '100%' : undefined,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </motion.button>
  );
}

/** Status / role badge */
export function Badge({ label, variant }: { label: string; variant: ActionVariant | 'primary' }) {
  const map: Record<string, { bg: string; text: string; border: string }> = {
    edit:    { bg: T.editBg,    text: T.editText,    border: T.editBorder    },
    delete:  { bg: T.deleteBg,  text: T.deleteText,  border: T.deleteBorder  },
    success: { bg: T.successBg, text: T.successText, border: T.successBorder },
    warning: { bg: T.warningBg, text: T.warningText, border: T.warningBorder },
    primary: { bg: T.editBg,    text: T.editText,    border: T.editBorder    },
  };
  const s = map[variant] ?? map.primary;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      background: s.bg, border: `1px solid ${s.border}`, color: s.text,
      borderRadius: 999, fontSize: 11, fontWeight: 600,
      padding: '3px 10px', whiteSpace: 'nowrap', textTransform: 'capitalize',
    }}>
      {label}
    </span>
  );
}

/** Section divider with heading */
export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{
      fontSize: 15, fontWeight: 700, color: T.headingText,
      margin: '0 0 14px', letterSpacing: '-.01em',
    }}>
      {children}
    </h2>
  );
}