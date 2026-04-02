import React from 'react';
import { colors, fonts, typeColor, typeBgLight } from '../styles/tokens';
import { words } from '../data/ayah-2-26';

/**
 * Layer4Tree — SVG syntactic tree diagram modeled after Nusrat's hand-drawn PDFs.
 *
 * Structure:
 * - Overall جملة اسمية (nominal sentence): إنَّ + اللَّهَ + predicate clause
 * - Predicate clause is جملة فعلية: لا + يَسْتَحْيِي + مصدر مؤول
 * - مصدر مؤول is itself جملة فعلية: أَن + يَضْرِبَ
 * - يَضْرِبَ → مَثَلًا (مفعول به) → مَّا (صلة) → بَعُوضَةً (بدل)
 */

// SVG canvas dimensions
const SVG_W = 920;
const SVG_H = 440;

// Node positions (x, y) for each word — laid out right to left to match Arabic
const nodePositions = [
  { x: 850, y: 52 },  // 0: إنَّ
  { x: 740, y: 52 },  // 1: ٱللَّهَ
  { x: 640, y: 52 },  // 2: لَا
  { x: 520, y: 52 },  // 3: يَسْتَحْيِي
  { x: 400, y: 52 },  // 4: أَن
  { x: 290, y: 52 },  // 5: يَضْرِبَ
  { x: 180, y: 52 },  // 6: مَثَلًا
  { x: 90,  y: 52 },  // 7: مَّا
  { x: 20,  y: 52 },  // 8: بَعُوضَةً
];

// Connections: [fromIdx, toIdx, arabicLabel, yDrop]
const connections = [
  [0, 1, 'اسم إنَّ', 170],
  [0, 3, 'خبر إنَّ', 220],
  [2, 3, 'لا نافية', 150],
  [4, 5, 'مصدر مؤول', 170],
  [3, 5, 'مفعول به', 270],
  [5, 6, 'مفعول به', 170],
  [7, 6, 'صلة زائدة', 150],
  [7, 8, 'بدل', 150],
];

// Sentence grouping boxes
const sentenceBoxes = [
  {
    label: 'جملة اسمية',
    x: 14,
    y: 14,
    w: 870,
    h: 300,
    color: colors.goldMuted,
  },
  {
    label: 'جملة فعلية — خبر إنَّ',
    x: 250,
    y: 130,
    w: 420,
    h: 170,
    color: colors.verbGreen,
  },
  {
    label: 'جملة فعلية — مصدر مؤول',
    x: 260,
    y: 190,
    w: 200,
    h: 100,
    color: colors.verbGreen,
  },
];

/**
 * Generates a quadratic bezier path between two node positions,
 * curving downward to the specified depth.
 */
function bezierPath(from, to, yDrop) {
  const x1 = from.x + 40; // center of node
  const y1 = from.y + 40; // bottom of node
  const x2 = to.x + 40;
  const y2 = to.y + 40;
  const midX = (x1 + x2) / 2;
  const midY = Math.max(y1, y2) + yDrop;
  return `M ${x1} ${y1 + 8} Q ${midX} ${midY} ${x2} ${y2 + 8}`;
}

/**
 * Returns the midpoint of a quadratic bezier (approximation)
 * for placing edge labels.
 */
function bezierMidpoint(from, to, yDrop) {
  const x1 = from.x + 40;
  const y1 = from.y + 48;
  const x2 = to.x + 40;
  const y2 = to.y + 48;
  const midX = (x1 + x2) / 2;
  const midY = Math.max(y1, y2) + yDrop;
  // Quadratic bezier at t=0.5: B = 0.25·P0 + 0.5·Pc + 0.25·P1
  const bx = 0.25 * x1 + 0.5 * midX + 0.25 * x2;
  const by = 0.25 * y1 + 0.5 * midY + 0.25 * y2;
  return { x: bx, y: by };
}

