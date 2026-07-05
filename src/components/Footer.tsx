export default function Footer() {
  const year = new Date().getFullYear();
  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer
      className="py-8 text-center"
      style={{ background: '#070e18', borderTop: '1px solid rgba(255,255,255,0.06)' }}
      role="contentinfo"
    >
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); scrollTo('#home'); }}
          className="flex items-center gap-2"
          aria-label="Precision Structures & Interiors home"
        >
          <span className="text-xl" style={{ color: 'var(--gold)' }}>⬡</span>
          <span>
            <span className="font-display font-bold text-white">Precision</span>{' '}
            <span className="text-sm" style={{ color: 'var(--gold)' }}>Structures &amp; Interiors</span>
          </span>
        </a>
        <p className="text-xs text-slate-500">&copy; {year} All rights reserved.</p>
        <div className="flex gap-4">
          {['Facebook', 'Instagram', 'LinkedIn'].map((s) => (
            <a
              key={s}
              href={`https://${s.toLowerCase()}.com`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-slate-400 border border-slate-700 rounded px-3 py-1.5 hover:text-[#D4AF37] hover:border-[#D4AF37]/50 transition-colors"
              aria-label={`${s} profile`}
            >
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
