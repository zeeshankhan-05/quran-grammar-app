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
  verb_imperfect: {
    name: 'فعل مضارع',
    nameEn: 'Imperfect Verb',
    definition:
      'Expresses an ongoing, habitual, or future action. Can appear in indicative (مرفوع), subjunctive (منصوب), or jussive (مجزوم) mood depending on the particle before it.',
    examples: [
      { arabic: 'يَضْرِبُ', gloss: 'he strikes' },
      { arabic: 'يَذْهَبُ', gloss: 'he goes' },
    ],
  },

  verb_imperfect_formX: {
    name: 'فعل مضارع — باب استفعال',
    nameEn: 'Imperfect Verb (Form X)',
    definition:
      'Form X (استفعال) typically carries the meaning of seeking, requesting, or considering something. The imperfect form expresses this as an ongoing action.',
    examples: [
      { arabic: 'يَسْتَحْيِي', gloss: 'he shies away / considers shameful' },
      { arabic: 'يَسْتَغْفِرُ', gloss: 'he seeks forgiveness' },
    ],
  },

  verb_perfect: {
    name: 'فعل ماضي',
    nameEn: 'Perfect Verb',
    definition:
      'Expresses a completed past action. The default 3rd person masculine singular form ends in a fatha. It does not change for mood.',
    examples: [
      { arabic: 'ضَرَبَ', gloss: 'he struck' },
      { arabic: 'ذَهَبَ', gloss: 'he went' },
    ],
  },

  noun_majestic: {
    name: 'لفظ الجلالة',
    nameEn: 'Majestic Noun (Allah)',
    definition:
      'The proper name of God in Arabic. It is always definite, always masculine singular, and grammatically functions as a regular noun (subject, object, etc.).',
    examples: [{ arabic: 'اللَّهُ', gloss: 'Allah' }],
  },

  noun_indefinite: {
    name: 'اسم نكرة',
    nameEn: 'Indefinite Noun',
    definition:
      "A noun with no specific referent. Marked by tanwin (double vowel ending: ً ٍ ٌ) and no ال prefix. Corresponds roughly to 'a' or 'an' in English.",
    examples: [
      { arabic: 'مَثَلٌ', gloss: 'an example' },
      { arabic: 'كِتَابٌ', gloss: 'a book' },
    ],
  },

  noun_indefinite_fem: {
    name: 'اسم نكرة مؤنث',
    nameEn: 'Indefinite Noun (Feminine)',
    definition:
      'An indefinite noun of feminine gender, typically marked by the tā marbūṭa (ة) ending. Takes tanwin in the indefinite.',
    examples: [
      { arabic: 'بَعُوضَةٌ', gloss: 'a mosquito' },
      { arabic: 'مَدْرَسَةٌ', gloss: 'a school' },
    ],
  },

  particle_emphasis: {
    name: 'حرف توكيد ونصب',
    nameEn: 'Particle of Emphasis',
    definition:
      'Places its subject noun in the accusative case (اسم إنَّ) and its predicate in the nominative (خبر إنَّ). Asserts the truth of the following statement emphatically.',
    examples: [{ arabic: 'إِنَّ', gloss: 'Indeed / Verily' }],
  },

  particle_negation: {
    name: 'لا نافية',
    nameEn: 'Particle of Negation',
    definition:
      'Negates an imperfect verb when placed directly before it. Does not change the verb\'s case. The negation applies only to the immediately following verbal clause.',
    examples: [{ arabic: 'لَا', gloss: 'not / does not' }],
  },

  particle_masdari: {
    name: 'حرف مصدر ونصب',
    nameEn: 'Infinitive Accusative Particle',
    definition:
      'When placed before an imperfect verb, it puts that verb in the subjunctive (منصوب) and converts the verb phrase into a verbal noun (مصدر مؤول) that can function as a subject or object.',
    examples: [{ arabic: 'أَن', gloss: 'to / that (infinitive)' }],
  },

  particle_connective: {
    name: 'صلة زائدة',
    nameEn: 'Connective Emphasis Particle',
    definition:
      'A non-operative particle that adds rhetorical weight or connects a preceding noun to what follows. It does not change the case of any word around it.',
    examples: [{ arabic: 'مَّا', gloss: 'emphatic connector' }],
  },
};
