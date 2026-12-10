import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react';

interface Photo {
  src: string;
  width: number;
  height: number;
  caption: string;
}

interface Props {
  photos: Photo[];
  labels: { hint: string; prev: string; next: string };
}

// A small stack of printed photos on the paper. Drag the top one aside (or use the buttons) to see the next.
const tilt = [-4, 3, -2, 5, -3, 2];

export default function Album({ photos, labels }: Props) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const count = photos.length;
  const go = (step: number) => setIndex((i) => (i + step + count) % count);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 110 || Math.abs(info.velocity.x) > 600) go(info.offset.x < 0 ? 1 : -1);
  };

  const visible = [0, 1, 2].map((k) => photos[(index + k) % count]);

  return (
    <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
      <div className="relative mx-auto aspect-[4/5] w-full max-w-[26rem] select-none">
        {visible
          .slice()
          .reverse()
          .map((photo, revK) => {
            const k = visible.length - 1 - revK;
            const isTop = k === 0;
            const rotate = reduce ? 0 : tilt[(index + k) % tilt.length];
            return (
              <motion.figure
                key={photo.src}
                className="absolute inset-0 overflow-hidden rounded-[1.25rem] bg-paper p-3 pb-12 shadow-[0_24px_50px_-28px_color-mix(in_oklab,var(--wine)_70%,transparent)] ring-1 ring-line"
                style={{ zIndex: 10 - k, cursor: isTop ? 'grab' : 'default', touchAction: 'pan-y' }}
                initial={false}
                animate={{ rotate, y: k * 10, scale: 1 - k * 0.04 }}
                transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 26 }}
                drag={isTop ? 'x' : false}
                dragSnapToOrigin
                dragElastic={0.6}
                onDragEnd={isTop ? onDragEnd : undefined}
                whileDrag={{ cursor: 'grabbing', scale: 1.02 }}
                aria-hidden={!isTop}
              >
                <img
                  src={photo.src}
                  width={photo.width}
                  height={photo.height}
                  alt={isTop ? photo.caption : ''}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full rounded-[0.85rem] object-cover"
                />
              </motion.figure>
            );
          })}
      </div>

      <div>
        <div className="min-h-[5.5rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={index}
              className="serif-line text-[clamp(1.5rem,2.6vw,2.1rem)] leading-snug text-ink"
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {photos[index].caption}
            </motion.p>
          </AnimatePresence>
        </div>
        <p className="mt-6 text-sm text-ink-muted tabular-nums">
          {index + 1} / {count} · {labels.hint}
        </p>
        <div className="mt-6 flex gap-3">
          <button type="button" className="btn btn-ghost" onClick={() => go(-1)} aria-label={labels.prev}>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className="btn btn-solid" onClick={() => go(1)} aria-label={labels.next}>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
