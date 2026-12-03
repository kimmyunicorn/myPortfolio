import { useEffect, useId, useState } from 'react';
import { navigation } from '../../data/navigation.js';
import { projects } from '../../data/projects.js';
import { socials } from '../../data/socials.js';
import { Link } from '../../lib/router.jsx';
import SocialIcon from '../ui/SocialIcon.jsx';
import './nav.css';

// Sub-menus that open inside the drawer (like a shop's "music ▾" section).
const SUBMENUS = {
  projects: projects.map((p) => ({ to: `/projects/${p.slug}`, label: p.title })),
  contact: socials.filter((s) => s.href).map((s) => ({ href: s.href, label: s.label })),
};

function DrawerItem({ item, close }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const sub = SUBMENUS[item.id];

  if (!sub) {
    return (
      <li className="drawer__item">
        <Link to={`/#${item.id}`} className="drawer__link" onClick={close}>
          {item.label}
        </Link>
      </li>
    );
  }
  return (
    <li className={`drawer__item ${open ? 'is-open' : ''}`}>
      <div className="drawer__row">
        <Link to={`/#${item.id}`} className="drawer__link" onClick={close}>
          {item.label}
        </Link>
        <button
          className="drawer__chev"
          aria-expanded={open}
          aria-controls={id}
          aria-label={`${open ? 'Hide' : 'Show'} ${item.label} links`}
          onClick={() => setOpen((o) => !o)}
        />
      </div>
      <ul id={id} className="drawer__sub" hidden={!open}>
        {sub.map((s) =>
          s.to ? (
            <li key={s.label}>
              <Link to={s.to} onClick={close}>
                {s.label}
              </Link>
            </li>
          ) : (
            <li key={s.label}>
              <a href={s.href} {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                {s.label}
              </a>
            </li>
          ),
        )}
      </ul>
    </li>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  // Escape closes the drawer; lock background scroll while it's open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  const links = socials.filter((s) => s.href);

  return (
    <>
      <div className="strip strip--pink">
        <p>
          Now: <strong>Robotics Engineer</strong> at Graphen Robotics
        </p>
      </div>
      <div className="strip strip--black">
        <p>New York City · M.S. Mechatronics &amp; Robotics @ NYU</p>
      </div>

      <header className="bar">
        <div className="bar__inner">
          <button
            className="bar__menu"
            aria-expanded={open}
            aria-controls="site-drawer"
            onClick={() => setOpen(true)}
          >
            <span className="visually-hidden">Open menu</span>
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>

          <Link to="/#home" className="bar__mark" aria-label="Kimberly Camañero, home">
            KC
          </Link>

          <ul className="bar__icons" aria-label="Contact links">
            {links.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <SocialIcon id={s.id} size={19} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <div className={`drawer-wrap ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <button className="drawer__scrim" tabIndex={-1} aria-label="Close menu" onClick={close} />
        <nav id="site-drawer" className="drawer" aria-label="Primary" inert={!open}>
          <button className="drawer__close" onClick={close}>
            <span className="visually-hidden">Close menu</span>
          </button>
          <ul className="drawer__list">
            {navigation.map((item) => (
              <DrawerItem key={item.id} item={item} close={close} />
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
