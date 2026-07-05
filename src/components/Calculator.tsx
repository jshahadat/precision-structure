import { useState, useMemo } from 'react';
import { Download } from 'lucide-react';
import {
  calculateMaterials,
  ROOM_LABELS,
  type BudgetLevel,
  type RoomType,
} from '../data/calculatorData';
import { useReveal } from '../hooks/useReveal';

const ROOM_TYPES: RoomType[] = ['living', 'bedroom', 'kitchen', 'bathroom', 'office', 'dining'];
const BUDGETS: { key: BudgetLevel; label: string }[] = [
  { key: 'economy', label: 'Economy' },
  { key: 'premium', label: 'Premium' },
  { key: 'luxury', label: 'Luxury' },
];

function fmt(n: number) {
  return '৳ ' + n.toLocaleString('en-BD');
}

export default function Calculator() {
  const [sqft, setSqft] = useState(150);
  const [roomType, setRoomType] = useState<RoomType>('living');
  const [budget, setBudget] = useState<BudgetLevel>('premium');
  const ref = useReveal();

  const rows = useMemo(
    () => calculateMaterials(roomType, sqft, budget),
    [roomType, sqft, budget]
  );

  const grandTotal = rows.reduce((s, r) => s + r.total, 0);
  const roomLabel = ROOM_LABELS[roomType];
  const budgetLabel = budget.charAt(0).toUpperCase() + budget.slice(1);

  const handlePrint = () => {
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(`
      <html><head><title>PSI Quote — ${roomLabel}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 2rem; color: #111; }
        h1 { font-size: 1.4rem; margin-bottom: 0.25rem; }
        .sub { color: #666; margin-bottom: 1.5rem; font-size: 0.85rem; }
        table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
        th { background: #0D1621; color: #D4AF37; padding: 10px 12px; text-align: left; }
        td { padding: 8px 12px; border-bottom: 1px solid #eee; }
        .total-row td { font-weight: bold; color: #D4AF37; border-top: 2px solid #D4AF37; font-size: 1rem; }
        .footer { margin-top: 2rem; font-size: 0.75rem; color: #999; }
      </style></head><body>
      <h1>Precision Structures &amp; Interiors</h1>
      <p class="sub">Material Estimate — ${roomLabel} (${budget}) — ${sqft} sqft</p>
      <table>
        <thead><tr><th>Material</th><th>Brand</th><th>QTY</th><th>Unit Price</th><th>Total</th></tr></thead>
        <tbody>
          ${rows.map(r => `<tr>
            <td>${r.name}</td><td>${r.brand}</td>
            <td>${r.qty} ${r.unit}</td>
            <td>৳ ${r.unitPrice.toLocaleString()}</td>
            <td>৳ ${r.total.toLocaleString()}</td>
          </tr>`).join('')}
          <tr class="total-row">
            <td colspan="4">GRAND TOTAL</td>
            <td>৳ ${grandTotal.toLocaleString()}</td>
          </tr>
        </tbody>
      </table>
      <p class="footer">Indicative pricing — final quote provided after on-site consultation. © 2026 Precision Structures &amp; Interiors</p>
      </body></html>`);
    win.document.close();
    win.print();
  };

  return (
    <section id="calculator" className="py-28 bg-[#0d1621]" aria-labelledby="calc-heading">
      <div className="max-w-[1200px] mx-auto px-6">
        <div ref={ref} className="reveal text-center mb-14">
          <span className="section-label">Estimate Your Project</span>
          <h2
            id="calc-heading"
            className="font-display font-bold text-white mb-4"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)' }}
          >
            Interior{' '}
            <span style={{ color: 'var(--gold)' }}>Cost Calculator</span>
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto text-sm">
            Get an instant material-level cost estimate. Enter your room size, choose a room type
            and a budget tier — we'll do the math.
          </p>
        </div>

        <div className="grid lg:grid-cols-[360px_1fr] gap-6 items-start">
          {/* --- Inputs Panel --- */}
          <div
            className="rounded-xl p-7"
            style={{ background: 'var(--navy-mid)', border: '1px solid rgba(255,255,255,0.08)' }}
            aria-label="Project inputs"
          >
            <div className="flex items-center gap-2 mb-6">
              <span style={{ color: 'var(--gold)' }}>🗒</span>
              <h3 className="font-bold text-white text-sm tracking-widest uppercase">Project Inputs</h3>
            </div>

            {/* Room size */}
            <div className="mb-5">
              <label className="block text-xs font-semibold text-slate-400 mb-2 tracking-wider uppercase" htmlFor="sqft-input">
                Room Size (SQFT)
              </label>
              <input
                id="sqft-input"
                type="number"
                min={50}
                max={5000}
                value={sqft}
                onChange={(e) => setSqft(Math.max(50, Number(e.target.value)))}
                className="form-input"
                aria-label="Room size in square feet"
              />
              <input
                type="range"
                min={50}
                max={2000}
                step={10}
                value={sqft}
                onChange={(e) => setSqft(Number(e.target.value))}
                className="w-full mt-2 accent-yellow-500"
                aria-label="Room size slider"
              />
              <div className="flex justify-between text-xs text-slate-500 mt-0.5">
                <span>50 sqft</span>
                <span>2000 sqft</span>
              </div>
            </div>

            {/* Room type */}
            <div className="mb-5">
              <label className="block text-xs font-semibold text-slate-400 mb-2 tracking-wider uppercase" htmlFor="room-type">
                Room Type
              </label>
              <select
                id="room-type"
                value={roomType}
                onChange={(e) => setRoomType(e.target.value as RoomType)}
                className="form-input"
                aria-label="Select room type"
              >
                {ROOM_TYPES.map((r) => (
                  <option key={r} value={r}>{ROOM_LABELS[r]}</option>
                ))}
              </select>
            </div>

            {/* Budget level */}
            <div className="mb-6">
              <p className="block text-xs font-semibold text-slate-400 mb-2 tracking-wider uppercase">Budget Level</p>
              <div className="flex gap-2">
                {BUDGETS.map((b) => (
                  <button
                    key={b.key}
                    onClick={() => setBudget(b.key)}
                    className="flex-1 py-2.5 rounded-md text-sm font-bold transition-all duration-200"
                    style={{
                      background: budget === b.key ? 'var(--gold)' : 'var(--navy-light)',
                      color: budget === b.key ? 'var(--navy)' : '#94a3b8',
                      border: `1px solid ${budget === b.key ? 'var(--gold)' : 'rgba(255,255,255,0.1)'}`,
                    }}
                    aria-pressed={budget === b.key}
                    aria-label={`${b.label} budget`}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Estimated total */}
            <div
              className="rounded-lg p-4"
              style={{ background: 'rgba(212,175,55,0.07)', border: '1px solid rgba(212,175,55,0.2)' }}
            >
              <p className="text-xs font-semibold text-slate-400 tracking-wider uppercase mb-1">Estimated Total</p>
              <p className="font-display font-bold text-3xl" style={{ color: 'var(--gold)' }}>
                {fmt(grandTotal)}
              </p>
              <p className="text-xs text-slate-500 mt-1">Indicative pricing — final quote provided after consultation.</p>
            </div>
          </div>

          {/* --- Results Table --- */}
          <div
            className="rounded-xl overflow-hidden"
            style={{ background: 'var(--navy-mid)', border: '1px solid rgba(255,255,255,0.08)' }}
            aria-label="Material breakdown"
          >
            {/* Table header */}
            <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
              <div>
                <span className="font-bold text-white">
                  {roomLabel}{' '}
                  <span className="font-normal italic" style={{ color: 'var(--gold)' }}>— {budgetLabel}</span>
                </span>
                <p className="text-xs text-slate-500 mt-0.5">Bill of materials for {sqft} sqft</p>
              </div>
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 text-xs font-semibold transition-opacity hover:opacity-70"
                style={{ color: 'var(--gold)' }}
                aria-label="Download quote as PDF"
              >
                <Download size={14} aria-hidden="true" />
                Request Detailed Quote
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm" role="table" aria-label="Material costs breakdown">
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                    {['Material', 'Brand', 'QTY', 'Unit Price', 'Total'].map((h) => (
                      <th
                        key={h}
                        className="px-6 py-3 text-left text-xs font-bold tracking-wider uppercase text-slate-500"
                        scope="col"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr
                      key={row.name}
                      className="transition-colors hover:bg-white/[0.02]"
                      style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                    >
                      <td className="px-6 py-4 font-semibold text-white">{row.name}</td>
                      <td className="px-6 py-4 text-slate-400">{row.brand}</td>
                      <td className="px-6 py-4 text-slate-300">
                        {row.qty}{' '}
                        <span className="text-xs text-slate-500">{row.unit}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-400">
                        <span className="text-xs">৳</span> {row.unitPrice.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 font-bold text-white">
                        <span className="text-xs">৳</span> {row.total.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr style={{ borderTop: '2px solid rgba(212,175,55,0.3)' }}>
                    <td
                      colSpan={4}
                      className="px-6 py-4 font-bold text-xs tracking-wider uppercase text-slate-400"
                    >
                      Grand Total
                    </td>
                    <td className="px-6 py-4 font-bold text-lg" style={{ color: 'var(--gold)' }}>
                      {fmt(grandTotal)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
