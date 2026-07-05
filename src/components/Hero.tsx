export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="hero-bg relative min-h-screen flex items-center justify-center text-center"
      aria-labelledby="hero-heading"
    >
      <div className="relative z-10 px-6 max-w-3xl mx-auto">
        <p className="section-label mb-4 tracking-[0.22em]">
          Precision Structures &amp; Interiors
        </p>
        <h1
          id="hero-heading"
          className="font-display font-extrabold text-white leading-tight mb-5"
          style={{ fontSize: 'clamp(2.6rem, 6vw, 4.5rem)' }}
        >
          Where Engineering<br />
          <span style={{ color: 'var(--gold)', fontStyle: 'italic' }}>Meets Artistry</span>
        </h1>
        <p className="text-slate-300 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
          Crafting architectural and structural excellence through the perfect union
          of engineering precision and design sophistication.
        </p>
        <button
          onClick={() => scrollTo('#contact')}
          className="btn-gold text-base"
        >
          Get a Quote
        </button>
      </div>
    </section>
  );
}
