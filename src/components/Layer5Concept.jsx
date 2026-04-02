import React, { useEffect, useRef } from 'react';
import { colors, fonts } from '../styles/tokens';

/**
 * Layer5Concept — bottom sheet overlay for concept explainers.
 * Triggered by tapping any gold Arabic term pill.
 * Dims the background with blur, slides up with concept details.
 */
export default function Layer5Concept({ concept, onClose }) {
  const sheetRef = useRef(null);

  // Focus trap and escape key handler
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  // Prevent body scroll while overlay is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  if (!concept) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        background: 'rgba(0,0,0,0.55)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div
        ref={sheetRef}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '600px',
          maxHeight: '85vh',
          overflowY: 'auto',
          background: colors.parchment,
          borderRadius: '20px 20px 0 0',
          padding: '28px 32px 36px',
          boxShadow: '0 -8px 40px rgba(0,0,0,0.25)',
          animation: 'slideUp 0.25s ease',
          position: 'relative',
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '20px',
            background: 'none',
            border: 'none',
            fontSize: '22px',
            color: colors.goldMuted,
            cursor: 'pointer',
            padding: '4px',
            lineHeight: 1,
          }}
          aria-label="Close concept explainer"
        >
          ✕
        </button>

        {/* Layer label */}
        <div
          style={{
            fontFamily: fonts.ui,
            fontSize: '11px',
            fontVariant: 'small-caps',
            letterSpacing: '1.5px',
            color: colors.gold,
            marginBottom: '16px',
          }}
        >
          Layer 5 — Concept Explainer
        </div>

        {/* Arabic term */}
        <div
          style={{
            fontFamily: fonts.arabic,
            fontSize: '38px',
            color: colors.gold,
            direction: 'rtl',
            lineHeight: 1.3,
            marginBottom: '6px',
          }}
        >
          {concept.termArabic}
        </div>

        {/* Transliteration + English name */}
        <div
          style={{
            fontFamily: fonts.ui,
            fontSize: '16px',
            color: colors.goldMuted,
            marginBottom: '4px',
          }}
        >
          <span style={{ fontStyle: 'italic' }}>
            {concept.transliteration}
          </span>
          <span style={{ margin: '0 8px', color: 'rgba(201,168,76,0.4)' }}>
            |
          </span>
          <span style={{ fontWeight: 600, color: colors.ink }}>
            {concept.englishName}
          </span>
        </div>

        {/* Divider */}
        <div
          style={{
            height: '1px',
            background: `linear-gradient(90deg, ${colors.gold}, transparent)`,
            margin: '18px 0',
          }}
        />

        {/* Explanation paragraph */}
        <div
          style={{
            fontFamily: fonts.ui,
            fontSize: '16px',
            color: colors.ink,
            lineHeight: 1.7,
            marginBottom: '20px',
          }}
        >
          {concept.explanation}
        </div>

        {/* Quranic example box */}
        <div
          style={{
            padding: '16px 20px',
            background: colors.ink,
            borderRadius: '10px',
          }}
        >
          <div
            style={{
              fontFamily: fonts.ui,
              fontSize: '11px',
              fontVariant: 'small-caps',
              letterSpacing: '1px',
              color: colors.gold,
              marginBottom: '8px',
            }}
          >
            Quranic Example
          </div>
          <div
            style={{
              fontFamily: fonts.arabic,
              fontSize: '22px',
              color: colors.gold,
              direction: 'rtl',
              lineHeight: 1.6,
            }}
          >
            {concept.example}
          </div>
        </div>
      </div>
    </div>
  );
}
