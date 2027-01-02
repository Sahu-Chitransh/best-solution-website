import { useEffect, useRef } from 'react';

/**
 * Animate elements on scroll using IntersectionObserver.
 * Supports:
 * - `[data-animate]` and `.bs-animate-hidden` targets inside `ref` (plus `ref` itself)
 * - optional `revealClass` / `hiddenClass` overrides (default: bs-animate-visible / bs-animate-hidden)
 * - optional `depKey` to re-bind when route params or conditional branches change
 * - `prefers-reduced-motion: reduce` (immediately reveals targets with no animation)
 */
export function useScrollReveal(options = {}) {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -40px 0px',
    hiddenClass = 'bs-animate-hidden',
    visibleClass = 'bs-animate-visible',
    observeSelfWhenNoTargets = false,
    depKey = null,
  } = typeof options === 'object' && options !== null ? options : {};

  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const found = new Set([
      ...el.querySelectorAll('[data-animate]'),
      ...el.querySelectorAll('.bs-animate-hidden'),
    ]);

    if (el.hasAttribute('data-animate') || el.classList.contains('bs-animate-hidden') || (observeSelfWhenNoTargets && found.size === 0)) {
      found.add(el);
    }

    const targets = Array.from(found);
    if (targets.length === 0) return;

    const reveal = (target) => {
      hiddenClass.split(' ').filter(Boolean).forEach((c) => target.classList.remove(c));
      visibleClass.split(' ').filter(Boolean).forEach((c) => target.classList.add(c));
    };

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach(reveal);
      return;
    }

    const hiddenClasses = hiddenClass.split(' ').filter(Boolean);
    const visibleClasses = visibleClass.split(' ').filter(Boolean);
    targets.forEach((t) => {
      if (!visibleClasses.every((c) => t.classList.contains(c))) {
        hiddenClasses.forEach((c) => t.classList.add(c));
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    targets.forEach((t) => observer.observe(t));

    return () => observer.disconnect();
  }, [threshold, rootMargin, hiddenClass, visibleClass, observeSelfWhenNoTargets, depKey]);

  return ref;
}
