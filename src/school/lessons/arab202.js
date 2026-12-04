// ARAB 202 — Opinions & Plans in Arabic. Professor Idris Zaytoun, the Majlis Room in the
// Jasmine Court. The sixth Arabic class: the future (سَـ + the present, سَوْفَ, the three "not"
// words لَمْ / لَا / لَنْ, and سَيَكُون), want / like / must with أَنْ + a second verb (أُرِيد أَنْ,
// أُحِبّ أَنْ, يَجِب أَنْ, أَسْتَطِيع أَنْ), opinions (فِي رَأْيِي, أَظُنّ أَنَّ — أَنَّ with a noun or an
// ending, against أَنْ with a verb —, لِأَنَّ, لَكِن, agreeing and disagreeing) and comparing (the
// أَفْعَل form + مِنْ, الْأَفْضَل, أَجْمَل مَدِينَة, أَخِي الْأَكْبَر) with إِذَا. Modern Standard Arabic as
// in ARAB 101–201, said the way people speak it: the short case and mood endings at the ends of
// words are left off (pausal form), so the verb after أَنْ and لَنْ is written like the present
// (formally it ends in -a: لَنْ أَذْهَبَ), and a noun after أَنَّ loses its -a. Kept on purpose: the
// -an of a describing word after كَانَ (written ـًا). Avoided on purpose, so that no sentence
// needs a linking vowel: a "she" verb or a لَمْ-verb straight before an ال word. Romanization:
// ā ī ū long vowels, ḥ ṣ ḍ ṭ ẓ the throat and heavy letters, ʿ the ʿayn, ʾ the hamza. The shape
// of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

