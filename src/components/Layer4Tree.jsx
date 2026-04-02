import React from 'react';
import { colors, fonts, typeColor } from '../styles/tokens';

/**
 * Layer4Tree — SVG syntactic tree for Surah Al-Baqarah 2:26.
 *
 * Faithfully reproduces Nusrat's hand-drawn PDF tree:
 *
 *   جملة اسمية (إنَّ sentence)
 *     ├── إِنَّ           [حرف توكيد ونصب]
 *     ├── ٱللَّهَ         [اسم إنَّ]
 *     └── خبر إنَّ ─ جملة فعلية
 *           ├── لَا        [حرف نافية]
 *           └── يَسْتَحْيِي [فعل مضارع, فاعل: ضمير مستتر هو]
 *                 └── مفعول به ─ مصدر مؤول
 *                       ├── أَن      [حرف مصدر ونصب]
 *                       └── يَضْرِبَ  [فعل مضارع منصوب, فاعل: ضمير مستتر هو]
 *                             └── مَثَلًا   [مفعول به]
 *                                   ├── مَّا       [صلة زائدة]
 *                                   └── بَعُوضَةً  [بدل من مثل]
 *
 * Design decisions:
 * - 700 × 520 SVG canvas with horizontal overflow allowed
 * - Nodes laid out RTL: إنَّ far right, verbal subtree left
 * - Quadratic bezier curves for all edges; labels at curve midpoints
 * - Dashed sentence grouping boxes: جملة اسمية, جملة فعلية, مصدر مؤول
 * - Selected word gets a gold ring (no fill change — accessible)
 * - All Arabic text: Amiri, serif
 */

// ── Canvas ──────────────────────────────────────────────────────────────────
const SVG_W = 700;
const SVG_H = 520;

// ── Node dimensions ──────────────────────────────────────────────────────────
const NW = 84;   // node width
const NH = 36;   // node height
const NR = 7;    // corner radius

// ── Colors ───────────────────────────────────────────────────────────────────
const C_VERB     = '#2E7D32';
const C_NOUN     = '#1565C0';
const C_PARTICLE = '#E68A00';
const C_EDGE     = 'rgba(90,74,42,0.55)';
const C_LABEL    = '#5a4a2a';
const C_GOLD_RING = '#C8A45A';
const C_BOX_OUTER = 'rgba(90,74,42,0.45)';
const C_BOX_VERB  = 'rgba(46,125,50,0.50)';
const C_BOX_MASD  = 'rgba(46,125,50,0.38)';

// ── Node registry ─────────────────────────────────────────────────────────────
// Each node: { id, arabic, role (Arabic), color, cx, cy }
// cx/cy = centre of node rectangle; rect drawn at (cx-NW/2, cy-NH/2)
const NODES = [
  // Row 1 — إنَّ level (y=90) — RTL: إنَّ rightmost
  { id: 0, arabic: 'إِنَّ',       role: 'حرف توكيد ونصب', color: C_PARTICLE, cx: 614, cy: 90  },
  { id: 1, arabic: 'ٱللَّهَ',     role: 'اسم إنَّ',        color: C_NOUN,     cx: 484, cy: 90  },

  // Row 2 — جملة فعلية level (y=210) — لَا right, يَسْتَحْيِي left
  { id: 2, arabic: 'لَا',         role: 'حرف نافية',       color: C_PARTICLE, cx: 330, cy: 210 },
  { id: 3, arabic: 'يَسْتَحْيِي', role: 'فعل مضارع',       color: C_VERB,     cx: 170, cy: 210 },

  // Row 3 — مصدر مؤول level (y=315) — أَن right, يَضْرِبَ left
  { id: 4, arabic: 'أَن',         role: 'حرف مصدر ونصب',   color: C_PARTICLE, cx: 320, cy: 315 },
  { id: 5, arabic: 'يَضْرِبَ',    role: 'فعل مضارع منصوب', color: C_VERB,     cx: 160, cy: 315 },

  // Row 4 — مَثَلًا (y=415)
  { id: 6, arabic: 'مَثَلًا',     role: 'مفعول به',         color: C_NOUN,     cx: 160, cy: 415 },

  // Row 5 — مَّا right, بَعُوضَةً left (y=490) — drawn as leaves below مَثَلًا
  { id: 7, arabic: 'مَّا',        role: 'صلة زائدة',        color: C_PARTICLE, cx: 255, cy: 490 },
  { id: 8, arabic: 'بَعُوضَةً',   role: 'بدل من مثل',       color: C_NOUN,     cx:  65, cy: 490 },
];

