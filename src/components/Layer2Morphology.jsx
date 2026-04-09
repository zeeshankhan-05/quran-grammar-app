import React from 'react';
import { colors, fonts, typeColor } from '../styles/tokens';

/**
 * Layer2Morphology — detailed grammatical breakdown.
 *
 * For VERBS and NOUNS:
 *   Shows type label (English + Arabic), detail rows table, optional
 *   root paradigm box, and the "See Sentence Role" CTA.
 *
 * For PARTICLES:
 *   Shows three dedicated rows — Type, Effect on next word, Function in
 *   sentence — sourced from layer2.particleType / particleEffect /
 *   particleFunction. Labels switch between Beginner and Advanced Arabic
 *   based on the isAdvanced flag.
 */
export default function Layer2Morphology({ word, isAdvanced, onOpenLayer3 }) {
  const { layer2 } = word;
  const tc = typeColor(word.type);
  const isParticle = word.type === 'particle';

  // ── Particle rows config ─────────────────────────────────────────────────
  const particleRows = isParticle
    ? [
        { label: 'Type', value: layer2.particleType },
        { label: 'Effect on next word', value: layer2.particleEffect },
        { label: 'Function in sentence', value: layer2.particleFunction },
      ]
    : null;

  return (
    <div>
      {/* ── Type label row: English + Arabic (nouns/verbs only) ─────────── */}
      {!isParticle && (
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
          {/* Arabic type name — plain text, no pill */}
          <span
            style={{
              fontFamily: fonts.arabic,
              fontSize: '17px',
              color: tc,
              direction: 'rtl',
              opacity: 0.85,
            }}
          >
            {layer2.typeArabic}
          </span>
        </div>
      )}

      {/* ── PARTICLE: three-row structured display ───────────────────────── */}
      {isParticle && (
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
          {particleRows.map((row, i) => (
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
                {row.label}
              </span>
              <span
                style={{
                  fontFamily: fonts.ui,
                  fontSize: '15px',
                  color: colors.ink,
                  lineHeight: 1.5,
                }}
              >
                {row.value}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* ── VERB / NOUN: standard detail rows ───────────────────────────── */}
      {!isParticle && layer2.details && (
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
      )}

      {/* Root paradigm box — verbs only */}
      {word.paradigm && (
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
