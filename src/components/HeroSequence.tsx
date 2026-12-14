import { useEffect, useRef } from 'react';
import { useFrameSequence } from '../hooks/useFrameSequence';
import { useRotatingWord } from '../hooks/useRotatingWord';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Apple-style hero: a sticky 300vh wrapper pins the canvas while the user
 * scrolls; scroll progress is mapped to frame index with lerp smoothing,
 * so the pre-generated tooth sequence scrubs smoothly back and forth.
 * (This is an IMAGE SEQUENCE on canvas — not video, not a 3D overview.)
 */
const ROTATING_WORDS = ['Reality.', 'Confidence.', 'Radiance.', 'Health.'];
const FRAME_COUNT = 180;

type DrawableFrame = ImageBitmap | HTMLImageElement;

async function decodeFrame(blob: Blob): Promise<DrawableFrame> {
  if (typeof createImageBitmap === 'function') {
    return createImageBitmap(blob);
  }
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.src = url;
  await img.decode();
  return img;
}

export default function HeroSequence() {
  const seq = useFrameSequence();
  const reducedMotion = usePrefersReducedMotion();
  const rotatingWord = useRotatingWord(ROTATING_WORDS);

  const wrapperRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  const { blobs, set, ready } = seq;
  const singleFrame = blobs.length === 1;

  useEffect(() => {
    if (!ready || blobs.length === 0) return;
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    canvas.width = set.width;
    canvas.height = set.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    const cache = new Map<number, DrawableFrame>();
    const pending = new Set<number>();
    let lastBitmap: DrawableFrame | null = null;

    const pruneCache = (current: number) => {
      if (cache.size <= 28) return;
      const sorted = [...cache.keys()].sort(
        (a, b) => Math.abs(b - current) - Math.abs(a - current),
      );
      for (const key of sorted.slice(0, cache.size - 28)) {
        const bmp = cache.get(key);
        if (bmp && 'close' in bmp) bmp.close();
        cache.delete(key);
      }
    };

    const ensureFrame = (index: number) => {
      const clamped = Math.max(0, Math.min(blobs.length - 1, Math.round(index)));
      if (cache.has(clamped) || pending.has(clamped)) return;
      const blob = blobs[clamped];
      if (!blob) return;
      pending.add(clamped);
      decodeFrame(blob)
        .then((bmp) => {
          pending.delete(clamped);
          if (cancelled) {
            if ('close' in bmp) bmp.close();
            return;
          }
          cache.set(clamped, bmp);
          pruneCache(clamped);
        })
        .catch(() => pending.delete(clamped));
    };

    const draw = (bmp: DrawableFrame) => {
      ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    };

    // Reduced motion (or single representative frame): draw one settled frame, no scrubbing.
    if (reducedMotion || singleFrame) {
      const idx = singleFrame ? 0 : Math.round(0.86 * (FRAME_COUNT - 1));
      ensureFrame(idx);
      const poll = window.setInterval(() => {
        const bmp = cache.get(idx);
        if (bmp) {
          draw(bmp);
          window.clearInterval(poll);
        }
      }, 30);
      return () => {
        cancelled = true;
        window.clearInterval(poll);
        cache.forEach((bmp) => {
          if ('close' in bmp) bmp.close();
        });
        cache.clear();
      };
    }

    ensureFrame(0);
    let smooth = 0;

    const loop = () => {
      if (cancelled) return;
      const rect = wrapper.getBoundingClientRect();
      const total = wrapper.offsetHeight - window.innerHeight;
      const target =
        total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;

      // Lerp smoothing: the displayed frame eases toward the scroll position.
      smooth += (target - smooth) * 0.14;
      if (Math.abs(target - smooth) < 0.00005) smooth = target;

      const frameIndex = Math.round(smooth * (blobs.length - 1));
      ensureFrame(frameIndex);
      for (let d = 1; d <= 7; d++) ensureFrame(frameIndex + d);
      for (let d = 1; d <= 2; d++) ensureFrame(frameIndex - d);

      const bmp = cache.get(frameIndex);
      if (bmp) {
        lastBitmap = bmp;
        draw(bmp);
      } else if (lastBitmap) {
        draw(lastBitmap);
      }

      if (contentRef.current) {
        contentRef.current.style.transform = `translateY(${(-smooth * 34).toFixed(1)}px)`;
        contentRef.current.style.opacity = `${1 - smooth * 0.12}`;
      }
      if (hintRef.current) {
        hintRef.current.style.opacity = `${Math.max(0, 1 - smooth * 9)}`;
      }

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      cache.forEach((bmp) => {
        if ('close' in bmp) bmp.close();
      });
      cache.clear();
    };
  }, [ready, blobs, set, reducedMotion, singleFrame]);

  const loadPercent = Math.round(seq.progress * 100);

  return (
    <section
      ref={wrapperRef}
      className={`hero-sequence${reducedMotion ? ' hero-sequence--reduced' : ''}`}
      aria-label="Laturiya Dental Care — your dream smile is reality"
    >
      <div className="hero-sticky">
        <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />

        {/* Readability gradient over the frames */}
        <div className="hero-gradient" aria-hidden="true" />

        {/* Loader — shown until all frames are generated & ready */}
        {!ready && !seq.error && (
          <div className="hero-loader" role="status" aria-live="polite">
            <img src="/images/logo.png" alt="" className="hero-loader-logo" />
            <p className="hero-loader-title">Preparing your smile experience…</p>
            <div
              className="hero-loader-track"
              role="progressbar"
              aria-valuenow={loadPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Loading animation frames"
            >
              <div className="hero-loader-bar" style={{ width: `${loadPercent}%` }} />
            </div>
            <p className="hero-loader-percent">{loadPercent}%</p>
          </div>
        )}

        {seq.error && (
          <div className="hero-loader" role="alert">
            <p className="hero-loader-title">
              The animation could not be prepared on this device — but your smile still matters!
            </p>
          </div>
        )}

        {/* Overlay copy */}
        <div
          ref={contentRef}
          className={`hero-content${ready ? ' is-ready' : ''}`}
        >
          <p className="hero-eyebrow">Laturiya Dental Care · Latur</p>
          <h1>
            Your Dream Smile is
            <span className="hero-rotating-line">
              <span className="hero-rotating-word" aria-live="off">
                {rotatingWord || ' '}
              </span>
              <span className="hero-caret" aria-hidden="true" />
            </span>
          </h1>
          <p className="hero-subtitle">
            20 years of trusted dental &amp; maxillofacial care — implants, jaw
            surgery, smile designing and micro endodontics, rated 4.9★ by 788
            patients in Latur.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#appointment">
              Book Appointment
            </a>
            <a className="btn btn-ghost-light" href="tel:+917350048499">
              Call +91 73500 48499
            </a>
          </div>
        </div>

        {!reducedMotion && (
          <div ref={hintRef} className="hero-scroll-hint" aria-hidden="true">
            <span>Scroll to see your smile transform</span>
            <span className="hero-scroll-arrow">↓</span>
          </div>
        )}
      </div>
    </section>
  );
}