// ── Sentence grouping boxes ──────────────────────────────────────────────────
// Each: { label, x, y, w, h, stroke } — drawn in dashed style
const BOXES = [
  {
    // Outer جملة اسمية — wraps all nodes in rows 1–5
    label: 'جملة اسمية',
    x: 18, y: 22, w: 660, h: 480,
    stroke: C_BOX_OUTER,
  },
  {
    // جملة فعلية — خبر إنَّ (لَا + يَسْتَحْيِي + everything below)
    label: 'جملة فعلية — خبر إنَّ',
    x: 24, y: 160, w: 366, h: 332,
    stroke: C_BOX_VERB,
  },
  {
    // مصدر مؤول (أَن + يَضْرِبَ and below)
    label: 'مصدر مؤول',
    x: 30, y: 268, w: 346, h: 234,
    stroke: C_BOX_MASD,
  },
];

// ── Edge definitions ─────────────────────────────────────────────────────────
// [ fromId, toId, arabicLabel, ctrlYOffset ]
// ctrlYOffset: how far below the midpoint the bezier control point sits
const EDGES = [
  // إنَّ sentence → children
  [0, 1, 'اسم إنَّ',     60],   // إنَّ → ٱللَّهَ
  [0, 3, 'خبر إنَّ',    120],   // إنَّ → يَسْتَحْيِي (long arc)

  // جملة فعلية interior
  [2, 3, 'لا نافية',     50],   // لَا → يَسْتَحْيِي

  // يَسْتَحْيِي → مصدر مؤول
  [3, 5, 'مفعول به',     70],   // يَسْتَحْيِي → يَضْرِبَ (via مصدر مؤول)

  // مصدر مؤول interior
  [4, 5, 'مصدر مؤول',    55],   // أَن → يَضْرِبَ

  // يَضْرِبَ → مَثَلًا
  [5, 6, 'مفعول به',     55],   // يَضْرِبَ → مَثَلًا

  // مَثَلًا → leaves
  [6, 7, 'صلة زائدة',    45],   // مَثَلًا → مَّا
  [6, 8, 'بدل',          55],   // مَثَلًا → بَعُوضَةً
];

// ── Bezier helpers ────────────────────────────────────────────────────────────

/** SVG path string for a quadratic bezier from node bottom to node top. */
function makePath(from, to, ctrlOffset) {
  // start = bottom-centre of from node
  const x1 = from.cx;
  const y1 = from.cy + NH / 2;
  // end = top-centre of to node
  const x2 = to.cx;
  const y2 = to.cy - NH / 2;
  // control point: horizontally centred, below both endpoints
  const ctrlX = (x1 + x2) / 2;
  const ctrlY = Math.max(y1, y2) + ctrlOffset;
  return `M ${x1} ${y1} Q ${ctrlX} ${ctrlY} ${x2} ${y2}`;
}

/** Approximate midpoint of quadratic bezier at t=0.5. */
function pathMid(from, to, ctrlOffset) {
  const x1 = from.cx;
  const y1 = from.cy + NH / 2;
  const x2 = to.cx;
  const y2 = to.cy - NH / 2;
  const ctrlX = (x1 + x2) / 2;
  const ctrlY = Math.max(y1, y2) + ctrlOffset;
  // B(0.5) = 0.25·P0 + 0.5·Pc + 0.25·P1
  return {
    x: 0.25 * x1 + 0.5 * ctrlX + 0.25 * x2,
    y: 0.25 * y1 + 0.5 * ctrlY + 0.25 * y2,
  };
}

// ── Build lookup map ──────────────────────────────────────────────────────────
const nodeById = Object.fromEntries(NODES.map((n) => [n.id, n]));

