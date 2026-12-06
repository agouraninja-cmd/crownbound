// HIND 104 — Getting Around in Hindi. Professor Kavita Bhatnagar, the Garland
// Room in the Marigold Pavilion. The fourth Hindi class: where things are
// (कहाँ, यहाँ, वहाँ and the place words के पास, के सामने, के पीछे…), the way a
// Hindi noun bends before में, पर, से, तक and the rest (कमरा → कमरे में, the
// plural in -ों, इस and उस), directions and rides (सीधे जाइए, दाएँ, बाएँ, the
// auto-rickshaw, the metro), and what is happening now (मैं जा रहा हूँ), clock
// times (साढ़े, सवा, पौने) and the words on a station’s signs. It recycles the
// polite -इए of HIND 103 and the numbers and “मुझे … चाहिए”.
// Romanization as in HIND 101: a bar over a vowel is long, ṅ the nasal hum,
// ṭ ḍ the curled-tongue t and d, ṛ the flapped r. A `say` line gives the
// romanization first and then a plain-letter respelling, a nasal vowel written
// (n). Standard Hindi of the north. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

// Typed Roman spellings of Hindi vary a lot (kahan / kahaan, paas / pas, mein / men / me).
// spell() lays the usual ones side by side: each part is one word or a list of
// spellings, and every way through is a form to accept.
const spell = (...parts) =>
  parts.reduce((all, part) => all.flatMap((a) => [].concat(part).map((b) => (a ? `${a} ${b}` : b))), ['']);
