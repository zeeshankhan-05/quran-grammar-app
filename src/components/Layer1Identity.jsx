import React, { useState, useEffect } from 'react';
import { colors, fonts, typeColor, typeBgLight } from '../styles/tokens';
import { POS_DEFINITIONS } from '../data/posDefinitions';

/**
 * Layer1Identity — word identity layer.
 *
 * Shows: large Arabic word, transliteration, root letters (if any),
 * POS badge + ⓘ info toggle, inline POS definition card, meaning,
 * and the "Explore Morphology" CTA.
 *
 * State:
 *  - infoOpen (boolean) — controls the inline POS card. Resets to false
 *    whenever the word changes, so navigating to a different word always
 *    starts collapsed.
 */
export default function Layer1Identity({ word, isAdvanced, onOpenLayer2 }) {
  const tc = typeColor(word.type);
  const [infoOpen, setInfoOpen] = useState(false);

  // Collapse the info card whenever the selected word changes
  useEffect(() => {
    setInfoOpen(false);
  }, [word.id]);

  // Look up the POS definition — may be undefined if posKey is not in the map
  const posDef = word.posKey ? POS_DEFINITIONS[word.posKey] : null;

  return (
    <div>
      {/* ── Word card: large Arabic + transliteration ─────────────────── */}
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

      {/* ── Root letters box ──────────────────────────────────────────── */}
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

      {/* ── POS badge row + ⓘ button ──────────────────────────────────── */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: infoOpen ? '10px' : '14px',
        }}
      >
        {/* POS badge */}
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

        {/* ⓘ info toggle — only shown when a POS definition exists */}
        {posDef && (
          <button
            onClick={() => setInfoOpen((prev) => !prev)}
            title={infoOpen ? 'Hide definition' : 'What is this?'}
            aria-expanded={infoOpen}
            aria-label={`${infoOpen ? 'Hide' : 'Show'} definition for ${word.type}`}
            style={{
              background: 'none',
              border: 'none',
              padding: '0 2px',
              cursor: 'pointer',
              fontSize: '16px',
              color: infoOpen ? tc : colors.goldMuted,
              lineHeight: 1,
              transition: 'color 0.15s ease',
              // Slight scale animation on active press
              transform: 'translateY(-1px)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = tc;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = infoOpen ? tc : colors.goldMuted;
            }}
          >
            ⓘ
          </button>
        )}
      </div>

      {/* ── Inline POS definition card ────────────────────────────────── */}
      {infoOpen && posDef && (
        <div
          style={{
            marginBottom: '14px',
            padding: '14px 16px',
            background: colors.parchmentLight,
            borderRadius: '10px',
            border: `1.5px solid ${tc}`,
            // Subtle left accent stripe in the POS colour
            borderLeft: `4px solid ${tc}`,
            // Animate in with a simple fade — React renders it into flow
            animation: 'none',
          }}
        >
          {/* Heading: Arabic name + English name */}
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '10px',
              flexWrap: 'wrap',
              marginBottom: '10px',
            }}
          >
            <span
              style={{
                fontFamily: fonts.arabic,
                fontSize: '20px',
                color: tc,
                direction: 'rtl',
                fontWeight: 700,
                lineHeight: 1.3,
              }}
            >
              {posDef.name}
            </span>
            <span
              style={{
                fontFamily: fonts.ui,
                fontSize: '14px',
                color: tc,
                fontWeight: 600,
                opacity: 0.85,
              }}
            >
              {posDef.nameEn}
            </span>
          </div>

          {/* Definition body */}
          <p
            style={{
              fontFamily: fonts.ui,
              fontSize: '14px',
              color: colors.ink,
              lineHeight: 1.7,
              margin: '0 0 12px',
            }}
          >
            {posDef.definition}
          </p>

          {/* Example chips */}
          {posDef.examples && posDef.examples.length > 0 && (
            <div>
              <div
                style={{
                  fontFamily: fonts.ui,
                  fontSize: '11px',
                  fontVariant: 'small-caps',
                  color: colors.goldMuted,
                  letterSpacing: '0.8px',
                  fontWeight: 700,
                  marginBottom: '6px',
                }}
              >
                Examples
              </div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                }}
              >
                {posDef.examples.map((ex, i) => (
                  <span
                    key={i}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'baseline',
                      gap: '6px',
                      padding: '4px 12px',
                      background: typeBgLight(word.type),
                      border: `1px solid ${tc}`,
                      borderRadius: '20px',
                      fontFamily: fonts.arabic,
                      fontSize: '15px',
                      color: colors.ink,
                      direction: 'rtl',
                    }}
                  >
                    {ex.arabic}
                    <span
                      style={{
                        fontFamily: fonts.ui,
                        fontSize: '11px',
                        color: colors.goldMuted,
                        direction: 'ltr',
                        fontStyle: 'italic',
                      }}
                    >
                      {ex.gloss}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Meaning ───────────────────────────────────────────────────── */}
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

      {/* ── Explore Morphology CTA ───────────────────────────────────── */}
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
