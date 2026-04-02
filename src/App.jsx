import React, { useState, useCallback } from 'react';
import { colors, fonts } from './styles/tokens';
import { ayahMeta, words, conceptExplainers } from './data/ayah-2-26';
import AyahView from './components/AyahView';
import DrillDown from './components/DrillDown';
import Layer5Concept from './components/Layer5Concept';

/**
 * App — root component for the Quranic Grammar Explorer.
 *
 * Manages:
 * - Selected word state
 * - Layer open/close states (progressive depth)
 * - Beginner/Advanced mode toggle
 * - Layer 5 concept explainer bottom sheet
 */
export default function App() {
  // Default: word index 3 (يَسْتَحْيِي) is pre-selected
  const [selectedWordId, setSelectedWordId] = useState(3);
  const [isAdvanced, setIsAdvanced] = useState(false);
  // Layer open map: only Layer 1 is open initially
  const [layersOpen, setLayersOpen] = useState({ 1: true, 2: false, 3: false, 4: false });
  // Active concept for Layer 5 bottom sheet
  const [activeConcept, setActiveConcept] = useState(null);

  // Select a word — resets layers to { 1: open, 2–4: closed }
  const handleSelectWord = useCallback((id) => {
    setSelectedWordId(id);
    setLayersOpen({ 1: true, 2: false, 3: false, 4: false });
    setActiveConcept(null);
  }, []);

  // Toggle a specific layer open/close
  const handleToggleLayer = useCallback((num) => {
    setLayersOpen((prev) => ({ ...prev, [num]: !prev[num] }));
  }, []);

  // Open a specific layer (used by CTA buttons within layers)
  const handleOpenLayer = useCallback((num) => {
    setLayersOpen((prev) => ({ ...prev, [num]: true }));
  }, []);

  // Open Layer 5 concept explainer
  const handleConceptTap = useCallback((arabicTerm) => {
    const concept = conceptExplainers[arabicTerm];
    if (concept) {
      setActiveConcept(concept);
    }
  }, []);

  // Close Layer 5
  const handleCloseConcept = useCallback(() => {
    setActiveConcept(null);
  }, []);

  const selectedWord = words.find((w) => w.id === selectedWordId) || null;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: colors.parchment,
        /* Subtle parchment texture from radial gradients */
        backgroundImage: `
          radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.06) 0%, transparent 70%),
          radial-gradient(ellipse at 80% 20%, rgba(201,168,76,0.04) 0%, transparent 60%)
        `,
        fontFamily: fonts.ui,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* === HEADER === */}
      <header
        style={{
          background: colors.ink,
          padding: '14px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
          position: 'relative',
          zIndex: 20,
        }}
      >
        {/* Left: Bismillah + subtitle */}
        <div>
          <div
            style={{
              fontFamily: fonts.arabic,
              fontSize: '24px',
              color: colors.gold,
              direction: 'rtl',
              lineHeight: 1.3,
            }}
          >
            بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </div>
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
        </div>

        {/* Center: Surah/Ayah label */}
        <div
          style={{
            fontFamily: fonts.ui,
            fontSize: '15px',
            color: 'rgba(255,255,255,0.7)',
            fontWeight: 600,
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
            gap: '8px',
            padding: '8px 18px',
            background: isAdvanced
              ? 'rgba(201,168,76,0.2)'
              : 'rgba(255,255,255,0.08)',
            border: `1.5px solid ${isAdvanced ? colors.gold : 'rgba(255,255,255,0.2)'}`,
            borderRadius: '20px',
            cursor: 'pointer',
            fontFamily: fonts.ui,
            fontSize: '14px',
            color: isAdvanced ? colors.gold : 'rgba(255,255,255,0.8)',
            transition: 'all 0.2s ease',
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
          <span style={{ fontSize: '18px' }}>
            {isAdvanced ? '🎓' : '📖'}
          </span>
          <span>{isAdvanced ? 'Advanced' : 'Beginner'}</span>
        </button>
      </header>

      {/* === MAIN CONTENT — two-panel layout === */}
      <main
        style={{
          flex: 1,
          display: 'flex',
          overflow: 'hidden',
        }}
      >
        {/* Left panel — Ayah View (~42% width) */}
        <div
          style={{
            width: '42%',
            minWidth: '340px',
            borderRight: '1px solid rgba(201,168,76,0.2)',
            overflowY: 'auto',
            paddingTop: '20px',
          }}
        >
          <AyahView
            ayahMeta={ayahMeta}
            words={words}
            selectedWordId={selectedWordId}
            onSelectWord={handleSelectWord}
          />
        </div>

        {/* Right panel — Drill-Down */}
        <div
          style={{
            flex: 1,
            minWidth: '400px',
            overflowY: 'auto',
          }}
        >
          <DrillDown
            word={selectedWord}
            isAdvanced={isAdvanced}
            layersOpen={layersOpen}
            onToggleLayer={handleToggleLayer}
            onOpenLayer={handleOpenLayer}
            onConceptTap={handleConceptTap}
            onSelectWord={handleSelectWord}
          />
        </div>
      </main>

      {/* === LAYER 5 — Concept Explainer Bottom Sheet === */}
      {activeConcept && (
        <Layer5Concept concept={activeConcept} onClose={handleCloseConcept} />
      )}
    </div>
  );
}
