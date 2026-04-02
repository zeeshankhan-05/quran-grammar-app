import React, { useState, useCallback, useEffect } from 'react';
import { colors, fonts } from './styles/tokens';
import { ayahMeta, words } from './data/ayah-2-26';
import AyahView from './components/AyahView';
import DrillDown from './components/DrillDown';

/**
 * useIsMobile — returns true when viewport width < 768px.
 * Re-evaluates on resize so the layout adapts live.
 */
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return isMobile;
}

/**
 * App — root component for the Quranic Grammar Explorer.
 *
 * Manages:
 * - Selected word state
 * - Layer open/close states (progressive depth — layers 1–4)
 * - Beginner/Advanced mode toggle
 * - Responsive layout (desktop two-panel vs mobile single-column)
 */
export default function App() {
  // Default: word index 3 (يَسْتَحْيِي) is pre-selected
  const [selectedWordId, setSelectedWordId] = useState(3);
  const [isAdvanced, setIsAdvanced] = useState(false);
  // Layer open map: only Layer 1 is open initially
  const [layersOpen, setLayersOpen] = useState({ 1: true, 2: false, 3: false, 4: false });

  const isMobile = useIsMobile();

  // Select a word — resets layers to { 1: open, 2–4: closed }
  const handleSelectWord = useCallback((id) => {
    setSelectedWordId(id);
    setLayersOpen({ 1: true, 2: false, 3: false, 4: false });
    // On mobile, smoothly scroll down to the DrillDown panel
    if (window.innerWidth < 768) {
      setTimeout(() => {
        const el = document.getElementById('drilldown-panel');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    }
  }, []);

  // Toggle a specific layer open/close
  const handleToggleLayer = useCallback((num) => {
    setLayersOpen((prev) => ({ ...prev, [num]: !prev[num] }));
  }, []);

  // Open a specific layer (used by CTA buttons within layers)
  const handleOpenLayer = useCallback((num) => {
    setLayersOpen((prev) => ({ ...prev, [num]: true }));
  }, []);

  const selectedWord = words.find((w) => w.id === selectedWordId) || null;

  // ─── Layout variables ─────────────────────────────────────────────────────
  const rootStyle = {
    minHeight: '100%',
    background: colors.parchment,
    backgroundImage: `
      radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.06) 0%, transparent 70%),
      radial-gradient(ellipse at 80% 20%, rgba(201,168,76,0.04) 0%, transparent 60%)
    `,
    fontFamily: fonts.ui,
    display: 'flex',
    flexDirection: 'column',
    ...(isMobile ? {} : { height: '100%' }),
  };

  const mainStyle = {
    flex: 1,
    display: 'flex',
    flexDirection: isMobile ? 'column' : 'row',
    ...(isMobile ? { minHeight: 0 } : { overflow: 'hidden' }),
  };

  const leftPanelStyle = isMobile
    ? {
        width: '100%',
        borderBottom: `1px solid rgba(201,168,76,0.2)`,
        paddingTop: '16px',
      }
    : {
        width: '42%',
        minWidth: '320px',
        borderRight: `1px solid rgba(201,168,76,0.2)`,
        overflowY: 'auto',
        paddingTop: '20px',
      };

  const rightPanelStyle = isMobile
    ? { width: '100%' }
    : { flex: 1, minWidth: '0', overflowY: 'auto' };

  return (
    <div style={rootStyle}>
      {/* ── HEADER ─────────────────────────────────────────────────────── */}
      <header
        style={{
          background: colors.ink,
          padding: isMobile ? '10px 16px' : '14px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '8px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        {/* Left: Bismillah + subtitle */}
        <div style={{ minWidth: 0, flex: '0 1 auto' }}>
          <div
            style={{
              fontFamily: fonts.arabic,
              fontSize: isMobile ? '18px' : '24px',
              color: colors.gold,
              direction: 'rtl',
              lineHeight: 1.3,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </div>
          {!isMobile && (
            <div
              style={{
                fontFamily: fonts.ui,
                fontSize: '14px',
                color: 'rgba(201,168,76,0.7)',
                letterSpacing: '1px',
                marginTop: '2px',
              }}
            >
              Quranic Grammar Explorer
            </div>
          )}
        </div>

        {/* Center: Surah/Ayah label */}
        <div
          style={{
            fontFamily: fonts.ui,
            fontSize: isMobile ? '13px' : '15px',
            color: 'rgba(255,255,255,0.7)',
            fontWeight: 600,
            textAlign: 'center',
          }}
        >
          {ayahMeta.surahName} {ayahMeta.surahNumber}:{ayahMeta.ayahNumber}
        </div>

        {/* Right: Mode toggle */}
        <button
          onClick={() => setIsAdvanced((prev) => !prev)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: isMobile ? '6px 12px' : '8px 18px',
            background: isAdvanced
              ? 'rgba(201,168,76,0.2)'
              : 'rgba(255,255,255,0.08)',
            border: `1.5px solid ${isAdvanced ? colors.gold : 'rgba(255,255,255,0.2)'}`,
            borderRadius: '20px',
            cursor: 'pointer',
            fontFamily: fonts.ui,
            fontSize: isMobile ? '12px' : '14px',
            color: isAdvanced ? colors.gold : 'rgba(255,255,255,0.8)',
            transition: 'all 0.2s ease',
            flexShrink: 0,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = isAdvanced
              ? 'rgba(201,168,76,0.3)'
              : 'rgba(255,255,255,0.14)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = isAdvanced
              ? 'rgba(201,168,76,0.2)'
              : 'rgba(255,255,255,0.08)';
          }}
          aria-label={`Switch to ${isAdvanced ? 'Beginner' : 'Advanced'} mode`}
        >
          <span style={{ fontSize: isMobile ? '14px' : '18px' }}>
            {isAdvanced ? '🎓' : '📖'}
          </span>
          <span>{isAdvanced ? 'Advanced' : 'Beginner'}</span>
        </button>
      </header>

      {/* ── MAIN CONTENT ────────────────────────────────────────────────── */}
      <main style={mainStyle}>
        {/* Left panel — Ayah View */}
        <div style={leftPanelStyle}>
          <AyahView
            ayahMeta={ayahMeta}
            words={words}
            selectedWordId={selectedWordId}
            onSelectWord={handleSelectWord}
            isMobile={isMobile}
          />
        </div>

        {/* Right panel — Drill-Down */}
        <div id="drilldown-panel" style={rightPanelStyle}>
          <DrillDown
            word={selectedWord}
            isAdvanced={isAdvanced}
            layersOpen={layersOpen}
            onToggleLayer={handleToggleLayer}
            onOpenLayer={handleOpenLayer}
            onSelectWord={handleSelectWord}
            isMobile={isMobile}
          />
        </div>
      </main>
    </div>
  );
}
