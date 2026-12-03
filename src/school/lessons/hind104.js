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
];
