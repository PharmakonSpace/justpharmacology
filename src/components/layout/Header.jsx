import { Link, NavLink, useLocation } from 'react-router-dom';
import { Search, Menu, X, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const YOUTUBE_SUBSCRIBE_URL = 'https://www.youtube.com/@JustPharmacology?sub_confirmation=1';

const LINKS = [
  ['/learn', 'Learn'],
  ['/animations', 'Animations'],
  ['/videos', 'Videos'],
  ['/revision', 'Revision'],
  ['/quiz', 'Quiz'],
  ['/about', 'About'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef(null);
  const buttonRef = useRef(null);

  // Close the menu after any navigation.
  useEffect(() => setOpen(false), [location.pathname, location.search]);

  // Close on Escape or a tap outside the header.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e) => {
      if (!headerRef.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <header className="header" ref={headerRef}>
      <div className="container nav">
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <span className="logo" aria-hidden="true">JP</span>
          <span>Just Pharmacology</span>
        </Link>

        <button
          ref={buttonRef}
          type="button"
          className="menu"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="main-navigation"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav id="main-navigation" className={open ? 'navlinks open' : 'navlinks'} aria-label="Main">
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'active-nav' : '')}>
              {label}
            </NavLink>
          ))}
          <NavLink
            to="/search"
            onClick={() => setOpen(false)}
            className={({ isActive }) => `search-nav-link ${isActive ? 'active-nav' : ''}`}
            aria-label="Search lessons"
          >
            <Search size={17} />
            <span className="mobile-search-text">Search</span>
          </NavLink>
          <a href={YOUTUBE_SUBSCRIBE_URL} target="_blank" rel="noopener noreferrer" className="yt-subscribe-badge">
            <span className="yt-badge-play-icon">
              <Play size={11} fill="#ffffff" color="#ffffff" />
            </span>
            <span className="yt-badge-text">Subscribe</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
