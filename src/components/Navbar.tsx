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
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLink = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-[#0d1621]/95 backdrop-blur-md shadow-xl py-3" : "py-5"
        }`}
        role="banner"
      >
        <div className="max-w-[1200px] mx-auto px-6 flex items-center gap-6">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLink("#home");
            }}
            className="flex items-center gap-2 flex-shrink-0"
            aria-label="Precision Structures & Interiors Home"
          >
            <span className="text-2xl" style={{ color: "var(--gold)" }}>
              ⬡
            </span>
            <div className="leading-tight">
              <div className="font-display font-bold text-white text-[1rem]">
                Precision
              </div>
              <div
                className="text-[0.6rem] tracking-widest uppercase"
                style={{ color: "var(--gold)" }}
              >
                Structures &amp; Interiors
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav
            className="hidden lg:flex items-center gap-1 ml-auto"
            role="navigation"
            aria-label="Main navigation"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(l.href);
                }}
                className="text-[0.88rem] font-medium text-slate-400 hover:text-white px-3 py-2 rounded transition-colors duration-200"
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
            className="btn-gold hidden lg:inline-flex ml-2 text-sm"
          >
            Get a Quote
          </a>

          {/* Hamburger */}
          <button
            className="lg:hidden ml-auto p-2 text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        role="dialog"
        aria-label="Mobile navigation"
      >
        <div className="absolute inset-0 bg-[#0d1621]/95 backdrop-blur-md pt-20 px-6 pb-8 flex flex-col">
          <nav>
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(l.href);
                }}
                className="block text-lg font-medium text-slate-300 hover:text-[#D4AF37] py-3 border-b border-white/10 transition-colors"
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
              setMobileOpen(false);
            }}
            className="btn-gold mt-6 justify-center"
          >
            Get a Quote
          </a>
        </div>
      </div>
    </>
  );
}
