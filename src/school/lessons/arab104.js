// ARAB 104 — Getting Around in Arabic. Professor Rania Sabbagh, the Alif Room
// in the Jasmine Court. The fourth Arabic class: where (أَيْن, هُنَا, هُنَاك) and
// the place words (فِي, عَلَى, أَمَام, بِجَانِب, خَلْف); the idafa, two nouns side
// by side (مَحَطَّة الْقِطَار: no ال on the first noun, ال on the second makes the
// whole phrase "the"); directions (يَمِين, يَسَار, مُسْتَقِيم, اِذْهَب, اِنْعَطِف),
// near and far, and rides (قِطَار, حَافِلَة, سَيَّارَة أُجْرَة, تَذْكِرَة, إِلَى);
// the days of the week, the clock (the hour as "the third", the half, the
// quarter, صَبَاحًا and مَسَاءً) and the signs of a city (مَدْخَل, مَخْرَج, شَارِع,
// مَمْنُوع, مَفْتُوح, مُغْلَق). Modern Standard Arabic, as in ARAB 101–103, said
// the way people speak it: the short case endings at the ends of words are
// left off (pausal form), so مَحَطَّةُ الْقِطَارِ is written and said maḥaṭṭat
// al-qiṭār. Romanization: ā ī ū long vowels, ḥ ṣ ḍ ṭ ẓ the throat and heavy
// letters, ʿ the ʿayn, ’ the hamza. The shape of a lesson is in ./index.js.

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
// the same Arabic with ة typed as ه, as many keyboards and learners do
const arabic = (...texts) => [...new Set(texts.flatMap((t) => [t, t.replace(/ة/g, 'ه')]))];

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'arab104-1',
    title: 'Where is it? أين, هنا, هناك; في, على, أمام, بجانب',
    minutes: 13,
    goals: [
      'Ask “Where is it?” with أَيْن and answer with هُنَا or هُنَاك',
      'Say in, on, in front of, next to and behind with فِي, عَلَى, أَمَام, بِجَانِب and خَلْف',
      'Choose هُوَ or هِيَ to match the thing you are talking about',
    ],
    steps: [
      {
        say: 'مَرْحَبًا, and welcome to your fourth Arabic class. Now you are going to get around. The first question of any traveler is: where?',
        board: {
          title: 'ARAB 104 · Where is it?',
          lines: [
            'أَيْن   ayna — where?',
            'هُنَا   here · هُنَاك   there',
            'فِي   in · عَلَى   on',
            'أَمَام   in front of · بِجَانِب   next to',
          ],
        },
      },
      { say: 'Where is أَيْن. As in ARAB 102, Arabic has no “is” here. You just say “where the hotel?” and everyone understands.' },
      { phrase: { text: 'أَيْنَ الْفُنْدُق؟', say: 'ayna l-funduq · AY-na l-FUN-dooq', means: 'Where is the hotel?' } },
      {
        say: 'Answer with هُنَا, here, or هُنَاك, there. Add هُوَ or هِيَ for “it.” Pick the one that matches the thing: هُوَ for masculine and هِيَ for feminine.',
        board: {
          title: 'Here and there',
          lines: [
            'أَيْنَ الْفُنْدُق؟   Where is the hotel?',
            'هُوَ هُنَا.   It is here. (فُنْدُق is masculine)',
            'أَيْنَ الْمَكْتَبَة؟   Where is the library?',
            'هِيَ هُنَاك.   It is there. (مَكْتَبَة is feminine)',
          ],
        },
      },
      { say: 'You can ask about people too: أَيْنَ أَنْتَ؟ is “Where are you?” (to a man), and the answer is أَنَا هُنَا, “I am here.” Same pattern, no “am.”' },
      { phrase: { text: 'أَيْنَ أَنْتَ؟', say: 'ayna anta · AY-na AN-ta', means: 'Where are you? (to a man)' } },
      { speak: { text: 'أَنَا هُنَا', say: 'anā hunā · a-NAA hu-NAA', means: 'I am here' } },
      { say: 'Use هُنَا for what is close and هُنَاك for what is farther. Point as you say it: Arabic speakers do, and it saves a hundred words.' },
      { speak: { text: 'هِيَ هُنَاك', say: 'hiya hunāk · HI-ya hu-NAAK', means: 'It is there (a feminine thing)' } },
      { speak: { text: 'أَيْنَ الْمَطْعَم؟', say: 'ayna l-maṭʿam · AY-na l-MAT-ʿam', means: 'Where is the restaurant?' } },
      {
        say: 'Now the place words. Each one goes in front of the thing, which takes ال, “the.” That is all there is to it. No other glue.',
        board: {
          title: 'Where exactly?',
          lines: [
            'فِي الْمَدِينَة   in the city',
            'عَلَى الطَّاوِلَة   on the table',
            'أَمَام الْفُنْدُق   in front of the hotel',
            'بِجَانِب الْمَخْبَز   next to the bakery',
            'خَلْف الْبَيْت   behind the house',
          ],
        },
      },
      { say: 'A name needs no ال. You say بِجَانِب مُحَمَّد, next to Muhammad, but بِجَانِب الْبَيْت, next to the house. Names are already specific.' },
      { say: 'Remember the sun letters from ARAB 102. In عَلَى الطَّاوِلَة, the l of ال melts into the ط: you say ʿalā ṭ-ṭāwila, not ʿalā al-ṭāwila.' },
      { phrase: { text: 'الْمَطْعَم أَمَام الْفُنْدُق', say: 'al-maṭʿam amām al-funduq · al-MAT-ʿam a-MAAM al-FUN-dooq', means: 'The restaurant is in front of the hotel' } },
      { phrase: { text: 'الْمَخْبَز بِجَانِب الْمَكْتَبَة', say: 'al-makhbaz bi-jānib al-maktaba · al-MAKH-baz bi-JAA-nib al-MAK-ta-ba', means: 'The bakery is next to the library' } },
      { say: 'Learn the words in pairs: أَمَام in front and خَلْف behind, فِي in and عَلَى on. Each pair gives you the opposite for free.' },
      {
        say: 'Add the endings you know and the place word points at you: أَمَامِي, in front of me. The -ī is the same “my” as in أَخِي.',
        board: {
          title: 'Place words and “me”',
          lines: [
            'أَمَامِي   amāmī — in front of me',
            'بِجَانِبِي   bi-jānibī — next to me',
            'خَلْفِي   khalfī — behind me',
          ],
        },
      },
      { phrase: { text: 'الْمَطْعَم أَمَامِي', say: 'al-maṭʿam amāmī · al-MAT-ʿam a-MAA-mee', means: 'The restaurant is in front of me' } },
      {
        check: {
          ask: 'You stand with a bakery right beside you. Which sentence says “the bakery is next to me”?',
          replies: ['الْمَخْبَز أَمَامِي', 'الْمَخْبَز بِجَانِبِي', 'الْمَخْبَز خَلْفِي'],
          right: 1,
          why: 'Bi-jānibī is “next to me.” أَمَامِي would put the bakery in front of you, and خَلْفِي behind you.',
        },
      },
      { say: 'A quick rule before the lab: a word ending in ة is usually feminine, so هِيَ. A word with no ة is usually masculine, so هُوَ. Usually.' },
      {
        check: {
          ask: 'Which sentence says “the pen is on the table”?',
          replies: ['الْقَلَم أَمَام الطَّاوِلَة', 'الْقَلَم عَلَى الطَّاوِلَة', 'الْقَلَم خَلْف الطَّاوِلَة', 'الْقَلَم فِي الطَّاوِلَة'],
          right: 1,
          why: 'ʿAlā is “on.” أَمَام is in front of, خَلْف is behind, and فِي is in, which would put the pen inside the table.',
        },
      },
      {
        lab: {
          title: 'Where are the things?',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out a pen, a book and a bag. Tell me where each one is, in Arabic.',
          steps: [
            {
              do: 'Look at the pen',
              ask: 'The pen is lying on top of the book. Which sentence is right?',
              replies: ['الْقَلَم فِي الْكِتَاب', 'الْقَلَم عَلَى الْكِتَاب', 'الْقَلَم أَمَام الْكِتَاب'],
              right: 1,
              why: 'It is on top, so ʿalā. فِي would mean inside the book, and أَمَام means in front of it.',
            },
            {
              do: 'Open the bag',
              ask: 'The book is inside the bag (حَقِيبَة). Which sentence?',
              replies: ['الْكِتَاب فِي الْحَقِيبَة', 'الْكِتَاب عَلَى الْحَقِيبَة', 'الْكِتَاب بِجَانِب الْحَقِيبَة'],
              right: 0,
              why: 'Inside is fī. Notice that الْحَقِيبَة has its ال, as every thing after a place word does.',
            },
            {
              do: 'Move the pen',
              ask: 'You set the pen beside the bag. What do you say?',
              replies: ['الْقَلَم فِي الْحَقِيبَة', 'الْقَلَم خَلْف الْحَقِيبَة', 'الْقَلَم بِجَانِب الْحَقِيبَة'],
              right: 2,
              why: 'Bi-jānib is “next to.” خَلْف would put the pen behind the bag, and فِي would put it inside.',
            },
            { do: 'Ask where the bag is', see: 'You ask “أَيْنَ الْحَقِيبَة؟” and I answer “هِيَ هُنَا.” Because حَقِيبَة ends in ة, it is feminine, so it is هِيَ and not هُوَ.' },
          ],
          record: 'Write three sentences saying where three things on your own desk are.',
          after: 'You can place anything now. That is half of giving someone directions.',
        },
      },
      {
        listen: {
          text: 'الْمَكْتَبَة بِجَانِب الْمَخْبَز',
          ask: 'You hear this on the street. Where is the library?',
          replies: ['In front of the bakery', 'Next to the bakery', 'Behind the bakery'],
          right: 1,
          why: 'Bi-jānib is “next to.” The library and the bakery are neighbors.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “The hotel is in the city.”', accept: [...arabic('الفندق في المدينة'), ...roman('al-{funduq|fundooq|fonduq} fī {al-|l-}madīna{h|}')], hint: 'al-funduq + fī + the city' } },
      { translate: { ask: 'Write in Arabic or romanization: “Where is the airport?”', accept: [...arabic('أين المطار'), ...roman('{ay|ai}n{a|} {al-|l-}maṭār')], hint: 'ayna + the airport' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Draw a tiny map of your room or street, and label five things with فِي, عَلَى, أَمَام, بِجَانِب or خَلْف.',
          example: 'السَّرِير بِجَانِب الْبَاب. الْكِتَاب عَلَى الطَّاوِلَة. الْحَقِيبَة خَلْف الْكُرْسِي.',
        },
      },
      { say: 'Next time: two nouns side by side, the idafa, which is how Arabic says “the train station.” Good work today.' },
    ],
    recap: [
      'Where is it? أَيْنَ الْفُنْدُق؟ There is no word for “is.” Answer هُنَا (here) or هُنَاك (there).',
      'Match “it” to the thing: هُوَ for a masculine word, هِيَ for a feminine one such as الْمَكْتَبَة.',
      'Place words go before the thing, which takes ال: فِي in, عَلَى on, أَمَام in front of, بِجَانِب next to, خَلْف behind.',
      'After a sun letter the l of ال melts: عَلَى الطَّاوِلَة is ʿalā ṭ-ṭāwila.',
    ],
    words: [
      { term: 'أَيْن (ayna)', means: 'where', say: 'AY-na' },
      { term: 'هُنَا (hunā)', means: 'here', say: 'hu-NAA' },
      { term: 'هُنَاك (hunāk)', means: 'there', say: 'hu-NAAK' },
      { term: 'فِي (fī)', means: 'in', say: 'FEE' },
      { term: 'عَلَى (ʿalā)', means: 'on', say: 'ʿa-LAA' },
      { term: 'أَمَام (amām)', means: 'in front of', say: 'a-MAAM' },
      { term: 'بِجَانِب (bi-jānib)', means: 'next to', say: 'bi-JAA-nib' },
      { term: 'خَلْف (khalf)', means: 'behind', say: 'KHALF' },
      { term: 'طَاوِلَة (ṭāwila)', means: 'table', say: 'TAA-wi-la' },
      { term: 'حَقِيبَة (ḥaqība)', means: 'bag', say: 'ha-QEE-ba' },
      { term: 'هُوَ (huwa) · هِيَ (hiya)', means: 'he, it (m) · she, it (f)', say: 'HU-wa · HI-ya' },
    ],
    homework: {
      deed: 'Say where five things are in your home, in Arabic, aloud',
      how: 'Pick five things in your room or kitchen. For each, write a sentence in Arabic with فِي, عَلَى, أَمَام, بِجَانِب or خَلْف, and say it aloud while you point. Then ask a friend أَيْن … ؟ about one of them and answer.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'arab104-2',
    title: 'Two nouns in a row: محطة القطار (the idafa)',
    minutes: 13,
    goals: [
      'Build a phrase of two nouns, like مَحَطَّة الْقِطَار, the train station',
      'Know that the first noun never takes ال and the second one decides “a” or “the”',
      'Say “my brother’s house” and other owners with the same pattern',
    ],
    steps: [
      {
        say: 'English has two ways to say it: “the train station” or “the station of the train.” Arabic has just one. Put the two nouns next to each other.',
        board: {
          title: 'ARAB 104 · The idafa',
          lines: [
            'مَحَطَّة الْقِطَار',
            'maḥaṭṭat al-qiṭār',
            'the train station (the station of the train)',
            'There is no word for “of.” The nouns just stand side by side.',
          ],
        },
      },
      { say: 'The grammar name is idafa, “adding” or “attaching.” The first noun belongs to the second: the station belongs to the train.' },
      {
        say: 'Three rules, and they are all you need. The first noun never takes ال. ال on the second noun makes the whole phrase “the.” And ة is said “at.”',
        board: {
          title: 'Three rules',
          lines: [
            '1. The first noun never takes ال.',
            '2. ال on the second noun makes it “the …”',
            '    مَحَطَّة الْقِطَار → the train station',
            '3. The ة of the first noun is said -at: maḥaṭṭat',
            '    مَحَطَّة قِطَار → a train station (no ال at all)',
          ],
        },
      },
      { phrase: { text: 'مَحَطَّة الْقِطَار', say: 'maḥaṭṭat al-qiṭār · ma-ha-TTAT al-qi-TAAR', means: 'the train station' } },
      {
        say: 'More pairs, so the pattern settles in. In each, the thing owned comes first and the owner second. Watch the first word: never an ال in front of it.',
        board: {
          title: 'More pairs',
          lines: [
            'بَاب الْبَيْت   bāb al-bayt — the door of the house',
            'مِفْتَاح السَّيَّارَة   miftāḥ as-sayyāra — the car key',
            'كِتَاب الطَّالِب   kitāb aṭ-ṭālib — the student’s book',
            'مَحَطَّة الْحَافِلَات   the bus station (of the buses)',
          ],
        },
      },
      { phrase: { text: 'مِفْتَاح السَّيَّارَة', say: 'miftāḥ as-sayyāra · mif-TAAH as-say-YAA-ra', means: 'the car key' } },
      { speak: { text: 'بَاب الْبَيْت', say: 'bāb al-bayt · BAAB al-BAYT', means: 'the door of the house' } },
      {
        say: 'The owner can be a person. A name or a word with my, as in ARAB 102, works the same way. And the first noun still takes no ال.',
        board: {
          title: 'Owners: people and “my”',
          lines: [
            'بَيْت أَخِي   bayt akhī — my brother’s house',
            'سَيَّارَة أَبِي   sayyārat abī — my father’s car',
            'كِتَاب مُحَمَّد   kitāb Muḥammad — Muhammad’s book',
            'اِسْم الشَّارِع   the name of the street',
          ],
        },
      },
      {
        check: {
          ask: 'Which one means “the car key”?',
          replies: ['الْمِفْتَاح السَّيَّارَة', 'مِفْتَاح السَّيَّارَة', 'مِفْتَاح سَيَّارَة', 'السَّيَّارَة الْمِفْتَاح'],
          right: 1,
          why: 'The first noun takes no ال, and ال on the second makes it “the.” مِفْتَاح سَيَّارَة, with neither, is “a car key.”',
        },
      },
      { say: 'Do not confuse this with noun plus adjective. “The big house” is الْبَيْت الْكَبِير, with ال on both. With two nouns, only the second has it.' },
      { say: 'An idafa acts like one noun, so it can follow a place word: أَمَام مَحَطَّة الْقِطَار, in front of the train station. Last lesson meets this one.' },
      { phrase: { text: 'أَمَام مَحَطَّة الْقِطَار', say: 'amām maḥaṭṭat al-qiṭār · a-MAAM ma-ha-TTAT al-qi-TAAR', means: 'in front of the train station' } },
      { say: 'Remember how ة turns into an open ت before an ending, as in مَدِينَتِي? The same happens here: مَحَطَّة becomes maḥaṭṭat before the second noun.' },
      { say: 'Cities are named this way too: مَدِينَة الْقَاهِرَة is “the city of Cairo,” and مَطَار الْقَاهِرَة is Cairo’s airport. Watch for it on maps.' },
      { say: 'Everyday compounds work the same: مَحَطَّة بَنْزِين is a gas station. Next time you meet سَيَّارَة أُجْرَة, “the car of the fare”: a taxi.' },
      { say: 'You can chain them: بَاب بَيْت أَخِي is the door of my brother’s house. Each noun but the last has no ال, and the last one decides.' },
      { phrase: { text: 'بَاب بَيْت أَخِي', say: 'bāb bayt akhī · BAAB BAYT a-KHEE', means: 'the door of my brother’s house' } },
      {
        check: {
          ask: 'The first noun in an idafa never takes ال. Which phrase breaks that rule?',
          replies: ['بَاب الْبَيْت', 'الْمَحَطَّة الْقِطَار', 'كِتَاب الطَّالِب', 'مِفْتَاح السَّيَّارَة'],
          right: 1,
          why: 'In الْمَحَطَّة الْقِطَار the first noun has an ال, which an idafa does not allow. The other three are all correct.',
        },
      },
      { speak: { text: 'أَيْنَ مَحَطَّة الْقِطَار؟', say: 'ayna maḥaṭṭat al-qiṭār · AY-na ma-ha-TTAT al-qi-TAAR', means: 'Where is the train station?' } },
      {
        lab: {
          title: 'The stall’s shelf',
          at: 2,
          intro: 'Come to the spice stall. Everything on Abu Karim’s shelf is named with an idafa. Let us read it together.',
          steps: [
            { do: 'Look at the little box', see: '“هَذِهِ عُلْبَة الزَّعْفَرَان.” This is the saffron box: ʿulbat az-zaʿfarān. Only the saffron has ال, and the box is first. That is the idafa.' },
            {
              do: 'Lift the bag',
              ask: 'Abu Karim lifts a bag of dates. Which phrase is “the bag of dates”?',
              replies: ['الْكِيس التَّمْر', 'التَّمْر كِيس', 'كِيس التَّمْر'],
              right: 2,
              why: 'The bag (كِيس) is first with no ال, and التَّمْر, the dates, is second. The first option puts an ال on the bag.',
            },
            {
              do: 'Knock on the stall’s door',
              ask: 'The shop is دُكَّان. Which phrase is “the door of the shop”?',
              replies: ['بَاب الدُّكَّان', 'الْبَاب الدُّكَّان', 'دُكَّان الْبَاب'],
              right: 0,
              why: 'The door is first with no ال, and الدُّكَّان, the shop, is second. The last one would be “the shop of the door.”',
            },
            { do: 'Ask a price', see: 'You ask “بِكَمْ عُلْبَة الزَّعْفَرَان؟” and he answers “بِخَمْسَة دَنَانِير.” Idafa, numbers and prices: ARAB 103 and ARAB 104 working together.' },
          ],
          record: 'Write four idafa phrases for things in your own kitchen or on your desk.',
          after: 'Four phrases and a price. You are building Arabic the way Arabic builds itself.',
        },
      },
      {
        listen: {
          text: 'مِفْتَاح الْبَيْت',
          ask: 'You hear a person at the door. What is she looking for?',
          replies: ['The house key', 'The car key', 'The door of the house'],
          right: 0,
          why: 'Miftāḥ is “key” and al-bayt is “the house,” so the house key. The door of the house would be bāb al-bayt.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “the train station.”', accept: [...arabic('محطة القطار'), ...roman('maḥa{ṭṭ|ṭ}a{t|} {al-|l-}{q|k}iṭār')], hint: 'maḥaṭṭat + “the train” (with ال)' } },
      { translate: { ask: 'Write in Arabic or romanization: “my brother’s house.”', accept: [...arabic('بيت أخي'), ...roman('{bayt|bait|beit} akh{ī|y}')], hint: 'bayt + “my brother” (one word)' } },
      { speak: { text: 'بَيْت أَخِي', say: 'bayt akhī · BAYT a-KHEE', means: 'my brother’s house' } },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what are the rules for two nouns in a row, and what changes between “a train station” and “the train station”?',
          look: ['first', 'ال', 'second', 'the', 'مَحَطَّة'],
          model: 'The first noun never takes ال. ال on the second noun makes the whole phrase “the,” so مَحَطَّة الْقِطَار is the train station, and مَحَطَّة قِطَار, with no ال, is a train station.',
        },
      },
      { say: 'Next time: directions and rides. You will tell a taxi driver where to go. Good work today.' },
    ],
    recap: [
      'Two nouns side by side say “X of Y”: مَحَطَّة الْقِطَار is the train station. There is no word for “of.”',
      'The first noun never takes ال. ال on the second noun makes the whole phrase “the.”',
      'The ة of the first noun is said -at: maḥaṭṭat. مَحَطَّة قِطَار, with no ال, is “a train station.”',
      'Owners work the same way: بَيْت أَخِي, my brother’s house; كِتَاب الطَّالِب, the student’s book.',
    ],
    words: [
      { term: 'مَحَطَّة (maḥaṭṭa)', means: 'station', say: 'ma-HAT-ta' },
      { term: 'قِطَار (qiṭār)', means: 'train', say: 'qi-TAAR' },
      { term: 'حَافِلَة (ḥāfila)', means: 'bus', say: 'HAA-fi-la' },
      { term: 'بَاب (bāb)', means: 'door', say: 'BAAB' },
      { term: 'مِفْتَاح (miftāḥ)', means: 'key', say: 'mif-TAAH' },
      { term: 'كِتَاب (kitāb)', means: 'book', say: 'ki-TAAB' },
      { term: 'اِسْم (ism)', means: 'name', say: 'ISM' },
      { term: 'شَارِع (shāriʿ)', means: 'street', say: 'SHAA-riʿ' },
      { term: 'عُلْبَة (ʿulba)', means: 'box', say: 'ʿUL-ba' },
      { term: 'كِيس (kīs)', means: 'bag (of something)', say: 'KEES' },
      { term: 'دُكَّان (dukkān)', means: 'shop', say: 'duk-KAAN' },
    ],
    homework: {
      deed: 'Name ten things around you with the idafa, in Arabic',
      how: 'Walk around your home and write ten idafa phrases for what you see, such as بَاب الْبَيْت, مِفْتَاح السَّيَّارَة, كِتَاب أَخِي. Check each: no ال on the first noun. Say them aloud and keep the list for next time.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'arab104-3',
    title: 'Directions and rides: يمين, يسار, قطار, حافلة, سيارة أجرة',
    minutes: 14,
    goals: [
      'Understand and give simple directions: right, left, straight, near and far',
      'Name the ways to travel and ask for a taxi, a ticket or a ride',
      'Ask how much a ride costs and where a vehicle goes',
    ],
    steps: [
      {
        say: 'You can say where things are. Now you will ask the way and understand the answer. Directions are short, and they follow a few patterns.',
        board: {
          title: 'ARAB 104 · Directions and rides',
          lines: [
            'يَمِين   yamīn — right · يَسَار   yasār — left',
            'مُسْتَقِيم   mustaqīm — straight',
            'قَرِيب   near · بَعِيد   far',
            'قِطَار · حَافِلَة · سَيَّارَة أُجْرَة',
          ],
        },
      },
      {
        say: 'With عَلَى, on, you get “on the right” and “on the left.” Near and far are adjectives, and a feminine thing takes ة: قَرِيبَة, بَعِيدَة.',
        board: {
          title: 'On the right, on the left',
          lines: [
            'الْمَحَطَّة عَلَى الْيَمِين   The station is on the right',
            'الْمَطْعَم عَلَى الْيَسَار   The restaurant is on the left',
            'الْمَحَطَّة قَرِيبَة   The station is near (feminine: -a)',
            'الْفُنْدُق بَعِيد   The hotel is far (masculine)',
          ],
        },
      },
      { phrase: { text: 'عَلَى الْيَمِين', say: 'ʿalā l-yamīn · ʿa-LAA l-ya-MEEN', means: 'on the right' } },
      {
        say: 'Directions are commands. These are for a man; for a woman add ـِي. The -an on a direction word says how: rightward, straight on. ثُمَّ is “then.”',
        board: {
          title: 'Go! (said to a man)',
          lines: [
            'اِذْهَب مُسْتَقِيمًا   idhhab mustaqīman — go straight',
            'اِنْعَطِف يَمِينًا   inʿaṭif yamīnan — turn right',
            'اِنْعَطِف يَسَارًا   inʿaṭif yasāran — turn left',
            'ثُمَّ   thumma — then',
            'To a woman add ـِي: اِذْهَبِي, اِنْعَطِفِي',
          ],
        },
      },
      { phrase: { text: 'اِذْهَب مُسْتَقِيمًا ثُمَّ اِنْعَطِف يَمِينًا', say: 'idhhab mustaqīman thumma inʿaṭif yamīnan · ID-hab mus-ta-QEE-man THUM-ma in-ʿa-TIF ya-MEE-nan', means: 'Go straight, then turn right' } },
      { speak: { text: 'اِنْعَطِف يَسَارًا', say: 'inʿaṭif yasāran · in-ʿa-TIF ya-SAA-ran', means: 'Turn left' } },
      {
        check: {
          ask: 'A man tells you: “اِنْعَطِف يَسَارًا.” What do you do?',
          replies: ['Turn right', 'Turn left', 'Go straight', 'Stop here'],
          right: 1,
          why: 'Yasār is left, and inʿaṭif is “turn.” Yamīn would be right, and mustaqīm is straight on.',
        },
      },
      {
        say: 'Now the ways to travel. سَيَّارَة أُجْرَة is an idafa you already know how to read: the car of the fare, a taxi. Many people just say تَاكْسِي.',
        board: {
          title: 'Ways to travel',
          lines: [
            'قِطَار   qiṭār — train',
            'حَافِلَة   ḥāfila — bus',
            'سَيَّارَة   sayyāra — car',
            'سَيَّارَة أُجْرَة   sayyārat ujra — taxi (also تَاكْسِي)',
          ],
        },
      },
      { phrase: { text: 'أُرِيد سَيَّارَة أُجْرَة', say: 'urīd sayyārat ujra · oo-REED say-yaa-RAT UJ-ra', means: 'I want a taxi' } },
      {
        say: 'At the station, ask for a ticket. إِلَى is “to.” You already know how to say please, how much, and one: put them together and you can travel.',
        board: {
          title: 'At the station and in the taxi',
          lines: [
            'تَذْكِرَة وَاحِدَة إِلَى الْقَاهِرَة، مِنْ فَضْلِكَ',
            'One ticket to Cairo, please.',
            'إِلَى الْمَطَار، مِنْ فَضْلِكَ   To the airport, please.',
            'بِكَمْ إِلَى الْمَطَار؟   How much to the airport?',
          ],
        },
      },
      { say: 'To ask whether a vehicle goes there, use هَلْ: هَلْ هَذَا الْقِطَار إِلَى الْقَاهِرَة؟ “Is this train to Cairo?” هَذَا plus ال is “this …”.' },
      { say: 'A ticket is feminine: تَذْكِرَة وَاحِدَة, with the ة on “one.” Two tickets take the special “two” ending, as in دِينَارَان. ARAB 301 returns to it.' },
      { say: 'In a taxi, say where first, then please. With no meter, agree the price before you ride: بِكَمْ إِلَى الْمَطَار؟ Check what is normal locally.' },
      { speak: { text: 'إِلَى الْمَطَار، مِنْ فَضْلِكَ', say: 'ilā l-maṭār, min faḍlak · i-LAA l-ma-TAAR, min FAD-lak', means: 'To the airport, please' } },
      {
        check: {
          ask: 'You are at a bus stop and want to ask whether this bus goes to the airport. Which question?',
          replies: ['أَيْنَ إِلَى الْمَطَار؟', 'عِنْدِي حَافِلَة إِلَى الْمَطَار', 'هَلْ هَذِهِ الْحَافِلَة إِلَى الْمَطَار؟', 'مَمْنُوع الْمَطَار'],
          right: 2,
          why: 'Hal opens a yes-or-no question. Ḥāfila is feminine, so hādhihi, and ilā means “to.” The others do not say this.',
        },
      },
      { say: 'To ask if it is far: هَلْ هِيَ بَعِيدَة؟ Answer نَعَم or لَا, then say قَرِيبَة or بَعِيدَة. A feminine thing, so the ة is back.' },
      { phrase: { text: 'هَلْ هِيَ بَعِيدَة؟', say: 'hal hiya baʿīda · HAL HI-ya ba-ʿEE-da', means: 'Is it far? (a feminine thing)' } },
      { speak: { text: 'لَا، هِيَ قَرِيبَة', say: 'lā, hiya qarība · LAA, HI-ya qa-REE-ba', means: 'No, it is near' } },
      { say: 'People often give directions by landmarks, not street names: at the bakery, next to the bank. عِنْد is “at,” as in ʿindī. Listen for the landmark.' },
      { say: 'And when you miss it, you have the lifeline from ARAB 103. Say مَرَّة ثَانِيَة، مِنْ فَضْلِكَ and the person will say it again, more slowly.' },
      { phrase: { text: 'مَرَّة ثَانِيَة، مِنْ فَضْلِكَ', say: 'marra thāniya, min faḍlak · MAR-ra thaa-NI-ya, min FAD-lak', means: 'Once more, please' } },
      {
        lab: {
          title: 'Asking Abu Karim the way',
          at: 2,
          intro: 'Go to the spice stall and ask Abu Karim the way to the train station. He knows every lane of the market.',
          steps: [
            {
              do: 'Get his attention',
              ask: 'How do you ask politely for the train station?',
              replies: ['لَوْ سَمَحْتَ، أَيْنَ مَحَطَّة الْقِطَار؟', 'أُرِيد مَحَطَّة الْقِطَار', 'عِنْدِي مَحَطَّة الْقِطَار'],
              right: 0,
              why: 'Law samaḥt is “excuse me,” ayna is “where,” and maḥaṭṭat al-qiṭār is the idafa for the train station.',
            },
            { do: 'Hear the first direction', see: '“اِذْهَب مُسْتَقِيمًا، ثُمَّ اِنْعَطِف يَمِينًا عِنْد الْمَخْبَز.” Go straight, then turn right at the bakery. ʿInd is “at,” as in ʿindī, “I have.”' },
            {
              do: 'Check which way to turn',
              ask: 'At the bakery, which way do you turn?',
              replies: ['Left', 'Right', 'Straight on'],
              right: 1,
              why: 'Yamīnan is “to the right.” The word for left is yasār.',
            },
            {
              do: 'Hear where it is',
              ask: 'He adds: “هِيَ عَلَى الْيَسَار، بِجَانِب الْمَكْتَبَة.” Where is the station?',
              replies: ['On the left, next to the library', 'On the right, behind the library', 'On the left, in front of the bakery'],
              right: 0,
              why: 'ʿAlā l-yasār is “on the left,” and bi-jānib is “next to.” Hiya is feminine, matching مَحَطَّة.',
            },
            { do: 'Ask if it is far', see: 'You ask “هَلْ هِيَ بَعِيدَة؟” He laughs: “لَا، هِيَ قَرِيبَة!” Not far. Near. You say “شُكْرًا,” and he answers “عَفْوًا.”' },
          ],
          record: 'Write directions from your front door to the nearest shop, using go straight, turn right and on the left.',
          after: 'You asked the way and understood the answer. Many people never get this far in a first month.',
        },
      },
      {
        listen: {
          text: 'اِنْعَطِف يَمِينًا ثُمَّ اِذْهَب مُسْتَقِيمًا',
          ask: 'A taxi driver gives you this direction. What do you do first?',
          replies: ['Go straight, then turn right', 'Turn right, then go straight', 'Turn left, then go straight'],
          right: 1,
          why: 'He says turn right (yamīnan), then go straight (mustaqīman). Thumma, “then,” puts the actions in order.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “Turn left.”', accept: [...arabic('انعطف يسارا', 'انعطفي يسارا', 'اذهب يسارا'), ...roman('{inʿaṭif|inʿaṭifī|idhhab|idhhabī} yasār{an|}')], hint: 'inʿaṭif + the word for left, with -an' } },
      { translate: { ask: 'Write in Arabic or romanization: “One ticket to Cairo, please.”', accept: [...arabic('تذكرة واحدة إلى القاهرة من فضلك', 'من فضلك تذكرة واحدة إلى القاهرة'), ...roman('ta{dh|z}kira{h|} wāḥida{h|} ilā {al-|l-}qāhira{h|} min faḍl{a|i}k', 'min faḍl{a|i}k ta{dh|z}kira{h|} wāḥida{h|} ilā {al-|l-}qāhira{h|}')], hint: 'tadhkira, one, ilā, Cairo, please' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the directions a friend would need to get from your home to a place you like, in Arabic, with at least two commands.',
          example: 'اِذْهَب مُسْتَقِيمًا، ثُمَّ اِنْعَطِف يَمِينًا. الْمَقْهَى عَلَى الْيَسَار.',
        },
      },
      { say: 'Next time: the days, the clock, and the signs of a city. That finishes the first year of Arabic. Good work today.' },
    ],
    recap: [
      'Right is يَمِين, left is يَسَار, straight is مُسْتَقِيم. “On the right” is عَلَى الْيَمِين. قَرِيب is near, بَعِيد is far.',
      'To a man: اِذْهَب مُسْتَقِيمًا, اِنْعَطِف يَمِينًا or يَسَارًا. To a woman add ـِي. ثُمَّ is “then.”',
      'Rides: قِطَار, حَافِلَة, سَيَّارَة أُجْرَة (an idafa), also تَاكْسِي. إِلَى is “to.”',
      'Travel questions use what you know: بِكَمْ إِلَى الْمَطَار؟, هَلْ هَذَا الْقِطَار إِلَى …؟, تَذْكِرَة وَاحِدَة مِنْ فَضْلِكَ.',
    ],
    words: [
      { term: 'يَمِين (yamīn)', means: 'right', say: 'ya-MEEN' },
      { term: 'يَسَار (yasār)', means: 'left', say: 'ya-SAAR' },
      { term: 'مُسْتَقِيم (mustaqīm)', means: 'straight', say: 'mus-ta-QEEM' },
      { term: 'قَرِيب (qarīb)', means: 'near', say: 'qa-REEB' },
      { term: 'بَعِيد (baʿīd)', means: 'far', say: 'ba-ʿEED' },
      { term: 'اِذْهَب (idhhab)', means: 'go! (to a man)', say: 'ID-hab' },
      { term: 'اِنْعَطِف (inʿaṭif)', means: 'turn! (to a man)', say: 'in-ʿa-TIF' },
      { term: 'ثُمَّ (thumma)', means: 'then', say: 'THUM-ma' },
      { term: 'إِلَى (ilā)', means: 'to', say: 'i-LAA' },
      { term: 'تَذْكِرَة (tadhkira)', means: 'ticket', say: 'tadh-KI-ra' },
      { term: 'سَيَّارَة أُجْرَة (sayyārat ujra)', means: 'taxi', say: 'say-yaa-RAT UJ-ra' },
      { term: 'عِنْد (ʿind)', means: 'at, with', say: 'ʿIND' },
    ],
    homework: {
      deed: 'Give directions in Arabic for a real route, and plan a ride',
      how: 'Write directions in Arabic from your home to a place nearby, with اِذْهَب, اِنْعَطِف, يَمِين or يَسَار, and ثُمَّ. Then write the exchange with a taxi driver: where you want to go, how much, thank you. Say both parts aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'arab104-4',
    title: 'Days, clock times and signs: مخرج, مدخل, شارع, ممنوع',
    minutes: 14,
    goals: [
      'Say the seven days of the week, and today and tomorrow',
      'Ask and tell the time on the hour, the half and the quarter',
      'Read signs such as مَدْخَل, مَخْرَج, شَارِع, مَمْنُوع, مَفْتُوح and مُغْلَق',
    ],
    steps: [
      {
        say: 'Last piece of the first year. To meet a friend you need a day and a time. To walk through a city you need to read its signs. Both are small sets.',
        board: {
          title: 'ARAB 104 · Days, time, signs',
          lines: [
            'الْيَوْم   today · غَدًا   tomorrow',
            'كَمِ السَّاعَة؟   What time is it?',
            'مَدْخَل · مَخْرَج · شَارِع · مَمْنُوع',
            'entrance · exit · street · forbidden',
          ],
        },
      },
      { say: 'Today is الْيَوْم and tomorrow is غَدًا. “Today is Friday and tomorrow is Saturday” is الْيَوْم الْجُمُعَة وَغَدًا السَّبْت. No “is,” as always.' },
      {
        say: 'The days first. Sunday is the first day of the week in Arabic, and the names are numbers: one, two, three, four, five. Hear it in each name.',
        board: {
          title: 'Days of the week (1)',
          lines: [
            'الْأَحَد   al-aḥad — Sunday (aḥad: one)',
            'الِاثْنَيْن   al-ithnayn — Monday (two)',
            'الثُّلَاثَاء   ath-thulāthāʾ — Tuesday (three)',
            'الْأَرْبِعَاء   al-arbiʿāʾ — Wednesday (four)',
          ],
        },
      },
      {
        say: 'Then Thursday, from khamsa, five. Friday is the day of the gathering. Saturday is as-sabt. The last three finish the week.',
        board: {
          title: 'Days of the week (2)',
          lines: [
            'الْخَمِيس   al-khamīs — Thursday (five)',
            'الْجُمُعَة   al-jumuʿa — Friday (the gathering)',
            'السَّبْت   as-sabt — Saturday',
          ],
        },
      },
      { phrase: { text: 'الْأَحَد، الِاثْنَيْن، الثُّلَاثَاء، الْأَرْبِعَاء', say: 'al-AH-had, al-ith-NAYN, ath-thu-laa-THAA-ʾ, al-ar-bi-ʿAA-ʾ', means: 'Sunday, Monday, Tuesday, Wednesday' } },
      { speak: { text: 'الْخَمِيس، الْجُمُعَة، السَّبْت', say: 'al-kha-MEES, al-JUM-ʿa, as-SABT', means: 'Thursday, Friday, Saturday' } },
      { say: 'Which days are the weekend depends on the country. In many Arab countries it is Friday and Saturday, in some Saturday and Sunday. Check where you are.' },
      { say: 'To say “on Friday,” use يَوْم, day, in an idafa: يَوْم الْجُمُعَة. “We meet on Friday” uses the ن of “we” from ARAB 103: نَلْتَقِي يَوْم الْجُمُعَة.' },
      { phrase: { text: 'نَلْتَقِي يَوْم الْخَمِيس', say: 'naltaqī yawm al-khamīs · nal-TA-qee YOWM al-kha-MEES', means: 'We meet on Thursday' } },
      {
        say: 'Now the clock. السَّاعَة is the hour, a feminine word, so you say “the third,” الثَّالِثَة. Half is وَالنِّصْف, a quarter is وَالرُّبْع.',
        board: {
          title: 'What time is it?',
          lines: [
            'كَمِ السَّاعَة؟   kam as-sāʿa? — What time is it?',
            'السَّاعَة الثَّالِثَة   It is three o’clock',
            'الثَّالِثَة وَالنِّصْف   half past three (and the half)',
            'الثَّالِثَة وَالرُّبْع   quarter past three',
            'الثَّالِثَة إِلَّا رُبْع   quarter to three (minus a quarter)',
          ],
        },
      },
      {
        say: 'Here are the hours one to twelve, each in the feminine. Do not memorize them tonight. Read the board once, say them aloud, and come back to it.',
        board: {
          title: 'The hours, feminine',
          lines: [
            'الْأُولَى 1 · الثَّانِيَة 2 · الثَّالِثَة 3',
            'الرَّابِعَة 4 · الْخَامِسَة 5 · السَّادِسَة 6',
            'السَّابِعَة 7 · الثَّامِنَة 8 · التَّاسِعَة 9',
            'الْعَاشِرَة 10 · الْحَادِيَة عَشْرَة 11',
            'الثَّانِيَة عَشْرَة 12',
          ],
        },
      },
      { say: 'Add صَبَاحًا for morning and مَسَاءً for evening. In friendly talk many just say the plain number: السَّاعَة ثَلَاثَة. Both are understood.' },
      { phrase: { text: 'كَمِ السَّاعَة؟', say: 'kam as-sāʿa · KAM as-SAA-ʿa', means: 'What time is it?' } },
      { phrase: { text: 'السَّاعَة الثَّامِنَة صَبَاحًا', say: 'as-sāʿa ath-thāmina ṣabāḥan · as-SAA-ʿa ath-THAA-mi-na sa-BAA-han', means: 'Eight o’clock in the morning' } },
      { speak: { text: 'السَّاعَة الْخَامِسَة مَسَاءً', say: 'as-sāʿa al-khāmisa masāʾan · as-SAA-ʿa al-KHAA-mi-sa ma-SAA-ʾan', means: 'Five o’clock in the evening' } },
      {
        check: {
          ask: 'Which one says “half past four”?',
          replies: ['الرَّابِعَة وَالرُّبْع', 'الرَّابِعَة وَالنِّصْف', 'الرَّابِعَة إِلَّا رُبْع', 'الْخَامِسَة وَالنِّصْف'],
          right: 1,
          why: 'Wa-n-niṣf is “and the half,” so الرَّابِعَة وَالنِّصْف is 4:30. وَالرُّبْع is a quarter past, and إِلَّا رُبْع is a quarter to.',
        },
      },
      {
        say: 'Now the signs. مَدْخَل and مَخْرَج follow the pattern of مَطْعَم and مَخْبَز: the place of entering, from دخل, and the place of exiting, from خرج.',
        board: {
          title: 'Signs in the street',
          lines: [
            'مَدْخَل   madkhal — entrance',
            'مَخْرَج   makhraj — exit',
            'شَارِع   shāriʿ — street',
            'مَمْنُوع   mamnūʿ — forbidden',
            'مَفْتُوح · مُغْلَق   open · closed',
          ],
        },
      },
      { say: 'Real signs have no vowel marks: you will see مدخل, مخرج, ممنوع and مغلق bare. You can read them, because you know the letters. ARAB 301 trains this.' },
      { speak: { text: 'مَمْنُوع التَّدْخِين', say: 'mamnūʿ at-tadkhīn · mam-NOOʿ at-tad-KHEEN', means: 'No smoking' } },
      { speak: { text: 'أَيْنَ الْمَخْرَج؟', say: 'ayna l-makhraj · AY-na l-MAKH-raj', means: 'Where is the exit?' } },
      {
        check: {
          ask: 'A sign on a door says ممنوع الدخول. What should you do?',
          replies: ['Go in; it is the entrance', 'Do not go in', 'Ask the price', 'Wait for a taxi'],
          right: 1,
          why: 'Mamnūʿ is “forbidden,” and ad-dukhūl is “going in.” No entry. The entrance would be marked مَدْخَل.',
        },
      },
      {
        lab: {
          title: 'Signs and a meeting at the reed pen desk',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin letters signs the way my father did. Today she has a whole street to paint.',
          steps: [
            {
              do: 'Read the first sign',
              ask: 'Over a door she has lettered: مخرج. What is it?',
              replies: ['Entrance', 'Exit', 'Street'],
              right: 1,
              why: 'Makhraj, from خرج, is the place of exiting: an exit. The entrance is madkhal, from دخل, “to enter.”',
            },
            {
              do: 'Read the red board',
              ask: 'On a red board she writes: ممنوع التدخين. What is it telling you?',
              replies: ['Smoking is allowed here', 'No smoking', 'A smoking room'],
              right: 1,
              why: 'Mamnūʿ is “forbidden,” and at-tadkhīn is smoking. Red and ممنوع belong together on many signs.',
            },
            {
              do: 'Read the café’s board',
              ask: 'Hanging on the café’s door is مغلق. Can you go in?',
              replies: ['Yes, it is open', 'No, it is closed', 'Yes, but only for tea'],
              right: 1,
              why: 'Mughlaq is closed. Its opposite is maftūḥ, open, which is what you hope to see.',
            },
            { do: 'Set a meeting', see: 'Yasmin says “نَلْتَقِي يَوْم الْخَمِيس، السَّاعَة السَّابِعَة مَسَاءً.” We meet Thursday at seven in the evening. She writes “الْخَمِيس ٧:٠٠” in digits.' },
            {
              do: 'Check the plan',
              ask: 'Which day and time did she say?',
              replies: ['Tuesday, 7 p.m.', 'Thursday, 7 a.m.', 'Thursday, 7 p.m.'],
              right: 2,
              why: 'Al-khamīs is Thursday, as-sābiʿa is the seventh hour, and masāʾan is the evening, so seven in the evening.',
            },
          ],
          record: 'Write a plan for your next week: three days, with a clock time each, in Arabic.',
          after: 'Signs read, a meeting made, in Arabic. You could do that on a street in Amman or Cairo today.',
        },
      },
      {
        listen: {
          text: 'الْقِطَار فِي السَّاعَة الثَّامِنَة صَبَاحًا',
          ask: 'The station announces this. When does the train leave?',
          replies: ['Eight in the morning', 'Eight in the evening', 'Six in the morning'],
          right: 0,
          why: 'Ath-thāmina is “the eighth” hour, and ṣabāḥan is the morning, so eight a.m. Fī is “at.”',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “Friday.”', accept: [...arabic('الجمعة', 'جمعة', 'يوم الجمعة'), ...roman('{al-|}jum{u|}ʿa{h|}')], hint: 'al-jum… the day of the gathering' } },
      { translate: { ask: 'Write in Arabic or romanization: “Where is the exit?”', accept: [...arabic('أين المخرج'), ...roman('{ay|ai}n{a|} {al-|l-}makhraj')], hint: 'ayna + the exit' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write four things you will do this week, each with a day and a clock time, in Arabic.',
          example: 'يَوْم الْجُمُعَة، السَّاعَة الْخَامِسَة مَسَاءً، أَدْرُس الْعَرَبِيَّة.',
        },
      },
      { say: 'That is ARAB 104, and the first year of Arabic. You can greet, count, order, ask, find your way and read a sign. Well done.' },
    ],
    recap: [
      'The days are numbered: الْأَحَد (one), الِاثْنَيْن, الثُّلَاثَاء, الْأَرْبِعَاء, الْخَمِيس (five), then الْجُمُعَة and السَّبْت.',
      '“On Friday” is يَوْم الْجُمُعَة. Today is الْيَوْم and tomorrow is غَدًا. Weekends differ by country.',
      'Time: كَمِ السَّاعَة؟ السَّاعَة الثَّالِثَة, وَالنِّصْف half, وَالرُّبْع quarter past, إِلَّا رُبْع quarter to; صَبَاحًا and مَسَاءً.',
      'Signs: مَدْخَل entrance, مَخْرَج exit, شَارِع street, مَمْنُوع forbidden, مَفْتُوح open, مُغْلَق closed.',
    ],
    words: [
      { term: 'الْيَوْم (al-yawm)', means: 'today', say: 'al-YOWM' },
      { term: 'غَدًا (ghadan)', means: 'tomorrow', say: 'GHA-dan' },
      { term: 'السَّاعَة (as-sāʿa)', means: 'the hour, o’clock', say: 'as-SAA-ʿa' },
      { term: 'الْخَمِيس (al-khamīs)', means: 'Thursday', say: 'al-kha-MEES' },
      { term: 'الْجُمُعَة (al-jumuʿa)', means: 'Friday', say: 'al-JUM-ʿa' },
      { term: 'صَبَاحًا (ṣabāḥan)', means: 'in the morning', say: 'sa-BAA-han' },
      { term: 'مَسَاءً (masāʾan)', means: 'in the evening', say: 'ma-SAA-ʾan' },
      { term: 'نَلْتَقِي (naltaqī)', means: 'we meet', say: 'nal-TA-qee' },
      { term: 'مَدْخَل (madkhal)', means: 'entrance', say: 'MAD-khal' },
      { term: 'مَخْرَج (makhraj)', means: 'exit', say: 'MAKH-raj' },
      { term: 'مَمْنُوع (mamnūʿ)', means: 'forbidden', say: 'mam-NOOʿ' },
      { term: 'مَفْتُوح (maftūḥ)', means: 'open', say: 'maf-TOOH' },
      { term: 'مُغْلَق (mughlaq)', means: 'closed', say: 'MUGH-laq' },
    ],
    homework: {
      deed: 'Plan your week in Arabic, with days and times, and read five signs',
      how: 'Write this week’s plan with a day and a clock time for each item, such as يَوْم الْجُمُعَة، السَّاعَة الْخَامِسَة مَسَاءً. Then search for photos of Arabic street signs or a map in Arabic and read five signs aloud.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'arab104-5',
    title: 'Practice: where things are, and whose they are',
    minutes: 13,
    goals: [
      'Put an idafa after a place word: أَمَام مَحَطَّة الْقِطَار',
      'Choose هُوَ or هِيَ by the first noun of an idafa',
      'Run a four-question check on any sentence you write',
    ],
    steps: [
      {
        say: 'مَرْحَبًا! Unit one gave you the pieces. This unit is practice on harder material. Today the place words and the idafa work together.',
        board: {
          title: 'ARAB 104 · Practice: where and whose',
          lines: [
            'أَمَام + مَحَطَّة الْقِطَار',
            'أَمَام مَحَطَّة الْقِطَار   in front of the train station',
            'فَوْق above · تَحْت under',
            'غُرْفَة room · رَفّ shelf',
          ],
        },
      },
      { say: 'An idafa acts like one noun, so it can stand after a place word. I will work one case, then you work one, then you work one alone.' },
      {
        say: 'Worked case. A traveler asks where the train station is, and you say it is in front of the city library. Read the answer slowly, right to left.',
        board: {
          title: 'Worked case: the station',
          lines: [
            'أَيْنَ مَحَطَّة الْقِطَار؟',
            'هِيَ أَمَام مَكْتَبَة الْمَدِينَة.',
            'Where is the train station?',
            'It is in front of the city library.',
          ],
        },
      },
      { phrase: { text: 'أَيْنَ مَحَطَّة الْقِطَار؟', say: 'ayna maḥaṭṭat al-qiṭār · AY-na ma-ha-TTAT al-qi-TAAR', means: 'Where is the train station?' } },
      { phrase: { text: 'هِيَ أَمَام مَكْتَبَة الْمَدِينَة', say: 'hiya amām maktabat al-madīna · HI-ya a-MAAM mak-ta-BAT al-ma-DEE-na', means: 'It is in front of the city library' } },
      { say: 'Notice the idafa in the answer’s second half: مَكْتَبَة الْمَدِينَة is one noun, and أَمَام sits in front of all of it.' },
      {
        say: 'Now هُوَ or هِيَ. In an idafa the FIRST noun decides, because it is the thing you are asking about. The second noun only says whose it is.',
        board: {
          title: 'Huwa or hiya? The first noun decides',
          lines: [
            'مِفْتَاح الْغُرْفَة   miftāḥ is masculine → هُوَ',
            'مَحَطَّة الْقِطَار   maḥaṭṭa has ة → هِيَ',
            'غُرْفَة is feminine, but the key is the thing asked about.',
          ],
        },
      },
      {
        check: {
          ask: 'Someone asks: أَيْنَ مِفْتَاح الْغُرْفَة؟ Which answer says “It is here”?',
          replies: ['هِيَ هُنَا', 'هُوَ هُنَا', 'أَنَا هُنَا'],
          right: 1,
          why: 'The first noun is مِفْتَاح, the key, which is masculine, so huwa. غُرْفَة is feminine, but it only says whose key it is.',
        },
      },
      {
        say: 'Two more place words, and they behave exactly like the ones you know: فَوْق for above and تَحْت for under. The thing after them takes ال.',
        board: {
          title: 'More place words',
          lines: [
            'فَوْق الرَّفّ   above the shelf',
            'تَحْت الطَّاوِلَة   under the table',
            'بِجَانِب مَحَطَّة الْقِطَار   next to the train station',
            'The idafa stays whole after a place word.',
          ],
        },
      },
      { phrase: { text: 'الْحَقِيبَة تَحْت الطَّاوِلَة', say: 'al-ḥaqība taḥt aṭ-ṭāwila · al-ha-QEE-ba TAHT aṭ-TAA-wi-la', means: 'The bag is under the table' } },
      { speak: { text: 'الْمِفْتَاح فَوْق الرَّفّ', say: 'al-miftāḥ fawq ar-raff · al-mif-TAAH FAWQ ar-RAFF', means: 'The key is above the shelf' } },
      {
        say: 'Now the part that makes you sure: the mistakes people really make. Look at these three and say why each one is wrong before I tell you.',
        board: {
          title: 'Three slips to catch',
          lines: [
            '1  الْمَحَطَّة الْقِطَار  →  مَحَطَّة الْقِطَار',
            '2  بَيْت الْبَاب  →  بَاب الْبَيْت',
            '3  الْمِفْتَاح هِيَ هُنَا  →  الْمِفْتَاح هُوَ هُنَا',
          ],
        },
      },
      { say: 'One: ال on the first noun. Two: the order is reversed, so it says “the house of the door.” Three: the gender does not match.' },
      {
        say: 'Here is a check for your own sentences. It takes ten seconds. Ask it every time, until it runs by itself in your head.',
        board: {
          title: 'The four-question check',
          lines: [
            '1  Which noun is the thing? It comes first.',
            '2  Does it have NO ال? (the first noun never does)',
            '3  Does the owner have ال, if I mean “the”?',
            '4  Huwa or hiya, by the first noun?',
          ],
        },
      },
      { phrase: { text: 'هُوَ تَحْت الرَّفّ', say: 'huwa taḥt ar-raff · HU-wa TAHT ar-RAFF', means: 'It is under the shelf (a masculine thing)' } },
      { say: 'Use هُوَ for the key and هِيَ for the station. Say each aloud with the thing in your mind, and the right one soon feels natural.' },
      { speak: { text: 'بَاب الْغُرْفَة', say: 'bāb al-ghurfa · BAAB al-GHUR-fa', means: 'the door of the room' } },
      { speak: { text: 'أَيْنَ مِفْتَاح الْغُرْفَة؟', say: 'ayna miftāḥ al-ghurfa · AY-na mif-TAAH al-GHUR-fa', means: 'Where is the room key?' } },
      {
        check: {
          ask: 'Which one is a correct way to say “the door of the shop”?',
          replies: ['الْبَاب الدُّكَّان', 'دُكَّان الْبَاب', 'بَاب الدُّكَّان'],
          right: 2,
          why: 'The door is first with no ال, and الدُّكَّان, the shop, is second. The second option says “the shop of the door.”',
        },
      },
      { say: 'Now you try. Abu Karim has labeled his shelf and he wants a second pair of eyes. Use the four questions on each label.' },
      {
        lab: {
          title: 'Checking Abu Karim’s labels',
          at: 2,
          intro: 'Come to the spice stall. Abu Karim has written labels in a hurry. Run the four-question check on each one.',
          steps: [
            {
              do: 'Read the first label',
              ask: 'He wrote الْعُلْبَة الزَّعْفَرَان for “the saffron box.” What is wrong?',
              replies: ['Nothing is wrong', 'The first noun must not have ال', 'The two words are reversed'],
              right: 1,
              why: 'The first noun never takes ال. The right label is عُلْبَة الزَّعْفَرَان: ʿulbat az-zaʿfarān.',
            },
            { do: 'Ask about the coffee', see: 'You ask “أَيْنَ كِيس الْقَهْوَة؟” and he says “هُوَ تَحْت الرَّفّ.” Kīs is masculine, so huwa: check four passes.' },
            {
              do: 'Look up at the hook',
              ask: 'The dates (التَّمْر) hang on a hook high above the shelf. Which sentence is right?',
              replies: ['التَّمْر تَحْت الرَّفّ', 'التَّمْر فَوْق الرَّفّ', 'التَّمْر بِجَانِب الرَّفّ'],
              right: 1,
              why: 'Fawq is “above.” تَحْت is under, and بِجَانِب is next to.',
            },
            {
              do: 'Read the last label',
              ask: 'He wants “the shop’s door” on a sign. Which label is right?',
              replies: ['بَاب الدُّكَّان', 'دُكَّان الْبَاب', 'الْبَاب الدُّكَّان'],
              right: 0,
              why: 'The door is first with no ال, and the shop is second. You have used the check exactly as it is meant to be used.',
            },
          ],
          record: 'Write three sentences about your own room using an idafa after a place word.',
          after: 'Four labels, four checks, and not one guess. That habit is worth more than any single word.',
        },
      },
      {
        listen: {
          text: 'مِفْتَاح الْغُرْفَة تَحْت الطَّاوِلَة',
          ask: 'A hotel clerk says this. Where is the room key?',
          replies: ['Under the table', 'On the table', 'Above the table'],
          right: 0,
          why: 'Taḥt is “under,” and miftāḥ al-ghurfa is the room key, an idafa. So the key is under the table.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “The key of the room is on the table.”', accept: [...arabic('مفتاح الغرفة على الطاولة'), ...roman('miftāḥ {al-|l-}ghurfa ʿalā {ṭ-|aṭ-}ṭāwila')], hint: 'miftāḥ + the room, then ʿalā + the table' } },
      { translate: { ask: 'Write in Arabic or romanization: “The bag is next to the door.”', accept: [...arabic('الحقيبة بجانب الباب'), ...roman('{al-|l-}ḥaqība bi-jānib {al-|l-}bāb')], hint: 'the bag + bi-jānib + the door' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four-question check in your own words, and then use it on two sentences you made today.',
          example: 'First noun, no ال, ال on the owner, huwa or hiya. بَاب الْغُرْفَة: yes, yes, yes, huwa.',
        },
      },
      { say: 'Next time the same kind of practice for directions: a route, step by step, and how to check you got it right. Good work.' },
    ],
    recap: [
      'An idafa acts like one noun, so it can follow a place word: أَمَام مَحَطَّة الْقِطَار, in front of the train station.',
      'The first noun of an idafa decides هُوَ or هِيَ, not the second: مِفْتَاح الْغُرْفَة is huwa, مَحَطَّة الْقِطَار is hiya.',
      'فَوْق means above and تَحْت means under. Both take the thing after them with ال.',
      'Check every sentence with four questions: the thing first, no ال on it, ال on the owner, then huwa or hiya.',
    ],
    words: [
      { term: 'غُرْفَة (ghurfa)', means: 'room', say: 'GHUR-fa' },
      { term: 'رَفّ (raff)', means: 'shelf', say: 'RAFF' },
      { term: 'فَوْق (fawq)', means: 'above', say: 'FAWQ' },
      { term: 'تَحْت (taḥt)', means: 'under', say: 'TAHT' },
      { term: 'تَمْر (tamr)', means: 'dates (the fruit)', say: 'TAMR' },
      { term: 'زَعْفَرَان (zaʿfarān)', means: 'saffron', say: 'zaʿ-fa-RAAN' },
      { term: 'قَهْوَة (qahwa)', means: 'coffee', say: 'QAH-wa' },
      { term: 'مَكْتَبَة الْمَدِينَة (maktabat al-madīna)', means: 'the city library', say: 'mak-ta-BAT al-ma-DEE-na' },
      { term: 'مِفْتَاح الْغُرْفَة (miftāḥ al-ghurfa)', means: 'the room key', say: 'mif-TAAH al-GHUR-fa' },
    ],
    homework: {
      deed: 'Write ten place-and-idafa sentences about your home and check each',
      how: '1. Walk through one room and pick ten things, such as the door of the room, the key of the car, the bag of rice.\n2. For each, write one sentence in Arabic with an idafa after a place word, for example مِفْتَاح الْغُرْفَة فَوْق الرَّفّ.\n3. Run the four-question check on every sentence and fix what fails.\n4. Check any word you are unsure of in a dictionary.\n5. Keep the page: you will use these sentences in your project.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'arab104-6',
    title: 'Practice: giving and following directions',
    minutes: 14,
    goals: [
      'Give a route of three steps with اِذْهَب, اِنْعَطِف, ثُمَّ and the street’s number',
      'Give the same route to a woman, with ـِي on the command',
      'Check a route by saying it back and walking it on a map',
    ],
    steps: [
      {
        say: 'مَرْحَبًا! In unit one you met the commands اِذْهَب and اِنْعَطِف. Today you chain them into a real route, and you learn to check one.',
        board: {
          title: 'ARAB 104 · Practice: routes',
          lines: [
            'اِذْهَب مُسْتَقِيمًا إِلَى الشَّارِع الثَّانِي',
            'ثُمَّ اِنْعَطِف يَسَارًا',
            'الْمَخْبَز عَلَى الزَّاوِيَة',
            'Go straight to the second street, then turn left.',
          ],
        },
      },
      { say: 'A route is three things in order: how far to go, where to turn, and a landmark that tells you that you are there. Real people always give a landmark.' },
      {
        say: 'To count streets we need “first, second, third.” They follow the noun and take ال too: الشَّارِع الثَّانِي, the second street.',
        board: {
          title: 'First, second, third',
          lines: [
            'الشَّارِع الْأَوَّل   the first street',
            'الشَّارِع الثَّانِي   the second street',
            'الشَّارِع الثَّالِث   the third street',
            'Street is masculine, so these stay masculine.',
          ],
        },
      },
      { phrase: { text: 'الشَّارِع الثَّانِي', say: 'ash-shāriʿ ath-thānī · ash-SHAA-riʿ ath-THAA-nee', means: 'the second street' } },
      {
        say: 'Worked case. Your visitor is at the hotel and wants the bakery. Say the whole route in one breath, and point as you say each part.',
        board: {
          title: 'Worked case: to the bakery',
          lines: [
            'اِذْهَب مُسْتَقِيمًا إِلَى الشَّارِع الثَّانِي،',
            'ثُمَّ اِنْعَطِف يَسَارًا.',
            'الْمَخْبَز عَلَى الْيَمِين، عِنْد الزَّاوِيَة.',
          ],
        },
      },
      { phrase: { text: 'اِذْهَب مُسْتَقِيمًا إِلَى الشَّارِع الثَّانِي', say: 'idhhab mustaqīman ilā sh-shāriʿ ath-thānī · ID-hab mus-ta-QEE-man i-LAA ash-SHAA-riʿ ath-THAA-nee', means: 'Go straight to the second street' } },
      { phrase: { text: 'الْمَخْبَز عِنْد الزَّاوِيَة', say: 'al-makhbaz ʿind az-zāwiya · al-MAKH-baz ʿIND az-ZAA-wi-ya', means: 'The bakery is at the corner' } },
      { say: 'If your visitor is a woman, add ـِي to the command: اِذْهَبِي and اِنْعَطِفِي. Everything else stays the same, and the place words never change.' },
      {
        say: 'One more place word helps with landmarks: بَيْن, between. You join two things with وَ, which means “and,” and it is written attached to the next word.',
        board: {
          title: 'Landmarks and women',
          lines: [
            'اِذْهَبِي مُسْتَقِيمًا   (to a woman)',
            'اِنْعَطِفِي يَمِينًا   (to a woman)',
            'الْمَخْبَز بَيْن الْمَكْتَبَة وَالْفُنْدُق',
            'The bakery is between the library and the hotel.',
          ],
        },
      },
      { speak: { text: 'اِذْهَبِي مُسْتَقِيمًا', say: 'idhhabī mustaqīman · ID-ha-bee mus-ta-QEE-man', means: 'Go straight (to a woman)' } },
      { say: 'Say the woman’s forms aloud a few times. The ـِي ending is one long sound, ee, and it is the whole difference between speaking to him and to her.' },
      { speak: { text: 'اِنْعَطِفِي يَمِينًا', say: 'inʿaṭifī yamīnan · in-ʿa-TI-fee ya-MEE-nan', means: 'Turn right (to a woman)' } },
      { speak: { text: 'الْمَخْبَز بَيْن الْمَكْتَبَة وَالْفُنْدُق', say: 'al-makhbaz bayna l-maktaba wa-l-funduq · al-MAKH-baz BAY-na l-MAK-ta-ba wal-FUN-dooq', means: 'The bakery is between the library and the hotel' } },
      {
        check: {
          ask: 'Directions for a woman: “Turn left, then go straight.” Which one is right?',
          replies: ['اِنْعَطِفِي يَسَارًا ثُمَّ اِذْهَبِي مُسْتَقِيمًا', 'اِنْعَطِف يَسَارًا ثُمَّ اِذْهَب مُسْتَقِيمًا', 'اِذْهَبِي مُسْتَقِيمًا ثُمَّ اِنْعَطِفِي يَسَارًا'],
          right: 0,
          why: 'Both commands take ـِي for a woman, and the order follows ثُمَّ: turn left first, then straight. The second is for a man, the third has the steps reversed.',
        },
      },
      {
        say: 'Real slips on a street: swapping يَمِين and يَسَار when nervous, forgetting which way the traveler faces, and saying the steps out of order.',
        board: {
          title: 'Three route slips',
          lines: [
            '1  يَمِين and يَسَار swapped under pressure',
            '2  Your right is not the traveler’s right',
            '3  ثُمَّ missing, so the steps blur together',
            'Fix: point, say, and watch the traveler’s hand.',
          ],
        },
      },
      { say: 'You will give routes in a hurry, so keep them short. One turn at a time is better than five turns at once, and a landmark beats a street name.' },
      { say: 'The best check is simple. Ask them to say it back: هَلْ هَذَا صَحِيح؟ “Is this right?” If their hand points the wrong way, you caught it in time.' },
      { phrase: { text: 'هَلْ هَذَا صَحِيح؟', say: 'hal hādhā ṣaḥīḥ · HAL HAA-dhaa sa-HEEH', means: 'Is this right?' } },
      {
        check: {
          ask: 'You tell a man: “Go straight, then turn right.” He points left. What is your best next step?',
          replies: ['Say it louder', 'Say it again with ثُمَّ and point, then ask هَلْ هَذَا صَحِيح؟', 'Walk away'],
          right: 1,
          why: 'Repeat the route slowly, point at each step, and ask him to say it back. Louder never fixes a wrong turn.',
        },
      },
      { say: 'Now you try on the demonstration table. I have laid out a small map with a hotel, two streets, a bakery and a library. Walk it with me.' },
      {
        lab: {
          title: 'Walking the route on the map',
          at: 0,
          intro: 'Come to the demonstration table. Put your finger on the hotel. I will give a route and you follow it, step by step.',
          steps: [
            {
              do: 'Go to the second street',
              ask: 'The route says اِذْهَب مُسْتَقِيمًا إِلَى الشَّارِع الثَّانِي. Where do you stop?',
              replies: ['At the first street', 'At the second street', 'At the third street'],
              right: 1,
              why: 'Ath-thānī is “the second.” You pass the first street and stop at the second.',
            },
            {
              do: 'Turn left',
              ask: 'The route says ثُمَّ اِنْعَطِف يَسَارًا. After the turn, the bakery is عَلَى الْيَمِين. On which side?',
              replies: ['On your right', 'On your left', 'Behind you'],
              right: 0,
              why: 'Yamīn is right. After turning left you walk on, and the bakery stands on your right.',
            },
            {
              do: 'Give it to a woman',
              ask: 'A woman asks the same route. Which command is for her?',
              replies: ['اِنْعَطِف', 'اِنْعَطِفِي', 'يَنْعَطِف'],
              right: 1,
              why: 'The ـِي ending is for a woman: inʿaṭifī. The first is for a man, and the last says “he turns.”',
            },
            { do: 'Say it back', see: 'You say the route back to Yasmin, who nods: “نَعَم، هَذَا صَحِيح.” She says you pointed the right way every time. That is a checked route.' },
          ],
          record: 'Write one route of three steps from your door to a real place nearby.',
          after: 'You followed a route and checked it. You are ready for a real street.',
        },
      },
      {
        listen: {
          text: 'اِنْعَطِف يَسَارًا عِنْد الْمَخْبَز',
          ask: 'A man says this. What do you do?',
          replies: ['Turn right at the bakery', 'Turn left at the bakery', 'Go straight past the bakery'],
          right: 1,
          why: 'Yasāran is “to the left,” and ʿind is “at.” So: turn left at the bakery.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “The library is between the hotel and the bakery.”', accept: [...arabic('المكتبة بين الفندق والمخبز'), ...roman('{al-|l-}maktaba bayna {al-|l-}{funduq|fundooq} wa-{al-|l-}makhbaz')], hint: 'the library + bayna + hotel wa bakery' } },
      { translate: { ask: 'Write in Arabic or romanization: “Go straight, then turn right.”', accept: [...arabic('اذهب مستقيما ثم انعطف يمينا'), ...roman('idhhab mustaqīman thumma inʿaṭif yamīnan')], hint: 'idhhab … thumma …' } },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words how you can check that a route you gave was understood.',
          look: ['say it back', 'point', 'slowly', 'ثُمَّ'],
          model: 'I say the route in order with ثُمَّ, point at each step, and ask “هَلْ هَذَا صَحِيح؟” so the person repeats it. If their hand points the wrong way, I say it again, slower.',
        },
      },
      { say: 'Next: days and appointments, with the kind of arithmetic you do in real life, like how long a train ride is. Good work today.' },
    ],
    recap: [
      'A route is distance, a turn and a landmark: اِذْهَب مُسْتَقِيمًا إِلَى الشَّارِع الثَّانِي، ثُمَّ اِنْعَطِف يَسَارًا.',
      'Streets are counted with adjectives after the noun and with ال: الشَّارِع الْأَوَّل, الثَّانِي, الثَّالِث.',
      'For a woman add ـِي: اِذْهَبِي, اِنْعَطِفِي. Landmarks use عِنْد (at), بَيْن … وَ … (between) and عَلَى الْيَمِين.',
      'Check a route by asking the person to say it back: هَلْ هَذَا صَحِيح؟ Point as you speak and watch their hand.',
    ],
    words: [
      { term: 'الْأَوَّل (al-awwal)', means: 'the first', say: 'al-AW-wal' },
      { term: 'الثَّانِي (ath-thānī)', means: 'the second', say: 'ath-THAA-nee' },
      { term: 'الثَّالِث (ath-thālith)', means: 'the third', say: 'ath-THAA-lith' },
      { term: 'بَيْن (bayn)', means: 'between', say: 'BAYN' },
      { term: 'وَ (wa-)', means: 'and', say: 'wa' },
      { term: 'زَاوِيَة (zāwiya)', means: 'corner', say: 'ZAA-wi-ya' },
      { term: 'صَحِيح (ṣaḥīḥ)', means: 'correct, right', say: 'sa-HEEH' },
      { term: 'اِذْهَبِي (idhhabī)', means: 'go! (to a woman)', say: 'ID-ha-bee' },
      { term: 'اِنْعَطِفِي (inʿaṭifī)', means: 'turn! (to a woman)', say: 'in-ʿa-TI-fee' },
      { term: 'خَرِيطَة (kharīṭa)', means: 'map', say: 'kha-REE-ta' },
    ],
    homework: {
      deed: 'Write and test a three-step route in Arabic with a real person',
      how: '1. Pick a real route of three steps between two public places near you, such as a school gate to a bus stop.\n2. Write it in Arabic with اِذْهَب, اِنْعَطِف, ثُمَّ, the street’s number and a landmark.\n3. Write it again for a woman, with ـِي.\n4. Read it aloud to a friend or family member in English first, then in Arabic, and ask them to point the way.\n5. Note any slip you caught. Keep the page and your note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'arab104-7',
    title: 'Practice: days, times and appointments',
    minutes: 14,
    goals: [
      'Fix a meeting with the day, the hour and صَبَاحًا or مَسَاءً',
      'Say opening hours with مِنْ … إِلَى …',
      'Work out how long a trip takes from two clock times',
    ],
    steps: [
      {
        say: 'مَرْحَبًا! Today you use the days and the clock as people do: fix an appointment, read opening hours and count how long a trip takes.',
        board: {
          title: 'ARAB 104 · Practice: appointments',
          lines: [
            'مَتَى نَلْتَقِي؟   When do we meet?',
            'نَلْتَقِي يَوْم الْخَمِيس فِي السَّاعَة السَّابِعَة مَسَاءً',
            'مِنْ … إِلَى …   from … to …',
          ],
        },
      },
      { say: 'The question word is مَتَى, “when.” Like أَيْن, it stands at the front and no “is” follows it. مَتَى الْمَوْعِد؟ is “When is the appointment?”' },
      { phrase: { text: 'مَتَى نَلْتَقِي؟', say: 'matā naltaqī · MA-taa nal-TA-qee', means: 'When do we meet?' } },
      {
        say: 'Worked case. A friend asks when you can meet, and you answer in three parts, always in the same order: the day, the hour, then morning or evening.',
        board: {
          title: 'Worked case: a meeting',
          lines: [
            'يَوْم الْخَمِيس',
            'فِي السَّاعَة السَّابِعَة',
            'مَسَاءً',
            'Thursday, at seven, in the evening.',
          ],
        },
      },
      { phrase: { text: 'نَلْتَقِي يَوْم الْخَمِيس فِي السَّاعَة السَّابِعَة مَسَاءً', say: 'naltaqī yawm al-khamīs fī s-sāʿa s-sābiʿa masāʾan', means: 'We meet Thursday at seven in the evening' } },
      {
        say: '“From … to …” is مِنْ and إِلَى. Shops give hours this way. Before ال, مِنْ is said min-a: مِنَ الْأَحَد إِلَى الْخَمِيس, Sunday to Thursday.',
        board: {
          title: 'Opening hours',
          lines: [
            'مِنَ الْأَحَد إِلَى الْخَمِيس   Sunday to Thursday',
            'مِنَ السَّاعَة التَّاسِعَة صَبَاحًا',
            'إِلَى السَّاعَة الْخَامِسَة مَسَاءً',
            'from nine in the morning to five in the evening',
          ],
        },
      },
      { phrase: { text: 'مِنَ الْأَحَد إِلَى الْخَمِيس', say: 'mina l-aḥad ilā l-khamīs · MI-na l-AH-had i-LAA l-kha-MEES', means: 'From Sunday to Thursday' } },
      { say: 'بَعْد is “after” and قَبْل is “before,” and the thing after them takes ال. الظُّهْر is noon, so بَعْد الظُّهْر is the afternoon.' },
      {
        say: 'Careful with “quarter to.” إِلَّا رُبْع means “minus a quarter,” and it belongs to the NEXT hour. So السَّادِسَة إِلَّا رُبْع is 5:45, not 6:45.',
        board: {
          title: 'The quarter-to trap',
          lines: [
            'الْخَامِسَة وَالرُّبْع   5:15',
            'الْخَامِسَة وَالنِّصْف   5:30',
            'السَّادِسَة إِلَّا رُبْع   5:45 (six minus a quarter)',
            'الْأُولَى = 1 · الثَّانِيَة = 2 …',
          ],
        },
      },
      {
        check: {
          ask: 'Which time is السَّابِعَة إِلَّا رُبْع?',
          replies: ['6:45', '7:15', '7:45', '6:15'],
          right: 0,
          why: 'Illā rubʿ is “minus a quarter,” taken from the seventh hour: seven minus a quarter is 6:45. The trap is hearing “seventh” and writing seven.',
        },
      },
      { phrase: { text: 'الثَّانِيَة وَالنِّصْف ظُهْرًا', say: 'ath-thāniya wa-n-niṣf ẓuhran · ath-THAA-ni-ya wan-NISF ZUH-ran', means: 'Half past two in the afternoon' } },
      { say: 'ظُهْرًا is used for noon and the early afternoon, and مَسَاءً takes over later in the day. Both are fine near the border, so listen to local habit.' },
      { speak: { text: 'السَّادِسَة إِلَّا رُبْع', say: 'as-sādisa illā rubʿ · as-SAA-di-sa il-LAA RUBʿ', means: 'A quarter to six (5:45)' } },
      {
        say: 'Now a small calculation, as people do at stations. The train leaves at 4:15 and arrives at 5:45. Subtract the clock times in your head, hour by hour.',
        board: {
          title: 'How long is the trip?',
          lines: [
            'يُغَادِر   leaves  →  4:15   الرَّابِعَة وَالرُّبْع',
            'يَصِل   arrives  →  5:45   السَّادِسَة إِلَّا رُبْع',
            'Method: 4:15 → 5:15 is 1 hour, then 30 minutes.',
          ],
        },
      },
      {
        solve: {
          title: 'How long is the train ride?',
          prompt: 'A train leaves at الرَّابِعَة وَالرُّبْع (4:15) and arrives at السَّادِسَة إِلَّا رُبْع (5:45). How many hours is the ride? Write it as a number, like 2.5.',
          answer: 1.5,
          tolerance: 0.01,
          unit: 'hours',
          accept: ['1.5 hours', '1 and a half', '1 1/2', '90 minutes'],
          hints: ['First read each time as a normal clock time.', 'Quarter to six is 5:45. The ride runs from 4:15 to 5:45.', '4:15 to 5:15 is one hour, and 5:15 to 5:45 is half an hour.'],
          solution: 'Read both times: 4:15, and 5:45 (six minus a quarter). 5:45 − 4:15 = 1 hour 30 minutes = 1.5 hours.',
          after: 'Right. Reading the time correctly was the whole problem.',
        },
      },
      { say: 'Three common slips: morning and evening swapped, the quarter-to trap, and forgetting that the weekend is not the same in every country.' },
      { say: 'The check: say the time back in English before you write it down, and keep صَبَاحًا or مَسَاءً with it. A missing one means arriving twelve hours off.' },
      { speak: { text: 'مِنَ التَّاسِعَة إِلَى الْخَامِسَة', say: 'mina t-tāsiʿa ilā l-khāmisa · MI-na t-TAA-si-ʿa i-LAA l-KHAA-mi-sa', means: 'From nine to five' } },
      { speak: { text: 'الْمَوْعِد بَعْد الظُّهْر', say: 'al-mawʿid baʿd aẓ-ẓuhr · al-MAW-ʿid BAʿD az-ZUHR', means: 'The appointment is in the afternoon' } },
      {
        check: {
          ask: 'A clinic card says مِنَ السَّاعَة الثَّامِنَة صَبَاحًا إِلَى الثَّانِيَة ظُهْرًا. When does it open?',
          replies: ['8 in the evening', '8 in the morning', '2 in the morning', '2 at noon'],
          right: 1,
          why: 'Mina … ilā is “from … to.” It opens at the eighth hour in the morning and closes at the second, in the early afternoon.',
        },
      },
      { say: 'Now Yasmin sets you three appointment cards at the reed pen desk. Read each one, and check it the way we just practiced.' },
      {
        lab: {
          title: 'Reading Yasmin’s appointment cards',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin has lettered three cards for a week of meetings. Read each one aloud, and say the time back in English.',
          steps: [
            {
              do: 'Read card one',
              ask: 'Card one: الْجُمُعَة، السَّاعَة الثَّالِثَة وَالنِّصْف مَسَاءً. When is it?',
              replies: ['Friday 3:30 p.m.', 'Thursday 3:30 a.m.', 'Friday 2:30 p.m.'],
              right: 0,
              why: 'Al-jumuʿa is Friday. Ath-thālitha wa-n-niṣf is “the third and a half,” 3:30, and masāʾan puts it after noon.',
            },
            {
              do: 'Read card two',
              ask: 'Card two: الِاثْنَيْن، السَّاعَة الثَّامِنَة إِلَّا رُبْع صَبَاحًا. What time is it?',
              replies: ['8:15 a.m.', '7:45 a.m.', '8:45 a.m.'],
              right: 1,
              why: 'Eight minus a quarter is 7:45. The quarter-to rule takes the quarter from the NEXT hour.',
            },
            { do: 'Read card three', see: 'Card three says “الْمَكْتَبَة مَفْتُوحَة مِنَ الْأَحَد إِلَى الْخَمِيس.” The library is open Sunday to Thursday, so Friday and Saturday it is closed.' },
            {
              do: 'Plan the week',
              ask: 'Which sentence fixes a meeting on Wednesday at six in the evening?',
              replies: ['نَلْتَقِي يَوْم الْأَرْبِعَاء فِي السَّاعَة السَّادِسَة مَسَاءً', 'نَلْتَقِي يَوْم الْخَمِيس فِي السَّاعَة السَّادِسَة مَسَاءً', 'نَلْتَقِي يَوْم الْأَرْبِعَاء فِي السَّاعَة السَّادِسَة صَبَاحًا'],
              right: 0,
              why: 'Al-arbiʿāʾ is Wednesday and masāʾan is evening. The second says Thursday, the third says morning.',
            },
          ],
          record: 'Write your own three appointments for next week, with the day, the hour and morning or evening.',
          after: 'Three cards read and one plan made, with every time checked. That is practice that sticks.',
        },
      },
      {
        listen: {
          text: 'الْمَكْتَبَة مَفْتُوحَة مِنَ الْأَحَد إِلَى الْخَمِيس',
          ask: 'You hear this about a library. When is it closed?',
          replies: ['Sunday to Thursday', 'Friday and Saturday', 'Every day'],
          right: 1,
          why: 'It is open from Sunday to Thursday, so Friday and Saturday are the days it is closed. Always check the local weekend.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “When do we meet?”', accept: [...arabic('متى نلتقي'), ...roman('matā naltaqī')], hint: 'matā + naltaqī' } },
      { translate: { ask: 'Write in Arabic or romanization: “We meet on Friday.”', accept: [...arabic('نلتقي يوم الجمعة'), ...roman('naltaqī yawm {al-|l-}jum{u|}ʿa{h|}')], hint: 'naltaqī + yawm + al-jumuʿa' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the quarter-to rule in your own words, with one example in Arabic and its time in numbers.',
          example: 'إِلَّا رُبْع means minus a quarter from the next hour: السَّادِسَة إِلَّا رُبْع is 5:45.',
        },
      },
      { say: 'Next time: signs, tickets and timetables, including the digits you learned in ARAB 103. Good work today.' },
    ],
    recap: [
      'To fix a meeting say the day, the hour, then صَبَاحًا or مَسَاءً: نَلْتَقِي يَوْم الْخَمِيس فِي السَّاعَة السَّابِعَة مَسَاءً.',
      'Opening hours use مِنْ … إِلَى …: مِنَ الْأَحَد إِلَى الْخَمِيس. مَتَى asks “when.”',
      'إِلَّا رُبْع is a quarter minus, taken from the next hour: السَّادِسَة إِلَّا رُبْع is 5:45.',
      'Always keep صَبَاحًا or مَسَاءً with a time, and check the local weekend before you plan.',
    ],
    words: [
      { term: 'مَتَى (matā)', means: 'when', say: 'MA-taa' },
      { term: 'مَوْعِد (mawʿid)', means: 'appointment', say: 'MAW-ʿid' },
      { term: 'مِنْ (min)', means: 'from', say: 'MIN' },
      { term: 'بَعْد (baʿd)', means: 'after', say: 'BAʿD' },
      { term: 'قَبْل (qabl)', means: 'before', say: 'QABL' },
      { term: 'الظُّهْر (aẓ-ẓuhr)', means: 'noon, midday', say: 'az-ZUHR' },
      { term: 'دَقِيقَة (daqīqa)', means: 'minute', say: 'da-QEE-qa' },
      { term: 'أُسْبُوع (usbūʿ)', means: 'week', say: 'us-BOOʿ' },
      { term: 'إِلَّا رُبْع (illā rubʿ)', means: 'a quarter to', say: 'il-LAA RUBʿ' },
    ],
    homework: {
      deed: 'Set three real appointments in Arabic and read your own timetable',
      how: '1. Write three real things you will do next week with the day, the hour and مَسَاءً or صَبَاحًا, in Arabic.\n2. Use إِلَّا رُبْع for at least one of them.\n3. Find the real opening hours of a place you use, a library or a shop, and write them with مِنْ … إِلَى …\n4. Say each sentence aloud, then say the time back in English.\n5. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'arab104-8',
    title: 'Practice: signs, tickets and timetables',
    minutes: 14,
    goals: [
      'Read bare signs with no vowel marks, and tell look-alike words apart',
      'Read a timetable in Arabic digits, such as ٠٨:٣٠',
      'Buy a ticket and ask the platform and the price',
    ],
    steps: [
      {
        say: 'مَرْحَبًا! Real signs, real tickets and real timetables have no vowel marks and often use Arabic digits. Today you practice reading them as they are.',
        board: {
          title: 'ARAB 104 · Practice: reading the city',
          lines: [
            'مدخل · مخرج · ممنوع الوقوف',
            'رَصِيف رَقْم ٣   platform number 3',
            'جَدْوَل الْقِطَارَات   the train timetable',
          ],
        },
      },
      { say: 'You already read مدخل and مخرج. They look alike: both start with م and have خ. Tell them apart by the letter that differs, د or ر.' },
      {
        say: 'Worked case. Two signs on a station wall. The first has د in it: مدخل, the place of going in. The second has ر: مخرج, the place of going out.',
        board: {
          title: 'Look-alike signs',
          lines: [
            'مدخل   madkhal — entrance (د)',
            'مخرج   makhraj — exit (ر)',
            'ممنوع الدخول   no entry',
            'ممنوع الوقوف   no stopping, no parking',
          ],
        },
      },
      { phrase: { text: 'مَمْنُوع الْوُقُوف', say: 'mamnūʿ al-wuqūf · mam-NOOʿ al-wu-QOOF', means: 'No stopping, no parking' } },
      { say: 'الْوُقُوف comes from a root meaning “to stand.” A car that must not stand still must not stop or park. You see this sign on streets and curbs.' },
      {
        say: 'Station words are idafas you can read: مَوْقِف الْحَافِلَات is the bus stop, “the stopping place of the buses.” Platform, number and timetable follow.',
        board: {
          title: 'Station idafas',
          lines: [
            'مَوْقِف الْحَافِلَات   the bus stop',
            'رَقْم الرَّصِيف   the platform number',
            'جَدْوَل الْقِطَارَات   the train timetable',
            'رِحْلَة   a trip, a journey',
          ],
        },
      },
      { phrase: { text: 'أَيْنَ مَوْقِف الْحَافِلَات؟', say: 'ayna mawqif al-ḥāfilāt · AY-na maw-QIF al-haa-fi-LAAT', means: 'Where is the bus stop?' } },
      {
        say: 'Timetables use the Arabic digits from ARAB 103. Two shapes cause most slips: zero is a small dot ٠, and five is a little loop ٥.',
        board: {
          title: 'Reading a timetable',
          lines: [
            '٠٨:٣٠   8:30 · ٠٩:١٥   9:15',
            '١٢:٤٥   12:45 · ١٦:٠٠   16:00 (4 p.m.)',
            '٠ is a dot, ٥ is a loop: ٥٠ is not ٠٥',
            'Many timetables use a 24-hour clock.',
          ],
        },
      },
      {
        check: {
          ask: 'A board says ١٦:٠٠. What time is that on a 12-hour clock?',
          replies: ['6:00 a.m.', '4:00 p.m.', '10:00 p.m.', '1:06 p.m.'],
          right: 1,
          why: 'On a 24-hour clock, 16 is 4 in the afternoon. The first reads ١٦ as 6, and the last is a slip of the digits.',
        },
      },
      { phrase: { text: 'جَدْوَل الْقِطَارَات', say: 'jadwal al-qiṭārāt · JAD-wal al-qi-ṭaa-RAAT', means: 'The train timetable' } },
      { phrase: { text: 'رَقْم الرَّصِيف', say: 'raqm ar-raṣīf · RAQM ar-ra-SEEF', means: 'The platform number' } },
      { say: 'Notice that رَقْم الرَّصِيف is an idafa again: number first with no ال, the platform second with ال. The pattern is everywhere in a station.' },
      { speak: { text: 'رَصِيف رَقْم ثَلَاثَة', say: 'raṣīf raqm thalātha · ra-SEEF RAQM tha-LAA-tha', means: 'Platform number three' } },
      {
        say: 'At the ticket window you order as in ARAB 103, with a destination added. Ask for the ticket, ask the price, and ask the platform.',
        board: {
          title: 'At the ticket window',
          lines: [
            'تَذْكِرَة وَاحِدَة إِلَى الْإِسْكَنْدَرِيَّة',
            'بِكَمْ؟   How much?',
            'أَيُّ رَصِيف؟   Which platform?',
            'مِنْ فَضْلِك   please',
          ],
        },
      },
      { say: 'أَيّ means “which.” It sits in front of the noun: أَيُّ رَصِيف؟ Which platform? Keep it short, and keep it polite with مِنْ فَضْلِك.' },
      { speak: { text: 'تَذْكِرَة وَاحِدَة إِلَى الْقَاهِرَة، مِنْ فَضْلِك', say: 'tadhkira wāḥida ilā l-qāhira, min faḍlik · tadh-KI-ra WAA-hi-da i-LAA l-QAA-hi-ra, min FAD-lik', means: 'One ticket to Cairo, please' } },
      { speak: { text: 'أَيُّ رَصِيف؟', say: 'ayyu raṣīf · AY-yu ra-SEEF', means: 'Which platform?' } },
      { say: 'Common slips: reading a bare sign too fast, swapping ٠ and ٥, and forgetting that a timetable may use the 24-hour clock. Slow down at the digits.' },
      {
        check: {
          ask: 'A sign on a station wall says ممنوع الدخول. What is the safe thing to do?',
          replies: ['Walk in; it is the entrance', 'Stay out and look for the sign مدخل', 'Ask the price', 'Buy a ticket'],
          right: 1,
          why: 'Mamnūʿ ad-dukhūl is “no entry.” The way in is marked مدخل. The first reply reads the sign backwards.',
        },
      },
      { say: 'Now the demonstration table has a station board for you. Read it row by row, the way a traveler does, and answer the questions.' },
      {
        lab: {
          title: 'Reading the station board',
          at: 0,
          intro: 'Come to the demonstration table. I have set up a station board with three trains and a sign. Read each row for me.',
          steps: [
            { do: 'Read the first row', see: 'The row says “الْقَاهِرَة ٠٨:٣٠ رَصِيف ٢.” The train to Cairo leaves at 8:30 from platform 2.' },
            {
              do: 'Read the second row',
              ask: 'The second row says “الْإِسْكَنْدَرِيَّة ١٢:٤٥ رَصِيف ٥.” Which platform?',
              replies: ['Platform 0', 'Platform 5', 'Platform 12'],
              right: 1,
              why: 'The loop ٥ is five. Zero is a dot, so the answer is not 0.',
            },
            {
              do: 'Read the clock',
              ask: 'A third row shows ١٧:٣٠. What time is it on a 12-hour clock?',
              replies: ['5:30 p.m.', '7:30 a.m.', '1:30 p.m.'],
              right: 0,
              why: '17 is 5 in the afternoon on a 24-hour clock, so 5:30 p.m.',
            },
            {
              do: 'Read the sign',
              ask: 'A sign on the line says ممنوع الوقوف. What does it say?',
              replies: ['No stopping', 'Entrance', 'Open'],
              right: 0,
              why: 'Mamnūʿ is “forbidden” and al-wuqūf is “stopping.” No stopping or parking.',
            },
          ],
          record: 'Write a small timetable with three trains in Arabic digits, and read it aloud.',
          after: 'You read a board the way a traveler really does, digits and all.',
        },
      },
      {
        listen: {
          text: 'الْقِطَار إِلَى الْقَاهِرَة مِنَ الرَّصِيف الثَّالِث',
          ask: 'The station announces this. From where does the Cairo train leave?',
          replies: ['The first platform', 'The third platform', 'The bus stop'],
          right: 1,
          why: 'Ath-thālith is “the third,” and ar-raṣīf is the platform. Min is “from.”',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “Where is the exit?”', accept: [...arabic('أين المخرج'), ...roman('{ay|ai}n{a|} {al-|l-}makhraj')], hint: 'ayna + the exit' } },
      { translate: { ask: 'Write in Arabic or romanization: “One ticket to Cairo, please.”', accept: [...arabic('تذكرة واحدة إلى القاهرة من فضلك'), ...roman('tadhkira wāḥida ilā {al-|l-}qāhira min faḍl{i|a}k')], hint: 'tadhkira wāḥida + ilā + Cairo + min faḍlik' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List the two look-alike signs and the two look-alike digits you must not confuse, and how to tell each pair apart.',
          example: 'مدخل has د, مخرج has ر. ٠ is a dot, ٥ is a loop.',
        },
      },
      { say: 'Unit two is done. You can place things, give routes, fix times and read the city. Next you will use it on the job, the way people are paid to.' },
    ],
    recap: [
      'Tell look-alike signs apart by one letter: مدخل (د) is the entrance and مخرج (ر) is the exit. ممنوع الوقوف is no stopping.',
      'Station words are idafas: مَوْقِف الْحَافِلَات (bus stop), رَقْم الرَّصِيف (platform number), جَدْوَل الْقِطَارَات (timetable).',
      'In timetables ٠ is a dot and ٥ is a loop, and many boards use a 24-hour clock: ١٦:٠٠ is 4 p.m.',
      'At the ticket window: تَذْكِرَة وَاحِدَة إِلَى …، بِكَمْ؟، أَيُّ رَصِيف؟ and مِنْ فَضْلِك.',
    ],
    words: [
      { term: 'مَوْقِف (mawqif)', means: 'stop, stopping place', say: 'maw-QIF' },
      { term: 'رَصِيف (raṣīf)', means: 'platform, quay', say: 'ra-SEEF' },
      { term: 'رَقْم (raqm)', means: 'number', say: 'RAQM' },
      { term: 'رِحْلَة (riḥla)', means: 'trip, journey', say: 'RIH-la' },
      { term: 'جَدْوَل (jadwal)', means: 'timetable, schedule', say: 'JAD-wal' },
      { term: 'الْوُقُوف (al-wuqūf)', means: 'stopping, parking', say: 'al-wu-QOOF' },
      { term: 'الدُّخُول (ad-dukhūl)', means: 'entering, entry', say: 'ad-du-KHOOL' },
      { term: 'أَيّ (ayy)', means: 'which', say: 'AYY' },
      { term: 'مَحَطَّة (maḥaṭṭa)', means: 'station', say: 'ma-HAT-ta' },
    ],
    homework: {
      deed: 'Read ten real Arabic signs or a timetable and write down what they say',
      how: '1. Search online for photos of Arabic street signs, station boards or a bus timetable from an Arabic-speaking city, or look at signs in a local Arabic shop.\n2. Pick ten words or lines. Write each as it appears, with no vowel marks.\n3. Next to each, write what it means. Check any word you do not know in a dictionary.\n4. Read two Arabic-digit times aloud and write them as 12-hour clock times.\n5. Keep the page.',
      link: 'https://en.wiktionary.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'arab104-9',
    title: 'On the job: the information desk',
    minutes: 14,
    goals: [
      'Greet a visitor and ask what they need, in Arabic',
      'Give a short route and write it on a directions card in two languages',
      'Know when to stop and call a staff member or an interpreter',
    ],
    steps: [
      {
        say: 'مَرْحَبًا! From now on your Arabic is a tool for work. A library, a station and a campus all have a desk where someone helps visitors find the way.',
        board: {
          title: 'ARAB 104 · On the job: the information desk',
          lines: [
            'اِسْتِعْلَامَات   information desk',
            'كَيْف أُسَاعِدُك؟   How can I help you?',
            'Case: a visitor asks for the post office.',
          ],
        },
      },
      { say: 'The case. An Arabic-speaking visitor comes to a city library’s desk and asks for the post office. You have two minutes, a street map and a pencil.' },
      {
        say: 'Start with the visitor’s words and yours. You ask how you can help, and the visitor asks a place with أَيْن and the polite مِنْ فَضْلِك.',
        board: {
          title: 'The first exchange',
          lines: [
            'أَهْلًا وَسَهْلًا! كَيْف أُسَاعِدُك؟',
            'أَيْنَ مَكْتَب الْبَرِيد، مِنْ فَضْلِك؟',
            'Welcome! How can I help you?',
            'Where is the post office, please?',
          ],
        },
      },
      { phrase: { text: 'كَيْف أُسَاعِدُك؟', say: 'kayfa usāʿiduk · KAY-fa u-SAA-ʿi-duk', means: 'How can I help you? (to a man)' } },
      { phrase: { text: 'أَيْنَ مَكْتَب الْبَرِيد، مِنْ فَضْلِك؟', say: 'ayna maktab al-barīd, min faḍlik · AY-na MAK-tab al-ba-REED, min FAD-lik', means: 'Where is the post office, please?' } },
      { say: 'مَكْتَب الْبَرِيد is an idafa, “the office of the mail.” The word مَكْتَب is “a place of writing,” from the same root as كِتَاب, a book.' },
      { say: 'To a woman you say أُسَاعِدُكِ, with a kasra at the end, and مِنْ فَضْلِكِ. Listen for it: the visitor’s voice tells you whom you are talking to.' },
      {
        say: 'Your tools are simple. A paper map is best: you can point and draw. A map app set to Arabic shows names in script. A card holds your directions.',
        board: {
          title: 'Tools of the desk',
          lines: [
            'a paper street map and a pencil',
            'a map app with its language set to Arabic',
            'a card: your directions in Arabic and English',
            'the number of a fluent speaker or staff member',
          ],
        },
      },
      { say: 'Your standards. Speak slowly. Repeat the route. Ask هَلْ هَذَا صَحِيح؟ Never ask for more personal details than you need, such as a home address.' },
      { phrase: { text: 'أَنَا أَتَعَلَّم الْعَرَبِيَّة', say: 'anā ataʿallam al-ʿarabiyya · a-NAA a-ta-ʿAL-lam al-ʿa-ra-BEE-ya', means: 'I am learning Arabic' } },
      { speak: { text: 'أَتَكَلَّم الْعَرَبِيَّة قَلِيلًا', say: 'atakallam al-ʿarabiyya qalīlan · a-ta-KAL-lam al-ʿa-ra-BEE-ya qa-LEE-lan', means: 'I speak a little Arabic' } },
      { say: 'These two honest sentences are your best tool. People are patient with a learner who says so, and they slow down without being asked.' },
      {
        check: {
          ask: 'The post office is near, on the left. A visitor asks أَيْنَ مَكْتَب الْبَرِيد؟ Which answer is right?',
          replies: ['هِيَ قَرِيبَة، عَلَى الْيَسَار', 'هُوَ قَرِيب، عَلَى الْيَسَار', 'هُوَ بَعِيد، عَلَى الْيَمِين'],
          right: 1,
          why: 'مَكْتَب is the first noun and it is masculine, so huwa and قَرِيب with no ة. Yasār is “left.” The last answer says far and right.',
        },
      },
      {
        say: 'Know your limit. For money, a legal form, a medical need or an emergency, stop and call the right person. A greeter is not an interpreter.',
        board: {
          title: 'Stop and get help',
          lines: [
            'لَحْظَة، مِنْ فَضْلِك   One moment, please',
            'Then: call a staff member or an interpreter.',
            'Medical, legal, money, danger: never guess.',
          ],
        },
      },
      { speak: { text: 'لَحْظَة، مِنْ فَضْلِك', say: 'laḥẓa, min faḍlik · LAH-za, min FAD-lik', means: 'One moment, please' } },
      {
        check: {
          ask: 'A visitor shows you a medical form you cannot read and asks what it says. What do you do?',
          replies: ['Guess the translation', 'Say لَحْظَة and get a staff member or a trained interpreter', 'Tell them to ask someone outside'],
          right: 1,
          why: 'A wrong guess about a medical form can hurt someone. Say one moment, and bring someone qualified.',
        },
      },
      { say: 'The result goes to two people: the visitor gets a directions card, and your coordinator gets two lines: who asked, what for, what you said.' },
      {
        say: 'Here is the card. The place comes first, to match a sign. Then the steps, one a line, and a landmark. English goes under each line.',
        board: {
          title: 'The directions card',
          lines: [
            'مَكْتَب الْبَرِيد',
            'اِذْهَب مُسْتَقِيمًا إِلَى الشَّارِع الثَّانِي',
            'ثُمَّ اِنْعَطِف يَمِينًا',
            'عَلَى الْيَمِين، بِجَانِب الْمَخْبَز',
            'English under each line, in your own hand.',
          ],
        },
      },
      { phrase: { text: 'اِذْهَب مُسْتَقِيمًا ثُمَّ اِنْعَطِف يَمِينًا', say: 'idhhab mustaqīman thumma inʿaṭif yamīnan', means: 'Go straight, then turn right' } },
      { speak: { text: 'هُوَ قَرِيب، عَلَى الْيَمِين', say: 'huwa qarīb, ʿalā l-yamīn · HU-wa qa-REEB, ʿa-LAA l-ya-MEEN', means: 'It is near, on the right' } },
      { say: 'Yasmin is at the reed pen desk, ready to make a good card with you. Come and write it the way a desk volunteer would.' },
      {
        lab: {
          title: 'Writing the directions card',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin has a blank card, and the visitor is waiting. Let us write the card that goes into their hand.',
          steps: [
            { do: 'Letter the title', see: 'Yasmin letters مَكْتَب الْبَرِيد in big script at the top. She says: a card is read in a hurry, so make the first line the place and make it large.' },
            {
              do: 'Choose the first line',
              ask: 'Which line comes first on the card?',
              replies: ['The place name', 'The landmark', 'The English'],
              right: 0,
              why: 'The place name first lets the visitor match it to the signs and to the map. The steps follow it.',
            },
            {
              do: 'Check for the visitor',
              ask: 'The visitor is a woman, and your card says اِنْعَطِف يَمِينًا. What do you write?',
              replies: ['Leave it as it is', 'اِنْعَطِفِي يَمِينًا, with the woman’s ending', 'Cross it out and say nothing'],
              right: 1,
              why: 'The ـِي ending is for a woman. It takes three seconds to fix and shows care.',
            },
            {
              do: 'Add a landmark',
              ask: 'What does the line بِجَانِب الْمَخْبَز add?',
              replies: ['The price', 'A landmark the visitor can see', 'The time of day'],
              right: 1,
              why: 'Streets get missed. A landmark such as the bakery tells the visitor they are in the right place.',
            },
          ],
          record: 'Write the two-line log for your coordinator: who asked, what for, what you said, and what you were unsure of.',
          after: 'A clear card, a polite word and an honest limit. That is the job.',
        },
      },
      {
        listen: {
          text: 'أَيْنَ الِاسْتِعْلَامَات، مِنْ فَضْلِك؟',
          ask: 'A visitor asks you this. What are they looking for?',
          replies: ['The information desk', 'The exit', 'The bus stop'],
          right: 0,
          why: 'Al-istiʿlāmāt is the information desk, the place where you ask. The visitor wants your desk.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “How can I help you?”', accept: [...arabic('كيف أساعدك'), ...roman('kayfa usāʿiduk')], hint: 'kayfa + usāʿiduk' } },
      { translate: { ask: 'Write in Arabic or romanization: “I am learning Arabic.”', accept: [...arabic('أنا أتعلم العربية'), ...roman('anā ataʿallam {al-|l-}ʿarabiyya{h|}')], hint: 'anā ataʿallam + the Arabic' } },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what do you do at the desk when a visitor asks something you cannot handle?',
          look: ['one moment', 'staff', 'interpreter', 'not guess'],
          model: 'I say لَحْظَة، مِنْ فَضْلِك and bring a staff member or a trained interpreter. For medical, legal, money or danger I never guess, because a wrong answer can hurt the visitor.',
        },
      },
      { say: 'Next you work a hotel front desk, with times, floors and a bilingual sheet. Good work today.' },
    ],
    recap: [
      'At a desk, ask كَيْف أُسَاعِدُك؟ and listen for the visitor’s place word: أَيْنَ مَكْتَب الْبَرِيد؟ (to a woman, أُسَاعِدُكِ).',
      'Write a directions card: the place first, short steps, a landmark, and English under each line. Check the woman’s ـِي.',
      'Say honestly أَنَا أَتَعَلَّم الْعَرَبِيَّة. Speak slowly, repeat the route and ask هَلْ هَذَا صَحِيح؟',
      'Know your limit: for medical, legal, money or danger say لَحْظَة، مِنْ فَضْلِك and get someone qualified.',
    ],
    words: [
      { term: 'اِسْتِعْلَامَات (istiʿlāmāt)', means: 'information desk', say: 'is-ti-ʿlaa-MAAT' },
      { term: 'مَكْتَب الْبَرِيد (maktab al-barīd)', means: 'the post office', say: 'MAK-tab al-ba-REED' },
      { term: 'كَيْف (kayf)', means: 'how', say: 'KAYF' },
      { term: 'أُسَاعِد (usāʿid)', means: 'I help', say: 'u-SAA-ʿid' },
      { term: 'لَحْظَة (laḥẓa)', means: 'a moment', say: 'LAH-za' },
      { term: 'أَتَعَلَّم (ataʿallam)', means: 'I learn, I am learning', say: 'a-ta-ʿAL-lam' },
      { term: 'أَتَكَلَّم (atakallam)', means: 'I speak', say: 'a-ta-KAL-lam' },
      { term: 'قَلِيلًا (qalīlan)', means: 'a little', say: 'qa-LEE-lan' },
      { term: 'عَرَبِيَّة (ʿarabiyya)', means: 'Arabic', say: 'ʿa-ra-BEE-ya' },
    ],
    homework: {
      deed: 'Write a directions card in Arabic and English for a real public place',
      how: '1. Choose a public place near you, such as a library or a post office, and a public starting point such as the library door.\n2. Write a card: the place name first, then three steps with اِذْهَب, اِنْعَطِف and ثُمَّ, and a landmark. Put English under each line.\n3. Set a map app’s language to Arabic and look up the same place to see its Arabic name; compare it with yours.\n4. Show the card to a friend and ask them to follow it.\n5. Write a two-line log: who asked, what for, what you said, what you were unsure of. Keep the card and the log.',
      link: 'https://www.google.com/maps',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'arab104-10',
    title: 'On the job: the hotel front desk',
    minutes: 14,
    goals: [
      'Answer a guest’s questions about breakfast, the elevator and check-out',
      'Read and say floors and room numbers without mixing them up',
      'Make a short bilingual information sheet a guest can use',
    ],
    steps: [
      {
        say: 'مَرْحَبًا! A hotel is where a beginner often meets Arabic at work. A front desk runs on words you have: where, when and which floor.',
        board: {
          title: 'ARAB 104 · On the job: the front desk',
          lines: [
            'اِسْتِقْبَال   reception',
            'تَسْجِيل الدُّخُول   check-in',
            'تَسْجِيل الْخُرُوج   check-out',
            'إِفْطَار · مِصْعَد · طَابِق',
          ],
        },
      },
      { say: 'The case. A guest at a small hotel asks when breakfast is, where the elevator is and when to check out. You have the hotel’s notice.' },
      {
        say: 'Here are the guest’s three questions. Each answer uses words from this class, so you are never starting from nothing.',
        board: {
          title: 'The guest’s three questions',
          lines: [
            'مَتَى الْإِفْطَار؟   When is breakfast?',
            'أَيْنَ الْمِصْعَد؟   Where is the elevator?',
            'مَتَى تَسْجِيل الْخُرُوج؟   When is check-out?',
          ],
        },
      },
      { phrase: { text: 'مَتَى الْإِفْطَار؟', say: 'matā al-ifṭār · MA-taa al-if-TAAR', means: 'When is breakfast?' } },
      { phrase: { text: 'أَيْنَ الْمِصْعَد؟', say: 'ayna l-miṣʿad · AY-na l-MIS-ʿad', means: 'Where is the elevator?' } },
      { say: 'تَسْجِيل الدُّخُول and تَسْجِيل الْخُرُوج are idafas, “the registering of entering” and “of exiting.” You know دُخُول from the sign مَدْخَل.' },
      {
        say: 'Now the answers, read from the notice. Say the hours with مِنْ and إِلَى, and put the elevator next to something the guest can see.',
        board: {
          title: 'The answers',
          lines: [
            'الْإِفْطَار مِنَ السَّابِعَة إِلَى الْعَاشِرَة صَبَاحًا',
            'الْمِصْعَد بِجَانِب الِاسْتِقْبَال',
            'تَسْجِيل الْخُرُوج السَّاعَة الثَّانِيَة عَشْرَة ظُهْرًا',
          ],
        },
      },
      { phrase: { text: 'الْإِفْطَار مِنَ السَّابِعَة إِلَى الْعَاشِرَة صَبَاحًا', say: 'al-ifṭār mina s-sābiʿa ilā l-ʿāshira ṣabāḥan', means: 'Breakfast is from seven to ten in the morning' } },
      {
        say: 'Floors use the ordinals of streets. The ground floor is الطَّابِق الْأَرْضِي. Floor numbering differs by country, as between the U.S. and Britain.',
        board: {
          title: 'Floors',
          lines: [
            'الطَّابِق الْأَرْضِي   the ground floor',
            'الطَّابِق الْأَوَّل   the first floor',
            'الطَّابِق الثَّانِي   the second floor',
            'Say the floor AND the room number.',
          ],
        },
      },
      { say: 'So never rely on the floor word alone. Say the room number too, and point at the stairs. Two clues together are safer than one.' },
      { phrase: { text: 'تَسْجِيل الْخُرُوج السَّاعَة الثَّانِيَة عَشْرَة ظُهْرًا', say: 'tasjīl al-khurūj as-sāʿa ath-thāniya ʿashra ẓuhran', means: 'Check-out is at twelve noon' } },
      { speak: { text: 'فِي الطَّابِق الثَّانِي', say: 'fī ṭ-ṭābiq ath-thānī · fee t-TAA-biq ath-THAA-nee', means: 'On the second floor' } },
      { say: 'Your tools: a printed information sheet, the key-card holder with the room number, a wall clock and the booking screen.' },
      {
        check: {
          ask: 'A sign says تَسْجِيل الدُّخُول. A guest asks what it means. What do you say?',
          replies: ['Check-in', 'Check-out', 'Breakfast', 'Elevator'],
          right: 0,
          why: 'Dukhūl is “entering,” so this is registering the entry: check-in. Check-out is تَسْجِيل الْخُرُوج.',
        },
      },
      { say: 'Standards. Say numbers twice, in words and in digits, and write them down. Never give one guest’s room number to another: privacy is part of the job.' },
      { speak: { text: 'تَفَضَّل، هَذَا مِفْتَاح الْغُرْفَة', say: 'tafaḍḍal, hādhā miftāḥ al-ghurfa · ta-FAD-dal, HAA-dhaa mif-TAAH al-GHUR-fa', means: 'Please, here is the room key' } },
      { speak: { text: 'الْمِصْعَد بِجَانِب الِاسْتِقْبَال', say: 'al-miṣʿad bi-jānib al-istiqbāl · al-MIS-ʿad bi-JAA-nib al-is-tiq-BAAL', means: 'The elevator is next to reception' } },
      {
        check: {
          ask: 'The notice says breakfast runs مِنَ السَّابِعَة إِلَى الْعَاشِرَة صَبَاحًا. When does it end?',
          replies: ['7 in the morning', '10 in the morning', '10 in the evening', 'At noon'],
          right: 1,
          why: 'Ilā is “to,” so it ends at the tenth hour. Ṣabāḥan keeps it in the morning.',
        },
      },
      {
        check: {
          ask: 'A man asks you for another guest’s room number at the desk. What do you do?',
          replies: ['Give it; it is only a number', 'Say you cannot share it, and offer to pass on a message', 'Write it on a card for him'],
          right: 1,
          why: 'A room number tells someone where a person sleeps. Hotels keep it private and offer to take a message instead.',
        },
      },
      { say: 'The result is a short bilingual sheet for the guest, and a line to your manager when something is unclear. Check the sheet against the notice.' },
      { say: 'The demonstration table has the hotel’s notice on it. Read it, answer three guests and make the sheet. This is a morning at the desk.' },
      {
        lab: {
          title: 'A morning at the front desk',
          at: 0,
          intro: 'Come to the demonstration table. The hotel’s notice is here. Three guests will come to the desk. Check the notice before you answer each.',
          steps: [
            { do: 'Read the notice', see: 'It says breakfast from seven to ten, check-out at twelve noon, the elevator next to reception, and the dining room on the ground floor.' },
            {
              do: 'Answer the first guest',
              ask: 'A guest asks مَتَى تَسْجِيل الْخُرُوج؟ Which answer is right?',
              replies: ['السَّاعَة الثَّانِيَة عَشْرَة ظُهْرًا', 'السَّاعَة الثَّالِثَة ظُهْرًا', 'السَّاعَة الْعَاشِرَة صَبَاحًا'],
              right: 0,
              why: 'The notice says noon: the twelfth hour at midday. The others give three o’clock or ten.',
            },
            {
              do: 'Answer the second guest',
              ask: 'A guest asks where the elevator is. Which sentence matches the notice?',
              replies: ['الْمِصْعَد خَلْف الْفُنْدُق', 'الْمِصْعَد بِجَانِب الِاسْتِقْبَال', 'الْمِصْعَد فِي الشَّارِع'],
              right: 1,
              why: 'The notice puts the elevator next to reception. The others put it behind the hotel or in the street.',
            },
            {
              do: 'Answer the third guest',
              ask: 'A guest wants breakfast at half past six. The sheet says from seven. What do you tell him?',
              replies: ['It starts at six', 'It starts at seven, half an hour later', 'It is closed all day'],
              right: 1,
              why: 'Read the notice, not your guess. Breakfast starts at seven.',
            },
          ],
          record: 'Write a three-line bilingual sheet: breakfast, the elevator and check-out, in Arabic and English.',
          after: 'You answered from the notice, three times. A good desk worker is quiet, exact and kind.',
        },
      },
      {
        listen: {
          text: 'الْإِفْطَار فِي الطَّابِق الْأَرْضِي',
          ask: 'You hear this announced. Where is breakfast?',
          replies: ['On the ground floor', 'On the second floor', 'At the bus stop'],
          right: 0,
          why: 'Al-arḍī is “of the ground,” so الطَّابِق الْأَرْضِي is the ground floor.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “When is breakfast?”', accept: [...arabic('متى الإفطار', 'متى الافطار'), ...roman('matā {al-|l-}ifṭār')], hint: 'matā + the breakfast' } },
      { translate: { ask: 'Write in Arabic or romanization: “Where is the elevator?”', accept: [...arabic('أين المصعد'), ...roman('{ay|ai}n{a|} {al-|l-}miṣʿad')], hint: 'ayna + the elevator' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three questions a hotel guest asks most, and your answer to each in Arabic, using real times.',
          example: 'مَتَى الْإِفْطَار؟ الْإِفْطَار مِنَ السَّابِعَة إِلَى الْعَاشِرَة صَبَاحًا.',
        },
      },
      { say: 'Next time: you turn a booking into a travel plan. Good work today.' },
    ],
    recap: [
      'A front desk runs on where and when: مَتَى الْإِفْطَار؟ أَيْنَ الْمِصْعَد؟ مَتَى تَسْجِيل الْخُرُوج؟',
      'تَسْجِيل الدُّخُول is check-in and تَسْجِيل الْخُرُوج is check-out, both idafas. Floors use ordinals, and الطَّابِق الْأَرْضِي is the ground floor.',
      'Floor numbering differs by country, so say the floor and the room number, and show the way.',
      'Answer from the notice, say numbers twice, and never give out another guest’s room number.',
    ],
    words: [
      { term: 'اِسْتِقْبَال (istiqbāl)', means: 'reception', say: 'is-tiq-BAAL' },
      { term: 'إِفْطَار (ifṭār)', means: 'breakfast', say: 'if-TAAR' },
      { term: 'مِصْعَد (miṣʿad)', means: 'elevator, lift', say: 'MIS-ʿad' },
      { term: 'طَابِق (ṭābiq)', means: 'floor, storey', say: 'TAA-biq' },
      { term: 'الْأَرْضِي (al-arḍī)', means: 'of the ground', say: 'al-ar-DEE' },
      { term: 'تَسْجِيل (tasjīl)', means: 'registering', say: 'tas-JEEL' },
      { term: 'الْخُرُوج (al-khurūj)', means: 'exiting', say: 'al-khu-ROOJ' },
      { term: 'تَفَضَّل (tafaḍḍal)', means: 'please, go ahead (to a man)', say: 'ta-FAD-dal' },
    ],
    homework: {
      deed: 'Make a bilingual information sheet for a real place, with times and floors',
      how: '1. Pick a real place you know, such as your school, library or gym, and find its real opening hours.\n2. Write a sheet with the opening hours using مِنْ … إِلَى …, where the entrance is, and which floor one main room is on.\n3. Turn on right-to-left text direction in your word processor, or write by hand, and put English under each Arabic line.\n4. Read it aloud once. Check the times against the real source.\n5. Save or print it and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'arab104-11',
    title: 'On the job: reading a booking, writing an itinerary',
    minutes: 14,
    goals: [
      'Read a confirmation: from, to, day, time and gate',
      'Write an itinerary in order, in Arabic with English under it',
      'Check times against the official page and say what can change',
    ],
    steps: [
      {
        say: 'مَرْحَبًا! Travel assistants and tour guides turn a booking into a plan a family can follow. Today you read a confirmation and write the itinerary.',
        board: {
          title: 'ARAB 104 · On the job: the itinerary',
          lines: [
            'تَأْكِيد الْحَجْز   booking confirmation',
            'جَوَاز السَّفَر   passport',
            'مِنْ … إِلَى …   from … to …',
            'رِحْلَة · بَوَّابَة · رَصِيف',
          ],
        },
      },
      { say: 'The case. Abu Karim’s cousin flies to Amman on Thursday for a spice fair. You have his confirmation, and you must write his day in Arabic and English.' },
      {
        say: 'Here is what the confirmation shows. Read it in a fixed order: from where to where, then when, then where to go, then what to bring.',
        board: {
          title: 'The confirmation',
          lines: [
            'مِنْ: الْقَاهِرَة   إِلَى: عَمَّان',
            'يَوْم الْخَمِيس · ١٠:١٥ صَبَاحًا',
            'بَوَّابَة رَقْم ٧',
            'Bring: جَوَاز السَّفَر',
          ],
        },
      },
      { phrase: { text: 'مِنَ الْقَاهِرَة إِلَى عَمَّان', say: 'mina l-qāhira ilā ʿammān · MI-na l-QAA-hi-ra i-LAA ʿam-MAAN', means: 'From Cairo to Amman' } },
      { phrase: { text: 'الرِّحْلَة يَوْم الْخَمِيس صَبَاحًا', say: 'ar-riḥla yawm al-khamīs ṣabāḥan · ar-RIH-la YOWM al-kha-MEES sa-BAA-han', means: 'The flight is on Thursday morning' } },
      { say: 'مِنْ is “from” and إِلَى is “to.” These two words tell the whole story of any trip, and they are the first thing to read on any booking.' },
      { say: 'Your tools: the airline or train website, most of which offer an Arabic page; a map app’s transit view; a calendar; and a clear note for the traveler.' },
      { say: 'A booking may show a passport number. Never post it, send it to a chat group or write it on the itinerary. Private details stay private.' },
      { phrase: { text: 'بَوَّابَة رَقْم سَبْعَة', say: 'bawwāba raqm sabʿa · baw-WAA-ba RAQM SAB-ʿa', means: 'Gate number seven' } },
      {
        say: 'Now the itinerary. Each line is one step: the flight first, then the way from the airport to the hotel. Arabic first, English under it.',
        board: {
          title: 'The itinerary',
          lines: [
            'الْخَمِيس: الرِّحْلَة مِنَ الْقَاهِرَة إِلَى عَمَّان',
            'السَّاعَة ١٠:١٥ صَبَاحًا · بَوَّابَة رَقْم ٧',
            'مِنَ الْمَطَار إِلَى الْفُنْدُق: سَيَّارَة أُجْرَة',
            'English under each line.',
          ],
        },
      },
      {
        check: {
          ask: 'A confirmation says مِنْ: عَمَّان إِلَى: الْقَاهِرَة. Where does the trip start?',
          replies: ['Cairo', 'Amman', 'The hotel'],
          right: 1,
          why: 'Min is “from,” so the trip starts in Amman and ends in Cairo. Mixing the two is the commonest error in a plan.',
        },
      },
      { phrase: { text: 'أَيْنَ الْبَوَّابَة؟', say: 'ayna l-bawwāba · AY-na l-baw-WAA-ba', means: 'Where is the gate?' } },
      { say: 'Read the booking twice: once for the facts, once for slips that hurt, such as a day that is off by one or a morning that is really evening.' },
      { speak: { text: 'جَوَاز السَّفَر', say: 'jawāz as-safar · ja-WAAZ as-SA-far', means: 'The passport' } },
      { say: 'جَوَاز السَّفَر is an idafa: the document of the travel. Passports are checked at the gate, so an itinerary always says to bring one.' },
      { speak: { text: 'مِنَ الْمَطَار إِلَى الْفُنْدُق', say: 'mina l-maṭār ilā l-funduq · MI-na l-ma-TAAR i-LAA l-FUN-dooq', means: 'From the airport to the hotel' } },
      { speak: { text: 'بِكَمْ إِلَى الْفُنْدُق؟', say: 'bikam ilā l-funduq · bi-KAM i-LAA l-FUN-dooq', means: 'How much to the hotel?' } },
      {
        say: 'Standards. Copy times and gates from the official page, not memory, and write that gates can change. For dates, give day names and digits.',
        board: {
          title: 'Check before you send',
          lines: [
            '1  From and to the right way round?',
            '2  Day, time, صَبَاحًا or مَسَاءً kept together?',
            '3  Gate and time copied from the official page',
            '4  Private details left out',
          ],
        },
      },
      {
        check: {
          ask: 'Your notes say gate 7, but the airport screen on the day says gate 9. Which do you trust?',
          replies: ['Your notes', 'The airport screen', 'The first one you read', 'The smaller number'],
          right: 1,
          why: 'Gates change, and the official screen is current. Your notes were right when you wrote them, which may be hours ago.',
        },
      },
      { say: 'The result goes to the traveler: a half-page plan in order, with one line on what to check on the day. People act on it, so be exact.' },
      {
        lab: {
          title: 'Reading Abu Karim’s booking',
          at: 2,
          intro: 'Come to the spice stall. Abu Karim has spread his cousin’s confirmation on the counter. Read it with me, and then plan the day.',
          steps: [
            { do: 'Read the route', see: 'The confirmation says مِنَ الْقَاهِرَة إِلَى عَمَّان. The trip starts in Cairo and ends in Amman, on Thursday.' },
            {
              do: 'Read the time',
              ask: 'It says ١٠:١٥ صَبَاحًا. Which time is that?',
              replies: ['10:15 a.m.', '10:15 p.m.', '1:15 a.m.'],
              right: 0,
              why: 'The digits ١٠:١٥ are 10:15, and صَبَاحًا keeps it in the morning.',
            },
            {
              do: 'Order the itinerary',
              ask: 'Which line belongs FIRST in the itinerary?',
              replies: ['The taxi’s price', 'The flight: from, to, day and time', 'The hotel’s name'],
              right: 1,
              why: 'The flight is the first step of the day. The airport-to-hotel line comes after it.',
            },
            {
              do: 'Plan the taxi',
              ask: 'He needs a taxi from the airport to the hotel. Which line do you write?',
              replies: ['مِنَ الْفُنْدُق إِلَى الْمَطَار: حَافِلَة', 'الْفُنْدُق بِجَانِب الْمَطَار', 'مِنَ الْمَطَار إِلَى الْفُنْدُق: سَيَّارَة أُجْرَة'],
              right: 2,
              why: 'From the airport to the hotel, by taxi: مِنَ الْمَطَار إِلَى الْفُنْدُق. The first reverses the trip and the second states a place, not a ride.',
            },
          ],
          record: 'Write the itinerary’s four lines in Arabic, and the English under each.',
          after: 'A confirmation read, an itinerary in order and every time checked. That is a real plan.',
        },
      },
      {
        listen: {
          text: 'الْقِطَار مِنَ الْقَاهِرَة إِلَى الْإِسْكَنْدَرِيَّة',
          ask: 'The station announces this. What is the train’s route?',
          replies: ['Cairo to Alexandria', 'Alexandria to Cairo', 'Cairo to the airport'],
          right: 0,
          why: 'Min is “from” and ilā is “to.” So it goes from Cairo to Alexandria.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “The flight is from Cairo to Amman.”', accept: [...arabic('الرحلة من القاهرة إلى عمان'), ...roman('{ar-|al-|}riḥla min {al-|l-}qāhira ilā ʿammān')], hint: 'the flight + min + Cairo + ilā + Amman' } },
      { translate: { ask: 'Write in Arabic or romanization: “Where is the gate?”', accept: [...arabic('أين البوابة'), ...roman('{ay|ai}n{a|} {al-|l-}bawwāba{h|}')], hint: 'ayna + the gate' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four things every line of an itinerary needs, and what to check before you send it.',
          example: 'From, to, day, time. Check: the right way round, the morning or evening, the official gate.',
        },
      },
      { say: 'Next time: bilingual signs, and what a beginner must hand to a fluent reader. Good work today.' },
    ],
    recap: [
      'Read a booking in order: مِنْ … إِلَى …, the day and time, the gate, and what to bring such as جَوَاز السَّفَر.',
      'An itinerary puts the flight first and each step on its own line, with English under the Arabic.',
      'Copy times and gates from the official page, and remember gates and times can change on the day.',
      'Keep private details, like passport numbers, out of the itinerary and out of any chat.',
    ],
    words: [
      { term: 'رِحْلَة (riḥla)', means: 'trip, flight', say: 'RIH-la' },
      { term: 'بَوَّابَة (bawwāba)', means: 'gate', say: 'baw-WAA-ba' },
      { term: 'حَجْز (ḥajz)', means: 'booking, reservation', say: 'HAJZ' },
      { term: 'تَأْكِيد (taʾkīd)', means: 'confirmation', say: 'taʾ-KEED' },
      { term: 'جَوَاز السَّفَر (jawāz as-safar)', means: 'the passport', say: 'ja-WAAZ as-SA-far' },
      { term: 'سَفَر (safar)', means: 'travel', say: 'SA-far' },
      { term: 'مَطَار (maṭār)', means: 'airport', say: 'ma-TAAR' },
      { term: 'عَمَّان (ʿammān)', means: 'Amman', say: 'ʿam-MAAN' },
    ],
    homework: {
      deed: 'Write a one-page itinerary in Arabic and English from a real timetable',
      how: '1. Open a public train, bus or flight timetable, or a transit map, for a trip you might take. Do not buy anything.\n2. Copy the from, the to, the day and the time. Check the times on the official page.\n3. Write the itinerary in Arabic, five lines at most, with English under each line: the trip first, then how you get to your lodging.\n4. Add one line: gates and times can change, check on the day.\n5. Leave out any private details. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'arab104-12',
    title: 'On the job: bilingual signs and a safe handoff',
    minutes: 14,
    goals: [
      'Draft the four basic signs and a safety sign in Arabic',
      'Make Arabic text join and read right to left in a document',
      'Hand a draft to a manager and ask for a fluent reader’s check',
    ],
    steps: [
      {
        say: 'مَرْحَبًا! Clinics, libraries and shops often need bilingual signs. Today you draft a set and learn what a beginner must not do alone.',
        board: {
          title: 'ARAB 104 · On the job: bilingual signs',
          lines: [
            'لَافِتَة   a sign',
            'مَخْرَج الطَّوَارِئ   emergency exit',
            'خَطَر   danger',
            'A fluent reader checks it before it goes up.',
          ],
        },
      },
      { say: 'The case. A community center asks you to draft four signs: entrance, exit, open and closed. Your manager will put them up, so they must be right.' },
      {
        say: 'You know all four words. Write each large, with the English under it, and keep the Arabic exactly as people print it on real signs.',
        board: {
          title: 'The four signs',
          lines: [
            'مَدْخَل   Entrance',
            'مَخْرَج   Exit',
            'مَفْتُوح   Open',
            'مُغْلَق   Closed',
          ],
        },
      },
      { phrase: { text: 'لَافِتَة', say: 'lāfita · LAA-fi-ta', means: 'A sign' } },
      { phrase: { text: 'مَخْرَج الطَّوَارِئ', say: 'makhraj aṭ-ṭawāriʾ · MAKH-raj aṭ-ṭa-WAA-riʾ', means: 'Emergency exit' } },
      { say: 'طَوَارِئ is “emergencies,” so مَخْرَج الطَّوَارِئ is an idafa: the exit of the emergencies. Safety wording follows local rules; do not invent it.' },
      { phrase: { text: 'مَمْنُوع التَّدْخِين', say: 'mamnūʿ at-tadkhīn · mam-NOOʿ at-tad-KHEEN', means: 'No smoking' } },
      { phrase: { text: 'خَطَر', say: 'khaṭar · kha-TAR', means: 'Danger' } },
      { say: 'Your tools: a word processor with right-to-left text on, a plain bold Arabic font, big letters and a dictionary. Add an Arabic keyboard.' },
      {
        say: 'The commonest error on real signs is broken text: letters standing apart, or words in the wrong order. Check four things.',
        board: {
          title: 'Making Arabic text work',
          lines: [
            '1  Set the paragraph to right-to-left',
            '2  Letters must join: مدخل, not م د خ ل',
            '3  Digits and English words can flip: re-read them',
            '4  Print one copy and read it from across the room',
          ],
        },
      },
      { say: 'You learned in ARAB 102 why joining matters: the same letter changes shape inside a word. A sign with apart letters looks like a child wrote it.' },
      {
        check: {
          ask: 'You type مفتوح and the letters appear apart, م ف ت و ح. What should you do?',
          replies: ['Print it anyway', 'Turn on right-to-left and check that the letters join', 'Add spaces between them'],
          right: 1,
          why: 'Apart letters mean the program is not set up for Arabic. Fix the direction and the font before printing.',
        },
      },
      {
        say: 'Standards. A sign about safety, law or medicine must be checked by a qualified translator or a fluent reader. You are a helper, not the final word.',
        board: {
          title: 'What a beginner hands over',
          lines: [
            'Entrance, exit, open, closed: draft, then get it read.',
            'Fire, medical, legal, danger: always a professional.',
            'Say what you are sure of and what you are not.',
          ],
        },
      },
      { say: 'A machine translation is a fair draft for a long sentence, but a sign has two or three words. Check each word, and match how real signs are worded.' },
      { speak: { text: 'مَفْتُوح مِنَ التَّاسِعَة إِلَى الْخَامِسَة', say: 'maftūḥ mina t-tāsiʿa ilā l-khāmisa · maf-TOOH MI-na t-TAA-si-ʿa i-LAA l-KHAA-mi-sa', means: 'Open from nine to five' } },
      { speak: { text: 'مُغْلَق يَوْم الْجُمُعَة', say: 'mughlaq yawm al-jumuʿa · MUGH-laq YOWM al-JUM-ʿa', means: 'Closed on Friday' } },
      { speak: { text: 'مَخْرَج الطَّوَارِئ', say: 'makhraj aṭ-ṭawāriʾ · MAKH-raj aṭ-ṭa-WAA-riʾ', means: 'Emergency exit' } },
      {
        check: {
          ask: 'The center wants a fire-safety notice in Arabic. What do you do?',
          replies: ['Use the first online translation', 'Translate it yourself and print it', 'Draft it, then ask a qualified translator or fluent reader to check it'],
          right: 2,
          why: 'A wrong word on a fire notice can hurt people. A professional or a fluent reader checks any safety text.',
        },
      },
      { say: 'The result is a handoff. Send your manager the draft, say what you are sure of, and ask for a fluent reader before printing.' },
      {
        say: 'Here is the email. It is short, says what is attached, and says you are a beginner. Managers trust people who know where their knowledge ends.',
        board: {
          title: 'The handoff email',
          lines: [
            'Subject: Draft signs, please review before printing',
            'Attached: four signs in Arabic and English.',
            'I am a beginner in Arabic. Please have a fluent',
            'reader check them before they go up.',
            'Words used: entrance, exit, open, closed.',
          ],
        },
      },
      {
        lab: {
          title: 'Lettering the signs',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin letters signs the way her father did. Help her draft the set and check each sign before it goes up.',
          steps: [
            { do: 'Letter the entrance', see: 'Yasmin letters مَدْخَل in big script. She says: a sign is read from far away, so make the letters big and the lines few.' },
            {
              do: 'Letter the closed sign',
              ask: 'She has written مفتوح for “Open.” Which sign says “Closed”?',
              replies: ['مغلق', 'مدخل', 'ممنوع'],
              right: 0,
              why: 'Mughlaq is closed. مدخل is the entrance, and ممنوع means forbidden.',
            },
            {
              do: 'Choose the fire door',
              ask: 'Which sign belongs on the door people use to get out in a fire?',
              replies: ['مدخل', 'مفتوح', 'مخرج الطوارئ'],
              right: 2,
              why: 'Makhraj aṭ-ṭawāriʾ is the emergency exit. مدخل is an entrance, and مفتوح only says open.',
            },
            {
              do: 'Check the marks',
              ask: 'Should the signs carry vowel marks?',
              replies: ['No: real signs are usually bare', 'Yes, on every letter', 'Only on the digits'],
              right: 0,
              why: 'Real signs are usually written without vowel marks, and readers know the words. Get it checked, since bare words hide mistakes.',
            },
          ],
          record: 'Write the handoff email in your own words, in English, with what you are sure of and what you want checked.',
          after: 'Four signs drafted, one safety word flagged and a handoff ready. That is a trustworthy beginner.',
        },
      },
      {
        listen: {
          text: 'مَمْنُوع التَّدْخِين فِي الْمَكْتَبَة',
          ask: 'You read this sign aloud. What does it say?',
          replies: ['No smoking in the library', 'The library is closed', 'The library is open'],
          right: 0,
          why: 'Mamnūʿ at-tadkhīn is “no smoking,” and fī l-maktaba is “in the library.”',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “Emergency exit.”', accept: [...arabic('مخرج الطوارئ'), ...roman('makhraj {aṭ-|ṭ-}ṭawāri{ʾ|}')], hint: 'makhraj + the emergencies' } },
      { translate: { ask: 'Write in Arabic or romanization: “No smoking.”', accept: [...arabic('ممنوع التدخين'), ...roman('mamnūʿ {at-|t-}tadkhīn')], hint: 'mamnūʿ + the smoking' } },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what do you do before a sign about safety goes up?',
          look: ['fluent', 'translator', 'check', 'not alone'],
          model: 'I draft it, say honestly that I am a beginner and ask a qualified translator or a fluent reader to check it before it is printed. I never put up a safety sign on my own.',
        },
      },
      { say: 'That ends unit three. You have worked at a desk, a front desk, a travel plan and a sign. Next you take it into your own project.' },
    ],
    recap: [
      'Draft a basic set of signs: مَدْخَل, مَخْرَج, مَفْتُوح, مُغْلَق, and for safety مَخْرَج الطَّوَارِئ, مَمْنُوع التَّدْخِين, خَطَر.',
      'Make Arabic text work: right-to-left direction, joined letters, digits and English checked, and a printed copy read from far away.',
      'Safety, legal and medical text always gets a qualified translator or a fluent reader. A beginner drafts and hands over.',
      'A handoff email is short: what is attached, what you are sure of, and what you want checked.',
    ],
    words: [
      { term: 'لَافِتَة (lāfita)', means: 'a sign, a notice board', say: 'LAA-fi-ta' },
      { term: 'طَوَارِئ (ṭawāriʾ)', means: 'emergencies', say: 'ta-WAA-riʾ' },
      { term: 'مَخْرَج الطَّوَارِئ (makhraj aṭ-ṭawāriʾ)', means: 'emergency exit', say: 'MAKH-raj at-ta-WAA-riʾ' },
      { term: 'خَطَر (khaṭar)', means: 'danger', say: 'kha-TAR' },
      { term: 'تَدْخِين (tadkhīn)', means: 'smoking', say: 'tad-KHEEN' },
      { term: 'مُتَرْجِم (mutarjim)', means: 'translator', say: 'mu-TAR-jim' },
      { term: 'مُرَاجَعَة (murājaʿa)', means: 'review, check', say: 'mu-raa-JA-ʿa' },
      { term: 'مَفْتُوح (maftūḥ)', means: 'open', say: 'maf-TOOH' },
      { term: 'مُغْلَق (mughlaq)', means: 'closed', say: 'MUGH-laq' },
    ],
    homework: {
      deed: 'Draft four bilingual signs and have a fluent reader check them',
      how: '1. Pick four signs for a place you know, such as a club room or a study space: entrance, exit, open and closed. Do not put them up in a public building.\n2. Type them in a word processor with right-to-left direction on, large and bold, English under each. Check that the letters join.\n3. Print one copy, or write by hand, and read it from across the room.\n4. Ask a fluent speaker, such as a teacher, a friend or a language-exchange partner, to check the signs and note any fix.\n5. Write the short handoff email. Keep the signs, the corrections and the email.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'arab104-13',
    title: 'Project: plan your getting-around guide',
    minutes: 13,
    goals: [
      'Choose a place and shrink the project until it can be finished',
      'List the places and routes, and sort the Arabic words you own from those you must look up',
      'Check a word in two places before you use it',
    ],
    steps: [
      {
        say: 'مَرْحَبًا! For four lessons you build one thing and keep it: a bilingual getting-around guide to a place you know. Today you plan it.',
        board: {
          title: 'ARAB 104 · Project: your getting-around guide',
          lines: [
            'One place you know, one page, two languages',
            '6 places · 3 routes · 1 timetable line · 4 signs',
            'And a 90-second recording of you reading a route',
          ],
        },
      },
      { say: 'A project is only real if it can be finished. So we shrink it on purpose. One page, not a book. Six places, not sixty.' },
      {
        say: 'Here is the finish line. When these five things are done, the guide is done. Planning means knowing exactly what “done” looks like before you start.',
        board: {
          title: 'The finish line',
          lines: [
            '1  A sketch map with six places named in Arabic',
            '2  Three routes of three steps each',
            '3  Opening hours of one place, in Arabic',
            '4  One real bus or train line from a timetable',
            '5  Four signs, and one recording of a route',
          ],
        },
      },
      { phrase: { text: 'هَذَا دَلِيل الْجَامِعَة', say: 'hādhā dalīl al-jāmiʿa · HAA-dhaa da-LEEL al-JAA-mi-ʿa', means: 'This is the university guide' } },
      { phrase: { text: 'خَرِيطَة الْمَدِينَة', say: 'kharīṭat al-madīna · kha-REE-tat al-ma-DEE-na', means: 'The map of the city' } },
      { say: 'Choose the place. It should be public, familiar, and have six places someone could ask for: your campus, a main street, a library district.' },
      { say: 'Not your home address. A guide may be shared, so it should never show where you live. Pick a place anyone could walk to.' },
      {
        check: {
          ask: 'You are choosing the place for your guide. Which is the best choice?',
          replies: ['A place you have never seen', 'Your home and its address', 'A public place you know well, like a campus or a main street', 'A city on another continent'],
          right: 2,
          why: 'You must be able to test the guide on real streets, and it must be safe to share. A public place you know gives you both.',
        },
      },
      {
        say: 'Step one is a word list. Write the six places in English, then mark which Arabic words you already know. You own more than you think.',
        board: {
          title: 'Words you already own',
          lines: [
            'مَكْتَبَة · مَطْعَم · مَخْبَز · فُنْدُق',
            'مَحَطَّة · مَطَار · دُكَّان · بَيْت',
            'مَكْتَب الْبَرِيد · مَوْقِف الْحَافِلَات',
            'Look up only what is missing, one word at a time.',
          ],
        },
      },
      { say: 'To look up a word, use a dictionary, then check it a second time on a real sign or page. A machine translation is a hint, never proof.' },
      { phrase: { text: 'أَكْتُب دَلِيل الْمَدِينَة', say: 'aktub dalīl al-madīna · AK-tub da-LEEL al-ma-DEE-na', means: 'I am writing the city guide' } },
      { phrase: { text: 'أَيْنَ مَكْتَب الْبَرِيد؟', say: 'ayna maktab al-barīd · AY-na MAK-tab al-ba-REED', means: 'Where is the post office?' } },
      { say: 'Questions like this are what your guide answers. Write down the five questions a visitor would really ask, and let them decide what goes on the page.' },
      { speak: { text: 'أَيْنَ الْمَكْتَبَة؟', say: 'ayna l-maktaba · AY-na l-MAK-ta-ba', means: 'Where is the library?' } },
      {
        check: {
          ask: 'Which project is small enough to finish in four short sittings?',
          replies: ['A guide to every street in your city', 'One page: six places, three routes, a timetable, four signs', 'A full Arabic course', 'A dictionary of five hundred words'],
          right: 1,
          why: 'A finished small thing beats an unfinished big one. The others would take months.',
        },
      },
      {
        say: 'Now the plan itself, on one sheet. The routes must be short: three steps each, so a visitor can hold one in their head.',
        board: {
          title: 'The plan sheet',
          lines: [
            'Places: 1 ___ 2 ___ 3 ___ 4 ___ 5 ___ 6 ___',
            'Routes: A → B · A → C · B → D',
            'Hours: which place, which days, which times',
            'Timetable: one real line, with the real source',
          ],
        },
      },
      { speak: { text: 'مَحَطَّة الْقِطَار أَمَام الْمَكْتَبَة', say: 'maḥaṭṭat al-qiṭār amām al-maktaba · ma-ha-TTAT al-qi-TAAR a-MAAM al-MAK-ta-ba', means: 'The train station is in front of the library' } },
      { speak: { text: 'اِذْهَب مُسْتَقِيمًا ثُمَّ اِنْعَطِف يَسَارًا', say: 'idhhab mustaqīman thumma inʿaṭif yasāran', means: 'Go straight, then turn left' } },
      {
        check: {
          ask: 'An online translation gives you an Arabic word for a place. What should you do before using it?',
          replies: ['Use it as it is', 'Check it in a dictionary and on a real sign or page', 'Change its vowels', 'Ask nobody'],
          right: 1,
          why: 'A translation tool can be wrong, especially for names of places. Two checks, one in a dictionary and one on something real, are cheap insurance.',
        },
      },
      { say: 'Last, the calendar. Four sittings, one for each step: plan, make, check, finish. Put them on your calendar now with a day and an hour.' },
      { say: 'Yasmin has a blank page at the reed pen desk. A page in Arabic reads from the right, so a good layout starts with that. Come and plan it with her.' },
      {
        lab: {
          title: 'Planning the page',
          at: 1,
          intro: 'Come to the reed pen desk. Yasmin has laid out a blank sheet. Let us plan the page before you write a word.',
          steps: [
            { do: 'Turn the page', see: 'Yasmin says an Arabic page reads from the right, so the title goes at the top right and the first item on the right-hand side.' },
            {
              do: 'Place the title',
              ask: 'Where should the title of your guide sit on the page?',
              replies: ['Top right', 'Bottom left', 'The middle'],
              right: 0,
              why: 'Arabic starts at the right, so the title belongs at the top right, where the eye begins.',
            },
            {
              do: 'Choose the places',
              ask: 'You have room for six places on the map. How should you choose them?',
              replies: ['The six places visitors ask for most', 'The six with the shortest names', 'The first six that come to mind'],
              right: 0,
              why: 'A guide is for the visitor. The places they ask for most are the ones that must be on it.',
            },
            {
              do: 'Plan the English',
              ask: 'Where should the English go?',
              replies: ['Instead of the Arabic', 'Under each Arabic line, a little smaller', 'On a separate page nobody sees'],
              right: 1,
              why: 'Both languages go together, so a reader can check one against the other. Arabic stays the main line.',
            },
          ],
          record: 'Sketch your page: where the title, the map, the routes, the hours, the timetable and the signs will go.',
          after: 'A page planned before a word is written. That is how projects get finished.',
        },
      },
      {
        listen: {
          text: 'هَذَا دَلِيل الْجَامِعَة',
          ask: 'A student shows you a page and says this. What is it?',
          replies: ['A university guide', 'A train ticket', 'A taxi'],
          right: 0,
          why: 'Dalīl is “guide,” so dalīl al-jāmiʿa is the university guide.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “This is the university guide.”', accept: [...arabic('هذا دليل الجامعة'), ...roman('hādhā dalīl {al-|l-}jāmiʿa{h|}')], hint: 'hādhā + guide + the university' } },
      { translate: { ask: 'Write in Arabic or romanization: “The map of the city.”', accept: [...arabic('خريطة المدينة'), ...roman('kharīṭa{t|} {al-|l-}madīna{h|}')], hint: 'a map + the city, as an idafa' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your plan: the place you chose, the six places on its map and the three routes.',
          example: 'My campus. Library, café, bookstore, gym, bus stop, main gate. Gate → library, library → café, bus stop → gym.',
        },
      },
      { say: 'Next you do the work: you fill the page, from frames you can reuse. Good planning today.' },
    ],
    recap: [
      'Shrink the project on purpose: one page, six places, three routes of three steps, hours, one timetable line, four signs and a recording.',
      'Choose a public place you know well, and never put your home or personal details in a guide you may share.',
      'Sort words: the ones you own from ARAB 101–104, and the ones to look up. Check each in a dictionary and on a real sign.',
      'Plan the page before writing: the title at the top right, six chosen places, English under each Arabic line.',
    ],
    words: [
      { term: 'دَلِيل (dalīl)', means: 'a guide', say: 'da-LEEL' },
      { term: 'جَامِعَة (jāmiʿa)', means: 'university', say: 'JAA-mi-ʿa' },
      { term: 'مَشْرُوع (mashrūʿ)', means: 'a project', say: 'mash-ROOʿ' },
      { term: 'خُطَّة (khuṭṭa)', means: 'a plan', say: 'KHUT-ta' },
      { term: 'قَائِمَة (qāʾima)', means: 'a list', say: 'QAA-ʾi-ma' },
      { term: 'كَلِمَة (kalima)', means: 'a word', say: 'KA-li-ma' },
      { term: 'زُوَّار (zuwwār)', means: 'visitors', say: 'zuw-WAAR' },
      { term: 'خَرِيطَة (kharīṭa)', means: 'map', say: 'kha-REE-ta' },
    ],
    homework: {
      deed: 'Plan your guide: choose a place, list six places, look up the words',
      how: '1. Choose a public place you know well and can walk, such as your campus or a main street.\n2. On one sheet, list six places a visitor would ask for and three routes between them, in English.\n3. Write the Arabic beside each place you already know. Look up the others in a dictionary such as Wiktionary and check each on a real sign or page.\n4. Pick one real bus or train line and find its timetable.\n5. Put the four sittings of the project in your calendar. Keep the plan sheet.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'arab104-14',
    title: 'Project: write the guide, from frames',
    minutes: 14,
    goals: [
      'Fill four sentence frames to write places, routes, hours and a timetable',
      'Draw a clean map with Arabic names and numbered steps',
      'Record one route aloud and note the words you stumbled on',
    ],
    steps: [
      {
        say: 'مَرْحَبًا! Today you do the work. The trick is sentence frames: a sentence with blanks. You fill them from your plan, and you make fewer slips.',
        board: {
          title: 'ARAB 104 · Project: making the guide',
          lines: [
            'Frames: where · route · hours · timetable',
            'Write simple. Check every word.',
            'One idea a line.',
          ],
        },
      },
      {
        say: 'Four frames cover your whole page. Copy them onto your plan sheet and fill the blanks.',
        board: {
          title: 'Four frames',
          lines: [
            'A  ___ بِجَانِب ___        where',
            'B  اِذْهَب مُسْتَقِيمًا إِلَى ___ ثُمَّ اِنْعَطِف ___',
            'C  ___ مَفْتُوحَة مِنَ ___ إِلَى ___        hours',
            'D  الْحَافِلَة فِي السَّاعَة ___        timetable',
          ],
        },
      },
      { phrase: { text: 'الْمَقْهَى بِجَانِب الْمَكْتَبَة', say: 'al-maqhā bi-jānib al-maktaba · al-MAQ-haa bi-JAA-nib al-MAK-ta-ba', means: 'The café is next to the library' } },
      { phrase: { text: 'اِذْهَب مُسْتَقِيمًا إِلَى الْمَكْتَبَة ثُمَّ اِنْعَطِف يَمِينًا', say: 'idhhab mustaqīman ilā l-maktaba thumma inʿaṭif yamīnan', means: 'Go straight to the library, then turn right' } },
      { say: 'In C, match مَفْتُوح or مَفْتُوحَة to the place. Write each route with frame B, three steps, a landmark in the middle.' },
      { say: 'If a route needs five turns, split it in two with a landmark between the halves. A visitor can hold three steps; they cannot hold five.' },
      {
        check: {
          ask: 'Which frame fits “The library is open from Sunday to Thursday”?',
          replies: ['___ مَفْتُوحَة مِنَ ___ إِلَى ___', 'اِذْهَب مُسْتَقِيمًا إِلَى ___', '___ بِجَانِب ___', 'الْحَافِلَة فِي السَّاعَة ___'],
          right: 0,
          why: 'Mina … ilā is the frame for hours. The second is a route, the third says where, and the fourth is a timetable line.',
        },
      },
      { say: 'Now the map. A box for each place with its Arabic name in large, plain script. Arrows for the routes, and a number on each step.' },
      {
        say: 'A neat sketch beats a detailed one. Type with an Arabic keyboard and right-to-left direction on, or write by hand, with letters that join.',
        board: {
          title: 'Typing and sketching',
          lines: [
            'Arabic keyboard on, right-to-left on',
            'Names in big, plain script',
            'Arrows show the walk, numbers show the steps',
            'Vowel marks only on words that could be misread',
          ],
        },
      },
      { phrase: { text: 'الْحَافِلَة فِي السَّاعَة الثَّامِنَة صَبَاحًا', say: 'al-ḥāfila fī s-sāʿa ath-thāmina ṣabāḥan', means: 'The bus is at eight in the morning' } },
      { phrase: { text: 'مَفْتُوح مِنَ الْأَحَد إِلَى الْخَمِيس', say: 'maftūḥ mina l-aḥad ilā l-khamīs', means: 'Open from Sunday to Thursday' } },
      { say: 'Say each frame aloud as you fill it. Your ear catches what your eye skips, and the sentences you can say are the ones you will remember.' },
      { speak: { text: 'الْمَقْهَى بِجَانِب الْمَكْتَبَة', say: 'al-maqhā bi-jānib al-maktaba', means: 'The café is next to the library' } },
      { speak: { text: 'الْمَكْتَبَة مَفْتُوحَة مِنَ الثَّامِنَة إِلَى الْخَامِسَة', say: 'al-maktaba maftūḥa mina th-thāmina ilā l-khāmisa', means: 'The library is open from eight to five' } },
      { say: 'The timetable line uses digits and a clock time, as in unit two. Copy the time from the real source, add صَبَاحًا or مَسَاءً and name the source.' },
      {
        check: {
          ask: 'Your route has five turns. What is the best fix?',
          replies: ['Keep all five in one line', 'Split it into two routes of three steps or fewer, with a landmark between', 'Delete the route', 'Write it in English only'],
          right: 1,
          why: 'A visitor can follow three steps. Splitting at a landmark gives them a place to check they are on track.',
        },
      },
      {
        say: 'The recording makes your Arabic real. Use your phone’s voice memo. Read one route aloud, slowly, with a pause after each step. Then listen back.',
        board: {
          title: 'The recording',
          lines: [
            '1  Read the route off your page',
            '2  Slowly, with a pause after each step',
            '3  Listen back once, pen in hand',
            '4  Mark stumbles; read again until smooth',
          ],
        },
      },
      { speak: { text: 'هَلْ هَذَا صَحِيح؟', say: 'hal hādhā ṣaḥīḥ · HAL HAA-dhaa sa-HEEH', means: 'Is this right?' } },
      {
        check: {
          ask: 'You record a route and stumble on two words. What is the best next step?',
          replies: ['Delete the recording and give up', 'Note the two words and read the route again until it is smooth', 'Add more words', 'Skip the recording'],
          right: 1,
          why: 'Stumbles are information. Practice those two words, then record again.',
        },
      },
      { say: 'Always keep a copy of your first version before you change anything. If a fix makes a line worse, you can go back.' },
      { say: 'Let us rehearse on the demonstration table. I have a sample page with six boxes. Fill it with the frames, then do the same on your own page.' },
      {
        lab: {
          title: 'Filling the frames',
          at: 0,
          intro: 'Come to the demonstration table. A sample campus page lies here with six empty boxes. Use the four frames to fill it.',
          steps: [
            { do: 'Read the map', see: 'The sample map has a bakery beside the library, the library open Sunday to Thursday, and a bus at eight. You will write each as a frame.' },
            {
              do: 'Fill frame A',
              ask: 'The bakery stands beside the library. Which line fills frame A?',
              replies: ['الْمَخْبَز خَلْف الْمَكْتَبَة', 'الْمَخْبَز بِجَانِب الْمَكْتَبَة', 'الْمَكْتَبَة فِي الْمَخْبَز'],
              right: 1,
              why: 'Bi-jānib is “next to.” The others put the bakery behind the library or the library inside the bakery.',
            },
            {
              do: 'Fill frame C',
              ask: 'The library is open from Sunday to Thursday. Which line fills frame C?',
              replies: ['الْمَكْتَبَة مَفْتُوحَة مِنَ الْأَحَد إِلَى الْخَمِيس', 'الْمَكْتَبَة مُغْلَقَة مِنَ الْأَحَد إِلَى الْخَمِيس', 'الْمَكْتَبَة مَفْتُوحَة يَوْم الْجُمُعَة'],
              right: 0,
              why: 'Maftūḥa is “open,” and mina l-aḥad ilā l-khamīs is “from Sunday to Thursday.” The second says closed, the third says Friday.',
            },
            {
              do: 'Order the page',
              ask: 'Which part of the page should a visitor see first?',
              replies: ['The map with the numbered steps', 'The credits', 'The timetable footnote'],
              right: 0,
              why: 'A visitor needs to find a place. The map with numbered steps does that first; the rest supports it.',
            },
          ],
          record: 'Fill frames A to D for one place on your own plan, and read them aloud.',
          after: 'Six boxes filled from four frames, and each line checked. Now do it on your own page.',
        },
      },
      {
        listen: {
          text: 'الْحَافِلَة فِي السَّاعَة الثَّامِنَة صَبَاحًا',
          ask: 'You hear this at a stop. When does the bus come?',
          replies: ['At eight in the morning', 'At eight in the evening', 'At six in the morning'],
          right: 0,
          why: 'Ath-thāmina is the eighth hour and ṣabāḥan is the morning, so the bus is at eight a.m.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “The café is next to the library.”', accept: [...arabic('المقهى بجانب المكتبة'), ...roman('{al-|l-}maqhā bi-jānib {al-|l-}maktaba{h|}')], hint: 'the café + bi-jānib + the library' } },
      { translate: { ask: 'Write in Arabic or romanization: “The library is open.”', accept: [...arabic('المكتبة مفتوحة'), ...roman('{al-|l-}maktaba{h|} maftūḥa{h|}')], hint: 'the library + maftūḥa (feminine)' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one finished route in frame B, and the frame you find hardest to fill and why.',
          example: 'اِذْهَب مُسْتَقِيمًا إِلَى الْمَكْتَبَة ثُمَّ اِنْعَطِف يَمِينًا. Hardest: C, because of the clock times.',
        },
      },
      { say: 'Next time you check it, with a friend as your tester. Good work today.' },
    ],
    recap: [
      'Four frames cover the page: where (بِجَانِب), a route (اِذْهَب … ثُمَّ اِنْعَطِف …), hours (مِنَ … إِلَى …) and a timetable line (فِي السَّاعَة …).',
      'Keep routes to three steps with a landmark; split a long one in two.',
      'Make the map simple: a box and an Arabic name for each place, arrows for the walk, numbers for the steps.',
      'Record one route aloud, listen back, mark stumbles and read again until it is smooth.',
    ],
    words: [
      { term: 'خُطْوَة (khuṭwa)', means: 'a step', say: 'KHUT-wa' },
      { term: 'رَسْم (rasm)', means: 'a drawing, a sketch', say: 'RASM' },
      { term: 'مَقْهَى (maqhā)', means: 'a café', say: 'MAQ-haa' },
      { term: 'مَسَار (masār)', means: 'a route, a path', say: 'ma-SAAR' },
      { term: 'وَاضِح (wāḍiḥ)', means: 'clear', say: 'WAA-ḍih' },
      { term: 'بَسِيط (basīṭ)', means: 'simple', say: 'ba-SEET' },
      { term: 'صَوْت (ṣawt)', means: 'voice, sound', say: 'SAWT' },
      { term: 'مَفْتُوحَة (maftūḥa)', means: 'open (feminine)', say: 'maf-TOO-ha' },
    ],
    homework: {
      deed: 'Write your guide: map, three routes, hours, a timetable line, signs',
      how: '1. Draw your map: six boxes with Arabic names, arrows and numbered steps.\n2. Write three routes with frame B, three steps each, with a landmark.\n3. Write the opening hours of one place with frame C, and one real timetable line with frame D, naming the source.\n4. Add four signs: entrance, exit, open and closed.\n5. Record one route on your phone, 60 to 90 seconds, and note the words you stumbled on. Keep the page and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'arab104-15',
    title: 'Project: check it, test it, improve it',
    minutes: 14,
    goals: [
      'Run three checks on your guide: words, numbers and a real test',
      'Keep a fix log and say what went wrong and what you changed',
      'Share your work safely and take corrections well',
    ],
    steps: [
      {
        say: 'مَرْحَبًا! A first draft is never the finished guide. Today you check it, test it with a real person and fix it. That is how you improve.',
        board: {
          title: 'ARAB 104 · Project: check and improve',
          lines: [
            'Three checks: words · numbers · a real test',
            'Fresh eyes find what yours cannot.',
            'Keep the first draft and a fix log.',
          ],
        },
      },
      {
        say: 'Check one is words and shapes. It is the four-question check from unit two, plus spelling. Walk down your page with a finger and tick each line.',
        board: {
          title: 'Check 1: words and shapes',
          lines: [
            'Each place name checked in a dictionary',
            'Letters joined, text running right to left',
            'No ال on the first noun, ال on the owner',
            'Huwa or hiya by the first noun',
          ],
        },
      },
      { say: 'Check two is numbers and times. This is where a good guide goes wrong, because one digit changes a whole route or an hour.' },
      {
        say: 'Go down this list for every time and number on the page. Copy hours from the real source again, to be sure nothing changed since you wrote them.',
        board: {
          title: 'Check 2: numbers and times',
          lines: [
            'إِلَّا رُبْع belongs to the NEXT hour',
            'صَبَاحًا or مَسَاءً kept with every time',
            '٠ is a dot, ٥ is a loop',
            'Hours and timetable lines match the real source',
          ],
        },
      },
      {
        check: {
          ask: 'This class warned about two look-alike digits on timetables, a dot and a loop. Which pair?',
          replies: ['٣ and ٤', '٦ and ٩', '١ and ٢', '٠ and ٥'],
          right: 3,
          why: 'Zero is a small dot and five is a small loop, so a quick glance swaps them. Check each one slowly.',
        },
      },
      { say: 'Check three is the real test. Give your page to a friend who does not know the place and ask them to find a spot using only it. Say nothing.' },
      { say: 'Watch where they hesitate or point the wrong way. Each hesitation is a flaw in the guide, not in your friend. Write down every one.' },
      { phrase: { text: 'أَيْنَ الْخَطَأ؟', say: 'ayna l-khaṭaʾ · AY-na l-kha-TAʾ', means: 'Where is the mistake?' } },
      {
        check: {
          ask: 'During the test, your friend turns the wrong way at step two. What does that tell you?',
          replies: ['Your friend is careless', 'The guide has a flaw: add a landmark or fix the step', 'The place has moved', 'The map app is wrong'],
          right: 1,
          why: 'If a careful reader takes a wrong turn, the guide was unclear. The fix is in the page, not the reader.',
        },
      },
      { say: 'If you can, show it to a fluent speaker too, such as a teacher or a neighbor. Ask them to circle only what is wrong or unnatural.' },
      { say: 'When you share with someone you do not know, share only the page. Use a public place, not your home, and never your full name, phone or schedule.' },
      { phrase: { text: 'شُكْرًا عَلَى الْمُسَاعَدَة', say: 'shukran ʿalā l-musāʿada · SHUK-ran ʿa-LAA l-mu-SAA-ʿa-da', means: 'Thank you for the help' } },
      { phrase: { text: 'اُنْظُر إِلَى الْخَرِيطَة', say: 'unẓur ilā l-kharīṭa · UN-zur i-LAA l-kha-REE-ta', means: 'Look at the map' } },
      { phrase: { text: 'هَذَا خَطَأ', say: 'hādhā khaṭaʾ · HAA-dhaa kha-TAʾ', means: 'This is a mistake' } },
      { speak: { text: 'شُكْرًا عَلَى الْمُسَاعَدَة', say: 'shukran ʿalā l-musāʿada', means: 'Thank you for the help' } },
      { speak: { text: 'هَذَا صَحِيح', say: 'hādhā ṣaḥīḥ · HAA-dhaa sa-HEEH', means: 'This is correct' } },
      { speak: { text: 'مَرَّة ثَانِيَة، مِنْ فَضْلِك', say: 'marra thāniya, min faḍlik · MAR-ra thaa-NI-ya, min FAD-lik', means: 'Once more, please' } },
      {
        say: 'Keep a fix log. For each problem, write what went wrong and what you changed. Keep the first draft beside the new one. This log is proof of your work.',
        board: {
          title: 'The fix log',
          lines: [
            'What went wrong → what I changed',
            'Route 2: friend turned left → added a landmark',
            'Hours: ٥ read as ٠ → rewrote the digit',
            'Keep the first draft beside the new one.',
          ],
        },
      },
      {
        check: {
          ask: 'You will share your guide with a stranger online. Which choice is safe?',
          replies: ['Your home address and phone', 'The page only, with a public place and no personal details', 'Your daily schedule', 'A photo of your ID'],
          right: 1,
          why: 'The guide is the product. Your address, phone, schedule and ID are private and never needed to review a page.',
        },
      },
      { say: 'When someone points out a mistake, say thank you, write it down and change the page. Do not argue and do not take it personally.' },
      { say: 'Abu Karim loves to test things like a customer. Go to the spice stall and let him try your page, and fix what he finds.' },
      {
        lab: {
          title: 'Abu Karim tests the page',
          at: 2,
          intro: 'Come to the spice stall. Abu Karim will read your page like a customer, doing exactly what it says and nothing more.',
          steps: [
            { do: 'Follow the route', see: 'He puts a finger on the first line and does exactly what it says. He goes straight, turns left, and stops at the wrong shop.' },
            {
              do: 'Fix the route',
              ask: 'What is the best fix for the route that took him to the wrong shop?',
              replies: ['Add a landmark such as بِجَانِب الْمَخْبَز', 'Tell him to try harder', 'Remove the route'],
              right: 0,
              why: 'A landmark tells a walker they are in the right place. Without it, two shops can look the same.',
            },
            {
              do: 'Read the hours',
              ask: 'He reads ٠٥:٠٠ as five in the morning and arrives at dawn. What should the page add?',
              replies: ['A longer title', 'صَبَاحًا or مَسَاءً next to the time', 'English only'],
              right: 1,
              why: 'A time with no صَبَاحًا or مَسَاءً is a guess. Add it every time.',
            },
            {
              do: 'Plan to share',
              ask: 'He wants copies for his customers. What do you do first?',
              replies: ['Print five hundred copies', 'Have a fluent reader check the Arabic first', 'Add his phone number'],
              right: 1,
              why: 'A page handed to the public must be right. A fluent reader finds what you cannot see.',
            },
          ],
          record: 'Write three entries of your fix log: what went wrong, and what you changed.',
          after: 'A page tested like a customer, and fixed. Checking is not a punishment; it is how the work gets good.',
        },
      },
      {
        listen: {
          text: 'أَيْنَ الْخَطَأ؟',
          ask: 'A teacher says this over your page. What does she ask?',
          replies: ['Where is the mistake?', 'Where is the exit?', 'When is the meeting?'],
          right: 0,
          why: 'Al-khaṭaʾ is “the mistake,” and ayna is “where.” She wants to point at a fix.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “Where is the mistake?”', accept: [...arabic('أين الخطأ', 'أين الخطا'), ...roman('{ay|ai}n{a|} {al-|l-}khaṭaʾ')], hint: 'ayna + the mistake' } },
      { translate: { ask: 'Write in Arabic or romanization: “Thank you for the help.”', accept: [...arabic('شكرا على المساعدة', 'شكراً على المساعدة'), ...roman('shukran ʿalā {al-|l-}musāʿada{h|}')], hint: 'shukran + ʿalā + the help' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three checks you will run before you show your guide to anyone, in your own words.',
          example: 'Words and joining, then numbers with صَبَاحًا or مَسَاءً, then a silent test with a friend who does not know the place.',
        },
      },
      { say: 'Next time you finish, and learn how to show it: on a résumé, in a portfolio and in an interview. Good work today.' },
    ],
    recap: [
      'Run three checks: words and shapes, numbers and times (إِلَّا رُبْع, صَبَاحًا or مَسَاءً, ٠ and ٥), and a silent test with a real person.',
      'A wrong turn in the test means the guide has a flaw. Fix the page, not the reader.',
      'Keep a fix log: what went wrong and what you changed, beside the first draft.',
      'Share safely: the page only, a public place, no address, phone, schedule or ID. For anything public, have a fluent reader check it.',
    ],
    words: [
      { term: 'خَطَأ (khaṭaʾ)', means: 'a mistake', say: 'kha-TAʾ' },
      { term: 'تَصْحِيح (taṣḥīḥ)', means: 'a correction', say: 'tas-HEEH' },
      { term: 'مُسَاعَدَة (musāʿada)', means: 'help', say: 'mu-SAA-ʿa-da' },
      { term: 'تَجْرِبَة (tajriba)', means: 'a test, an experiment', say: 'taj-RI-ba' },
      { term: 'جَدِيد (jadīd)', means: 'new', say: 'ja-DEED' },
      { term: 'نُسْخَة (nuskha)', means: 'a copy, a version', say: 'NUS-kha' },
      { term: 'مُرَاجَعَة (murājaʿa)', means: 'a review, a check', say: 'mu-raa-JA-ʿa' },
      { term: 'صَحِيح (ṣaḥīḥ)', means: 'correct', say: 'sa-HEEH' },
    ],
    homework: {
      deed: 'Check your guide, test it on a friend and fix what you find',
      how: '1. Run check one and check two on every line of your page, with a finger, and tick each line.\n2. Give the page to a friend who does not know the place. Ask them to find two spots using only the guide. Say nothing and write down where they hesitate.\n3. Optional: ask a fluent speaker, such as a teacher or language-exchange partner, to circle what is wrong. Share only the page.\n4. Write a fix log of at least three entries and make a second version, keeping the first.\n5. Keep both versions and the log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'arab104-16',
    title: 'Project: finish it, show it, name it',
    minutes: 13,
    goals: [
      'Finish the guide, save it and check it against a final list',
      'Describe the project honestly on a résumé and a portfolio page',
      'Tell its story in thirty seconds, and know what to study next',
    ],
    steps: [
      {
        say: 'مَرْحَبًا! Today you finish the guide, and then you learn to show it. Work that nobody sees cannot help you, so showing it is part of the project.',
        board: {
          title: 'ARAB 104 · Project: finish and show',
          lines: [
            'Final copy · recording · a place to keep it',
            'One résumé line · one portfolio page',
            'One honest thirty-second story',
          ],
        },
      },
      {
        say: 'First the finish. Read the page one last time against this list. When every box is ticked, it is done. Do not polish forever.',
        board: {
          title: 'Final checklist',
          lines: [
            'One page: six places, three routes',
            'Hours, one timetable line, four signs',
            'Every line checked, fix log kept',
            'Recording 60–90 seconds, stumbles fixed',
            'Saved as a PDF with a clear file name',
          ],
        },
      },
      { say: 'Say one thing at the end: you do not need a perfect guide, you need a finished one that you checked. Finished and checked beats perfect and hidden.' },
      { say: 'Save it as a PDF with a clear name, such as arabic-getting-around-guide. Keep the first draft and the log in the same folder.' },
      { phrase: { text: 'أَكْتُب دَلِيل الْجَامِعَة', say: 'aktub dalīl al-jāmiʿa · AK-tub da-LEEL al-JAA-mi-ʿa', means: 'I write the university guide' } },
      { phrase: { text: 'هَذَا مَشْرُوعِي', say: 'hādhā mashrūʿī · HAA-dhaa mash-roo-ʿEE', means: 'This is my project' } },
      { phrase: { text: 'أَنَا أَتَعَلَّم الْعَرَبِيَّة', say: 'anā ataʿallam al-ʿarabiyya', means: 'I am learning Arabic' } },
      { phrase: { text: 'أُحِبّ الْعَرَبِيَّة', say: 'uḥibb al-ʿarabiyya · u-HIBB al-ʿa-ra-BEE-ya', means: 'I like Arabic' } },
      { say: 'Now the showing. A portfolio can be a folder, a shared link, a simple web page or a printed sheet in a binder. Share it only with people you choose.' },
      {
        say: 'Your résumé line is short and honest. Say what you can DO, not a grade you have not earned. A line like this is believable, and that is the point.',
        board: {
          title: 'A résumé line',
          lines: [
            'Languages: Arabic — beginner (can give directions,',
            'tell time, read common signs)',
            'Project: bilingual getting-around guide to a campus,',
            'with map, 3 routes, timetable, 4 signs, recording',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest for someone who has finished a beginner class?',
          replies: ['Fluent in Arabic', 'Beginner Arabic: can ask and give directions and read common signs', 'Native-level Arabic', 'Arabic expert'],
          right: 1,
          why: 'Describe what you can do. A claim of fluency falls apart in the first real conversation and costs you trust.',
        },
      },
      {
        say: 'A portfolio page holds the PDF, the recording, and three sentences: what I made, what went wrong, and what I changed. The fix log is the best part.',
        board: {
          title: 'The portfolio page',
          lines: [
            'Title and one line about the guide',
            'The PDF and the recording',
            'What went wrong, and what I changed',
            'Next step: what I will learn',
          ],
        },
      },
      {
        check: {
          ask: 'Why keep the fix log with the guide in a portfolio?',
          replies: ['It hides your mistakes', 'It shows that you found mistakes and improved', 'It makes the page longer', 'It is required'],
          right: 1,
          why: 'Everyone makes mistakes. A fix log shows you can find them and fix them, and that is what a reader wants to see.',
        },
      },
      { say: 'In an interview, tell it as a story in four beats: the problem, what you made, one mistake and its fix, and what is next. Thirty seconds is plenty.' },
      {
        say: 'Here is one in full. Practice it aloud a few times, until it sounds like you and not like a script, and use your own details.',
        board: {
          title: 'The thirty-second story',
          lines: [
            'Problem: visitors could not find places on my campus.',
            'I made: a bilingual guide with a map and 3 routes.',
            'A mistake: a friend turned wrong; I added a landmark.',
            'Next: ARAB 201, to tell it in the past tense.',
          ],
        },
      },
      { speak: { text: 'أَتَكَلَّم الْعَرَبِيَّة قَلِيلًا', say: 'atakallam al-ʿarabiyya qalīlan · a-ta-KAL-lam al-ʿa-ra-BEE-ya qa-LEE-lan', means: 'I speak a little Arabic' } },
      { speak: { text: 'مَرْحَبًا، هَذَا دَلِيل الْجَامِعَة', say: 'marḥaban, hādhā dalīl al-jāmiʿa · MAR-ha-ban, HAA-dhaa da-LEEL al-JAA-mi-ʿa', means: 'Hello, this is the university guide' } },
      { speak: { text: 'إِلَى اللِّقَاء', say: 'ilā l-liqāʾ · i-LAA l-li-QAAʾ', means: 'See you later, goodbye' } },
      { say: 'What next? ARAB 201 gives you roots and the past tense. Between classes: ten minutes a day, a short word list and one real conversation a week.' },
      {
        check: {
          ask: 'You are asked about the project in an interview. Which is the best answer?',
          replies: ['Read the whole page aloud', 'Say it was easy', 'A thirty-second story: problem, what you made, one mistake and its fix, what is next', 'Say you cannot remember'],
          right: 2,
          why: 'A short story with a mistake in it is memorable and honest. The others are dull, boastful or empty.',
        },
      },
      { say: 'Yasmin’s father showed customers his best signs first. Let us set your guide at the demonstration table the same way, as a portfolio.' },
      {
        lab: {
          title: 'The showcase',
          at: 0,
          intro: 'Come to the demonstration table. A finished guide lies beside a binder. We will decide what goes where, as a portfolio.',
          steps: [
            { do: 'Open the binder', see: 'The binder has room for a cover note, the finished guide, the recording’s link and the fix log. Yasmin says to put your best work first.' },
            {
              do: 'Choose the first page',
              ask: 'Which belongs on the first page of the portfolio?',
              replies: ['The finished guide and a one-line summary', 'The first draft', 'A list of excuses'],
              right: 0,
              why: 'Start with the best thing, then show how you got there. The first draft belongs after it, in the log.',
            },
            {
              do: 'Choose the claim',
              ask: 'Which sentence is the best claim on the cover note?',
              replies: ['I am fluent in Arabic', 'I can give directions and read common signs in Arabic', 'I know all of Arabic'],
              right: 1,
              why: 'Name what you can do. It is true, specific and easy to check.',
            },
            {
              do: 'Share it',
              ask: 'A friend wants to share your guide with their class. What do you do?',
              replies: ['Share it after removing any personal details', 'Add your phone number first', 'Refuse always'],
              right: 0,
              why: 'Sharing is the goal. Remove anything private first, and keep the credit line.',
            },
          ],
          record: 'Write your one-line résumé claim and your thirty-second story in English.',
          after: 'A guide finished, shown and described honestly. Now it is yours to keep and to build on.',
        },
      },
      {
        listen: {
          text: 'إِلَى اللِّقَاء',
          ask: 'How does the speaker end the conversation?',
          replies: ['See you later, goodbye', 'Welcome', 'Where is it?'],
          right: 0,
          why: 'Ilā l-liqāʾ is a common farewell: until we meet again.',
        },
      },
      { translate: { ask: 'Write in Arabic or romanization: “This is my project.”', accept: [...arabic('هذا مشروعي'), ...roman('hādhā mashrūʿī')], hint: 'hādhā + my project (ـī)' } },
      { translate: { ask: 'Write in Arabic or romanization: “See you later.”', accept: [...arabic('إلى اللقاء', 'الى اللقاء'), ...roman('ilā {al-|l-}liqā{ʾ|}')], hint: 'ilā + the meeting' } },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your one-line résumé claim and the four beats of your thirty-second story.',
          example: 'Beginner Arabic: can give directions and read signs. Problem, what I made, one mistake and fix, what is next.',
        },
      },
      { say: 'That is ARAB 104, and the first year of Arabic. You can place things, give routes, fix times, read a city and finish a project. Well done.' },
    ],
    recap: [
      'Finish against a checklist, save the guide as a PDF with a clear name, and keep the first draft and the fix log beside it.',
      'A résumé line says what you can do: “Beginner Arabic: can give directions, tell time and read common signs.” Never claim fluency.',
      'A portfolio page holds the PDF, the recording, what went wrong and what you changed.',
      'Tell the project in thirty seconds: the problem, what you made, one mistake and its fix, what is next. Then take ARAB 201.',
    ],
    words: [
      { term: 'مَشْرُوعِي (mashrūʿī)', means: 'my project', say: 'mash-roo-ʿEE' },
      { term: 'أُحِبّ (uḥibb)', means: 'I like, I love', say: 'u-HIBB' },
      { term: 'إِلَى اللِّقَاء (ilā l-liqāʾ)', means: 'see you later', say: 'i-LAA l-li-QAAʾ' },
      { term: 'مِلَفّ (milaff)', means: 'a file, a folder', say: 'mi-LAFF' },
      { term: 'تَقَدُّم (taqaddum)', means: 'progress', say: 'ta-QAD-dum' },
      { term: 'مُسْتَوَى (mustawā)', means: 'level', say: 'mus-ta-WAA' },
      { term: 'عَرَبِيَّة (ʿarabiyya)', means: 'Arabic', say: 'ʿa-ra-BEE-ya' },
      { term: 'أَتَكَلَّم (atakallam)', means: 'I speak', say: 'a-ta-KAL-lam' },
    ],
    homework: {
      deed: 'Finish and save your guide, write a résumé line and tell its story aloud',
      how: '1. Go through the final checklist and tick every box. Save the guide as a PDF with a clear file name.\n2. Put the PDF, the recording, the first draft and the fix log in one folder.\n3. Write a one-line résumé claim of what you can do in Arabic, and three sentences for a portfolio page: what you made, what went wrong, what you changed.\n4. Tell the thirty-second story aloud to a friend or family member, and ask what part was clearest.\n5. Send or show the finished guide to one person you choose, with personal details removed.',
    },
  },
];

export const EXAM = [
  {
    ask: 'The restaurant stands directly in front of the hotel. Which sentence says so?',
    replies: ['الْمَطْعَم بِجَانِب الْفُنْدُق', 'الْمَطْعَم أَمَام الْفُنْدُق', 'الْمَطْعَم خَلْف الْفُنْدُق', 'الْمَطْعَم فِي الْفُنْدُق'],
    right: 1,
    why: 'أَمَام is “in front of.” بِجَانِب is next to, خَلْف is behind, and فِي is inside.',
  },
  {
    ask: 'Which sentence says “the key is in the bag”?',
    replies: ['الْمِفْتَاح عَلَى الْحَقِيبَة', 'الْمِفْتَاح بِجَانِب الْحَقِيبَة', 'الْمِفْتَاح أَمَام الْحَقِيبَة', 'الْمِفْتَاح فِي الْحَقِيبَة'],
    right: 3,
    why: 'Fī is “in.” عَلَى would put the key on top of the bag, and the others put it next to or in front of it.',
  },
  {
    ask: 'Someone asks “أَيْنَ الْمَكْتَبَة؟” Which answer is right for “It is there”?',
    replies: ['هِيَ هُنَاك', 'هُوَ هُنَاك', 'هُوَ هُنَا', 'أَنَا هُنَاك'],
    right: 0,
    why: 'مَكْتَبَة is feminine, so hiya hunāk. Huwa would be for a masculine thing, hunā is “here,” and anā is “I.”',
  },
  {
    ask: 'Which phrase means “the door of the house”?',
    replies: ['الْبَاب الْبَيْت', 'بَاب الْبَيْت', 'بَيْت الْبَاب', 'الْبَيْت بَاب'],
    right: 1,
    why: 'In an idafa the first noun takes no ال and the second has it: bāb al-bayt. بَيْت الْبَاب would be the house of the door.',
  },
  {
    ask: 'What is the difference between مَحَطَّة قِطَار and مَحَطَّة الْقِطَار?',
    replies: ['The second is a question', 'There is no difference', 'The first is “a train station,” the second “the train station”', 'The first is plural'],
    right: 2,
    why: 'The ال on the second noun makes the whole phrase definite. With no ال on either noun, it is “a train station.”',
  },
  {
    ask: 'A man tells you: “اِنْعَطِف يَمِينًا ثُمَّ اِذْهَب مُسْتَقِيمًا.” What do you do first?',
    replies: ['Go straight', 'Turn left', 'Turn right', 'Stop'],
    right: 2,
    why: 'Yamīnan is “to the right,” and thumma, “then,” says that going straight comes second.',
  },
  {
    ask: 'In a taxi, you want to know the price to the airport. Which question is right?',
    replies: ['أَيْنَ إِلَى الْمَطَار؟', 'هَلْ عِنْدِي الْمَطَار؟', 'بِكَمْ إِلَى الْمَطَار؟', 'مَمْنُوع الْمَطَار'],
    right: 2,
    why: 'Bikam is “for how much” and ilā is “to”: bikam ilā l-maṭār? The others ask where, whether you have it, or say it is forbidden.',
  },
  {
    ask: 'The word الْخَمِيس comes from خَمْسَة, five. Which day is it?',
    replies: ['Friday', 'Saturday', 'Wednesday', 'Thursday'],
    right: 3,
    why: 'Sunday is the first day, so the fifth is Thursday: al-khamīs. Friday is al-jumuʿa and Saturday is as-sabt.',
  },
  {
    ask: 'Which one says “half past six in the evening”?',
    replies: ['السَّاعَة السَّادِسَة وَالرُّبْع مَسَاءً', 'السَّاعَة السَّادِسَة وَالنِّصْف مَسَاءً', 'السَّاعَة السَّادِسَة إِلَّا رُبْع صَبَاحًا', 'السَّاعَة السَّابِعَة وَالنِّصْف صَبَاحًا'],
    right: 1,
    why: 'As-sādisa is the sixth hour, wa-n-niṣf is the half, and masāʾan is the evening. وَالرُّبْع is a quarter past, and صَبَاحًا is morning.',
  },
  {
    ask: 'A sign over a door reads ممنوع الدخول. What does it tell you?',
    replies: ['Do not go in', 'This is the exit', 'The shop is open', 'This street is long'],
    right: 0,
    why: 'Mamnūʿ is “forbidden” and ad-dukhūl is “going in”: no entry. The exit is مخرج and open is مفتوح.',
  },
  {
    ask: 'Someone asks أَيْنَ مِفْتَاح الْغُرْفَة؟ The key is under the shelf. Which answer is right?',
    replies: ['هِيَ تَحْت الرَّفّ', 'هُوَ تَحْت الرَّفّ', 'هُوَ فَوْق الرَّفّ', 'أَنَا تَحْت الرَّفّ'],
    right: 1,
    why: 'The first noun, مِفْتَاح, decides: it is masculine, so huwa. تَحْت is under, and فَوْق would put the key above the shelf.',
  },
  {
    ask: 'Which phrase is correct for “the bus station”?',
    replies: ['الْمَحَطَّة الْحَافِلَات', 'الْحَافِلَات الْمَحَطَّة', 'الْحَافِلَات مَحَطَّة', 'مَحَطَّة الْحَافِلَات'],
    right: 3,
    why: 'In an idafa the first noun takes no ال and the second one has it: maḥaṭṭat al-ḥāfilāt. The others put ال on the first noun or reverse the order.',
  },
  {
    ask: 'You are giving directions to a woman. Which one says “Turn left”?',
    replies: ['اِنْعَطِف يَسَارًا', 'اِنْعَطِف يَمِينًا', 'اِنْعَطِفِي يَسَارًا', 'اِنْعَطِفِي يَمِينًا'],
    right: 2,
    why: 'The ـِي ending is for a woman, and yasāran is “to the left.” The last one would send her right.',
  },
  {
    ask: 'What time is الثَّامِنَة إِلَّا رُبْع مَسَاءً?',
    replies: ['7:45 p.m.', '8:15 p.m.', '8:45 p.m.', '7:15 p.m.'],
    right: 0,
    why: 'Illā rubʿ is a quarter minus, taken from the next hour: eight minus a quarter is 7:45, and masāʾan makes it evening.',
  },
  {
    ask: 'A timetable board shows ١٧:٣٠. Which time is it on a 12-hour clock?',
    replies: ['7:30 a.m.', '1:30 p.m.', '5:03 p.m.', '5:30 p.m.'],
    right: 3,
    why: 'On a 24-hour clock 17 is 5 in the afternoon, so 5:30 p.m. Reading ١٧ as 7 or 1 is the slip.',
  },
  {
    ask: 'At the information desk a visitor shows you a legal letter and asks what it says. What do you do?',
    replies: ['Translate it quickly', 'Guess the main point', 'Say لَحْظَة and bring a staff member or a trained interpreter', 'Ask them to come back'],
    right: 2,
    why: 'A wrong guess about a legal letter can cost the visitor. Say one moment and bring someone qualified.',
  },
  {
    ask: 'A hotel notice says breakfast runs مِنَ السَّابِعَة إِلَى الْعَاشِرَة صَبَاحًا. A guest arrives at 10:30. What do you say?',
    replies: ['It opens in an hour', 'It has ended: breakfast finished at ten', 'It is open all day', 'It is open for one more hour'],
    right: 1,
    why: 'Ilā is “to,” so breakfast ends at the tenth hour in the morning. At 10:30 it is over.',
  },
  {
    ask: 'A booking says مِنْ: عَمَّان إِلَى: الْقَاهِرَة. Where does the trip end?',
    replies: ['Cairo', 'Amman', 'The hotel', 'The airport'],
    right: 0,
    why: 'Min is “from” and ilā is “to.” The trip starts in Amman and ends in Cairo.',
  },
  {
    ask: 'You are drafting a fire-safety sign in Arabic for a center. What is the right step?',
    replies: ['Print it at once', 'Copy the first online translation', 'Have a qualified translator or a fluent reader check it', 'Trust your memory'],
    right: 2,
    why: 'A wrong word on a safety sign can hurt people. A professional or a fluent reader checks safety text before it goes up.',
  },
  {
    ask: 'When you test your guide, a friend turns the wrong way at step two. What does that tell you?',
    replies: ['The guide has a flaw to fix', 'Your friend is careless', 'The place has moved', 'The map app is wrong'],
    right: 0,
    why: 'If a careful reader takes a wrong turn, the guide was unclear. Add a landmark or fix the step, and write it in your fix log.',
  },
];
