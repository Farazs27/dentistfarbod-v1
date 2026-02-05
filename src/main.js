import gsap from 'gsap';

/* ============================================================
   DentistFarbod — Organic Blob Intro (premium)
   12 blobs, slow graceful drift, rich layered background
   ~7s total
   ============================================================ */

const intro = document.getElementById('intro');

// ── Slow organic blob drift ──────────────────────────────────
const blobMotions = [
  { el: '.blob-1',  x: '10vw',  y: '8vh',   rot: 12,  dur: 18, scale: 1.12 },
  { el: '.blob-2',  x: '-9vw',  y: '7vh',   rot: -10, dur: 22, scale: 1.1  },
  { el: '.blob-3',  x: '8vw',   y: '-9vh',  rot: 14,  dur: 16, scale: 1.15 },
  { el: '.blob-4',  x: '-7vw',  y: '-6vh',  rot: -8,  dur: 20, scale: 1.08 },
  { el: '.blob-5',  x: '-8vw',  y: '-7vh',  rot: 10,  dur: 24, scale: 1.1  },
  { el: '.blob-6',  x: '6vw',   y: '8vh',   rot: -12, dur: 15, scale: 1.14 },
  { el: '.blob-7',  x: '9vw',   y: '-5vh',  rot: 8,   dur: 19, scale: 1.06 },
  { el: '.blob-8',  x: '-6vw',  y: '7vh',   rot: -14, dur: 17, scale: 1.12 },
  { el: '.blob-9',  x: '-8vw',  y: '6vh',   rot: 10,  dur: 21, scale: 1.1  },
  { el: '.blob-10', x: '7vw',   y: '-8vh',  rot: -10, dur: 16, scale: 1.15 },
  { el: '.blob-11', x: '-5vw',  y: '5vh',   rot: 8,   dur: 18, scale: 1.12 },
  { el: '.blob-12', x: '6vw',   y: '-6vh',  rot: -12, dur: 20, scale: 1.08 },
];

blobMotions.forEach(({ el, x, y, rot, dur, scale }) => {
  gsap.to(el, {
    x, y,
    rotation: rot,
    scale,
    duration: dur,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  });
});

// ── Master Timeline ──────────────────────────────────────────
const tl = gsap.timeline({
  onComplete() {
    intro.classList.add('closing');
    gsap.to(intro, {
      opacity: 0,
      duration: 0.6,
      ease: 'power2.inOut',
      onComplete() {
        intro.remove();
        document.body.style.overflow = '';
        window.dispatchEvent(new CustomEvent('introComplete'));
      },
    });
  },
});

/* ── Phase 1: Blobs fade in (0 – 1.0s) ────────────────────── */
tl.to('#blobs', {
  opacity: 1,
  duration: 1.0,
  ease: 'power2.out',
}, 0);

/* ── Phase 2: Logo fades in (0.5 – 1.4s) ──────────────────── */
tl.fromTo('#logo-wrap', {
  opacity: 0,
  scale: 0.95,
}, {
  opacity: 1,
  scale: 1,
  duration: 0.9,
  ease: 'power2.out',
}, 0.5);

/* ── Phase 3: Hold (1.4 – 3.4s) ───────────────────────────── */
tl.to('#logo-wrap', {
  scale: 1.03,
  duration: 2.0,
  ease: 'none',
}, 1.4);

/* ── Phase 4: Close (3.4 – 4.4s) ──────────────────────────── */
tl.to('#logo-wrap', {
  opacity: 0,
  scale: 1.06,
  duration: 0.6,
  ease: 'power2.in',
}, 3.4);

tl.to('#blobs', {
  opacity: 0,
  duration: 0.7,
  ease: 'power2.in',
}, 3.5);
