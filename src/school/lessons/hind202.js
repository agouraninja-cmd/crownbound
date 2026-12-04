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
];
