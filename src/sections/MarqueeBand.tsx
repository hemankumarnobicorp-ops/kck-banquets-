import { marquee } from '../content/content';
import { Marquee } from '../components/Marquee';

function Row({ words }: { words: { text: string; filled?: boolean }[] }) {
  return (
    <>
      {words.map((w) => (
        <span key={w.text} className="band__item">
          <span className={w.filled ? 'band__word band__word--filled' : 'band__word'}>{w.text}</span>
          <span className="band__star" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </>
  );
}

/** Two running lines: the cuisines we serve on top, the occasions we cater below. */
export function MarqueeBand() {
  return (
    <section className="band" data-theme="dark" aria-label="Cuisines we serve and occasions we cater">
      <div aria-hidden="true">
        <Marquee duration={34} direction={-1}>
          <Row words={marquee.rowA} />
        </Marquee>
        <Marquee duration={44} direction={1}>
          <Row words={marquee.rowB} />
        </Marquee>
      </div>
    </section>
  );
}
