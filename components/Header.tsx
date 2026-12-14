'use client';

import { useState } from 'react';

const links = [
  ['About Me', '#about'],
  ['News', '#news'],
  ['Selected Publications', '#publications'],
  ['Honors and Awards', '#honors'],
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
        <a className="home-link" href="#" onClick={() => setOpen(false)}>Homepage</a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          <span aria-hidden="true">{open ? '×' : '☰'}</span>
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
