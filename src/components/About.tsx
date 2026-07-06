import { Brush, Shield } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

export default function About() {
  const ref = useReveal();

  return (
    <section
      id="about"
      className="py-28 bg-[#0d1621]"
      aria-labelledby="about-heading"
    >
      <div ref={ref} className="reveal max-w-[1200px] mx-auto px-6 text-center">
        <span className="section-label">About Us</span>
        <h2
          id="about-heading"
          className="font-display font-bold text-white mb-5"
          style={{ fontSize: "clamp(1.9rem, 4vw, 3rem)" }}
        >
          The Perfect Union of{" "}
          <span style={{ color: "var(--gold)", fontStyle: "italic" }}>
            Strength &amp; Beauty
          </span>
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto mb-14 text-base leading-relaxed">
          Founded by a Civil Engineer and an Architect, Precision Structures
          &amp; Interiors bridges the gap between structural integrity and
          aesthetic brilliance. Every project we deliver is built on a
          foundation of technical mastery and finished with an artist's eye for
          detail.
        </p>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <div
            className="rounded-xl p-8 text-left transition-all duration-300 hover:-translate-y-1"
            style={{
              background: "#1A2332",
              border: "1px solid rgba(212,175,55,0.25)",
            }}
          >
            <Shield
              size={28}
              style={{ color: "var(--gold)" }}
              className="mb-4"
              aria-hidden="true"
            />
            <h3 className="font-bold text-white text-lg mb-3">
              Engineering Stability
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Rigorous structural analysis, seismic-ready designs, and precision
              engineering that ensures your structure stands the test of time.
            </p>
          </div>
          <div
            className="rounded-xl p-8 text-left transition-all duration-300 hover:-translate-y-1"
            style={{
              background: "var(--navy-light)",
              border: "1px solid rgba(212,175,55,0.25)",
            }}
          >
            <Brush
              size={28}
              style={{ color: "var(--gold)" }}
              className="mb-4"
              aria-hidden="true"
            />
            <h3 className="font-bold text-white text-lg mb-3">
              Architectural Beauty
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Thoughtful spatial design, premium material selection, and bespoke
              interiors that transform spaces into experiences.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
