import './navbar.css';
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "About",     href: "#about" },
  { label: "Services",  href: "#services" },
  { label: "Process",   href: "#process" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Reviews",   href: "#feedback" },
  { label: "Pricing",   href: "#pricing" },
  { label: "Faq",       href: "#faq" },
] as const;

const Navbar = () => {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1200, easing: "ease-out-cubic", once: true });
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    document.body.classList.toggle('menu-open', next);
  };

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.classList.remove('menu-open');
  };

  return (
    <div className='navbar' data-aos="fade-bottom">
      <div className={`nav-items ${menuOpen ? 'open' : ''}`}>

        <h1>I PLUS PORTFOLIO</h1>

        {/* Desktop links */}
        <div className='links-container'>
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </div>

        {/* Right side buttons */}
        <div className="btn-container">
          <button className="theme-btn" onClick={toggleTheme} aria-label="Toggle theme">
            <span className="sun">☀️</span>
            <span className="moon">🌙</span>
          </button>
          <button className="nav-toggle" onClick={toggleMenu} aria-label="Toggle menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="mobile-dropdown">
            {NAV_LINKS.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <span className="link-number">0{i + 1}</span>
                {item.label}
              </a>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Navbar;