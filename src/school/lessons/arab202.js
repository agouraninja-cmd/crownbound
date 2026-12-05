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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'arab202-5',
    title: 'Practice: a week of plans with سـ and لن',
    minutes: 13,
    goals: [
      'Plan a whole week in Arabic with days, parts of the day, سَـ and لَنْ',
      'Catch the two commonest slips: لَنْ with سَـ together, and the past after سَـ',
      'Check your own plan with three questions: who, when, will or will not',
    ],
    steps: [
      {
        say: 'Welcome to unit 2: practice. You know the future. Today we use it to plan a whole week. First, the days and parts of the day.',
        board: {
          title: 'ARAB 202 · Days and times',
          lines: [
            'يَوْم الْإِثْنَيْن   Monday',
            'يَوْم الْخَمِيس   Thursday',
            'فِي الصَّبَاح   in the morning',
            'بَعْد الظُّهْر   in the afternoon',
            'فِي الْمَسَاء   in the evening',
          ],
        },
      },
      { say: 'The recipe is the same. سَـ plus the present is “will.” لَنْ plus the present is “will not.” Add a day and a part of the day.' },
      { say: 'Time words can come first or last. فِي الصَّبَاح سَأَدْرُس and سَأَدْرُس فِي الصَّبَاح mean the same. Pick the order that sounds natural to you.' },

      { phrase: { text: 'سَأَدْرُس يَوْم الْإِثْنَيْن فِي الصَّبَاح', say: 'sa-adrus yawm al-ithnayn fī ṣ-ṣabāḥ', means: 'I will study on Monday morning' } },
      {
        say: 'Worked case. Your friend Lina asks: مَاذَا سَتَفْعَل هَذَا الْأُسْبُوع؟ “What will you do this week?” You answer with one plan a day.',
        board: {
          title: 'A worked answer',
          lines: [
            'يَوْم الْإِثْنَيْن: سَأَدْرُس فِي الصَّبَاح',
            'يَوْم الثُّلَاثَاء: سَأَعْمَل بَعْد الظُّهْر',
            'يَوْم الْأَرْبِعَاء: لَنْ أَعْمَل، سَأَزُور أُخْتِي',
            'يَوْم الْخَمِيس: سَنَأْكُل مَعًا فِي الْمَسَاء',
          ],
        },
      },
      { say: 'Look at Wednesday. It holds a “will not” and a “will,” split by a comma. Real plans are often like that: what you drop, and what you do instead.' },
      { speak: { text: 'سَنَأْكُل مَعًا فِي الْمَسَاء', say: 'sa-naʾkul maʿan fī l-masāʾ · sa-NAʾ-kul MA-ʿan fee l-ma-SAAʾ', means: 'We will eat together in the evening' } },
      {
        say: 'Now the habit that makes you sure. After you write a plan, ask three questions of it. It takes five seconds a line.',
        board: {
          title: 'Check a plan: three questions',
          lines: [
            '1. Who?   أ I · ن we · ي he · ت she or you (m)',
            '2. When?   غَدًا · يَوْم الْخَمِيس · الْأُسْبُوع الْقَادِم',
            '3. Will or will not?   سَـ or لَنْ, never both',
          ],
        },
      },
      {
        say: 'Here are the slips people really make. Read the board, and notice each wrong line has a right line beside it.',
        board: {
          title: 'Three slips to catch',
          lines: [
            'لَنْ سَأَذْهَب ✗   →   لَنْ أَذْهَب ✓',
            'سَذَهَبْتُ ✗   →   سَأَذْهَب ✓',
            'سَ أَذْهَب ✗   →   سَأَذْهَب ✓ (joined)',
          ],
        },
      },
      { say: 'Slip one: لَنْ already means “will not,” so it never takes سَـ. Slip two: سَـ wants the present. Slip three: سَـ is joined, no space.' },
      {
        check: {
          ask: 'Which sentence has a mistake?',
          replies: ['سَأَذْهَب يَوْم الْخَمِيس', 'لَنْ سَأَذْهَب يَوْم الْخَمِيس', 'لَنْ أَذْهَب يَوْم الْخَمِيس'],
          right: 1,
          why: 'لَنْ and سَـ cannot stand together. Choose one: سَأَذْهَب, “I will go,” or لَنْ أَذْهَب, “I will not go.”',
        },
      },
      { say: 'A diary line needs only a day, a plan and a “who,” and the front letter of the verb says who. That is why no line repeats the word “I.”' },
      { phrase: { text: 'سَأَعْمَل بَعْد الظُّهْر', say: 'sa-aʿmal baʿd aẓ-ẓuhr · sa-Aʿ-mal BAʿD adh-DHUHR', means: 'I will work in the afternoon' } },
      { phrase: { text: 'لَنْ أَعْمَل يَوْم الْأَرْبِعَاء', say: 'lan aʿmal yawm al-arbiʿāʾ', means: 'I will not work on Wednesday' } },
      { phrase: { text: 'سَأَزُور أُخْتِي يَوْم الْخَمِيس', say: 'sa-azūr ukhtī yawm al-khamīs', means: 'I will visit my sister on Thursday' } },
      { speak: { text: 'لَنْ أَدْرُس بَعْد الظُّهْر', say: 'lan adrus baʿd aẓ-ẓuhr · lan ADR-us BAʿD adh-DHUHR', means: 'I will not study in the afternoon' } },
      { speak: { text: 'سَنُسَافِر الْأُسْبُوع الْقَادِم', say: 'sa-nusāfir al-usbūʿ al-qādim · sa-nu-SAA-fir al-us-BOOʿ al-QAA-dim', means: 'We will travel next week' } },
      {
        check: {
          ask: 'Which sentence says “we will eat together on Thursday evening”?',
          replies: ['سَنَأْكُل مَعًا يَوْم الْخَمِيس فِي الْمَسَاء', 'لَنْ نَأْكُل مَعًا يَوْم الْخَمِيس فِي الْمَسَاء', 'سَيَأْكُل مَعًا يَوْم الْخَمِيس فِي الْمَسَاء'],
          right: 0,
          why: 'سَنَ is “we will.” The second says “we will not,” and the third starts with يَ, which is “he.” Question one, who, catches it.',
        },
      },
      {
        lab: {
          title: 'Lina’s week on the wall',
          at: 0,
          intro: 'Come to the demonstration table. Lina has pinned up her week and asked you to say it for her. Use the three questions on each line.',
          steps: [
            { do: 'Read her notes', see: 'Monday says: class in the morning. Wednesday says: day off, no work. Friday says: trip with her sister, leaving early.' },
            {
              do: 'Say her Wednesday',
              ask: 'How does Lina say “I will not work on Wednesday”?',
              replies: ['لَنْ أَعْمَل يَوْم الْأَرْبِعَاء', 'لَمْ أَعْمَل يَوْم الْأَرْبِعَاء', 'سَأَعْمَل يَوْم الْأَرْبِعَاء'],
              right: 0,
              why: 'لَنْ plus the present is “will not.” لَمْ would make it past, “did not work,” and the third says she will work.',
            },
            {
              do: 'Find the slip in her Friday line',
              ask: 'Which version of “we will travel on Friday” is wrong?',
              replies: ['سَنُسَافِر يَوْم الْجُمُعَة', 'سَسَافَرْنَا يَوْم الْجُمُعَة', 'لَنْ نُسَافِر يَوْم الْجُمُعَة'],
              right: 1,
              why: 'سَـ wants a present verb. سَافَرْنَا is the past, “we traveled.” The first is “we will travel,” and the third is “we will not.”',
            },
            { do: 'Read the fixed note aloud', see: 'Lina pins the fixed line: سَنُسَافِر يَوْم الْجُمُعَة. You read the whole week aloud, slowly, once.' },
          ],
          record: 'Write your own plan for tomorrow with one سَـ and one لَنْ, then ask the three questions of each line.',
          after: 'Good. A plan you can check yourself is a plan you can trust.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I will visit my sister on Thursday.”', accept: [...arabic('سأزور أختي يوم الخميس'), ...roman('{sa-a|sa}zūr ukhtī yawm al-khamīs')], hint: 'sa- + azur, my sister, Thursday' } },
      { translate: { ask: 'Write in Arabic or romanization: “We will not work on Wednesday.”', accept: [...arabic('لن نعمل يوم الأربعاء'), ...roman('lan naʿmal yawm al-arbiʿāʾ')], hint: 'lan + the we form of “work”' } },
      {
        listen: {
          text: 'سَأَعْمَل يَوْم الْخَمِيس',
          ask: 'What is the plan?',
          replies: ['I will work on Thursday', 'I worked on Thursday', 'I will not work on Thursday'],
          right: 0,
          why: 'سَأَعْمَل is “I will work,” and يَوْم الْخَمِيس is Thursday. There is no لَنْ, so it is a “will.”',
        },
      },
      {
        check: {
          ask: 'In لَنْ نَعْمَل, what does the front letter ن tell you?',
          replies: ['I', 'He', 'We'],
          right: 2,
          why: 'ن is “we,” as in سَنَذْهَب. أ is “I,” and ي is “he.” Always read the front letter first.',
        },
      },
      {
        note: {
          prompt: 'Write three plans for next week with a day each. Use at least one لَنْ.',
          example: 'سَأَدْرُس يَوْم الْإِثْنَيْن. لَنْ أَعْمَل يَوْم الْأَرْبِعَاء. سَنَأْكُل مَعًا يَوْم الْخَمِيس.',
        },
      },
      { say: 'For a real person, add the hour when you can: فِي السَّاعَة الثَّالِثَة, “at three o’clock.” You met clock times in ARAB 104.' },
      { say: 'One more tip. Read each plan aloud before you trust it. Your ear catches a missing letter faster than your eye does.' },
      { pause: PAUSE },
      { say: 'Next lesson you practice asking, wanting and being refused. Good work today.' },
    ],
    recap: [
      'A plan is a day, a part of the day, and سَـ or لَنْ plus the present verb.',
      'Check every line with three questions: who (the front letter), when (the time word), will or will not.',
      'Never put لَنْ and سَـ together, and never put a past verb after سَـ.',
      'Read your plans aloud: your ear catches slips your eye misses.',
    ],
    words: [
      { term: 'يَوْم (yawm)', means: 'day', say: 'YAWM' },
      { term: 'الْإِثْنَيْن (al-ithnayn)', means: 'Monday', say: 'al-ITH-nayn' },
      { term: 'الثُّلَاثَاء (ath-thulāthāʾ)', means: 'Tuesday', say: 'ath-thu-LAA-thaaʾ' },
      { term: 'الْأَرْبِعَاء (al-arbiʿāʾ)', means: 'Wednesday', say: 'al-AR-bi-ʿaaʾ' },
      { term: 'الْخَمِيس (al-khamīs)', means: 'Thursday', say: 'al-kha-MEES' },
      { term: 'الصَّبَاح (aṣ-ṣabāḥ)', means: 'the morning', say: 'as-sa-BAAH' },
      { term: 'الظُّهْر (aẓ-ẓuhr)', means: 'noon, the early afternoon', say: 'adh-DHUHR' },
      { term: 'الْمَسَاء (al-masāʾ)', means: 'the evening', say: 'al-ma-SAAʾ' },
      { term: 'أَزُور (azūr)', means: 'I visit', say: 'a-ZOOR' },
      { term: 'أَعْمَل (aʿmal)', means: 'I work', say: 'Aʿ-mal' },
    ],
    homework: {
      deed: 'Write next week’s plan in Arabic, one line a day, and check it',
      how: '1. On paper or in a notes app, write the seven days of next week. 2. Under each day write one real plan in Arabic with a part of the day. Use سَـ for at least four days and لَنْ for at least two. 3. Ask the three questions of every line: who, when, will or will not. Correct any slip. 4. Read the whole week aloud once. 5. Keep the page, or a photo of it, as your proof.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'arab202-6',
    title: 'Practice: asking politely, wanting, and “not allowed”',
    minutes: 13,
    goals: [
      'Ask permission and invite someone with هَلْ يُمْكِن أَنْ … and هَلْ تُحِبّ أَنْ …',
      'Say no kindly with لَا أَسْتَطِيع, and tell a wish from a rule with لَا يَجُوز',
      'Catch the slips: a missing أَنْ, and an أَنْ before a noun',
    ],
    steps: [
      {
        say: 'Today the أَنْ family does real work: asking, inviting, and refusing without offense. Start with the polite questions.',
        board: {
          title: 'ARAB 202 · Polite asking',
          lines: [
            'هَلْ يُمْكِن أَنْ أَجْلِس هُنَا؟   May I sit here?',
            'هَلْ تُرِيد أَنْ تَشْرَب شَاي؟   Would you like to drink tea?',
            'هَلْ تُحِبّ أَنْ تَذْهَب مَعِي؟   Would you like to go with me?',
          ],
        },
      },
      { say: 'هَلْ makes any sentence a yes-or-no question. And هَلْ يُمْكِن أَنْ … is the all-purpose “may I?”, literally “is it possible that I …?”' },
      { phrase: { text: 'هَلْ يُمْكِن أَنْ أَجْلِس هُنَا؟', say: 'hal yumkin an ajlis hunā · hal YUM-kin an AJ-lis hu-NAA', means: 'May I sit here?' } },
      { phrase: { text: 'هَلْ تُحِبّ أَنْ تَذْهَب مَعِي؟', say: 'hal tuḥibb an tadhhab maʿī · hal tu-HIBB an TADH-hab MA-ʿee', means: 'Would you like to go with me?' } },
      {
        say: 'Find the two verbs in every sentence. The second one names the doer, so it decides what the sentence means.',
        board: {
          title: 'Who wants, who does?',
          lines: [
            'أُرِيد أَنْ أَذْهَب   same person: I want to go',
            'أُرِيد أَنْ تَذْهَب   different: I want you to go',
            'تُرِيد أَنْ أَذْهَب   you want me to go',
          ],
        },
      },
      { say: 'In these questions you speak to one man, so the verb is تَذْهَب. When you ask a woman the verb takes another ending, and you will hear it often.' },
      { phrase: { text: 'أُرِيد أَنْ تَجْلِس هُنَا', say: 'urīd an tajlis hunā · u-REED an TAJ-lis hu-NAA', means: 'I want you to sit here' } },
      {
        say: 'Now no. A kind no has two parts: what you cannot do, and what you can. And a rule is not a wish: لَا يَجُوز is “it is not allowed.”',
        board: {
          title: 'No, and not allowed',
          lines: [
            'لَا أَسْتَطِيع أَنْ أَحْضُر   I cannot attend',
            'لَا أُرِيد أَنْ أَتَأَخَّر   I do not want to be late',
            'لَا يَجُوز أَنْ تَتَأَخَّر   you may not be late',
            'لَا يَجُوز أَنْ نَشْرَب هُنَا   we may not drink here',
          ],
        },
      },
      { say: 'لَا أُرِيد is your wish. لَا يَجُوز is the rule, for notices, workplaces and house rules. You know ممنوع from signs; this is the spoken way.' },
      { say: 'لَا أَسْتَطِيع is “I cannot,” your own limit of time or ability. Use لَا أُرِيد only when it is truly your choice, because it can sound blunt.' },

      { say: 'To soften a refusal, say what you would like first, then لَكِن. Compare: “I would love to go, but I must work.” It is kind and still clear.' },
      { speak: { text: 'لَا أَسْتَطِيع أَنْ أَحْضُر', say: 'lā astaṭīʿ an aḥḍur · laa as-ta-TEEʿ an AH-dur', means: 'I cannot attend' } },
      { speak: { text: 'لَا يَجُوز أَنْ تَتَأَخَّر', say: 'lā yajūz an tataʾakhkhar · laa YA-jooz an ta-ta-ʾAKH-khar', means: 'You may not be late' } },
      { speak: { text: 'أُحِبّ أَنْ أَذْهَب، لَكِن يَجِب أَنْ أَعْمَل', say: 'uḥibb an adhhab, lākin yajib an aʿmal', means: 'I would like to go, but I must work' } },
      {
        say: 'And the slips. Each one is a place where English habits leak in.',
        board: {
          title: 'Three slips to catch',
          lines: [
            'أُرِيد أَذْهَب ✗   →   أُرِيد أَنْ أَذْهَب ✓',
            'أُرِيد أَنْ قَهْوَة ✗   →   أُرِيد قَهْوَة ✓',
            'يَجِب نَذْهَب ✗   →   يَجِب أَنْ نَذْهَب ✓',
          ],
        },
      },
      { say: 'Slip one is common because spoken dialects often drop أَنْ. In the Arabic of this class, keep it. Slip two: a noun needs no أَنْ at all.' },
      { phrase: { text: 'لَا أُرِيد أَنْ أَتَأَخَّر', say: 'lā urīd an ataʾakhkhar · laa u-REED an a-ta-ʾAKH-khar', means: 'I do not want to be late' } },
      {
        check: {
          ask: 'Which sentence has a mistake?',
          replies: ['أُرِيد قَهْوَة', 'أُرِيد أَنْ أَشْرَب قَهْوَة', 'أُرِيد أَنْ قَهْوَة'],
          right: 2,
          why: 'أَنْ comes before a verb, never before a noun. Wanting a thing is أُرِيد قَهْوَة, and wanting to do something is أُرِيد أَنْ أَشْرَب.',
        },
      },
      {
        check: {
          ask: 'A sign says لَا يَجُوز أَنْ نَشْرَب هُنَا. What does it mean?',
          replies: ['We do not want to drink here', 'We may not drink here', 'We cannot find a drink here'],
          right: 1,
          why: 'لَا يَجُوز is “it is not allowed.” It states a rule. A wish would be لَا نُرِيد أَنْ نَشْرَب.',
        },
      },
      {
        lab: {
          title: 'An invitation, kindly refused',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil is inviting you to dinner, and you have work. Answer her well.',
          steps: [
            { do: 'Hear the invitation', see: 'She says: هَلْ تُحِبّ أَنْ تَأْكُل مَعَنَا غَدًا؟ “Would you like to eat with us tomorrow?” (مَعَنَا means “with us.”)' },
            {
              do: 'Reply with a kind no',
              ask: 'You would love to, but you must work. What do you say?',
              replies: ['أُحِبّ أَنْ أَذْهَب، لَكِن يَجِب أَنْ أَعْمَل', 'لَا يَجُوز أَنْ أَعْمَل، شُكْرًا', 'أُرِيد أَنْ تَعْمَل غَدًا'],
              right: 0,
              why: 'It says what you would like, then لَكِن, then the reason. The second is a rule you invented, and the third says you want HER to work.',
            },
            { do: 'Hear her answer', see: 'She laughs and says: لَا يَجُوز أَنْ تَتَأَخَّر! “You may not be late!” She means: come when work is done, but do come, and on time.' },
            {
              do: 'Work out what she means',
              ask: 'What is Umm Khalil telling you?',
              replies: ['You may not be late', 'You do not want to be late', 'You were late'],
              right: 0,
              why: 'لَا يَجُوز أَنْ تَتَأَخَّر is a rule said warmly: “you may not be late.” It is not about your wish, and it is not past.',
            },
          ],
          record: 'Write a short message that invites a friend, and a short answer that refuses kindly.',
          after: 'That is how a no keeps a friendship.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “May I sit here?”', accept: [...arabic('هل يمكن أن أجلس هنا'), ...roman('hal yumkin an ajlis hunā')], hint: 'hal yumkin an + I sit + here' } },
      { translate: { ask: 'Write in Arabic or romanization: “You may not be late.”', accept: [...arabic('لا يجوز أن تتأخر'), ...roman('lā yajūz an tataʾakhkhar')], hint: 'la yajuz an + you (m) are late' } },
      {
        listen: {
          text: 'يَجِب أَنْ تَذْهَب الْآن',
          ask: 'What is he telling you?',
          replies: ['You may not go now', 'You want to go now', 'You must go now'],
          right: 2,
          why: 'يَجِب أَنْ is “must,” and تَذْهَب is “you go.” “You may not” would be لَا يَجُوز.',
        },
      },
      {
        check: {
          ask: 'Which asks “Is it possible for us to go now?”',
          replies: ['هَلْ يُمْكِن أَنْ نَذْهَب الْآن؟', 'يَجِب أَنْ نَذْهَب الْآن', 'لَا يَجُوز أَنْ نَذْهَب الْآن'],
          right: 0,
          why: 'هَلْ يُمْكِن أَنْ is the polite question, and نَذْهَب is “we go.” The second says “we must go,” and the third says it is not allowed.',
        },
      },
      {
        note: {
          prompt: 'Write three polite sentences: one asking permission, one inviting someone, one refusing kindly with لَكِن.',
          example: 'هَلْ يُمْكِن أَنْ أَجْلِس هُنَا؟ هَلْ تُحِبّ أَنْ تَذْهَب مَعِي؟ أُحِبّ أَنْ أَذْهَب، لَكِن يَجِب أَنْ أَعْمَل.',
        },
      },
      { say: 'A habit: underline the second verb in each sentence and ask, “who does this?” If the answer is wrong, change the front letter, not أَنْ.' },
      { pause: PAUSE },
      { say: 'Next you practice opinions, and the difference between أَنْ and أَنَّ. Good work today.' },
    ],
    recap: [
      'هَلْ يُمْكِن أَنْ … asks permission, and هَلْ تُحِبّ أَنْ … invites.',
      'The second verb names the doer: أُرِيد أَنْ تَذْهَب is “I want you to go.”',
      'لَا أَسْتَطِيع is a personal no, and لَا يَجُوز is a rule: “it is not allowed.”',
      'أَنْ never comes before a noun, and it is never left out before the second verb.',
    ],
    words: [
      { term: 'هَلْ (hal)', means: 'a yes-or-no question word', say: 'HAL' },
      { term: 'يُمْكِن (yumkin)', means: 'it is possible', say: 'YUM-kin' },
      { term: 'يَجُوز (yajūz)', means: 'it is allowed', say: 'YA-jooz' },
      { term: 'أَجْلِس (ajlis)', means: 'I sit', say: 'AJ-lis' },
      { term: 'أَحْضُر (aḥḍur)', means: 'I attend', say: 'AH-dur' },
      { term: 'مَعِي (maʿī)', means: 'with me', say: 'MA-ʿee' },
      { term: 'مَعَنَا (maʿanā)', means: 'with us', say: 'ma-ʿa-NAA' },
      { term: 'شَاي (shāy)', means: 'tea', say: 'SHAAY' },
      { term: 'هُنَا (hunā)', means: 'here', say: 'hu-NAA' },
      { term: 'تَتَأَخَّر (tataʾakhkhar)', means: 'you are late', say: 'ta-ta-ʾAKH-khar' },
    ],
    homework: {
      deed: 'Write an invitation, a request and a polite no in Arabic',
      how: '1. Write an invitation to a real friend, using هَلْ تُحِبّ أَنْ … 2. Write a polite request you might make in a café or a classroom, using هَلْ يُمْكِن أَنْ … 3. Write a kind refusal with لَكِن and a reason. 4. Check each sentence: is there an أَنْ before each second verb, and none before a noun? 5. Read the three aloud and record them on your phone, or send them to a tutor or Arabic-speaking friend if you have one. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'arab202-7',
    title: 'Practice: opinions with reasons, and أَنْ or أَنَّ',
    minutes: 13,
    goals: [
      'Build an opinion in three parts: the view, the reason with لِأَنَّ, and the other side with لَكِن',
      'Choose between أَنْ (before a verb) and أَنَّ (before a noun or an ending)',
      'Agree and disagree politely with أَنَا مُوَافِق and رُبَّمَا أَنْتَ عَلَى حَقّ',
    ],
    steps: [
      {
        say: 'An opinion with no reason is only a mood. Today you build opinions people can discuss, and you fix the small word that confuses learners most.',
        board: {
          title: 'ARAB 202 · The opinion recipe',
          lines: [
            'فِي رَأْيِي، …   In my opinion, …',
            'لِأَنَّ …   because …',
            'لَكِن …   but …',
            'مَا رَأْيُك؟   What do you think?',
          ],
        },
      },
      { say: 'Reasons are what make an opinion discussable. “I like it” cannot be argued with. “I like it because it is cheap” can, and that is the point.' },
      { say: 'Put them in order: your view, your reason, and, if you wish, the other side. Say it once slowly and it sounds like a thoughtful speaker.' },
      { phrase: { text: 'فِي رَأْيِي، الْفِيلْم مُمْتَاز، لِأَنَّ الْقِصَّة جَمِيلَة', say: 'fī raʾyī, al-film mumtāz, li-anna l-qiṣṣa jamīla', means: 'In my opinion the film is excellent, because the story is beautiful' } },
      {
        say: 'Now أَنْ against أَنَّ. They look almost the same and do different jobs. Look at what comes right after them.',
        board: {
          title: 'أَنْ or أَنَّ?',
          lines: [
            'أَنْ + a VERB   أُرِيد أَنْ أَقْرَأ',
            'أَنَّ + a NOUN   أَظُنّ أَنَّ الْفِيلْم جَيِّد',
            'أَنَّ + an ending   أَظُنّ أَنَّهُ جَيِّد',
          ],
        },
      },
      { say: 'The test: a verb straight after? أَنْ. A noun, or an ending like ـهُ? أَنَّ. And لِأَنَّ is لِ plus أَنَّ, so a noun or an ending follows it too.' },
      { say: 'So the ending matters. أَنَّ cannot stand before a bare verb; with a pronoun you attach it: أَنَّهُ “that he or it,” أَنَّهَا “that she or it.”' },

      { phrase: { text: 'أَظُنّ أَنَّهُ مُمْتَاز', say: 'aẓunn annahu mumtāz · a-ZUNN an-na-hu mum-TAAZ', means: 'I think that it is excellent' } },
      {
        check: {
          ask: 'Which fits? “أَظُنّ ___ الْقِطَار سَرِيع” (I think the train is fast)',
          replies: ['أَنْ', 'أَنَّ', 'لَنْ'],
          right: 1,
          why: 'A noun follows (الْقِطَار), so it is أَنَّ. أَنْ is for a verb, and لَنْ means “will not.”',
        },
      },
      {
        say: 'Disagreeing is part of discussion. The polite way is to name what you accept first, then لَكِن, then your view.',
        board: {
          title: 'Agree, disagree, soften',
          lines: [
            'أَنَا مُوَافِق   I agree',
            'لَا أُوَافِق   I do not agree',
            'رُبَّمَا أَنْتَ عَلَى حَقّ، لَكِن …   Maybe you are right, but …',
            'لَا أَظُنّ أَنَّ …   I do not think that …',
          ],
        },
      },
      { say: 'رُبَّمَا means “maybe.” It gives the other person credit before you disagree. Used honestly, it keeps a discussion friendly.' },
      { phrase: { text: 'لَا أَظُنّ أَنَّ الْفِيلْم طَوِيل', say: 'lā aẓunn anna l-film ṭawīl', means: 'I do not think the film is long' } },
      { phrase: { text: 'أَنَا مُوَافِق، لِأَنَّ الْمَقَال وَاضِح', say: 'anā muwāfiq, li-anna l-maqāl wāḍiḥ', means: 'I agree, because the article is clear' } },
      { say: 'Notice how لَا أَظُنّ أَنَّ … disagrees softly. It says “I do not think so” instead of “you are wrong,” and many speakers prefer it.' },
      { speak: { text: 'لَا أُوَافِق، لِأَنَّ الْمَطْعَم بَعِيد', say: 'lā uwāfiq, li-anna l-maṭʿam baʿīd', means: 'I do not agree, because the restaurant is far' } },
      { speak: { text: 'رُبَّمَا أَنْتَ عَلَى حَقّ، لَكِن الْمَطْعَم غَالِي', say: 'rubbamā anta ʿalā ḥaqq, lākin al-maṭʿam ghālī', means: 'Maybe you are right, but the restaurant is expensive' } },
      { speak: { text: 'مَا رَأْيُك؟', say: 'mā raʾyuk · maa RAʾ-yuk', means: 'What do you think?' } },
      {
        say: 'The slips, once more. The first and third are the same error from both sides.',
        board: {
          title: 'Three slips to catch',
          lines: [
            'أَظُنّ أَنْ الْفِيلْم جَيِّد ✗   →   أَنَّ ✓',
            'أُرِيد أَنَّ أَذْهَب ✗   →   أَنْ ✓',
            'لِأَنَّ جَمِيل ✗   →   لِأَنَّهُ جَمِيل ✓',
          ],
        },
      },
      {
        check: {
          ask: 'Which fits? “أُرِيد ___ أَقْرَأ الْمَقَال” (I want to read the article)',
          replies: ['أَنَّ', 'أَنَّهُ', 'أَنْ'],
          right: 2,
          why: 'A verb follows (أَقْرَأ), so it is أَنْ. After أَنَّ you would need a noun or an ending.',
        },
      },
      {
        lab: {
          title: 'Two articles, two opinions',
          at: 2,
          intro: 'Come to the newsstand. Samir has two articles and a view on both. Give your opinion, with a reason, and answer him politely.',
          steps: [
            { do: 'Hear his question', see: 'Samir holds up a short article and a long one and asks: مَا رَأْيُك فِي هَذَا الْمَقَال؟ “What is your opinion of this article?”' },
            {
              do: 'Give your opinion',
              ask: 'You like the short article because it is clear (وَاضِح). What do you say?',
              replies: ['فِي رَأْيِي، هَذَا الْمَقَال جَيِّد، لِأَنَّهُ وَاضِح', 'فِي رَأْيِي، هَذَا الْمَقَال جَيِّد، لِأَنَّ وَاضِح', 'أَظُنّ أَنْ هَذَا الْمَقَال وَاضِح'],
              right: 0,
              why: 'لِأَنَّهُ means “because it,” and the ending ـهُ is what lets أَنَّ stand before وَاضِح. The second has no noun or ending, and the third uses أَنْ before a noun.',
            },
            { do: 'Hear him disagree', see: 'Samir says: لَا أُوَافِق. أَظُنّ أَنَّ الْمَقَال الطَّوِيل أَفْضَل. “I disagree. I think the long article is better.”' },
            {
              do: 'Answer him politely',
              ask: 'Which start keeps the conversation friendly?',
              replies: ['لَا، هَذَا غَلَط', 'رُبَّمَا أَنْتَ عَلَى حَقّ، لَكِن …', 'لَنْ أَقْرَأ الْمَقَال'],
              right: 1,
              why: '“Maybe you are right, but …” gives credit and then states your view. The first is blunt (“no, that is wrong”), and the third says you will not read it.',
            },
          ],
          record: 'Write an opinion about a film, food or place, with a reason, and one polite reply to someone who disagrees.',
          after: 'That is a discussion: a view, a reason and good manners.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “In my opinion the film is good.”', accept: [...arabic('في رأيي الفيلم جيد'), ...roman('fī raʾyī al-film jayyid')], hint: 'fi rayi + the film + good' } },
      { translate: { ask: 'Write in Arabic or romanization: “I do not agree.”', accept: [...arabic('لا أوافق'), ...roman('lā uwāfiq')], hint: 'la + I agree' } },
      {
        listen: {
          text: 'أَظُنّ أَنَّ الْقِطَار أَسْرَع',
          ask: 'What does he think?',
          replies: ['He will take the train', 'The train is faster', 'The train is cheaper'],
          right: 1,
          why: 'أَظُنّ أَنَّ is “I think that,” and أَسْرَع means “faster.” He gives no price and makes no plan.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you choose between أَنْ and أَنَّ?',
          look: ['verb', 'noun', 'ending'],
          model: 'Look at what comes next. If it is a verb, use أَنْ, as in أُرِيد أَنْ أَذْهَب. If it is a noun or has an ending like ـهُ, use أَنَّ, as in أَظُنّ أَنَّهُ جَيِّد.',
        },
      },
      { say: 'A habit: circle the reason in each opinion you write and ask, “can someone check that?” “It is good because it is good” is not a reason.' },
      { pause: PAUSE },
      { say: 'Next you practice comparing prices and setting conditions. Good work today.' },
    ],
    recap: [
      'Build an opinion in order: فِي رَأْيِي (the view), لِأَنَّ (the reason), لَكِن (the other side).',
      'أَنْ goes before a verb, and أَنَّ before a noun or an ending like ـهُ. لِأَنَّ is لِ plus أَنَّ, so it follows the same rule.',
      'Disagree kindly: name what you accept first, as in رُبَّمَا أَنْتَ عَلَى حَقّ، لَكِن …',
      'مَا رَأْيُك؟ invites the other person’s view and keeps the talk two-way.',
    ],
    words: [
      { term: 'رَأْيُك (raʾyuk)', means: 'your opinion', say: 'RAʾ-yuk' },
      { term: 'رُبَّمَا (rubbamā)', means: 'maybe', say: 'rub-ba-MAA' },
      { term: 'وَاضِح (wāḍiḥ)', means: 'clear', say: 'WAA-diH' },
      { term: 'طَوِيل (ṭawīl)', means: 'long, tall', say: 'ta-WEEL' },
      { term: 'قَصِير (qaṣīr)', means: 'short', say: 'qa-SEER' },
      { term: 'بَعِيد (baʿīd)', means: 'far', say: 'ba-ʿEED' },
      { term: 'قَرِيب (qarīb)', means: 'near', say: 'qa-REEB' },
      { term: 'غَالِي (ghālī)', means: 'expensive', say: 'GHAA-lee' },
      { term: 'مُمْتَاز (mumtāz)', means: 'excellent', say: 'mum-TAAZ' },
      { term: 'الْفِيلْم (al-film)', means: 'the film', say: 'al-FILM' },
      { term: 'الْقِصَّة (al-qiṣṣa)', means: 'the story', say: 'al-QIS-sa' },
    ],
    homework: {
      deed: 'Write and record a short Arabic discussion about something you like',
      how: '1. Pick a film, a food or a place you know. 2. Write six lines: your opinion with a reason (فِي رَأْيِي … لِأَنَّ …); a friend’s disagreement (لَا أُوَافِق …); and your polite answer (رُبَّمَا أَنْتَ عَلَى حَقّ، لَكِن …). 3. Check every أَنْ and أَنَّ with the test: verb or noun next? 4. Record both voices on your phone, or read it with a friend. 5. Keep the page and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'arab202-8',
    title: 'Practice: comparing prices, choosing, and “if”',
    minutes: 13,
    goals: [
      'Compare two things with the أَفْعَل form and مِنْ, and name the cheapest or closest',
      'Make a buying rule with إِذَا, such as “if the price is suitable, I will buy”',
      'Catch the slips: “more cheap,” a missing مِنْ, and سَـ right after إِذَا',
    ],
    steps: [
      {
        say: 'Today you compare real things: prices, distances, choices. It is the Arabic you use in a shop, a café or a taxi. Start with the frame.',
        board: {
          title: 'ARAB 202 · Compare two things',
          lines: [
            'هَذَا أَرْخَص مِنْ ذَلِك   this is cheaper than that',
            'السُّوق أَقْرَب مِنَ الْمَطْعَم   the market is closer',
            'الْقَهْوَة أَغْلَى مِنَ الشَّاي   coffee is dearer than tea',
          ],
        },
      },
      { say: 'The frame never changes: thing one, the “more” word, مِنْ, thing two. And ذَلِك means “that,” the partner of هَذَا, “this.”' },
      { phrase: { text: 'هَذَا أَرْخَص مِنْ ذَلِك', say: 'hādhā arkhaṣ min dhālik · HAA-dhaa AR-khaS min DHAA-lik', means: 'This is cheaper than that' } },
      {
        say: 'To name the best one, put the “more” word before a noun with no ال. “The cheapest book” is أَرْخَص كِتَاب. Real questions use it all the time.',
        board: {
          title: 'The cheapest, the closest',
          lines: [
            'أَرْخَص كِتَاب   the cheapest book',
            'أَقْرَب مَطْعَم   the closest restaurant',
            'أَسْهَل طَرِيق   the easiest way',
            'أَيْنَ أَقْرَب مَطْعَم؟   Where is the closest restaurant?',
          ],
        },
      },
      { say: 'Two small notes. The “more” word does not change for a feminine thing: الْمَجَلَّة أَرْخَص. And مِنْ here means “than,” not “from.”' },
      { phrase: { text: 'أَيْنَ أَقْرَب مَطْعَم؟', say: 'ayna aqrab maṭʿam · AY-na AQ-rab MAṬ-ʿam', means: 'Where is the closest restaurant?' } },
      { say: 'In a shop you need numbers too, from ARAB 103. بِكَمْ هَذَا؟ asks the price, and the answer starts with بِ: بِخَمْسَة دَنَانِير, “for five dinars.”' },
      {
        say: 'Now a buying rule. A rule you decide in advance protects you in a shop. It is just إِذَا and a promise.',
        board: {
          title: 'إِذَا — a rule you set',
          lines: [
            'إِذَا كَانَ السِّعْر مُنَاسِبًا، سَأَشْتَرِي',
            '  If the price is suitable, I will buy.',
            'إِذَا لَمْ يَكُن عِنْدَك وَقْت، لَنْ نَذْهَب',
            '  If you do not have time, we will not go.',
          ],
        },
      },
      { say: 'Remember unit 1: after إِذَا the verb takes the past form, and the result takes سَـ or لَنْ. After إِذَا لَمْ, the verb is the plain present.' },
      { say: 'A buying rule also protects you from pressure. Decide “only if the price is suitable” before you walk in, and you can say a calm no.' },

      { phrase: { text: 'إِذَا كَانَ السِّعْر مُنَاسِبًا، سَأَشْتَرِي', say: 'idhā kāna s-siʿr munāsiban, sa-ashtarī', means: 'If the price is suitable, I will buy' } },
      { phrase: { text: 'إِذَا لَمْ يَكُن عِنْدَك وَقْت، لَنْ نَذْهَب', say: 'idhā lam yakun ʿindaka waqt, lan nadhhab', means: 'If you do not have time, we will not go' } },
      { say: 'Compare more than prices. أَقْرَب (closer), أَسْهَل (easier) and أَصْعَب (harder) take the same frame, for shops, directions and plans.' },
      { speak: { text: 'الْقَهْوَة أَغْلَى مِنَ الشَّاي', say: 'al-qahwa aghlā mina sh-shāy · al-QAH-wa agh-LAA MI-na sh-SHAAY', means: 'Coffee is dearer than tea' } },
      { speak: { text: 'السُّوق أَقْرَب مِنَ الْمَطْعَم', say: 'as-sūq aqrab mina l-maṭʿam · as-SOOQ AQ-rab MI-na l-MAṬ-ʿam', means: 'The market is closer than the restaurant' } },
      { speak: { text: 'إِذَا كَانَ عِنْدَك وَقْت، سَنَشْرَب شَاي', say: 'idhā kāna ʿindaka waqt, sa-nashrab shāy', means: 'If you have time, we will drink tea' } },
      {
        say: 'And the slips. Learners often build “more” the English way, with a separate word for “more.” Arabic puts it inside the word.',
        board: {
          title: 'Three slips to catch',
          lines: [
            'أَكْثَر رَخِيص ✗   →   أَرْخَص ✓',
            'هَذَا أَرْخَص ذَلِك ✗   →   … مِنْ ذَلِك ✓',
            'إِذَا سَأَصِل ✗   →   إِذَا وَصَلْتُ ✓',
          ],
        },
      },
      {
        check: {
          ask: 'Which means “the cheapest book”?',
          replies: ['كِتَاب رَخِيص', 'الْكِتَاب أَرْخَص', 'أَرْخَص كِتَاب'],
          right: 2,
          why: 'The “more” word before a noun with no ال gives “the most”: أَرْخَص كِتَاب. The first is “a cheap book,” and the second “the book is cheaper.”',
        },
      },
      {
        check: {
          ask: 'Which says “the market is closer than the restaurant”?',
          replies: ['السُّوق أَقْرَب الْمَطْعَم', 'السُّوق أَقْرَب مِنَ الْمَطْعَم', 'السُّوق أَكْثَر قَرِيب مِنَ الْمَطْعَم'],
          right: 1,
          why: 'It needs مِنْ (here مِنَ before ال) between the two things. The first leaves it out, and the third builds “more” the English way.',
        },
      },
      {
        lab: {
          title: 'Two magazines, two prices',
          at: 2,
          intro: 'Come to the newsstand. Samir has two magazines at different prices. Compare them, and make your rule.',
          steps: [
            { do: 'Ask the price', see: 'You ask: بِكَمْ هَذِهِ الْمَجَلَّة؟ He says the first (الْأُولَى) is بِخَمْسَة دَنَانِير, five dinars, and the second (الثَّانِيَة) is بِعَشَرَة, ten.' },
            {
              do: 'Compare them',
              ask: 'Which sentence is true?',
              replies: ['الْأُولَى أَرْخَص مِنَ الثَّانِيَة', 'الثَّانِيَة أَرْخَص مِنَ الْأُولَى', 'الْأُولَى أَغْلَى مِنَ الثَّانِيَة'],
              right: 0,
              why: 'Five is less than ten, so the first is cheaper. The second reverses it, and the third calls the first dearer.',
            },
            {
              do: 'Set your rule',
              ask: 'Which says “If the article is good, I will buy”?',
              replies: ['إِذَا الْمَقَال جَيِّد، لَنْ أَشْتَرِي', 'لَنْ أَشْتَرِي إِذَا كَانَ جَيِّدًا', 'إِذَا كَانَ الْمَقَال جَيِّدًا، سَأَشْتَرِي'],
              right: 2,
              why: 'إِذَا كَانَ … is “if it is …,” and سَأَشْتَرِي is the promise. The first and second both say you will NOT buy.',
            },
            { do: 'Hear his last word', see: 'Samir says: أَظُنّ أَنَّك سَتَقْرَأ الْأُولَى. “I think you will read the first one.” You nod: the cheaper one, and the one you chose.' },
          ],
          record: 'Write two comparisons about things you really use (two apps, two cafés), and one buying rule with إِذَا.',
          after: 'A comparison and a rule: that is how a careful buyer talks.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “The market is closer than the restaurant.”', accept: [...arabic('السوق أقرب من المطعم'), ...roman('as-sūq aqrab {min al-|mina l-}maṭʿam')], hint: 'the market + closer + min + the restaurant' } },
      { translate: { ask: 'Write in Arabic or romanization: “If you have time, we will go.”', accept: [...arabic('إذا كان عندك وقت سنذهب'), ...roman('idhā kāna ʿinda{ka|k} waqt sa-nadhhab')], hint: 'idha kana + with you time + sa- go' } },
      {
        listen: {
          text: 'هَذَا أَغْلَى مِنْ ذَلِك',
          ask: 'What does he say?',
          replies: ['This is more expensive than that', 'This is cheaper than that', 'This is the most expensive'],
          right: 0,
          why: 'أَغْلَى is “more expensive,” followed by مِنْ and the thing compared. “The most expensive” would be الْأَغْلَى, or أَغْلَى before a noun with no ال.',
        },
      },
      {
        check: {
          ask: 'Which says “If it is cheap, I will buy”?',
          replies: ['إِذَا كَانَ رَخِيصًا، سَأَشْتَرِي', 'إِذَا سَأَشْتَرِي، كَانَ رَخِيصًا', 'لَنْ أَشْتَرِي إِذَا كَانَ رَخِيصًا'],
          right: 0,
          why: 'The condition comes first, then the promise with سَـ. The second swaps them, and the third says you will not buy it if it is cheap.',
        },
      },
      {
        note: {
          prompt: 'Write two comparisons about things you really use, and one buying rule that starts with إِذَا.',
          example: 'الْقَهْوَة أَغْلَى مِنَ الشَّاي. إِذَا كَانَ السِّعْر مُنَاسِبًا، سَأَشْتَرِي.',
        },
      },
      { say: 'To check a comparison, reverse it. If “A is cheaper than B,” then “B is dearer than A”: أَرْخَص becomes أَغْلَى. If it does not hold, look again.' },
      { pause: PAUSE },
      { say: 'That ends unit 2. Next comes unit 3, on the job: how people use this Arabic at work. Good work today.' },
    ],
    recap: [
      'Compare with thing one, the أَفْعَل word, مِنْ, thing two: هَذَا أَرْخَص مِنْ ذَلِك.',
      'Before a noun with no ال, the “more” word means “the most”: أَرْخَص كِتَاب, أَقْرَب مَطْعَم.',
      'A rule is إِذَا plus a promise: إِذَا كَانَ السِّعْر مُنَاسِبًا، سَأَشْتَرِي.',
      'Arabic puts “more” inside the word (أَرْخَص), never أَكْثَر رَخِيص.',
    ],
    words: [
      { term: 'ذَلِك (dhālik)', means: 'that', say: 'DHAA-lik' },
      { term: 'أَقْرَب (aqrab)', means: 'closer, closest', say: 'AQ-rab' },
      { term: 'أَسْهَل (ashal)', means: 'easier, easiest', say: 'AS-hal' },
      { term: 'أَصْعَب (aṣʿab)', means: 'harder', say: 'AS-ʿab' },
      { term: 'السِّعْر (as-siʿr)', means: 'the price', say: 'as-SIʿR' },
      { term: 'مُنَاسِب (munāsib)', means: 'suitable', say: 'mu-NAA-sib' },
      { term: 'عِنْدَك (ʿindak)', means: 'you have (m)', say: 'ʿIN-dak' },
      { term: 'وَقْت (waqt)', means: 'time', say: 'WAQT' },
      { term: 'أَشْتَرِي (ashtarī)', means: 'I buy', say: 'ash-ta-REE' },
      { term: 'دِينَار (dīnār)', means: 'dinar (a currency)', say: 'dee-NAAR' },
      { term: 'الْأُولَى (al-ūlā)', means: 'the first (f.)', say: 'al-OO-laa' },
      { term: 'الثَّانِيَة (ath-thāniya)', means: 'the second (f.)', say: 'ath-THAA-ni-ya' },
    ],
    homework: {
      deed: 'Compare three real prices in Arabic and write a buying rule',
      how: '1. Choose two shops, websites or apps you really use, and three items you know the prices of (nothing to buy). 2. Write the prices in a small table. 3. Write three Arabic sentences comparing them with the أَفْعَل form and مِنْ. 4. Write one buying rule with إِذَا and one question: أَيْنَ أَقْرَب …؟ 5. Check each sentence for the three slips, read them aloud, and keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'arab202-9',
    title: 'On the job: the interview and “What are your plans?”',
    minutes: 13,
    goals: [
      'Answer a job interviewer in three beats: what you can do, want to do, and will do',
      'State your Arabic level honestly and promise only what you can keep',
      'Write a short thank-you message and name the parts of an Arabic CV',
    ],
    steps: [
      {
        say: 'Unit 3 is on the job. Today you sit in an interview at a small travel office. The question every interviewer asks is about your plans.',
        board: {
          title: 'ARAB 202 · Questions you may hear',
          lines: [
            'مَاذَا تُرِيد أَنْ تَعْمَل فِي الشَّرِكَة؟',
            '  What do you want to do at the company?',
            'مَاذَا تَسْتَطِيع أَنْ تَعْمَل؟   What can you do?',
            'مَاذَا سَتَفْعَل بَعْد سَنَة؟   What will you do in a year?',
          ],
        },
      },
      { say: 'Each question is one of your unit 1 tools: want with أَنْ, can with أَسْتَطِيع أَنْ, and will with سَـ. If you can say all three, you can answer.' },
      { phrase: { text: 'مَاذَا تُرِيد أَنْ تَعْمَل فِي الشَّرِكَة؟', say: 'mādhā turīd an taʿmal fī sh-sharika', means: 'What do you want to do at the company?' } },
      {
        say: 'A good answer has three beats, in any order: what you can do, what you want to do, and what you will do. Short beats are enough.',
        board: {
          title: 'Answer in three beats',
          lines: [
            'أَسْتَطِيع أَنْ …   what I can do',
            'أُرِيد أَنْ …   what I want to do',
            'سَـ …   what I will do',
          ],
        },
      },
      { phrase: { text: 'أُرِيد أَنْ أَعْمَل مَعَ الزَّبَائِن', say: 'urīd an aʿmal maʿa z-zabāʾin · u-REED an Aʿ-mal MA-ʿa z-za-BAA-ʾin', means: 'I want to work with customers' } },
      { say: 'Say only what is true about your level. A true limit said calmly sounds stronger than a false claim, and it protects you if the job needs Arabic.' },
      {
        say: 'Here is a true limit said well. Notice how it ends: not with an apology, but with a promise.',
        board: {
          title: 'Say your limit well',
          lines: [
            'أَتَعَلَّم الْعَرَبِيَّة   I am learning Arabic',
            'لَا أَسْتَطِيع أَنْ أَتَكَلَّم بِسُرْعَة   I cannot speak fast',
            'لَكِن سَأَتَعَلَّم   but I will learn',
            'سَأَعْمَل بِجِدّ   I will work hard',
          ],
        },
      },
      { say: 'Promise with سَـ only what you will really do. سَأَعْمَل بِجِدّ is a promise you can keep. Saying you will know everything is not.' },
      { phrase: { text: 'أَتَعَلَّم الْعَرَبِيَّة، وَسَأَعْمَل بِجِدّ', say: 'ataʿallam al-ʿarabiyya, wa-sa-aʿmal bi-jidd', means: 'I am learning Arabic, and I will work hard' } },
      { speak: { text: 'أَسْتَطِيع أَنْ أَتَكَلَّم الْإِنْجِلِيزِيَّة', say: 'astaṭīʿ an atakallam al-inglīziyya', means: 'I can speak English' } },
      { speak: { text: 'لَا أَسْتَطِيع أَنْ أَتَكَلَّم بِسُرْعَة', say: 'lā astaṭīʿ an atakallam bi-surʿa', means: 'I cannot speak fast' } },
      {
        check: {
          ask: 'Which sentence is a promise about the future?',
          replies: ['أَتَعَلَّم الْعَرَبِيَّة', 'سَأَعْمَل بِجِدّ', 'أَسْتَطِيع أَنْ أَعْمَل'],
          right: 1,
          why: 'سَـ makes the promise: سَأَعْمَل is “I will work.” The first is “I am learning,” and the third says what you can do.',
        },
      },
      {
        say: 'Now the document. Arabic CVs use the same headings as English ones, and you can read them now.',
        board: {
          title: 'The CV, in Arabic',
          lines: [
            'السِّيرَة الذَّاتِيَّة   the CV',
            'الْخِبْرَة   experience',
            'الْمَهَارَات   skills',
            'اللُّغَات   languages',
            'مُبْتَدِئ · مُتَوَسِّط   beginner · intermediate',
          ],
        },
      },
      { say: 'Some interviews are in Arabic and some in English, so ask the employer which. Prepare your Arabic answers either way.' },
      { say: 'The language line matters for jobs that use Arabic. Write your level honestly, as in اللُّغَات: الْعَرَبِيَّة، مُبْتَدِئ, and update it as you grow.' },
      {
        lab: {
          title: 'A mock interview',
          at: 0,
          intro: 'Come to the demonstration table. Adel, who runs a small travel office, is playing the interviewer. Answer him honestly.',
          steps: [
            { do: 'Hear his first question', see: 'Adel asks: مَاذَا تُرِيد أَنْ تَعْمَل فِي الشَّرِكَة؟ You want to work with customers, so you say it.' },
            {
              do: 'Describe your Arabic honestly',
              ask: 'Your Arabic is still growing. Which answer is honest and still confident?',
              replies: ['أَتَكَلَّم الْعَرَبِيَّة مِثْل مُذِيع', 'أَتَعَلَّم الْعَرَبِيَّة، لَكِن لَا أَسْتَطِيع أَنْ أَتَكَلَّم بِسُرْعَة', 'لَنْ أَتَكَلَّم الْعَرَبِيَّة'],
              right: 1,
              why: 'It names the level (learning), the limit (not fast) and ends with the fact that you work at it. The first claims far too much (“like a radio announcer”), and the third refuses.',
            },
            { do: 'Hear the future question', see: 'He asks: مَاذَا سَتَفْعَل بَعْد سَنَة؟ You think of one clear plan you can really carry out.' },
            {
              do: 'Make a promise you can keep',
              ask: 'Which answer promises only what you can do?',
              replies: ['سَأَكُون الْمُدِير', 'سَأَتَعَلَّم وَسَأَعْمَل بِجِدّ', 'سَأَعْرِف كُلّ شَيْء'],
              right: 1,
              why: 'Learning and working hard are in your hands. Becoming the manager, or knowing everything, are not promises anyone can make.',
            },
            { do: 'Close politely', see: 'You say: شُكْرًا عَلَى الْمُقَابَلَة. “Thank you for the interview.” Adel smiles and shakes your hand.' },
          ],
          record: 'Write three answers you would give at an interview: one with can, one with want, one with will.',
          after: 'Honest, clear and kind: an interviewer remembers that.',
        },
      },
      {
        say: 'After the interview, one more document: a short thank-you message, sent the same day. It is polite, and it keeps your name in the interviewer’s mind.',
        board: {
          title: 'A thank-you message',
          lines: [
            'السَّلَام عَلَيْكُم، شُكْرًا عَلَى الْمُقَابَلَة',
            'أُحِبّ أَنْ أَعْمَل مَعَكُم',
            'مَعَ خَالِص الشُّكْر',
          ],
        },
      },
      { say: 'Keep it short, put your name under it, and add nothing you cannot stand behind. Three lines are enough.' },
      { phrase: { text: 'شُكْرًا عَلَى الْمُقَابَلَة', say: 'shukran ʿalā l-muqābala · SHUK-ran ʿa-LAA l-mu-QAA-ba-la', means: 'Thank you for the interview' } },
      { speak: { text: 'مَعَ خَالِص الشُّكْر', say: 'maʿa khāliṣ ash-shukr · MA-ʿa KHAA-liS ash-SHUKR', means: 'With sincere thanks' } },
      { translate: { ask: 'Write in Arabic or romanization: “I want to work with customers.”', accept: [...arabic('أريد أن أعمل مع الزبائن'), ...roman('urīd an aʿmal maʿa z-zabāʾin')], hint: 'urid an + I work + with + the customers' } },
      { translate: { ask: 'Write in Arabic or romanization: “I can speak English.”', accept: [...arabic('أستطيع أن أتكلم الإنجليزية'), ...roman('astaṭīʿ an atakallam al-inglīziyya')], hint: 'astatiʿ an + I speak + English' } },
      {
        listen: {
          text: 'مَاذَا سَتَفْعَل بَعْد سَنَة؟',
          ask: 'What does the interviewer want to know?',
          replies: ['What you did last year', 'What you will do after a year', 'What you can do now'],
          right: 1,
          why: 'سَتَفْعَل is “you will do,” and بَعْد سَنَة is “after a year.” It asks about your plans.',
        },
      },
      {
        check: {
          ask: 'In a CV, which heading means “languages”?',
          replies: ['الْخِبْرَة', 'اللُّغَات', 'الْمَهَارَات'],
          right: 1,
          why: 'اللُّغَات is “languages.” الْخِبْرَة is “experience,” and الْمَهَارَات is “skills.”',
        },
      },
      {
        check: {
          ask: 'Which says “I would like to work with you” (to several people)?',
          replies: ['أَعْمَل مَعَكُم', 'لَنْ أَعْمَل مَعَكُم', 'أُحِبّ أَنْ أَعْمَل مَعَكُم'],
          right: 2,
          why: 'أُحِبّ أَنْ is “I like to.” The first is only “I work with you,” and the second is “I will not work with you.”',
        },
      },
      {
        note: {
          prompt: 'Write three answers for an interview in Arabic: one starting أَسْتَطِيع أَنْ, one أُرِيد أَنْ, one with سَـ.',
          example: 'أَسْتَطِيع أَنْ أَتَكَلَّم الْإِنْجِلِيزِيَّة. أُرِيد أَنْ أَعْمَل مَعَ الزَّبَائِن. سَأَتَعَلَّم كُلّ يَوْم.',
        },
      },
      { pause: PAUSE },
      { say: 'Next you write a meeting request, the daily bread of any office. Good work today.' },
    ],
    recap: [
      'An interview answer has three beats: أَسْتَطِيع أَنْ (can), أُرِيد أَنْ (want), and سَـ (will).',
      'Say your real level and end a limit with a promise you can keep: لَكِن سَأَتَعَلَّم.',
      'A CV has الْخِبْرَة, الْمَهَارَات and اللُّغَات, with a level such as مُبْتَدِئ or مُتَوَسِّط.',
      'Send a three-line thank-you the same day, ending with مَعَ خَالِص الشُّكْر.',
    ],
    words: [
      { term: 'الشَّرِكَة (ash-sharika)', means: 'the company', say: 'ash-SHA-ri-ka' },
      { term: 'الْمُقَابَلَة (al-muqābala)', means: 'the interview', say: 'al-mu-QAA-ba-la' },
      { term: 'الزَّبُون (az-zabūn)', means: 'the customer', say: 'az-za-BOON' },
      { term: 'السِّيرَة الذَّاتِيَّة (as-sīra adh-dhātiyya)', means: 'the CV, the résumé', say: 'as-SEE-ra adh-dhaa-TEE-ya' },
      { term: 'الْخِبْرَة (al-khibra)', means: 'experience', say: 'al-KHIB-ra' },
      { term: 'الْمَهَارَات (al-mahārāt)', means: 'skills', say: 'al-ma-haa-RAAT' },
      { term: 'اللُّغَات (al-lughāt)', means: 'languages', say: 'al-lu-GHAAT' },
      { term: 'مُبْتَدِئ (mubtadiʾ)', means: 'beginner', say: 'mub-TA-diʾ' },
      { term: 'مُتَوَسِّط (mutawassiṭ)', means: 'intermediate, middle', say: 'mu-ta-WAS-siT' },
      { term: 'بِجِدّ (bi-jidd)', means: 'seriously, hard', say: 'bi-JIDD' },
      { term: 'مَعَ خَالِص الشُّكْر (maʿa khāliṣ ash-shukr)', means: 'with sincere thanks', say: 'MA-ʿa KHAA-liS ash-SHUKR' },
    ],
    homework: {
      deed: 'Write your Arabic CV language line and three interview answers',
      how: '1. Write the heading اللُّغَات and your honest level in Arabic and in English (use the CEFR levels A1 to C2 if you know yours, or مُبْتَدِئ / مُتَوَسِّط). 2. Write three interview answers in Arabic: one with أَسْتَطِيع أَنْ, one with أُرِيد أَنْ, one with a سَـ promise you can keep. 3. Write the three-line thank-you message with your name. 4. Read all of it aloud once. 5. Keep the page as one file.',
      link: 'https://en.wikipedia.org/wiki/Common_European_Framework_of_Reference_for_Languages',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'arab202-10',
    title: 'On the job: fixing a meeting by message and email',
    minutes: 13,
    goals: [
      'Write a meeting request with greeting, point, hour and place, question and close',
      'Offer, accept or decline a day politely, and offer another',
      'Check a message for day, hour, place, weekend and privacy before sending',
    ],
    steps: [
      {
        say: 'Today you are the office coordinator. Your manager asks you to fix a meeting with a client by message. Here is the shape of a good request.',
        board: {
          title: 'ARAB 202 · A meeting request',
          lines: [
            'السَّلَام عَلَيْكُم   the greeting',
            'أُرِيد أَنْ نَجْتَمِع يَوْم الْأَحَد   the point',
            'فِي السَّاعَة الْعَاشِرَة، فِي الْمَكْتَب   hour and place',
            'هَلْ يُنَاسِبُك ذَلِك؟   the question',
            'مَعَ خَالِص الشُّكْر   the close',
          ],
        },
      },
      { say: 'نَجْتَمِع means “we meet.” It comes from the root ج م ع, “gather.” You know root thinking from ARAB 201, and we will use it as a ready-made word.' },
      { phrase: { text: 'أُرِيد أَنْ نَجْتَمِع يَوْم الْأَحَد', say: 'urīd an najtamiʿ yawm al-aḥad · u-REED an naj-TA-miʿ yawm al-A-had', means: 'I want us to meet on Sunday' } },
      { say: 'The question matters. هَلْ يُنَاسِبُك ذَلِك؟ means “does that suit you?” It leaves the other person room to choose. A bare order sounds cold.' },
      { phrase: { text: 'هَلْ يُنَاسِبُك ذَلِك؟', say: 'hal yunāsibuk dhālik · hal yu-NAA-si-buk DHAA-lik', means: 'Does that suit you?' } },
      {
        say: 'Replies come in three kinds: a day offered, a yes, and an honest no. Learn one sentence for each.',
        board: {
          title: 'Offer, accept, decline',
          lines: [
            'يُمْكِن أَنْ نَجْتَمِع يَوْم …   We can meet on …',
            'تَمَام، سَنَجْتَمِع …   Fine, we will meet …',
            'لِلْأَسَف، لَا أَسْتَطِيع …   Unfortunately I cannot …',
          ],
        },
      },
      { say: 'If the client says no, answer fast and offer one new day: سَأَبْحَث عَنْ يَوْم آخَر, “I will look for another day.” Do not argue.' },
      { phrase: { text: 'سَأُرْسِل لَك دَعْوَة', say: 'sa-ursil laka daʿwa · sa-UR-sil LA-ka DAʿ-wa', means: 'I will send you an invitation' } },
      { say: 'An invitation here is a calendar invite from Google Calendar or Outlook. The message proposes, and the invite confirms. Send both.' },
      {
        say: 'Before you send, run this short check. It catches the mistakes that cost a real meeting.',
        board: {
          title: 'Before you send',
          lines: [
            'Day and date, hour, place',
            'Time zone, if you work across countries',
            'Weekend: Friday is a day off in many Arab countries',
            'Check the client’s own working week',
            'Confirm in writing; send an invite',
          ],
        },
      },
      { say: 'Private details stay private. Do not paste a client’s name or number into a group chat or a public tool, and send only what the meeting needs.' },
      { say: 'A fixed time keeps you honest. Write the day and hour in the message, never “sometime next week.” Vague plans cost the client’s time.' },
      { speak: { text: 'يَجِب أَنْ نَجْتَمِع قَبْل الْخَمِيس', say: 'yajib an najtamiʿ qabl al-khamīs · YA-jib an naj-TA-miʿ QABL al-kha-MEES', means: 'We must meet before Thursday' } },
      { speak: { text: 'لَا أَسْتَطِيع أَنْ أَحْضُر يَوْم الْأَحَد', say: 'lā astaṭīʿ an aḥḍur yawm al-aḥad', means: 'I cannot attend on Sunday' } },
      { speak: { text: 'سَأَبْحَث عَنْ يَوْم آخَر', say: 'sa-abḥath ʿan yawm ākhar · sa-AB-hath ʿAN yawm AA-khar', means: 'I will look for another day' } },
      { phrase: { text: 'إِذَا لَمْ تَسْتَطِع أَنْ تَحْضُر، سَنَجْتَمِع غَدًا', say: 'idhā lam tastaṭiʿ an taḥḍur, sa-najtamiʿ ghadan', means: 'If you cannot attend, we will meet tomorrow' } },
      {
        say: 'An email adds a subject line, so the reader knows the point before opening it. Here are the words for it.',
        board: {
          title: 'Email words',
          lines: [
            'الْمَوْضُوع   the subject',
            'اجْتِمَاع   a meeting',
            'مَوْعِد   an appointment',
            'الْمُحْتَرَم   respected (in a greeting)',
          ],
        },
      },
      { say: 'A formal greeting names the person: الْأُسْتَاذ أَحْمَد الْمُحْتَرَم, “respected Mr. Ahmad.” Ask a colleague what your office’s style is.' },
      {
        lab: {
          title: 'Fix the Sunday meeting',
          at: 0,
          intro: 'Come to the demonstration table. A client, Mr. Karim, has answered your message. Sort it out in a few moves.',
          steps: [
            { do: 'Read his reply', see: 'He writes: لِلْأَسَف، لَا أَسْتَطِيع أَنْ أَحْضُر يَوْم الْأَحَد. “Unfortunately I cannot attend on Sunday.”' },
            {
              do: 'Answer quickly',
              ask: 'What is your best answer?',
              replies: ['سَأَبْحَث عَنْ يَوْم آخَر، هَلْ يُنَاسِبُك يَوْم الْإِثْنَيْن؟', 'يَجِب أَنْ تَحْضُر يَوْم الْأَحَد', 'لَنْ نَجْتَمِع'],
              right: 0,
              why: 'It accepts his no, offers a new day and asks if it suits him. The second is an order, and the third gives up the meeting.',
            },
            { do: 'Read his next reply', see: 'He writes: تَمَام، يُنَاسِبُنِي يَوْم الْإِثْنَيْن. “Fine, Monday suits me.”' },
            {
              do: 'Confirm it in writing',
              ask: 'Which line goes into the calendar invitation?',
              replies: ['سَنَجْتَمِع يَوْم الْأَحَد', 'لَنْ نَجْتَمِع يَوْم الْإِثْنَيْن', 'سَنَجْتَمِع يَوْم الْإِثْنَيْن فِي الْمَكْتَب'],
              right: 2,
              why: 'It names the new day and the place. The first is the old day, and the second says you will not meet.',
            },
            { do: 'Send the invite', see: 'You send the invitation. Karim answers with one word: شُكْرًا. The meeting is set.' },
          ],
          record: 'Write a meeting request with all five parts: greeting, point, hour and place, question, close.',
          after: 'A clear request, a quick reply and a written confirmation: that is an office done well.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “We will meet on Sunday.”', accept: [...arabic('سنجتمع يوم الأحد'), ...roman('sa-najtamiʿ yawm al-aḥad')], hint: 'sa- + we meet + Sunday' } },
      { translate: { ask: 'Write in Arabic or romanization: “Does Monday suit you?”', accept: [...arabic('هل يناسبك يوم الإثنين'), ...roman('hal yunāsibuk yawm al-ithnayn')], hint: 'hal + it suits you + Monday' } },
      {
        listen: {
          text: 'سَنَجْتَمِع غَدًا فِي الْمَكْتَب',
          ask: 'Where and when will they meet?',
          replies: ['At the office, tomorrow', 'At home, tomorrow', 'At the office, next week'],
          right: 0,
          why: 'سَنَجْتَمِع is “we will meet,” غَدًا is “tomorrow,” and فِي الْمَكْتَب is “at the office.”',
        },
      },
      {
        check: {
          ask: 'In an email, what does الْمَوْضُوع mean?',
          replies: ['the sender', 'the subject', 'the signature'],
          right: 1,
          why: 'الْمَوْضُوع is the subject line. It tells the reader the point before they open the email.',
        },
      },
      {
        check: {
          ask: 'Which line asks “Does that suit you?”',
          replies: ['سَأُرْسِل لَك دَعْوَة', 'هَلْ تَحْضُر ذَلِك؟', 'هَلْ يُنَاسِبُك ذَلِك؟'],
          right: 2,
          why: 'يُنَاسِبُك is “it suits you.” The first promises an invitation, and the second is not a real question in Arabic.',
        },
      },
      {
        check: {
          ask: 'Friday is a day off in many Arab countries. What is the best habit?',
          replies: ['Check the client’s own working week before proposing a day', 'Always propose Friday', 'Never mention the weekend'],
          right: 0,
          why: 'Working weeks differ by country and company. A day that suits you may be a day off for your client, so check first.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what five parts make a good meeting request?',
          look: ['greeting', 'day', 'hour', 'place', 'question'],
          model: 'A greeting, the point with the day, the hour and the place, a question such as هَلْ يُنَاسِبُك ذَلِك؟, and a polite close. Then confirm with an invite.',
        },
      },
      { pause: PAUSE },
      { say: 'Next you work at a hotel desk, where you must say an honest no. Good work today.' },
    ],
    recap: [
      'A meeting request has a greeting, the point with a day, hour and place, a question and a close.',
      'Ask هَلْ يُنَاسِبُك ذَلِك؟ and, if the answer is no, offer one new day: سَأَبْحَث عَنْ يَوْم آخَر.',
      'The message proposes and the calendar invite confirms. Send both.',
      'Check the weekend, the time zone and privacy before you send.',
    ],
    words: [
      { term: 'اجْتِمَاع (ijtimāʿ)', means: 'a meeting', say: 'ij-ti-MAAʿ' },
      { term: 'نَجْتَمِع (najtamiʿ)', means: 'we meet', say: 'naj-TA-miʿ' },
      { term: 'مَوْعِد (mawʿid)', means: 'an appointment', say: 'MAW-ʿid' },
      { term: 'الْمَوْضُوع (al-mawḍūʿ)', means: 'the subject', say: 'al-maw-DOOʿ' },
      { term: 'دَعْوَة (daʿwa)', means: 'an invitation', say: 'DAʿ-wa' },
      { term: 'أُرْسِل (ursil)', means: 'I send', say: 'UR-sil' },
      { term: 'الْمُحْتَرَم (al-muḥtaram)', means: 'respected', say: 'al-muh-TA-ram' },
      { term: 'لِلْأَسَف (lil-asaf)', means: 'unfortunately', say: 'lil-A-saf' },
      { term: 'تَمَام (tamām)', means: 'fine, all right', say: 'ta-MAAM' },
      { term: 'آخَر (ākhar)', means: 'another', say: 'AA-khar' },
    ],
    homework: {
      deed: 'Write a meeting request in Arabic and make the calendar event',
      how: '1. Imagine a real meeting you could have, such as a study group or a call with a tutor. 2. Write the request in Arabic with all five parts, and a subject line with الْمَوْضُوع. 3. Write a second message that offers another day. 4. In your phone or Google Calendar, create the event with an Arabic title such as اجْتِمَاع, with day, hour and place. 5. If you have a tutor or friend, send them the first message. Keep a screenshot of the event and the page.',
      link: 'https://calendar.google.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'arab202-11',
    title: 'On the job: the hotel desk, requests and honest “nos”',
    minutes: 13,
    goals: [
      'Handle a guest’s request in four moves: listen, offer, say what you cannot, promise only what you will do',
      'Tell لَا نَسْتَطِيع (cannot now) from لَنْ نَسْتَطِيع (will not be able later)',
      'Protect a guest’s privacy and apologize with an action',
    ],
    steps: [
      {
        say: 'Today you work the front desk of a hotel. A guest asks for something, and you must decide what you can promise. First, the words of the desk.',
        board: {
          title: 'ARAB 202 · At the desk',
          lines: [
            'الْحَجْز   the reservation',
            'الْفَاتُورَة   the bill',
            'الْمِفْتَاح   the key',
            'الْمُدِير   the manager',
            'الْمُشْكِلَة   the problem',
          ],
        },
      },
      { say: 'Four moves handle most requests. Listen, offer what you can, say honestly what you cannot, and promise only what you will really do.' },
      {
        say: 'Here they are in order, with the Arabic tool for each one.',
        board: {
          title: 'Four moves',
          lines: [
            '1. Listen and repeat the request',
            '2. Offer what you can: يُمْكِن أَنْ …',
            '3. Say what you cannot: لَا نَسْتَطِيع',
            '4. Promise only what you will do: سَـ',
          ],
        },
      },
      { phrase: { text: 'هَلْ يُمْكِن أَنْ أَبْقَى فِي الْغُرْفَة بَعْد الظُّهْر؟', say: 'hal yumkin an abqā fī l-ghurfa baʿd aẓ-ẓuhr', means: 'May I stay in the room after noon?' } },
      { say: 'As the clerk, you often cannot decide. Say so, and say what you will do: سَأَسْأَل الْمُدِير. “I will ask” is true, so it is a promise you can keep.' },
      { phrase: { text: 'سَأَسْأَل الْمُدِير', say: 'sa-asʾal al-mudīr · sa-AS-ʾal al-mu-DEER', means: 'I will ask the manager' } },
      {
        say: 'Now the honest no. A kind no names the limit, then offers something real.',
        board: {
          title: 'The honest no',
          lines: [
            'لِلْأَسَف، لَا نَسْتَطِيع   Unfortunately we cannot',
            'لَكِن يُمْكِن أَنْ تَتْرُك الْحَقِيبَة هُنَا',
            '  but you can leave your bag here',
          ],
        },
      },
      { say: 'Notice the two “nots.” لَا نَسْتَطِيع is a cannot now. لَنْ نَسْتَطِيع أَنْ is a will not be able later. Use the first for today’s limit.' },
      { phrase: { text: 'لِلْأَسَف، لَا نَسْتَطِيع، لَكِن يُمْكِن أَنْ تَتْرُك الْحَقِيبَة هُنَا', say: 'lil-asaf, lā nastaṭīʿ, lākin yumkin an tatruk al-ḥaqība hunā', means: 'Unfortunately we cannot, but you can leave your bag here' } },
      { say: 'Never promise what the manager must decide. If you are not sure, “I will ask” is the honest sentence. A false yes costs the guest more than a kind no.' },
      {
        say: 'Privacy is part of every desk job, at a hotel, a bank or a clinic. This rule is standard in hotels.',
        board: {
          title: 'Privacy at the desk',
          lines: [
            'A guest’s room number is private',
            'Do not give it to a stranger',
            'Offer to take a message instead',
            'Ask the guest or the manager',
          ],
        },
      },
      { say: 'The people in front of you trust you with their details. Protecting them is not rudeness. It is the job done properly.' },
      { phrase: { text: 'هَلْ تُرِيد أَنْ تَدْفَع بِالْبِطَاقَة؟', say: 'hal turīd an tadfaʿ bi-l-biṭāqa · hal tu-REED an TAD-faʿ bi-l-bi-TAA-qa', means: 'Do you want to pay by card?' } },
      { say: 'The bill, الْفَاتُورَة, may bring questions. Read it with the guest slowly, and answer each one with what you will check, not with a guess.' },
      { speak: { text: 'سَنُخْبِرُك بَعْد قَلِيل', say: 'sa-nukhbiruk baʿd qalīl · sa-nukh-BI-ruk BAʿD qa-LEEL', means: 'We will let you know in a little while' } },
      { speak: { text: 'يَجِب أَنْ أَسْأَل الْمُدِير', say: 'yajib an asʾal al-mudīr · YA-jib an AS-ʾal al-mu-DEER', means: 'I must ask the manager' } },
      { speak: { text: 'أَنَا آسِف، سَأَحُلّ الْمُشْكِلَة', say: 'anā āsif, sa-aḥull al-mushkila · a-NAA AA-sif, sa-a-HULL al-mush-KI-la', means: 'I am sorry, I will solve the problem' } },
      { say: 'When something goes wrong, apologize and promise one action. Skip the excuses. Say it, then do it.' },
      {
        lab: {
          title: 'A late departure at the desk',
          at: 1,
          intro: 'Come to the coffee corner. Imagine it is a hotel lobby, and Umm Khalil is a guest who would like to stay late.',
          steps: [
            { do: 'Hear her request', see: 'She asks: هَلْ يُمْكِن أَنْ أَبْقَى فِي الْغُرْفَة بَعْد الظُّهْر؟ You are not sure the room is free.' },
            {
              do: 'Answer honestly',
              ask: 'You cannot decide this yourself. What do you say?',
              replies: ['نَعَم، يُمْكِن', 'سَأَسْأَل الْمُدِير، وَسَنُخْبِرُك بَعْد قَلِيل', 'لَا، لَنْ أَسْأَل'],
              right: 1,
              why: 'It promises only what you will do (ask) and when she will hear. A flat yes might be false, and refusing to ask is neither kind nor useful.',
            },
            { do: 'Hear the manager’s answer', see: 'The manager says the room is booked for the afternoon. You must tell Umm Khalil no.' },
            {
              do: 'Say a kind no',
              ask: 'Which reply is honest and still helpful?',
              replies: ['لِلْأَسَف، لَا نَسْتَطِيع، لَكِن يُمْكِن أَنْ تَتْرُك الْحَقِيبَة هُنَا', 'لَا', 'نَعَم، يُمْكِن'],
              right: 0,
              why: 'It says what you cannot do and offers something real: leaving the bag. A bare “no” offers nothing, and “yes” would be false.',
            },
          ],
          record: 'Write three desk answers: one promise with سَـ, one honest no, one offer with يُمْكِن أَنْ.',
          after: 'An honest no with an offer keeps a guest’s trust.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I will ask the manager.”', accept: [...arabic('سأسأل المدير'), ...roman('sa-asʾal al-mudīr')], hint: 'sa- + I ask + the manager' } },
      { translate: { ask: 'Write in Arabic or romanization: “We will not be able to wait.”', accept: [...arabic('لن نستطيع أن ننتظر'), ...roman('lan nastaṭīʿ an nantaẓir')], hint: 'lan + we can + an + we wait' } },
      {
        listen: {
          text: 'يُمْكِن أَنْ تَتْرُك الْحَقِيبَة هُنَا',
          ask: 'What can the guest do?',
          replies: ['Leave the bag here', 'Take the bag home', 'Pay by card'],
          right: 0,
          why: 'يُمْكِن أَنْ is “you can,” and تَتْرُك الْحَقِيبَة is “you leave the bag.”',
        },
      },
      {
        check: {
          ask: 'You are not sure the room can be kept. What is the honest reply?',
          replies: ['نَعَم، يُمْكِن', 'سَأَسْأَل الْمُدِير', 'لَا، لَنْ أَسْأَل'],
          right: 1,
          why: 'سَأَسْأَل is “I will ask,” a promise you can keep. A yes might be false, and the third refuses to help.',
        },
      },
      {
        check: {
          ask: 'Which means “Unfortunately we cannot”?',
          replies: ['نَحْنُ نُرِيد', 'لِلْأَسَف، لَنْ نَذْهَب', 'لِلْأَسَف، لَا نَسْتَطِيع'],
          right: 2,
          why: 'لِلْأَسَف is “unfortunately,” and لَا نَسْتَطِيع is “we cannot.” The first is “we want,” and the second is “we will not go.”',
        },
      },
      {
        check: {
          ask: 'A stranger asks you for a guest’s room number. What is best?',
          replies: ['Give it, since he sounds friendly', 'Do not give it; offer to take a message or ask the guest or manager', 'Write it on a note for him'],
          right: 1,
          why: 'A room number is private. Offering a message keeps the guest safe and still helps the stranger.',
        },
      },
      {
        note: {
          prompt: 'Write three things you could say to a guest: a promise with سَـ, a kind no, and an offer.',
          example: 'سَأَسْأَل الْمُدِير. لِلْأَسَف، لَا نَسْتَطِيع. يُمْكِن أَنْ تَتْرُك الْحَقِيبَة هُنَا.',
        },
      },
      { pause: PAUSE },
      { say: 'Next you compare two options and recommend one, as you would to a manager. Good work today.' },
    ],
    recap: [
      'Four moves: listen, offer with يُمْكِن أَنْ, say honestly what you cannot, and promise with سَـ only what you will do.',
      'لَا نَسْتَطِيع is a cannot now, and لَنْ نَسْتَطِيع أَنْ is a will not be able later.',
      'When unsure, “I will ask” is the honest sentence: سَأَسْأَل الْمُدِير.',
      'Keep a guest’s details private, and when you are wrong, apologize and promise one action.',
    ],
    words: [
      { term: 'الْحَجْز (al-ḥajz)', means: 'the reservation', say: 'al-HAJZ' },
      { term: 'الْفَاتُورَة (al-fātūra)', means: 'the bill', say: 'al-faa-TOO-ra' },
      { term: 'الْمِفْتَاح (al-miftāḥ)', means: 'the key', say: 'al-mif-TAAH' },
      { term: 'الْمُدِير (al-mudīr)', means: 'the manager', say: 'al-mu-DEER' },
      { term: 'الْمُشْكِلَة (al-mushkila)', means: 'the problem', say: 'al-mush-KI-la' },
      { term: 'الْغُرْفَة (al-ghurfa)', means: 'the room', say: 'al-GHUR-fa' },
      { term: 'أَبْقَى (abqā)', means: 'I stay', say: 'AB-qaa' },
      { term: 'الْحَقِيبَة (al-ḥaqība)', means: 'the bag', say: 'al-ha-QEE-ba' },
      { term: 'تَدْفَع (tadfaʿ)', means: 'you pay', say: 'TAD-faʿ' },
      { term: 'الْبِطَاقَة (al-biṭāqa)', means: 'the card', say: 'al-bi-TAA-qa' },
      { term: 'آسِف (āsif)', means: 'sorry (a man)', say: 'AA-sif' },
    ],
    homework: {
      deed: 'Write and say three desk answers in Arabic',
      how: '1. Choose a desk you know: a hotel, a café, a school office or a shop. 2. Write a guest’s request in Arabic (use هَلْ يُمْكِن أَنْ …). 3. Write your three replies: one promise with سَـ that you could really keep, one honest no with لَا نَسْتَطِيع, and one offer with يُمْكِن أَنْ. 4. Add one apology with an action: أَنَا آسِف، سَأَ… 5. Record yourself saying the whole exchange once. Keep the page and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'arab202-12',
    title: 'On the job: two options and a recommendation',
    minutes: 13,
    goals: [
      'Compare two options in a small table and say it with أَرْخَص, أَقْرَب and مِنْ',
      'Keep facts apart from opinions, and give a reason with لِأَنَّهَا or لِأَنَّهُ',
      'Write a short report with a summary, the numbers and a recommendation',
    ],
    steps: [
      {
        say: 'Your manager asks: which hall for the team dinner? You must compare two options, give an opinion and recommend one. Start with a table.',
        board: {
          title: 'ARAB 202 · The comparison table',
          lines: [
            'الْخِيَار   السِّعْر   الْمَسَافَة',
            'الْقَاعَة الْأُولَى   أَرْخَص   أَبْعَد',
            'الْقَاعَة الثَّانِيَة   أَغْلَى   أَقْرَب',
          ],
        },
      },
      { say: 'In real work this is a spreadsheet, Excel or Google Sheets: one row an option, one column a fact. Words like أَرْخَص are read off the numbers.' },
      { phrase: { text: 'الْقَاعَة الْأُولَى أَرْخَص مِنَ الثَّانِيَة', say: 'al-qāʿa al-ūlā arkhaṣ mina th-thāniya', means: 'The first hall is cheaper than the second' } },
      { say: 'Facts and opinions are different, and a good report keeps them apart. A fact comes from the table. An opinion starts with فِي رَأْيِي, plus a reason.' },
      {
        say: 'Sort these four lines in your head. Two come from the table, one is an opinion, and one is its reason.',
        board: {
          title: 'Fact or opinion?',
          lines: [
            'الْأُولَى أَرْخَص   a fact: check the price',
            'الثَّانِيَة أَقْرَب   a fact: check the map',
            'فِي رَأْيِي، الثَّانِيَة أَفْضَل   an opinion',
            'لِأَنَّهَا أَقْرَب   its reason',
          ],
        },
      },
      { phrase: { text: 'لَكِن الثَّانِيَة أَقْرَب', say: 'lākin ath-thāniya aqrab · LAA-kin ath-THAA-ni-ya AQ-rab', means: 'But the second is closer' } },
      { phrase: { text: 'فِي رَأْيِي، الثَّانِيَة أَفْضَل، لِأَنَّهَا أَقْرَب', say: 'fī raʾyī, ath-thāniya afḍal, li-annahā aqrab', means: 'In my opinion the second is better, because it is closer' } },
      { say: 'لِأَنَّهَا is “because she or it,” for a feminine thing. الْقَاعَة is feminine, so the ending is ـهَا. For a masculine thing it would be لِأَنَّهُ.' },
      {
        say: 'A short report has three parts, and your manager can read all three in a minute.',
        board: {
          title: 'A short report in three parts',
          lines: [
            'الْخُلَاصَة   the summary: one sentence',
            'الْأَرْقَام   the numbers: the table',
            'التَّوْصِيَة   the recommendation',
            'Real numbers only, with their source',
          ],
        },
      },
      { say: 'The recommendation uses two small words you practiced: أَظُنّ أَنَّنَا يَجِب أَنْ نَخْتَار … has أَنَّ with an ending, then يَجِب أَنْ with a verb.' },
      { phrase: { text: 'أَظُنّ أَنَّنَا يَجِب أَنْ نَخْتَار الثَّانِيَة', say: 'aẓunn annanā yajib an nakhtār ath-thāniya', means: 'I think we should choose the second' } },
      { say: 'Standards: use real numbers, name their source, and say what you do not know. A guessed price must be written as a guess.' },
      {
        say: 'Show the other side fairly. That lets your manager decide with different priorities, and it keeps you honest.',
        board: {
          title: 'Both sides',
          lines: [
            'إِذَا كَانَ السِّعْر هُوَ الْأَهَمّ، سَنَخْتَار الْأُولَى',
            '  If price matters most, we will choose the first.',
            'إِذَا كَانَ الْوَقْت هُوَ الْأَهَمّ، سَنَخْتَار الثَّانِيَة',
            '  If time matters most, we will choose the second.',
          ],
        },
      },
      { speak: { text: 'إِذَا كَانَ السِّعْر هُوَ الْأَهَمّ، سَنَخْتَار الْأُولَى', say: 'idhā kāna s-siʿr huwa l-ahamm, sa-nakhtār al-ūlā', means: 'If price matters most, we will choose the first' } },
      { say: 'Do not hide a number that hurts your own favorite. If the option you like is dearer, say so. Your manager trusts a report that shows both sides.' },
      { speak: { text: 'أَنَا مُوَافِق، لِأَنَّ الْمَسَافَة قَصِيرَة', say: 'anā muwāfiq, li-anna l-masāfa qaṣīra', means: 'I agree, because the distance is short' } },
      { speak: { text: 'سَأُرْسِل لَك التَّقْرِير غَدًا', say: 'sa-ursil laka t-taqrīr ghadan · sa-UR-sil LA-ka t-taq-REER GHA-dan', means: 'I will send you the report tomorrow' } },
      { say: 'End with a date. A report with a day on it is a report that arrives, and your manager can plan around it.' },
      {
        lab: {
          title: 'Choose between two halls',
          at: 0,
          intro: 'Come to the demonstration table. Two halls are listed on the board. Read the numbers, then write the manager’s report.',
          steps: [
            { do: 'Read the table', see: 'The first hall costs 100 and is twenty minutes away. The second costs 150 and is five minutes away.' },
            {
              do: 'Say the price fact',
              ask: 'Which sentence is true?',
              replies: ['الْأُولَى أَرْخَص مِنَ الثَّانِيَة', 'الثَّانِيَة أَرْخَص مِنَ الْأُولَى', 'الْأُولَى أَقْرَب مِنَ الثَّانِيَة'],
              right: 0,
              why: '100 is less than 150, so the first is cheaper. The second reverses it, and the third is false because the first is the farther one.',
            },
            {
              do: 'Find the opinion',
              ask: 'Which sentence is an OPINION, not a fact?',
              replies: ['الثَّانِيَة أَقْرَب', 'الْأُولَى أَرْخَص', 'فِي رَأْيِي، الثَّانِيَة أَفْضَل'],
              right: 2,
              why: 'فِي رَأْيِي marks a view, and “better” cannot be read off the table. The other two can be checked in it.',
            },
            {
              do: 'Write the recommendation',
              ask: 'The manager cares most about time. Which line fits?',
              replies: ['إِذَا كَانَ الْوَقْت هُوَ الْأَهَمّ، سَنَخْتَار الثَّانِيَة', 'إِذَا كَانَ الْوَقْت هُوَ الْأَهَمّ، سَنَخْتَار الْأُولَى', 'لَنْ نَخْتَار'],
              right: 0,
              why: 'The second hall is five minutes away, so it wins on time. The second line picks the farther one, and the third decides nothing.',
            },
            { do: 'Hand it in', see: 'The manager reads your three parts in a minute and says: شُكْرًا، تَقْرِير وَاضِح. “Thank you, a clear report.”' },
          ],
          record: 'Write your own three-part report on two real options: summary, numbers, recommendation.',
          after: 'Facts, an opinion kept apart, and a clear choice: that is a report people trust.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “The second hall is closer.”', accept: [...arabic('القاعة الثانية أقرب'), ...roman('al-qāʿa ath-thāniya aqrab')], hint: 'the hall the second + closer' } },
      { translate: { ask: 'Write in Arabic or romanization: “I think we must choose the first.”', accept: [...arabic('أظن أننا يجب أن نختار الأولى'), ...roman('aẓunn annanā yajib an nakhtār al-ūlā')], hint: 'azunn annana + yajib an + we choose + the first' } },
      {
        listen: {
          text: 'الْأُولَى أَرْخَص، لَكِن الثَّانِيَة أَقْرَب',
          ask: 'What is the difference between the two?',
          replies: ['The first is cheaper; the second is closer', 'The first is closer; the second is cheaper', 'Both are cheap'],
          right: 0,
          why: 'أَرْخَص is “cheaper,” said of the first, and أَقْرَب is “closer,” said of the second.',
        },
      },
      {
        check: {
          ask: 'Which sentence is a FACT you can check in the table?',
          replies: ['الْأُولَى أَرْخَص مِنَ الثَّانِيَة', 'فِي رَأْيِي، الْأُولَى أَفْضَل', 'أَظُنّ أَنَّنَا يَجِب أَنْ نَخْتَار الْأُولَى'],
          right: 0,
          why: 'A price comparison can be checked against numbers. The other two carry your view (فِي رَأْيِي, أَظُنّ).',
        },
      },
      {
        check: {
          ask: 'Which fits for الْقَاعَة (a feminine thing)? “… أَقْرَب”',
          replies: ['لِأَنَّنِي', 'لِأَنَّهُ', 'لِأَنَّهَا'],
          right: 2,
          why: 'ـهَا is the ending for a feminine “she or it.” لِأَنَّهُ is masculine, and لِأَنَّنِي is “because I.”',
        },
      },
      {
        check: {
          ask: 'What belongs in a report to your manager?',
          replies: ['A guessed price, written as if sure', 'The real numbers and where they came from', 'Only your opinion'],
          right: 1,
          why: 'A report is trusted for its real numbers and their source. A guess must be called a guess, and an opinion alone gives no evidence.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you keep a fact apart from an opinion in Arabic?',
          look: ['fact', 'opinion', 'reason'],
          model: 'A fact can be checked in the table, such as الْأُولَى أَرْخَص. An opinion starts with فِي رَأْيِي or أَظُنّ and gives a reason with لِأَنَّ.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends unit 3. Next comes your project: a talk in Arabic that is yours to keep. Good work today.' },
    ],
    recap: [
      'Put two options in a small table and say it: الْأُولَى أَرْخَص مِنَ الثَّانِيَة, لَكِن الثَّانِيَة أَقْرَب.',
      'A fact can be checked in the table. An opinion starts with فِي رَأْيِي and gives a reason with لِأَنَّهَا or لِأَنَّهُ.',
      'A short report has الْخُلَاصَة, الْأَرْقَام and التَّوْصِيَة: summary, numbers, recommendation.',
      'Use real numbers, name the source, show the other side with إِذَا, and end with a date.',
    ],
    words: [
      { term: 'الْقَاعَة (al-qāʿa)', means: 'the hall', say: 'al-QAA-ʿa' },
      { term: 'الْخِيَار (al-khiyār)', means: 'the option, the choice', say: 'al-khi-YAAR' },
      { term: 'أَبْعَد (abʿad)', means: 'farther', say: 'AB-ʿad' },
      { term: 'الْمَسَافَة (al-masāfa)', means: 'the distance', say: 'al-ma-SAA-fa' },
      { term: 'الْخُلَاصَة (al-khulāṣa)', means: 'the summary', say: 'al-khu-LAA-Sa' },
      { term: 'الْأَرْقَام (al-arqām)', means: 'the numbers', say: 'al-ar-QAAM' },
      { term: 'التَّوْصِيَة (at-tawṣiya)', means: 'the recommendation', say: 'at-taw-SEE-ya' },
      { term: 'نَخْتَار (nakhtār)', means: 'we choose', say: 'nakh-TAAR' },
      { term: 'التَّقْرِير (at-taqrīr)', means: 'the report', say: 'at-taq-REER' },
      { term: 'الْأَهَمّ (al-ahamm)', means: 'the most important', say: 'al-A-hamm' },
    ],
    homework: {
      deed: 'Compare two real options in a table and write a short Arabic report',
      how: '1. Pick two real options in your life: two study spots, two phone plans, two ways to get to class. 2. In Google Sheets, Excel or on paper, make a table with the options as rows and price, distance or time as columns, using real numbers you looked up. 3. Write a three-part report in Arabic: الْخُلَاصَة (one sentence), الْأَرْقَام (the table), التَّوْصِيَة (with أَظُنّ أَنَّنَا يَجِب أَنْ …). 4. Add one sentence with فِي رَأْيِي and a reason, and one with إِذَا. 5. Keep the table and the page.',
      link: 'https://www.google.com/sheets/about/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'arab202-13',
    title: 'Project: plan your two-minute talk in Arabic',
    minutes: 13,
    goals: [
      'Choose a topic and a real listener for a two-minute talk in Arabic',
      'Lay the talk out in four blocks: plans, wants and musts, an opinion, and a comparison or “if”',
      'Make a plan sheet with a bank of twelve words you are sure of',
    ],
    steps: [
      {
        say: 'Unit 4 is your project. For four lessons you build one thing and keep it: a two-minute talk in Arabic about your plans and opinions. First, the plan.',
        board: {
          title: 'ARAB 202 · Your project: “My Plans Talk”',
          lines: [
            'Lesson 13   plan it',
            'Lesson 14   write the script',
            'Lesson 15   check, record, improve',
            'Lesson 16   finish it and show it',
          ],
        },
      },
      { say: 'It is yours: your life, your plans, your words. You will record it on your phone and keep the script and the recording as proof of what you can do.' },
      {
        say: 'First, choose a topic you really care about. A topic you care about is easier to talk about, and easier to remember.',
        board: {
          title: 'Choose your topic',
          lines: [
            'My next year   خُطَّتِي لِلسَّنَة الْقَادِمَة',
            'A trip I want to take',
            'How I will learn a skill',
            'A place I would like to live, and why',
          ],
        },
      },
      { phrase: { text: 'سَأَتَكَلَّم عَنْ خُطَّتِي لِلسَّنَة الْقَادِمَة', say: 'sa-atakallam ʿan khuṭṭatī li-s-sana l-qādima', means: 'I will talk about my plan for the coming year' } },
      { say: 'Pick a listener too: a teacher, a language partner, an Arabic-speaking friend. A real listener makes you clearer, and it makes the project real.' },
      {
        say: 'Now the shape. Every talk has four blocks, and each block uses a tool you already have.',
        board: {
          title: 'The four blocks',
          lines: [
            'Block 1: plans   سَـ and لَنْ',
            'Block 2: wants and musts   أُرِيد أَنْ · يَجِب أَنْ',
            'Block 3: an opinion   فِي رَأْيِي … لِأَنَّ …',
            'Block 4: compare or “if”   أَرْخَص مِنْ · إِذَا',
          ],
        },
      },
      { say: 'Three or four short sentences a block make twelve to sixteen. Spoken slowly, that is about two minutes. Short is good, if you can say each one.' },
      { phrase: { text: 'فِي الْبِدَايَة، سَأَدْرُس الْعَرَبِيَّة كُلّ يَوْم', say: 'fī l-bidāya, sa-adrus al-ʿarabiyya kull yawm', means: 'At the start, I will study Arabic every day' } },
      {
        say: 'Four linking words carry a listener from one block to the next. They are easy, and they make a list of sentences sound like a talk.',
        board: {
          title: 'Four linking words',
          lines: [
            'فِي الْبِدَايَة   at the start',
            'ثُمَّ   then',
            'لَكِن   but',
            'فِي النِّهَايَة   in the end',
          ],
        },
      },
      { phrase: { text: 'ثُمَّ أُرِيد أَنْ أُسَافِر', say: 'thumma urīd an usāfir · THUM-ma u-REED an u-SAA-fir', means: 'Then I want to travel' } },
      { say: 'Next, a word bank: twelve words you will need, ten from ARAB 101 to 202 and at most two new. A small, sure bank beats a big, shaky one.' },
      {
        say: 'Put it all on one page. This plan sheet is the document of the project, and the next lessons build on it.',
        board: {
          title: 'The plan sheet',
          lines: [
            'Topic, and who will listen',
            'Four blocks, one idea each',
            'A word bank of twelve',
            'One sentence you are proud of',
          ],
        },
      },
      { say: 'Plan the order, too. Begin with a greeting and your topic, run the four blocks, and end with thanks. A talk that ends on purpose sounds finished.' },
      { phrase: { text: 'السَّلَام عَلَيْكُم، سَأَبْدَأ الْآن', say: 'as-salāmu ʿalaykum, sa-abdaʾ al-ān', means: 'Peace be upon you, I will begin now' } },
      { say: 'Online dictionaries such as Almaany and Wiktionary give meanings and examples. Use them to check a word, and then check your sentence again.' },
      { speak: { text: 'فِي النِّهَايَة، شُكْرًا عَلَى الِاسْتِمَاع', say: 'fī n-nihāya, shukran ʿalā l-istimāʿ', means: 'In the end, thank you for listening' } },
      { speak: { text: 'لَكِن لَنْ أَتَعَلَّم بِسُرْعَة', say: 'lākin lan ataʿallam bi-surʿa · LAA-kin lan a-ta-ʿAL-lam bi-SUR-ʿa', means: 'But I will not learn fast' } },
      { speak: { text: 'يَجِب أَنْ أَدْرُس كُلّ يَوْم', say: 'yajib an adrus kull yawm · YA-jib an ADR-us kull YAWM', means: 'I must study every day' } },
      {
        lab: {
          title: 'Sort the cards into blocks',
          at: 0,
          intro: 'Come to the demonstration table. Sentence cards lie in a heap. Sort them into the four blocks, as you will your own.',
          steps: [
            { do: 'Look at the heap', see: 'The cards read: a plan to study, a view about the sea, a “must study,” a comparison of a city and a village, and a “will not work.”' },
            {
              do: 'Pick the opinion card',
              ask: 'Which card belongs in Block 3, the opinion?',
              replies: ['سَأَدْرُس كُلّ يَوْم', 'الْمَدِينَة أَكْبَر مِنَ الْقَرْيَة', 'فِي رَأْيِي، الْبَحْر جَمِيل، لِأَنَّهُ كَبِير'],
              right: 2,
              why: 'فِي رَأْيِي starts a view and لِأَنَّ gives its reason. The first is a plan, and the second is a comparison.',
            },
            {
              do: 'Pick the comparison card',
              ask: 'Which card belongs in Block 4?',
              replies: ['يَجِب أَنْ أَدْرُس', 'الْمَدِينَة أَكْبَر مِنَ الْقَرْيَة', 'لَنْ أَعْمَل غَدًا'],
              right: 1,
              why: 'أَكْبَر مِنَ compares two things, which is Block 4. The first is a must, and the third is a plan with لَنْ.',
            },
            {
              do: 'Pick the must card',
              ask: 'Which card belongs in Block 2, wants and musts?',
              replies: ['سَأَدْرُس كُلّ يَوْم', 'لَنْ أَدْرُس', 'يَجِب أَنْ أَدْرُس كُلّ يَوْم'],
              right: 2,
              why: 'يَجِب أَنْ is “must,” a Block 2 tool. The first and second are plans with سَـ and لَنْ, which are Block 1.',
            },
            { do: 'Sort the last card', see: 'The “will not work” card goes to Block 1, beside the plans. Four blocks, five cards, each in its place.' },
          ],
          record: 'Write your topic, your listener, and one line of idea for each of the four blocks. English is fine.',
          after: 'You have an outline. The script now is only filling it in.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I will talk about my plan.”', accept: [...arabic('سأتكلم عن خطتي'), ...roman('sa-atakallam ʿan khuṭṭatī')], hint: 'sa- + I speak + about + my plan' } },
      { translate: { ask: 'Write in Arabic or romanization: “At the start, I will study every day.”', accept: [...arabic('في البداية سأدرس كل يوم'), ...roman('fī l-bidāya sa-adrus kull yawm')], hint: 'fi l-bidaya + sa- + I study + every day' } },
      {
        listen: {
          text: 'فِي الْبِدَايَة، سَأَدْرُس كُلّ يَوْم',
          ask: 'What does she plan?',
          replies: ['To study every day', 'To travel every day', 'To work at the start'],
          right: 0,
          why: 'سَأَدْرُس is “I will study,” and كُلّ يَوْم is “every day.” فِي الْبِدَايَة only says when it starts.',
        },
      },
      {
        check: {
          ask: 'Which block holds “I will not work on Friday”?',
          replies: ['Block 3, an opinion', 'Block 4, a comparison', 'Block 1, plans'],
          right: 2,
          why: 'لَنْ plus a verb is a plan, so it belongs in Block 1. Block 3 is for فِي رَأْيِي, and Block 4 for comparing or إِذَا.',
        },
      },
      {
        check: {
          ask: 'Which linking word means “in the end”?',
          replies: ['فِي النِّهَايَة', 'فِي الْبِدَايَة', 'ثُمَّ'],
          right: 0,
          why: 'فِي النِّهَايَة is “in the end.” فِي الْبِدَايَة is “at the start,” and ثُمَّ is “then.”',
        },
      },
      {
        check: {
          ask: 'About how many short sentences make a slow two-minute talk?',
          replies: ['Two or three', 'Twelve to sixteen', 'Fifty'],
          right: 1,
          why: 'Spoken slowly, twelve to sixteen short sentences take about two minutes. Fifty would run far too long, and three would be only a few seconds.',
        },
      },
      {
        note: {
          prompt: 'Write your topic, your listener, and one idea for each of the four blocks (English is fine).',
          example: 'Topic: my next year. Listener: my tutor. Plans: study daily. Must: save time. Opinion: Arabic is useful. Compare: city and village.',
        },
      },
      { pause: PAUSE },
      { say: 'Next you write the script itself, one sentence at a time. Good work today.' },
    ],
    recap: [
      'Choose a topic you care about and a real listener, such as a teacher or language partner.',
      'Four blocks: plans (سَـ, لَنْ), wants and musts (أُرِيد أَنْ, يَجِب أَنْ), an opinion (فِي رَأْيِي … لِأَنَّ), and a comparison or إِذَا.',
      'Twelve to sixteen short sentences make about two minutes. Link them with فِي الْبِدَايَة, ثُمَّ, لَكِن and فِي النِّهَايَة.',
      'The plan sheet holds your topic, listener, four blocks and a bank of twelve words you are sure of.',
    ],
    words: [
      { term: 'خُطَّة (khuṭṭa)', means: 'a plan', say: 'KHUT-ta' },
      { term: 'السَّنَة (as-sana)', means: 'the year', say: 'as-SA-na' },
      { term: 'الْقَادِمَة (al-qādima)', means: 'the coming (f.)', say: 'al-QAA-di-ma' },
      { term: 'كُلّ (kull)', means: 'every, all', say: 'KULL' },
      { term: 'فِي الْبِدَايَة (fī l-bidāya)', means: 'at the start', say: 'fee l-bi-DAA-ya' },
      { term: 'فِي النِّهَايَة (fī n-nihāya)', means: 'in the end', say: 'fee n-ni-HAA-ya' },
      { term: 'ثُمَّ (thumma)', means: 'then', say: 'THUM-ma' },
      { term: 'أَتَكَلَّم عَنْ (atakallam ʿan)', means: 'I talk about', say: 'a-ta-KAL-lam ʿAN' },
      { term: 'الِاسْتِمَاع (al-istimāʿ)', means: 'listening', say: 'al-is-ti-MAAʿ' },
      { term: 'بِسُرْعَة (bi-surʿa)', means: 'quickly', say: 'bi-SUR-ʿa' },
    ],
    homework: {
      deed: 'Fill in the plan sheet for your two-minute Arabic talk',
      how: '1. Choose your topic and write it at the top of a page, with the name of a real listener (a tutor, teacher, language partner or friend). 2. Draw four boxes: plans, wants and musts, an opinion with a reason, a comparison or an “if.” 3. In each box write one idea and the Arabic pattern you will use. 4. Write a bank of twelve Arabic words you are sure of; use a dictionary to check any new ones. 5. Underline one sentence you are proud of. Keep the page or a photo of it.',
      link: 'https://www.almaany.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'arab202-14',
    title: 'Project: write the script, one sentence at a time',
    minutes: 13,
    goals: [
      'Turn your plan sheet into twelve to sixteen short, checked sentences',
      'Set up an Arabic keyboard and a right-to-left document',
      'Use a dictionary or translator as a hint, never as the author',
    ],
    steps: [
      {
        say: 'Today you turn the plan sheet into a script of twelve to sixteen sentences. Write each so that you can say it without stopping.',
        board: {
          title: 'ARAB 202 · Script rules',
          lines: [
            '1. One idea, one short sentence',
            '2. Only words you know or have checked',
            '3. Ask: who, when, will or will not?',
            '4. Say each sentence aloud as you write',
            '5. Keep a copy of every version',
          ],
        },
      },
      { say: 'Set up your tools first: add the Arabic keyboard on your phone or computer, and set your document to right-to-left. Both are in your settings.' },
      {
        say: 'Here is a sample opening. Notice how little it asks: a greeting, a topic, a plan and a must.',
        board: {
          title: 'A sample opening',
          lines: [
            'السَّلَام عَلَيْكُم، اِسْمِي كَرِيم',
            'سَأَتَكَلَّم عَنْ خُطَّتِي لِلسَّنَة الْقَادِمَة',
            'فِي الْبِدَايَة، سَأَدْرُس كُلّ يَوْم',
            'يَجِب أَنْ أَدْرُس بِجِدّ',
          ],
        },
      },
      { phrase: { text: 'السَّلَام عَلَيْكُم، اِسْمِي كَرِيم', say: 'as-salāmu ʿalaykum, ismī karīm · as-sa-LAA-mu ʿa-lay-KUM, is-MEE ka-REEM', means: 'Peace be upon you, my name is Karim' } },
      { say: 'Swap in your own name and facts. Never claim a plan that is not yours, and do not invent facts about yourself. True sentences are easier to say.' },
      {
        say: 'Here is a sample middle, built from the four blocks. It is about a trip, but yours may be about anything.',
        board: {
          title: 'A sample middle',
          lines: [
            'ثُمَّ أُرِيد أَنْ أُسَافِر إِلَى مَدِينَة جَدِيدَة',
            'لَنْ أُسَافِر هَذَا الْأُسْبُوع',
            'فِي رَأْيِي، الْقِطَار أَفْضَل، لِأَنَّهُ سَرِيع',
            'الْقِطَار أَرْخَص مِنَ السَّيَّارَة',
            'إِذَا كَانَ السِّعْر مُنَاسِبًا، سَأُسَافِر',
          ],
        },
      },
      { phrase: { text: 'فِي رَأْيِي، الْقِطَار أَفْضَل، لِأَنَّهُ سَرِيع', say: 'fī raʾyī, al-qiṭār afḍal, li-annahu sarīʿ', means: 'In my opinion the train is better, because it is fast' } },
      { say: 'Count the tools in those five lines: a want, a will not, an opinion with a reason, a comparison and an if. That is ARAB 202 in a handful of lines.' },
      { phrase: { text: 'ثُمَّ أُرِيد أَنْ أُسَافِر إِلَى مَدِينَة جَدِيدَة', say: 'thumma urīd an usāfir ilā madīna jadīda', means: 'Then I want to travel to a new city' } },
      { phrase: { text: 'يَجِب أَنْ أَدْرُس بِجِدّ', say: 'yajib an adrus bi-jidd · YA-jib an ADR-us bi-JIDD', means: 'I must study hard' } },
      { say: 'You may add short vowels to the hard words as you write. They help you read aloud correctly. Many learners mark only the verbs, and that is enough.' },
      {
        say: 'Help is allowed, if it is honest. Use these in this order, and keep the last as a last resort.',
        board: {
          title: 'Getting help, honestly',
          lines: [
            'A teacher or tutor: best',
            'An Arabic-speaking friend or partner',
            'A dictionary: Almaany, Wiktionary',
            'A translator app: a hint, never the answer',
          ],
        },
      },
      { say: 'A translator can give a sentence that sounds right and is wrong, especially with أَنْ and أَنَّ. Take a word, then rebuild the sentence yourself.' },
      { say: 'Keep your sentences about things you really do. If you must invent a detail, say so to your listener. A true script is the easiest to remember.' },
      { speak: { text: 'لَنْ أُسَافِر هَذَا الْأُسْبُوع', say: 'lan usāfir hādhā l-usbūʿ · lan u-SAA-fir HAA-dhaa l-us-BOOʿ', means: 'I will not travel this week' } },
      { speak: { text: 'الْقِطَار أَرْخَص مِنَ السَّيَّارَة', say: 'al-qiṭār arkhaṣ mina s-sayyāra · al-qi-TAAR AR-khaS MI-na s-say-YAA-ra', means: 'The train is cheaper than the car' } },
      { speak: { text: 'إِذَا كَانَ السِّعْر مُنَاسِبًا، سَأُسَافِر', say: 'idhā kāna s-siʿr munāsiban, sa-usāfir', means: 'If the price is suitable, I will travel' } },
      { say: 'Write one version, then leave it for an hour. Fresh eyes find slips you cannot see now. In the next lesson you check it properly.' },
      { translate: { ask: 'Write in Arabic or romanization: “The train is cheaper than the car.”', accept: [...arabic('القطار أرخص من السيارة'), ...roman('al-qiṭār arkhaṣ {min al-|mina s-}sayyāra')], hint: 'the train + cheaper + min + the car' } },
      { translate: { ask: 'Write in Arabic or romanization: “I will not travel this week.”', accept: [...arabic('لن أسافر هذا الأسبوع'), ...roman('lan usāfir hādhā l-usbūʿ')], hint: 'lan + I travel + this week' } },
      {
        listen: {
          text: 'فِي رَأْيِي، الْقِطَار أَفْضَل، لِأَنَّهُ سَرِيع',
          ask: 'Why does he say the train is better?',
          replies: ['Because it is cheap', 'Because it is fast', 'Because it is near'],
          right: 1,
          why: 'لِأَنَّهُ سَرِيع is “because it is fast.” The reason always follows لِأَنَّ.',
        },
      },
      {
        check: {
          ask: 'Which says “I will not travel this week”?',
          replies: ['سَأُسَافِر هَذَا الْأُسْبُوع', 'أُسَافِر هَذَا الْأُسْبُوع', 'لَنْ أُسَافِر هَذَا الْأُسْبُوع'],
          right: 2,
          why: 'لَنْ is the future “not.” The first says “I will travel,” and the second is the plain present.',
        },
      },
      {
        check: {
          ask: 'Which sentence gives an opinion WITH a reason?',
          replies: ['فِي رَأْيِي، الْقِطَار أَفْضَل، لِأَنَّهُ سَرِيع', 'فِي رَأْيِي، الْقِطَار أَفْضَل', 'الْقِطَار سَرِيع'],
          right: 0,
          why: 'The reason comes after لِأَنَّهُ. The second is only a view, and the third is a plain statement.',
        },
      },
      {
        check: {
          ask: 'A translator app gives you a sentence. What is the safest use of it?',
          replies: ['Paste it in as it is', 'Check each word and rebuild the sentence with patterns you know', 'Ignore every translation'],
          right: 1,
          why: 'A translator can sound right and be wrong. Use it for words, and make the sentence yourself so you can check it and say it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should you check a translator’s sentence before you use it?',
          look: ['wrong', 'check', 'patterns'],
          model: 'A translator can give a sentence that sounds right and is wrong, especially for the future, أَنْ and أَنَّ. Use it for a word, then rebuild the sentence with the patterns you know.',
        },
      },
      { pause: PAUSE },
      { say: 'Next you check your script, record it and improve it. Good work today.' },
    ],
    recap: [
      'Write twelve to sixteen short sentences, each one you can say without stopping.',
      'A good script uses all four blocks: a plan, a must, an opinion with a reason, and a comparison or إِذَا.',
      'Set up an Arabic keyboard and a right-to-left document, and add vowels to hard words if it helps.',
      'A dictionary or translator gives hints. You build and check the sentence yourself, and you keep every version.',
    ],
    words: [
      { term: 'النَّصّ (an-naṣṣ)', means: 'the text, the script', say: 'an-NASS' },
      { term: 'مُسَوَّدَة (musawwada)', means: 'a draft', say: 'mu-saw-WA-da' },
      { term: 'اِسْمِي (ismī)', means: 'my name', say: 'is-MEE' },
      { term: 'جَدِيد (jadīd)', means: 'new', say: 'ja-DEED' },
      { term: 'الْقِطَار (al-qiṭār)', means: 'the train', say: 'al-qi-TAAR' },
      { term: 'السَّيَّارَة (as-sayyāra)', means: 'the car', say: 'as-say-YAA-ra' },
      { term: 'أُسَافِر (usāfir)', means: 'I travel', say: 'u-SAA-fir' },
      { term: 'هَذَا الْأُسْبُوع (hādhā l-usbūʿ)', means: 'this week', say: 'HAA-dhaa l-us-BOOʿ' },
      { term: 'أَكْتُب (aktub)', means: 'I write', say: 'AK-tub' },
    ],
    homework: {
      deed: 'Write your two-minute Arabic script, twelve to sixteen sentences',
      how: '1. Turn on the Arabic keyboard and set a document to right-to-left. 2. Using your plan sheet, write twelve to sixteen short sentences: about four for each block, with فِي الْبِدَايَة, ثُمَّ, لَكِن and فِي النِّهَايَة to link them. 3. Look up only the words you must, and rebuild any sentence a translator suggested. 4. Say each sentence aloud once as you finish it, and fix any you stumble on. 5. Save the file with the date in its name, and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'arab202-15',
    title: 'Project: check it, record it, and improve it',
    minutes: 13,
    goals: [
      'Check a script against a five-point list and fix the commonest slips',
      'Record it, listen back, and record a second, better take',
      'Ask a real person for specific feedback, and thank them in Arabic',
    ],
    steps: [
      {
        say: 'Today you check, record and improve. Start with the checklist. It is the same five checks from all of unit 2, in one place.',
        board: {
          title: 'ARAB 202 · The checklist',
          lines: [
            '1. Future: سَـ or لَنْ, never both',
            '2. أَنْ + a verb · أَنَّ + a noun or an ending',
            '3. Comparison: the أَفْعَل word + مِنْ',
            '4. Opinion: a reason after لِأَنَّ',
            '5. The second verb matches who does it',
          ],
        },
      },
      { say: 'Check your script line by line with that list. Mark each slip in a color and fix it. One pass catches most, and a second catches the rest.' },
      { say: 'Look first for the three slips most learners make: لَنْ and سَـ stacked together, an أَنْ before a noun, and مِنْ left out of a comparison.' },
      { say: 'Then read it aloud, slowly, once, with no recording. Mark any word you stumble on: it is usually a word you have not learned yet.' },
      { phrase: { text: 'هَلْ هَذَا صَحِيح؟', say: 'hal hādhā ṣaḥīḥ · hal HAA-dhaa Sa-HEEH', means: 'Is this correct?' } },
      {
        say: 'Now record. The goal is clear and steady, not perfect. Here is the routine.',
        board: {
          title: 'Recording, step by step',
          lines: [
            '1. A quiet room, the phone close',
            '2. The voice memo app, one take',
            '3. Do not stop for small slips',
            '4. Listen once, with the script in hand',
            '5. Mark the slips, then record again',
          ],
        },
      },
      { say: 'Listen for three things. Did every future verb have سَـ or لَنْ? Does every opinion have a reason? Could a listener follow each sentence?' },
      { phrase: { text: 'مَا رَأْيُك فِي كَلَامِي؟', say: 'mā raʾyuk fī kalāmī · maa RAʾ-yuk fee ka-LAA-mee', means: 'What do you think of my speech?' } },
      {
        say: 'Now a real listener. Here are three questions that get useful answers. Vague questions get a polite “yes.”',
        board: {
          title: 'Asking for feedback',
          lines: [
            'مَا رَأْيُك؟   What do you think?',
            'هَلْ هَذَا صَحِيح؟   Is this correct?',
            'مَا الْخَطَأ هُنَا؟   What is the mistake here?',
          ],
        },
      },
      { say: 'Ask your listener three things: is it clear, is any sentence wrong, does anything sound unnatural? Then listen without defending.' },
      { phrase: { text: 'مَا الْخَطَأ هُنَا؟', say: 'mā l-khaṭaʾ hunā · maa l-KHA-ṭaʾ hu-NAA', means: 'What is the mistake here?' } },
      { say: 'Take correction like a scholar. Write down what you were told, ask why if you can, and change the script. An unwritten correction comes back.' },
      {
        say: 'Keep both recordings. Hearing the difference between them is the best proof of progress you will ever have.',
        board: {
          title: 'Your two takes',
          lines: [
            'Take 1: before feedback',
            'Take 2: after corrections',
            'Compare them: what got better?',
            'Keep both files, named with dates',
          ],
        },
      },
      { say: 'A privacy note. Share a recording only with people you trust, like a teacher or tutor. Keep personal details out of anything public.' },
      { phrase: { text: 'شُكْرًا عَلَى مُسَاعَدَتِك', say: 'shukran ʿalā musāʿadatik · SHUK-ran ʿa-LAA mu-saa-ʿa-da-TIK', means: 'Thank you for your help' } },
      { speak: { text: 'أَنَا آسِف، هَذَا خَطَأ', say: 'anā āsif, hādhā khaṭaʾ · a-NAA AA-sif, HAA-dhaa KHA-ṭaʾ', means: 'I am sorry, this is a mistake' } },
      { speak: { text: 'شُكْرًا، سَأُصَحِّح الْخَطَأ', say: 'shukran, sa-uṣaḥḥiḥ al-khaṭaʾ · SHUK-ran, sa-u-Sah-HIH al-KHA-ṭaʾ', means: 'Thank you, I will correct the mistake' } },
      { speak: { text: 'سَأُسَجِّل مَرَّة ثَانِيَة', say: 'sa-usajjil marra thāniya · sa-u-SAJ-jil MAR-ra THAA-ni-ya', means: 'I will record a second time' } },
      {
        lab: {
          title: 'Spot the slips in a draft',
          at: 2,
          intro: 'Come to the newsstand. Samir has pinned up another student’s draft: four lines and three slips. Find them the way you will find your own.',
          steps: [
            { do: 'Read line one', see: 'Line one says: لَنْ سَأَدْرُس غَدًا. The student wanted to say a plan, but something is wrong.' },
            {
              do: 'Name the slip',
              ask: 'What is wrong with line one?',
              replies: ['لَنْ and سَـ stand together', 'Nothing is wrong', 'It is missing أَنْ'],
              right: 0,
              why: 'لَنْ already means “will not,” so it never takes سَـ. The student must choose one of سَأَدْرُس or لَنْ أَدْرُس.',
            },
            {
              do: 'Fix line two',
              ask: 'Line two says أَظُنّ أَنْ الْقِطَار سَرِيع. Which is the fix?',
              replies: ['أَظُنّ لَنْ الْقِطَار سَرِيع', 'أَظُنّ أَنْ سَرِيع', 'أَظُنّ أَنَّ الْقِطَار سَرِيع'],
              right: 2,
              why: 'A noun (الْقِطَار) follows, so it must be أَنَّ. أَنْ is only for a verb.',
            },
            {
              do: 'Fix line three',
              ask: 'Line three says الْقِطَار أَرْخَص السَّيَّارَة. What is missing?',
              replies: ['سَـ', 'مِنْ', 'لَنْ'],
              right: 1,
              why: 'A comparison needs مِنْ (here مِنَ) before the second thing: أَرْخَص مِنَ السَّيَّارَة.',
            },
            { do: 'Read the corrected draft', see: 'Samir smiles: you found three slips in four lines. Your own script deserves the same careful pass.' },
          ],
          record: 'Write down the three slips you make most often, from your own script.',
          after: 'Slips are normal. Finding them yourself is the skill.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “What is the mistake here?”', accept: [...arabic('ما الخطأ هنا'), ...roman('mā l-khaṭaʾ hunā')], hint: 'ma + the mistake + here' } },
      { translate: { ask: 'Write in Arabic or romanization: “I will record a second time.”', accept: [...arabic('سأسجل مرة ثانية'), ...roman('sa-usajjil marra thāniya')], hint: 'sa- + I record + one time + second' } },
      {
        listen: {
          text: 'شُكْرًا عَلَى مُسَاعَدَتِك',
          ask: 'What does she say?',
          replies: ['Thank you for your help', 'Thank you for the news', 'Thank you for the coffee'],
          right: 0,
          why: 'شُكْرًا is “thank you,” and مُسَاعَدَتِك is “your help.”',
        },
      },
      {
        check: {
          ask: 'Which line has a slip?',
          replies: ['سَأَذْهَب غَدًا', 'لَنْ سَأَذْهَب غَدًا', 'لَنْ أَذْهَب غَدًا'],
          right: 1,
          why: 'لَنْ and سَـ cannot stand together. The first says “I will go,” and the third “I will not go.”',
        },
      },
      {
        check: {
          ask: 'Which question gets the most useful feedback from a listener?',
          replies: ['Is it good?', 'Is it long?', 'Is any sentence wrong, and does anything sound unnatural?'],
          right: 2,
          why: 'Specific questions get specific answers. “Is it good?” usually gets a polite “yes.”',
        },
      },
      {
        check: {
          ask: 'What should you do with a correction?',
          replies: ['Write it down and fix the script', 'Remember it in your head', 'Ignore it if you disagree'],
          right: 0,
          why: 'A written correction is one you will use. Ask why if you can, so the next slip does not come back.',
        },
      },
      {
        note: {
          prompt: 'Write the three slips you make most often, from your own script, with the fix for each.',
          example: 'I forget مِنْ in comparisons. I put أَنْ before nouns. I forget لَنْ in a “will not.”',
        },
      },
      { pause: PAUSE },
      { say: 'Next you finish the project, decide where it lives, and look ahead. Good work today.' },
    ],
    recap: [
      'Check the script line by line: سَـ or لَنْ, أَنْ or أَنَّ, مِنْ in comparisons, a reason after لِأَنَّ, and the second verb’s person.',
      'Record one clear take, listen with the script, mark the slips, and record again. Keep both takes.',
      'Ask a real person specific questions: is it clear, is anything wrong, does anything sound unnatural?',
      'Write down every correction, thank the helper with شُكْرًا عَلَى مُسَاعَدَتِك, and keep recordings private.',
    ],
    words: [
      { term: 'صَحِيح (ṣaḥīḥ)', means: 'correct', say: 'Sa-HEEH' },
      { term: 'الْخَطَأ (al-khaṭaʾ)', means: 'the mistake', say: 'al-KHA-ṭaʾ' },
      { term: 'كَلَام (kalām)', means: 'speech, talk', say: 'ka-LAAM' },
      { term: 'مُسَاعَدَة (musāʿada)', means: 'help', say: 'mu-SAA-ʿa-da' },
      { term: 'أُسَجِّل (usajjil)', means: 'I record', say: 'u-SAJ-jil' },
      { term: 'أُصَحِّح (uṣaḥḥiḥ)', means: 'I correct', say: 'u-Sah-HIH' },
      { term: 'مَرَّة (marra)', means: 'a time, once', say: 'MAR-ra' },
      { term: 'ثَانِيَة (thāniya)', means: 'second (f.)', say: 'THAA-ni-ya' },
      { term: 'تَسْجِيل (tasjīl)', means: 'a recording', say: 'tas-JEEL' },
    ],
    homework: {
      deed: 'Check your script, record two takes, and get one person’s feedback',
      how: '1. Check your script with the five-point list and fix every slip you find. 2. Record Take 1 on your phone in a quiet room, one calm run. 3. Listen with the script and mark the slips. 4. Send the script (and, if you wish, the recording) to one real person you trust, such as a tutor or language partner, with three questions: is it clear, is any sentence wrong, does anything sound unnatural. 5. Write down their corrections, fix the script, and record Take 2. Keep both takes and the corrected script.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'arab202-16',
    title: 'Project: finish it, show it, and what to learn next',
    minutes: 13,
    goals: [
      'Finish the project: a final take, a clean script, and a folder you can show',
      'Describe the project and your level honestly on a résumé and in an interview',
      'Choose your next steps: ARAB 301 and 302, daily practice, and a real partner',
    ],
    steps: [
      {
        say: 'Today you finish and decide where the project lives. A finished piece is one that someone else can find, open and understand.',
        board: {
          title: 'ARAB 202 · The finished folder',
          lines: [
            'The script, final version',
            'The recording, final take',
            'Your plan sheet',
            'One line saying what it is',
          ],
        },
      },
      { say: 'Make the final take: a quiet room, the script in hand, one calm run. Name the files so they sort well, with your project name and the date.' },
      { phrase: { text: 'هَذَا حَدِيثِي عَنْ خُطَّتِي', say: 'hādhā ḥadīthī ʿan khuṭṭatī · HAA-dhaa ha-DEE-thee ʿAN khut-TA-tee', means: 'This is my talk about my plan' } },
      {
        say: 'Now put it on paper where it can help you. A résumé line has two parts: your level, named honestly, and what you did.',
        board: {
          title: 'A résumé line, honestly',
          lines: [
            'Languages: Arabic (studying, not yet tested)',
            'Project: recorded a two-minute talk in Arabic',
            '  on plans, opinions and comparisons',
          ],
        },
      },
      { say: 'Add a line about what you did, not only your level. What you did is evidence, and a level alone is only a claim.' },
      { say: 'Name your level with a scale: the CEFR runs A1 to C2, ACTFL Novice to Distinguished. Only a teacher or test can certify a level, so say “studying.”' },
      { phrase: { text: 'أُحِبّ الْعَرَبِيَّة، وَسَأَتَعَلَّم كُلّ يَوْم', say: 'uḥibb al-ʿarabiyya, wa-sa-ataʿallam kull yawm', means: 'I love Arabic, and I will learn every day' } },
      {
        say: 'In an interview you may be asked about the project. Three true sentences are enough, and you have earned them.',
        board: {
          title: 'Three interview sentences',
          lines: [
            'I planned, wrote and recorded a two-minute talk in Arabic.',
            'I asked a real speaker for feedback and corrected it.',
            'Next I will learn to read real Arabic.',
          ],
        },
      },
      { say: 'Those sentences are true because you did the work. A project you can explain in three sentences is a project you understand.' },
      { phrase: { text: 'سَأَقْرَأ الْأَخْبَار بِالْعَرَبِيَّة', say: 'sa-aqraʾ al-akhbār bi-l-ʿarabiyya · sa-AQ-raʾ al-akh-BAAR bi-l-ʿa-ra-BEE-ya', means: 'I will read the news in Arabic' } },
      {
        say: 'And what next? You have more than one road, and they work together.',
        board: {
          title: 'What to learn next',
          lines: [
            'ARAB 301   reading real Arabic',
            'ARAB 302   conversation and culture',
            'Ten minutes of Arabic, every day',
            'A few lines of real news, a few words',
          ],
        },
      },
      { say: 'Reading Arabic news is hard at first, and that is fine. Pick one short article, underline the words you know, and count them. It will grow.' },
      { say: 'Also find a real partner. A tutor or exchange partner will correct you, and speaking to a person teaches fastest. Use first names only.' },
      { phrase: { text: 'سَأَتَكَلَّم مَعَ مُعَلِّم', say: 'sa-atakallam maʿa muʿallim · sa-a-ta-KAL-lam MA-ʿa mu-ʿAL-lim', means: 'I will speak with a teacher' } },
      { speak: { text: 'شُكْرًا عَلَى الِاسْتِمَاع', say: 'shukran ʿalā l-istimāʿ · SHUK-ran ʿa-LAA l-is-ti-MAAʿ', means: 'Thank you for listening' } },
      { speak: { text: 'لَنْ أَنْسَى الْعَرَبِيَّة', say: 'lan ansā al-ʿarabiyya · lan AN-saa al-ʿa-ra-BEE-ya', means: 'I will not forget Arabic' } },
      { speak: { text: 'سَأَدْرُس كُلّ يَوْم', say: 'sa-adrus kull yawm · sa-ADR-us kull YAWM', means: 'I will study every day' } },
      { say: 'Look back. In unit 1 you learned the tools. In unit 2 you made them sure. In unit 3 you used them at work. In unit 4 you made something yours.' },
      {
        lab: {
          title: 'Show your project over coffee',
          at: 1,
          intro: 'Come to the coffee corner. Umm Khalil has heard about your talk and wants to know about it. Answer her honestly.',
          steps: [
            { do: 'Hear her question', see: 'She asks: مَاذَا فَعَلْتَ؟ “What did you do?” She is pouring, and she is really listening.' },
            {
              do: 'Describe your project',
              ask: 'Which answer is honest and clear?',
              replies: ['أَنَا أُجِيد الْعَرَبِيَّة تَمَامًا', 'سَجَّلْتُ حَدِيثِي بِالْعَرَبِيَّة', 'لَمْ أَفْعَل شَيْئًا'],
              right: 1,
              why: 'It says exactly what you did: I recorded my talk in Arabic. The first claims to be perfect, and the third says nothing was done.',
            },
            { do: 'Hear her next question', see: 'She asks: وَمَاذَا سَتَفْعَل بَعْد ذَلِك؟ “And what will you do after that?”' },
            {
              do: 'Make a plan you can keep',
              ask: 'Which reply is a plan you can really keep?',
              replies: ['سَأَعْرِف كُلّ شَيْء غَدًا', 'لَنْ أَدْرُس', 'سَأَدْرُس كُلّ يَوْم، وَسَأَتَكَلَّم مَعَ مُعَلِّم'],
              right: 2,
              why: 'Daily study and speaking with a teacher are in your hands. “Know everything tomorrow” is not, and “will not study” drops the project.',
            },
            { do: 'Say enough', see: 'You tilt the cup from side to side to say “enough.” Umm Khalil nods and says: ما شاء الله، مَشْرُوع جَمِيل. “Wonderful, a beautiful project.”' },
          ],
          record: 'Write two sentences, in Arabic or English, that you would say about this project in an interview.',
          after: 'You can describe what you did, what you can do, and what you will do next.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “I will read the news in Arabic.”', accept: [...arabic('سأقرأ الأخبار بالعربية'), ...roman('sa-aqraʾ al-akhbār bi-l-ʿarabiyya')], hint: 'sa- + I read + the news + in Arabic' } },
      { translate: { ask: 'Write in Arabic or romanization: “I will speak with a teacher.”', accept: [...arabic('سأتكلم مع معلم'), ...roman('sa-atakallam maʿa muʿallim')], hint: 'sa- + I speak + with + a teacher' } },
      {
        listen: {
          text: 'سَأَقْرَأ الْأَخْبَار بِالْعَرَبِيَّة',
          ask: 'What is the plan?',
          replies: ['To read the news in Arabic', 'To write the news in English', 'To listen to a talk'],
          right: 0,
          why: 'سَأَقْرَأ is “I will read,” and الْأَخْبَار بِالْعَرَبِيَّة is “the news in Arabic.”',
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest?',
          replies: ['Arabic: fluent', 'Arabic: studying, not yet tested; recorded a two-minute talk', 'Arabic: native level'],
          right: 1,
          why: 'It names a level honestly and states what you did. “Fluent” and “native” are claims a test or a teacher must support.',
        },
      },
      {
        check: {
          ask: 'Who can certify your Arabic level?',
          replies: ['You, by saying so', 'A translator app', 'A teacher or a recognized test'],
          right: 2,
          why: 'A level is certified by someone qualified to judge it, such as a teacher or a recognized test. Until then, say “studying.”',
        },
      },
      {
        check: {
          ask: 'Which is a good next step after ARAB 202?',
          replies: ['Stop practicing', 'Ten minutes of Arabic a day, and ARAB 301', 'Memorize one sentence'],
          right: 1,
          why: 'A small daily habit keeps the language alive, and ARAB 301 teaches you to read real Arabic. The others let it fade.',
        },
      },
      {
        note: {
          prompt: 'Write two sentences, in Arabic or English, that you would say about this project in an interview.',
          example: 'I recorded a two-minute talk in Arabic about my plans. A tutor corrected it, and I recorded it again.',
        },
      },
      { pause: PAUSE },
      { say: 'You finished ARAB 202. Take the final test when you are ready. Congratulations, and مَعَ السَّلَامَة.' },
    ],
    recap: [
      'A finished project is a folder anyone can open: the script, the final recording, the plan sheet and a one-line description.',
      'Name your level honestly, with a scale such as the CEFR or ACTFL, and say “studying” until a teacher or test certifies it.',
      'Describe what you did in three true sentences: planned, wrote and recorded; got feedback and corrected; what comes next.',
      'Keep going: ARAB 301 and 302, ten minutes a day, a little real news, and a real speaking partner.',
    ],
    words: [
      { term: 'الْمَشْرُوع (al-mashrūʿ)', means: 'the project', say: 'al-mash-ROOʿ' },
      { term: 'الْمُسْتَوَى (al-mustawā)', means: 'the level', say: 'al-mus-ta-WAA' },
      { term: 'مُعَلِّم (muʿallim)', means: 'a teacher', say: 'mu-ʿAL-lim' },
      { term: 'حَدِيث (ḥadīth)', means: 'a talk, a conversation', say: 'ha-DEETH' },
      { term: 'أَنْسَى (ansā)', means: 'I forget', say: 'AN-saa' },
      { term: 'الْمُسْتَقْبَل (al-mustaqbal)', means: 'the future', say: 'al-mus-TAQ-bal' },
      { term: 'بِالْعَرَبِيَّة (bi-l-ʿarabiyya)', means: 'in Arabic', say: 'bi-l-ʿa-ra-BEE-ya' },
      { term: 'مَعَ السَّلَامَة (maʿa s-salāma)', means: 'goodbye', say: 'MA-ʿa s-sa-LAA-ma' },
    ],
    homework: {
      deed: 'Finish your Arabic talk project and put it in a folder you can show',
      how: '1. Make the final recording of your corrected script, one calm run. 2. Make a folder holding the final script, the final recording and your plan sheet, with a one-line description at the top in English. 3. Write one honest résumé or portfolio line: your level with its scale, and what you did. 4. Write two or three sentences you would say about the project in an interview. 5. Send the folder or the recording to the person who gave you feedback and thank them with شُكْرًا عَلَى مُسَاعَدَتِك. Then read five minutes of Arabic news and write down three words you know.',
      link: 'https://www.bbc.com/arabic',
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
  {
    ask: 'Which sentence has a mistake?',
    replies: ['سَأَدْرُس غَدًا', 'لَنْ سَأَدْرُس غَدًا', 'لَنْ أَدْرُس غَدًا', 'سَنَدْرُس غَدًا'],
    right: 1,
    why: 'لَنْ already means “will not,” so it never takes سَـ. The others are fine: I will study, I will not study, we will study.',
  },
  {
    ask: 'You would love to go, but you must work. Which reply refuses kindly?',
    replies: ['لَا أُرِيد أَنْ أَذْهَب', 'يَجِب أَنْ تَذْهَب', 'لَا يَجُوز أَنْ أَذْهَب', 'أُحِبّ أَنْ أَذْهَب، لَكِن يَجِب أَنْ أَعْمَل'],
    right: 3,
    why: 'It says what you would like, then لَكِن, then the reason. The first is blunt, the second tells him to go, and the third calls it not allowed.',
  },
  {
    ask: 'Which word fits? “أَظُنّ ___ الْمَطْعَم قَرِيب” (I think the restaurant is near)',
    replies: ['أَنَّ', 'أَنْ', 'لَنْ', 'لَمْ'],
    right: 0,
    why: 'A noun (الْمَطْعَم) follows, so it is أَنَّ. أَنْ is for a verb, and لَنْ and لَمْ are negatives.',
  },
  {
    ask: 'Which sentence means “the cheapest book”?',
    replies: ['الْكِتَاب أَرْخَص', 'كِتَاب رَخِيص', 'أَرْخَص كِتَاب', 'أَرْخَص مِنْ كِتَاب'],
    right: 2,
    why: 'The “more” word before a noun with no ال means “the most”: أَرْخَص كِتَاب. The first is “the book is cheaper,” and the second “a cheap book.”',
  },
  {
    ask: 'A hotel clerk is not sure a request can be met. What is the honest thing to say?',
    replies: ['نَعَم، يُمْكِن', 'سَأَسْأَل الْمُدِير', 'لَنْ أَسْأَل', 'لَا يَجُوز'],
    right: 1,
    why: 'سَأَسْأَل الْمُدِير is “I will ask the manager,” a promise you can keep. A flat yes might be false, and the others refuse or give a rule.',
  },
  {
    ask: 'In a meeting request, which line asks “Does that suit you?”',
    replies: ['سَأُرْسِل لَك دَعْوَة', 'يَجِب أَنْ نَجْتَمِع', 'تَمَام', 'هَلْ يُنَاسِبُك ذَلِك؟'],
    right: 3,
    why: 'هَلْ يُنَاسِبُك ذَلِك؟ gives the other person room to choose. The first sends an invitation, the second says “we must meet,” and تَمَام means “fine.”',
  },
  {
    ask: 'In a report to a manager, which sentence is an OPINION rather than a fact?',
    replies: ['فِي رَأْيِي، الثَّانِيَة أَفْضَل', 'الْأُولَى أَرْخَص', 'الثَّانِيَة أَقْرَب', 'الْأُولَى أَبْعَد'],
    right: 0,
    why: 'فِي رَأْيِي marks a view, and “better” cannot be read off a table. The others compare price or distance, which can be checked.',
  },
  {
    ask: 'Which should a report to your manager contain?',
    replies: ['A guessed price written as if it were sure', 'Only your opinion', 'The real numbers and where they came from', 'Only the cheapest option'],
    right: 2,
    why: 'A report is trusted for real numbers with their source. A guess must be called a guess, and an opinion alone gives no evidence.',
  },
  {
    ask: 'In your talk project, what is the best use of a translator app?',
    replies: ['Paste its sentences in as they are', 'Let it write the whole script', 'Skip checking, since it is a machine', 'Take a word, then rebuild the sentence with patterns you know'],
    right: 3,
    why: 'A translator can sound right and be wrong, especially for the future and أَنْ against أَنَّ. Use it for words, and build and check the sentence yourself.',
  },
  {
    ask: 'Which is the most honest résumé line for a student who finished ARAB 202?',
    replies: ['Arabic: fluent', 'Arabic: native level', 'Arabic: studying, not yet tested; recorded a two-minute talk', 'Arabic: professional translator'],
    right: 2,
    why: 'It names a level honestly and states what was done. Fluent, native and professional are claims that only a teacher or a recognized test can support.',
  },
];
