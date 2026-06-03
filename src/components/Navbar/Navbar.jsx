import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import logo from "../../assets/logo-navbar.png";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const linkClass = ({ isActive }) => `nav-link ${isActive ? "active" : ""}`;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 920);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    const onResize = () => setIsMobile(window.innerWidth <= 920);
    onScroll();
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <Link className="brand-mark" to="/" aria-label="Gnovi Cafe home" onClick={() => setMenuOpen(false)}>
        <img src={logo} alt="Gnovi Cafe" />
      </Link>
      <nav className="primary-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <NavLink className={linkClass} key={item.href} to={item.href}>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="header-actions">
        <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
          <Link className="login-link" to="/login">
            Login
          </Link>
        </motion.div>
        {isMobile && (
          <button
            className={`hamburger ${menuOpen ? "is-open" : ""}`}
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        )}
        <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
          <Link className="nav-cta" to="/reservations">
            <span className="cta-full">Reservation</span>
            <span className="cta-short">Book</span>
          </Link>
        </motion.div>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24 }}
          >
            {navItems.map((item) => (
              <NavLink className={linkClass} key={item.href} to={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </NavLink>
            ))}
            <NavLink className={linkClass} to="/reservations" onClick={() => setMenuOpen(false)}>
              Reservation
            </NavLink>
            <NavLink className={linkClass} to="/login" onClick={() => setMenuOpen(false)}>
              Login
            </NavLink>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
