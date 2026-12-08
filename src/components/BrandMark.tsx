import { useEffect, useRef, useState } from 'react';
import { Picture } from './Picture';

/**
 * The logo on a small burgundy plaque, so it reads clearly on the ivory sections. Each time it comes
 * into view it swings round into place; then it floats gently and a champagne glint crosses it.
 * `bare` drops the plaque for dark surfaces. The header and hero logo are not animated.
 */
export function BrandMark({ className = '', bare = false }: { className?: string; bare?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className={`brandmark ${bare ? 'brandmark--bare' : ''} ${seen ? 'is-in' : ''} ${className}`}>
      <span className="brandmark__face">
        <Picture name="kck-gourmet-catering-logo" alt="KCK Gourmet Catering" sizes="120px" />
      </span>
    </span>
  );
}
