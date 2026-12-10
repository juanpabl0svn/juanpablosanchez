// Page choreography: the hero intro, the red thread drawn on scroll, and the knots.
// One orchestrated moment (the intro) plus one continuous gesture (the thread); everything else stays still.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

const main = document.querySelector<HTMLElement>('main');
const svg = document.querySelector<SVGSVGElement>('[data-thread]');
const path = document.querySelector<SVGPathElement>('[data-thread-path]');

/** Builds the thread through every knot: a lazy wave between knots and a small loop at each one. */
function buildThread(): number {
  if (!main || !svg || !path) return 0;
  const box = main.getBoundingClientRect();
  const knots = Array.from(document.querySelectorAll<HTMLElement>('[data-knot]')).map((el) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
  });
  if (knots.length < 2) return 0;
  const amp = window.innerWidth < 768 ? 12 : 26;
  const loop = window.innerWidth < 768 ? 9 : 12;
  let d = `M ${knots[0].x} ${knots[0].y - 40}`;
  d += ` L ${knots[0].x} ${knots[0].y}`;
  for (let i = 1; i < knots.length; i++) {
    const a = knots[i - 1];
    const b = knots[i];
    const gap = b.y - a.y;
    const side = i % 2 === 0 ? 1 : -1;
    // leave the previous knot, swing out into the margin, come back to the next knot
    const top = b.y - loop;
    d += ` C ${a.x + amp * side} ${a.y + gap * 0.3}, ${b.x - amp * side} ${top - gap * 0.3}, ${b.x} ${top}`;
    // the knot itself: a loop around the dot, then the thread carries on through it
    const sweep = side > 0 ? 1 : 0;
    d += ` a ${loop} ${loop} 0 1 ${sweep} 0 ${loop * 2} a ${loop} ${loop} 0 1 ${sweep} 0 ${-loop * 2}`;
  }
  path.setAttribute('d', d);
  return knots.length;
}

const mm = gsap.matchMedia();

mm.add(
  { motion: '(prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)' },
  (ctx) => {
    const { motion } = ctx.conditions as { motion: boolean; reduce: boolean };

    // 1. Hero intro: the two headline lines write in, then the rest settles.
    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    if (motion) {
      const lines = SplitText.create('[data-split]', { type: 'lines', mask: 'lines' });
      // room for descenders (the "g" in "sigo") inside each line mask
      gsap.set(lines.masks, { paddingBottom: '0.16em', marginBottom: '-0.16em' });
      intro.eventCallback('onComplete', () => lines.revert());
      intro
        .from('[data-hero-in]:first-child', { autoAlpha: 0, y: 12, duration: 0.6 })
        .from(lines.lines, { yPercent: 110, duration: 1, stagger: 0.12 }, '-=0.2')
        .from('[data-hero-photo]', { clipPath: 'inset(100% 0% 0% 0% round 2.25rem)', duration: 1.2, ease: 'power4.inOut' }, '-=0.9')
        .from('[data-hero-in]:not(:first-child)', { autoAlpha: 0, y: 14, duration: 0.7, stagger: 0.1 }, '-=0.7');
    }

    // 2. The thread, drawn as the reader scrolls.
    if (path && buildThread() > 1) {
      if (motion) {
        gsap.fromTo(
          path,
          { drawSVG: '0% 0%' },
          {
            drawSVG: '0% 100%',
            ease: 'none',
            scrollTrigger: {
              trigger: main,
              start: 'top 40%',
              end: 'bottom 85%',
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          },
        );
      } else {
        gsap.set(path, { drawSVG: '0% 100%' });
      }
    }

    // 3. Knots tie as the thread reaches them, and each chapter title inks in with its knot.
    document.querySelectorAll<HTMLElement>('[data-knot]').forEach((knot) => {
      if (!motion) return;
      const title = knot.parentElement?.querySelector('h2');
      const tl = gsap.timeline({
        scrollTrigger: { trigger: knot, start: 'top 62%', toggleActions: 'play none none reverse' },
      });
      tl.from(knot, { scale: 0, duration: 0.45, ease: 'back.out(3)' });
      if (title) tl.from(title, { clipPath: 'inset(0% 100% 0% 0%)', duration: 0.9, ease: 'power3.inOut' }, '<0.05');
    });

    return () => {
      /* matchMedia reverts everything created above */
    };
  },
);

// Rebuild the thread when the layout changes (fonts, images, resize), then let ScrollTrigger re-measure.
let raf = 0;
const relayout = () => {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => {
    buildThread();
    ScrollTrigger.refresh();
  });
};
if (main) new ResizeObserver(relayout).observe(main);
document.fonts?.ready.then(relayout);
window.addEventListener('load', relayout);

// 4. The silk ribbon in the hero: loaded after the page is ready, only where WebGL works.
const silkCanvas = document.querySelector<HTMLCanvasElement>('[data-silk]');
if (silkCanvas) {
  const startSilk = () =>
    import('./silk')
      .then(({ initSilk }) => initSilk(silkCanvas))
      .catch(() => {
        /* no WebGL: the hero simply has no ribbon */
      });
  const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
  window.addEventListener('load', () => (idle ? idle(startSilk) : setTimeout(startSilk, 200)), { once: true });
}
