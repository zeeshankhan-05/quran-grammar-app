import React from 'react';

/**
 * Layer4Tree — SVG syntax tree matching Nusrat's English PDF diagram
 * for Surah Al-Baqarah 2:26.
 *
 * Top-down hierarchy, left-to-right reading order, straight connector lines.
 * All labels in English; Arabic only inside word nodes.
 */

// ── Color palettes per word type ────────────────────────────────────────────
const C = {
  verb:     { fill: '#E8F5E9', stroke: '#2E7D32', text: '#1B5E20', active: '#F1F8E9' },
  noun:     { fill: '#E3F2FD', stroke: '#1565C0', text: '#0D47A1', active: '#E8EEF6' },
  particle: { fill: '#FFF3E0', stroke: '#E65100', text: '#BF360C', active: '#FFF8E1' },
};
const ACTIVE_STROKE = '#C8A45A';
const EDGE = '#999';
const GRP  = '#7a6a4a';
const ANNOT_STROKE = '#aaa';
const FONT_AR = "'Amiri', serif";
const FONT_UI = "'EB Garamond', serif";

// ── Reusable SVG helpers ────────────────────────────────────────────────────

/** Dashed grouping box with top-left label */
function GroupBox({ x, y, w, h, label }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h}
        fill="none" stroke={GRP} strokeDasharray="5,3" strokeWidth={1} rx={3} />
      <text x={x + 8} y={y + 14}
        fontFamily={FONT_UI} fontSize={11} fill={GRP}>{label}</text>
    </g>
  );
}

/** Annotation chain box (thin border, no fill) */
function AnnoBox({ x, y, w, h, label }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h}
        fill="none" stroke={ANNOT_STROKE} strokeWidth={0.8} rx={2} />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle"
        fontFamily={FONT_UI} fontSize={11} fill={GRP}>{label}</text>
    </g>
  );
}

/** Straight edge line */
function Line({ x1, y1, x2, y2 }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={EDGE} strokeWidth={1.2} />;
}

/** Multi-line edge label using tspan */
function Label({ x, y, lines, anchor = 'middle' }) {
  return (
    <text x={x} y={y} textAnchor={anchor}
      fontFamily={FONT_UI} fontSize={10} fill={GRP}>
      {lines.map((l, i) => (
        <tspan key={i} x={x} dy={i === 0 ? 0 : 12}>{l}</tspan>
      ))}
    </text>
  );
}

/** Clickable word node */
function WordNode({ id, arabic, type, cx, cy, w = 80, h = 30, isActive, onClick }) {
  const c = C[type];
  return (
    <g style={{ cursor: 'pointer' }} onClick={() => onClick(id)}>
      <rect
        x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={4}
        fill={isActive ? c.active : c.fill}
        stroke={isActive ? ACTIVE_STROKE : c.stroke}
        strokeWidth={isActive ? 2.5 : 1.5}
      />
      <text x={cx} y={cy + 5} textAnchor="middle"
        fontFamily={FONT_AR} fontSize={15} fill={c.text}>{arabic}</text>
    </g>
  );
}