const STATION = ['station', 'steshan', 'istation', 'stesan'];
const KAHAN = ['kahan', 'kahaan', 'kahaa'];
const MEIN = ['mein', 'men', 'me', 'mei'];
const MAIN = ['main', 'mai', 'mein', 'mei'];
const HOON = ['hoon', 'hun', 'hu', 'hoo'];
const CHAI = ['chai', 'chay', 'chaay', 'chaai'];
const HAIN = ['hain', 'hai', 'hein', 'hay'];

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hind104-1',
    title: 'Where is it? कहाँ, यहाँ, वहाँ, के पास, के सामने',
    minutes: 13,
    goals: [
      'Ask “Where is it?” with कहाँ, and answer with यहाँ and वहाँ',
      'Place things with के पास, के सामने, के पीछे, के ऊपर and के नीचे',
      'Build a full sentence about where a place is',
    ],
    steps: [
      {
        say: 'नमस्ते! Today you start getting around. The first question of any traveler is the same one: where?',
        board: {
          title: 'HIND 104 · Where is it?',
          lines: [
            'कहाँ  where',
            'यहाँ here · वहाँ there',
            'के पास near · के सामने in front of',
            'बैंक कहाँ है?',
          ],
        },
      },
      { say: 'Three little words do half the work. कहाँ is “where.” यहाँ is “here,” near me. वहाँ is “there,” away from me.' },
      {
        say: 'They look alike on purpose. They all end in हाँ, and they all begin with the sound that tells you which one: क, य, व.',
        board: {
          title: 'Where, here, there',
          lines: [
            'कहाँ  kahāṅ — where',
            'यहाँ  yahāṅ — here',
            'वहाँ  vahāṅ — there',
            'बैंक कहाँ है?  Where is the bank?',
            'बैंक वहाँ है।  The bank is there.',
          ],
        },
      },
      { phrase: { text: 'बैंक कहाँ है?', say: 'baiṅk kahāṅ hai? · baink ka-haa(n) hai', means: 'Where is the bank?' } },
      { speak: { text: 'बैंक कहाँ है?', say: 'baiṅk kahāṅ hai? · baink ka-haa(n) hai', means: 'Where is the bank?' } },
      { say: 'Notice the order. The thing first, then कहाँ, then है at the end. The answer has the same order: the thing, the place, है.' },
      { phrase: { text: 'स्टेशन यहाँ है', say: 'sṭeshan yahāṅ hai · stay-shun ya-haa(n) hai', means: 'The station is here' } },
      {
        say: 'And you will need some places. A lot of them are English words written in Devanagari, so you can already read them.',
        board: {
          title: 'Places',
          lines: [
            'बैंक bank · स्टेशन station · होटल hotel',
            'दुकान shop · बाज़ार market',
            'मंदिर temple · अस्पताल hospital',
            'स्कूल school',
          ],
        },
      },
      { say: 'A small tip on बाज़ार: the dot under ज makes a z sound, as in “zoo.” It is the dot you met in HIND 102. Without it you would say “bajar.”' },
      {
        say: 'To say where something is relative to another thing, use a place word. They come after the thing they relate to, and they all use के.',
        board: {
          title: 'Place words',
          lines: [
            'के पास — near, next to',
            'के सामने — in front of, facing',
            'के पीछे — behind',
            'के ऊपर — above, on top of',
            'के नीचे — below, under',
          ],
        },
      },
      { phrase: { text: 'स्टेशन के पास', say: 'sṭeshan ke pās · stay-shun keh paas', means: 'near the station' } },
      { speak: { text: 'बैंक के सामने', say: 'baiṅk ke sāmne · baink keh saam-neh', means: 'in front of the bank' } },
      {
        check: {
          ask: 'You want to ask where the market is. Which sentence is right?',
          replies: ['बाज़ार कहाँ है?', 'बाज़ार क्या है?', 'बाज़ार यहाँ है?'],
          right: 0,
          why: 'कहाँ is “where.” क्या means “what,” and यहाँ है? would ask whether it is here.',
        },
      },
      {
        say: 'Now put it together. The place word comes after the thing it relates to, then है at the very end.',
        board: {
          title: 'Where is it? Full sentences',
          lines: [
            'बैंक स्टेशन के पास है।',
            '   The bank is next to the station.',
            'मंदिर बाज़ार के पीछे है।',
            '   The temple is behind the market.',
            'होटल बैंक के सामने है।',
          ],
        },
      },
      { phrase: { text: 'बैंक स्टेशन के पास है', say: 'baiṅk sṭeshan ke pās hai · baink stay-shun keh paas hai', means: 'The bank is near the station' } },
      { say: 'Watch for one thing: के never changes in these place words. दुकान के पास and होटल के पास use the same के. They are fixed pairs.' },
      {
        check: {
          ask: 'Which sentence says “The bank is in front of the hotel”?',
          replies: ['बैंक होटल के पीछे है', 'बैंक होटल के सामने है', 'बैंक होटल के नीचे है'],
          right: 1,
          why: 'के सामने is “in front of.” पीछे is “behind,” and नीचे is “below.”',
        },
      },
      { say: 'With more than one thing, है becomes हैं: दुकानें कहाँ हैं? Where are the shops? And to stop a stranger politely, start with सुनिए or माफ़ कीजिए.' },
      { say: 'One bonus: with a person, के पास also means “has.” मेरे पास पानी है is “I have water.” The same words mean near you and in your hands.' },
      { say: 'Let me show you a street. I have made a small one, with blocks, on the demonstration table. Come and read it.' },
      // the first lab: a model street at the demonstration table
      {
        lab: {
          title: 'Reading a model street',
          at: 0,
          intro: 'Come to the demonstration table. This little street has a station at one end and a few shops on it. Say where each one is.',
          steps: [
            { do: 'Look at the street from the station end', see: 'The station is at the left end. The bank stands right next to it. Across the road from the bank is a tea shop, and the temple sits behind the shop.' },
            {
              do: 'Find the bank',
              ask: 'Where is the bank?',
              replies: ['स्टेशन के सामने', 'स्टेशन के पास', 'स्टेशन के ऊपर'],
              right: 1,
              why: 'The bank is next to the station: स्टेशन के पास. It is not across the road, and it is not on top of it.',
            },
            {
              do: 'Find the tea shop',
              ask: 'The tea shop is across the road from the bank. Where is it?',
              replies: ['बैंक के पीछे', 'बैंक के नीचे', 'बैंक के सामने'],
              right: 2,
              why: 'Across the road is the front: बैंक के सामने. पीछे would be behind the bank, and नीचे under it.',
            },
            {
              do: 'Find the temple',
              ask: 'The temple stands behind the tea shop. Where is it?',
              replies: ['दुकान के ऊपर', 'दुकान के पीछे', 'दुकान के सामने'],
              right: 1,
              why: 'Behind is पीछे: दुकान के पीछे. सामने would put it across the road, and ऊपर on the roof.',
            },
            { do: 'Ask me where the station is', see: 'You say “स्टेशन कहाँ है?” and I point to the left end: “वह वहाँ है.” वहाँ is “there,” away from us. If I put my hand on the table beside me, I would say यहाँ.' },
          ],
          record: 'In your own words: write three sentences about where things are in your room, using के पास, के सामने and के पीछे.',
          after: 'You can read a street. Hindi speakers give directions this way all day.',
        },
      },
      { listen: { text: 'बैंक स्टेशन के पास है', ask: 'Where is the bank?', replies: ['Near the station', 'In front of the station', 'Behind the station'], right: 0, why: 'के पास is “near.” In front would be के सामने, and behind के पीछे.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Where is the station?', accept: ['स्टेशन कहाँ है', 'स्टेशन कहां है', ...spell(STATION, KAHAN, ['hai', 'hay'])], hint: 'station … hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The bank is near the station.', accept: ['बैंक स्टेशन के पास है', 'स्टेशन के पास बैंक है', ...spell(['bank', 'baink', 'baenk'], STATION, 'ke', ['paas', 'pas'], ['hai', 'hay']), ...spell(STATION, 'ke', ['paas', 'pas'], ['bank', 'baink', 'baenk'], ['hai', 'hay'])], hint: 'bank … ke paas hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The temple is behind the market.', accept: ['मंदिर बाज़ार के पीछे है', 'मंदिर बाजार के पीछे है', 'मन्दिर बाज़ार के पीछे है', 'मन्दिर बाजार के पीछे है', ...spell(['mandir', 'mandeer'], ['bazaar', 'bazar', 'baazaar', 'baazar'], 'ke', ['peeche', 'piche', 'pichhe', 'peechhe'], ['hai', 'hay'])], hint: 'mandir … ke peeche hai' } },
      { speak: { text: 'मंदिर बाज़ार के पीछे है', say: 'mandir bāzār ke pīchhe hai · mun-dir baa-zaar keh pee-chheh hai', means: 'The temple is behind the market' } },
      { note: { prompt: 'Describe where five things are in your own room or street, in Hindi. Use कहाँ in one question and के पास, के सामने or के पीछे in the answers.', example: 'किताब कहाँ है? किताब मेज़ के ऊपर है।' } },
      { pause: PAUSE },
    ],
    recap: [
      'कहाँ is “where,” यहाँ is “here” and वहाँ is “there.” The thing comes first and है comes last: बैंक कहाँ है?',
      'के पास (near), के सामने (in front of), के पीछे (behind), के ऊपर (above) and के नीचे (below) say where one thing is by another.',
      'A full sentence: बैंक स्टेशन के पास है. With several things, है becomes हैं.',
      'With a person, के पास also means “has”: मेरे पास पानी है is “I have water.”',
    ],
    words: [
      { term: 'कहाँ (kahāṅ)', means: 'where', say: 'ka-haa(n)' },
      { term: 'यहाँ (yahāṅ)', means: 'here', say: 'ya-haa(n)' },
      { term: 'वहाँ (vahāṅ)', means: 'there', say: 'va-haa(n)' },
      { term: 'के पास (ke pās)', means: 'near; next to', say: 'keh paas' },
      { term: 'के सामने (ke sāmne)', means: 'in front of; facing', say: 'keh saam-neh' },
      { term: 'के पीछे (ke pīchhe)', means: 'behind', say: 'keh pee-chheh' },
      { term: 'के ऊपर (ke ūpar)', means: 'above; on top of', say: 'keh oo-par' },
      { term: 'के नीचे (ke nīche)', means: 'below; under', say: 'keh nee-cheh' },
      { term: 'बैंक (baiṅk)', means: 'bank', say: 'baink' },
      { term: 'स्टेशन (sṭeshan)', means: 'station', say: 'stay-shun' },
      { term: 'दुकान (dukān)', means: 'shop', say: 'du-kaan' },
      { term: 'बाज़ार (bāzār)', means: 'market', say: 'baa-zaar' },
      { term: 'मंदिर (mandir)', means: 'temple', say: 'mun-dir' },
      { term: 'होटल (hoṭal)', means: 'hotel', say: 'ho-tul' },
    ],
    homework: {
      deed: 'Say where ten things in your room are, in Hindi',
      how: 'Look around your room. For ten things (the lamp, the bed, your phone, a book…) say where each one is, in Hindi, with के पास, के सामने, के पीछे, के ऊपर or के नीचे. Use यहाँ and वहाँ for two. Write the ten sentences, then read them aloud. Use the places you learned: मेज़ (table) and कुर्सी (chair) are good too.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hind104-2',
    title: 'Nouns bend before postpositions: कमरा → कमरे में',
    minutes: 14,
    goals: [
      'Use में, पर, से and तक after a noun',
      'Change a masculine -ā noun to -e before them',
      'Use इस and उस, and the plural ending -ों',
    ],
    steps: [
      {
        say: 'Today, the part of Hindi that surprises English speakers most: a noun changes its ending before little words like “in.” The rule is easy.',
        board: {
          title: 'HIND 104 · Nouns bend',
          lines: [
            'कमरा → कमरे में   in the room',
            'में in · पर on, at · से from · तक up to',
            'इस कमरे में   in this room',
            'कमरों में   in the rooms',
          ],
        },
      },
      { say: 'English puts “in” before the noun: in the room. Hindi puts it after: room in. That is a postposition. You met two last time: के पास, के सामने.' },
      {
        say: 'Four everyday postpositions. They come straight after the noun, and they show where, and where from.',
        board: {
          title: 'Four small words',
          lines: [
            'में — in, inside        कमरे में  in the room',
            'पर — on, at                मेज़ पर  on the table',
            'से — from, with, by     घर से  from home',
            'तक — up to, as far as    स्टेशन तक  to the station',
          ],
        },
      },
      { phrase: { text: 'कमरे में', say: 'kamre meṅ · kam-reh meh(n)', means: 'in the room' } },
      { speak: { text: 'कमरे में', say: 'kamre meṅ · kam-reh meh(n)', means: 'in the room' } },
      { say: 'And here is the change. Look at the word कमरा. It ends in ā. Before में it turns to कमरे: ā becomes e. This changed form is called the oblique.' },
      {
        say: 'The rule: a masculine noun that ends in ā changes the ā to e. Other nouns, masculine or feminine, stay the same in the singular.',
        board: {
          title: 'The rule (singular)',
          lines: [
            'masc. -ā → -e:  कमरा → कमरे में',
            'लड़का → लड़के से   (from the boy)',
            'masc., no -ā: no change:  घर पर, बाज़ार में',
            'feminine: no change:  दुकान में, मेज़ पर',
            'तक: स्टेशन तक  (until the station)',
          ],
        },
      },
      {
        check: {
          ask: 'Which one says “in the room”?',
          replies: ['कमरा में', 'कमरे में', 'कमरी में'],
          right: 1,
          why: 'कमरा is a masculine noun ending in ā, so the ā becomes e before में: कमरे में.',
        },
      },
      {
        say: 'Now a few sentences. Say them aloud, and notice that the place comes before the verb, which closes the sentence.',
        board: {
          title: 'Sentences',
          lines: [
            'चाय मेज़ पर है।   The tea is on the table.',
            'किताब बैग में है।   The book is in the bag.',
            'पानी कमरे में है।   The water is in the room.',
            'मैं घर पर हूँ।   I am at home.',
            'दुकान बाज़ार में है।   The shop is in the market.',
          ],
        },
      },
      { phrase: { text: 'चाय मेज़ पर है', say: 'chāy mez par hai · chaay mez par hai', means: 'The tea is on the table' } },
      { speak: { text: 'किताब बैग में है', say: 'kitāb baig meṅ hai · ki-taab baig meh(n) hai', means: 'The book is in the bag' } },
      { say: 'In the plural, nearly every noun takes -ों before a postposition: कमरों में, दुकानों में, घरों में. A feminine in ī takes -ियों: कुर्सियों में.' },
      {
        check: {
          ask: 'You want to say “in the shops,” with दुकान, feminine. Which is right?',
          replies: ['दुकानें में', 'दुकानों में', 'दुकान में'],
          right: 1,
          why: 'In the plural, nearly every noun takes ों before a postposition: दुकानों में. दुकान में is only “in the shop.”',
        },
      },
      {
        say: 'The whole phrase bends, not only the noun. “This” and “that” change from यह and वह to इस and उस, and a describing word ending in ā changes to e too.',
        board: {
          title: 'This, that, and the describing word',
          lines: [
            'यह कमरा → इस कमरे में   in this room',
            'वह घर → उस घर में   in that house',
            'बड़ा कमरा → बड़े कमरे में   in the big room',
            'इस बड़े कमरे में   in this big room',
          ],
        },
      },
      { phrase: { text: 'इस कमरे में', say: 'is kamre meṅ · is kam-reh meh(n)', means: 'in this room' } },
      { speak: { text: 'उस घर में', say: 'us ghar meṅ · us ghur meh(n)', means: 'in that house' } },
      {
        check: {
          ask: 'Which says “in this big room”? (कमरा, masculine)',
          replies: ['इस बड़े कमरे में', 'यह बड़ा कमरा में', 'इस बड़ा कमरा में'],
          right: 0,
          why: 'Every word of the phrase bends: यह becomes इस, बड़ा becomes बड़े and कमरा becomes कमरे.',
        },
      },
      { say: 'The test for a bend is simple: does the word end in ā, and is it masculine? If yes, bend it. If not, leave it. Everything else follows.' },
      { say: 'A few words in ā do not bend, such as पिता, राजा and चाचा. They are exceptions; you will meet them as you read.' },
      // lab: the demonstration table, the word cards
      {
        lab: {
          title: 'Bending nouns with word cards',
          at: 0,
          intro: 'Come to the demonstration table. I have word cards with nouns on them, and one postposition card, में. Let us bend some nouns.',
          steps: [
            { do: 'Lay the card कमरा down', see: 'It ends in ā and is masculine. Put the postposition card में beside it, and the word does not fit. It needs to bend first.' },
            { do: 'Flip the last letter of the card', see: 'The card turns: कमरा becomes कमरे. Now कमरे में fits. In the room. Every masculine word ending in ā would do the same.' },
            {
              do: 'Pick up the card घर (house, masculine)',
              ask: 'What do you write for “in the house”?',
              replies: ['घरे में', 'घर में', 'घरा में'],
              right: 1,
              why: 'घर does not end in ā, so it does not change in the singular: घर में.',
            },
            {
              do: 'Pick up the card दुकान (shop, feminine)',
              ask: 'What do you write for “in the shop”?',
              replies: ['दुकान में', 'दुकाने में', 'दुकानी में'],
              right: 0,
              why: 'Feminine nouns stay the same in the singular: दुकान में.',
            },
            {
              do: 'Add the card इस before कमरे',
              ask: 'What does the phrase say now?',
              replies: ['in this room', 'in that room', 'in the rooms'],
              right: 0,
              why: 'इस is the bent form of यह, “this”: इस कमरे में is “in this room.” उस would be “that.”',
            },
          ],
          record: 'In your own words: how do you know whether a noun changes before में?',
          after: 'Well done. The rule is small, and once it is in your ear it is automatic.',
        },
      },
      { say: 'Now you see why के पास worked last time. Because के is a postposition too, the noun before it bends: कमरे के पास, लड़के के सामने.' },
      { phrase: { text: 'कमरे के पास', say: 'kamre ke pās · kam-reh keh paas', means: 'near the room' } },
      { say: 'Same with से and तक: घर से स्टेशन तक means “from home to the station.” Both are postpositions, so the nouns before them follow the rule.' },
      { listen: { text: 'दुकान बाज़ार में है', ask: 'Where is the shop?', replies: ['In the market', 'Behind the market', 'Near the market'], right: 0, why: 'में is “in.” Near would be के पास, and behind के पीछे.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The tea is on the table.', accept: ['चाय मेज़ पर है', 'चाय मेज पर है', 'मेज़ पर चाय है', 'मेज पर चाय है', 'चाय मेज़ पे है', ...spell(CHAI, ['mez', 'mej', 'maiz', 'mejh'], ['par', 'pe', 'pr'], ['hai', 'hay']), ...spell(['mez', 'mej', 'maiz'], ['par', 'pe'], CHAI, ['hai', 'hay'])], hint: 'chai mez … hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The book is in the bag.', accept: ['किताब बैग में है', 'बैग में किताब है', ...spell(['kitab', 'kitaab'], ['bag', 'baig'], MEIN, ['hai', 'hay']), ...spell(['bag', 'baig'], MEIN, ['kitab', 'kitaab'], ['hai', 'hay'])], hint: 'kitab bag … hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I am in the room.', accept: ['मैं कमरे में हूँ', 'मैं कमरे में हूं', 'मै कमरे में हूँ', ...spell(MAIN, ['kamre', 'kamrey'], MEIN, HOON)], hint: 'main kamre … hoon' } },
      { note: { prompt: 'Write five sentences about where things are in your home, with में or पर, and bend the noun when it needs it.', example: 'चाय कमरे में है। किताब मेज़ पर है। मैं घर पर हूँ।' } },
      { pause: PAUSE },
    ],
    recap: [
      'Hindi puts small words after the noun: में (in), पर (on, at), से (from, with), तक (up to). They are called postpositions.',
      'Before one, a masculine noun ending in ā changes the ā to e: कमरा → कमरे में. Other nouns do not change in the singular.',
      'यह and वह become इस and उस, and a describing word in ā becomes e: इस बड़े कमरे में.',
      'In the plural, nearly every noun takes -ों: कमरों में, दुकानों में. Even के is a postposition: कमरे के पास.',
    ],
    words: [
      { term: 'में (meṅ)', means: 'in; inside', say: 'meh(n)' },
      { term: 'पर (par)', means: 'on; at', say: 'par' },
      { term: 'से (se)', means: 'from; with; by', say: 'seh' },
      { term: 'तक (tak)', means: 'up to; as far as', say: 'tuk' },
      { term: 'कमरा / कमरे (kamrā / kamre)', means: 'room (and the bent form)', say: 'kam-raa / kam-reh' },
      { term: 'घर (ghar)', means: 'house; home', say: 'ghur' },
      { term: 'मेज़ (mez)', means: 'table', say: 'mez' },
      { term: 'बैग (baig)', means: 'bag', say: 'baig' },
      { term: 'इस (is)', means: 'this (before a postposition)', say: 'is' },
      { term: 'उस (us)', means: 'that (before a postposition)', say: 'us' },
      { term: 'बड़ा / बड़े (baṛā / baṛe)', means: 'big (and the bent form)', say: 'ba-raa / ba-reh' },
      { term: 'कुर्सी (kursī)', means: 'chair', say: 'kur-see' },
    ],
    homework: {
      deed: 'Label ten places and things around you in Hindi, with में or पर',
      how: 'Take ten sticky notes or slips of paper. On each, write a sentence about where something is, using में or पर and bending the noun when it needs it: चाय कमरे में है, किताब बैग में है, फ़ोन मेज़ पर है. Put each note on or near the thing and read them aloud as you go around. Check each noun against the rule.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hind104-3',
    title: 'Directions and rides: सीधे जाइए, दाएँ, बाएँ, ऑटो, मेट्रो',
    minutes: 14,
    goals: [
      'Give and follow directions: सीधे, दाएँ, बाएँ, मुड़िए',
      'Take an auto-rickshaw: ask, agree on the meter, and stop',
      'Ask for a metro ticket and the station',
    ],
    steps: [
      {
        say: 'You have the polite -इए and the place words. Today they become directions, which are polite requests all the way through.',
        board: {
          title: 'HIND 104 · Directions and rides',
          lines: [
            'सीधे जाइए।  Go straight.',
            'दाएँ मुड़िए।  Turn right.',
            'बाएँ मुड़िए।  Turn left.',
            'भैया, स्टेशन चलेंगे?  Auto to the station?',
          ],
        },
      },
      { say: 'Directions are requests to आप, so they end in -इए, like बैठिए. जाना gives जाइए, “go.” मुड़ना, “to turn,” gives मुड़िए.' },
      {
        say: 'Four words give you most directions. सीधे is “straight.” दाएँ is “right.” बाएँ is “left.” फिर means “then.”',
        board: {
          title: 'The four words',
          lines: [
            'सीधे जाइए — go straight',
            'दाएँ मुड़िए — turn right',
            'बाएँ मुड़िए — turn left',
            'फिर — then   ·   यहाँ से — from here',
          ],
        },
      },
      { phrase: { text: 'सीधे जाइए', say: 'sīdhe jāiye · see-dheh jaa-i-yeh', means: 'Go straight' } },
      { phrase: { text: 'दाएँ मुड़िए', say: 'dāeṅ muṛiye · daa-eh(n) mu-ri-yeh', means: 'Turn right' } },
      { speak: { text: 'बाएँ मुड़िए', say: 'bāeṅ muṛiye · baa-eh(n) mu-ri-yeh', means: 'Turn left' } },
      { speak: { text: 'सीधे जाइए', say: 'sīdhe jāiye · see-dheh jaa-i-yeh', means: 'Go straight' } },
      {
        say: 'Landmarks help. A crossing is a चौराहा, a turning is a मोड़, and a road is a सड़क. Count turns with पहला and दूसरा.',
        board: {
          title: 'Landmarks and “first, second”',
          lines: [
            'चौराहा  crossing · मोड़  turning · सड़क  road',
            'पहला first · दूसरा second · तीसरा third',
            'चौराहे पर  at the crossing',
            'पहले मोड़ पर  at the first turning',
          ],
        },
      },
      { say: 'Last lesson’s rule is at work: चौराहा bends to चौराहे before पर. And पहला bends to पहले, because it describes a bending phrase.' },
      {
        say: 'Now a whole route. You say it as one breath, in the order you walk it.',
        board: {
          title: 'A route',
          lines: [
            'यहाँ से सीधे जाइए।',
            '   Go straight from here.',
            'चौराहे पर बाएँ मुड़िए।',
            '   At the crossing, turn left.',
            'स्टेशन दाईं तरफ़ है।  The station is on the right.',
          ],
        },
      },
      {
        check: {
          ask: 'You are told: “चौराहे पर बाएँ मुड़िए.” What do you do?',
          replies: ['Turn right at the crossing', 'Turn left at the crossing', 'Go straight through the crossing'],
          right: 1,
          why: 'बाएँ is “left” and मुड़िए is “please turn.” दाएँ would be right, and सीधे would be straight.',
        },
      },
      { say: 'Two ways to say “right side.” दाएँ is the adverb that goes with मुड़िए. दाईं तरफ़ is “on the right side,” and तरफ़ is feminine, hence दाईं.' },
      { say: 'To ask how far, say दूर for “far” and पास for “near.” Then पैदल, “on foot,” and मिनट, “minutes.” पैदल पाँच मिनट is five minutes on foot.' },
      { phrase: { text: 'क्या स्टेशन यहाँ से दूर है?', say: 'kyā sṭeshan yahāṅ se dūr hai? · kyaa stay-shun ya-haa(n) seh door hai', means: 'Is the station far from here?' } },
      {
        say: 'Now a ride. An auto-rickshaw is an ऑटो. You call the driver भैया, “brother,” which is polite and friendly. Settle the price before you get in.',
        board: {
          title: 'Taking an auto',
          lines: [
            'भैया, स्टेशन चलेंगे?   Will you go to the station?',
            'मीटर से चलिए।   Please go by the meter.',
            'कितना लगेगा?   How much will it cost?',
            'यहीं रोकिए।   Stop right here, please.',
            'ये लीजिए।   Here you are. (paying)',
          ],
        },
      },
      { say: 'चलेंगे is the future, which you learn in HIND 202. For now, take स्टेशन चलेंगे? as one phrase: “Will you go to the station?”' },
      { phrase: { text: 'भैया, स्टेशन चलेंगे?', say: 'bhaiyā, sṭeshan chaleṅge? · bhai-yaa, stay-shun cha-leh(n)-geh', means: 'Brother, will you go to the station?' } },
      { phrase: { text: 'कितना लगेगा?', say: 'kitnā lagegā? · kit-naa la-geh-gaa', means: 'How much will it cost?' } },
      { speak: { text: 'मीटर से चलिए', say: 'mīṭar se chaliye · mee-tar seh cha-li-yeh', means: 'Please go by the meter' } },
      { speak: { text: 'यहीं रोकिए', say: 'yahīṅ rokiye · ya-heen ro-ki-yeh', means: 'Stop right here, please' } },
      { say: 'When you hand over money or a ticket, say ये लीजिए: “here you are.” It is लीजिए from the last class, “please take.”' },
      { say: 'The metro works the same: मेट्रो स्टेशन कहाँ है? to find it, एक टिकट दीजिए at the counter, and अगला स्टेशन for “the next station.”' },
      { phrase: { text: 'एक टिकट दीजिए', say: 'ek ṭikaṭ dījiye · ek ti-kut dee-ji-yeh', means: 'One ticket, please' } },
      {
        check: {
          ask: 'You are in an auto and want to get out right here. What do you say to the driver?',
          replies: ['स्टेशन चलिए', 'दाएँ मुड़िए', 'यहीं रोकिए'],
          right: 2,
          why: 'रोकिए is “please stop,” and यहीं is “right here.” स्टेशन चलिए would tell him to keep driving to the station.',
        },
      },
      // lab: Raju's directions at the chai stall
      {
        lab: {
          title: 'Asking Raju the way',
          at: 2,
          intro: 'Come over to the chai stall. Raju knows every street. Ask him the way to the station, and follow what he says.',
          steps: [
            { do: 'Ask: “सुनिए, स्टेशन कहाँ है?”', see: 'Raju points down the street and says, “यहाँ से सीधे जाइए.” Straight on from here. You walk it with two fingers on the counter.' },
            {
              do: 'He adds: “चौराहे पर बाएँ मुड़िए.”',
              ask: 'Which way do you turn?',
              replies: ['Left', 'Right', 'Back'],
              right: 0,
              why: 'बाएँ is “left.” दाएँ is the other one: right.',
            },
            {
              do: 'He finishes: “स्टेशन दाईं तरफ़ है.”',
              ask: 'Which side is the station on?',
              replies: ['Left side', 'Right side', 'Straight ahead'],
              right: 1,
              why: 'दाईं तरफ़ is “on the right side.” The station is on your right once you have turned left.',
            },
            {
              do: 'You ask if it is far, and he says: “पैदल पाँच मिनट.”',
              ask: 'How long on foot?',
              replies: ['Fifteen minutes', 'Fifty minutes', 'Five minutes'],
              right: 2,
              why: 'पाँच is five. पंद्रह is fifteen and पचास is fifty, which would be a long walk.',
            },
            { do: 'Thank him', see: 'You say “बहुत धन्यवाद!” Raju grins: “कोई बात नहीं! चाय पीजिए?” No problem! Have some tea? You will find your way better with a cup of chai.' },
          ],
          record: 'In your own words: write the route Raju gave you as three sentences.',
          after: 'You listened for three directions and a time, and you found the station. That is the real skill.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): Go straight.', accept: ['सीधे जाइए', 'सीधे जाइये', 'सीधा जाइए', ...spell(['sidhe', 'seedhe', 'sidhey', 'seedhey', 'sidha', 'seedha'], ['jaiye', 'jaaiye', 'jaie', 'jaaie', 'jayiye'])], hint: 'sidhe …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Turn left at the crossing.', accept: ['चौराहे पर बाएँ मुड़िए', 'चौराहे पर बाएं मुड़िए', 'चौराहे पर बायें मुड़िए', 'चौराहे पर बाएँ मुड़िये', 'चौराहे पर बाएं मुड़िये', 'चौराहे पर बाएँ मुडिए', 'चौराहे पर बाएं मुडिए', ...spell(['chauraahe', 'chaurahe', 'chauraha', 'chaurahey'], ['par', 'pe'], ['baen', 'baaen', 'baayen', 'bayen', 'baayein', 'bayein', 'baein', 'baayen', 'baye'], ['mudiye', 'mudie', 'murhiye', 'mudiyeh', 'murhie'])], hint: 'chauraahe par … mudiye' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please stop here.', accept: ['यहीं रोकिए', 'यहाँ रोकिए', 'यहां रोकिए', 'यहीं रोकिये', 'यहाँ रोकिये', 'यहीं रुकिए', 'यहाँ रुकिए', 'यहां रुकिए', 'यहीं रोक दीजिए', 'यहाँ रोक दीजिए', 'यहां रोक दीजिए', ...spell(['yahin', 'yahan', 'yahaan', 'yaheen', 'yahi'], ['rokiye', 'rokie', 'rukiye', 'rukie', 'rokiyeh']), ...spell(['yahin', 'yahan', 'yahaan', 'yaheen'], 'rok', ['dijiye', 'dijie', 'deejiye'])], hint: 'yahin …' } },
      { listen: { text: 'दाएँ मुड़िए', ask: 'Which way does he say to turn?', replies: ['Left', 'Right', 'Straight on'], right: 1, why: 'दाएँ is “right.” बाएँ is “left,” and सीधे is “straight.”' } },
      { note: { prompt: 'Write directions from your front door to the nearest shop or bus stop, in Hindi, with at least three of सीधे, दाएँ, बाएँ, मुड़िए and फिर.', example: 'घर से सीधे जाइए। चौराहे पर दाएँ मुड़िए। फिर दुकान सामने है।' } },
      { pause: PAUSE },
    ],
    recap: [
      'Directions are polite requests: सीधे जाइए (go straight), दाएँ मुड़िए (turn right), बाएँ मुड़िए (turn left). फिर means “then.”',
      'A crossing is चौराहा, a turn is a मोड़, and पहला and दूसरा count them: पहले मोड़ पर, चौराहे पर. The words bend as you learned.',
      'With a driver: भैया, स्टेशन चलेंगे? Then मीटर से चलिए, कितना लगेगा?, and यहीं रोकिए to stop.',
      'पैदल is on foot, दूर is far and पास is near. At the metro: एक टिकट दीजिए.',
    ],
    words: [
      { term: 'सीधे (sīdhe)', means: 'straight', say: 'see-dheh' },
      { term: 'दाएँ (dāeṅ)', means: 'right', say: 'daa-eh(n)' },
      { term: 'बाएँ (bāeṅ)', means: 'left', say: 'baa-eh(n)' },
      { term: 'मुड़िए (muṛiye)', means: 'please turn', say: 'mu-ri-yeh' },
      { term: 'फिर (phir)', means: 'then; again', say: 'fir' },
      { term: 'चौराहा (chaurāhā)', means: 'crossing; four-way junction', say: 'chau-raa-haa' },
      { term: 'मोड़ (moṛ)', means: 'a turn; a bend', say: 'mor' },
      { term: 'दूर (dūr)', means: 'far', say: 'door' },
      { term: 'पैदल (paidal)', means: 'on foot', say: 'pai-dul' },
      { term: 'ऑटो (auto)', means: 'auto-rickshaw', say: 'aw-to' },
      { term: 'भैया (bhaiyā)', means: 'brother (to a man, politely)', say: 'bhai-yaa' },
      { term: 'यहीं रोकिए (yahīṅ rokiye)', means: 'stop right here', say: 'ya-heen ro-ki-yeh' },
    ],
    homework: {
      deed: 'Give the first four steps of a real route in Hindi',
      how: 'Open a map and pick a short walk you know, from your door to a shop or a stop. Write the first four steps in Hindi: यहाँ से सीधे जाइए, … पर दाएँ मुड़िए, … के सामने. Include one landmark with its place word. Say the whole route aloud, as if giving directions to someone standing beside you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hind104-4',
    title: 'On the way: “मैं जा रहा हूँ”, clock times, station signs',
    minutes: 14,
    goals: [
      'Say what is happening right now: मैं जा रहा हूँ, वह आ रही है',
      'Ask and tell the time: कितने बजे हैं?, साढ़े तीन बजे',
      'Read the signs on a station and ask for a train’s time',
    ],
    steps: [
      {
        say: 'You can ask the way and take a ride. Today you tell people where you are going, say what time it is, and read a station.',
        board: {
          title: 'HIND 104 · On the way',
          lines: [
            'मैं जा रहा हूँ।  I am going.',
            'कितने बजे हैं?  What time is it?',
            'साढ़े तीन बजे हैं।  It is half past three.',
            'निकास · प्रवेश · प्लेटफ़ॉर्म',
          ],
        },
      },
      { say: 'In HIND 102 you said मैं चाय पीता हूँ: “I drink tea,” as a habit. To say “I am doing it right now,” Hindi uses a new frame.' },
      {
        say: 'The frame has three pieces: the verb’s stem, then रहा, रही or रहे, then हूँ, है or हैं. The middle piece agrees with who is acting.',
        board: {
          title: 'Right now: stem + रहा / रही / रहे + है',
          lines: [
            'मैं जा रहा हूँ।   I am going. (a man)',
            'मैं जा रही हूँ।   I am going. (a woman)',
            'वह आ रही है।   She is coming.',
            'आप कहाँ जा रहे हैं?   Where are you going?',
            'हम खा रहे हैं।   We are eating.',
          ],
        },
      },
      { phrase: { text: 'मैं स्टेशन जा रहा हूँ', say: 'maiṅ sṭeshan jā rahā hūṅ · mai(n) stay-shun jaa ra-haa hoo(n)', means: 'I am going to the station (a man says)' } },
      { speak: { text: 'मैं स्टेशन जा रहा हूँ', say: 'maiṅ sṭeshan jā rahā hūṅ · mai(n) stay-shun jaa ra-haa hoo(n)', means: 'I am going to the station' } },
      { say: 'Notice no “to” word for the place. A man says रहा and a woman रही. Polite आप takes a plural verb: रहे हैं to a man, रही हैं to a woman.' },
      { phrase: { text: 'आप कहाँ जा रहे हैं?', say: 'āp kahāṅ jā rahe haiṅ? · aap ka-haa(n) jaa ra-heh hai(n)', means: 'Where are you going? (polite, to a man)' } },
      {
        check: {
          ask: 'A woman says she is going to the market right now. Which sentence is hers?',
          replies: ['मैं बाज़ार जा रहा हूँ', 'मैं बाज़ार जा रही हूँ', 'मैं बाज़ार जाती हूँ'],
          right: 1,
          why: 'रही is the feminine and रहा the masculine, so a woman says जा रही हूँ. जाती हूँ is the habit: “I go to the market (usually).”',
        },
      },
      { say: 'Compare. मैं चाय पीता हूँ is “I drink tea,” my habit. मैं चाय पी रहा हूँ is “I am drinking tea,” right now. Small changes in the verb change the time.' },
      { say: 'You have heard चलिए, “please go on,” said to a driver. Between friends it also means “let’s go.” You will hear it all the way to the station.' },
      { say: 'With this frame you can say: ट्रेन आ रही है, “the train is coming.” Or मैं रास्ते में हूँ, “I am on the way.” रास्ता bends to रास्ते before में.' },
      {
        say: 'Now the clock. You ask कितने बजे हैं? and answer with a number and बजे. बजे is the hour: तीन बजे हैं is “it is three o’clock.”',
        board: {
          title: 'The clock',
          lines: [
            'कितने बजे हैं?   What time is it?',
            'तीन बजे हैं।   It is three o’clock.',
            'सवा तीन बजे   quarter past: 3:15',
            'साढ़े तीन बजे   half past: 3:30',
            'पौने चार बजे   quarter to: 3:45',
          ],
        },
      },
      { phrase: { text: 'कितने बजे हैं?', say: 'kitne baje haiṅ? · kit-neh ba-jeh hai(n)', means: 'What time is it?' } },
      { say: 'सवा is “plus a quarter,” साढ़े “plus a half,” पौने “minus a quarter.” So पौने चार is 3:45. Special: डेढ़ बजे is 1:30, ढाई बजे is 2:30.' },
      { speak: { text: 'साढ़े तीन बजे हैं', say: 'sāṛhe tīn baje haiṅ · saa-rheh teen ba-jeh hai(n)', means: 'It is half past three' } },
      {
        check: {
          ask: 'Which time is पौने पाँच बजे?',
          replies: ['5:15', '4:45', '5:45'],
          right: 1,
          why: 'पौने means “a quarter less”: a quarter before five, which is 4:45. 5:15 would be सवा पाँच.',
        },
      },
      {
        say: 'To place the time in the day, add सुबह for morning, दोपहर for afternoon, शाम for evening and रात for night. Then a train: पाँच बजे की ट्रेन.',
        board: {
          title: 'Parts of the day, and trains',
          lines: [
            'सुबह morning · दोपहर afternoon',
            'शाम evening · रात night',
            'सुबह आठ बजे   at eight in the morning',
            'आपकी ट्रेन कितने बजे की है?  What time is your train?',
            'ट्रेन पाँच बजे की है।   The train is at five.',
          ],
        },
      },
      { phrase: { text: 'ट्रेन पाँच बजे की है', say: 'ṭren pāṅch baje kī hai · tren paa(n)ch ba-jeh kee hai', means: 'The train is at five' } },
      {
        say: 'At the station the words you need are on the signs. Some are English in Devanagari; the rest you learn once. Waiting room: प्रतीक्षालय.',
        board: {
          title: 'Station signs',
          lines: [
            'प्लेटफ़ॉर्म  platform',
            'प्रवेश  entrance · निकास  exit',
            'टिकट घर  ticket office',
            'पूछताछ  inquiries (information)',
          ],
        },
      },
      { say: 'Come to the writing slates. Meenu has chalked some station signs, and you will read them, say the times and trace one in rice flour.' },
      // lab: the writing slates, signs and times
      {
        lab: {
          title: 'Reading the station signs',
          at: 1,
          intro: 'Come over to the writing slates. Meenu has chalked a few signs and a timetable. Read them as you would on the platform.',
          steps: [
            { do: 'Read the first slate: प्लेटफ़ॉर्म नंबर ३', see: 'Meenu reads it aloud: “प्लेटफ़ॉर्म नंबर तीन.” An English word in Devanagari, and a digit you know from the price slates.' },
            {
              do: 'What number is the platform?',
              ask: 'The slate says नंबर ३. Which number is that?',
              replies: ['Thirteen', 'Three', 'Thirty'],
              right: 1,
              why: 'The digit ३ is three, तीन. Thirteen would have two digits.',
            },
            {
              do: 'Read two door signs: प्रवेश and निकास',
              ask: 'You want to leave the station. Which door?',
              replies: ['प्रवेश (praveś)', 'पूछताछ (pūchhtāchh)', 'निकास (nikās)'],
              right: 2,
              why: 'निकास is “exit.” प्रवेश is the entrance, and पूछताछ is the inquiries window.',
            },
            {
              do: 'Read the timetable: ट्रेन ४:३०',
              ask: 'The train leaves at 4:30. How do you say it?',
              replies: ['सवा चार बजे', 'साढ़े चार बजे', 'पौने पाँच बजे'],
              right: 1,
              why: 'साढ़े is “plus a half,” so साढ़े चार is 4:30. सवा चार is 4:15 and पौने पाँच is 4:45.',
            },
            { do: 'Trace निकास in the rice flour', see: 'Meenu guides your finger, letter by letter: नि, का, स. “शाबाश!” The line goes across last.' },
          ],
          record: 'In your own words: write where you are going today and at what time, in Hindi.',
          after: 'You can read a platform now: a number, an exit and a time.',
        },
      },
      { listen: { text: 'साढ़े आठ बजे हैं', ask: 'What time did she say?', replies: ['8:15', '8:30', '8:45'], right: 1, why: 'साढ़े is “plus a half,” so साढ़े आठ is 8:30. 8:15 would be सवा आठ and 8:45 पौने नौ.' } },
      { listen: { text: 'ट्रेन आ रही है', ask: 'What is happening?', replies: ['The train is leaving', 'The train is coming', 'The train is late'], right: 1, why: 'आ रही है is “is coming.” The train is feminine, so रही.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I am going to the station. (as a man)', accept: ['मैं स्टेशन जा रहा हूँ', 'मैं स्टेशन जा रहा हूं', 'मै स्टेशन जा रहा हूँ', 'मैं स्टेशन को जा रहा हूँ', ...spell(MAIN, STATION, ['ja', 'jaa'], ['raha', 'rahaa'], HOON)], hint: 'main station ja … hoon' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): What time is it?', accept: ['कितने बजे हैं', 'कितने बजे है', 'कितना बजा है', 'क्या बजा है', ...spell(['kitne', 'kitney', 'kitane'], ['baje', 'bajey'], HAIN), ...spell(['kitna', 'kitnaa'], ['baja', 'bajaa'], ['hai', 'hay']), ...spell('kya', ['baja', 'bajaa'], ['hai', 'hay'])], hint: 'kitne … hain' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): It is half past three.', accept: ['साढ़े तीन बजे हैं', 'साढ़े तीन बजे', 'साढ़े तीन बजे है', 'साढे तीन बजे हैं', 'साढे तीन बजे', 'साढे तीन बजे है', ...spell(['sadhe', 'saadhe', 'sarhe', 'saarhe', 'sadhey', 'saadhey'], ['teen', 'tin'], ['baje', 'bajey'], ['hain', 'hai', 'hein', ''])], hint: 'sadhe … baje hain' } },
      { speak: { text: 'कितने बजे हैं?', say: 'kitne baje haiṅ? · kit-neh ba-jeh hai(n)', means: 'What time is it?' } },
      { note: { prompt: 'Write six lines in Hindi: three about what you usually do (… जाता हूँ) and three about what you are doing now (… रहा / रही हूँ), with a time.', example: 'मैं आठ बजे स्कूल जाता हूँ। मैं अभी चाय पी रहा हूँ।' } },
      { pause: PAUSE },
    ],
    recap: [
      'For “right now,” use the stem + रहा / रही / रहे + हूँ / है / हैं: मैं जा रहा हूँ, वह आ रही है, आप कहाँ जा रहे हैं?',
      'कितने बजे हैं? asks the time. तीन बजे हैं is three o’clock, सवा is plus a quarter, साढ़े plus a half and पौने minus a quarter.',
      'सुबह, दोपहर, शाम and रात place the time in the day. ट्रेन पाँच बजे की है says when the train goes.',
      'Station signs: प्लेटफ़ॉर्म, प्रवेश (entrance), निकास (exit), टिकट घर and पूछताछ.',
    ],
    words: [
      { term: 'जा रहा / रही हूँ (jā rahā / rahī hūṅ)', means: 'I am going (man / woman)', say: 'jaa ra-haa / ra-hee hoo(n)' },
      { term: 'आ रही है (ā rahī hai)', means: 'is coming (she, it)', say: 'aa ra-hee hai' },
      { term: 'कितने बजे? (kitne baje?)', means: 'what time?', say: 'kit-neh ba-jeh' },
      { term: 'बजे (baje)', means: 'o’clock', say: 'ba-jeh' },
      { term: 'सवा (savā)', means: 'plus a quarter', say: 'su-vaa' },
      { term: 'साढ़े (sāṛhe)', means: 'plus a half', say: 'saa-rheh' },
      { term: 'पौने (paune)', means: 'minus a quarter', say: 'paw-neh' },
      { term: 'सुबह (subah)', means: 'morning', say: 'su-bah' },
      { term: 'शाम (shām)', means: 'evening', say: 'shaam' },
      { term: 'ट्रेन (ṭren)', means: 'train', say: 'tren' },
      { term: 'प्लेटफ़ॉर्म (pleṭform)', means: 'platform', say: 'plet-form' },
      { term: 'निकास (nikās)', means: 'exit', say: 'ni-kaas' },
      { term: 'प्रवेश (praveś)', means: 'entrance', say: 'pra-vesh' },
      { term: 'रास्ता (rāstā)', means: 'road; way', say: 'raa-staa' },
    ],
    homework: {
      deed: 'Narrate your day in Hindi: three habits, three “right now” lines',
      how: 'Write six lines about your day in Hindi. Three about a habit, with a time: मैं आठ बजे स्कूल जाता हूँ. Three about something you are doing right now: मैं चाय पी रहा हूँ. Ask someone, or yourself, कितने बजे हैं? at three different times and answer in Hindi. Read all six aloud.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hind104-5',
    title: 'Practice: bending nouns on a busy street',
    minutes: 13,
    goals: [
      'Bend a possessive, a describing word and a noun together before a postposition',
      'Spot where nothing bends: feminines, nouns with no -ā, and before है',
      'Run a three-question check on your own sentence',
    ],
    steps: [
      {
        say: 'नमस्ते! Unit one taught the rules. Now you use them on harder material until they run by themselves. Today: one busy street.',
        board: {
          title: 'HIND 104 · Practice: bending nouns',
          lines: [
            'The case: a street of shops and a friend’s house',
            'The skill: bend the whole phrase, not one word',
            'The traps: feminines, describing words, है',
            'The check: three questions before you speak',
          ],
        },
      },
      { say: 'A real sentence bends several words at once. मेरा बड़ा कमरा, “my big room,” becomes मेरे बड़े कमरे में, “in my big room.” All three move together.' },
      {
        say: 'Here is the worked case, word by word. The postposition at the end is what sets off the bend, and it bends everything in front of it.',
        board: {
          title: 'One phrase, three bends',
          lines: [
            'मेरा बड़ा कमरा   my big room',
            'मेरे बड़े कमरे में   in my big room',
            'मेरा → मेरे · बड़ा → बड़े · कमरा → कमरे',
            'The postposition bends every word before it',
          ],
        },
      },
      { phrase: { text: 'मेरे बड़े कमरे में', say: 'mere baṛe kamre meṅ · meh-reh ba-reh kam-reh meh(n)', means: 'in my big room' } },
      { say: 'Now a trap. बड़ा घर is “a big house.” घर does not end in ā, so it stays. But बड़ा still bends. The describing word bends even when the noun does not.' },
      {
        say: 'So you test each word separately. Does it end in ā, and is it masculine? Then it bends to e. If not, leave it alone.',
        board: {
          title: 'Each word is tested alone',
          lines: [
            'बड़ा घर → बड़े घर में   in the big house',
            'छोटा बाज़ार → छोटे बाज़ार में   in the small market',
            'घर, बाज़ार: no -ā, so the noun stays',
            'बड़ा, छोटा: -ā, so the word bends',
          ],
        },
      },
      { speak: { text: 'बड़े घर में', say: 'baṛe ghar meṅ · ba-reh ghur meh(n)', means: 'in the big house' } },
      {
        check: {
          ask: 'Which says “in the small market”? (बाज़ार is masculine)',
          replies: ['छोटा बाज़ार में', 'छोटे बाज़ार में', 'छोटे बाज़ारे में'],
          right: 1,
          why: 'बाज़ार does not end in ā, so it stays. But छोटा does, so it bends to छोटे before में.',
        },
      },
      { say: 'Feminine words are the easy case. In the singular nothing changes, and a describing word in ī stays ī.' },
      {
        say: 'बड़ी दुकान में. मेरी कुर्सी पर. छोटी मेज़ के पास. Say them and notice that nothing moves: not the noun, not the describing word, not मेरी.',
      },
      { phrase: { text: 'मेरी कुर्सी पर', say: 'merī kursī par · meh-ree kur-see par', means: 'on my chair' } },
      { say: 'The plural bends everything that can bend. Nouns take -ों, and a describing word in ā becomes e. “These” and “those” become इन and उन.' },
      {
        say: 'Read these four. Feminine describing words still stay in ī, even in the plural, but the noun takes -ों.',
        board: {
          title: 'The plural',
          lines: [
            'बड़े कमरों में   in the big rooms',
            'इन दुकानों में   in these shops',
            'उन मेज़ों पर   on those tables',
            'बड़ी दुकानों में   in the big shops',
          ],
        },
      },
      { phrase: { text: 'इन दुकानों में', say: 'in dukānoṅ meṅ · in du-kaa-nohn meh(n)', means: 'in these shops' } },
      { speak: { text: 'उन मेज़ों पर', say: 'un mezoṅ par · un meh-zohn par', means: 'on those tables' } },
      {
        check: {
          ask: 'Which says “on those tables”? (मेज़ is feminine)',
          replies: ['उन मेज़ों पर', 'उस मेज़ों पर', 'उन मेज़ें पर'],
          right: 0,
          why: 'In the plural you need उन and -ों before पर. उस is the singular “that,” and -ें is the plain plural, used with no postposition.',
        },
      },
      {
        say: 'One more bend. का, के and की mean “of” or “’s,” and they are postpositions too, so the owner bends before them: मेरे दोस्त का घर, my friend’s house.',
        board: {
          title: 'का, के, की',
          lines: [
            'मेरे दोस्त का घर   my friend’s house',
            'दोस्त की दुकान   the friend’s shop',
            'मेरे दोस्त के घर में   in my friend’s house',
            'का / के / की agree with the thing owned',
          ],
        },
      },
      { phrase: { text: 'मेरे दोस्त का घर', say: 'mere dost kā ghar · meh-reh dost kaa ghur', means: 'my friend’s house' } },
      { speak: { text: 'मेरे दोस्त के घर में', say: 'mere dost ke ghar meṅ · meh-reh dost keh ghur meh(n)', means: 'in my friend’s house' } },
      {
        say: 'Now the mistakes everyone makes at first. You will make them too, and that is fine. The skill is catching them.',
        board: {
          title: 'Three real mistakes',
          lines: [
            '✗ दुकाने में → ✓ दुकान में   (feminine, singular)',
            '✗ बड़ा कमरे में → ✓ बड़े कमरे में',
            '✗ कमरे है → ✓ कमरा है   (no postposition: no bend)',
            'Ask: what word comes right after?',
          ],
        },
      },
      { say: 'Run three questions on every sentence you write: what comes right after, is the word masculine and in ā, and do the others agree? Five seconds.' },
      {
        check: {
          ask: 'Which sentence has no mistake?',
          replies: ['मेरा कमरे बड़ा है', 'मेरे कमरा बड़े है', 'मेरा कमरा बड़ा है'],
          right: 2,
          why: 'No postposition follows, so nothing bends: मेरा कमरा बड़ा है, “my room is big.” The others bend before है.',
        },
      },
      {
        lab: {
          title: 'Fixing bent nouns on the slates',
          at: 1,
          intro: 'Come to the writing slates. Each slate has one sentence with a mistake in it. Find it and fix it.',
          steps: [
            {
              do: 'Read slate one: मैं बड़ा कमरा में हूँ',
              ask: 'How do you repair it?',
              replies: ['मैं बड़े कमरे में हूँ', 'मैं बड़ा कमरे में हूँ', 'मैं बड़े कमरा में हूँ'],
              right: 0,
              why: 'Before में, both the describing word and the noun bend: बड़े कमरे में.',
            },
            {
              do: 'Read slate two: बड़ी दुकानें में चाय है',
              ask: 'The tea is in the big shops. Which repair is right?',
              replies: ['बड़े दुकानों में चाय है', 'बड़ी दुकाने में चाय है', 'बड़ी दुकानों में चाय है'],
              right: 2,
              why: 'The noun takes -ों before में, and बड़ी stays ī because दुकान is feminine.',
            },
            {
              do: 'Read slate three: मेरा दोस्त का घर',
              ask: 'The owner must bend before का. What is the repair?',
              replies: ['मेरे दोस्त की घर', 'मेरे दोस्त का घर', 'मेरा दोस्त के घर'],
              right: 1,
              why: 'मेरा bends to मेरे before का, and का stays का because घर is masculine.',
            },
            { do: 'Wipe a slate and write your own', see: 'Write one phrase with a possessive, a describing word and a postposition. Read it aloud, then run the three-question check on it.' },
          ],
          record: 'In your own words: write the three questions you ask before you say a phrase with a postposition.',
          after: 'That is proofreading, the real skill. Everyone who writes Hindi does it.',
        },
      },
      { listen: { text: 'उन बड़े कमरों में चाय है', ask: 'Where is the tea?', replies: ['In those big rooms', 'In that big room', 'On those big tables'], right: 0, why: 'उन and -ों mark the plural: those rooms. “In” is में.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): My friend’s house is near the market.', accept: ['मेरे दोस्त का घर बाज़ार के पास है', 'मेरे दोस्त का घर बाजार के पास है', ...spell(['mere', 'meray'], ['dost', 'dosth'], 'ka', 'ghar', ['bazaar', 'bazar', 'baazaar', 'baazar'], 'ke', ['paas', 'pas'], ['hai', 'hay'])], hint: 'mere dost … ke paas hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The tea is in the big room.', accept: ['चाय बड़े कमरे में है', ...spell(CHAI, ['bade', 'bare', 'baday'], ['kamre', 'kamray'], MEIN, ['hai', 'hay'])], hint: 'chai … kamre mein hai' } },
      { explain: { ask: 'Explain in your own words which words in a phrase bend before a postposition, and which stay.', look: ['masculine', 'ā', 'postposition', 'feminine'], model: 'Only masculine words that end in ā bend to e, and describing words and owners bend with them. Feminine words, and words with no ā, stay in the singular. In the plural nouns take -ों.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Test each word alone: a masculine word ending in ā bends to e, and the describing words and owners bend even when the noun does not: बड़े घर में.',
      'Feminine words stay as they are in the singular: बड़ी दुकान में. The plural takes -ों on the noun, with इन and उन for “these” and “those.”',
      'का, के and की are postpositions too: मेरे दोस्त के घर में. They agree with the thing owned.',
      'Before you speak, ask: what comes right after? A postposition means a bend; है means none.',
    ],
    words: [
      { term: 'छोटा / छोटे (chhoṭā / chhoṭe)', means: 'small (and the bent form)', say: 'cho-taa / cho-teh' },
      { term: 'दोस्त (dost)', means: 'friend', say: 'dost' },
      { term: 'का / के / की (kā / ke / kī)', means: 'of; ’s', say: 'kaa / keh / kee' },
      { term: 'इन (in)', means: 'these (before a postposition)', say: 'in' },
      { term: 'उन (un)', means: 'those (before a postposition)', say: 'un' },
      { term: 'कमरों (kamroṅ)', means: 'rooms (before a postposition)', say: 'kam-rohn' },
      { term: 'दुकानों (dukānoṅ)', means: 'shops (before a postposition)', say: 'du-kaa-nohn' },
      { term: 'मेज़ों (mezoṅ)', means: 'tables (before a postposition)', say: 'meh-zohn' },
      { term: 'गली (galī)', means: 'lane; narrow street', say: 'ga-lee' },
      { term: 'सड़क (saṛak)', means: 'road', say: 'su-duk' },
    ],
    homework: {
      deed: 'Write ten phrases about one street, with a bend in each',
      how: '1. Pick a street you know (yours, or one from a map). 2. Write ten Hindi phrases about it, each with a postposition: बड़ी दुकान के पास, उन छोटे घरों में, मेरे दोस्त के घर के सामने. 3. Include at least two feminines, two plurals and one का / के / की. 4. Run the three-question check on each and mark every bend with a pencil. 5. Read the ten aloud once and keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hind104-6',
    title: 'Practice: giving a route, step by step',
    minutes: 14,
    goals: [
      'Tell a route of three or four steps in the right order',
      'Use के बाद, से पहले, तक and the ordinals with turnings',
      'Say how far and how long: मीटर, मिनट, पैदल',
    ],
    steps: [
      {
        say: 'A route is a short story told in order. Today you tell one and follow one. The new pieces are small: के बाद, से पहले and a few numbers.',
        board: {
          title: 'HIND 104 · Practice: a route',
          lines: [
            'The case: from the station to a hotel',
            'के बाद after · से पहले before · तक as far as',
            'पहला, दूसरा, तीसरा · गली a lane',
            'सौ मीटर · पाँच मिनट पैदल',
          ],
        },
      },
      { say: 'Worked case. A visitor at the station asks for the hotel. You answer in order: where to go, where to turn, and what stands beside the hotel.' },
      {
        say: 'Four lines tell it. Say them aloud. Notice that दूसरा bends to दूसरे, because चौराहा bends before पर.',
        board: {
          title: 'A route in four lines',
          lines: [
            'सीधे जाइए।   Go straight.',
            'दूसरे चौराहे पर दाएँ मुड़िए।',
            '   At the second crossing, turn right.',
            'बैंक के बाद होटल है।   The hotel is after the bank.',
            'पैदल पाँच मिनट लगते हैं।   Five minutes on foot.',
          ],
        },
      },
      { phrase: { text: 'दूसरे चौराहे पर दाएँ मुड़िए', say: 'dūsre chaurāhe par dāeṅ muṛiye · doos-reh chau-raa-heh par daa-eh(n) mu-ri-yeh', means: 'At the second crossing, turn right' } },
      { say: 'Counting turnings uses the ordinals. They bend like बड़ा before a postposition. For a lane, गली, which is feminine, nothing bends.' },
      {
        say: 'Say पहले मोड़ पर, “at the first turning.” Say तीसरे चौराहे पर, “at the third crossing.” And दूसरी गली में, “in the second lane.”',
        board: {
          title: 'Ordinals in a route',
          lines: [
            'पहला, दूसरा, तीसरा   first, second, third',
            'पहले मोड़ पर   at the first turning',
            'तीसरे चौराहे पर   at the third crossing',
            'दूसरी गली में   in the second lane',
          ],
        },
      },
      { phrase: { text: 'पहले मोड़ पर बाएँ मुड़िए', say: 'pahle moṛ par bāeṅ muṛiye · peh-hleh mor par baa-eh(n) mu-ri-yeh', means: 'At the first turning, turn left' } },
      { speak: { text: 'दूसरी गली में जाइए', say: 'dūsrī galī meṅ jāiye · doos-ree ga-lee meh(n) jaa-i-yeh', means: 'Go into the second lane' } },
      {
        check: {
          ask: 'Which says “Turn left at the third turning”?',
          replies: ['तीसरा मोड़ पर बाएँ मुड़िए', 'तीसरे मोड़ पर बाएँ मुड़िए', 'तीसरे मोड़ पर दाएँ मुड़िए'],
          right: 1,
          why: 'The ordinal bends with मोड़ before पर: तीसरे मोड़ पर. And बाएँ is “left,” while दाएँ is “right.”',
        },
      },
      {
        say: 'Landmarks make a route safe. के बाद is “after” and से पहले is “before.” Both are postposition phrases, so a word like चौराहा bends: चौराहे से पहले.',
        board: {
          title: 'Landmarks',
          lines: [
            'बैंक के बाद   after the bank',
            'चौराहे से पहले   before the crossing',
            'मंदिर तक   as far as the temple',
            'मंदिर तक सीधे जाइए, फिर दाएँ मुड़िए।',
          ],
        },
      },
      { say: 'Say the landmark where you turn, not only the direction. Left and right are easy to mix up in a hurry, but a bank on the corner is hard to miss.' },
      { phrase: { text: 'चौराहे से पहले', say: 'chaurāhe se pahle · chau-raa-heh seh peh-hleh', means: 'before the crossing' } },
      { speak: { text: 'बैंक के बाद होटल है', say: 'baiṅk ke bād hoṭal hai · baink keh baad ho-tul hai', means: 'The hotel is after the bank' } },
      { say: 'Distance and time come last. Ask कितनी दूर है? and answer with मीटर or किलोमीटर, then the time: पैदल पाँच मिनट लगते हैं, five minutes on foot.' },
      {
        say: 'And ऑटो से means “by auto.” The word से is “by,” as in a means of travel. Hear how it sounds in the four lines.',
        board: {
          title: 'How far, how long',
          lines: [
            'कितनी दूर है?   How far is it?',
            'सौ मीटर · दो किलोमीटर   100 m · 2 km',
            'पैदल पाँच मिनट लगते हैं।',
            'ऑटो से दस मिनट लगते हैं।   Ten minutes by auto.',
          ],
        },
      },
      { say: 'If you are not sure how far it is, say so: मुझे पक्का नहीं पता, “I’m not sure.” An honest “not sure” is better than a wrong distance.' },
      { phrase: { text: 'कितनी दूर है?', say: 'kitnī dūr hai? · kit-nee door hai', means: 'How far is it?' } },
      { speak: { text: 'पैदल पाँच मिनट लगते हैं', say: 'paidal pāṅch minaṭ lagte haiṅ · pai-dul paa(n)ch mi-nut lug-teh hai(n)', means: 'It takes five minutes on foot' } },
      {
        check: {
          ask: 'The hotel is 200 meters away, five minutes on foot. Which sentence says it?',
          replies: ['होटल दो सौ मिनट दूर है, पाँच मीटर लगते हैं', 'होटल दो सौ मीटर दूर है, पैदल पाँच मिनट लगते हैं', 'होटल दो सौ मीटर है, ऑटो से पाँच मीटर लगते हैं'],
          right: 1,
          why: 'Distance takes मीटर and time takes मिनट. The first swaps them, and the third puts an auto into a walk.',
        },
      },
      {
        say: 'Mistakes to catch in your own route: steps out of order, a turn with no landmark, and left and right mixed. Always say the landmark where you turn.',
        board: {
          title: 'A good route has',
          lines: [
            '1. Steps in order: सीधे, फिर, फिर',
            '2. A landmark at every turn',
            '3. दाएँ and बाएँ checked twice',
            '4. How far, or how long, at the end',
          ],
        },
      },
      { say: 'Let us walk one on the model. Keep the order in mind: the steps in order, a landmark at every turn, and a distance at the end.' },
      {
        lab: {
          title: 'Walking a route on the model map',
          at: 0,
          intro: 'Come to the demonstration table. The model street is back: a station, two crossings, a bank and a hotel. Walk a route on it.',
          steps: [
            { do: 'Put the pawn at the station', see: 'The street runs straight ahead past two crossings. The bank stands just after the second crossing, and the hotel stands after the bank.' },
            {
              do: 'Say the first move',
              ask: 'The pawn must reach the second crossing. What do you say?',
              replies: ['दूसरे चौराहे तक सीधे जाइए', 'पहले मोड़ पर बाएँ मुड़िए', 'तीसरे चौराहे पर दाएँ मुड़िए'],
              right: 0,
              why: 'तक is “as far as,” and दूसरे bends with चौराहे. The other two send the pawn off the street.',
            },
            {
              do: 'Say where the hotel stands',
              ask: 'The hotel is on the same side as the bank, beyond it. Where is it?',
              replies: ['बैंक से पहले', 'बैंक के बाद', 'बैंक के नीचे'],
              right: 1,
              why: 'Beyond the bank is after it: बैंक के बाद. से पहले would put it before the bank.',
            },
            {
              do: 'Measure the walk',
              ask: 'The pawn walks two blocks of fifty meters each. How far is that?',
              replies: ['पचास मीटर', 'सौ मीटर', 'दो किलोमीटर'],
              right: 1,
              why: 'Two blocks of fifty meters is a hundred: सौ मीटर.',
            },
          ],
          record: 'In your own words: write a four-line route from your door to the nearest shop, in Hindi.',
          after: 'You told a route and followed one. That is the whole skill of giving directions.',
        },
      },
      { listen: { text: 'तीसरे मोड़ पर दाएँ मुड़िए', ask: 'What did you hear?', replies: ['At the third turning, turn right', 'At the third turning, turn left', 'At the first turning, turn right'], right: 0, why: 'तीसरे is “third,” मोड़ is “turning,” and दाएँ is “right.”' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The hotel is after the bank.', accept: ['होटल बैंक के बाद है', 'बैंक के बाद होटल है', ...spell(['hotel', 'hotal'], ['bank', 'baink', 'baenk'], 'ke', ['baad', 'bad'], ['hai', 'hay']), ...spell(['bank', 'baink', 'baenk'], 'ke', ['baad', 'bad'], ['hotel', 'hotal'], ['hai', 'hay'])], hint: 'hotel … ke baad hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): At the second crossing, turn left.', accept: ['दूसरे चौराहे पर बाएँ मुड़िए', 'दूसरे चौराहे पर बायें मुड़िए', ...spell(['doosre', 'dusre', 'dusray'], ['chauraahe', 'chaurahe', 'chauraha'], 'par', ['baayen', 'bayen', 'baaen', 'baen'], ['mudiye', 'mudie', 'mudiyai'])], hint: 'doosre chauraahe par … mudiye' } },
      { note: { prompt: 'Write a four-line route in Hindi from the nearest bus stop or station to your own door. Use a landmark at every turn.', example: 'सीधे जाइए। पहले मोड़ पर बाएँ मुड़िए। बैंक के बाद मेरा घर है।' } },
      { pause: PAUSE },
    ],
    recap: [
      'Tell a route in order, with a landmark at every turn: सीधे जाइए, दूसरे चौराहे पर दाएँ मुड़िए, बैंक के बाद होटल है।',
      'Ordinals bend with their noun before a postposition: पहले मोड़ पर, तीसरे चौराहे पर. A feminine like गली stays: दूसरी गली में.',
      'के बाद is “after,” से पहले is “before” and तक is “as far as.” The word before them bends: चौराहे से पहले.',
      'Say how far and how long: सौ मीटर, पैदल पाँच मिनट लगते हैं, ऑटो से दस मिनट लगते हैं.',
    ],
    words: [
      { term: 'के बाद (ke bād)', means: 'after', say: 'keh baad' },
      { term: 'से पहले (se pahle)', means: 'before', say: 'seh peh-hleh' },
      { term: 'पहला (pahlā)', means: 'first', say: 'peh-hlaa' },
      { term: 'दूसरा (dūsrā)', means: 'second', say: 'doos-raa' },
      { term: 'तीसरा (tīsrā)', means: 'third', say: 'tees-raa' },
      { term: 'गली (galī)', means: 'lane', say: 'ga-lee' },
      { term: 'मीटर (mīṭar)', means: 'meter', say: 'mee-tur' },
      { term: 'किलोमीटर (kilomīṭar)', means: 'kilometer', say: 'ki-lo-mee-tur' },
      { term: 'मिनट (minaṭ)', means: 'minute', say: 'mi-nut' },
      { term: 'कितनी दूर (kitnī dūr)', means: 'how far', say: 'kit-nee door' },
      { term: 'लगते हैं (lagte haiṅ)', means: 'it takes (time)', say: 'lug-teh hai(n)' },
    ],
    homework: {
      deed: 'Write and record a route you know, in Hindi, with landmarks',
      how: '1. Choose a real trip you make: your door to a shop, a stop or a school. 2. Write the route in four to six Hindi lines with का, पहले, दूसरे, के बाद, से पहले and a distance or time. 3. Check that every ordinal bends with its noun. 4. Record yourself reading it on your phone. 5. Keep the page and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hind104-7',
    title: 'Practice: right now, or every day?',
    minutes: 13,
    goals: [
      'Choose between “every day” (जाता हूँ) and “right now” (जा रहा हूँ)',
      'Match रहा, रही and रहे to who is speaking',
      'Send the short travel texts people really send',
    ],
    steps: [
      {
        say: 'नमस्ते! Unit one gave you the right-now form. Today you set it beside the every-day form, until you choose without thinking.',
        board: {
          title: 'HIND 104 · Practice: now or always?',
          lines: [
            'The pair: जाता हूँ (every day) · जा रहा हूँ (now)',
            'The case: texting a friend while you travel',
            'The traps: who is speaking, and आप',
            'The check: three questions',
          ],
        },
      },
      {
        say: 'Here is the pair side by side. The only difference in meaning is whether it is a habit or it is happening as you speak.',
        board: {
          title: 'Habit and now',
          lines: [
            'मैं रोज़ ऑटो लेता हूँ।   I take an auto every day.',
            'मैं अभी ऑटो ले रहा हूँ।   I am taking an auto now.',
            'रोज़ every day · अभी right now',
            'Habit: stem + ता.   Now: stem + रहा.',
          ],
        },
      },
      { phrase: { text: 'मैं रोज़ ऑटो लेता हूँ', say: 'maiṅ roz auto letā hūṅ · mai(n) roz aw-to leh-taa hoo(n)', means: 'I take an auto every day' } },
      { phrase: { text: 'मैं अभी ऑटो ले रहा हूँ', say: 'maiṅ abhī auto le rahā hūṅ · mai(n) a-bhee aw-to leh ra-haa hoo(n)', means: 'I am taking an auto right now' } },
      { say: 'In texts people often drop मैं and write only निकल रहा हूँ. Both are fine, because the ending already tells you who is speaking.' },
      { say: 'Listen for the clock word. रोज़ points to the habit and अभी points to right now. When you hear अभी, expect रहा, रही or रहे.' },
      {
        check: {
          ask: 'Which says “I am taking the metro right now”? (a man speaking)',
          replies: ['मैं मेट्रो लेता हूँ', 'मैं अभी मेट्रो ले रहा हूँ', 'मैं अभी मेट्रो ले रही हूँ'],
          right: 1,
          why: 'अभी and रहा mean right now, and a man says रहा. The first is a habit, and रही is a woman’s.',
        },
      },
      { say: 'When you travel, you text. Four lines cover most messages: leaving, on the way, nearly there, and the bus is coming.' },
      {
        say: 'निकलना is “to set out.” पहुँचना is “to arrive.” With रहा हूँ they give you “I’m leaving” and “I’m arriving.”',
        board: {
          title: 'Four travel texts',
          lines: [
            'मैं निकल रहा हूँ।   I’m leaving now.',
            'मैं रास्ते में हूँ।   I’m on the way.',
            'मैं पहुँच रहा हूँ।   I’m arriving.',
            'बस आ रही है।   The bus is coming.',
          ],
        },
      },
      { phrase: { text: 'मैं निकल रहा हूँ', say: 'maiṅ nikal rahā hūṅ · mai(n) ni-kul ra-haa hoo(n)', means: 'I am leaving now' } },
      { phrase: { text: 'मैं रास्ते में हूँ', say: 'maiṅ rāste meṅ hūṅ · mai(n) raas-teh meh(n) hoo(n)', means: 'I am on the way' } },
      { speak: { text: 'मैं पहुँच रहा हूँ', say: 'maiṅ pahuṅch rahā hūṅ · mai(n) pa-hunch ra-haa hoo(n)', means: 'I am arriving' } },
      {
        say: 'The ending follows whoever is doing the action. A man says रहा. A woman says रही. For हम, आप and वे, use रहे with हैं.',
        board: {
          title: 'Who is doing it?',
          lines: [
            'मैं (man) जा रहा हूँ · मैं (woman) जा रही हूँ',
            'वह (he) आ रहा है · वह (she) आ रही है',
            'हम, आप, वे: आ रहे हैं',
            'बस, ट्रेन, गाड़ी are feminine: आ रही है',
          ],
        },
      },
      {
        check: {
          ask: 'You are a woman texting “I’m leaving now.” Which line is yours?',
          replies: ['मैं निकल रहा हूँ', 'मैं निकलती हूँ', 'मैं निकल रही हूँ'],
          right: 2,
          why: 'A woman says रही, and “now” needs the रही form. निकलती हूँ is a habit, and रहा is a man’s.',
        },
      },
      { say: 'For things around you, the thing is the doer, with no मैं: गाड़ी जा रही है, “the car is going.” Or: एक मिनट, मैं आ रहा हूँ, “One minute, I’m coming.”' },
      { speak: { text: 'आप कहाँ जा रहे हैं?', say: 'āp kahāṅ jā rahe haiṅ? · aap ka-haa(n) jaa ra-heh hai(n)', means: 'Where are you going?' } },
      { speak: { text: 'ट्रेन आ रही है', say: 'ṭren ā rahī hai · tren aa ra-hee hai', means: 'The train is coming' } },
      {
        say: 'Questions use the same form. You will hear these three at every station and stop, so learn them as they are.',
        board: {
          title: 'Three questions',
          lines: [
            'आप कहाँ जा रहे हैं?   Where are you going?',
            'आप क्या कर रहे हैं?   What are you doing?',
            'आप कहाँ से आ रहे हैं?   Where are you coming from?',
            'मैं स्टेशन जा रहा हूँ।   I’m going to the station.',
          ],
        },
      },
      { phrase: { text: 'आप कहाँ से आ रहे हैं?', say: 'āp kahāṅ se ā rahe haiṅ? · aap ka-haa(n) seh aa ra-heh hai(n)', means: 'Where are you coming from?' } },
      {
        check: {
          ask: 'Someone asks “आप क्या कर रहे हैं?” You are drinking tea right now. What do you say?',
          replies: ['मैं चाय पी रहा हूँ', 'मैं चाय पीता हूँ', 'मैं चाय पीते हूँ'],
          right: 0,
          why: 'The question is about now, so the answer is also stem + रहा: पी रहा हूँ. पीता हूँ is a habit.',
        },
      },
      {
        say: 'Three real mistakes to catch. The habit form with रोज़ and now mixed, the wrong ending for the person, and a feminine word with a masculine ending.',
        board: {
          title: 'Three real mistakes',
          lines: [
            '✗ मैं रोज़ जा रहा हूँ → ✓ मैं रोज़ जाता हूँ',
            '✗ मैं जा रहा है → ✓ मैं जा रहा हूँ',
            '✗ ट्रेन आ रहा है → ✓ ट्रेन आ रही है',
            'Check: who? now or every day? then है, हूँ or हैं',
          ],
        },
      },
      { say: 'A habit is a fact about your life, and “now” is a fact about this minute. Say which one you mean, and the ending will follow.' },
      { say: 'Before you send a text, read it once for the ending. A wrong ending is the commonest slip, and the easiest one to fix.' },
      {
        lab: {
          title: 'At the chai stall: what is happening?',
          at: 2,
          intro: 'Come to the chai stall. Raju is working and a customer has just sat down. Say what is happening at each moment.',
          steps: [
            { do: 'Watch Raju fill the kettle', see: 'Raju pours water into the kettle and sets it on the flame. He is doing it as you watch, right now.' },
            {
              do: 'Say what Raju is doing',
              ask: 'Which sentence tells it?',
              replies: ['राजू चाय बनाता है', 'राजू चाय बना रहा है', 'राजू चाय बना रही है'],
              right: 1,
              why: 'It is happening now and Raju is a man: बना रहा है. बनाता है would be his habit.',
            },
            { do: 'Watch the customer sit down', see: 'A woman takes a clay cup from the tray, sits on the bench and sips her tea. You are looking at her as she does it.' },
            {
              do: 'Say what she is doing',
              ask: 'Which sentence tells it?',
              replies: ['वह चाय पीती है', 'वह चाय पी रहा है', 'वह चाय पी रही है'],
              right: 2,
              why: 'It is happening now and she is a woman: पी रही है.',
            },
            {
              do: 'Say what Raju does every day',
              ask: 'Raju sells tea every day. Which sentence says so?',
              replies: ['राजू रोज़ चाय बेचता है', 'राजू रोज़ चाय बेच रहा है', 'राजू अभी चाय बेचता है'],
              right: 0,
              why: 'रोज़ points to the habit: बेचता है. The second is the wrong form for रोज़, and the third has the wrong clock word.',
            },
          ],
          record: 'In your own words: write one sentence about what someone near you is doing now, and one about what they do every day.',
          after: 'You chose the right form each time. That choice is the heart of this lesson.',
        },
      },
      { listen: { text: 'बस आ रही है', ask: 'What is happening?', replies: ['The bus is coming', 'The bus is going', 'The bus comes every day'], right: 0, why: 'आ रही है is the right-now form, and “आना” is “to come.”' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I am going to the station now. (a man)', accept: ['मैं अभी स्टेशन जा रहा हूँ', 'मैं अभी स्टेशन जा रहा हूं', 'मै अभी स्टेशन जा रहा हूँ', ...spell(MAIN, 'abhi', STATION, ['ja', 'jaa'], ['raha', 'rahaa'], HOON)], hint: 'main abhi … ja raha hoon' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The train is coming.', accept: ['ट्रेन आ रही है', ...spell(['train', 'tren'], ['aa', 'a'], ['rahi', 'rahee'], ['hai', 'hay'])], hint: 'train … rahi hai' } },
      { note: { prompt: 'Write the four texts you would send a friend on a journey, in Hindi, with your own endings: leaving, on the way, arriving, the bus is coming.', example: 'मैं निकल रहा हूँ। मैं रास्ते में हूँ। मैं पहुँच रहा हूँ।' } },
      { pause: PAUSE },
    ],
    recap: [
      'Habit is stem + ता + हूँ (मैं रोज़ ऑटो लेता हूँ). Right now is stem + रहा + हूँ (मैं अभी ऑटो ले रहा हूँ). रोज़ and अभी tell you which.',
      'The ending follows the doer: रहा for a man, रही for a woman, रहे for आप, हम and वे. Feminine things take रही: बस आ रही है.',
      'Your four travel texts: मैं निकल रहा हूँ, मैं रास्ते में हूँ, मैं पहुँच रहा हूँ, बस आ रही है.',
      'Three station questions: आप कहाँ जा रहे हैं? आप क्या कर रहे हैं? आप कहाँ से आ रहे हैं?',
    ],
    words: [
      { term: 'रोज़ (roz)', means: 'every day', say: 'roz' },
      { term: 'अभी (abhī)', means: 'right now; just now', say: 'a-bhee' },
      { term: 'निकलना (nikalnā)', means: 'to set out; to leave', say: 'ni-kul-naa' },
      { term: 'पहुँचना (pahuṅchnā)', means: 'to arrive; to reach', say: 'pa-hunch-naa' },
      { term: 'रास्ते में (rāste meṅ)', means: 'on the way', say: 'raas-teh meh(n)' },
      { term: 'आना (ānā)', means: 'to come', say: 'aa-naa' },
      { term: 'लेना (lenā)', means: 'to take', say: 'leh-naa' },
      { term: 'बस (bas)', means: 'bus', say: 'bus' },
      { term: 'गाड़ी (gāṛī)', means: 'car; vehicle; train', say: 'gaa-ree' },
      { term: 'बेचना (bechnā)', means: 'to sell', say: 'baych-naa' },
    ],
    homework: {
      deed: 'Send a friend four travel texts in Hindi, then change each to a habit',
      how: '1. Write four texts in Hindi about a real trip today or tomorrow: leaving, on the way, arriving and one about a bus, train or auto. 2. Send them to a friend or yourself, or write them on paper. 3. Change each into a habit with रोज़: मैं रोज़ … हूँ. 4. Check each ending against who is speaking. 5. Keep the page or the chat.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hind104-8',
    title: 'Practice: reading a timetable in Hindi time',
    minutes: 14,
    goals: [
      'Turn 24-hour times on a board into Hindi clock words',
      'Handle डेढ़ and ढाई, the two special times',
      'Work out when a train arrives and how long a trip takes',
    ],
    steps: [
      {
        say: 'नमस्ते! A station board never says पौने तीन. It says 14:45. Today you read the board and say the time the way a person on the platform would.',
        board: {
          title: 'HIND 104 · Practice: the timetable',
          lines: [
            'The case: four trains on a board in 24-hour time',
            'सवा · साढ़े · पौने · and the special डेढ़, ढाई',
            'कब when · कितने बजे at what time · कितनी देर how long',
            'The check: say it, then check it back',
          ],
        },
      },
      { say: 'Worked case first. The board says 09:00, 13:15, 16:30 and 17:45. Say each one with its part of the day, so no one thinks you mean night.' },
      {
        say: 'After 12:00, subtract twelve. 13 is एक, 16 is चार, 17 is पाँच. Then pick the part of the day: सुबह, दोपहर, शाम or रात.',
        board: {
          title: 'From the board to Hindi',
          lines: [
            '09:00 → सुबह नौ बजे',
            '13:15 → दोपहर सवा एक बजे',
            '16:30 → शाम साढ़े चार बजे',
            '17:45 → शाम पौने छह बजे',
          ],
        },
      },
      { phrase: { text: 'शाम साढ़े चार बजे', say: 'shām sāṛhe chār baje · shaam saa-rheh chaar ba-jeh', means: 'half past four in the evening' } },
      { phrase: { text: 'दोपहर सवा एक बजे', say: 'dopahar savā ek baje · do-pu-har su-vaa ek ba-jeh', means: 'a quarter past one in the afternoon' } },
      {
        check: {
          ask: 'The board says 15:15. How do you say it?',
          replies: ['दोपहर पौने तीन बजे', 'दोपहर सवा तीन बजे', 'शाम साढ़े तीन बजे'],
          right: 1,
          why: '15 minus 12 is 3, and :15 is सवा, a quarter past: सवा तीन. पौने तीन is 2:45 and साढ़े तीन is 3:30.',
        },
      },
      { say: 'Now the two special times. 1:30 is not साढ़े एक, and 2:30 is not साढ़े दो. Hindi has its own words: डेढ़ and ढाई.' },
      {
        say: 'Everything else follows साढ़े. So 3:30 is साढ़े तीन, 4:30 is साढ़े चार and 12:30 is साढ़े बारह. Only 1:30 and 2:30 are special.',
        board: {
          title: 'Two special times',
          lines: [
            '1:30 → डेढ़ बजे   (not साढ़े एक)',
            '2:30 → ढाई बजे   (not साढ़े दो)',
            '12:30 → साढ़े बारह बजे',
            '3:30 → साढ़े तीन बजे',
          ],
        },
      },
      { phrase: { text: 'डेढ़ बजे', say: 'ḍeṛh baje · derh ba-jeh', means: 'half past one' } },
      { speak: { text: 'ढाई बजे', say: 'ḍhāī baje · dhaa-ee ba-jeh', means: 'half past two' } },
      {
        check: {
          ask: 'Which time is पौने नौ बजे?',
          replies: ['8:45', '9:15', '8:15'],
          right: 0,
          why: 'पौने means a quarter before the next hour: a quarter before nine is 8:45. सवा नौ is 9:15.',
        },
      },
      { say: 'Say it the way a clock reads: first the quarter word, then the hour. सवा तीन is “a quarter past three,” and पौने चार is “a quarter to four.”' },
      { say: 'Next, how long. कितनी देर लगती है? asks how long it takes. The answer uses लगना, “to take”: दो घंटे लगते हैं, two hours.' },
      {
        say: 'आधा घंटा is “half an hour.” And ट्रेन आधा घंटा लेट है is a sentence you will hear on every platform in India.',
        board: {
          title: 'How long?',
          lines: [
            'कितनी देर लगती है?   How long does it take?',
            'दो घंटे लगते हैं।   It takes two hours.',
            'आधा घंटा   half an hour',
            'ट्रेन आधा घंटा लेट है।   The train is half an hour late.',
          ],
        },
      },
      { phrase: { text: 'कितनी देर लगती है?', say: 'kitnī der lagtī hai? · kit-nee dayr lug-tee hai', means: 'How long does it take?' } },
      { speak: { text: 'दो घंटे लगते हैं', say: 'do ghaṇṭe lagte haiṅ · do ghun-teh lug-teh hai(n)', means: 'It takes two hours' } },
      { speak: { text: 'ट्रेन आधा घंटा लेट है', say: 'ṭren ādhā ghaṇṭā leṭ hai · tren aa-dhaa ghun-taa let hai', means: 'The train is half an hour late' } },
      { say: 'A board also names the day. आज is “today.” कल means both “yesterday” and “tomorrow,” so listen for the verb, or ask.' },
      { say: 'Two verbs run through platform announcements: ट्रेन पाँच बजे जाती है, “leaves at five,” and ट्रेन पाँच बजे आती है, “arrives at five.”' },
      {
        solve: {
          title: 'Reading the board',
          prompt: 'The board shows a train at 17:45. In Hindi it is पौने ___ बजे. Which number goes in the blank? Type it as a figure.',
          answer: 6,
          unit: 'बजे',
          hints: ['First subtract 12 from 17.', 'पौने means a quarter before the next hour, so look at the hour after the one you found.'],
          solution: '17 − 12 = 5, so the time is 5:45. पौने means a quarter before the next hour, which is six: पौने छह बजे. The blank is 6.',
          after: 'पौने छह बजे. A platform announcer would say it just like that.',
        },
      },
      {
        solve: {
          title: 'How long is the trip?',
          prompt: 'A train leaves at 09:15 and arrives at 12:45. How many minutes is the trip? In Hindi this is साढ़े तीन घंटे.',
          answer: 210,
          unit: 'minutes',
          hints: ['From 09:15 to 12:15 is three hours. How many minutes are in three hours?', 'Then add the remaining thirty minutes.'],
          solution: '09:15 to 12:15 is 3 hours, which is 180 minutes. From 12:15 to 12:45 is 30 more, so 210 minutes, or साढ़े तीन घंटे.',
        },
      },
      {
        check: {
          ask: 'The timetable says 14:30. What do you say?',
          replies: ['दोपहर साढ़े दो बजे', 'दोपहर ढाई बजे', 'दोपहर डेढ़ बजे'],
          right: 1,
          why: '14 minus 12 is 2, and 2:30 is the special word ढाई. डेढ़ is 1:30.',
        },
      },
      { say: 'If you do not catch a time, say it back with a number you can check: क्या यह सवा तीन बजे है? Repeating it back is how station staff catch mistakes.' },
      {
        say: 'Mistakes to look for in your own work: forgetting to subtract twelve, saying साढ़े एक for 1:30, and mixing पौने, before the hour, with सवा, after it.',
        board: {
          title: 'Check your own work',
          lines: [
            '1. Over 12:00? Subtract twelve',
            '2. 1:30 and 2:30? डेढ़ and ढाई',
            '3. पौने is before the hour, सवा after it',
            '4. Say it aloud with सुबह, दोपहर, शाम or रात',
          ],
        },
      },
      {
        lab: {
          title: 'Writing the timetable in Hindi time',
          at: 1,
          intro: 'Come to the writing slates. Four trains are chalked up in 24-hour time. Write each one in Hindi words.',
          steps: [
            {
              do: 'Read the first train: 07:30',
              ask: 'How do you write it?',
              replies: ['सुबह साढ़े सात बजे', 'सुबह सवा सात बजे', 'सुबह पौने आठ बजे'],
              right: 0,
              why: '7:30 is half past seven: साढ़े सात. सवा सात is 7:15 and पौने आठ is 7:45.',
            },
            {
              do: 'Read the second train: 11:45',
              ask: 'How do you write it?',
              replies: ['सुबह सवा ग्यारह बजे', 'सुबह साढ़े ग्यारह बजे', 'सुबह पौने बारह बजे'],
              right: 2,
              why: '11:45 is a quarter before twelve: पौने बारह.',
            },
            {
              do: 'Read the third train: 13:30',
              ask: 'How do you write it?',
              replies: ['दोपहर साढ़े एक बजे', 'दोपहर डेढ़ बजे', 'दोपहर ढाई बजे'],
              right: 1,
              why: '13:30 is 1:30, the special word डेढ़.',
            },
            {
              do: 'Read the fourth train: 21:15',
              ask: 'How do you write it?',
              replies: ['रात सवा नौ बजे', 'रात पौने नौ बजे', 'रात साढ़े नौ बजे'],
              right: 0,
              why: '21 minus 12 is 9, and :15 is सवा: रात सवा नौ बजे.',
            },
          ],
          record: 'In your own words: write the four steps of your own check for a time on a board.',
          after: 'Four trains, four times, all in Hindi. You can read a real board now.',
        },
      },
      { listen: { text: 'ट्रेन पौने पाँच बजे की है', ask: 'When is the train?', replies: ['At 4:45', 'At 5:15', 'At 5:45'], right: 0, why: 'पौने पाँच is a quarter before five, so 4:45.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): It is half past four.', accept: ['साढ़े चार बजे हैं', 'साढे चार बजे हैं', ...spell(['saadhe', 'sadhe', 'saarhe', 'sarhe'], ['chaar', 'char'], 'baje', HAIN)], hint: 'saadhe … baje hain' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The train is half an hour late.', accept: ['ट्रेन आधा घंटा लेट है', ...spell(['train', 'tren'], ['aadha', 'adha'], ['ghanta', 'ghanta', 'ghanta'], ['late', 'let'], ['hai', 'hay'])], hint: 'train aadha … late hai' } },
      { note: { prompt: 'Write four times from your own day in Hindi, with सवा, साढ़े or पौने in two of them, and say which part of the day each one is.', example: 'शाम साढ़े पाँच बजे मैं घर जाता हूँ।' } },
      { pause: PAUSE },
    ],
    recap: [
      'Over 12:00, subtract twelve and name the part of the day: 16:30 is शाम साढ़े चार बजे. सवा is a quarter past, साढ़े half past, पौने a quarter to.',
      '1:30 is डेढ़ बजे and 2:30 is ढाई बजे. Every other half hour uses साढ़े.',
      'Ask कितनी देर लगती है? and answer दो घंटे लगते हैं. आधा घंटा is half an hour, and ट्रेन लेट है is “the train is late.”',
      'Check your own work: subtract twelve, watch डेढ़ and ढाई, tell पौने from सवा, and say it aloud.',
    ],
    words: [
      { term: 'डेढ़ (ḍeṛh)', means: 'one and a half', say: 'derh' },
      { term: 'ढाई (ḍhāī)', means: 'two and a half', say: 'dhaa-ee' },
      { term: 'दोपहर (dopahar)', means: 'afternoon; midday', say: 'do-pu-har' },
      { term: 'घंटा (ghaṇṭā)', means: 'hour', say: 'ghun-taa' },
      { term: 'आधा (ādhā)', means: 'half', say: 'aa-dhaa' },
      { term: 'देर (der)', means: 'delay; a long time', say: 'dayr' },
      { term: 'लेट (leṭ)', means: 'late', say: 'let' },
      { term: 'कब (kab)', means: 'when', say: 'kub' },
      { term: 'समय (samay)', means: 'time', say: 'su-mai' },
      { term: 'आना / जाना (ānā / jānā)', means: 'to arrive; to depart (a train)', say: 'aa-naa / jaa-naa' },
    ],
    homework: {
      deed: 'Translate a real timetable into Hindi time words',
      how: '1. Open any real timetable: a bus, a train, a school bell schedule or a store’s hours. 2. Pick six times in 24-hour form. 3. Write each in Hindi words with its part of the day, using डेढ़ and ढाई where they belong. 4. Work out one trip length in Hindi: दो घंटे लगते हैं. 5. Read the six aloud and keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hind104-9',
    title: 'On the job: the hotel front desk',
    minutes: 14,
    goals: [
      'Greet a Hindi-speaking guest and offer help the way a front desk does',
      'Give directions to the nearest metro station from a map card',
      'Know when to say “I’m not sure,” and write a handoff note',
    ],
    steps: [
      {
        say: 'नमस्ते! Unit three is the real job. Today you work the front desk of a small hotel, and a Hindi-speaking guest asks how to reach the metro.',
        board: {
          title: 'HIND 104 · On the job: front desk',
          lines: [
            'The case: a guest asks for the nearest metro',
            'The tool: the area map card on the desk',
            'The words: मेट्रो, पैदल, कितनी दूर, पक्का',
            'The result: a handoff note for the next shift',
          ],
        },
      },
      { say: 'A front desk opens with a greeting and an offer. You say नमस्ते, then क्या मैं आपकी मदद कर सकता हूँ? Take that as one phrase. A woman says सकती.' },
      {
        say: 'Welcome is आपका स्वागत है. The guest often says धन्यवाद, and you answer कोई बात नहीं, “no problem.” This is the whole opening.',
        board: {
          title: 'At the desk',
          lines: [
            'नमस्ते। आपका स्वागत है।   Welcome.',
            'क्या मैं आपकी मदद कर सकता हूँ?   May I help you?',
            '(a woman says: कर सकती हूँ)',
            'आप कहाँ जा रहे हैं?   Where are you going?',
          ],
        },
      },
      { phrase: { text: 'आपका स्वागत है', say: 'āpkā svāgat hai · aap-kaa swaa-gut hai', means: 'Welcome' } },
      { phrase: { text: 'क्या मैं आपकी मदद कर सकता हूँ?', say: 'kyā maiṅ āpkī madad kar saktā hūṅ? · kyaa mai(n) aap-kee ma-dud kar suk-taa hoo(n)', means: 'May I help you?' } },
      { say: 'The guest will say: मुझे मेट्रो स्टेशन जाना है. That is HIND 202 grammar, “I want to go.” For now just listen for the place: मेट्रो स्टेशन.' },
      { say: 'Guests ask three things: where it is, how to go, and how far. You already have an answer to each: कहाँ, सीधे जाइए, and कितनी दूर.' },
      {
        say: 'Your tool is the area map card. It shows the hotel, the bank, the market and the metro. You point, and you say the route in order.',
        board: {
          title: 'Using the map card',
          lines: [
            '1. Find the guest’s place on the card',
            '2. Put a finger on the hotel',
            '3. Say the route in order, with landmarks',
            '4. Say how long it takes on foot',
          ],
        },
      },
      {
        say: 'Keep each line short. A tired guest needs four short lines, not one long one. Here is a full answer, as a desk clerk would give it.',
        board: {
          title: 'A full answer',
          lines: [
            'सीधे जाइए।   Go straight.',
            'दूसरे चौराहे पर दाएँ मुड़िए।',
            'मेट्रो स्टेशन बैंक के सामने है।',
            'पैदल दस मिनट लगते हैं।',
          ],
        },
      },
      { phrase: { text: 'मेट्रो स्टेशन बैंक के सामने है', say: 'meṭro sṭeshan baiṅk ke sāmne hai · met-ro stay-shun baink keh saam-neh hai', means: 'The metro station is in front of the bank' } },
      { speak: { text: 'सीधे जाइए, फिर दूसरे चौराहे पर दाएँ मुड़िए', say: 'sīdhe jāiye, phir dūsre chaurāhe par dāeṅ muṛiye', means: 'Go straight, then turn right at the second crossing' } },
      { say: 'If you are not sure, say so: मुझे पक्का नहीं पता. Then add एक मिनट रुकिए, “one minute, please,” and check with the map or your manager.' },
      { say: 'Keep your tone calm and your sentences short. A guest who is tired or lost does not need a speech. He needs the next step.' },
      { phrase: { text: 'एक मिनट रुकिए', say: 'ek minaṭ rukiye · ek mi-nut ru-ki-yeh', means: 'One minute, please' } },
      { say: 'Say it plainly, even if your Hindi is slow. Guests are glad when you try, and they will often slow down and help you finish the sentence.' },
      {
        check: {
          ask: 'A guest asks about the metro and you are not sure which gate is open. What is the best move?',
          replies: ['Guess a gate and send him there', 'Say “मुझे पक्का नहीं पता, एक मिनट रुकिए,” then check', 'Tell him to ask someone in the street'],
          right: 1,
          why: 'Saying you are not sure is honest and polite, and checking costs a minute. A wrong gate costs the guest much more.',
        },
      },
      {
        say: 'Safety matters at the desk. Late at night, do not send a guest to walk through dark lanes. Offer a taxi or a cab from the app, and book it with them.',
        board: {
          title: 'Late at night',
          lines: [
            'रात को देर से   late at night',
            'पैदल नहीं, टैक्सी लीजिए   a taxi, not a walk',
            'कैब बुक कीजिए   please book a cab',
            'मैं कैब बुक कर रहा हूँ   I’m booking a cab',
          ],
        },
      },
      { speak: { text: 'कैब बुक कीजिए', say: 'kaib buk kījiye · kaib buk kee-ji-yeh', means: 'Please book a cab' } },
      { speak: { text: 'मैं कैब बुक कर रहा हूँ', say: 'maiṅ kaib buk kar rahā hūṅ · mai(n) kaib buk kar ra-haa hoo(n)', means: 'I am booking a cab' } },
      {
        check: {
          ask: 'It is 11 PM. A guest wants the metro, one kilometer away through dark lanes. What do you do?',
          replies: ['Book him a taxi or a cab', 'Point down the lane and say “straight”', 'Say the metro is closed'],
          right: 0,
          why: 'A safe ride is part of good service. Never guess the metro is closed, and never send a guest alone down a dark lane.',
        },
      },
      {
        say: 'End the job with a note for the next shift. Short, plain, in English or Hindi: who, what they asked, what you told them, and what is still open.',
        board: {
          title: 'The handoff note',
          lines: [
            'Guest: room 204, asked for the metro',
            'Told: straight, right at the second crossing',
            'Metro is opposite the bank, ten minutes on foot',
            'Open: may ask for a cab tonight',
          ],
        },
      },
      {
        lab: {
          title: 'The front-desk map card',
          at: 0,
          intro: 'Come to the demonstration table. The area map card is laid out, and a guest is waiting. Answer him from the card.',
          steps: [
            { do: 'Read the guest’s request', see: 'A man in his sixties holds up a phone with a station name. He says, “मुझे मेट्रो स्टेशन जाना है.” The card shows the metro two crossings from the hotel, across from the bank.' },
            {
              do: 'Find the metro on the card',
              ask: 'Where is the metro in relation to the bank?',
              replies: ['बैंक के सामने', 'बैंक के पीछे', 'बैंक के ऊपर'],
              right: 0,
              why: 'The card shows it across the road from the bank: बैंक के सामने.',
            },
            {
              do: 'Say the route',
              ask: 'Which route is in the right order?',
              replies: ['दूसरे चौराहे पर दाएँ मुड़िए, फिर सीधे जाइए', 'सीधे जाइए, फिर दूसरे चौराहे पर दाएँ मुड़िए', 'पहले मोड़ पर बाएँ मुड़िए, फिर सीधे जाइए'],
              right: 1,
              why: 'On the card you go straight to the second crossing and then turn right. The other routes turn first or turn the wrong way.',
            },
            {
              do: 'Say how long it takes',
              ask: 'It is about 500 meters, and the guest is not young. Which answer is fair?',
              replies: ['पैदल दो मिनट लगते हैं', 'पैदल दस मिनट लगते हैं', 'पैदल एक घंटा लगता है'],
              right: 1,
              why: 'About ten minutes on foot is fair for 500 meters at a gentle pace. Two minutes is too fast, and an hour is far too long.',
            },
            { do: 'Write the note for the next shift', see: 'On a card you write three lines: the room, what he asked, what you told him. The next clerk can pick up from there.' },
          ],
          record: 'In your own words: write the route from your own door to the nearest bus stop in four short Hindi lines.',
          after: 'The guest says धन्यवाद and heads out. A good desk clerk makes the next step easy.',
        },
      },
      { listen: { text: 'मुझे मेट्रो स्टेशन जाना है', ask: 'Where does the guest want to go?', replies: ['To the metro station', 'To the market', 'To the hotel'], right: 0, why: 'मेट्रो स्टेशन is “metro station.” The rest of the sentence is HIND 202; the place is what you listen for.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): May I help you? (a man speaking)', accept: ['क्या मैं आपकी मदद कर सकता हूँ', 'क्या मैं आपकी मदद कर सकता हूं', ...spell(['kya', 'kyaa'], MAIN, ['aapki', 'apki'], 'madad', 'kar', ['sakta', 'saktaa'], HOON)], hint: 'kya main aapki … kar sakta hoon' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The metro station is in front of the bank.', accept: ['मेट्रो स्टेशन बैंक के सामने है', ...spell(['metro', 'meṭro'], STATION, ['bank', 'baink', 'baenk'], 'ke', ['saamne', 'samne'], ['hai', 'hay'])], hint: 'metro station bank … hai' } },
      { explain: { ask: 'Explain in your own words what you do at the desk when you are not sure of a route.', look: ['not sure', 'check', 'manager', 'honest'], model: 'I say I am not sure (मुझे पक्का नहीं पता), ask the guest to wait a minute, and check the map or my manager. I never guess a route, because a wrong one wastes the guest’s time or puts him at risk.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A desk opens with नमस्ते, आपका स्वागत है and क्या मैं आपकी मदद कर सकता हूँ? (a woman: सकती). धन्यवाद is answered with कोई बात नहीं.',
      'Give a route from the map card in order and in short lines, with a landmark and a time: पैदल दस मिनट लगते हैं.',
      'Honesty first: मुझे पक्का नहीं पता, एक मिनट रुकिए. Late at night, book a taxi or cab instead of sending a guest down dark lanes.',
      'Close with a short handoff note: who, what they asked, what you told them, what is still open.',
    ],
    words: [
      { term: 'स्वागत (svāgat)', means: 'welcome', say: 'swaa-gut' },
      { term: 'मदद (madad)', means: 'help', say: 'ma-dud' },
      { term: 'मेट्रो (meṭro)', means: 'metro', say: 'met-ro' },
      { term: 'नक्शा (nakshā)', means: 'map', say: 'nuk-shaa' },
      { term: 'पक्का (pakkā)', means: 'sure; certain', say: 'puk-kaa' },
      { term: 'पता (patā)', means: 'knowledge; address', say: 'pa-taa' },
      { term: 'रुकिए (rukiye)', means: 'please wait', say: 'ru-ki-yeh' },
      { term: 'टैक्सी (ṭaiksī)', means: 'taxi', say: 'taik-see' },
      { term: 'कैब (kaib)', means: 'cab (from an app)', say: 'kaib' },
      { term: 'धन्यवाद (dhanyavād)', means: 'thank you', say: 'dhun-ya-vaad' },
    ],
    homework: {
      deed: 'Write a front-desk script for your own street, in Hindi',
      how: '1. Pretend your home or school is the hotel. 2. On a map app, find the nearest bus stop or station and note the landmarks. 3. Write the greeting and a four-line Hindi route from your door to it, with a landmark at each turn and the time on foot. 4. Add one line for late at night, with a taxi or cab. 5. Write a three-line handoff note in English. 6. Read it aloud once and keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hind104-10',
    title: 'On the job: booking a ride and meeting the driver',
    minutes: 14,
    goals: [
      'Read a ride booking screen and say its parts in Hindi',
      'Tell a driver where you are and when you will arrive',
      'Keep a rider safe: the plate, the name, the OTP, the shared trip',
    ],
    steps: [
      {
        say: 'नमस्ते! You now work for a small tour company. A visiting family lands this evening, and you book their pickup and talk to the driver.',
        board: {
          title: 'HIND 104 · On the job: the ride',
          lines: [
            'The case: a visiting family needs a pickup',
            'The tool: the ride app’s booking screen',
            'The words: पिकअप, ड्रॉप, गाड़ी नंबर, ओटीपी',
            'The result: a message to the family',
          ],
        },
      },
      { say: 'Ride apps such as Uber and Ola are used across Indian cities, alongside the black-and-yellow taxis and the auto-rickshaws. You will see all of them.' },
      {
        say: 'The booking screen has the same few parts in every app. Learn them by their Hindi names, because that is what the driver will say on the phone.',
        board: {
          title: 'The booking screen',
          lines: [
            'पिकअप   pickup (where you start)',
            'ड्रॉप   drop (where you end)',
            'गाड़ी नंबर   number plate',
            'ड्राइवर का नाम   driver’s name',
          ],
        },
      },
      { phrase: { text: 'पिकअप कहाँ है?', say: 'pikap kahāṅ hai? · pi-kup ka-haa(n) hai', means: 'Where is the pickup?' } },
      { say: 'The screen also shows a fare estimate, the किराया. You read it with the numbers from HIND 103: दो सौ रुपये, two hundred rupees.' },
      {
        say: 'Now the call. The driver is near the airport and cannot find you. You tell him where you stand and when you arrive.',
        board: {
          title: 'On the phone',
          lines: [
            'भैया, आप कहाँ हैं?   Where are you?',
            'मैं गेट नंबर दो के सामने हूँ।',
            'मैं पाँच मिनट में पहुँच रहा हूँ।',
            'सफ़ेद गाड़ी है।   It is a white car.',
          ],
        },
      },
      { phrase: { text: 'भैया, आप कहाँ हैं?', say: 'bhaiyā, āp kahāṅ haiṅ? · bhai-yaa aap ka-haa(n) hai(n)', means: 'Brother, where are you?' } },
      { speak: { text: 'मैं गेट नंबर दो के सामने हूँ', say: 'maiṅ geṭ nambar do ke sāmne hūṅ · mai(n) get num-bur do keh saam-neh hoo(n)', means: 'I am in front of gate number two' } },
      { speak: { text: 'मैं पाँच मिनट में पहुँच रहा हूँ', say: 'maiṅ pāṅch minaṭ meṅ pahuṅch rahā hūṅ', means: 'I will be there in five minutes' } },
      { say: 'A good pickup point has a landmark, like a gate number. It saves the driver five minutes of circling, and it saves the family a cold wait.' },
      { say: 'Colors help in a crowd. सफ़ेद is white and लाल is red, and they never change. But काला changes with gender: काली गाड़ी, because गाड़ी is feminine.' },
      {
        check: {
          ask: 'The driver asks “आप कहाँ हैं?” You stand in front of gate number two. What do you say?',
          replies: ['मैं गेट नंबर दो के सामने हूँ', 'मैं गेट नंबर दो जा रहा हूँ', 'गेट नंबर दो कहाँ है'],
          right: 0,
          why: 'He asked where you are, so you say where you stand: के सामने is “in front of.” The second says you are going there, and the third asks a question.',
        },
      },
      { say: 'Safety comes before speed. Before anyone gets in, check the plate and the driver’s name on the screen, and share the trip with someone you trust.' },
      {
        say: 'The app also gives a short PIN called an OTP. Tell it to the driver only once you are in the car. Never read it out to anyone on the phone.',
        board: {
          title: 'A safe ride',
          lines: [
            'गाड़ी नंबर देखिए   check the plate',
            'ड्राइवर का नाम देखिए   check the name',
            'ओटीपी सिर्फ़ ड्राइवर को   OTP only to the driver',
            'ट्रिप शेयर कीजिए   share the trip',
          ],
        },
      },
      { phrase: { text: 'गाड़ी नंबर देखिए', say: 'gāṛī nambar dekhiye · gaa-ree num-bur deh-khi-yeh', means: 'Please check the number plate' } },
      { phrase: { text: 'ओटीपी सिर्फ़ ड्राइवर को', say: 'oṭīpī sirf ḍrāivar ko · o-tee-pee sirf drai-var ko', means: 'The OTP only to the driver' } },
      { speak: { text: 'ट्रिप शेयर कीजिए', say: 'ṭrip sheyar kījiye · trip share kee-ji-yeh', means: 'Please share the trip' } },
      {
        check: {
          ask: 'A caller says he is from the app and asks you to read out your OTP over the phone. What do you do?',
          replies: ['Read it out, he is from the app', 'Give it only to the driver, in the car, never on a call', 'Send it to him by text instead'],
          right: 1,
          why: 'The OTP is for the driver at the start of the ride. A caller who asks for it is a scam, however official he sounds.',
        },
      },
      { say: 'Say your destination clearly and by a landmark, not only a street name. Drivers know the bank, the temple and the market better than the lane numbers.' },
      { say: 'Autos are different. Many run on a meter, so say मीटर से चलिए. If a driver names a fixed price, agree on it before you sit, not after.' },
      {
        say: 'The last step is a message to the family, in Hindi they can read at once. Where to stand, what car, who drives, and when.',
        board: {
          title: 'The message',
          lines: [
            'गेट नंबर दो के सामने रुकिए।',
            '   Wait in front of gate 2.',
            'सफ़ेद गाड़ी आ रही है।   A white car is coming.',
            'ड्राइवर पाँच मिनट में पहुँच रहा है।',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the booking screen',
          at: 0,
          intro: 'Come to the demonstration table. A booking screen is laid out like a ride app. Read it and meet the driver.',
          steps: [
            { do: 'Read the screen', see: 'Pickup: gate number two. Drop: the hotel. Driver: Rajesh. Car: white. The map shows the car four minutes away.' },
            {
              do: 'Check the car that arrives',
              ask: 'The screen says a white car, but a black car stops and the driver says he is yours. What do you do?',
              replies: ['Get in, it is close enough', 'Say no, and check the plate and name on the screen', 'Give him the OTP first'],
              right: 1,
              why: 'The plate and the name on the screen are the proof. A different car is a stop sign, whatever the driver says.',
            },
            {
              do: 'Answer the driver’s call',
              ask: 'The driver calls: “आप कहाँ हैं?” You stand near the chai stall. Which answer is true?',
              replies: ['मैं चाय की दुकान के पास हूँ', 'मैं चाय की दुकान के पास जा रहा है', 'मैं चाय की दुकान में पास हूँ'],
              right: 0,
              why: 'के पास is “near,” and चाय की दुकान agrees with the feminine दुकान. The others have the wrong ending or a broken pair.',
            },
            { do: 'Message the family', see: 'You type four short Hindi lines: where to stand, the car’s color, the driver’s name and the time. They answer with a thumbs-up.' },
          ],
          record: 'In your own words: list the three things you check before you get into any ride.',
          after: 'The plate, the name and the OTP. Three checks, and the family is safe.',
        },
      },
      { listen: { text: 'मैं पाँच मिनट में पहुँच रहा हूँ', ask: 'What does the driver say?', replies: ['He will be there in five minutes', 'He left five minutes ago', 'He will wait five minutes'], right: 0, why: 'पाँच मिनट में is “in five minutes,” and पहुँच रहा हूँ is “I’m arriving.”' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Where are you? (polite, to a driver)', accept: ['आप कहाँ हैं', ...spell(['aap', 'ap'], KAHAN, HAIN)], hint: 'aap … hain' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I am in front of gate number two.', accept: ['मैं गेट नंबर दो के सामने हूँ', 'मैं गेट नम्बर दो के सामने हूँ', ...spell(MAIN, ['gate', 'get'], ['number', 'nambar', 'no'], 'do', 'ke', ['saamne', 'samne'], HOON)], hint: 'main gate number do … hoon' } },
      { note: { prompt: 'Write the four-line message you would send a visiting family about their pickup, in Hindi.', example: 'गेट नंबर दो के सामने रुकिए। सफ़ेद गाड़ी आ रही है।' } },
      { pause: PAUSE },
    ],
    recap: [
      'A booking screen has the पिकअप, the ड्रॉप, the गाड़ी नंबर and the ड्राइवर का नाम. The fare is the किराया.',
      'On the phone: भैया, आप कहाँ हैं? मैं गेट नंबर दो के सामने हूँ। मैं पाँच मिनट में पहुँच रहा हूँ।',
      'A safe ride: check the plate and the name, give the OTP only to the driver in the car, and share the trip.',
      'Send the family four plain lines: where to wait, what car, who drives, when. For an auto: मीटर से चलिए.',
    ],
    words: [
      { term: 'पिकअप (pikap)', means: 'pickup', say: 'pi-kup' },
      { term: 'ड्रॉप (ḍrop)', means: 'drop-off', say: 'drop' },
      { term: 'गाड़ी नंबर (gāṛī nambar)', means: 'number plate', say: 'gaa-ree num-bur' },
      { term: 'ड्राइवर (ḍrāivar)', means: 'driver', say: 'drai-var' },
      { term: 'किराया (kirāyā)', means: 'fare', say: 'ki-raa-yaa' },
      { term: 'ओटीपी (oṭīpī)', means: 'OTP, a one-time PIN', say: 'o-tee-pee' },
      { term: 'सफ़ेद (safed)', means: 'white', say: 'sa-fayd' },
      { term: 'काला / काली (kālā / kālī)', means: 'black (masculine / feminine)', say: 'kaa-laa / kaa-lee' },
      { term: 'लाल (lāl)', means: 'red', say: 'laal' },
      { term: 'गेट (geṭ)', means: 'gate', say: 'get' },
    ],
    homework: {
      deed: 'Write a rider’s checklist and a pickup message in Hindi',
      how: '1. Open a ride app, or a screenshot of one, and do not book anything. 2. Write the screen’s parts in Hindi: पिकअप, ड्रॉप, गाड़ी नंबर, ड्राइवर का नाम. 3. Write the three safety checks in Hindi. 4. Write a four-line Hindi message to a friend about meeting a ride at a real place you know, with a landmark. 5. Read it aloud and keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hind104-11',
    title: 'On the job: reading a train ticket and the announcement',
    minutes: 14,
    goals: [
      'Read the key facts on a train ticket in Hindi: train, coach, seat, time',
      'Follow a platform announcement and take a traveler to the right place',
      'Pass the facts on in a short message, and stay safe at a station',
    ],
    steps: [
      {
        say: 'नमस्ते! Today you are a tour assistant at a railway station. An elderly traveler holds up a ticket and asks, “Which train, which platform?”',
        board: {
          title: 'HIND 104 · On the job: the train',
          lines: [
            'The case: help a traveler find the right train',
            'The tools: the e-ticket and the display board',
            'The words: गाड़ी संख्या, डिब्बा, सीट, प्लेटफ़ॉर्म',
            'The result: a short message with the facts',
          ],
        },
      },
      { say: 'An e-ticket from IRCTC, the railway’s booking site, lists the train, the date, the two stations, the coach and the seat. Those are your facts.' },
      {
        say: 'Every field has a Hindi name you will hear and see on signs. The PNR is a ten-digit booking number, and staff may ask for it.',
        board: {
          title: 'The ticket in Hindi',
          lines: [
            'गाड़ी संख्या   train number',
            'डिब्बा   coach · सीट   seat',
            'कहाँ से   from · कहाँ तक   to',
            'पीएनआर   PNR (a ten-digit booking number)',
          ],
        },
      },
      { phrase: { text: 'आपका डिब्बा कौन सा है?', say: 'āpkā ḍibbā kaun sā hai? · aap-kaa dib-baa kaun saa hai', means: 'Which coach is yours?' } },
      { phrase: { text: 'आपकी सीट कौन सी है?', say: 'āpkī sīṭ kaun sī hai? · aap-kee seet kaun see hai', means: 'Which seat is yours?' } },
      { say: 'Notice the match. डिब्बा is masculine: आपका, कौन सा. सीट is feminine: आपकी, कौन सी. It is the agreement you practiced with मेरा and मेरी.' },
      { say: 'Coaches carry a letter and a number, like S4 or B2, and seats are numbers. Say them as they are written: एस फ़ोर, सीट बीस.' },
      {
        say: 'Then the announcement. It opens with यात्रीगण कृपया ध्यान दें. Real ones say दिल्ली जाने वाली गाड़ी, “the train going to Delhi”: just recognize it.',
        board: {
          title: 'The announcement',
          lines: [
            'यात्रीगण कृपया ध्यान दें।   Attention, passengers.',
            'दिल्ली की गाड़ी प्लेटफ़ॉर्म नंबर तीन पर आ रही है।',
            '   The Delhi train is arriving on platform 3.',
            'गाड़ी आधा घंटा लेट है।   The train is half an hour late.',
          ],
        },
      },
      { phrase: { text: 'यात्रीगण कृपया ध्यान दें', say: 'yātrīgaṇ kṛpayā dhyān deṅ · yaa-tree-gun kri-pa-yaa dhyaan dayn', means: 'Passengers, please pay attention' } },
      { speak: { text: 'गाड़ी प्लेटफ़ॉर्म नंबर तीन पर आ रही है', say: 'gāṛī pleṭfārm nambar tīn par ā rahī hai', means: 'The train is arriving on platform three' } },
      {
        check: {
          ask: 'You hear: “दिल्ली की गाड़ी प्लेटफ़ॉर्म नंबर तीन पर आ रही है.” Where do you take your traveler?',
          replies: ['To platform one', 'To the ticket office', 'To platform three'],
          right: 2,
          why: 'तीन पर is “on three,” and आ रही है is “is arriving.” You take him to platform three.',
        },
      },
      { say: 'Big stations show Hindi and English on the display board. Match the train number on the ticket to the board, not only the name.' },
      {
        say: 'Safety at a station: keep the ticket and ID handy, stay with the bags, and ignore a stranger who “helps” and asks for money. Ask uniformed staff.',
        board: {
          title: 'Where to ask',
          lines: [
            'पूछताछ   inquiries (the information counter)',
            'टिकट घर   the ticket office',
            'वर्दी में स्टाफ़   staff in uniform',
            'अनजान आदमी के साथ नहीं   not with a stranger',
          ],
        },
      },
      {
        check: {
          ask: 'A stranger says your platform has changed and asks you to follow him. What is best?',
          replies: ['Follow him, he seems to know', 'Give him the ticket so he can check', 'Check the board or ask at पूछताछ'],
          right: 2,
          why: 'The board and the inquiry counter are reliable. A stranger who leads you away or takes your ticket is not.',
        },
      },
      { say: 'One honest rule. Never promise a time. Say what the board says: गाड़ी आधा घंटा लेट है. Times change, and you only report what you saw.' },
      {
        say: 'End with a short message he can keep: the time, the platform, the coach and seat, and where you will be.',
        board: {
          title: 'Message to the traveler',
          lines: [
            'आपकी गाड़ी शाम पौने छह बजे की है।',
            'प्लेटफ़ॉर्म नंबर तीन। डिब्बा एस फ़ोर, सीट बीस।',
            'पाँच बजे स्टेशन पहुँचिए।   Reach the station at five.',
            'मैं गेट के पास हूँ।   I am near the gate.',
          ],
        },
      },
      { say: 'The ticket itself is a document to protect. Do not post a photo of it online: the PNR and the name can be misused. Show it only to staff.' },
      { say: 'Name the time with its part of the day, as you practiced: शाम पौने छह बजे. A traveler who hears “evening” will not mix it up with morning.' },
      { phrase: { text: 'आपकी गाड़ी कितने बजे की है?', say: 'āpkī gāṛī kitne baje kī hai? · aap-kee gaa-ree kit-neh ba-jeh kee hai', means: 'What time is your train?' } },
      { speak: { text: 'आपकी सीट कौन सी है?', say: 'āpkī sīṭ kaun sī hai? · aap-kee seet kaun see hai', means: 'Which seat is yours?' } },
      { speak: { text: 'डिब्बा एस फ़ोर, सीट बीस', say: 'ḍibbā es for, sīṭ bīs · dib-baa es for seet bees', means: 'Coach S4, seat twenty' } },
      {
        lab: {
          title: 'Filling in a ticket card',
          at: 1,
          intro: 'Come to the writing slates. An e-ticket is copied onto a slate. Read it and write the message for your traveler.',
          steps: [
            { do: 'Read the ticket on the slate', see: 'It shows: train to Delhi, 17:45, coach S4, seat 20. No platform is printed on it: the board will say.' },
            {
              do: 'Say the time',
              ask: 'How do you say 17:45 in Hindi?',
              replies: ['शाम सवा छह बजे', 'शाम साढ़े पाँच बजे', 'शाम पौने छह बजे'],
              right: 2,
              why: '17 minus 12 is 5, and 5:45 is a quarter before six: पौने छह.',
            },
            {
              do: 'Say the coach and the seat',
              ask: 'Which line is right?',
              replies: ['डिब्बा एस फ़ोर, सीट बीस', 'डिब्बा बीस, सीट एस फ़ोर', 'सीट एस फ़ोर, गाड़ी बीस'],
              right: 0,
              why: 'Coach S4 and seat 20: डिब्बा एस फ़ोर, सीट बीस. The others swap the two.',
            },
            { do: 'Find the platform on the board', see: 'The board lists the Delhi train: platform 3. You tell your traveler: प्लेटफ़ॉर्म नंबर तीन.' },
            { do: 'Write the message', see: 'You write four lines: the time, the platform, the coach and seat, and where you will wait. He folds it into his pocket.' },
          ],
          record: 'In your own words: list the facts you read off a ticket and the one you must get from the board.',
          after: 'Ticket and board together give the whole answer. That is how station staff work too.',
        },
      },
      { listen: { text: 'गाड़ी आधा घंटा लेट है', ask: 'What is the news?', replies: ['The train is half an hour late', 'The train has left', 'The train is on time'], right: 0, why: 'आधा घंटा is half an hour, and लेट है is “is late.”' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Which coach is yours?', accept: ['आपका डिब्बा कौन सा है', ...spell(['aapka', 'apka'], ['dibba', 'dabba'], 'kaun', ['sa', 'saa'], ['hai', 'hay'])], hint: 'aapka … kaun sa hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The train is arriving on platform three.', accept: ['गाड़ी प्लेटफ़ॉर्म नंबर तीन पर आ रही है', 'ट्रेन प्लेटफ़ॉर्म नंबर तीन पर आ रही है', ...spell(['gaadi', 'gadi', 'train'], ['platform'], ['number', 'nambar'], ['teen', 'tin'], 'par', ['aa', 'a'], ['rahi', 'rahee'], ['hai', 'hay'])], hint: 'gaadi platform … par aa rahi hai' } },
      { note: { prompt: 'Write the four-line message you would give a traveler: the time, the platform, the coach and seat, and where you will be.', example: 'आपकी गाड़ी शाम पौने छह बजे की है। प्लेटफ़ॉर्म नंबर तीन।' } },
      { pause: PAUSE },
    ],
    recap: [
      'A ticket gives the गाड़ी संख्या, the डिब्बा, the सीट and the stations. Ask आपका डिब्बा कौन सा है? and आपकी सीट कौन सी है?',
      'An announcement opens यात्रीगण कृपया ध्यान दें. Then: गाड़ी प्लेटफ़ॉर्म नंबर तीन पर आ रही है. The platform comes from the board, not the ticket.',
      'Stay safe: ask at पूछताछ or uniformed staff, never follow a stranger, and never promise a time. Say what the board says.',
      'Pass it on in four lines: the time (शाम पौने छह बजे की है), the platform, the coach and seat, and where you will wait.',
    ],
    words: [
      { term: 'गाड़ी संख्या (gāṛī saṅkhyā)', means: 'train number', say: 'gaa-ree sun-khyaa' },
      { term: 'डिब्बा (ḍibbā)', means: 'coach; compartment', say: 'dib-baa' },
      { term: 'सीट (sīṭ)', means: 'seat', say: 'seet' },
      { term: 'कहाँ से (kahāṅ se)', means: 'from where', say: 'ka-haa(n) seh' },
      { term: 'कहाँ तक (kahāṅ tak)', means: 'to where; as far as where', say: 'ka-haa(n) tuk' },
      { term: 'पीएनआर (pīenār)', means: 'PNR, the booking number', say: 'pee-en-aar' },
      { term: 'यात्री (yātrī)', means: 'passenger', say: 'yaa-tree' },
      { term: 'कृपया (kṛpayā)', means: 'please (formal, on signs)', say: 'kri-pa-yaa' },
      { term: 'ध्यान (dhyān)', means: 'attention', say: 'dhyaan' },
      { term: 'पूछताछ (pūchhtāchh)', means: 'inquiries; information counter', say: 'poochh-taachh' },
    ],
    homework: {
      deed: 'Make a ticket card and a traveler’s message in Hindi',
      how: '1. Do not book or pay for anything. Look at any sample train ticket picture online, or invent one with a train number, a time, a coach and a seat. 2. On paper, label each field in Hindi: गाड़ी संख्या, डिब्बा, सीट, कहाँ से, कहाँ तक. 3. Write the time in Hindi words. 4. Write a four-line Hindi message to a traveler. 5. Read the announcement line aloud and keep the page.',
      link: 'https://www.irctc.co.in/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hind104-12',
    title: 'On the job: the information desk at a community fair',
    minutes: 14,
    goals: [
      'Tell a visitor where things are in a building with floors',
      'Handle a lost item and a worried visitor the right way',
      'Know when to call for help, and write an end-of-shift report',
    ],
    steps: [
      {
        say: 'नमस्ते! Hindi-speaking communities live in cities everywhere, and festival fairs run on volunteers. Today you staff the information desk at one.',
        board: {
          title: 'HIND 104 · On the job: the info desk',
          lines: [
            'The case: a Hindi-speaking visitor at a community fair',
            'The tools: the floor plan and the sign list',
            'The words: मंज़िल, लिफ़्ट, सीढ़ियाँ, शौचालय',
            'The result: an end-of-shift report',
          ],
        },
      },
      { say: 'Visitors ask the same five things all day: restrooms, food, parking, the stage, and where to report something lost.' },
      {
        say: 'First, floors. In India the first floor is one level above the ground floor. In the U.S. the first floor is the ground level. Say which you mean.',
        board: {
          title: 'Floors',
          lines: [
            'ग्राउंड फ़्लोर   ground floor',
            'पहली मंज़िल   first floor (one up)',
            'दूसरी मंज़िल   second floor (two up)',
            'ऊपर up · नीचे down · लिफ़्ट lift',
          ],
        },
      },
      { phrase: { text: 'पहली मंज़िल पर', say: 'pahlī manzil par · peh-hlee man-zil par', means: 'on the first floor' } },
      { phrase: { text: 'लिफ़्ट यहाँ है', say: 'lift yahāṅ hai · lift ya-haa(n) hai', means: 'The lift is here' } },
      {
        say: 'Now answer where-is questions the way you practiced. Short, with a place word, and the right ending on है or हैं.',
        board: {
          title: 'Where is it?',
          lines: [
            'शौचालय पहली मंज़िल पर है।   Restroom: first floor.',
            'खाने के स्टॉल बाहर हैं।   Food stalls: outside.',
            'पार्किंग इमारत के पीछे है।   Parking: behind the building.',
            'खोया-पाया दरवाज़े के पास है।   Lost and found: by the door.',
          ],
        },
      },
      { speak: { text: 'शौचालय पहली मंज़िल पर है', say: 'shauchālay pahlī manzil par hai · shau-chaa-lay peh-hlee man-zil par hai', means: 'The restroom is on the first floor' } },
      { phrase: { text: 'खोया-पाया दरवाज़े के पास है', say: 'khoyā-pāyā darvāze ke pās hai · kho-yaa-paa-yaa dar-vaa-zeh keh paas hai', means: 'Lost and found is near the door' } },
      { speak: { text: 'पार्किंग इमारत के पीछे है', say: 'pārkiṅg imārat ke pīchhe hai · paar-king i-maa-rut keh pee-chheh hai', means: 'The parking is behind the building' } },
      {
        check: {
          ask: 'A visitor asks where the restroom is. It is one flight up. Which answer is right?',
          replies: ['शौचालय नीचे है', 'शौचालय पहली मंज़िल पर है', 'शौचालय पहली मंज़िल के पीछे है'],
          right: 1,
          why: 'पहली मंज़िल पर is “on the first floor,” one level up. नीचे is “down,” and के पीछे would put it behind the floor.',
        },
      },
      { say: 'Say the answer and then point. A visitor who does not follow your Hindi can still follow your hand, and that is fine.' },
      { say: 'Stairs are सीढ़ियाँ and the elevator is लिफ़्ट. Offer the lift first to elderly visitors and strollers: आप लिफ़्ट से जाइए, “go by the lift.”' },
      { say: 'Also answer the harder question honestly. If you do not know where something is, say मुझे पक्का नहीं पता, and ask the organizer. Do not guess.' },
      { say: 'Lost items are where the job gets serious. If someone brings you a lost phone or wallet, do not open it and do not search it for contacts.' },
      {
        say: 'Take it to the lost-and-found, write down where it was found, and tell the organizer. Say the next lines to the person in front of you.',
        board: {
          title: 'A lost item',
          lines: [
            'खोया-पाया पर जाइए।   Go to lost and found.',
            'यहाँ नाम और नंबर लिखिए।   Write name and number here.',
            'मैं आयोजक को बता रहा हूँ।   I’m telling the organizer.',
            'एक मिनट रुकिए।   One minute, please.',
          ],
        },
      },
      { phrase: { text: 'यहाँ नाम और नंबर लिखिए', say: 'yahāṅ nām aur nambar likhiye · ya-haa(n) naam aur num-bur li-khi-yeh', means: 'Write name and number here' } },
      { speak: { text: 'मैं आयोजक को बता रहा हूँ', say: 'maiṅ āyojak ko batā rahā hūṅ · mai(n) aa-yo-juk ko ba-taa ra-haa hoo(n)', means: 'I am telling the organizer' } },
      {
        check: {
          ask: 'A visitor hands you a phone found on the floor. What do you do?',
          replies: ['Look through its photos to find the owner', 'Keep it on your desk until the end', 'Take it to lost and found, note where it was found, tell the organizer'],
          right: 2,
          why: 'A phone’s contents are private. A proper handoff protects the owner and you, and the organizer can follow up.',
        },
      },
      {
        say: 'You are not a doctor or the police. If someone is hurt or in danger, call for help at once. In India the emergency number is 112; in the U.S., 911.',
        board: {
          title: 'Help',
          lines: [
            '112   India’s emergency number',
            '911   the U.S. emergency number',
            'कोई डॉक्टर है?   Is there a doctor?',
            'मदद चाहिए!   Help is needed!',
          ],
        },
      },
      { say: 'Stay with the visitor until the problem is handed over. Do not just point at the organizer and walk away. A warm handoff is part of the job.' },
      { say: 'At the end of the shift, you write a short report: the busiest questions, anything lost, and anything the organizer should fix, like a missing sign.' },
      {
        lab: {
          title: 'Reading the fair’s floor plan',
          at: 0,
          intro: 'Come to the demonstration table. The fair’s floor plan is laid out. Visitors will ask, and you answer from the plan.',
          steps: [
            { do: 'Look at the floor plan', see: 'A stage and the lift stand on the ground floor. The food stalls are outside, on the left. The restrooms and a craft room are on the first floor.' },
            {
              do: 'Answer: the craft room',
              ask: 'A visitor asks for the craft room. Where is it?',
              replies: ['ग्राउंड फ़्लोर पर', 'बाहर बाईं तरफ़', 'पहली मंज़िल पर'],
              right: 2,
              why: 'The plan puts the craft room on the first floor: पहली मंज़िल पर.',
            },
            {
              do: 'Answer: the food stalls',
              ask: 'The stalls are outside, on the left. Which sentence is right?',
              replies: ['खाने के स्टॉल बाहर बाईं तरफ़ हैं', 'खाने का स्टॉल बाहर दाईं तरफ़ है', 'खाने के स्टॉल पहली मंज़िल पर है'],
              right: 0,
              why: 'The stalls are plural, so हैं, and “left” is बाईं तरफ़. The others say right, or the first floor.',
            },
            {
              do: 'Help an elderly visitor upstairs',
              ask: 'What do you offer?',
              replies: ['आप लिफ़्ट से जाइए', 'आप सीढ़ियों से जाइए', 'आप बाहर जाइए'],
              right: 0,
              why: 'A lift is kinder for an older visitor: आप लिफ़्ट से जाइए.',
            },
            { do: 'Write the shift report', see: 'Three lines: the busiest question was the restrooms; one lost bag went to the organizer; a sign for the lift would help.' },
          ],
          record: 'In your own words: write three answers an information desk might give, with a floor and a landmark.',
          after: 'A good desk is quick, kind and honest about what it does not know.',
        },
      },
      { listen: { text: 'शौचालय पहली मंज़िल पर है', ask: 'Where is the restroom?', replies: ['On the first floor, one flight up', 'On the ground floor', 'Outside'], right: 0, why: 'पहली मंज़िल पर is “on the first floor,” one level above the ground.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The parking is behind the building.', accept: ['पार्किंग इमारत के पीछे है', ...spell(['parking'], ['imaarat', 'imarat'], 'ke', ['peeche', 'piche'], ['hai', 'hay'])], hint: 'parking … ke peeche hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Go to lost and found.', accept: ['खोया-पाया पर जाइए', 'खोया पाया पर जाइए', ...spell(['khoya-paya', 'khoya paya', 'khoyapaya'], 'par', ['jaiye', 'jayiye', 'jaaiye'])], hint: 'khoya-paya par …' } },
      { note: { prompt: 'Write five answers an information desk might give, in Hindi, with a floor or a landmark in each.', example: 'शौचालय पहली मंज़िल पर है। लिफ़्ट दरवाज़े के पास है।' } },
      { pause: PAUSE },
    ],
    recap: [
      'Floors: ग्राउंड फ़्लोर, then पहली मंज़िल one up, then दूसरी मंज़िल. In the U.S. “first floor” means ground level, so say which you mean.',
      'Answer where-is questions short: शौचालय पहली मंज़िल पर है, पार्किंग इमारत के पीछे है. Offer the lift: आप लिफ़्ट से जाइए.',
      'A lost item: do not open it; take it to खोया-पाया, note where it was found, tell the आयोजक. Never promise what you cannot check.',
      'In danger or injury, call help at once: 112 in India, 911 in the U.S. Close the shift with a short report.',
    ],
    words: [
      { term: 'मंज़िल (manzil)', means: 'floor; storey', say: 'man-zil' },
      { term: 'ग्राउंड फ़्लोर (grāuṇḍ flor)', means: 'ground floor', say: 'ground flor' },
      { term: 'लिफ़्ट (lifṭ)', means: 'lift; elevator', say: 'lift' },
      { term: 'सीढ़ियाँ (sīṛhiyāṅ)', means: 'stairs', say: 'see-rhi-yaa(n)' },
      { term: 'शौचालय (shauchālay)', means: 'restroom', say: 'shau-chaa-lay' },
      { term: 'इमारत (imārat)', means: 'building', say: 'i-maa-rut' },
      { term: 'दरवाज़ा (darvāzā)', means: 'door', say: 'dar-vaa-zaa' },
      { term: 'खोया-पाया (khoyā-pāyā)', means: 'lost and found', say: 'kho-yaa-paa-yaa' },
      { term: 'आयोजक (āyojak)', means: 'organizer', say: 'aa-yo-juk' },
      { term: 'पार्किंग (pārkiṅg)', means: 'parking', say: 'paar-king' },
    ],
    homework: {
      deed: 'Make an information-desk sheet for one real building',
      how: '1. Pick a building you know: a library, a school, a mall or a place of worship. 2. Sketch its floors on paper and mark the restrooms, the exits, the lift or stairs and the main places. 3. Write five visitor answers in Hindi, using पहली मंज़िल पर, के पास and के पीछे. 4. Add the emergency number for where you live, in a line of Hindi or English. 5. Read the five answers aloud and keep the sheet.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hind104-13',
    title: 'Project: plan your pocket trip card',
    minutes: 13,
    goals: [
      'Choose one real trip for your project and write its brief',
      'Pick the twelve phrases that trip needs',
      'Plan four sittings so the project gets finished',
    ],
    steps: [
      {
        say: 'नमस्ते! Unit four is yours. One project, four lessons. You will make a pocket card for one real trip in a Hindi-speaking city, and you will keep it.',
        board: {
          title: 'HIND 104 · Your project',
          lines: [
            'The project: a pocket trip card in Hindi',
            'Lesson 13: plan it · Lesson 14: make it',
            'Lesson 15: check and improve it',
            'Lesson 16: finish it, record it, show it',
          ],
        },
      },
      { say: 'The card is one page, two sides. The front is the trip, from the airport or a station to a hotel, by metro and on foot. The back is twelve phrases.' },
      {
        say: 'Why this project? It uses all of this class: places, bends, directions, rides, the now-form and times. And you can really carry it on a trip.',
        board: {
          title: 'The card',
          lines: [
            'Front: the route, in Hindi steps',
            'Front: the times, in Hindi clock words',
            'Back: twelve phrases for the way',
            'Plus: a 90-second recording of you reading it',
          ],
        },
      },
      { say: 'Everything in a project like this is small and real. You are not studying Hindi for a test. You are making something that works on the street.' },
      { say: 'Step one: choose the trip. Delhi is a good choice. Its metro map is public, and the lines are named by color.' },
      {
        say: 'Pick a start, an end and one change of line, for example at Rajiv Chowk, where the yellow and blue lines meet. Check it on the official map.',
        board: {
          title: 'Choosing the trip',
          lines: [
            'Start: an airport or a station',
            'End: a hotel, or a landmark near it',
            'One change of line, for example Rajiv Chowk',
            'Use the official metro map, never memory',
          ],
        },
      },
      { phrase: { text: 'मेट्रो स्टेशन कहाँ है?', say: 'meṭro sṭeshan kahāṅ hai? · met-ro stay-shun ka-haa(n) hai', means: 'Where is the metro station?' } },
      { phrase: { text: 'मुझे होटल का रास्ता चाहिए', say: 'mujhe hoṭal kā rāstā chāhiye · mu-jheh ho-tul kaa raas-taa chaa-hi-yeh', means: 'I need the way to the hotel' } },
      { say: 'Step two is the twelve phrases. Choose them from the trip itself: asking the way, the metro, the auto, the time, “I’m not sure,” and thanks.' },
      {
        say: 'Here is a menu to choose from. Two are new, and every learner needs both: धीरे बोलिए, “please speak slowly,” and फिर से कहिए, “please say it again.”',
        board: {
          title: 'Twelve to choose from',
          lines: [
            '1 कहाँ है?  2 कितनी दूर है?  3 सीधे जाइए',
            '4 दाएँ / बाएँ मुड़िए  5 यहीं रोकिए',
            '6 मीटर से चलिए  7 कितना लगेगा?',
            '8 कितने बजे हैं?  9 मुझे पक्का नहीं पता',
            '10 धीरे बोलिए  11 फिर से कहिए  12 धन्यवाद',
          ],
        },
      },
      { phrase: { text: 'कितनी दूर है?', say: 'kitnī dūr hai? · kit-nee door hai', means: 'How far is it?' } },
      { say: 'Say each of your twelve aloud before you choose it. If your mouth trips on it, you will trip on it in a station too, so practice it now.' },
      { phrase: { text: 'धीरे बोलिए', say: 'dhīre boliye · dhee-reh bo-li-yeh', means: 'Please speak slowly' } },
      { speak: { text: 'फिर से कहिए', say: 'phir se kahiye · fir seh keh-hi-yeh', means: 'Please say it again' } },
      { speak: { text: 'यहीं रोकिए', say: 'yahīṅ rokiye · ya-heen ro-ki-yeh', means: 'Stop right here, please' } },
      { speak: { text: 'मुझे पक्का नहीं पता', say: 'mujhe pakkā nahīṅ patā · mu-jheh puk-kaa na-heen pa-taa', means: 'I am not sure' } },
      {
        check: {
          ask: 'A stranger gives you an answer you did not understand. Which line do you use?',
          replies: ['सीधे जाइए', 'धीरे बोलिए, फिर से कहिए', 'मीटर से चलिए'],
          right: 1,
          why: 'धीरे बोलिए asks for slow speech and फिर से कहिए asks for it again. The others are directions, not a request to repeat.',
        },
      },
      {
        say: 'Step three is the plan. Four sittings: this one chooses, the next writes, then you check the card with a person, and the last finishes and records.',
        board: {
          title: 'Your four sittings',
          lines: [
            'Sitting 1: choose the trip and the twelve phrases',
            'Sitting 2: write the route and the card',
            'Sitting 3: check it and fix the mistakes',
            'Sitting 4: finish, record, share',
          ],
        },
      },
      { say: 'A limit keeps it doable: one trip, one change of line, twelve phrases, one page. Want more? Make a second card. Finishing one beats planning five.' },
      { say: 'Write only Hindi you understand. If you could not say a phrase, take it off. A short card you can read aloud beats a long one you cannot.' },
      {
        check: {
          ask: 'Which belongs on the FRONT of the card?',
          replies: ['The twelve phrases', 'Your recording', 'The route and the times'],
          right: 2,
          why: 'The front holds the trip: the route steps and the times. The twelve phrases go on the back, and a recording is a separate file.',
        },
      },
      {
        lab: {
          title: 'Planning on the slates',
          at: 1,
          intro: 'Come to the writing slates. A sample project plan is chalked on slate one. Judge it, then write your own on slate two.',
          steps: [
            { do: 'Read the sample plan on slate one', see: 'It names a trip: the airport to a hotel near a bazaar, with one change of line. Below are twelve phrases and four dates.' },
            {
              do: 'Judge the trip',
              ask: 'Which trip fits this project?',
              replies: ['Airport to hotel, with one change of line', 'Airport to five cities by train', 'Ten stations with no hotel named'],
              right: 0,
              why: 'One start, one end and one change is the right size for one page. Five cities or no end point cannot fit.',
            },
            {
              do: 'Judge the phrase list',
              ask: 'Which list is best for a pocket card?',
              replies: ['Fifty phrases copied from a website', 'Twelve phrases you can read aloud', 'Phrases you have never tried to say'],
              right: 1,
              why: 'A card is for use. Twelve phrases you can say will help you more than fifty you cannot.',
            },
            { do: 'Write your own trip brief on slate two', see: 'You write the start, the end, the change of line, and a date for each of the four sittings.' },
          ],
          record: 'In your own words: write your trip brief in three lines, in English or Hindi.',
          after: 'A plan this size gets finished. That is the whole secret of a project.',
        },
      },
      { listen: { text: 'मुझे होटल का रास्ता चाहिए', ask: 'What does the speaker need?', replies: ['The way to the hotel', 'A room at the hotel', 'A ticket to the hotel'], right: 0, why: 'रास्ता is “the way,” and होटल का रास्ता is “the way of the hotel,” that is, to it.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Where is the metro station?', accept: ['मेट्रो स्टेशन कहाँ है', 'मेट्रो स्टेशन कहां है', ...spell(['metro', 'meṭro'], STATION, KAHAN, ['hai', 'hay'])], hint: 'metro station … hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please speak slowly.', accept: ['धीरे बोलिए', ...spell(['dheere', 'dhire', 'dheeray'], ['boliye', 'bolie', 'boliyai'])], hint: 'dheere …' } },
      { explain: { ask: 'Explain in your own words what your card will hold, and why it has one trip and twelve phrases.', look: ['front', 'back', 'route', 'twelve'], model: 'The front holds the route and the times for one real trip. The back holds twelve phrases I can really say. One trip and twelve phrases keeps it to one page I can finish and read aloud.' } },
      { pause: PAUSE },
    ],
    recap: [
      'The project is a one-page pocket card for one real trip: the front has the route and the times, the back has twelve phrases.',
      'Choose a start, an end and one change of line from an official map, such as the Delhi metro map. Never plan a route from memory.',
      'Pick twelve phrases you can really say, including धीरे बोलिए, फिर से कहिए and मुझे पक्का नहीं पता.',
      'Plan four sittings: choose, write, check with a person, finish and record. Small and finished beats big and unfinished.',
    ],
    words: [
      { term: 'रास्ता (rāstā)', means: 'the way; road', say: 'raas-taa' },
      { term: 'होटल का रास्ता (hoṭal kā rāstā)', means: 'the way to the hotel', say: 'ho-tul kaa raas-taa' },
      { term: 'धीरे (dhīre)', means: 'slowly', say: 'dhee-reh' },
      { term: 'बोलिए (boliye)', means: 'please speak', say: 'bo-li-yeh' },
      { term: 'कहिए (kahiye)', means: 'please say', say: 'keh-hi-yeh' },
      { term: 'फिर से (phir se)', means: 'again', say: 'fir seh' },
      { term: 'पक्का (pakkā)', means: 'sure; certain', say: 'puk-kaa' },
      { term: 'पता (patā)', means: 'knowledge; address', say: 'pa-taa' },
      { term: 'धन्यवाद (dhanyavād)', means: 'thank you', say: 'dhun-ya-vaad' },
      { term: 'चाहिए (chāhiye)', means: 'needed (मुझे … चाहिए)', say: 'chaa-hi-yeh' },
    ],
    homework: {
      deed: 'Project step 1: choose your trip and your twelve phrases',
      how: '1. Open the official Delhi Metro map and choose a start, an end and one change of line. 2. Write a three-line trip brief: where from, where to, where you change. 3. From this class, choose twelve phrases you can say, and write them in Hindi with romanization. 4. Set a date for each of the four sittings. 5. Keep the page: it is the first piece of your project.',
      link: 'https://www.delhimetrorail.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hind104-14',
    title: 'Project: make the trip card',
    minutes: 14,
    goals: [
      'Write the route in Hindi steps: metro, change, exit and walk',
      'Put the times on the card in Hindi clock words',
      'Lay out the front and the back of the card',
    ],
    steps: [
      {
        say: 'नमस्ते! This is sitting two, and you build the card. Front first. A good card is built in four small parts, one at a time.',
        board: {
          title: 'HIND 104 · Make the card',
          lines: [
            'Part 1: the metro steps in Hindi',
            'Part 2: the exit and the walk to the hotel',
            'Part 3: the times',
            'Part 4: the back, with twelve phrases',
          ],
        },
      },
      { say: 'Start with the metro. Delhi’s lines go by color: पीली लाइन is yellow, नीली लाइन is blue. लाइन is feminine, so the color ends in ī.' },
      {
        say: 'Here is an example for a trip. Use it only for its shape, and check your own stations on the real map, because a metro map changes as lines grow.',
        board: {
          title: 'The metro steps (example)',
          lines: [
            'हौज़ ख़ास से राजीव चौक तक पीली लाइन लीजिए।',
            'राजीव चौक पर नीली लाइन लीजिए।',
            'करोल बाग़ पर उतरिए।   Get off at Karol Bagh.',
            'Check every name on the official map',
          ],
        },
      },
      { phrase: { text: 'पीली लाइन लीजिए', say: 'pīlī lāin lījiye · pee-lee laain lee-ji-yeh', means: 'Take the yellow line' } },
      { speak: { text: 'राजीव चौक पर नीली लाइन लीजिए', say: 'rājīv chauk par nīlī lāin lījiye', means: 'At Rajiv Chowk, take the blue line' } },
      { say: 'उतरिए is “please get off.” Then the exit: metro stations have numbered gates, so say गेट नंबर दो से निकलिए, “leave by gate number two.”' },
      {
        say: 'Then the walk. This is the route-giving you practiced, with a landmark at every turn and the hotel’s place at the end.',
        board: {
          title: 'Out and on foot',
          lines: [
            'गेट नंबर दो से निकलिए।   Leave by gate 2.',
            'सीधे जाइए, दूसरे चौराहे पर दाएँ मुड़िए।',
            'होटल बैंक के सामने है।   The hotel is across from the bank.',
            'पैदल पंद्रह मिनट लगते हैं।',
          ],
        },
      },
      { phrase: { text: 'गेट नंबर दो से निकलिए', say: 'geṭ nambar do se nikaliye · get num-bur do seh ni-ka-li-yeh', means: 'Leave by gate number two' } },
      { phrase: { text: 'करोल बाग़ पर उतरिए', say: 'karol bāgh par utariye · ka-rol baagh par u-ta-ri-yeh', means: 'Get off at Karol Bagh' } },
      { say: 'A card is a tool, so keep it clean. One idea a line, plenty of white space, and nothing that you would have to explain to someone holding it.' },
      { say: 'Keep the official map beside you. Copy every station name letter by letter, and add the direction: the train’s last station, shown on the sign.' },
      { say: 'Now the times. Write when you leave and when you expect to arrive, in Hindi clock words with the part of the day. Use डेढ़ and ढाई when they belong.' },
      {
        say: 'Add up the legs first. Ten o’clock, plus thirty minutes by metro (change included), plus fifteen on foot, is पौने ग्यारह. Leave spare minutes too.',
        board: {
          title: 'The times on the card',
          lines: [
            'निकलना: सुबह दस बजे   leave',
            'मेट्रो में तीस मिनट लगते हैं।',
            'पैदल पंद्रह मिनट लगते हैं।',
            'पहुँचना: सुबह पौने ग्यारह बजे   arrive',
          ],
        },
      },
      { speak: { text: 'मेट्रो में तीस मिनट लगते हैं', say: 'meṭro meṅ tīs minaṭ lagte haiṅ · met-ro meh(n) tees mi-nut lug-teh hai(n)', means: 'The metro takes thirty minutes' } },
      { speak: { text: 'गेट नंबर दो से निकलिए', say: 'geṭ nambar do se nikaliye', means: 'Leave by gate number two' } },
      { phrase: { text: 'पैदल पंद्रह मिनट लगते हैं', say: 'paidal pandrah minaṭ lagte haiṅ · pai-dul pun-dra mi-nut lug-teh hai(n)', means: 'It takes fifteen minutes on foot' } },
      {
        check: {
          ask: 'You leave at 10:00. The metro takes 30 minutes and the walk takes 15. When do you arrive?',
          replies: ['सुबह पौने ग्यारह बजे', 'सुबह सवा ग्यारह बजे', 'सुबह साढ़े दस बजे'],
          right: 0,
          why: '10:00 plus 30 plus 15 is 10:45, a quarter before eleven: पौने ग्यारह. सवा ग्यारह is 11:15.',
        },
      },
      {
        say: 'The back holds the twelve phrases. Put the Hindi big, the romanization small under it, and the English in a corner, three phrases to a row.',
        board: {
          title: 'The back of the card',
          lines: [
            'मेट्रो स्टेशन कहाँ है?   (big Hindi)',
            'meṭro sṭeshan kahāṅ hai?   (small, below)',
            'Where is the metro station?   (English, corner)',
            'Number them 1 to 12',
          ],
        },
      },
      {
        check: {
          ask: 'Which route line is written correctly?',
          replies: ['नीला लाइन से जाइए', 'नीली लाइन से जाइए', 'नीली लाइन से जाता हूँ'],
          right: 1,
          why: 'लाइन is feminine, so the color is नीली, and a request to आप ends in -इए: जाइए, with से for “by.” The first has the wrong gender and the third is “I go,” not a request.',
        },
      },
      { say: 'Write the route as if for a friend who has never been there. If a step is not clear to you, it will not be clear to him at a busy station.' },
      { say: 'Two honest limits. Write the route from the official map, not memory, and mark any step you are unsure of with a question mark.' },
      {
        lab: {
          title: 'Drafting the card on the slates',
          at: 1,
          intro: 'Come to the writing slates. A sample front of a card is chalked up. Check each line, then lay out your own.',
          steps: [
            { do: 'Read the sample front', see: 'It has four route lines, three time lines and the hotel’s landmark, all in Hindi, with the English in small letters under each.' },
            {
              do: 'Check a route line',
              ask: 'Which line is correct?',
              replies: ['पीला लाइन लीजिए', 'पीली लाइन लीजिए', 'पीली लाइन लेता हूँ'],
              right: 1,
              why: 'लाइन is feminine, so पीली, and a request needs लीजिए. The first has the wrong gender and the third is “I take.”',
            },
            {
              do: 'Check a time line',
              ask: 'Which one is 10:45?',
              replies: ['सुबह साढ़े दस बजे', 'सुबह सवा ग्यारह बजे', 'सुबह पौने ग्यारह बजे'],
              right: 2,
              why: '10:45 is a quarter before eleven: पौने ग्यारह. साढ़े दस is 10:30.',
            },
            {
              do: 'Check the landmark line',
              ask: 'The hotel is across the road from the bank. Which line is right?',
              replies: ['होटल बैंक के सामने है', 'होटल बैंक के पीछे है', 'होटल बैंक सामने के है'],
              right: 0,
              why: 'के सामने is “in front of, across from.” The second says behind, and the third breaks the pair.',
            },
            { do: 'Lay out your own front on slate two', see: 'You write your route lines and times in order, leave room for the English, and mark any step you are unsure of.' },
          ],
          record: 'In your own words: write the four parts of the front of your card in the order you will make them.',
          after: 'Route, exit, walk, times. Each one is a skill from this class, now doing a real job.',
        },
      },
      { listen: { text: 'गेट नंबर दो से निकलिए', ask: 'What does the card say?', replies: ['Leave by gate number two', 'Wait at gate number two', 'Buy tickets at gate two'], right: 0, why: 'निकलिए is “please leave,” and से here is “by.”' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Take the blue line.', accept: ['नीली लाइन लीजिए', ...spell(['neeli', 'nili', 'neelee'], ['line', 'lain', 'laain'], ['lijiye', 'lijie', 'leejiye'])], hint: 'neeli line …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Leave by gate number two.', accept: ['गेट नंबर दो से निकलिए', 'गेट नम्बर दो से निकलिए', ...spell(['gate', 'get'], ['number', 'nambar'], 'do', 'se', ['nikliye', 'niklie', 'nikaliye'])], hint: 'gate number do … nikliye' } },
      { note: { prompt: 'Write the front of your own card: your route lines in order, the exit, the walk and the times, in Hindi.', example: 'पीली लाइन लीजिए। राजीव चौक पर लाइन बदलिए। गेट नंबर दो से निकलिए।' } },
      { pause: PAUSE },
    ],
    recap: [
      'Write the metro steps as polite requests: पीली लाइन लीजिए, राजीव चौक पर नीली लाइन लीजिए, करोल बाग़ पर उतरिए. लाइन is feminine, so the color ends in ī.',
      'Then the exit and the walk: गेट नंबर दो से निकलिए, सीधे जाइए, दूसरे चौराहे पर दाएँ मुड़िए, होटल बैंक के सामने है.',
      'Add up the legs before writing the arrival: 10:00 plus 30 plus 15 is सुबह पौने ग्यारह बजे.',
      'On the back put the Hindi big, the romanization small and the English in a corner. Mark any step you are unsure of.',
    ],
    words: [
      { term: 'पीली लाइन (pīlī lāin)', means: 'yellow line', say: 'pee-lee laain' },
      { term: 'नीली लाइन (nīlī lāin)', means: 'blue line', say: 'nee-lee laain' },
      { term: 'लीजिए (lījiye)', means: 'please take', say: 'lee-ji-yeh' },
      { term: 'उतरिए (utariye)', means: 'please get off', say: 'u-ta-ri-yeh' },
      { term: 'निकलिए (nikaliye)', means: 'please leave; go out', say: 'ni-ka-li-yeh' },
      { term: 'बदलिए (badaliye)', means: 'please change', say: 'ba-da-li-yeh' },
      { term: 'तीस (tīs)', means: 'thirty', say: 'tees' },
      { term: 'पंद्रह (pandrah)', means: 'fifteen', say: 'pun-dra' },
      { term: 'ग्यारह (gyārah)', means: 'eleven', say: 'gyaa-ra' },
      { term: 'कार्ड (kārḍ)', means: 'card', say: 'kaard' },
    ],
    homework: {
      deed: 'Project step 2: make your trip card, front and back',
      how: '1. On one sheet of paper or a document, write the front: your metro steps, the exit, the walk and the times, all in Hindi. 2. Use your own stations from the official map. 3. On the back, write your twelve phrases: Hindi big, romanization small, English in a corner. 4. Mark any step you are unsure of with a question mark. 5. Take a photo of both sides and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hind104-15',
    title: 'Project: check and improve your card',
    minutes: 13,
    goals: [
      'Check your card against a five-point list, one point at a time',
      'Fix the mistakes learners really make: bends, gender and times',
      'Test the card on a real person or a real Hindi source',
    ],
    steps: [
      {
        say: 'नमस्ते! A first draft is never right, and that is normal. Anyone who writes for a living checks. Today you check your card like a proofreader.',
        board: {
          title: 'HIND 104 · Check the card',
          lines: [
            'The method: a five-point check',
            'The test: a real person or a real source',
            'The fix: grammar, then words, then style',
            'The result: version two of your card',
          ],
        },
      },
      {
        say: 'Here is the five-point check. It is built from this class, so you already own every item on it.',
        board: {
          title: 'The five-point check',
          lines: [
            '1. Bends: every word before a postposition',
            '2. Gender: लाइन, गाड़ी feminine · डिब्बा masculine',
            '3. Order: steps in the order you travel',
            '4. Times: डेढ़, ढाई, सवा, साढ़े, पौने',
            '5. Politeness: -इए on every request',
          ],
        },
      },
      { say: 'Checking is not doubting yourself. It is a habit, like looking both ways. The best learners do it every time and think nothing of it.' },
      { say: 'Do one pass for each point. Do not try to see all five at once: the eye misses things that way. Five short passes find more than one long one.' },
      {
        say: 'And know the real mistakes. These four turn up in nearly every learner’s first card, so look for them first.',
        board: {
          title: 'Spot the error',
          lines: [
            '✗ कमरा में → ✓ कमरे में   (bend)',
            '✗ पीला लाइन → ✓ पीली लाइन   (gender)',
            '✗ सीधे जा → ✓ सीधे जाइए   (polite)',
            '✗ साढ़े दो → ✓ ढाई   (the special time)',
          ],
        },
      },
      {
        check: {
          ask: 'Which line has a mistake?',
          replies: ['दूसरे चौराहे पर दाएँ मुड़िए', 'चाय मेज़ पर है', 'मेरे कमरा में चाय है', 'पीली लाइन लीजिए'],
          right: 2,
          why: 'Before में, both मेरा and कमरा bend: मेरे कमरे में. The other three lines are correct.',
        },
      },
      { phrase: { text: 'क्या यह ठीक है?', say: 'kyā yah ṭhīk hai? · kyaa yeh theek hai', means: 'Is this right?' } },
      { phrase: { text: 'क्या यह सही है?', say: 'kyā yah sahī hai? · kyaa yeh sa-hee hai', means: 'Is this correct?' } },
      { phrase: { text: 'यह ग़लत है', say: 'yah ġalat hai · yeh ga-lut hai', means: 'This is wrong' } },
      { phrase: { text: 'इसे हिंदी में कैसे कहते हैं?', say: 'ise hindī meṅ kaise kahte haiṅ? · i-seh hin-dee meh(n) kai-seh keh-hteh hai(n)', means: 'How do you say this in Hindi?' } },
      { say: 'Say ग़लत without shame. A mistake found today is a mistake a stranger will not find at the metro gate tomorrow.' },
      { say: 'When you read it back, read it aloud, slowly, with a finger under each word. Your ear will catch what your eye skipped.' },
      { say: 'Next, test the card on a person: a friend who speaks Hindi, a tutor or a teacher. Ask: what is wrong, what sounds stiff, what would they say?' },
      { say: 'With an online language partner, use a well-known site, stick to language, and share no address, phone number or money. Your card needs only a reader.' },
      { say: 'No one to ask? Compare with a real source: Hindi signs and announcements in a video of a metro ride, or the metro’s own Hindi page.' },
      {
        say: 'Keep a test sheet and write on it while the person reads. Three questions, and you change nothing until you have heard all of the answers.',
        board: {
          title: 'The test sheet',
          lines: [
            'What is wrong?',
            'What sounds stiff or unnatural?',
            'What would you say instead?',
            'Mark each change in pencil, then retype',
          ],
        },
      },
      { speak: { text: 'क्या यह ठीक है?', say: 'kyā yah ṭhīk hai? · kyaa yeh theek hai', means: 'Is this right?' } },
      { speak: { text: 'इसे हिंदी में कैसे कहते हैं?', say: 'ise hindī meṅ kaise kahte haiṅ?', means: 'How do you say this in Hindi?' } },
      { speak: { text: 'आपका बहुत धन्यवाद', say: 'āpkā bahut dhanyavād · aap-kaa ba-hut dhun-ya-vaad', means: 'Thank you very much' } },
      {
        check: {
          ask: 'A friend says one phrase is correct but sounds stiff. What do you do?',
          replies: ['Keep it, since correct is enough', 'Ask what they would say, and change it if theirs is also correct', 'Throw the whole card away'],
          right: 1,
          why: 'A phrase can be correct and still not what people say. Ask for the natural version and take it, once you understand why it works.',
        },
      },
      { say: 'Fix in order: grammar, then wrong words, then style. If two people disagree, ask a third or use a dictionary. Never change a right phrase on a guess.' },
      {
        check: {
          ask: 'You changed a phrase after a friend’s advice. What is the next step?',
          replies: ['Do nothing, it is done', 'Run the five-point check on the new phrase', 'Hide the card from everyone'],
          right: 1,
          why: 'A fix can bring a new mistake. Run the five points again on every changed line before you trust it.',
        },
      },
      {
        lab: {
          title: 'Proofreading at the slates',
          at: 1,
          intro: 'Come to the writing slates. Four card lines are chalked up, and each one has a mistake. Fix them, and say why.',
          steps: [
            {
              do: 'Fix slate one: पीला लाइन से जाइए',
              ask: 'Which repair is right?',
              replies: ['पीली लाइन से जाइए', 'पीला लाइन से जाए', 'पीली लाइन से जाता हूँ'],
              right: 0,
              why: 'लाइन is feminine, so पीली, and a request stays जाइए.',
            },
            {
              do: 'Fix slate two: साढ़े दो बजे निकलिए',
              ask: 'Which repair is right?',
              replies: ['साढ़े ढाई बजे निकलिए', 'डेढ़ बजे निकलिए', 'ढाई बजे निकलिए'],
              right: 2,
              why: '2:30 has its own word: ढाई. डेढ़ is 1:30.',
            },
            {
              do: 'Fix slate three: कमरा में रुकिए',
              ask: 'Which repair is right?',
              replies: ['कमरे में रुकिए', 'कमरा में रुके', 'कमरे में रुकता है'],
              right: 0,
              why: 'The noun bends before में: कमरे में. And a request to आप keeps -इए.',
            },
            {
              do: 'Fix slate four: सीधे जा',
              ask: 'You say it to a stranger. Which line is polite?',
              replies: ['सीधे जाते', 'सीधे जाइए', 'सीधे जाना'],
              right: 1,
              why: 'To a stranger use the polite -इए: सीधे जाइए. The bare जा is for a close friend or a child.',
            },
            { do: 'Write down each fix and its reason', see: 'You make a short list: the wrong line, the right line and the rule. The same mistake will not come back.' },
          ],
          record: 'In your own words: write the two mistakes you are most likely to make, and the question that catches each.',
          after: 'You found four mistakes by rule, not by luck. That is proofreading.',
        },
      },
      { listen: { text: 'क्या यह ठीक है?', ask: 'What does the speaker ask?', replies: ['Is this right?', 'Where is this?', 'How much is this?'], right: 0, why: 'ठीक है is “is fine, is right.” क्या makes it a question.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Is this right?', accept: ['क्या यह ठीक है', 'क्या ये ठीक है', ...spell(['kya', 'kyaa'], ['yah', 'yeh', 'ye'], ['theek', 'thik'], ['hai', 'hay'])], hint: 'kya yeh … hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): How do you say this in Hindi?', accept: ['इसे हिंदी में कैसे कहते हैं', 'इसे हिन्दी में कैसे कहते हैं', ...spell(['ise', 'isey'], ['hindi', 'hindee'], MEIN, ['kaise', 'kese'], ['kehte', 'kahte'], HAIN)], hint: 'ise hindi mein … hain' } },
      { note: { prompt: 'Write your own five-point checklist in your words, plus the one mistake you most want to avoid.', example: '1. Bends. 2. Gender. 3. Order. 4. Times. 5. Politeness.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Check your card with five points, one pass each: bends, gender, order, times and politeness (-इए on every request).',
      'The usual mistakes: कमरा में, पीला लाइन, सीधे जा to a stranger and साढ़े दो for 2:30. Learn their fixes.',
      'Test the card on a real person, or a real Hindi source, and ask three things: what is wrong, what sounds stiff, what would you say?',
      'Fix grammar first, then words, then style, and rerun the check on every changed line.',
    ],
    words: [
      { term: 'ठीक (ṭhīk)', means: 'right; fine; okay', say: 'theek' },
      { term: 'ग़लत (ġalat)', means: 'wrong; a mistake', say: 'ga-lut' },
      { term: 'सही (sahī)', means: 'correct', say: 'sa-hee' },
      { term: 'कैसे (kaise)', means: 'how', say: 'kai-seh' },
      { term: 'कहते हैं (kahte haiṅ)', means: 'people say; one says', say: 'keh-hteh hai(n)' },
      { term: 'बहुत (bahut)', means: 'very; a lot', say: 'ba-hut' },
      { term: 'धन्यवाद (dhanyavād)', means: 'thank you', say: 'dhun-ya-vaad' },
      { term: 'सुधारना (sudhārnā)', means: 'to improve; to fix', say: 'su-dhaar-naa' },
    ],
    homework: {
      deed: 'Project step 3: check your card and test it on a reader',
      how: '1. Run the five-point check on your card, one pass per point, marking mistakes in pencil. 2. Ask one person to read it: a friend who knows Hindi, a tutor or a teacher. Or compare it with Hindi signs and announcements in a video of a metro ride. 3. Ask the three test questions and write down the answers. 4. Fix grammar first, then words, then style, and recheck every changed line. 5. Keep the marked-up draft and version two.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hind104-16',
    title: 'Project: finish it, show it, carry it forward',
    minutes: 14,
    goals: [
      'Finish the card and record yourself reading it aloud',
      'Describe the project honestly on a résumé, in a portfolio and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'नमस्ते! This is sitting four. You have a checked card. Today you finish it, record it, and decide how to show it and what comes next.',
        board: {
          title: 'HIND 104 · Finish and show',
          lines: [
            'Finish: a clean card, one page, two sides',
            'Record: you reading it aloud, 90 seconds',
            'Show: portfolio, résumé, interview',
            'Next: your road after HIND 104',
          ],
        },
      },
      { say: 'The clean copy has big Hindi, clear lines, and your name and the date. Write “version 2” in the corner. Dating your work shows progress.' },
      {
        say: 'Then the recording. It is the proof that the card is not only for the eyes. Read it aloud slowly, in one go, on your phone.',
        board: {
          title: 'The recording',
          lines: [
            'Read the whole card aloud, 90 seconds at most',
            'Go slowly: धीरे, and clearly',
            'Record on a phone: no one else needed',
            'Listen once, and redo only the worst line',
          ],
        },
      },
      { phrase: { text: 'यह मेरा ट्रिप कार्ड है', say: 'yah merā ṭrip kārḍ hai · yeh meh-raa trip kaard hai', means: 'This is my trip card' } },
      { phrase: { text: 'मैं थोड़ी हिंदी बोलता हूँ', say: 'maiṅ thoṛī hindī boltā hūṅ · mai(n) tho-ree hin-dee bol-taa hoo(n)', means: 'I speak a little Hindi (a man)' } },
      { phrase: { text: 'मेरा नाम ... है', say: 'merā nām … hai · meh-raa naam … hai', means: 'My name is …' } },
      { phrase: { text: 'यह मेरा पहला कार्ड है', say: 'yah merā pahlā kārḍ hai · yeh meh-raa peh-hlaa kaard hai', means: 'This is my first card' } },
      { speak: { text: 'मैं हिंदी सीख रहा हूँ', say: 'maiṅ hindī sīkh rahā hūṅ · mai(n) hin-dee seekh ra-haa hoo(n)', means: 'I am learning Hindi' } },
      { speak: { text: 'मेरा नाम ... है', say: 'merā nām … hai', means: 'My name is …' } },
      { speak: { text: 'यह मेरा ट्रिप कार्ड है', say: 'yah merā ṭrip kārḍ hai', means: 'This is my trip card' } },
      { say: 'Part one: the portfolio. A portfolio is only a place that holds your best work, with a line about each. A folder, a page or a post will do.' },
      {
        say: 'Each entry says what it is, what you did, and the proof. Short and plain is better than grand.',
        board: {
          title: 'A portfolio entry',
          lines: [
            'Title: Hindi pocket trip card (Delhi metro)',
            'What it is: one page, route, times, 12 phrases',
            'What I did: planned, wrote, checked, recorded',
            'Proof: photo of the card, 90-second recording',
          ],
        },
      },
      { say: 'Keep the recording too. In a year, play it next to a new one. Hearing how much you improved is the best reward a project can give you.' },
      { say: 'Part two: the résumé. Be honest about your level. A line that is accurate and useful beats a big one that falls apart at the first question.' },
      {
        say: 'Write what you can do, not an adjective about yourself. Elementary and honest is a strong place to start, and it can grow with each class.',
        board: {
          title: 'A résumé line',
          lines: [
            'Languages: Hindi (elementary)',
            'Can ask and give directions, tell time, use transport',
            'Project: pocket trip card for the Delhi metro',
            'Never write “fluent” unless you are',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest for you right now?',
          replies: ['Fluent in Hindi', 'Hindi native speaker', 'Advanced Hindi translator', 'Elementary Hindi: can ask directions and tell the time'],
          right: 3,
          why: 'It says what you can really do. A claim of fluency will be tested in the first Hindi sentence an interviewer says to you.',
        },
      },
      { say: 'Part three: the interview. If asked, “Tell me about a project,” answer in four sentences: what, why, how, what you learned. Practice it aloud.' },
      {
        say: 'Here is the shape. Make each sentence true for you, and keep each one short.',
        board: {
          title: 'Four sentences',
          lines: [
            'What: I made a pocket trip card in Hindi.',
            'Why: I wanted to get around a Hindi-speaking city.',
            'How: I planned it, wrote it, had it checked, recorded it.',
            'Learned: I check gender and bends line by line.',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about the card. Which is the strongest answer?',
          replies: ['It was easy and nothing special', 'I made it, had a Hindi speaker check it, and fixed the errors they found', 'I copied it from a website'],
          right: 1,
          why: 'It shows the whole cycle: make, check, fix. It is honest, specific and shows how you work.',
        },
      },
      { say: 'What next? HIND 201 gives you the past, HIND 202 plans, wants and opinions. Then real reading in HIND 301 and conversation in HIND 302.' },
      {
        say: 'Outside class, listen a little every day. Hindi news, songs and films with subtitles train the ear, and even five minutes counts.',
        board: {
          title: 'The road ahead',
          lines: [
            'HIND 201: the past: गया, आया, मैंने',
            'HIND 202: plans, wants, opinions',
            'HIND 301: reading real Hindi',
            'HIND 302: conversation and culture',
          ],
        },
      },
      {
        lab: {
          title: 'The finished card on the table',
          at: 0,
          intro: 'Come to the demonstration table. Lay your card out and walk the model street with it, then plan how you will show it.',
          steps: [
            { do: 'Lay your finished card on the table', see: 'Front up: the route and the times. Back: the twelve phrases. A small tag says “version 2” and the date.' },
            { do: 'Walk the model street with your card', see: 'You set a pawn on the metro station and read each route line aloud as you move it, down to the hotel across from the bank.' },
            {
              do: 'Choose your résumé line',
              ask: 'Which line is the most useful and honest?',
              replies: ['Fluent in Hindi and Urdu', 'Can ask directions and read times in Hindi', 'Visited India'],
              right: 1,
              why: 'It names what you can really do. The first claims too much, and the third does not say what you can do.',
            },
            {
              do: 'Choose your next class',
              ask: 'You want to tell the story of yesterday’s trip. Which class teaches the past?',
              replies: ['HIND 301', 'HIND 101', 'HIND 201'],
              right: 2,
              why: 'HIND 201 teaches the past tense. 301 is reading real Hindi and 101 is the first letters.',
            },
          ],
          record: 'In your own words: write your four interview sentences about the card.',
          after: 'A finished card, a recording and a story to tell. That is a real piece of work.',
        },
      },
      { listen: { text: 'मैं हिंदी सीख रहा हूँ', ask: 'What does the speaker say?', replies: ['I am learning Hindi', 'I am teaching Hindi', 'I speak Hindi every day'], right: 0, why: 'सीख रहा हूँ is the right-now form of “to learn.”' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I speak a little Hindi. (a man)', accept: ['मैं थोड़ी हिंदी बोलता हूँ', 'मैं थोड़ी हिन्दी बोलता हूँ', ...spell(MAIN, ['thodi', 'thodee'], ['hindi', 'hindee'], ['bolta', 'boltaa'], HOON)], hint: 'main thodi … bolta hoon' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): This is my card.', accept: ['यह मेरा कार्ड है', 'ये मेरा कार्ड है', ...spell(['yah', 'yeh', 'ye'], ['mera', 'meraa'], ['card', 'kard'], ['hai', 'hay'])], hint: 'yeh mera … hai' } },
      { explain: { ask: 'Explain in your own words how you would describe this project honestly in an interview.', look: ['made', 'checked', 'fixed', 'what I learned'], model: 'I made a pocket trip card for one real trip in Hindi, had a Hindi reader check it, and fixed the mistakes. I describe my level honestly as elementary, and say what I learned: to check gender and bends line by line.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Finish with a clean card, your name, the date and a version number, and record yourself reading it slowly in 90 seconds.',
      'Show it in a portfolio entry: what it is, what you did, and the proof (a photo and the recording).',
      'On a résumé, say what you can do, honestly: “Elementary Hindi: can ask directions and tell the time.” Never claim fluency you do not have.',
      'In an interview, answer in four short sentences: what, why, how, what you learned. Then take HIND 201 for the past.',
    ],
    words: [
      { term: 'सीखना (sīkhnā)', means: 'to learn', say: 'seekh-naa' },
      { term: 'थोड़ा / थोड़ी (thoṛā / thoṛī)', means: 'a little (masc. / fem.)', say: 'tho-raa / tho-ree' },
      { term: 'हिंदी (hindī)', means: 'Hindi', say: 'hin-dee' },
      { term: 'बोलना (bolnā)', means: 'to speak', say: 'bol-naa' },
      { term: 'कार्ड (kārḍ)', means: 'card', say: 'kaard' },
      { term: 'पहला (pahlā)', means: 'first', say: 'peh-hlaa' },
      { term: 'नाम (nām)', means: 'name', say: 'naam' },
      { term: 'ट्रिप (ṭrip)', means: 'trip', say: 'trip' },
    ],
    homework: {
      deed: 'Project step 4: finish, record and share your card',
      how: '1. Make a clean copy of the card with your name, the date and “version 2.” 2. Record yourself reading it aloud on your phone, 90 seconds at most. 3. Put the card photo and the recording in a folder or page, with the four-line portfolio entry. 4. Write one honest résumé line about your Hindi. 5. Say your four interview sentences aloud to one person, then keep everything.',
      link: 'https://www.bbc.com/hindi',
    },
  },
];

export const EXAM = [
  {
    ask: 'The bank stands right next to the station. Which sentence says so?',
    replies: ['बैंक स्टेशन का पास है', 'बैंक स्टेशन को पास है', 'बैंक स्टेशन के पास है', 'बैंक स्टेशन के पास हैं'],
    right: 2,
    why: 'के पास is a fixed pair, near, and a single bank takes है. The other forms break the pair or the agreement.',
  },
  {
    ask: 'Which says “in this room”? (कमरा is masculine)',
    replies: ['यह कमरे में', 'इस कमरे में', 'इस कमरा में', 'यह कमरा में'],
    right: 1,
    why: 'Both words bend before में: यह becomes इस and कमरा becomes कमरे.',
  },
  {
    ask: 'Which of these nouns does NOT change before में in the singular?',
    replies: ['कमरा', 'लड़का', 'केला', 'घर'],
    right: 3,
    why: 'Only masculine nouns that end in ā bend to e. घर does not end in ā, so it stays: घर में.',
  },
  {
    ask: 'You tell an auto driver: “सीधे जाइए, चौराहे पर ___ मुड़िए,” and he should turn left. Which word fills the blank?',
    replies: ['बाएँ', 'दाएँ', 'पीछे', 'सामने'],
    right: 0,
    why: 'बाएँ is “left” and दाएँ is “right.” पीछे and सामने are place words, not directions to turn.',
  },
  {
    ask: 'You want to get out of the auto right where you are. What do you say?',
    replies: ['स्टेशन चलिए', 'मीटर से चलिए', 'यहीं रोकिए', 'सीधे जाइए'],
    right: 2,
    why: 'रोकिए is “please stop” and यहीं is “right here.” The others tell him where to drive or how.',
  },
  {
    ask: 'A woman says she is on her way to the market right now. Which sentence is hers?',
    replies: ['मैं जाती हूँ', 'मैं जा रही हूँ', 'मैं जा रहा हूँ', 'मैं जा रहे हूँ'],
    right: 1,
    why: 'Stem + रही + हूँ is the feminine “right now.” जा रहा is a man’s and जाती हूँ is her habit.',
  },
  {
    ask: 'What time is “साढ़े आठ बजे”?',
    replies: ['8:30', '8:15', '8:45', '7:30'],
    right: 0,
    why: 'साढ़े is “plus a half”: eight and a half, 8:30. सवा आठ is 8:15 and पौने नौ is 8:45.',
  },
  {
    ask: 'The train leaves at पौने पाँच बजे. When is that?',
    replies: ['5:15', '5:45', '4:15', '4:45'],
    right: 3,
    why: 'पौने means “minus a quarter”: a quarter before five is 4:45.',
  },
  {
    ask: 'You are on a platform and want to leave the station. Which sign do you follow?',
    replies: ['टिकट घर', 'प्रवेश', 'निकास', 'पूछताछ'],
    right: 2,
    why: 'निकास is “exit.” प्रवेश is the entrance, टिकट घर is the ticket office and पूछताछ is inquiries.',
  },
  {
    ask: 'Raju says: “दुकान मंदिर के पीछे, बाज़ार में है.” Where is the shop?',
    replies: ['In the market, behind the temple', 'In the market, in front of the temple', 'Near the market, behind the temple', 'In the temple, behind the market'],
    right: 0,
    why: 'बाज़ार में is “in the market,” and मंदिर के पीछे is “behind the temple.”',
  },
  {
    ask: 'Which says “in my big house”? (घर is masculine)',
    replies: ['मेरा बड़ा घर में', 'मेरे बड़े घर में', 'मेरे बड़ा घर में', 'मेरा बड़े घरे में'],
    right: 1,
    why: 'मेरा and बड़ा both bend to मेरे and बड़े before में, but घर does not end in ā, so it stays.',
  },
  {
    ask: 'A visitor at a fair hands you a lost phone. What is the right thing to do?',
    replies: ['Look through it for the owner’s contacts', 'Keep it in your bag for safety', 'Take it to lost and found, note where it was found, tell the organizer', 'Post a photo of it online'],
    right: 2,
    why: 'A phone’s contents are private. A proper handoff protects the owner, and the organizer can follow up.',
  },
  {
    ask: 'The hotel is at the third crossing, to the left. Which line says it?',
    replies: ['तीसरा चौराहे पर बाएँ मुड़िए', 'तीसरे चौराहे पर दाएँ मुड़िए', 'तीसरे चौराहे पर बाएँ मुड़िए', 'पहले चौराहे पर बाएँ मुड़िए'],
    right: 2,
    why: 'The ordinal bends with चौराहा before पर: तीसरे चौराहे पर. And बाएँ is left, while दाएँ is right.',
  },
  {
    ask: 'A woman texts “I’m arriving.” Which line is hers?',
    replies: ['मैं पहुँच रहा हूँ', 'मैं पहुँचती हूँ', 'मैं पहुँच रही है', 'मैं पहुँच रही हूँ'],
    right: 3,
    why: 'A woman says रही, and with मैं the verb ends in हूँ. रहा is a man’s, and पहुँचती हूँ is a habit.',
  },
  {
    ask: 'The timetable says 14:30. How do you say it?',
    replies: ['दोपहर ढाई बजे', 'दोपहर साढ़े दो बजे', 'दोपहर डेढ़ बजे', 'दोपहर सवा दो बजे'],
    right: 0,
    why: '14 minus 12 is 2, and 2:30 has its own word: ढाई. डेढ़ is 1:30, and सवा दो is 2:15.',
  },
  {
    ask: 'A train leaves at 09:15 and the trip takes three and a half hours. When does it arrive?',
    replies: ['12:15', '12:45', '13:15', '12:30'],
    right: 1,
    why: '09:15 plus three hours is 12:15, and another half hour makes 12:45.',
  },
  {
    ask: 'A guest asks about the metro, and you are not sure which gate is open. Which line fits?',
    replies: ['मुझे पक्का नहीं पता, एक मिनट रुकिए', 'सीधे जाइए', 'यहीं रोकिए', 'मीटर से चलिए'],
    right: 0,
    why: 'It admits you are not sure and asks for a minute to check. The others are directions or things said to a driver.',
  },
  {
    ask: 'A caller says he is from the ride app and asks for your OTP. What do you do?',
    replies: ['Read it out, he is from the app', 'Send it by text instead', 'Give it to the driver, in the car, and never to a caller', 'Tell him half of it'],
    right: 2,
    why: 'The OTP is for the driver at the start of the ride. Anyone else who asks for it is after your account or your money.',
  },
  {
    ask: 'You hear: “गाड़ी प्लेटफ़ॉर्म नंबर चार पर आ रही है.” What is happening?',
    replies: ['The train left platform four', 'The train is arriving on platform four', 'The train is cancelled', 'The train is on platform one'],
    right: 1,
    why: 'आ रही है is the right-now form, “is arriving,” and चार पर is “on four.”',
  },
  {
    ask: 'Which résumé line is honest for someone who has finished this class?',
    replies: ['Fluent in Hindi', 'Hindi native speaker', 'Advanced Hindi translator', 'Elementary Hindi: can ask directions and tell the time'],
    right: 3,
    why: 'It states what you can really do. A claim of fluency is tested in the first sentence an interviewer says in Hindi.',
  },
];
