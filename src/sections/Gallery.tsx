import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { gallery } from '../content/content';
import manifest from '../content/images.json';
import { SectionHeading } from '../components/SectionHeading';
import { prefersReducedMotion } from '../lib/motion';

const GalleryLightbox = lazy(() => import('../components/GalleryLightbox'));

/*
 * The gallery as an endless wall of photo tiles: drag (or swipe sideways) to move around it, flick
 * to throw it, hold to step back. Tiles bend away at the sides like the inside of a curved wall and
 * the wall drifts slowly on its own. Only the tiles on screen exist; they are recycled as the wall
 * moves, and everything is drawn with transforms in one animation frame loop that stops off screen.
 * On touch screens vertical swipes still scroll the page; only sideways swipes move the wall.
 */
type Entry = { widths: number[] };
const photos = gallery.images;
const N = photos.length;
const files = manifest as Record<string, Entry>;
const srcFor = (name: string) => {
  const w = files[name]?.widths ?? [];
  const pick = w.find((x) => x >= 480) ?? w[w.length - 1];
  return `/images/${name}-${pick}.webp`;
};

const ARC = (28 * 0.6 * Math.PI) / 180; // widest bend at the edges, in radians
const DRIFT = 14; // px per second of idle drift
const FRICTION = 0.92; // per 60fps frame, for throws
const mod = (a: number, n: number) => ((a % n) + n) % n;
const baseSize = (w: number) => (w < 600 ? 190 : w < 1024 ? 210 : 240);

