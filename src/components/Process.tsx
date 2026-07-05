import { MessageSquare, Palette, Settings, Key } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const steps = [
  {
    icon: MessageSquare,
    num: 1,
    title: 'Consultation',
    desc: 'We listen, understand your vision, and define the project scope.',
  },
  {
    icon: Palette,
    num: 2,
    title: 'Design',
    desc: 'Architectural plans, 3D visualizations, and material selection.',
  },
  {
    icon: Settings,
    num: 3,
    title: 'Precision Engineering',
    desc: 'Structural calculations, approvals, and meticulous execution.',
  },
  {
    icon: Key,
    num: 4,
    title: 'Handover',
    desc: 'Quality inspection, finishing touches, and seamless delivery.',
  },
];

export default function Process() {
  const ref = useReveal();

  return (
    <section id="process" className="py-28 bg-[#1a2332]" aria-labelledby="process-heading">
      <div className="max-w-[1200px] mx-auto px-6">
        <div ref={ref} className="reveal text-center mb-16">
          <span className="section-label">Our Process</span>
          <h2
            id="process-heading"
            className="font-display font-bold text-white"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)' }}
          >
            How We{' '}
            <span style={{ color: 'var(--gold)' }}>Deliver</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="text-center">
                <div className="process-step-icon mb-5">
                  <Icon size={24} style={{ color: 'var(--gold)' }} aria-hidden="true" />
                  <span className="step-num" aria-label={`Step ${step.num}`}>{step.num}</span>
                </div>
                <h3
                  className="font-bold text-white text-base mb-2"
                  style={{ color: step.num % 2 === 0 ? 'var(--gold)' : 'white' }}
                >
                  {step.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
