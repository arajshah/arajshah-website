'use client';
// Site header with links to the main sections of the homepage.

import { useEffect, useState } from 'react';

const links = [
  ['About', '#about'],
  ['News', '#news'],
  ['Publications', '#publications'],
  ['Honors', '#honors'],
  ['Education', '#education'],
  ['Internships', '#experience'],
  ['CV', '/Araj_Shah_CV.pdf'],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#about');

  useEffect(() => {
    const sections = links
      .filter(([, href]) => href.startsWith('#'))
      .map(([, href]) => document.getElementById(href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    let frame = 0;
    const update = () => {
      frame = 0;
      const threshold = Math.min(160, window.innerHeight * 0.25);
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= threshold) current = section;
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1];
      }
      if (current) setActive('#' + current.id);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="masthead">
      <nav className="masthead-inner" aria-label="Main navigation">
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          <span>{open ? 'Close' : 'Menu'}</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
        <ul id="main-nav" className={open ? 'site-links is-open' : 'site-links'}>
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} aria-current={active === href ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