// What a learner may type in a translate step. The room's romanization is not one spelling
// (ʿ may be typed ʿ, 3, a or left out; a long vowel as one letter or two), so each answer is
// written once and spelled out here. In a template {a|b} gives a choice. Spaces, hyphens and
// apostrophes do not count in a romanized answer (answercheck.js), so they are not spelled out.
const SWAPS = { 'ʿ': ['ʿ', '3', 'a', ''], 'ʾ': ['ʾ', ''], 'ā': ['a', 'aa'], 'ī': ['i', 'ee', 'ii'], 'ū': ['u', 'oo', 'uu'] };
const choices = (t) => {
  const m = /\{([^{}]*)\}/.exec(t);
  return m ? m[1].split('|').flatMap((c) => choices(t.slice(0, m.index) + c + t.slice(m.index + m[0].length))) : [t];
};
const letters = (cs) => (cs.length === 0 ? [''] : (SWAPS[cs[0]] ?? [cs[0]]).flatMap((x) => letters(cs.slice(1)).map((r) => x + r)));
const roman = (...templates) => [...new Set(templates.flatMap(choices).flatMap((t) => letters([...t])))];
// the Arabic as a keyboard may give it, letter by letter (so a half-hamzated answer counts too):
// ة typed as ه, a hamzated alif typed bare, ى typed as ي
const LOOSE = (c) => (c === 'ة' ? [c, 'ه'] : /[أإآ]/.test(c) ? [c, 'ا'] : c === 'ى' ? [c, 'ي'] : [c]);
const arabic = (...texts) => [...new Set(texts.flatMap((t) => [...t].reduce((all, c) => all.flatMap((s) => LOOSE(c).map((x) => s + x)), [''])))];

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'arab202-1',
    title: 'The future: سـ and سوف, and لن for “will not”',
    minutes: 13,
    goals: [
      'Make the future by putting سَـ or سَوْفَ in front of the present verb',
      'Say “will not” with لَنْ, and tell it apart from لَمْ and لَا',
      'Talk about plans with غَدًا, اللَّيْلَة and الْأُسْبُوع الْقَادِم',
    ],
    steps: [
      {
        say: 'مَرْحَبًا, and welcome to ARAB 202. Today you look ahead. Arabic builds the future from the present you already know, with one small piece in front.',
        board: {
          title: 'ARAB 202 · The future',
          lines: [
            'أَذْهَب   adhhab — I go',
            'سَأَذْهَب   sa-adhhab — I will go',
            'سَوْفَ أَذْهَب   sawfa adhhab — I will go',
            'لَنْ أَذْهَب   lan adhhab — I will not go',
          ],
        },
      },
      { say: 'Start with the present from ARAB 103: أَذْهَب, “I go.” Put سَـ in front, joined with no space, and it is “I will go”: سَأَذْهَب.' },
      { phrase: { text: 'سَأَذْهَب غَدًا', say: 'sa-adhhab ghadan · sa-ADH-hab GHA-dan', means: 'I will go tomorrow' } },
      {
        say: 'The front letter still says who: أ I, ن we, ي he, ت she or you (m). سَـ simply goes before it.',
        board: {
          title: 'سَـ + the present verb',
          lines: [
            'سَأَذْهَب   sa-adhhab — I will go',
            'سَنَذْهَب   sa-nadhhab — we will go',
            'سَيَذْهَب   sa-yadhhab — he will go',
            'سَتَذْهَب   sa-tadhhab — she / you (m) will go',
          ],
        },
      },
      { say: 'As in the past, تَـ is both “she” and “you (m).” سَتَذْهَب can be either, and the situation tells you which.' },
      { phrase: { text: 'سَنَأْكُل فِي الْمَطْعَم', say: 'sa-naʾkul fī l-maṭʿam · sa-NAʾ-kul fee l-MAT-ʿam', means: 'We will eat at the restaurant' } },
      { say: 'A second way: سَوْفَ, a separate word. سَوْفَ أَذْهَب means the same. سَـ is shorter and common. You will hear سَوْفَ in news and speeches.' },
      { speak: { text: 'سَوْفَ أَذْهَب إِلَى الْمَدْرَسَة', say: 'sawfa adhhab ilā l-madrasa · SAW-fa ADH-hab i-LAA l-MAD-ra-sa', means: 'I will go to school' } },
      {
        say: 'Future time words help. غَدًا you know. Add اللَّيْلَة, tonight, and الْأُسْبُوع الْقَادِم, next week, which is “the coming week.”',
        board: {
          title: 'Words for later',
          lines: [
            'غَدًا   ghadan — tomorrow',
            'اللَّيْلَة   al-layla — tonight',
            'الْأُسْبُوع الْقَادِم   al-usbūʿ al-qādim — next week',
            'بَعْد قَلِيل   baʿd qalīl — in a little while',
          ],
        },
      },
      { say: 'Compare الْأُسْبُوع الْمَاضِي, last week, with الْأُسْبُوع الْقَادِم, next week. The describing word follows the noun, and both take ال.' },
      { say: 'For “will not,” use لَنْ and then the verb as in the present. لَنْ أَذْهَب is “I will not go.” No سَـ here. لَنْ already means “will not.”' },
      {
        say: 'Now you own three “not” words, one for each time. لَمْ is the past, لَا is the present, لَنْ is the future.',
        board: {
          title: 'Three ways to say “not”',
          lines: [
            'لَمْ أَذْهَبْ   I did not go (past)',
            'لَا أَذْهَب   I do not go (present)',
            'لَنْ أَذْهَب   I will not go (future)',
          ],
        },
      },
      { say: 'A technical note. Formally, the verb after لَنْ ends in -a: أَذْهَبَ. Speakers let that vowel fall away, so it sounds like the present. Do the same.' },
      { phrase: { text: 'لَنْ أَذْهَب', say: 'lan adhhab · lan ADH-hab', means: 'I will not go' } },
      { phrase: { text: 'لَنْ نَتَأَخَّر', say: 'lan nataʾakhkhar · lan na-ta-ʾAKH-khar', means: 'We will not be late' } },
      {
        say: 'The future of كَانَ, “was,” is يَكُون, “will be.” You can plan how things will be, with the same -an on the describing word.',
        board: {
          title: 'The future of كَانَ',
          lines: [
            'سَأَكُون فِي الْمَكْتَب غَدًا   I will be at the office tomorrow',
            'سَيَكُون الْجَوّ جَمِيلًا   The weather will be beautiful',
            'لَنْ أَكُون مُتْعَبًا   I will not be tired',
          ],
        },
      },
      { speak: { text: 'سَأَكُون فِي الْمَكْتَب غَدًا', say: 'sa-akūn fī l-maktab ghadan · sa-a-KOON fee l-MAK-tab GHA-dan', means: 'I will be at the office tomorrow' } },
      { speak: { text: 'لَنْ نَتَأَخَّر', say: 'lan nataʾakhkhar · lan na-ta-ʾAKH-khar', means: 'We will not be late' } },
      {
        check: {
          ask: 'Which sentence says “we will travel next week”?',
          replies: ['سَنُسَافِر الْأُسْبُوع الْقَادِم', 'سَافَرْنَا الْأُسْبُوع الْقَادِم', 'لَنْ نُسَافِر الْأُسْبُوع الْقَادِم'],
          right: 0,
          why: 'سَنُسَافِر is سَـ plus the “we” present. سَافَرْنَا is the past, and لَنْ نُسَافِر is “we will not travel.”',
        },
      },
      {
        check: {
          ask: 'Which is the negative of سَأَذْهَب, “I will go”?',
          replies: ['لَمْ أَذْهَبْ', 'لَا أَذْهَب', 'لَنْ أَذْهَب'],
          right: 2,
          why: 'لَنْ is “will not.” لَمْ أَذْهَبْ is “I did not go,” and لَا أَذْهَب is “I do not go.”',
        },
      },
      {
        check: {
          ask: 'You hear سَتَشْرَب قَهْوَة. Who could be going to drink coffee?',
          replies: ['I', 'You (a man) or she', 'We', 'Only he'],
          right: 1,
          why: 'The front تَـ means “she” or “you (m).” “I” would start with أ, “we” with ن, and “he” with ي.',
        },
      },
      {
        lab: {
          title: 'Plans over coffee',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil is pouring again, and tonight she is asking about your plans. Answer in the future.',
          steps: [
            { do: 'Take the cup she offers', see: 'She pours a thimble of cardamom coffee and asks: مَاذَا سَتَفْعَل غَدًا؟ “What will you do tomorrow?” She leans in to listen.' },
            {
              do: 'Tell her your plan',
              ask: 'You plan to study at the library tomorrow. What do you say?',
              replies: ['دَرَسْتُ فِي الْمَكْتَبَة أَمْس', 'سَأَدْرُس فِي الْمَكْتَبَة غَدًا', 'لَنْ أَدْرُس فِي الْمَكْتَبَة'],
              right: 1,
              why: 'سَأَدْرُس is “I will study,” and غَدًا is “tomorrow.” The first is a past sentence, and the third says you will not study.',
            },
            { do: 'Hear her invitation', see: 'She says: هَلْ سَتَخْرُج اللَّيْلَة؟ “Will you go out tonight?” But you have an early morning.' },
            {
              do: 'Say no for tonight',
              ask: 'Which reply says “I will not go out tonight”?',
              replies: ['لَمْ أَخْرُج أَمْس', 'سَأَخْرُج اللَّيْلَة', 'لَنْ أَخْرُج اللَّيْلَة'],
              right: 2,
              why: 'لَنْ أَخْرُج is “I will not go out,” and اللَّيْلَة is “tonight.” The first is about yesterday, and the second says you will go.',
            },
            { do: 'Tilt the cup', see: 'You tilt the cup from side to side to say “enough.” She nods and says: إِنْ شَاءَ اللَّه، سَنَلْتَقِي غَدًا. “God willing, we will meet tomorrow.”' },
          ],
          record: 'Write three plans for tomorrow in Arabic with سَـ, and one thing you will not do with لَنْ.',
          after: 'Plans, and a polite no. With those two you can arrange almost anything.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I will drink coffee tomorrow.”', accept: [...arabic('سأشرب قهوة غدا', 'سوف أشرب قهوة غدا', 'غدا سأشرب قهوة'), ...roman('{sa-a|sa}shrab qahwa{|h} ghadan', 'sawfa ashrab qahwa{|h} ghadan')], hint: 'sa- + ashrab, then coffee and tomorrow' } },
      { translate: { ask: 'Write in Arabic or romanization: “We will not travel.”', accept: [...arabic('لن نسافر'), ...roman('lan nusāfir')], hint: 'lan + the we form of the present' } },
      {
        listen: {
          text: 'سَنَذْهَب غَدًا',
          ask: 'When are we going?',
          replies: ['Yesterday', 'Tomorrow', 'Tonight'],
          right: 1,
          why: 'سَنَذْهَب is “we will go,” and غَدًا is “tomorrow.” Nothing happened yet: it is a plan.',
        },
      },
      {
        listen: {
          text: 'لَنْ أَشْرَب قَهْوَة',
          ask: 'What does the speaker say?',
          replies: ['I will not drink coffee', 'I did not drink coffee', 'I will drink coffee'],
          right: 0,
          why: 'لَنْ is the future “not.” For “I did not drink” the speaker would say لَمْ أَشْرَبْ.',
        },
      },
      {
        explain: {
          ask: 'In your own words: when do you use لَمْ, when لَا, and when لَنْ?',
          look: ['past', 'present', 'future', 'did not', 'will not'],
          model: 'They are three “not” words, one per time. لَمْ plus the present verb is past, “did not.” لَا plus the present is “do not.” لَنْ is future, “will not.”',
        },
      },
      { pause: PAUSE },
      { say: 'Next you will say what you want, what you like and what you must do. Plans and wishes together. Good work today.' },
    ],
    recap: [
      'The future is سَـ or سَوْفَ plus the present verb: سَأَذْهَب, سَوْفَ أَذْهَب.',
      'The front letter still names the person: سَأَ I, سَنَ we, سَيَ he, سَتَ she or you (m).',
      'لَنْ plus the verb means “will not.” It joins لَمْ (did not) and لَا (do not) as the three “not” words.',
      'The future of كَانَ is يَكُون: سَيَكُون الْجَوّ جَمِيلًا, “the weather will be beautiful.”',
    ],
    words: [
      { term: 'سَـ (sa-)', means: 'will (joined to a verb)', say: 'SA' },
      { term: 'سَوْفَ (sawfa)', means: 'will (a separate word)', say: 'SAW-fa' },
      { term: 'لَنْ (lan)', means: 'will not', say: 'LAN' },
      { term: 'سَأَذْهَب (sa-adhhab)', means: 'I will go', say: 'sa-ADH-hab' },
      { term: 'سَيَكُون (sa-yakūn)', means: 'it will be', say: 'sa-ya-KOON' },
      { term: 'اللَّيْلَة (al-layla)', means: 'tonight', say: 'al-LAY-la' },
      { term: 'الْأُسْبُوع (al-usbūʿ)', means: 'the week', say: 'al-us-BOOʿ' },
      { term: 'الْقَادِم (al-qādim)', means: 'the coming, next', say: 'al-QAA-dim' },
      { term: 'بَعْد قَلِيل (baʿd qalīl)', means: 'in a little while', say: 'BAʿD qa-LEEL' },
      { term: 'تَأَخَّرَ (taʾakhkhara)', means: 'he was late', say: 'ta-ʾAKH-kha-ra' },
      { term: 'يَخْرُج (yakhruj)', means: 'he goes out', say: 'YAKH-ruj' },
    ],
    homework: {
      deed: 'Write your plans for next week in Arabic, eight sentences',
      how: 'Write eight sentences about next week: three with سَـ, two with سَوْفَ, two with لَنْ (things you will not do), and one with سَأَكُون or سَيَكُون. Read them aloud once and keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'arab202-2',
    title: 'Want to, like to, must: أريد أن, أحب أن, يجب أن',
    minutes: 13,
    goals: [
      'Say “I want to,” “I like to” and “I must” with أَنْ and a second verb',
      'Let the second verb show who does the action, as in “I want you to go”',
      'Tell “I like coffee” from “I like to drink coffee”',
    ],
    steps: [
      {
        say: 'Three little helpers run most plans: I want, I like, I must. Each takes أَنْ and then a second verb: أُرِيد أَنْ أَذْهَب, “I want to go.”',
        board: {
          title: 'ARAB 202 · Want, like, must',
          lines: [
            'أُرِيد أَنْ أَذْهَب   I want to go',
            'أُحِبّ أَنْ أَقْرَأ   I like to read',
            'يَجِب أَنْ أَذْهَب   I must go',
          ],
        },
      },
      { say: 'The small word أَنْ does the job of “to” here. Where English uses one verb and “to,” Arabic uses أَنْ and a second full verb.' },
      { phrase: { text: 'أُرِيد أَنْ أَشْرَب قَهْوَة', say: 'urīd an ashrab qahwa · u-REED an ASH-rab QAH-wa', means: 'I want to drink coffee' } },
      { say: 'The second verb shows who does it. أُرِيد أَنْ أَذْهَب: I want to go. نُرِيد أَنْ نَذْهَب: we want to go. The same person is marked twice.' },
      {
        say: 'You can keep the person the same, or change it. Look at the whole family.',
        board: {
          title: 'أُرِيد أَنْ … — I want to …',
          lines: [
            'أُرِيد أَنْ أَذْهَب   I want to go',
            'تُرِيد أَنْ تَذْهَب   you (m) want to go',
            'يُرِيد أَنْ يَذْهَب   he wants to go',
            'نُرِيد أَنْ نَذْهَب   we want to go',
          ],
        },
      },
      { say: 'If the wanter and the doer differ, change only the second verb. أُرِيد أَنْ تَذْهَب means “I want you to go.” English needs “you to go.”' },
      { phrase: { text: 'أُرِيد أَنْ تَشْرَب قَهْوَة', say: 'urīd an tashrab qahwa · u-REED an TASH-rab QAH-wa', means: 'I want you to drink coffee (to a man)' } },
      { speak: { text: 'نُرِيد أَنْ نَأْكُل الْآن', say: 'nurīd an naʾkul al-ān · nu-REED an NAʾ-kul al-AAN', means: 'We want to eat now' } },
      {
        say: 'Like works the same way. For liking a THING there is no أَنْ: أُحِبّ الْقَهْوَة is “I like coffee.” For liking an ACTION you need أَنْ and a verb.',
        board: {
          title: 'أُحِبّ — I like',
          lines: [
            'أُحِبّ الْقَهْوَة   I like coffee',
            'أُحِبّ أَنْ أَشْرَب الْقَهْوَة   I like to drink coffee',
            'أُحِبّ أَنْ أَقْرَأ   I like to read',
            'لَا أُحِبّ أَنْ أَتَأَخَّر   I do not like to be late',
          ],
        },
      },
      { say: 'See the pattern: the first verb says the feeling, أَنْ links, and the second verb says the action. Three pieces, always in that order.' },
      { phrase: { text: 'أُحِبّ أَنْ أَقْرَأ', say: 'uḥibb an aqraʾ · u-HIBB an AQ-raʾ', means: 'I like to read' } },
      { say: 'Now “must”: يَجِب أَنْ. يَجِب never changes; it means “it is necessary.” The person is in the second verb: يَجِب أَنْ أَذْهَب, “I must go.”' },
      {
        say: 'One يَجِب, three people. Compare how the second verb changes.',
        board: {
          title: 'يَجِب أَنْ … — it is necessary that …',
          lines: [
            'يَجِب أَنْ أَذْهَب   I must go',
            'يَجِب أَنْ تَذْهَب   you (m) must go',
            'يَجِب أَنْ نَذْهَب   we must go',
          ],
        },
      },
      { phrase: { text: 'يَجِب أَنْ أَذْهَب الْآن', say: 'yajib an adhhab al-ān · YA-jib an ADH-hab al-AAN', means: 'I must go now' } },
      { say: 'To say you do not want, put لَا in front of the first verb: لَا أُرِيد أَنْ أَذْهَب, “I do not want to go.” It is the same trick as in ARAB 103.' },
      { say: 'A fourth helper, أَسْتَطِيع أَنْ, “I can,” works the same: أَسْتَطِيع أَنْ أَذْهَب, “I can go.” You also know مُمْكِن, “possible,” from ARAB 103.' },
      { speak: { text: 'يَجِب أَنْ أَذْهَب الْآن', say: 'yajib an adhhab al-ān · YA-jib an ADH-hab al-AAN', means: 'I must go now' } },
      { speak: { text: 'لَا أُرِيد أَنْ أَذْهَب', say: 'lā urīd an adhhab · laa u-REED an ADH-hab', means: 'I do not want to go' } },
      {
        check: {
          ask: 'Which sentence means “we must go now”?',
          replies: ['يَجِب أَنْ أَذْهَب الْآن', 'نُرِيد أَنْ نَذْهَب الْآن', 'يَجِب أَنْ نَذْهَب الْآن'],
          right: 2,
          why: 'يَجِب أَنْ نَذْهَب has نَذْهَب, “we go.” The first is “I must go,” and the second is “we want to go.”',
        },
      },
      {
        check: {
          ask: 'Which sentence means “I want YOU to drink the coffee”?',
          replies: ['أُرِيد أَنْ أَشْرَب الْقَهْوَة', 'أُرِيد أَنْ تَشْرَب الْقَهْوَة', 'تُرِيد أَنْ أَشْرَب الْقَهْوَة'],
          right: 1,
          why: 'The wanter is “I” (أُرِيد), and the drinker is “you” (تَشْرَب). The first says “I want to drink,” and the third says “you want me to drink.”',
        },
      },
      {
        check: {
          ask: 'Which sentence says “I like coffee” (the drink itself)?',
          replies: ['أُحِبّ أَنْ الْقَهْوَة', 'أُحِبّ أَنْ أَشْرَب', 'أُحِبّ الْقَهْوَة'],
          right: 2,
          why: 'A thing needs no أَنْ: أُحِبّ الْقَهْوَة. أَنْ comes only before a verb, as in أُحِبّ أَنْ أَشْرَب, “I like to drink.”',
        },
      },
      {
        lab: {
          title: 'At the newsstand: what do you want to read?',
          at: 2,
          intro: 'Come to the newsstand. Samir has papers for every taste, and he will ask what you want, what you like and what you must do. Answer him.',
          steps: [
            { do: 'Hear his first question', see: 'Samir holds up a paper and asks: هَلْ تُرِيد أَنْ تَقْرَأ الْجَرِيدَة؟ “Do you want to read the paper?” You do.' },
            {
              do: 'Say yes',
              ask: 'Which reply says “Yes, I want to read it”?',
              replies: ['نَعَم، أُرِيد أَنْ أَقْرَأ', 'نَعَم، تُرِيد أَنْ تَقْرَأ', 'لَا، لَا أُرِيد أَنْ أَقْرَأ'],
              right: 0,
              why: 'نَعَم is yes, and أُرِيد أَنْ أَقْرَأ is “I want to read.” The second is “you want to read,” and the third is a no.',
            },
            { do: 'Check the clock', see: 'Samir looks at the clock and says: يَجِب أَنْ تَذْهَب الْآن. The shop is closing and he has to lock up.' },
            {
              do: 'Work out who must go',
              ask: 'Who must go now?',
              replies: ['Samir must go', 'You must go', 'We must go'],
              right: 1,
              why: 'The second verb is تَذْهَب, which with يَجِب and Samir speaking to you means “you must go.” “We” would be نَذْهَب.',
            },
            {
              do: 'Tell him what you like',
              ask: 'Which one says “I like to read the news”?',
              replies: ['أُحِبّ الْأَخْبَار', 'أُرِيد أَنْ أَقْرَأ الْأَخْبَار', 'أُحِبّ أَنْ أَقْرَأ الْأَخْبَار'],
              right: 2,
              why: 'Liking an ACTION takes أَنْ and a verb. The first says “I like the news,” and the second says “I want to read it.”',
            },
          ],
          record: 'Write what you want to do this week, what you like to do, and what you must do: one sentence each.',
          after: 'Want, like, must. With those three helpers you can plan any week.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “We want to eat now.”', accept: [...arabic('نريد أن نأكل الآن'), ...roman('nurīd an na{ʾ|}kul al-ān')], hint: 'nurid an + the we form of “eat”' } },
      { translate: { ask: 'Write in Arabic or romanization: “I must go now.”', accept: [...arabic('يجب أن أذهب الآن'), ...roman('yajib an adhhab al-ān')], hint: 'yajib an + I go + now' } },
      {
        listen: {
          text: 'يَجِب أَنْ نَذْهَب',
          ask: 'What does she say?',
          replies: ['We must go', 'We want to go', 'We went'],
          right: 0,
          why: 'يَجِب أَنْ is “must,” and نَذْهَب is “we go.” “Want” would be نُرِيد أَنْ.',
        },
      },
      {
        note: {
          prompt: 'Write three sentences about this week: one with أُرِيد أَنْ, one with أُحِبّ أَنْ, one with يَجِب أَنْ.',
          example: 'أُرِيد أَنْ أَقْرَأ كِتَاب. أُحِبّ أَنْ أَشْرَب قَهْوَة. يَجِب أَنْ أَدْرُس.',
        },
      },
      { pause: PAUSE },
      { say: 'Next you will give opinions, and say why. That is where Arabic conversation really begins. Good work today.' },
    ],
    recap: [
      'Want, like and must take أَنْ plus a second verb: أُرِيد أَنْ أَذْهَب, أُحِبّ أَنْ أَقْرَأ, يَجِب أَنْ أَذْهَب.',
      'The second verb shows who does it, so أُرِيد أَنْ تَذْهَب means “I want you to go.”',
      'يَجِب never changes. For liking a thing, drop أَنْ: أُحِبّ الْقَهْوَة.',
      'Put لَا before the first verb to say no, and use أَسْتَطِيع أَنْ for “I can.”',
    ],
    words: [
      { term: 'أَنْ (an)', means: 'to, that (before a verb)', say: 'AN' },
      { term: 'أُرِيد (urīd)', means: 'I want', say: 'u-REED' },
      { term: 'أُحِبّ (uḥibb)', means: 'I like, I love', say: 'u-HIBB' },
      { term: 'يَجِب (yajib)', means: 'it is necessary, must', say: 'YA-jib' },
      { term: 'أَسْتَطِيع (astaṭīʿ)', means: 'I can, I am able', say: 'as-ta-TEEʿ' },
      { term: 'الْآن (al-ān)', means: 'now', say: 'al-AAN' },
      { term: 'جَرِيدَة (jarīda)', means: 'newspaper', say: 'ja-REE-da' },
      { term: 'الْأَخْبَار (al-akhbār)', means: 'the news', say: 'al-akh-BAAR' },
      { term: 'يَقْرَأ (yaqraʾ)', means: 'he reads', say: 'YAQ-raʾ' },
      { term: 'لَا أُرِيد (lā urīd)', means: 'I do not want', say: 'laa u-REED' },
    ],
    homework: {
      deed: 'Say your week out loud: three wants, three likes, three musts',
      how: 'Write nine sentences about your coming week, three each with أُرِيد أَنْ, أُحِبّ أَنْ and يَجِب أَنْ. Record yourself reading them. Then change three to “you” or “we” by changing only the second verb.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'arab202-3',
    title: 'In my opinion: في رأيي, أظن أنّ, لأنّ, لكن',
    minutes: 13,
    goals: [
      'Give an opinion with فِي رَأْيِي and أَظُنّ أَنَّ, and a reason with لِأَنَّ',
      'Tell أَنْ (before a verb) from أَنَّ (before a noun or an ending)',
      'Push back politely with لَكِن, and agree or disagree',
    ],
    steps: [
      {
        say: 'Time to give opinions, the heart of any conversation. Start with فِي رَأْيِي, “in my opinion,” and then say what you think.',
        board: {
          title: 'ARAB 202 · In my opinion',
          lines: [
            'فِي رَأْيِي   fī raʾyī — in my opinion',
            'أَظُنّ أَنَّ   aẓunn anna — I think that',
            'لِأَنَّ   li-anna — because',
            'لَكِن   lākin — but',
          ],
        },
      },
      { say: 'فِي رَأْيِي is فِي, in, plus رَأْي, opinion, plus ـِي, my. You know that ending from أَخِي, my brother. A full sentence follows.' },
      { phrase: { text: 'فِي رَأْيِي، هَذَا الْكِتَاب جَمِيل', say: 'fī raʾyī, hādhā l-kitāb jamīl · fee RAʾ-yee, HAA-dhaa l-ki-TAAB ja-MEEL', means: 'In my opinion, this book is beautiful' } },
      { say: 'All the describing words you know work in an opinion: جَمِيل, رَخِيص, كَبِير. Add two more: جَيِّد, good, and سَرِيع, fast.' },
      {
        say: 'The second tool is أَظُنّ أَنَّ, “I think that.” After أَنَّ comes a noun or an ending such as هُ, “he / it,” and هَا, “she / it.”',
        board: {
          title: 'أَظُنّ أَنَّ — I think that',
          lines: [
            'أَظُنّ أَنَّهُ جَمِيل   I think he / it is beautiful',
            'أَظُنّ أَنَّهَا رَخِيصَة   I think she / it is cheap',
            'أَظُنّ أَنَّ الْمَطْعَم جَيِّد   I think it is good',
          ],
        },
      },
      {
        say: 'Two look-alikes! أَنْ, with a sukun, comes before a VERB. أَنَّ, with a shadda, comes before a NOUN or an ending. Do not mix them up.',
        board: {
          title: 'أَنْ or أَنَّ?',
          lines: [
            'أَنْ + verb   أُرِيد أَنْ أَذْهَب',
            'أَنَّ + noun or ending   أَظُنّ أَنَّهُ جَمِيل',
          ],
        },
      },
      {
        check: {
          ask: 'Which word fits? “أَظُنّ ___ الْقِطَار سَرِيع” (I think the train is fast)',
          replies: ['أَنْ', 'أَنَّ', 'أَنَا'],
          right: 1,
          why: 'A noun, الْقِطَار, follows, so you need أَنَّ with the shadda. أَنْ takes a verb, and أَنَا is “I.”',
        },
      },
      { phrase: { text: 'أَظُنّ أَنَّ الْقِطَار سَرِيع', say: 'aẓunn anna l-qiṭār sarīʿ · a-ZUNN an-na l-qi-TAAR sa-REEʿ', means: 'I think the train is fast' } },
      { say: 'Now a reason. لِأَنَّ is “because,” as in ARAB 201, with a noun or an ending after it: لِأَنَّهُ, because it. A bare verb never follows.' },
      { say: 'Reasons make an opinion worth hearing: فِي رَأْيِي، الْقِطَار جَيِّد، لِأَنَّهُ سَرِيع. Opinion, comma, reason. Three beats.' },
      { phrase: { text: 'أَظُنّ أَنَّهَا رَخِيصَة', say: 'aẓunn annahā rakhīṣa · a-ZUNN an-na-HAA ra-KHEE-sa', means: 'I think she / it is cheap' } },
      { phrase: { text: 'الْقِطَار سَرِيع، لَكِن الْحَافِلَة رَخِيصَة', say: 'al-qiṭār sarīʿ, lākin al-ḥāfila rakhīṣa', means: 'The train is fast, but the bus is cheap' } },
      { speak: { text: 'فِي رَأْيِي، هَذَا الْمَطْعَم جَيِّد', say: 'fī raʾyī, hādhā l-maṭʿam jayyid · fee RAʾ-yee, HAA-dhaa l-MAT-ʿam JAY-yid', means: 'In my opinion, this restaurant is good' } },
      { speak: { text: 'لِأَنَّهُ رَخِيص', say: 'li-annahu rakhīṣ · li-AN-na-hu ra-KHEES', means: 'Because it is cheap' } },
      {
        say: 'لَكِن is “but.” It opens a new part of the sentence that pushes back. The train is fast, but the bus is cheap. The pieces are just set side by side.',
        board: {
          title: 'لَكِن — but',
          lines: [
            'الْقِطَار سَرِيع، لَكِن الْحَافِلَة رَخِيصَة',
            '  The train is fast, but the bus is cheap.',
            'أُرِيد أَنْ أَذْهَب، لَكِن عِنْدِي دَرْس',
            '  I want to go, but I have a lesson.',
          ],
        },
      },
      { say: 'You will also see لَكِنَّهُ and لَكِنَّهَا, “but he, but she,” with an ending. They mean the same. Both ways are correct.' },
      {
        say: 'Now agreeing. أَنَا مُوَافِق is “I agree,” and a woman says مُوَافِقَة. To disagree, put لَا before the verb. أَنْتَ عَلَى حَقّ is “you are right.”',
        board: {
          title: 'Agreeing and not',
          lines: [
            'أَنَا مُوَافِق   anā muwāfiq — I agree',
            'لَا أُوَافِق   lā uwāfiq — I do not agree',
            'أَنْتَ عَلَى حَقّ   anta ʿalā ḥaqq — you are right',
          ],
        },
      },
      { speak: { text: 'أَنَا مُوَافِق', say: 'anā muwāfiq · a-NAA mu-WAA-fiq', means: 'I agree' } },
      { speak: { text: 'لَا أُوَافِق', say: 'lā uwāfiq · laa u-WAA-fiq', means: 'I do not agree' } },
      { say: 'A polite habit: soften a disagreement. A bare لَا أُوَافِق is blunt. Try فِي رَأْيِي … لَكِن, “in my opinion … but,” to push back kindly.' },
      {
        check: {
          ask: 'You want to say “I want to go, but I have a lesson.” Which word joins the two parts?',
          replies: ['لِأَنَّ', 'لَكِن', 'أَنَّ'],
          right: 1,
          why: 'لَكِن is “but,” so it joins two parts that pull against each other. لِأَنَّ gives a reason, and أَنَّ means “that.”',
        },
      },
      {
        check: {
          ask: 'Which sentence is built correctly: “I think she is tired”?',
          replies: ['أَظُنّ أَنْ هِيَ مُتْعَبَة', 'أَظُنّ أَنَّهَا مُتْعَبَة', 'أَظُنّ لِأَنَّهَا مُتْعَبَة'],
          right: 1,
          why: 'After أَظُنّ you need أَنَّ with an ending: أَنَّهَا. أَنْ is for a verb, and لِأَنَّ would mean “because.”',
        },
      },
      {
        lab: {
          title: 'Samir’s opinions',
          at: 2,
          intro: 'Come to the newsstand. Samir has an opinion about every paper. Let us listen to his, and give you yours.',
          steps: [
            { do: 'Read Samir’s opinion', see: 'Samir taps a page and says: فِي رَأْيِي، هَذَا الْمَقَال هُوَ الْأَفْضَل. “In my opinion, this article is the best.” The last word is next lesson’s.' },
            {
              do: 'Answer his question',
              ask: 'He asks: هَلْ أَنْتَ مُوَافِق؟ You agree. What do you say?',
              replies: ['لَا أُوَافِق', 'أَنَا مُوَافِق', 'لَنْ أُوَافِق'],
              right: 1,
              why: 'أَنَا مُوَافِق is “I agree.” لَا أُوَافِق is “I do not agree,” and لَنْ أُوَافِق is “I will not agree.”',
            },
            {
              do: 'Give your own view',
              ask: 'You think the paper is cheap. Which says “In my opinion, it is cheap”?',
              replies: ['أَظُنّ أَنْ هِيَ رَخِيصَة', 'فِي رَأْيِي لِأَنَّهَا رَخِيصَة', 'فِي رَأْيِي، هِيَ رَخِيصَة'],
              right: 2,
              why: 'فِي رَأْيِي starts a whole sentence: فِي رَأْيِي، هِيَ رَخِيصَة. The first uses أَنْ with no verb, and the second gives a reason with no opinion.',
            },
            { do: 'Hear Samir’s next remark', see: 'He says: أَظُنّ أَنَّ الْجَرِيدَة رَخِيصَة، لَكِن الْمَجَلَّة جَمِيلَة. A newspaper and a magazine, side by side on the counter.' },
            {
              do: 'Work out what he thinks',
              ask: 'What does Samir think?',
              replies: ['The paper is beautiful, but the magazine is cheap', 'The paper is cheap, but the magazine is beautiful', 'Both are cheap'],
              right: 1,
              why: 'رَخِيصَة, “cheap,” belongs to the paper, and جَمِيلَة, “beautiful,” to the magazine. لَكِن marks the turn between them.',
            },
          ],
          record: 'Pick two things you know, such as a film and a book, and write one opinion with a reason and one with لَكِن.',
          after: 'Good. You gave opinions, agreed and pushed back politely. That is half of any conversation.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “In my opinion, this book is good.”', accept: [...arabic('في رأيي هذا الكتاب جيد'), ...roman('fī ra{ʾ}yī hādhā al-kitāb jayyid', 'fī ra{ʾ}yī hādhā l-kitāb jayyid')], hint: 'fi ra’yi, then this book is good' } },
      { translate: { ask: 'Write in Arabic or romanization: “I do not agree.”', accept: [...arabic('لا أوافق'), ...roman('lā uwāfiq')], hint: 'la + the I form of “agree”' } },
      {
        listen: {
          text: 'أَظُنّ أَنَّهُ جَمِيل',
          ask: 'What does the speaker think?',
          replies: ['It is beautiful', 'It is expensive', 'It is closed'],
          right: 0,
          why: 'جَمِيل means beautiful. أَظُنّ أَنَّهُ is “I think that it is.”',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you tell أَنْ from أَنَّ, and what comes after each?',
          look: ['verb', 'noun', 'ending', 'shadda', 'sukun'],
          model: 'أَنْ has a sukun and is followed by a verb: أُرِيد أَنْ أَذْهَب. أَنَّ has a shadda and is followed by a noun or an ending: أَظُنّ أَنَّهُ جَمِيل.',
        },
      },
      { pause: PAUSE },
      { say: 'One lesson left: comparing, and “if.” Your opinions will have a lot more to say. Good work today.' },
    ],
    recap: [
      'Give an opinion with فِي رَأْيِي followed by a full sentence, or with أَظُنّ أَنَّ.',
      'أَنْ takes a verb; أَنَّ takes a noun or an ending (أَنَّهُ, أَنَّهَا).',
      'لِأَنَّ gives a reason, and لَكِن (“but”) opens a part that pushes back.',
      'أَنَا مُوَافِق is “I agree.” Put لَا before the verb to disagree: لَا أُوَافِق.',
    ],
    words: [
      { term: 'فِي رَأْيِي (fī raʾyī)', means: 'in my opinion', say: 'fee RAʾ-yee' },
      { term: 'أَظُنّ أَنَّ (aẓunn anna)', means: 'I think that', say: 'a-ZUNN an-na' },
      { term: 'لَكِن (lākin)', means: 'but', say: 'LAA-kin' },
      { term: 'مُوَافِق (muwāfiq)', means: 'agreeing', say: 'mu-WAA-fiq' },
      { term: 'عَلَى حَقّ (ʿalā ḥaqq)', means: 'right, correct (a person)', say: 'ʿa-LAA HAQQ' },
      { term: 'جَيِّد (jayyid)', means: 'good', say: 'JAY-yid' },
      { term: 'سَرِيع (sarīʿ)', means: 'fast', say: 'sa-REEʿ' },
      { term: 'الْمَقَال (al-maqāl)', means: 'the article', say: 'al-ma-QAAL' },
      { term: 'مَجَلَّة (majalla)', means: 'magazine', say: 'ma-JAL-la' },
      { term: 'لِأَنَّهُ (li-annahu)', means: 'because he, because it', say: 'li-AN-na-hu' },
    ],
    homework: {
      deed: 'Give three opinions in Arabic, each with a reason and a “but”',
      how: 'Pick three things you know well: a film, a food, a place. For each, write: فِي رَأْيِي …، لِأَنَّهُ …، لَكِن … . Read them aloud. If you have a tutor or an Arabic-speaking friend, tell them one and ask if they agree.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'arab202-4',
    title: 'Bigger, better, best: أكبر من, الأفضل; “if” with إذا',
    minutes: 13,
    goals: [
      'Compare with the أَفْعَل form and مِنْ: الْمَدِينَة أَكْبَر مِنَ الْقَرْيَة',
      'Name the best with الْأَفْضَل and “the most …” with أَجْمَل مَدِينَة',
      'Set a condition with إِذَا, and say “if … not” with لَمْ',
    ],
    steps: [
      {
        say: 'Last stretch: comparing, and “if.” Bigger, better and best come from one pattern, and “if” comes from one small word.',
        board: {
          title: 'ARAB 202 · Comparing',
          lines: [
            'كَبِير → أَكْبَر   big → bigger',
            'جَمِيل → أَجْمَل   beautiful → more beautiful',
            'رَخِيص → أَرْخَص   cheap → cheaper',
            'سَرِيع → أَسْرَع   fast → faster',
          ],
        },
      },
      { say: 'The pattern is أَفْعَل. Fit the root in: كَبِير has ك ب ر, so أَكْبَر is “bigger.” Root thinking from ARAB 201 pays off.' },
      { say: 'To say “than,” use مِنْ. Before an ال word it is said مِنَ: الْمَدِينَة أَكْبَر مِنَ الْقَرْيَة, “The city is bigger than the village.”' },
      { phrase: { text: 'الْمَدِينَة أَكْبَر مِنَ الْقَرْيَة', say: 'al-madīna akbar mina l-qarya · al-ma-DEE-na AK-bar MI-na l-QAR-ya', means: 'The city is bigger than the village' } },
      { phrase: { text: 'الْقِطَار أَسْرَع مِنَ الْحَافِلَة', say: 'al-qiṭār asraʿ mina l-ḥāfila · al-qi-TAAR AS-raʿ MI-na l-HAA-fi-la', means: 'The train is faster than the bus' } },
      { say: 'The “more” word does not change for gender: أَكْبَر fits الْبَيْت (m) and الْمَدِينَة (f). One less thing to match.' },
      {
        say: 'Now the best. أَفْضَل is “better,” and with ال, الْأَفْضَل is “the best.” أَحْسَن, from حَسَن, also means better. And “more expensive” is أَغْلَى.',
        board: {
          title: 'Better, best, more',
          lines: [
            'أَفْضَل   afḍal — better',
            'الْأَفْضَل   al-afḍal — the best',
            'أَغْلَى   aghlā — more expensive',
            'أَكْثَر مِنْ   akthar min — more than',
          ],
        },
      },
      { speak: { text: 'هَذَا هُوَ الْأَفْضَل', say: 'hādhā huwa l-afḍal · HAA-dhaa HU-wa l-AF-dal', means: 'This is the best' } },
      { say: 'Another way to say “the most …”: put the أَفْعَل word before a noun with no ال. أَجْمَل مَدِينَة is “the most beautiful city.”' },
      { phrase: { text: 'هَذِهِ أَجْمَل مَدِينَة', say: 'hādhihi ajmal madīna · HAA-dhi-hi AJ-mal ma-DEE-na', means: 'This is the most beautiful city' } },
      { say: 'Family uses it too. أَخِي الْأَكْبَر is “my older brother.” With ال the form can change for a sister: أُخْتِي الْكُبْرَى, “my older sister.”' },
      {
        say: 'Now إِذَا, “if.” After إِذَا the verb looks like the past but means the present or future. The result part uses سَـ or the present.',
        board: {
          title: 'إِذَا — if',
          lines: [
            'إِذَا كَانَ الْجَوّ جَمِيلًا، سَنَذْهَب إِلَى الْبَحْر',
            '  If the weather is beautiful, we will go to the sea.',
            'إِذَا وَصَلْتَ مُبَكِّرًا، سَنَشْرَب قَهْوَة',
            '  If you arrive early, we will drink coffee.',
          ],
        },
      },
      { say: 'It feels odd, but it is easy: “if you go” is إِذَا ذَهَبْتَ, literally “if you went.” Stick to the past form after إِذَا.' },
      {
        say: 'For “if … not,” put لَمْ with the present verb, as in ARAB 201. The result comes after, with the future.',
        board: {
          title: 'إِذَا لَمْ — if … not',
          lines: [
            'إِذَا لَمْ تَصِلْ مُبَكِّرًا، لَنْ نَأْكُل مَعًا',
            '  If you do not arrive early, we will not eat together.',
          ],
        },
      },
      { phrase: { text: 'إِذَا كَانَ عِنْدَك وَقْت، سَنَذْهَب', say: 'idhā kāna ʿindak waqt, sa-nadhhab · i-DHAA KAA-na ʿIN-dak WAQT', means: 'If you have time, we will go' } },
      { say: 'Do not confuse إِذَا, “if,” with إِذًا, “so, then,” which has a tanwin. The vowels are different, and so is the meaning.' },
      { speak: { text: 'الْمَدِينَة أَكْبَر مِنَ الْقَرْيَة', say: 'al-madīna akbar mina l-qarya · al-ma-DEE-na AK-bar MI-na l-QAR-ya', means: 'The city is bigger than the village' } },
      { speak: { text: 'إِذَا كَانَ الْجَوّ جَمِيلًا، سَنَذْهَب', say: 'idhā kāna l-jaww jamīlan, sa-nadhhab', means: 'If the weather is beautiful, we will go' } },
      {
        check: {
          ask: 'Which sentence says “the train is faster than the bus”?',
          replies: ['الْحَافِلَة أَسْرَع مِنَ الْقِطَار', 'الْقِطَار أَسْرَع مِنَ الْحَافِلَة', 'الْقِطَار أَسْرَع الْحَافِلَة'],
          right: 1,
          why: 'The first one is reversed: it says the bus is faster. The third leaves out مِنْ, the word for “than.”',
        },
      },
      {
        check: {
          ask: 'What does هَذَا هُوَ الْأَفْضَل mean?',
          replies: ['This is better than that', 'This is the worst', 'This is the best'],
          right: 2,
          why: 'With ال, الْأَفْضَل is “the best.” “Better than that” would use أَفْضَل مِنْ ذَلِك, with مِنْ.',
        },
      },
      {
        check: {
          ask: 'Which sentence says “If the weather is beautiful, we will go”?',
          replies: ['إِذَا سَيَكُون الْجَوّ جَمِيلًا، نَذْهَب', 'إِذَا كَانَ الْجَوّ جَمِيلًا، سَنَذْهَب', 'إِذَا الْجَوّ جَمِيلًا، ذَهَبْنَا'],
          right: 1,
          why: 'After إِذَا the verb takes the past form (كَانَ), and the result takes سَـ: سَنَذْهَب. The others mix up tenses.',
        },
      },
      {
        lab: {
          title: 'Prices at the table',
          at: 0,
          intro: 'Come to the demonstration table. Samir has brought over a small paper, a big paper and a magazine, with prices. Let us compare them.',
          steps: [
            { do: 'Lay out the three', see: 'A thin paper at 2 dinars, a thick paper at 3, and a heavy magazine at 5. A little card says, in Arabic: الْمَجَلَّة أَغْلَى.' },
            {
              do: 'Compare magazine and paper',
              ask: 'The magazine costs 5 dinars, and the thin paper 2. Which sentence is right?',
              replies: ['الْجَرِيدَة أَغْلَى مِنَ الْمَجَلَّة', 'الْمَجَلَّة أَغْلَى مِنَ الْجَرِيدَة', 'الْمَجَلَّة أَرْخَص مِنَ الْجَرِيدَة'],
              right: 1,
              why: 'أَغْلَى is “more expensive.” The magazine costs more, so it comes first. The other two have it backwards.',
            },
            {
              do: 'Point at the thin paper',
              ask: 'Which sentence says “this one is the cheapest”?',
              replies: ['هَذَا هُوَ الْأَغْلَى', 'هَذَا هُوَ الْأَكْبَر', 'هَذَا هُوَ الْأَرْخَص'],
              right: 2,
              why: 'الْأَرْخَص is “the cheapest,” with ال. الْأَغْلَى is the most expensive, and الْأَكْبَر is the biggest.',
            },
            { do: 'Put the money down', see: 'You have 5 dinars in your hand. Samir smiles and says: إِذَا كَانَ عِنْدَك خَمْسَة دَنَانِير، تَسْتَطِيع أَنْ تَشْتَرِي الْمَجَلَّة. “If you have five dinars, you can buy the magazine.”' },
            {
              do: 'Make your own plan',
              ask: 'Which sentence says “If I have time, I will read the magazine”?',
              replies: ['إِذَا سَأَكُون عِنْدِي وَقْت، قَرَأْتُ الْمَجَلَّة', 'إِذَا لَنْ أَقْرَأ الْمَجَلَّة', 'إِذَا كَانَ عِنْدِي وَقْت، سَأَقْرَأ الْمَجَلَّة'],
              right: 2,
              why: 'Past form after إِذَا (كَانَ عِنْدِي وَقْت), then سَـ for the result: سَأَقْرَأ. The others mix tenses or drop the condition.',
            },
          ],
          record: 'Compare three pairs of things you know (two foods, two cities, two phones) with أَفْعَل مِنْ, and name the best.',
          after: 'You can now compare, name the best and set a condition. That is how people argue, and plan, and bargain.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “The city is bigger than the village.”', accept: [...arabic('المدينة أكبر من القرية'), ...roman('al-madīna akbar mina al-qarya{|h}', 'al-madīna akbar mina l-qarya{|h}', 'al-madīna akbar min al-qarya{|h}')], hint: 'the city + bigger + than + the village' } },
      { translate: { ask: 'Write in Arabic or romanization: “This is the best.”', accept: [...arabic('هذا هو الأفضل', 'هذا الأفضل'), ...roman('hādhā huwa al-afḍal', 'hādhā huwa l-afḍal', 'hādhā al-afḍal', 'hādhā l-afḍal')], hint: 'hadha huwa + al-' } },
      {
        listen: {
          text: 'الْقِطَار أَسْرَع مِنَ الْحَافِلَة',
          ask: 'What does the speaker say?',
          replies: ['The bus is faster than the train', 'The train is faster than the bus', 'The train is cheaper than the bus'],
          right: 1,
          why: 'أَسْرَع is “faster,” and the thing before it is the faster one: the train. The thing after مِنْ is what it beats.',
        },
      },
      {
        note: {
          prompt: 'Write four lines: two comparisons with أَفْعَل مِنْ, one with الْأَفْضَل or أَجْمَل مَدِينَة, and one plan with إِذَا.',
          example: 'الْبَيْت أَكْبَر مِنَ الْغُرْفَة. هَذِهِ أَجْمَل مَدِينَة. إِذَا كَانَ الْجَوّ جَمِيلًا، سَنَذْهَب إِلَى الْبَحْر.',
        },
      },
      { pause: PAUSE },
      { say: 'That is ARAB 202: plans, wants, opinions, comparisons and conditions. You can hold a real conversation now. شُكْرًا!' },
    ],
    recap: [
      'Make “more” with the أَفْعَل pattern, then مِنْ for “than”: الْمَدِينَة أَكْبَر مِنَ الْقَرْيَة.',
      'The “more” word does not change for gender. With ال it is “the best”: الْأَفْضَل.',
      'Put the أَفْعَل word before a noun with no ال for “the most”: أَجْمَل مَدِينَة.',
      'إِذَا takes a past form with a future meaning, and the result takes سَـ. For “if not,” use إِذَا لَمْ.',
    ],
    words: [
      { term: 'أَكْبَر (akbar)', means: 'bigger', say: 'AK-bar' },
      { term: 'أَجْمَل (ajmal)', means: 'more beautiful', say: 'AJ-mal' },
      { term: 'أَرْخَص (arkhaṣ)', means: 'cheaper', say: 'AR-khaṣ' },
      { term: 'أَسْرَع (asraʿ)', means: 'faster', say: 'AS-raʿ' },
      { term: 'أَغْلَى (aghlā)', means: 'more expensive', say: 'agh-LAA' },
      { term: 'أَفْضَل (afḍal)', means: 'better', say: 'AF-dal' },
      { term: 'الْأَفْضَل (al-afḍal)', means: 'the best', say: 'al-AF-dal' },
      { term: 'مِنْ (min)', means: 'from; than', say: 'MIN' },
      { term: 'إِذَا (idhā)', means: 'if', say: 'i-DHAA' },
      { term: 'قَرْيَة (qarya)', means: 'village', say: 'QAR-ya' },
      { term: 'مُبَكِّرًا (mubakkiran)', means: 'early', say: 'mu-BAK-ki-ran' },
      { term: 'مَعًا (maʿan)', means: 'together', say: 'MA-ʿan' },
    ],
    homework: {
      deed: 'Compare five pairs in Arabic and write one plan with إِذَا',
      how: 'Choose five pairs of things you know (two foods, two cities, two ways to travel). For each write one أَفْعَل مِنْ sentence. Add one sentence naming the best with الْأَفْضَل. Then write one plan: إِذَا … ، سَـ … . Read them aloud.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which sentence says “we will eat at the restaurant”?',
    replies: ['أَكَلْنَا فِي الْمَطْعَم', 'لَنْ نَأْكُل فِي الْمَطْعَم', 'سَأَكُل فِي الْمَطْعَم', 'سَنَأْكُل فِي الْمَطْعَم'],
    right: 3,
    why: 'سَـ plus نَأْكُل (“we eat”) is “we will eat.” أَكَلْنَا is past, لَنْ makes it negative, and سَأَ is “I.”',
  },
  {
    ask: 'Which sentence says “I will not go tomorrow”?',
    replies: ['لَنْ أَذْهَب غَدًا', 'لَمْ أَذْهَبْ غَدًا', 'لَا سَأَذْهَب غَدًا', 'سَأَذْهَب غَدًا'],
    right: 0,
    why: 'لَنْ is the future “not.” لَمْ is for the past, and سَأَذْهَب, with no negative, says “I will go.”',
  },
  {
    ask: 'What does سَتَشْرَب قَهْوَة tell you about the person who will drink?',
    replies: ['It is “I”', 'It is “we”', 'It is “you (m)” or “she”', 'It is only “he”'],
    right: 2,
    why: 'The front تَـ marks “she” or “you (m).” “I” starts with أ, “we” with ن, and “he” with ي.',
  },
  {
    ask: 'Which sentence means “I want you to drink coffee”?',
    replies: ['أُرِيد أَنْ أَشْرَب قَهْوَة', 'تُرِيد أَنْ أَشْرَب قَهْوَة', 'يَجِب أَنْ أَشْرَب قَهْوَة', 'أُرِيد أَنْ تَشْرَب قَهْوَة'],
    right: 3,
    why: 'The wanter is “I” (أُرِيد), and the drinker is “you” (تَشْرَب). The first is “I want to drink,” and the second is “you want me to drink.”',
  },
  {
    ask: 'Which sentence says “we must go”?',
    replies: ['يَجِب أَنْ أَذْهَب', 'يَجِب أَنْ نَذْهَب', 'نَحْنُ يَجِب ذَهَبْنَا', 'نُرِيد أَنْ نَذْهَب'],
    right: 1,
    why: 'يَجِب never changes, and the person is in the second verb: نَذْهَب is “we go.” The first is “I must go,” and the last is “we want to go.”',
  },
  {
    ask: 'Which word fits? “أَظُنّ ___ هَذَا الْمَطْعَم جَيِّد” (I think this restaurant is good)',
    replies: ['أَنْ', 'أَنَا', 'أَنَّ', 'لَنْ'],
    right: 2,
    why: 'A noun phrase follows, so you need أَنَّ with a shadda. أَنْ takes a verb, and لَنْ means “will not.”',
  },
  {
    ask: 'You say: “I want to go, but I have a lesson.” Which word means “but”?',
    replies: ['لِأَنَّ', 'لَكِن', 'إِذَا', 'مِنْ'],
    right: 1,
    why: 'لَكِن is “but.” لِأَنَّ is “because,” إِذَا is “if,” and مِنْ is “from” or “than.”',
  },
  {
    ask: 'Which sentence says “the train is faster than the bus”?',
    replies: ['الْقِطَار أَسْرَع مِنَ الْحَافِلَة', 'الْحَافِلَة أَسْرَع مِنَ الْقِطَار', 'الْقِطَار أَسْرَع الْحَافِلَة', 'الْقِطَار مِنَ الْحَافِلَة'],
    right: 0,
    why: 'The faster thing comes first, then أَسْرَع and مِنْ before the slower thing. The second is reversed, and the third drops مِنْ.',
  },
  {
    ask: 'What does هَذِهِ أَجْمَل مَدِينَة mean?',
    replies: ['This city is beautiful', 'This is a beautiful city', 'This city is less beautiful', 'This is the most beautiful city'],
    right: 3,
    why: 'The أَفْعَل word before a noun with no ال means “the most …”: the most beautiful city. A plain “beautiful city” would be مَدِينَة جَمِيلَة.',
  },
  {
    ask: 'Which sentence says “If you do not arrive early, we will not eat together”?',
    replies: ['إِذَا لَمْ تَصِلْ مُبَكِّرًا، لَنْ نَأْكُل مَعًا', 'إِذَا وَصَلْتَ مُبَكِّرًا، لَنْ نَأْكُل مَعًا', 'إِذَا لَنْ تَصِلْ مُبَكِّرًا، سَنَأْكُل مَعًا', 'إِذَا لَمْ وَصَلْتَ مُبَكِّرًا، لَمْ نَأْكُلْ'],
    right: 0,
    why: 'إِذَا لَمْ plus the present verb is “if you do not,” and the result takes لَنْ. The others reverse the meaning or mix the tenses.',
  },
];
