import { Plus, X, Zap } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  DIRECTIONS,
  generateLayout,
  PLANNER_ROOMS,
  type Direction,
  type PlannerRoomType,
} from "../data/plannerData";
import { useReveal } from "../hooks/useReveal";

interface WindowEntry {
  direction: Direction;
  widthFt: number;
}

const PAD = 36;

function drawFloorPlan(
  canvas: HTMLCanvasElement,
  lengthFt: number,
  widthFt: number,
  doorDir: Direction,
  windows: WindowEntry[],
  roomType: PlannerRoomType,
  layout: ReturnType<typeof generateLayout>,
) {
  const containerW = canvas.parentElement?.clientWidth ?? 600;
  const maxScale = Math.min(
    (containerW - PAD * 2) / lengthFt,
    (500 - PAD * 2) / widthFt,
    42,
  );
  const SCALE = Math.max(maxScale, 18);

  const W = lengthFt * SCALE + PAD * 2;
  const H = widthFt * SCALE + PAD * 2;
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = "100%";
  canvas.style.maxWidth = W + "px";

  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#111827";
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(255,255,255,0.04)";
  ctx.lineWidth = 1;
  for (let x = PAD; x <= W - PAD; x += SCALE) {
    ctx.beginPath();
    ctx.moveTo(x, PAD);
    ctx.lineTo(x, H - PAD);
    ctx.stroke();
  }
  for (let y = PAD; y <= H - PAD; y += SCALE) {
    ctx.beginPath();
    ctx.moveTo(PAD, y);
    ctx.lineTo(W - PAD, y);
    ctx.stroke();
  }

  ctx.strokeStyle = "#D4AF37";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(PAD, PAD, lengthFt * SCALE, widthFt * SCALE);

  ctx.fillStyle = "#D4AF37";
  ctx.font = `bold ${Math.max(9, SCALE * 0.28)}px 'Inter', sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText(`${lengthFt}'-0"`, PAD + (lengthFt * SCALE) / 2, PAD - 10);
  ctx.save();
  ctx.translate(PAD - 18, PAD + (widthFt * SCALE) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(`${widthFt}'-0"`, 0, 0);
  ctx.restore();

  const nx = W - PAD + 12,
    ny = PAD + 18;
  ctx.fillStyle = "#D4AF37";
  ctx.font = `bold 10px 'Inter', sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText("N", nx, ny - 14);
  ctx.beginPath();
  ctx.moveTo(nx, ny - 8);
  ctx.lineTo(nx - 4, ny + 5);
  ctx.lineTo(nx + 4, ny + 5);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(212,175,55,0.45)";
  ctx.font = `9px 'Inter', sans-serif`;
  ctx.textAlign = "right";
  ctx.fillText(`SCALE 1:50 — ${lengthFt}' × ${widthFt}'`, W - 4, H - 4);
  ctx.textAlign = "left";
  ctx.fillText(`PSI / ${roomType.toUpperCase()}-PLAN / 01`, PAD, H - 4);

  function drawDoor(dir: Direction) {
    const ds = Math.min(2.5 * SCALE, 80);
    ctx.strokeStyle = "#D4AF37";
    ctx.lineWidth = 2;
    if (dir === "South") {
      const sx = PAD + (lengthFt * SCALE) / 2 - ds / 2;
      const sy = PAD + widthFt * SCALE;
      ctx.clearRect(sx, sy - 2, ds, 5);
      ctx.fillStyle = "#111827";
      ctx.fillRect(sx, sy - 1, ds, 4);
      ctx.beginPath();
      ctx.arc(sx + ds, sy, ds, Math.PI, Math.PI * 1.5);
      ctx.stroke();
    } else if (dir === "North") {
      const sx = PAD + (lengthFt * SCALE) / 2 - ds / 2;
      ctx.clearRect(sx, PAD - 2, ds, 5);
      ctx.fillStyle = "#111827";
      ctx.fillRect(sx, PAD - 2, ds, 4);
      ctx.beginPath();
      ctx.arc(sx, PAD, ds, 0, Math.PI * 0.5);
      ctx.stroke();
    } else if (dir === "East") {
      const sy = PAD + (widthFt * SCALE) / 2 - ds / 2;
      ctx.clearRect(PAD + lengthFt * SCALE - 2, sy, 5, ds);
      ctx.fillStyle = "#111827";
      ctx.fillRect(PAD + lengthFt * SCALE - 2, sy, 4, ds);
      ctx.beginPath();
      ctx.arc(PAD + lengthFt * SCALE, sy + ds, ds, -Math.PI * 0.5, -Math.PI);
      ctx.stroke();
    } else {
      const sy = PAD + (widthFt * SCALE) / 2 - ds / 2;
      ctx.clearRect(PAD - 3, sy, 5, ds);
      ctx.fillStyle = "#111827";
      ctx.fillRect(PAD - 2, sy, 4, ds);
      ctx.beginPath();
      ctx.arc(PAD, sy, ds, 0, Math.PI * 0.5);
      ctx.stroke();
    }
  }

  function drawWindow(dir: Direction, widFt: number, idx: number) {
    const ws = widFt * SCALE;
    const offset = SCALE * 1.2 + idx * SCALE * (widFt + 1.2);
    ctx.strokeStyle = "#60a5fa";
    ctx.lineWidth = 1.5;
    if (dir === "North" || dir === "South") {
      const sx = PAD + offset;
      const sy = dir === "North" ? PAD - 3 : PAD + widthFt * SCALE - 3;
      ctx.clearRect(sx, sy, ws, 7);
      ctx.fillStyle = "#111827";
      ctx.fillRect(sx, sy, ws, 7);
      ctx.strokeRect(sx, sy, ws, 7);
      ctx.beginPath();
      ctx.moveTo(sx + ws / 2, sy);
      ctx.lineTo(sx + ws / 2, sy + 7);
      ctx.stroke();
      ctx.fillStyle = "#60a5fa";
      ctx.font = `8px 'Inter', sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(
        "WIN",
        sx + ws / 2,
        dir === "North" ? PAD - 5 : PAD + widthFt * SCALE + 12,
      );
    } else {
      const sy = PAD + offset;
      const sx = dir === "West" ? PAD - 3 : PAD + lengthFt * SCALE - 4;
      ctx.clearRect(sx, sy, 7, ws);
      ctx.fillStyle = "#111827";
      ctx.fillRect(sx, sy, 7, ws);
      ctx.strokeRect(sx, sy, 7, ws);
      ctx.beginPath();
      ctx.moveTo(sx, sy + ws / 2);
      ctx.lineTo(sx + 7, sy + ws / 2);
      ctx.stroke();
      ctx.fillStyle = "#60a5fa";
      ctx.font = `8px 'Inter', sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText(
        "WIN",
        dir === "West" ? PAD - 12 : PAD + lengthFt * SCALE + 16,
        sy + ws / 2 + 3,
      );
    }
  }

  drawDoor(doorDir);
  windows.forEach((w, i) => drawWindow(w.direction, w.widthFt, i));

  layout.furniture.forEach((item) => {
    const iW = item.wFt * SCALE;
    const iH = item.hFt * SCALE;
    const margin = SCALE * 0.3;
    let fx: number, fy: number;
    if (item.placement === "north") {
      fx = PAD + (lengthFt * SCALE - iW) / 2;
      fy = PAD + margin;
    } else if (item.placement === "south") {
      fx = PAD + (lengthFt * SCALE - iW) / 2;
      fy = PAD + widthFt * SCALE - iH - margin;
    } else if (item.placement === "east") {
      fx = PAD + lengthFt * SCALE - iW - margin;
      fy = PAD + (widthFt * SCALE - iH) / 2;
    } else if (item.placement === "west") {
      fx = PAD + margin;
      fy = PAD + (widthFt * SCALE - iH) / 2;
    } else {
      fx = PAD + (lengthFt * SCALE - iW) / 2;
      fy = PAD + (widthFt * SCALE - iH) / 2;
    }

    ctx.fillStyle = "rgba(26,35,50,0.9)";
    ctx.strokeStyle = "#D4AF37";
    ctx.lineWidth = 1.5;

    if (item.style === "hatched") {
      ctx.fillRect(fx, fy, iW, iH);
      ctx.strokeRect(fx, fy, iW, iH);
      ctx.strokeStyle = "rgba(212,175,55,0.3)";
      ctx.lineWidth = 0.7;
      for (let d = -iH; d < iW; d += 10) {
        ctx.beginPath();
        ctx.moveTo(Math.max(fx, fx + d), fy);
        ctx.lineTo(
          Math.min(fx + iW, fx + d + iH),
          Math.min(fy + iH, fy + Math.max(0, iH - d)),
        );
        ctx.stroke();
      }
    } else {
      ctx.fillRect(fx, fy, iW, iH);
      ctx.strokeStyle = "#D4AF37";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(fx, fy, iW, iH);
    }

    ctx.fillStyle = "rgba(212,175,55,0.9)";
    ctx.font = `bold ${Math.max(8, SCALE * 0.22)}px 'Inter', sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(item.label, fx + iW / 2, fy + iH / 2 + 3);
  });
}

