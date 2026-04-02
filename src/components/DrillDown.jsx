import React, { useState } from 'react';
import { colors, fonts, typeColor, typeBgLight } from '../styles/tokens';
import LayerSection from './LayerSection';
import Layer1Identity from './Layer1Identity';
import Layer2Morphology from './Layer2Morphology';
import Layer3Role from './Layer3Role';
import Layer4Tree from './Layer4Tree';

/**
 * DrillDown — right panel orchestrating the progressive depth layers.
 * Has a sticky header showing the selected word, and accordion layers 1–4.
 *
 * Each layer opens independently. Clicking CTA buttons within layers
 * opens the next layer and scrolls it into view.
 */
export default function DrillDown({
  word,
  isAdvanced,
  layersOpen,
  onToggleLayer,
  onOpenLayer,
  onConceptTap,
  onSelectWord,
}) {
  if (!word) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100%',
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

  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Sticky header */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          background: colors.parchment,
          padding: '20px 24px 16px',
          borderBottom: '1px solid rgba(201,168,76,0.2)',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          {/* Large Arabic word */}
          <div
            style={{
              fontFamily: fonts.arabic,
              fontSize: '42px',
              color: colors.ink,
              direction: 'rtl',
              lineHeight: 1.2,
            }}
          >
            {word.arabic}
          </div>

          <div style={{ flex: 1, minWidth: '120px' }}>
            {/* Translation */}
            <div
              style={{
                fontFamily: fonts.ui,
                fontSize: '16px',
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

      {/* Scrollable layer area */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '0 0 40px',
        }}
      >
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
            onConceptTap={onConceptTap}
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
            onConceptTap={onConceptTap}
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
            onConceptTap={onConceptTap}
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
