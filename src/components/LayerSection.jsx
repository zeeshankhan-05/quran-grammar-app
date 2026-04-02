import React, { useRef, useEffect } from 'react';
import { colors, fonts } from '../styles/tokens';

/**
 * LayerSection — reusable accordion section for Layers 1–4.
 * Each layer is collapsible, numbered, titled, and animates open/closed.
 *
 * @param {Object} props
 * @param {number} props.num - layer number (1–4)
 * @param {string} props.title - layer title
 * @param {boolean} props.open - whether the section is expanded
 * @param {function} props.onToggle - callback to toggle open/closed
 * @param {React.ReactNode} props.children - layer content
 */
export default function LayerSection({ num, title, open, onToggle, children }) {
  const contentRef = useRef(null);

  // Smooth scroll into view when opened
  useEffect(() => {
    if (open && contentRef.current) {
      setTimeout(() => {
        contentRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 80);
    }
  }, [open]);

  return (
    <div
      style={{
        borderTop: `1px solid rgba(201,168,76,0.25)`,
        marginTop: '4px',
      }}
    >
      {/* Accordion header */}
      <button
        onClick={onToggle}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          width: '100%',
          padding: '14px 16px',
          background: open ? colors.goldLight : 'transparent',
          border: 'none',
          cursor: 'pointer',
          fontFamily: fonts.ui,
          fontSize: '15px',
          color: colors.ink,
          textAlign: 'left',
          transition: 'background 0.2s ease',
        }}
        onMouseEnter={(e) => {
          if (!open) e.currentTarget.style.background = 'rgba(201,168,76,0.08)';
        }}
        onMouseLeave={(e) => {
          if (!open) e.currentTarget.style.background = 'transparent';
        }}
        aria-expanded={open}
        aria-controls={`layer-${num}-content`}
        id={`layer-${num}-header`}
      >
        {/* Layer number badge */}
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '26px',
            height: '26px',
            borderRadius: '50%',
            background: open ? colors.gold : 'rgba(201,168,76,0.2)',
            color: open ? '#fff' : colors.goldMuted,
            fontFamily: fonts.ui,
            fontSize: '13px',
            fontWeight: 700,
            flexShrink: 0,
          }}
        >
          {num}
        </span>

        {/* Title */}
        <span style={{ flex: 1, fontWeight: 600 }}>{title}</span>

        {/* Chevron */}
        <span
          style={{
            fontSize: '14px',
            color: colors.goldMuted,
            transform: open ? 'rotate(180deg)' : 'rotate(0)',
            transition: 'transform 0.25s ease',
          }}
        >
          ▼
        </span>
      </button>

      {/* Accordion content with smooth expand/collapse */}
      <div
        id={`layer-${num}-content`}
        role="region"
        aria-labelledby={`layer-${num}-header`}
        ref={contentRef}
        style={{
          maxHeight: open ? '2000px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.25s ease',
          opacity: open ? 1 : 0,
        }}
      >
        <div style={{ padding: '8px 16px 20px' }}>{children}</div>
      </div>
    </div>
  );
}
