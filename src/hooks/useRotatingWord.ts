import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

/**
 * Typewriter rotation for the LAST word of the hero headline:
 * type the word -> pause -> erase it letter by letter -> type the next one.
 *
 * e.g. "Your Dream Smile is Reality." -> erase "Reality." -> type "Confidence." ...
 */
export function useRotatingWord(
  words: string[],
  typeMs = 78,
  eraseMs = 38,
  holdMs = 1900,
): string {
  const reduced = usePrefersReducedMotion();
  const [text, setText] = useState(() => (reduced ? (words[0] ?? '') : ''));

  useEffect(() => {
    if (reduced || words.length === 0) {
      setText(words[0] ?? '');
      return;
    }

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    let cancelled = false;

    const tick = () => {
      if (cancelled) return;
      const word = words[wordIndex];

      if (!deleting) {
        charIndex = Math.min(charIndex + 1, word.length);
        setText(word.slice(0, charIndex));
        if (charIndex === word.length) {
          deleting = true;
          timer = setTimeout(tick, holdMs);
          return;
        }
        timer = setTimeout(tick, typeMs);
      } else {
        charIndex = Math.max(charIndex - 1, 0);
        setText(word.slice(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          timer = setTimeout(tick, 320);
          return;
        }
        timer = setTimeout(tick, eraseMs);
      }
    };

    timer = setTimeout(tick, 450);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, words.join('|')]);

  return text;
}
