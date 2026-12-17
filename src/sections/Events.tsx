import { useState } from 'react';
import { Sentences } from '../components/Sentences';
import { events, serviceGroups } from '../content/content';
import { useEnquiry } from '../components/EnquiryContext';
import { Picture } from '../components/Picture';
import { SectionHeading } from '../components/SectionHeading';

const norm = (s: string) => s.toLowerCase().replace(/[^a-z]/g, '');

/** Map a card tag to the enquiry select value ("Group::Option"). */
function serviceValue(group: string, tag: string) {
  const g = serviceGroups.find((x) => x.group === group);
  const option = g?.options.find((o) => norm(o) === norm(tag)) ?? tag;
  return `${group}::${option}`;
}

/**
 * Desktop: three tall arch-topped cards; hovering or focusing one widens it and staggers its tags in.
 * Mobile: a swipeable snap carousel with tags always visible.
 */
/** Occasions a folded (narrow) desktop card shows before "+N more". */
const PREVIEW = 3;
/** Occasions a card shows on phones and tablets before "Show more". */
const MOBILE_PREVIEW = 4;

export function Events() {
  const { openEnquiry } = useEnquiry();
  const [open, setOpen] = useState<Record<string, boolean>>({});

  return (
    <section className="section events" id="events" data-theme="light" data-tone="linen" aria-labelledby="events-title">
      <div className="container">
        <SectionHeading title={events.heading} id="events-title" className="events__heading" />
        <p className="events__intro" data-reveal="para">
          <Sentences text={events.intro} />
        </p>
      </div>
      <ul className="events__grid" data-reveal="stagger">
        {events.cards.map((card) => (
          <li className="event-card" key={card.title}>
            <div className="event-card__media">
              <Picture name={card.image} alt={card.alt} sizes="(min-width: 1024px) 50vw, 85vw" />
            </div>
            <div className="event-card__shade" aria-hidden="true" />
            <div className="event-card__body">
              <span className="event-card__emblem" aria-hidden="true">
                <Picture name={card.icon} alt="" sizes="56px" />
              </span>
              <h3 className="event-card__title">{card.title}</h3>
              <ul
                className={`event-card__tags ${open[card.title] ? 'is-open' : ''}`}
                aria-label={`${card.title} occasions`}
                id={`tags-${norm(card.title)}`}
              >
                {card.tags.map((t, j) => (
                  <li key={t} className={j >= MOBILE_PREVIEW ? 'event-card__extra' : undefined} style={{ '--j': j } as React.CSSProperties}>
                    <button
                      type="button"
                      className="tag"
                      onClick={() => openEnquiry(serviceValue(card.title, t))}
                      aria-label={`Enquire about ${t}`}
                    >
                      {t}
                    </button>
                  </li>
                ))}
                {card.tags.length > PREVIEW && (
                  <li className="event-card__more" aria-hidden="true">
                    +{card.tags.length - PREVIEW} more
                  </li>
                )}
              </ul>
              {card.tags.length > MOBILE_PREVIEW && (
                <button
                  type="button"
                  className="event-card__toggle"
                  aria-expanded={!!open[card.title]}
                  aria-controls={`tags-${norm(card.title)}`}
                  onClick={() => setOpen((o) => ({ ...o, [card.title]: !o[card.title] }))}
                >
                  {open[card.title] ? 'Show less' : `Show all ${card.tags.length}`}
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
