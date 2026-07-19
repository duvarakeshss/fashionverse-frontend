import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ═══════════════════════════════════════════════════════════════
   TYPES & TIMING
   ═══════════════════════════════════════════════════════════════ */

type Phase = 'empty' | 'assembling' | 'dressed' | 'dissolving';

const TIMING = {
  empty: 1800,
  layerStagger: 1500,
  dressed: 3200,
  dissolve: 1000,
  gap: 800,
} as const;

interface LayerDef {
  id: string;
  type: 'top' | 'over' | 'bottom' | 'shoes' | 'watch';
  neckline?: 'crew' | 'collar' | 'turtle';
  overLength?: 'hip' | 'knee';
  fill: string;
  stroke: string;
  entryOffset: { x: number; y: number };
  particleCenter: { x: number; y: number };
}

interface OutfitDef {
  id: string;
  label: string;
  layers: LayerDef[];
}

/* ═══════════════════════════════════════════════════════════════
   OUTFIT DEFINITIONS
   Three complete outfits with layered assembly.
   ═══════════════════════════════════════════════════════════════ */

const outfits: OutfitDef[] = [
  {
    id: 'smart-casual',
    label: 'Smart Casual',
    layers: [
      {
        id: 'tee', type: 'top', neckline: 'crew',
        fill: 'hsl(40 8% 84%)', stroke: 'hsl(40 5% 68%)',
        entryOffset: { x: 0, y: -16 }, particleCenter: { x: 100, y: 155 },
      },
      {
        id: 'chinos', type: 'bottom',
        fill: 'hsl(35 28% 52%)', stroke: 'hsl(35 18% 40%)',
        entryOffset: { x: 0, y: 14 }, particleCenter: { x: 100, y: 340 },
      },
      {
        id: 'sneakers', type: 'shoes',
        fill: 'hsl(0 0% 88%)', stroke: 'hsl(0 0% 68%)',
        entryOffset: { x: 0, y: 10 }, particleCenter: { x: 100, y: 458 },
      },
      {
        id: 'watch', type: 'watch',
        fill: 'hsl(0 0% 62%)', stroke: 'hsl(0 0% 45%)',
        entryOffset: { x: -10, y: 0 }, particleCenter: { x: 48, y: 215 },
      },
    ],
  },
  {
    id: 'business',
    label: 'Business',
    layers: [
      {
        id: 'shirt', type: 'top', neckline: 'collar',
        fill: 'hsl(210 16% 76%)', stroke: 'hsl(210 12% 58%)',
        entryOffset: { x: 0, y: -16 }, particleCenter: { x: 100, y: 155 },
      },
      {
        id: 'trousers', type: 'bottom',
        fill: 'hsl(0 0% 22%)', stroke: 'hsl(0 0% 34%)',
        entryOffset: { x: 0, y: 14 }, particleCenter: { x: 100, y: 340 },
      },
      {
        id: 'blazer', type: 'over', overLength: 'hip',
        fill: 'hsl(220 26% 24%)', stroke: 'hsl(220 18% 36%)',
        entryOffset: { x: 0, y: -12 }, particleCenter: { x: 100, y: 170 },
      },
      {
        id: 'oxfords', type: 'shoes',
        fill: 'hsl(25 35% 30%)', stroke: 'hsl(25 22% 20%)',
        entryOffset: { x: 0, y: 10 }, particleCenter: { x: 100, y: 458 },
      },
    ],
  },
  {
    id: 'evening',
    label: 'Evening',
    layers: [
      {
        id: 'turtleneck', type: 'top', neckline: 'turtle',
        fill: 'hsl(0 0% 18%)', stroke: 'hsl(0 0% 30%)',
        entryOffset: { x: 0, y: -14 }, particleCenter: { x: 100, y: 155 },
      },
      {
        id: 'dark-trousers', type: 'bottom',
        fill: 'hsl(220 6% 18%)', stroke: 'hsl(220 4% 28%)',
        entryOffset: { x: 0, y: 14 }, particleCenter: { x: 100, y: 340 },
      },
      {
        id: 'overcoat', type: 'over', overLength: 'knee',
        fill: 'hsl(35 30% 50%)', stroke: 'hsl(35 22% 36%)',
        entryOffset: { x: 8, y: -8 }, particleCenter: { x: 100, y: 220 },
      },
      {
        id: 'boots', type: 'shoes',
        fill: 'hsl(20 20% 20%)', stroke: 'hsl(20 12% 32%)',
        entryOffset: { x: 0, y: 10 }, particleCenter: { x: 100, y: 458 },
      },
    ],
  },
];

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
   Premium mannequin with layered clothing assembly.
   ═══════════════════════════════════════════════════════════════ */

