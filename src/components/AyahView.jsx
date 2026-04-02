import React from 'react';
import { colors, fonts, typeColor, typeBgLight } from '../styles/tokens';

/**
 * AyahView — left panel showing the Arabic ayah text as tappable word chips,
 * translation, color-coded legend, and scrollable word list.
 */
export default function AyahView({ ayahMeta, words, selectedWordId, onSelectWord, isMobile }) {
  const legendItems = [
    { type: 'verb', label: 'Verb' },
    { type: 'noun', label: 'Noun' },
    { type: 'particle', label: 'Particle' },
  ];

  return (
    <div
      style={{
        // Mobile: natural height, document-level scroll
        // Desktop: the parent panel handles overflow
        padding: isMobile ? '0 16px 24px' : '0 24px 24px',
      }}
    >
      {/* Decorative gold gradient rule */}
      <div
        style={{
          height: '3px',
          background: `linear-gradient(90deg, transparent, ${colors.gold}, transparent)`,
          marginBottom: '20px',
        }}
      />

      {/* Ayah number + Surah name */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          marginBottom: '20px',
        }}
      >
        {/* Gold circle with Arabic ayah number */}
        <div
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: `linear-gradient(135deg, ${colors.gold}, #b8933e)`,
            boxShadow: '0 2px 8px rgba(201,168,76,0.3)',
          }}
        >
          <span
            style={{
              fontFamily: fonts.arabic,
              fontSize: '22px',
              color: '#fff',
              lineHeight: 1,
            }}
          >
            {ayahMeta.ayahNumberArabic}
          </span>
        </div>
        <div>
          <div
            style={{
              fontFamily: fonts.arabic,
              fontSize: '22px',
              color: colors.ink,
              direction: 'rtl',
              lineHeight: 1.3,
            }}
          >
            {ayahMeta.surahNameArabic}
          </div>
          <div
            style={{
              fontFamily: fonts.ui,
              fontSize: '13px',
              color: colors.goldMuted,
            }}
          >
            {ayahMeta.surahName} {ayahMeta.surahNumber}:{ayahMeta.ayahNumber}
          </div>
        </div>
      </div>

      {/* Main Arabic text — tappable word chips, RTL flow */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '8px',
          direction: 'rtl',
          padding: '16px',
          background: colors.parchmentLight,
          borderRadius: '12px',
          border: '1px solid rgba(201,168,76,0.15)',
          marginBottom: '16px',
          justifyContent: 'center',
        }}
      >
        {words.map((word) => {
          const isSelected = word.id === selectedWordId;
          const tc = typeColor(word.type);

          return (
            <button
              key={word.id}
              onClick={() => onSelectWord(word.id)}
              style={{
                position: 'relative',
                display: 'inline-block',
                padding: isMobile ? '6px 10px 10px' : '8px 14px 12px',
                fontFamily: fonts.arabic,
                // Slightly smaller on mobile so all 9 words fit in fewer rows
                fontSize: isMobile ? '20px' : '26px',
                color: colors.ink,
                background: isSelected ? colors.goldLight : 'transparent',
                border: `2px solid ${isSelected ? colors.gold : tc}`,
                borderRadius: '10px',
                cursor: 'pointer',
                direction: 'rtl',
                lineHeight: 1.4,
                transition: 'all 0.2s ease',
                transform: isSelected ? 'translateY(-2px)' : 'translateY(0)',
                boxShadow: isSelected
                  ? `0 4px 16px rgba(201,168,76,0.3), 0 0 0 1px ${colors.gold}`
                  : '0 1px 3px rgba(0,0,0,0.06)',
              }}
              onMouseEnter={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)';
                }
              }}
            >
              {word.arabic}
              {/* Gold underline bar when selected */}
              {isSelected && (
                <div
                  style={{
                    position: 'absolute',
                    bottom: '2px',
                    left: '20%',
                    right: '20%',
                    height: '3px',
                    borderRadius: '2px',
                    background: colors.gold,
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* ── Nusrat's translation — Urdu above, English below ─────────── */}
      <div
        style={{
          marginBottom: '20px',
          padding: '0 8px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px',
        }}
      >
        {/* Urdu translation */}
        <div
          style={{
            fontFamily: fonts.arabic,   // Amiri covers Urdu Nastaliq glyphs
            fontSize: '17px',
            color: colors.ink,
            lineHeight: 1.9,            // Urdu needs extra leading for diacritics
            direction: 'rtl',
            fontStyle: 'normal',
          }}
        >
          {ayahMeta.translationUrdu}
        </div>

        {/* English translation */}
        <div
          style={{
            fontFamily: fonts.ui,       // EB Garamond
            fontSize: '15px',
            color: colors.goldMuted,
            fontStyle: 'italic',
            lineHeight: 1.6,
            direction: 'ltr',
          }}
        >
          "{ayahMeta.translationEn}"
        </div>
      </div>

      {/* Color-coded legend */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          marginBottom: '20px',
          padding: '10px 0',
          borderTop: '1px solid rgba(201,168,76,0.15)',
          borderBottom: '1px solid rgba(201,168,76,0.15)',
        }}
      >
        {legendItems.map((item) => (
          <div
            key={item.type}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <div
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: typeColor(item.type),
              }}
            />
            <span
              style={{
                fontFamily: fonts.ui,
                fontSize: '13px',
                color: colors.ink,
              }}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* Scrollable word list */}
      <div>
        <div
          style={{
            fontFamily: fonts.ui,
            fontSize: '12px',
            fontVariant: 'small-caps',
            color: colors.goldMuted,
            letterSpacing: '1px',
            marginBottom: '10px',
            fontWeight: 700,
          }}
        >
          Word List
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
            borderRadius: '10px',
            overflow: 'hidden',
            border: '1px solid rgba(201,168,76,0.15)',
          }}
        >
          {words.map((word) => {
            const isSelected = word.id === selectedWordId;
            const tc = typeColor(word.type);

            return (
              <button
                key={word.id}
                onClick={() => onSelectWord(word.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '10px 14px',
                  background: isSelected ? colors.goldLight : colors.parchmentLight,
                  border: 'none',
                  borderLeft: isSelected ? `3px solid ${colors.gold}` : '3px solid transparent',
                  cursor: 'pointer',
                  fontFamily: fonts.ui,
                  fontSize: '14px',
                  color: colors.ink,
                  textAlign: 'left',
                  transition: 'all 0.2s ease',
                  width: '100%',
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.background = 'rgba(201,168,76,0.06)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.background = colors.parchmentLight;
                  }
                }}
              >
                {/* Arabic word */}
                <span
                  style={{
                    fontFamily: fonts.arabic,
                    fontSize: '20px',
                    direction: 'rtl',
                    minWidth: '80px',
                    textAlign: 'right',
                  }}
                >
                  {word.arabic}
                </span>

                {/* English gloss */}
                <span
                  style={{
                    flex: 1,
                    color: colors.goldMuted,
                    fontStyle: 'italic',
                    fontSize: '13px',
                  }}
                >
                  {word.translation}
                </span>

                {/* Type badge */}
                <span
                  style={{
                    display: 'inline-block',
                    padding: '2px 10px',
                    borderRadius: '12px',
                    border: `1.5px solid ${tc}`,
                    background: typeBgLight(word.type),
                    fontSize: '11px',
                    fontWeight: 600,
                    color: tc,
                    textTransform: 'capitalize',
                    flexShrink: 0,
                  }}
                >
                  {word.type}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
