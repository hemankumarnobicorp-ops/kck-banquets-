import { Picture } from './Picture';

/** The logo on a small burgundy plaque, so it reads clearly on the ivory sections. */
export function BrandMark({ className = '' }: { className?: string }) {
  return (
    <span className={`brandmark ${className}`}>
      <Picture name="kck-gourmet-catering-logo" alt="KCK Gourmet Catering" sizes="60px" />
    </span>
  );
}
