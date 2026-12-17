import { sentences } from '../lib/text';

/** Copy with each sentence on its own line and names kept whole (see lib/text). */
export function Sentences({ text }: { text: string }) {
  return (
    <>
      {sentences(text).map((line) => (
        <span key={line} className={line.startsWith('§') ? 'sentence sentence--new' : 'sentence'}>
          {line.replace(/^§/, '')}
        </span>
      ))}
    </>
  );
}
