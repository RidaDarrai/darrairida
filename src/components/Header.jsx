import { useEffect, useRef, useState } from 'react';

const NAV_LINKS = [
  { label: 'About Me', href: '#about' },
  { label: 'Technical Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' }
];

const Icon = ({ path, viewBox = '0 0 24 24' }) => (
  <svg viewBox={viewBox} width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d={path} />
  </svg>
);

const GITHUB_PATH =
  'M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.21.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.62-2.81 5.64-5.49 5.94.43.37.82 1.1.82 2.22v3.29c0 .32.21.7.83.58A12.01 12.01 0 0 0 24 12.5C24 5.87 18.63.5 12 .5z';

const LINKEDIN_PATH =
  'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z';

const MAIL_PATH =
  'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 7.65L20.6 6H3.4L12 11.65zM4 8.32V18h16V8.32l-8 4.98-8-4.98z';

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/', path: GITHUB_PATH },
  { label: 'LinkedIn', href: 'https://linkedin.com/', path: LINKEDIN_PATH },
  { label: 'Email', href: 'mailto:', path: MAIL_PATH }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  /* The panel only covers the space it needs, so clicking anywhere outside
     it (or pressing Esc) dismisses it. */
  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <header className="site-header" ref={rootRef}>
      <a className="site-header__logo" href="#top">
        DARRAI RIDA
      </a>

      <nav className="site-header__nav" aria-label="Main">
        {NAV_LINKS.map(link => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="site-header__actions">
        {SOCIAL_LINKS.map(link => (
          <a key={link.label} href={link.href} aria-label={link.label} target="_blank" rel="noreferrer">
            <Icon path={link.path} />
          </a>
        ))}
      </div>

      {/* Burger replaces both rows below the 1284px artboard. */}
      <button
        type="button"
        className="site-header__menu"
        aria-expanded={open}
        aria-controls="site-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen(v => !v)}
      >
        <span className="site-header__menu-bars" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>

      <div className="site-menu" id="site-menu" hidden={!open}>
        <nav className="site-menu__nav" aria-label="Sections">
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="site-menu__rule" />

        <div className="site-menu__social">
          {SOCIAL_LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              aria-label={link.label}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
            >
              <Icon path={link.path} />
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