export function MannequinScene() {
  const [outfitIndex, setOutfitIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>('empty');
  const [layerCount, setLayerCount] = useState(0);

  const outfit = outfits[outfitIndex];

  /* Phase state machine */
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    switch (phase) {
      case 'empty':
        timer = setTimeout(() => {
          setLayerCount(0);
          setPhase('assembling');
        }, TIMING.empty);
        break;

      case 'assembling':
        if (layerCount < outfit.layers.length) {
          timer = setTimeout(
            () => setLayerCount((p) => p + 1),
            layerCount === 0 ? 400 : TIMING.layerStagger,
          );
        } else {
          timer = setTimeout(() => setPhase('dressed'), 600);
        }
        break;

      case 'dressed':
        timer = setTimeout(() => setPhase('dissolving'), TIMING.dressed);
        break;

      case 'dissolving':
        timer = setTimeout(() => {
          setOutfitIndex((p) => (p + 1) % outfits.length);
          setLayerCount(0);
          setPhase('empty');
        }, TIMING.dissolve + TIMING.gap);
        break;
    }

    return () => clearTimeout(timer);
  }, [phase, layerCount, outfit.layers.length]);

  return (
    <div className="mannequin-scene">
      {/* Warm boutique spotlight */}
      <div className="mannequin-scene__spotlight" />

      {/* Subtle 3D rotation stage */}
      <div className="mannequin-scene__stage">
        <div className="mannequin-scene__rotator">
          <svg
            className="mannequin-scene__svg"
            viewBox="0 0 200 480"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Matte body gradient — rim-lit from right */}
              <linearGradient id="body-fill" x1="0.1" y1="0" x2="0.95" y2="0">
                <stop offset="0%" stopColor="hsl(0 0% 6%)" />
                <stop offset="50%" stopColor="hsl(0 0% 10%)" />
                <stop offset="88%" stopColor="hsl(0 0% 14%)" />
                <stop offset="100%" stopColor="hsl(30 6% 19%)" />
              </linearGradient>

              {/* Warm highlight from above */}
              <radialGradient id="body-light" cx="0.5" cy="0.08" r="0.45">
                <stop offset="0%" stopColor="hsl(38 22% 42% / 0.06)" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>

            {/* Premium mannequin body */}
            <PremiumMannequin />

            {/* Top-down spotlight overlay */}
            <rect x="0" y="0" width="200" height="480" fill="url(#body-light)" />

            {/* Assembly particles — play when a new layer appears */}
            {phase === 'assembling' && layerCount > 0 && (
              <AssemblyParticles
                key={`p-${outfit.id}-${layerCount}`}
                center={outfit.layers[layerCount - 1].particleCenter}
              />
            )}

            {/* Clothing layers */}
            {outfit.layers.map((layer, i) => {
              const isVisible =
                (phase === 'assembling' && i < layerCount) || phase === 'dressed';
              const isDissolving = phase === 'dissolving';

              return (
                <motion.g
                  key={`${outfit.id}-${layer.id}`}
                  animate={
                    isVisible
                      ? { opacity: 1, x: 0, y: 0 }
                      : isDissolving
                        ? { opacity: 0, y: -6 }
                        : { opacity: 0, x: layer.entryOffset.x, y: layer.entryOffset.y }
                  }
                  transition={{
                    duration: isVisible ? 1.2 : isDissolving ? 0.9 : 0,
                    ease: [0.22, 1.0, 0.36, 1.0],
                    delay: isDissolving ? i * 0.08 : 0,
                  }}
                >
                  <GarmentLayer layer={layer} />
                </motion.g>
              );
            })}

            {/* Stand */}
            <ellipse
              cx="100" cy="468" rx="42" ry="4"
              fill="hsl(0 0% 7%)"
              stroke="hsl(0 0% 14% / 0.4)"
              strokeWidth="0.4"
            />
          </svg>
        </div>
      </div>

      {/* Outfit label */}
      <div className="mannequin-scene__label-area">
        <AnimatePresence mode="wait">
          <motion.span
            key={outfit.id}
            className="mannequin-scene__outfit-label"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.5 }}
          >
            {outfit.label}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Floor reflection */}
      <div className="mannequin-scene__floor" />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PREMIUM MANNEQUIN — Matte black sculpture silhouette.
   Featureless, smooth, realistic proportions.
   All parts share the same gradient for a unified form.
   ═══════════════════════════════════════════════════════════════ */

