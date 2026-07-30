import { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header" id="top">
      <nav className="nav container">
        <Link to="/" className="logo">
          Your<span>Adventure</span>
        </Link>
        <button
          className="nav-toggle"
          id="navToggle"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={`nav-links${open ? " open" : ""}`} id="navLinks">
          <li>
            <Link to="/#about" onClick={closeMenu}>About</Link>
          </li>
          <li>
            <Link to="/#experiences" onClick={closeMenu}>Experiences</Link>
          </li>
          <li>
            <Link to="/#transport" onClick={closeMenu}>Transport</Link>
          </li>
          <li>
            <Link to="/#corporate" onClick={closeMenu}>Corporate &amp; Conference</Link>
          </li>
          <li>
            <Link to="/#contact" onClick={closeMenu}>Contact</Link>
          </li>
        </ul>
        <Link to="/#contact" className="btn btn-small nav-cta">Enquire</Link>
      </nav>
    </header>
  );
}
