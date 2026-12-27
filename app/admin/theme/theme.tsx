// ── Midnight Aurora — shared design tokens ────────────────────────────────────
// Import this in every admin page: import { T, PageShell, PageHeader, Card, GlowButton, ActionBtn, Badge } from './_theme';

import { useState } from 'react';

export const T = {
  // Page
  pageBg:           'linear-gradient(125deg, #03040c 0%, #06131b 42%, #13051b 72%, #05040d 100%)',

  // Text
  headingText:      '#effcff',
  mutedText:        '#82a8b6',
  dimText:          '#5a7d8a',

  // Card / glass panel
  cardBg:           'linear-gradient(145deg, rgba(7,22,31,.92), rgba(15,7,25,.88))',
  cardBorder:       'rgba(0,245,255,.24)',
  cardShadow:       '0 24px 60px rgba(0,0,0,.42), inset 0 1px 0 rgba(255,255,255,.08)',
  cardHoverBorder:  '#00f5ff',
  cardHoverGlow:    '0 24px 70px rgba(0,245,255,.18), 0 0 26px rgba(255,0,204,.12), inset 0 1px 0 rgba(255,255,255,.12)',

  // Form panel (slightly lighter)
  formBg:           'linear-gradient(145deg, rgba(7,20,29,.86), rgba(18,6,27,.82))',
  formBorder:       'rgba(255,0,204,.18)',
  formShadow:       '0 28px 80px rgba(0,0,0,.45), inset 0 1px 0 rgba(255,255,255,.07)',

  // Section divider
  divider:          'rgba(0,245,255,.14)',

  // Input
  inputBg:          'rgba(3,8,15,.82)',
  inputBorder:      'rgba(0,245,255,.18)',
  inputFocusBorder: '#00f5ff',
  inputText:        '#effcff',
  inputPlaceholder: '#5a7d8a',

  // Glow button (primary CTA)
  glowBg:           'linear-gradient(110deg, #00f5ff, #ff00cc)',
  glowHoverBg:      'linear-gradient(110deg, #00d9e6, #e600b8)',
  glowShadow:       '0 8px 28px rgba(0,245,255,.28), 0 0 24px rgba(255,0,204,.18)',

  // Cancel button
  cancelBg:         'rgba(255,255,255,0.04)',
  cancelBorder:     '#1e3a5f',
  cancelText:       '#4a7a9b',
  cancelHover:      'rgba(255,255,255,0.08)',

  // Action buttons
  editBg:           'rgba(0,245,255,0.10)',
  editBorder:       'rgba(0,245,255,0.25)',
  editText:         '#00f5ff',
  editHover:        'rgba(0,245,255,0.20)',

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
  tableHeaderText:  '#4a7a9b',
  tableRowHover:    'rgba(255,255,255,0.03)',
  tableRowBorder:   '#162840',

  // Image ring
  imgRing:          '#1e4060',

  // Tech badge
  techBg:           'rgba(0,245,255,0.10)',
  techBorder:       'rgba(0,245,255,0.22)',
  techText:         '#00f5ff',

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
    <div style={{ padding: '32px', maxWidth: 1152, margin: '0 auto', width: '100%' }}>
      {children}
    </div>
  );
}

/** Page title + subtitle */
export function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <h1 style={{
        fontSize: 28, fontWeight: 700, letterSpacing: '-.02em',
        color: T.headingText, margin: '0 0 6px',
      }}>
        {title}
      </h1>
      <p style={{ fontSize: 13, color: T.mutedText, margin: 0 }}>{subtitle}</p>
    </div>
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
    <div
      onClick={onClick}
      onMouseEnter={() => hoverable && setHov(true)}
      onMouseLeave={() => hoverable && setHov(false)}
      style={{
        background: T.cardBg,
        border: `1px solid ${hov ? T.cardHoverBorder : T.cardBorder}`,
        boxShadow: hov ? T.cardHoverGlow : T.cardShadow,
        borderRadius: 14,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        transition: 'border 0.2s, box-shadow 0.2s',
        cursor: onClick ? 'pointer' : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** Glass form panel */
export function FormPanel({ children, onSubmit }: { children: React.ReactNode; onSubmit: (e: React.FormEvent) => void }) {
  return (
    <form
      onSubmit={onSubmit}
      style={{
        background: T.formBg,
        border: `1px solid ${T.formBorder}`,
        boxShadow: T.formShadow,
        borderRadius: 16,
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        padding: '28px',
        marginBottom: 28,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
      }}
    >
      {children}
    </form>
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
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov && !disabled ? T.glowHoverBg : T.glowBg,
        boxShadow: disabled ? 'none' : T.glowShadow,
        border: 'none',
        borderRadius: 9,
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
    </button>
  );
}

/** Cancel / secondary button */
export function CancelButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  const [hov, setHov] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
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
    </button>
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
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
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
    </button>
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