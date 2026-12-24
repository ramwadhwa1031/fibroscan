import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Purely conceptual educational diagram illustrating transient elastography wave
 * propagation and ultrasound attenuation concepts. Intentionally avoids showing
 * simulated numeric patient readings.
 */
export const ElastographyVisualizer: React.FC = () => {
  const [mode, setMode] = useState<'stiffness' | 'steatosis'>('stiffness');

  return (
    <div className="overflow-hidden rounded-[2rem] border border-ivory/20 bg-botanical-deep p-6 text-ivory-light shadow-editorial-lg sm:p-9">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-champagne-light">
            Conceptual Diagram — No Simulated Readings
          </p>
          <h3 className="mt-1 font-serif text-[1.65rem] leading-tight text-ivory-light">
            {mode === 'stiffness' ? 'Shear Wave & Tissue Elasticity (VCTE™)' : 'Ultrasound Attenuation Concept (CAP™)'}
          </h3>
        </div>

        <div className="inline-flex rounded-full border border-ivory/20 bg-ivory/8 p-1" role="tablist" aria-label="Concept selector">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'stiffness'}
            onClick={() => setMode('stiffness')}
            className={`rounded-full px-4 py-1.5 text-[12px] font-semibold transition ${
              mode === 'stiffness' ? 'bg-champagne text-botanical-deep' : 'text-ivory/80 hover:text-ivory-light'
            }`}
          >
            Stiffness
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'steatosis'}
            onClick={() => setMode('steatosis')}
            className={`rounded-full px-4 py-1.5 text-[12px] font-semibold transition ${
              mode === 'steatosis' ? 'bg-champagne text-botanical-deep' : 'text-ivory/80 hover:text-ivory-light'
            }`}
          >
            Fat (CAP™)*
          </button>
        </div>
      </div>

      {/* Minimal architectural SVG wave animation */}
      <div className="relative mt-7 overflow-hidden rounded-[1.25rem] border border-ivory/15 bg-gradient-to-b from-botanical to-botanical-deep p-4 sm:p-6">
        <svg viewBox="0 0 600 280" className="h-auto w-full" role="img" aria-label={mode === 'stiffness' ? 'Conceptual shear wave moving through soft tissue toward a liver outline' : 'Conceptual ultrasound beam attenuation inside liver tissue'}>
          {/* Abstract handheld probe tip at top */}
          <rect x="272" y="10" width="56" height="44" rx="14" fill="#E9E2D5" fillOpacity="0.92" />
          <rect x="284" y="54" width="32" height="10" rx="5" fill="#D69A58" />

          {/* Skin & intercostal tissue layers */}
          <path d="M20 76 Q300 66 580 76" fill="none" stroke="#E9E2D5" strokeOpacity="0.32" strokeWidth="1.5" />
          <path d="M20 96 Q300 86 580 96" fill="none" stroke="#A9B8A1" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="5 6" />
          <text x="34" y="70" fill="#E9E2D5" fillOpacity="0.55" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
            SKIN SURFACE (EXTERNAL PROBE)
          </text>

          {/* Stylized anatomical liver silhouette */}
          <path
            d="M150 185c0-42 38-72 95-72 40 0 74 14 114 14 29 0 51 14 51 40 0 43-44 82-110 92-27 4-48 11-72 19-39 12-78-22-78-93z"
            fill={mode === 'stiffness' ? 'rgba(169,184,161,0.18)' : 'rgba(214,154,88,0.16)'}
            stroke={mode === 'stiffness' ? '#A9B8A1' : '#E6BC8A'}
            strokeOpacity="0.55"
            strokeWidth="1.6"
          />

          {/* Subtle animated pulses */}
          {mode === 'stiffness' ? (
            <>
              {[0, 1, 2].map((i) => (
                <motion.circle
                  key={i}
                  cx="300"
                  cy="74"
                  r="18"
                  fill="none"
                  stroke="#D69A58"
                  strokeWidth="1.8"
                  initial={{ r: 18, opacity: 0.75 }}
                  animate={{ r: 155, opacity: 0 }}
                  transition={{
                    duration: 3.1,
                    repeat: Infinity,
                    delay: i * 1.0,
                    ease: 'easeOut',
                  }}
                />
              ))}
              <motion.line
                x1="300"
                y1="66"
                x2="300"
                y2="230"
                stroke="#E9E2D5"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                strokeDasharray="4 5"
              />
              <text x="380" y="198" fill="#F2EFE8" fillOpacity="0.72" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
                Shear wave velocity
              </text>
              <text x="380" y="214" fill="#E6BC8A" fillOpacity="0.88" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
                reflects tissue elasticity
              </text>
            </>
          ) : (
            <>
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.path
                  key={i}
                  d={`M ${255 + i * 2} ${86 + i * 28} Q 300 ${96 + i * 28} ${345 - i * 2} ${86 + i * 28}`}
                  fill="none"
                  stroke="#E6BC8A"
                  strokeWidth={2.6 - i * 0.35}
                  initial={{ opacity: 0.15 }}
                  animate={{ opacity: [0.18, 0.85 - i * 0.12, 0.18] }}
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    delay: i * 0.28,
                    ease: 'easeInOut',
                  }}
                />
              ))}
              {[
                { cx: 248, cy: 175, r: 5 },
                { cx: 274, cy: 198, r: 4 },
                { cx: 318, cy: 186, r: 5.5 },
                { cx: 335, cy: 162, r: 3.5 },
                { cx: 294, cy: 160, r: 4.5 },
              ].map((dot, idx) => (
                <motion.circle
                  key={idx}
                  cx={dot.cx}
                  cy={dot.cy}
                  r={dot.r}
                  fill="#D69A58"
                  fillOpacity="0.55"
                  animate={{ opacity: [0.35, 0.78, 0.35] }}
                  transition={{ duration: 3, repeat: Infinity, delay: idx * 0.35 }}
                />
              ))}
              <text x="380" y="198" fill="#F2EFE8" fillOpacity="0.72" fontSize="11.5" fontFamily="Plus Jakarta Sans, sans-serif">
                Signal attenuation
              </text>
              <text x="380" y="214" fill="#E6BC8A" fillOpacity="0.88" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif">
                aids steatosis assessment
              </text>
            </>
          )}
        </svg>
      </div>

      <p className="mt-5 text-[13.5px] leading-relaxed text-ivory/75">
        {mode === 'stiffness'
          ? 'A gentle mechanical impulse produces a shear wave passing through the liver. Ultrasound tracking measures how quickly that wave travels, assisting clinicians in assessing tissue stiffness (kPa).'
          : '*CAP™ (Controlled Attenuation Parameter) evaluates how rapidly ultrasound energy fades across liver tissue, assisting physicians in assessing fatty change (steatosis) on compatible configurations. Confirm CAP™ availability with the centre before booking.'}
      </p>
    </div>
  );
};
