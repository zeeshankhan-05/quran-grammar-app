import React from 'react';
import { colors, fonts, typeColor, typeBgLight } from '../styles/tokens';
import ConceptPill from './ConceptPill';

/**
 * Layer1Identity — the first drill-down layer showing word identity:
 * large Arabic word, transliteration, root letters, POS chip, meaning,
 * and the button to open Layer 2.
 */
export default function Layer1Identity({ word, isAdvanced, onOpenLayer2, onConceptTap }) {
  const tc = typeColor(word.type);

  return (
    <div>
      {/* Word card — large Arabic + transliteration */}
      <div
        style={{
          textAlign: 'center',
          padding: '20px',
          background: colors.parchmentLight,
          borderRadius: '12px',
          border: `1px solid rgba(201,168,76,0.2)`,
          marginBottom: '16px',
        }}
      >
        <div
          style={{
            fontFamily: fonts.arabic,
            fontSize: '48px',
            color: colors.ink,
            direction: 'rtl',
            lineHeight: 1.4,
          }}
        >
          {word.arabic}
        </div>
        <div
          style={{
            fontFamily: fonts.ui,
            fontSize: '16px',
            color: colors.goldMuted,
            marginTop: '4px',
            fontStyle: 'italic',
          }}
        >
          {word.transliteration}
        </div>
      </div>

      {/* Root letters box — shown if root exists */}
      {word.root && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '14px',
          }}
        >
          <span
            style={{
              fontFamily: fonts.ui,
              fontSize: '13px',
              fontVariant: 'small-caps',
              color: colors.goldMuted,
              letterSpacing: '0.5px',
            }}
          >
            Root Letters
          </span>
          <div
            style={{
              display: 'inline-flex',
              gap: '12px',
              padding: '8px 18px',
              background: colors.goldLight,
              borderRadius: '8px',
              border: `1px solid rgba(201,168,76,0.3)`,
            }}
          >
            {word.root.split(' ').map((letter, i) => (
              <span
                key={i}
                style={{
                  fontFamily: fonts.arabic,
                  fontSize: '24px',
                  color: colors.gold,
                  direction: 'rtl',
                }}
              >
                {letter}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* POS chip */}
      <div style={{ marginBottom: '14px' }}>
        <span
          style={{
            display: 'inline-block',
            padding: '4px 14px',
            border: `2px solid ${tc}`,
            borderRadius: '20px',
            fontFamily: fonts.ui,
            fontSize: '14px',
            color: tc,
            background: typeBgLight(word.type),
            fontWeight: 600,
            textTransform: 'capitalize',
          }}
        >
          {word.type}
        </span>
      </div>

      {/* Meaning */}
      <div
        style={{
          fontFamily: fonts.ui,
          fontSize: '17px',
          color: colors.ink,
          fontStyle: 'italic',
          marginBottom: '16px',
          lineHeight: 1.5,
        }}
      >
        "{word.translation}"
      </div>

      {/* Beginner mode tip */}
      {!isAdvanced && (
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '8px',
            padding: '10px 14px',
            background: 'rgba(201,168,76,0.08)',
            borderRadius: '8px',
            borderLeft: `3px solid ${colors.gold}`,
            marginBottom: '16px',
          }}
        >
          <span style={{ fontSize: '16px' }}>💡</span>
          <span
            style={{
              fontFamily: fonts.ui,
              fontSize: '13px',
              color: colors.goldMuted,
              fontStyle: 'italic',
              lineHeight: 1.5,
            }}
          >
            Tap any{' '}
            <span style={{ color: colors.gold, fontWeight: 600 }}>
              gold Arabic term
            </span>{' '}
            to learn what it means
          </span>
        </div>
      )}

      {/* Explore Morphology button */}
      <button
        onClick={onOpenLayer2}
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
        Explore Morphology ▼
      </button>
    </div>
  );
}
