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
];
