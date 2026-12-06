// HIND 202 — Opinions & Plans in Hindi. Professor Raghav Awasthi, the Peacock Room
// in the Marigold Pavilion. The second intermediate Hindi class: the future
// (जाऊँगा, जाएगी, जाएँगे; करूँगा, मिलेंगे; होगा), the “to me” frame of likes and
// needs (मुझे चाय पसंद है, मैं सीखना चाहता हूँ, मुझे जाना है, with the infinitive
// agreeing with its object: मुझे चिट्ठी लिखनी है), opinions and comparison (मुझे
// लगता है कि, से “than”, सबसे), and “if”, “maybe” and “shall we?” (अगर … तो, शायद,
// चलें?). It builds on HIND 201: था / थी, the habit, गया, the ने rule, and the
// connectors; HIND 103’s “मुझे … चाहिए” and HIND 104’s oblique before से. The
// subjunctive appears only as the “we” form (चलें, पिएँ) used for “shall we?”.
// Romanization as in HIND 101: a bar over a vowel is long, ṅ the nasal hum, ṭ ḍ the
// curled-tongue t and d, ṛ the flapped r. A `say` line gives the romanization first
// and then a plain-letter respelling, a nasal vowel written (n). Standard Hindi of
// the north. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

// Typed Roman spellings of Hindi vary a lot (hain / hai, jaunga / jaoonga).
// rom() lays them side by side: each part is one word or alternatives joined by
// “|”, and every way through is a form to accept. dv() gives a Devanagari answer
// with and without its dots (nukta) and its moon-dot (ँ for ं), and with the older
// spelling of a verb's ending (गये, गयी for गए, गई), as people type it.
const rom = (...parts) =>
  parts.reduce((all, part) => all.flatMap((a) => part.split('|').map((b) => (a ? `${a} ${b}` : b))), ['']);
const dots = (s) => [s, s.replace(/़/g, ''), s.replace(/ँ/g, 'ं'), s.replace(/़/g, '').replace(/ँ/g, 'ं')];
const dv = (...list) =>
  [...new Set(list.flatMap((s) => dots(s).flatMap((d) => [d, d.replace(/(\S)ए/g, '$1ये').replace(/(\S)ई/g, '$1यी')])))];

