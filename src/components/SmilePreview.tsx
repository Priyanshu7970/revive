import React, { useState } from 'react';
import { SlidersHorizontal, Sparkles } from 'lucide-react';
export interface SmilePreviewSectionProps {
  onOpenBooking: (treatmentTitle?: string) => void;
}

export const SmilePreviewSection: React.FC<SmilePreviewSectionProps> = ({ onOpenBooking }) => {
  const [smileSliderPos, setSmileSliderPos] = useState<number>(58);

  return (
    <section id="smile-preview" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-linear-to-br from-slate-950 via-[#08254D] to-[#0B4EA2] rounded-[2.5rem] p-7 sm:p-12 text-white shadow-2xl overflow-hidden relative">
          <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-sky-400/10 blur-3xl pointer-events-none" />

          <div className="grid lg:grid-cols-12 gap-10 items-center relative">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-white/10 text-sky-200 border border-white/15">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Interactive Smile Preview
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                See Your Digital Smile Makeover Before Treatment Starts
              </h2>
              <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed">
                Drag the comparison slider to preview how our Digital Smile Design, Laser
                Whitening, and Ultra-Thin Zirconia Veneers restore natural brightness and symmetry.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onOpenBooking('3D Digital Smile Design Scan')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm font-bold bg-[#D92626] hover:bg-[#B91C1C] text-white shadow-lg transition-all cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Book 3D Smile Scan</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-5 sm:p-6">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider mb-3">
                  <span className="text-amber-200">Before: Enamel Staining & Gaps</span>
                  <span className="text-emerald-300">After: Laser Whitening + Veneers</span>
                </div>

                <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden select-none border border-white/20 bg-slate-900">
                  {/* AFTER LAYER */}
                  <div className="absolute inset-0 bg-linear-to-b from-sky-900/40 to-slate-900 flex flex-col items-center justify-center p-4">
                    <svg viewBox="0 0 420 150" className="w-full max-w-md h-auto">
                      <path
                        d="M20 42 Q210 10 400 42 L390 62 Q210 34 30 62 Z"
                        fill="#FB7185"
                        fillOpacity="0.85"
                      />
                      {[
                        { x: 45, w: 38, h: 58 },
                        { x: 86, w: 42, h: 64 },
                        { x: 131, w: 46, h: 70 },
                        { x: 180, w: 54, h: 74 },
                        { x: 237, w: 54, h: 74 },
                        { x: 294, w: 46, h: 70 },
                        { x: 343, w: 42, h: 64 }
                      ].map((t, idx) => (
                        <rect
                          key={idx}
                          x={t.x}
                          y={48}
                          width={t.w}
                          height={t.h}
                          rx="14"
                          fill="#FFFFFF"
                          stroke="#E0F2FE"
                          strokeWidth="2"
                        />
                      ))}
                      <circle cx="205" cy="72" r="3" fill="#38BDF8" />
                      <circle cx="262" cy="76" r="2.5" fill="#38BDF8" />
                    </svg>
                    <span className="mt-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold">
                      8 Shades Brighter • Balanced Symmetry
                    </span>
                  </div>

                  {/* BEFORE LAYER */}
                  <div
                    className="absolute inset-0 bg-linear-to-b from-amber-950/70 to-slate-950 flex flex-col items-center justify-center p-4"
                    style={{ clipPath: `inset(0 ${100 - smileSliderPos}% 0 0)` }}
                  >
                    <svg viewBox="0 0 420 150" className="w-full max-w-md h-auto">
                      <path
                        d="M20 42 Q210 10 400 42 L390 62 Q210 34 30 62 Z"
                        fill="#E11D48"
                        fillOpacity="0.7"
                      />
                      {[
                        { x: 42, w: 36, h: 55, rot: -3 },
                        { x: 84, w: 40, h: 61, rot: 2 },
                        { x: 129, w: 44, h: 66, rot: -2 },
                        { x: 178, w: 51, h: 72, rot: 0 },
                        { x: 241, w: 51, h: 71, rot: 2 },
                        { x: 297, w: 44, h: 65, rot: -3 },
                        { x: 346, w: 39, h: 60, rot: 2 }
                      ].map((t, idx) => (
                        <rect
                          key={idx}
                          x={t.x}
                          y={48}
                          width={t.w}
                          height={t.h}
                          rx="12"
                          transform={`rotate(${t.rot} ${t.x + t.w / 2} 75)`}
                          fill="#FDE68A"
                          stroke="#D97706"
                          strokeWidth="1.5"
                        />
                      ))}
                    </svg>
                    <span className="mt-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-xs font-bold">
                      Before: Enamel Discoloration & Midline Gap
                    </span>
                  </div>

                  {/* Divider Line */}
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_rgba(255,255,255,0.9)] pointer-events-none"
                    style={{ left: `${smileSliderPos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white text-[#0B4EA2] shadow-lg flex items-center justify-center font-black text-xs">
                      ↔
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-300">Slide:</span>
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={smileSliderPos}
                    onChange={(e) => setSmileSliderPos(Number(e.target.value))}
                    aria-label="Compare before and after smile transformation"
                    className="w-full accent-sky-400 cursor-pointer"
                  />
                  <span className="text-xs font-extrabold text-sky-300 w-10 text-right">
                    {smileSliderPos}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};