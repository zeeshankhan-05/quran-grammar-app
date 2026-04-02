/**
 * Grammar data for Surah Al-Baqarah 2:26
 * Sourced from Nusrat's hand-drawn PDF grammar tree diagrams.
 *
 * This file contains:
 *  - ayahMeta: metadata about the ayah
 *  - words: array of word objects with layers 1–3 data
 *  - conceptExplainers: map of Arabic terms to their explanations (Layer 5)
 */

export const ayahMeta = {
  surahName: 'Al-Baqarah',
  surahNameArabic: 'سورة البقرة',
  surahNumber: 2,
  ayahNumber: 26,
  ayahNumberArabic: '٢٦',
  arabicText: 'إِنَّ ٱللَّهَ لَا يَسْتَحْيِي أَن يَضْرِبَ مَثَلًا مَّا بَعُوضَةً',
  translation:
    'Indeed, Allah is not shy to set forth an example — even that of a mosquito.',
};

export const words = [
  {
    id: 0,
    arabic: 'إِنَّ',
    transliteration: 'Inna',
    type: 'particle',
    root: null,
    translation: 'Indeed / Verily',
    layer2: {
      type: 'Accusative Particle of Emphasis',
      typeArabic: 'حرف توكيد ونصب',
      details: [
        { label: 'Type', value: 'Particle (مشبه بالفعل)' },
        { label: 'Function', value: 'Emphasis & Accusative marker' },
        { label: 'Effect', value: 'Noun after it → Accusative' },
      ],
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
  {
    id: 1,
    arabic: 'ٱللَّهَ',
    transliteration: 'Allāha',
    type: 'noun',
    root: 'ا ل ه',
    translation: 'Allah',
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
  {
    id: 2,
    arabic: 'لَا',
    transliteration: 'Lā',
    type: 'particle',
    root: null,
    translation: 'not',
    layer2: {
      type: 'Particle of Negation',
      typeArabic: 'لا نافية',
      details: [
        { label: 'Type', value: 'Negation Particle' },
        { label: 'Effect', value: 'Negates the following verb' },
        { label: 'Scope', value: 'Negates يَسْتَحْيِي' },
      ],
    },
    layer3: {
      role: 'Negation of Predicate',
      roleArabic: 'لا نافية',
      connectedTo: 'يَسْتَحْيِي',
      sentence: 'Part of the predicate (خبر) of إنَّ',
      beginnerExplanation:
        'لَا simply means "not". It negates the verb that follows: يَسْتَحْيِي (He does not shy away).',
    },
  },
  {
    id: 3,
    arabic: 'يَسْتَحْيِي',
    transliteration: 'Yastaḥyī',
    type: 'verb',
    root: 'ح ي ي',
    translation: 'He is shy / He shies away',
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
        {
          label: 'Subject',
          value: "Hidden pronoun 'هو' (فاعل ضمير مستتر)",
        },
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
  {
    id: 4,
    arabic: 'أَن',
    transliteration: 'An',
    type: 'particle',
    root: null,
    translation: 'to / that (infinitive)',
    layer2: {
      type: 'Infinite Accusative Particle',
      typeArabic: 'حرف مصدر ونصب',
      details: [
        { label: 'Type', value: 'Masdar Particle (حرف مصدر ونصب)' },
        {
          label: 'Effect',
          value: 'Puts following verb in subjunctive (منصوب)',
        },
        {
          label: 'Creates',
          value: 'مصدر مؤول — verbally constructed noun',
        },
      ],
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
  {
    id: 5,
    arabic: 'يَضْرِبَ',
    transliteration: 'Yaḍriba',
    type: 'verb',
    root: 'ض ر ب',
    translation: 'He gives / strikes (an example)',
    paradigm: 'ضَرَبَ — يَضْرِبُ',
    layer2: {
      type: 'Imperfect Verb — Form I (Subjunctive)',
      typeArabic: 'فعل مضارع منصوب — باب فَعَلَ',
      details: [
        {
          label: 'Tense',
          value: 'Imperfect / Subjunctive (مضارع منصوب)',
        },
        { label: 'Person', value: '3rd (غائب)' },
        { label: 'Gender', value: 'Masculine (مذكر)' },
        { label: 'Number', value: 'Singular (مفرد)' },
        { label: 'Form', value: 'Form I — فَعَلَ يَفْعِلُ' },
        {
          label: 'Subject',
          value: "Hidden pronoun 'هو' (فاعل ضمير مستتر)",
        },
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
  {
    id: 6,
    arabic: 'مَثَلًا',
    transliteration: 'Mathalan',
    type: 'noun',
    root: 'م ث ل',
    translation: 'an example / a parable',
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
  {
    id: 7,
    arabic: 'مَّا',
    transliteration: 'Mā',
    type: 'particle',
    root: null,
    translation: '(emphatic connector)',
    layer2: {
      type: 'Emphatic Connective Particle (Zā\'ida)',
      typeArabic: 'حرف توكيد — صلة زائدة',
      details: [
        { label: 'Type', value: 'Emphatic / Connective (صلة زائدة)' },
        {
          label: 'Effect',
          value: 'Adds emphasis, allows بَعُوضَةً to follow as بدل',
        },
        { label: 'Role', value: 'Non-operative connector' },
      ],
    },
    layer3: {
      role: 'Connective Emphatic Particle',
      roleArabic: 'صلة زائدة',
      connectedTo: 'بَعُوضَةً (links it as بدل of مثلًا)',
      sentence:
        'Connects مثلًا to بعوضة as its appositive substitute',
      beginnerExplanation:
        'مَّا here is an emphatic particle with no grammatical effect on the words around it. It smoothly connects مَثَلًا to بَعُوضَةً, emphasising the next word.',
    },
  },
  {
    id: 8,
    arabic: 'بَعُوضَةً',
    transliteration: `Ba’ūḍatan`,
    type: 'noun',
    root: 'ب ع ض',
    translation: 'a mosquito',
    plural: 'بَعُوض',
    layer2: {
      type: 'Indefinite Feminine Singular Noun',
      typeArabic: 'نكرة مؤنث مفرد',
      details: [
        { label: 'Definiteness', value: 'Indefinite (نكرة)' },
        { label: 'Gender', value: 'Feminine (مؤنث)' },
        { label: 'Number', value: 'Singular (مفرد)' },
        {
          label: 'Case',
          value: 'Accusative — منصوب (Substitute of مثلًا)',
        },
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

/**
 * Concept Explainers for Layer 5 bottom sheet.
 * Keyed by the Arabic term that triggers them.
 */
export const conceptExplainers = {
  'فعل مضارع': {
    termArabic: 'فعل مضارع',
    transliteration: "Fi'l Muḍāri'",
    englishName: 'Imperfect Verb',
    explanation:
      'The imperfect tense covers present and future actions. It begins with one of four prefix letters (أ ن ي ت). يَسْتَحْيِي means "He does not shy away (now / ever)".',
    example: 'يَضْرِبُ — "He strikes / gives an example"',
  },
  'مصدر مؤول': {
    termArabic: 'مصدر مؤول',
    transliteration: 'Maṣdar Mu\'awwal',
    englishName: 'Verbally Constructed Noun',
    explanation:
      'When أَن + verb combine, the whole phrase acts as a single noun. أَن يَضْرِبَ = "the giving of an example" — functioning as the direct object of يَسْتَحْيِي.',
    example: 'أَن يَضْرِبَ = "to give an example" (acts as one noun)',
  },
  'فاعل': {
    termArabic: 'فاعل',
    transliteration: 'Fāʿil',
    englishName: 'Verbal Subject (Doer)',
    explanation:
      'The فاعل is who or what performs the verb. It is always nominative (مرفوع). It may be a visible noun or a hidden pronoun (ضمير مستتر). In يَسْتَحْيِي the فاعل is a hidden "هو" — referring to Allah.',
    example: 'اللَّهُ — فاعل of يَسْتَحْيِي',
  },
  'مفعول به': {
    termArabic: 'مفعول به',
    transliteration: 'Mafʿūl bih',
    englishName: 'Direct Object',
    explanation:
      'The receiver of the action. Always accusative (منصوب). يَضْرِبَ مَثَلًا — مَثَلًا is what is being given.',
    example: 'يَضْرِبَ مَثَلًا — مَثَلًا is the مفعول به',
  },
  'بدل': {
    termArabic: 'بدل',
    transliteration: 'Badal',
    englishName: 'Substitute / Appositive',
    explanation:
      'A word that substitutes or specifies its antecedent, taking the same grammatical case. بَعُوضَةً specifies the type of مثل being given.',
    example: 'مَثَلًا مَّا بَعُوضَةً — بَعُوضَةً substitutes مَثَلًا',
  },
  'اسم إنَّ': {
    termArabic: 'اسم إنَّ',
    transliteration: 'Ism Inna',
    englishName: 'Noun of Inna',
    explanation:
      'إنَّ places its subject (اسم) in the accusative case (منصوب) — unlike a normal nominal sentence where the subject is nominative. اللَّهَ is accusative because of إنَّ.',
    example: 'إنَّ اللَّهَ — اللَّهَ is the اسم إنَّ, hence منصوب',
  },
  'خبر': {
    termArabic: 'خبر',
    transliteration: 'Khabar',
    englishName: 'Predicate',
    explanation:
      'What is said about the subject in a nominal sentence. Here the entire clause لا يَسْتَحْيِي أَن يَضْرِبَ... is the خبر إنَّ.',
    example:
      'إنَّ اللَّهَ [لا يَسْتَحْيِي...] — the bracket is the خبر',
  },
  'خبر إنَّ': {
    termArabic: 'خبر',
    transliteration: 'Khabar',
    englishName: 'Predicate',
    explanation:
      'What is said about the subject in a nominal sentence. Here the entire clause لا يَسْتَحْيِي أَن يَضْرِبَ... is the خبر إنَّ.',
    example:
      'إنَّ اللَّهَ [لا يَسْتَحْيِي...] — the bracket is the خبر',
  },
  'صلة زائدة': {
    termArabic: 'صلة زائدة',
    transliteration: 'Ṣila Zā\'ida',
    englishName: 'Emphatic Connector',
    explanation:
      'A particle inserted for emphasis that has no grammatical effect on case. مَّا here connects بَعُوضَةً as the بدل of مَثَلًا without changing the grammatical structure.',
    example: 'مَثَلًا مَّا بَعُوضَةً',
  },
  'حرف مصدر': {
    termArabic: 'مصدر مؤول',
    transliteration: 'Maṣdar Mu\'awwal',
    englishName: 'Verbally Constructed Noun',
    explanation:
      'When أَن + verb combine, the whole phrase acts as a single noun. أَن يَضْرِبَ = "the giving of an example" — functioning as the direct object of يَسْتَحْيِي.',
    example: 'أَن يَضْرِبَ = "to give an example" (acts as one noun)',
  },
  'حرف توكيد': {
    termArabic: 'اسم إنَّ',
    transliteration: 'Ism Inna',
    englishName: 'Noun of Inna',
    explanation:
      'إنَّ places its subject (اسم) in the accusative case (منصوب) — unlike a normal nominal sentence where the subject is nominative. اللَّهَ is accusative because of إنَّ.',
    example: 'إنَّ اللَّهَ — اللَّهَ is the اسم إنَّ, hence منصوب',
  },
  'لا نافية': {
    termArabic: 'لا نافية',
    transliteration: 'Lā Nāfiya',
    englishName: 'Negation Particle',
    explanation:
      'لا نافية simply negates the verb that follows it. It indicates that the action does not or will not take place. In this ayah, it negates يَسْتَحْيِي: "He does not shy away."',
    example: 'لَا يَسْتَحْيِي — "He does not shy away"',
  },
  'مفعول به ليستحيي': {
    termArabic: 'مفعول به',
    transliteration: 'Mafʿūl bih',
    englishName: 'Direct Object',
    explanation:
      'The receiver of the action. Always accusative (منصوب). The مصدر مؤول (أن يَضْرِبَ) functions as the direct object of يَسْتَحْيِي.',
    example: 'يَضْرِبَ مَثَلًا — مَثَلًا is the مفعول به',
  },
  'مفعول به ليضرب': {
    termArabic: 'مفعول به',
    transliteration: 'Mafʿūl bih',
    englishName: 'Direct Object',
    explanation:
      'The receiver of the action. Always accusative (منصوب). يَضْرِبَ مَثَلًا — مَثَلًا is what is being given.',
    example: 'يَضْرِبَ مَثَلًا — مَثَلًا is the مفعول به',
  },
  'بدل من مثل': {
    termArabic: 'بدل',
    transliteration: 'Badal',
    englishName: 'Substitute / Appositive',
    explanation:
      'A word that substitutes or specifies its antecedent, taking the same grammatical case. بَعُوضَةً specifies the type of مثل being given.',
    example: 'مَثَلًا مَّا بَعُوضَةً — بَعُوضَةً substitutes مَثَلًا',
  },
};