function PremiumMannequin() {
  const f = 'url(#body-fill)';
  return (
    <g>
      {/* Head — smooth featureless oval */}
      <ellipse cx="100" cy="38" rx="18" ry="24" fill={f} />

      {/* Neck — elegant, thin */}
      <path
        d="M94 58 L94 85 L106 85 L106 58
           C106 56, 103 55, 100 55 C97 55, 94 56, 94 58 Z"
        fill={f}
      />

      {/* Torso — shoulders, chest, waist */}
      <path
        d="M94 83
           C72 87, 46 98, 36 110
           L32 114
           C30 118, 34 120, 38 118
           L50 114
           C56 112, 58 116, 58 120
           L56 202
           C56 214, 66 220, 78 222
           L122 222
           C134 220, 144 214, 144 202
           L146 120
           C146 116, 148 112, 154 114
           L166 118
           C170 120, 174 118, 172 114
           L168 110
           C158 98, 132 87, 106 83
           Z"
        fill={f}
      />

      {/* Left arm */}
      <path
        d="M58 118
           C56 134, 52 158, 50 178
           C48 198, 47 210, 47 216
           C46 222, 49 226, 53 226
           C57 226, 59 222, 59 216
           L60 198
           C62 178, 63 155, 62 134
           Z"
        fill={f}
      />

      {/* Right arm */}
      <path
        d="M146 118
           C148 134, 152 158, 154 178
           C156 198, 157 210, 157 216
           C158 222, 155 226, 151 226
           C147 226, 145 222, 145 216
           L144 198
           C142 178, 141 155, 142 134
           Z"
        fill={f}
      />

      {/* Hips & pelvis */}
      <path
        d="M78 220
           C72 228, 66 240, 65 252
           L65 260
           C66 270, 74 276, 82 278
           L118 278
           C126 276, 134 270, 135 260
           L135 252
           C134 240, 128 228, 122 220
           Z"
        fill={f}
      />

      {/* Left leg */}
      <path
        d="M82 276
           C78 298, 74 328, 72 348
           C70 372, 68 398, 66 418
           C64 432, 62 443, 60 450
           C58 456, 56 460, 56 462
           L88 462
           C88 460, 86 456, 86 450
           C84 443, 84 432, 86 418
           C88 398, 90 372, 92 348
           C94 328, 94 298, 94 276
           Z"
        fill={f}
      />

      {/* Right leg */}
      <path
        d="M118 276
           C122 298, 126 328, 128 348
           C130 372, 132 398, 134 418
           C136 432, 138 443, 140 450
           C142 456, 144 460, 144 462
           L112 462
           C112 460, 114 456, 114 450
           C116 443, 116 432, 114 418
           C112 398, 110 372, 108 348
           C106 328, 106 298, 106 276
           Z"
        fill={f}
      />
    </g>
  );
}

/* ═══════════════════════════════════════════════════════════════
   GARMENT LAYER ROUTER
   ═══════════════════════════════════════════════════════════════ */

function GarmentLayer({ layer }: { layer: LayerDef }) {
  switch (layer.type) {
    case 'top':
      return <TopGarment neckline={layer.neckline ?? 'crew'} fill={layer.fill} stroke={layer.stroke} />;
    case 'over':
      return <OverGarment length={layer.overLength ?? 'hip'} fill={layer.fill} stroke={layer.stroke} />;
    case 'bottom':
      return <BottomGarment fill={layer.fill} stroke={layer.stroke} />;
    case 'shoes':
      return <ShoeGarment fill={layer.fill} stroke={layer.stroke} />;
    case 'watch':
      return <WatchAccessory fill={layer.fill} stroke={layer.stroke} />;
  }
}

/* ═══════════════════════════════════════════════════════════════
   GARMENT COMPONENTS — SVG overlays on the mannequin body.
   ═══════════════════════════════════════════════════════════════ */

