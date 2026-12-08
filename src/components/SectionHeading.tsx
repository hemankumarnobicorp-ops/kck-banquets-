import { Sparkle } from './Ornaments';
import { BrandMark } from './BrandMark';

type Props = {
  eyebrow?: string;
  title: string;
  /** Script word(s) set on a new line in gold, e.g. "moments we've hosted". */
  accent?: string;
  align?: 'left' | 'center';
  id?: string;
  className?: string;
  as?: 'h2' | 'h3';
};

export function SectionHeading({ eyebrow, title, accent, align = 'center', id, className = '', as: Tag = 'h2' }: Props) {
  return (
    <div className={`section-heading section-heading--${align} ${className}`}>
      {eyebrow && <BrandMark />}
      {eyebrow && (
        <p className="eyebrow" data-reveal="fade">
          <Sparkle size={12} still />
          <span>{eyebrow}</span>
        </p>
      )}
      <Tag id={id} className="display-2" data-reveal="lines">
        {title}
        {accent && (
          <>
            {' '}
            <span className="script-accent">{accent}</span>
          </>
        )}
      </Tag>
    </div>
  );
}
