import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Pause, Play } from 'lucide-react';
import { awards, hero } from '../content/content';
import { useGsap } from '../lib/hooks';
import { MQ, SplitText, gsap, prefersReducedMotion, scrollToHash } from '../lib/motion';
import { MagneticButton } from '../components/MagneticButton';
import { Marquee } from '../components/Marquee';
import { Picture } from '../components/Picture';

const VIDEO_SRC = '/video/kck-hero.mp4';

/** Visitors who asked for less motion or less data keep the still photo until they press play. */
function shouldAutoplay() {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return !prefersReducedMotion() && !saveData;
}

/** Runs `fn` once the page has fully loaded and the browser is idle, so the video never competes with first paint. */
function whenPageIdle(fn: () => void) {
  let cancelled = false;
  const run = () => {
    if (cancelled) return;
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (ric) ric(() => !cancelled && fn(), { timeout: 2000 });
    else setTimeout(() => !cancelled && fn(), 300);
  };
  if (document.readyState === 'complete') run();
  else window.addEventListener('load', run, { once: true });
  return () => {
    cancelled = true;
    window.removeEventListener('load', run);
  };
}

/**
 * Hero background: the hall photo paints instantly; the silent film loads only once the page is
 * idle, then fades in over it. It plays slowed under the green wash, pauses while the hero is off
 * screen, and has a visible pause button (WCAG 2.2.2).
 */
function HeroVideo({ hero: heroEl }: { hero: React.RefObject<HTMLElement | null> }) {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [autoplay] = useState(shouldAutoplay);
  const wantsPlay = useRef(autoplay);
  const inView = useRef(true);

  useEffect(() => (autoplay ? whenPageIdle(() => setSrc(VIDEO_SRC)) : undefined), [autoplay]);

  const sync = () => {
    const v = video.current;
    if (!v || !src) return;
    if (wantsPlay.current && inView.current) v.play().catch(() => setPlaying(false));
    else v.pause();
  };

  useEffect(() => {
    const v = video.current;
    const section = heroEl.current;
    if (!v || !section) return;
    v.muted = true;
    v.defaultPlaybackRate = v.playbackRate = 0.8;
    const io = new IntersectionObserver(([e]) => {
      inView.current = e.isIntersecting;
      sync();
    });
    io.observe(section);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [heroEl, src]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (!src) {
      wantsPlay.current = true;
      setSrc(VIDEO_SRC);
      return;
    }
    wantsPlay.current = v.paused;
    if (v.paused) v.play().catch(() => setPlaying(false));
    else v.pause();
  };

  return (
    <>
      <div className="hero__media">
        <Picture
          name="banquet-hero"
          alt=""
          sizes="100vw"
          priority
          className="hero__poster"
        />
        <video
          ref={video}
          className={`hero__video ${loaded ? 'is-loaded' : ''}`}
          src={src ?? undefined}
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          onLoadedData={() => {
            setLoaded(true);
            sync();
          }}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
      </div>
      <div className="hero__shade" aria-hidden="true" />
      <button type="button" className="hero__video-toggle" onClick={toggle} aria-label={playing ? 'Pause background video' : 'Play background video'}>
        {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
      </button>
    </>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGsap(
    root,
    (mm, el) => {
      // Entrance: the headline rises line by line as soon as the page opens.
      mm.add(MQ.motion, () => {
        const media = el.querySelector('.hero__media');
        const intro = el.querySelector('.hero__intro');
        const actions = el.querySelectorAll('.hero__actions > *, .hero__scroll, .hero__strip, .hero__video-toggle');
        const split = SplitText.create(el.querySelectorAll('.hero__title-line'), { type: 'lines', mask: 'lines', linesClass: 'split-line' });

        gsap.set(media, { scale: 1.15 });
        gsap.set(split.lines, { yPercent: 110 });
        gsap.set([intro, ...actions], { autoAlpha: 0, y: 24 });

        const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
        tl.to(media, { scale: 1, duration: 3.2, ease: 'power2.out' }, 0)
          .to(intro, { autoAlpha: 1, y: 0, duration: 1.1 }, 0.25)
          .to(split.lines, { yPercent: 0, duration: 1.3, stagger: 0.09 }, 0.35)
          .to(actions, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.95);

        // Image drifts slower than the page as you leave the hero.
        gsap.to(el.querySelector('.hero__media'), {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
        });
        // Headline drifts up and dissolves as the page moves on, for a sense of depth.
        gsap.fromTo(
          el.querySelector('.hero__content'),
          { y: 0, autoAlpha: 1 },
          {
            y: -70,
            autoAlpha: 0,
            ease: 'none',
            immediateRender: false,
            scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
          },
        );
        return () => split.revert();
      });
    },
    [],
  );

  return (
    <section ref={root} className="hero" id="top" data-theme="dark" aria-labelledby="hero-title">
      <HeroVideo hero={root} />

      <div className="hero__content container">
        <p className="hero__intro">{hero.intro}</p>
        <h1 id="hero-title" className="hero__title">
          <span className="hero__title-line hero__title-lead">
            {hero.headline.lead} <span className="script-accent">{hero.headline.accent}</span>
          </span>
          <span className="hero__title-line hero__title-tail">{hero.headline.tail}</span>
        </h1>
        <div className="hero__actions">
          <MagneticButton href={hero.primaryCta.href}>{hero.primaryCta.label}</MagneticButton>
          <MagneticButton href={hero.secondaryCta.href} variant="link" icon={<ArrowDown size={16} aria-hidden="true" />}>
            {hero.secondaryCta.label}
          </MagneticButton>
        </div>
      </div>

      <a
        className="hero__scroll"
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          scrollToHash('#about');
        }}
      >
        <span>Scroll</span>
        <i aria-hidden="true" />
      </a>

      <div className="hero__strip">
        <Marquee duration={38} velocity={false} label="Awards and press recognition">
          {awards.recognitions.map((r) => (
            <span className="logo-chip" key={r.logo} title={r.name}>
              <span className="logo-mask" style={{ '--mask': `url(/images/${r.logo}-360.png)` } as React.CSSProperties} role="img" aria-label={r.name} />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
