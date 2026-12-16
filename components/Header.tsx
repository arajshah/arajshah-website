'use client';

import { useState } from 'react';

const links = [
  ['About', '#about'],
  ['News', '#news'],
  ['Publications', '#publications'],
  ['Honors', '#honors'],
  ['Education', '#education'],
  ['Internships', '#experience'],
  ['Research', '#research'],
  ['Projects', '#projects'],
  ['CV', '/Araj_Shah_CV.pdf'],
];

export function Header() {
  const [open, setOpen] = useState(false);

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
            <li key={href}><a href={href} onClick={() => setOpen(false)}>{label}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
