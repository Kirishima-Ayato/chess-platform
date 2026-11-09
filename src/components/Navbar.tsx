import { useEffect, useState } from 'react';
import './Navbar.css';

const SECTIONS = [
  { id: 'board', label: 'Board', note: '01' },
  { id: 'record', label: 'Record', note: '02' },
  { id: 'controls', label: 'Controls', note: '03' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // 菜单打开时锁住页面滚动，Esc 关闭
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="nav">
        <div className="nav__brand">
          <span className="nav__mark">Master Chess</span>
          <span className="nav__sub">Two players · One board</span>
        </div>

        <nav className="nav__links" aria-label="Primary">
          {SECTIONS.map((section) => (
            <a key={section.id} className="nav__link" href={`#${section.id}`}>
              {section.label}
            </a>
          ))}
          <button
            type="button"
            className="nav__menu"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
          >
            <span className="nav__menu-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            Menu
          </button>
        </nav>
      </header>

      {menuOpen && (
        <div className="menu" id="site-menu" role="dialog" aria-modal="true" aria-label="Site menu">
          <div className="menu__side">
            <span className="label">Master Chess — Index</span>
            <p className="menu__colophon">
              A local two-player chess study. Rules by chess.js, board by react-chessboard.
              No account, no server, no clock.
            </p>
            <button type="button" className="menu__close" onClick={() => setMenuOpen(false)}>
              Close
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <ul className="menu__list">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} onClick={() => setMenuOpen(false)}>
                  <span className="menu__note">{section.note}</span>
                  {section.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
