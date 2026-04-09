/**
 * Grammar data for Surah Al-Baqarah 2:26
 * Sourced from Nusrat's hand-drawn PDF grammar tree diagrams.
 *
 * This file contains:
 *  - ayahMeta: metadata about the ayah
 *  - words: array of word objects with layers 1–4 data
 *    Each word carries a posKey field mapping to POS_DEFINITIONS in posDefinitions.js
 *
 * Particle words carry three semantic fields instead of generic morphology:
 *  - layer2.particleType    — grammatical classification of the particle
 *  - layer2.particleEffect  — what it does to the following word/phrase
 *  - layer2.particleFunction — its role/meaning in the sentence
 */

export const ayahMeta = {
  surahName: 'Al-Baqarah',
  surahNameArabic: 'سورة البقرة',
  surahNumber: 2,
  ayahNumber: 26,
  ayahNumberArabic: '٢٦',
  arabicText: 'إِنَّ ٱللَّهَ لَا يَسْتَحْيِي أَن يَضْرِبَ مَثَلًا مَّا بَعُوضَةً',
  // Nusrat's translations (from her PDF grammar tree diagrams — the only source used in this app)
  translationUrdu:
    'بے شک اللہ نہیں شرماتا کہ وہ بیان کرے کوئی مثال جیسے ایک مچھر کی',
  translationEn:
    'Indeed Allah does not shy away from giving an example even of a mosquito',
};

