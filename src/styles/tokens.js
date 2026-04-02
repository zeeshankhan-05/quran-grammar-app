/**
 * Design tokens for the Quranic Grammar Explorer.
 * All color, font, and spacing values are defined here
 * for consistency across all components.
 */

export const colors = {
  parchment: '#F5EDD6',
  parchmentLight: '#FDFAF0',
  ink: '#1A1208',
  gold: '#C9A84C',
  goldLight: 'rgba(201,168,76,0.15)',
  verbGreen: '#2D6A4F',
  nounBlue: '#1B4F72',
  particleAmber: '#D4860B',
  goldMuted: '#8a6a2e',
};

export const fonts = {
  arabic: "'Amiri', serif",
  ui: "'EB Garamond', serif",
};

/**
 * Returns the color associated with a given word type.
 * @param {'verb' | 'noun' | 'particle'} type
 * @returns {string} CSS color value
 */
export function typeColor(type) {
  switch (type) {
    case 'verb': return colors.verbGreen;
    case 'noun': return colors.nounBlue;
    case 'particle': return colors.particleAmber;
    default: return colors.ink;
  }
}

/**
 * Returns a light background tint for a given word type.
 * Used for badges, chips, and node fills in diagrams.
 */
export function typeBgLight(type) {
  switch (type) {
    case 'verb': return 'rgba(45,106,79,0.10)';
    case 'noun': return 'rgba(27,79,114,0.10)';
    case 'particle': return 'rgba(212,134,11,0.10)';
    default: return 'rgba(0,0,0,0.05)';
  }
}