export function Gallery() {
  const [lightbox, setLightbox] = useState(-1);
  const stageRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const [dragged, setDragged] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const plane = planeRef.current;
    if (!stage || !plane) return;
    const reduce = prefersReducedMotion();
    // Phones and tablets: a flat wall (no curve or tilt), no idle drift, and tiles redrawn only when the
    // wall actually moves. This keeps scrolling past the gallery smooth on slower devices.
    const lite = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;

    let W = 0;
    let H = 0;
    let base = 200;
    let size = 200;
    let sizeGoal = 200;
    const off = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };
    const par = { x: 0, y: 0 };
    const parGoal = { x: 0, y: 0 };
    let tiles: { el: HTMLDivElement; img: HTMLImageElement; title: HTMLSpanElement; tag: HTMLSpanElement; idx: number }[] = [];
    let cols = 0;
    let rows = 0;

    const build = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      const nb = baseSize(W);
      if (nb !== base) {
        // keep the same spot in the middle when the tile size changes
        off.x = W / 2 - ((W / 2 - off.x) / size) * nb;
        off.y = H / 2 - ((H / 2 - off.y) / size) * nb;
        base = size = sizeGoal = nb;
      }
      const c = Math.ceil(W / (base * 0.8)) + 3;
      const r = Math.ceil(H / (base * 0.8)) + 3;
      if (c === cols && r === rows) return;
      cols = c;
      rows = r;
      plane.textContent = '';
      tiles = [];
      for (let i = 0; i < cols * rows; i++) {
        const el = document.createElement('div');
        el.className = 'gtile';
        const img = document.createElement('img');
        img.alt = '';
        img.decoding = 'async';
        img.draggable = false;
        const cap = document.createElement('span');
        cap.className = 'gtile__cap';
        const title = document.createElement('span');
        const tag = document.createElement('span');
        tag.className = 'gtile__tag';
        cap.append(title, tag);
        el.append(img, cap);
        plane.append(el);
        tiles.push({ el, img, title, tag, idx: -1 });
      }
    };

    let lastSize = -1;
    let drawn = { ox: NaN, oy: NaN, s: NaN };
    const draw = () => {
      const s = size;
      const ox = off.x + par.x;
      const oy = off.y + par.y;
      if (Math.abs(ox - drawn.ox) < 0.05 && Math.abs(oy - drawn.oy) < 0.05 && s === drawn.s) return; // nothing moved
      drawn = { ox, oy, s };
      const sx = Math.floor(-ox / s) - 1;
      const sy = Math.floor(-oy / s) - 1;
      const R = W / (2 * Math.sin(ARC));
      const sizeChanged = s !== lastSize;
      lastSize = s;
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const t = tiles[j * cols + i];
          const gx = sx + i;
          const gy = sy + j;
          const idx = mod(gx + gy * 5, N); // step 5 per row spreads repeats of the same photo furthest apart
          if (idx !== t.idx) {
            t.idx = idx;
            const p = photos[idx];
            t.img.src = srcFor(p.image);
            t.title.textContent = p.title;
            t.tag.textContent = p.tag;
            t.el.dataset.idx = String(idx);
          }
          const left = gx * s + ox;
          const top = gy * s + oy;
          if (lite) {
            t.el.style.transform = `translate3d(${left.toFixed(1)}px,${top.toFixed(1)}px,0)`;
            if (sizeChanged) {
              t.el.style.width = `${s}px`;
              t.el.style.height = `${s}px`;
            }
            continue;
          }
          const dx = Math.max(-1.2, Math.min(1.2, (left + s / 2 - W / 2) / (W / 2)));
          const a = dx * ARC;
          const z = R * (1 - Math.cos(a));
          const edge = Math.min(1, Math.abs(dx));
          const scale = 1 - 0.25 * edge * edge;
          t.el.style.transform = `translate3d(${left.toFixed(1)}px,${top.toFixed(1)}px,${z.toFixed(1)}px) rotateY(${((-a * 180) / Math.PI).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          t.el.style.opacity = (1 - 0.24 * edge).toFixed(3);
          if (sizeChanged) {
            t.el.style.width = `${s}px`;
            t.el.style.height = `${s}px`;
          }
        }
      }
    };

    // ---- pointer: drag, throw, hold to step back, tap to open ----
    let pressing = false;
    let dragging = false;
    let touch = false;
    let start = { x: 0, y: 0, ox: 0, oy: 0 };
    let last = { x: 0, y: 0, t: 0 };
    let holdTimer = 0;

    const zoomTo = (goal: number) => (sizeGoal = goal);
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      pressing = true;
      dragging = false;
      touch = e.pointerType === 'touch';
      vel.x = vel.y = 0;
      start = { x: e.clientX, y: e.clientY, ox: off.x, oy: off.y };
      last = { x: e.clientX, y: e.clientY, t: performance.now() };
      window.clearTimeout(holdTimer);
      holdTimer = window.setTimeout(() => pressing && !dragging && zoomTo(base * 0.8), 160);
    };
    const move = (e: PointerEvent) => {
      if (!pressing) {
        if (e.pointerType === 'mouse') {
          const r = stage.getBoundingClientRect();
          parGoal.x = -(e.clientX - r.left - W / 2) * 0.05;
          parGoal.y = -(e.clientY - r.top - H / 2) * 0.05;
        }
        return;
      }
      const dx = e.clientX - start.x;
      const dy = touch ? 0 : e.clientY - start.y;
      if (!dragging && Math.hypot(dx, dy) > 5) {
        dragging = true;
        stage.setPointerCapture(e.pointerId);
        stage.classList.add('is-dragging');
        zoomTo(base * 0.88);
        setDragged(true);
      }
      if (!dragging) return;
      off.x = start.ox + dx;
      off.y = start.oy + dy;
      const now = performance.now();
      const dt = Math.max(1, now - last.t) / 1000;
      vel.x = (e.clientX - last.x) / dt;
      vel.y = touch ? 0 : (e.clientY - last.y) / dt;
      last = { x: e.clientX, y: e.clientY, t: now };
    };
    const up = (e: PointerEvent) => {
      if (!pressing) return;
      pressing = false;
      window.clearTimeout(holdTimer);
      zoomTo(base);
      stage.classList.remove('is-dragging');
      if (dragging) {
        const speed = Math.hypot(vel.x, vel.y);
        if (performance.now() - last.t > 80 || speed < 80 || reduce) vel.x = vel.y = 0;
        else if (speed > 2500) {
          vel.x *= 2500 / speed;
          vel.y *= 2500 / speed;
        }
      } else if (e.type === 'pointerup') {
        // elementsFromPoint, not elementFromPoint: with 3D tiles the latter reports the flat plane behind them.
        const hit = document.elementsFromPoint(e.clientX, e.clientY).find((el) => el.classList.contains('gtile')) as HTMLElement | undefined;
        if (hit?.dataset.idx) setLightbox(Number(hit.dataset.idx));
      }
      dragging = false;
    };
    const leave = () => {
      parGoal.x = parGoal.y = 0;
    };

    // ---- keyboard: arrows move the wall, Enter opens the photo in the middle ----
    const key = (e: KeyboardEvent) => {
      const step = reduce ? size : 700;
      const k = e.key;
      if (k === 'ArrowLeft') reduce ? (off.x += step) : (vel.x = step);
      else if (k === 'ArrowRight') reduce ? (off.x -= step) : (vel.x = -step);
      else if (k === 'ArrowUp') reduce ? (off.y += step) : (vel.y = step);
      else if (k === 'ArrowDown') reduce ? (off.y -= step) : (vel.y = -step);
      else if (k === 'Enter' || k === ' ') {
        const gx = Math.floor((W / 2 - off.x - par.x) / size);
        const gy = Math.floor((H / 2 - off.y - par.y) / size);
        setLightbox(mod(gx + gy * 5, N));
      } else return;
      e.preventDefault();
    };

    stage.addEventListener('pointerdown', down);
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', up);
    stage.addEventListener('pointerleave', leave);
    stage.addEventListener('keydown', key);

    // ---- frame loop, only while the wall is on screen ----
    let raf = 0;
    let prev = 0;
    const frame = (t: number) => {
      const dt = prev ? Math.min(0.05, (t - prev) / 1000) : 0.016;
      prev = t;
      if (!dragging) {
        const f = Math.pow(FRICTION, dt * 60);
        off.x += vel.x * dt;
        off.y += vel.y * dt;
        vel.x *= f;
        vel.y *= f;
        if (Math.abs(vel.x) < 4) vel.x = 0;
        if (Math.abs(vel.y) < 4) vel.y = 0;
        if (!reduce && !lite && !pressing && !vel.x && !vel.y) off.x -= DRIFT * dt;
      }
      if (!reduce && !lite) {
        par.x += (parGoal.x - par.x) * 0.12;
        par.y += (parGoal.y - par.y) * 0.12;
      }
      if (size !== sizeGoal) {
        const next = Math.abs(sizeGoal - size) < 0.2 ? sizeGoal : size + (sizeGoal - size) * 0.15;
        off.x = W / 2 - ((W / 2 - off.x) / size) * next;
        off.y = H / 2 - ((H / 2 - off.y) / size) * next;
        size = next;
      }
      draw();
      raf = requestAnimationFrame(frame);
    };
    const play = () => {
      if (!raf) {
        prev = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    const pause = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    build();
    off.x = W / 2 - base * 1.5; // start with a photo near the middle
    off.y = H / 2 - base * 0.5;
    draw();
    const ro = new ResizeObserver(() => {
      build();
      lastSize = -1;
      drawn = { ox: NaN, oy: NaN, s: NaN }; // force a full redraw after a resize
      draw();
    });
    ro.observe(stage);
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : pause()), { rootMargin: '100px 0px' });
    io.observe(stage);

    return () => {
      pause();
      ro.disconnect();
      io.disconnect();
      window.clearTimeout(holdTimer);
      stage.removeEventListener('pointerdown', down);
      stage.removeEventListener('pointermove', move);
      stage.removeEventListener('pointerup', up);
      stage.removeEventListener('pointercancel', up);
      stage.removeEventListener('pointerleave', leave);
      stage.removeEventListener('keydown', key);
    };
  }, []);

  return (
    <section className="section gallery-wall" id="gallery" data-theme="light" data-tone="mist" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHeading title={gallery.heading} accent={gallery.accent} id="gallery-title" />
      </div>

      <div
        ref={stageRef}
        className="gallery-wall__stage"
        tabIndex={0}
        role="region"
        aria-roledescription="photo wall"
        aria-label="Gallery photos. Use the arrow keys to move around and Enter to open the photo in the middle."
      >
        <div ref={planeRef} className="gallery-wall__plane" aria-hidden="true" />
        <div className="gallery-wall__vignette" aria-hidden="true" />
        <p className={`gallery-wall__hint ${dragged ? 'is-hidden' : ''}`} aria-hidden="true">
          Drag to explore, tap a photo to open it
        </p>
      </div>

      {/* The same photos as a plain list, for screen readers and keyboard users. */}
      <ul className="visually-hidden">
        {photos.map((p, i) => (
          <li key={p.image}>
            <button type="button" onClick={() => setLightbox(i)}>
              Open photo {i + 1} of {N}: {p.alt}
            </button>
          </li>
        ))}
      </ul>

      {lightbox >= 0 && (
        <Suspense fallback={null}>
          <GalleryLightbox index={lightbox} onClose={() => setLightbox(-1)} />
        </Suspense>
      )}
    </section>
  );
}
