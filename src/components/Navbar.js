import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navItems = [
    { path: "/", name: "Home", number: "01." },
    { path: "/about", name: "About", number: "02." },
    { path: "/projects", name: "Projects", number: "03." },
    { path: "/contact", name: "Contact", number: "04." },
  ];

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 1000,
          padding: isScrolled ? "0.85rem 1.5rem" : "1.1rem 1.5rem",
          background: isScrolled ? "rgba(10, 25, 47, 0.94)" : "rgba(10, 25, 47, 0.85)",
          backdropFilter: "blur(12px)",
          transition: "all 0.25s ease",
          borderBottom: isScrolled
            ? "1px solid rgba(100, 255, 218, 0.12)"
            : "1px solid transparent",
          boxShadow: isScrolled ? "0 10px 30px -15px rgba(2, 12, 27, 0.7)" : "none",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Logo */}
          <Link
            to="/"
            style={{
              color: "var(--green)",
              textDecoration: "none",
              fontSize: "1.15rem",
              fontWeight: "600",
              fontFamily: "var(--font-mono)",
              letterSpacing: "-0.02em",
              zIndex: 1002,
            }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            &lt;Intan /&gt;
          </Link>

          {/* Desktop Navigation */}
          <div className="nav-desktop">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link${isActive ? " active" : ""}`}
                >
                  <span style={{ color: "var(--green)", fontSize: "0.78rem" }}>{item.number}</span>
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            className="nav-mobile-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span
              style={{
                width: "22px",
                height: "2px",
                background: isMobileMenuOpen ? "var(--green)" : "var(--light-slate)",
                margin: "3px 0",
                transition: "all 0.3s ease",
                transform: isMobileMenuOpen ? "rotate(45deg) translate(5px, 6px)" : "none",
              }}
            />
            <span
              style={{
                width: "22px",
                height: "2px",
                background: isMobileMenuOpen ? "transparent" : "var(--light-slate)",
                margin: "3px 0",
                transition: "all 0.3s ease",
              }}
            />
            <span
              style={{
                width: "22px",
                height: "2px",
                background: isMobileMenuOpen ? "var(--green)" : "var(--light-slate)",
                margin: "3px 0",
                transition: "all 0.3s ease",
                transform: isMobileMenuOpen ? "rotate(-45deg) translate(5px, -6px)" : "none",
              }}
            />
          </button>
        </div>

        {/* Mobile Drawer */}
        <div
          style={{
            position: "fixed",
            top: 0,
            right: 0,
            width: "min(75vw, 320px)",
            height: "100vh",
            background: "var(--light-navy)",
            borderLeft: "1px solid rgba(100, 255, 218, 0.12)",
            display: isMobileMenuOpen ? "flex" : "none",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1001,
            boxShadow: "-10px 0 30px -15px var(--navy-shadow)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "1.75rem",
            }}
          >
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link${isActive ? " active" : ""}`}
                  style={{ fontSize: "1.1rem", padding: "0.5rem 1.5rem" }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span style={{ color: "var(--green)", fontSize: "0.85rem" }}>{item.number}</span>
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(2, 12, 27, 0.72)",
            backdropFilter: "blur(4px)",
            zIndex: 999,
          }}
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