const MAIN = 'main|mai|mein';
const HAIN = 'hain|hai|hein';
const KAL = 'kal|kul';
const MUJHE = 'mujhe|mujhay';
const BAZAR = 'bazaar|bazar|baazar';
const JAUNGA = 'jaunga|jaoonga|jaaunga|jaungi|jaoongi|jaaungi';
const HINDI = 'hindi|hindee';
const NAHI = 'nahin|nahi|nahee';
// acc(devanagari answers, ...roman word-lists): every answer to take, with the dots and the older spellings
const acc = (devs, ...roms) => [...dv(...devs), ...roms.flatMap((r) => rom(...r))];

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hind202-1',
    title: 'The future: जाऊँगा, जाएगी, जाएँगे',
    minutes: 14,
    goals: [
      'Build the future: जाऊँगा, जाएगी, जाएँगे, करूँगा, मिलेंगे',
      'Say what will happen with होगा and name the days of the week',
      'Ask and answer plans: आप कब आएँगे? तुम कल क्या करोगे?',
    ],
    steps: [
      {
        say: 'नमस्ते! Last class you told stories about the past. Today you look forward: what will you do, and when?',
        board: {
          title: 'HIND 202 · The future',
          lines: [
            'मैं कल जाऊँगा।   I will go tomorrow. (a man)',
            'वह कल जाएगी।   She will go tomorrow.',
            'हम कल जाएँगे।   We will go tomorrow.',
            'कल  tomorrow · अगले हफ़्ते  next week',
          ],
        },
      },
      { say: 'The future has three parts: the root of the verb, an ending that matches who is acting, and गा. Take जाना, “to go.” Its root is जा.' },
      {
        say: 'The ending changes with the person: ऊँ for “I,” ए for he, she or it, ओ for तुम, एँ for we, you (polite) and they. Then गा, गी or गे.',
        board: {
          title: 'जाना, the future',
          lines: [
            'मैं      जाऊँगा / जाऊँगी',
            'वह, यह   जाएगा / जाएगी',
            'तुम      जाओगे / जाओगी',
            'हम, वे, आप   जाएँगे / जाएँगी',
            'गा · गे male   |   गी female (one or several)',
          ],
        },
      },
      { phrase: { text: 'मैं कल बाज़ार जाऊँगा', say: 'maiṅ kal bāzār jāūṅgā · mai(n) kul baa-zaar jaa-oo(n)-gaa', means: 'I will go to the market tomorrow (a man)' } },
      { speak: { text: 'मैं कल बाज़ार जाऊँगी', say: 'maiṅ kal bāzār jāūṅgī · mai(n) kul baa-zaar jaa-oo(n)-gee', means: 'I will go to the market tomorrow (a woman)' } },
      { say: 'Now कल means “tomorrow.” You know the rule from HIND 201: the verb decides. A past verb makes it yesterday, and a future verb makes it tomorrow.' },
      {
        say: 'The endings are the same for every verb. Only the root changes. A root that ends in a consonant writes them as vowel signs, not full vowels.',
        board: {
          title: 'Same endings, new roots',
          lines: [
            'मैं · वह · तुम · हम/आप/वे',
            'आना:   आऊँगा · आएगा · आओगे · आएँगे',
            'खाना:  खाऊँगा · खाएगा · खाओगे · खाएँगे',
            'करना:  करूँगा · करेगा · करोगे · करेंगे',
            'मिलना: मिलूँगा · मिलेगा · मिलोगे · मिलेंगे',
          ],
        },
      },
      { say: 'After a root ending in a vowel (जा, आ, खा), the ending’s vowel is written in full: जाऊँगा. After a consonant (कर, मिल, रह), as a sign: करूँगा, रहेंगे.' },
      {
        check: {
          ask: 'A woman says: “Tomorrow I will do my homework.” Which verb is hers? कल मैं होमवर्क ___।',
          replies: ['करूँगा', 'करेगी', 'करूँगी'],
          right: 2,
          why: 'करूँ- is the “I” ending, and a woman takes गी: करूँगी. करूँगा would be a man, and करेगी is “she will do.”',
        },
      },
      { say: 'होना, “to be, to happen,” is special: मैं हूँगा (also होऊँगा), वह होगा, तुम होगे, हम होंगे. वह कल घर पर होगा means “He will be at home tomorrow.”' },
      { phrase: { text: 'वह कल घर पर होगा', say: 'vah kal ghar par hogā · vuh kul ghur par ho-gaa', means: 'He will be at home tomorrow' } },
      { say: 'And the weather uses it too: कल बारिश होगी, “It will rain tomorrow.” बारिश होगी is rain-will-happen. We will use that again.' },
      { say: 'Politeness takes the plural, as always. आप कब आएँगे? is “When will you come?” to a man. To a woman, आप कब आएँगी? To a friend: तुम कब आओगे?' },
      { phrase: { text: 'आप कब आएँगे?', say: 'āp kab āeṅge? · aap kub aa-eh(n)-geh', means: 'When will you come? (polite, to a man)' } },
      { speak: { text: 'हम कल मिलेंगे', say: 'ham kal mileṅge · hum kul mi-leh(n)-geh', means: 'We will meet tomorrow' } },
      { speak: { text: 'तुम कल क्या करोगे?', say: 'tum kal kyā karoge? · tum kul kyaa ka-ro-geh', means: 'What will you do tomorrow?' } },
      {
        check: {
          ask: 'Which sentence says “We will meet tomorrow”?',
          replies: ['हम कल मिले', 'हम कल मिलेंगे', 'हम कल मिलता हूँ'],
          right: 1,
          why: 'Root मिल, the “we” ending ें, and गे: मिलेंगे. हम कल मिले uses the past, and the third does not agree with हम.',
        },
      },
      { say: 'Two small things. Not: नहीं goes before the verb, मैं कल नहीं आऊँगा. And the future has no ने. You say मैं फ़िल्म देखूँगा, never मैंने फ़िल्म देखूँगा.' },
      {
        say: 'To place it on the calendar you need the days. For “on Monday,” add को: सोमवार को. Later is बाद में, and next week is अगले हफ़्ते.',
        board: {
          title: 'Days of the week',
          lines: [
            'सोमवार Mon · मंगलवार Tue · बुधवार Wed',
            'गुरुवार Thu · शुक्रवार Fri',
            'शनिवार Sat · रविवार Sun',
            'सोमवार को मैं जाऊँगा।   On Monday I will go.',
            'अगले हफ़्ते  next week · बाद में  later',
          ],
        },
      },
      { phrase: { text: 'शनिवार को हम मिलेंगे', say: 'śanivār ko ham mileṅge · sha-ni-vaar ko hum mi-leh(n)-geh', means: 'We will meet on Saturday' } },
      {
        check: {
          ask: 'Which sentence says “On Friday we will go to the temple”?',
          replies: ['शुक्रवार को हम मंदिर जाएँगे', 'शुक्रवार को हम मंदिर गए', 'शुक्रवार में हम मंदिर जाएँगे'],
          right: 0,
          why: 'को puts it on the day, and जाएँगे is the “we will go” future. गए is the past, and में would mean “inside Friday.”',
        },
      },
      { say: 'The best way to practice the future is to keep a plan. I keep my week on a planner on the demonstration table. Come and read it.' },
      {
        lab: {
          title: 'My weekly planner',
          at: 0,
          intro: 'Come to the demonstration table. My weekly planner is open there. Read each line and say it in the future.',
          steps: [
            { do: 'Read the planner', see: 'One line a day, in Hindi: बुधवार — बाज़ार. शनिवार — दोस्त से मिलना. रविवार — आराम (rest). सोमवार — दादी को फ़ोन.' },
            {
              do: 'Say the Wednesday plan',
              ask: 'The planner says बुधवार — बाज़ार. How do you say you will go there?',
              replies: ['मैं बुधवार को बाज़ार गया', 'मैं बुधवार को बाज़ार जाता था', 'मैं बुधवार को बाज़ार जाऊँगा'],
              right: 2,
              why: 'A plan is the future: जाऊँगा, with को after the day. गया is past, and जाता था is “used to go.”',
            },
            {
              do: 'Say the Saturday plan',
              ask: 'Saturday: दोस्त से मिलना. Which sentence is your own plan, as a man?',
              replies: ['शनिवार को मैं दोस्त से मिला', 'शनिवार को मैं दोस्त से मिलूँगा', 'शनिवार को वह दोस्त से मिलेगा'],
              right: 1,
              why: 'It is your own plan, so the “I” ending: मिलूँगा. मिला is the past, and मिलेगा is “he will meet.”',
            },
            {
              do: 'Say the Sunday plan',
              ask: 'Sunday: आराम. Which says “On Sunday I will rest”? (आराम करना is to rest.)',
              replies: ['रविवार को मैं आराम करूँगा', 'रविवार को मैं आराम किया', 'रविवार को मैं आराम करता था'],
              right: 0,
              why: 'The future of करना with मैं is करूँगा. आराम किया would need मैंने, and करता था is “used to rest.”',
            },
            {
              do: 'Ask a friend about his week',
              ask: 'Ask a male friend: “What will you do on Sunday?”',
              replies: ['रविवार को तुम क्या करोगे?', 'रविवार को तुम क्या किया?', 'रविवार को तुम क्या करता है?'],
              right: 0,
              why: 'तुम takes the ओ ending in the future: करोगे. The other two use the wrong tense or do not agree with तुम.',
            },
          ],
          record: 'In Hindi, write what you will do on three days of the coming week, with the day and को.',
          after: 'A plan is the future in action. Say your own week this way and the tense becomes a habit.',
        },
      },
      { listen: { text: 'वह कल दिल्ली जाएगी', ask: 'What did you hear?', replies: ['She will go to Delhi tomorrow', 'She went to Delhi yesterday', 'He will go to Delhi tomorrow'], right: 0, why: 'जाएगी is the future, feminine: “she will go.” गई would be the past, and जाएगा would be a man.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Tomorrow I will go to the market.', accept: [...dv('मैं कल बाज़ार जाऊँगा', 'मैं कल बाज़ार जाऊँगी', 'कल मैं बाज़ार जाऊँगा', 'कल मैं बाज़ार जाऊँगी', 'कल बाज़ार जाऊँगा', 'कल बाज़ार जाऊँगी', 'मैं कल बाजार जाउँगा', 'मैं कल बाजार जाउंगा'), ...rom(MAIN, KAL, BAZAR, JAUNGA), ...rom(KAL, MAIN, BAZAR, JAUNGA), ...rom(KAL, BAZAR, JAUNGA)], hint: 'main kal bazaar …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): We will meet on Saturday.', accept: [...dv('हम शनिवार को मिलेंगे', 'हम शनिवार को मिलेंगी', 'शनिवार को हम मिलेंगे', 'शनिवार को हम मिलेंगी'), ...rom('hum|ham', 'shanivar|shanivaar|shaniwar|shaniwaar', 'ko', 'milenge|milengi'), ...rom('shanivar|shanivaar|shaniwar|shaniwaar', 'ko', 'hum|ham', 'milenge|milengi')], hint: 'ham shanivar ko …' } },
      { note: { prompt: 'In Hindi, write your plan for the next three days, one line a day: the day with को, then what you will do. Use the future.', example: 'सोमवार को मैं स्कूल जाऊँगा। मंगलवार को मैं दोस्त से मिलूँगा।' } },
      { pause: PAUSE },
    ],
    recap: [
      'The future is root + a person ending + गा: जाऊँगा, जाएगा, जाओगे, जाएँगे. गा and गे are male, and गी is female, one or several.',
      'After a vowel root the ending is written in full vowels (जाऊँगा, खाएगा), after a consonant root as signs (करूँगा, मिलेंगे). होना is होगा, होंगे.',
      'कल is “tomorrow” with a future verb. For a day, add को: सोमवार को. The future has no ने, and नहीं goes before the verb.',
      'Ask plans with कब and क्या: आप कब आएँगे? तुम कल क्या करोगे?',
    ],
    words: [
      { term: 'कल (kal)', means: 'tomorrow (with a future verb)', say: 'kul' },
      { term: 'जाऊँगा / जाऊँगी (jāūṅgā / jāūṅgī)', means: 'I will go (male / female)', say: 'jaa-oo(n)-gaa / jaa-oo(n)-gee' },
      { term: 'जाएगा / जाएगी (jāegā / jāegī)', means: 'he / she will go', say: 'jaa-eh-gaa / jaa-eh-gee' },
      { term: 'जाएँगे (jāeṅge)', means: 'we, they, you (polite) will go', say: 'jaa-eh(n)-geh' },
      { term: 'करूँगा (karūṅgā)', means: 'I will do (male)', say: 'ka-roo(n)-gaa' },
      { term: 'मिलना (milnā)', means: 'to meet', say: 'mil-naa' },
      { term: 'होगा / होगी (hogā / hogī)', means: 'will be; will happen', say: 'ho-gaa / ho-gee' },
      { term: 'कब (kab)', means: 'when', say: 'kub' },
      { term: 'सोमवार (somvār)', means: 'Monday', say: 'sohm-vaar' },
      { term: 'शनिवार (śanivār)', means: 'Saturday', say: 'sha-ni-vaar' },
      { term: 'रविवार (ravivār)', means: 'Sunday', say: 'ra-vi-vaar' },
      { term: 'हफ़्ता (haftā)', means: 'week', say: 'huf-taa' },
      { term: 'बाद में (bād meṅ)', means: 'later', say: 'baad meh(n)' },
      { term: 'आराम (ārām)', means: 'rest', say: 'aa-raam' },
    ],
    homework: {
      deed: 'Write next week’s plan in Hindi, seven days, one line a day',
      how: 'Open your real calendar. For each of the next seven days write one Hindi sentence in the future: the day with को, then what you will really do, for example “बुधवार को मैं जिम जाऊँगा.” Use at least two verbs other than जाना. At the end of each day, tick off the ones you did and say aloud, in the past, what happened.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hind202-2',
    title: 'Likes, wants and musts: पसंद है, चाहता हूँ, जाना है',
    minutes: 14,
    goals: [
      'Say what you like: मुझे चाय पसंद है, मुझे समोसे पसंद हैं',
      'Say what you want to do: मैं हिंदी सीखना चाहता हूँ',
      'Say what you must do: मुझे कल जाना है, मुझे चिट्ठी लिखनी है',
    ],
    steps: [
      {
        say: 'Plans come from three things: what you like, what you want and what you have to do. Hindi says all three in a way that will feel backwards.',
        board: {
          title: 'HIND 202 · Likes, wants, musts',
          lines: [
            'मुझे चाय पसंद है।   I like tea.',
            'मैं चाय पीना चाहता हूँ।   I want to drink tea.',
            'मुझे आज जाना है।   I have to go today.',
          ],
        },
      },
      { say: 'In HIND 103, मुझे चाय चाहिए: “to me, tea is needed.” Hindi likes this frame. Liking is the same: “to me, tea is liked.”' },
      {
        say: 'The person who likes takes the “to” form, the thing liked comes next, then पसंद है. Here are the “to” forms: you know मुझे.',
        board: {
          title: 'Liking: the “to” form',
          lines: [
            'मुझे चाय पसंद है।   I like tea.',
            'मैं → मुझे · तुम → तुम्हें · आप → आपको',
            'वह → उसे · वे → उन्हें · हम → हमें',
            'तुम्हें / आपको क्या पसंद है?',
          ],
        },
      },
      { phrase: { text: 'मुझे चाय पसंद है', say: 'mujhe chāy pasand hai · mu-jheh chaay pa-sund hai', means: 'I like tea' } },
      { speak: { text: 'आपको क्या पसंद है?', say: 'āpko kyā pasand hai? · aap-ko kyaa pa-sund hai', means: 'What do you like? (polite)' } },
      { say: 'For “me too,” say मुझे भी. A friend says मुझे चाय पसंद है; you say मुझे भी! भी is “also,” and it sits right after the person.' },
      { say: 'Look at है. It matches the thing liked, not the person. One thing: है. Several things: हैं. मुझे समोसे पसंद हैं. Negative: मुझे चाय पसंद नहीं है.' },
      { phrase: { text: 'मुझे समोसे पसंद हैं', say: 'mujhe samose pasand haiṅ · mu-jheh sa-mo-seh pa-sund hai(n)', means: 'I like samosas' } },
      {
        check: {
          ask: 'You love samosas (plural). Which sentence is right?',
          replies: ['मुझे समोसे पसंद है', 'मैं समोसे पसंद हूँ', 'मुझे समोसे पसंद हैं'],
          right: 2,
          why: 'The thing liked, समोसे, is plural, so हैं. मैं … हूँ does not use the “to me” frame, and है is for one thing.',
        },
      },
      {
        say: 'A second way is अच्छा लगता है, “seems good to me.” Here the adjective and लगता both agree with the thing: अच्छा लगता है, अच्छी लगती है.',
        board: {
          title: 'अच्छा लगता है',
          lines: [
            'मुझे यह गाना अच्छा लगता है।   (गाना m.)',
            'मुझे हिंदी अच्छी लगती है।   (हिंदी f.)',
            'मुझे ये फ़िल्में अच्छी लगती हैं।  (f. plural)',
          ],
        },
      },
      {
        say: 'Wanting is different. Here the person is the doer, so the verb agrees with the person. Want + verb in -ना: चाहता हूँ for a man, चाहती हूँ for a woman.',
        board: {
          title: 'Wanting to do something',
          lines: [
            'मैं हिंदी सीखना चाहता हूँ।   I want to learn Hindi.',
            'वह घर जाना चाहती है।   She wants to go home.',
            'हम फ़िल्म देखना चाहते हैं।   We want to see a film.',
            'a thing:  मुझे चाय चाहिए · an action:  चाहता हूँ',
          ],
        },
      },
      { phrase: { text: 'मैं हिंदी सीखना चाहता हूँ', say: 'maiṅ hindī sīkhnā chāhtā hūṅ · mai(n) hin-dee seekh-naa chaah-taa hoo(n)', means: 'I want to learn Hindi (a man)' } },
      { speak: { text: 'मैं घर जाना चाहती हूँ', say: 'maiṅ ghar jānā chāhtī hūṅ · mai(n) ghur jaa-naa chaah-tee hoo(n)', means: 'I want to go home (a woman)' } },
      {
        check: {
          ask: 'Which sentence says “I want to read a book”?',
          replies: ['मैं किताब पढ़ना चाहता हूँ', 'मुझे किताब पढ़ना पसंद है', 'मैं किताब पढ़ता हूँ'],
          right: 0,
          why: 'चाहता हूँ + -ना is “want to.” The second says “I like reading books,” and the third is “I read books,” a habit.',
        },
      },
      { say: 'Now musts. मुझे + the verb in -ना + है. “To me, going is.” मुझे कल जाना है means “I have to go tomorrow.” It is a mild must, often just “I need to.”' },
      {
        say: 'With a thing, the -ना verb matches it, as the ने verbs did in HIND 201: -ना for one masculine thing, -ने for several, -नी for feminine: लिखनी है.',
        board: {
          title: 'Must + a thing: the verb matches it',
          lines: [
            'मुझे खाना बनाना है।   I have to cook. (खाना m.)',
            'मुझे चिट्ठी लिखनी है।   I have to write a letter. (f.)',
            'मुझे दो किताबें पढ़नी हैं।   I have to read two books.',
            'तुम्हें क्या करना है?   What do you have to do?',
          ],
        },
      },
      { say: 'Careful. With चाहता हूँ the verb stays -ना: मैं चिट्ठी लिखना चाहता हूँ. Matching is for “must.” In casual speech many say लिखना है too.' },
      { say: 'Should: मुझे जाना चाहिए is “I should go.” आपको आराम करना चाहिए: “You should rest.” Past: मुझे जाना था, “I had to go.”' },
      { phrase: { text: 'मुझे कल जाना है', say: 'mujhe kal jānā hai · mu-jheh kul jaa-naa hai', means: 'I have to go tomorrow' } },
      { speak: { text: 'मुझे खाना बनाना है', say: 'mujhe khānā banānā hai · mu-jheh khaa-naa ba-naa-naa hai', means: 'I have to cook' } },
      {
        check: {
          ask: 'Which says “I have to write a letter” in careful, standard Hindi? (चिट्ठी is feminine.)',
          replies: ['मुझे चिट्ठी लिखना है', 'मुझे चिट्ठी लिखनी है', 'मैं चिट्ठी लिखना चाहता हूँ'],
          right: 1,
          why: 'It is a must, so मुझे, and the verb matches the feminine letter: लिखनी है. The first leaves it unmatched, which you hear in casual talk. The third says “want.”',
        },
      },
      { say: 'Let us try these on a real guest. Sarla Aunty has the tea ready on the courtyard swing, and she will ask you what you like. Go and sit.' },
      {
        lab: {
          title: 'Tea on the swing',
          at: 1,
          intro: 'Come and sit on the swing. Sarla Aunty is pouring chai, and she wants to know what you like.',
          steps: [
            { do: 'Take the cup', see: 'Sarla Aunty pours chai and holds out two plates, samosas and jalebi. “तुम्हें क्या पसंद है, बेटा?” (What do you like, dear?)' },
            {
              do: 'Say you love jalebi',
              ask: 'You love jalebi. Which reply is right?',
              replies: ['मुझे जलेबी पसंद हैं', 'मुझे जलेबी पसंद हूँ', 'मुझे जलेबी पसंद है'],
              right: 2,
              why: 'Jalebi as a food is one thing, so है. हैं is for several, and हूँ does not go with the “to me” frame.',
            },
            {
              do: 'Ask for another samosa',
              ask: 'You want another samosa. Which sentence says so?',
              replies: ['मैं एक और समोसा खाता हूँ', 'मैं एक और समोसा खाना चाहता हूँ', 'मैंने एक और समोसा खाया'],
              right: 1,
              why: 'चाहता हूँ + -ना is “want to.” The first is a habit, “I eat another samosa,” and the third is the past, “I ate another samosa.”',
            },
            {
              do: 'Say you must leave',
              ask: 'You have a class soon. Say: “I have to go now.”',
              replies: ['मुझे अब जाना है', 'मैं अब जाना है', 'मुझे अब जाना चाहता हूँ'],
              right: 0,
              why: 'A must is मुझे + -ना + है. The second leaves out मुझे, and the third mixes the must frame with “want.”',
            },
            { do: 'Hear her reply', see: 'Aunty sighs and smiles: “ठीक है, बेटा. पर कल फिर आना!” (All right, dear. But come again tomorrow!)' },
          ],
          record: 'In Hindi, write three sentences: one thing you like, one thing you want to do and one thing you have to do today.',
          after: 'Liking, wanting, having to. These three get you through most of a day’s conversation.',
        },
      },
      { listen: { text: 'मुझे कल जल्दी उठना है', ask: 'What must the speaker do?', replies: ['Get up early tomorrow', 'Get up late yesterday', 'Wants to sleep early'], right: 0, why: 'मुझे … उठना है is a must: “I have to get up.” जल्दी is “early” and कल, with a must, is tomorrow.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I like Hindi films.', accept: [...dv('मुझे हिंदी फ़िल्में पसंद हैं', 'हिंदी फ़िल्में मुझे पसंद हैं', 'मुझे हिन्दी फ़िल्में पसंद हैं', 'मुझे हिंदी फिल्में पसंद हैं', 'मुझे हिन्दी फिल्में पसंद हैं', 'मुझे हिंदी फ़िल्में अच्छी लगती हैं', 'मुझे हिन्दी फ़िल्में अच्छी लगती हैं', 'मुझे हिंदी फिल्में अच्छी लगती हैं', 'मुझे हिंदी फ़िल्म पसंद है', 'मुझे हिन्दी फ़िल्म पसंद है', 'मुझे हिन्दी फिल्में अच्छी लगती हैं'), ...rom(MUJHE, HINDI, 'filmein|filmen|filmain|philmein|filme|filmen', 'pasand', HAIN), ...rom(HINDI, 'filmein|filmen|filmain|philmein|filme', MUJHE, 'pasand', HAIN), ...rom(MUJHE, HINDI, 'film', 'pasand', 'hai'), ...rom(MUJHE, HINDI, 'filmein|filmen|filmain|filme', 'achhi|acchi|achchi|achi', 'lagti|lagtee', HAIN)], hint: 'mujhe hindi filmein …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I want to go home.', accept: [...dv('मैं घर जाना चाहता हूँ', 'मैं घर जाना चाहती हूँ'), ...rom(MAIN, 'ghar', 'jana|jaana', 'chahta|chahtaa|chaahta|chahti|chaahti', 'hoon|hun|hu')], hint: 'main ghar jaana …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I have to go tomorrow.', accept: [...dv('मुझे कल जाना है', 'कल मुझे जाना है'), ...rom(MUJHE, KAL, 'jana|jaana', 'hai|hain'), ...rom(KAL, MUJHE, 'jana|jaana', 'hai|hain')], hint: 'mujhe kal …' } },
      { note: { prompt: 'In Hindi: three things you like, two you want to do and three you have to do this week. Use मुझे … पसंद है, चाहता / चाहती हूँ and मुझे … है.', example: 'मुझे चाय पसंद है। मैं हिंदी सीखना चाहता हूँ। मुझे कल जाना है।' } },
      { pause: PAUSE },
    ],
    recap: [
      'Likes use the “to me” frame: मुझे चाय पसंद है, मुझे समोसे पसंद हैं. है or हैं matches the thing liked. मुझे, तुम्हें, उसे, हमें, आपको, उन्हें.',
      'Wanting to do something uses the person as the doer: मैं हिंदी सीखना चाहता हूँ, मैं घर जाना चाहती हूँ.',
      'A must is मुझे … -ना है: मुझे कल जाना है. With a thing, the -ना matches it: मुझे चिट्ठी लिखनी है. “Should” is चाहिए: मुझे जाना चाहिए.',
      'अच्छा लगता है is a softer “like,” and its adjective matches the thing: मुझे हिंदी अच्छी लगती है.',
    ],
    words: [
      { term: 'पसंद (pasand)', means: 'liked; preference', say: 'pa-sund' },
      { term: 'मुझे (mujhe)', means: 'to me', say: 'mu-jheh' },
      { term: 'तुम्हें (tumheṅ)', means: 'to you (informal)', say: 'tum-heh(n)' },
      { term: 'उसे (use)', means: 'to him or her', say: 'u-seh' },
      { term: 'हमें (hameṅ)', means: 'to us', say: 'ha-meh(n)' },
      { term: 'उन्हें (unheṅ)', means: 'to them', say: 'un-heh(n)' },
      { term: 'अच्छा लगता है (acchā lagtā hai)', means: 'seems good to me; I like it', say: 'uch-chhaa lug-taa hai' },
      { term: 'चाहना (chāhnā)', means: 'to want', say: 'chaah-naa' },
      { term: 'चाहिए (chāhiye)', means: 'is wanted; should', say: 'chaa-hi-yeh' },
      { term: 'सीखना (sīkhnā)', means: 'to learn', say: 'seekh-naa' },
      { term: 'जाना है (jānā hai)', means: 'have to go', say: 'jaa-naa hai' },
      { term: 'चिट्ठी (chiṭṭhī)', means: 'letter (feminine)', say: 'chit-thee' },
      { term: 'खाना बनाना (khānā banānā)', means: 'to cook', say: 'khaa-naa ba-naa-naa' },
      { term: 'आराम करना (ārām karnā)', means: 'to rest', say: 'aa-raam kur-naa' },
    ],
    homework: {
      deed: 'Interview someone in Hindi: likes, wants and musts',
      how: 'Write six questions in Hindi to ask a friend or family member, two each about likes, wants and musts: तुम्हें क्या पसंद है? तुम क्या सीखना चाहते हो? तुम्हें आज क्या करना है? Ask them in English if they do not speak Hindi, then write their answers in Hindi in the “to me” frames. If you are alone, answer for yourself on paper.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hind202-3',
    title: 'I think that …: “मुझे लगता है कि”, comparing with से',
    minutes: 14,
    goals: [
      'Give an opinion: मुझे लगता है कि … and ask आपको क्या लगता है?',
      'Compare two things: हाथी चूहे से बड़ा है, वह मुझसे बड़ा है',
      'Say “the most” with सबसे, and agree or disagree politely',
    ],
    steps: [
      {
        say: 'A plan is nice. An opinion is better. Today: what you think, and how one thing compares with another.',
        board: {
          title: 'HIND 202 · I think that …',
          lines: [
            'मुझे लगता है कि यह सही है।   I think this is right.',
            'हाथी चूहे से बड़ा है।   An elephant is bigger than a mouse.',
            'यह सबसे अच्छा है।   This is the best.',
          ],
        },
      },
      { say: 'An opinion uses the “to me” frame again. लगता है is “it seems.” So मुझे लगता है कि is “it seems to me that,” and कि is “that.”' },
      {
        say: 'After कि, say your idea as a plain sentence. In this frame लगता है never changes, whoever you are. Only the idea after it has its own agreement.',
        board: {
          title: 'मुझे लगता है कि …',
          lines: [
            'मुझे लगता है कि वह सही है।',
            '   I think he is right.',
            'मुझे नहीं लगता कि यह महँगा है।',
            '   I don’t think this is expensive.',
            'आपको क्या लगता है?   What do you think?',
          ],
        },
      },
      { phrase: { text: 'मुझे लगता है कि वह सही है', say: 'mujhe lagtā hai ki vah sahī hai · mu-jheh lug-taa hai ki vuh sa-hee hai', means: 'I think he is right' } },
      { speak: { text: 'आपको क्या लगता है?', say: 'āpko kyā lagtā hai? · aap-ko kyaa lug-taa hai', means: 'What do you think? (polite)' } },
      {
        say: 'More ways to give an opinion, and to answer one. You can disagree without any trouble, if you do it softly.',
        board: {
          title: 'Opinions and answers',
          lines: [
            'मेरी राय में …   in my opinion',
            'मेरे ख़याल से …   in my view',
            'आप सही कहते हैं।   You are right.',
            'मैं सहमत हूँ।   I agree.',
            'मुझे ऐसा नहीं लगता।   I don’t think so.',
          ],
        },
      },
      { say: 'To disagree gently, agree first. आप सही कहते हैं, लेकिन मुझे लगता है कि … means “You are right, but I think that …” It sounds polite.' },
      { say: 'Give your reason with क्योंकि, from HIND 201: मुझे यह फ़िल्म पसंद है क्योंकि गाने अच्छे हैं. An opinion with a reason is a real opinion.' },
      { phrase: { text: 'आप सही कहते हैं', say: 'āp sahī kahte haiṅ · aap sa-hee kah-teh hai(n)', means: 'You are right (polite)' } },
      {
        check: {
          ask: 'A friend says the new song is the best. You don’t agree. Which polite reply fits?',
          replies: ['आप सही कहते हैं', 'मैं सहमत हूँ', 'मुझे ऐसा नहीं लगता'],
          right: 2,
          why: 'मुझे ऐसा नहीं लगता is “I don’t think so,” a soft disagreement. The other two say you agree.',
        },
      },
      { say: 'Now comparing. English puts “than” between the two things. Hindi puts से after the second: “elephant mouse-than big is.”' },
      {
        say: 'The adjective agrees with the FIRST thing: बड़ा, बड़ी, बड़े. And the second thing bends before से, like कमरा → कमरे in HIND 104.',
        board: {
          title: 'A से B + adjective',
          lines: [
            'हाथी चूहे से बड़ा है।   (चूहा → चूहे)',
            'सोना चाँदी से महँगा है।   Gold costs more than silver.',
            'यह दुकान उस दुकान से सस्ती है।   (f.)',
            'The adjective follows the FIRST thing.',
          ],
        },
      },
      { phrase: { text: 'हाथी चूहे से बड़ा है', say: 'hāthī chūhe se baṛā hai · haa-thee choo-heh seh buh-raa hai', means: 'An elephant is bigger than a mouse' } },
      { speak: { text: 'यह दुकान उस दुकान से सस्ती है', say: 'yah dukān us dukān se sastī hai · yeh du-kaan us du-kaan seh sus-tee hai', means: 'This shop is cheaper than that shop' } },
      {
        say: 'With people and pronouns, से joins on: मुझसे, तुमसे, उससे, इससे, आपसे, हमसे, उनसे. And ज़्यादा is “more,” कम “less.”',
        board: {
          title: 'से joins the pronoun',
          lines: [
            'वह मुझसे बड़ा है।   He is older than me.',
            'मैं तुमसे छोटी हूँ।   I am younger than you. (a woman)',
            'यह उससे ज़्यादा महँगा है।   This costs more than that.',
            'मुझसे · तुमसे · उससे · इससे · आपसे',
          ],
        },
      },
      {
        check: {
          ask: 'Which says “This shop is cheaper than that shop”? (दुकान is feminine.)',
          replies: ['यह दुकान उस दुकान से सस्ता है', 'यह दुकान उस दुकान से सस्ती है', 'यह दुकान उस दुकान को सस्ती है'],
          right: 1,
          why: 'से is “than,” and the adjective agrees with the first thing, a feminine shop: सस्ती. को would not compare anything.',
        },
      },
      { say: 'ज़्यादा and कम stand before the adjective: ज़्यादा महँगा is “more expensive,” and कम महँगा is “less expensive.” Add से for “than.”' },
      {
        say: '“The most” is सबसे: literally “than all.” सबसे बड़ा is the biggest, and सबसे ज़्यादा is “most” as in “like it the most.”',
        board: {
          title: 'सबसे: than all',
          lines: [
            'सबसे बड़ा   the biggest',
            'यह सबसे अच्छी फ़िल्म है।   This is the best film.',
            'मुझे सबसे ज़्यादा चाय पसंद है।',
            '   I like tea the most.',
          ],
        },
      },
      { phrase: { text: 'मुझे सबसे ज़्यादा चाय पसंद है', say: 'mujhe sabse zyādā chāy pasand hai · mu-jheh sub-seh zyaa-daa chaay pa-sund hai', means: 'I like tea the most' } },
      { speak: { text: 'मुझे लगता है कि वह सही है', say: 'mujhe lagtā hai ki vah sahī hai · mu-jheh lug-taa hai ki vuh sa-hee hai', means: 'I think he is right' } },
      {
        check: {
          ask: 'Which says “The girl is younger than the boy”? (छोटा, छोटी = younger, small.)',
          replies: ['लड़की लड़के से छोटी है', 'लड़की लड़का से छोटी है', 'लड़की लड़के से छोटा है'],
          right: 0,
          why: 'लड़का bends to लड़के before से, and छोटी agrees with the first thing, the girl. The others leave लड़का unbent or use a masculine adjective.',
        },
      },
      { say: 'Imran, the poster painter, has a view on every poster on his wall, and he is not shy. Go and compare two of them with him.' },
      {
        lab: {
          title: 'Imran’s two posters',
          at: 2,
          intro: 'Come to the film posters. Imran has hung a new one and an old one side by side. Compare them, and give your opinion.',
          steps: [
            { do: 'Look at the two posters', see: 'On the left, a new poster, big and bright, of a love story. On the right, an old one, smaller and faded, of a village drama. Imran taps the left: “यह पोस्टर नया है।”' },
            {
              do: 'Compare their size',
              ask: 'Imran says “यह पोस्टर उस पोस्टर से बड़ा है,” tapping the left one. Which is bigger?',
              replies: ['The near one he is tapping (यह)', 'The far one (वह, उस)'],
              right: 0,
              why: 'यह is “this,” the near one, the first thing. “This is bigger than that” puts the first thing, the left poster, as the bigger.',
            },
            { do: 'Ask what he thinks', see: 'Imran smiles: “मुझे लगता है कि पुराने गाने सबसे अच्छे हैं।” (I think the old songs are the best.) It is his opinion, so मुझे लगता है कि.' },
            {
              do: 'Give your own view',
              ask: 'You think the old poster is more beautiful (सुंदर). Which sentence says so?',
              replies: ['मैं लगता है पुराना पोस्टर सुंदर है', 'मुझे लगता है कि पुराना पोस्टर ज़्यादा सुंदर है', 'मुझे लगता है कि पुराना पोस्टर ज़्यादा सुंदर हूँ'],
              right: 1,
              why: 'मुझे लगता है कि, then a plain sentence: पुराना पोस्टर ज़्यादा सुंदर है. The others break the मुझे frame or the agreement.',
            },
          ],
          record: 'In Hindi, write two sentences comparing two things in your room, and one opinion with मुझे लगता है कि.',
          after: 'With an opinion, a reason and a comparison, you can hold up your end of any friendly argument.',
        },
      },
      { listen: { text: 'मुझे लगता है कि यह फ़िल्म अच्छी है', ask: 'What does the speaker say?', replies: ['I think this film is good', 'I saw this film yesterday', 'I want to see this film'], right: 0, why: 'मुझे लगता है कि is “I think that,” and the idea is यह फ़िल्म अच्छी है, “this film is good.”' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I think that the tea is hot.', accept: [...dv('मुझे लगता है कि चाय गरम है', 'मुझे लगता है चाय गरम है', 'मुझे लगता है कि चाय गर्म है', 'मुझे लगता है चाय गर्म है'), ...rom(MUJHE, 'lagta|lagtaa', 'hai', 'ki|ke', 'chai|chay|chaay', 'garam|garm', 'hai|hain'), ...rom(MUJHE, 'lagta|lagtaa', 'hai', 'chai|chay|chaay', 'garam|garm', 'hai|hain')], hint: 'mujhe lagta hai ki …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): An elephant is bigger than a mouse.', accept: [...dv('हाथी चूहे से बड़ा है', 'हाथी चूहे से बड़ा होता है'), ...rom('haathi|hathi|haathee', 'chuhe|choohe|chuhay', 'se', 'bada|bara|baraa|badaa', 'hai|hota hai')], hint: 'haathi chuhe se …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): This is the best film.', accept: [...dv('यह सबसे अच्छी फ़िल्म है', 'यह सबसे अच्छी फिल्म है', 'ये सबसे अच्छी फ़िल्म है', 'ये सबसे अच्छी फिल्म है'), ...rom('yah|yeh|ye', 'sabse|sab se', 'achhi|acchi|achchi|achhee|achi', 'film|philm', 'hai')], hint: 'yah sabse … film hai' } },
      { note: { prompt: 'In Hindi, give three opinions with मुझे लगता है कि and make two comparisons with से, about films, food or places you know.', example: 'मुझे लगता है कि चाय कॉफ़ी से अच्छी है। मेरा भाई मुझसे बड़ा है।' } },
      { pause: PAUSE },
    ],
    recap: [
      'मुझे लगता है कि … is “I think that …,” and आपको क्या लगता है? asks for a view. मेरी राय में and मेरे ख़याल से also work.',
      'You can answer with आप सही कहते हैं (you are right), मैं सहमत हूँ (I agree) or, softly, मुझे ऐसा नहीं लगता (I don’t think so).',
      'A से B + adjective compares: हाथी चूहे से बड़ा है. The adjective agrees with the first thing, and the second bends (चूहा → चूहे).',
      'With people, से joins on: मुझसे, तुमसे, उससे. सबसे means “than all,” so सबसे बड़ा is “the biggest.”',
    ],
    words: [
      { term: 'लगता है (lagtā hai)', means: 'it seems', say: 'lug-taa hai' },
      { term: 'कि (ki)', means: 'that (joins an idea)', say: 'ki' },
      { term: 'सही (sahī)', means: 'right; correct', say: 'sa-hee' },
      { term: 'ग़लत (ġalat)', means: 'wrong', say: 'gha-lut' },
      { term: 'सहमत (sahmat)', means: 'in agreement', say: 'sah-mut' },
      { term: 'राय (rāy)', means: 'opinion', say: 'raay' },
      { term: 'से (se)', means: 'than; from; by', say: 'seh' },
      { term: 'सबसे (sabse)', means: 'than all; the most', say: 'sub-seh' },
      { term: 'ज़्यादा (zyādā)', means: 'more', say: 'zyaa-daa' },
      { term: 'कम (kam)', means: 'less; few', say: 'kum' },
      { term: 'मुझसे (mujhse)', means: 'than me; from me', say: 'mujh-seh' },
      { term: 'नया / पुराना (nayā / purānā)', means: 'new / old', say: 'na-yaa / pu-raa-naa' },
      { term: 'सुंदर (sundar)', means: 'beautiful', say: 'sun-dur' },
      { term: 'हाथी (hāthī)', means: 'elephant', say: 'haa-thee' },
    ],
    homework: {
      deed: 'Give ten opinions and comparisons in Hindi, and say them aloud',
      how: 'Pick ten things from your day: foods, songs, apps, places, teams. For each, write a Hindi sentence: five opinions with मुझे लगता है कि, and five comparisons with से or सबसे (for example, “मेरा फ़ोन पुराना है, लेकिन सबसे अच्छा है”). Say each aloud. Then ask a friend: आपको क्या लगता है? and note their opinion in Hindi.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hind202-4',
    title: 'If, maybe and “shall we?”: अगर … तो, शायद, चलें?',
    minutes: 14,
    goals: [
      'Say “if … then” with अगर … तो, with a future on each side',
      'Say “maybe” and “I don’t know”: शायद, पता नहीं',
      'Suggest and answer with “shall we?”: चलें? चाय पिएँ? हाँ, चलो',
    ],
    steps: [
      {
        say: 'Plans change with the weather, and plans are made with other people. Today you make plans that depend on things, and plans with a friend.',
        board: {
          title: 'HIND 202 · If, maybe, shall we?',
          lines: [
            'अगर बारिश होगी, तो मैं घर पर रहूँगा।',
            'शायद वह आएगा।   Maybe he will come.',
            'चलें?   Shall we go?',
          ],
        },
      },
      {
        say: 'अगर is “if,” and तो is “then.” They bracket the two halves. For something that may well happen, put a future verb on each side.',
        board: {
          title: 'अगर … तो …',
          lines: [
            'अगर कल बारिश होगी, तो मैं घर पर रहूँगा।',
            '   If it rains tomorrow, I will stay home.',
            'अगर मेरे पास समय होगा, तो मैं आऊँगा।',
            '   If I have time, I will come.',
          ],
        },
      },
      { say: 'Both halves look ahead, so both use the future: बारिश होगी, रहूँगा. मेरे पास is from HIND 104: “with me,” so “I have.”' },
      { say: 'तो is often dropped. You will also hear a past form first: अगर बारिश हुई, तो …; both are right. For now keep the future on each side.' },
      { phrase: { text: 'अगर बारिश होगी, तो मैं नहीं आऊँगा', say: 'agar bāriś hogī, to maiṅ nahīṅ āūṅgā · u-gur baa-rish ho-gee, toh mai(n) na-hee(n) aa-oo(n)-gaa', means: 'If it rains, I will not come (a man)' } },
      { speak: { text: 'अगर मेरे पास समय होगा, तो मैं आऊँगा', say: 'agar mere pās samay hogā, to maiṅ āūṅgā · u-gur meh-reh paas su-may ho-gaa, toh mai(n) aa-oo(n)-gaa', means: 'If I have time, I will come (a man)' } },
      {
        check: {
          ask: 'Pick the sentence that says “If I get time, I will come.”',
          replies: ['अगर मेरे पास समय था, तो मैं आऊँगा', 'अगर मेरे पास समय होगा, तो मैं आया', 'अगर मेरे पास समय होगा, तो मैं आऊँगा'],
          right: 2,
          why: 'Both halves look ahead: होगा and आऊँगा. The others put a past verb on one side, so the sentence does not hold together.',
        },
      },
      {
        say: 'शायद is “maybe.” It sits near the front, with a future or होगा after it. And a short शायद alone is a full answer.',
        board: {
          title: 'शायद: maybe',
          lines: [
            'शायद वह आएगा।   Maybe he will come.',
            'शायद बारिश होगी।   Maybe it will rain.',
            'वह शायद घर पर होगा।   He is probably at home.',
            'शायद नहीं।   Maybe not.  ·  पता नहीं।   I don’t know.',
          ],
        },
      },
      { say: 'होगा can also guess about right now. With no कल, वह घर पर होगा usually means “He is probably at home.”' },
      { say: 'For “maybe not,” put नहीं before the verb: शायद वह नहीं आएगा. Alone, शायद नहीं. To say you don’t know: मुझे पता नहीं, “to me, it is not known.”' },
      { phrase: { text: 'शायद वह कल आएगी', say: 'śāyad vah kal āegī · shaa-yud vuh kul aa-eh-gee', means: 'Maybe she will come tomorrow' } },
      { speak: { text: 'शायद वह घर पर होगा', say: 'śāyad vah ghar par hogā · shaa-yud vuh ghur par ho-gaa', means: 'He is probably at home' } },
      {
        check: {
          ask: 'Someone asks, “Will Meena come?” You really are not sure. Which answer is best?',
          replies: ['ज़रूर', 'बिल्कुल नहीं', 'शायद'],
          right: 2,
          why: 'शायद is “maybe.” ज़रूर is “certainly,” and बिल्कुल नहीं is “not at all,” both of which are sure.',
        },
      },
      {
        say: 'Now friends. To suggest something together, say it in the “we” form, and let your voice rise: चलें? is “Shall we go?” It is the future without गे.',
        board: {
          title: 'Shall we …?',
          lines: [
            'चलें?   Shall we go?',
            'चाय पिएँ?   Shall we have tea?',
            'फ़िल्म देखें?   Shall we watch a film?',
            'कल मिलें?   Shall we meet tomorrow?',
          ],
        },
      },
      {
        say: 'And the answers. चलो is “let’s go” between friends, and चलिए is polite. चलते हैं, literally “we are going,” is an everyday “let’s get going.”',
        board: {
          title: 'Saying yes, saying no',
          lines: [
            'हाँ, चलो।   Yes, let’s go.',
            'ठीक है।   OK.  ·  ज़रूर।   Of course.',
            'आज नहीं, फिर कभी।   Not today, some other time.',
            'चलिए (polite) · चलो (friends)',
            'चलते हैं।   Let’s get going.',
          ],
        },
      },
      { say: 'The “we” form is the future’s हम minus गे: जाएँगे gives जाएँ, करेंगे gives करें, खाएँगे gives खाएँ. Say it with a rising voice and you have asked.' },
      { say: 'To ask a friend politely about a plan, put क्या first: क्या आप कल आएँगे? A क्या at the start turns any sentence into a yes-or-no question.' },
      { phrase: { text: 'क्या आप कल आएँगे?', say: 'kyā āp kal āeṅge? · kyaa aap kul aa-eh(n)-geh', means: 'Will you come tomorrow? (polite)' } },
      { phrase: { text: 'चाय पिएँ?', say: 'chāy pieṅ? · chaay pi-eh(n)', means: 'Shall we have tea?' } },
      { speak: { text: 'हाँ, चलो', say: 'hāṅ, chalo · haa(n), cha-lo', means: 'Yes, let’s go' } },
      { speak: { text: 'कल मिलें?', say: 'kal mileṅ? · kul mi-leh(n)', means: 'Shall we meet tomorrow?' } },
      {
        check: {
          ask: 'Which sentence is the invitation “Shall we meet tomorrow?”',
          replies: ['कल मिलें?', 'कल मिला?', 'कल मिलूँगा?'],
          right: 0,
          why: 'The “we” form मिलें, with a rising voice, is the suggestion. मिला is the past, and मिलूँगा is “will I meet?”',
        },
      },
      { say: 'One taste of what comes later. For an “if” that did not happen: अगर मेरे पास समय होता, तो मैं आता. If I had time, I would come. It is not on the test.' },
      { say: 'Let us make a real plan. Sarla Aunty is on the courtyard swing, looking at the sky, and she is planning tomorrow. Go and plan it with her.' },
      {
        lab: {
          title: 'Planning tomorrow with Aunty',
          at: 1,
          intro: 'Come to the swing. Sarla Aunty is looking at the clouds and planning tomorrow. Plan it with her.',
          steps: [
            { do: 'Ask about tomorrow', see: 'Aunty looks up: “अगर कल धूप निकलेगी, तो हम मंदिर चलेंगे. अगर बारिश होगी, तो घर पर रहेंगे.” (If the sun comes out tomorrow we will go to the temple. If it rains, we will stay home.)' },
            {
              do: 'Think about rain',
              ask: 'It rains tomorrow. What will Aunty do?',
              replies: ['Go to the temple', 'Stay at home', 'Go to the market'],
              right: 1,
              why: 'अगर बारिश होगी, तो घर पर रहेंगे: if it rains, they stay at home. The temple is the plan for sun.',
            },
            { do: 'Suggest tea', see: 'You say: “चाय पिएँ?” Aunty laughs: “ज़रूर! बैठो, मैं चाय लाती हूँ.” (Of course! Sit, I will bring tea.)' },
            {
              do: 'Hear her doubt',
              ask: 'Aunty says of the neighbor: “वह शायद आएगा.” How sure is she?',
              replies: ['She is certain he will come', 'She is not sure: maybe', 'She is sure he will not come'],
              right: 1,
              why: 'शायद is “maybe.” She does not know. Certain would be ज़रूर, and sure he won’t would be नहीं आएगा.',
            },
            {
              do: 'Suggest the temple',
              ask: 'Ask her: “Shall we go to the temple tomorrow?”',
              replies: ['कल मंदिर गया?', 'कल मंदिर जाऊँगा?', 'कल मंदिर चलें?'],
              right: 2,
              why: 'The “we” form चलें with a rising voice asks “shall we go?” गया is past, and जाऊँगा is about “I.”',
            },
          ],
          record: 'In Hindi, write a plan for the weekend that depends on the weather, with अगर … तो … twice.',
          after: 'If, maybe and shall we: these three keep a friendship moving. You will use them every day.',
        },
      },
      { listen: { text: 'अगर बारिश होगी तो हम नहीं जाएँगे', ask: 'What is the plan?', replies: ['They won’t go if it rains', 'They didn’t go because it rained', 'They will go in the rain'], right: 0, why: 'अगर बारिश होगी तो … नहीं जाएँगे: if it rains, they will not go. A past reason would use क्योंकि and a past verb.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Maybe she will come tomorrow.', accept: [...dv('शायद वह कल आएगी', 'शायद कल वह आएगी', 'वह शायद कल आएगी', 'शायद वो कल आएगी', 'वो शायद कल आएगी', 'शायद कल वो आएगी'), ...rom('shayad|shaayad', 'vah|vo|woh|wo', 'kal|kul', 'aayegi|ayegi|aaegi|aegi'), ...rom('shayad|shaayad', 'kal|kul', 'vah|vo|woh|wo', 'aayegi|ayegi|aaegi|aegi'), ...rom('vah|vo|woh|wo', 'shayad|shaayad', 'kal|kul', 'aayegi|ayegi|aaegi|aegi')], hint: 'shayad vah kal …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Shall we have tea?', accept: [...dv('चाय पिएँ', 'चलो चाय पिएँ', 'क्या हम चाय पिएँ', 'हम चाय पिएँ', 'चाय पीएँ', 'चलो चाय पीएँ', 'क्या हम चाय पीएँ', 'हम चाय पीएँ'), ...rom('chalo|kya hum|kya ham|hum|ham|', 'chai|chay|chaay', 'piyen|pien|piyein|piyein|peeyen|piye|pie')], hint: 'chai …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): If it rains, I will stay at home.', accept: [...dv(...['होगी', 'हुई', 'हो'].flatMap((c) => ['तो ', ''].flatMap((t) => ['घर पर', 'घर में', 'घर'].flatMap((g) => ['रहूँगा', 'रहूँगी'].map((r) => `अगर बारिश ${c} ${t}मैं ${g} ${r}`))))), ...rom('agar', 'barish|baarish', 'hogi|hogee|hui|ho', 'to|', MAIN, 'ghar par|ghar mein|ghar mai|ghar', 'rahunga|rahungi|rahoonga|rahoongi')], hint: 'agar barish hogi, to main …' } },
      { note: { prompt: 'In Hindi, write a plan with a friend for this weekend: two suggestions with “shall we?”, and one plan with अगर … तो … that depends on the weather.', example: 'शनिवार को फ़िल्म देखें? अगर बारिश होगी, तो हम घर पर रहेंगे।' } },
      { pause: PAUSE },
    ],
    recap: [
      'अगर … तो … joins a condition and its result, usually with a future on each side: अगर कल बारिश होगी, तो मैं घर पर रहूँगा.',
      'शायद is “maybe,” with a future or होगा after it: शायद वह आएगा. Alone, शायद and पता नहीं are complete answers.',
      '“Shall we?” is the “we” form with a rising voice: चलें? चाय पिएँ? कल मिलें?',
      'Answer with हाँ, चलो; ठीक है; ज़रूर; or आज नहीं, फिर कभी. चलिए is polite, चलो is for friends, चलते हैं is “let’s get going.”',
    ],
    words: [
      { term: 'अगर (agar)', means: 'if', say: 'u-gur' },
      { term: 'तो (to)', means: 'then; so', say: 'toh' },
      { term: 'शायद (śāyad)', means: 'maybe; perhaps', say: 'shaa-yud' },
      { term: 'पता नहीं (patā nahīṅ)', means: 'I don’t know', say: 'pa-taa na-hee(n)' },
      { term: 'चलें (chaleṅ)', means: 'shall we go?', say: 'cha-leh(n)' },
      { term: 'चलो / चलिए (chalo / chaliye)', means: 'let’s go (friends / polite)', say: 'cha-lo / cha-li-yeh' },
      { term: 'ठीक है (ṭhīk hai)', means: 'OK; all right', say: 'theek hai' },
      { term: 'फिर कभी (phir kabhī)', means: 'some other time', say: 'fir ka-bhee' },
      { term: 'बारिश (bāriś)', means: 'rain', say: 'baa-rish' },
      { term: 'धूप (dhūp)', means: 'sunshine', say: 'dhoop' },
      { term: 'मौसम (mausam)', means: 'weather', say: 'mau-sum' },
      { term: 'समय (samay)', means: 'time', say: 'su-may' },
      { term: 'मंदिर (mandir)', means: 'temple', say: 'mun-dir' },
      { term: 'चाय पिएँ (chāy pieṅ)', means: 'shall we have tea?', say: 'chaay pi-eh(n)' },
    ],
    homework: {
      deed: 'Make a real plan with someone, in Hindi, using अगर, शायद and चलें?',
      how: 'Plan something real for this weekend with a friend or family member, by message or in person. Write your side in Hindi first: two “shall we?” suggestions (फ़िल्म देखें? खाना खाएँ?), one अगर … तो … for the weather, and one शायद for something you are not sure of. Send them, even if the other person answers in English, then write the final plan in Hindi in six lines.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hind202-5',
    title: 'Practice: the future, a week of plans',
    minutes: 13,
    goals: [
      'Pick the future ending for the doer: जाएगी, जाऊँगा, आओगी, आएँगे',
      'Catch the usual future slips: ने, आप with a singular verb, the wrong गा',
      'Say a week of plans aloud, with the day, कब and क्या',
    ],
    steps: [
      {
        say: 'नमस्ते! Unit one gave you the tools. Unit two makes them quick and sure. Today the future, on a real week: Meena’s and Rohan’s.',
        board: {
          title: 'HIND 202 · Practice: the future',
          lines: [
            'The case: a friend’s week of plans',
            'The skill: the ending matches the doer',
            'The trap: ने, आप, and the wrong गा',
            'The check: three questions, every verb',
          ],
        },
      },
      {
        say: 'Here is Meena’s week, worked slowly. Read each verb and ask what it follows: one woman, or a pair?',
        board: {
          title: 'Meena’s week',
          lines: [
            'मीना सोमवार को कॉलेज जाएगी।',
            'वह मंगलवार को लाइब्रेरी में पढ़ेगी।',
            'रोहन और मीना बुधवार को मिलेंगे।',
            'मैं शुक्रवार को घर आऊँगा।   (Rohan speaks)',
          ],
        },
      },
      { say: 'मीना is one woman: ए and गी, जाएगी and पढ़ेगी. रोहन और मीना is a man and a woman together, so the verb is masculine plural: मिलेंगे.' },
      { say: 'Two women take the feminine plural: मीना और रीना मिलेंगी. A mixed group always takes the masculine: मिलेंगे, as in HIND 201.' },
      { phrase: { text: 'मीना सोमवार को कॉलेज जाएगी', say: 'mīnā somvār ko kālej jāegī · mee-naa sohm-vaar ko kaa-lej jaa-eh-gee', means: 'Meena will go to college on Monday' } },
      { phrase: { text: 'वह मंगलवार को लाइब्रेरी में पढ़ेगी', say: 'vah maṅgalvār ko lāibrerī meṅ paṛhegī · vuh mun-gul-vaar ko laai-bre-ree meh(n) pur-heh-gee', means: 'She will study in the library on Tuesday' } },
      { speak: { text: 'रोहन और मीना बुधवार को मिलेंगे', say: 'rohan aur mīnā budhvār ko mileṅge · ro-hun aur mee-naa budh-vaar ko mi-leh(n)-geh', means: 'Rohan and Meena will meet on Wednesday' } },
      {
        say: 'Your check, for every future verb. It takes five seconds, and after a week it runs by itself.',
        board: {
          title: 'The three-question check',
          lines: [
            '1. Who does it? मैं · वह · तुम · हम / आप / वे',
            '2. Man or woman? गा, गे (m.)  ·  गी (f.)',
            '3. One, several, or someone to respect?',
            'Then the ending: ऊँ · ए · ओ · एँ, and then गा, गी or गे',
          ],
        },
      },
      {
        check: {
          ask: 'My sister will come to our house on Sunday. Which verb fits? मेरी बहन रविवार को हमारे घर ___।',
          replies: ['आएगा', 'आऊँगी', 'आएगी'],
          right: 2,
          why: 'बहन is one woman, “she,” so the ए ending and गी: आएगी. आएगा is masculine, and आऊँगी is “I will come.”',
        },
      },
      {
        say: 'Now the slips people really make. Look for these three in your own sentences first, because they are the easiest to fix.',
        board: {
          title: 'Catch the future slips',
          lines: [
            'मैंने कल जाऊँगा ✗   no ने in the future',
            'आप कल आएगा ✗   आप takes the plural: आएँगे',
            'तुम कल आओगा ✗   तुम takes गे or गी: आओगे',
            'मैं कल जाऊँगा ✓ · आप आएँगे ✓ · तुम आओगी ✓',
          ],
        },
      },
      { say: 'आप always takes the plural, even for one person you respect. तुम takes the ओ ending. To a woman friend: तुम कल कब आओगी? To a man: आओगे.' },
      { say: 'होना follows the same pattern, with its own root: मैं कल घर पर होऊँगा (also हूँगा), वह होगी, तुम होगे, हम और आप होंगे. Use it for where you will be.' },
      { say: 'A tip: Hindi puts the verb last. So say who and when first, then decide the ending only as you reach the verb. Slow down at the last word.' },
      { phrase: { text: 'तुम कल कब आओगी?', say: 'tum kal kab āogī? · tum kul kub aa-o-gee', means: 'When will you come tomorrow? (to a woman friend)' } },
      { speak: { text: 'आप कल कहाँ जाएँगी?', say: 'āp kal kahāṅ jāeṅgī? · aap kul ka-haa(n) jaa-eh(n)-gee', means: 'Where will you go tomorrow? (polite, to a woman)' } },
      {
        check: {
          ask: 'You ask a male friend: “When will you come?” Which is right?',
          replies: ['तुम कब आओगे?', 'तुम कब आएँगे?', 'तुम कब आएगा?'],
          right: 0,
          why: 'तुम takes the ओ ending: आओगे for a man, आओगी for a woman. आएँगे goes with आप or हम, and आएगा is “he.”',
        },
      },
      {
        say: 'Time words. परसों is the day after tomorrow, but also the day before yesterday. The verb tells you which: future, then after tomorrow.',
        board: {
          title: 'Time words with the future',
          lines: [
            'कल  tomorrow · परसों  day after tomorrow',
            'अगले हफ़्ते  next week · अगले महीने  next month',
            'मैं परसों नहीं आऊँगा।   I won’t come then.',
            'नहीं goes before the verb',
          ],
        },
      },
      { phrase: { text: 'मैं परसों नहीं आऊँगा', say: 'maiṅ parsoṅ nahīṅ āūṅgā · mai(n) pur-so(n) na-hee(n) aa-oo(n)-gaa', means: 'I will not come the day after tomorrow (a man)' } },
      {
        check: {
          ask: 'What does परसों mean in वह परसों आएगा?',
          replies: ['The day before yesterday', 'The day after tomorrow', 'Next week'],
          right: 1,
          why: 'आएगा is the future, so परसों points ahead: the day after tomorrow. With a past verb it would point back.',
        },
      },
      { say: 'And for the weather, the future of होना: कल मौसम कैसा होगा? कल धूप होगी, शाम को बारिश होगी. You will use this every morning.' },
      { speak: { text: 'कल मौसम कैसा होगा?', say: 'kal mausam kaisā hogā? · kul mau-sum kai-saa ho-gaa', means: 'What will the weather be like tomorrow?' } },
      { say: 'Let us check a planner that has slips in it. It lies on the demonstration table, and Rohan wrote it in a hurry. Go and mark it up.' },
      {
        lab: {
          title: 'Rohan’s hurried planner',
          at: 0,
          intro: 'Come to the demonstration table. Rohan’s planner is open, and a few lines are wrong. Fix each one with the three questions.',
          steps: [
            { do: 'Read the planner', see: 'Three lines: सोमवार — मीना, कॉलेज. मंगलवार — रोहन, जिम. शनिवार — रोहन और मीना, फ़िल्म. Under them Rohan has scribbled the verbs badly.' },
            {
              do: 'Say Meena’s Monday',
              ask: 'Say Meena’s Monday plan in the future.',
              replies: ['मीना सोमवार को कॉलेज जाएगी', 'मीना सोमवार को कॉलेज जाऊँगी', 'मीना सोमवार को कॉलेज गई'],
              right: 0,
              why: 'Meena is “she,” so ए and गी: जाएगी. जाऊँगी is “I,” and गई is the past.',
            },
            {
              do: 'Say Rohan’s Tuesday',
              ask: 'Rohan writes it himself, so say it as “I” (a man).',
              replies: ['मैं मंगलवार को जिम जाएगा', 'मैंने मंगलवार को जिम जाऊँगा', 'मैं मंगलवार को जिम जाऊँगा'],
              right: 2,
              why: 'मैं takes ऊँ and गा for a man: जाऊँगा. The future never takes ने, and जाएगा would be “he.”',
            },
            {
              do: 'Fix the Saturday line',
              ask: 'Rohan wrote “शनिवार को हम फ़िल्म देखेगा.” What is the fix?',
              replies: ['हम फ़िल्म देखा', 'हम फ़िल्म देखूँगा', 'हम फ़िल्म देखेंगे'],
              right: 2,
              why: 'हम takes the ें ending and गे: देखेंगे. देखेगा is singular, and देखूँगा is “I.”',
            },
            {
              do: 'Ask Meena about Sunday',
              ask: 'Ask Meena, a friend: “What will you do on Sunday?”',
              replies: ['रविवार को तुम क्या करोगी?', 'रविवार को तुम क्या करोगे?', 'रविवार को तुम क्या करेगी?'],
              right: 0,
              why: 'तुम takes ओ, and Meena is a woman, so गी: करोगी. करोगे would be for a man.',
            },
          ],
          record: 'In Hindi, write what Meena and Rohan will each do on one more day, and check every verb.',
          after: 'Three questions, every verb. That habit is worth more than any list of endings.',
        },
      },
      { listen: { text: 'रोहन और मीना शनिवार को फ़िल्म देखेंगे', ask: 'What is the plan?', replies: ['Rohan and Meena will see a film on Saturday', 'Rohan and Meena saw a film on Saturday', 'Meena will see a film alone'], right: 0, why: 'देखेंगे is the plural future, and रोहन और मीना are both in it. A past verb would be देखी, and alone would be a singular verb.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Meena will study in the library on Tuesday.', accept: acc(['मीना मंगलवार को लाइब्रेरी में पढ़ेगी', 'मंगलवार को मीना लाइब्रेरी में पढ़ेगी', 'मीना मंगलवार को लाइब्रेरी में पढ़ाई करेगी'], ['meena|mina', 'mangalvar|mangalwar|mangalvaar', 'ko', 'library|laibreri|lyibrary', 'mein|me|men', 'padhegi|parhegi|padegi'], ['mangalvar|mangalwar|mangalvaar', 'ko', 'meena|mina', 'library|laibreri|lyibrary', 'mein|me|men', 'padhegi|parhegi|padegi']), hint: 'meena mangalvar ko …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): We will not meet on Friday.', accept: acc(['हम शुक्रवार को नहीं मिलेंगे', 'हम शुक्रवार को नहीं मिलेंगी', 'शुक्रवार को हम नहीं मिलेंगे', 'शुक्रवार को हम नहीं मिलेंगी'], ['hum|ham', 'shukravar|shukrawar|shukravaar', 'ko', NAHI, 'milenge|milengi'], ['shukravar|shukrawar|shukravaar', 'ko', 'hum|ham', NAHI, 'milenge|milengi']), hint: 'ham shukravar ko nahin …' } },
      { explain: { ask: 'In your own words: how do you choose the ending of a future verb? Use the three questions.', look: ['who', 'man', 'woman', 'ending', 'गा'], model: 'I ask who does it, whether the doer is a man or a woman, and whether it is one, several or someone I respect. That gives the person ending (ऊँ, ए, ओ, एँ) and then गा, गी or गे.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Choose the future ending with three questions: who does it, man or woman, one or several. Then add गा, गी or गे.',
      'A mixed group of a man and a woman takes the masculine plural (मिलेंगे). Two women take the feminine plural (मिलेंगी).',
      'The future never takes ने. आप takes the plural ending (आएँगे), and तुम takes ओ (आओगे, आओगी).',
      'परसों means the day after tomorrow when the verb is future, and नहीं goes before the verb.',
    ],
    words: [
      { term: 'परसों (parsoṅ)', means: 'day after tomorrow; day before yesterday', say: 'pur-so(n)' },
      { term: 'अगले हफ़्ते (agle haftē)', means: 'next week', say: 'ug-leh huf-teh' },
      { term: 'अगले महीने (agle mahīne)', means: 'next month', say: 'ug-leh ma-hee-neh' },
      { term: 'मौसम (mausam)', means: 'weather', say: 'mau-sum' },
      { term: 'कैसा (kaisā)', means: 'what kind of; how', say: 'kai-saa' },
      { term: 'धूप (dhūp)', means: 'sunshine', say: 'dhoop' },
      { term: 'बुधवार (budhvār)', means: 'Wednesday', say: 'budh-vaar' },
      { term: 'पढ़ना (paṛhnā)', means: 'to read; to study', say: 'purh-naa' },
      { term: 'देखना (dekhnā)', means: 'to see; to watch', say: 'dekh-naa' },
      { term: 'कॉलेज (kālej)', means: 'college', say: 'kaa-lej' },
      { term: 'लाइब्रेरी (lāibrerī)', means: 'library', say: 'laai-bre-ree' },
      { term: 'जिम (jim)', means: 'gym', say: 'jim' },
    ],
    homework: {
      deed: 'Write your week in Hindi, say it aloud, and check every verb',
      how: '1. Open your real calendar and pick six things you will do in the next seven days, each on a different day. 2. Write one Hindi sentence for each: the day with को, then the future. Use at least four different verbs. 3. Under every verb write m or f and one, several or polite, and fix any ending that does not match. 4. Read the six sentences aloud, then keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hind202-6',
    title: 'Practice: likes, wants and musts that match',
    minutes: 13,
    goals: [
      'Tell what each frame agrees with: the thing liked, the person who wants, the thing to be done',
      'Say likes, wants and musts for yourself and for others with को',
      'Check your own sentence with one question: what does the verb follow?',
    ],
    steps: [
      {
        say: 'Today the three frames of unit one, on a dinner. They look alike but agree with different words, and that is the whole difficulty.',
        board: {
          title: 'HIND 202 · Practice: likes, wants, musts',
          lines: [
            'The case: planning a dinner for friends',
            'The skill: find what the verb follows',
            'The trap: है / हैं, and -ना / -नी / -ने',
            'The check: one question, every sentence',
          ],
        },
      },
      {
        say: 'Worked slowly. The cook, Meena, likes dal. Rohan likes samosas. And the shopping has to be done. Look at what each verb follows.',
        board: {
          title: 'Dinner for friends',
          lines: [
            'मुझे दाल पसंद है।   I like dal. (one thing)',
            'रोहन को समोसे पसंद हैं।   Rohan likes samosas.',
            'मीना खाना बनाना चाहती है।   Meena wants to cook.',
            'मुझे सब्ज़ी लानी है।   I have to bring vegetables.',
          ],
        },
      },
      { say: 'With a name, add को instead of मुझे: रोहन को, मीना को. It is the same frame: “to Rohan, samosas are liked.” So हैं follows समोसे.' },
      { say: 'Liking follows the thing liked: है for one, हैं for several. Wanting follows the person: चाहती है for Meena. Must follows the thing to be done: लानी.' },
      { phrase: { text: 'मुझे दाल पसंद है', say: 'mujhe dāl pasand hai · mu-jheh daal pa-sund hai', means: 'I like dal' } },
      { phrase: { text: 'रोहन को समोसे पसंद हैं', say: 'rohan ko samose pasand haiṅ · ro-hun ko sa-mo-seh pa-sund hai(n)', means: 'Rohan likes samosas' } },
      { phrase: { text: 'मुझे सब्ज़ी लानी है', say: 'mujhe sabzī lānī hai · mu-jheh sub-zee laa-nee hai', means: 'I have to bring vegetables' } },
      { speak: { text: 'मीना खाना बनाना चाहती है', say: 'mīnā khānā banānā chāhtī hai · mee-naa khaa-naa ba-naa-naa chaah-tee hai', means: 'Meena wants to cook' } },
      {
        check: {
          ask: 'Meena loves mangoes (आम, masculine plural). Which sentence is right?',
          replies: ['मीना को आम पसंद हैं', 'मीना को आम पसंद है', 'मीना को आम पसंद हूँ'],
          right: 0,
          why: 'The thing liked is plural, so हैं, and the person takes को. The second has a singular verb, and हूँ would go with “I,” not with आम.',
        },
      },
      {
        say: 'Now the must with a thing. The -ना verb matches it: -ना for one masculine thing, -ने for several, -नी for feminine, one or several.',
        board: {
          title: 'Must + a thing: the verb matches it',
          lines: [
            'मुझे एक चिट्ठी लिखनी है।   (f.)',
            'मुझे दो चिट्ठियाँ लिखनी हैं।   (f. plural)',
            'मुझे दो काम करने हैं।   (m. plural)',
            'मुझे खाना बनाना है।   (m., one)',
          ],
        },
      },
      { say: 'Rule of thumb: feminine always -नी; masculine -ना for one and -ने for several. The है or हैं matches the same thing. Wanting never does this.' },
      { say: 'A trick: turn the sentence round in English. “Dal is liked to me.” If the thing comes first in your head, the verb follows the thing.' },
      { say: 'The “to” forms: मुझे, तुम्हें, उसे, हमें, आपको, उन्हें. A name takes को: मीना को, रोहन को. मुझे दाल पसंद नहीं है puts नहीं before है.' },
      { say: 'Ask the same way: आपको क्या पसंद है? आपको क्या करना है? The first asks a taste, and the second asks what a person has to do.' },
      { speak: { text: 'मुझे दो काम करने हैं', say: 'mujhe do kām karne haiṅ · mu-jheh do kaam kur-neh hai(n)', means: 'I have two jobs to do' } },
      { phrase: { text: 'आपको क्या करना है?', say: 'āpko kyā karnā hai? · aap-ko kyaa kur-naa hai', means: 'What do you have to do? (polite)' } },
      { speak: { text: 'मुझे ठंडी चाय पसंद नहीं है', say: 'mujhe ṭhaṇḍī chāy pasand nahīṅ hai · mu-jheh tun-dee chaay pa-sund na-hee(n) hai', means: 'I don’t like cold tea' } },
      {
        say: 'Spot the slips. These are the ones to look for in your own work. Say each aloud first. A wrong one sounds wrong once you have heard it a few times.',
        board: {
          title: 'Catch the matching slips',
          lines: [
            'मुझे समोसे पसंद है ✗   plural → हैं',
            'मैं को चाय पसंद है ✗   the “to” form is मुझे',
            'मुझे दो चिट्ठियाँ लिखना है ✗   → लिखनी हैं',
            'मीना चाय पीना चाहता है ✗   Meena → चाहती है',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the careful, standard way to say “I have to read three books”? (किताब is feminine.)',
          replies: ['मुझे तीन किताबें पढ़ना है', 'मुझे तीन किताबें पढ़नी हैं', 'मुझे तीन किताबें पढ़ने हैं'],
          right: 1,
          why: 'किताबें is feminine, so the verb takes -नी, and the plural thing takes हैं: पढ़नी हैं. Casual speech often leaves -ना unmatched.',
        },
      },
      {
        check: {
          ask: 'Rohan wants to watch a film. Which is right?',
          replies: ['रोहन को फ़िल्म देखनी चाहता है', 'रोहन फ़िल्म देखना चाहता है', 'रोहन को फ़िल्म देखना चाहती है'],
          right: 1,
          why: 'Wanting follows the person: Rohan is a man, so चाहता है. The verb देखना stays as it is, whatever the film is.',
        },
      },
      { say: 'A thing you need takes चाहिए: मुझे दो नींबू चाहिए. An action you want takes चाहता हूँ. A must takes -ना है. Three frames, three jobs.' },
      { say: 'The dinner’s shopping list is on the demonstration table. Check who likes what, and what still has to be done, before the guests come.' },
      {
        lab: {
          title: 'The dinner list',
          at: 0,
          intro: 'Come to the demonstration table. Meena’s shopping list is here, with notes on who likes what. Say each line in Hindi.',
          steps: [
            { do: 'Read the list', see: 'Meena’s notes: दाल (Meena likes it), समोसे (Rohan likes them), दो नींबू (needed), चिट्ठी लिखना (a note to the neighbor), खाना बनाना (Meena wants to).' },
            {
              do: 'Say who likes the samosas',
              ask: 'Rohan likes samosas. Which sentence says so?',
              replies: ['रोहन को समोसे पसंद है', 'रोहन समोसे पसंद है', 'रोहन को समोसे पसंद हैं'],
              right: 2,
              why: 'The person takes को, and the plural समोसे takes हैं. Without को it is not the “to” frame.',
            },
            {
              do: 'Say the lemons are needed',
              ask: 'A thing you need, with no action. Which sentence says “I need two lemons”?',
              replies: ['मुझे दो नींबू चाहिए', 'मैं दो नींबू चाहता हूँ', 'मुझे दो नींबू लाना है'],
              right: 0,
              why: 'A thing needed is मुझे … चाहिए. चाहता हूँ goes with an action, and the third says you have to bring them, which is a different message (and would be लाने हैं for several things).',
            },
            {
              do: 'Say the note to write',
              ask: 'Meena has to write a note (चिट्ठी, f.). Say it as Meena.',
              replies: ['मुझे चिट्ठी लिखना है', 'मुझे चिट्ठी लिखनी है', 'मुझे चिट्ठी लिखने है'],
              right: 1,
              why: 'The feminine thing needs -नी. लिखना would be casual, and लिखने goes with several masculine things.',
            },
          ],
          record: 'In Hindi, write three things you like, two things you want to do and two things you must do this week.',
          after: 'One question for every sentence: what does the verb follow? The answer is the ending.',
        },
      },
      { listen: { text: 'रोहन खाना बनाना चाहता है', ask: 'What does Rohan want?', replies: ['To cook', 'To eat', 'To go shopping'], right: 0, why: 'खाना बनाना is “to cook,” and चाहता है is “wants.” To eat would be खाना खाना.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Meena likes samosas.', accept: acc(['मीना को समोसे पसंद हैं', 'मीना को समोसे पसन्द हैं'], ['meena|mina', 'ko', 'samose|samosay|samosey', 'pasand|pasand', HAIN]), hint: 'meena ko samose …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I have to write two letters.', accept: acc(['मुझे दो चिट्ठियाँ लिखनी हैं', 'मुझे दो चिट्ठियां लिखनी हैं', 'मुझे दो चिठ्ठियाँ लिखनी हैं', 'मुझे दो चिट्ठियाँ लिखना है'], ['mujhe|mujhay', 'do', 'chitthiyan|chitthiya|chitthiyaan|chitiyan', 'likhni|likhnee', HAIN]), hint: 'mujhe do … likhni hain' } },
      { note: { prompt: 'Write four sentences in Hindi about your own dinner: two likes, one want and one must, and mark what each verb follows.', example: 'मुझे दाल पसंद है। मैं खाना बनाना चाहता हूँ। मुझे सब्ज़ी लानी है।' } },
      { pause: PAUSE },
    ],
    recap: [
      'Liking follows the thing liked (है or हैं), with the person in the “to” form: मुझे, तुम्हें, मीना को.',
      'Wanting follows the person: मैं पीना चाहता हूँ, मीना पीना चाहती है. The verb after it stays -ना.',
      'A must follows the thing to be done: लिखनी है, करने हैं, बनाना है. Feminine is always -नी.',
      'Your check: what does the verb follow? Say the sentence aloud and listen for a mismatch.',
    ],
    words: [
      { term: 'दाल (dāl)', means: 'lentils; dal', say: 'daal' },
      { term: 'समोसा (samosā)', means: 'samosa', say: 'sa-mo-saa' },
      { term: 'राजमा (rājmā)', means: 'kidney bean curry', say: 'raaj-maa' },
      { term: 'सब्ज़ी (sabzī)', means: 'vegetable; vegetable dish', say: 'sub-zee' },
      { term: 'नींबू (nīṅbū)', means: 'lemon; lime', say: 'nee(n)-boo' },
      { term: 'आम (ām)', means: 'mango', say: 'aam' },
      { term: 'चिट्ठी (chiṭṭhī)', means: 'letter; note', say: 'chit-tee' },
      { term: 'काम (kām)', means: 'work; job; task', say: 'kaam' },
      { term: 'लाना (lānā)', means: 'to bring', say: 'laa-naa' },
      { term: 'बनाना (banānā)', means: 'to make; to cook', say: 'ba-naa-naa' },
      { term: 'पसंद करना (pasand karnā)', means: 'to like', say: 'pa-sund kur-naa' },
      { term: 'को (ko)', means: 'to; the “to” form of a name', say: 'ko' },
    ],
    homework: {
      deed: 'Write a likes, wants and musts page for your own week, in Hindi',
      how: '1. Write three lists in English: five things you like, four things you want to do, four things you must do this week. 2. Turn each into a Hindi sentence in its frame (पसंद है or हैं, चाहता or चाहती हूँ, -ना or -नी है). 3. Beside each sentence write what the verb follows: the thing, or the person. Fix any mismatch. 4. Read the page aloud and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hind202-7',
    title: 'Practice: opinions, comparing and the best',
    minutes: 13,
    goals: [
      'Compare two things with से, bending the second thing and matching the adjective to the first',
      'Say “the most” with सबसे, and give an opinion with a reason',
      'Agree and disagree politely, and check a comparison in three steps',
    ],
    steps: [
      {
        say: 'Today the opinions and comparisons of unit one, on a shopper’s problem: which shop, which shoes, which way to travel.',
        board: {
          title: 'HIND 202 · Practice: opinions',
          lines: [
            'The case: choosing a shop and a way to travel',
            'The skill: से, and the second noun bends',
            'The trap: the wrong adjective, the wrong plural',
            'The check: first, second, adjective',
          ],
        },
      },
      {
        say: 'Four sentences, worked slowly. Look at what changes before से, and what the adjective follows.',
        board: {
          title: 'A shopper’s four sentences',
          lines: [
            'मुझे लगता है कि ट्रेन बस से तेज़ है।',
            'ये जूते उन जूतों से सस्ते हैं।',
            'यह दुकान सबसे सस्ती है।',
            'मुझे भी यही लगता है।   I think so too.',
          ],
        },
      },
      { say: 'The adjective follows the FIRST thing: ये जूते, so सस्ते. And the second thing bends: उन जूतों. The plural before से takes ओं.' },
      { say: 'The plural bends this way before any postposition: जूते → जूतों, किताबें → किताबों, फ़िल्में → फ़िल्मों. In the singular, जूता → जूते: उस जूते से.' },
      { say: 'Two more words help a comparison: ज़्यादा, more, and कम, less. ट्रेन बस से ज़्यादा तेज़ है. यह रास्ता उससे कम मुश्किल है.' },
      { say: 'Compare facts first, then give your view. Prices and minutes are facts, and “cheaper” is a fact. “Better” is an opinion: say मुझे लगता है कि.' },
      { say: 'Check a comparison in three steps: the first thing and its adjective, the second thing bent, and से between them. Say it aloud once you have checked.' },
      { say: 'Adjectives in ा change: सस्ता, सस्ती, सस्ते. Those ending in a consonant, like तेज़, आसान, मुश्किल, never change: ट्रेन तेज़ है.' },
      { phrase: { text: 'ट्रेन बस से तेज़ है', say: 'ṭren bas se tez hai · tren bus seh tez hai', means: 'The train is faster than the bus' } },
      { phrase: { text: 'ये जूते उन जूतों से सस्ते हैं', say: 'ye jūte un jūtoṅ se saste haiṅ · yeh joo-teh un joo-to(n) seh sus-teh hai(n)', means: 'These shoes are cheaper than those shoes' } },
      { speak: { text: 'यह रास्ता सबसे आसान है', say: 'yah rāstā sabse āsān hai · yeh raas-taa sub-seh aa-saan hai', means: 'This way is the easiest' } },
      {
        check: {
          ask: 'Which says “These books are more expensive than those books”?',
          replies: ['ये किताबें उन किताब से महँगी हैं', 'ये किताबें उन किताबों से महँगी हैं', 'ये किताबें उन किताबों से महँगा है'],
          right: 1,
          why: 'The second thing bends to किताबों, and the adjective follows the first thing: feminine plural, महँगी, with हैं. The others miss one of those.',
        },
      },
      {
        say: 'Now the slips. Check for these in your own sentences. The plural before से is the one most people forget.',
        board: {
          title: 'Catch the comparison slips',
          lines: [
            'ये जूते उन जूते से सस्ते हैं ✗   → जूतों',
            'यह दुकान उस दुकान से सस्ता है ✗   → सस्ती',
            'ये जूते उन जूतों से सस्ता हैं ✗   → सस्ते',
            'मैं लगता है ✗   → मुझे लगता है',
          ],
        },
      },
      {
        check: {
          ask: 'Which adjective never changes, whatever it describes?',
          replies: ['छोटा', 'सस्ता', 'आसान'],
          right: 2,
          why: 'आसान ends in a consonant, so it stays the same. छोटा and सस्ता end in ा and change: छोटी, छोटे, सस्ती, सस्ते.',
        },
      },
      {
        say: 'सबसे works the same way: the adjective follows the thing. सबसे सस्ती दुकान, सबसे आसान रास्ता. Opinion first, then the reason with क्योंकि.',
        board: {
          title: 'Opinion, reason, and replies',
          lines: [
            'मुझे लगता है कि यह दुकान सबसे सस्ती है।',
            '   क्योंकि यहाँ दाम कम हैं।   (दाम: prices)',
            'मुझे भी यही लगता है।   I think so too.',
            'आप सही कहते हैं, लेकिन मुझे ऐसा नहीं लगता।',
          ],
        },
      },
      { say: 'Do not say an opinion as a fact. Not “यह सबसे अच्छी है,” but “मुझे लगता है कि यह सबसे अच्छी है.” It is kinder, and honest.' },
      { phrase: { text: 'मुझे भी यही लगता है', say: 'mujhe bhī yahī lagtā hai · mu-jheh bhee ya-hee lug-taa hai', means: 'I think so too' } },
      { phrase: { text: 'यह सबसे सस्ती दुकान है', say: 'yah sabse sastī dukān hai · yeh sub-seh sus-tee du-kaan hai', means: 'This is the cheapest shop' } },
      { speak: { text: 'मेरे ख़याल से यह फ़िल्म उस फ़िल्म से अच्छी है', say: 'mere ḳhayāl se yah film us film se acchī hai · meh-reh kha-yaal seh yeh film us film seh achee hai', means: 'In my view this film is better than that film' } },
      { speak: { text: 'आप सही कहते हैं, लेकिन मुझे ऐसा नहीं लगता', say: 'āp sahī kahte haiṅ, lekin mujhe aisā nahīṅ lagtā', means: 'You are right, but I don’t think so' } },
      {
        check: {
          ask: 'A friend says “यह फ़िल्म सबसे अच्छी है.” You disagree but want to stay friendly. Which reply fits best?',
          replies: ['आप सही कहते हैं, लेकिन मुझे लगता है कि वह फ़िल्म ज़्यादा अच्छी है', 'मुझे भी यही लगता है', 'मैं सहमत हूँ'],
          right: 0,
          why: 'It agrees first, then gives your view with मुझे लगता है कि. The other two say you agree, and you do not.',
        },
      },
      { say: 'Imran has three posters with prices on them. He loves ranking things. Go to the wall and check his sums, and give him your view.' },
      {
        lab: {
          title: 'Imran ranks three posters',
          at: 2,
          intro: 'Come to the film posters. Imran has priced three of them, and he wants you to say which is cheaper than which.',
          steps: [
            { do: 'Read the price tags', see: 'Imran’s tags: पहला पोस्टर — सौ रुपये. दूसरा पोस्टर — दो सौ रुपये. तीसरा पोस्टर — पचास रुपये. (The first is 100, the second 200, the third 50.)' },
            {
              do: 'Compare the first two',
              ask: 'Which sentence is true?',
              replies: ['पहला पोस्टर दूसरे पोस्टर से सस्ता है', 'दूसरा पोस्टर पहले पोस्टर से सस्ता है', 'तीसरा पोस्टर सबसे महँगा है'],
              right: 0,
              why: '100 is less than 200, so the first is cheaper. Notice that दूसरा bends to दूसरे before से, like any adjective in ा.',
            },
            {
              do: 'Find the cheapest',
              ask: 'Say that the third poster is the cheapest (पोस्टर is masculine).',
              replies: ['तीसरा पोस्टर सबसे सस्ती है', 'तीसरा पोस्टर सबसे सस्ता है', 'तीसरे पोस्टर सबसे सस्ता है'],
              right: 1,
              why: 'सबसे, and the adjective follows the masculine singular thing: सस्ता, with है. तीसरा is the subject, not a word before a postposition, so it does not bend.',
            },
            {
              do: 'Answer Imran’s opinion',
              ask: 'Imran says: “मुझे लगता है कि पुराना पोस्टर सबसे सुंदर है.” You think so too. Reply.',
              replies: ['मैं सहमत नहीं हूँ', 'मुझे भी यही लगता है', 'मुझे लगता है कि नहीं है'],
              right: 1,
              why: 'मुझे भी यही लगता है is “I think so too.” The first says you disagree.',
            },
          ],
          record: 'In Hindi, write two comparisons with से and one सबसे sentence about three things you really own.',
          after: 'Comparing is how people choose. Say what is true, then what you think, and the choice is easy to follow.',
        },
      },
      { listen: { text: 'यह दुकान सबसे सस्ती है', ask: 'What does the speaker say?', replies: ['This shop is the cheapest', 'This shop is the oldest', 'This shop is cheaper than that one'], right: 0, why: 'सबसे सस्ती is “the cheapest,” with no second thing to compare to. Cheaper than that one would have से.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): These books are more expensive than those books.', accept: acc(['ये किताबें उन किताबों से महँगी हैं', 'ये किताबें उन किताबों से मंहगी हैं', 'ये किताबें उन किताबों से महंगी हैं', 'ये किताबें उन किताबों से ज़्यादा महँगी हैं'], ['ye|yeh', 'kitaaben|kitabein|kitaabein|kitabe|kitaben', 'un', 'kitaabon|kitabon|kitaabo', 'se|say', 'mehngi|mahngi|mehengi|mahengi', HAIN], ['ye|yeh', 'kitaaben|kitabein|kitaabein|kitabe|kitaben', 'un', 'kitaabon|kitabon|kitaabo', 'se|say', 'zyada|jyada', 'mehngi|mahngi|mehengi|mahengi', HAIN]), hint: 'ye kitaaben un … se mehngi hain' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I think that the train is faster than the bus.', accept: acc(['मुझे लगता है कि ट्रेन बस से तेज़ है', 'मुझे लगता है कि ट्रेन बस से तेज है', 'मुझे लगता है ट्रेन बस से तेज़ है', 'मुझे लगता है ट्रेन बस से तेज है'], ['mujhe|mujhay', 'lagta', 'hai', 'ki|ke', 'train|tren', 'bus', 'se', 'tez|tej', 'hai'], ['mujhe|mujhay', 'lagta', 'hai', 'train|tren', 'bus', 'se', 'tez|tej', 'hai']), hint: 'mujhe lagta hai ki train …' } },
      { note: { prompt: 'In Hindi, write four sentences about things you own or use: two comparisons with से, one with सबसे, one opinion with a reason.', example: 'मेरा फ़ोन पुराना है, लेकिन मेरी बहन के फ़ोन से सस्ता है। मुझे लगता है कि यह रास्ता सबसे आसान है।' } },
      { pause: PAUSE },
    ],
    recap: [
      'In A से B + adjective, the adjective follows the first thing and the second thing bends. The plural before से takes ओं: जूतों, किताबों, फ़िल्मों.',
      'Adjectives in ा change (सस्ता, सस्ती, सस्ते). Those ending in a consonant (तेज़, आसान, मुश्किल) stay the same.',
      'सबसे + adjective is “the most,” and the adjective follows the thing. Give an opinion with मुझे लगता है कि and a reason with क्योंकि.',
      'Agree with मुझे भी यही लगता है. Disagree softly with आप सही कहते हैं, लेकिन मुझे ऐसा नहीं लगता.',
    ],
    words: [
      { term: 'तेज़ (tez)', means: 'fast; sharp (never changes)', say: 'tez' },
      { term: 'आसान (āsān)', means: 'easy (never changes)', say: 'aa-saan' },
      { term: 'मुश्किल (mushkil)', means: 'hard; difficult (never changes)', say: 'mush-kil' },
      { term: 'जूता (jūtā)', means: 'shoe', say: 'joo-taa' },
      { term: 'रास्ता (rāstā)', means: 'way; road; route', say: 'raas-taa' },
      { term: 'ट्रेन (ṭren)', means: 'train', say: 'tren' },
      { term: 'बस (bas)', means: 'bus', say: 'bus' },
      { term: 'दाम (dām)', means: 'price', say: 'daam' },
      { term: 'पहला / दूसरा / तीसरा (pahlā / dūsrā / tīsrā)', means: 'first / second / third', say: 'peh-laa / doos-raa / tees-raa' },
      { term: 'ख़याल (ḳhayāl)', means: 'view; thought', say: 'kha-yaal' },
      { term: 'यही (yahī)', means: 'this very; just this', say: 'ya-hee' },
      { term: 'लेकिन (lekin)', means: 'but', say: 'leh-kin' },
    ],
    homework: {
      deed: 'Compare three real things in Hindi and record a one-minute voice note',
      how: '1. Pick three real things you choose between: three routes to class, three phones, three cafés, three apps. 2. Make a small table with one number for each (a price, minutes, a rating) so you compare facts. 3. Write six Hindi sentences: three comparisons with से, one with सबसे, two opinions with मुझे लगता है कि and क्योंकि. 4. Check the plural before से and every adjective, then record yourself reading them in one voice note on your phone and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hind202-8',
    title: 'Practice: one conversation, all the tools',
    minutes: 14,
    goals: [
      'Choose the future, शायद, the “we” form or अगर … तो by what you mean',
      'Ask “what, where, when shall we …?” with क्या, कहाँ, कब and कितने बजे',
      'Plan a real outing in one short conversation and settle it',
    ],
    steps: [
      {
        say: 'Last of the practice lessons, and the hardest in one way: no new tool. You mix all four, and the skill is knowing which one the meaning wants.',
        board: {
          title: 'HIND 202 · Practice: a whole plan',
          lines: [
            'The case: Meena and Rohan plan Saturday',
            'The skill: pick the form by the meaning',
            'The trap: चलें or चलेंगे; शायद or ज़रूर',
            'The check: say it, then settle it: पक्का?',
          ],
        },
      },
      {
        say: 'Here is a whole phone call, worked slowly. Read it aloud once, then we take it apart.',
        board: {
          title: 'Saturday’s plan',
          lines: [
            'मीना: शनिवार को क्या करें?',
            'रोहन: फ़िल्म देखें? कितने बजे मिलें?',
            'मीना: शाम को छह बजे मिलते हैं।',
            'रोहन: शायद मैं थोड़ी देर से आऊँगा।',
            'मीना: ठीक है। अगर बारिश होगी, तो घर पर चाय पिएँगे।',
          ],
        },
      },
      {
        say: 'Look at which form each line wanted. Together, the “we” form. Not sure, शायद. A sure plan, the future. A condition, अगर, with a future on each side.',
        board: {
          title: 'Choose the form by the meaning',
          lines: [
            'Sure plan → future:  मैं आऊँगा',
            'Not sure → शायद + future:  शायद मैं आऊँगा',
            'Together → we-form:  मिलें?  चलें?',
            'If → अगर … तो, a future in both halves',
          ],
        },
      },
      { say: 'The we-form works with question words. क्या खाएँ? is “What shall we eat?” कहाँ चलें? “Where shall we go?” कब मिलें? “When shall we meet?”' },
      { say: 'चलें asks what to do together. चलेंगे states or asks a plan: हम चलेंगे, “we will go.” And मिलते हैं, “let’s meet,” settles a plan on the spot.' },
      { say: 'The we-form is a question only because your voice rises. In writing, add the question mark. Said flat, चलें is more like “let us go.”' },
      { say: 'With someone older, be polite: चलिए, आप क्या लेंगे? With a friend, चलो. The suggestion itself stays the we-form.' },
      { say: 'A good plan answers four things: when, where, with whom, and what if. The what-if is the अगर … तो. Plans with a backup are plans that happen.' },
      { say: 'Say the plan in order: क्या, कब, कहाँ, फिर अगर. The order keeps you from forgetting the part you will miss most, the backup.' },
      { phrase: { text: 'शनिवार को क्या करें?', say: 'śanivār ko kyā kareṅ? · sha-ni-vaar ko kyaa ka-reh(n)', means: 'What shall we do on Saturday?' } },
      { phrase: { text: 'कितने बजे मिलें?', say: 'kitne baje mileṅ? · kit-neh ba-jeh mi-leh(n)', means: 'What time shall we meet?' } },
      { phrase: { text: 'शायद मैं थोड़ी देर से आऊँगा', say: 'śāyad maiṅ thoṛī der se āūṅgā · shaa-yud mai(n) tho-ree der seh aa-oo(n)-gaa', means: 'Maybe I will come a little late (a man)' } },
      { phrase: { text: 'अगर बारिश होगी, तो हम घर पर चाय पिएँगे', say: 'agar bāriś hogī, to ham ghar par chāy pieṅge', means: 'If it rains, we will have tea at home' } },
      { speak: { text: 'फ़िल्म देखें?', say: 'film dekheṅ? · film deh-kheh(n)', means: 'Shall we watch a film?' } },
      { speak: { text: 'हम कहाँ खाएँ?', say: 'ham kahāṅ khāeṅ? · hum ka-haa(n) khaa-eh(n)', means: 'Where shall we eat?' } },
      { speak: { text: 'ठीक है, छह बजे मिलते हैं', say: 'ṭhīk hai, chhah baje milte haiṅ · theek hai, chheh ba-jeh mil-teh hai(n)', means: 'OK, let’s meet at six' } },
      {
        check: {
          ask: 'You want to ask a friend what you two should eat. Which is right?',
          replies: ['हम क्या खाऊँ?', 'हम क्या खाया?', 'हम क्या खाएँ?'],
          right: 2,
          why: 'For “we,” the we-form: खाएँ. खाऊँ is “I,” and खाया is the past.',
        },
      },
      {
        say: 'Now the slips of a mixed conversation. Say each wrong one aloud and hear what is off: the person does not match, or the tenses do not.',
        board: {
          title: 'Catch the plan slips',
          lines: [
            'हम कहाँ जाऊँ? ✗   “we” needs जाएँ',
            'अगर समय होगा, तो मैं आया ✗   आऊँगा',
            'शायद नहीं वह आएगा ✗   शायद वह नहीं आएगा',
            'हम कहाँ जाएँ? ✓ · शायद वह नहीं आएगा ✓',
          ],
        },
      },
      {
        check: {
          ask: 'You are not sure you can come. Which sentence says so?',
          replies: ['मैं ज़रूर आऊँगा', 'शायद मैं आऊँगा', 'मैं नहीं आया'],
          right: 1,
          why: 'शायद is “maybe,” with the future. ज़रूर is “certainly,” and नहीं आया says you did not come.',
        },
      },
      { say: 'End a plan by settling it. ठीक है, तो पक्का? means “OK, so that’s settled?” Say it back: तो शनिवार, शाम छह बजे, ठीक? A repeated plan is a kept plan.' },
      {
        check: {
          ask: 'Which sentence says “If the bus is late, I will come on foot” (बस is feminine)?',
          replies: ['अगर बस देर से आएगी, तो मैं पैदल आऊँगा', 'अगर बस देर से आएगा, तो मैं पैदल आऊँगा', 'अगर बस देर से आई, तो मैं पैदल आऊँगा'],
          right: 0,
          why: 'Both halves look ahead, and the verbs match their doers: बस, feminine, आएगी; मैं, a man, आऊँगा. The second has a masculine verb for बस.',
        },
      },
      { say: 'Aunty is on the swing, looking at the clouds. She wants to plan Saturday and she asks questions the whole time. Go and settle it with her.' },
      {
        lab: {
          title: 'Settling Saturday with Aunty',
          at: 1,
          intro: 'Come to the swing. Sarla Aunty is planning Saturday out loud, and she wants answers in Hindi. Settle the plan with her.',
          steps: [
            { do: 'Listen to Aunty', see: 'Aunty looks at the sky: “शनिवार को क्या करें? शायद मंदिर चलें, या घर पर चाय पिएँ?” (What shall we do on Saturday? Maybe go to the temple, or have tea at home?)' },
            {
              do: 'Ask what to eat',
              ask: 'Ask Aunty: “What shall we eat?”',
              replies: ['हम क्या खाएँगा?', 'हम क्या खाया?', 'हम क्या खाएँ?'],
              right: 2,
              why: 'For a suggestion together, the we-form: खाएँ, with क्या first. The other two do not agree with हम or are the past.',
            },
            {
              do: 'Plan for the rain',
              ask: 'Aunty says: “अगर बारिश होगी, तो हम घर पर चाय पिएँगे.” It rains on Saturday. What do they do?',
              replies: ['Have tea at home', 'Go to the temple', 'Go to the market'],
              right: 0,
              why: 'अगर बारिश होगी, तो घर पर चाय: the rain plan is tea at home.',
            },
            {
              do: 'Fix the time',
              ask: 'Suggest meeting at six.',
              replies: ['छह बजे मिला?', 'छह बजे मिलें?', 'छह बजे मिलूँगा?'],
              right: 1,
              why: 'The we-form मिलें, with a rising voice, is “Shall we meet?” मिला is the past, and मिलूँगा is about “I.”',
            },
            { do: 'Settle it', see: 'You say: “तो शनिवार, शाम छह बजे, ठीक?” Aunty claps her hands: “पक्का!” (Settled!)' },
          ],
          record: 'In Hindi, write a five-line plan call for a real outing with a friend: a suggestion, a time, a शायद and an अगर … तो.',
          after: 'That is a whole conversation made of small tools. You can plan a real week in Hindi now.',
        },
      },
      { listen: { text: 'अगर समय होगा, तो मैं ज़रूर आऊँगी', ask: 'What does she say?', replies: ['If she has time, she will certainly come', 'She came because she had time', 'She will certainly not come'], right: 0, why: 'अगर … तो with two futures, and ज़रूर is “certainly.” आऊँगी is “I will come,” said by a woman.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): What shall we eat?', accept: acc(['हम क्या खाएँ', 'क्या खाएँ', 'हम क्या खाएं', 'क्या खाएं', 'हम क्या खायें', 'क्या खायें', 'क्या हम खाएँ', 'क्या हम खाएं'], ['hum|ham', 'kya|kyaa', 'khayen|khaen|khaayen|khayein|khaein|khaaen'], ['kya|kyaa', 'khayen|khaen|khaayen|khayein|khaein|khaaen'], ['kya|kyaa', 'hum|ham', 'khayen|khaen|khaayen|khayein|khaein|khaaen']), hint: 'kya … (the we-form of khana)' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Maybe I will come late.', accept: acc(['शायद मैं देर से आऊँगा', 'शायद मैं देर से आऊँगी', 'मैं शायद देर से आऊँगा', 'मैं शायद देर से आऊँगी', 'शायद मैं थोड़ी देर से आऊँगा', 'शायद मैं थोड़ी देर से आऊँगी'], ['shayad|shaayad', MAIN, 'der|deri', 'se', 'aunga|aaunga|aoonga|aungi|aaungi|aoongi'], ['shayad|shaayad', MAIN, 'thodi|thori', 'der', 'se', 'aunga|aaunga|aoonga|aungi|aaungi|aoongi'], [MAIN, 'shayad|shaayad', 'der|deri', 'se', 'aunga|aaunga|aoonga|aungi|aaungi|aoongi']), hint: 'shayad main der se …' } },
      { explain: { ask: 'In your own words: how do you tell चलें from चलेंगे, and when do you use शायद?', look: ['together', 'suggest', 'plan', 'maybe', 'future'], model: 'चलें, the we-form with a rising voice, suggests doing something together: shall we go? चलेंगे states a plan: we will go. शायद means maybe and goes with a future verb when I am not sure.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Pick the form by the meaning: a sure plan is the future, not sure is शायद + future, together is the we-form, a condition is अगर … तो with futures.',
      'The we-form works with question words: क्या खाएँ? कहाँ चलें? कब मिलें? कितने बजे मिलें?',
      'मिलते हैं settles a plan on the spot. Close a plan with ठीक है, तो पक्का? and say it back.',
      'Slips to catch: a wrong person in the we-form (हम … जाऊँ), a past verb in an अगर plan, and नहीं in the wrong place.',
    ],
    words: [
      { term: 'क्या करें? (kyā kareṅ?)', means: 'what shall we do?', say: 'kyaa ka-reh(n)' },
      { term: 'कहाँ (kahāṅ)', means: 'where', say: 'ka-haa(n)' },
      { term: 'कितने बजे (kitne baje)', means: 'at what time', say: 'kit-neh ba-jeh' },
      { term: 'शाम (śām)', means: 'evening', say: 'shaam' },
      { term: 'देर (der)', means: 'delay; lateness', say: 'der' },
      { term: 'थोड़ी देर (thoṛī der)', means: 'a little while', say: 'tho-ree der' },
      { term: 'ज़रूर (zarūr)', means: 'certainly', say: 'za-roor' },
      { term: 'पक्का (pakkā)', means: 'settled; for sure', say: 'puk-kaa' },
      { term: 'मिलते हैं (milte haiṅ)', means: 'let’s meet', say: 'mil-teh hai(n)' },
      { term: 'पैदल (paidal)', means: 'on foot', say: 'pai-dul' },
      { term: 'देर से (der se)', means: 'late', say: 'der seh' },
      { term: 'मंदिर (mandir)', means: 'temple', say: 'mun-dir' },
    ],
    homework: {
      deed: 'Plan one real outing in Hindi, then settle it with a real person',
      how: '1. Pick a real outing this week with a friend or family member: a walk, a meal, a game. 2. Write a five-line call in Hindi: a “we” question, a time, one शायद, one अगर … तो and a closing पक्का? 3. Read both parts aloud, then say your part to the person or send it as a voice note, and see what they answer. 4. Write down what you agreed, in Hindi, as a one-line plan.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hind202-9',
    title: 'On the job: booking an appointment at a front desk',
    minutes: 14,
    goals: [
      'Offer a time, take a day and confirm it with क्या … ठीक रहेगा? and आपको … आना है',
      'Read back the five facts of a booking, and keep health talk with a qualified interpreter',
      'Write a short Hindi confirmation text that an employer would send',
    ],
    steps: [
      {
        say: 'नमस्ते! Unit three is about work: how people paid to do this do it today. Our case is the front desk of a small neighborhood clinic.',
        board: {
          title: 'HIND 202 · On the job: the front desk',
          lines: [
            'The case: Mr. Sharma phones to book a visit',
            'The tools: the booking calendar, a reminder text',
            'The standard: read it back; keep it private',
            'The result: a confirmation text in Hindi',
          ],
        },
      },
      {
        say: 'A front-desk worker must get five facts right every time. Miss one, and a patient stands at the wrong door at the wrong hour.',
        board: {
          title: 'The five facts of a booking',
          lines: [
            '1. नाम   the name, spelled right',
            '2. दिन और तारीख़   the day and the date',
            '3. समय   the time',
            '4. क्या लाना है   what to bring',
            '5. फ़ोन   a number to reach him',
          ],
        },
      },
      {
        say: 'One line you never cross. Hindi at the desk is for days, times, forms and directions. Medical talk goes to a qualified interpreter.',
        board: {
          title: 'Where your Hindi stops',
          lines: [
            'Hindi at the desk: days, times, forms, the way in',
            'Medical talk: a qualified interpreter',
            'Never explain a medicine, a result or a risk',
            'मैं नर्स को बुलाती हूँ।   I call the nurse.',
          ],
        },
      },
      { say: 'In the U.S., clinics are expected to offer a qualified interpreter for medical talk. A friend, a child or a coworker who speaks some Hindi is not one.' },
      { say: 'Offering a time uses the future of रहना: क्या सोमवार ठीक रहेगा? “Will Monday be all right?” The answer is हाँ, ठीक रहेगा, or a reason he cannot.' },
      {
        say: 'Here is the call, worked slowly. Neha is at the desk. Mr. Sharma works on Monday, so he says what he has to do, with the frame you know.',
        board: {
          title: 'The call',
          lines: [
            'नेहा: क्या सोमवार सुबह दस बजे ठीक रहेगा?',
            'शर्मा जी: नहीं, मुझे उस दिन काम पर जाना है।',
            'नेहा: तो मंगलवार शाम पाँच बजे?',
            'शर्मा जी: हाँ, मंगलवार ठीक रहेगा।',
            'नेहा: आपको मंगलवार को शाम पाँच बजे आना है।',
          ],
        },
      },
      { phrase: { text: 'क्या सोमवार ठीक रहेगा?', say: 'kyā somvār ṭhīk rahegā? · kyaa sohm-vaar theek ra-heh-gaa', means: 'Will Monday be all right?' } },
      { phrase: { text: 'आपको मंगलवार को शाम पाँच बजे आना है', say: 'āpko maṅgalvār ko śām pāṅch baje ānā hai · aap-ko mun-gul-vaar ko shaam paa(n)ch ba-jeh aa-naa hai', means: 'You have to come on Tuesday at five in the evening' } },
      { speak: { text: 'आपका नाम क्या है?', say: 'āpkā nām kyā hai? · aap-kaa naam kyaa hai', means: 'What is your name?' } },
      {
        check: {
          ask: 'You are the front desk. Which sentence tells him he has to come on Tuesday at five?',
          replies: ['आप मंगलवार को पाँच बजे आया', 'आपको मंगलवार को पाँच बजे आएगा', 'आपको मंगलवार को पाँच बजे आना है'],
          right: 2,
          why: 'It is the must frame: आपको … आना है. The first mixes a past verb with आप, and the second puts a future verb after आपको.',
        },
      },
      { say: 'Ask the spelling: कृपया नाम की स्पेलिंग बताइए. कृपया is a formal “please.” Then: अपना बीमा कार्ड और आईडी लाइए, “bring your insurance card and ID.”' },
      { phrase: { text: 'अपना बीमा कार्ड लाइए', say: 'apnā bīmā kārḍ lāie · ap-naa bee-maa kaard laa-i-yeh', means: 'Please bring your insurance card' } },
      { say: 'Then read it back, as every desk does: मैं फिर से बताती हूँ, मंगलवार, शाम पाँच बजे. A read-back catches a mishearing while it costs nothing.' },
      { phrase: { text: 'मैं फिर से बताती हूँ', say: 'maiṅ phir se batātī hūṅ · mai(n) fir seh ba-taa-tee hoo(n)', means: 'Let me say it again (a woman)' } },
      {
        check: {
          ask: 'A caller asks, “Is this medicine safe with my other pills?” You speak a little Hindi. What is the right move?',
          replies: ['Say you will get the nurse, and use a qualified interpreter', 'Answer from what you have read', 'Ask his son to explain it to him'],
          right: 0,
          why: 'Medicine questions are for the nurse or doctor, and the talk needs a qualified interpreter. A guess from the desk, or a family member, can go badly wrong.',
        },
      },
      { say: 'The tool is a booking calendar: the clinic’s software, or a shared Google Calendar. Each booking holds the name, day, time, phone and language.' },
      { say: 'The language note tells the next person at the desk that he needs an interpreter. And keep it private: in the U.S. HIPAA protects health information.' },
      {
        say: 'The result is a confirmation text. It says only what a stranger could read: day, time, what to bring and a number. Never the reason for the visit.',
        board: {
          title: 'The confirmation text',
          lines: [
            'नमस्ते! आपको मंगलवार, 14 तारीख़ को शाम पाँच बजे आना है।',
            'कृपया अपना बीमा कार्ड और आईडी लाइए।',
            'अगर कोई बदलाव होगा, तो कृपया हमें फ़ोन कीजिए।',
            'धन्यवाद!',
          ],
        },
      },
      { speak: { text: 'अगर कोई बदलाव होगा, तो कृपया हमें फ़ोन कीजिए', say: 'agar koī badlāv hogā, to kṛpayā hameṅ fon kījie', means: 'If there is any change, please phone us' } },
      { speak: { text: 'मैं नर्स को बुलाती हूँ', say: 'maiṅ nars ko bulātī hūṅ · mai(n) nurs ko bu-laa-tee hoo(n)', means: 'I will call the nurse (a woman)' } },
      { say: 'The clinic’s appointment book is open on the demonstration table. Book Mr. Sharma in, and keep every fact and rule we just went through.' },
      {
        lab: {
          title: 'The appointment book',
          at: 0,
          intro: 'Come to the demonstration table. The appointment book is open at this week. Book Mr. Sharma in, and be careful of all five facts.',
          steps: [
            { do: 'Read the book', see: 'Monday 10:00 is booked, and Monday 11:00 is free. Tuesday 5:00 PM is free. Mr. Sharma works on Monday.' },
            {
              do: 'Offer Tuesday',
              ask: 'Offer Mr. Sharma Tuesday at five in the evening.',
              replies: ['क्या मंगलवार शाम पाँच बजे जाऊँगी?', 'क्या मंगलवार शाम पाँच बजे ठीक रहा?', 'क्या मंगलवार शाम पाँच बजे ठीक रहेगा?'],
              right: 2,
              why: 'To offer a time: क्या … ठीक रहेगा? The future of रहना asks whether it will be all right.',
            },
            {
              do: 'Write the language note',
              ask: 'What must you write in the book, for the next person at the desk, besides his name and the time?',
              replies: ['That he speaks Hindi and may need an interpreter', 'What he thinks about the weather', 'How much he earns'],
              right: 0,
              why: 'The next person at the desk must know he needs Hindi and an interpreter. The other two are not the clinic’s business.',
            },
            {
              do: 'Tell him what to bring',
              ask: 'He asks what to bring. Which is right?',
              replies: ['अपना बीमा कार्ड और आईडी लाइए', 'अपना बीमा कार्ड और आईडी लाया', 'अपना बीमा कार्ड और आईडी लूँगा'],
              right: 0,
              why: 'A polite request ends in -इए: लाइए, “please bring.” लाया is the past, and लूँगा is “I will take.”',
            },
            {
              do: 'Choose the safe text',
              ask: 'Which text may you send his phone?',
              replies: ['Your test showed a problem. Please come on Tuesday at 5.', 'Your visit is Tuesday at 5. Please bring your insurance card.', 'Mr. Sharma is a patient of Dr. Rao for his heart.'],
              right: 1,
              why: 'A text can be read by anyone holding the phone, so it holds only the day, the time and what to bring. A reason, a result or a doctor’s name stays out.',
            },
          ],
          record: 'In Hindi, write the confirmation text for one booking: the day, the date, the time, what to bring and a number to call.',
          after: 'A confirmation text is plain, polite and private. Send one like it and any clinic will know you have done this before.',
        },
      },
      { listen: { text: 'मुझे उस दिन काम पर जाना है', ask: 'Why can he not come that day?', replies: ['He has to go to work that day', 'He is going on a trip that day', 'He is not well that day'], right: 0, why: 'मुझे … जाना है is “I have to go,” and काम पर is “to work.” Nothing here says he is ill or away.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Will Tuesday at five be all right?', accept: acc(['क्या मंगलवार को पाँच बजे ठीक रहेगा', 'क्या मंगलवार पाँच बजे ठीक रहेगा', 'क्या मंगलवार शाम को पाँच बजे ठीक रहेगा', 'क्या मंगलवार शाम पाँच बजे ठीक रहेगा', 'मंगलवार को पाँच बजे ठीक रहेगा'], ['kya|kyaa', 'mangalvar|mangalwar|mangalvaar', 'ko', 'paanch|panch|5', 'baje|bje', 'theek|thik|thick', 'rahega'], ['kya|kyaa', 'mangalvar|mangalwar|mangalvaar', 'paanch|panch|5', 'baje|bje', 'theek|thik|thick', 'rahega'], ['kya|kyaa', 'mangalvar|mangalwar|mangalvaar', 'shaam|sham', 'paanch|panch|5', 'baje|bje', 'theek|thik|thick', 'rahega']), hint: 'kya mangalvar … theek rahega' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): You have to come on Monday at ten.', accept: acc(['आपको सोमवार को दस बजे आना है', 'आपको सोमवार को दस बजे आना हैं', 'आपको सोमवार दस बजे आना है'], ['aapko|apko', 'somvar|somwar|somvaar', 'ko', 'das|dus', 'baje|bje', 'aana|ana', 'hai|hain'], ['aapko|apko', 'somvar|somwar|somvaar', 'das|dus', 'baje|bje', 'aana|ana', 'hai|hain']), hint: 'aapko somvar ko … aana hai' } },
      { note: { prompt: 'In Hindi, write a three-line confirmation text for a real appointment of your own: the day and time, what to bring, and a line for changes.', example: 'आपको शुक्रवार को सुबह नौ बजे आना है। कृपया अपना कार्ड लाइए। अगर कोई बदलाव होगा, तो फ़ोन कीजिए।' } },
      { pause: PAUSE },
    ],
    recap: [
      'A booking has five facts: the name, the day and date, the time, what to bring and a phone number. Read them back before the call ends.',
      'Offer a time with क्या … ठीक रहेगा? Tell him with आपको … आना है. A polite request ends in -इए: लाइए, बताइए, कीजिए.',
      'Your Hindi at the desk covers days, times and forms. Medical talk goes to a qualified interpreter, and you never explain a medicine or a result.',
      'A confirmation text is plain, polite and private: the day, the time, what to bring and a number. Keep health information out of it.',
    ],
    words: [
      { term: 'ठीक रहेगा (ṭhīk rahegā)', means: 'will be all right; will suit', say: 'theek ra-heh-gaa' },
      { term: 'आपको … आना है (āpko … ānā hai)', means: 'you have to come', say: 'aap-ko … aa-naa hai' },
      { term: 'कृपया (kṛpayā)', means: 'please (formal)', say: 'kri-pa-yaa' },
      { term: 'बदलाव (badlāv)', means: 'change', say: 'bud-laav' },
      { term: 'तारीख़ (tārīḳh)', means: 'date (of the month)', say: 'taa-reekh' },
      { term: 'बीमा (bīmā)', means: 'insurance', say: 'bee-maa' },
      { term: 'फिर से (phir se)', means: 'again', say: 'fir seh' },
      { term: 'काम पर (kām par)', means: 'at work; to work', say: 'kaam par' },
      { term: 'नर्स (nars)', means: 'nurse', say: 'nurs' },
      { term: 'बुलाना (bulānā)', means: 'to call; to summon', say: 'bu-laa-naa' },
      { term: 'धन्यवाद (dhanyavād)', means: 'thank you', say: 'dhun-ya-vaad' },
      { term: 'फ़ोन करना (fon karnā)', means: 'to phone', say: 'fon kur-naa' },
    ],
    homework: {
      deed: 'Write a Hindi confirmation text for a real appointment of your own',
      how: '1. Pick a real appointment, meeting or class of your own in the next week (a haircut, an advising meeting, a tutoring session). Open your calendar app and read off the day, the date and the time. 2. Write a three- or four-line Hindi text: आपको … आना है, one thing to bring (कृपया … लाइए), and a line for changes (अगर कोई बदलाव होगा, तो …). 3. Leave out anything private. 4. Read it aloud, run the three-question check on every verb, and keep the text.',
      link: 'https://calendar.google.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hind202-10',
    title: 'On the job: serving a café customer',
    minutes: 14,
    goals: [
      'Take an order in Hindi: आप क्या लेंगे? and read it back',
      'Ask about allergies, and never guess about ingredients',
      'Write an end-of-shift note that tells a manager what customers wanted',
    ],
    steps: [
      {
        say: 'This lesson is a café job. Hindi-speaking customers like to be served in Hindi, and a good server also keeps people safe and keeps count.',
        board: {
          title: 'HIND 202 · On the job: the café',
          lines: [
            'The case: a customer orders tea and snacks',
            'The tools: the menu, the order ticket, the POS screen',
            'The standard: ask about allergies, read it back',
            'The result: a shift note for the manager',
          ],
        },
      },
      {
        say: 'A server’s work has five steps, and they are the same in any café. Each step has a Hindi line you can use.',
        board: {
          title: 'The order in five steps',
          lines: [
            '1. Greet: नमस्ते! आइए, बैठिए।',
            '2. Ask: आप क्या लेंगे?',
            '3. Allergies: क्या आपको किसी चीज़ से एलर्जी है?',
            '4. Read back: तो … ठीक है?',
            '5. More?: क्या आप कुछ और लेंगे?',
          ],
        },
      },
      { say: 'आइए and बैठिए are polite requests: “please come in, please sit.” आप क्या लेंगे? uses the future of लेना, to take or have: लूँगा, लेगा, लोगे, लेंगे.' },
      {
        say: 'The customer’s side. He orders in the future, “I will have”: मैं एक चाय और दो समोसे लूँगा. A woman says लूँगी. Here is a short order.',
        board: {
          title: 'At the table',
          lines: [
            'आप क्या लेंगे?   What will you have?',
            'मैं एक मसाला चाय और दो समोसे लूँगा।',
            'आपको कितनी चीनी चाहिए?   How much sugar?',
            'थोड़ी कम चीनी।   A little less sugar.',
            'क्या आप कुछ और लेंगे?   Anything else?',
          ],
        },
      },
      { say: 'कितना agrees with the thing, as it did in HIND 103: कितनी चीनी (feminine) but कितना दूध (masculine). थोड़ी चीनी, थोड़ा दूध, the same way.' },
      { phrase: { text: 'आप क्या लेंगे?', say: 'āp kyā leṅge? · aap kyaa leh(n)-geh', means: 'What will you have? (polite)' } },
      { phrase: { text: 'मैं एक चाय और दो समोसे लूँगा', say: 'maiṅ ek chāy aur do samose lūṅgā · mai(n) ek chaay aur do sa-mo-seh loo(n)-gaa', means: 'I will have one tea and two samosas (a man)' } },
      { speak: { text: 'आपको कितनी चीनी चाहिए?', say: 'āpko kitnī chīnī chāhie? · aap-ko kit-nee chee-nee chaa-hi-yeh', means: 'How much sugar do you want?' } },
      {
        check: {
          ask: 'Which fits? आपको ___ दूध चाहिए? (दूध is masculine)',
          replies: ['कितनी', 'कितना', 'कितने'],
          right: 1,
          why: 'कितना agrees with the thing: दूध is masculine and one, so कितना. कितनी goes with a feminine thing like चीनी.',
        },
      },
      { say: 'Now safety. A food allergy can put a person in the hospital. In the U.S. servers are trained to ask, and to tell the kitchen every time, not to guess.' },
      {
        say: 'Ask: क्या आपको किसी चीज़ से एलर्जी है? If he says yes, mark the ticket and tell the kitchen. If you do not know what is in a dish, say so, and ask.',
        board: {
          title: 'Allergies: say only what you know',
          lines: [
            'क्या आपको किसी चीज़ से एलर्जी है?',
            'मुझे दूध से एलर्जी है।   I am allergic to milk.',
            'इसमें दूध है।   This has milk in it.',
            'मैं अभी पूछता हूँ।   I will ask right now.',
          ],
        },
      },
      { phrase: { text: 'क्या आप कुछ और लेंगे?', say: 'kyā āp kuchh aur leṅge? · kyaa aap kuchh aur leh(n)-geh', means: 'Will you have anything else? (polite)' } },
      { phrase: { text: 'क्या आपको किसी चीज़ से एलर्जी है?', say: 'kyā āpko kisī chīz se elarjī hai? · kyaa aap-ko ki-see cheez seh e-lur-jee hai', means: 'Are you allergic to anything?' } },
      { speak: { text: 'इसमें दूध है', say: 'isme dūdh hai · is-meh doodh hai', means: 'This has milk in it' } },
      { speak: { text: 'मैं अभी पूछता हूँ', say: 'maiṅ abhī pūchhtā hūṅ · mai(n) ub-hee poo-chh-taa hoo(n)', means: 'I will ask right now (a man)' } },
      {
        check: {
          ask: 'A customer says he is allergic to peanuts and asks whether a snack has them. You do not know. What do you say?',
          replies: ['इसमें मूँगफली नहीं है', 'ज़रूर खाइए, कुछ नहीं होगा', 'मैं अभी पूछता हूँ'],
          right: 2,
          why: 'You say only what you know, and you ask the kitchen. The first and the second make a promise nobody has checked, and an allergy is not the time for that.',
        },
      },
      { say: 'Read the order back: तो एक मसाला चाय और दो समोसे, ठीक है? Never say a dish is free of something unless the kitchen has confirmed it.' },
      { say: 'The tools: the order ticket or the point-of-sale (POS) screen, with the allergy note at the top, and the menu with its ingredients. Learn the menu.' },
      {
        say: 'Last, the result. At the end of a shift a good server tells the manager what customers asked for. Counts beat guesses, and they are easy to keep.',
        board: {
          title: 'End-of-shift note',
          lines: [
            'Shift note — Saturday, 11 to 3',
            'Asked for most: masala chai (9), samosas (6)',
            'Two guests asked for कम चीनी (less sugar)',
            'One milk allergy: told the kitchen, marked the ticket',
            'Idea: a small sign saying which snacks have milk',
          ],
        },
      },
      { say: 'Notice what the note does. It gives numbers, one fact about safety, and one small idea. A manager can read it in ten seconds and act on it.' },
      { say: 'Sarla Aunty is on the courtyard swing with her tray, and for this exercise she is your customer. Take her order, and keep to the five steps.' },
      {
        lab: {
          title: 'Aunty orders tea',
          at: 1,
          intro: 'Come to the swing. Sarla Aunty is your customer for the next few minutes. Greet her, take her order, and watch the safety steps.',
          steps: [
            { do: 'Greet her', see: 'You say “नमस्ते! आइए, बैठिए.” Aunty settles on the swing: “एक चाय दीजिए, बेटा.” (One tea, please, dear.)' },
            {
              do: 'Ask if she wants more',
              ask: 'Ask Aunty politely whether she will have anything else.',
              replies: ['क्या तुम कुछ और लेगी?', 'क्या आप कुछ और लेंगी?', 'क्या आप कुछ और लिया?'],
              right: 1,
              why: 'आप takes the plural, and for a woman the ending is -ंगी: लेंगी. The first mixes तुम with a singular verb, and the third is the past.',
            },
            {
              do: 'Hear her sugar',
              ask: 'Aunty says: “थोड़ी कम चीनी.” What goes on the ticket?',
              replies: ['Extra sugar', 'A little less sugar', 'No tea'],
              right: 1,
              why: 'थोड़ी कम चीनी is “a little less sugar.” थोड़ी is feminine because चीनी is.',
            },
            {
              do: 'Hear her allergy',
              ask: 'Aunty says: “मुझे दूध से एलर्जी है.” What do you do?',
              replies: ['Tell the kitchen and mark the ticket', 'Say it is fine and serve', 'Offer her milk anyway'],
              right: 0,
              why: 'A milk allergy goes on the ticket, and the kitchen is told. Never guess, and never serve what you are not sure of.',
            },
            { do: 'Read the order back', see: 'You say: “तो एक चाय, थोड़ी कम चीनी, बिना दूध की, ठीक है?” Aunty nods: “हाँ, बिल्कुल.” (Yes, exactly.)' },
          ],
          record: 'In Hindi, write a short order for a real café: what you would have, and one line about sugar or milk.',
          after: 'You greeted, took the order, kept her safe and read it back. That is a server’s whole job.',
        },
      },
      { listen: { text: 'मुझे दूध से एलर्जी है', ask: 'What does the customer say?', replies: ['He is allergic to milk', 'He wants more milk', 'He likes milk in his tea'], right: 0, why: 'एलर्जी है is “has an allergy,” and दूध से is “to milk.” It is the sentence that sends you to the kitchen.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): What will you have? (polite)', accept: acc(['आप क्या लेंगे', 'आप क्या लेंगी', 'आप क्या लेंगें'], ['aap|ap', 'kya|kyaa', 'lenge|lengi|lengay']), hint: 'aap kya …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I will have one tea and two samosas.', accept: acc(['मैं एक चाय और दो समोसे लूँगा', 'मैं एक चाय और दो समोसे लूँगी', 'मैं एक चाय और दो समोसे लूंगा', 'मैं एक चाय और दो समोसे लूंगी', 'मैं एक चाय और दो समोसे लुंगा', 'मैं एक चाय और दो समोसे लुंगी'], [MAIN, 'ek', 'chai|chay|chaay', 'aur', 'do', 'samose|samosay|samosey', 'lunga|loonga|lungi|loongi']), hint: 'main ek chai aur do … lunga' } },
      { note: { prompt: 'In Hindi, write the five steps of an order for a café you know, one line each, with one allergy line.', example: 'नमस्ते! आइए, बैठिए। आप क्या लेंगे? क्या आपको किसी चीज़ से एलर्जी है?' } },
      { pause: PAUSE },
    ],
    recap: [
      'An order has five steps: greet, ask (आप क्या लेंगे?), allergies, read back, and “anything else?”. Each has a standard Hindi line.',
      'लेना in the future is how orders are said: मैं एक चाय लूँगा, आप क्या लेंगे? कितना and थोड़ा agree with the thing: कितनी चीनी, कितना दूध.',
      'Ask about allergies every time, mark the ticket, tell the kitchen, and say only what you know. Never promise a dish is free of something unchecked.',
      'A shift note gives counts, one safety fact and one small idea, so a manager can read it in seconds.',
    ],
    words: [
      { term: 'लेना (lenā)', means: 'to take; to have', say: 'leh-naa' },
      { term: 'चीनी (chīnī)', means: 'sugar', say: 'chee-nee' },
      { term: 'दूध (dūdh)', means: 'milk', say: 'doodh' },
      { term: 'मसाला चाय (masālā chāy)', means: 'spiced tea', say: 'ma-saa-laa chaay' },
      { term: 'एलर्जी (elarjī)', means: 'allergy', say: 'e-lur-jee' },
      { term: 'अभी (abhī)', means: 'right now', say: 'ub-hee' },
      { term: 'पूछना (pūchhnā)', means: 'to ask (a question)', say: 'poo-chh-naa' },
      { term: 'कुछ और (kuchh aur)', means: 'something more', say: 'kuchh aur' },
      { term: 'कितना (kitnā)', means: 'how much', say: 'kit-naa' },
      { term: 'आइए (āie)', means: 'please come in', say: 'aa-i-yeh' },
      { term: 'बैठिए (baiṭhie)', means: 'please sit', say: 'bai-thi-yeh' },
      { term: 'मूँगफली (mūṅgphalī)', means: 'peanut', say: 'moo(n)g-fu-lee' },
    ],
    homework: {
      deed: 'Make a Hindi order card and serve one real person with it',
      how: '1. On paper or in a document, list six items a café might sell, with their Hindi names. 2. Write the five server lines in Hindi: the greeting, आप क्या लेंगे?, the allergy question, the read-back and “anything else?”. 3. Play the server for a family member or friend (or aloud to yourself), and have them order; write down what they asked for. 4. Write a four-line shift note from that sitting, with counts, and keep the card and the note.',
      link: 'https://www.shabdkosh.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hind202-11',
    title: 'On the job: comparing two quotes for a manager',
    minutes: 14,
    goals: [
      'Compare two offers fairly, using a spreadsheet and a price per person',
      'Tell a manager the facts, then your view, then what you do not know',
      'Write a short Hindi message that recommends one option and asks for a decision',
    ],
    steps: [
      {
        say: 'A great deal of office work is this: someone asks you to look at two options and say which one. How you say it matters as much as what you find.',
        board: {
          title: 'HIND 202 · On the job: two quotes',
          lines: [
            'The case: lunch for the team, two caterers',
            'The tools: a spreadsheet, a price per person',
            'The standard: facts first, your view second',
            'The result: a short message to the manager',
          ],
        },
      },
      {
        say: 'Anil works at a small office. His manager, Ms. Kapoor, asks him to find lunch for the team. Two shops have sent quotes. Here is what he found.',
        board: {
          title: 'The two quotes',
          lines: [
            'पहली दुकान: 20 लोगों का खाना, 4,000 रुपये',
            'दूसरी दुकान: 20 लोगों का खाना, 5,000 रुपये',
            'पहली दुकान का खाना पिछली बार देर से आया।',
            'दूसरी दुकान का खाना हमेशा समय पर आता है।',
          ],
        },
      },
      { say: 'Look at the words you know. लोगों is the plural bent before का, as before से. खाना is masculine, so आया. समय पर is “on time,” पिछली बार “last time.”' },
      { say: 'Step one: compare like with like. The same people, the same food, the same day. A quote for 25 people and a quote for 20 do not compare.' },
      {
        say: 'The tool is a spreadsheet: Excel or Google Sheets. One row for each option, and columns for the price, the people and the notes. Then one formula.',
        board: {
          title: 'The sheet',
          lines: [
            'Shop · Price · People · Per person · Notes',
            'First · 4000 · 20 · =B2/C2 → 200 · late last time',
            'Second · 5000 · 20 · =B3/C3 → 250 · always on time',
            'The formula is the price ÷ the people',
          ],
        },
      },
      { say: 'Say the facts first, in Hindi. पहली दुकान दूसरी दुकान से सस्ती है. दाम हर आदमी के लिए दो सौ और ढाई सौ रुपये हैं. A fact needs no मुझे लगता है.' },
      { phrase: { text: 'पहली दुकान दूसरी दुकान से सस्ती है', say: 'pahlī dukān dūsrī dukān se sastī hai · peh-lee du-kaan doos-ree du-kaan seh sus-tee hai', means: 'The first shop is cheaper than the second shop' } },
      { phrase: { text: 'उसका खाना पिछली बार देर से आया', say: 'uskā khānā pichhlī bār der se āyā · us-kaa khaa-naa pich-lee baar der seh aa-yaa', means: 'Its food came late last time' } },
      { speak: { text: 'दोनों दुकानों के दाम एक जैसे नहीं हैं', say: 'donoṅ dukānoṅ ke dām ek jaise nahīṅ haiṅ · do-no(n) du-kaa-no(n) keh daam ek jai-seh na-hee(n)', means: 'The prices of the two shops are not alike' } },
      {
        check: {
          ask: 'Why is the price per person a better comparison than the total price?',
          replies: ['It is always smaller', 'Totals are not allowed', 'A total can hide a different number of people'],
          right: 2,
          why: 'A shop quoting 4,000 for 20 and another quoting 5,000 for 25 are the same price per person. The total hides that. Per person puts them side by side.',
        },
      },
      { say: 'Then your view, kept apart from the facts, with मुझे लगता है कि and a reason. And then what you do not know: मुझे नहीं पता कि वे समय पर आएँगे.' },
      { phrase: { text: 'मुझे लगता है कि दूसरी दुकान सही रहेगी', say: 'mujhe lagtā hai ki dūsrī dukān sahī rahegī', means: 'I think the second shop will be the right one' } },
      { speak: { text: 'मुझे नहीं पता कि वे समय पर आएँगे', say: 'mujhe nahīṅ patā ki ve samay par āeṅge · mu-jheh na-hee(n) pa-taa ki veh su-may par aa-eh(n)-geh', means: 'I don’t know whether they will come on time' } },
      {
        check: {
          ask: 'The shop you prefer was late once. What do you do in your message?',
          replies: ['Leave it out', 'Say it plainly, then give your view', 'Hide it in a spreadsheet note'],
          right: 1,
          why: 'Say the bad fact about your own favorite as plainly as the good ones. Hiding it misleads the person who decides, and it comes out later.',
        },
      },
      { say: 'A manager reads many messages. So put the question at the end, where it is hard to miss: क्या मैं … करूँ? or आपको क्या लगता है?' },
      { say: 'The honest habits are three. Say where a fact comes from, such as “it is on their website.” Do not pass on a rumor as a fact. Let the manager decide.' },
      { say: 'To offer to act, use the I-form of the question, like the we-form: क्या मैं दूसरी दुकान को फ़ोन करूँ? “Shall I phone the second shop?”' },
      {
        say: 'Here is Anil’s whole message. It is short because Ms. Kapoor is busy. The sheet goes with it. The facts come first, then the view, then the question.',
        board: {
          title: 'The message to the manager',
          lines: [
            'नमस्ते मैडम। मैंने दोनों दुकानों के दाम देखे।',
            'पहली दुकान सस्ती है, लेकिन उसका खाना पिछली बार देर से आया।',
            'मुझे लगता है कि दूसरी दुकान सही रहेगी।',
            'क्या मैं दूसरी दुकान को फ़ोन करूँ?',
            'आपको क्या लगता है?',
          ],
        },
      },
      { speak: { text: 'आपको क्या लगता है?', say: 'āpko kyā lagtā hai? · aap-ko kyaa lug-taa hai', means: 'What do you think? (polite)' } },
      { phrase: { text: 'क्या मैं दूसरी दुकान को फ़ोन करूँ?', say: 'kyā maiṅ dūsrī dukān ko fon karūṅ? · kyaa mai(n) doos-ree du-kaan ko fon ka-roo(n)', means: 'Shall I phone the second shop?' } },
      { say: 'The two quote sheets are laid out on the demonstration table, a fresh pair. Check them as Anil would, before you say anything to anyone.' },
      {
        lab: {
          title: 'Two quote sheets',
          at: 0,
          intro: 'Come to the demonstration table. A fresh pair of quotes lies here. Check them as Anil would before he writes to his manager.',
          steps: [
            { do: 'Read the two sheets', see: 'Left: पहली दुकान — 20 लोगों का खाना — 4,000 रुपये. Right: दूसरी दुकान — 25 लोगों का खाना — 5,000 रुपये.' },
            {
              do: 'Judge the comparison',
              ask: 'Are these two quotes fair to compare as they stand?',
              replies: ['Yes: the second is 1,000 more, so the first is cheaper', 'No: they are for different numbers of people, so find the price per person', 'No: they are written in Hindi'],
              right: 1,
              why: 'Twenty people and twenty-five people are different jobs. Divide each price by its people before saying anything.',
            },
            {
              do: 'Work out the first shop',
              ask: 'Price per person at the first shop: 4,000 ÷ 20. How much?',
              replies: ['200 rupees', '250 rupees', '125 rupees'],
              right: 0,
              why: '4,000 ÷ 20 = 200. At the second shop, 5,000 ÷ 25 is 200 too. The two are exactly alike per person.',
            },
            {
              do: 'Say what is true',
              ask: 'Which sentence is true of the two shops?',
              replies: ['पहली दुकान दूसरी दुकान से सस्ती है', 'दोनों दुकानों के दाम एक जैसे हैं', 'दूसरी दुकान पहली दुकान से सस्ती है'],
              right: 1,
              why: 'Per person the prices are alike: एक जैसे हैं. Neither shop is cheaper, so the choice must rest on something else, like time and reviews.',
            },
            {
              do: 'Say what you did',
              ask: 'Anil tells his manager what he did. Which is right? (दाम is masculine plural)',
              replies: ['मैंने दोनों दुकानों के दाम देखे', 'मैंने दोनों दुकानों के दाम देखा', 'मैंने दोनों दुकानों के दाम देखी'],
              right: 0,
              why: 'With ने the verb matches the thing seen: दाम is masculine plural, so देखे. This is the rule from HIND 201.',
            },
          ],
          record: 'In your notebook, write the price per person for two options you know, and one honest line of Hindi about them.',
          after: 'The total looked different, and the per-person price showed they were alike. That one division is what the job is.',
        },
      },
      { listen: { text: 'दूसरी दुकान सस्ती है, लेकिन पहली दुकान का खाना ज़्यादा अच्छा है', ask: 'Which shop has the better food?', replies: ['The first shop', 'The second shop', 'Both are the same'], right: 0, why: 'लेकिन turns it round: the second is cheaper, but पहली दुकान का खाना ज़्यादा अच्छा है, the first shop’s food is better.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): The first shop is cheaper than the second shop.', accept: acc(['पहली दुकान दूसरी दुकान से सस्ती है', 'पहली दुकान दूसरी से सस्ती है', 'पहली दुकान दूसरी दुकान से सस्ती हैं'], ['pehli|pahli|pehlee', 'dukan|dukaan', 'doosri|dusri|doosree|dusree', 'dukan|dukaan', 'se', 'sasti|sastee', HAIN], ['pehli|pahli|pehlee', 'dukan|dukaan', 'doosri|dusri|doosree|dusree', 'se', 'sasti|sastee', HAIN]), hint: 'pehli dukan doosri dukan se …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I don’t know whether they will come on time.', accept: acc(['मुझे नहीं पता कि वे समय पर आएँगे', 'मुझे नहीं पता कि वो समय पर आएँगे', 'मुझे पता नहीं कि वे समय पर आएँगे', 'मुझे नहीं पता वे समय पर आएँगे', 'मुझे नहीं पता कि वे समय पर आएंगे', 'मुझे नहीं पता कि वो समय पर आएंगे'], ['mujhe|mujhay', NAHI, 'pata|patta', 'ki|ke', 've|ve|wo|vo', 'samay|samai', 'par|pe', 'aayenge|aaenge|ayenge|aenge'], ['mujhe|mujhay', 'pata|patta', NAHI, 'ki|ke', 've|ve|wo|vo', 'samay|samai', 'par|pe', 'aayenge|aaenge|ayenge|aenge']), hint: 'mujhe nahin pata ki ve …' } },
      { note: { prompt: 'In Hindi, write a four-sentence message recommending one of two options in your own life: the facts, your view with a reason, and a question.', example: 'पहला जिम सस्ता है, लेकिन दूसरा जिम घर के पास है। मुझे लगता है कि दूसरा जिम सही रहेगा। आपको क्या लगता है?' } },
      { pause: PAUSE },
    ],
    recap: [
      'Compare like with like: the same people, the same food, the same day. A price per person (price ÷ people) shows what a total can hide.',
      'In a message to a manager, give the facts first, then your view with मुझे लगता है कि and a reason, then what you do not know (मुझे नहीं पता कि).',
      'Say the bad fact about your favorite as plainly as the good ones, say where a fact comes from, and let the manager decide.',
      'Offer to act with the I-form question: क्या मैं फ़ोन करूँ? and ask for a decision: आपको क्या लगता है?',
    ],
    words: [
      { term: 'दाम (dām)', means: 'price', say: 'daam' },
      { term: 'दोनों (donoṅ)', means: 'both', say: 'do-no(n)' },
      { term: 'पिछली बार (pichhlī bār)', means: 'last time', say: 'pich-lee baar' },
      { term: 'समय पर (samay par)', means: 'on time', say: 'su-may par' },
      { term: 'एक जैसा (ek jaisā)', means: 'alike; the same kind', say: 'ek jai-saa' },
      { term: 'आदमी (ādmī)', means: 'man; person', say: 'aad-mee' },
      { term: 'हर (har)', means: 'each; every', say: 'hur' },
      { term: 'के लिए (ke lie)', means: 'for', say: 'keh li-yeh' },
      { term: 'हमेशा (hameshā)', means: 'always', say: 'ha-meh-shaa' },
      { term: 'मुझे नहीं पता (mujhe nahīṅ patā)', means: 'I don’t know', say: 'mu-jheh na-hee(n) pa-taa' },
      { term: 'सही रहना (sahī rahnā)', means: 'to turn out right; to suit', say: 'sa-hee reh-naa' },
      { term: 'मैडम (maiḍam)', means: 'ma’am', say: 'mai-dum' },
    ],
    homework: {
      deed: 'Compare two real options in a spreadsheet and message a friend in Hindi',
      how: '1. Pick two real options in your life: two gyms, two lunch places, two phone plans. Spend no money. 2. In Google Sheets or Excel, make a row for each: the price, what you get (the people, the months, the minutes), and one formula for the price per person, per month or per minute. 3. Write a four- or five-line Hindi message: the facts, your view with मुझे लगता है कि, one thing you do not know, and आपको क्या लगता है? 4. Send it to a real person, or keep it as a draft, with the sheet.',
      link: 'https://docs.google.com/spreadsheets/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hind202-12',
    title: 'On the job: planning a community event, with a rain plan',
    minutes: 14,
    goals: [
      'Plan a small event with a checklist: when, where, who brings what, and what if it rains',
      'Write an invitation in Hindi that asks for a reply and tells the backup plan',
      'Keep a group safe and fair: capacity, food labels, access and privacy',
    ],
    steps: [
      {
        say: 'Last of the job lessons. Many people do this work without a title: they organize a meeting, a class or a gathering, and everything depends on a plan.',
        board: {
          title: 'HIND 202 · On the job: an event',
          lines: [
            'The case: a Hindi story hour at the library',
            'The tools: a checklist, an invitation, a sign-up',
            'The standard: safe, fair and clear to everyone',
            'The result: an invitation with a backup plan',
          ],
        },
      },
      {
        say: 'You are the volunteer organizer. The library hosts a story hour on Saturday. Plans that happen start with a checklist, and each item has a Hindi line.',
        board: {
          title: 'The event checklist',
          lines: [
            'कब: शनिवार, शाम पाँच बजे',
            'कहाँ: लाइब्रेरी का बड़ा कमरा',
            'क्या: हिंदी कहानियाँ, चाय, समोसे',
            'लाना: कुर्सियाँ, कप',
            'अगर बारिश होगी: अंदर वाले कमरे में',
          ],
        },
      },
      { say: 'First ask the venue. Is the room free, and how many may it hold? क्या बड़ा कमरा खाली रहेगा? Their answer and their rules come first.' },
      { say: 'Next, count. शायद बीस लोग आएँगे, “maybe twenty people will come.” A sign-up sheet or a simple Google Form tells you. Ask only for a name, never more.' },
      { phrase: { text: 'हम लाइब्रेरी में कहानियाँ सुनेंगे', say: 'ham lāibrerī meṅ kahāniyāṅ suneṅge · hum laai-bre-ree meh(n) ka-haa-ni-yaa(n) su-neh(n)-geh', means: 'We will listen to stories in the library' } },
      { phrase: { text: 'चाय और समोसे भी होंगे', say: 'chāy aur samose bhī hoṅge · chaay aur sa-mo-seh bhee ho(n)-geh', means: 'There will be tea and samosas too' } },
      { speak: { text: 'शायद बीस लोग आएँगे', say: 'śāyad bīs log āeṅge · shaa-yud bees log aa-eh(n)-geh', means: 'Maybe twenty people will come' } },
      {
        say: 'Standards, short. Stay within the room’s limit. Keep exits clear. Label food, in case of an allergy. Plan for a wheelchair. Ask before taking photos.',
        board: {
          title: 'Safe, fair and clear',
          lines: [
            'Capacity: no more than the room allows',
            'Exits clear · a place for a wheelchair',
            'Food labeled: milk, nuts, wheat',
            'Photos only with permission',
            'Phone numbers private',
          ],
        },
      },
      {
        check: {
          ask: 'You will serve samosas. What must you check besides the taste?',
          replies: ['Whether anyone has a food allergy, and label what is in them', 'Whether the plates match', 'Nothing: people can ask'],
          right: 0,
          why: 'An allergy can be serious. Label the food, and ask in the invitation. “People can ask” leaves the risk with the guest.',
        },
      },
      { say: 'Now the jobs. Say who brings what in the future: रीना चाय लाएगी, रोहन कुर्सियाँ लाएगा. And what you have to do yourself: हमें कुर्सियाँ लानी हैं.' },
      { speak: { text: 'हमें कुर्सियाँ लानी हैं', say: 'hameṅ kursiyāṅ lānī haiṅ · ha-meh(n) kur-si-yaa(n) laa-nee hai(n)', means: 'We have to bring chairs' } },
      {
        check: {
          ask: 'Which sentence says “We have to bring chairs” in careful, standard Hindi? (कुर्सी is feminine)',
          replies: ['हम कुर्सियाँ लानी हैं', 'हमें कुर्सियाँ लाने हैं', 'हमें कुर्सियाँ लानी हैं'],
          right: 2,
          why: 'The must frame needs हमें, and the verb matches the feminine thing: लानी हैं. The first has no “to” form, and लाने is for masculine plural things.',
        },
      },
      {
        say: 'Here is the invitation. It tells the day, the time, the place, what there is, the backup plan and how to reply. Nothing else, and nobody’s number.',
        board: {
          title: 'The invitation',
          lines: [
            'नमस्ते! शनिवार को शाम पाँच बजे हम लाइब्रेरी में',
            'हिंदी कहानियाँ सुनेंगे। चाय और समोसे भी होंगे।',
            'अगर बारिश होगी, तो कार्यक्रम अंदर होगा।',
            'कृपया बताइए कि आप आएँगे या नहीं।',
            'धन्यवाद!',
          ],
        },
      },
      { phrase: { text: 'अगर बारिश होगी, तो कार्यक्रम अंदर होगा', say: 'agar bāriś hogī, to kāryakram andar hogā · u-gur baa-rish ho-gee, toh kaar-ya-krum un-dur ho-gaa', means: 'If it rains, the event will be inside' } },
      { say: 'कृपया बताइए कि आप आएँगे या नहीं is “please tell us whether you will come or not.” कि joins the question to the request, and या नहीं closes it.' },
      { speak: { text: 'पाँच बजे शुरू करें?', say: 'pāṅch baje śurū kareṅ? · paa(n)ch ba-jeh shu-roo ka-reh(n)', means: 'Shall we start at five?' } },
      { say: 'The we-form is how organizers talk to each other: पाँच बजे शुरू करें? The invitation is the plan, and that question is how you agree on it.' },
      { say: 'Ask the guest one more thing. A short line such as “Does anyone have a food allergy?” protects them and shows you thought of it.' },
      { say: 'Send it a week before, a reminder the day before, and a line about the rain plan by noon on the day. After the event, one thank-you.' },
      { phrase: { text: 'आने के लिए धन्यवाद', say: 'āne ke lie dhanyavād · aa-neh keh li-yeh dhun-ya-vaad', means: 'Thank you for coming' } },
      { say: 'Imran has painted a flyer for the story hour, and it is on the poster wall. He is proud of it, but is it a good flyer? Go and check it.' },
      {
        lab: {
          title: 'Imran’s flyer',
          at: 2,
          intro: 'Come to the film posters. Imran has painted a flyer for the story hour, and he wants your honest view of it.',
          steps: [
            { do: 'Read the flyer', see: 'Painted in big red letters: “हिंदी कहानियाँ — शनिवार — लाइब्रेरी.” There is a peacock in the corner. There is no time, no rain plan and no way to reply.' },
            {
              do: 'Find what is missing',
              ask: 'What is missing most?',
              replies: ['The time, the rain plan and how to reply', 'A second peacock', 'The name of the painter'],
              right: 0,
              why: 'A flyer must tell the day, the time, the place and how to reply, and name the backup. The painter’s name and a second peacock can wait.',
            },
            {
              do: 'Add the time',
              ask: 'Imran asks, “क्या मैं समय लिखूँ?” (Shall I write the time?) Which reply says yes?',
              replies: ['हाँ, शाम पाँच बजे लिखा', 'हाँ, शाम पाँच बजे लिखिए', 'हाँ, शाम पाँच बजे लिखूँगी'],
              right: 1,
              why: 'A polite request ends in -इए: लिखिए. लिखा is a past, and लिखूँगी is “I will write,” not a request to him.',
            },
            {
              do: 'Add the rain plan',
              ask: 'Which line should go on the flyer?',
              replies: ['अगर बारिश होगी, तो कार्यक्रम अंदर होगा', 'अगर बारिश होगा, तो कार्यक्रम अंदर होगी', 'बारिश अगर अंदर होगा तो'],
              right: 0,
              why: 'अगर … तो with a future on each side, and होगी goes with बारिश while होगा goes with कार्यक्रम. The other two mix them up.',
            },
          ],
          record: 'In Hindi, write the date, time, place and rain plan of a real event you could organize, as four short lines.',
          after: 'A flyer with a day, a time, a place and a backup is one a stranger can follow. Imran will repaint it, I think.',
        },
      },
      { listen: { text: 'शायद पंद्रह लोग आएँगे', ask: 'What does the speaker say?', replies: ['Maybe fifteen people will come', 'Fifteen people came', 'Certainly fifteen people will come'], right: 0, why: 'शायद is “maybe” and आएँगे is the future. “Came” would be आए, and “certainly” would be ज़रूर.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Shall we start at five?', accept: acc(['पाँच बजे शुरू करें', 'पांच बजे शुरू करें', 'पाँच बजे शुरू करेँ', 'पाँच बजे शुरू करें?', 'हम पाँच बजे शुरू करें', 'क्या हम पाँच बजे शुरू करें', 'क्या पाँच बजे शुरू करें', 'हम पांच बजे शुरू करें', 'क्या हम पांच बजे शुरू करें', 'क्या पांच बजे शुरू करें', '5 बजे शुरू करें', 'हम 5 बजे शुरू करें'], ['paanch|panch|5', 'baje|bje', 'shuru|shuroo', 'karen|karein|karain|kare'], ['hum|ham', 'paanch|panch|5', 'baje|bje', 'shuru|shuroo', 'karen|karein|karain|kare'], ['kya|kyaa', 'hum|ham', 'paanch|panch|5', 'baje|bje', 'shuru|shuroo', 'karen|karein|karain|kare']), hint: 'paanch baje shuru …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): If it rains, the event will be inside.', accept: acc(['अगर बारिश होगी, तो कार्यक्रम अंदर होगा', 'अगर बारिश होगी तो कार्यक्रम अंदर होगा', 'अगर बारिश होगी, कार्यक्रम अंदर होगा', 'अगर बारिश होगी, तो प्रोग्राम अंदर होगा', 'अगर बारिश होगी तो प्रोग्राम अंदर होगा', 'अगर बारिश होगी, तो कार्यक्रम अन्दर होगा', 'अगर बारिश होगी तो कार्यक्रम अन्दर होगा'], ['agar|agr', 'barish|baarish', 'hogi|hogee', 'to|toh', 'karyakram|karyakaram|program|programme|karykram', 'andar', 'hoga|hogaa'], ['agar|agr', 'barish|baarish', 'hogi|hogee', 'karyakram|karyakaram|program|programme|karykram', 'andar', 'hoga|hogaa']), hint: 'agar barish hogi, to … andar hoga' } },
      { note: { prompt: 'In Hindi, write an invitation to a real small gathering: the day and time, what there is, a rain plan, and a line asking for a reply.', example: 'शनिवार को शाम चार बजे हम पार्क में मिलेंगे। अगर बारिश होगी, तो मेरे घर पर मिलेंगे। कृपया बताइए कि आप आएँगे या नहीं।' } },
      { pause: PAUSE },
    ],
    recap: [
      'Plan with a checklist: when, where, what there is, who brings what, and what if it rains. Ask the venue first, and keep to its limits.',
      'Keep a group safe and fair: capacity, clear exits, access, labeled food, photos only with permission, phone numbers private.',
      'An invitation tells the day, the time, the place, the food, the backup plan and how to reply: कृपया बताइए कि आप आएँगे या नहीं.',
      'Agree with co-organizers with the we-form (शुरू करें?), say who brings what in the future, and thank people: आने के लिए धन्यवाद.',
    ],
    words: [
      { term: 'कार्यक्रम (kāryakram)', means: 'event; program', say: 'kaar-ya-krum' },
      { term: 'कहानी (kahānī)', means: 'story', say: 'ka-haa-nee' },
      { term: 'कुर्सी (kursī)', means: 'chair', say: 'kur-see' },
      { term: 'खाली (khālī)', means: 'empty; free', say: 'khaa-lee' },
      { term: 'शुरू करना (śurū karnā)', means: 'to start; to begin', say: 'shu-roo kur-naa' },
      { term: 'अंदर (andar)', means: 'inside', say: 'un-dur' },
      { term: 'बताइए (batāie)', means: 'please tell', say: 'ba-taa-i-yeh' },
      { term: 'या नहीं (yā nahīṅ)', means: 'or not', say: 'yaa na-hee(n)' },
      { term: 'सुनना (sunnā)', means: 'to listen; to hear', say: 'sun-naa' },
      { term: 'बीस (bīs)', means: 'twenty', say: 'bees' },
      { term: 'पंद्रह (pandrah)', means: 'fifteen', say: 'pun-druh' },
      { term: 'आने के लिए (āne ke lie)', means: 'for coming', say: 'aa-neh keh li-yeh' },
    ],
    homework: {
      deed: 'Write a Hindi invitation with a rain plan and send it to one real person',
      how: '1. Pick a real small gathering in the next two weeks: a study group, a picnic, a game night. 2. Make a checklist: the day, the time, the place, what to bring, any food (with what is in it), a rain plan and how to reply. 3. Write a five-line invitation in Hindi: the day and time, what there is, अगर … तो for the rain, and कृपया बताइए कि आप आएँगे या नहीं. 4. Send it to at least one real person, without anyone’s phone number, and write down who said yes.',
      link: 'https://calendar.google.com/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hind202-13',
    title: 'Your project: plan a weekend in Hindi',
    minutes: 14,
    goals: [
      'Choose a real weekend and a real listener for your Hindi plan',
      'Build a planning table and list the thirteen sentences your plan needs',
      'Keep what you say short, true and made of words you know',
    ],
    steps: [
      {
        say: 'नमस्ते! Unit four is one project, in four sittings, in your own life: your real weekend, planned in Hindi and sent as a voice note.',
        board: {
          title: 'HIND 202 · Your project',
          lines: [
            'My weekend, in Hindi: a page and a voice note',
            'Sitting 1: plan it (today)',
            'Sitting 2: write it, sentence by sentence',
            'Sitting 3: check it and record it',
            'Sitting 4: finish it and show it',
          ],
        },
      },
      { say: 'Why a weekend? Because it is real. You know what you will do, what you like, what you must do and what is uncertain. A real plan is easier to say.' },
      {
        say: 'Your plan page holds thirteen sentences. Each uses a tool from this class, and the jobs are ones you practiced at work: invite, order, compare, plan.',
        board: {
          title: 'The plan card: thirteen sentences',
          lines: [
            '4 plans: a day, को, and the future',
            '2 likes or wants: पसंद है, चाहता / चाहती हूँ',
            '2 musts: मुझे … करना / करनी / करने है',
            '1 opinion or comparison, with क्योंकि',
            '1 अगर … तो · 1 शायद · 2 “shall we?” questions',
          ],
        },
      },
      { say: 'Pick your listener now: a real person who can hear a voice note, such as a friend, relative, tutor or language partner. Then the plan has a purpose.' },
      { say: 'Choose “you” to suit them. आप for an elder or a stranger, with plural verbs. तुम for a friend, with ओ. Ask a question back: आप क्या करेंगे?' },
      {
        say: 'The tool is a planning table, on paper or in a spreadsheet. One row for each plan. Fill it in plain English first, and the Hindi comes second.',
        board: {
          title: 'The planning table',
          lines: [
            'दिन · क्या · कहाँ · किसके साथ · अगर बारिश',
            'शनिवार · फ़िल्म · घर के पास · दोस्त के साथ · घर पर',
            'रविवार · सफ़ाई · घर · अकेले · —',
            'One row, one or two sentences',
          ],
        },
      },
      { phrase: { text: 'शनिवार को मैं दोस्त के साथ फ़िल्म देखूँगा', say: 'śanivār ko maiṅ dost ke sāth film dekhūṅgā', means: 'On Saturday I will watch a film with a friend (a man)' } },
      { phrase: { text: 'रविवार को मुझे घर की सफ़ाई करनी है', say: 'ravivār ko mujhe ghar kī safāī karnī hai', means: 'On Sunday I have to clean the house' } },
      { phrase: { text: 'क्या आप भी हमारे साथ चलेंगे?', say: 'kyā āp bhī hamāre sāth chaleṅge? · kyaa aap bhee ha-maa-reh saath cha-leh(n)-geh', means: 'Will you come with us too? (polite)' } },
      { phrase: { text: 'अगर बारिश होगी, तो हम घर पर फ़िल्म देखेंगे', say: 'agar bāriś hogī, to ham ghar par film dekheṅge', means: 'If it rains, we will watch a film at home' } },
      { speak: { text: 'मुझे पार्क में घूमना पसंद है', say: 'mujhe pārk meṅ ghūmnā pasand hai · mu-jheh paark meh(n) ghoom-naa pa-sund hai', means: 'I like walking around in the park' } },
      { speak: { text: 'शायद हम रविवार को मिलेंगे', say: 'śāyad ham ravivār ko mileṅge · shaa-yud hum ra-vi-vaar ko mi-leh(n)-geh', means: 'Maybe we will meet on Sunday' } },
      { speak: { text: 'आपकी योजना क्या है?', say: 'āpkī yojnā kyā hai? · aap-kee yoj-naa kyaa hai', means: 'What is your plan? (polite)' } },
      {
        check: {
          ask: 'What kind of sentence is “रविवार को मुझे घर की सफ़ाई करनी है”?',
          replies: ['A like', 'A must', 'A suggestion'],
          right: 1,
          why: 'मुझे … करनी है is the must frame: “I have to clean the house.” A like uses पसंद है, and a suggestion is the we-form.',
        },
      },
      {
        check: {
          ask: 'You will send your voice note to your grandmother. Which “you” fits?',
          replies: ['आप, with plural verbs', 'तू, with singular verbs', 'तुम, with a singular verb'],
          right: 0,
          why: 'An elder gets आप and the plural endings: आप क्या करेंगे? तू is only for a very close person or a child, and तुम is for friends.',
        },
      },
      { say: 'Keep sentences short. A short one made of words you know beats a long one you copied. If you cannot say it, shorten it, and look up the missing word.' },
      { say: 'Allow yourself ten new words, not forty. Look them up in a dictionary and write each in your table with its meaning. You will own them by the end.' },
      {
        say: 'And keep it safe. This plan is for one friend, not for the public. Choose plans that are legal, cheap and safe.',
        board: {
          title: 'Keep it safe and private',
          lines: [
            'No address, no phone number',
            'No other people’s details',
            'Plans that are legal, cheap and safe',
            'Send it to one person, not to everyone',
          ],
        },
      },
      { say: 'Put each sitting on your calendar now. Four sittings of twenty or thirty minutes, over about a week, finish the project and leave room to rest.' },
      { say: 'A tip for today: say the plan aloud in English first, in order, as to a friend. The order you speak it in is the order you will write it.' },
      {
        check: {
          ask: 'One of your sentences is too hard to say. What is the best move?',
          replies: ['Drop the whole project', 'Copy a long sentence from a translator and learn it', 'Make it shorter, with words you know, and look up only what is missing'],
          right: 2,
          why: 'A short true sentence is better than a long copied one. Dropping the project wastes the work, and copying teaches nothing you can use at a desk or in a chat.',
        },
      },
      { say: 'Let us build one row together at the planning table. It stands on the demonstration table, with a sample of what a good first row looks like.' },
      {
        lab: {
          title: 'The planning table',
          at: 0,
          intro: 'Come to the demonstration table. A planning table is laid out here, with two rows filled in. Turn each row into Hindi sentences.',
          steps: [
            { do: 'Read the first rows', see: 'Row 1: शनिवार — फ़िल्म — दोस्त के साथ — if it rains, at home. Row 2: रविवार — घर की सफ़ाई — alone — must do.' },
            {
              do: 'Make the Saturday plan',
              ask: 'Row 1, as a plan of yours (a man). Which sentence is right?',
              replies: ['शनिवार को मैंने दोस्त के साथ फ़िल्म देखूँगा', 'शनिवार को मैं दोस्त के साथ फ़िल्म देखूँगा', 'शनिवार मैं दोस्त के साथ फ़िल्म देखा'],
              right: 1,
              why: 'The day with को, then the “I” future: देखूँगा. The first has ने, which the future never takes, and the third is a past.',
            },
            {
              do: 'Make the Sunday must',
              ask: 'Row 2 is a must. Which sentence says it carefully?',
              replies: ['मुझे रविवार को घर की सफ़ाई करनी है', 'मुझे रविवार को घर की सफ़ाई करने हैं', 'मैं रविवार को घर की सफ़ाई करना चाहता हूँ'],
              right: 0,
              why: 'सफ़ाई is feminine, so -नी, and one thing, so है. The second is for a masculine plural, and the third says “want,” not “must.”',
            },
            {
              do: 'Choose where to add a backup',
              ask: 'Which plan needs an अगर … तो line?',
              replies: ['A picnic in the park', 'A shopping list at home', 'Sleeping in'],
              right: 0,
              why: 'A plan that depends on the weather needs a backup. A picnic does, and a plan indoors does not.',
            },
          ],
          record: 'In your notebook, write the first three rows of your own planning table, in English or Hindi.',
          after: 'One row, one or two sentences, and a backup where the weather matters. Fill the rest the same way.',
        },
      },
      { listen: { text: 'रविवार को मुझे घर की सफ़ाई करनी है', ask: 'What does he have to do on Sunday?', replies: ['Clean the house', 'Visit a friend', 'Watch a film'], right: 0, why: 'घर की सफ़ाई is “cleaning the house,” and मुझे … करनी है is “I have to do it.” Nothing mentions a friend or a film.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): On Saturday I will watch a film with a friend.', accept: acc(['शनिवार को मैं दोस्त के साथ फ़िल्म देखूँगा', 'शनिवार को मैं दोस्त के साथ फ़िल्म देखूँगी', 'शनिवार को मैं दोस्त के साथ फिल्म देखूंगा', 'शनिवार को मैं दोस्त के साथ फिल्म देखूंगी', 'मैं शनिवार को दोस्त के साथ फ़िल्म देखूँगा', 'मैं शनिवार को दोस्त के साथ फ़िल्म देखूँगी', 'मैं शनिवार को दोस्त के साथ फिल्म देखूंगा', 'मैं शनिवार को दोस्त के साथ फिल्म देखूंगी'], ['shanivar|shaniwar|shanivaar', 'ko', MAIN, 'dost', 'ke', 'saath|sath', 'film|filim|movie', 'dekhunga|dekhoonga|dekhungi|dekhoongi'], [MAIN, 'shanivar|shaniwar|shanivaar', 'ko', 'dost', 'ke', 'saath|sath', 'film|filim|movie', 'dekhunga|dekhoonga|dekhungi|dekhoongi']), hint: 'shanivar ko main dost ke saath …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): What is your plan? (polite)', accept: acc(['आपकी योजना क्या है', 'आपका प्लान क्या है', 'आपकी योजना क्या हैं'], ['aapki|apki|aapkee', 'yojana|yojna', 'kya|kyaa', HAIN], ['aapka|apka', 'plan|plaan', 'kya|kyaa', HAIN]), hint: 'aapki … kya hai?' } },
      { note: { prompt: 'Make your own planning table in your notebook: a row for each plan, with the day, what, where, with whom and the rain line. Six rows.', example: 'शनिवार — फ़िल्म — घर के पास — दोस्त के साथ — अगर बारिश होगी, घर पर।' } },
      { pause: PAUSE },
    ],
    recap: [
      'The project is your real weekend in Hindi: a page of thirteen sentences and a voice note for a real listener. Today is the plan.',
      'The thirteen: four plans, two likes or wants, two musts, one opinion with a reason, one अगर … तो, one शायद and two “shall we?” questions.',
      'Choose आप or तुम to suit the listener, and keep sentences short, true and made of words you know. Allow yourself ten new words.',
      'Keep it safe: no address, phone number or other people’s details, and plans that are legal and cheap.',
    ],
    words: [
      { term: 'योजना (yojnā)', means: 'plan', say: 'yoj-naa' },
      { term: 'के साथ (ke sāth)', means: 'with', say: 'keh saath' },
      { term: 'किसके साथ (kiske sāth)', means: 'with whom', say: 'kis-keh saath' },
      { term: 'सफ़ाई (safāī)', means: 'cleaning; cleanliness', say: 'sa-faa-ee' },
      { term: 'घूमना (ghūmnā)', means: 'to walk around; to go out', say: 'ghoom-naa' },
      { term: 'पार्क (pārk)', means: 'park', say: 'paark' },
      { term: 'दिन (din)', means: 'day', say: 'din' },
      { term: 'अकेले (akele)', means: 'alone', say: 'a-keh-leh' },
      { term: 'दोस्त (dost)', means: 'friend', say: 'dost' },
      { term: 'हमारे (hamāre)', means: 'our', say: 'ha-maa-reh' },
      { term: 'शब्द (śabd)', means: 'word', say: 'shubd' },
      { term: 'वीकेंड (vīkeṇḍ)', means: 'weekend', say: 'vee-kend' },
    ],
    homework: {
      deed: 'Build your weekend planning table and choose your listener',
      how: '1. Choose the weekend and your listener: a friend, relative, tutor or language partner who can hear a voice note. 2. On paper or in Google Sheets, make a table with the columns दिन, क्या, कहाँ, किसके साथ and अगर बारिश, and fill in at least six real plans in English. 3. Mark which of the thirteen sentence jobs each row will do, so none is missing. 4. List at most ten new words you need, look them up, and write each with its meaning. Keep the table.',
      link: 'https://www.shabdkosh.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hind202-14',
    title: 'Your project: write the plan, sentence by sentence',
    minutes: 14,
    goals: [
      'Write each of the thirteen sentences from a pattern, not from English',
      'Join sentences with फिर, उसके बाद, क्योंकि and इसलिए',
      'Finish a first draft of your weekend plan in Hindi',
    ],
    steps: [
      {
        say: 'Sitting two. You have a planning table. Now you write: one sentence for each job on the card, in Hindi, from the patterns you know.',
        board: {
          title: 'HIND 202 · Project: write it',
          lines: [
            'Start from the table, one row at a time',
            'Use a pattern, not a translation',
            'Write the verb last, then check its ending',
            'Aim for thirteen sentences, short ones',
          ],
        },
      },
      {
        say: 'Each job has a pattern. You fill in the blanks, you do not translate. Start from the pattern, and the Hindi will be Hindi, not English in Hindi words.',
        board: {
          title: 'A pattern for each job',
          lines: [
            'Plan: [दिन] को मैं [काम] [verb]ऊँगा / ऊँगी',
            'Like: मुझे [thing] पसंद है / हैं',
            'Want: मैं [verb]ना चाहता / चाहती हूँ',
            'Must: मुझे [thing] [verb]ना / नी / ने है / हैं',
            'If: अगर … होगा / होगी, तो … [future]',
          ],
        },
      },
      { say: 'Your order: the plans first, since the table has them. Then likes and wants, then musts, then the opinion, and last अगर, शायद and “shall we?”.' },
      { say: 'Short sentences win. If one runs on, cut it in two. “On Saturday I will go to the park and then have breakfast” is two sentences, or one with फिर.' },
      {
        say: 'Joining words make a plan sound like a plan. फिर and उसके बाद put things in order, and क्योंकि and इसलिए give reasons.',
        board: {
          title: 'Joining sentences',
          lines: [
            'फिर  then · उसके बाद  after that',
            'क्योंकि  because · इसलिए  so, that is why',
            'और  and · या  or · लेकिन  but',
            'सुबह मैं पार्क जाऊँगा, फिर नाश्ता करूँगा।',
          ],
        },
      },
      { say: 'क्योंकि goes before the reason, and इसलिए before the result. मुझे समोसे पसंद हैं, इसलिए हम बाज़ार चलेंगे. With इसलिए the reason comes first.' },
      {
        say: 'Here is a model draft. It is short and plain, and every sentence comes from a pattern you know. Yours will look like this, with your own life in it.',
        board: {
          title: 'A model draft',
          lines: [
            'शनिवार को मैं दोस्त के साथ फ़िल्म देखूँगा।',
            'फिर हम खाना खाएँगे, क्योंकि मुझे समोसे पसंद हैं।',
            'रविवार को मुझे घर की सफ़ाई करनी है।',
            'शायद मैं शाम को पार्क जाऊँगा।',
            'अगर बारिश होगी, तो मैं घर पर रहूँगा।',
          ],
        },
      },
      { phrase: { text: 'फिर हम खाना खाएँगे', say: 'phir ham khānā khāeṅge · fir hum khaa-naa khaa-eh(n)-geh', means: 'Then we will eat' } },
      { phrase: { text: 'सुबह मैं पार्क जाऊँगा, फिर नाश्ता करूँगा', say: 'subah maiṅ pārk jāūṅgā, phir nāśtā karūṅgā', means: 'In the morning I will go to the park, then have breakfast' } },
      { phrase: { text: 'मुझे समोसे पसंद हैं, इसलिए हम बाज़ार चलेंगे', say: 'mujhe samose pasand haiṅ, isliye ham bāzār chaleṅge', means: 'I like samosas, so we will go to the market' } },
      { phrase: { text: 'रविवार को आप क्या करेंगे?', say: 'ravivār ko āp kyā kareṅge? · ra-vi-vaar ko aap kyaa ka-reh(n)-geh', means: 'What will you do on Sunday? (polite)' } },
      { speak: { text: 'शायद मैं शाम को पार्क जाऊँगा', say: 'śāyad maiṅ śām ko pārk jāūṅgā · shaa-yud mai(n) shaam ko paark jaa-oo(n)-gaa', means: 'Maybe I will go to the park in the evening' } },
      { speak: { text: 'हम रविवार को कहाँ मिलें?', say: 'ham ravivār ko kahāṅ mileṅ? · hum ra-vi-vaar ko ka-haa(n) mi-leh(n)', means: 'Where shall we meet on Sunday?' } },
      { speak: { text: 'क्योंकि मुझे चाय पसंद है', say: 'kyoṅki mujhe chāy pasand hai · kyo(n)-ki mu-jheh chaay pa-sund hai', means: 'Because I like tea' } },
      {
        check: {
          ask: 'Which sentence joins two plans with फिर, as a man’s plan?',
          replies: ['सुबह मैं पार्क गया, फिर नाश्ता करूँगा', 'सुबह मैं पार्क जाऊँगा, फिर नाश्ता किया', 'सुबह मैं पार्क जाऊँगा, फिर नाश्ता करूँगा'],
          right: 2,
          why: 'Both plans look ahead, so both verbs are in the future: जाऊँगा and करूँगा. The other two mix a past with a future, which does not make a plan.',
        },
      },
      {
        check: {
          ask: 'Which says “If it rains on Sunday, I will stay at home” (a woman speaking)?',
          replies: ['अगर रविवार को बारिश होगी, तो मैं घर पर रहूँगा', 'अगर रविवार को बारिश होगी, तो मैं घर पर रहूँगी', 'अगर रविवार को बारिश होगी, तो मैं घर पर रहेगी'],
          right: 1,
          why: 'Both halves are future. A woman’s “I” takes ऊँ and गी: रहूँगी. रहूँगा is a man’s, and रहेगी is “she.”',
        },
      },
      { say: 'Do not translate word for word from English. Think in the frames: “to me” for likes and musts, the person for wants, the doer for the future.' },
      { say: 'A translator app is for checking one word, not for writing the plan. It often misses the “to me” frame, and it does not know your listener.' },
      { say: 'Write in sittings, not in one rush: twenty minutes for the plans, a break, then the rest. Tired sentences are where wrong endings come from.' },
      { say: 'When a sentence will not come, say it in plain English first: “I like tea.” “I have to clean.” Then name the frame, and the Hindi follows.' },
      { say: 'Keep a tally as you write: one, two, three, up to thirteen. Tick each job on your table. The tally keeps you from skipping the one you find hardest.' },
      { listen: { text: 'फिर हम खाना खाएँगे, क्योंकि मुझे समोसे पसंद हैं', ask: 'Why will they eat?', replies: ['Because he likes samosas', 'Because it is raining', 'Because it is late'], right: 0, why: 'क्योंकि introduces the reason: मुझे समोसे पसंद हैं, “I like samosas.” Nothing mentions rain or the hour.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): On Saturday I will go to the park, then I will have breakfast.', accept: acc(['शनिवार को मैं पार्क जाऊँगा, फिर नाश्ता करूँगा', 'शनिवार को मैं पार्क जाऊँगी, फिर नाश्ता करूँगी', 'शनिवार को मैं पार्क जाऊंगा, फिर नाश्ता करूंगा', 'शनिवार को मैं पार्क जाऊंगी, फिर नाश्ता करूंगी', 'शनिवार को मैं पार्क जाऊँगा फिर नाश्ता करूँगा', 'शनिवार को मैं पार्क जाऊँगी फिर नाश्ता करूँगी', 'मैं शनिवार को पार्क जाऊँगा, फिर नाश्ता करूँगा', 'मैं शनिवार को पार्क जाऊँगी, फिर नाश्ता करूँगी'], ['shanivar|shaniwar|shanivaar', 'ko', MAIN, 'park', 'jaunga|jaoonga|jaaunga', 'phir|fir', 'nashta|naashta', 'karunga|karoonga'], ['shanivar|shaniwar|shanivaar', 'ko', MAIN, 'park', 'jaungi|jaoongi|jaaungi', 'phir|fir', 'nashta|naashta', 'karungi|karoongi']), hint: 'shanivar ko main park …, phir nashta …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I like samosas, so we will go to the market.', accept: acc(['मुझे समोसे पसंद हैं, इसलिए हम बाज़ार चलेंगे', 'मुझे समोसे पसंद हैं इसलिए हम बाज़ार चलेंगे', 'मुझे समोसे पसंद हैं, इसलिए हम बाज़ार जाएँगे', 'मुझे समोसे पसंद हैं इसलिए हम बाज़ार जाएँगे', 'मुझे समोसे पसंद हैं, इसलिए हम बाजार चलेंगे', 'मुझे समोसे पसंद हैं, इसलिए हम बाजार जाएँगे'], ['mujhe|mujhay', 'samose|samosay|samosey', 'pasand', HAIN, 'isliye|isiliye', 'hum|ham', 'bazaar|bazar|baazar', 'chalenge|jayenge|jaenge|jaayenge']), hint: 'mujhe samose pasand hain, isliye …' } },
      { note: { prompt: 'Write the first three sentences of your plan in Hindi, from the patterns: a plan, a like, a must. Mark what each verb follows.', example: 'शनिवार को मैं पार्क जाऊँगा। मुझे चाय पसंद है। रविवार को मुझे कपड़े धोने हैं।' } },
      { pause: PAUSE },
    ],
    recap: [
      'Write from a pattern for each job, not by translating. Plan, like, want, must and if each have a frame you know. Write the verb last, then check it.',
      'Join sentences with फिर and उसके बाद for order, क्योंकि before a reason and इसलिए before a result. Keep sentences short.',
      'Use a translator app only to check one word. It often misses the “to me” frame, and it knows nothing about your listener.',
      'Keep a tally to thirteen and tick each job on your table, so none is skipped.',
    ],
    words: [
      { term: 'नाश्ता (nāśtā)', means: 'breakfast', say: 'naash-taa' },
      { term: 'सुबह (subah)', means: 'morning', say: 'su-bah' },
      { term: 'शाम (śām)', means: 'evening', say: 'shaam' },
      { term: 'फिर (phir)', means: 'then; again', say: 'fir' },
      { term: 'उसके बाद (uske bād)', means: 'after that', say: 'us-keh baad' },
      { term: 'क्योंकि (kyoṅki)', means: 'because', say: 'kyo(n)-ki' },
      { term: 'इसलिए (isliye)', means: 'so; that is why', say: 'is-li-yeh' },
      { term: 'और (aur)', means: 'and; more', say: 'aur' },
      { term: 'या (yā)', means: 'or', say: 'yaa' },
      { term: 'रहना (rahnā)', means: 'to stay; to remain', say: 'reh-naa' },
      { term: 'खाना खाना (khānā khānā)', means: 'to eat a meal', say: 'khaa-naa khaa-naa' },
      { term: 'कपड़े (kapṛe)', means: 'clothes', say: 'kup-reh' },
    ],
    homework: {
      deed: 'Write the first draft of your weekend plan: thirteen Hindi sentences',
      how: '1. Open your planning table. Write one Hindi sentence for each job on the card: four plans, two likes or wants, two musts, one opinion with क्योंकि, one अगर … तो, one शायद and two “shall we?” questions. 2. Write each from its pattern, with the verb last, not by translating from English. 3. Join at least three with फिर, उसके बाद, क्योंकि or इसलिए. 4. Count to thirteen, tick each job on your table, and keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hind202-15',
    title: 'Your project: check it, record it and improve it',
    minutes: 14,
    goals: [
      'Check a draft with the five-point list and fix what it finds',
      'Ask a real person to correct it, in Hindi, and keep an error log',
      'Record a first take and listen back with the page and without it',
    ],
    steps: [
      {
        say: 'Sitting three. A draft is not a project yet. People who do real work check it, ask for a second pair of eyes, and fix what they find.',
        board: {
          title: 'HIND 202 · Project: check it',
          lines: [
            'Check the draft with a list',
            'Ask a real person to read it',
            'Keep an error log: wrong, right, why',
            'Record a first take and listen back',
          ],
        },
      },
      {
        say: 'Here is your check: five points, from this whole class. Go down it with a pencil, one sentence at a time.',
        board: {
          title: 'The five-point check',
          lines: [
            '1. The future ending matches the doer: गा / गी / गे',
            '2. No ने in the future; आप plural; तुम with ओ',
            '3. Likes: है / हैं follows the thing liked',
            '4. Musts: -ना / -नी / -ने follows the thing',
            '5. से bends the second thing; अगर … तो, two futures',
          ],
        },
      },
      { say: 'Circle each verb. Above it write m or f and one or many. Then test the ending against it. It is slow at first and quick after ten sentences.' },
      {
        say: 'Here is a draft with four mistakes. Each fails one point of the check, and every mistake is one you have made or will.',
        board: {
          title: 'Four mistakes, four fixes',
          lines: [
            'मैं शनिवार को फ़िल्म देखेगा ✗ → देखूँगा  (point 1)',
            'मैंने कल जाऊँगा ✗ → मैं कल जाऊँगा  (point 2)',
            'मुझे समोसे पसंद है ✗ → हैं  (point 3)',
            'मुझे दो चिट्ठियाँ लिखना है ✗ → लिखनी हैं  (point 4)',
          ],
        },
      },
      { say: 'Read aloud, too. Your ear catches what your eye misses. If a sentence sounds odd when you say it, mark it, and come back to it with the check.' },
      {
        say: 'Then ask a real person. Ask three things in Hindi, and the third is the one that teaches you the most: how would they say it?',
        board: {
          title: 'Asking for help',
          lines: [
            'क्या यह ठीक है?   Is this right?',
            'कौन-सा वाक्य ग़लत है?   Which sentence is wrong?',
            'आप इसे कैसे कहेंगे?   How would you say it?',
            'आपकी मदद के लिए धन्यवाद!   Thanks for your help!',
          ],
        },
      },
      { phrase: { text: 'क्या यह ठीक है?', say: 'kyā yah ṭhīk hai? · kyaa yeh theek hai', means: 'Is this right?' } },
      { phrase: { text: 'कौन-सा वाक्य ग़लत है?', say: 'kaun-sā vākya ġalat hai? · kaun-saa vaak-ya gha-lut hai', means: 'Which sentence is wrong?' } },
      { phrase: { text: 'आप इसे कैसे कहेंगे?', say: 'āp ise kaise kaheṅge? · aap i-seh kai-seh ka-heh(n)-geh', means: 'How would you say it? (polite)' } },
      { phrase: { text: 'आपकी मदद के लिए धन्यवाद', say: 'āpkī madad ke lie dhanyavād · aap-kee ma-dud keh li-yeh dhun-ya-vaad', means: 'Thank you for your help' } },
      { say: 'If you know no Hindi speaker, a tutor or teacher is a good reader. Language exchanges exist too. Show a stranger only the plan, never an address.' },
      { say: 'Keep an error log: three columns, wrong, right and why. After three or four entries a pattern shows. People who fix things keep a log like it.' },
      {
        check: {
          ask: 'You wrote “मुझे दो चिट्ठियाँ लिखना है.” What is the careful fix?',
          replies: ['लिखने हैं', 'लिखा है', 'लिखनी हैं'],
          right: 2,
          why: 'चिट्ठी is feminine, so -नी, and two letters is plural, so हैं: लिखनी हैं. लिखने is for masculine plural, and लिखा है is a past.',
        },
      },
      {
        check: {
          ask: 'What is the best first step in checking a draft?',
          replies: ['Change every word', 'Circle every verb and test it against its doer', 'Delete the hard sentences'],
          right: 1,
          why: 'Most mistakes at this level are an ending that does not match its doer. Circle the verbs, test each ending, and the mistakes show.',
        },
      },
      {
        check: {
          ask: 'A translator app gives you a sentence you did not write. What is its best use?',
          replies: ['As a hint to check against your own lessons', 'As the final judge of what is right', 'As the text to read out'],
          right: 0,
          why: 'An app is useful as a hint, but it can miss the frame or the politeness. Check it against what you know, and against a person if you can.',
        },
      },
      { say: 'Help your reader: send the plan with your check marks, or say which mistake you most expect. It makes their help better.' },
      { say: 'Now the recording. Use your phone’s voice memo, in a quiet room. Read slowly. Make one take, listen, and make a second. Aim for about two minutes.' },
      { say: 'Listen to it twice. First with the page in front of you, to catch what you did not read as you wrote. Then without the page, as your listener will.' },
      { speak: { text: 'मैं इसे फिर से लिखूँगा', say: 'maiṅ ise phir se likhūṅgā · mai(n) i-seh fir seh li-khoo(n)-gaa', means: 'I will write it again (a man)' } },
      { speak: { text: 'मैं आज रिकॉर्ड करूँगा', say: 'maiṅ āj rikārḍ karūṅgā · mai(n) aaj ri-kaard ka-roo(n)-gaa', means: 'I will record it today (a man)' } },
      { speak: { text: 'यह वाक्य सही है', say: 'yah vākya sahī hai · yeh vaak-ya sa-hee hai', means: 'This sentence is right' } },
      { say: 'Sarla Aunty is on the swing with her red pencil, and she has read a draft that looks a lot like yours. Go and see what she found.' },
      {
        lab: {
          title: 'Aunty’s red pencil',
          at: 1,
          intro: 'Come to the swing. Sarla Aunty has marked a student’s draft with her red pencil, and she wants you to say what she found.',
          steps: [
            { do: 'Read the marked draft', see: 'Aunty has circled three lines in red. One: “शनिवार को मैं पार्क जाएगा.” Two: “ये जूते उन जूते से सस्ते हैं.” Three: “मुझे चाय पसंद हैं.”' },
            {
              do: 'Fix the first circle',
              ask: 'Line one is a man’s plan for himself. What does the verb need to be?',
              replies: ['जाऊँगा', 'जाएँगे', 'जाता है'],
              right: 0,
              why: 'मैं takes the “I” future for a man: जाऊँगा. जाएगा is “he,” and the other two are not a plan.',
            },
            {
              do: 'Fix the second circle',
              ask: 'Line two compares shoes. What does the second thing need?',
              replies: ['उन जूता से', 'उन जूतों से', 'उस जूतों से'],
              right: 1,
              why: 'उन goes with the plural, and the plural before से takes ओं: उन जूतों से.',
            },
            {
              do: 'Fix the third circle',
              ask: 'Line three says “I like tea.” What is wrong with “मुझे चाय पसंद हैं”?',
              replies: ['Nothing is wrong', 'चाय is one thing, so है, not हैं', 'It needs a ने'],
              right: 1,
              why: 'The thing liked is one thing, चाय, so है. हैं is for several things. And a liking never takes ने.',
            },
            { do: 'Hear Aunty’s question', see: 'Aunty puts down her pencil and asks, “आप इसे कैसे कहेंगे?” (How would you say it?) She is asking you to say each line aloud, once more, correctly.' },
          ],
          record: 'In your notebook, start an error log: three of your own mistakes, with the right form and one word of why.',
          after: 'Three circles, three fixes, each against one point of the check. That is all a good check is.',
        },
      },
      { listen: { text: 'कौन-सा वाक्य ग़लत है?', ask: 'What is being asked?', replies: ['Which sentence is wrong?', 'Which sentence is the longest?', 'Which sentence is yours?'], right: 0, why: 'वाक्य is “sentence” and ग़लत है is “is wrong.” It is the question that gets a draft corrected.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Is this right?', accept: acc(['क्या यह ठीक है', 'क्या ये ठीक है', 'क्या यह सही है', 'क्या ये सही है', 'यह ठीक है', 'ये ठीक है'], ['kya|kyaa', 'yeh|yah|ye', 'theek|thik|sahi|sahee', HAIN], ['yeh|yah|ye', 'theek|thik|sahi|sahee', HAIN]), hint: 'kya yeh … hai?' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Thank you for your help.', accept: acc(['आपकी मदद के लिए धन्यवाद', 'आपकी मदद के लिए शुक्रिया', 'मदद के लिए धन्यवाद', 'मदद के लिए शुक्रिया'], ['aapki|apki', 'madad|madat', 'ke', 'liye|lie', 'dhanyavad|dhanyawad|shukriya']), hint: 'aapki madad ke … dhanyavad' } },
      { explain: { ask: 'In your own words: how do you check one sentence of your draft? Name two things you test.', look: ['verb', 'ending', 'doer', 'thing', 'aloud'], model: 'I circle the verb and test its ending against the doer: man or woman, one or many. For likes and musts I test it against the thing liked or done. Then I read the sentence aloud and listen for anything odd.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Check a draft with five points: future endings, no ने, आप and तुम, matching in likes and musts, and से with अगर … तो. Circle each verb and test it.',
      'Ask a real person in Hindi: क्या यह ठीक है? कौन-सा वाक्य ग़लत है? आप इसे कैसे कहेंगे? Then thank them: आपकी मदद के लिए धन्यवाद.',
      'Keep an error log of wrong, right and why. After a few entries, a pattern shows, and that pattern is what to fix first.',
      'Record on your phone, in a quiet room, slowly. Listen twice: with the page, and then without it, as your listener will.',
    ],
    words: [
      { term: 'वाक्य (vākya)', means: 'sentence', say: 'vaak-ya' },
      { term: 'ग़लत (ġalat)', means: 'wrong', say: 'gha-lut' },
      { term: 'सही (sahī)', means: 'right; correct', say: 'sa-hee' },
      { term: 'मदद (madad)', means: 'help', say: 'ma-dud' },
      { term: 'कैसे (kaise)', means: 'how', say: 'kai-seh' },
      { term: 'कौन-सा (kaun-sā)', means: 'which', say: 'kaun-saa' },
      { term: 'रिकॉर्ड करना (rikārḍ karnā)', means: 'to record', say: 'ri-kaard kur-naa' },
      { term: 'आज (āj)', means: 'today', say: 'aaj' },
      { term: 'लिखना (likhnā)', means: 'to write', say: 'likh-naa' },
      { term: 'कहना (kahnā)', means: 'to say; to tell', say: 'keh-naa' },
      { term: 'ठीक (ṭhīk)', means: 'right; OK', say: 'theek' },
      { term: 'धन्यवाद (dhanyavād)', means: 'thank you', say: 'dhun-ya-vaad' },
    ],
    homework: {
      deed: 'Check your draft, get a real person to read it, and record a first take',
      how: '1. Go down your draft with the five-point check: circle every verb, write m or f and one or many above it, and fix every mismatch. 2. Start an error log with at least five entries: the wrong form, the right form and one word of why. 3. Ask a real person who knows Hindi (a friend, relative, tutor or teacher) to read the draft or listen, and ask them in Hindi: क्या यह ठीक है? आप इसे कैसे कहेंगे? Write down what they say. 4. Record a first take of about two minutes on your phone and listen back twice, with the page and without it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hind202-16',
    title: 'Your project: finish it, show it, say what you can do',
    minutes: 14,
    goals: [
      'Finish and send your plan, with a short covering message in Hindi',
      'Describe what you can do in Hindi on a résumé without overstating it',
      'Tell the project in thirty seconds in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last sitting. You have a checked draft, an error log and a recording. Today you finish the project, send it, and learn how to say what it shows.',
        board: {
          title: 'HIND 202 · Project: finish and show',
          lines: [
            'Fix the errors, make the final recording',
            'Send it with a short message in Hindi',
            'Describe it honestly on a résumé',
            'Tell it in thirty seconds. Choose what is next',
          ],
        },
      },
      { say: 'First, finish. Fix the mistakes the error log shows, and any a reader found. Record a final take: one clear take of about two minutes, read slowly.' },
      {
        say: 'Send it to your listener with a short covering message in Hindi. A short message and a clear ask is how a professional sends a file.',
        board: {
          title: 'The covering message',
          lines: [
            'नमस्ते! यह मेरी इस हफ़्ते की योजना है।',
            'मैं हिंदी सीख रहा हूँ।',
            'क्या आप इसे सुनेंगे?',
            'आप इस हफ़्ते क्या करेंगे?',
            'धन्यवाद!',
          ],
        },
      },
      { phrase: { text: 'यह मेरी इस हफ़्ते की योजना है', say: 'yah merī is haftē kī yojnā hai · yeh meh-ree is huf-teh kee yoj-naa hai', means: 'This is my plan for this week' } },
      { phrase: { text: 'मैं हिंदी सीख रहा हूँ', say: 'maiṅ hindī sīkh rahā hūṅ · mai(n) hin-dee seekh ra-haa hoo(n)', means: 'I am learning Hindi (a man)' } },
      { phrase: { text: 'क्या आप इसे सुनेंगे?', say: 'kyā āp ise suneṅge? · kyaa aap i-seh su-neh(n)-geh', means: 'Will you listen to it? (polite)' } },
      { phrase: { text: 'मुझे हिंदी फ़िल्में पसंद हैं', say: 'mujhe hindī filmeṅ pasand haiṅ · mu-jheh hin-dee fil-meh(n) pa-sund hai(n)', means: 'I like Hindi films' } },
      {
        say: 'Before you send it, check one thing: nothing private. No address, no phone number, nobody else’s details. Send it to the person, not to the world.',
        board: {
          title: 'Before you send',
          lines: [
            'Nothing private in the page or the voice',
            'The final fixes are made',
            'The file has a clear name',
            'The message is short, with a question',
          ],
        },
      },
      {
        check: {
          ask: 'Before you send the voice note, what must you check?',
          replies: ['That nothing private is in it: an address, a phone number, other people’s details', 'That it is exactly two minutes', 'That it has background music'],
          right: 0,
          why: 'A recording travels. Keep out anything private about you or anyone else. The length and the music do not matter.',
        },
      },
      { say: 'Show it. Keep the page and the recording together in one folder, named clearly. That is a small portfolio piece, and it shows what you can do.' },
      {
        say: 'Now the résumé. Say what you can DO, not a level word. “Fluent” and “conversational” mean different things to different people, and may be tested.',
        board: {
          title: 'On a résumé, honestly',
          lines: [
            'Languages: Hindi, learning (HIND 202, Highstrand)',
            'Can plan, state preferences and give opinions',
            'in simple spoken and written Hindi',
            'Sample: a recorded plan, on request',
            'Not “fluent”',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest for a student who has finished HIND 202?',
          replies: ['Fluent in Hindi', 'Learning Hindi: can make plans and give opinions in simple spoken Hindi', 'Native-level Hindi'],
          right: 1,
          why: 'It says what you can do, and says you are learning. “Fluent” and “native-level” claim far more than a plan, an opinion and a comparison.',
        },
      },
      { say: 'Why so careful? Employers do test: a short call in Hindi, a writing task. A line that says what you can do holds up. A big word does not.' },
      { say: 'In an interview, tell the project in thirty seconds, in three parts. The situation, what you did, and what came of it. Practice it once aloud.' },
      { say: 'For example: “I wanted to use my Hindi, so I planned a real weekend in it. I wrote thirteen sentences, checked every verb, and recorded two minutes.”' },
      { say: 'And the result: “A friend found two mistakes, which I fixed. Now I can plan, give opinions and compare in simple Hindi.” True, short and specific.' },
      {
        check: {
          ask: 'An interviewer asks about a project. Which answer is the strongest?',
          replies: ['It was fun and I learned a lot', 'I used a translator app for it', 'I planned a real weekend in Hindi, checked it, recorded it and fixed errors'],
          right: 2,
          why: 'It says what you did and what came of it, in one breath. “It was fun” says nothing, and the app was a tool, not the work.',
        },
      },
      { speak: { text: 'आप इस हफ़्ते क्या करेंगे?', say: 'āp is haftē kyā kareṅge? · aap is huf-teh kyaa ka-reh(n)-geh', means: 'What will you do this week? (polite)' } },
      { speak: { text: 'मुझे हिंदी बोलना पसंद है', say: 'mujhe hindī bolnā pasand hai · mu-jheh hin-dee bol-naa pa-sund hai', means: 'I like speaking Hindi' } },
      { speak: { text: 'मैं हर हफ़्ते एक वॉइस नोट भेजूँगा', say: 'maiṅ har haftē ek vāis noṭ bhejūṅgā', means: 'I will send a voice note every week (a man)' } },
      { say: 'What next? HIND 301, Reading Real Hindi: long sentences, headlines, menus. HIND 302, Conversation & Culture: तू, तुम, आप, guests, festivals.' },
      { say: 'The habit matters most. Ten minutes a day beats an hour a month. A weekly voice note, a Hindi song or film, a menu read aloud: small, and every week.' },
      { say: 'Put the next step on your calendar now, with a day and a time: your next voice note, or the next lesson. A plan on the calendar happens.' },
      { listen: { text: 'मैं रोज़ दस मिनट हिंदी बोलूँगा', ask: 'What will he do every day?', replies: ['Speak Hindi for ten minutes', 'Read Hindi for ten minutes', 'Speak Hindi for an hour'], right: 0, why: 'रोज़ is “every day,” दस मिनट is “ten minutes,” and बोलूँगा is “I will speak.” Nothing here says reading or an hour.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I am learning Hindi.', accept: acc(['मैं हिंदी सीख रहा हूँ', 'मैं हिंदी सीख रही हूँ', 'मैं हिन्दी सीख रहा हूँ', 'मैं हिन्दी सीख रही हूँ', 'मैं हिंदी सीख रहा हूं', 'मैं हिंदी सीख रही हूं'], [MAIN, HINDI, 'seekh|sikh', 'raha|rahaa|rahi|rahee', 'hoon|hun|hu']), hint: 'main hindi … raha hoon' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Will you listen to it? (polite)', accept: acc(['क्या आप इसे सुनेंगे', 'क्या आप इसे सुनेंगी', 'क्या आप यह सुनेंगे', 'क्या आप यह सुनेंगी', 'क्या आप ये सुनेंगे', 'क्या आप ये सुनेंगी'], ['kya|kyaa', 'aap|ap', 'ise|isse|yeh|yah|ye', 'sunenge|sunengi']), hint: 'kya aap ise …' } },
      { note: { prompt: 'Write a one-line résumé entry for your Hindi, and a three-part thirty-second answer about this project: the situation, what you did, what came of it.', example: 'Hindi, learning: can make plans, give opinions and compare in simple spoken and written Hindi. Sample: a recorded weekend plan.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Finish by fixing the errors in your log, recording a final take and sending it with a short Hindi message, once you know nothing private is in it.',
      'Keep the page and the recording together as a small portfolio piece, and say what you can do on a résumé, not a level word: not “fluent.”',
      'In an interview, tell the project in three parts, in thirty seconds: the situation, what you did, and what came of it. Be specific and true.',
      'Keep the habit: ten minutes a day or a weekly voice note, and choose the next step, HIND 301 (reading) or HIND 302 (conversation and culture).',
    ],
    words: [
      { term: 'योजना (yojnā)', means: 'plan', say: 'yoj-naa' },
      { term: 'सीखना (sīkhnā)', means: 'to learn', say: 'seekh-naa' },
      { term: 'सुनना (sunnā)', means: 'to listen; to hear', say: 'sun-naa' },
      { term: 'बोलना (bolnā)', means: 'to speak', say: 'bol-naa' },
      { term: 'भेजना (bhejnā)', means: 'to send', say: 'bhej-naa' },
      { term: 'हर हफ़्ते (har hafte)', means: 'every week', say: 'hur huf-teh' },
      { term: 'रोज़ (roz)', means: 'every day', say: 'roz' },
      { term: 'दस मिनट (das miniṭ)', means: 'ten minutes', say: 'dus mi-nit' },
      { term: 'इस हफ़्ते (is hafte)', means: 'this week', say: 'is huf-teh' },
      { term: 'वॉइस नोट (vāis noṭ)', means: 'voice note', say: 'vaais not' },
      { term: 'अगला (aglā)', means: 'next', say: 'ug-laa' },
      { term: 'कदम (kadam)', means: 'step', say: 'ka-dum' },
    ],
    homework: {
      deed: 'Send your Hindi weekend plan, and write your résumé line and your story',
      how: '1. Make the final fixes from your error log and record the final take, one clear take of about two minutes. 2. Check that nothing private is in the page or the voice, then send the recording and a short Hindi message (नमस्ते! यह मेरी इस हफ़्ते की योजना है। क्या आप इसे सुनेंगे?) to your listener. 3. Put the page and the recording in one folder with a clear name. 4. Write a one-line résumé entry that says what you can do, and a thirty-second answer in three parts. Then put your next voice note on your calendar.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A woman says: “Tomorrow I will meet my friend.” Which sentence is hers?',
    replies: ['कल मैं दोस्त से मिलूँगा', 'कल मैं दोस्त से मिली', 'कल मैं दोस्त से मिलूँगी', 'कल वह दोस्त से मिलेगी'],
    right: 2,
    why: 'The “I” ending is मिलूँ-, and a woman takes गी: मिलूँगी. मिलूँगा is a man, मिली is the past, and मिलेगी is “she will meet.”',
  },
  {
    ask: 'You ask an older woman politely: “Where will you go tomorrow?” Which sentence is right?',
    replies: ['आप कल कहाँ जाएँगी?', 'आप कल कहाँ जाओगे?', 'आप कल कहाँ जाएगा?', 'आप कल कहाँ गई?'],
    right: 0,
    why: 'आप takes the plural ending एँ, and for a woman गी: जाएँगी. जाओगे goes with तुम, and जाएगा does not agree with आप.',
  },
  {
    ask: 'Which sentence says “I like samosas”?',
    replies: ['मुझे समोसे पसंद है', 'मुझे समोसे पसंद हैं', 'मैं समोसे पसंद हूँ', 'मैंने समोसे पसंद किया'],
    right: 1,
    why: 'Liking uses the “to me” frame, and the thing liked, समोसे, is plural, so हैं. The others miss the frame or use the wrong verb.',
  },
  {
    ask: 'A woman says: “I want to learn to sing.” (गाना is to sing.) Which sentence is hers?',
    replies: ['मुझे गाना सीखना चाहिए', 'मुझे गाना पसंद है', 'मैं गाना सीखती हूँ', 'मैं गाना सीखना चाहती हूँ'],
    right: 3,
    why: 'Want + -ना is चाहती हूँ for a woman. The first is “I should,” the second “I like singing,” and the third “I learn,” a habit.',
  },
  {
    ask: 'In careful, standard Hindi, which says “I have to read two books”? (किताब is feminine.)',
    replies: ['मुझे दो किताबें पढ़नी हैं', 'मुझे दो किताबें पढ़ना है', 'मैं दो किताबें पढ़ना चाहती हूँ', 'मुझे दो किताबें पढ़नी चाहता हूँ'],
    right: 0,
    why: 'A must is मुझे … -ना है, and the -ना verb matches the thing: feminine plural, पढ़नी हैं. The third says “want,” not “must.”',
  },
  {
    ask: 'Which sentence says “I think that he is right”?',
    replies: ['मैं लगता है कि वह सही है', 'मुझे लगता हूँ कि वह सही है', 'मुझे लगता है कि वह सही है', 'मुझे लगता है वह कि सही है'],
    right: 2,
    why: 'The opinion frame is मुझे लगता है कि, and then a plain sentence. The others break the “to me” frame or move कि.',
  },
  {
    ask: 'Which sentence says “The elephant is bigger than the mouse”? (चूहा is a masculine noun ending in -ā.)',
    replies: ['हाथी चूहा से बड़ा है', 'हाथी चूहे से बड़ा है', 'हाथी चूहे से बड़ी है', 'हाथी चूहे को बड़ा है'],
    right: 1,
    why: 'से is “than,” and चूहा bends to चूहे before it. The adjective follows the first thing, a masculine elephant: बड़ा. को does not compare.',
  },
  {
    ask: 'Which sentence says “If it rains tomorrow, we will stay home”?',
    replies: ['अगर कल बारिश हुई, तो हम घर पर रहे', 'अगर कल बारिश है, तो हम घर पर रहते थे', 'अगर कल बारिश हो रही थी, तो हम घर पर रहेंगे', 'अगर कल बारिश होगी, तो हम घर पर रहेंगे'],
    right: 3,
    why: 'Something that may happen tomorrow: a future on each side, होगी and रहेंगे. The others end in a past (रहे), a “used to” (रहते थे), or put “was raining” in the if-half.',
  },
  {
    ask: 'You want to say “Maybe he will come.” Which sentence fits?',
    replies: ['ज़रूर वह आएगा', 'वह नहीं आएगा', 'शायद वह आएगा', 'शायद वह आया'],
    right: 2,
    why: 'शायद is “maybe,” and आएगा is the future. ज़रूर is “certainly,” the second says he won’t, and आया is the past.',
  },
  {
    ask: 'A friend says “चाय पिएँ?” with a rising voice. What is she asking?',
    replies: ['Shall we have tea?', 'Did you have tea?', 'Where is the tea?', 'Will you have tea tomorrow?'],
    right: 0,
    why: 'The “we” form पिएँ, with a rising voice, is the suggestion “Shall we have tea?” The past would be पी, and the plain future पिएँगे.',
  },
  {
    ask: 'A woman tells a friend: “I will not come on Friday.” Which sentence is hers?',
    replies: ['मैं शुक्रवार को नहीं आऊँगा', 'मैं शुक्रवार को नहीं आऊँगी', 'मैं शुक्रवार को नहीं आएगी', 'मैं शुक्रवार को नहीं आओगी'],
    right: 1,
    why: 'मैं takes ऊँ, and a woman takes गी: आऊँगी. आऊँगा is a man’s, आएगी is “she,” and आओगी goes with तुम.',
  },
  {
    ask: 'Which verb completes the sentence? रोहन और मीना बुधवार को ___ (will meet).',
    replies: ['मिलेगी', 'मिलूँगा', 'मिलोगी', 'मिलेंगे'],
    right: 3,
    why: 'Two people, a man and a woman together, take the masculine plural: मिलेंगे. The others are singular, or are for “I” or “you.”',
  },
  {
    ask: 'You love these shoes (जूते, masculine plural). Which sentence is right?',
    replies: ['मुझे ये जूते पसंद है', 'मुझे ये जूते पसंद हूँ', 'मुझे ये जूते पसंद हैं', 'मैं ये जूते पसंद हैं'],
    right: 2,
    why: 'The thing liked is plural, so हैं, and the person takes the “to” form, मुझे. हूँ does not go with the frame, and है is for one thing.',
  },
  {
    ask: 'Which says “I have to bring vegetables” in careful, standard Hindi? (सब्ज़ी is feminine.)',
    replies: ['मुझे सब्ज़ी लानी है', 'मुझे सब्ज़ी लाने हैं', 'मैं सब्ज़ी लाना चाहती', 'मुझे सब्ज़ी लाना चाहता है'],
    right: 0,
    why: 'A must takes मुझे, and the verb matches the feminine thing: लानी है. लाने is for masculine plural things, and the others are not the must frame.',
  },
  {
    ask: 'Which sentence says “These shoes are cheaper than those shoes”?',
    replies: ['ये जूते उन जूते से सस्ता हैं', 'ये जूते उन जूतों से सस्ती हैं', 'ये जूते उन जूतों से सस्ता है', 'ये जूते उन जूतों से सस्ते हैं'],
    right: 3,
    why: 'The second thing bends to जूतों before से, and the adjective follows the first thing, masculine plural: सस्ते, with हैं.',
  },
  {
    ask: 'You are at a clinic’s front desk. Which sentence tells a patient “You have to come on Monday at ten”?',
    replies: ['आपको सोमवार को दस बजे आना है', 'आप सोमवार को दस बजे आया', 'मुझे सोमवार को दस बजे आना है', 'आपको सोमवार को दस बजे आएगा'],
    right: 0,
    why: 'The must frame for “you” is आपको … आना है. The second is a past, the third says “I have to come,” and the fourth puts a future verb after आपको.',
  },
  {
    ask: 'A caller asks a front-desk worker, who speaks some Hindi, whether a medicine is safe with his other pills. What is the right move?',
    replies: ['Explain it in Hindi, from what she has read', 'Tell him it is probably fine', 'Get the nurse, and use a qualified interpreter', 'Ask his daughter to explain it to him'],
    right: 2,
    why: 'Medicine questions are for the nurse or doctor, and the talk needs a qualified interpreter. A guess from the desk, or a family member, can go badly wrong.',
  },
  {
    ask: 'You are serving in a café. Which question asks whether a customer is allergic to anything?',
    replies: ['आप क्या लेंगे?', 'क्या आपको किसी चीज़ से एलर्जी है?', 'क्या आप कुछ और लेंगे?', 'आपको कितनी चीनी चाहिए?'],
    right: 1,
    why: 'किसी चीज़ से एलर्जी है is “allergic to anything.” The others ask what he will have, whether he wants more, and how much sugar.',
  },
  {
    ask: 'Which résumé line is honest for a student who has finished HIND 202?',
    replies: ['Fluent in Hindi', 'Native-level Hindi', 'Conversational in every Hindi situation', 'Learning Hindi: can make plans and give opinions in simple spoken Hindi'],
    right: 3,
    why: 'It says what you can do, and says you are still learning. The other three claim far more than plans, opinions and comparisons.',
  },
  {
    ask: 'While checking your draft you find “मैंने कल जाऊँगा.” What is wrong with it?',
    replies: ['Nothing: it is correct', 'The future never takes ने: it should be मैं कल जाऊँगा', 'जाऊँगा should be जाएगा', 'कल means “yesterday” here'],
    right: 1,
    why: 'ने belongs to the past, not to the future. With a future verb the doer is plain: मैं कल जाऊँगा. Checking for ने is point two of the check.',
  },
];
