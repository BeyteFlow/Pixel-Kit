'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const LINKS = [
  { href: '/components', label: 'Components' },
  { href: 'https://github.com/BeyteFlow/Pixel-Kit#readme', label: 'Docs' },
  { href: 'https://github.com/BeyteFlow/Pixel-Kit', label: 'Pro' },
];

const REPO = 'https://github.com/BeyteFlow/Pixel-Kit';

const PixelMark = () => (
  <svg className="mark" viewBox="0 0 22 22" aria-hidden="true">
    <rect className="px-a" x="0" y="0" width="10" height="10" rx="1.5" />
    <rect className="px-a" x="12" y="0" width="10" height="10" rx="1.5" />
    <rect className="px-a" x="0" y="12" width="10" height="10" rx="1.5" />
    <rect className="px-b" x="12" y="12" width="10" height="10" rx="1.5" />
  </svg>
);

export default function Nav() {
  const pathname = usePathname();
  const [light, setLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.dataset.theme === 'light');
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    const onClick = (e) => { if (!e.target.closest('#nav-menu, #menu-toggle')) setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [menuOpen]);

  const toggleTheme = () => {
    const next = light ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('pk-theme', next); } catch (e) {}
    setLight(!light);
  };

  const isInternal = (href) => href.startsWith('/');

  return (
    <header className="nav-wrap">
      <nav className={`nav${scrolled ? ' scrolled' : ''}`} aria-label="Main">
        <Link className="brand" href="/">
          <PixelMark />
          <span>Pixel Kit</span>
        </Link>
        <span className="nav-sep" aria-hidden="true">/</span>
        <ul className="nav-links">
          {LINKS.slice(1).map((link) => (
            <li key={link.label}>
              {isInternal(link.href) ? (
                <Link href={link.href}>{link.label}{link.tag ? <span className="tag">{link.tag}</span> : null}</Link>
              ) : (
                <a href={link.href}>{link.label}{link.tag ? <span className="tag">{link.tag}</span> : null}</a>
              )}
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <button
            className="icon-btn menu-btn"
            id="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="nav-menu"
            onClick={(e) => { e.stopPropagation(); setMenuOpen(!menuOpen); }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          </button>
          <button className="icon-btn" type="button" onClick={toggleTheme} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'}>
            <svg className="sun" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
            <svg className="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11Z" /></svg>
          </button>
          <a className="icon-btn star" href={REPO} aria-label="Pixel Kit on GitHub">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.35 4.68-4.58 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
            </svg>
          </a>
          <a className="btn-pro" href={REPO}>Pixel Kit Pro</a>
        </div>
      </nav>
      {menuOpen ? (
        <div className="nav-menu" id="nav-menu">
          {LINKS.map((link) => (
            isInternal(link.href) ? (
              <Link key={link.label} href={link.href}>{link.label}{link.tag ? <span className="tag">{link.tag}</span> : null}</Link>
            ) : (
              <a key={link.label} href={link.href}>{link.label}{link.tag ? <span className="tag">{link.tag}</span> : null}</a>
            )
          ))}
        </div>
      ) : null}
    </header>
  );
}