export const words = [
  // ─── Word 0: إِنَّ (particle) ────────────────────────────────────────────
  {
    id: 0,
    arabic: 'إِنَّ',
    transliteration: 'Inna',
    type: 'particle',
    root: null,
    translation: 'Indeed / Verily',
    posKey: 'particle_emphasis',
    layer2: {
      particleType: 'Accusative Particle of Emphasis (حرف توكيد ونصب)',
      particleEffect:
        'Puts its noun (اسم إنَّ) in accusative case and its predicate (خبر إنَّ) in nominative case',
      particleFunction:
        'Emphatic assertion — affirms the truth of the following nominal sentence',
    },
    layer3: {
      role: 'Particle of Emphasis',
      roleArabic: 'حرف توكيد',
      connectedTo: 'اللَّهَ (Noun of إنَّ)',
      sentence: 'Opens the nominal sentence (جملة اسمية)',
      beginnerExplanation:
        'إِنَّ emphasises the sentence. Think of it as saying "truly" or "indeed". It changes the grammar of the word that follows it.',
    },
  },

  // ─── Word 1: ٱللَّهَ (noun) ──────────────────────────────────────────────
  {
    id: 1,
    arabic: 'ٱللَّهَ',
    transliteration: 'Allāha',
    type: 'noun',
    root: 'ا ل ه',
    translation: 'Allah',
    posKey: 'noun_majestic',
    layer2: {
      type: 'Proper Noun — Majestic',
      typeArabic: 'لفظ الجلالة',
      details: [
        { label: 'Definiteness', value: 'Definite (معرفة)' },
        { label: 'Gender', value: 'Masculine (مذكر)' },
        { label: 'Number', value: 'Singular (مفرد)' },
        { label: 'Case', value: 'Accusative — منصوب (Noun of إنَّ)' },
      ],
    },
    layer3: {
      role: 'Noun of إنَّ',
      roleArabic: 'اسم إنَّ',
      connectedTo: 'إنَّ',
      sentence: 'Subject-equivalent of the nominal sentence',
      beginnerExplanation:
        `اللَّهَ is the name of God, placed in the accusative case by إنَّ. It functions as the subject of the sentence, but grammatically it's called اسم إنَّ.`,
    },
  },

  // ─── Word 2: لَا (particle) ──────────────────────────────────────────────
  {
    id: 2,
    arabic: 'لَا',
    transliteration: 'Lā',
    type: 'particle',
    root: null,
    translation: 'not',
    posKey: 'particle_negation',
    layer2: {
      particleType: 'Particle of Negation (لا نافية)',
      particleEffect: 'Negates the following imperfect verb — no case change on the verb',
      particleFunction: "Negates the verbal sentence: 'does not shy away'",
    },
    layer3: {
      role: 'Negation Particle',
      roleArabic: 'لا نافية',
      connectedTo: 'يَسْتَحْيِي',
      sentence: 'Part of the predicate (خبر) of إنَّ',
      beginnerExplanation:
        'لَا simply means "not". It negates the verb that follows: يَسْتَحْيِي — so the clause means "He does not shy away".',
    },
  },

  // ─── Word 3: يَسْتَحْيِي (verb) ─────────────────────────────────────────
  {
    id: 3,
    arabic: 'يَسْتَحْيِي',
    transliteration: 'Yastaḥyī',
    type: 'verb',
    root: 'ح ي ي',
    translation: 'He is shy / He shies away',
    posKey: 'verb_imperfect_formX',
    paradigm: 'اِسْتَحْيَا — يَسْتَحْيِي',
    layer2: {
      type: 'Imperfect Verb — Form X (استفعال)',
      typeArabic: 'فعل مضارع — باب استفعال',
      details: [
        { label: 'Tense', value: 'Imperfect (مضارع)' },
        { label: 'Person', value: '3rd (غائب)' },
        { label: 'Gender', value: 'Masculine (مذكر)' },
        { label: 'Number', value: 'Singular (مفرد)' },
        { label: 'Form', value: 'Form X — اسْتَفْعَلَ' },
        { label: 'Subject', value: "Hidden pronoun 'هو' (فاعل ضمير مستتر)" },
      ],
    },
    layer3: {
      role: 'Predicate of إنَّ',
      roleArabic: 'خبر إنَّ',
      connectedTo: 'إنَّ (via لا نافية)',
      sentence: 'Core of the verbal predicate (خبر إنَّ)',
      beginnerExplanation:
        'يَسْتَحْيِي is the main verb — "He shies away". Together with لا (not), the clause means "He does not shy away". This entire verbal clause is what is being said about اللَّه — making it the خبر (predicate) of إنَّ.',
    },
  },

  // ─── Word 4: أَن (particle) ──────────────────────────────────────────────
  {
    id: 4,
    arabic: 'أَن',
    transliteration: 'An',
    type: 'particle',
    root: null,
    translation: 'to / that (infinitive)',
    posKey: 'particle_masdari',
    layer2: {
      particleType: 'Infinitive Accusative Particle (حرف مصدر ونصب)',
      particleEffect: 'Puts the following verb in subjunctive mood (منصوب)',
      particleFunction:
        'Forms a verbal noun phrase (مصدر مؤول) that acts as the direct object of يَسْتَحْيِي',
    },
    layer3: {
      role: 'Masdar Particle',
      roleArabic: 'حرف مصدر',
      connectedTo: 'يَضْرِبَ (converts to noun phrase)',
      sentence: 'أَن + يَضْرِبَ = مصدر مؤول',
      beginnerExplanation:
        'أَن turns the following verb (يَضْرِبَ) into a noun-like phrase — "the giving of an example". This combined unit (مصدر مؤول) becomes the object of يَسْتَحْيِي.',
    },
  },

  // ─── Word 5: يَضْرِبَ (verb) ─────────────────────────────────────────────
  {
    id: 5,
    arabic: 'يَضْرِبَ',
    transliteration: 'Yaḍriba',
    type: 'verb',
    root: 'ض ر ب',
    translation: 'He gives / strikes (an example)',
    posKey: 'verb_imperfect',
    paradigm: 'ضَرَبَ — يَضْرِبُ',
    layer2: {
      type: 'Imperfect Verb — Form I (Subjunctive)',
      typeArabic: 'فعل مضارع منصوب — باب فَعَلَ',
      details: [
        { label: 'Tense', value: 'Imperfect / Subjunctive (مضارع منصوب)' },
        { label: 'Person', value: '3rd (غائب)' },
        { label: 'Gender', value: 'Masculine (مذكر)' },
        { label: 'Number', value: 'Singular (مفرد)' },
        { label: 'Form', value: 'Form I — فَعَلَ يَفْعِلُ' },
        { label: 'Subject', value: "Hidden pronoun 'هو' (فاعل ضمير مستتر)" },
        { label: 'Mood', value: 'Subjunctive — منصوب (due to أَن)' },
      ],
    },
    layer3: {
      role: 'Direct Object of يَسْتَحْيِي (via مصدر مؤول)',
      roleArabic: 'مفعول به ليستحيي',
      connectedTo: 'يَسْتَحْيِي (via أَن — as مصدر مؤول)',
      sentence: 'Part of the verbal sentence (جملة فعلية)',
      beginnerExplanation:
        'يَضْرِبَ means "He gives (an example)". Because أَن precedes it, the verb is in the subjunctive mood (منصوب). Together (أن يَضْرِبَ), they function as a noun meaning "the giving of an example" — the direct object of يَسْتَحْيِي.',
    },
  },

  // ─── Word 6: مَثَلًا (noun) ──────────────────────────────────────────────
  {
    id: 6,
    arabic: 'مَثَلًا',
    transliteration: 'Mathalan',
    type: 'noun',
    root: 'م ث ل',
    translation: 'an example / a parable',
    posKey: 'noun_indefinite',
    layer2: {
      type: 'Indefinite Adverb of Example',
      typeArabic: 'نكرة — ظرف توضيحي',
      details: [
        { label: 'Definiteness', value: 'Indefinite (نكرة)' },
        { label: 'Gender', value: 'Masculine (مذكر)' },
        { label: 'Number', value: 'Singular (مفرد)' },
        { label: 'Case', value: 'Accusative — منصوب (Direct object)' },
        { label: 'Type', value: 'Adverb of example (ظرف توضيحي)' },
      ],
    },
    layer3: {
      role: 'Direct Object of يَضْرِبَ',
      roleArabic: 'مفعول به ليضرب',
      connectedTo: 'يَضْرِبَ',
      sentence: 'Object of the inner verbal sentence',
      beginnerExplanation:
        `مَثَلًا is the direct object — "an example". It's what is being given (struck). The tanween ending (ـًا) tells us it is indefinite and accusative.`,
    },
  },

  // ─── Word 7: مَّا (particle) ─────────────────────────────────────────────
  {
    id: 7,
    arabic: 'مَّا',
    transliteration: 'Mā',
    type: 'particle',
    root: null,
    translation: '(emphatic connector)',
    posKey: 'particle_connective',
    layer2: {
      particleType: 'Particle of Emphasis — Connective (صلة زائدة)',
      particleEffect: 'Non-operative — does not change the case of any surrounding word',
      particleFunction: 'Adds rhetorical emphasis; connects مثلًا to what follows',
    },
    layer3: {
      role: 'Connective Emphatic Particle',
      roleArabic: 'صلة زائدة',
      connectedTo: 'بَعُوضَةً (links it as بدل of مثلًا)',
      sentence: 'Connects مثلًا to بعوضة as its appositive substitute',
      beginnerExplanation:
        'مَّا here is an emphatic particle with no grammatical effect on the words around it. It smoothly connects مَثَلًا to بَعُوضَةً, emphasising the next word.',
    },
  },

  // ─── Word 8: بَعُوضَةً (noun) ────────────────────────────────────────────
  {
    id: 8,
    arabic: 'بَعُوضَةً',
    transliteration: `Ba'ūḍatan`,
    type: 'noun',
    root: 'ب ع ض',
    translation: 'a mosquito',
    posKey: 'noun_indefinite_fem',
    plural: 'بَعُوض',
    layer2: {
      type: 'Indefinite Feminine Singular Noun',
      typeArabic: 'نكرة مؤنث مفرد',
      details: [
        { label: 'Definiteness', value: 'Indefinite (نكرة)' },
        { label: 'Gender', value: 'Feminine (مؤنث)' },
        { label: 'Number', value: 'Singular (مفرد)' },
        { label: 'Case', value: 'Accusative — منصوب (Substitute of مثلًا)' },
        { label: 'Plural', value: 'بَعُوض' },
      ],
    },
    layer3: {
      role: 'Substitute (Badal) of مَثَلًا',
      roleArabic: 'بدل من مثل',
      connectedTo: 'مَثَلًا (as its بدل — appositive substitute)',
      sentence: "Specifies the parable as 'a mosquito'",
      beginnerExplanation:
        'بَعُوضَةً is the بدل (substitute) of مَثَلًا — it specifies what kind of example is being given: a mosquito! It takes the same case as what it substitutes (accusative).',
    },
  },
];
