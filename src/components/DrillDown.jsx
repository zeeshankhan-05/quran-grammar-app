import React from 'react';
import { colors, fonts, typeColor, typeBgLight } from '../styles/tokens';
import LayerSection from './LayerSection';
import Layer1Identity from './Layer1Identity';
import Layer2Morphology from './Layer2Morphology';
import Layer3Role from './Layer3Role';
import Layer4Tree from './Layer4Tree';

/**
 * DrillDown — right panel orchestrating the progressive depth layers.
 *
 * Desktop: sticky word header + scrollable layers area (height constrained
 *   by the parent overflow container).
 * Mobile: the sticky header scrolls away normally; layers expand below;
 *   the whole document scrolls.
 */
export default function DrillDown({
  word,
  isAdvanced,
  layersOpen,
  onToggleLayer,
  onOpenLayer,
  onSelectWord,
  isMobile,
}) {
  if (!word) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: isMobile ? '200px' : '100%',
          fontFamily: fonts.ui,
          fontSize: '18px',
          color: colors.goldMuted,
          fontStyle: 'italic',
          padding: '40px',
          textAlign: 'center',
        }}
      >
        Select a word from the ayah to explore its grammar
      </div>
    );
  }

  const tc = typeColor(word.type);

  const containerStyle = isMobile
    ? {
        // Mobile: block flow; no height constraints; expands naturally
        display: 'block',
      }
    : {
        // Desktop: flex column filling the panel, layers scroll inside
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      };

  const scrollAreaStyle = isMobile
    ? {
        // Mobile: no overflow clipping; the document handles scrolling
        padding: '0 0 40px',
      }
    : {
        // Desktop: clip and scroll only the layers area
        flex: 1,
        overflowY: 'auto',
        padding: '0 0 40px',
      };

  return (
    <div style={containerStyle}>
      {/* ── Sticky word header ───────────────────────────────────────── */}
      <div
        style={{
          position: 'sticky',
          // On mobile the header is sticky relative to the viewport (below the app header)
          top: isMobile ? '52px' : 0,
          zIndex: 10,
          background: colors.parchment,
          padding: isMobile ? '14px 16px 12px' : '20px 24px 16px',
          borderBottom: '1px solid rgba(201,168,76,0.2)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: isMobile ? '12px' : '16px',
            flexWrap: 'wrap',
          }}
        >
          {/* Large Arabic word */}
          <div
            style={{
              fontFamily: fonts.arabic,
              fontSize: isMobile ? '32px' : '42px',
              color: colors.ink,
              direction: 'rtl',
              lineHeight: 1.2,
            }}
          >
            {word.arabic}
          </div>

          <div style={{ flex: 1, minWidth: '100px' }}>
            {/* Translation */}
            <div
              style={{
                fontFamily: fonts.ui,
                fontSize: isMobile ? '14px' : '16px',
                color: colors.goldMuted,
                fontStyle: 'italic',
                marginBottom: '6px',
              }}
            >
              {word.translation}
            </div>

            {/* POS badge */}
            <span
              style={{
                display: 'inline-block',
                padding: '3px 12px',
                borderRadius: '14px',
                border: `2px solid ${tc}`,
                background: typeBgLight(word.type),
                fontFamily: fonts.ui,
                fontSize: '13px',
                fontWeight: 700,
                color: tc,
                textTransform: 'capitalize',
              }}
            >
              {word.type}
            </span>
          </div>
        </div>
      </div>

      {/* ── Layer accordion area ──────────────────────────────────────── */}
      <div style={scrollAreaStyle}>
        {/* Layer 1 — Word Identity */}
        <LayerSection
          num={1}
          title="Word Identity"
          open={layersOpen[1]}
          onToggle={() => onToggleLayer(1)}
        >
          <Layer1Identity
            word={word}
            isAdvanced={isAdvanced}
            onOpenLayer2={() => onOpenLayer(2)}
          />
        </LayerSection>

        {/* Layer 2 — Morphological Details */}
        <LayerSection
          num={2}
          title="Morphological Details"
          open={layersOpen[2]}
          onToggle={() => onToggleLayer(2)}
        >
          <Layer2Morphology
            word={word}
            isAdvanced={isAdvanced}
            onOpenLayer3={() => onOpenLayer(3)}
          />
        </LayerSection>

        {/* Layer 3 — Syntactic Role */}
        <LayerSection
          num={3}
          title="Syntactic Role"
          open={layersOpen[3]}
          onToggle={() => onToggleLayer(3)}
        >
          <Layer3Role
            word={word}
            isAdvanced={isAdvanced}
            onOpenLayer4={() => onOpenLayer(4)}
          />
        </LayerSection>

        {/* Layer 4 — Syntactic Tree */}
        <LayerSection
          num={4}
          title="Syntactic Tree"
          open={layersOpen[4]}
          onToggle={() => onToggleLayer(4)}
        >
          <Layer4Tree
            selectedWordId={word.id}
            onSelectWord={onSelectWord}
          />
        </LayerSection>
      </div>
    </div>
  );
}
