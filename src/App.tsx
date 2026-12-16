import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Header } from './components/Header';
import { LogoIntro } from './components/LogoIntro';
import { ScrollProgress } from './components/ScrollProgress';
import { FloatingActions, QuickEnquiry } from './components/QuickEnquiry';
import { EnquiryContext } from './components/EnquiryContext';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Chef } from './sections/Chef';
import { MarqueeBand } from './sections/MarqueeBand';
import { Cuisines } from './sections/Flavours';
import { Events } from './sections/Events';
import { Approach } from './sections/Approach';
import { Awards } from './sections/Awards';
import { Gallery } from './sections/Gallery';
import { Faq } from './sections/Faq';
import { Enquire } from './sections/Enquire';
import { Footer } from './sections/Footer';
import { MQ, ScrollTrigger, SplitText, destroyLenis, gsap, initLenis } from './lib/motion';

// Section backgrounds the page fades between; keep in step with tokens.css.
const THEME_BG = { dark: '#5a1424', light: '#ece1ce', linen: '#e2d3ba', mist: '#e8d9cb' } as const;
type Tone = keyof typeof THEME_BG;

/**
 * Page-wide scroll choreography driven by data attributes:
 *  data-reveal="lines"   SplitText line masks rise from yPercent 110
 *  data-reveal="para"    paragraph lines fade + rise 20px
 *  data-reveal="fade"    simple fade + rise
 *  data-reveal="clip"    clip-path wipe up + inner image scale 1.2 → 1
 *  data-reveal="stagger" direct children fade in one after another
 *  data-parallax         image drifts inside its mask (~0.88× scroll speed)
 *  [data-kolam]          SVG strokes draw on scroll
 *  section[data-theme]   page background eases between ivory, parchment, rosé and burgundy (data-tone)
 * Reduced motion: opacity fades only; no masks, parallax, pinning or marquees.
 */
