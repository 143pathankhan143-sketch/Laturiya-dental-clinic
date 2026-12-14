import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Slow, scroll-linked text reveal ("mitte hue akshar" style):
 * as the paragraph scrolls up through the viewport, each word gently
 * fades in from faint to full — one word at a time, tied to scroll position.
 * Respects prefers-reduced-motion (all words simply visible).
 */
export default function ScrollRevealText({ text }: { text: string }) {
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    let rafId = 0;
    let scheduled = false;

    const render = () => {
      scheduled = false;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Progress: 0 when the block's top is at 88% of viewport, 1 at 35%.
      const progress = Math.min(
        1,
        Math.max(0, (vh * 0.88 - rect.top) / (vh * 0.53)),
      );
      const total = words.length;
      wordRefs.current.forEach((span, i) => {
        if (!span) return;
        const local = Math.min(1, Math.max(0, progress * total - i));
        span.style.opacity = `${0.13 + 0.87 * local}`;
        span.style.transform = `translateY(${((1 - local) * 7).toFixed(2)}px)`;
      });
    };

    const onScroll = () => {
      if (scheduled) return;
      scheduled = true;
      rafId = requestAnimationFrame(render);
    };

    render();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(rafId);
    };
    // words.length is stable for a given text
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, words.length]);

  return (
    <p ref={ref} className="scroll-reveal-text" aria-label={text}>
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="scroll-reveal-word"
          ref={(node) => {
            wordRefs.current[i] = node;
          }}
          style={reducedMotion ? undefined : { opacity: 0.13 }}
        >
          {word}{' '}
        </span>
      ))}
    </p>
  );
}
