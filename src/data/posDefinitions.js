/**
 * posDefinitions.js — Part-of-Speech grammar type database.
 *
 * Keyed by posKey strings used in word objects (ayah-2-26.js).
 * Each entry has:
 *  - name      : Arabic grammatical term
 *  - nameEn    : English name
 *  - definition: 2–3 sentence explanation
 *  - examples  : array of { arabic, gloss } objects
 */

export const POS_DEFINITIONS = {

  // ── Verbs ───────────────────────────────────────────────────────────────

  verb_imperfect: {
    name: 'فعل مضارع',
    nameEn: 'Imperfect Verb',
    definition:
      'The imperfect tense covers present and future actions, beginning with one of the four prefix letters أ ن ي ت. ' +
      'It expresses ongoing, habitual, or future action. ' +
      'Its ending (إعراب) changes with mood: indicative (مرفوع), subjunctive (منصوب), or jussive (مجزوم).',
    examples: [
      { arabic: 'يَضْرِبُ', gloss: 'he strikes (indicative)' },
      { arabic: 'يَضْرِبَ', gloss: 'he strikes (subjunctive, after أَن)' },
    ],
  },

  verb_perfect: {
    name: 'فعل ماضي',
    nameEn: 'Perfect Verb',
    definition:
      'The perfect tense expresses a completed, past action. ' +
      'In its default 3rd person masculine singular form it ends in فتحة. ' +
      'It does not change for case (إعراب) — only for person, gender, and number.',
    examples: [
      { arabic: 'ضَرَبَ', gloss: 'he struck' },
      { arabic: 'كَتَبَ', gloss: 'he wrote' },
    ],
  },

  verb_imperfect_formX: {
    name: 'فعل مضارع — باب استفعال',
    nameEn: 'Imperfect Verb — Form X',
    definition:
      'Form X (استفعال) is built on the pattern اسْتَفْعَلَ — يَسْتَفْعِلُ. ' +
      'It typically carries the meaning of seeking, requesting, or deeming something to be the case. ' +
      'It is one of the derived verb forms (أوزان) that add nuance beyond the base root.',
    examples: [
      { arabic: 'يَسْتَحْيِي', gloss: 'he shies away / considers shameful' },
      { arabic: 'يَسْتَغْفِرُ', gloss: 'he seeks forgiveness' },
    ],
  },

  // ── Nouns ───────────────────────────────────────────────────────────────

  noun_proper: {
    name: 'اسم علم',
    nameEn: 'Proper Noun',
    definition:
      'A proper noun names a specific, unique entity — a person, place, or divine name. ' +
      'It is always definite (معرفة) by nature, even without the ال article. ' +
      'It is fully declined for case (nominative, accusative, genitive) like other nouns.',
    examples: [
      { arabic: 'اللَّهُ', gloss: 'Allah' },
      { arabic: 'مُحَمَّدٌ', gloss: 'Muhammad' },
    ],
  },

  noun_definite: {
    name: 'اسم معرفة',
    nameEn: 'Definite Noun',
    definition:
      'A definite noun refers to something already known or specific. ' +
      'It is made definite either by the definite article ال, by belonging to an إضافة (possessive) construction, or by being a proper noun or pronoun. ' +
      'Definite nouns do not take tanwīn (nunation).',
    examples: [
      { arabic: 'الْكِتَابُ', gloss: 'the book' },
      { arabic: 'كِتَابُ اللَّهِ', gloss: 'the book of Allah (إضافة)' },
    ],
  },

  noun_indefinite: {
    name: 'اسم نكرة',
    nameEn: 'Indefinite Noun',
    definition:
      'An indefinite noun refers to an unspecified entity — equivalent to "a" or "an" in English. ' +
      'It is marked by tanwīn (nunation: ً ٍ ٌ) and does not carry the ال article. ' +
      'Tanwīn also indicates the grammatical case: ٌ = nominative, ً = accusative, ٍ = genitive.',
    examples: [
      { arabic: 'مَثَلٌ', gloss: 'an example (nominative)' },
      { arabic: 'بَعُوضَةً', gloss: 'a mosquito (accusative)' },
    ],
  },

  // ── Particles ───────────────────────────────────────────────────────────

  particle_masdari: {
    name: 'حرف مصدر ونصب',
    nameEn: 'Maṣdar Particle',
    definition:
      'This particle takes the verb that follows it and converts the combined unit into a verbal noun phrase (مصدر مؤول). ' +
      'It also puts the following verb into the subjunctive mood (منصوب). ' +
      'The resulting مصدر مؤول functions as a noun in the sentence — typically as subject or object.',
    examples: [
      { arabic: 'أَن', gloss: 'that / to (infinitive)' },
    ],
  },

  particle_emphasis: {
    name: 'حرف توكيد ونصب',
    nameEn: 'Emphatic Particle',
    definition:
      'This particle introduces a nominal sentence with strong emphasis, similar to "indeed" or "verily". ' +
      'It puts its subject (اسم إنَّ) in the accusative case (منصوب) and its predicate (خبر إنَّ) in the nominative (مرفوع). ' +
      'It belongs to the group called الحروف المشبهة بالفعل — particles that behave like verbs in their effect on the sentence.',
    examples: [
      { arabic: 'إِنَّ', gloss: 'indeed / verily' },
      { arabic: 'أَنَّ', gloss: 'that (reported speech)' },
    ],
  },

  particle_negation: {
    name: 'حرف نافية',
    nameEn: 'Negation Particle',
    definition:
      'A negation particle negates the word or clause that follows it. ' +
      'لَا negates imperfect verbs without changing their case; مَا negates perfect verbs or nominal sentences. ' +
      'Neither particle itself carries any case ending — it is مبني (indeclinable).',
    examples: [
      { arabic: 'لَا', gloss: 'not (negates imperfect verb)' },
      { arabic: 'مَا', gloss: 'not / what (negates perfect or nominal)' },
    ],
  },

  particle_connective: {
    name: 'حرف توكيد — صلة زائدة',
    nameEn: 'Emphatic Connective Particle',
    definition:
      'A particle inserted for emphasis that has no grammatical effect on the words around it (لا محل له من الإعراب). ' +
      'It is called زائدة (extra/expletive) because removing it does not change the syntactic structure. ' +
      'Its function is purely rhetorical: to add weight and connect the following word smoothly.',
    examples: [
      { arabic: 'مَّا', gloss: 'emphatic connector (after مثلًا)' },
    ],
  },
};
