import type { ReactNode } from 'react';
import { Picture } from './Picture';

/** Four-point gold star. Twinkles gently (disabled for reduced motion). */
export function Sparkle({ size = 18, className = '', still = false }: { size?: number; className?: string; still?: boolean }) {
  return (
    <svg
      className={`sparkle ${still ? '' : 'sparkle--twinkle'} ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 0C12.9 7.2 16.8 11.1 24 12C16.8 12.9 12.9 16.8 12 24C11.1 16.8 7.2 12.9 0 12C7.2 11.1 11.1 7.2 12 0Z" />
    </svg>
  );
}

/** Divider: hairline, sparkle, hairline. */
export function SparkleRule({ className = '' }: { className?: string }) {
  return (
    <div className={`sparkle-rule ${className}`} aria-hidden="true">
      <span />
      <Sparkle size={14} />
      <span />
    </div>
  );
}

/** Panel with a single quiet brass hairline border. */
export function Frame({ children, className = '', as: Tag = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'figure' | 'blockquote' | 'article' }) {
  return <Tag className={`frame ${className}`}>{children}</Tag>;
}

/** Image clipped to a temple arch / round arch / pill. Reveals with a clip wipe and parallaxes inside its mask. */
export function ArchImage({
  name,
  alt,
  shape = 'temple',
  sizes,
  className = '',
  reveal = true,
  parallax = true,
  priority,
}: {
  name: string;
  alt: string;
  shape?: 'temple' | 'arch' | 'pill';
  sizes?: string;
  className?: string;
  reveal?: boolean;
  parallax?: boolean;
  priority?: boolean;
}) {
  return (
    <div className={`arch arch--${shape} ${className}`} data-reveal={reveal ? 'clip' : undefined}>
      <div className="arch__inner" data-parallax={parallax ? '' : undefined}>
        <Picture name={name} alt={alt} sizes={sizes} priority={priority} />
      </div>
    </div>
  );
}

/** Line-art kolam motif that draws itself as it scrolls into view. */
export function KolamDivider({ className = '' }: { className?: string }) {
  const dots = [
    [100, 30],
    [140, 30],
    [180, 30],
    [120, 12],
    [160, 12],
    [120, 48],
    [160, 48],
  ];
  return (
    <div className={`kolam ${className}`} aria-hidden="true" data-kolam>
      <svg viewBox="0 0 280 60" preserveAspectRatio="xMidYMid meet" focusable="false">
        <path pathLength={1} d="M0 30H78" />
        <path pathLength={1} d="M202 30H280" />
        <path
          pathLength={1}
          d="M80 30C80 18 90 10 100 10s20 8 20 20 8 20 20 20 20-8 20-20 8-20 20-20 20 8 20 20-10 20-20 20-20-8-20-20-8-20-20-20-20 8-20 20-8 20-20 20-20-8-20-20Z"
        />
        <path pathLength={1} d="M140 4l8 8-8 8-8-8zM140 40l8 8-8 8-8-8z" />
        {dots.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.8" />
        ))}
      </svg>
    </div>
  );
}