// ── Component ─────────────────────────────────────────────────────────────────
export default function Layer4Tree({ selectedWordId, onSelectWord }) {
  return (
    <div>
      {/* Scrollable wrapper — allows horizontal overflow on narrow screens */}
      <div
        style={{
          overflowX: 'auto',
          overflowY: 'visible',
          borderRadius: '12px',
          border: `1px solid rgba(201,168,76,0.25)`,
          background: colors.parchmentLight,
          padding: '8px 4px 4px',
        }}
      >
        <svg
          width={SVG_W}
          height={SVG_H}
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          style={{ display: 'block', minWidth: SVG_W }}
          aria-label="Syntactic tree diagram for Al-Baqarah 2:26"
        >
          <defs>
            {/* Subtle glow for selected node */}
            <filter id="tree-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* ── Sentence grouping boxes ─────────────────────────────────── */}
          {BOXES.map((box, i) => (
            <g key={`box-${i}`}>
              <rect
                x={box.x}
                y={box.y}
                width={box.w}
                height={box.h}
                rx={8}
                ry={8}
                fill="none"
                stroke={box.stroke}
                strokeWidth={1.5}
                strokeDasharray="5,3"
              />
              {/* Label: top-right corner of box, Arabic RTL */}
              <text
                x={box.x + box.w - 10}
                y={box.y + 15}
                textAnchor="end"
                fontFamily="'Amiri', serif"
                fontSize={11}
                fill={box.stroke}
              >
                {box.label}
              </text>
            </g>
          ))}

          {/* ── Edges ────────────────────────────────────────────────────── */}
          {EDGES.map(([fromId, toId, label, ctrlOff], i) => {
            const from = nodeById[fromId];
            const to   = nodeById[toId];
            const d    = makePath(from, to, ctrlOff);
            const mid  = pathMid(from, to, ctrlOff);

            return (
              <g key={`edge-${i}`}>
                <path
                  d={d}
                  fill="none"
                  stroke={C_EDGE}
                  strokeWidth={1.5}
                />
                {/* Edge label at curve midpoint */}
                <text
                  x={mid.x}
                  y={mid.y - 3}
                  textAnchor="middle"
                  fontFamily="'Amiri', serif"
                  fontSize={11}
                  fill={C_LABEL}
                  direction="rtl"
                >
                  {label}
                </text>
              </g>
            );
          })}

          {/* ── Word nodes ───────────────────────────────────────────────── */}
          {NODES.map((node) => {
            const isSelected = node.id === selectedWordId;
            const rx = node.cx - NW / 2;
            const ry = node.cy - NH / 2;

            return (
              <g
                key={node.id}
                style={{ cursor: 'pointer' }}
                onClick={() => onSelectWord(node.id)}
                role="button"
                aria-label={`Select word ${node.arabic}`}
              >
                {/* Background fill */}
                <rect
                  x={rx}
                  y={ry}
                  width={NW}
                  height={NH}
                  rx={NR}
                  ry={NR}
                  fill={isSelected ? node.color : colors.parchmentLight}
                  stroke={node.color}
                  strokeWidth={isSelected ? 0 : 2}
                />
                {/* Gold ring overlay for selected state */}
                {isSelected && (
                  <rect
                    x={rx - 3}
                    y={ry - 3}
                    width={NW + 6}
                    height={NH + 6}
                    rx={NR + 2}
                    ry={NR + 2}
                    fill="none"
                    stroke={C_GOLD_RING}
                    strokeWidth={2.5}
                    filter="url(#tree-glow)"
                  />
                )}
                {/* Arabic word */}
                <text
                  x={node.cx}
                  y={node.cy + 6}
                  textAnchor="middle"
                  fontFamily="'Amiri', serif"
                  fontSize={15}
                  fill={isSelected ? '#fff' : node.color}
                  direction="rtl"
                >
                  {node.arabic}
                </text>
                {/* Role label below node */}
                <text
                  x={node.cx}
                  y={node.cy + NH / 2 + 13}
                  textAnchor="middle"
                  fontFamily="'Amiri', serif"
                  fontSize={10}
                  fill={C_LABEL}
                  direction="rtl"
                >
                  {node.role}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Instruction footnote */}
      <div
        style={{
          fontFamily: fonts.ui,
          fontSize: '13px',
          color: colors.goldMuted,
          fontStyle: 'italic',
          textAlign: 'center',
          marginTop: '10px',
        }}
      >
        Tap any node to explore that word · Arabic reads right to left
      </div>
    </div>
  );
}
