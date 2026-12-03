import { useEffect } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { gallery } from '../content/content';
import { lockScroll, prefersReducedMotion } from '../lib/motion';
import { imageMeta } from './Picture';

const slides = gallery.images.map((g) => {
  const m = imageMeta(g.image);
  return {
    src: `/images/${g.image}-${m.widths[m.widths.length - 1]}.jpg`,
    alt: g.alt,
    width: m.width,
    height: m.height,
    srcSet: m.widths.map((w) => ({
      src: `/images/${g.image}-${w}.webp`,
      width: w,
      height: Math.round((m.height / m.width) * w),
    })),
  };
});

/** Full-screen lightbox with swipe, keyboard (←/→/Esc) and focus handling from YARL. Loaded on demand. */
export default function GalleryLightbox({ index, onClose }: { index: number; onClose: () => void }) {
  useEffect(() => {
    lockScroll(true);
    return () => lockScroll(false);
  }, []);

  const reduced = prefersReducedMotion();
  return (
    <Lightbox
      open
      index={index}
      close={onClose}
      slides={slides}
      animation={reduced ? { fade: 0, swipe: 0 } : { fade: 400, swipe: 450 }}
      controller={{ closeOnBackdropClick: true }}
      labels={{ Previous: 'Previous photo', Next: 'Next photo', Close: 'Close gallery' }}
      styles={{ container: { backgroundColor: 'rgb(var(--rgb-wine-deep) / 0.96)' } }}
      className="kck-lightbox"
    />
  );
}