function useScrollChoreography(main: React.RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const scope = main.current;
    if (!scope) return;
    const mm = gsap.matchMedia();
    const q = <T extends Element = HTMLElement>(sel: string) => [...document.querySelectorAll<T & Element>(sel)];

    mm.add(MQ.motion, () => {
      document.documentElement.classList.add('motion-ok');
      const splits: SplitText[] = [];

      // Splitting text into lines measures layout, so do it lazily: each block is split only when it
      // comes within a screen of view, not all at once on page load. Until then it stays hidden.
      const lazySplit = (el: HTMLElement, vars: SplitText.Vars, animate: (lines: Element[]) => gsap.core.Tween) => {
        gsap.set(el, { autoAlpha: 0 });
        ScrollTrigger.create({
          trigger: el,
          start: 'top bottom+=100%',
          once: true,
          onEnter: () => {
            splits.push(
              SplitText.create(el, {
                ...vars,
                aria: 'none', // whole lines read fine as they are; aria-label on a <p> is not allowed
                autoSplit: true,
                onSplit: (self) => {
                  gsap.set(el, { autoAlpha: 1 });
                  return animate(self.lines); // returned, so a re-split on resize reverts it first
                },
              }),
            );
          },
        });
      };

      q('[data-reveal="lines"]').forEach((el) => {
        if (el.closest('.hero')) return;
        lazySplit(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' }, (lines) =>
          gsap.from(lines, {
            yPercent: 110,
            duration: 1.15,
            stagger: 0.08,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          }),
        );
      });

      q('[data-reveal="para"]').forEach((el) => {
        // Copy already set one sentence per line: animate the sentences as they are, so the
        // browser's balanced line breaks and kept-together names survive (SplitText would redo them).
        const sentenceEls = el.querySelectorAll('.sentence');
        if (sentenceEls.length) {
          gsap.from(sentenceEls, {
            autoAlpha: 0,
            y: 20,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          });
          return;
        }
        lazySplit(el, { type: 'lines' }, (lines) =>
          gsap.from(lines, {
            autoAlpha: 0,
            y: 20,
            duration: 0.9,
            stagger: 0.06,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }),
        );
      });

      q('[data-reveal="fade"]').forEach((el) => {
        if (el.closest('.hero')) return;
        gsap.from(el, { autoAlpha: 0, y: 20, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });

      q('[data-reveal="stagger"]').forEach((el) => {
        gsap.from(el.children, {
          autoAlpha: 0,
          y: 28,
          scale: 0.98,
          duration: 1,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform,translate,rotate,scale,opacity,visibility',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });

      q('[data-reveal="clip"]').forEach((el) => {
        const img = el.querySelector('img');
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
        tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.out' });
        if (img) tl.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.6, ease: 'expo.out' }, 0);
      });

      q('[data-parallax]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -6 },
          { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
        );
      });

      q('[data-kolam]').forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll('path'),
          { strokeDashoffset: 1, strokeDasharray: 1 },
          { strokeDashoffset: 0, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 55%', scrub: true } },
        );
      });

      // Bronze frames draw their rails in as they enter.
      q('.frame').forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: 'top 82%', once: true, onEnter: () => el.classList.add('is-drawn') });
      });
      // Brass rules extend from each section label.
      q('main .eyebrow').forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => el.classList.add('is-in') });
      });

      // Background colour eases between sections.
      q<HTMLElement>('main [data-theme], footer[data-theme]').forEach((sec) => {
        const color = THEME_BG[((sec.dataset.tone ?? sec.dataset.theme) as Tone) ?? 'light'];
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => {
            if (self.isActive) gsap.to(document.documentElement, { '--page-bg': color, duration: 0.7, ease: 'power2.out', overwrite: 'auto' });
          },
        });
      });

      return () => {
        splits.forEach((s) => s.revert());
        document.documentElement.classList.remove('motion-ok');
      };
    });

    mm.add(MQ.reduce, () => {
      q('[data-reveal="fade"], [data-reveal="lines"], [data-reveal="para"], [data-reveal="stagger"]').forEach((el) => {
        if (el.closest('.hero')) return;
        gsap.from(el, { autoAlpha: 0, duration: 0.6, ease: 'none', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
      });
    });

    // Re-measure once fonts and late images settle.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      window.removeEventListener('load', onLoad);
      mm.revert();
    };
  }, [main]);
}

export default function App() {
  const [quick, setQuick] = useState<{ open: boolean; preset?: string }>({ open: false });
  const main = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    initLenis();
    return () => destroyLenis();
  }, []);

  useScrollChoreography(main);

  // Sections off screen pause their looping CSS animations, so the browser only animates what you can see.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.toggleAttribute('data-off', !e.isIntersecting)),
      { rootMargin: '100px 0px' },
    );
    document.querySelectorAll('main > section, main > div, footer').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Honour a hash on first load (e.g. /#gallery) after layout settles.
  useEffect(() => {
    if (!location.hash) return;
    const el = document.querySelector(location.hash);
    if (el) setTimeout(() => el.scrollIntoView(), 50);
  }, []);

  const openEnquiry = useCallback((preset?: string) => setQuick({ open: true, preset }), []);
  const closeEnquiry = useCallback(() => setQuick((q) => ({ ...q, open: false })), []);
  const ctx = useMemo(() => ({ openEnquiry }), [openEnquiry]);

  return (
    <EnquiryContext.Provider value={ctx}>
      <LogoIntro />
      <ScrollProgress />
      <Header />
      <main id="main" ref={main} tabIndex={-1}>
        <Hero />
        <About />
        <Chef />
        <MarqueeBand />
        <Events />
        <Cuisines />
        <Approach />
        <Awards />
        <Gallery />
        <Faq />
        <Enquire />
      </main>
      <Footer />
      <FloatingActions onEnquire={() => openEnquiry()} />
      <QuickEnquiry open={quick.open} preset={quick.preset} onClose={closeEnquiry} />
    </EnquiryContext.Provider>
  );
}
