import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      style={{
        background: "var(--deep-navy)",
        borderTop: "1px solid rgba(100, 255, 218, 0.1)",
        padding: "2rem 1.5rem",
        textAlign: "center",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.85rem",
        }}
      >
        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", justifyContent: "center" }}>
          <a
            href="https://github.com/intanfirds"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
            style={{ fontSize: "0.8rem" }}
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/intan-firdausi-4979272b4"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
            style={{ fontSize: "0.8rem" }}
          >
            LinkedIn
          </a>
          <a
            href="https://wa.me/6285706567078"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
            style={{ fontSize: "0.8rem", color: "var(--green)" }}
          >
            WhatsApp
          </a>
          <a
            href="mailto:intanfir27@gmail.com"
            className="nav-link"
            style={{ fontSize: "0.8rem" }}
          >
            Email
          </a>
          <Link to="/contact" className="nav-link" style={{ fontSize: "0.8rem" }}>
            Contact
          </Link>
        </div>
        <p
          style={{
            color: "var(--slate)",
            fontFamily: "var(--font-mono)",
            fontSize: "0.78rem",
          }}
        >
          &copy; {new Date().getFullYear()} Intan Firdausi. Built with React.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
