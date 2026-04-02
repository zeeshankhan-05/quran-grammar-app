import React from 'react';
import { colors, fonts } from '../styles/tokens';

/**
 * ConceptPill — a gold Arabic term pill that triggers the Layer 5
 * concept explainer bottom sheet when tapped.
 *
 * @param {Object} props
 * @param {string} props.arabic - Arabic term to display
 * @param {boolean} props.isAdvanced - whether advanced mode is active
 * @param {function} props.onTap - callback when tapped, receives the Arabic term
 */
export default function ConceptPill({ arabic, isAdvanced, onTap }) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onTap(arabic);
      }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 14px',
        background: colors.goldLight,
        border: `1.5px solid ${colors.gold}`,
        borderRadius: '20px',
        cursor: 'pointer',
        fontFamily: fonts.arabic,
        fontSize: '17px',
        color: colors.gold,
        direction: 'rtl',
        transition: 'all 0.2s ease',
        lineHeight: 1.6,
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'rgba(201,168,76,0.28)';
        e.currentTarget.style.transform = 'translateY(-1px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = colors.goldLight;
        e.currentTarget.style.transform = 'translateY(0)';
      }}
      title={isAdvanced ? arabic : `${arabic} — tap to learn`}
      aria-label={`Learn about ${arabic}`}
    >
      <span>{arabic}</span>
      {!isAdvanced && (
        <span
          style={{
            fontFamily: fonts.ui,
            fontSize: '11px',
            color: colors.goldMuted,
            fontStyle: 'italic',
          }}
        >
          (tap to learn)
        </span>
      )}
    </button>
  );
}
