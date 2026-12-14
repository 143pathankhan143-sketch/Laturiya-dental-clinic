import { useEffect, useRef, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/** Gentle fade-up when a block enters the viewport (no animation library). */
export default function Reveal({
  children,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'li' | 'article';
}) {
  const ref = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const Comp = Tag as 'div';
  return (
    <Comp
      // @ts-expect-error - union ref type
      ref={ref}
      className={`reveal${reducedMotion ? ' is-visible' : ''} ${className}`.trim()}
    >
      {children}
    </Comp>
  );
}
