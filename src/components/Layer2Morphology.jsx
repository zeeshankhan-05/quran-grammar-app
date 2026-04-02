import React from 'react';
import { colors, fonts, typeColor } from '../styles/tokens';
import ConceptPill from './ConceptPill';

/**
 * Layer2Morphology — detailed grammatical breakdown.
 * Shows type label, morphological detail rows, optional paradigm box,
 * and the button to proceed to Layer 3.
 */
export default function Layer2Morphology({ word, isAdvanced, onOpenLayer3, onConceptTap }) {
  const { layer2 } = word;
  const tc = typeColor(word.type);

  return (
    <div>
      {/* Type label row: English + Arabic */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '16px',
        }}
      >
        <span
          style={{
            fontFamily: fonts.ui,
            fontSize: '16px',
            fontWeight: 600,
            color: tc,
          }}
        >
          {layer2.type}
        </span>
        <ConceptPill
          arabic={layer2.typeArabic}
          isAdvanced={isAdvanced}
          onTap={onConceptTap}
        />
      </div>

      {/* Detail rows */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1px',
          background: 'rgba(201,168,76,0.15)',
          borderRadius: '10px',
          overflow: 'hidden',
          marginBottom: '16px',
        }}
      >
        {layer2.details.map((detail, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'baseline',
              padding: '10px 16px',
              background: colors.parchmentLight,
            }}
          >
            <span
              style={{
                fontFamily: fonts.ui,
                fontSize: '12px',
                fontVariant: 'small-caps',
                color: colors.gold,
                letterSpacing: '0.8px',
                minWidth: '110px',
                flexShrink: 0,
                fontWeight: 700,
              }}
            >
              {detail.label}
            </span>
            <span
              style={{
                fontFamily: fonts.ui,
                fontSize: '15px',
                color: colors.ink,
                lineHeight: 1.5,
              }}
            >
              {detail.value}
            </span>
          </div>
        ))}
      </div>

      {/* Root paradigm box — shown for verbs with paradigm data */}
      {(word.paradigm || isAdvanced) && word.paradigm && (
        <div
          style={{
            padding: '14px 20px',
            background: colors.ink,
            borderRadius: '10px',
            marginBottom: '16px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: fonts.ui,
              fontSize: '11px',
              fontVariant: 'small-caps',
              color: colors.gold,
              letterSpacing: '1px',
              marginBottom: '6px',
            }}
          >
            Root Paradigm
          </div>
          <div
            style={{
              fontFamily: fonts.arabic,
              fontSize: '24px',
              color: colors.gold,
              direction: 'rtl',
              lineHeight: 1.6,
            }}
          >
            {word.paradigm}
          </div>
        </div>
      )}

      {/* See Sentence Role button */}
      <button
        onClick={onOpenLayer3}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px',
          width: '100%',
          padding: '12px',
          background: 'transparent',
          border: `1.5px solid ${colors.gold}`,
          borderRadius: '8px',
          cursor: 'pointer',
          fontFamily: fonts.ui,
          fontSize: '15px',
          color: colors.gold,
          fontWeight: 600,
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = colors.goldLight;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'transparent';
        }}
      >
        See Sentence Role ▼
      </button>
    </div>
  );
}