export default function Layer4Tree({ selectedWordId, onSelectWord }) {
  return (
    <div>
      <div
        style={{
          overflowX: 'auto',
          overflowY: 'visible',
          borderRadius: '12px',
          border: `1px solid rgba(201,168,76,0.25)`,
          background: colors.parchmentLight,
          padding: '8px',
        }}
      >
        <svg
          width={SVG_W}
          height={SVG_H}
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          style={{ display: 'block', minWidth: SVG_W }}
        >
          {/* Glow filter for selected node */}
          <defs>
            <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Sentence grouping boxes */}
          {sentenceBoxes.map((box, i) => (
            <g key={`box-${i}`}>
              <rect
                x={box.x}
                y={box.y}
                width={box.w}
                height={box.h}
                rx={6}
                ry={6}
                fill="none"
                stroke={box.color}
                strokeWidth={1.5}
                strokeDasharray="4,3"
                opacity={0.5}
              />
              <text
                x={box.x + box.w - 8}
                y={box.y + 16}
                textAnchor="end"
                fontFamily={fonts.arabic}
                fontSize={11}
                fill={box.color}
                opacity={0.7}
                direction="rtl"
              >
                {box.label}
              </text>
            </g>
          ))}

          {/* Connector bezier curves */}
          {connections.map(([fromIdx, toIdx, label, yDrop], i) => {
            const from = nodePositions[fromIdx];
            const to = nodePositions[toIdx];
            const d = bezierPath(from, to, yDrop);
            const mid = bezierMidpoint(from, to, yDrop);

            return (
              <g key={`conn-${i}`}>
                <path
                  d={d}
                  fill="none"
                  stroke={colors.gold}
                  strokeWidth={1.5}
                  opacity={0.7}
                />
                {/* Edge label at midpoint */}
                <text
                  x={mid.x}
                  y={mid.y - 4}
                  textAnchor="middle"
                  fontFamily={fonts.arabic}
                  fontSize={10}
                  fill={colors.goldMuted}
                  direction="rtl"
                >
                  {label}
                </text>
              </g>
            );
          })}

          {/* Word nodes */}
          {words.map((word, i) => {
            const pos = nodePositions[i];
            const tc = typeColor(word.type);
            const isSelected = word.id === selectedWordId;
            const nodeW = 80;
            const nodeH = 40;

            return (
              <g
                key={word.id}
                style={{ cursor: 'pointer' }}
                onClick={() => onSelectWord(word.id)}
              >
                {/* Node rectangle */}
                <rect
                  x={pos.x}
                  y={pos.y}
                  width={nodeW}
                  height={nodeH}
                  rx={6}
                  ry={6}
                  fill={isSelected ? tc : '#fff'}
                  stroke={tc}
                  strokeWidth={2}
                  filter={isSelected ? 'url(#glow)' : undefined}
                />
                {/* Arabic word label */}
                <text
                  x={pos.x + nodeW / 2}
                  y={pos.y + 26}
                  textAnchor="middle"
                  fontFamily={fonts.arabic}
                  fontSize={14}
                  fill={isSelected ? '#fff' : colors.ink}
                  direction="rtl"
                >
                  {word.arabic}
                </text>
                {/* English role label below node */}
                <text
                  x={pos.x + nodeW / 2}
                  y={pos.y + nodeH + 16}
                  textAnchor="middle"
                  fontFamily={fonts.ui}
                  fontSize={9}
                  fill={colors.goldMuted}
                >
                  {word.layer3.role.length > 20
                    ? word.layer3.role.substring(0, 18) + '…'
                    : word.layer3.role}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Note below SVG */}
      <div
        style={{
          fontFamily: fonts.ui,
          fontSize: '13px',
          color: colors.goldMuted,
          fontStyle: 'italic',
          textAlign: 'center',
          marginTop: '12px',
        }}
      >
        Tap any node to explore that word
      </div>
    </div>
  );
}