// ── Main component ──────────────────────────────────────────────────────────
export default function Layer4Tree({ selectedWordId, onSelectWord }) {
  const a = (id) => id === selectedWordId;

  return (
    <div>
      <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <svg viewBox="0 0 960 680" width="100%"
          style={{ display: 'block', minWidth: '600px' }}>

          {/* ── Grouping boxes (render back-to-front) ──────────────── */}
          <GroupBox x={20}  y={20}  w={920} h={640} label="Nominal Sentence" />
          <GroupBox x={100} y={130} w={560} h={510} label="Verbal Sentence" />
          <GroupBox x={120} y={260} w={400} h={350} label="Verbally Constructed Noun" />
          <GroupBox x={140} y={290} w={360} h={200} label="Verbal Sentence" />

          {/* ── Edge lines ─────────────────────────────────────────── */}

          {/* NS box → إِنَّ */}
          <Line x1={820} y1={38} x2={820} y2={75} />
          <Label x={808} y={46} anchor="end"
            lines={['Accusative Particle of emphasis', 'resembling a verb']} />

          {/* NS box → ٱللَّهَ */}
          <Line x1={560} y1={38} x2={560} y2={75} />
          <Label x={548} y={46} anchor="end"
            lines={['Majestic noun', 'Noun of إنَّ']} />

          {/* إِنَّ → لَا */}
          <Line x1={820} y1={105} x2={820} y2={155} />
          <Label x={808} y={128} anchor="end"
            lines={['لا of negation']} />

          {/* ٱللَّهَ → Verbal Sentence box */}
          <Line x1={560} y1={105} x2={560} y2={130} />
          <Label x={572} y={120} anchor="start"
            lines={['Predicate of إنَّ']} />

          {/* VS label area → يَسْتَحْيِي */}
          <Line x1={200} y1={148} x2={200} y2={185} />
          <Label x={256} y={150} anchor="start"
            lines={['Imperfect tense verb', 'singular 3rd person masculine', "hidden subject pronoun 'he'"]} />

          {/* يَسْتَحْيِي → VCN box */}
          <Line x1={200} y1={215} x2={200} y2={260} />
          <Label x={212} y={234} anchor="start"
            lines={['Direct object of يستحيي']} />

          {/* Inner VS label area → أَن */}
          <Line x1={380} y1={308} x2={380} y2={325} />
          <Label x={418} y={314} anchor="start"
            lines={['Infinite Accusative Particle']} />

          {/* Inner VS label area → يَضْرِبَ */}
          <Line x1={220} y1={308} x2={220} y2={325} />
          <Label x={268} y={302} anchor="start"
            lines={['Imperfect tense verb', 'singular 3rd person masculine', "hidden subject pronoun 'he'"]} />

          {/* يَضْرِبَ → مَثَلًا */}
          <Line x1={220} y1={355} x2={220} y2={415} />
          <Label x={232} y={376} anchor="start"
            lines={['Direct object of يضرب', 'Indefinite adverb of Example']} />

          {/* مَثَلًا → مَّا (horizontal) */}
          <Line x1={260} y1={430} x2={345} y2={430} />
          <Label x={302} y={422} anchor="middle"
            lines={['particle of emphasis +']} />

          {/* مَثَلًا → annotation chain top */}
          <Line x1={220} y1={445} x2={160} y2={490} />

          {/* Annotation chain vertical connectors */}
          <Line x1={160} y1={515} x2={160} y2={530} />
          <Line x1={160} y1={555} x2={160} y2={570} />
          <Line x1={160} y1={595} x2={160} y2={605} />

          {/* بَعُوضَةً edge label */}
          <Label x={212} y={598} anchor="start"
            lines={['Direct object of يضرب', 'Indefinite feminine singular', '(plural: بعوض)']} />

          {/* ── Annotation chain boxes ─────────────────────────────── */}
          <AnnoBox x={80} y={490} w={160} h={25} label="Coordinated upon" />
          <AnnoBox x={80} y={530} w={160} h={25} label="+ Coordinated phrase" />
          <AnnoBox x={80} y={570} w={160} h={25} label="‖ Substitute of مثل" />

          {/* ── Word nodes (rendered last = on top) ────────────────── */}
          <WordNode id={0} arabic="إِنَّ"       type="particle" cx={820} cy={90}  w={70}  h={30} isActive={a(0)} onClick={onSelectWord} />
          <WordNode id={1} arabic="ٱللَّهَ"     type="noun"     cx={560} cy={90}  w={80}  h={30} isActive={a(1)} onClick={onSelectWord} />
          <WordNode id={2} arabic="لَا"         type="particle" cx={820} cy={170} w={70}  h={30} isActive={a(2)} onClick={onSelectWord} />
          <WordNode id={3} arabic="يَسْتَحْيِي" type="verb"     cx={200} cy={200} w={96}  h={30} isActive={a(3)} onClick={onSelectWord} />
          <WordNode id={4} arabic="أَن"         type="particle" cx={380} cy={340} w={70}  h={30} isActive={a(4)} onClick={onSelectWord} />
          <WordNode id={5} arabic="يَضْرِبَ"    type="verb"     cx={220} cy={340} w={80}  h={30} isActive={a(5)} onClick={onSelectWord} />
          <WordNode id={6} arabic="مَثَلًا"     type="noun"     cx={220} cy={430} w={80}  h={30} isActive={a(6)} onClick={onSelectWord} />
          <WordNode id={7} arabic="مَّا"        type="particle" cx={380} cy={430} w={70}  h={30} isActive={a(7)} onClick={onSelectWord} />
          <WordNode id={8} arabic="بَعُوضَةً"   type="noun"     cx={160} cy={620} w={90}  h={30} isActive={a(8)} onClick={onSelectWord} />
        </svg>
      </div>

      {/* Footer hint */}
      <div style={{
        fontFamily: FONT_UI,
        fontSize: '12px',
        fontStyle: 'italic',
        textAlign: 'center',
        color: GRP,
        marginTop: '10px',
        paddingBottom: '8px',
      }}>
        Tap any node to explore that word
      </div>
    </div>
  );
}
