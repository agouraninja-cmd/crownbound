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
];
