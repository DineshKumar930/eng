
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import "./Header.css";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/7-day-challenge", label: "7-Day Challenge" },
  { to: "/english-confusions", label: "English Confusions" },
  { to: "/daily-sentences", label: "Daily Sentences" },
  { to: "/practice", label: "Practice" },
  { to: "/about", label: "About" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

 useEffect(() => {
  setOpen(false);

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant",
  });
}, [location.pathname]);
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="container header__inner">

        {/* Logo */}
        <Link to="/" className="header__logo" aria-label="Speak English home">
          <span className="header__logo-icon">
           <img src="images/logo.png" alt=""  style={{ borderRadius: "15px" }}/>
          </span>

          <span className="header__logo-text">
            <strong>Speak English</strong>
            <span>in <b>7 Days</b></span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="header__nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `header__nav-link ${isActive ? "active" : ""}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="header__actions">
          <Link to="/7-day-challenge" className="header__cta">
            Start Learning
            <ArrowRight size={17} />
          </Link>

          <button
            type="button"
            className="header__toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`header__mobile ${open ? "open" : ""}`}
        inert={!open}
      >
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) =>
              `header__mobile-link ${isActive ? "active" : ""}`
            }
          >
            {link.label}
            <ArrowRight size={16} />
          </NavLink>
        ))}

        <Link to="/7-day-challenge" className="header__mobile-cta">
          Start Learning <ArrowRight size={17} />
        </Link>
      </div>
    </header>
  );
}
