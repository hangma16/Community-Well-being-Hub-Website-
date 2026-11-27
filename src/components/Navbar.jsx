import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { contact } from '../data.js';

const links = [['/', 'Home'], ['/services', 'Services'], ['/events', 'Events'], ['/news', 'News'], ['/contact', 'Contact']];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);
  return (
    <header className="nav">
      <div className="topbar">
        <div className="wrap">
          <span>Open {contact.hours}</span>
          <a href={`tel:${contact.tel}`}>Need help? {contact.phone}</a>
        </div>
      </div>
      <div className="wrap nav__row">
        <Link to="/" className="brand" aria-label="Community Wellbeing Hub, home">
          
          <span>Community<br /><b>Wellbeing Hub</b></span>
        </Link>
        <nav id="primary-nav" className={'nav__links' + (open ? ' is-open' : '')} aria-label="Main">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
          ))}
          <Link to="/book" className="btn btn--primary nav__cta">Book a place</Link>
        </nav>
        <button className="burger" aria-expanded={open} aria-controls="primary-nav" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
