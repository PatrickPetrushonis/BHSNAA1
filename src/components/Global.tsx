import { Link } from 'react-router-dom';

import { THEME_TOGGLE } from '../utils/theme';
import { ThemeToggle } from './ThemeToggle';

/* ── Header ─────────────────────────────── */

interface HeaderProps {
  isNavOpen: boolean;
  onToggle: () => void;
}

export function Header({ isNavOpen, onToggle }: HeaderProps) {
  return (
    <header className="header__container">
      <h2>
        <Link to="/">BHSNAA1</Link>
      </h2>
      <div className="header__nav-toggle">
        <input
          type="checkbox"
          name="nav-toggle"
          aria-label={isNavOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isNavOpen}
          checked={isNavOpen}
          onChange={onToggle}
        />
        <span className="nav-icon"></span>
      </div>
      {THEME_TOGGLE && <ThemeToggle />}
    </header>
  );
}

/* ── Nav ───────────────────────────────────── */
/* Internal pages use <Link> for client-side routing; static PDFs and
   pages served from /public are plain <a> tags. */

interface NavProps {
  isNavOpen: boolean;
}

export function Nav({ isNavOpen }: NavProps) {
  return (
    <nav className={`nav__container${isNavOpen ? ' nav__visible' : ''}`} aria-label="Primary">
      <ul className="nav__items">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <a href="/mission_statement.pdf" target="_blank" rel="noopener noreferrer">
            Mission Statement
          </a>
        </li>
        <li>
          <Link to="/news">News</Link>
        </li>
        <li>
          <Link to="/newsletters">Newsletters</Link>
        </li>
        <li>
          <a href="/application_for_AA1.pdf" target="_blank" rel="noopener noreferrer">
            Application for AA1
          </a>
        </li>
        <li>
          <a href="/scholarship/scholarship_application.pdf" target="_blank" rel="noopener noreferrer">
            Scholarship Application
          </a>
        </li>
        <li>
          <a href="/scholarship/scholarship_guidelines.pdf" target="_blank" rel="noopener noreferrer">
            Scholarship Guidelines
          </a>
        </li>
        <li>
          <a href="/certification/certification_application.pdf" target="_blank" rel="noopener noreferrer">
            Certification Application
          </a>
        </li>
        <li>
          <a href="/certification/certification_guidelines.pdf" target="_blank" rel="noopener noreferrer">
            Certification Guidelines
          </a>
        </li>
        <li>
          <a href="/bill_statement.pdf" target="_blank" rel="noopener noreferrer">
            Bill Statement
          </a>
        </li>
        <li>
          <a href="/bylaws.pdf" target="_blank" rel="noopener noreferrer">
            Bylaws
          </a>
        </li>
        <li>
          <Link to="/officers">Officers</Link>
        </li>
      </ul>
      <hr />
      <ul className="nav__items">
        <li>
          <a href="/aaii/aaii_mission_statement.pdf" target="_blank" rel="noopener noreferrer">
            AAII Mission Statement
          </a>
        </li>
        <li>
          <a href="/aaii/aaii_application.pdf" target="_blank" rel="noopener noreferrer">
            AAII Application
          </a>
        </li>
        <li>
          <Link to="/aaii/officers">AAII Officers</Link>
        </li>
      </ul>
    </nav>
  );
}

/* ── Footer ─────────────────────────────────────── */

export function Footer() {
  return (
    <footer className="footer__container"></footer>
  );
}

/* ── NewsletterButton ─────────────── */
/* path is null when there is no PDF for the period; the button then
   renders disabled. */

// Complete class strings; a disabled button adds `disabled`.
const BUTTON_CLASSES: Record<string, { enabled: string; disabled: string }> = {
  main: { enabled: 'button newsletter__button--main', disabled: 'button newsletter__button--main disabled' },
  fall: { enabled: 'button newsletter__button--fall', disabled: 'button newsletter__button--fall disabled' },
  spring: { enabled: 'button newsletter__button--spring', disabled: 'button newsletter__button--spring disabled' },
};
const FALLBACK_CLASSES = { enabled: 'button', disabled: 'button disabled' };

interface NewsletterButtonProps {
  path: string | null;
  type: string;
}

export function NewsletterButton({ path, type }: NewsletterButtonProps) {
  const isDisabled = path === null;
  const typeLower = type.toLowerCase();
  const classes = BUTTON_CLASSES[typeLower] ?? FALLBACK_CLASSES;
  const typeCapitalized = type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();

  return (
    <a
      className={isDisabled ? classes.disabled : classes.enabled}
      href={isDisabled ? undefined : path}
      target="_blank"
      rel="noopener noreferrer"
      aria-disabled={isDisabled}
    >
      {typeCapitalized}
    </a>
  );
}

/* ── OfficerCard ── */

interface OfficerCardProps {
  position: string;
  name: string;
  phone: string;
  email?: string;
}

export function OfficerCard({ position, name, phone, email }: OfficerCardProps) {
  return (
    <div className="card__officer">
      <span className="card__officer--title">{position}</span>
      <span className="card__officer--name">{name}</span>
      <span className="card__officer--phone">{phone}</span>
      {email && (
        <a className="card__officer--email button" href={`mailto:${email}`}>
          {email}
        </a>
      )}
    </div>
  );
}

/* ── BoardCard ──────────── */
/* phone and email are optional and render only when present. */

interface BoardCardProps {
  name: string;
  phone?: string;
  email?: string;
}

export function BoardCard({ name, phone, email }: BoardCardProps) {
  return (
    <div className="card__board">
      <span className="card__board--name">{name}</span>
      {phone && <span className="card__board--phone">{phone}</span>}
      {email && (
        <a className="card__board--email button" href={`mailto:${email}`}>
          {email}
        </a>
      )}
    </div>
  );
}