/* ─── Top: T-shirt / Dress shirt / Turtleneck ─── */
function TopGarment({
  neckline,
  fill,
  stroke,
}: {
  neckline: 'crew' | 'collar' | 'turtle';
  fill: string;
  stroke: string;
}) {
  return (
    <g>
      {/* Main body */}
      <path
        d={`
          M94 85
          C70 89, 46 99, 36 110
          L38 136
          L57 127
          L54 214
          C56 220, 74 224, 100 225
          C126 224, 144 220, 146 214
          L149 127
          L168 136
          L170 110
          C160 99, 136 89, 106 85
          C104 82, 97 82, 94 85
          Z
        `}
        fill={fill}
        stroke={stroke}
        strokeWidth="0.5"
      />

      {/* Collar variants */}
      {neckline === 'crew' && (
        <path
          d="M94 85 C97 81, 104 81, 106 85"
          fill="none" stroke={stroke} strokeWidth="0.7"
        />
      )}

      {neckline === 'collar' && (
        <g>
          <path
            d="M94 83 L89 95 L96 90 L100 97 L104 90 L111 95 L106 83"
            fill={fill} stroke={stroke} strokeWidth="0.5"
          />
          <line x1="100" y1="97" x2="100" y2="222" stroke={stroke} strokeWidth="0.3" opacity="0.35" />
          {[116, 138, 160, 182].map((cy) => (
            <circle key={cy} cx={100} cy={cy} r={1.3} fill={stroke} opacity="0.25" />
          ))}
        </g>
      )}

      {neckline === 'turtle' && (
        <rect
          x="93" y="76" width="14" height="11" rx="3"
          fill={fill} stroke={stroke} strokeWidth="0.5"
        />
      )}

      {/* Bottom hem */}
      <path
        d="M54 214 C66 222, 86 225, 100 225 C114 225, 134 222, 146 214"
        fill="none" stroke={stroke} strokeWidth="0.35" opacity="0.4"
      />
    </g>
  );
}

/* ─── Over: Blazer (hip) / Overcoat (knee) ─── */
function OverGarment({
  length,
  fill,
  stroke,
}: {
  length: 'hip' | 'knee';
  fill: string;
  stroke: string;
}) {
  const by = length === 'hip' ? 248 : 355;

  return (
    <g>
      {/* Main body */}
      <path
        d={`
          M92 83
          C64 87, 34 100, 28 112
          L24 116
          C22 120, 26 122, 30 120
          L44 116
          C50 114, 52 118, 50 122
          L46 ${by}
          C48 ${by + 6}, 70 ${by + 10}, 100 ${by + 10}
          C130 ${by + 10}, 152 ${by + 6}, 154 ${by}
          L154 122
          C152 118, 154 114, 160 116
          L174 120
          C178 122, 182 120, 180 116
          L176 112
          C170 100, 140 87, 108 83
          Z
        `}
        fill={fill}
        stroke={stroke}
        strokeWidth="0.5"
      />

      {/* Lapels */}
      <path
        d="M94 83 L84 104 L95 140 L100 130 L100 96 Z"
        fill={fill} stroke={stroke} strokeWidth="0.5" opacity="0.85"
      />
      <path
        d="M106 83 L116 104 L105 140 L100 130 L100 96 Z"
        fill={fill} stroke={stroke} strokeWidth="0.5" opacity="0.85"
      />

      {/* Lapel highlight */}
      <path d="M95 87 L87 106 L96 136" fill="none" stroke="hsl(0 0% 100% / 0.06)" strokeWidth="0.4" />
      <path d="M105 87 L113 106 L104 136" fill="none" stroke="hsl(0 0% 100% / 0.06)" strokeWidth="0.4" />

      {/* Buttons */}
      <circle cx="100" cy="155" r="1.6" fill={stroke} opacity="0.3" />
      <circle cx="100" cy="178" r="1.6" fill={stroke} opacity="0.3" />
      {length === 'knee' && <circle cx="100" cy="201" r="1.6" fill={stroke} opacity="0.3" />}

      {/* Pockets */}
      <line x1="60" y1="188" x2="80" y2="188" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
      <line x1="120" y1="188" x2="140" y2="188" stroke={stroke} strokeWidth="0.4" opacity="0.25" />
    </g>
  );
}

