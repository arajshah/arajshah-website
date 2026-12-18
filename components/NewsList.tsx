'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';

// Keep exactly the first five news rows visible, even when text wraps.
// Extra rows stay clipped so the section height does not shift.
export function NewsList({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const list = ref.current;
    if (!list) return;
    const rows = Array.from(list.children).slice(0, 5);
    const last = rows.at(-1);
    if (!last) return;
    const measure = () => {
      const height = last.getBoundingClientRect().bottom
        - list.getBoundingClientRect().top + list.scrollTop;
      list.style.maxHeight = `${height}px`;
    };
    measure();
    const observer = new ResizeObserver(measure);
    rows.forEach(row => observer.observe(row));
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ul ref={ref} className="dated-list news-list" tabIndex={0} aria-label="News updates, scroll for earlier entries">
        {children}
      </ul>
      <p className="news-scroll-note">Scroll for earlier updates</p>
    </>
  );
}
