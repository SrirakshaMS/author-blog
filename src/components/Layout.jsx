import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext.jsx';
import { SITE } from '../data/site.js';
import { localizeField } from '../utils/i18n.js';
import { ClocktowerIcon, MenuIcon, OpenBookMark } from './EditorialIcons.jsx';

const NAV_ITEMS = [
  { to: '/', key: 'home', end: true },
  { to: '/road-to-london', key: 'roadToLondon' },
  { to: '/stories', key: 'stories' },
  { to: '/about', key: 'about' },
];

export function Layout({ children }) {
  const { theme, toggleTheme, lang, toggleLang, scrollToTop, ui } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isDark = theme === 'dark';

  useEffect(() => {
    setMenuOpen(false);
    scrollToTop();
  }, [pathname, scrollToTop]);

  const themeLabel = isDark ? ui.controls.themeToLight : ui.controls.themeToDark;

  const navLinkClass = (item, isActive) => {
    const active =
      isActive ||
      (item.key === 'stories' &&
        (pathname.startsWith('/books') ||
          pathname.startsWith('/watch-listen') ||
          pathname.startsWith('/interviews') ||
          pathname.startsWith('/audiobooks')));
    return `nav-link ${active ? 'is-active' : ''}`;
  };

  const mobileLinkClass = (item, isActive) => {
    const active =
      isActive ||
      (item.key === 'stories' &&
        (pathname.startsWith('/books') ||
          pathname.startsWith('/watch-listen') ||
          pathname.startsWith('/interviews') ||
          pathname.startsWith('/audiobooks')));
    return `nav-mobile-link ${active ? 'is-active' : ''}`;
  };

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        {ui.controls.skipToContent}
      </a>
      <header className="masthead">
        <div className="container masthead__inner">
          <Link to="/" className="brand" aria-label="ಅಕ್ಷರಯಾನ — Aksharayana">
            <OpenBookMark className="brand__icon" />
            <span className="brand__text">
              <span className="brand__kn" lang="kn">
                ಅಕ್ಷರಯಾನ
              </span>
              <span className="brand__en">AKSHARAYANA</span>
            </span>
          </Link>

          <nav className="nav-desktop" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => navLinkClass(item, isActive)}
              >
                {ui.nav[item.key]}
              </NavLink>
            ))}
          </nav>

          <div className="masthead__controls">
            <button
              type="button"
              className="ctrl-pill"
              onClick={toggleLang}
              aria-label={ui.controls.switchLangAria}
            >
              <span lang={lang === 'kn' ? 'en' : 'kn'}>{ui.controls.switchLang}</span>
            </button>

            <button
              type="button"
              className="theme-icon-btn"
              onClick={toggleTheme}
              aria-label={themeLabel}
              aria-pressed={isDark}
              title={themeLabel}
            >
              <ClocktowerIcon lit={isDark} />
            </button>

            <button
              type="button"
              className="nav-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? ui.controls.closeMenu : ui.controls.menu}
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        </div>

        <div className={`nav-mobile-panel ${menuOpen ? 'is-open' : ''}`}>
          <div className="container">
            <ul className="nav-mobile-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) => mobileLinkClass(item, isActive)}
                  >
                    <span>{ui.nav[item.key]}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      <main id="main-content" className="page-main" tabIndex={-1}>{children}</main>

      <footer className="colophon-footer">
        <div className="container colophon-footer__inner">
          <div className="colophon-footer__meta">
            <div className="colophon-footer__brand-row">
              <OpenBookMark className="colophon-footer__icon" />
              <span>{ui.footer.line}</span>
            </div>
            <div>{localizeField(SITE, 'footer', lang).value}</div>
          </div>
          <nav className="colophon-footer__links" aria-label="Footer navigation">
            <Link to="/road-to-london">{ui.nav.roadToLondon}</Link>
            <Link to="/stories">{ui.nav.stories}</Link>
            <Link to="/stories?tab=books">{ui.nav.books}</Link>
            <Link to="/stories?tab=watch-listen">{ui.nav.watchListen}</Link>
            <Link to="/about">{ui.nav.about}</Link>
            <Link to="/contact">{ui.nav.contact}</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
