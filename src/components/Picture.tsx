import manifest from '../content/images.json';

type Entry = { width: number; height: number; kind: string; widths: number[]; formats: string[] };
const images = manifest as Record<string, Entry>;

export type ImageName = keyof typeof manifest;

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  style?: React.CSSProperties;
};

/** Responsive <picture> with AVIF → WebP → JPEG/PNG and intrinsic size (no layout shift). */
export function Picture({ name, alt, sizes = '100vw', className, imgClassName, priority, style }: Props) {
  const m = images[name];
  if (!m) {
    if (import.meta.env.DEV) console.warn('Unknown image', name);
    return null;
  }
  const set = (ext: string) => m.widths.map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(', ');
  const fallback = m.formats.includes('jpg') ? 'jpg' : 'png';
  const largest = m.widths[m.widths.length - 1];

  return (
    <picture className={className}>
      {m.formats.includes('avif') && <source type="image/avif" srcSet={set('avif')} sizes={sizes} />}
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        className={imgClassName}
        src={`/images/${name}-${largest}.${fallback}`}
        srcSet={set(fallback)}
        sizes={sizes}
        width={m.width}
        height={m.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
        draggable={false}
        style={style}
      />
    </picture>
  );
}


export function imageMeta(name: string) {
  return images[name];
}
