import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Calculator", href: "#calculator" },
  { label: "Planner", href: "#planner" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLink = (href: string) => {
    setMobileOpen(false);
    setTimeout(() => {
      document
        .querySelector(href)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 10);
  };

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 9999,
          transition: "background 0.3s, box-shadow 0.3s",
          background: "rgba(17,19,24,0.96)",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          boxShadow: scrolled ? "0 1px 0 rgba(42,46,56,0.8)" : "none",
        }}
        role="banner"
      >
        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: "0 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "4rem",
          }}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLink("#home");
            }}
            style={{ textDecoration: "none" }}
          >
            <span
              style={{
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "1.05rem",
                fontWeight: 600,
                letterSpacing: "0.02em",
                color: "#EDE8DC",
              }}
            >
              Precision <span style={{ color: "#D4AF37" }}>Structures</span> &
              Interiors
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center" style={{ gap: "2rem" }}>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(l.href);
                }}
                style={{
                  fontFamily: "'Montserrat', sans-serif",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: "#6B7280",
                  textDecoration: "none",
                  transition: "color 0.3s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#D4AF37")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#6B7280")}
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLink("#contact");
              }}
              style={{
                background: "linear-gradient(135deg, #D4AF37 0%, #C9A96E 100%)",
                color: "#111318",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "0.875rem",
                fontWeight: 600,
                padding: "8px 20px",
                borderRadius: "4px",
                textDecoration: "none",
                transition: "opacity 0.25s",
                display: "inline-block",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Get a Quote
            </a>
          </nav>

          {/* Hamburger */}
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            style={{
              background: "none",
              border: "none",
              color: "#EDE8DC",
              cursor: "pointer",
              padding: 8,
              zIndex: 10000,
            }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9998,
          background: "rgba(17,19,24,0.98)",
          backdropFilter: "blur(16px)",
          transform: mobileOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s ease",
          display: "flex",
          flexDirection: "column",
          paddingTop: 80,
          paddingLeft: 24,
          paddingRight: 24,
          paddingBottom: 32,
          overflowY: "auto",
        }}
      >
        <nav>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => {
                e.preventDefault();
                handleLink(l.href);
              }}
              style={{
                display: "block",
                padding: "1rem 0",
                borderBottom: "1px solid rgba(42,46,56,0.8)",
                fontFamily: "'Montserrat', sans-serif",
                fontSize: "1.1rem",
                fontWeight: 500,
                color: "#EDE8DC",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#D4AF37")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#EDE8DC")}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            handleLink("#contact");
          }}
          className="btn-gold mt-8 justify-center"
        >
          Get a Quote
        </a>
      </div>
    </>
  );
}
