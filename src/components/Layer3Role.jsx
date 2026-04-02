import React from 'react';
import { colors, fonts, typeColor } from '../styles/tokens';

/**
 * Layer3Role — syntactic role information.
 * Shows the sentence role, connected word, sentence type,
 * optional beginner explanation, and the button to show the full tree.
 *
 * ConceptPill removed — the Arabic role name is now rendered as
 * plain styled text next to the English role label.
 */
export default function Layer3Role({ word, isAdvanced, onOpenLayer4 }) {
  const { layer3 } = word;
  const tc = typeColor(word.type);

  return (
    <div>
      {/* Role card */}
      <div
        style={{
          padding: '16px',
          background: colors.parchmentLight,
          borderRadius: '12px',
          border: `1px solid rgba(201,168,76,0.2)`,
          marginBottom: '16px',
        }}
      >
        {/* Arabic role name + English role label */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            flexWrap: 'wrap',
            marginBottom: '12px',
          }}
        >
          {/* Arabic role — plain text, no pill */}
          <span
            style={{
              fontFamily: fonts.arabic,
              fontSize: '18px',
              color: tc,
              direction: 'rtl',
              fontWeight: 700,
            }}
          >
            {layer3.roleArabic}
          </span>
          <span
            style={{
              fontFamily: fonts.ui,
              fontSize: '16px',
              fontWeight: 600,
              color: tc,
            }}
          >
            {layer3.role}
          </span>
        </div>

        {/* Connected to row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '8px',
            marginBottom: '10px',
          }}
        >
          <span
            style={{
              fontFamily: fonts.ui,
              fontSize: '12px',
              fontVariant: 'small-caps',
              color: colors.gold,
              letterSpacing: '0.8px',
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            Connected to
          </span>
          <span
            style={{
              fontFamily: fonts.ui,
              fontSize: '15px',
              color: colors.ink,
              lineHeight: 1.5,
            }}
          >
            {layer3.connectedTo}
          </span>
        </div>

        {/* Sentence structure note */}
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: '8px',
          }}
        >
          <span
            style={{
              fontFamily: fonts.ui,
              fontSize: '12px',
              fontVariant: 'small-caps',
              color: colors.gold,
              letterSpacing: '0.8px',
              fontWeight: 700,
              flexShrink: 0,
            }}
          >
            Sentence
          </span>
          <span
            style={{
              fontFamily: fonts.ui,
              fontSize: '15px',
              color: colors.ink,
              lineHeight: 1.5,
            }}
          >
            {layer3.sentence}
          </span>
        </div>
      </div>

      {/* Beginner explanation box */}
      {!isAdvanced && layer3.beginnerExplanation && (
        <div
          style={{
            padding: '14px 16px',
            background: 'rgba(45,106,79,0.08)',
            borderRadius: '10px',
            borderLeft: `3px solid ${colors.verbGreen}`,
            marginBottom: '16px',
          }}
        >
          <div
            style={{
              fontFamily: fonts.ui,
              fontSize: '11px',
              fontVariant: 'small-caps',
              color: colors.verbGreen,
              letterSpacing: '0.8px',
              fontWeight: 700,
              marginBottom: '6px',
            }}
          >
            Plain-Language Explanation
          </div>
          <div
            style={{
              fontFamily: fonts.ui,
              fontSize: '15px',
              color: colors.ink,
              lineHeight: 1.6,
            }}
          >
            {layer3.beginnerExplanation}
          </div>
        </div>
      )}

      {/* Show Full Tree button */}
      <button
        onClick={onOpenLayer4}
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
        Show Full Tree ▼
      </button>
    </div>
  );
}
