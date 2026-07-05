import { useReveal } from '../hooks/useReveal';

const projects = [
  {
    title: 'Luxury Residence',
    before: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80',
  },
  {
    title: 'Corporate Office',
    before: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&q=80',
  },
  {
    title: 'Modern Kitchen',
    before: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
    after: 'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=600&q=80',
  },
];

export default function Portfolio() {
  const ref = useReveal();

  return (
    <section id="portfolio" className="py-28 bg-[#0d1621]" aria-labelledby="portfolio-heading">
      <div className="max-w-[1200px] mx-auto px-6">
        <div ref={ref} className="reveal text-center mb-14">
          <span className="section-label">Portfolio</span>
          <h2
            id="portfolio-heading"
            className="font-display font-bold text-white"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)' }}
          >
            Before <span className="text-slate-400">vs</span>{' '}
            <span style={{ color: 'var(--gold)' }}>After</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article
              key={p.title}
              className="before-after-card group"
              aria-label={`${p.title} before and after`}
              tabIndex={0}
              onKeyDown={(e) => {
                // keyboard accessibility — toggle class on enter
                if (e.key === 'Enter') e.currentTarget.classList.toggle('hovered');
              }}
            >
              <img
                src={p.before}
                alt={`${p.title} — before renovation`}
                className="before-img w-full"
                loading="lazy"
                width={600}
                height={400}
              />
              <img
                src={p.after}
                alt={`${p.title} — after renovation`}
                className="after-img"
                loading="lazy"
                width={600}
                height={400}
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(7,14,24,0.85) 0%, transparent 55%)' }}
                aria-hidden="true"
              />
              <div className="card-label">
                <div>{p.title}</div>
                <div
                  className="card-sublabel group-hover:opacity-0 transition-opacity"
                  aria-label="Hover to compare"
                >
                  Before — Hover to Compare
                </div>
                <div
                  className="card-sublabel opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-hidden="true"
                >
                  After — Hover to Compare
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
