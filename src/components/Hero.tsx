export default function Hero() {
  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="hero-bg relative min-h-screen flex items-center justify-center text-center"
      aria-labelledby="hero-heading"
    >
      <div className="relative z-10 px-6 max-w-3xl mx-auto">
        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#D4AF37",
            marginBottom: "1.25rem",
            display: "block",
          }}
        >
          Precision Structures &amp; Interiors
        </p>

        <h1
          id="hero-heading"
          className="font-display font-extrabold text-white leading-tight mb-5"
          style={{ fontSize: "clamp(2.8rem, 6vw, 5rem)", color: "#EDE8DC" }}
        >
          Where Engineering
          <br />
          <span style={{ color: "#D4AF37", fontStyle: "italic" }}>
            Meets Artistry
          </span>
        </h1>

        <p
          style={{
            fontFamily: "'Montserrat', sans-serif",
            color: "rgba(237,232,220,0.75)",
            fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
            maxWidth: 520,
            margin: "0 auto 2.25rem",
            lineHeight: 1.7,
          }}
        >
          Crafting architectural and structural excellence through the perfect
          union of engineering precision and design sophistication.
        </p>

        <button
          onClick={() => scrollTo("#contact")}
          className="btn-gold text-base"
        >
          Get a Quote
        </button>
      </div>
    </section>
  );
}