export default function Planner() {
  const [roomType, setRoomType] = useState<PlannerRoomType>("Bedroom");
  const [lengthFt, setLengthFt] = useState(14);
  const [widthFt, setWidthFt] = useState(12);
  const [doorDir, setDoorDir] = useState<Direction>("South");
  const [windows, setWindows] = useState<WindowEntry[]>([
    { direction: "East", widthFt: 4 },
  ]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const ref = useReveal();

  const layout = generateLayout(roomType, lengthFt, widthFt, doorDir, windows);

  const render = useCallback(() => {
    if (!canvasRef.current) return;
    drawFloorPlan(
      canvasRef.current,
      lengthFt,
      widthFt,
      doorDir,
      windows,
      roomType,
      layout,
    );
  }, [lengthFt, widthFt, doorDir, windows, roomType, layout]);

  useEffect(() => {
    render();
  }, []);

  useEffect(() => {
    window.addEventListener("resize", render, { passive: true });
    return () => window.removeEventListener("resize", render);
  }, [render]);

  const addWindow = () => {
    if (windows.length >= 3) return;
    setWindows([...windows, { direction: "North", widthFt: 3 }]);
  };
  const removeWindow = (i: number) =>
    setWindows(windows.filter((_, idx) => idx !== i));
  const updateWindow = (
    i: number,
    field: keyof WindowEntry,
    val: string | number,
  ) =>
    setWindows(
      windows.map((w, idx) => (idx === i ? { ...w, [field]: val } : w)),
    );

  return (
    <section
      id="planner"
      className="py-20 bg-[#1a2332]"
      aria-labelledby="planner-heading"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div ref={ref} className="reveal text-center mb-12">
          <span className="section-label">AI Multi-Space Planner</span>
          <h2
            id="planner-heading"
            className="font-display font-bold text-white mb-4"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
          >
            Architectural Layouts
            <br />
            <span style={{ color: "var(--gold)" }}>Engineered</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
            Configure any space — bedroom, office, kitchen or living. Add up to
            three windows and a main door, and we'll generate a clearance-aware
            floor plan with engineering insights.
          </p>
        </div>

        <div className="grid lg:grid-cols-[340px_1fr] gap-5 items-start">
          {/* Input Panel */}
          <div
            className="rounded-xl p-5 sm:p-6 w-full"
            style={{
              background: "var(--navy-light)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="flex items-center gap-2 mb-5">
              <Zap
                size={15}
                style={{ color: "var(--gold)" }}
                aria-hidden="true"
              />
              <h3 className="font-bold text-white text-xs tracking-widest uppercase">
                Smart Input Panel
              </h3>
            </div>

            <div className="mb-4">
              <label
                className="block text-xs font-semibold text-slate-400 mb-2 tracking-wider uppercase"
                htmlFor="plan-room"
              >
                Room Type
              </label>
              <select
                id="plan-room"
                value={roomType}
                onChange={(e) => setRoomType(e.target.value as PlannerRoomType)}
                className="form-input"
              >
                {PLANNER_ROOMS.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <label
                  className="block text-xs font-semibold text-slate-400 mb-2 tracking-wider uppercase"
                  htmlFor="plan-len"
                >
                  Length (FT)
                </label>
                <input
                  id="plan-len"
                  type="number"
                  min={6}
                  max={50}
                  value={lengthFt}
                  onChange={(e) =>
                    setLengthFt(Math.max(6, Number(e.target.value)))
                  }
                  className="form-input"
                />
              </div>
              <div>
                <label
                  className="block text-xs font-semibold text-slate-400 mb-2 tracking-wider uppercase"
                  htmlFor="plan-wid"
                >
                  Width (FT)
                </label>
                <input
                  id="plan-wid"
                  type="number"
                  min={6}
                  max={50}
                  value={widthFt}
                  onChange={(e) =>
                    setWidthFt(Math.max(6, Number(e.target.value)))
                  }
                  className="form-input"
                />
              </div>
            </div>

            <div className="mb-4">
              <label
                className="block text-xs font-semibold text-slate-400 mb-2 tracking-wider uppercase"
                htmlFor="plan-door"
              >
                Main Door
              </label>
              <select
                id="plan-door"
                value={doorDir}
                onChange={(e) => setDoorDir(e.target.value as Direction)}
                className="form-input"
              >
                {DIRECTIONS.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>

            <div className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-slate-400 tracking-wider uppercase">
                  Windows ({windows.length}/3)
                </p>
                {windows.length < 3 && (
                  <button
                    onClick={addWindow}
                    className="flex items-center gap-1 text-xs font-semibold transition-opacity hover:opacity-70"
                    style={{ color: "var(--gold)" }}
                    aria-label="Add window"
                  >
                    <Plus size={12} /> Add Window
                  </button>
                )}
              </div>
              {windows.map((w, i) => (
                <div key={i} className="flex gap-2 mb-2 items-center">
                  <select
                    value={w.direction}
                    onChange={(e) =>
                      updateWindow(i, "direction", e.target.value)
                    }
                    className="form-input flex-1 min-w-0"
                    aria-label={`Window ${i + 1} direction`}
                  >
                    {DIRECTIONS.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={2}
                    max={10}
                    value={w.widthFt}
                    onChange={(e) =>
                      updateWindow(i, "widthFt", Number(e.target.value))
                    }
                    className="form-input text-center"
                    style={{ width: 56 }}
                    aria-label={`Window ${i + 1} width`}
                  />
                  <button
                    onClick={() => removeWindow(i)}
                    className="text-slate-500 hover:text-red-400 transition-colors p-1 flex-shrink-0"
                    aria-label={`Remove window ${i + 1}`}
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
              {windows.length === 0 && (
                <p className="text-xs text-slate-600 italic">
                  No windows added.
                </p>
              )}
            </div>

            <button
              onClick={render}
              className="btn-gold w-full justify-center gap-2"
            >
              <Zap size={15} aria-hidden="true" />
              Generate Architectural Layout
            </button>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-4 min-w-0">
            <div
              className="rounded-xl overflow-hidden"
              style={{
                background: "#0a1520",
                border: "1px solid rgba(212,175,55,0.2)",
              }}
            >
              <div
                className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-bold tracking-widest uppercase"
                style={{
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  color: "rgba(212,175,55,0.6)",
                }}
              >
                <span>PSI / {roomType.toUpperCase()}-PLAN / 01</span>
                <span>
                  SCALE 1:50 — {lengthFt}' × {widthFt}'
                </span>
              </div>
              <div ref={canvasWrapRef} className="overflow-x-auto p-2">
                <canvas
                  ref={canvasRef}
                  role="img"
                  aria-label={`${roomType} floor plan, ${lengthFt} by ${widthFt} feet`}
                  style={{ display: "block", maxWidth: "100%" }}
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div
                className="rounded-xl p-5 min-w-0"
                style={{
                  background: "var(--navy-light)",
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div className="flex items-center gap-2 mb-4">
                  <Zap
                    size={13}
                    style={{ color: "var(--gold)" }}
                    aria-hidden="true"
                  />
                  <span
                    className="text-xs font-bold tracking-widest uppercase"
                    style={{ color: "var(--gold)" }}
                  >
                    AI Engineering Insights
                  </span>
                </div>
                <ol className="space-y-3">
                  {layout.insights.map((insight, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm text-slate-300 leading-relaxed"
                    >
                      <span className="insight-num flex-shrink-0">
                        0{i + 1}
                      </span>
                      <span className="min-w-0 break-words">{insight}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div
                className="rounded-xl overflow-hidden relative"
                style={{
                  minHeight: 200,
                  border: "1px solid rgba(255,255,255,0.07)",
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(rgba(10,21,32,0.3),rgba(10,21,32,0.5)), url(https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80) center/cover",
                  }}
                  aria-hidden="true"
                />
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <div
                    className="inline-flex items-center gap-1.5 mb-2 px-2 py-1 rounded text-xs font-bold tracking-widest uppercase self-start"
                    style={{
                      background: "rgba(212,175,55,0.15)",
                      color: "var(--gold)",
                      border: "1px solid rgba(212,175,55,0.3)",
                    }}
                  >
                    3D Perspective
                  </div>
                  <h4 className="font-bold text-white text-sm sm:text-base">
                    {roomType} — Perspective View
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Render Preview · Walkthrough on Request
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