/* ─── Bottom: Trousers ─── */
function BottomGarment({ fill, stroke }: { fill: string; stroke: string }) {
  return (
    <g>
      {/* Waistband */}
      <path
        d="M70 216 C66 228, 64 244, 64 256
           L136 256 C136 244, 134 228, 130 216 Z"
        fill={fill} stroke={stroke} strokeWidth="0.5"
      />

      {/* Left leg */}
      <path
        d="M64 254
           L62 275 L60 340 L58 415 L56 440 L56 450
           L90 450 L90 440 L88 415 L90 340 L94 275 L96 254
           Z"
        fill={fill} stroke={stroke} strokeWidth="0.5"
      />

      {/* Right leg */}
      <path
        d="M104 254
           L106 275 L108 340 L110 415 L112 440 L112 450
           L144 450 L144 440 L142 415 L140 340 L138 275 L136 254
           Z"
        fill={fill} stroke={stroke} strokeWidth="0.5"
      />

      {/* Waistband line */}
      <line x1="70" y1="218" x2="130" y2="218" stroke={stroke} strokeWidth="0.4" opacity="0.4" />

      {/* Center creases */}
      <line x1="78" y1="258" x2="72" y2="445" stroke={stroke} strokeWidth="0.25" opacity="0.15" />
      <line x1="122" y1="258" x2="128" y2="445" stroke={stroke} strokeWidth="0.25" opacity="0.15" />

      {/* Cuffs */}
      <line x1="56" y1="447" x2="90" y2="447" stroke={stroke} strokeWidth="0.35" opacity="0.25" />
      <line x1="112" y1="447" x2="144" y2="447" stroke={stroke} strokeWidth="0.35" opacity="0.25" />
    </g>
  );
}

/* ─── Shoes ─── */
function ShoeGarment({ fill, stroke }: { fill: string; stroke: string }) {
  return (
    <g>
      {/* Left shoe */}
      <path
        d="M56 455 C54 452, 48 451, 44 453
           C40 455, 38 458, 38 461
           L38 464 C40 467, 52 468, 66 468
           L86 468 C90 468, 92 466, 92 464
           L92 461 C92 458, 90 455, 88 455 Z"
        fill={fill} stroke={stroke} strokeWidth="0.5"
      />
      <line x1="40" y1="465" x2="90" y2="465" stroke={stroke} strokeWidth="0.3" opacity="0.3" />

      {/* Right shoe */}
      <path
        d="M144 455 C146 452, 152 451, 156 453
           C160 455, 162 458, 162 461
           L162 464 C160 467, 148 468, 134 468
           L114 468 C110 468, 108 466, 108 464
           L108 461 C108 458, 110 455, 112 455 Z"
        fill={fill} stroke={stroke} strokeWidth="0.5"
      />
      <line x1="110" y1="465" x2="160" y2="465" stroke={stroke} strokeWidth="0.3" opacity="0.3" />
    </g>
  );
}

/* ─── Watch ─── */
function WatchAccessory({ fill, stroke }: { fill: string; stroke: string }) {
  return (
    <g>
      <rect x="44" y="210" width="9" height="9" rx="1.5" fill={fill} stroke={stroke} strokeWidth="0.4" />
      <rect x="53" y="213" width="1.5" height="3" rx="0.5" fill={stroke} opacity="0.4" />
      <rect x="46" y="205" width="5" height="5" rx="1" fill={stroke} opacity="0.3" />
      <rect x="46" y="219" width="5" height="5" rx="1" fill={stroke} opacity="0.3" />
    </g>
  );
}

/* ═══════════════════════════════════════════════════════════════
   ASSEMBLY PARTICLES — converging dots that simulate
   fabric materializing from particles before each garment.
   ═══════════════════════════════════════════════════════════════ */

function AssemblyParticles({ center }: { center: { x: number; y: number } }) {
  const particles = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => {
      const angle = (i / 8) * Math.PI * 2;
      const dist = 28 + (i % 3) * 10;
      return {
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist,
        delay: i * 0.04,
        r: 0.8 + (i % 2) * 0.4,
      };
    });
  }, []);

  return (
    <g>
      {particles.map((p, i) => (
        <motion.circle
          key={i}
          cx={center.x}
          cy={center.y}
          r={p.r}
          fill="hsl(38 30% 60% / 0.35)"
          initial={{ x: p.dx, y: p.dy, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: [0, 0.5, 0] }}
          transition={{
            duration: 0.7,
            delay: p.delay,
            ease: [0.22, 1.0, 0.36, 1.0],
          }}
        />
      ))}
    </g>
  );
}
