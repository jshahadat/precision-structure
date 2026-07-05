import { Pencil, Building2, Sofa, Hammer } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const services = [
  {
    icon: Pencil,
    title: 'Architectural Planning & 3D Visualization',
    desc: 'From conceptual sketches to photorealistic 3D renders, we bring your vision to life before a single brick is laid.',
  },
  {
    icon: Building2,
    title: 'Structural Consultancy & Engineering',
    desc: 'Comprehensive structural analysis, RCC design, and engineering consultancy that guarantees safety and compliance.',
    featured: true,
  },
  {
    icon: Sofa,
    title: 'Premium Interior Design & Execution',
    desc: 'Full-spectrum interior design services—from mood boards to turnkey execution—crafted with luxury materials and finishes.',
  },
  {
    icon: Hammer,
    title: 'Custom Furniture & Finishing',
    desc: 'Bespoke furniture designed and built to your exact specifications, featuring premium wood, upholstery, and hardware.',
  },
];

export default function Services() {
  const ref = useReveal();

  return (
    <section id="services" className="py-28 bg-[#1a2332]" aria-labelledby="services-heading">
      <div className="max-w-[1200px] mx-auto px-6">
        <div ref={ref} className="reveal text-center mb-14">
          <span className="section-label">Our Services</span>
          <h2
            id="services-heading"
            className="font-display font-bold text-white"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)' }}
          >
            Comprehensive{' '}
            <span style={{ color: 'var(--gold)' }}>Solutions</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <article
                key={s.title}
                className="rounded-xl p-7 transition-all duration-300 hover:-translate-y-1.5"
                style={{
                  background: s.featured ? 'linear-gradient(145deg,#1e2d3e,#162030)' : 'var(--navy-light)',
                  border: `1px solid ${s.featured ? 'rgba(212,175,55,0.4)' : 'rgba(255,255,255,0.07)'}`,
                }}
                aria-label={`${s.title} service`}
              >
                <Icon size={28} style={{ color: 'var(--gold)' }} className="mb-5" aria-hidden="true" />
                <h3 className="font-bold text-white text-[1rem] mb-3 leading-snug">{s.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
