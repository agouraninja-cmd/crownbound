// HIND 301 — Reading Real Hindi. Professor Raghav Awasthi, the Peacock Room in
// the Marigold Pavilion. The first advanced Hindi class: the three stocks of
// Hindi's vocabulary (Sanskrit-based, Persian-Arabic, English) and how to tell
// them apart; the long written sentence built on the relative जो … and its
// partner वह …, with its bent forms (जिसने, जिसे, जिसका, जिन्होंने) and the pairs
// जहाँ … वहाँ, जब … तब, जैसा … वैसा, जितना … उतना; the paired verbs (कर लेना,
// कर देना, आ जाना, बैठ जाना, हो जाना); and real texts — headlines, film posters,
// menus and Hindi typed in Roman letters. It builds on HIND 201 (the past and the
// ने rule), HIND 202 (the future, “shall we?”, मुझे … -ना है) and HIND 103–104
// (polite requests, prices, postpositions). Respect in grammar and the three
// “you”s are HIND 302’s, so only a first, flagged taste of the plural हैं appears.
// Romanization as in HIND 101: a bar over a vowel is long, ṅ the nasal hum, ṭ ḍ the
// curled-tongue t and d, ṛ the flapped r. A `say` line gives the romanization first
// and then a plain-letter respelling, a nasal vowel written (n). Standard Hindi of
// the north. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

// Typed Roman spellings of Hindi vary a lot (hain / hai, aaya / aya). rom() lays
// them side by side: each part is one word or alternatives joined by “|”, and
// every way through is a form to accept. dv() gives a Devanagari answer with and
// without its dots (nukta) and its moon-dot (ँ for ं), as people type it.
const rom = (...parts) =>
  parts.reduce((all, part) => all.flatMap((a) => part.split('|').map((b) => (a ? `${a} ${b}` : b))), ['']);
const dv = (...list) =>
  [...new Set(list.flatMap((s) => [s, s.replace(/़/g, ''), s.replace(/ँ/g, 'ं'), s.replace(/़/g, '').replace(/ँ/g, 'ं')]))];

const MAIN = 'main|mai|mein';
const HAI = 'hai|hain|hein';
const KAL = 'kal|kul';
const WOH = 'vah|vo|woh|wo';
const MERA = 'mera|meraa';
const NAHI = 'nahi|nahin|nahee';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hind301-1',
    title: 'Three word-stocks: Sanskrit, Persian-Arabic and English',
    minutes: 13,
    goals: [
      'Tell a Sanskrit-based, a Persian-Arabic and an English word apart by their look and sound',
      'Read the everyday and formal pairs: ख़बर / समाचार, शुक्रिया / धन्यवाद, दोस्त / मित्र',
      'Know why the news and a friend’s chat can sound like two different Hindis',
    ],
    steps: [
      {
        say: 'नमस्ते! Welcome back to the Peacock Room. Until now you read Hindi made for learners. From today you read Hindi as it is really written.',
        board: {
          title: 'HIND 301 · Three word-stocks',
          lines: [
            'One grammar underneath, three stocks of words:',
            '1  Sanskrit-based   2  Persian-Arabic   3  English',
            'Plus the old everyday core: पानी, हाथ, रोटी',
            'Knowing the stock tells you the register',
          ],
        },
      },
      { say: 'Hindi grammar grew from one root. Its words come from several. The plainest, like पानी, हाथ and रोटी, are the everyday core you already speak.' },
      {
        say: 'Stock one is Sanskrit-based. These are the formal, careful words: विद्यालय for school, समाचार for news, प्रश्न for question, धन्यवाद for thanks.',
        board: {
          title: 'Stock 1 · Sanskrit-based',
          lines: [
            'विद्यालय — school',
            'समाचार — news',
            'प्रश्न — question',
            'धन्यवाद — thank you',
            'Clues: joined letters (प्र, श्र, त्य), the letter ण',
          ],
        },
      },
      { phrase: { text: 'आज के मुख्य समाचार', say: 'āj ke mukhya samāchār · aaj keh mookh-yuh suh-maa-chaar', means: 'Today’s main news' } },
      { say: 'You will hear that exact line on the radio news. Sanskrit-based words sound like a ceremony: long, even and a little grand.' },
      { say: 'These clues are hints, not laws. Some Sanskrit-based words have no joined letter. Use the clues together with what you know of the word.' },
      {
        say: 'Stock two is Persian-Arabic. It came in over centuries, and everyone uses it daily without noticing: दोस्त, किताब, ख़ुशी, बाज़ार, साल.',
        board: {
          title: 'Stock 2 · Persian-Arabic',
          lines: [
            'ख़बर — news · किताब — book',
            'दोस्त — friend · सवाल — question',
            'शुक्रिया — thanks · ज़िंदगी — life',
            'Clue: a dot under क ख ग ज फ (the nukta)',
            'The dot is also on a few English words: फ़ोन',
          ],
        },
      },
      { phrase: { text: 'आज की ताज़ा ख़बर', say: 'āj kī tāzā khabar · aaj kee taa-zaa kha-bar (kh as in “loch”)', means: 'Today’s latest news' } },
      { say: 'Say the dotted ख़ from the back of the throat, like the ch in Scottish “loch.” Beginners say plain ख. People forgive you, but it is worth trying.' },
      { speak: { text: 'आज की ताज़ा ख़बर', say: 'āj kī tāzā khabar · aaj kee taa-zaa kha-bar', means: 'Today’s latest news' } },
      { speak: { text: 'आज के मुख्य समाचार', say: 'āj ke mukhya samāchār · aaj keh mookh-yuh suh-maa-chaar', means: 'Today’s main news' } },
      {
        say: 'Stock three is English. Hindi spells English words by sound. डॉक्टर, स्टेशन, फ़ोन, टिकट, कॉलेज, ट्रेन: say them aloud and they give themselves away.',
        board: {
          title: 'Stock 3 · English',
          lines: [
            'डॉक्टर · कॉलेज · ऑफ़िस',
            'स्टेशन · टिकट · ट्रेन · बस',
            'फ़ोन · मोबाइल · ईमेल',
            'Clue: the signs ऑ and ॉ are used for English sounds',
          ],
        },
      },
      { say: 'English words are everywhere and nobody finds them foreign. A Hindi speaker says “ट्रेन लेट है” without a thought, and it is full Hindi grammar.' },
      {
        check: {
          ask: 'You read ऑफ़िस on a door. Which stock is it from?',
          replies: ['Sanskrit-based', 'Persian-Arabic', 'English'],
          right: 2,
          why: 'The ऑ sign is the giveaway: it spells the English “o” of office. The dot under फ़ also appears on English words.',
        },
      },
      {
        say: 'Often one idea has two words, one from each stock. The Sanskrit-based word is formal. The Persian-Arabic or English word is what you say in a shop.',
        board: {
          title: 'Formal / everyday pairs',
          lines: [
            'समाचार / ख़बर — news',
            'धन्यवाद / शुक्रिया — thanks',
            'मित्र / दोस्त — friend',
            'प्रश्न / सवाल — question',
            'विद्यालय / स्कूल — school',
          ],
        },
      },
      { say: 'Newspapers, notices and radio news lean to the left column. Chat, markets and film songs lean to the right. Both are Hindi, and you must read both.' },
      { phrase: { text: 'बहुत-बहुत शुक्रिया', say: 'bahut-bahut śukriyā · ba-hoot ba-hoot shook-ri-yaa', means: 'Thank you very much (everyday)' } },
      { phrase: { text: 'बहुत-बहुत धन्यवाद', say: 'bahut-bahut dhanyavād · ba-hoot ba-hoot dhun-yuh-vaad', means: 'Thank you very much (formal)' } },
      { speak: { text: 'बहुत-बहुत शुक्रिया', say: 'bahut-bahut śukriyā · ba-hoot ba-hoot shook-ri-yaa', means: 'Thank you very much (everyday)' } },
      {
        check: {
          ask: 'Which word is the Persian-Arabic one, marked by the dot under ज़?',
          replies: ['विज्ञान', 'प्रश्न', 'इंतज़ार'],
          right: 2,
          why: 'इंतज़ार, “waiting,” has the dot. विज्ञान (science) and प्रश्न (question) are Sanskrit-based, with joined letters and no dots.',
        },
      },
      { say: 'Now use your eye. I have a pile of cards cut from real newspapers and signs. Come to the table and sort them into the three stocks.' },
      {
        lab: {
          title: 'Sorting word cards into three trays',
          at: 0,
          intro: 'Come to the demonstration table. I keep a tray for each stock there, and a pile of cards cut from real newspapers and shop signs.',
          steps: [
            {
              do: 'Pick up the first card',
              ask: 'The card says विद्यालय. Which tray does it go in?',
              replies: ['Sanskrit-based', 'Persian-Arabic', 'English'],
              right: 0,
              why: 'विद्यालय is long and formal, with a joined letter in it. It is the Sanskrit-based word for school.',
            },
            {
              do: 'Pick up the second card',
              ask: 'The card says ज़रूरी, “necessary.” It has a dot under ज. Which tray?',
              replies: ['Sanskrit-based', 'Persian-Arabic', 'English'],
              right: 1,
              why: 'The nukta dot points to Persian-Arabic. ज़रूरी is an everyday word that came in from Arabic through Persian.',
            },
            {
              do: 'Pick up the third card',
              ask: 'It says प्लेटफ़ॉर्म, from a station sign. Which tray?',
              replies: ['Persian-Arabic', 'Sanskrit-based', 'English'],
              right: 2,
              why: 'Say it aloud: plet-form. The ॉ sign and the sound give it away. It is English, written by ear.',
            },
            { do: 'Find the small fourth tray', see: 'It holds पानी, हाथ and रोटी: the everyday core, worn smooth over centuries. You never sort these. You already speak them.' },
            {
              do: 'Read a shop sign: ऑनलाइन दुकान',
              ask: 'This one phrase mixes which two stocks?',
              replies: ['English and Persian-Arabic', 'Sanskrit-based and English', 'Persian-Arabic and Sanskrit-based'],
              right: 0,
              why: 'ऑनलाइन is English, and दुकान, “shop,” is Persian-Arabic. One sign, two stocks. Hindi mixes freely.',
            },
          ],
          record: 'Write three words you already know in Hindi and guess which tray each belongs in.',
          after: 'Words travel. A Hindi sentence is often a conversation between three languages.',
        },
      },
      { say: 'Good sorting. From now on, meet every long new word with one question: is it formal, everyday or English? It narrows the meaning at once.' },
      { listen: { text: 'मेरा दोस्त स्टेशन पर इंतज़ार कर रहा है', ask: 'Where is the friend, and what is he doing?', replies: ['Waiting at the station', 'Buying a ticket at the station', 'Teaching at the school'], right: 0, why: 'स्टेशन पर is “at the station,” and इंतज़ार कर रहा है is “is waiting.” Three stocks in one line: English, Persian-Arabic and the core.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Today’s latest news.', accept: [...dv('आज की ताज़ा ख़बर', 'आज की ताजा खबर', 'आज की ताज़ा ख़बरें', 'ताज़ा ख़बर'), ...rom('aaj|aj', 'ki|kee', 'taza|taaza|tazaa', 'khabar|khabr|khabar'), ...rom('taza|taaza', 'khabar|khabr')], hint: 'aaj ki … khabar' } },
      { translate: { ask: 'Write in Hindi: Thank you very much (the everyday word, not the formal one).', accept: [...dv('बहुत-बहुत शुक्रिया', 'बहुत बहुत शुक्रिया', 'बहुत शुक्रिया', 'शुक्रिया'), ...rom('bahut', 'bahut', 'shukriya|shukria|shukriyaa'), ...rom('bahut', 'shukriya|shukria|shukriyaa'), 'shukriya', 'shukria'], hint: 'shuk…' } },
      { note: { prompt: 'Pick five Hindi words you know. Beside each, write which stock you think it comes from and what clue told you.', example: 'किताब — Persian-Arabic, because I have seen it written with the formal word पुस्तक beside it.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Hindi draws on three stocks: Sanskrit-based (formal), Persian-Arabic (everyday and poetic) and English, plus an everyday core like पानी.',
      'Clues: joined letters and ण suggest Sanskrit; a dot under क ख ग ज फ suggests Persian-Arabic; the signs ऑ and ॉ mean English.',
      'Many ideas have a formal and an everyday word: समाचार / ख़बर, धन्यवाद / शुक्रिया, मित्र / दोस्त, प्रश्न / सवाल.',
      'News and notices lean formal; chat and film songs lean everyday. A real reader recognizes both.',
    ],
    words: [
      { term: 'समाचार (samāchār)', means: 'news (formal)', say: 'suh-maa-chaar' },
      { term: 'ख़बर (khabar)', means: 'news (everyday)', say: 'kha-bar' },
      { term: 'विद्यालय (vidyālay)', means: 'school (formal)', say: 'vid-yaa-lay' },
      { term: 'धन्यवाद (dhanyavād)', means: 'thank you (formal)', say: 'dhun-yuh-vaad' },
      { term: 'शुक्रिया (śukriyā)', means: 'thank you (everyday)', say: 'shook-ri-yaa' },
      { term: 'मित्र (mitra)', means: 'friend (formal)', say: 'mit-ruh' },
      { term: 'दोस्त (dost)', means: 'friend (everyday)', say: 'dohst' },
      { term: 'प्रश्न (praśn)', means: 'question (formal)', say: 'prushn' },
      { term: 'सवाल (savāl)', means: 'question (everyday)', say: 'suh-vaal' },
      { term: 'ज़रूरी (zarūrī)', means: 'necessary', say: 'zuh-roo-ree' },
      { term: 'इंतज़ार (intazār)', means: 'waiting', say: 'in-tuh-zaar' },
      { term: 'ताज़ा (tāzā)', means: 'fresh, latest', say: 'taa-zaa' },
      { term: 'ऑफ़िस (ofis)', means: 'office', say: 'of-iss' },
      { term: 'स्टेशन (sṭeśan)', means: 'station', say: 'stay-shun' },
    ],
    homework: {
      deed: 'Sort 20 Hindi words from a news page into the three stocks',
      how: 'Open a Hindi news page, for example the BBC Hindi site. Pick a headline paragraph and copy 20 words you can read. Make three columns: Sanskrit-based, Persian-Arabic, English. Use the clues from today, then check any doubtful word in an online dictionary. Circle the three words you were least sure of and note the clue that settled each.',
      link: 'https://www.bbc.com/hindi',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hind301-2',
    title: 'Long sentences: “जो … वह …” (the one who …)',
    minutes: 14,
    goals: [
      'Build a जो … वह … sentence: जो पढ़ता है, वह सीखता है',
      'Use the bent forms जिसने / उसने, जिसे / उसे, जिसका / उसका, and the plural जिन्होंने / उन्होंने',
      'Read proverbs and long sentences by finding their जो-half and their वह-half',
    ],
    steps: [
      {
        say: 'In HIND 202 you said “I think that …” with कि. Written Hindi builds its long sentences on another hinge: जो … वह …, “the one who …”',
        board: {
          title: 'HIND 301 · जो … वह …',
          lines: [
            'जो पढ़ता है, वह सीखता है।',
            '   The one who studies, learns.',
            'जो = who / which / that',
            'वह = that one (the partner)',
          ],
        },
      },
      { say: 'English puts “who” after the person: “the man who came.” Hindi puts it first: “Who came yesterday, that man.” जो-half, comma, then the वह-half.' },
      {
        say: 'Each half has its own verb, and each verb agrees with its own person. Read the whole sentence with your finger on the comma.',
        board: {
          title: 'Two halves, one comma',
          lines: [
            'जो आदमी कल आया था, | वह मेरा चाचा है।',
            'Who man yesterday came was, | that my uncle is.',
            'The man who came yesterday is my uncle.',
            'जो लड़की गा रही है, | वह मेरी बहन है।',
          ],
        },
      },
      { phrase: { text: 'जो आदमी कल आया था, वह मेरा चाचा है', say: 'jo ādmī kal āyā thā, vah merā chācā hai · jo aad-mee kul aa-yaa taa, vuh may-raa chaa-chaa hai', means: 'The man who came yesterday is my uncle' } },
      { phrase: { text: 'जो लड़की गा रही है, वह मेरी बहन है', say: 'jo laṛkī gā rahī hai, vah merī bahan hai · jo lur-kee gaa ra-hee hai, vuh may-ree ba-han hai', means: 'The girl who is singing is my sister' } },
      { speak: { text: 'जो लड़की गा रही है, वह मेरी बहन है', say: 'jo laṛkī gā rahī hai, vah merī bahan hai · jo lur-kee gaa ra-hee hai, vuh may-ree ba-han hai', means: 'The girl who is singing is my sister' } },
      { say: 'Say it slowly. The comma is where the voice rests. Everything before it is the background, and everything after it is the point.' },
      {
        check: {
          ask: 'Which sentence says “The tea that you made is very good”? (चाय is feminine.)',
          replies: ['जो चाय तुमने बनाई है, वह बहुत अच्छी है', 'जो चाय तुमने बनाया है, वह बहुत अच्छी है', 'जो चाय तुमने बनाई है, वह बहुत अच्छा है'],
          right: 0,
          why: 'चाय is feminine, so both बनाई (the ने rule from HIND 201) and अच्छी match it. The others leave a masculine ending on a feminine word.',
        },
      },
      { say: 'A short जो can also follow its noun, as in English: मुझे वह किताब चाहिए जो तुमने पढ़ी. Written Hindi prefers the first-half style you just learned.' },
      {
        say: 'जो and वह bend like the यह and वह you know. जिसने is “who did,” उसने “he or she did.” जिसे is “to whom,” जिसका “whose.” Plural: जिन्होंने.',
        board: {
          title: 'जो bends, वह bends',
          lines: [
            'जिसने (who did)   ·  उसने',
            'जिसे (to whom)   ·  उसे',
            'जिसका (whose)   ·  उसका',
            'जिन्होंने / जिन्हें (plural)  ·  उन्होंने / उन्हें',
            'जिसने मेहनत की, उसे फल मिला।',
          ],
        },
      },
      { say: 'Read the last line: “Who worked hard, to him came the fruit.” जिसने has the ने rule in it, and उसे goes with मिला, “was received.”' },
      { phrase: { text: 'जिसने मेहनत की, उसे फल मिला', say: 'jisne mehnat kī, use phal milā · jis-nay meh-nat kee, oo-say phul mi-laa', means: 'Whoever worked hard got the reward' } },
      { say: 'You will meet this on notices: जो लोग देर से आएँगे, उन्हें टिकट नहीं मिलेगा. Spot the comma, find the partner, and the sentence opens up.' },
      { speak: { text: 'जिसके पास टिकट है, वह अंदर जाएगा', say: 'jiske pās ṭikaṭ hai, vah andar jāegā · jis-kay paas ti-kat hai, vuh un-dur jaa-eh-gaa', means: 'Whoever has a ticket will go in' } },
      {
        say: 'Hindi has more pairs of this kind: जहाँ … वहाँ, जब … तब, जैसा … वैसा, जितना … उतना. Each is a hinge, with the first word in the first half.',
        board: {
          title: 'Hinge pairs',
          lines: [
            'जहाँ … वहाँ — where … there',
            'जब … तब — when … then',
            'जैसा … वैसा — as … so',
            'जितना … उतना — as much … that much',
            'जितना पढ़ोगे, उतना सीखोगे।',
          ],
        },
      },
      { say: 'The last line is “the more you study, the more you learn.” Hindi says: “as much as you study, that much you learn.”' },
      {
        say: 'Proverbs love this hinge. जहाँ चाह, वहाँ राह: where there is a will, there is a way. And one for the monsoon, when the peacock dances.',
        board: {
          title: 'Proverbs on the hinge',
          lines: [
            'जो गरजते हैं, वे बरसते नहीं।',
            '   Clouds that thunder do not rain.',
            'जहाँ चाह, वहाँ राह।',
            'जैसा बोओगे, वैसा काटोगे।   You reap what you sow.',
          ],
        },
      },
      { phrase: { text: 'जो गरजते हैं, वे बरसते नहीं', say: 'jo garajte haiṅ, ve baraste nahīṅ · jo ga-raj-teh hai(n), veh ba-ras-teh na-hee(n)', means: 'Those who thunder do not rain (big talkers rarely act)' } },
      { speak: { text: 'जैसा बोओगे, वैसा काटोगे', say: 'jaisā bo-oge, vaisā kāṭoge · jai-saa bo-o-geh, vai-saa kaa-to-geh', means: 'You reap what you sow' } },
      {
        check: {
          ask: 'Complete it: “The more you practice, the more you learn.” ___ अभ्यास करोगे, ___ सीखोगे।',
          replies: ['जितना … उतना', 'जहाँ … वहाँ', 'जब … तब'],
          right: 0,
          why: 'Amounts go with जितना … उतना, “as much … that much.” जहाँ is for places and जब for times.',
        },
      },
      {
        check: {
          ask: 'Pick the second half: जो लड़का सबसे पीछे बैठा है, ___ मेरा भाई है।',
          replies: ['जिसे', 'वे', 'वह'],
          right: 2,
          why: 'One boy, so singular वह, the partner of जो. जिसे is another जो form, and वे is plural.',
        },
      },
      { say: 'Practice on something real: family photos. Every album is a row of जो-sentences. Come to the swing, where Sarla Aunty keeps hers.' },
      {
        lab: {
          title: 'The family album: who is who',
          at: 1,
          intro: 'Come to the swing. Sarla Aunty has the family album on her lap, and she describes every photo with a जो-sentence.',
          steps: [
            { do: 'Sit beside Aunty and open the album', see: 'She taps the first page: “जो आदमी बीच में खड़ा है, वह मेरे पति हैं।” Notice हैं, not है: Hindi uses the plural for a respected person, which is HIND 302’s lesson.' },
            {
              do: 'Find her husband in the photo',
              ask: 'Which man in the photo is her husband?',
              replies: ['The man standing in the middle', 'The man at the edge of the photo', 'The man holding a camera'],
              right: 0,
              why: 'जो आदमी बीच में खड़ा है, “the man who is standing in the middle.” बीच में is “in the middle.”',
            },
            {
              do: 'Aunty reads: “जिसकी गोद में बच्चा है, वह मेरी बहू है।”',
              ask: 'Which woman is her daughter-in-law?',
              replies: ['The one carrying the tea tray', 'The one with the baby in her lap', 'The one dancing at the back'],
              right: 1,
              why: 'जिसकी गोद में बच्चा है is “in whose lap there is a baby.” जिसकी matches the feminine गोद. बहू is a daughter-in-law.',
            },
            {
              do: 'Last page: “जिन्होंने मिठाई बनाई, वे मेरे भाई हैं।”',
              ask: 'Which people are her brothers?',
              replies: ['The men who ate the sweets', 'The men who bought the sweets', 'The men who made the sweets'],
              right: 2,
              why: 'जिन्होंने is plural “who did,” and मिठाई बनाई is “made sweets.” वे is its plural partner.',
            },
          ],
          record: 'Write two जो … वह … sentences about two people in your own family photos.',
          after: 'Every album is a row of जो-sentences. “The one who is standing in the middle” is how people talk about photos.',
        },
      },
      { say: 'Now you can read a whole class of long sentences. Find जो, find the comma, find वह. Everything between them is detail.' },
      { listen: { text: 'जो मेहनत करता है, वह जीतता है', ask: 'What did you hear?', replies: ['The one who works hard wins', 'The one who wins works hard', 'The one who rests wins'], right: 0, why: 'The जो-half says “who works hard,” and the वह-half says “that one wins.” जीतता is “wins.”' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The man who came yesterday is my uncle.', accept: [...dv('जो आदमी कल आया था, वह मेरा चाचा है', 'जो आदमी कल आया था वह मेरा चाचा है', 'जो आदमी कल आया था, वो मेरा चाचा है', 'जो आदमी कल आया था वो मेरा चाचा है'), ...rom('jo', 'aadmi|admi', KAL, 'aaya|aya', 'tha', WOH, MERA, 'chacha|chaacha', HAI)], hint: 'jo aadmi kal … tha, vah …' } },
      { translate: { ask: 'Write in Hindi: The one who has a ticket will go in.', accept: [...dv('जिसके पास टिकट है, वह अंदर जाएगा', 'जिसके पास टिकट है वह अंदर जाएगा', 'जिसके पास टिकट है, वो अंदर जाएगा', 'जिसके पास टिकट है वो अंदर जाएगा', 'जिसके पास टिकट है, वह अन्दर जाएगा', 'जिसके पास टिकट है वह अन्दर जाएगा', 'जिसके पास टिकिट है, वह अंदर जाएगा'), ...rom('jiske|jiskay', 'paas|pas', 'ticket|tikat|tikit', 'hai', WOH, 'andar', 'jayega|jaayega|jaega|jaaega')], hint: 'jiske paas ticket hai, …' } },
      { note: { prompt: 'Write two sentences of your own with जो … वह … about people you know. Say who they are and what they do.', example: 'जो लड़की मेरे पास बैठती है, वह मेरी दोस्त है।' } },
      { pause: PAUSE },
    ],
    recap: [
      'जो … वह … puts the “who” half first, then a comma, then the partner half: जो आदमी कल आया था, वह मेरा चाचा है।',
      'जो and वह bend like यह and वह: जिसने / उसने, जिसे / उसे, जिसका / उसका, plural जिन्होंने / उन्होंने.',
      'Each half keeps its own verb and agreement, and the ने rule works in the जो-half as in any clause.',
      'The same hinge works for जहाँ … वहाँ, जब … तब, जैसा … वैसा and जितना … उतना, and for proverbs.',
    ],
    words: [
      { term: 'जो (jo)', means: 'who, which, that (the relative)', say: 'jo' },
      { term: 'वह (vah)', means: 'that one (the partner of जो)', say: 'vuh' },
      { term: 'जिसने (jisne)', means: 'who (did): जो + ने', say: 'jis-nay' },
      { term: 'जिसे (jise)', means: 'to whom, whom', say: 'jis-say' },
      { term: 'जिसका (jiskā)', means: 'whose', say: 'jis-kaa' },
      { term: 'जिन्होंने (jinhoṅne)', means: 'who (plural), with ने', say: 'jin-ho(n)-nay' },
      { term: 'जहाँ … वहाँ (jahāṅ … vahāṅ)', means: 'where … there', say: 'ja-haa(n) … va-haa(n)' },
      { term: 'जब … तब (jab … tab)', means: 'when … then', say: 'jub … tub' },
      { term: 'जैसा … वैसा (jaisā … vaisā)', means: 'as … so', say: 'jai-saa … vai-saa' },
      { term: 'जितना … उतना (jitnā … utnā)', means: 'as much … that much', say: 'jit-naa … ut-naa' },
      { term: 'मेहनत (mehnat)', means: 'hard work', say: 'meh-nat' },
      { term: 'फल (phal)', means: 'fruit; the result of work', say: 'phul' },
      { term: 'बहू (bahū)', means: 'daughter-in-law', say: 'ba-hoo' },
      { term: 'कहावत (kahāvat)', means: 'proverb', say: 'ka-haa-vat' },
    ],
    homework: {
      deed: 'Write five जो … वह … sentences about real people you know',
      how: 'Write five Hindi sentences, each with a जो-half and a वह-half, about five real people: a teacher, a friend, a relative, a neighbor, a coworker. Vary the hinge: use जिसने or जिसका at least once. Then read each one aloud twice, with your finger on the comma. Finish by writing one proverb from today by heart.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hind301-3',
    title: 'Verbs in pairs: कर लेना, कर देना, आ जाना',
    minutes: 14,
    goals: [
      'Build a pair of verbs: the root of the first, then लेना, देना or जाना with all the endings',
      'Choose the shade: for yourself (लेना), for another (देना), change or arrival (जाना)',
      'Understand and use common pairs and requests: लिख लीजिए, बता दीजिए, बैठ जाइए',
    ],
    steps: [
      {
        say: 'नमस्ते. Hindi verbs often travel in pairs. The first carries the meaning. The second, which you know as “take,” “give” or “go,” adds a shade.',
        board: {
          title: 'HIND 301 · Verbs in pairs',
          lines: [
            'खाया — ate   |   खा लिया — ate it up',
            'बताया — told   |   बता दिया — told (someone)',
            'आया — came   |   आ गया — has come, arrived',
            'root of verb 1 + लेना / देना / जाना',
          ],
        },
      },
      { say: 'The first verb stays in its root: खा, बता, आ. The helper takes the endings: लिया, दिया, गया, or लूँगा, दीजिए. The pair acts as one verb.' },
      { say: 'Not every verb takes every helper. Learn the common pairs as chunks, the way you learn English “give up” and “look out”: खा लेना, बता देना, आ जाना.' },
      {
        say: 'लेना is for yourself: you take the action in. देना is for someone else: it goes out. जाना is for a change or an arrival.',
        board: {
          title: 'The three helpers',
          lines: [
            'लेना: for yourself, done and mine  (पढ़ लिया, ले लिया)',
            'देना: for another, outward  (बता दिया, भेज दिया)',
            'जाना: change, going, arrival  (आ गया, सो गया)',
            'कर लेना: take care of it  ·  कर देना: do it for you',
          ],
        },
      },
      { phrase: { text: 'मैंने किताब पढ़ ली', say: 'maiṅne kitāb paṛh lī · mai(n)-nay ki-taab purh lee', means: 'I have read the book (finished it myself)' } },
      { say: 'The ने rule still works on the pair. The helper agrees with the thing, so किताब, feminine, gives ली. With a masculine thing, मैंने खाना खा लिया.' },
      { speak: { text: 'मैंने किताब पढ़ ली', say: 'maiṅne kitāb paṛh lī · mai(n)-nay ki-taab purh lee', means: 'I have read the book' } },
      {
        say: 'The same root, with लो and with दो, gives two requests that mean different things. The helper tells who benefits.',
        board: {
          title: 'लो or दो?',
          lines: [
            'लिख लो — write it down (for yourself)',
            'लिख दो — write it out (for me / him)',
            'रख लो — keep it  ·  रख दो — put it down',
            'ले लो — take it  ·  दे दो — give it',
          ],
        },
      },
      { phrase: { text: 'मेरा नंबर लिख लीजिए', say: 'merā nambar likh lījie · may-raa num-bur likh lee-jeh', means: 'Please write down my number' } },
      { phrase: { text: 'मुझे रास्ता बता दीजिए', say: 'mujhe rāstā batā dījie · mu-jheh raa-staa ba-taa dee-jeh', means: 'Please tell me the way' } },
      { speak: { text: 'मेरा नंबर लिख लीजिए', say: 'merā nambar likh lījie · may-raa num-bur likh lee-jeh', means: 'Please write down my number' } },
      { say: 'The helper carries the tense and the person: कर लिया (did it), कर लूँगा (I will), कर लेता हूँ (I usually do), कर लीजिए (please do it).' },
      { say: 'Now कर लेना and कर देना. “ठीक है, मैं कर लूँगा” is “OK, I will take care of it myself.” “यह काम कर दीजिए” is “please do this job for me.”' },
      { speak: { text: 'यह काम कर दीजिए', say: 'yah kām kar dījie · yuh kaam kur dee-jee-eh', means: 'Please do this work for me' } },
      {
        check: {
          ask: 'A shopkeeper holds out your change and says, “ये पैसे रख लीजिए।” What is he asking?',
          replies: ['Put the money on the counter', 'Keep the money', 'Count the money again'],
          right: 1,
          why: 'रख लेना is “keep it,” for yourself. To put something down on the counter he would say रख दीजिए.',
        },
      },
      {
        say: 'Now जाना. After a root it gives a change: बैठ जाइए, “sit down”; सो गया, “fell asleep”; भूल गया, “forgot”; खो गया, “got lost.” These never take ने.',
        board: {
          title: 'जाना pairs',
          lines: [
            'बैठ जाइए — please sit down',
            'सो गया / सो गई — fell asleep',
            'भूल गया — forgot  ·  खो गया — got lost',
            'आ जाइए — please come (over / in)',
            'ठंडा हो गया — got cold  (हो जाना: become)',
          ],
        },
      },
      { say: 'In requests, the polite ending sits on the helper: बैठ जाइए, ले लीजिए, बता दीजिए. The first verb never changes. It stays a plain root.' },
      { phrase: { text: 'मैं टिकट घर पर भूल गया', say: 'maiṅ ṭikaṭ ghar par bhūl gayā · mai(n) ti-kat ghur pur bhool ga-yaa', means: 'I forgot my ticket at home' } },
      { speak: { text: 'बैठ जाइए', say: 'baiṭh jāie · baith jaa-ee-eh', means: 'Please sit down' } },
      {
        check: {
          ask: 'Which sentence says “My friend has arrived”?',
          replies: ['मेरा दोस्त आ गया', 'मेरे दोस्त ने आ लिया', 'मेरा दोस्त आ दिया'],
          right: 0,
          why: 'आ गया is the pair for an arrival. आना is intransitive, so there is no ने, and आ लिया or आ दिया do not exist.',
        },
      },
      { say: 'Let us test your feel for these. Come to the table: a notebook, a key and a cup of tea are waiting, and I will speak only in pairs.' },
      {
        lab: {
          title: 'Take, give and go at the table',
          at: 0,
          intro: 'Come to the demonstration table. A notebook, a key and a cup of tea are laid out. I will give instructions with pairs, and you must choose what to do.',
          steps: [
            {
              do: 'I hold out the notebook: “लिख लो”',
              ask: 'What do you do?',
              replies: ['Write it down for yourself', 'Hand me the notebook', 'Close the notebook'],
              right: 0,
              why: 'लिख लो is “jot it down for yourself.” With दो I would be asking you to write it for me.',
            },
            {
              do: 'I slide the key across: “चाबी रख लो”',
              ask: 'What now?',
              replies: ['Put it back on the table', 'Keep it', 'Give it to Imran'],
              right: 1,
              why: 'रख लेना is “keep it.” “Put it back” would be रख दो.',
            },
            {
              do: 'I point to the cup: “चाय पी लो, ठंडी हो जाएगी”',
              ask: 'What will happen if you wait?',
              replies: ['The tea will be finished', 'The tea will get sweet', 'The tea will get cold'],
              right: 2,
              why: 'ठंडी हो जाएगी is “will turn cold.” हो जाना is the pair for “become,” and ठंडी agrees with चाय.',
            },
            {
              do: 'I hand you a letter: “यह पत्र पोस्ट कर दीजिए”',
              ask: 'Who gains by this?',
              replies: ['Me: you post it for me', 'You: you post it for yourself', 'Nobody'],
              right: 0,
              why: 'कर देना is “do it for someone else.” पोस्ट कर दीजिए is “please post it for me.”',
            },
          ],
          record: 'Write three things you did today, each with a pair: खा लिया, भेज दिया, उठ गया.',
          after: 'Every pair answers one question: who is this action for? That is why pairs sound so natural to a native speaker.',
        },
      },
      { say: 'A caution: “who is it for?” is a guide, not a law. Some pairs are simply fixed, like भूल जाना and खो जाना, so learn the common ones as chunks.' },
      { listen: { text: 'मेरा फ़ोन खो गया', ask: 'What happened?', replies: ['My phone got lost', 'I gave away my phone', 'I took a phone'], right: 0, why: 'खो गया is “got lost,” जाना for a change that happens to the thing. देना would be giving it away.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please tell me the way.', accept: [...dv('मुझे रास्ता बता दीजिए', 'रास्ता बता दीजिए', 'मुझे रास्ता बता दीजिये'), ...rom('mujhe|mujhay', 'rasta|raasta', 'bata|bataa', 'dijiye|dijie|deejiye'), ...rom('rasta|raasta', 'bata|bataa', 'dijiye|dijie|deejiye')], hint: 'mujhe rasta bata …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I have read the book.', accept: [...dv('मैंने किताब पढ़ ली', 'मैंने किताब पढ ली', 'मैंने किताब पढ़ ली है'), ...rom('maine|mainay', 'kitab|kitaab', 'padh|parh', 'li|lee'), ...rom('maine|mainay', 'kitab|kitaab', 'padh|parh', 'li|lee', 'hai')], hint: 'maine kitab padh …' } },
      { note: { prompt: 'Describe your morning in three sentences. Use a pair in each one: उठ गया, खा लिया, भेज दिया, ले लिया.', example: 'मैं सुबह सात बजे उठ गया। मैंने चाय पी ली। मैंने दोस्त को मैसेज भेज दिया।' } },
      { pause: PAUSE },
    ],
    recap: [
      'A pair is the root of one verb plus लेना, देना or जाना, which takes every ending: पढ़ लिया, बता दिया, आ गया, कर दीजिए.',
      'लेना: for yourself, taken in. देना: for another, going out. जाना: a change, an arrival, something that happens.',
      'लिख लो is “write it down,” लिख दो “write it for me”; रख लो is “keep it,” रख दो “put it down.”',
      'The ने rule works with a transitive verb plus लेना or देना (मैंने खा लिया); जाना pairs never take ने (वह सो गया).',
    ],
    words: [
      { term: 'कर लेना (kar lenā)', means: 'to get it done, take care of it', say: 'kur lay-naa' },
      { term: 'कर देना (kar denā)', means: 'to do it for someone', say: 'kur day-naa' },
      { term: 'आ जाना (ā jānā)', means: 'to arrive, to come over', say: 'aa jaa-naa' },
      { term: 'बैठ जाना (baiṭh jānā)', means: 'to sit down', say: 'baith jaa-naa' },
      { term: 'लिख लेना (likh lenā)', means: 'to write down for yourself', say: 'likh lay-naa' },
      { term: 'बता देना (batā denā)', means: 'to tell someone', say: 'ba-taa day-naa' },
      { term: 'रख लेना (rakh lenā)', means: 'to keep', say: 'rukh lay-naa' },
      { term: 'भूल जाना (bhūl jānā)', means: 'to forget', say: 'bhool jaa-naa' },
      { term: 'खो जाना (kho jānā)', means: 'to get lost', say: 'kho jaa-naa' },
      { term: 'हो जाना (ho jānā)', means: 'to become, to turn', say: 'ho jaa-naa' },
      { term: 'रास्ता (rāstā)', means: 'way, road', say: 'raa-staa' },
      { term: 'चाबी (chābī)', means: 'key', say: 'chaa-bee' },
      { term: 'पत्र (patra)', means: 'letter', say: 'put-ruh' },
      { term: 'ठंडा (ṭhaṇḍā)', means: 'cold', say: 'tun-daa' },
    ],
    homework: {
      deed: 'Write about your day with ten paired verbs, and say it aloud',
      how: 'Write ten Hindi sentences about today or yesterday, each with a pair: at least three with लेना, three with देना and three with जाना. Under each, note in English who the action is for. Then say all ten aloud. Finish by asking one real person in Hindi for a favor with a pair, for example “मुझे यह बता दीजिए.”',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hind301-4',
    title: 'Headlines, film posters, menus and Roman-letter messages',
    minutes: 14,
    goals: [
      'Read a Hindi headline and recover what it leaves out',
      'Pull the facts from a film poster and a menu',
      'Read and write Hindi typed in Roman letters, knowing spelling varies',
    ],
    steps: [
      {
        say: 'नमस्ते! Today it all comes together. Four kinds of real Hindi you will see within a day in Delhi: a headline, a poster, a menu and a message.',
        board: {
          title: 'HIND 301 · Real Hindi',
          lines: [
            'Headlines · short, with the verb dropped',
            'Film posters · name, tagline, credits, date',
            'Menus · dish, price, sweet or salty',
            'Messages · Hindi typed in Roman letters',
          ],
        },
      },
      {
        say: 'A headline is short. It drops है and हैं, it uses a comma for “and” or “because,” and it uses the future for what is about to happen.',
        board: {
          title: 'Headline habits',
          lines: [
            'शहर में भारी बारिश, स्कूल बंद',
            '   Heavy rain in the city; schools closed.',
            'कल से बदलेगा रेल का समय',
            '   Train timetable changes from tomorrow.',
            'आज खुलेगा नया पुल  ·  The new bridge opens today.',
          ],
        },
      },
      { say: 'Read the first headline again. “स्कूल बंद” has no verb. Your mind adds it: स्कूल बंद हैं, “the schools are closed.” Readers do that without noticing.' },
      { say: 'A colon or a dash after the first words stands for “that.” Headlines also stack nouns with का and की, so the news arrives in two or three hops.' },
      { phrase: { text: 'शहर में भारी बारिश, स्कूल बंद', say: 'śahar meṅ bhārī bāriś, skūl band · sha-hur meh(n) bhaa-ree baa-rish, skool bund', means: 'Heavy rain in the city, schools closed' } },
      { phrase: { text: 'कल से बदलेगा रेल का समय', say: 'kal se badlegā rel kā samay · kul say bud-leh-gaa rail kaa su-may', means: 'The train timetable changes from tomorrow' } },
      { speak: { text: 'आज खुलेगा नया पुल', say: 'āj khulegā nayā pul · aaj khu-leh-gaa nuh-yaa pool', means: 'The new bridge opens today' } },
      {
        check: {
          ask: 'A headline reads “टीम की शानदार जीत.” What is the news?',
          replies: ['The team won in great style', 'The team lost badly', 'The team is training'],
          right: 0,
          why: 'जीत is “win,” शानदार is “splendid,” and the verb है is dropped. A loss would be हार.',
        },
      },
      {
        say: 'Now posters. The title is biggest, and below it is a line of promise. At the bottom come the credits and the date.',
        board: {
          title: 'On a film poster',
          lines: [
            'निर्देशक — director  ·  कलाकार — cast',
            'संगीत — music  ·  कहानी — story',
            'सिर्फ़ सिनेमाघरों में — in cinemas only',
            'जल्द आ रही है — coming soon (a film is feminine)',
            'कल से — from tomorrow',
          ],
        },
      },
      {
        say: 'Dates are written with a number, then the month. Posters use 0–9 as in English, but some print the Devanagari digits. Learn both.',
        board: {
          title: 'Digits and months',
          lines: [
            '० १ २ ३ ४ ५ ६ ७ ८ ९  =  0 1 2 3 4 5 6 7 8 9',
            'जनवरी फ़रवरी मार्च अप्रैल मई जून',
            'जुलाई अगस्त सितंबर अक्टूबर नवंबर दिसंबर',
            '३ अक्टूबर से  =  from 3 October',
          ],
        },
      },
      { say: 'Poster titles mix the stocks too. Count them: a Sanskrit-based word, an English word and a Persian one often share one line.' },
      { phrase: { text: 'सिर्फ़ सिनेमाघरों में', say: 'sirf sinemāgharoṅ meṅ · sirf si-nay-maa-gha-roh(n) meh(n)', means: 'Only in cinemas' } },
      { phrase: { text: 'फ़िल्म जल्द आ रही है', say: 'film jald ā rahī hai · film jald aa ra-hee hai', means: 'The film is coming soon' } },
      {
        lab: {
          title: 'Reading Imran’s posters',
          at: 2,
          intro: 'Come to the poster wall. Imran has three hand-painted posters for imaginary films. Read each and tell me what it says.',
          steps: [
            { do: 'Read the first poster', see: 'Big red letters: “सावन की शाम.” Below: “एक प्रेम कहानी” (a love story). At the bottom: “३ अक्टूबर से, सिर्फ़ सिनेमाघरों में.”' },
            {
              do: 'Check the date',
              ask: 'When does “सावन की शाम” open?',
              replies: ['On 3 October', 'On 30 October', 'On 3 November'],
              right: 0,
              why: '३ is 3, and अक्टूबर is October. से means “from,” so it opens on 3 October.',
            },
            {
              do: 'Read the credits on the second poster',
              ask: 'It says: निर्देशक: मीरा जोशी · संगीत: अनिल देसाई. Who wrote the music?',
              replies: ['Meera Joshi', 'Anil Desai', 'Neither of them'],
              right: 1,
              why: 'संगीत is “music,” and the name after it is अनिल देसाई. The director, निर्देशक, is Meera Joshi.',
            },
            {
              do: 'Read the third poster: “जल्द आ रही है”',
              ask: 'Can you see this film tonight?',
              replies: ['Yes, it opens tonight', 'No, it is coming soon', 'No, it ended yesterday'],
              right: 1,
              why: 'जल्द is “soon.” आ रही है is “is coming,” and रही is feminine because फ़िल्म is feminine.',
            },
          ],
          record: 'Design a poster for your own week in Hindi: a title, a tagline and a date.',
          after: 'Read the poster: name on top, date below. If you can do that, you can find any film in India.',
        },
      },
      { say: 'You just read a whole film’s release plan from paint. Imran paints posters like these, and every line you read today he has lettered by hand.' },
      {
        say: 'Menus next. A dish has its name, then a price, often with ₹. Some words you will see everywhere: मीठी, नमकीन, शाकाहारी and आज का ख़ास.',
        board: {
          title: 'On a menu',
          lines: [
            'चाय · समोसा · जलेबी · छोले-भटूरे ₹80',
            'लस्सी — मीठी / नमकीन (sweet / salty)',
            'शाकाहारी — vegetarian',
            'आज का ख़ास — today’s special',
            'बिना चीनी — without sugar',
          ],
        },
      },
      { speak: { text: 'आज का ख़ास क्या है?', say: 'āj kā khās kyā hai? · aaj kaa khaas kyaa hai', means: 'What is today’s special?' } },
      {
        check: {
          ask: 'A menu lists “लस्सी — मीठी / नमकीन.” You don’t like sweet drinks. Which do you order?',
          replies: ['नमकीन', 'मीठी', 'शाकाहारी'],
          right: 0,
          why: 'नमकीन is “salty,” the other lassi. मीठी is sweet, and शाकाहारी means “vegetarian”: it is not a taste at all.',
        },
      },
      { say: 'Prices put ₹ before or after the number, and “₹६०” is “₹60.” Use HIND 103’s numbers: साठ, अस्सी, सौ. Ask क्या है? when a dish is a mystery.' },
      {
        say: 'Finally messages. People often type Hindi in Roman letters, spelled by ear, and the spelling varies: नहीं is nahi, nahin or nhi. Read by sound.',
        board: {
          title: 'Hindi in Roman letters',
          lines: [
            'Aaj shaam ko movie chalein?',
            'haan, kitne baje?',
            '7 baje. Main tickets book kar dunga.',
            'theek hai, main aa jaunga.',
            'nahi = nahin = nhi · hai = h · kar = kr · haan = hn',
          ],
        },
      },
      { say: 'Read the chat aloud. “Chalein” is “shall we go,” from HIND 202. “Kar dunga” is “I’ll do it for you,” and “aa jaunga” is “I’ll come over.”' },
      { phrase: { text: 'Aaj shaam ko movie chalein?', say: 'aaj śām ko movie chaleṅ · aaj shaam ko moo-vee cha-leh(n)', means: 'Shall we go to a movie this evening?' } },
      { speak: { text: 'Main aa jaunga', say: 'maiṅ ā jāūṅgā · mai(n) aa jaa-oo(n)-gaa', means: 'I’ll come over' } },
      {
        check: {
          ask: 'A friend texts: “Sorry yaar, bus late ho gayi.” What happened?',
          replies: ['The bus was late', 'The bus left early', 'The bus broke down yesterday'],
          right: 0,
          why: '“Late ho gayi” is “got late,” English late plus हो गई. गई is feminine because बस is feminine.',
        },
      },
      { listen: { text: 'फ़िल्म कल से सिनेमाघरों में', ask: 'What did you hear?', replies: ['The film opens in cinemas tomorrow', 'The film leaves cinemas tomorrow', 'The film will be on TV tomorrow'], right: 0, why: 'कल से is “from tomorrow,” and सिनेमाघरों में is “in cinemas.” A poster line with no verb, like a headline.' } },
      { translate: { ask: 'Write in Hindi or Roman letters: See you tomorrow.', accept: [...dv('कल मिलते हैं', 'कल मिलेंगे', 'कल मिलते हैं।', 'कल मिलेंगे।', 'कल मिलते', 'कल मिलना'), ...rom(KAL, 'milte|milenge', 'hain|hai|hein|h'), ...rom(KAL, 'milenge')], hint: 'kal mil…' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): What is today’s special?', accept: [...dv('आज का ख़ास क्या है', 'आज का खास क्या है', 'आज का ख़ास क्या है?'), ...rom('aaj|aj', 'ka|kaa', 'khas|khaas|khaass', 'kya|kyaa', HAI), ...rom('aaj|aj', 'ka|kaa', 'khas|khaas|khaass', 'kya|kyaa')], hint: 'aaj ka … kya hai?' } },
      { explain: { ask: 'In your own words: how is reading a headline different from reading a friend’s text in Roman letters?', look: ['short', 'verb', 'है', 'spelling', 'sound', 'Roman'], model: 'A headline is short and formal, and it drops है or the verb, so I add it back; the news comes first. A Roman-letter text is casual, spelled by ear, so one word has many spellings and I read it by sound.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Headlines are telegraphic: है is dropped, a comma stands for “and” or “because,” and the future is used for what is about to happen.',
      'A poster gives title, tagline, credits (निर्देशक, संगीत, कलाकार) and date: ३ अक्टूबर से, सिर्फ़ सिनेमाघरों में.',
      'Menus say dish, price and taste: मीठी / नमकीन, शाकाहारी, आज का ख़ास. Digits come in both 0–9 and ० से ९.',
      'Roman-letter Hindi is spelled by ear. Read it by sound, and expect nahi, nahin and nhi to be one word.',
    ],
    words: [
      { term: 'शीर्षक (śīrṣak)', means: 'headline, title', say: 'sheer-shuk' },
      { term: 'बारिश (bāriś)', means: 'rain', say: 'baa-rish' },
      { term: 'जीत (jīt)', means: 'win, victory', say: 'jeet' },
      { term: 'हार (hār)', means: 'defeat, loss', say: 'haar' },
      { term: 'निर्देशक (nirdeśak)', means: 'director', say: 'nir-day-shuk' },
      { term: 'कलाकार (kalākār)', means: 'artist, cast member', say: 'ka-laa-kaar' },
      { term: 'सिनेमाघर (sinemāghar)', means: 'cinema, movie theater', say: 'si-nay-maa-ghur' },
      { term: 'जल्द (jald)', means: 'soon', say: 'jald' },
      { term: 'शाकाहारी (śākāhārī)', means: 'vegetarian', say: 'shaa-kaa-haa-ree' },
      { term: 'नमकीन (namkīn)', means: 'salty', say: 'nuhm-keen' },
      { term: 'मीठा (mīṭhā)', means: 'sweet', say: 'mee-taa' },
      { term: 'ख़ास (khās)', means: 'special', say: 'khaas' },
    ],
    homework: {
      deed: 'Read one headline, one menu and one chat, then write your own',
      how: 'Find three real texts: a Hindi headline (a news site is fine), a Hindi restaurant menu or recipe page, and a Roman-letter Hindi message or song comment. Write the English for each. Then write a three-line Roman-letter chat in Hindi to an imaginary friend, making plans with “chalein?” and “aa jaunga.” Say the chat aloud once.',
      link: 'https://www.bbc.com/hindi',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hind301-5',
    title: 'Reading a news paragraph: sort, guess, check',
    minutes: 13,
    goals: [
      'Sort the words of a news paragraph into stocks and use the stock to guess a meaning',
      'Use the little words around an unknown word, like का, की and में, to see how it fits',
      'Check a guess in a dictionary and count how often you were right',
    ],
    steps: [
      {
        say: 'नमस्ते! In Unit 1 you learned the three stocks. Today we put them to work on a real paragraph, the way a reader on a train does.',
        board: {
          title: 'HIND 301 · Practice: a news paragraph',
          lines: [
            'Move 1 · Sort: which stock is each word?',
            'Move 2 · Guess: stock + neighbours = meaning',
            'Move 3 · Check: dictionary, then count',
            'Do all three on paper, with a pencil',
          ],
        },
      },
      {
        say: 'Here is a paragraph in the style of a city newspaper. Read it once straight through. Do not look anything up yet.',
        board: {
          title: 'A city paper, page 3',
          lines: [
            'शहर के मुख्य बाज़ार में आज सुबह भारी भीड़ रही।',
            'दुकानदारों का कहना है कि त्योहार के कारण',
            'ग्राहकों की संख्या बढ़ी है।',
            'पुलिस ने सड़क पर यातायात की व्यवस्था की।',
          ],
        },
      },
      { say: 'You probably caught the gist: a crowded market, a festival, shopkeepers, police. That is the first win. Now we work word by word.' },
      {
        say: 'Move 1, sort. मुख्य, कारण, संख्या and यातायात sound grand and formal: Sanskrit-based. बाज़ार, शहर, सुबह and दुकानदार are Persian-Arabic.',
        board: {
          title: 'The sort',
          lines: [
            'Sanskrit-based: मुख्य · कारण · संख्या · यातायात',
            'Persian-Arabic: बाज़ार · शहर · सुबह · दुकानदार',
            'English: पुलिस (no ऑ sign, so listen for “police”)',
            'Everyday core: भीड़ · भारी · बढ़ी · सड़क',
            'Sort what you can. Leave the rest for move 3.',
          ],
        },
      },
      { say: 'दुकानदार is long, but it is दुकान plus दार, a Persian ending that means “one who holds.” A long word is not always a Sanskrit word.' },
      { phrase: { text: 'बाज़ार में आज भारी भीड़ रही', say: 'bāzār meṅ āj bhārī bhīṛ rahī · baa-zaar meh(n) aaj bhaa-ree bheer ra-hee', means: 'There was a heavy crowd in the market today' } },
      { say: 'भीड़ रही is “the crowd stayed,” so “it was crowded.” News Hindi likes this shape for what happened on the day.' },
      {
        check: {
          ask: 'पुलिस has no ऑ sign in it. Which stock is it?',
          replies: ['Sanskrit-based', 'English', 'Persian-Arabic'],
          right: 1,
          why: 'It is “police,” spelled by ear. The ऑ sign is a clue, not a rule. When the look does not decide, say the word aloud.',
        },
      },
      {
        say: 'Move 2, guess. Say you do not know ख़रीदारी in “त्योहार पर ख़रीदारी बढ़ी.” It has the dot, so Persian-Arabic, and it ends like दुकानदार. So: buying.',
        board: {
          title: 'Guess from stock and shape',
          lines: [
            'ख़रीदारी — dot under ख: Persian-Arabic',
            'ends in ‑दारी, like दुकानदार',
            'त्योहार पर ख़रीदारी बढ़ी',
            '   Shopping went up at the festival.',
          ],
        },
      },
      { phrase: { text: 'त्योहार पर ख़रीदारी बढ़ी', say: 'tyohār par kharīdārī baṛhī · tyo-haar pur kha-ree-daa-ree bur-hee', means: 'Shopping went up at the festival' } },
      {
        say: 'The little words around a stranger help too. In ग्राहकों की संख्या, की joins two nouns: the customers’ number. So संख्या is something they have.',
        board: {
          title: 'The neighbours tell you',
          lines: [
            'ग्राहकों की संख्या — the customers’ number',
            'का / की / के join two nouns',
            'में = in · पर = on, at · से = from, by',
            'The small word shows how the stranger fits',
          ],
        },
      },
      { phrase: { text: 'ग्राहकों की संख्या बढ़ी है', say: 'grāhakoṅ kī saṅkhyā baṛhī hai · graa-ha-koh(n) kee sun-khyaa bur-hee hai', means: 'The number of customers has risen' } },
      { phrase: { text: 'दुकानदारों का कहना है', say: 'dukāndāroṅ kā kahnā hai · du-kaan-daa-roh(n) kaa keh-naa hai', means: 'The shopkeepers say' } },
      {
        check: {
          ask: 'You meet the new word जानकारी in “जानकारी दीजिए.” It is built on जानना, “to know.” Best guess?',
          replies: ['A kind of food', 'Information', 'A shop'],
          right: 1,
          why: 'जानना is “to know,” and the ending makes a noun: जानकारी is “information.” An everyday root often shows through a long word.',
        },
      },
      {
        say: 'Three slips to avoid. Thinking every long word is Sanskrit. Skipping a word that matters. And never checking a guess. Move 3 cures the third.',
        board: {
          title: 'Three common slips',
          lines: [
            'Long ≠ Sanskrit: दुकानदार, सरकार are Persian',
            'Skipping the one word the sentence hangs on',
            'Never checking: a wrong guess then sticks',
          ],
        },
      },
      { say: 'Move 3, check. Look the word up in an online dictionary such as Shabdkosh. Mark your guess right, half right or wrong, and count them.' },
      { say: 'Your score shows your progress. Early on you may be right half the time. It climbs, because you start to know the stocks by feel.' },
      { say: 'Come to the demonstration table. I have a fresh sentence from the same city page, and a tray for each stock. Sort it with me.' },
      {
        lab: {
          title: 'Sorting a sentence, word by word',
          at: 0,
          intro: 'Here is a new line from the city page: “सरकार ने बाज़ार में नई दुकानें खोलने की अनुमति दी है.” We sort it together.',
          steps: [
            {
              do: 'Pick up the word अनुमति',
              ask: 'It means “permission.” Which stock is it?',
              replies: ['Persian-Arabic', 'Sanskrit-based', 'English'],
              right: 1,
              why: 'अनुमति is long and formal, built from Sanskrit parts. Notices and laws love it.',
            },
            {
              do: 'Pick up the word सरकार',
              ask: 'It sounds formal. Which stock does a dictionary give it?',
              replies: ['Sanskrit-based', 'Persian-Arabic', 'English'],
              right: 1,
              why: 'सरकार, “government,” is Persian. It sounds formal, so your ear can be fooled. This is why move 3 matters.',
            },
            {
              do: 'Guess खोलने',
              ask: 'खोलने की अनुमति: you know खोलना. What is the permission for?',
              replies: ['To open new shops', 'To close old shops', 'To sell flour'],
              right: 0,
              why: 'खोलना is “to open,” and नई दुकानें is “new shops.” The permission is to open new shops.',
            },
            { do: 'Read the whole line aloud', see: 'The government has given permission to open new shops in the market. Two Persian words, one Sanskrit-based, the rest core words.' },
          ],
          record: 'On a card, write the three moves in your own words.',
          after: 'Sort, guess, check. A reader who does these three things is never stuck for long.',
        },
      },
      {
        solve: {
          title: 'Count the Persian-Arabic words',
          prompt: 'Read: “शहर के बाज़ार में नई किताब की दुकान खुली है.” How many words in it come from Persian-Arabic? Count each word once.',
          answer: 4,
          unit: 'words',
          hints: [
            'Leave out the small everyday words: के, में, नई, की, खुली, है.',
            'Check each big word, शहर, बाज़ार, किताब and दुकान, in a dictionary. Does it mark each as Persian-Arabic, or does one look Sanskrit?',
          ],
          solution: 'शहर (city), बाज़ार (market), किताब (book) and दुकान (shop) are all Persian-Arabic. The rest are small core words, so the answer is 4.',
          after: 'Four of them, and nobody notices. Persian-Arabic words are woven into everyday Hindi.',
        },
      },
      { listen: { text: 'बाज़ार में आज बहुत भीड़ है', ask: 'What did you hear?', replies: ['The market is very crowded today', 'The market is closed today', 'The shop opens today'], right: 0, why: 'बाज़ार में is “in the market,” आज is “today,” and बहुत भीड़ है is “there is a big crowd.”' } },
      { speak: { text: 'ग्राहकों की संख्या बढ़ी है', say: 'grāhakoṅ kī saṅkhyā baṛhī hai · graa-ha-koh(n) kee sun-khyaa bur-hee hai', means: 'The number of customers has risen' } },
      { speak: { text: 'त्योहार पर ख़रीदारी बढ़ी', say: 'tyohār par kharīdārī baṛhī · tyo-haar pur kha-ree-daa-ree bur-hee', means: 'Shopping went up at the festival' } },
      { speak: { text: 'दुकानदारों का कहना है', say: 'dukāndāroṅ kā kahnā hai · du-kaan-daa-roh(n) kaa keh-naa hai', means: 'The shopkeepers say' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): There is a big crowd in the market today.', accept: [...dv('आज बाज़ार में बहुत भीड़ है', 'आज बाज़ार में भारी भीड़ है', 'बाज़ार में आज बहुत भीड़ है', 'बाज़ार में आज भारी भीड़ है', 'आज बाजार में बहुत भीड़ है'), ...rom('aaj|aj', 'bazar|bazaar', 'mein|me|men', 'bahut|bhari|bhaari', 'bheed|bhid|bhir|bheer', HAI), ...rom('bazar|bazaar', 'mein|me|men', 'aaj|aj', 'bahut|bhari|bhaari', 'bheed|bhid|bhir|bheer', HAI)], hint: 'aaj bazar mein … bheed hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The main market is closed today.', accept: [...dv('आज मुख्य बाज़ार बंद है', 'मुख्य बाज़ार आज बंद है', 'आज मुख्य बाजार बंद है', 'मुख्य बाजार आज बंद है'), ...rom('aaj|aj', 'mukhya|mukhy|mukhiya', 'bazar|bazaar', 'band|bandh', HAI), ...rom('mukhya|mukhy|mukhiya', 'bazar|bazaar', 'aaj|aj', 'band|bandh', HAI)], hint: 'aaj mukhya … band hai' } },
      { note: { prompt: 'Write your three moves in your own words, and one word you guessed from its stock before you checked it.', example: 'Sort by stock, guess from stock and neighbours, check in a dictionary. I guessed ख़रीदारी was buying because of the dot and the ‑दारी ending.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Reading a paragraph has three moves: sort the words by stock, guess from the stock and the little words around, then check in a dictionary and count.',
      'Long does not mean Sanskrit: दुकानदार and सरकार are Persian. पुलिस is English with no ऑ sign. Say a doubtful word aloud.',
      'का, की, के, में, पर and से show how a stranger word fits: ग्राहकों की संख्या is the customers’ number.',
      'A guess that is never checked just becomes a wrong word you remember. Count right, half right and wrong to see yourself improve.',
    ],
    words: [
      { term: 'मुख्य (mukhya)', means: 'main, chief', say: 'mookh-yuh' },
      { term: 'कारण (kāraṇ)', means: 'reason, cause', say: 'kaa-run' },
      { term: 'संख्या (saṅkhyā)', means: 'number, count', say: 'sun-khyaa' },
      { term: 'यातायात (yātāyāt)', means: 'traffic', say: 'yaa-taa-yaat' },
      { term: 'शहर (śahar)', means: 'city', say: 'sha-hur' },
      { term: 'बाज़ार (bāzār)', means: 'market', say: 'baa-zaar' },
      { term: 'दुकानदार (dukāndār)', means: 'shopkeeper', say: 'du-kaan-daar' },
      { term: 'ग्राहक (grāhak)', means: 'customer', say: 'graa-huk' },
      { term: 'भीड़ (bhīṛ)', means: 'crowd', say: 'bheer' },
      { term: 'ख़रीदारी (kharīdārī)', means: 'shopping, buying', say: 'kha-ree-daa-ree' },
      { term: 'अनुमति (anumati)', means: 'permission', say: 'uh-nu-mu-ti' },
      { term: 'जानकारी (jānkārī)', means: 'information', say: 'jaan-kaa-ree' },
    ],
    homework: {
      deed: 'Sort and guess the words of one real Hindi news paragraph',
      how: '1. Open a Hindi news page such as BBC Hindi and copy one short paragraph (three or four sentences) into a document. 2. Read it once straight through and write one English sentence of the gist. 3. Sort every word you can into Sanskrit-based, Persian-Arabic, English and core, using a different colour for each. 4. Pick five words you do not know and guess each from its stock and its neighbours. 5. Check the five in an online dictionary and mark each guess right, half right or wrong. Keep the page: it is your first reading record.',
      link: 'https://www.bbc.com/hindi',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hind301-6',
    title: 'Taking a long sentence apart: the जो-half and the वह-half',
    minutes: 14,
    goals: [
      'Take a long जो … वह … sentence apart in five steps and read it in English order',
      'Use the bent forms जिस, जिन, जिसके and जिन्होंने before a noun and a postposition',
      'Catch the usual slips: the wrong जो form, the wrong agreement, a hidden partner',
    ],
    steps: [
      {
        say: 'नमस्ते! In Unit 1 you met the जो … वह … hinge. Today you take real long sentences apart, the way a reader does with a pencil.',
        board: {
          title: 'HIND 301 · Practice: long sentences',
          lines: [
            '1  Find the hinge: जो, जिस, जिन, जहाँ, जब …',
            '2  Find the comma between the two halves',
            '3  Find the verb in each half',
            '4  Find the partner: वह, उसे, उन्हें, वहाँ …',
            '5  Say it in English order',
          ],
        },
      },
      {
        say: 'Worked case. Read it aloud, finger on the comma. Then we take it apart in five steps.',
        board: {
          title: 'A shop sign, taken apart',
          lines: [
            'जिस दुकान का नाम बोर्ड पर लिखा है, | वह कल बंद रहेगी।',
            'Hinge: जिस · Partner: वह',
            'Verbs: लिखा है (with नाम) · रहेगी (with दुकान)',
            'English: The shop whose name is on the board',
            '   will be closed tomorrow.',
          ],
        },
      },
      { say: 'Step one is the hinge: underline जिस. Step two is the comma. Everything before it is the background, and everything after is the point.' },
      { say: 'When जो comes before a noun with a postposition, it bends: जिस before one thing, जिन before several. जिस दुकान का, जिन लोगों ने. The noun bends too.' },
      { phrase: { text: 'जिस दुकान का बोर्ड नीला है, वह बंद है', say: 'jis dukān kā borḍ nīlā hai, vah band hai · jis du-kaan kaa bord nee-laa hai, vuh bund hai', means: 'The shop whose board is blue is closed' } },
      {
        say: 'Hindi puts the जो-half first. English puts it after the person. Reordering is step five, and it is how you check you understood.',
        board: {
          title: 'Hindi order, English order',
          lines: [
            'Hindi: जो आदमी कल आया, वह मेरा चाचा है',
            '   Who man yesterday came, that my uncle is.',
            'English: The man who came yesterday is my uncle.',
            'If the English reads smoothly, you have it',
          ],
        },
      },
      { say: 'Notice the two verbs. नीला hai agrees with बोर्ड, and the second half has its own verb. Each half is a small sentence with its own subject.' },
      {
        check: {
          ask: 'Which word is the partner here: जिन लोगों ने फ़ॉर्म भरा है, ___ कल फ़ोन आएगा?',
          replies: ['उन्हें', 'उसे', 'वह'],
          right: 0,
          why: 'Several people, so plural. आना here takes “to them”: उन्हें फ़ोन आएगा, “they will get a call.”',
        },
      },
      { phrase: { text: 'जिन्होंने फ़ॉर्म भरा है, उन्हें फ़ोन आएगा', say: 'jinhoṅne fārm bharā hai, unheṅ fon āegā · jin-hoh(n)-nay form bhu-raa hai, un-heh(n) fon aa-eh-gaa', means: 'Those who filled in the form will get a call' } },
      { say: 'If the जो-half is about several people, the partner is plural too: वे or उन्हें, and its verb is plural. Check the partner against the people.' },
      { say: 'The place hinge works the same way. जहाँ भीड़ ज़्यादा होती है, वहाँ पुलिस भी ज़्यादा होती है. Where the crowd is bigger, the police are too.' },
      { phrase: { text: 'जो जल्दी आएगा, वह आगे बैठेगा', say: 'jo jaldī āegā, vah āge baiṭhegā · jo jul-dee aa-eh-gaa, vuh aa-gay bai-theh-gaa', means: 'Whoever comes early will sit in front' } },
      { phrase: { text: 'जहाँ भीड़ ज़्यादा, वहाँ पुलिस ज़्यादा', say: 'jahāṅ bhīṛ zyādā, vahāṅ pulis zyādā · ja-haa(n) bheer zyaa-daa, va-haa(n) pu-lis zyaa-daa', means: 'Where the crowd is bigger, the police are too' } },
      {
        say: 'Three slips readers make: a wrong जो form, like जो दुकान का; a verb that agrees with the wrong noun; and a hidden partner, as in proverbs.',
        board: {
          title: 'Three common slips',
          lines: [
            'जो दुकान का ✗ → जिस दुकान का ✓',
            'Check each verb against ITS OWN noun',
            'Partner hidden: जो करेगा, सो भरेगा',
            '   Who does it will bear it. (सो is the partner)',
          ],
        },
      },
      {
        check: {
          ask: 'Which is correct: “The girl whose bag is red is my sister”?',
          replies: ['जो लड़की का बैग लाल है, वह मेरी बहन है', 'जिस लड़की का बैग लाल है, वह मेरी बहन है', 'जिस लड़की का बैग लाल है, वे मेरी बहन है'],
          right: 1,
          why: 'Before का, जो bends to जिस. One girl, so the partner is the singular वह. The first has the wrong form and the third a plural partner.',
        },
      },
      { say: 'Notice the order Aunty chose. The जो-half comes first so you know who she means, and only then does she say what is true of them.' },
      { say: 'Now we go to the swing. Sarla Aunty speaks in जो-sentences all day. Listen for her hinge each time, then answer.' },
      {
        lab: {
          title: 'Untangling Aunty’s long sentences',
          at: 1,
          intro: 'Come to the swing. Sarla Aunty has three things to say, and each one is a जो-sentence.',
          steps: [
            {
              do: 'Aunty: “जिस बच्चे ने सारे लड्डू खाए हैं, वह सो रहा है.”',
              ask: 'Who is asleep?',
              replies: ['The child who ate all the laddus', 'The aunt', 'The one who made them'],
              right: 0,
              why: 'जिस बच्चे ने … खाए हैं is “the child who has eaten all the laddus,” and वह सो रहा है is “he is sleeping.”',
            },
            {
              do: 'Aunty: “जिन मेहमानों को चाय चाहिए, वे यहाँ बैठ जाएँ.”',
              ask: 'What should the guests who want tea do?',
              replies: ['Leave', 'Sit down here', 'Make the tea'],
              right: 1,
              why: 'जिन मेहमानों को चाय चाहिए is “guests who want tea.” वे यहाँ बैठ जाएँ is “let them sit down here,” with a pair from Unit 1.',
            },
            {
              do: 'Aunty: “जहाँ मिठाई होती है, वहाँ चींटियाँ भी आती हैं.”',
              ask: 'What comes where there are sweets?',
              replies: ['Aunty’s guests', 'Ants', 'The rain'],
              right: 1,
              why: 'जहाँ … वहाँ is “where … there.” चींटियाँ, “ants,” come where there are sweets.',
            },
            {
              do: 'Go back to her first sentence',
              ask: 'What is the verb of the जो-half?',
              replies: ['खाए हैं', 'सो रहा है', 'बच्चे ने'],
              right: 0,
              why: 'The जो-half ends at its comma, with its verb खाए हैं. The वह-half has its own verb, सो रहा है.',
            },
          ],
          record: 'Write one जो-sentence about someone in your own family.',
          after: 'Aunty never loses her hinge. Neither will you, if you find the comma first.',
        },
      },
      { say: 'Notices are exact. Small words like ज़्यादा, कम, तक and से decide who a sentence covers. Read them as slowly as you read the hinge.' },
      {
        solve: {
          title: 'Who must fill in the form?',
          prompt: 'A notice says: “जिन्होंने तीन से ज़्यादा दिन छुट्टी ली है, उन्हें फ़ॉर्म भरना है.” Four people took 2, 3, 4 and 5 days of leave. How many of them must fill in the form?',
          answer: 2,
          unit: 'people',
          hints: [
            'तीन से ज़्यादा is “more than three.” Three itself does not count.',
            'Which of 2, 3, 4 and 5 are more than 3?',
          ],
          solution: 'जिन्होंने तीन से ज़्यादा दिन छुट्टी ली है: those who took more than three days. That is the 4-day and the 5-day person, so 2.',
          after: 'A notice is an exact thing. One word, ज़्यादा, decided who is in.',
        },
      },
      {
        solve: {
          title: 'Who needs more tickets?',
          prompt: 'A sign says: “जिसके पास तीन से कम टिकट हैं, उसे और टिकट लेने होंगे.” Five people hold 0, 1, 2, 3 and 4 tickets. How many need to take more tickets?',
          answer: 3,
          unit: 'people',
          hints: [
            'कम is “less.” तीन से कम is “fewer than three.”',
            'Which of 0, 1, 2, 3 and 4 are fewer than 3?',
          ],
          solution: 'तीन से कम टिकट means fewer than three tickets. The people with 0, 1 and 2 tickets qualify, so 3.',
        },
      },
      { listen: { text: 'जो जल्दी आएगा, वह आगे बैठेगा', ask: 'Who will sit in front?', replies: ['The one who comes early', 'The one who comes late', 'Nobody'], right: 0, why: 'जो जल्दी आएगा is “whoever comes early,” and वह आगे बैठेगा is “that one will sit in front.”' } },
      { speak: { text: 'जिस दुकान का बोर्ड नीला है, वह बंद है', say: 'jis dukān kā borḍ nīlā hai, vah band hai · jis du-kaan kaa bord nee-laa hai, vuh bund hai', means: 'The shop whose board is blue is closed' } },
      { speak: { text: 'जिन्होंने फ़ॉर्म भरा है, उन्हें फ़ोन आएगा', say: 'jinhoṅne fārm bharā hai, unheṅ fon āegā · jin-hoh(n)-nay form bhu-raa hai, un-heh(n) fon aa-eh-gaa', means: 'Those who filled in the form will get a call' } },
      { speak: { text: 'जहाँ भीड़ ज़्यादा, वहाँ पुलिस ज़्यादा', say: 'jahāṅ bhīṛ zyādā, vahāṅ pulis zyādā · ja-haa(n) bheer zyaa-daa, va-haa(n) pu-lis zyaa-daa', means: 'Where the crowd is bigger, the police are too' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The boy who is sitting there is my brother.', accept: [...dv('जो लड़का वहाँ बैठा है, वह मेरा भाई है', 'जो लड़का वहाँ बैठा है वह मेरा भाई है', 'जो लड़का वहां बैठा है, वह मेरा भाई है'), ...rom('jo', 'ladka|larka|ladkaa', 'vahan|wahan|vahaan|wahaan', 'baitha|baithaa', HAI, 'vah|vo|woh|wo', 'mera|meraa', 'bhai|bhaai', HAI)], hint: 'jo ladka vahan baitha hai, … mera bhai hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): When the rain comes, then the peacock dances.', accept: [...dv('जब बारिश आती है, तब मोर नाचता है', 'जब बारिश आती है तब मोर नाचता है', 'जब बारिश आएगी, तब मोर नाचेगा', 'जब बारिश आएगी तब मोर नाचेगा'), ...rom('jab', 'barish|baarish', 'aati|aatee', HAI, 'tab', 'mor|mour', 'nachta|naachta|nachtaa', HAI), ...rom('jab', 'barish|baarish', 'aayegi|ayegi|aaegi', 'tab', 'mor|mour', 'nachega|naachega|nachegaa')], hint: 'jab barish aati hai, tab …' } },
      { note: { prompt: 'Take one long sentence from a notice or a page you read. Mark the hinge, the comma, the two verbs and the partner, then write it in English order.', example: 'जिन लोगों ने फ़ॉर्म भरा है | उन्हें फ़ोन आएगा: hinge जिन, verbs भरा है and आएगा, partner उन्हें. The people who filled in the form will get a call.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Take a long sentence apart in five steps: hinge, comma, the verb of each half, the partner, then say it in English order.',
      'Before a noun and a postposition, जो bends: जिस दुकान का, जिन लोगों ने. The partner matches: वह for one, वे or उन्हें for several.',
      'Each half has its own verb and agrees with its own noun. In proverbs the partner can hide: जो करेगा, सो भरेगा.',
      'Small words like ज़्यादा and कम decide who a notice covers, so read them as carefully as the hinge.',
    ],
    words: [
      { term: 'जिस (jis)', means: 'which, whose (bent form of जो, one)', say: 'jis' },
      { term: 'जिन (jin)', means: 'which (bent form of जो, several)', say: 'jin' },
      { term: 'जहाँ (jahāṅ)', means: 'where', say: 'ja-haa(n)' },
      { term: 'वहाँ (vahāṅ)', means: 'there', say: 'va-haa(n)' },
      { term: 'जब (jab)', means: 'when', say: 'jub' },
      { term: 'तब (tab)', means: 'then', say: 'tub' },
      { term: 'मेहमान (mehmān)', means: 'guest', say: 'meh-maan' },
      { term: 'चींटी (chīṅṭī)', means: 'ant', say: 'cheen-tee' },
      { term: 'छुट्टी (chhuṭṭī)', means: 'holiday, leave', say: 'chhut-tee' },
      { term: 'ज़्यादा (zyādā)', means: 'more', say: 'zyaa-daa' },
      { term: 'कम (kam)', means: 'less, fewer', say: 'kum' },
      { term: 'बोर्ड (borḍ)', means: 'board, sign', say: 'bord' },
    ],
    homework: {
      deed: 'Take five long sentences from real Hindi apart in five steps',
      how: '1. Find five sentences with जो, जिस, जिन, जहाँ or जब in them: on a Hindi news page, in a Hindi Wikipedia article, or in a proverb list. 2. Copy each into a document, one under the other. 3. For each, mark the hinge, the comma, the verb of each half and the partner, with a pen or highlighter on a printout. 4. Write each in English order. 5. Say each aloud once. If one defeats you, mark it and bring it to a Hindi speaker or to Professor Awasthi’s class.',
      link: 'https://hi.wikipedia.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hind301-7',
    title: 'Choosing the shade: लेना, देना or जाना, harder cases',
    minutes: 14,
    goals: [
      'Choose between लेना, देना and जाना by asking who the action is for',
      'Make the helper agree with the thing: ली, लिया, लीं, लिए and दी, दिया, दीं, दिए',
      'Spot the errors people really make: ने with जाना, and the wrong gender',
    ],
    steps: [
      {
        say: 'नमस्ते! In Unit 1 you built pairs. Today you choose between them and make them agree, which is where real mistakes happen.',
        board: {
          title: 'HIND 301 · Practice: paired verbs',
          lines: [
            '1  Who is this for: me, you, or nobody?',
            '2  लेना · देना · जाना',
            '3  जाना never takes ने',
            '4  Agree with the thing: ली / लिया / लीं / लिए',
          ],
        },
      },
      { say: 'Question one decides the helper. For myself, लेना. For another person, देना. A change or an arrival that simply happens, जाना.' },
      {
        say: 'Question two is agreement. With ने, the helper agrees with the thing, not with the person. Here are all four forms.',
        board: {
          title: 'The helper agrees with the thing',
          lines: [
            'मैंने चाय पी ली — चाय is feminine, one',
            'मैंने खाना खा लिया — खाना is masculine, one',
            'मैंने दो रोटियाँ खा लीं — feminine, several',
            'मैंने दोनों पत्र भेज दिए — masculine, several',
            'ली · लिया · लीं · लिए — and दी · दिया · दीं · दिए',
          ],
        },
      },
      { phrase: { text: 'मैंने दो रोटियाँ खा लीं', say: 'maiṅne do roṭiyāṅ khā līṅ · mai(n)-nay do ro-ti-yaa(n) khaa lee(n)', means: 'I ate up two rotis' } },
      { phrase: { text: 'उसने दोनों पत्र भेज दिए', say: 'usne donoṅ patra bhej die · us-nay do-noh(n) put-ruh bhayj di-yeh', means: 'He sent off both letters' } },
      { say: 'Say them slowly, and hear the ending change with the thing. Feminine plural has the nasal ending, लीं and दीं. Masculine plural has the ए ending.' },
      { say: 'A native ear hears the shade at once. A learner who drops the helper can sound flat, and a bare बता or रख is a sharp command.' },
      {
        say: 'More pairs, one clear idea each. Learn them as chunks. रख देना and छोड़ देना take ने, as their first verb needs an object. The rest do not.',
        board: {
          title: 'More pairs, one idea each',
          lines: [
            'पहुँच जाना — to arrive, reach',
            'लौट आना — to come back, return',
            'रख देना — to put down, lay down',
            'छोड़ देना — to give up, leave behind',
            'निकल जाना — to leave, slip away',
          ],
        },
      },
      { phrase: { text: 'वह घर पहुँच गया', say: 'vah ghar pahuñch gayā · vuh ghur pa-hunch ga-yaa', means: 'He reached home' } },
      { phrase: { text: 'मैंने पुरानी आदत छोड़ दी', say: 'maiṅne purānī ādat chhoṛ dī · mai(n)-nay pu-raa-nee aa-dut chor dee', means: 'I gave up the old habit' } },
      { say: 'In the perfect tense with है or हैं the nasal moves: मैंने रोटियाँ खा ली हैं. The ली stays singular-looking and हैं carries the plural.' },
      { say: 'आदत is feminine, so it is दी, not दिया. If you hesitate over a helper, name the thing and ask: masculine or feminine, one or several?' },
      {
        say: 'Pairs also soften a command. बैठिए is plain. बैठ जाइए is warmer, “do sit down.” बताइए asks, and बता दीजिए asks for a favor.',
        board: {
          title: 'Three slips to avoid',
          lines: [
            'ने with जाना ✗: मैंने सो गया → मैं सो गया',
            'Wrong gender: चाय पी लिया ✗ → पी ली ✓',
            'A pair where one verb is enough: not every verb needs a helper',
          ],
        },
      },
      {
        check: {
          ask: 'Which fits: “मैंने सारी चिट्ठियाँ भेज ___.”?',
          replies: ['दिया', 'दीं', 'दी'],
          right: 1,
          why: 'चिट्ठियाँ is feminine and plural, so दीं. दी is feminine singular, and दिया is masculine.',
        },
      },
      {
        check: {
          ask: 'Which sentence is wrong?',
          replies: ['मैं घर पहुँच गया', 'मैंने घर पहुँच गया', 'उसने चाय पी ली'],
          right: 1,
          why: 'पहुँचना goes with जाना, and a जाना pair never takes ने. It is मैं घर पहुँच गया.',
        },
      },
      {
        check: {
          ask: 'You want to say “Please sit down” to a guest, warmly. Which is best?',
          replies: ['बैठ जाइए', 'बैठ गए', 'बैठ दीजिए'],
          right: 0,
          why: 'Sitting down is a change that happens to the guest, so जाना: बैठ जाइए. बैठ गए says “they sat down,” and बैठ दीजिए is not used.',
        },
      },
      { speak: { text: 'मैंने पुरानी आदत छोड़ दी', say: 'maiṅne purānī ādat chhoṛ dī · mai(n)-nay pu-raa-nee aa-dut chor dee', means: 'I gave up the old habit' } },
      { speak: { text: 'मैंने दो रोटियाँ खा लीं', say: 'maiṅne do roṭiyāṅ khā līṅ · mai(n)-nay do ro-ti-yaa(n) khaa lee(n)', means: 'I ate up two rotis' } },
      { speak: { text: 'वह घर पहुँच गया', say: 'vah ghar pahuñch gayā · vuh ghur pa-hunch ga-yaa', means: 'He reached home' } },
      { say: 'A habit that works: say the thing’s gender aloud before the helper. “चाय, feminine: ली.” “खाना, masculine: लिया.” Two seconds, and the error is gone.' },
      { say: 'Come to the demonstration table. I have a tray of word cards, each with a gap where a helper belongs. Fill each one.' },
      {
        lab: {
          title: 'Filling the helper trays',
          at: 0,
          intro: 'Each card on this table has a sentence with a gap for the helper. Choose the form that fits.',
          steps: [
            {
              do: 'Pick up the first card: “चाय ठंडी हो ___”',
              ask: 'Which helper fits?',
              replies: ['गई', 'ली', 'दी'],
              right: 0,
              why: 'The tea turns cold by itself: a change that happens. So जाना, and गई agrees with चाय.',
            },
            {
              do: 'Pick up the second: “उसने चिट्ठी डिब्बे में डाल ___”',
              ask: 'Which helper fits?',
              replies: ['दी', 'ली', 'गई'],
              right: 0,
              why: 'डाल देना is “to put in,” and चिट्ठी is feminine, so दी. जाना would never take ने.',
            },
            {
              do: 'Pick up the third: “मैंने तीनों केले खा ___”',
              ask: 'Which helper fits?',
              replies: ['लिए', 'लीं', 'लिया'],
              right: 0,
              why: 'केले is masculine and plural, so लिए. लीं would be for feminine plural things.',
            },
            {
              do: 'Pick up the fourth: “वह दफ़्तर से निकल ___”',
              ask: 'Which helper fits?',
              replies: ['गया', 'लिया', 'दिया'],
              right: 0,
              why: 'Leaving is a change that happens to him, so जाना. With निकलना there is no ने, and the helper agrees with him.',
            },
          ],
          record: 'Write three sentences about yesterday, one with लेना, one with देना and one with जाना.',
          after: 'Ask who it is for, then name the thing. Those two questions fill almost every gap.',
        },
      },
      { say: 'Notice that every card had one best answer, and you found it with the same two questions. That is how you proofread your own Hindi.' },
      {
        solve: {
          title: 'Which take लिया?',
          prompt: 'Fill the helper in each: (1) मैंने चाय पी ___ (2) मैंने खाना खा ___ (3) मैंने किताब पढ़ ___ (4) मैंने पत्र लिख ___ (5) मैंने दूध पी ___. How many of the five take लिया, not ली?',
          answer: 3,
          unit: 'sentences',
          hints: [
            'लिया goes with masculine things, ली with feminine ones.',
            'चाय is feminine, खाना is masculine, किताब is feminine, पत्र is masculine, दूध is masculine.',
          ],
          solution: 'खाना, पत्र and दूध are masculine: खा लिया, लिख लिया, पी लिया. चाय and किताब are feminine: पी ली, पढ़ ली. So 3 take लिया.',
          after: 'Three and two. The helper never looks at you, only at the thing.',
        },
      },
      { listen: { text: 'उसने चिट्ठी पढ़ ली', ask: 'What happened?', replies: ['He read the letter through', 'He gave the letter away', 'He lost the letter'], right: 0, why: 'पढ़ लेना is “to read it through” for himself, and ली agrees with चिट्ठी.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I have written the address for you.', accept: [...dv('मैंने आपके लिए पता लिख दिया है', 'मैंने आपके लिए पता लिख दिया', 'मैंने आपको पता लिख दिया है', 'मैंने तुम्हारे लिए पता लिख दिया है', 'मैंने पता लिख दिया है'), ...rom('maine|mainay', 'aapke|apke|aapko|tumhare', 'liye|lie', 'pata|pataa', 'likh', 'diya|dia', HAI), ...rom('maine|mainay', 'pata|pataa', 'likh', 'diya|dia', HAI)], hint: 'maine aapke liye pata likh …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): She has reached home.', accept: [...dv('वह घर पहुँच गई है', 'वह घर पहुँच गई', 'वह घर पहुंच गई है', 'वह घर पहुंच गई'), ...rom('vah|vo|woh|wo', 'ghar', 'pahunch|pahuch|pahunch', 'gayi|gai|gayee', HAI), ...rom('vah|vo|woh|wo', 'ghar', 'pahunch|pahuch', 'gayi|gai|gayee')], hint: 'vah ghar pahunch …' } },
      { explain: { ask: 'In your own words: why do we say मैंने खा लिया, but not मैंने पहुँच गया?', look: ['ने', 'जाना', 'object', 'change', 'agrees'], model: 'खाना needs an object, so the ने rule applies and the helper agrees with the thing. पहुँचना is a change that happens to me, so it takes जाना, and a जाना pair never takes ने: मैं पहुँच गया.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Choose the helper by asking who it is for: लेना for yourself, देना for another, जाना for a change that happens.',
      'With ने the helper agrees with the thing, not the person: पी ली (चाय), खा लिया (खाना), खा लीं (रोटियाँ), भेज दिए (पत्र).',
      'A जाना pair never takes ने: मैं घर पहुँच गया. Check for this slip first when you proofread.',
      'Pairs warm a request: बैठ जाइए and बता दीजिए sound kinder than बैठिए and बताइए.',
    ],
    words: [
      { term: 'पहुँच जाना (pahuñch jānā)', means: 'to arrive, reach', say: 'pa-hunch jaa-naa' },
      { term: 'लौट आना (lauṭ ānā)', means: 'to come back', say: 'lawt aa-naa' },
      { term: 'रख देना (rakh denā)', means: 'to put down', say: 'rukh day-naa' },
      { term: 'छोड़ देना (chhoṛ denā)', means: 'to give up, leave', say: 'chor day-naa' },
      { term: 'निकल जाना (nikal jānā)', means: 'to leave, go out', say: 'ni-kul jaa-naa' },
      { term: 'डाल देना (ḍāl denā)', means: 'to put in', say: 'daal day-naa' },
      { term: 'आदत (ādat)', means: 'habit', say: 'aa-dut' },
      { term: 'चिट्ठी (chiṭṭhī)', means: 'letter', say: 'chit-tee' },
      { term: 'रोटी (roṭī)', means: 'roti, bread', say: 'ro-tee' },
      { term: 'दफ़्तर (daftar)', means: 'office', say: 'duf-tur' },
      { term: 'पता (patā)', means: 'address', say: 'pu-taa' },
      { term: 'केला (kelā)', means: 'banana', say: 'kay-laa' },
    ],
    homework: {
      deed: 'Write 12 sentences with लेना, देना and जाना pairs and check each',
      how: '1. Write 12 Hindi sentences about your last two days: four with a लेना pair, four with देना and four with जाना. 2. Under each, write the thing and its gender (masculine or feminine, one or several). 3. Underline the helper and check it agrees: ली / लिया / लीं / लिए, and दी / दिया / दीं / दिए. 4. Make sure no जाना sentence has ने. 5. Look up two unsure verbs in an online dictionary. 6. Read all 12 aloud. Keep the page as proof you can choose and agree.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hind301-8',
    title: 'Typing Hindi: Roman letters, Devanagari keyboards, checking',
    minutes: 13,
    goals: [
      'Type Hindi in Roman letters with one clear system, and read other people’s spellings',
      'Type Devanagari on a phone or computer keyboard that works by sound',
      'Catch the double meanings and spelling slips that change a message: kal, main / mein, कि / की',
    ],
    steps: [
      {
        say: 'नमस्ते! You will not only read Hindi. You will type it: a chat, a search, a file label. Today we practice writing it down so it says what you mean.',
        board: {
          title: 'HIND 301 · Practice: writing it down',
          lines: [
            '1  Roman letters: one clear system, every time',
            '2  Devanagari: a keyboard that works by sound',
            '3  Check: read it back aloud',
            '4  Mind double meanings: kal, main, mein',
          ],
        },
      },
      {
        say: 'First, Roman letters. There is no official system for chat, but a clear one makes your Hindi easy to read. Use the same spelling for the same sound.',
        board: {
          title: 'A clear Roman system',
          lines: [
            'aa = आ · ee = ई · oo = ऊ',
            'ai = ऐ · au = औ',
            'n for the nasal hum: hain, mein, kahan',
            'sh = श · chh = छ · kh gh bh dh th = the breathy ख घ भ ध थ',
            'Same word, same spelling, every time',
          ],
        },
      },
      { phrase: { text: 'Aap kaise hain?', say: 'āp kaise haiṅ? · aap kai-seh hai(n)', means: 'How are you?' } },
      { say: 'Chat has its own shorthand too: nhi for नहीं, h for hai, plz and ok mixed in. Read it by sound, but write clearly when it matters.' },
      {
        say: 'Roman letters hide double meanings. “Kal” is yesterday and tomorrow. “Main” can be मैं, “I,” and “mein” में, “in.” People mix them. The line decides.',
        board: {
          title: 'Words that look the same',
          lines: [
            'kal — कल: yesterday or tomorrow',
            'main — मैं (I) · mein — में (in)',
            'sona — सोना: to sleep, or gold',
            'aam — आम: mango, or ordinary',
            'The verb in the line tells you which',
          ],
        },
      },
      { phrase: { text: 'Kal main Delhi mein tha', say: 'kal maiṅ dillī meṅ thā · kul mai(n) dil-lee meh(n) taa', means: 'Yesterday I was in Delhi' } },
      { phrase: { text: 'Kal main Delhi jaunga', say: 'kal maiṅ dillī jāūṅgā · kul mai(n) dil-lee jaa-oo(n)-gaa', means: 'Tomorrow I will go to Delhi' } },
      { say: 'Same kal, different verbs. “Tha” is past, so yesterday. “Jaunga” is future, so tomorrow. When a time word could go both ways, look at the verb.' },
      {
        say: 'Now Devanagari. On a phone, add a Hindi keyboard in the settings. Many have a transliteration mode: type namaste in Roman letters and get नमस्ते.',
        board: {
          title: 'Typing देवनागरी',
          lines: [
            'Add a Hindi keyboard in your phone’s settings',
            'Type by sound: namaste → नमस्ते',
            'Pick the right word from the strip above',
            'Check vowel signs: ि vs ी, ु vs ू',
            'The nukta dot is often skipped when typing fast',
          ],
        },
      },
      { say: 'On a computer, add a Hindi keyboard in the system settings. A phonetic or transliteration layout, where offered, types by sound like the phone’s.' },
      { phrase: { text: 'Mujhe pakode chahiye', say: 'mujhe pakauṛe chāhiye · mu-jhay pa-kaw-ray chaa-hi-yeh', means: 'I want some pakoras' } },
      {
        say: 'The slips that change a message are small. कि is “that,” की is “of.” है is one, हैं several. After a noun, में stands apart; after a pronoun it joins.',
        board: {
          title: 'Typing slips',
          lines: [
            'कि (that) ≠ की (of): mark the ी',
            'है (one) ≠ हैं (several, or respect)',
            'After a noun, में / पर / को stand apart: घर में',
            'After a pronoun they join: मुझे, उसने, इसमें',
            'मैं (I) ≠ में (in): the vowel sign differs, ै and े',
          ],
        },
      },
      { say: 'Always read a message back aloud before you send it. If it does not sound like the Hindi you meant, one letter is wrong.' },
      {
        check: {
          ask: 'Which pair is “that” and “of”?',
          replies: ['कि / की', 'है / हैं', 'मैं / में'],
          right: 0,
          why: 'कि joins two ideas, “that.” की joins two nouns, “of.” They differ by the long ी sign.',
        },
      },
      {
        check: {
          ask: 'You type “main ghar mein hoon.” What does the first word mean?',
          replies: ['में, “in”', 'मैं, “I”', 'मेन, “main road”'],
          right: 1,
          why: 'It is “I am at home.” The first word is मैं, and ghar mein is घर में, “in the house.”',
        },
      },
      {
        check: {
          ask: 'Which message is clearly about tomorrow?',
          replies: ['Kal main aaya tha', 'Kal main so raha tha', 'Kal main aaunga'],
          right: 2,
          why: 'Aaunga is the future, “I will come.” The other two verbs are past, so there kal is yesterday.',
        },
      },
      { speak: { text: 'Aap kaise hain?', say: 'āp kaise haiṅ? · aap kai-seh hai(n)', means: 'How are you?' } },
      { speak: { text: 'Kal main Delhi jaunga', say: 'kal maiṅ dillī jāūṅgā · kul mai(n) dil-lee jaa-oo(n)-gaa', means: 'Tomorrow I will go to Delhi' } },
      { speak: { text: 'क्या आप आज घर पर हैं?', say: 'kyā āp āj ghar par haiṅ? · kyaa aap aaj ghur pur hai(n)', means: 'Are you at home today?' } },
      { say: 'Searching helps too. A search in Devanagari finds real Hindi pages, while a Roman-letter search finds mostly Hindi typed in Roman letters. Try both.' },
      { say: 'Let us read real messages. Come to the swing: Sarla Aunty’s grandson texts her in Roman letters, and she answers.' },
      {
        lab: {
          title: 'Aunty’s grandson texts from the road',
          at: 1,
          intro: 'Sarla Aunty holds out her phone. Her grandson has sent three messages. Read them with her.',
          steps: [
            {
              do: 'Read the first: “Naani, main kal aa raha hoon.”',
              ask: 'When is he coming?',
              replies: ['Tomorrow', 'Yesterday', 'He does not say'],
              right: 0,
              why: 'Aa raha hoon is “I am coming,” so kal means tomorrow. Coming yesterday would be aaya tha.',
            },
            {
              do: 'Read the second: “Ghar mein sabhi theek hain?”',
              ask: 'What does he ask?',
              replies: ['Whether everyone at home is well', 'Whether the house is empty', 'Whether he can come home'],
              right: 0,
              why: 'Ghar mein is “at home,” sabhi is “everyone” and theek hain is “are well.”',
            },
            {
              do: 'Read the third: “Mujhe pakode chahiye, bana dena.”',
              ask: 'What does he want?',
              replies: ['Her to make him pakoras', 'Her to buy pakoras', 'To make pakoras himself'],
              right: 0,
              why: 'Bana dena is “make them for me,” a pair with देना. It is a request to her.',
            },
            { do: 'Watch her answer', see: 'She types: “Theek hai, bana dungi.” Dungi has the feminine ending, because she is a woman speaking. A man would write dunga.' },
          ],
          record: 'Write a short reply as the grandson, in Roman letters, with one pair in it.',
          after: 'People type fast and spell by ear, but the grammar underneath is the grammar you have learned.',
        },
      },
      { say: 'Aunty’s grandson wrote no capitals or full stops, yet you read him easily. Reading by sound is the skill. Tidy spelling is for formal messages.' },
      { listen: { text: 'कल मैं ऑफ़िस नहीं आऊँगा', ask: 'What did you hear?', replies: ['I did not come to the office yesterday', 'I will not come to the office tomorrow', 'I am at the office now'], right: 1, why: 'आऊँगा is the future, so कल is tomorrow: “I will not come to the office tomorrow.”' } },
      { translate: { ask: 'Write in Hindi (Roman letters are fine): Are you at home today?', accept: [...dv('क्या आप आज घर पर हैं?', 'आप आज घर पर हैं?', 'क्या आप आज घर में हैं?', 'आज आप घर पर हैं?'), ...rom('kya|kyaa', 'aap|ap', 'aaj|aj', 'ghar', 'par|pe|pr', HAI), ...rom('aap|ap', 'aaj|aj', 'ghar', 'par|pe|pr', HAI), ...rom('aaj|aj', 'aap|ap', 'ghar', 'par|pe|pr', HAI)], hint: 'kya aap aaj ghar par …' } },
      { translate: { ask: 'Write in Hindi (Roman letters are fine): I will come tomorrow.', accept: [...dv('मैं कल आऊँगा', 'मैं कल आऊँगी', 'कल मैं आऊँगा', 'कल मैं आऊँगी', 'मैं कल आउँगा', 'मैं कल आउंगा'), ...rom(MAIN, KAL, 'aaunga|aunga|aaungi|aungi'), ...rom(KAL, MAIN, 'aaunga|aunga|aaungi|aungi')], hint: 'main kal aa…' } },
      { note: { prompt: 'Write one short message three ways: in Roman letters, in Devanagari and in English. Notice which spellings you would normally mix up.', example: 'Kal main aaunga. / कल मैं आऊँगा। / I will come tomorrow.' } },
      { pause: PAUSE },
    ],
    recap: [
      'In Roman letters use one clear system (aa, ee, oo, ai, au, n for the nasal) and read other people’s spellings by sound.',
      'Roman spelling hides double meanings: kal is yesterday or tomorrow, main is I and mein is in. The verb in the line tells you which.',
      'On a phone, add a Hindi keyboard and type by sound, then pick the right word from the strip and check the vowel signs.',
      'Slips that change meaning: कि and की, है and हैं, मैं and में. Postpositions stand apart from nouns and join pronouns.',
    ],
    words: [
      { term: 'कल (kal)', means: 'yesterday or tomorrow', say: 'kul' },
      { term: 'कीबोर्ड (kībord)', means: 'keyboard', say: 'kee-bord' },
      { term: 'टाइप (ṭāip)', means: 'typing', say: 'type' },
      { term: 'मैसेज (maisej)', means: 'message (text)', say: 'may-sej' },
      { term: 'संदेश (sandeś)', means: 'message (formal)', say: 'sun-daysh' },
      { term: 'नानी (nānī)', means: 'mother’s mother', say: 'naa-nee' },
      { term: 'पकौड़े (pakauṛe)', means: 'pakoras, fritters', say: 'pa-kaw-ray' },
      { term: 'ठीक (ṭhīk)', means: 'fine, all right', say: 'teek' },
      { term: 'मैं (maiṅ)', means: 'I', say: 'mai(n)' },
      { term: 'में (meṅ)', means: 'in', say: 'meh(n)' },
      { term: 'कि (ki)', means: 'that (joining two ideas)', say: 'ki' },
      { term: 'की (kī)', means: 'of (feminine)', say: 'kee' },
    ],
    homework: {
      deed: 'Type a ten-line chat in Roman letters and again in Devanagari',
      how: '1. Write a ten-line chat between two friends making plans, in Roman letters, using at least two double-meaning words (kal, main / mein, sona, aam). 2. Add a Hindi keyboard to your phone or computer if you have not (in the settings, under languages and keyboards). 3. Retype the whole chat in Devanagari with it. 4. Check कि / की, है / हैं and मैं / में line by line. 5. Read the Devanagari version aloud once. Keep both versions.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hind301-9',
    title: 'A school notice: a plain English summary for a client',
    minutes: 14,
    goals: [
      'Read a formal Hindi notice for who, what, when, where and what to do',
      'Write a short, faithful English summary email that flags what you are unsure of',
      'Know the limits of an informal summary and when a certified translator is needed',
    ],
    steps: [
      {
        say: 'नमस्ते! Welcome to Unit 3. From now on each lesson is a real piece of work. Today you are a volunteer who reads Hindi, at a community center.',
        board: {
          title: 'HIND 301 · On the job: the notice',
          lines: [
            'The job: read a Hindi notice, tell it in plain English',
            'Tools: a dictionary, your glossary sheet, a document, email',
            'Rules: accurate, nothing added, doubts flagged',
            'Result: a short email the client can act on',
          ],
        },
      },
      { say: 'The case. Ms. Rao runs the center and reads no Hindi. A school sent its Hindi-speaking families a notice, and she wants to know what it asks of them.' },
      {
        say: 'Here is the notice. Read it all once, then we go line by line. Expect the formal, Sanskrit-based stock, the one you studied in Unit 1.',
        board: {
          title: 'सूचना (the notice)',
          lines: [
            'सूचना: कक्षा ८ के अभिभावकों की बैठक कल सुबह दस बजे',
            'विद्यालय के हॉल में होगी।',
            'सभी अभिभावकों का उपस्थित रहना अनिवार्य है।',
            'जिन्होंने अभी तक शुल्क जमा नहीं किया है,',
            'वे १५ अक्टूबर तक जमा कर दें।',
          ],
        },
      },
      { say: 'First pass: who, what, when, where, what to do. Who: parents of class 8. What: a meeting. When: tomorrow, 10 in the morning. Where: the school hall.' },
      { say: 'New words, all formal: अभिभावक is a parent or guardian, उपस्थित is present, अनिवार्य is compulsory, शुल्क is a fee, and जमा करना is to pay in.' },
      { phrase: { text: 'उपस्थित रहना अनिवार्य है', say: 'upasthit rahnā anivārya hai · u-pus-thit reh-naa a-ni-vaar-yuh hai', means: 'Being present is compulsory' } },
      { say: 'The last sentence is your जो … वह … hinge. जिन्होंने शुल्क जमा नहीं किया है: those who have not paid. वे … जमा कर दें: let them pay by 15 October.' },
      { say: 'कर दें is a polite pair: “please do it,” a request, not an order. The जो-half tells you who it is aimed at: only those who have not paid.' },
      { phrase: { text: 'शुल्क १५ अक्टूबर तक जमा कर दें', say: 'śulk pandrah aktūbar tak jamā kar deṅ · shulk pun-drah uk-too-bur tuk ju-maa kur deh(n)', means: 'Please pay the fee by 15 October' } },
      {
        say: 'Step two is the summary. Write it so Ms. Rao can answer from the subject line alone. Keep every fact, add none, and keep the order of importance.',
        board: {
          title: 'The summary email',
          lines: [
            'Subject: Class 8 parents’ meeting, tomorrow 10:00 AM',
            'Where: the school hall',
            'Attendance: required for all parents',
            'Fees: parents who have not paid must pay by 15 October',
            'Unclear: no issue date, so “tomorrow” needs one',
          ],
        },
      },
      {
        say: 'The reader’s code has four rules: be accurate, add nothing you cannot see, say what you could not read, and call it an informal summary.',
        board: {
          title: 'A reader’s code',
          lines: [
            '1  Accurate: say what it says, not what you wish',
            '2  Nothing added: no guesses dressed as facts',
            '3  Flag doubts: write [unclear] and tell the client',
            '4  Informal summary, not an official translation',
          ],
        },
      },
      { say: 'Tools. Look words up in a dictionary and record them in your glossary sheet. Machine translation is a fast first draft. Never send it unchecked.' },
      { say: 'Privacy. A notice with names and phone numbers is private. Do not paste it into a free online tool without the client’s permission, and ask first.' },
      { say: 'Limits. In the U.S., court and medical interpreters are trained and certified. As a student you help people understand. You certify nothing.' },
      {
        check: {
          ask: 'The notice says “उपस्थित रहना अनिवार्य है.” In your summary this becomes…',
          replies: ['Attendance is optional', 'Attendance is not needed this time', 'Attendance is required'],
          right: 2,
          why: 'अनिवार्य is “compulsory,” the opposite of optional. A summary must keep the strength of the original.',
        },
      },
      {
        check: {
          ask: 'You cannot read one word in a notice, and it could change the meaning. What do you do?',
          replies: ['Guess and move on', 'Look it up, or mark it [unclear] and tell the client', 'Leave that line out'],
          right: 1,
          why: 'A guess dressed as a fact can mislead the client. Look it up, or flag it. Naming a doubt is part of the job.',
        },
      },
      {
        check: {
          ask: 'Which email line best summarizes the fee sentence?',
          replies: ['Parents who have not paid the fee must pay by 15 October.', 'The fee is 15 October.', 'Everybody must pay the fee tomorrow.'],
          right: 0,
          why: 'The जो-half limits it to those who have not paid, and the date is 15 October. The other two change who or when.',
        },
      },
      { say: 'Let us practice at the demonstration table. The notice is lying there, and so is a blank page for your summary.' },
      {
        lab: {
          title: 'Reading the notice on the table',
          at: 0,
          intro: 'Come to the demonstration table. The school’s notice lies there. Pick out each fact the way a client would need it.',
          steps: [
            {
              do: 'Underline the date of the meeting',
              ask: 'When is the meeting?',
              replies: ['Tomorrow at 10 AM', 'Today at 10 AM', 'On 15 October'],
              right: 0,
              why: 'कल सुबह दस बजे is tomorrow, 10 in the morning. 15 October is the fee deadline, a different thing.',
            },
            {
              do: 'Find who must come',
              ask: 'Who must attend?',
              replies: ['All parents of class 8', 'Only parents who owe fees', 'The students of class 8'],
              right: 0,
              why: 'सभी अभिभावकों का उपस्थित रहना अनिवार्य है: all parents must be present.',
            },
            {
              do: 'Read the deadline sentence',
              ask: 'Who has to pay by 15 October?',
              replies: ['Those who have not yet paid', 'Everyone', 'Those who have already paid'],
              right: 0,
              why: 'जिन्होंने … जमा नहीं किया है is “those who have not paid.” That is the only group asked to pay.',
            },
            { do: 'Write the subject line', see: 'You write: “Subject: Class 8 parents’ meeting, tomorrow 10:00 AM.” Ms. Rao can act on it without opening the email.' },
            { do: 'Check for doubts', see: 'One doubt is left: the notice shows no issue date, so “tomorrow” counts from the day it was sent. You write that under “Unclear:” and ask Ms. Rao.' },
          ],
          record: 'Write your one-sentence summary of the notice.',
          after: 'That is a real piece of work. Schools, clinics and offices need people who can do exactly this.',
        },
      },
      { listen: { text: 'कल सुबह बैठक है, सब आइए', ask: 'What was announced?', replies: ['A holiday tomorrow', 'A test today', 'A meeting tomorrow morning'], right: 2, why: 'कल सुबह बैठक है is “there is a meeting tomorrow morning,” and सब आइए is “everyone, please come.”' } },
      { speak: { text: 'उपस्थित रहना अनिवार्य है', say: 'upasthit rahnā anivārya hai · u-pus-thit reh-naa a-ni-vaar-yuh hai', means: 'Being present is compulsory' } },
      { speak: { text: 'कल सुबह दस बजे बैठक है', say: 'kal subah das baje baiṭhak hai · kul su-bah dus ba-jay bai-tuk hai', means: 'The meeting is tomorrow at ten in the morning' } },
      { speak: { text: 'शुल्क जमा कर दें', say: 'śulk jamā kar deṅ · shulk ju-maa kur deh(n)', means: 'Please pay the fee' } },
      { phrase: { text: 'कृपया सभी उपस्थित रहें', say: 'kripayā sabhī upasthit raheṅ · kri-pa-yaa su-bhee u-pus-thit ru-heh(n)', means: 'Please, everyone be present' } },
      { phrase: { text: 'बैठक कल सुबह दस बजे होगी', say: 'baiṭhak kal subah das baje hogī · bai-tuk kul su-bah dus ba-jay ho-gee', means: 'The meeting will be tomorrow at ten' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The meeting is tomorrow morning.', accept: [...dv('बैठक कल सुबह है', 'कल सुबह बैठक है', 'मीटिंग कल सुबह है', 'बैठक कल सुबह होगी', 'कल सुबह मीटिंग है'), ...rom('baithak|baithak|meeting', KAL, 'subah|subha|subeh', HAI), ...rom(KAL, 'subah|subha|subeh', 'baithak|meeting', HAI), ...rom('baithak|meeting', KAL, 'subah|subha|subeh', 'hogi|hogee')], hint: 'baithak kal subah …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please pay the fee by Friday.', accept: [...dv('कृपया शुक्रवार तक शुल्क जमा कर दें', 'शुक्रवार तक शुल्क जमा कर दें', 'कृपया शुक्रवार तक शुल्क जमा कर दीजिए', 'शुक्रवार तक शुल्क जमा कर दीजिए', 'कृपया शुल्क शुक्रवार तक जमा कर दें', 'कृपया शुक्रवार तक फ़ीस जमा कर दीजिए', 'कृपया शुक्रवार तक फीस जमा कर दें'), ...rom('kripya|kripaya|krupya', 'shukravar|shukrawar|shukrvar', 'tak', 'shulk|fees|fee', 'jama|jamaa', 'kar', 'den|dein|dijiye|dijie'), ...rom('shukravar|shukrawar|shukrvar', 'tak', 'shulk|fees|fee', 'jama|jamaa', 'kar', 'den|dein|dijiye|dijie')], hint: 'shukravar tak … jama kar den' } },
      { note: { prompt: 'Write the five questions you ask of any notice, and one doubt you would flag in a summary.', example: 'Who is it for? What is happening? When? Where? What must they do? Doubt: a word I only half knew, marked [unclear].' } },
      { pause: PAUSE },
    ],
    recap: [
      'Read a notice for who, what, when, where and what to do. Formal notices lean on Sanskrit-based words and the जो … वह … hinge.',
      'Write the summary so the client can act on the subject line: keep every fact, add none, and flag what you could not read.',
      'अनिवार्य means compulsory and जमा कर दें is a polite request to pay. A summary must keep that strength.',
      'An informal summary is not a certified translation. Certified court, medical and legal work belongs to trained translators and interpreters.',
    ],
    words: [
      { term: 'सूचना (sūchanā)', means: 'notice', say: 'soo-chuh-naa' },
      { term: 'अभिभावक (abhibhāvak)', means: 'parent, guardian', say: 'u-bhi-bhaa-vuk' },
      { term: 'बैठक (baiṭhak)', means: 'meeting', say: 'bai-tuk' },
      { term: 'उपस्थित (upasthit)', means: 'present', say: 'u-pus-thit' },
      { term: 'अनिवार्य (anivārya)', means: 'compulsory', say: 'a-ni-vaar-yuh' },
      { term: 'शुल्क (śulk)', means: 'fee', say: 'shulk' },
      { term: 'जमा करना (jamā karnā)', means: 'to pay in, deposit', say: 'ju-maa kur-naa' },
      { term: 'कक्षा (kakṣā)', means: 'class, grade', say: 'kuk-shaa' },
      { term: 'कृपया (kṛpayā)', means: 'please', say: 'kri-pa-yaa' },
      { term: 'तक (tak)', means: 'until, by', say: 'tuk' },
      { term: 'सारांश (sārāṅś)', means: 'summary', say: 'saa-raansh' },
      { term: 'शुक्रवार (śukravār)', means: 'Friday', say: 'shuk-ra-vaar' },
    ],
    homework: {
      deed: 'Summarize one real Hindi notice in a short English email',
      how: '1. Find a real public Hindi notice: a school or college page, a city or government notice, or a public sign you can photograph. Do not use anything private. 2. Read it once, then write who, what, when, where and what to do. 3. Look up every word you are unsure of and add it to your glossary sheet. 4. Write a summary email of 80 words or fewer with a clear subject line. 5. Add a line “Unclear:” with anything you could not read, or “none.” 6. Add one line saying it is an informal summary. Keep the notice and your email together.',
      link: 'https://www.india.gov.in/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hind301-10',
    title: 'A small shop’s orders: reading messages and replying',
    minutes: 14,
    goals: [
      'Read customer messages in Roman Hindi and Devanagari and log each order correctly',
      'Reply in Hindi, repeating the item, amount, day and price back',
      'Keep customers’ details private and promise only what the owner has said',
    ],
    steps: [
      {
        say: 'नमस्ते! Today you help a small business. Seema runs a home kitchen, sweets and snacks, and her customers write to her in Hindi.',
        board: {
          title: 'HIND 301 · On the job: orders',
          lines: [
            'The job: read customers’ messages, make an order list',
            'Tools: a chat app and a spreadsheet',
            'Rules: repeat it back, keep details private',
            'Result: an order sheet and a clear reply',
          ],
        },
      },
      { say: 'The case. Seema has no time to read forty messages a day. You read them, log each order in a sheet, and write the confirmations she then approves.' },
      {
        say: 'Here are four real-looking messages. Most are Roman letters, spelled by ear, and each one hides a day, an amount and a request.',
        board: {
          title: 'Four messages',
          lines: [
            'Bhaiya, kal subah 10 baje tak 2 kilo laddu chahiye.',
            'Aunty, 6 samose aaj shaam 5 baje tak bhej dena.',
            'Kal ka order cancel kar do, plan badal gaya.',
            'Address wahi hai, doosri manzil.',
          ],
        },
      },
      { say: 'Read the first one. Kal subah 10 baje tak is “by 10 tomorrow morning.” Tak means “by” or “until.” 2 kilo laddu chahiye: she wants two kilos of laddu.' },
      { say: 'The pairs from Unit 1 are at work. Bhej dena asks her to send it for the customer. Cancel kar do stops an order. Badal gaya is a change.' },
      { phrase: { text: 'दो किलो लड्डू चाहिए', say: 'do kilo laḍḍū chāhiye · do kee-lo lad-doo chaa-hi-yeh', means: 'I want two kilos of laddu' } },
      { phrase: { text: 'कल सुबह दस बजे तक', say: 'kal subah das baje tak · kul su-bah dus ba-jay tuk', means: 'By ten tomorrow morning' } },
      {
        say: 'Next, the order sheet. One row per order, one message per row. The columns carry what you must never lose: who, what, how much, when, where.',
        board: {
          title: 'The order sheet',
          lines: [
            'Name · Item · Quantity · Day and time',
            'Address · Price · Paid? · Notes',
            'One row per order, one message per row',
            'Colour the rows still to do',
            'Never mix two customers’ details',
          ],
        },
      },
      { say: 'Numbers need care. Digits may be 2 or २, and spellings vary: dus, das. Read the day word and the amount twice before you type them.' },
      { say: 'Repeating it back catches errors. A good reply names the item, the amount, the day and the price, so the customer can fix a wrong word at once.' },
      {
        say: 'Here is a good reply. जी is a polite “yes.” कुल means total. Item, amount, day and price: it has all four, so nothing can be misread.',
        board: {
          title: 'A good reply',
          lines: [
            'जी, दो किलो लड्डू कल सुबह दस बजे तक',
            'पहुँचा देंगे। कुल ९६० रुपये।',
            'धन्यवाद!',
            'जी = yes, politely · कुल = total',
            'Repeat: item, amount, day, price',
          ],
        },
      },
      { phrase: { text: 'छह समोसे आज शाम तक', say: 'chhah samose āj śām tak · chhay su-mo-say aaj shaam tuk', means: 'Six samosas by this evening' } },
      { phrase: { text: 'जी, कल दस बजे तक पहुँचा देंगे', say: 'jī, kal das baje tak pahuñchā deṅge · jee, kul dus ba-jay tuk pa-hun-chaa deh(n)-gay', means: 'Yes, we will deliver it by ten tomorrow' } },
      { say: 'Privacy matters. Names, phone numbers and addresses stay in the sheet. Do not forward them, and ask before you share a screenshot.' },
      {
        say: 'Honesty matters too. Promise only what Seema has said. If you do not know a price or a time, say you will ask: मैं पूछकर बताता हूँ.',
        board: {
          title: 'Not sure? Say so',
          lines: [
            'मैं पूछकर बताता हूँ — I will ask and tell you',
            '(a woman says बताती हूँ)',
            'Never invent a price or a time',
            'A late honest answer beats a wrong quick one',
          ],
        },
      },
      {
        check: {
          ask: 'A customer writes “6 samose aaj shaam 5 baje tak bhej dena.” What goes in the Day and time column?',
          replies: ['Today, by 5 PM', 'Tomorrow, 5 PM', 'Today, 6 PM'],
          right: 0,
          why: 'Aaj is today, shaam is evening and 5 baje tak is “by 5.” Six is the number of samosas, not the hour.',
        },
      },
      {
        check: {
          ask: 'Which message asks Seema to stop an order?',
          replies: ['Kal ka order double kar do', 'Kal ka order bhej dena', 'Kal ka order cancel kar do'],
          right: 2,
          why: 'Cancel kar do is “cancel it.” Double kar do asks for more, and bhej dena asks her to send it.',
        },
      },
      {
        check: {
          ask: 'A customer asks the price of a new sweet Seema has not told you. Best reply?',
          replies: ['मैं पूछकर बताता हूँ', 'सौ रुपये', 'मैं नहीं बताऊँगा'],
          right: 0,
          why: 'You say you will ask and come back. Inventing a price could cost Seema money and the customer’s trust.',
        },
      },
      { say: 'Let us practice at the swing. Sarla Aunty keeps a tray of sweets, and she has a few order cards for you to read and log.' },
      {
        lab: {
          title: 'Aunty’s sweet tray: orders to log',
          at: 1,
          intro: 'Sarla Aunty hands you four order cards from her sweet tray. Read each one and log it in your sheet.',
          steps: [
            {
              do: 'Read: “Aunty, 3 kilo barfi parso tak chahiye”',
              ask: 'By when does the customer want it?',
              replies: ['By the day after tomorrow', 'By tomorrow', 'By tonight'],
              right: 0,
              why: 'Parso is the day after tomorrow, or the day before yesterday. With chahiye, a future need, it is the day after tomorrow.',
            },
            { do: 'Log it in the sheet', see: 'Row 1: item barfi, quantity 3 kg, day: the day after tomorrow. You add a note: “parso can also mean the day before yesterday, so confirm the date.”' },
            {
              do: 'Read: “laddu 480 rupaye kilo”',
              ask: 'What do 2 kilos cost?',
              replies: ['₹960', '₹480', '₹240'],
              right: 0,
              why: 'Two kilos at 480 a kilo is 2 × 480 = 960 rupees.',
            },
            {
              do: 'Read: “bhai jaldi bhej do, kal nahi, aaj hi”',
              ask: 'When must it come?',
              replies: ['Today', 'Tomorrow', 'Not at all'],
              right: 0,
              why: 'Aaj hi is “today itself.” The customer says clearly: not tomorrow, today.',
            },
          ],
          record: 'Write the reply you would send for the first card, in Hindi, with item, amount and day.',
          after: 'Each card was a small risk: a day word, a number, a price. You caught every one.',
        },
      },
      {
        solve: {
          title: 'Price the order',
          prompt: 'A message says: “दो किलो लड्डू और छह समोसे चाहिए.” The prices: लड्डू ४८० रुपये किलो, और समोसा १५ रुपये का एक. What is the total, in rupees?',
          answer: 1050,
          unit: 'rupees',
          hints: [
            'दो is 2 and छह is 6. Laddu: 2 × 480. Samosas: 6 × 15.',
            '2 × 480 = 960, and 6 × 15 = 90. Add them.',
          ],
          solution: 'Laddu: 2 × 480 = 960. Samosas: 6 × 15 = 90. Total 960 + 90 = 1,050 rupees.',
          after: 'The reply says कुल १,०५० रुपये. Reading the numbers right is the whole job.',
        },
      },
      { listen: { text: 'मुझे तीन समोसे चाहिए', ask: 'What does the customer want?', replies: ['Two samosas', 'Three kilos of laddu', 'Three samosas'], right: 2, why: 'तीन समोसे चाहिए is “I want three samosas.” तीन is three, and there is no किलो.' } },
      { speak: { text: 'दो किलो लड्डू चाहिए', say: 'do kilo laḍḍū chāhiye · do kee-lo lad-doo chaa-hi-yeh', means: 'I want two kilos of laddu' } },
      { speak: { text: 'जी, कल दस बजे तक पहुँचा देंगे', say: 'jī, kal das baje tak pahuñchā deṅge · jee, kul dus ba-jay tuk pa-hun-chaa deh(n)-gay', means: 'Yes, we will deliver it by ten tomorrow' } },
      { speak: { text: 'मैं पूछकर बताता हूँ', say: 'maiṅ pūchhkar batātā hūṅ · mai(n) poochh-kur ba-taa-taa hoo(n)', means: 'I will ask and tell you' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please send two kilos of barfi tomorrow.', accept: [...dv('कल दो किलो बर्फ़ी भेज दीजिए', 'कल दो किलो बर्फी भेज दीजिए', 'दो किलो बर्फ़ी कल भेज दीजिए', 'कृपया कल दो किलो बर्फ़ी भेज दीजिए', 'कल दो किलो बर्फ़ी भेज दो', 'कल दो किलो बर्फी भेज दो'), ...rom(KAL, 'do', 'kilo', 'barfi|burfi', 'bhej', 'dijiye|dijie|do|dena'), ...rom('do', 'kilo', 'barfi|burfi', KAL, 'bhej', 'dijiye|dijie|do|dena')], hint: 'kal do kilo barfi bhej …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I will ask and tell you.', accept: [...dv('मैं पूछकर बताता हूँ', 'मैं पूछकर बताती हूँ', 'मैं पूछ कर बताता हूँ', 'मैं पूछ कर बताती हूँ', 'मैं पूछकर बताऊँगा', 'मैं पूछकर बताऊँगी'), ...rom(MAIN, 'poochkar|puchkar|poochhkar|pooch kar|puch kar', 'batata|bataata|batati|bataati', 'hoon|hun|hu|hoo'), ...rom(MAIN, 'poochkar|puchkar|poochhkar|pooch kar|puch kar', 'bataunga|bataungi|bataaunga|bataaungi')], hint: 'main poochkar bata…' } },
      { note: { prompt: 'Write the columns of your order sheet, and the three things you always repeat back to a customer.', example: 'Name, item, quantity, day and time, address, price, paid. I repeat the item, the amount and the day.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Order messages carry an item, an amount, a day and a request. Read the day word and the number twice, and log each order in one row.',
      'tak means by or until, parso can be the day after tomorrow or before yesterday, and pairs like bhej dena and cancel kar do give the request.',
      'A good reply repeats the item, the amount, the day and the price, so a mistake is caught at once: जी, दो किलो लड्डू कल दस बजे तक पहुँचा देंगे।',
      'Keep customers’ details private. If you do not know a price or a time, say मैं पूछकर बताता हूँ instead of inventing one.',
    ],
    words: [
      { term: 'ऑर्डर (ordar)', means: 'order', say: 'or-dur' },
      { term: 'किलो (kilo)', means: 'kilo', say: 'kee-lo' },
      { term: 'लड्डू (laḍḍū)', means: 'laddu, a round sweet', say: 'lud-doo' },
      { term: 'बर्फ़ी (barfī)', means: 'barfi, a milk sweet', say: 'bur-fee' },
      { term: 'समोसा (samosā)', means: 'samosa', say: 'su-mo-saa' },
      { term: 'दाम (dām)', means: 'price', say: 'daam' },
      { term: 'कुल (kul)', means: 'total', say: 'kul' },
      { term: 'पता (patā)', means: 'address', say: 'pu-taa' },
      { term: 'परसों (parsoṅ)', means: 'day after tomorrow, or before yesterday', say: 'pur-soh(n)' },
      { term: 'पहुँचा देना (pahuñchā denā)', means: 'to deliver', say: 'pa-hun-chaa day-naa' },
      { term: 'पूछकर बताना (pūchhkar batānā)', means: 'to ask and tell', say: 'poochh-kur ba-taa-naa' },
      { term: 'कैंसल करना (kaiṅsal karnā)', means: 'to cancel', say: 'kain-sul kur-naa' },
    ],
    homework: {
      deed: 'Log eight practice orders and write a Hindi reply to each',
      how: '1. Write eight made-up customer messages in Roman Hindi, as a small shop might get them. Use tak, kal or parso, a number, and at least three pairs such as bhej dena and cancel kar do. 2. Set up a sheet with the columns Name, Item, Quantity, Day and time, Address, Price, Paid, Notes. 3. Log each message in one row. 4. Write a short Hindi reply for each that repeats the item, amount, day and price. 5. Send two of your replies to a Hindi-speaking friend, relative or tutor and ask them to correct anything. Use only made-up names and addresses.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hind301-11',
    title: 'A morning news brief: five Hindi headlines for a manager',
    minutes: 14,
    goals: [
      'Turn five Hindi headlines into a one-page English brief with source, date and confidence',
      'Tell a confirmed fact from an unconfirmed claim by the words of the headline',
      'Check a number in a headline, such as a percent change, before you report it',
    ],
    steps: [
      {
        say: 'नमस्ते! Today you work on a news desk. Dev runs a small food importer and reads no Hindi. He wants the Hindi papers on prices and weather.',
        board: {
          title: 'HIND 301 · On the job: the news brief',
          lines: [
            'The job: tell a manager what the Hindi news says',
            'Tools: a news site, a sheet, your glossary',
            'Rules: cite, date, fact versus rumor',
            'Result: a one-page brief of five items',
          ],
        },
      },
      { say: 'This is real work. Companies and newsrooms use readers of local-language papers to watch what is said at home, and a short clear brief is the product.' },
      {
        say: 'Here are this morning’s five headlines. Use the Unit 1 habits: the verb is often missing, and the future stands for what is about to happen.',
        board: {
          title: 'Five headlines',
          lines: [
            '१. प्याज़ की कीमतों में उछाल, सरकार ने उठाए कदम',
            '२. बाढ़ से तीन ज़िलों में स्कूल बंद',
            '३. मौसम विभाग ने जारी किया अलर्ट',
            '४. सूत्रों के अनुसार रेल किराया बढ़ सकता है',
            '५. रेल किराए पर अभी कोई फ़ैसला नहीं',
          ],
        },
      },
      { say: 'The first pass is for the gist only. Read all five, and say each in a few English words before you look up a single word.' },
      { say: 'Headline one. कीमतों में उछाल is a jump in prices. कदम उठाना is a set phrase, “to take steps,” so the government is acting. Learn it as one chunk.' },
      { phrase: { text: 'बाढ़ से तीन ज़िलों में स्कूल बंद', say: 'bāṛh se tīn zilon meṅ skūl band · baarh say teen zi-loh(n) meh(n) skool bund', means: 'Schools closed in three districts because of floods' } },
      { phrase: { text: 'मौसम विभाग ने अलर्ट जारी किया', say: 'mausam vibhāg ne alarṭ jārī kiyā · maw-sum vi-bhaag nay a-lart jaa-ree ki-yaa', means: 'The weather department issued an alert' } },
      {
        say: 'The skill is telling fact from maybe. सूत्रों के अनुसार means “according to sources.” सकता है means “may.” अभी कोई फ़ैसला नहीं means no decision yet.',
        board: {
          title: 'Fact or maybe?',
          lines: [
            'सूत्रों के अनुसार — according to sources (unnamed)',
            'बढ़ सकता है — may rise, not “will rise”',
            'अभी कोई फ़ैसला नहीं — no decision yet',
            'ने जारी किया — an official announcement',
            'अफ़वाह — rumor: never report as fact',
          ],
        },
      },
      { phrase: { text: 'रेल किराया बढ़ सकता है', say: 'rel kirāyā baṛh saktā hai · rail ki-raa-yaa burh suk-taa hai', means: 'Rail fares may rise' } },
      { say: 'Headlines two and four differ in strength. Two reports what happened. Four reports a possibility from unnamed sources. Your brief must show that.' },
      { say: 'A headline is not the story. It can overstate and it lacks detail. When you can, open the article and read its first paragraph before you report.' },
      {
        say: 'The brief has a fixed shape, one line per item. Your manager reads it in two minutes, so every line is short and carries its source and its date.',
        board: {
          title: 'One line of the brief',
          lines: [
            'Headline (Hindi) · English gist · Source · Date',
            'Confidence: confirmed or unconfirmed',
            'Why it matters to us: one short line',
            'Link to the original',
            'Five items, one page',
          ],
        },
      },
      { say: 'Ethics. Never invent a number or a name that is not in the headline. Credit the paper, link to it, and quote only briefly, never the whole article.' },
      {
        check: {
          ask: 'A headline begins “सूत्रों के अनुसार …”. How do you label it in the brief?',
          replies: ['Confirmed fact', 'Unconfirmed: from unnamed sources', 'A government announcement'],
          right: 1,
          why: 'सूत्रों के अनुसार means “according to sources,” and the sources are not named. Report it, but label it unconfirmed.',
        },
      },
      {
        check: {
          ask: 'Which English line is faithful to “रेल किराया बढ़ सकता है”?',
          replies: ['Rail fares will rise next week', 'Rail fares have risen', 'Rail fares may rise'],
          right: 2,
          why: 'सकता है is “may.” A faithful summary keeps the doubt. “Will rise” and “have risen” both claim more than the headline does.',
        },
      },
      {
        check: {
          ask: 'In “बाढ़ से तीन ज़िलों में स्कूल बंद,” what does the headline NOT tell you?',
          replies: ['How many districts are affected', 'How long the schools stay shut', 'What caused the closing'],
          right: 1,
          why: 'It says three districts, and floods are the cause (बाढ़ से). It does not say for how long. Do not add a number of days.',
        },
      },
      { say: 'Check the match with the source. If the article says something the headline does not, the article wins, and your brief should say so.' },
      { say: 'Let us practice with real newspapers. Imran keeps a wall of them behind the posters. Come to the wall and prepare the brief with me.' },
      {
        lab: {
          title: 'Briefing from the newspaper wall',
          at: 2,
          intro: 'Imran has pinned the five headlines to the wall. Work through them as a news desk would, one decision at a time.',
          steps: [
            {
              do: 'Find the official announcement',
              ask: 'Which headline reports an official announcement?',
              replies: ['सूत्रों के अनुसार रेल किराया बढ़ सकता है', 'मौसम विभाग ने अलर्ट जारी किया', 'रेल किराए पर अभी कोई फ़ैसला नहीं'],
              right: 1,
              why: 'ने जारी किया, “issued,” names the weather department as the source. The other two are unnamed sources or a lack of news.',
            },
            {
              do: 'Write the gist of headline two',
              ask: 'Which English line is faithful?',
              replies: ['Floods close schools in three districts', 'Floods hit three schools', 'Schools reopen in three districts'],
              right: 0,
              why: 'बाढ़ से is “because of floods,” तीन ज़िलों में is “in three districts,” and स्कूल बंद is “schools closed.”',
            },
            {
              do: 'Rate the rail-fare headline',
              ask: 'What confidence do you give it?',
              replies: ['Confirmed', 'Unconfirmed', 'False'],
              right: 1,
              why: 'It rests on unnamed sources and says “may.” That is unconfirmed, not confirmed and not false.',
            },
            { do: 'Write “why it matters”', see: 'You write: “Fresh produce supply may be delayed in the flood districts.” It is a guess about impact, so you label it as your reading, not as the paper’s claim.' },
            { do: 'Add source and date', see: 'Beside each line you put the paper’s name and the date. Without them a line is useless to Dev: he cannot check it.' },
          ],
          record: 'Write the first line of the brief for headline two, in the shape you were taught.',
          after: 'Short, sourced and honest about doubt: that is a brief a manager trusts.',
        },
      },
      {
        solve: {
          title: 'Check the headline’s number',
          prompt: 'A headline reads: “प्याज़ २० रुपये किलो से बढ़कर ३० रुपये किलो हुआ.” (बढ़कर means “having risen.”) By what percent did the price rise?',
          answer: 50,
          unit: 'percent',
          hints: [
            'Read the digits: २० is 20 and ३० is 30. The rise is 30 − 20.',
            'Percent rise = rise ÷ the old price × 100.',
          ],
          solution: 'Rise: 30 − 20 = 10 rupees. 10 ÷ 20 = 0.5, which is 50 percent. Always divide by the old price.',
          after: 'Fifty percent: a manager wants that figure, and you have checked it yourself.',
        },
      },
      { listen: { text: 'मौसम विभाग ने आज भारी बारिश की चेतावनी दी', ask: 'What was announced?', replies: ['A heat warning today', 'A heavy rain warning today', 'A flood last week'], right: 1, why: 'मौसम विभाग ने is “the weather department,” भारी बारिश की चेतावनी दी is “gave a warning of heavy rain.” आज is today.' } },
      { speak: { text: 'बाढ़ से तीन ज़िलों में स्कूल बंद', say: 'bāṛh se tīn zilon meṅ skūl band · baarh say teen zi-loh(n) meh(n) skool bund', means: 'Schools closed in three districts because of floods' } },
      { speak: { text: 'रेल किराया बढ़ सकता है', say: 'rel kirāyā baṛh saktā hai · rail ki-raa-yaa burh suk-taa hai', means: 'Rail fares may rise' } },
      { speak: { text: 'मौसम विभाग ने अलर्ट जारी किया', say: 'mausam vibhāg ne alarṭ jārī kiyā · maw-sum vi-bhaag nay a-lart jaa-ree ki-yaa', means: 'The weather department issued an alert' } },
      { phrase: { text: 'अभी कोई फ़ैसला नहीं', say: 'abhī koī faislā nahīṅ · u-bhee ko-ee fai-slaa na-hee(n)', means: 'No decision yet' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Schools are closed today.', accept: [...dv('आज स्कूल बंद हैं', 'स्कूल आज बंद हैं', 'आज स्कूल बंद है', 'स्कूल आज बंद है'), ...rom('aaj|aj', 'school|skool', 'band|bandh', HAI), ...rom('school|skool', 'aaj|aj', 'band|bandh', HAI)], hint: 'aaj school … hain' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Prices have gone up.', accept: [...dv('दाम बढ़ गए हैं', 'कीमतें बढ़ गई हैं', 'दाम बढ़ गए', 'क़ीमतें बढ़ गई हैं', 'कीमतें बढ़ गईं', 'दाम बढ़ गये हैं'), ...rom('daam|dam|keematein|kimatein|qeematein|kimten', 'badh|barh|bardh', 'gaye|gae|gayi|gayee|gai|gaeen', HAI), ...rom('daam|dam|keematein|kimatein|qeematein|kimten', 'badh|barh|bardh', 'gaye|gae|gayi|gayee|gai|gaeen')], hint: 'daam badh …' } },
      { note: { prompt: 'Write your own template for one line of a news brief: what you always include, and one phrase that tells you a claim is unconfirmed.', example: 'Headline, gist, paper, date, confidence, why it matters, link. “सूत्रों के अनुसार” means unconfirmed.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A news brief turns each Hindi headline into one line: English gist, source, date, confidence and why it matters, with a link.',
      'Read the small words for strength: ने जारी किया is official, सूत्रों के अनुसार is unconfirmed, सकता है is “may,” अभी कोई फ़ैसला नहीं is “no decision.”',
      'A headline is not the whole story, and it must never get a number or a name that is not in it. Credit the paper and quote only briefly.',
      'Check numbers yourself: a rise from 20 to 30 is 50 percent, found by dividing the rise by the old price.',
    ],
    words: [
      { term: 'कीमत (kīmat)', means: 'price', say: 'kee-mut' },
      { term: 'उछाल (uchhāl)', means: 'jump, surge', say: 'u-chhaal' },
      { term: 'बाढ़ (bāṛh)', means: 'flood', say: 'baarh' },
      { term: 'ज़िला (zilā)', means: 'district', say: 'zi-laa' },
      { term: 'मौसम (mausam)', means: 'weather, season', say: 'maw-sum' },
      { term: 'विभाग (vibhāg)', means: 'department', say: 'vi-bhaag' },
      { term: 'अलर्ट (alarṭ)', means: 'alert', say: 'a-lart' },
      { term: 'सूत्र (sūtra)', means: 'source', say: 'soo-truh' },
      { term: 'फ़ैसला (faislā)', means: 'decision', say: 'fai-slaa' },
      { term: 'किराया (kirāyā)', means: 'fare, rent', say: 'ki-raa-yaa' },
      { term: 'अफ़वाह (afvāh)', means: 'rumor', say: 'uf-vaah' },
      { term: 'घोषणा (ghoṣaṇā)', means: 'announcement', say: 'gho-shuh-naa' },
    ],
    homework: {
      deed: 'Write a one-page brief of five real Hindi headlines',
      how: '1. Choose a topic you care about: weather, cricket, prices, travel or films. 2. On a Hindi news site such as BBC Hindi, pick five headlines on it from today or this week. 3. In a sheet make columns: Headline, English gist, Paper, Date, Confidence, Why it matters, Link. 4. Fill one row for each headline. Open each article and read its first paragraph if you can. 5. Label any claim from unnamed sources or with “may” as unconfirmed. 6. Check any number you report. Keep it to one page. Use only short quotes and link to the originals.',
      link: 'https://www.bbc.com/hindi',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hind301-12',
    title: 'Forms and official notices: filling in a Hindi form',
    minutes: 13,
    goals: [
      'Read the labels and instructions of a Hindi form and fill each box correctly',
      'Write dates, pin codes and phone numbers in the Indian order and count',
      'Know what to leave blank, what to ask the office, and what you must never sign unread',
    ],
    steps: [
      {
        say: 'नमस्ते! Hindi forms are everywhere: a library, a school, an office. Today you help someone fill one in, correctly and carefully.',
        board: {
          title: 'HIND 301 · On the job: the form',
          lines: [
            'The job: help fill in a Hindi form, correctly',
            'Tools: a sample form, a pen, a dictionary',
            'Rules: true facts, keep a copy, ask the office',
            'Result: a clean form and a short note',
          ],
        },
      },
      { say: 'The case. You are a front-desk volunteer at a community library. A visitor brings its Hindi membership form and asks you to explain it box by box.' },
      {
        say: 'Here is the form. Read each label before you read the next. The fields are the ones you will meet on almost every Hindi form.',
        board: {
          title: 'सदस्यता फ़ॉर्म (membership form)',
          lines: [
            'नाम: ______   पिता / पति का नाम: ______',
            'जन्म तिथि: __/__/____   लिंग: पुरुष / महिला / अन्य',
            'पता: ______   पिन कोड: ______',
            'मोबाइल नंबर: ______   ईमेल: ______',
            'हस्ताक्षर: ______   दिनांक: ______',
          ],
        },
      },
      { say: 'नाम is name and पता is address. जन्म तिथि is date of birth, and लिंग is gender. हस्ताक्षर is the signature, and दिनांक is the date of signing.' },
      { phrase: { text: 'आपकी जन्म तिथि क्या है?', say: 'āpkī janm tithi kyā hai? · aap-kee junm ti-thi kyaa hai', means: 'What is your date of birth?' } },
      {
        say: 'Dates and numbers need care. In India the day comes first. Written with Devanagari digits or Roman ones, they can be easy to swap.',
        board: {
          title: 'Dates and numbers',
          lines: [
            '१५/०३/२००५ = 15 March 2005 (day first)',
            'पिन कोड: six digits · मोबाइल नंबर: ten digits',
            '० १ २ ३ ४ ५ ६ ७ ८ ९ = 0 1 2 3 4 5 6 7 8 9',
            'In the U.S. the month comes first. Check twice.',
          ],
        },
      },
      { say: 'A date like ०४/०९/२००३ is 4 September in India, but a U.S. reader would read it as 9 April. Always write the month by name when you explain a date.' },
      { phrase: { text: 'आपका मोबाइल नंबर क्या है?', say: 'āpkā mobāil naṃbar kyā hai? · aap-kaa mo-bile num-bur kyaa hai', means: 'What is your mobile number?' } },
      {
        say: 'Then the instructions, usually printed near the top or the bottom. They are short and polite. You will see these constantly.',
        board: {
          title: 'Instructions you will meet',
          lines: [
            'कृपया साफ़ अक्षरों में भरें — please write clearly',
            '* वाले खाने अनिवार्य हैं — starred boxes are required',
            'हस्ताक्षर यहाँ करें — sign here',
            'फ़ोटो चिपकाएँ — attach a photo',
            'सही जानकारी दें — give correct information',
          ],
        },
      },
      { phrase: { text: 'कृपया साफ़ अक्षरों में भरें', say: 'kripayā sāf akṣharoṅ meṅ bhareṅ · kri-pa-yaa saaf uk-sha-roh(n) meh(n) bha-reh(n)', means: 'Please fill in clearly' } },
      { phrase: { text: 'यहाँ हस्ताक्षर कीजिए', say: 'yahāṅ hastākṣar kījiye · ya-haa(n) hus-taak-shur kee-ji-yeh', means: 'Please sign here' } },
      {
        say: 'A box marked * is compulsory, and खाना, here, means a field or box. Some boxes say कार्यालय के उपयोग के लिए, “for office use.” Those you leave blank.',
        board: {
          title: 'Before you sign',
          lines: [
            'Only true facts, in your own hand',
            'Leave “office use” boxes blank',
            'Ask the desk about any word you do not know',
            'Keep a copy. Never sign for someone else',
            'Practice with made-up ID numbers, never real ones',
          ],
        },
      },
      { say: 'Names are a trap too. A name may be spelled in Hindi in more than one way. Copy it exactly as the person’s own document shows it.' },
      { say: 'Some forms are serious: tax, immigration, legal and medical. If one of those is in Hindi, ask the office or a qualified person. Do not guess at them.' },
      { say: 'When you finish, write a short note for the desk: “Filled in with the visitor’s information; I checked each box.” Add any doubt in a second line.' },
      {
        check: {
          ask: 'What does a box marked with a * mean on a Hindi form?',
          replies: ['Optional', 'Required (अनिवार्य)', 'For office use only'],
          right: 1,
          why: 'The star marks boxes you must fill: * वाले खाने अनिवार्य हैं. Office-use boxes are a different thing.',
        },
      },
      {
        check: {
          ask: 'A form shows जन्म तिथि: ०७/११/२००४. Which date is that?',
          replies: ['11 July 2004', '7 November 2014', '7 November 2004'],
          right: 2,
          why: 'In India the day comes first: day 07, month 11, year 2004. That is 7 November 2004.',
        },
      },
      {
        check: {
          ask: 'A box says “कार्यालय के उपयोग के लिए.” What do you do?',
          replies: ['Leave it blank', 'Write your name in it', 'Write today’s date in it'],
          right: 0,
          why: 'It means “for office use.” The office fills it in, so you leave it empty.',
        },
      },
      { say: 'Let us practice at the demonstration table. A blank form lies there, with a pen and an invented visitor’s details beside it.' },
      {
        lab: {
          title: 'Filling the library form',
          at: 0,
          intro: 'Come to the table. Here is the blank membership form and the details of an invented visitor. Fill it with me, box by box.',
          steps: [
            {
              do: 'Read the label: “पिता / पति का नाम”',
              ask: 'What goes in this box?',
              replies: ['Father’s or husband’s name', 'Your own name', 'Your home address'],
              right: 0,
              why: 'पिता is father and पति is husband. Many forms ask for one of them. Modern forms often add माता, mother.',
            },
            {
              do: 'Fill the date of birth',
              ask: 'The visitor was born on 3 February 2001. Which is right in the box?',
              replies: ['०३/०२/२००१', '०२/०३/२००१', '२००१/०३/०२'],
              right: 0,
              why: 'Day first: 03, then month 02, then year 2001. ०२/०३/२००१ would be 2 March.',
            },
            { do: 'Count the pin code', see: 'The pin code has six boxes. The visitor’s number has seven digits, so one is a typo. You stop and ask them to check it. Never squeeze it in.' },
            { do: 'Find the office-use box', see: 'It is a shaded box at the bottom, marked कार्यालय के उपयोग के लिए. You leave it empty and move on.' },
            {
              do: 'Find the signature line',
              ask: 'Which word means signature?',
              replies: ['हस्ताक्षर', 'दिनांक', 'पता'],
              right: 0,
              why: 'हस्ताक्षर is the signature. दिनांक is the date and पता is the address.',
            },
          ],
          record: 'List the labels you met and what each one asks for, in English.',
          after: 'Now you can read any form of this kind. The labels repeat across schools, banks and offices.',
        },
      },
      {
        solve: {
          title: 'Work out the age',
          prompt: 'A member’s form says जन्म तिथि: १५/०३/२००५. Today is 15 March 2026. How old is the member, in complete years?',
          answer: 21,
          unit: 'years',
          hints: [
            'Read the date day first: 15 March 2005.',
            'From 15 March 2005 to 15 March 2026 is a whole number of years.',
          ],
          solution: 'The date is 15 March 2005, day first. On 15 March 2026 the birthday has just arrived, so 2026 − 2005 = 21 complete years.',
          after: 'Twenty-one exactly, and only because you read the date in the Indian order.',
        },
      },
      { listen: { text: 'यहाँ अपना नाम और पता लिखिए', ask: 'What are you asked to write?', replies: ['Your date and signature', 'Your name and phone number', 'Your name and address'], right: 2, why: 'अपना नाम और पता is “your name and address,” and लिखिए is “please write.”' } },
      { speak: { text: 'आपकी जन्म तिथि क्या है?', say: 'āpkī janm tithi kyā hai? · aap-kee junm ti-thi kyaa hai', means: 'What is your date of birth?' } },
      { speak: { text: 'कृपया साफ़ अक्षरों में भरें', say: 'kripayā sāf akṣharoṅ meṅ bhareṅ · kri-pa-yaa saaf uk-sha-roh(n) meh(n) bha-reh(n)', means: 'Please fill in clearly' } },
      { speak: { text: 'यहाँ हस्ताक्षर कीजिए', say: 'yahāṅ hastākṣar kījiye · ya-haa(n) hus-taak-shur kee-ji-yeh', means: 'Please sign here' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please write your name here.', accept: [...dv('कृपया यहाँ अपना नाम लिखिए', 'यहाँ अपना नाम लिखिए', 'कृपया अपना नाम यहाँ लिखिए', 'यहाँ अपना नाम लिखें', 'कृपया यहाँ अपना नाम लिखें', 'कृपया यहां अपना नाम लिखिए'), ...rom('kripya|kripaya', 'yahan|yahaan', 'apna|apnaa', 'naam|nam', 'likhiye|likhie|likhen|likhein'), ...rom('yahan|yahaan', 'apna|apnaa', 'naam|nam', 'likhiye|likhie|likhen|likhein'), ...rom('kripya|kripaya', 'apna|apnaa', 'naam|nam', 'yahan|yahaan', 'likhiye|likhie|likhen|likhein')], hint: 'kripya yahan apna naam …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): What is your mobile number?', accept: [...dv('आपका मोबाइल नंबर क्या है?', 'आपका फ़ोन नंबर क्या है?', 'आपका नंबर क्या है?', 'आपका मोबाइल नम्बर क्या है?', 'आपका फोन नंबर क्या है?'), ...rom('aapka|apka', 'mobile|mobail|phone|fone|fon', 'number|nambar|numbar', 'kya|kyaa', HAI), ...rom('aapka|apka', 'number|nambar|numbar', 'kya|kyaa', HAI)], hint: 'aapka mobile … kya hai?' } },
      { explain: { ask: 'In your own words: what do you check before you sign a form or hand it back?', look: ['true', 'blank', 'copy', 'ask', 'date'], model: 'I check that every fact is true and every box with a star is filled, that office-use boxes are blank, that the date is written day first, and that I understand every word. If I do not, I ask the desk before I sign. I keep a copy.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Common labels: नाम, पिता / पति का नाम, जन्म तिथि, पता, पिन कोड, मोबाइल नंबर, हस्ताक्षर and दिनांक. Starred boxes (अनिवार्य) must be filled.',
      'In India the day comes first: ०७/११/२००४ is 7 November 2004. A pin code has six digits and a mobile number ten. Count them.',
      'Leave “office use” boxes blank, give only true facts, keep a copy, and ask the desk about any word you do not know.',
      'Tax, immigration, legal and medical forms need the office or a qualified person. Never sign for someone else, and practice with made-up ID numbers.',
    ],
    words: [
      { term: 'फ़ॉर्म (fārm)', means: 'form', say: 'form' },
      { term: 'सदस्यता (sadasyatā)', means: 'membership', say: 'su-dus-yuh-taa' },
      { term: 'नाम (nām)', means: 'name', say: 'naam' },
      { term: 'जन्म तिथि (janm tithi)', means: 'date of birth', say: 'junm ti-thi' },
      { term: 'हस्ताक्षर (hastākṣar)', means: 'signature', say: 'hus-taak-shur' },
      { term: 'दिनांक (dinānk)', means: 'date', say: 'di-naank' },
      { term: 'मोबाइल नंबर (mobāil naṃbar)', means: 'mobile number', say: 'mo-bile num-bur' },
      { term: 'पिन कोड (pin koḍ)', means: 'pin code, postal code', say: 'pin kod' },
      { term: 'खाना (khānā)', means: 'box, field (on a form)', say: 'khaa-naa' },
      { term: 'कार्यालय (kāryālay)', means: 'office', say: 'kaar-yaa-luy' },
      { term: 'सही (sahī)', means: 'correct', say: 'su-hee' },
      { term: 'साफ़ (sāf)', means: 'clear, clean', say: 'saaf' },
    ],
    homework: {
      deed: 'Fill in a blank Hindi form with made-up details and explain it',
      how: '1. Find a blank Hindi form online, such as a library, college admission or government service form. Do not enter your real details. 2. Make up a person: a name, an address, a six-digit pin code and a ten-digit mobile number. 3. Fill in every box, with dates day first. 4. On a second page, list each label with its English meaning and mark which boxes are starred. 5. Write a three-line note for the desk: who filled it in, that you checked each box, and any word you were unsure of. Never use real ID numbers, never submit the form, and do not sign anything that is not yours.',
      link: 'https://www.mygov.in/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hind301-13',
    title: 'Plan it: pick a theme and three real texts',
    minutes: 13,
    goals: [
      'Choose a theme you care about and three real, public Hindi texts at the right level',
      'Set up a glossary sheet and a four-sitting schedule',
      'Say what “done” will look like before you start',
    ],
    steps: [
      {
        say: 'नमस्ते! Welcome to Unit 4. You will build one real thing across four lessons: a Hindi reading portfolio. It is yours to keep, and to show.',
        board: {
          title: 'HIND 301 · Your project',
          lines: [
            'A Hindi reading portfolio',
            'Three real texts · a 40-word glossary',
            'Five जो-sentences · five paired verbs',
            'A two-minute reading, recorded',
            'Four sittings: plan, do, check, show',
          ],
        },
      },
      { say: 'Why a portfolio? Because it proves what you can do. Anyone can say “I read Hindi.” A folder with three texts, a glossary and a recording shows it.' },
      { say: 'Step one is a theme, something you like in real life: cricket, cooking, a film, a singer, a city. Reading what you love is easier and lasts longer.' },
      { phrase: { text: 'मेरा विषय क्रिकेट है', say: 'merā viṣay krikeṭ hai · may-raa vi-shay cric-ket hai', means: 'My subject is cricket' } },
      {
        say: 'Step two is the texts. Take three kinds, one of each. All must be public, and you must be able to link to each one.',
        board: {
          title: 'Three texts',
          lines: [
            '1  News: 150–250 words (BBC Hindi, a local paper)',
            '2  Visual: a menu, poster, label, sign or ad',
            '3  Chat: a public post or comment in Roman letters',
            'All public. Link every source.',
            'Put the link at the top of your page',
          ],
        },
      },
      { say: 'Step three is the level. Copy a hundred words and count those you cannot read. Ten or fifteen is workable with a dictionary. Thirty is too hard.' },
      { phrase: { text: 'मुझे यह ख़बर पढ़नी है', say: 'mujhe yah khabar paṛhnī hai · mu-jhay yuh kha-bar purh-nee hai', means: 'I want to read this news' } },
      { say: 'That is a rule of thumb, not a law. Too easy and you learn nothing. Too hard and you stop. Pick a text that stretches you a little.' },
      {
        say: 'Step four is the glossary sheet. Make the columns now, before you read, so every word you meet has a place to go from the first minute.',
        board: {
          title: 'The glossary sheet',
          lines: [
            'Word (Devanagari) · Roman · Meaning',
            'Stock: S, P, E or core',
            'Where I met it: the text and line',
            'Pair or जो-sentence? Mark it',
            'Date I first saw it',
          ],
        },
      },
      { say: 'Your theme can change, and that is fine. If a text bores you after one page, swap it now. A bored reader does not finish a portfolio.' },
      { say: 'Step five is the schedule. Four sittings of 25 to 40 minutes: plan, do, check and show. Put the four dates in a calendar now, today.' },
      { say: 'Ethics first. Use only public texts, credit every source, quote only a sentence or two, and never post other people’s private messages.' },
      {
        say: 'Last, write down what “done” means. If you cannot say it now, you will not know when you are finished. Here is a good definition.',
        board: {
          title: 'Done means…',
          lines: [
            'A friend can open it and find every source',
            'Every glossary row has a stock and a meaning',
            'Five जो-sentences with both halves marked',
            'Five paired verbs, with who each is for',
            'A recording they can hear',
          ],
        },
      },
      {
        check: {
          ask: 'Which text fits as the Roman-letter text of your portfolio?',
          replies: ['A private chat with your cousin', 'A public comment under a song video', 'A bank text with your account number'],
          right: 1,
          why: 'It must be public, and you must be able to credit it. A private chat or a bank message is somebody’s private information.',
        },
      },
      {
        check: {
          ask: 'You copy 200 words of an article and cannot read 60 of them. What is the best move?',
          replies: ['Pick an easier or shorter text', 'Keep it: harder is always better', 'Skip the dictionary'],
          right: 0,
          why: 'Sixty in two hundred is far too many. You would stop. Choose a shorter or easier piece, and save the hard one for later.',
        },
      },
      {
        check: {
          ask: 'Why does the glossary have a “Where I met it” column?',
          replies: ['It makes the page longer', 'To fill space', 'You can find the line again and see the word in use'],
          right: 2,
          why: 'A word beside its source line can be re-checked, and seeing it in a real sentence helps you remember it.',
        },
      },
      { say: 'Let us choose at the poster wall. Imran has three texts pinned up, and each one is a different kind of choice. Which ones belong in a portfolio?' },
      {
        lab: {
          title: 'Choosing texts at the poster wall',
          at: 2,
          intro: 'Imran has pinned up three texts. Decide, for each one, whether it belongs in your portfolio and in which place.',
          steps: [
            {
              do: 'Look at the hand-painted cricket poster',
              ask: 'Which kind of text is it for the portfolio?',
              replies: ['The visual text', 'The news text', 'The Roman-letter chat'],
              right: 0,
              why: 'A poster is a visual text: big words, a date and credits. It is a good second text.',
            },
            {
              do: 'Look at the 400-word editorial',
              ask: 'Is it a good first news text?',
              replies: ['Yes, the longer the better', 'Too long to start: look for 150 to 250 words', 'No, news must be on posters'],
              right: 1,
              why: 'Four hundred dense words is hard to finish, and a portfolio needs a text you will really read three times. Find a shorter one.',
            },
            {
              do: 'Look at a two-line chat between strangers',
              ask: 'Can you use it?',
              replies: ['Yes, any chat will do', 'Only if it is public, and you credit it', 'Yes, and post it with their names'],
              right: 1,
              why: 'A chat is private unless it is posted publicly. Use a public comment or post, and credit it. Never publish people’s names without leave.',
            },
            { do: 'Pin up your own choice', see: 'You pin a note with your theme and the three texts you will read. A plan on the wall is a plan you will keep.' },
          ],
          record: 'Write your theme and the three texts you will read.',
          after: 'Three well-chosen texts are half the project already.',
        },
      },
      {
        solve: {
          title: 'Is the text too hard?',
          prompt: 'You copy 200 words of an article and cannot read 30 of them. What percent of the words can you not read?',
          answer: 15,
          unit: 'percent',
          hints: [
            'Percent = the words you cannot read ÷ all the words × 100.',
            '30 ÷ 200 = 0.15.',
          ],
          solution: '30 ÷ 200 = 0.15, which is 15 percent. That is at the hard end of workable, so the text is still usable with a dictionary. Under ten would be easier.',
          after: 'Fifteen percent: hard but workable. You know now, and you did not have to guess.',
        },
      },
      { listen: { text: 'मेरा विषय क्रिकेट है', ask: 'What is the speaker’s subject?', replies: ['Films', 'Cooking', 'Cricket'], right: 2, why: 'मेरा विषय is “my subject,” and क्रिकेट है is “is cricket.”' } },
      { speak: { text: 'मेरा विषय क्रिकेट है', say: 'merā viṣay krikeṭ hai · may-raa vi-shay cric-ket hai', means: 'My subject is cricket' } },
      { speak: { text: 'मुझे यह ख़बर पढ़नी है', say: 'mujhe yah khabar paṛhnī hai · mu-jhay yuh kha-bar purh-nee hai', means: 'I want to read this news' } },
      { speak: { text: 'आज मैं तीन पाठ पढ़ूँगा', say: 'āj maiṅ tīn pāṭh paṛhūṅgā · aaj mai(n) teen paath purh-oo(n)-gaa', means: 'Today I will read three texts' } },
      { phrase: { text: 'मैं तीन पाठ चुनूँगा', say: 'maiṅ tīn pāṭh chunūṅgā · mai(n) teen paath chu-noo(n)-gaa', means: 'I will choose three texts' } },
      { phrase: { text: 'यह पोस्टर मुझे पसंद है', say: 'yah posṭar mujhe pasand hai · yuh pos-tur mu-jhay pu-sund hai', means: 'I like this poster' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): My subject is cooking.', accept: [...dv('मेरा विषय खाना बनाना है', 'मेरा विषय खाना है', 'मेरा विषय खाना पकाना है', 'मेरा विषय कुकिंग है', 'मेरा विषय रसोई है'), ...rom('mera|meraa', 'vishay|vishaya|vishai', 'khana|khaana', 'banana|banaana|pakana|pakaana', HAI), ...rom('mera|meraa', 'vishay|vishaya|vishai', 'khana|khaana|cooking|kuking', HAI)], hint: 'mera vishay … hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I will read three texts.', accept: [...dv('मैं तीन पाठ पढ़ूँगा', 'मैं तीन लेख पढ़ूँगा', 'मैं तीन पाठ पढ़ूँगी', 'मैं तीन लेख पढ़ूँगी', 'मैं तीन टेक्स्ट पढ़ूँगा', 'मैं तीन चीज़ें पढ़ूँगा'), ...rom(MAIN, 'teen|tin', 'paath|path|lekh|text|tekst|cheezein|chizein', 'padhunga|parhunga|padhungi|parhungi')], hint: 'main teen … padhunga' } },
      { note: { prompt: 'Write your theme, your three texts (a name and a link for each) and the dates of your four sittings.', example: 'Theme: cricket. News: a BBC Hindi match report. Visual: a match poster. Chat: a public comment on a highlights video. Sittings: Sat, Mon, Wed, Sat.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A portfolio proves what you can do. Plan it first: a theme, three public texts (news, visual, a Roman chat), a glossary sheet and four sittings.',
      'Right level: count the words you cannot read in about a hundred. Up to ten or fifteen is heavy but workable with a dictionary, and thirty is too hard.',
      'Credit every source, link to it and quote only briefly. Never use anyone’s private messages or post their names.',
      'Write what “done” means before you start: sources found, every glossary row filled, five जो-sentences, five pairs and a recording.',
    ],
    words: [
      { term: 'विषय (viṣay)', means: 'subject, topic', say: 'vi-shay' },
      { term: 'पाठ (pāṭh)', means: 'text, lesson', say: 'paath' },
      { term: 'लेख (lekh)', means: 'article', say: 'laykh' },
      { term: 'स्रोत (srot)', means: 'source', say: 'srot' },
      { term: 'शब्द (śabd)', means: 'word', say: 'shubd' },
      { term: 'शब्दकोश (śabdkoś)', means: 'dictionary', say: 'shubd-kosh' },
      { term: 'योजना (yojanā)', means: 'plan', say: 'yo-juh-naa' },
      { term: 'पसंद (pasand)', means: 'liking, choice', say: 'pu-sund' },
      { term: 'क्रिकेट (krikeṭ)', means: 'cricket', say: 'cric-ket' },
      { term: 'लिंक (liṅk)', means: 'link', say: 'link' },
      { term: 'पोस्टर (posṭar)', means: 'poster', say: 'pos-tur' },
      { term: 'रिकॉर्ड करना (rikārḍ karnā)', means: 'to record', say: 'ri-kord kur-naa' },
    ],
    homework: {
      deed: 'Plan your Hindi reading portfolio: theme, three texts, a sheet',
      how: '1. Choose a theme you care about, such as cricket, cooking, a film or a city. 2. Find three public Hindi texts on it: a news piece of 150 to 250 words, a visual text such as a menu, poster or ad, and a public Roman-letter post or comment. Save each link. 3. For each, copy the first hundred words and count the ones you cannot read. Replace any text with more than fifteen. 4. Make a glossary sheet with the columns Word, Roman, Meaning, Stock, Where I met it, Pair or जो, Date. 5. Put your four sittings in a calendar. 6. Write your “done means” list at the top of the sheet. Keep it all in one folder.',
      link: 'https://www.bbc.com/hindi',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hind301-14',
    title: 'Do it: read three times and build the glossary',
    minutes: 14,
    goals: [
      'Read a text three times: for the gist, to mark it, then to look words up',
      'Look words up under their root and build glossary rows worth keeping',
      'Collect जो-sentences and paired verbs from your own text',
    ],
    steps: [
      {
        say: 'नमस्ते! Today you do the work. Open your first text and your sheet. We read in three passes, and the dictionary waits until the third.',
        board: {
          title: 'HIND 301 · Your project: do it',
          lines: [
            'Read 1 · straight through, no dictionary',
            'Read 2 · mark: stock, जो-half, pairs',
            'Read 3 · look up, fill the glossary',
            'Aim: 40 words, five जो-sentences, five pairs',
          ],
        },
      },
      { say: 'Why three reads? A reader who stops at every word never gets the gist. A reader who skips every hard word gets nothing. Three passes give you both.' },
      { say: 'Read one. Go straight through at a steady pace. When you finish, write one English sentence of what it was about. That sentence is your anchor.' },
      { phrase: { text: 'मैं पहले पूरा पढ़ता हूँ', say: 'maiṅ pahle pūrā paṛhtā hūṅ · mai(n) peh-lay poo-raa purh-taa hoo(n)', means: 'First I read the whole thing' } },
      {
        say: 'Read two is for marking, with a pencil or a highlighter. Use the same marks every time, so a page you made last week still makes sense.',
        board: {
          title: 'The marking code',
          lines: [
            'S P E in the margin = the stock of a word',
            'Underline the जो-half, circle the वह-half',
            'Box every pair: कर दिया, बैठ गया',
            'Wavy line under a word you cannot place',
            'Pencil, or a highlighter on a printout',
          ],
        },
      },
      { say: 'Read three is the dictionary. Use an online one such as Shabdkosh, or Hindi Wiktionary. Look up the wavy-lined words that matter.' },
      {
        say: 'Where to look, and what to look for. Knowing the shapes of Hindi words makes a dictionary quick instead of slow.',
        board: {
          title: 'Look it up like this',
          lines: [
            'Verb: under the infinitive (पढ़ा → पढ़ना)',
            'Noun: the plain singular (लड़कों → लड़का)',
            'Pair: look up the first verb alone',
            'Several meanings? Take the one that fits the line',
          ],
        },
      },
      { say: 'Look up the root, not the form you saw. A verb is listed under its infinitive, so पढ़ा goes under पढ़ना. A noun goes under its plain singular.' },
      {
        say: 'Now the glossary row. A good row has five parts: the word, its stock, its meaning in this line, the line it came from, and a sentence of your own.',
        board: {
          title: 'One good row',
          lines: [
            'शब्द: ख़रीदारी · kharidaari',
            'Stock: P (dot under ख़) · Meaning: shopping',
            'Met in: the news text, line 2',
            'My sentence: त्योहार पर ख़रीदारी बढ़ी',
            'Pair or जो-sentence? No',
          ],
        },
      },
      { phrase: { text: 'यह शब्द मुझे नया लगा', say: 'yah śabd mujhe nayā lagā · yuh shubd mu-jhay nuh-yaa lu-gaa', means: 'This word seemed new to me' } },
      { say: 'Do not look up everything. A text with fifty unknown words does not need fifty rows. Choose about fifteen that will come back, and let the rest go by.' },
      { say: 'Which words are worth a row? Ones that appear twice, ones that are formal and likely to return, and ones in your theme. Skip names and rare words.' },
      { say: 'The meaning must fit your line. Many words have several senses. Pick the one that matches the sentence in front of you, and write that one.' },
      { say: 'Three slips to avoid: copying a meaning without checking it fits, skipping the stock column, and making a long list with no sentences of your own.' },
      {
        check: {
          ask: 'You meet the form पढ़ा in your text. Where do you look it up?',
          replies: ['Under पढ़ना, the root verb', 'Under पढ़ा', 'Nowhere: verbs cannot be looked up'],
          right: 0,
          why: 'A dictionary lists a verb under its infinitive. Look under पढ़ना and you will find all its forms.',
        },
      },
      {
        check: {
          ask: 'In your second read you underline a जो-half. What do you mark next?',
          replies: ['The title', 'The partner half', 'The date'],
          right: 1,
          why: 'The जो-half and its partner come as a pair, so circle the वह-half that answers it. Then note the two verbs.',
        },
      },
      {
        check: {
          ask: 'Which glossary row is the most useful?',
          replies: ['Just the Hindi word', 'The word and its English only', 'Word, stock, meaning, source line and a sentence of your own'],
          right: 2,
          why: 'A full row can be re-checked and remembered. A bare word list is easy to write and quickly forgotten.',
        },
      },
      { say: 'Let us read one together at the swing. Sarla Aunty has a recipe card, and a recipe is full of pairs, which is just what you are hunting for.' },
      {
        lab: {
          title: 'Reading a recipe card with Aunty',
          at: 1,
          intro: 'Sarla Aunty reads you a line from her recipe card. Listen for pairs and for words worth a glossary row.',
          steps: [
            {
              do: 'Aunty reads: “दूध उबाल लें, फिर चीनी डाल दें”',
              ask: 'Which two paired verbs are in the line?',
              replies: ['उबाल लें and डाल दें', 'दूध and चीनी', 'फिर and डाल'],
              right: 0,
              why: 'उबाल लेना and डाल देना are both pairs: “boil it” and “put it in.” The rest are nouns and a small word.',
            },
            { do: 'Add a glossary row for उबालना', see: 'You write: उबालना · core · to boil · Aunty’s recipe · “मैंने पानी उबाल लिया.” The root is उबालना, not the form उबाल.' },
            {
              do: 'Aunty adds: “नमक स्वादानुसार”',
              ask: 'The word स्वादानुसार is long and formal. Which stock do you try first?',
              replies: ['Sanskrit-based', 'English', 'Persian-Arabic'],
              right: 0,
              why: 'स्वादानुसार is “according to taste,” built from Sanskrit parts. Sound and shape both say formal Sanskrit.',
            },
            { do: 'Say the line back to her', see: 'Aunty claps. A line you can say is a line you have understood. Put the recipe line in your sheet as one of your five pairs.' },
          ],
          record: 'Write one paired verb from your own text and the sentence it was in.',
          after: 'Pairs, stocks and sentences: the same three hunts you will do in your own text.',
        },
      },
      {
        solve: {
          title: 'Tally the stocks',
          prompt: 'Your glossary has 48 rows: 14 Sanskrit-based, 17 Persian-Arabic and 9 English. The rest are everyday core words. How many are core?',
          answer: 8,
          unit: 'rows',
          hints: [
            'Add the three stocks first: 14 + 17 + 9.',
            'Then take that from 48.',
          ],
          solution: '14 + 17 + 9 = 40. The rest are core: 48 − 40 = 8 rows.',
          after: 'A tally like this shows which stock you read least, and tells you what to practice.',
        },
      },
      { listen: { text: 'पहले पूरा पढ़िए, फिर शब्दकोश खोलिए', ask: 'What is the advice?', replies: ['Open the dictionary first', 'Read it all first, then open the dictionary', 'Skip the hard words'], right: 1, why: 'पहले पूरा पढ़िए is “read the whole thing first,” and फिर शब्दकोश खोलिए is “then open the dictionary.”' } },
      { speak: { text: 'मैं पहले पूरा पढ़ता हूँ', say: 'maiṅ pahle pūrā paṛhtā hūṅ · mai(n) peh-lay poo-raa purh-taa hoo(n)', means: 'First I read the whole thing' } },
      { speak: { text: 'यह शब्द मुझे नया लगा', say: 'yah śabd mujhe nayā lagā · yuh shubd mu-jhay nuh-yaa lu-gaa', means: 'This word seemed new to me' } },
      { speak: { text: 'मैंने बीस शब्द लिख लिए', say: 'maiṅne bīs śabd likh lie · mai(n)-nay bees shubd likh li-yeh', means: 'I have written down twenty words' } },
      { phrase: { text: 'दूध उबाल लें, फिर चीनी डाल दें', say: 'dūdh ubāl leṅ, phir chīnī ḍāl deṅ · doodh u-baal leh(n), phir chee-nee daal deh(n)', means: 'Boil the milk, then add the sugar' } },
      { phrase: { text: 'शब्दकोश में देखिए', say: 'śabdkoś meṅ dekhiye · shubd-kosh meh(n) day-khi-yeh', means: 'Look in the dictionary' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): First I read, then I look up words.', accept: [...dv('पहले मैं पढ़ता हूँ, फिर शब्द देखता हूँ', 'पहले मैं पढ़ता हूँ फिर शब्द देखता हूँ', 'पहले पढ़ता हूँ, फिर शब्द ढूँढ़ता हूँ', 'पहले मैं पढ़ती हूँ, फिर शब्द देखती हूँ', 'पहले मैं पढ़ता हूँ, फिर शब्दकोश में देखता हूँ'), ...rom('pehle|pahle', MAIN, 'padhta|parhta|padhti|parhti', 'hoon|hun|hu', 'phir|fir', 'shabd|shabda', 'dekhta|dekhti|dhundhta|dhundhti', 'hoon|hun|hu'), ...rom('pehle|pahle', 'padhta|parhta|padhti|parhti', 'hoon|hun|hu', 'phir|fir', 'shabd|shabda', 'dekhta|dekhti|dhundhta|dhundhti', 'hoon|hun|hu')], hint: 'pehle main padhta hoon, phir …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I have written twenty words.', accept: [...dv('मैंने बीस शब्द लिख लिए हैं', 'मैंने बीस शब्द लिख लिए', 'मैंने बीस शब्द लिखे हैं', 'मैंने बीस शब्द लिखे'), ...rom('maine|mainay', 'bees|bis|bees', 'shabd|shabda', 'likh', 'liye|lie|liya', HAI), ...rom('maine|mainay', 'bees|bis', 'shabd|shabda', 'likh', 'liye|lie'), ...rom('maine|mainay', 'bees|bis', 'shabd|shabda', 'likhe', HAI)], hint: 'maine bees shabd likh …' } },
      { explain: { ask: 'In your own words: why read three times, with the dictionary only on the third?', look: ['gist', 'mark', 'dictionary', 'stuck', 'root'], model: 'The first read gives me the gist without stopping. The second marks stocks, जो-sentences and pairs, so I know what to hunt. Only on the third do I look words up, and I look under the root. If I used the dictionary first I would stop at every word and never follow the meaning.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Read three times: for the gist with no dictionary, to mark stock, जो-halves and pairs, then to look up the words that matter.',
      'Look a word up under its root: a verb under its infinitive (पढ़ा under पढ़ना), a noun in the plain singular.',
      'A good glossary row has the word, its stock, the meaning in that line, the source line and a sentence of your own.',
      'Collect five जो-sentences and five paired verbs as you read, and say them aloud. A line you can say is a line you understand.',
    ],
    words: [
      { term: 'शब्दकोश (śabdkoś)', means: 'dictionary', say: 'shubd-kosh' },
      { term: 'अर्थ (arth)', means: 'meaning', say: 'urth' },
      { term: 'उबालना (ubālnā)', means: 'to boil', say: 'u-baal-naa' },
      { term: 'उदाहरण (udāharaṇ)', means: 'example', say: 'u-daa-ha-run' },
      { term: 'वाक्य (vākya)', means: 'sentence', say: 'vaak-yuh' },
      { term: 'अनुसार (anusār)', means: 'according to', say: 'u-nu-saar' },
      { term: 'दोहराना (dohrānā)', means: 'to repeat', say: 'doh-raa-naa' },
      { term: 'निशान (nishān)', means: 'mark, sign', say: 'ni-shaan' },
      { term: 'पहले (pahle)', means: 'first, before', say: 'peh-lay' },
      { term: 'फिर (phir)', means: 'then, again', say: 'phir' },
      { term: 'नया (nayā)', means: 'new', say: 'nuh-yaa' },
      { term: 'ढूँढ़ना (ḍhūṅṛhnā)', means: 'to search for', say: 'dhoondh-naa' },
    ],
    homework: {
      deed: 'Read and mark two texts and write 20 glossary rows',
      how: '1. Take your news text and your visual text. For each: read it straight through and write one English sentence of the gist. 2. Read again and mark the stock of words in the margin, underline each जो-half and circle its partner, and box the paired verbs. 3. Read a third time with a dictionary such as Shabdkosh. Look words up under their roots. 4. Add 20 rows to your glossary with the stock, the meaning in that line, the source line and a sentence of your own. 5. Collect three जो-sentences and three pairs, and say each aloud. Keep your marked pages.',
      link: 'https://en.wiktionary.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hind301-15',
    title: 'Check and improve: a second reader, a recording, fixes',
    minutes: 13,
    goals: [
      'Check your portfolio with a list, a spot-check and a second reader',
      'Record yourself reading and hear what to fix',
      'Fix the three biggest problems and keep a log of what you changed',
    ],
    steps: [
      {
        say: 'नमस्ते! Your first draft exists. Now you make it good. Professionals never hand over unchecked work: even translators have a reviewer.',
        board: {
          title: 'HIND 301 · Your project: check it',
          lines: [
            'Check 1 · yourself, with a list',
            'Check 2 · a second reader',
            'Check 3 · your own voice, recorded',
            'Then fix the three biggest problems',
          ],
        },
      },
      {
        say: 'Check one is a list. Go down it and tick each line honestly. Your own eyes catch a lot, if you make them look for something specific.',
        board: {
          title: 'Self-check list',
          lines: [
            'Every row: stock, meaning and source line',
            'Five जो-sentences: both halves marked',
            'Five pairs: लेना, देना or जाना, and who for',
            'ने sentences: the helper matches the thing',
            'Sources and dates written, links working',
          ],
        },
      },
      { say: 'Then a spot-check. Pick ten rows at random and look each up in a second dictionary. Count the wrong ones. That count is your error rate.' },
      { say: 'Name your errors, because each kind has its own cure: a wrong sense, a wrong stock, a wrong helper, a wrong vowel length, or a missing source.' },
      { phrase: { text: 'मैंने अपना काम जाँच लिया', say: 'maiṅne apnā kām jāñch liyā · mai(n)-nay ap-naa kaam jaanch li-yaa', means: 'I have checked my work' } },
      { say: 'Check two is a second reader: a Hindi-speaking friend, relative, tutor or language partner. Ask about two rows and ask a precise question.' },
      { phrase: { text: 'क्या यह सही है?', say: 'kyā yah sahī hai? · kyaa yuh su-hee hai', means: 'Is this correct?' } },
      { phrase: { text: 'यहाँ एक ग़लती है', say: 'yahāṅ ek ġalatī hai · ya-haa(n) ek gul-tee hai', means: 'There is a mistake here' } },
      { phrase: { text: 'कृपया ज़रा देख लीजिए', say: 'kripayā zarā dekh lījiye · kri-pa-yaa zu-raa daykh lee-ji-yeh', means: 'Please just take a look' } },
      { say: 'The mirror of that is also useful. When you spot a mistake you can say यहाँ एक ग़लती है, “there is a mistake here,” and then fix it.' },
      { say: 'Be polite, thank them, and share only the rows. Never send anyone’s private messages. Remember: a pair, देख लीजिए, makes your request warmer.' },
      {
        say: 'Check three is your voice. Record two minutes of yourself reading your news text, listen back once with a pencil, and mark every word you stumbled on.',
        board: {
          title: 'The recording check',
          lines: [
            'Read two minutes at a steady pace',
            'Listen back once, pencil in hand',
            'Mark each stumble: ख़ ड़ ढ़ ं ँ',
            'Hear a native say it, then say it again',
            'Keep the second take',
          ],
        },
      },
      { say: 'For a native model, play the same sentences from a Hindi news video, such as BBC Hindi’s. Copy the rhythm. Sentences have a tune you can learn.' },
      {
        say: 'Now fix. Rank your errors by how often they happened, fix the top three, and log what you changed. Keep your first version beside the second.',
        board: {
          title: 'The fix log',
          lines: [
            'v1 → v2 · date',
            'Error: wrong stock on 3 rows',
            'Fix: re-checked the dot rule, re-sorted',
            'Error: ली for लिया ×2',
            'Fix: wrote the thing’s gender beside each',
          ],
        },
      },
      { say: 'The log is proof. When someone asks what you learned, you can point at a real mistake you found and a real fix. That is more convincing than a claim.' },
      {
        check: {
          ask: 'You check ten random rows and find two wrong. What does this tell you?',
          replies: ['Everything is fine', 'About one row in five may be wrong: check more', 'Delete the whole sheet'],
          right: 1,
          why: 'Two in ten suggests roughly one row in five is wrong. Check more rows and look for the kind of error they share.',
        },
      },
      {
        check: {
          ask: 'A friend says your sentence “मैंने सो गया” is wrong. Why?',
          replies: ['A जाना pair never takes ने', 'The word सो is feminine', 'There should be a comma'],
          right: 0,
          why: 'सो गया is a change that happens to him, so it is मैं सो गया. A जाना pair does not take ने.',
        },
      },
      {
        check: {
          ask: 'When you ask a second reader to check your work, you should…',
          replies: ['Send all 40 rows with no question', 'Say nothing and hope', 'Ask a specific question about two rows'],
          right: 2,
          why: 'A small, precise request gets a real answer. A pile of rows with no question usually gets “looks fine.”',
        },
      },
      { say: 'Let us practice checking at the demonstration table. I have a sheet with errors planted in it. Find them as you would in your own.' },
      {
        lab: {
          title: 'A glossary under review',
          at: 0,
          intro: 'Here is a sample glossary sheet with mistakes planted in it. Check each row as you would check your own.',
          steps: [
            {
              do: 'Check row 1: “ख़बर — Sanskrit — news”',
              ask: 'What is wrong?',
              replies: ['The stock: it is Persian-Arabic, note the dot', 'The meaning', 'Nothing'],
              right: 0,
              why: 'ख़बर has the dot under ख. It is Persian-Arabic, and the Sanskrit-based word for news is समाचार.',
            },
            {
              do: 'Check row 2: “मैंने रोटी खा लिया”',
              ask: 'What is wrong?',
              replies: ['लिया should be ली, because रोटी is feminine', 'खा should be खाया', 'Nothing'],
              right: 0,
              why: 'With ने the helper agrees with the thing. रोटी is feminine, so मैंने रोटी खा ली.',
            },
            {
              do: 'Check row 3: “कारण — reason — Sanskrit-based”',
              ask: 'Is this row right?',
              replies: ['Yes', 'No, it is English', 'No, it is Persian-Arabic'],
              right: 0,
              why: 'कारण is a formal Sanskrit-based word meaning “reason.” The row is right, and a check that finds nothing wrong is still a check.',
            },
            { do: 'Check row 4: the source line is empty', see: 'You cannot tell where the word came from, and a row with no source cannot be re-checked. You go back to the text and write the line number in now.' },
            { do: 'Write the fix log', see: 'You write: v1 to v2, errors: one wrong stock, one wrong helper, one empty source. Fixes: re-sorted, re-agreed, re-sourced. Three lines, and the sheet is better.' },
          ],
          record: 'Write the three errors you expect to find most in your own sheet.',
          after: 'Checking is not a sign of failure. It is how a good draft becomes a good piece of work.',
        },
      },
      {
        solve: {
          title: 'The error rate',
          prompt: 'You check 40 glossary rows and find that 6 have a wrong stock or meaning. What percent of the rows were right?',
          answer: 85,
          unit: 'percent',
          hints: [
            'Rows that were right: 40 − 6 = 34.',
            'Percent right = 34 ÷ 40 × 100.',
          ],
          solution: '40 − 6 = 34 right rows. 34 ÷ 40 = 0.85, which is 85 percent right. Fix the 6, then check another ten.',
          after: 'Eighty-five percent is a good first draft. After the fixes it will be higher.',
        },
      },
      { listen: { text: 'क्या आप इसे देख लेंगे?', ask: 'What is being asked?', replies: ['Where is this?', 'Will you take a look at this?', 'Did you see it?'], right: 1, why: 'देख लेंगे is “will you take a look,” a pair with लेना, and इसे is “at this.”' } },
      { speak: { text: 'क्या यह सही है?', say: 'kyā yah sahī hai? · kyaa yuh su-hee hai', means: 'Is this correct?' } },
      { speak: { text: 'कृपया ज़रा देख लीजिए', say: 'kripayā zarā dekh lījiye · kri-pa-yaa zu-raa daykh lee-ji-yeh', means: 'Please just take a look' } },
      { speak: { text: 'मैंने अपना काम जाँच लिया', say: 'maiṅne apnā kām jāñch liyā · mai(n)-nay ap-naa kaam jaanch li-yaa', means: 'I have checked my work' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please check my work.', accept: [...dv('कृपया मेरा काम देख लीजिए', 'मेरा काम देख लीजिए', 'कृपया मेरा काम जाँच लीजिए', 'मेरा काम जाँच लीजिए', 'कृपया मेरा काम जांच लीजिए'), ...rom('kripya|kripaya', 'mera|meraa', 'kaam|kam', 'dekh|jaanch|janch', 'lijiye|lijie|leejiye'), ...rom('mera|meraa', 'kaam|kam', 'dekh|jaanch|janch', 'lijiye|lijie|leejiye')], hint: 'kripya mera kaam dekh …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I have corrected three mistakes.', accept: [...dv('मैंने तीन ग़लतियाँ ठीक कर ली हैं', 'मैंने तीन ग़लतियाँ ठीक कर लीं', 'मैंने तीन ग़लतियाँ सुधार ली हैं', 'मैंने तीन ग़लतियाँ सुधार लीं', 'मैंने तीन गलतियाँ ठीक कर ली हैं', 'मैंने तीन गलतियाँ ठीक कर लीं'), ...rom('maine|mainay', 'teen|tin', 'galtiyan|ghaltiyan|galatiyan|galtiya', 'theek|thik|sudhar', 'kar', 'li|lee|leen', HAI), ...rom('maine|mainay', 'teen|tin', 'galtiyan|ghaltiyan|galatiyan|galtiya', 'sudhar', 'li|lee|leen', HAI), ...rom('maine|mainay', 'teen|tin', 'galtiyan|ghaltiyan|galatiyan|galtiya', 'theek|thik', 'kar', 'leen|lin')], hint: 'maine teen galtiyan theek kar …' } },
      { note: { prompt: 'Write your three checks and the date you will do each: your list, a second reader and your recording.', example: 'List: Saturday. Second reader: my friend Priya, two rows, by Tuesday. Recording: Wednesday, two minutes, listen back once.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Check in three ways: your own list, a spot-check of ten random rows in a second dictionary, and a second reader asked about two rows.',
      'Record two minutes of yourself reading, listen back once, mark every stumble, then hear a native say it and say it again.',
      'Rank your errors, fix the top three and keep a log: v1 to v2, the error, the fix. The log is proof of what you learned.',
      'Ask a second reader a precise question with a pair that is warm: कृपया ज़रा देख लीजिए. Share only the rows you need checked.',
    ],
    words: [
      { term: 'जाँच (jāñch)', means: 'check, test', say: 'jaanch' },
      { term: 'ग़लती (ġalatī)', means: 'mistake', say: 'gul-tee' },
      { term: 'सुधारना (sudhārnā)', means: 'to correct, improve', say: 'su-dhaar-naa' },
      { term: 'सही (sahī)', means: 'correct, right', say: 'su-hee' },
      { term: 'ठीक करना (ṭhīk karnā)', means: 'to fix', say: 'teek kur-naa' },
      { term: 'दोबारा (dobārā)', means: 'again, once more', say: 'do-baa-raa' },
      { term: 'आवाज़ (āvāz)', means: 'voice, sound', say: 'aa-vaaz' },
      { term: 'रिकॉर्डिंग (rikārḍiṅg)', means: 'recording', say: 'ri-kor-ding' },
      { term: 'पाठक (pāṭhak)', means: 'reader', say: 'paa-tuk' },
      { term: 'प्रतिशत (pratiśat)', means: 'percent', say: 'pru-ti-shut' },
    ],
    homework: {
      deed: 'Check your portfolio three ways and fix its three worst errors',
      how: '1. Go down the self-check list on your sheet and tick each line honestly. 2. Pick ten glossary rows at random and check each in a second dictionary. Count the wrong ones and work out the percent right. 3. Ask one real Hindi speaker, a friend, relative, tutor or language partner, to look at two rows and one jo-sentence. Ask a precise question and thank them. Share nothing private. 4. Record two minutes of yourself reading your news text. Listen once, mark every stumble, play a native reading of the same words and record again. 5. Fix your three most common errors and write a fix log: v1 to v2, error, fix. Keep both versions and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hind301-16',
    title: 'Finish and show: portfolio, résumé line and interview',
    minutes: 13,
    goals: [
      'Assemble the portfolio into one tidy folder anyone can open',
      'Write an honest, specific résumé line and a 30-second answer for an interview',
      'Know what Hindi work still needs formal credentials, and what to learn next',
    ],
    steps: [
      {
        say: 'नमस्ते! The last step. Your work exists and it is checked. Today you finish it, show it and say what it means, honestly.',
        board: {
          title: 'HIND 301 · Your project: show it',
          lines: [
            'Finish · one tidy folder',
            'Show · a link, a file or a printout',
            'Name it · résumé, portfolio, interview',
            'Next · what to learn after this',
          ],
        },
      },
      {
        say: 'Finishing is putting it in one place. A reader should open one folder and find everything, with the sources, in an order that makes sense.',
        board: {
          title: 'The finished folder',
          lines: [
            'Cover page: theme, sources, dates',
            'Notes on three texts: links, short quotes only',
            'The glossary sheet: 40 words or more',
            'Five जो-sentences and five paired verbs',
            'The recording (two minutes) and the fix log',
          ],
        },
      },
      { say: 'Write a cover page of two sentences: what the project is and what is in it. Name your files clearly, and put the date in the folder’s name.' },
      { say: 'Showing is sharing safely. Show your notes, not whole articles: link to them. Remove anything private, credit sources, ask before showing comments.' },
      {
        say: 'Now the résumé. Put it under Projects. Start each line with a verb, say what you did and what came of it, and keep every word true.',
        board: {
          title: 'On a résumé',
          lines: [
            'Projects: Hindi Reading Portfolio (self-directed)',
            '• Read and annotated 3 real Hindi texts',
            '• Built a 40-word glossary sorted by word origin',
            '• Recorded a 2-minute reading and fixed 3 error types',
            'Skills: Hindi, reading (intermediate, self-assessed)',
          ],
        },
      },
      { phrase: { text: 'मैं हिंदी पढ़ सकता हूँ', say: 'maiṅ hindī paṛh saktā hūṅ · mai(n) hin-dee purh suk-taa hoo(n)', means: 'I can read Hindi' } },
      { say: 'The portfolio is also a conversation starter. A real folder invites real questions, and talking about one text well beats listing ten.' },
      { say: 'Honesty rules. Say “self-assessed.” Never write “fluent” or “certified.” A claim you cannot back up is the fastest way to lose a reader’s trust.' },
      { say: 'Some Hindi work needs formal credentials. In the U.S., court and medical interpreters and many translators are tested and certified. Check your state.' },
      {
        say: 'Interviews. Be ready with a 30-second story: what you wanted, what you did, what you found. Say it aloud twice so it sounds natural.',
        board: {
          title: 'The 30-second answer',
          lines: [
            'I wanted to read real Hindi, not textbook Hindi.',
            'I chose three texts and built a glossary by origin.',
            'A Hindi speaker checked it, and I fixed three errors.',
            'Now I read headlines and menus. Next, stories.',
            'Say it aloud twice.',
          ],
        },
      },
      { phrase: { text: 'मैं रोज़ थोड़ी हिंदी पढ़ता हूँ', say: 'maiṅ roz thoṛī hindī paṛhtā hūṅ · mai(n) roz thu-ree hin-dee purh-taa hoo(n)', means: 'Every day I read a little Hindi' } },
      {
        say: 'Next steps. HIND 302 teaches respect, guests and the way Hindi and English mix. Read widely, and keep adding words. Five a day adds up fast.',
        board: {
          title: 'What to learn next',
          lines: [
            'HIND 302: respect, guests and Hinglish',
            'Read: BBC Hindi, Hindi Wikipedia, comics',
            'Short stories on Hindi Wikisource (Premchand)',
            'Watch a Hindi film with subtitles on',
            'Keep the sheet: add five words a day',
          ],
        },
      },
      { say: 'To make words stay, revisit your glossary weekly. A free card app such as Anki helps, or reread the sheet aloud. Little and often beats long and rare.' },
      { say: 'One last thing: write three sentences about what was hardest and what surprised you. Those are your best interview material, because they are real.' },
      {
        check: {
          ask: 'Which résumé line is honest and specific?',
          replies: ['Fluent in Hindi', 'Read and annotated three real Hindi texts and built a 40-word glossary', 'Certified Hindi translator'],
          right: 1,
          why: 'It says exactly what you did and can be checked in your portfolio. “Fluent” and “certified” claim more than the work shows.',
        },
      },
      {
        check: {
          ask: 'An interviewer says, “Show me.” What is the best thing to hand over?',
          replies: ['A view-only link to the folder, with sources credited', 'A photo of someone else’s private chat', 'Nothing, just talk'],
          right: 0,
          why: 'A link lets them see the real work. Private messages should never be shared, and talk alone proves little.',
        },
      },
      {
        check: {
          ask: 'You are asked to translate a court document. What do you say?',
          replies: ['Sure, I made a portfolio', 'Sure, I will use Google Translate', 'That needs a certified translator; I can help with informal reading only'],
          right: 2,
          why: 'Court documents need trained, certified people. Your skill is real, but it is informal reading, and saying so is part of being trusted.',
        },
      },
      { listen: { text: 'मैंने तीन पाठ पढ़ लिए', ask: 'What did the speaker do?', replies: ['Read three texts through', 'Wrote three texts', 'Lost three texts'], right: 0, why: 'पढ़ लिए is “read through,” a pair with लेना, and तीन पाठ is “three texts.”' } },
      { speak: { text: 'मैं हिंदी पढ़ सकता हूँ', say: 'maiṅ hindī paṛh saktā hūṅ · mai(n) hin-dee purh suk-taa hoo(n)', means: 'I can read Hindi' } },
      { speak: { text: 'मैं रोज़ थोड़ी हिंदी पढ़ता हूँ', say: 'maiṅ roz thoṛī hindī paṛhtā hūṅ · mai(n) roz thu-ree hin-dee purh-taa hoo(n)', means: 'Every day I read a little Hindi' } },
      { speak: { text: 'मैंने तीन पाठ पढ़ लिए', say: 'maiṅne tīn pāṭh paṛh lie · mai(n)-nay teen paath purh li-yeh', means: 'I have read three texts through' } },
      { phrase: { text: 'यह मेरा हिंदी पोर्टफ़ोलियो है', say: 'yah merā hindī portfoliyo hai · yuh may-raa hin-dee port-fo-li-o hai', means: 'This is my Hindi portfolio' } },
      { phrase: { text: 'मुझे हिंदी पढ़ना अच्छा लगता है', say: 'mujhe hindī paṛhnā acchā lagtā hai · mu-jhay hin-dee purh-naa ach-chaa lug-taa hai', means: 'I enjoy reading Hindi' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I can read Hindi news.', accept: [...dv('मैं हिंदी ख़बरें पढ़ सकता हूँ', 'मैं हिंदी समाचार पढ़ सकता हूँ', 'मैं हिंदी की ख़बरें पढ़ सकता हूँ', 'मैं हिंदी ख़बरें पढ़ सकती हूँ', 'मैं हिंदी समाचार पढ़ सकती हूँ', 'मैं हिंदी खबरें पढ़ सकता हूँ', 'मैं हिन्दी ख़बरें पढ़ सकता हूँ'), ...rom(MAIN, 'hindi', 'khabrein|khabarein|khabren|samachar|news', 'padh|parh', 'sakta|sakti', 'hoon|hun|hu'), ...rom(MAIN, 'hindi', 'ki', 'khabrein|khabarein|khabren|samachar', 'padh|parh', 'sakta|sakti', 'hoon|hun|hu')], hint: 'main hindi khabrein padh …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Every day I read a little Hindi.', accept: [...dv('मैं रोज़ थोड़ी हिंदी पढ़ता हूँ', 'मैं रोज थोड़ी हिंदी पढ़ता हूँ', 'मैं हर दिन थोड़ी हिंदी पढ़ता हूँ', 'मैं रोज़ थोड़ा हिंदी पढ़ता हूँ', 'मैं रोज़ थोड़ी हिंदी पढ़ती हूँ', 'मैं हर रोज़ थोड़ी हिंदी पढ़ता हूँ'), ...rom(MAIN, 'roz|roj|har din|har roz', 'thodi|thoda|thodee', 'hindi', 'padhta|parhta|padhti|parhti', 'hoon|hun|hu')], hint: 'main roz thodi hindi …' } },
      { explain: { ask: 'In your own words: what would you say in thirty seconds about your portfolio?', look: ['wanted', 'texts', 'glossary', 'checked', 'next'], model: 'I wanted to read real Hindi, so I chose three public texts, a news piece, a poster and a chat, and built a glossary sorted by word origin. A Hindi speaker checked part of it, I found and fixed three kinds of error, and I recorded myself reading. Now I can read headlines and menus, and next I want to read short stories.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Finish in one folder: a cover page, notes on three texts with links, the glossary, five जो-sentences, five pairs, the recording and the fix log.',
      'Show it with a view-only link, a PDF or a printout, with sources credited and nothing private. Ask before showing anyone’s comments.',
      'On a résumé, name what you did with a verb and keep it true: “self-assessed,” never “fluent” or “certified.” Prepare a 30-second story.',
      'Court, medical and many professional Hindi tasks need certified people. Keep reading widely, revisit your glossary weekly and go on to HIND 302.',
    ],
    words: [
      { term: 'पोर्टफ़ोलियो (porṭfoliyo)', means: 'portfolio', say: 'port-fo-li-o' },
      { term: 'रिज़्यूमे (rizyūme)', means: 'résumé', say: 'rez-yoo-may' },
      { term: 'साक्षात्कार (sākṣātkār)', means: 'interview', say: 'saak-shaat-kaar' },
      { term: 'अनुभव (anubhav)', means: 'experience', say: 'u-nu-bhuv' },
      { term: 'कौशल (kauśal)', means: 'skill', say: 'kaw-shul' },
      { term: 'अभ्यास (abhyās)', means: 'practice', say: 'ub-yaas' },
      { term: 'प्रगति (pragati)', means: 'progress', say: 'pru-gu-ti' },
      { term: 'लक्ष्य (lakṣya)', means: 'goal', say: 'luk-shyuh' },
      { term: 'दिखाना (dikhānā)', means: 'to show', say: 'di-khaa-naa' },
      { term: 'परिचय (parichay)', means: 'introduction', say: 'pu-ri-chuy' },
    ],
    homework: {
      deed: 'Finish and share your Hindi portfolio; write your résumé line',
      how: '1. Put everything in one folder: a two-sentence cover page, your notes on the three texts with their links and short quotes only, the glossary, your five जो-sentences and five pairs, the recording and the fix log. 2. Remove anything private and check every source is credited. 3. Make a view-only link, a PDF or a printout. 4. Write a résumé entry of three bullets, each starting with a verb, with “self-assessed” on your level. 5. Write your 30-second interview answer and say it aloud twice. 6. Show the folder to one real person and ask what they would change. 7. Choose your next reading: a story, a page or a film. Keep the folder: it is yours.',
      link: 'https://hi.wikisource.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which of these Hindi words came from English, written by ear?',
    replies: ['प्रश्न', 'दुकान', 'स्टेशन', 'विद्यालय'],
    right: 2,
    why: 'स्टेशन is “station.” प्रश्न and विद्यालय are Sanskrit-based, and दुकान is Persian-Arabic.',
  },
  {
    ask: 'Which pair shows the formal word first and the everyday word second, for “friend”?',
    replies: ['दोस्त / मित्र', 'मित्र / दोस्त', 'ख़बर / समाचार', 'सवाल / प्रश्न'],
    right: 1,
    why: 'मित्र is the formal Sanskrit-based word and दोस्त the everyday Persian one. The others show the pairs the other way round, or are other pairs.',
  },
  {
    ask: 'A notice says: “जो लोग समय पर आएँगे, उन्हें चाय मिलेगी।” Who gets tea?',
    replies: ['Those who arrive on time', 'Those who arrive late', 'Nobody, the tea is finished', 'Only the staff'],
    right: 0,
    why: 'जो लोग समय पर आएँगे is “the people who will come on time,” and उन्हें is the plural partner: “to them tea will come.”',
  },
  {
    ask: 'Complete the sentence: जिसने मेहनत की, ___ फल मिला।',
    replies: ['वे', 'जिसे', 'वह', 'उसे'],
    right: 3,
    why: 'मिला takes “to him” (को), and the partner of जिसने in that role is उसे. वह could not stand before मिला here.',
  },
  {
    ask: 'Which pair of hinge words means “where … there”?',
    replies: ['जब … तब', 'जैसा … वैसा', 'जहाँ … वहाँ', 'जितना … उतना'],
    right: 2,
    why: 'जहाँ is “where” and वहाँ “there.” जब … तब is time, जैसा … वैसा is manner and जितना … उतना is amount.',
  },
  {
    ask: 'Why is it “मैंने रोटी खा ली” and not “खा लिया”?',
    replies: ['The helper ली agrees with रोटी, which is feminine', 'ली is the form for “I” in every sentence', 'The word ने always needs ली', 'खा is a feminine verb'],
    right: 0,
    why: 'With ने, the verb agrees with the thing. रोटी is feminine, so लेना becomes ली. With खाना, masculine, it would be लिया.',
  },
  {
    ask: 'Which sentence says “My friend fell asleep”?',
    replies: ['मेरे दोस्त ने सो लिया', 'मेरा दोस्त सो गया', 'मेरा दोस्त सो दिया', 'मेरा दोस्त सो जाना'],
    right: 1,
    why: 'सोना is intransitive and the change happens to him: the helper जाना and no ने. सो गया is “fell asleep.”',
  },
  {
    ask: 'You want to say “Please tell me the way.” Which is the best pair?',
    replies: ['रास्ता बता लीजिए', 'रास्ता बता जाइए', 'रास्ता बता गया', 'रास्ता बता दीजिए'],
    right: 3,
    why: 'The telling goes out to you, so देना: बता दीजिए. लीजिए would make it “tell it to yourself,” and the other two are not requests.',
  },
  {
    ask: 'A headline says “आज खुलेगा नया पुल.” What does it say?',
    replies: ['A bridge was closed yesterday', 'The old bridge will close', 'The new bridge opens today', 'A new bridge is planned'],
    right: 2,
    why: 'खुलेगा is the future of “opens,” and आज is “today.” Headlines often use the future for what is about to happen.',
  },
  {
    ask: 'A friend texts: “Main thodi der mein aa raha hoon.” What is the friend saying?',
    replies: ['I will be there shortly', 'I came a while ago', 'I am not coming', 'I left a while ago'],
    right: 0,
    why: 'थोड़ी देर में is “in a little while,” and आ रहा हूँ is “I am coming.” In Roman Hindi, read by sound.',
  },
  {
    ask: 'In “त्योहार पर ख़रीदारी बढ़ी,” the new word ख़रीदारी has a dot under ख. Which stock is it, and what is a fair first guess?',
    replies: ['Sanskrit-based; a festival', 'Persian-Arabic; buying or shopping', 'English; a market', 'Persian-Arabic; a sweet'],
    right: 1,
    why: 'The dot points to Persian-Arabic, and the ending ‑दारी is like दुकानदार. “Buying” is a fair guess, to be checked in a dictionary.',
  },
  {
    ask: 'Fill the gap: “___ लड़की का बैग लाल है, वह मेरी बहन है।”',
    replies: ['जो', 'जिन', 'जिसे', 'जिस'],
    right: 3,
    why: 'Before का, जो bends to जिस for one person. जिन is the plural, and जिसे means “to whom.”',
  },
  {
    ask: 'Pick the correct sentence for “I wrote out both letters”:',
    replies: ['मैंने दोनों चिट्ठियाँ लिख दीं', 'मैंने दोनों चिट्ठियाँ लिख दिया', 'मैंने दोनों चिट्ठियाँ लिख गईं', 'मैंने दोनों चिट्ठियाँ लिख लिया'],
    right: 0,
    why: 'चिट्ठियाँ is feminine and plural, so the helper is दीं. A जाना helper such as गईं never goes with ने.',
  },
  {
    ask: 'A chat says “Kal main aaunga.” When is the writer coming?',
    replies: ['Yesterday', 'Next week', 'Tomorrow', 'Right now'],
    right: 2,
    why: 'Aaunga is future, so kal is tomorrow. With a past verb, such as aaya tha, kal would be yesterday.',
  },
  {
    ask: 'A school notice says: “जिन्होंने शुल्क जमा नहीं किया है, वे शुक्रवार तक जमा कर दें.” What do you tell the coordinator?',
    replies: ['Everyone must pay on Friday', 'Parents who have not paid should pay by Friday', 'Parents who have paid should come on Friday', 'The fee has been cancelled'],
    right: 1,
    why: 'जिन्होंने … नहीं किया है is “those who have not paid,” शुक्रवार तक is “by Friday,” and कर दें is a polite request.',
  },
  {
    ask: 'A customer writes “6 samose aaj shaam 5 baje tak bhej dena.” Which row of the order sheet is right?',
    replies: ['6 samosas, tomorrow, 5 PM', '5 samosas, today, 6 PM', '6 samosas, five days from now', '6 samosas, today, by 5 PM'],
    right: 3,
    why: 'Six is the number, aaj is today, shaam is evening and 5 baje tak is “by 5.” The other rows mix up the number and the hour.',
  },
  {
    ask: 'A headline says “सूत्रों के अनुसार रेल किराया बढ़ सकता है.” How do you put it in a brief?',
    replies: ['Unconfirmed: rail fares may rise, per unnamed sources', 'Confirmed: rail fares will rise', 'Rail fares have already risen', 'Rail fares will fall'],
    right: 0,
    why: 'सूत्रों के अनुसार means unnamed sources, and सकता है means “may.” A faithful brief keeps both: it is unconfirmed.',
  },
  {
    ask: 'A headline says the price of onions rose from 40 rupees to 50 rupees a kilo. What percent rise is that?',
    replies: ['10 percent', '20 percent', '25 percent', '50 percent'],
    right: 2,
    why: 'The rise is 10 rupees. Divide by the old price: 10 ÷ 40 = 0.25, which is 25 percent.',
  },
  {
    ask: 'A form shows जन्म तिथि: ०४/०९/२००३. Which date is that?',
    replies: ['9 April 2003', '4 September 2003', '4 September 2013', '3 September 2004'],
    right: 1,
    why: 'In India the day comes first: day 04, month 09, year 2003. That is 4 September 2003.',
  },
  {
    ask: 'Before you show your reading portfolio, how do you best check your glossary?',
    replies: ['Trust the first result you find', 'Delete every row you doubt', 'Add more rows and stop checking', 'Sample rows against a second source and ask a Hindi speaker about two'],
    right: 3,
    why: 'A spot-check gives you an error rate, and a second reader catches what you cannot. Then you fix the most common errors.',
  },
];
