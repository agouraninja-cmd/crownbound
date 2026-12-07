// HIND 103 — Getting Things Done in Hindi. Professor Kavita Bhatnagar, the
// Garland Room in the Marigold Pavilion. The third Hindi class: saying what you
// want or need with मुझे … चाहिए and the word को (and how मैं becomes मुझे);
// polite requests in -इए (दीजिए, कीजिए, बैठिए, लीजिए…); the numbers to a
// hundred and beyond, rupees, the Devanagari digits and “यह कितने का है?”;
// and bargaining and ordering at a stall (महँगा, सस्ता, थोड़ा कम कीजिए).
// Romanization as in HIND 101: a bar over a vowel is long, ṅ the nasal hum,
// ṭ ḍ the curled-tongue t and d, ṛ the flapped r. A `say` line gives the
// romanization first and then a plain-letter respelling, a nasal vowel written
// (n). Standard Hindi of the north. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

// Typed Roman spellings of Hindi vary a lot (chahiye / chaahiye / chahie, nahin / nahi,
// paani / pani). spell() lays the usual ones side by side: each part is one word or a
// list of spellings, and every way through is a form to accept.
const spell = (...parts) =>
  parts.reduce((all, part) => all.flatMap((a) => [].concat(part).map((b) => (a ? `${a} ${b}` : b))), ['']);
const MUJHE = ['mujhe', 'mujhey', 'mujhay'];
const CHAHIYE = ['chahiye', 'chaahiye', 'chahie', 'chaahie', 'chaiye', 'chahiyae'];
const PANI = ['paani', 'pani', 'paanee', 'panee'];
const CHAI = ['chai', 'chay', 'chaay', 'chaai', 'chaye'];
const DIJIYE = ['dijiye', 'dijie', 'deejiye', 'deejie', 'dijiyeh'];
const KIJIYE = ['kijiye', 'kijie', 'keejiye', 'keejie', 'kijiyeh'];
// more spellings for units 2–4 (tr: a Devanagari list, then the Roman spellings laid side by side)
const KITNE = ['kitne', 'kitney', 'kitnay'];
const KITNA = ['kitna', 'kitnaa'];
const KITNI = ['kitni', 'kitnee'];
const NAHIN = ['nahin', 'nahi', 'nahee', 'naheen'];
const HAI = ['hai', 'hay'];
const AAPKO = ['aapko', 'apko'];
const RUPAYE = ['rupaye', 'rupaiye', 'rupye', 'rupay', 'rupaee'];
const BATAIYE = ['bataiye', 'bataie', 'batayiye', 'bataiyeh'];
const DIKHAIYE = ['dikhaiye', 'dikhaie', 'dikhayiye', 'dikhaiyeh'];
const LAIYE = ['laiye', 'laie', 'laaiye', 'layiye'];
const KILO = ['kilo', 'keelo'];
const AADHA = ['aadha', 'adha', 'aadhaa'];
const THODA = ['thoda', 'thora', 'thodaa'];
const CHINI = ['chini', 'cheeni', 'chinee', 'cheenee'];
const SAMOSE = ['samose', 'samosey', 'samosay'];
const tr = (hindi, ...parts) => [...hindi, ...spell(...parts)];

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hind103-1',
    title: 'I want, I need: “मुझे … चाहिए” and the word को',
    minutes: 13,
    goals: [
      'Say what you want or need with मुझे … चाहिए',
      'Turn मैं into मुझे, and use को for other people',
      'Say you do not need something with नहीं',
    ],
    steps: [
      {
        say: 'नमस्ते! Today you start getting things done in Hindi. By the end you can ask for tea, and for a friend’s tea as well.',
        board: {
          title: 'HIND 103 · I want, I need',
          lines: [
            'मुझे चाय चाहिए।',
            'मुझे … चाहिए = I want / I need …',
            'को puts a person into the sentence',
            'Today: the chai stall, and Raju',
          ],
        },
      },
      { say: 'English says “I want tea.” Hindi says something nicer: “To me, tea is wanted.” The need comes to you. That is the whole idea.' },
      {
        say: 'Three parts. First, the person with को. Second, the thing. Third, the little word चाहिए, which closes the sentence.',
        board: {
          title: 'The pattern',
          lines: [
            'person + को   thing   चाहिए',
            'मैं + को = मुझे   (one word)',
            'मुझे चाय चाहिए।',
            'mujhe chāy chāhiye.',
            'to me / tea / is wanted  =  I need tea',
          ],
        },
      },
      { phrase: { text: 'मुझे चाय चाहिए', say: 'mujhe chāy chāhiye · mu-jheh chaay chaa-hi-yeh', means: 'I want tea; I need tea' } },
      { speak: { text: 'मुझे चाय चाहिए', say: 'mujhe chāy chāhiye · mu-jheh chaay chaa-hi-yeh', means: 'I want tea; I need tea' } },
      { say: 'It feels backwards at first, but the same idea comes back with likes and wishes in HIND 202. For now, just say the frame until it feels natural.' },
      { say: 'The thing wanted can be anything, and चाहिए never changes. It does not bend for gender or for how many. Watch.' },
      {
        say: 'Same frame, new things. Say these aloud with the frame. Hindi uses it for need and for want alike.',
        board: {
          title: 'Fill the frame: मुझे ___ चाहिए',
          lines: [
            'चाय tea · पानी water · दूध milk',
            'चीनी sugar · रोटी bread · किताब book',
            'मुझे पानी चाहिए। (I need water.)',
            'मुझे रोटी चाहिए। (I want bread.)',
            'मुझे आराम चाहिए। (I need rest.)',
          ],
        },
      },
      { phrase: { text: 'मुझे पानी चाहिए', say: 'mujhe pānī chāhiye · mu-jheh paa-nee chaa-hi-yeh', means: 'I need water' } },
      {
        check: {
          ask: 'You are thirsty and want water. Which sentence is right?',
          replies: ['मैं पानी चाहिए', 'मुझे पानी चाहिए', 'मुझे पानी है'],
          right: 1,
          why: 'The person comes first as मुझे, and चाहिए closes the sentence. मैं is the wrong form here, and है is only “is”: it does not ask for anything.',
        },
      },
      {
        say: 'Now other people. मैं turns into मुझे; each person has a partner like that. For a name, you simply put को right after it.',
        board: {
          title: 'Who wants it? (person + को)',
          lines: [
            'मैं → मुझे (mujhe)      हम → हमें (hameṅ)',
            'आप → आपको (āpko)    तुम → तुम्हें (tumheṅ)',
            'वह → उसे (use)           यह → इसे (ise)',
            'a name: राजू को · मीनू को',
            'को sits right after the person',
          ],
        },
      },
      { phrase: { text: 'आपको क्या चाहिए?', say: 'āpko kyā chāhiye? · aap-ko kyaa chaa-hi-yeh', means: 'What do you need? (the question every seller asks)' } },
      { speak: { text: 'आपको क्या चाहिए?', say: 'āpko kyā chāhiye? · aap-ko kyaa chaa-hi-yeh', means: 'What do you need? (polite)' } },
      { say: 'In a shop the seller asks the question and you answer with the frame. Those two sentences carry you through most orders. Say them as a pair.' },
      { say: 'With a name it is just as simple: मीनू को दूध चाहिए. Meenu needs milk. And a family says it as “we”: हमें चाय चाहिए.' },
      { phrase: { text: 'मीनू को दूध चाहिए', say: 'Mīnū ko dūdh chāhiye · mee-noo ko doodh chaa-hi-yeh', means: 'Meenu needs milk' } },
      {
        check: {
          ask: 'You are ordering for your whole table. Which means “We need tea”?',
          replies: ['हम चाय चाहिए', 'हमें चाय चाहिए', 'मुझे चाय चाहिए'],
          right: 1,
          why: 'हमें is “to us,” the को-form of हम. मुझे is “to me,” which would be only you.',
        },
      },
      {
        say: 'To say you do not need something, put नहीं just before चाहिए. The sentence stays in the same order.',
        board: {
          title: 'No, thank you: नहीं',
          lines: [
            'मुझे चीनी नहीं चाहिए।',
            'mujhe chīnī nahīṅ chāhiye.',
            'I do not need sugar.',
            'नहीं goes right before चाहिए',
          ],
        },
      },
      { phrase: { text: 'मुझे चीनी नहीं चाहिए', say: 'mujhe chīnī nahīṅ chāhiye · mu-jheh chee-nee na-hee(n) chaa-hi-yeh', means: 'I do not need sugar' } },
      { speak: { text: 'मुझे चीनी नहीं चाहिए', say: 'mujhe chīnī nahīṅ chāhiye · mu-jheh chee-nee na-hee(n) chaa-hi-yeh', means: 'I do not need sugar' } },
      {
        check: {
          ask: 'Raju’s friend Meenu has her tea without milk. Which sentence says “Meenu does not need milk”?',
          replies: ['मीनू को दूध नहीं चाहिए', 'मीनू दूध को नहीं चाहिए', 'मीनू को नहीं दूध चाहिए'],
          right: 0,
          why: 'Person with को first, then the thing, then नहीं right before चाहिए. The other orders break the pattern.',
        },
      },
      { listen: { text: 'आपको क्या चाहिए?', ask: 'What did she ask?', replies: ['What do you need?', 'What is your name?', 'Where is the tea?'], right: 0, why: 'आपको क्या चाहिए is “What do you need?” Sellers say it a hundred times a day.' } },
      { say: 'Time to try it on a real seller. Raju keeps the chai stall in the corner, and he never speaks English to a customer. Go on over.' },
      // the first lab: Raju at the chai stall
      {
        lab: {
          title: 'Ordering at the chai stall',
          at: 2,
          intro: 'Come over to the chai stall. Raju has the kettle on. Every order today is in Hindi, and you are the customer.',
          steps: [
            { do: 'Say नमस्ते to Raju', see: 'Raju looks up with a smile: “नमस्ते! आपको क्या चाहिए?” That is the question every seller asks: what do you need?' },
            {
              do: 'Order a tea for yourself',
              ask: 'What do you tell him?',
              replies: ['मुझे चाय चाहिए', 'मैं चाय चाहिए', 'चाय मुझे है'],
              right: 0,
              why: 'मुझे for “to me,” the thing, then चाहिए. That is the whole frame.',
            },
            {
              do: 'He holds up the sugar jar',
              ask: 'You take your tea plain. What do you say?',
              replies: ['मुझे नहीं चीनी चाहिए', 'मैं चीनी नहीं चाहिए', 'मुझे चीनी नहीं चाहिए'],
              right: 2,
              why: 'नहीं stands right before चाहिए: मुझे चीनी नहीं चाहिए.',
            },
            {
              do: 'Order water for Meenu',
              ask: 'Meenu is thirsty. How do you tell Raju?',
              replies: ['मीनू मुझे पानी चाहिए', 'मीनू को पानी चाहिए', 'मीनू का पानी चाहिए'],
              right: 1,
              why: 'A name takes को, just as मैं takes the को-form मुझे: मीनू को पानी चाहिए. का would turn it into “Meenu’s water.”',
            },
            { do: 'Take the clay cup and pay', see: 'Raju hands you a steaming kulhar, a small clay cup: “दस रुपये!” That is ten rupees. You will count properly in lesson 3.' },
          ],
          record: 'In your own words: write three things you need today, each starting with मुझे.',
          after: 'Perfect. You asked for what you needed in three different ways, and nobody had to translate.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): I need water.', accept: ['मुझे पानी चाहिए', 'मुझे पानी चाहिये', ...spell(MUJHE, PANI, CHAHIYE)], hint: 'mujhe … chahiye' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Raju needs milk.', accept: ['राजू को दूध चाहिए', 'राजू को दूध चाहिये', ...spell(['raju', 'raaju', 'rajoo', 'raajoo'], 'ko', ['doodh', 'dudh', 'dood'], CHAHIYE)], hint: 'raju … doodh chahiye' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I do not need sugar.', accept: ['मुझे चीनी नहीं चाहिए', 'मुझे चीनी नहीं चाहिये', 'मुझे चीनी नही चाहिए', ...spell(MUJHE, ['chini', 'cheeni', 'chinee', 'cheenee'], ['nahin', 'nahi', 'nahee', 'naheen'], CHAHIYE)], hint: 'mujhe chini … chahiye' } },
      { listen: { text: 'उसे पानी चाहिए', ask: 'Who needs water?', replies: ['He or she does', 'I do', 'You do'], right: 0, why: 'उसे is the को-form of वह: “to him” or “to her.” Hindi has the one word for both.' } },
      { note: { prompt: 'Write four sentences with मुझे … चाहिए about things you really want right now. Leave one out with नहीं.', example: 'मुझे चाय चाहिए। मुझे आराम चाहिए। मुझे किताब चाहिए। मुझे चीनी नहीं चाहिए।' } },
      { pause: PAUSE },
      { say: 'One last thing. मुझे … चाहिए is direct. It is normal at a stall. Next lesson you add the polite verb that softens it: दीजिए.' },
    ],
    recap: [
      'मुझे … चाहिए means “I need / I want …”: to me, the thing, is wanted. चाहिए never changes.',
      'को goes after a person or a name. मैं becomes मुझे, हम becomes हमें and आप becomes आपको.',
      'Put नहीं right before चाहिए to say you do not need something: मुझे चीनी नहीं चाहिए.',
      'At a stall you are asked आपको क्या चाहिए? and you answer with the frame.',
    ],
    words: [
      { term: 'मुझे (mujhe)', means: 'to me', say: 'mu-jheh' },
      { term: 'चाहिए (chāhiye)', means: 'is wanted; need, want', say: 'chaa-hi-yeh' },
      { term: 'को (ko)', means: 'to; marks the person who needs', say: 'ko' },
      { term: 'आपको (āpko)', means: 'to you (polite)', say: 'aap-ko' },
      { term: 'हमें (hameṅ)', means: 'to us', say: 'ha-meh(n)' },
      { term: 'क्या (kyā)', means: 'what', say: 'kyaa' },
      { term: 'नहीं (nahīṅ)', means: 'no; not', say: 'na-hee(n)' },
      { term: 'चाय (chāy)', means: 'tea', say: 'chaay' },
      { term: 'पानी (pānī)', means: 'water', say: 'paa-nee' },
      { term: 'दूध (dūdh)', means: 'milk', say: 'doodh' },
      { term: 'चीनी (chīnī)', means: 'sugar', say: 'chee-nee' },
      { term: 'रोटी (roṭī)', means: 'flatbread; bread', say: 'ro-tee' },
    ],
    homework: {
      deed: 'Say ten “मुझे … चाहिए” sentences about your own day',
      how: 'Walk through your day, from morning to night, and each time you want or need something, say it in Hindi: मुझे … चाहिए. Use चाय, पानी, दूध, चीनी, रोटी and किताब, and look up five more nouns you like. Add one with नहीं. Ten sentences, aloud.',
      link: 'https://www.shabdkosh.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hind103-2',
    title: 'Polite requests: दीजिए, कीजिए, बैठिए',
    minutes: 13,
    goals: [
      'Make a polite request from any verb with -इए',
      'Use the four irregular ones: दीजिए, कीजिए, लीजिए, पीजिए',
      'Soften a request with ज़रा, कृपया and माफ़ कीजिए',
    ],
    steps: [
      {
        say: 'आइए, बैठिए! That is how a Hindi host welcomes you: come in, please sit. Today you learn to speak like that yourself.',
        board: {
          title: 'HIND 103 · Polite requests',
          lines: [
            'आइए, बैठिए।  Please come in, please sit.',
            'verb stem + इए = a polite request',
            'दीजिए · कीजिए · लीजिए · पीजिए',
            'ज़रा · कृपया · माफ़ कीजिए',
          ],
        },
      },
      { say: 'Hindi verbs are named with ना at the end: बैठना is “to sit,” देखना is “to see.” Drop the ना and you hold the stem: बैठ, देख.' },
      {
        say: 'To ask politely, you add इए to the stem. That gives you what you say to आप, the polite “you.”',
        board: {
          title: 'The polite request: stem + इए',
          lines: [
            'बैठना → बैठ → बैठिए   (please sit)',
            'सुनना → सुन → सुनिए   (please listen)',
            'देखना → देख → देखिए   (please look)',
            'बोलना → बोल → बोलिए   (please speak)',
            'बैठो: to a friend · the bare stem: only very close',
          ],
        },
      },
      { say: 'Hindi has three levels of “you”: तू, तुम and आप. HIND 302 takes them apart. For now, -इए is the safe one, always right with आप.' },
      { phrase: { text: 'बैठिए', say: 'baiṭhiye · bai-thi-yeh', means: 'Please sit' } },
      { speak: { text: 'बैठिए', say: 'baiṭhiye · bai-thi-yeh', means: 'Please sit' } },
      {
        say: 'When the stem ends in a long vowel, the ending is still इए, but you can hear a little y: आ becomes आइए, जा becomes जाइए.',
        board: {
          title: 'Stems that end in a vowel',
          lines: [
            'आना → आ → आइए   (please come)',
            'जाना → जा → जाइए   (please go)',
            'खाना → खा → खाइए   (please eat)',
            'बताना → बता → बताइए   (please tell me)',
          ],
        },
      },
      { phrase: { text: 'आइए', say: 'āiye · aa-i-yeh', means: 'Please come (in)' } },
      {
        check: {
          ask: 'A guest enters and you want to say “please speak,” using the stem बोल. Which is right?',
          replies: ['बोलइए', 'बोलीजिए', 'बोलिए'],
          right: 2,
          why: 'A stem that ends in a consonant just takes the इ sign and ए: बोल becomes बोलिए. The irregular -जिए forms are only for four verbs.',
        },
      },
      {
        say: 'Four verbs are irregular, and you will use them all the time. You do not work them out; you learn them as they are.',
        board: {
          title: 'The four irregular ones',
          lines: [
            'देना (give)   → दीजिए',
            'करना (do)   → कीजिए',
            'लेना (take)  → लीजिए',
            'पीना (drink) → पीजिए',
          ],
        },
      },
      { phrase: { text: 'मुझे एक चाय दीजिए', say: 'mujhe ek chāy dījiye · mu-jheh ek chaay dee-ji-yeh', means: 'Please give me one tea' } },
      { speak: { text: 'मुझे एक चाय दीजिए', say: 'mujhe ek chāy dījiye · mu-jheh ek chaay dee-ji-yeh', means: 'Please give me one tea' } },
      { say: 'Now lesson 1 and lesson 2 click together: मुझे … चाहिए says what you want, and दीजिए asks for it nicely. एक means one.' },
      {
        say: 'A few small words make you sound kind. ज़रा is a tiny softener, like “just.” कृपया is formal “please,” the one on signs. For sorry, माफ़ कीजिए.',
        board: {
          title: 'Softening',
          lines: [
            'ज़रा पानी दीजिए।   Just a little water, please.',
            'कृपया बैठिए।   Please be seated. (formal)',
            'माफ़ कीजिए।   Excuse me / I’m sorry.',
            'सुनिए …   Excuse me … (calling attention)',
          ],
        },
      },
      { phrase: { text: 'माफ़ कीजिए', say: 'māf kījiye · maaf kee-ji-yeh', means: 'Excuse me; I’m sorry' } },
      { speak: { text: 'माफ़ कीजिए', say: 'māf kījiye · maaf kee-ji-yeh', means: 'Excuse me; I’m sorry' } },
      { say: 'सुनिए is also how you stop a stranger on the street: “Excuse me …” Then the question. Together with माफ़ कीजिए, it opens every request.' },
      { say: 'To say don’t, put मत before the verb: मत जाइए means “please don’t go.” Everything else stays the same.' },
      {
        check: {
          ask: 'You are at a stall and want the seller to hand you a pen. Which is right?',
          replies: ['मुझे एक पेन देइए', 'मुझे एक पेन दीजिए', 'मुझे एक पेन दिए'],
          right: 1,
          why: 'देना is one of the four irregular verbs: its polite request is दीजिए, not देइए. And दिए is not a request at all.',
        },
      },
      // lab: the demonstration table, the word cards
      {
        lab: {
          title: 'Building a request from cards',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out little cards: a stem on each, and the ending that makes it polite.',
          steps: [
            { do: 'Pick up the card बैठ', see: 'It is the stem of बैठना, “to sit”: the verb with the ना taken off. On its own it is only for someone very close to you.' },
            { do: 'Lay the card इए beside it', see: 'The cards click together: बैठ + इए = बैठिए. The इ drops onto the last letter as a sign, ठ becoming ठि, and the ए follows. Now it is a polite request.' },
            {
              do: 'Build one yourself from the stem सुन',
              ask: 'What is the polite request, “please listen”?',
              replies: ['सुनइए', 'सुनीजिए', 'सुनिए'],
              right: 2,
              why: 'Consonant stem plus इए: सुन becomes सुनिए. Seller and host both say सुनिए to catch your ear: “excuse me.”',
            },
            {
              do: 'Now the card आ',
              ask: 'The stem ends in a vowel. What is “please come in”?',
              replies: ['आइए', 'आजिए', 'आओ'],
              right: 0,
              why: 'आ + इए gives आइए. A host says it at the door, usually with बैठिए right after. आओ is the friend’s form, and आजिए is not a word.',
            },
            { do: 'Turn the cards over', see: 'On the back: बैठ + ओ = बैठो. The same stem with the friendly ending, for someone you call तुम. Cards for आप on the front, for friends on the back.' },
          ],
          record: 'In your own words: how do you make the polite request from a verb’s stem?',
          after: 'Well built. Two small pieces, and you have what every polite person in Hindi says all day.',
        },
      },
      { say: 'Look at where the verb stands. In मुझे एक चाय दीजिए the verb comes last. Hindi puts the verb at the end of a sentence, and a request is no exception.' },
      { say: 'Hosts do this all the time. They say आइए, बैठिए, and then चाय लीजिए: please, have some tea. You answer जी, धन्यवाद.' },
      { phrase: { text: 'चाय पीजिए', say: 'chāy pījiye · chaay pee-ji-yeh', means: 'Please have some tea' } },
      { speak: { text: 'ज़रा धीरे बोलिए', say: 'zarā dhīre boliye · za-raa dhee-reh bo-li-yeh', means: 'Please speak a little slowly' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please sit.', accept: ['बैठिए', 'बैठिये', ...['baithiye', 'baithie', 'baithiyeh', 'baitiye', 'baithiyae']], hint: 'baith…' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please give me water.', accept: ['मुझे पानी दीजिए', 'पानी दीजिए', 'मुझे पानी दीजिये', 'पानी दीजिये', ...spell(['mujhe', ''], PANI, DIJIYE)], hint: 'mujhe pani …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Excuse me / I’m sorry.', accept: ['माफ़ कीजिए', 'माफ कीजिए', 'माफ़ कीजिये', 'माफ कीजिये', ...spell(['maaf', 'maf'], KIJIYE)], hint: 'maaf …' } },
      { listen: { text: 'ज़रा धीरे बोलिए', ask: 'What is she asking you to do?', replies: ['Speak a little slowly', 'Sit down', 'Come in'], right: 0, why: 'धीरे is “slowly” and बोलिए is “please speak.” Useful the first time a Hindi speaker talks too fast.' } },
      { note: { prompt: 'Take five verbs you know (आना, जाना, खाना, बैठना, देना) and write each one’s polite request. Check them against the board.', example: 'आना → आइए · जाना → जाइए · खाना → खाइए · बैठना → बैठिए · देना → दीजिए' } },
      { pause: PAUSE },
    ],
    recap: [
      'Drop ना from the verb to get the stem, then add इए for a polite request: बैठिए, सुनिए, देखिए, जाइए.',
      'Four verbs are irregular: दीजिए, कीजिए, लीजिए, पीजिए. Learn them whole.',
      'मुझे एक चाय दीजिए puts “I want” and “please give” together. ज़रा and कृपया soften a request, and माफ़ कीजिए says “excuse me.”',
      '-ओ is for a friend and the bare stem for someone very close. A stranger gets -इए, and मत before the verb means “don’t.”',
    ],
    words: [
      { term: 'दीजिए (dījiye)', means: 'please give', say: 'dee-ji-yeh' },
      { term: 'कीजिए (kījiye)', means: 'please do', say: 'kee-ji-yeh' },
      { term: 'लीजिए (lījiye)', means: 'please take; here you are', say: 'lee-ji-yeh' },
      { term: 'पीजिए (pījiye)', means: 'please drink; have some', say: 'pee-ji-yeh' },
      { term: 'बैठिए (baiṭhiye)', means: 'please sit', say: 'bai-thi-yeh' },
      { term: 'आइए (āiye)', means: 'please come (in)', say: 'aa-i-yeh' },
      { term: 'सुनिए (suniye)', means: 'please listen; excuse me', say: 'su-ni-yeh' },
      { term: 'माफ़ कीजिए (māf kījiye)', means: 'excuse me; I’m sorry', say: 'maaf kee-ji-yeh' },
      { term: 'ज़रा (zarā)', means: 'just; a little (softener)', say: 'za-raa' },
      { term: 'कृपया (kṛpayā)', means: 'please (formal)', say: 'kri-pa-yaa' },
      { term: 'धीरे (dhīre)', means: 'slowly', say: 'dhee-reh' },
      { term: 'मत (mat)', means: 'don’t', say: 'mut' },
    ],
    homework: {
      deed: 'Write ten polite requests (-इए) on cards and say them aloud',
      how: 'On ten small cards, write the verbs देखना, सुनना, बोलना, बैठना, चलना, आना, जाना, खाना, बताना and रुकना. On the back, write the polite request from each stem, then check with the board. Say all ten aloud. The answers: देखिए, सुनिए, बोलिए, बैठिए, चलिए, आइए, जाइए, खाइए, बताइए, रुकिए.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hind103-3',
    title: 'Numbers and rupees: “यह कितने का है?”',
    minutes: 14,
    goals: [
      'Count to twenty, by tens to a hundred, and say 150 and 250',
      'Read prices written in rupees, and the Devanagari digits',
      'Ask “How much is this?” and “How many?”',
    ],
    steps: [
      {
        say: 'Today the numbers. In a Hindi market you will hear them a hundred times a day, so we go slowly and out loud.',
        board: {
          title: 'HIND 103 · Numbers and rupees',
          lines: [
            'Count: एक, दो, तीन …',
            'Price: दस रुपये · सौ रुपये',
            'Ask: यह कितने का है?',
            'Read: ₹५० and ₹50 are the same',
          ],
        },
      },
      {
        say: 'One to ten. Learn these as sounds first. Listen for the long vowels, and notice that छह is usually said “cheh.”',
        board: {
          title: '1–10',
          lines: [
            '१ एक ek   २ दो do   ३ तीन tīn   ४ चार chār',
            '५ पाँच pāṅch   ६ छह chhah (“cheh”)',
            '७ सात sāt   ८ आठ āṭh',
            '९ नौ nau (“naw”)   १० दस das',
          ],
        },
      },
      { phrase: { text: 'एक, दो, तीन, चार, पाँच', say: 'ek, do, tīn, chār, pāṅch · ek, do, teen, chaar, paa(n)ch', means: 'one, two, three, four, five' } },
      { phrase: { text: 'छह, सात, आठ, नौ, दस', say: 'chhah, sāt, āṭh, nau, das · cheh, saat, aath, naw, dus', means: 'six, seven, eight, nine, ten' } },
      { speak: { text: 'एक, दो, तीन, चार, पाँच', say: 'ek, do, tīn, chār, pāṅch · ek, do, teen, chaar, paa(n)ch', means: 'one to five' } },
      {
        say: 'Eleven to twenty have no easy pattern: they are simply words. So is every number from twenty-one up. Each has its own name.',
        board: {
          title: '11–20',
          lines: [
            '११ ग्यारह gyārah   १२ बारह bārah   १३ तेरह terah',
            '१४ चौदह chaudah   १५ पंद्रह pandrah',
            '१६ सोलह solah   १७ सत्रह satrah',
            '१८ अठारह aṭhārah   १९ उन्नीस unnīs',
            '२० बीस bīs',
          ],
        },
      },
      { say: 'Do not panic about all ninety-nine. Real prices mostly use round numbers, and you can look up the rest. Today we learn the ones you will hear most.' },
      { say: 'Watch out for one trap: चौदह is fourteen, but चालीस is forty. They sound alike to a beginner. The tens follow now.' },
      {
        say: 'Tens and hundreds. Two hundred is दो सौ, and 25 is पच्चीस, a word of its own. Also डेढ़ is 1½ and ढाई is 2½: डेढ़ सौ is 150.',
        board: {
          title: 'Tens, and the hundreds',
          lines: [
            '२० बीस · ३० तीस · ४० चालीस · ५० पचास',
            '६० साठ · ७० सत्तर · ८० अस्सी · ९० नब्बे',
            '१०० सौ · २०० दो सौ · ५०० पाँच सौ',
            '१००० हज़ार · २५ पच्चीस',
            'डेढ़ सौ = 150 · ढाई सौ = 250',
          ],
        },
      },
      { phrase: { text: 'बीस, तीस, चालीस, पचास', say: 'bīs, tīs, chālīs, pachās · bees, tees, chaa-lees, pa-chaas', means: 'twenty, thirty, forty, fifty' } },
      {
        check: {
          ask: 'A seller says “चालीस रुपये.” How much is that?',
          replies: ['14 rupees', '40 rupees', '4 rupees'],
          right: 1,
          why: 'चालीस is forty. चौदह is fourteen and चार is four. They sound alike to a beginner, so listen to the whole word.',
        },
      },
      {
        say: 'Now money. The rupee is the रुपया, and with a number it becomes रुपये. The sign is ₹. Prices on a menu look like this.',
        board: {
          title: 'Rupees',
          lines: [
            'एक रुपया (1 rupee) · दस रुपये (10 rupees)',
            '₹50 = पचास रुपये',
            '₹१५० = डेढ़ सौ रुपये',
            'आपको कितनी चाय चाहिए?  — how many?',
            'मुझे दो चाय चाहिए।  (I need two teas.)',
          ],
        },
      },
      { say: 'After a number from two up, many nouns change: केला becomes केले, किताब becomes किताबें and रुपया becomes रुपये. But चाय stays the same: दो चाय.' },
      { say: 'Many sellers drop the word रुपये and say just “बीस” or “पचास.” The place does the rest. You will hear the bare number all the time.' },
      { say: 'Prices in India usually use 0–9 as you know them, but the Devanagari digits you saw above turn up too, on some signs and in books. Both mean the same.' },
      {
        say: 'To ask a price, use कितने का. यह कितने का है? means “How much is this?” The little word का or की agrees with the thing; कितने never changes.',
        board: {
          title: 'यह कितने का है?',
          lines: [
            'यह कितने का है?  (for a masculine thing)',
            'यह कितने की है?  (for a feminine thing)',
            'ये कितने के हैं?  (for many things)',
            'कितना / कितनी / कितने = how much, how many',
          ],
        },
      },
      { phrase: { text: 'यह कितने का है?', say: 'yah kitne kā hai? · yeh kit-neh kaa hai', means: 'How much is this? (masculine thing)' } },
      { speak: { text: 'यह कितने का है?', say: 'yah kitne kā hai? · yeh kit-neh kaa hai', means: 'How much is this?' } },
      { speak: { text: 'दस रुपये', say: 'das rupaye · dus roo-pa-yeh', means: 'ten rupees' } },
      { say: 'One point of grammar: कितना, कितनी, कितने follow the thing counted, as in कितना पानी, कितनी चाय and कितने केले.' },
      {
        check: {
          ask: 'You hold a book, a किताब, which is feminine. Which question asks its price?',
          replies: ['यह कितने का है?', 'यह कितने की है?', 'यह कितनी की है?'],
          right: 1,
          why: 'कितने is the same every time. Only the का / की / के agrees, and किताब is feminine, so की.',
        },
      },
      {
        solve: {
          title: 'Reading a price tag',
          prompt: 'A tag says तीन सौ पचास रुपये. How many rupees is that? Type the number.',
          answer: 350,
          unit: 'rupees',
          accept: ['₹350', '३५०'],
          hints: ['तीन सौ means three hundred (3 × 100).', 'पचास means fifty.', 'Three hundred plus fifty.'],
          solution: 'तीन सौ = 300 and पचास = 50, so तीन सौ पचास = 350 rupees.',
          after: 'Hindi prices read from the largest part down to the smallest, as in English.',
        },
      },
      {
        solve: {
          title: 'The samosa bill',
          prompt: 'Samosas cost पंद्रह रुपये each. You order तीन समोसे. How many rupees do you pay in all?',
          answer: 45,
          unit: 'rupees',
          accept: ['₹45', '४५'],
          hints: ['पंद्रह is fifteen, and तीन is three.', 'Multiply: 15 × 3.', '10 × 3 is thirty, and 5 × 3 is fifteen.'],
          solution: 'पंद्रह = 15 and तीन = 3, so 15 × 3 = 45 rupees. Say it: पैंतालीस रुपये.',
          after: 'Number sense in a second language: say it in Hindi, then the sum.',
        },
      },
      // lab: the writing slates with Meenu
      {
        lab: {
          title: 'Price slates with Meenu',
          at: 1,
          intro: 'Come over to the writing slates. Meenu has chalked some price boards, and you read them out.',
          steps: [
            { do: 'Look at the first slate: ₹५०', see: 'The digits are ५ and ०. The numbers we use all over the world came from India, and these digits are their cousins. Meenu says: “पचास रुपये!”' },
            {
              do: 'Read the second slate: ₹२०',
              ask: 'How much is that?',
              replies: ['दो रुपये', 'दस रुपये', 'बीस रुपये'],
              right: 2,
              why: 'The digit २ is two and ० holds the tens place: twenty, बीस. दो would be just 2.',
            },
            {
              do: 'Read the third slate: ₹१००',
              ask: 'How much is that?',
              replies: ['सौ रुपये', 'दस रुपये', 'हज़ार रुपये'],
              right: 0,
              why: 'A hundred is सौ. दस is ten, and हज़ार is a thousand.',
            },
            {
              do: 'Read the fourth slate: ₹१५०',
              ask: 'How do you say a hundred and fifty?',
              replies: ['दो सौ रुपये', 'पंद्रह सौ रुपये', 'डेढ़ सौ रुपये'],
              right: 2,
              why: 'डेढ़ is one and a half, so डेढ़ सौ is 150. पंद्रह सौ would be 1,500.',
            },
            { do: 'Write ₹१० in the rice flour', see: 'Meenu guides your finger: the digit १, then the round ०. “शाबाश! दस रुपये.” Well done!' },
          ],
          record: 'In your own words: write three prices from today’s lesson and say them aloud.',
          after: 'You can read a price board now. That is half of every market.',
        },
      },
      { translate: { ask: 'Write in Hindi (romanization is fine): ten rupees', accept: ['दस रुपये', 'दस रुपए', ...spell(['das', 'dus'], ['rupaye', 'rupaiye', 'rupae', 'rupay', 'rupey', 'rupiye', 'rupees'])], hint: 'das …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): How much is this? (masculine thing)', accept: ['यह कितने का है', 'ये कितने का है', ...spell(['yah', 'yeh', 'ye'], ['kitne', 'kitney', 'kitane'], ['ka', 'kaa'], ['hai', 'hay'])], hint: 'yeh kitne … hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): two teas', accept: ['दो चाय', ...spell(['do', 'doh'], CHAI)], hint: 'do …' } },
      { listen: { text: 'पचास रुपये', ask: 'How much did she say?', replies: ['5 rupees', '15 rupees', '50 rupees'], right: 2, why: 'पचास is fifty. पाँच is five and पंद्रह is fifteen.' } },
      { note: { prompt: 'Write the prices of three things you buy in a normal week, first in digits and then in Hindi words (round them to numbers you know).', example: 'चाय ₹10 = दस रुपये · रोटी ₹20 = बीस रुपये' } },
      { pause: PAUSE },
    ],
    recap: [
      'एक दो तीन चार पाँच छह सात आठ नौ दस. The numbers 11–20 have no pattern, and neither does any number from 21 up.',
      'The tens are बीस, तीस, चालीस, पचास, साठ, सत्तर, अस्सी, नब्बे, and a hundred is सौ. डेढ़ सौ is 150 and ढाई सौ is 250.',
      'The rupee is रुपया, and with a number it becomes रुपये. Prices appear as ₹50 or ₹५०, and both mean the same.',
      'यह कितने का है? asks a price. का / की / के agrees with the thing, and कितना / कितनी / कितने asks “how much, how many.”',
    ],
    words: [
      { term: 'एक (ek)', means: 'one', say: 'ek' },
      { term: 'दो (do)', means: 'two', say: 'doh' },
      { term: 'तीन (tīn)', means: 'three', say: 'teen' },
      { term: 'पाँच (pāṅch)', means: 'five', say: 'paa(n)ch' },
      { term: 'दस (das)', means: 'ten', say: 'dus' },
      { term: 'बीस (bīs)', means: 'twenty', say: 'bees' },
      { term: 'पचास (pachās)', means: 'fifty', say: 'pa-chaas' },
      { term: 'सौ (sau)', means: 'one hundred', say: 'saw' },
      { term: 'डेढ़ (ḍeṛh)', means: 'one and a half', say: 'dayrh' },
      { term: 'रुपया / रुपये (rupayā / rupaye)', means: 'rupee / rupees', say: 'roo-pa-yaa / roo-pa-yeh' },
      { term: 'कितने का (kitne kā)', means: 'at what price; how much is it', say: 'kit-neh kaa' },
      { term: 'कितना / कितनी / कितने', means: 'how much, how many', say: 'kit-naa / kit-nee / kit-neh' },
    ],
    homework: {
      deed: 'Read five real prices aloud in Hindi, from a receipt or a menu',
      how: 'Take a receipt, a menu or a shop’s price list, any language. Choose five prices (round to numbers you know: 10, 20, 50, 100, 150). Say each one in Hindi as “… रुपये,” and write them in a row of Hindi words. Then write the Hindi numbers 1 to 20 once from memory and check yourself against the board.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hind103-4',
    title: 'Bargaining and ordering: महँगा, सस्ता, थोड़ा कम कीजिए',
    minutes: 14,
    goals: [
      'Say something is महँगा or सस्ता, and ask for a better price',
      'Order tea and food, and ask for it your way',
      'Run a polite bargain from first price to “ठीक है”',
    ],
    steps: [
      {
        say: 'Everything comes together today: the frame, the polite verb, the numbers. A polite request in Hindi often earns a smile and a better price.',
        board: {
          title: 'HIND 103 · Bargaining and ordering',
          lines: [
            'यह बहुत महँगा है।  Too expensive.',
            'थोड़ा कम कीजिए।  Lower it a little.',
            'पचास रुपये में दीजिए।  Give it for fifty.',
            'ठीक है।  OK.',
          ],
        },
      },
      { say: 'A bargain has a rhythm: ask the price, look surprised, ask for less, name your price, then agree or leave. We practice all five today.' },
      { say: 'First, where. At a market stall or a street shop with no price tag, bargaining is normal. At a restaurant, or a fixed-price shop, it is not.' },
      {
        say: 'Two adjectives do most of the work. They agree with the thing, as मेरा and मेरी did: महँगा for masculine things, महँगी for feminine.',
        board: {
          title: 'Expensive and cheap',
          lines: [
            'महँगा / महँगी — expensive',
            'सस्ता / सस्ती — cheap',
            'कुर्ता बहुत महँगा है।  (the kurta, masc.)',
            'साड़ी बहुत महँगी है।  (the sari, fem.)',
            'थोड़ा = a little · कम = less',
          ],
        },
      },
      { phrase: { text: 'यह बहुत महँगा है', say: 'yah bahut mahaṅgā hai · yeh ba-hoot ma-hn-gaa hai', means: 'This is very expensive' } },
      { speak: { text: 'यह बहुत महँगा है', say: 'yah bahut mahaṅgā hai · yeh ba-hoot ma-hn-gaa hai', means: 'This is very expensive' } },
      {
        check: {
          ask: 'A साड़ी (sari) is feminine. How do you say “The sari is very expensive”?',
          replies: ['साड़ी बहुत महँगा है', 'साड़ी बहुत महँगे है', 'साड़ी बहुत महँगी है'],
          right: 2,
          why: 'The adjective agrees with a feminine thing: महँगी. महँगा is masculine, and महँगे is for several masculine things.',
        },
      },
      { say: 'Now the move that matters. थोड़ा कम कीजिए means “please make it a little less.” It is polite, and every seller expects it.' },
      { phrase: { text: 'थोड़ा कम कीजिए', say: 'thoṛā kam kījiye · tho-raa kum kee-ji-yeh', means: 'Please lower it a little' } },
      { speak: { text: 'थोड़ा कम कीजिए', say: 'thoṛā kam kījiye · tho-raa kum kee-ji-yeh', means: 'Please lower it a little' } },
      {
        say: 'Then name your price. में here means “for”: पचास रुपये में दीजिए is “please give it for fifty rupees.” Walk away politely if you must.',
        board: {
          title: 'Name your price',
          lines: [
            'पचास रुपये में दीजिए।',
            '   Please give it for fifty rupees.',
            'वह वाला दिखाइए।  Show me that one.',
            'कोई बात नहीं, धन्यवाद।  No problem, thanks.',
          ],
        },
      },
      { phrase: { text: 'पचास रुपये में दीजिए', say: 'pachās rupaye meṅ dījiye · pa-chaas roo-pa-yeh meh(n) dee-ji-yeh', means: 'Please give it for fifty rupees' } },
      { say: 'वाला means “the one.” यह वाला is this one, and वह वाला is that one. For a feminine thing it is वाली. Use it when you point at a pile of things.' },
      { speak: { text: 'पचास रुपये में दीजिए', say: 'pachās rupaye meṅ dījiye · pa-chaas roo-pa-yeh meh(n) dee-ji-yeh', means: 'Please give it for fifty rupees' } },
      { say: 'Many travelers offer clearly less than the first price and meet in the middle. Stay friendly. Customs differ by place, so check locally.' },
      { say: 'And if the seller agrees, you say ठीक है. If not, you smile and say कोई बात नहीं, धन्यवाद. “No problem.” You may be called back.' },
      {
        solve: {
          title: 'What did you save?',
          prompt: 'A scarf starts at दो सौ रुपये. After bargaining, you buy it for डेढ़ सौ रुपये. How many rupees did you save?',
          answer: 50,
          unit: 'rupees',
          hints: ['दो सौ is 200, and डेढ़ सौ is 150.', 'Subtract: 200 − 150.', 'The difference is पचास.'],
          solution: 'दो सौ = 200 and डेढ़ सौ = 150. 200 − 150 = 50 rupees saved, पचास रुपये.',
          after: 'पचास रुपये saved by one polite sentence.',
        },
      },
      {
        say: 'Ordering food works the same way. You name what you want, add दीजिए, and then say how you want it. That is the whole skill.',
        board: {
          title: 'Ordering',
          lines: [
            'एक कप चाय दीजिए।  One cup of tea, please.',
            'दो समोसे दीजिए।  Two samosas, please.',
            'चीनी कम डालिए।  Less sugar, please.',
            'बिल लाइए।  Please bring the bill.',
            'कितना हुआ?  How much does it come to?',
          ],
        },
      },
      { say: 'कप and गिलास name the measure: एक कप चाय is one cup of tea and दो गिलास पानी is two glasses of water. Then you add दीजिए.' },
      { phrase: { text: 'एक कप चाय दीजिए', say: 'ek kap chāy dījiye · ek kup chaay dee-ji-yeh', means: 'One cup of tea, please' } },
      { phrase: { text: 'चीनी कम डालिए', say: 'chīnī kam ḍāliye · chee-nee kum daa-li-yeh', means: 'Please put in less sugar' } },
      { speak: { text: 'बिल लाइए', say: 'bil lāiye · bil laa-i-yeh', means: 'Please bring the bill' } },
      {
        check: {
          ask: 'At a restaurant table you finish and want to pay. Which is right?',
          replies: ['बिल लाइए', 'पानी कम डालिए', 'चीनी कम डालिए'],
          right: 0,
          why: 'लाइए is “please bring.” बिल लाइए asks the waiter for the bill. The other two ask for less water or less sugar.',
        },
      },
      { say: 'And when the food is good, say बहुत स्वादिष्ट है. It means “very tasty,” and a cook never forgets it. Now let me be your seller.' },
      // lab: the demonstration table as a market stall
      {
        lab: {
          title: 'A bargain at the stall',
          at: 0,
          intro: 'Come to the demonstration table. I am the seller, and this little bag is for sale. Bargain in Hindi, and keep it polite.',
          steps: [
            {
              do: 'Point at the bag',
              ask: 'How do you ask the price? A bag, बैग, is masculine.',
              replies: ['यह कितने की है?', 'यह कितने का है?', 'यह कितना चाहिए?'],
              right: 1,
              why: 'The bag is masculine, so का. Only the का / की / के changes; कितने does not.',
            },
            { do: 'Hear the first price', see: 'I say, with a big smile, “तीन सौ रुपये!” That is three hundred rupees, and it is a typical opening price.' },
            {
              do: 'Answer',
              ask: 'That is too much. What do you say?',
              replies: ['यह बहुत सस्ता है', 'यह बहुत महँगा है, थोड़ा कम कीजिए', 'मुझे बैग नहीं दीजिए'],
              right: 1,
              why: 'You say it is महँगा and ask politely for less. सस्ता would mean “cheap,” which is a compliment, not a bargain.',
            },
            { do: 'Hear my answer', see: 'I pretend to sigh. “ठीक है, ढाई सौ.” Two hundred and fifty rupees: you have moved me fifty rupees already.' },
            {
              do: 'Name your price',
              ask: 'You say two hundred. How?',
              replies: ['दो सौ रुपये दीजिए', 'दो सौ रुपये में दीजिए', 'मुझे दो सौ रुपये चाहिए'],
              right: 1,
              why: 'में means “for” here: दो सौ रुपये में दीजिए is “please give it for 200 rupees.” The first would ask the seller to hand you 200 rupees.',
            },
            { do: 'Shake on it and pay', see: 'I laugh: “ठीक है, ठीक है!” I wrap the bag. “धन्यवाद, फिर आइए!” Thank you, come again.' },
          ],
          record: 'In your own words: write your own bargain in five lines, from the first price to “ठीक है.”',
          after: 'That is a real bargain, polite, short, and friendly. The smile does half the work.',
        },
      },
      { listen: { text: 'डेढ़ सौ रुपये', ask: 'How much did she say?', replies: ['100 rupees', '150 rupees', '1,500 rupees'], right: 1, why: 'डेढ़ is one and a half, so डेढ़ सौ is 150. डेढ़ हज़ार would be 1,500.' } },
      { listen: { text: 'थोड़ा कम कीजिए', ask: 'What is she asking for?', replies: ['More sugar', 'A lower price', 'The bill'], right: 1, why: 'थोड़ा कम कीजिए: “please make it a little less.” The bargainer’s sentence.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): This is very expensive.', accept: ['यह बहुत महँगा है', 'ये बहुत महँगा है', 'यह बहुत महंगा है', 'ये बहुत महंगा है', ...spell(['yah', 'yeh', 'ye'], 'bahut', ['mahanga', 'mehnga', 'mahnga', 'mehenga', 'mahenga', 'mahangaa', 'mehangaa'], 'hai')], hint: 'yeh bahut … hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please lower it a little.', accept: ['थोड़ा कम कीजिए', 'थोड़ा कम कीजिये', 'थोडा कम कीजिए', 'थोड़ा कम कर दीजिए', 'थोडा कम कर दीजिए', ...spell(['thoda', 'thora', 'thodaa'], 'kam', KIJIYE), ...spell(['thoda', 'thora', 'thodaa'], 'kam', 'kar', DIJIYE)], hint: 'thoda … kijiye' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Give me one cup of tea, please.', accept: ['मुझे एक कप चाय दीजिए', 'एक कप चाय दीजिए', 'मुझे एक कप चाय दीजिये', 'एक कप चाय दीजिये', ...spell(['mujhe', ''], 'ek', ['cup', 'kap'], CHAI, DIJIYE)], hint: 'ek … chai dijiye' } },
      { speak: { text: 'ठीक है, धन्यवाद', say: 'ṭhīk hai, dhanyavād · theek hai, dhun-yuh-vaad', means: 'OK, thank you' } },
      { note: { prompt: 'Write a bargain between you and a seller in Hindi, five lines at least, from the first price to the end.', example: 'यह कितने का है? — तीन सौ रुपये। — थोड़ा कम कीजिए। — ठीक है, ढाई सौ।' } },
      { pause: PAUSE },
    ],
    recap: [
      'महँगा / महँगी is expensive and सस्ता / सस्ती is cheap, agreeing with the thing. यह बहुत महँगा है is the first thing you say.',
      'थोड़ा कम कीजिए asks politely for a lower price. Name your own with … रुपये में दीजिए.',
      'Order with the thing, then दीजिए: एक कप चाय दीजिए. Add how you want it: चीनी कम डालिए. बिल लाइए asks for the bill.',
      'Bargain at market stalls, not at fixed-price shops, and say कोई बात नहीं with a smile if it does not work out.',
    ],
    words: [
      { term: 'महँगा / महँगी (mahaṅgā / mahaṅgī)', means: 'expensive', say: 'ma-hn-gaa / ma-hn-gee' },
      { term: 'सस्ता / सस्ती (sastā / sastī)', means: 'cheap', say: 'sus-taa / sus-tee' },
      { term: 'बहुत (bahut)', means: 'very; a lot', say: 'ba-hoot' },
      { term: 'थोड़ा (thoṛā)', means: 'a little', say: 'tho-raa' },
      { term: 'कम (kam)', means: 'less', say: 'kum' },
      { term: 'में (meṅ)', means: 'in; for (a price)', say: 'meh(n)' },
      { term: 'वह वाला (vah vālā)', means: 'that one', say: 'vuh vaa-laa' },
      { term: 'दिखाइए (dikhāiye)', means: 'please show', say: 'di-khaa-i-yeh' },
      { term: 'ठीक है (ṭhīk hai)', means: 'OK; fine', say: 'theek hai' },
      { term: 'कोई बात नहीं', means: 'no problem; never mind', say: 'ko-ee baat na-hee(n)' },
      { term: 'डालिए (ḍāliye)', means: 'please put in', say: 'daa-li-yeh' },
      { term: 'बिल (bil)', means: 'the bill', say: 'bil' },
      { term: 'कितना हुआ? (kitnā huā?)', means: 'how much does it come to?', say: 'kit-naa hoo-aa' },
    ],
    homework: {
      deed: 'Role-play a bargain and an order aloud, as seller and as buyer',
      how: 'Play both parts, aloud, in Hindi. Seller: “यह … रुपये का है.” Buyer: “यह बहुत महँगा है, थोड़ा कम कीजिए … … रुपये में दीजिए.” Then order food: “एक कप चाय दीजिए, चीनी कम डालिए … बिल लाइए.” Do it twice, once as each person. If a friend speaks Hindi, play it with them.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hind103-5',
    title: 'How many? कितना, कितने, कितनी and “और कुछ?”',
    minutes: 12,
    goals: [
      'Ask and answer “how much / how many” with कितना, कितने and कितनी',
      'Order by weight and by the dozen: आधा किलो, एक दर्जन',
      'Close an order with “और कुछ?” and “बस, इतना ही”',
    ],
    steps: [
      {
        say: 'आइए, unit two! Unit one gave you the frames. Now you use them at the speed of a real market, where the seller asks and you answer.',
        board: {
          title: 'HIND 103 · How many?',
          lines: [
            'आपको कितने समोसे चाहिए?',
            'मुझे चार समोसे चाहिए।',
            'और कुछ चाहिए? — बस, इतना ही।',
            'कितना · कितने · कितनी = how much / how many',
          ],
        },
      },
      { say: 'A seller never stops at “what do you need?” The next question is always “how much?” or “how many?” In Hindi that one word has three faces.' },
      {
        say: 'Like मेरा, मेरी and मेरे in HIND 102, कितना bends to match the thing you are counting. Look at which face goes with which kind of thing.',
        board: {
          title: 'कितना · कितने · कितनी',
          lines: [
            'कितना दूध?   how much milk (masculine)',
            'कितने समोसे?   how many samosas (masculine, several)',
            'कितनी चीनी?   how much sugar (feminine)',
            'कितनी रोटियाँ?   how many rotis (feminine, several)',
            'आपको ___ चाहिए?   the question frame',
          ],
        },
      },
      { phrase: { text: 'आपको कितने समोसे चाहिए?', say: 'āpko kitne samose chāhiye? · aap-ko kit-neh sa-mo-seh chaa-hi-yeh', means: 'How many samosas do you need?' } },
      { speak: { text: 'मुझे चार समोसे चाहिए', say: 'mujhe chār samose chāhiye · mu-jheh chaar sa-mo-seh chaa-hi-yeh', means: 'I need four samosas' } },
      { say: 'Answer in the shape you were asked. आपको कितनी चाय चाहिए? gets मुझे दो चाय चाहिए. Both end in चाहिए, so the ear hears a pair.' },
      {
        check: {
          ask: 'A seller asks how much sugar you want. चीनी is feminine. Which question is right?',
          replies: ['आपको कितना चीनी चाहिए?', 'आपको कितनी चीनी चाहिए?', 'आपको कितने चीनी चाहिए?'],
          right: 1,
          why: 'चीनी is feminine, so कितनी. कितना goes with masculine things like दूध, and कितने with several masculine things like समोसे.',
        },
      },
      { say: 'The same question works for people. कितने लोग? is “how many people?” and a restaurant asks it when it seats you. Answer with a number: चार, “four.”' },
      { say: 'A measure needs no word for “of” in Hindi. You set the measure straight before the thing: half a kilo of mangoes is just आधा किलो आम.' },
      {
        say: 'Here are the measures a market runs on. Fruit, vegetables, sugar and rice go by the किलो. Bananas often go by the dozen, the दर्जन.',
        board: {
          title: 'Measures at the market',
          lines: [
            'आधा किलो आम — half a kilo of mangoes',
            'एक किलो चीनी — a kilo of sugar',
            'डेढ़ किलो · ढाई किलो — 1½ · 2½ kilos',
            'एक दर्जन केले — a dozen bananas',
            'तीन गिलास पानी — three glasses of water',
          ],
        },
      },
      { phrase: { text: 'आधा किलो आम दीजिए', say: 'ādhā kilo ām dījiye · aa-dhaa ki-lo aam dee-ji-yeh', means: 'Please give me half a kilo of mangoes' } },
      { phrase: { text: 'एक दर्जन केले दीजिए', say: 'ek darjan kele dījiye · ek dar-jan keh-leh dee-ji-yeh', means: 'Please give me a dozen bananas' } },
      { say: 'Sellers also say पाव, a quarter of a kilo, and सौ ग्राम, a hundred grams. Learn किलो first. The smaller measures you can pick up at the stall.' },
      { speak: { text: 'दो किलो चीनी दीजिए', say: 'do kilo chīnī dījiye · do ki-lo chee-nee dee-ji-yeh', means: 'Please give me two kilos of sugar' } },
      {
        say: 'Now the price. Hindi says the price first and the measure after: आम अस्सी रुपये किलो हैं. Mangoes, eighty rupees a kilo. Try one.',
        board: {
          title: 'Price, then measure',
          lines: [
            'आम अस्सी रुपये किलो हैं।',
            'mangoes: 80 rupees a kilo',
            'केले साठ रुपये दर्जन हैं।',
            'bananas: 60 rupees a dozen',
          ],
        },
      },
      {
        solve: {
          title: 'Mangoes by the kilo',
          prompt: 'आम अस्सी रुपये किलो हैं. You buy डेढ़ किलो आम. How many rupees do you pay?',
          answer: 120,
          unit: 'rupees',
          hints: ['अस्सी is 80, and डेढ़ is one and a half.', 'One kilo is 80 rupees. Half a kilo is 40 rupees.', '80 + 40 = 120.'],
          solution: 'डेढ़ किलो = 1½ kilos. 80 × 1½ = 80 + 40 = 120 rupees, एक सौ बीस रुपये.',
          after: 'Sellers do this sum in their heads all day. Soon you will too.',
        },
      },
      { say: 'Notice how you solved it: the price of one kilo first, then the half. Whole units first, then the fraction. That habit carries every sum here.' },
      {
        say: 'The seller’s last question is और कुछ? It means “anything else?” और is “more” or “and.” Answer with और plus the thing, or close the order with बस.',
        board: {
          title: 'और कुछ? · बस',
          lines: [
            'और कुछ चाहिए?   Anything else?',
            'हाँ, और दो केले दीजिए।   Yes, two more bananas.',
            'बस, इतना ही।   That’s all.',
            'बस = enough · इतना ही = just this much',
          ],
        },
      },
      { phrase: { text: 'और कुछ चाहिए?', say: 'aur kuchh chāhiye? · or kuch chaa-hi-yeh', means: 'Anything else?' } },
      { phrase: { text: 'बस, इतना ही', say: 'bas, itnā hī · bus, it-naa hee', means: 'That’s all' } },
      { speak: { text: 'हाँ, और दो केले दीजिए', say: 'hāṅ, aur do kele dījiye · haa(n), or do keh-leh dee-ji-yeh', means: 'Yes, two more bananas please' } },
      {
        check: {
          ask: 'The seller asks और कुछ? You have everything. Which answer closes the order?',
          replies: ['हाँ, और दो केले दीजिए', 'बस, इतना ही', 'मुझे चाय चाहिए'],
          right: 1,
          why: 'बस, इतना ही says “that’s all.” The first adds more bananas, and the last starts a new order for tea.',
        },
      },
      {
        lab: {
          title: 'Counting out an order',
          at: 2,
          intro: 'Come to the chai stall. Raju is busy, so today he asks you for numbers all the way through. Answer in Hindi.',
          steps: [
            {
              do: 'Order three teas',
              ask: 'Raju asks, “आपको कितनी चाय चाहिए?” What do you answer?',
              replies: ['मुझे तीन चाय चाहिए', 'मुझे तीन चाय नहीं', 'मुझे चाय तीन चाहिए'],
              right: 0,
              why: 'Person with को, then the number and the thing, then चाहिए. The second says you do not want three, and the third scrambles the order.',
            },
            { do: 'Raju lifts the sugar jar', see: 'He asks, “चीनी कम या ज़्यादा?” That is “sugar less or more?” ज़्यादा means “more.”' },
            {
              do: 'Answer him',
              ask: 'You want only a little sugar. What do you say?',
              replies: ['चीनी ज़्यादा डालिए', 'चीनी कम डालिए', 'चीनी कम चाहिए नहीं'],
              right: 1,
              why: 'चीनी कम डालिए is “please put in less sugar,” the request from unit one. ज़्यादा would give you more.',
            },
            {
              do: 'Hear “और कुछ?”',
              ask: 'You would like two samosas as well. What do you say?',
              replies: ['बस, इतना ही', 'हाँ, और दो समोसे दीजिए', 'मुझे समोसे नहीं चाहिए'],
              right: 1,
              why: 'और before the amount means “more.” बस, इतना ही would end the order, and the last says you do not want samosas.',
            },
            { do: 'Wait for the count', see: 'Raju counts on his fingers: three teas, two samosas. “कुल पचास रुपये।” कुल means “in all.”' },
            {
              do: 'Check the bill',
              ask: 'Raju says “कुल पचास रुपये.” How many rupees is that?',
              replies: ['15 rupees', '500 rupees', '50 rupees'],
              right: 2,
              why: 'पचास is fifty. पंद्रह is fifteen, and five hundred would be पाँच सौ.',
            },
          ],
          record: 'In your own words: how do कितना, कितने and कितनी differ, and which goes with चाय?',
          after: 'That is a whole order, counted aloud. Number, thing, and a closing बस.',
        },
      },
      { say: 'Notice how little you needed. A number, a thing, दीजिए, and one closing word. A short Hindi order is a good Hindi order.' },
      { say: 'If you lack the number, point and say इतना, “this much.” A seller understands at once, and you can learn the number from his answer.' },
      { listen: { text: 'आधा किलो चीनी दीजिए', ask: 'How much sugar is being asked for?', replies: ['A kilo', 'Two kilos', 'Half a kilo'], right: 2, why: 'आधा is “half.” आधा किलो चीनी is half a kilo of sugar, and a kilo would be एक किलो.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): How many samosas do you need?', accept: tr(['आपको कितने समोसे चाहिए', 'आपको कितने समोसे चाहिये', 'कितने समोसे चाहिए'], [...AAPKO, ''], KITNE, SAMOSE, CHAHIYE), hint: 'aapko kitne … chahiye' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Half a kilo of sugar, please.', accept: tr(['आधा किलो चीनी दीजिए', 'आधा किलो चीनी दीजिये'], AADHA, KILO, CHINI, DIJIYE), hint: 'aadha … chini …' } },
      { speak: { text: 'बस, इतना ही, धन्यवाद', say: 'bas, itnā hī, dhanyavād · bus, it-naa hee, dhun-yuh-vaad', means: 'That’s all, thank you' } },
      { note: { prompt: 'Write an order for a market stall: three things, each with an amount, ending with बस, इतना ही.', example: 'आधा किलो आम, एक दर्जन केले, दो किलो चीनी दीजिए। बस, इतना ही।' } },
      { pause: PAUSE },
    ],
    recap: [
      'कितना, कितने and कितनी match the thing counted: कितना दूध, कितने समोसे, कितनी चीनी.',
      'Put the measure straight before the thing: आधा किलो आम, एक दर्जन केले. A price comes first, then the measure: अस्सी रुपये किलो.',
      'डेढ़ is 1½ and ढाई is 2½. आधा किलो plus आधा किलो is एक किलो.',
      'और कुछ? asks if you want anything else. Add more with और, or close with बस, इतना ही.',
    ],
    words: [
      { term: 'कितना / कितने / कितनी (kitnā / kitne / kitnī)', means: 'how much / how many', say: 'kit-naa / kit-neh / kit-nee' },
      { term: 'किलो (kilo)', means: 'kilo', say: 'ki-lo' },
      { term: 'आधा (ādhā)', means: 'half', say: 'aa-dhaa' },
      { term: 'डेढ़ (ḍeṛh)', means: 'one and a half', say: 'dayrh' },
      { term: 'ढाई (ḍhāī)', means: 'two and a half', say: 'dhaa-ee' },
      { term: 'दर्जन (darjan)', means: 'a dozen', say: 'dar-jan' },
      { term: 'और (aur)', means: 'more; and', say: 'or' },
      { term: 'बस (bas)', means: 'enough; that’s all', say: 'bus' },
      { term: 'इतना ही (itnā hī)', means: 'just this much', say: 'it-naa hee' },
      { term: 'कुल (kul)', means: 'in all; the total', say: 'kul' },
      { term: 'ज़्यादा (zyādā)', means: 'more', say: 'zyaa-daa' },
      { term: 'समोसा (samosā)', means: 'samosa', say: 'sa-mo-saa' },
    ],
    homework: {
      deed: 'Write a six-item Hindi shopping list with amounts and say it aloud',
      how: '1. Look in your kitchen or at any grocery website and pick six things you could buy by weight, by the dozen or by the glass. 2. Write each in Hindi with its amount, like आधा किलो चीनी or एक दर्जन केले. 3. Write the question a seller would ask about each: कितना, कितने or कितनी? 4. Read your list aloud twice, then end it with “बस, इतना ही.” Keep the page: it is your first shopping list in Hindi.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hind103-6',
    title: 'Requests that work: दिखाइए, बताइए, लाइए, रुकिए',
    minutes: 12,
    goals: [
      'Build the polite request from any verb and catch the usual mistakes',
      'Use मत for “please don’t” and कर दीजिए for “please do it for me”',
      'Choose सुनिए over सुनो with someone you have just met',
    ],
    steps: [
      {
        say: 'Unit one gave you the rule for the polite request. Today it gets crowded: a busy stall, a seller who speaks fast, and you need the right form at once.',
        board: {
          title: 'HIND 103 · Requests that work',
          lines: [
            'दिखाइए · बताइए · लाइए',
            'रुकिए · कहिए · बोलिए',
            'दीजिए · कीजिए · लीजिए · पीजिए',
            'पैक कर दीजिए।',
            'stem + इए, and four to learn whole',
          ],
        },
      },
      { say: 'First a worked case. दिखाना is “to show.” Drop ना and the stem is दिखा. It ends in a vowel, so you add इए. That gives दिखाइए: please show me.' },
      {
        say: 'Same steps every time. Take the verb, drop ना, add इए. Watch it work on a consonant stem too: रुकना, “to wait,” gives रुकिए.',
        board: {
          title: 'Three steps to a polite request',
          lines: [
            '1. the verb:  दिखाना',
            '2. drop ना:  दिखा',
            '3. add इए:  दिखाइए',
            'रुकना → रुक → रुकिए   ·   कहना → कह → कहिए',
            'लाना → ला → लाइए   ·   बताना → बता → बताइए',
          ],
        },
      },
      { say: 'Say them aloud and hear the pattern. दिखाइए, लाइए and बताइए end alike because their stems end in a vowel. रुकिए and कहिए have a short i.' },
      { phrase: { text: 'वह वाला दिखाइए', say: 'vah vālā dikhāiye · vuh vaa-laa dikh-aa-i-yeh', means: 'Please show me that one' } },
      { phrase: { text: 'ज़रा रुकिए', say: 'zarā rukiye · za-raa ru-ki-yeh', means: 'Please wait a moment' } },
      { speak: { text: 'फिर से कहिए', say: 'phir se kahiye · phir seh ka-hi-yeh', means: 'Please say it again' } },
      {
        check: {
          ask: 'You want a seller to wait a moment. The verb is रुकना. Which request is right?',
          replies: ['रुकइए', 'रुकिए', 'रुकीजिए'],
          right: 1,
          why: 'रुक ends in a consonant, so it takes the इ sign and ए: रुकिए. The -जिए ending belongs only to दीजिए, कीजिए, लीजिए and पीजिए.',
        },
      },
      { say: 'Hear two shades of one verb. बैठो is warm and easy, and बैठिए is respectful. You choose one each time, and with a stranger it is the second.' },
      {
        say: 'The most common mistake is to apply the rule to the four irregular verbs. The rule seems to say देइए, but nobody says it. Check the board.',
        board: {
          title: 'Spot the broken request',
          lines: [
            'देइए ✗  →  दीजिए ✓',
            'लेइए ✗  →  लीजिए ✓',
            'करइए ✗  →  कीजिए ✓',
            'पीइए ✗  →  पीजिए ✓',
            'दिखाना is regular: दिखाइए ✓',
          ],
        },
      },
      {
        check: {
          ask: 'One of these is not a real polite request. Which one?',
          replies: ['बोलिए', 'देखिए', 'लेइए', 'सुनिए'],
          right: 2,
          why: 'लेना is one of the four irregular verbs, so its request is लीजिए. बोलिए, देखिए and सुनिए all follow the ordinary rule.',
        },
      },
      { say: 'The second mistake is the wrong “you.” सुनो to a new shopkeeper is like “Hey, listen!” Use सुनिए, and keep -ओ for friends.' },
      { phrase: { text: 'सुनिए, ज़रा बताइए', say: 'suniye, zarā batāiye · su-ni-yeh, za-raa ba-taa-i-yeh', means: 'Excuse me, please tell me' } },
      { say: 'ज़रा softens almost any request, like “just.” And कहिए! from a seller means “Yes, tell me”: it invites your order.' },
      {
        say: 'Two helpers. मत before a request means “please don’t.” दीजिए after another verb means “do it for me.” Treat that one as a chunk for now.',
        board: {
          title: 'मत and कर दीजिए',
          lines: [
            'मत + request = please don’t',
            'चीनी मत डालिए।   Please don’t add sugar.',
            'मत जाइए।   Please don’t go.',
            'पैक कर दीजिए।   Please pack it for me.',
          ],
        },
      },
      { phrase: { text: 'पैक कर दीजिए', say: 'paik kar dījiye · paik kur dee-ji-yeh', means: 'Please pack it for me' } },
      { speak: { text: 'चीनी मत डालिए', say: 'chīnī mat ḍāliye · chee-nee mut daa-li-yeh', means: 'Please don’t add sugar' } },
      { say: 'When a request fails, it fails in one of three places: the stem, the ending, or the “you.” Keep that list in your head as you fix the slates.' },
      {
        lab: {
          title: 'Fixing broken requests',
          at: 1,
          intro: 'Come to the writing slates. Meenu has chalked some requests that went wrong. You are the one who fixes them.',
          steps: [
            {
              do: 'Read the first slate',
              ask: 'Slate one says “मुझे पानी देइए.” Which fixes it?',
              replies: ['मुझे पानी दीजिए', 'मुझे पानी देजिए', 'मुझे पानी दीइए'],
              right: 0,
              why: 'देना is irregular: दीजिए. The rule that gives देइए does not apply to it.',
            },
            {
              do: 'Read the second slate',
              ask: 'It shows “सुनो,” said to a shopkeeper you have just met. Which is better?',
              replies: ['सुनो', 'सुनिए', 'सुन'],
              right: 1,
              why: 'सुनिए is polite and safe with a stranger. सुनो is for a friend, and the bare stem सुन only for someone very close.',
            },
            {
              do: 'Read the third slate',
              ask: 'You want your tea with no sugar at all. Which word fills “चीनी ___ डालिए”?',
              replies: ['कम', 'और', 'मत'],
              right: 2,
              why: 'मत makes it “please don’t”: चीनी मत डालिए. कम would only mean less, and और would mean more.',
            },
            {
              do: 'Read the fourth slate',
              ask: 'You want to see another shirt. Which request is right?',
              replies: ['वह वाला दिखानाइए', 'वह वाला दिखाइए', 'वह वाला दिखाओजिए'],
              right: 1,
              why: 'Drop ना first, then add इए: दिखाना → दिखा → दिखाइए. Keeping the ना is a common slip.',
            },
          ],
          record: 'In your own words: three things to check before you say a request.',
          after: 'Well fixed. The stem, the ending, and who you are talking to: check all three, every time.',
        },
      },
      { say: 'Look at the order too. The thing comes first and the request last: पानी दीजिए, वह वाला दिखाइए. The verb closes the sentence.' },
      { say: 'If you forget the form in the moment, fall back on दीजिए. “मुझे वह दीजिए” works for nearly anything you can point at, and nobody minds.' },
      { listen: { text: 'ज़रा रुकिए', ask: 'What does the seller want you to do?', replies: ['Wait a moment', 'Come in', 'Pay now'], right: 0, why: 'रुकिए is “please wait” and ज़रा softens it: “just a moment.”' } },
      { say: 'Sellers answer with requests of their own: लीजिए, “here, take it,” and later फिर आइए, “come again.” That -इए is a seller being polite.' },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please show me that one.', accept: tr(['वह वाला दिखाइए', 'वो वाला दिखाइए', 'वह वाला दिखाइये', 'वो वाला दिखाइये', 'मुझे वह वाला दिखाइए'], ['vah', 'vo', 'woh', 'wo', 'voh'], ['wala', 'vala', 'waala', 'vaala'], DIKHAIYE), hint: 'vo wala …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please say it again.', accept: tr(['फिर से कहिए', 'फिर से कहिये', 'दोबारा कहिए', 'एक बार फिर कहिए'], ['phir', 'fir'], ['se', ''], ['kahiye', 'kahie', 'kahiyeh', 'kahiyae']), hint: 'phir se …' } },
      { speak: { text: 'वह वाला दिखाइए', say: 'vah vālā dikhāiye · vuh vaa-laa dikh-aa-i-yeh', means: 'Please show me that one' } },
      { explain: { ask: 'Explain in your own words how you decide which polite form to use for a verb.', look: ['stem', 'इए', 'irregular', 'दीजिए', 'stranger'], model: 'Drop ना to get the stem and add इए: बैठिए, दिखाइए. Four verbs are irregular and learned whole: दीजिए, कीजिए, लीजिए, पीजिए. With a stranger I use the -इए form; -ओ is for friends.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Drop ना and add इए. It works on consonant stems (रुकिए) and vowel stems (दिखाइए, लाइए, बताइए) alike.',
      'The four irregular ones are learned whole: दीजिए, कीजिए, लीजिए, पीजिए. देइए and लेइए do not exist.',
      'With someone you have just met, use -इए: सुनिए, not सुनो. ज़रा softens any request.',
      'मत before a request means “please don’t.” पैक कर दीजिए means “please pack it for me.”',
    ],
    words: [
      { term: 'दिखाइए (dikhāiye)', means: 'please show', say: 'dikh-aa-i-yeh' },
      { term: 'बताइए (batāiye)', means: 'please tell', say: 'ba-taa-i-yeh' },
      { term: 'लाइए (lāiye)', means: 'please bring', say: 'laa-i-yeh' },
      { term: 'रुकिए (rukiye)', means: 'please wait', say: 'ru-ki-yeh' },
      { term: 'कहिए (kahiye)', means: 'please say; yes, tell me', say: 'ka-hi-yeh' },
      { term: 'बोलिए (boliye)', means: 'please speak', say: 'bo-li-yeh' },
      { term: 'फिर से (phir se)', means: 'again', say: 'phir seh' },
      { term: 'मत (mat)', means: 'please don’t (before a request)', say: 'mut' },
      { term: 'पैक कर दीजिए (paik kar dījiye)', means: 'please pack it for me', say: 'paik kur dee-ji-yeh' },
      { term: 'सुनो (suno)', means: 'listen (to a friend)', say: 'su-no' },
    ],
    homework: {
      deed: 'Make ten request cards (verb on the front, polite request on the back)',
      how: '1. Take ten small pieces of paper. 2. On the front write one verb each: दिखाना, बताना, लाना, रुकना, कहना, बोलना, देना, लेना, करना, पीना. 3. On the back write the polite request. 4. Check your backs against the answers: दिखाइए, बताइए, लाइए, रुकिए, कहिए, बोलिए, दीजिए, लीजिए, कीजिए, पीजिए. 5. Say each one aloud as if you were at a stall, with ज़रा in front of three of them. Photograph the cards.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hind103-7',
    title: 'Numbers 21 to 100, and the big prices',
    minutes: 13,
    goals: [
      'Read and say the numbers you will meet most between 21 and 99',
      'Use सवा, डेढ़, ढाई, साढ़े and पौने in prices',
      'Read हज़ार and लाख, and add up a small bill',
    ],
    steps: [
      {
        say: 'Unit one gave you one to twenty and the tens. Between the tens, every number is a word of its own. Today: the ones you will meet most.',
        board: {
          title: 'HIND 103 · Numbers 21–99',
          lines: [
            '२१ इक्कीस · २२ बाईस · २३ तेईस · २४ चौबीस',
            '२५ पच्चीस · २६ छब्बीस · २७ सत्ताईस',
            '२८ अट्ठाईस · २९ उनतीस · ३० तीस',
            'no pattern to count by: learn them as words',
          ],
        },
      },
      { say: 'Do not try to memorize all seventy-nine at once. Real prices lean on a few: the twenties, and the numbers that end in five, because people love them.' },
      { say: 'One trick helps. उनतीस, 29, means “one short of thirty.” The same उन- trick gives उनतालीस at 39 and उनचास at 49, one short of the next ten.' },
      {
        say: 'Here are the fives. Each is its own word. पच्चीस is 25 and पचपन is 55. पचपन sounds a bit like पचास, so listen to the end.',
        board: {
          title: 'The numbers ending in five',
          lines: [
            '२५ पच्चीस · ३५ पैंतीस · ४५ पैंतालीस',
            '५५ पचपन · ६५ पैंसठ',
            '७५ पचहत्तर · ८५ पचासी · ९५ पचानवे',
            '१०० सौ',
          ],
        },
      },
      { phrase: { text: 'पच्चीस रुपये', say: 'pachchīs rupaye · pa-chees roo-pa-yeh', means: 'Twenty-five rupees' } },
      { phrase: { text: 'पैंतालीस रुपये', say: 'paintālīs rupaye · pain-taa-lees roo-pa-yeh', means: 'Forty-five rupees' } },
      { speak: { text: 'पचहत्तर रुपये', say: 'pachhattar rupaye · pa-chat-tar roo-pa-yeh', means: 'Seventy-five rupees' } },
      {
        check: {
          ask: 'A seller says “पैंसठ रुपये.” Which price is that?',
          replies: ['45 rupees', '65 rupees', '75 rupees'],
          right: 1,
          why: 'पैंसठ is sixty-five. पैंतालीस is 45 and पचहत्तर is 75, so listen for the साठ in the middle.',
        },
      },
      { say: 'Wrong guesses are normal. पैंतालीस and पैंतीस, 45 and 35, trip up good students. Listen to the middle: तालीस, “forty,” against तीस, “thirty.”' },
      {
        say: 'Now the fractions sellers love, because they shorten a price. डेढ़ is 1½, सवा is a quarter more, साढ़े is half more, and पौने is a quarter less.',
        board: {
          title: 'Short ways to say a price',
          lines: [
            'सवा सौ = 125 · डेढ़ सौ = 150',
            'पौने दो सौ = 175 · ढाई सौ = 250',
            'साढ़े तीन सौ = 350',
            'सवा = 1¼ · साढ़े = +½ · पौने = −¼',
          ],
        },
      },
      { phrase: { text: 'साढ़े तीन सौ रुपये', say: 'sāṛhe tīn sau rupaye · saa-rheh teen sau roo-pa-yeh', means: 'Three hundred fifty rupees' } },
      { speak: { text: 'सवा सौ रुपये', say: 'savā sau rupaye · sa-vaa sau roo-pa-yeh', means: 'A hundred twenty-five rupees' } },
      { say: 'You can always say it the long way: एक सौ पच्चीस is 125, just as correct as सवा सौ. The short forms are what sellers say, so you need to hear them.' },
      {
        solve: {
          title: 'Two prices, one bill',
          prompt: 'A scarf is सवा सौ रुपये and a shawl is डेढ़ सौ रुपये. What do the two cost together?',
          answer: 275,
          unit: 'rupees',
          hints: ['सवा सौ is 125, and डेढ़ सौ is 150.', 'Add the two.', '125 + 150 = 275.'],
          solution: 'सवा सौ = 125 and डेढ़ सौ = 150. 125 + 150 = 275 rupees, दो सौ पचहत्तर रुपये.',
          after: 'दो सौ पचहत्तर: two hundred seventy-five. You said a price with three small words.',
        },
      },
      { say: 'The fractions turn up on scales more than on tags: डेढ़ किलो, ढाई किलो, सवा किलो. A seller weighing fruit uses them all day.' },
      {
        check: {
          ask: 'A rent sign says “ढाई लाख.” How much is that?',
          replies: ['2,500 rupees', '25,000 rupees', '2,50,000 rupees'],
          right: 2,
          why: 'लाख is 1,00,000, so ढाई लाख is two and a half of them: 2,50,000. ढाई हज़ार would be only 2,500.',
        },
      },
      {
        say: 'Bigger sums use हज़ार, a thousand, and लाख, a hundred thousand. A लाख is written 1,00,000, with the commas in a different place from English.',
        board: {
          title: 'हज़ार and लाख',
          lines: [
            '१,००० हज़ार · ५,००० पाँच हज़ार',
            '१०,००० दस हज़ार',
            '१,००,००० एक लाख (100,000)',
            '२,५०,००० ढाई लाख (250,000)',
            'करोड़ = 100 लाख = 10,000,000',
          ],
        },
      },
      { say: 'You will see लाख on car prices, rent and salaries. If a price says ढाई लाख, that is two and a half lakh: 2,50,000. Say it slowly, once, and move on.' },
      { say: 'A thousand works like a hundred: number first, then the unit. पाँच हज़ार is 5,000, and दस हज़ार is 10,000. Nothing new to learn there.' },
      { phrase: { text: 'ढाई हज़ार रुपये', say: 'ḍhāī hazār rupaye · dhaa-ee ha-zaar roo-pa-yeh', means: 'Two thousand five hundred rupees' } },
      { speak: { text: 'एक लाख रुपये', say: 'ek lākh rupaye · ek laakh roo-pa-yeh', means: 'One hundred thousand rupees' } },
      {
        solve: {
          title: 'Change from a hundred',
          prompt: 'Three teas cost पंद्रह रुपये each, and you pay with a सौ का नोट. How many rupees of change do you get back?',
          answer: 55,
          unit: 'rupees of change',
          hints: ['पंद्रह is 15. Three teas cost 3 × 15.', 'That is 45 rupees. The note is 100.', '100 − 45 = 55.'],
          solution: '3 × 15 = 45 rupees. 100 − 45 = 55 rupees of change, पचपन रुपये.',
          after: 'पचपन रुपये वापस. Change is worked out the same way everywhere in the world.',
        },
      },
      { say: 'Honest sellers count your change back aloud. If you do the sum in your head before they finish, that is your best check on the price.' },
      {
        lab: {
          title: 'Price slates',
          at: 1,
          intro: 'Come to the writing slates. Meenu has chalked some prices in Devanagari digits. Read them out as a seller would.',
          steps: [
            {
              do: 'Read the first slate: ₹४५',
              ask: 'How is ४५ said?',
              replies: ['पैंतीस', 'पचपन', 'पैंतालीस'],
              right: 2,
              why: '४५ is 45, पैंतालीस. पैंतीस is 35 and पचपन is 55.',
            },
            {
              do: 'Read the second slate: ₹६५',
              ask: 'How is ६५ said?',
              replies: ['पैंसठ', 'पैंतालीस', 'पचहत्तर'],
              right: 0,
              why: '६५ is 65, पैंसठ. पैंतालीस is 45, and पचहत्तर is 75.',
            },
            {
              do: 'Read the third slate: ₹७५',
              ask: 'How is ७५ said?',
              replies: ['पचासी', 'पचहत्तर', 'पचानवे'],
              right: 1,
              why: '७५ is 75, पचहत्तर. पचासी is 85 and पचानवे is 95.',
            },
            { do: 'Read the last slate: ₹१,००,०००', see: 'Meenu laughs: “एक लाख!” The commas sit after the thousands and then every two digits, so 1,00,000 is one lakh. That is her joke about the price of a very big brass pot.' },
          ],
          record: 'In your own words: the five numbers ending in five that you can say from memory.',
          after: 'Good reading. Prices in Devanagari digits are everywhere, and you just read four.',
        },
      },
      { listen: { text: 'पैंतालीस रुपये', ask: 'What price is that?', replies: ['35 rupees', '45 rupees', '55 rupees'], right: 1, why: 'पैंतालीस is forty-five. Listen for the तालीस, the forty in the middle.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Forty-five rupees.', accept: tr(['पैंतालीस रुपये', 'पैंतालीस', '४५ रुपये', '45 रुपये'], ['paintalis', 'paintaalis', 'paintalees', 'paintaalees', 'pentalis'], RUPAYE), hint: 'paintalis …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): A hundred and twenty-five rupees.', accept: tr(['सवा सौ रुपये', 'एक सौ पच्चीस रुपये', 'सवा सौ', 'एक सौ पच्चीस'], ['sawa', 'savaa', 'sava', 'savva'], ['sau', 'so'], RUPAYE), hint: 'sava … rupaye' } },
      { note: { prompt: 'Write the numbers from 21 to 30 in Devanagari words, from memory. Then check them against the board.', example: 'इक्कीस, बाईस, तेईस, चौबीस, पच्चीस, छब्बीस, सत्ताईस, अट्ठाईस, उनतीस, तीस' } },
      { pause: PAUSE },
    ],
    recap: [
      'Between the tens every number is its own word. Start with the twenties and the numbers ending in five: पच्चीस, पैंतालीस, पचपन, पैंसठ, पचहत्तर.',
      'सवा (+¼), डेढ़ (1½), ढाई (2½), साढ़े (+½) and पौने (−¼) make prices short: सवा सौ is 125, साढ़े तीन सौ is 350.',
      'हज़ार is 1,000 and लाख is 1,00,000. ढाई लाख is 2,50,000.',
      'Change is just a subtraction: three teas at 15 from a सौ का नोट leaves 55.',
    ],
    words: [
      { term: 'इक्कीस (ikkīs)', means: 'twenty-one', say: 'ik-kees' },
      { term: 'पच्चीस (pachchīs)', means: 'twenty-five', say: 'pa-chees' },
      { term: 'पैंतालीस (paintālīs)', means: 'forty-five', say: 'pain-taa-lees' },
      { term: 'पचपन (pachpan)', means: 'fifty-five', say: 'pa-chap-pan' },
      { term: 'पैंसठ (painsaṭh)', means: 'sixty-five', say: 'pain-sath' },
      { term: 'पचहत्तर (pachhattar)', means: 'seventy-five', say: 'pa-chat-tar' },
      { term: 'सवा (savā)', means: 'a quarter more (1¼)', say: 'sa-vaa' },
      { term: 'साढ़े (sāṛhe)', means: 'and a half (3½)', say: 'saa-rheh' },
      { term: 'पौने (paune)', means: 'a quarter less (1¾)', say: 'pau-neh' },
      { term: 'हज़ार (hazār)', means: 'thousand', say: 'ha-zaar' },
      { term: 'लाख (lākh)', means: 'hundred thousand', say: 'laakh' },
      { term: 'नोट (noṭ)', means: 'banknote', say: 'not' },
    ],
    homework: {
      deed: 'Read ten real prices aloud in Hindi from a menu or a price list',
      how: '1. Open any menu or online grocery page with prices; it can be an Indian restaurant near you or one online. 2. Pick ten prices and write each as Hindi words on paper, like ₹45 as पैंतालीस रुपये. 3. Use सवा, डेढ़ or साढ़े for any that fit (₹150 is डेढ़ सौ). 4. Read all ten aloud, then check any you were unsure of against the lesson’s board. 5. Keep the page. If you are curious about the lakh and crore commas, the link explains them.',
      link: 'https://en.wikipedia.org/wiki/Indian_numbering_system',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hind103-8',
    title: 'A whole bargain: first price, counter-offer, last price',
    minutes: 13,
    goals: [
      'Run a bargain from the first price to “ठीक है” or a polite goodbye',
      'Ask for the real price with सही दाम and आख़िरी दाम',
      'Work out a counter-offer and know when not to bargain',
    ],
    steps: [
      {
        say: 'In unit one you bargained in two moves. A real bargain has five or six, and you need to know where you are in it. Today we walk the whole path.',
        board: {
          title: 'HIND 103 · A whole bargain',
          lines: [
            '1. यह कितने का है?   2. तीन सौ रुपये।',
            '3. थोड़ा कम कीजिए।   4. ढाई सौ, आख़िरी दाम।',
            '5. दो सौ में दीजिए।   6. ठीक है। / कोई बात नहीं।',
            'दाम = price · आख़िरी = last',
          ],
        },
      },
      { say: 'A bargain is a polite game. The seller names a high price, you name a low one, and you move toward each other. Both smile.' },
      { say: 'Watch before you talk. A seller’s first price is often well above what he will accept, so “too much” is an expected reply, not an insult.' },
      {
        say: 'Two phrases move the game along. सही दाम बताइए is “tell me the right price,” and आख़िरी दाम बताइए asks for the final one.',
        board: {
          title: 'Asking for the real price',
          lines: [
            'दाम = price',
            'सही दाम बताइए।   Please tell me the right price.',
            'आख़िरी दाम बताइए।   Please tell me the last price.',
            'यह आख़िरी दाम है?   Is this the last price?',
          ],
        },
      },
      { phrase: { text: 'सही दाम बताइए', say: 'sahī dām batāiye · sa-hee daam ba-taa-i-yeh', means: 'Please tell me the right price' } },
      { phrase: { text: 'आख़िरी दाम बताइए', say: 'ākhirī dām batāiye · aa-khi-ree daam ba-taa-i-yeh', means: 'Please tell me the last price' } },
      { speak: { text: 'यह आख़िरी दाम है?', say: 'yah ākhirī dām hai? · yuh aa-khi-ree daam hai', means: 'Is this the last price?' } },
      {
        check: {
          ask: 'The seller has dropped his price twice. You want the final number. What do you ask?',
          replies: ['आख़िरी दाम बताइए', 'मुझे दाम चाहिए नहीं', 'थोड़ा और महँगा कीजिए'],
          right: 0,
          why: 'आख़िरी दाम बताइए asks for the last price. The second says you do not need a price, and the third asks him to make it more expensive.',
        },
      },
      {
        say: 'Here is how a counter-offer is made, in three plain steps.',
        board: {
          title: 'A counter-offer in three steps',
          lines: [
            '1. hear the price:   ढाई सौ (250)',
            '2. aim lower:   डेढ़ सौ (150)',
            '3. settle near the middle:   दो सौ (200)',
            'say it: दो सौ रुपये में दीजिए',
          ],
        },
      },
      { say: 'Next, your counter-offer. A good one is not insulting. Aim lower than the seller, then settle in the middle. Do the sum first.' },
      {
        solve: {
          title: 'Meeting in the middle',
          prompt: 'The seller says ढाई सौ रुपये. You offer डेढ़ सौ रुपये. What is the price exactly halfway between the two?',
          answer: 200,
          unit: 'rupees',
          hints: ['ढाई सौ is 250, and डेढ़ सौ is 150.', 'Halfway is the average: add and divide by two.', '(250 + 150) ÷ 2 = 200.'],
          solution: 'ढाई सौ = 250 and डेढ़ सौ = 150. Halfway: (250 + 150) ÷ 2 = 200 rupees, दो सौ रुपये.',
          after: 'दो सौ रुपये: a fair place to meet. Now you can say it with confidence.',
        },
      },
      { say: 'You will not always end up exactly halfway. If the seller will not move, you can add a little, or you can walk away. Both are fine.' },
      { say: 'A seller may answer, थोड़ा बढ़ाइए: “please raise it a little.” It is his polite way of asking you to move too. Smile and add ten or twenty.' },
      {
        say: 'Now the end. If you agree, say ठीक है, यह दीजिए, then पैक कर दीजिए to have it wrapped. If not, smile and say कोई बात नहीं, धन्यवाद.',
        board: {
          title: 'Closing the deal',
          lines: [
            'ठीक है, यह दीजिए।   OK, give me this.',
            'पैक कर दीजिए।   Please pack it.',
            'कोई बात नहीं, धन्यवाद।   No problem, thanks.',
            'Leaving kindly may bring the price down.',
          ],
        },
      },
      { phrase: { text: 'ठीक है, यह दीजिए', say: 'ṭhīk hai, yah dījiye · theek hai, yuh dee-ji-yeh', means: 'OK, give me this one' } },
      { phrase: { text: 'थोड़ा और कम कीजिए', say: 'thoṛā aur kam kījiye · tho-raa or kum kee-ji-yeh', means: 'Please lower it a little more' } },
      { speak: { text: 'दो सौ रुपये में दीजिए', say: 'do sau rupaye meṅ dījiye · do sau roo-pa-yeh meh(n) dee-ji-yeh', means: 'Please give it for two hundred rupees' } },
      { speak: { text: 'कोई बात नहीं, धन्यवाद', say: 'koī bāt nahīṅ, dhanyavād · ko-ee baat na-hee(n), dhun-yuh-vaad', means: 'No problem, thank you' } },
      {
        check: {
          ask: 'The seller will not go below 300, and you do not want it. What is the kind way to leave?',
          replies: ['ठीक है, यह दीजिए', 'कोई बात नहीं, धन्यवाद', 'मुझे और चाहिए'],
          right: 1,
          why: 'कोई बात नहीं, धन्यवाद is “no problem, thanks,” a friendly exit. The first accepts the price, and the last asks for more.',
        },
      },
      { say: 'One warning: not everywhere bargains. Shops with price tags, restaurants and malls usually have fixed prices. Watch what others do first.' },
      {
        lab: {
          title: 'Bargaining for a brass pot',
          at: 0,
          intro: 'Come to the demonstration table. I am the seller, and this brass pot, a लोटा, is for sale. Take it all the way, from the first question to the end.',
          steps: [
            {
              do: 'Ask the price',
              ask: 'A लोटा is masculine. How do you ask what it costs?',
              replies: ['यह कितनी की है?', 'यह कितने का है?', 'यह कितना चाहिए?'],
              right: 1,
              why: 'A लोटा is masculine, so का. Only the का / की / के changes; कितने never does.',
            },
            { do: 'Hear the first price', see: 'I say, “चार सौ रुपये!” That is four hundred rupees, and a pot like this is not worth that. It is only my opening.' },
            {
              do: 'Ask for the real price',
              ask: 'You smile and want the honest number. What do you say?',
              replies: ['सही दाम बताइए', 'सही दाम चाहिए नहीं', 'दाम सही दीजिए नहीं'],
              right: 0,
              why: 'सही दाम बताइए is “please tell me the right price.” The other two are not natural Hindi.',
            },
            { do: 'Hear the second price', see: 'I sigh. “साढ़े तीन सौ, आख़िरी दाम।” Three hundred fifty rupees, last price. That is what sellers say before the last real move.' },
            {
              do: 'Make your counter-offer',
              ask: 'You offer two hundred fifty. Which sentence says it?',
              replies: ['ढाई सौ रुपये चाहिए', 'ढाई सौ रुपये में दीजिए', 'ढाई सौ रुपये मत दीजिए'],
              right: 1,
              why: 'में means “for” here: ढाई सौ रुपये में दीजिए is “please give it for 250.” The last says “please don’t give 250.”',
            },
            { do: 'Close the deal', see: 'I laugh. “तीन सौ, बस!” You say ठीक है, यह दीजिए and पैक कर दीजिए. We have met at three hundred, which is fifty rupees under my “last” price.' },
          ],
          record: 'In your own words: write your own six-step bargain, from the first price to the deal.',
          after: 'A whole bargain, and every move in Hindi. The calm voice and the smile did most of the work.',
        },
      },
      { say: 'Notice your own calm. You never said the pot was bad, only too much, and you never raised your voice. That is most of the art.' },
      { say: 'Bargain kindly. A few rupees matter more to the seller than to you, so stop when the price is fair, not when it is the lowest you can get.' },
      { listen: { text: 'आख़िरी दाम, तीन सौ रुपये', ask: 'What is the seller telling you?', replies: ['The last price is 300 rupees', 'The pot costs 30 rupees', 'Please come back tomorrow'], right: 0, why: 'आख़िरी दाम is “the last price,” and तीन सौ is 300. Sellers say it just before the final move.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please tell me the last price.', accept: tr(['आख़िरी दाम बताइए', 'आखिरी दाम बताइए', 'आख़िरी दाम बताइये', 'आखिरी दाम बताइये'], ['aakhiri', 'akhiri', 'aakhirii', 'aakhri'], ['daam', 'dam'], BATAIYE), hint: 'aakhiri … bataiye' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please give it for two hundred rupees.', accept: tr(['दो सौ रुपये में दीजिए', 'दो सौ रुपये में दीजिये', 'दो सौ में दीजिए', 'दो सौ में दीजिये'], 'do', ['sau', 'so'], [...RUPAYE, ''], ['mein', 'me', 'men', 'main'], DIJIYE), hint: 'do sau … dijiye' } },
      { note: { prompt: 'Write the six lines of a bargain between you and a seller, from the first price to ठीक है or कोई बात नहीं.', example: 'यह कितने का है? — चार सौ। — सही दाम बताइए। — साढ़े तीन सौ। — ढाई सौ में दीजिए। — ठीक है।' } },
      { pause: PAUSE },
    ],
    recap: [
      'A bargain has six moves: ask, hear the price, say it is too much, counter, settle, close or leave kindly.',
      'सही दाम बताइए and आख़िरी दाम बताइए ask for the real price; … रुपये में दीजिए makes your counter-offer.',
      'Work out your counter first. Halfway between two prices is their average.',
      'Fixed-price shops do not bargain. If you walk away, say कोई बात नहीं, धन्यवाद with a smile.',
    ],
    words: [
      { term: 'दाम (dām)', means: 'price', say: 'daam' },
      { term: 'सही (sahī)', means: 'right; correct', say: 'sa-hee' },
      { term: 'आख़िरी (ākhirī)', means: 'last; final', say: 'aa-khi-ree' },
      { term: 'आख़िरी दाम (ākhirī dām)', means: 'the last price', say: 'aa-khi-ree daam' },
      { term: 'थोड़ा और (thoṛā aur)', means: 'a little more', say: 'tho-raa or' },
      { term: 'यह दीजिए (yah dījiye)', means: 'give me this', say: 'yuh dee-ji-yeh' },
      { term: 'पैक (paik)', means: 'packed; wrapped', say: 'paik' },
      { term: 'मोल-भाव (mol-bhāv)', means: 'bargaining', say: 'mol-bhaav' },
      { term: 'ठीक है (ṭhīk hai)', means: 'OK; fine', say: 'theek hai' },
      { term: 'धन्यवाद (dhanyavād)', means: 'thank you', say: 'dhun-yuh-vaad' },
    ],
    homework: {
      deed: 'Write a six-line bargain in Hindi and record yourself saying both parts',
      how: '1. Pick something to buy: a pot, a scarf, a bag. 2. Write six lines in Hindi, seller and buyer in turn, using the six moves from the board. 3. Check each request’s ending against lesson six. 4. Record yourself on your phone reading both parts, changing your voice for the seller. 5. Listen back once and fix any word you stumbled on. Keep the written lines and the recording.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hind103-9',
    title: 'At the counter: serving a Hindi-speaking customer',
    minutes: 13,
    goals: [
      'Greet a customer and take an order in Hindi',
      'Read the order back and ask about allergies, safely',
      'Hand the cook a clear ticket and give the customer the total',
    ],
    steps: [
      {
        say: 'Unit three is the job. Picture a first shift at a tea and snack counter, with a Hindi-speaking customer. You know the phrases; now use them in order.',
        board: {
          title: 'HIND 103 · At the counter',
          lines: [
            'नमस्ते! आपको क्या चाहिए?',
            'दो चाय, तीन समोसे — ठीक है?',
            'आपको कोई एलर्जी है?',
            'कुल नब्बे रुपये।',
            'a shift: greet · take · read back · total',
          ],
        },
      },
      { say: 'A counter has a rhythm: greet, take the order, read it back, take payment, thank. Hindi fits that rhythm, and every step is a phrase you already own.' },
      { say: 'Greet first. नमस्ते, then the seller’s own question from lesson one: आपको क्या चाहिए? Say it warmly, and then wait. Let the customer finish.' },
      { phrase: { text: 'नमस्ते! आपको क्या चाहिए?', say: 'namaste! āpko kyā chāhiye? · na-mas-teh aap-ko kyaa chaa-hi-yeh', means: 'Hello! What do you need?' } },
      { speak: { text: 'आपको कितनी चाय चाहिए?', say: 'āpko kitnī chāy chāhiye? · aap-ko kit-nee chaay chaa-hi-yeh', means: 'How many teas do you need?' } },
      {
        say: 'The habit that prevents most mistakes is the read-back. You repeat the items and amounts, and the customer says जी or corrects you.',
        board: {
          title: 'The read-back',
          lines: [
            'दो चाय, चीनी कम, तीन समोसे।',
            'ठीक है?',
            'जी, ठीक है।   (or a correction)',
            'repeat the order, then ask ठीक है?',
          ],
        },
      },
      { phrase: { text: 'दो चाय, तीन समोसे — ठीक है?', say: 'do chāy, tīn samose — ṭhīk hai? · do chaay, teen sa-mo-seh — theek hai', means: 'Two teas, three samosas: is that right?' } },
      {
        check: {
          ask: 'A customer orders, and you want to be sure you heard it right. What do you do?',
          replies: ['आप कितने का है?', 'बस, इतना ही नहीं', 'दो चाय, तीन समोसे — ठीक है?'],
          right: 2,
          why: 'Reading the order back, then asking ठीक है?, catches mistakes while they are cheap. The other two are not read-backs.',
        },
      },
      { say: 'Now the part where the job gets serious: allergies. Someone with a peanut allergy can become very ill. Ask every time, and never guess.' },
      {
        say: 'आपको कोई एलर्जी है? uses आपको … है, the same “to you” pattern as चाहिए. A guest answers with से: “allergic to this.”',
        board: {
          title: 'Allergies',
          lines: [
            'आपको कोई एलर्जी है?   Any allergies?',
            'हाँ, मुझे मूँगफली से एलर्जी है।',
            'I am allergic to peanuts.',
            'मुझे दूध से एलर्जी है।   … to milk.',
            'unsure? ask the cook, never guess',
          ],
        },
      },
      { phrase: { text: 'आपको कोई एलर्जी है?', say: 'āpko koī elarjī hai? · aap-ko ko-ee e-lar-jee hai', means: 'Do you have any allergies?' } },
      { listen: { text: 'मुझे मूँगफली से एलर्जी है', ask: 'What is the customer telling you?', replies: ['They cannot eat peanuts', 'They want more peanuts', 'They sell peanuts'], right: 0, why: 'मूँगफली is peanut, and मुझे … से एलर्जी है means “I am allergic to …” Treat it as a safety fact.' } },
      { speak: { text: 'आपको कोई एलर्जी है?', say: 'āpko koī elarjī hai? · aap-ko ko-ee e-lar-jee hai', means: 'Do you have any allergies?' } },
      { say: 'If a customer names an allergy, you stop. Say ज़रा रुकिए and fetch the cook or manager who knows each dish. Never say “it is safe” unless you know.' },
      {
        check: {
          ask: 'A customer tells you she is allergic to peanuts. What do you do first?',
          replies: ['Tell her the samosas are probably fine', 'Say ज़रा रुकिए and ask the cook what is in each dish', 'Take the order and decide later'],
          right: 1,
          why: 'Only the cook knows what is in the food. Stopping to ask is the safe move; a guess can put someone in the hospital.',
        },
      },
      { say: 'Politeness has a sound. Say जी between lines: “जी, दो चाय.” It means “yes, of course,” and it keeps the customer at ease while you work.' },
      { phrase: { text: 'कुल नब्बे रुपये', say: 'kul nabbe rupaye · kul nab-beh roo-pa-yeh', means: 'Ninety rupees in all' } },
      {
        solve: {
          title: 'Add up the ticket',
          prompt: 'Tea is पंद्रह रुपये a cup and a samosa is बीस रुपये each. The order is दो चाय and तीन समोसे. What is कुल?',
          answer: 90,
          unit: 'rupees',
          hints: ['Two teas: 2 × 15. Three samosas: 3 × 20.', '30 for the teas and 60 for the samosas.', '30 + 60 = 90.'],
          solution: 'Teas: 2 × 15 = 30. Samosas: 3 × 20 = 60. Total 30 + 60 = 90 rupees, नब्बे रुपये.',
          after: 'कुल नब्बे रुपये. You can say it to a customer now.',
        },
      },
      {
        lab: {
          title: 'A shift at the counter',
          at: 2,
          intro: 'Come to the chai stall. Raju has stepped away, and the counter is yours for one customer. Take the whole order in Hindi.',
          steps: [
            {
              do: 'Greet the customer',
              ask: 'The customer walks up. What do you say first?',
              replies: ['बस, इतना ही।', 'नमस्ते! आपको क्या चाहिए?', 'आपको कितने रुपये चाहिए?'],
              right: 1,
              why: 'नमस्ते and the seller’s question start every order. The others close an order or ask about money.',
            },
            { do: 'Hear the order', see: 'She says, “दो चाय, चीनी कम, और तीन समोसे दीजिए।” You write the ticket: 2 tea, less sugar, 3 samosa.' },
            {
              do: 'Read it back',
              ask: 'Which read-back matches the order?',
              replies: ['दो चाय, चीनी कम, तीन समोसे — ठीक है?', 'तीन चाय, चीनी मत, दो समोसे — ठीक है?', 'दो चाय, चीनी ज़्यादा, तीन समोसे — ठीक है?'],
              right: 0,
              why: 'Only the first repeats two teas, less sugar and three samosas. The others change a number or the sugar.',
            },
            {
              do: 'Ask about allergies',
              ask: 'Which question do you ask?',
              replies: ['आपको कितनी एलर्जी चाहिए?', 'मुझे कोई एलर्जी है?', 'आपको कोई एलर्जी है?'],
              right: 2,
              why: 'आपको कोई एलर्जी है? is “do you have any allergies?” The first asks how much allergy she needs, and the second says that you have one.',
            },
            { do: 'Hear her answer', see: 'She says, “हाँ, मुझे मूँगफली से एलर्जी है।” You write ALLERGY: PEANUTS at the top of the ticket and say ज़रा रुकिए. Then you walk to the cook. You do not guess.' },
            {
              do: 'Give the total',
              ask: 'Tea is ₹15 and a samosa ₹20. Two teas and three samosas: what do you say?',
              replies: ['कुल नब्बे रुपये', 'कुल पचास रुपये', 'कुल सौ रुपये'],
              right: 0,
              why: 'Two teas are 30 and three samosas are 60, so 90: नब्बे. पचास is 50, and सौ is 100.',
            },
          ],
          record: 'In your own words: write the English ticket the cook will read, with the allergy first.',
          after: 'That is a real shift, from hello to the total. The allergy came first on the ticket, and that is the habit that matters.',
        },
      },
      {
        say: 'The result of the order is a ticket for the cook, in plain English, with the allergy at the top where nobody can miss it. Here is one.',
        board: {
          title: 'The kitchen ticket',
          lines: [
            'ALLERGY: PEANUTS',
            '2 tea, less sugar',
            '3 samosa',
            'Total: 90 rupees',
            'told to the cook before cooking',
          ],
        },
      },
      { say: 'Notice who you told about the allergy: the cook. A safety fact goes to the person who can act on it, in writing, before the food is made.' },
      { say: 'Keep the ticket until the order is served. If a customer comes back with a question, it shows what they ordered and what you promised.' },
      { say: 'If you cannot follow a customer, do not bluff. Say माफ़ कीजिए, फिर से कहिए, and wait. A moment’s patience costs less than a wrong order.' },
      { translate: { ask: 'Write in Hindi (romanization is fine): Do you have any allergies?', accept: tr(['आपको कोई एलर्जी है', 'आपको कोई एलर्जी है?', 'आपको कोई ऐलर्जी है'], AAPKO, ['koi', 'koee', 'koyi'], ['allergy', 'elarji', 'alarji', 'allergi', 'elerji'], HAI), hint: 'aapko koi … hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Two teas and three samosas, is that right?', accept: tr(['दो चाय, तीन समोसे, ठीक है', 'दो चाय और तीन समोसे, ठीक है'], 'do', CHAI, [...['teen', 'tin'], ...['aur teen', 'aur tin']], SAMOSE, ['theek', 'thik', 'theek'], HAI), hint: 'do chai, … samose, theek …' } },
      { speak: { text: 'कुल नब्बे रुपये, धन्यवाद', say: 'kul nabbe rupaye, dhanyavād · kul nab-beh roo-pa-yeh, dhun-yuh-vaad', means: 'Ninety rupees in all, thank you' } },
      { note: { prompt: 'Write the ticket the cook will read, in English: the items, the amounts and the allergy first.', example: 'ALLERGY: PEANUTS. 2 tea, less sugar. 3 samosa. Total 90 rupees.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A counter shift runs greet, take, read back, total, thank: नमस्ते, आपको क्या चाहिए?, ठीक है?, कुल … रुपये.',
      'Read every order back. आपको कोई एलर्जी है? is asked every time, and an allergy goes to the cook in writing, first on the ticket.',
      'If you are unsure about food, an allergy or a word, say ज़रा रुकिए and ask a person who knows. Never guess.',
      'Add the ticket honestly: items times price, then कुल. Say जी to keep the customer at ease.',
    ],
    words: [
      { term: 'एलर्जी (elarjī)', means: 'allergy', say: 'e-lar-jee' },
      { term: 'मूँगफली (mūṅgphalī)', means: 'peanut', say: 'moong-pha-lee' },
      { term: 'दूध (dūdh)', means: 'milk', say: 'doodh' },
      { term: 'से (se)', means: 'from; with (here it gives “allergic to”)', say: 'seh' },
      { term: 'जी (jī)', means: 'yes; of course (polite)', say: 'jee' },
      { term: 'ठीक है? (ṭhīk hai?)', means: 'is that right?', say: 'theek hai' },
      { term: 'आपको … है? (āpko … hai?)', means: 'do you have …?', say: 'aap-ko … hai' },
      { term: 'कुल (kul)', means: 'in all; the total', say: 'kul' },
      { term: 'नब्बे (nabbe)', means: 'ninety', say: 'nab-beh' },
      { term: 'फिर से कहिए (phir se kahiye)', means: 'please say it again', say: 'phir seh ka-hi-yeh' },
    ],
    homework: {
      deed: 'Write a counter dialogue with an allergy and the English kitchen ticket',
      how: '1. Open any real café or tea-stall menu online and pick three items with prices. 2. Write a ten-line dialogue in Hindi: the greeting, the order, the read-back, the allergy question and answer, and the total. 3. Work out the total honestly on paper. 4. Write the English kitchen ticket with the allergy at the top. 5. Read both parts aloud and record yourself. Peanuts, tree nuts, milk, eggs, wheat, soy, fish, shellfish and sesame are the common allergens; real kitchens follow their local food-safety rules.',
      link: 'https://www.foodallergy.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hind103-10',
    title: 'The grocery stall: price list, bill and change',
    minutes: 13,
    goals: [
      'Price and total an order from a price list, in Hindi',
      'Give change correctly with छुट्टे, वापस and the bill',
      'Write an honest end-of-day tally for the owner',
    ],
    steps: [
      {
        say: 'Picture a Saturday at a vegetable stall. A price list is taped to the table, a scale hangs from a hook, and Hindi speakers ask about everything.',
        board: {
          title: 'HIND 103 · The grocery stall',
          lines: [
            'आलू तीस रुपये किलो।',
            'प्याज़ चालीस रुपये किलो।',
            'यह लीजिए, पैंतीस रुपये वापस।',
            'आपके पास छुट्टे हैं?',
            'price list · scale · bill · change',
          ],
        },
      },
      { say: 'Your job at the stall is four things: say the price, weigh fairly, add up honestly, and give the right change. Hindi makes each one a short sentence.' },
      {
        say: 'The price list uses the pattern from unit two: the item, the price, then the measure. आलू are potatoes, प्याज़ onions, टमाटर tomatoes.',
        board: {
          title: 'The price list',
          lines: [
            'आलू तीस रुपये किलो',
            'प्याज़ चालीस रुपये किलो',
            'टमाटर पचास रुपये किलो',
            'केले साठ रुपये दर्जन',
          ],
        },
      },
      { phrase: { text: 'आलू तीस रुपये किलो हैं', say: 'ālū tīs rupaye kilo haiṅ · aa-loo tees roo-pa-yeh ki-lo hai(n)', means: 'Potatoes are thirty rupees a kilo' } },
      { speak: { text: 'आधा किलो प्याज़ दीजिए', say: 'ādhā kilo pyāz dījiye · aa-dhaa ki-lo pyaaz dee-ji-yeh', means: 'Please give me half a kilo of onions' } },
      { say: 'Customers point at a pile and ask कितने का है? You only need to read the list and say the price. A half measure costs half: do the sum.' },
      { say: 'A price list is a promise. Keep it in plain sight, in the same words you say aloud, so that every customer can check you against it.' },
      {
        solve: {
          title: 'The three-item bill',
          prompt: 'A customer buys आधा किलो प्याज़, एक किलो आलू and एक दर्जन केले. Onions are 40 a kilo, potatoes 30 a kilo, bananas 60 a dozen. What is कुल?',
          answer: 110,
          unit: 'rupees',
          hints: ['Half a kilo of onions at 40 a kilo costs 20.', 'Potatoes cost 30 and the bananas 60.', '20 + 30 + 60 = 110.'],
          solution: 'Onions: ½ × 40 = 20. Potatoes: 1 × 30 = 30. Bananas: 1 dozen = 60. Total 20 + 30 + 60 = 110 rupees, एक सौ दस रुपये.',
          after: 'एक सौ दस रुपये. You priced the stall’s three most common things.',
        },
      },
      {
        check: {
          ask: 'A customer wants half a kilo of tomatoes, and tomatoes are पचास रुपये a kilo. How much?',
          replies: ['पच्चीस रुपये', 'पचास रुपये', 'सौ रुपये'],
          right: 0,
          why: 'Half of 50 is 25: पच्चीस. पचास is the price for a whole kilo, and सौ would be two kilos.',
        },
      },
      {
        check: {
          ask: 'A customer asks आपके पास छुट्टे हैं? and you have none. What is the honest answer?',
          replies: ['जी, हैं।', 'माफ़ कीजिए, नहीं हैं।', 'बस, इतना ही।'],
          right: 1,
          why: 'माफ़ कीजिए, नहीं हैं is “sorry, I do not.” जी, हैं would be untrue, and बस, इतना ही closes an order.',
        },
      },
      {
        say: 'Now change. A customer may ask whether you have small notes. You answer, count the change back, and hand it over.',
        board: {
          title: 'Change',
          lines: [
            'आपके पास छुट्टे हैं?   Do you have change?',
            'जी, हैं।  /  माफ़ कीजिए, नहीं हैं।',
            'सौ का नोट · पाँच सौ का नोट',
            'यह लीजिए, पैंतीस रुपये वापस।',
            'छुट्टे = small change · वापस = back',
          ],
        },
      },
      { phrase: { text: 'ज़रा तौल दीजिए', say: 'zarā taul dījiye · za-raa taul dee-ji-yeh', means: 'Please weigh it for me' } },
      { phrase: { text: 'आपके पास छुट्टे हैं?', say: 'āpke pās chhuṭṭe haiṅ? · aap-keh paas chhut-teh hai(n)', means: 'Do you have change?' } },
      { say: 'Here पास means “with.” It means “near” in HIND 104, so you will meet it again. For now treat the whole phrase as one chunk, and use it as it is.' },
      { phrase: { text: 'यह लीजिए, पैंतीस रुपये वापस', say: 'yah lījiye, paintīs rupaye vāpas · yuh lee-ji-yeh, pain-tees roo-pa-yeh vaa-pas', means: 'Here you are, thirty-five rupees back' } },
      { speak: { text: 'यह लीजिए, पैंतीस रुपये वापस', say: 'yah lījiye, paintīs rupaye vāpas · yuh lee-ji-yeh, pain-tees roo-pa-yeh vaa-pas', means: 'Here you are, thirty-five rupees back' } },
      {
        solve: {
          title: 'Change from a hundred',
          prompt: 'The bill is कुल पैंसठ रुपये, and the customer hands you a सौ का नोट. How many rupees of change do you give back?',
          answer: 35,
          unit: 'rupees',
          hints: ['पैंसठ is 65 and the note is 100.', 'Subtract the bill from the note.', '100 − 65 = 35.'],
          solution: 'Change = 100 − 65 = 35 rupees, पैंतीस रुपये.',
          after: 'पैंतीस रुपये वापस. And you now know the sentence to say it with.',
        },
      },
      { say: 'Count the change up from the bill to the note: पैंसठ, सत्तर, अस्सी, सौ. The customer hears every step, and a slip shows before they leave.' },
      { say: 'Honesty is the job. One price for everyone and a fair weight, whether the customer speaks perfect Hindi or none. A stall lives on people coming back.' },
      { say: 'Write down anything that goes wrong: a note that was torn, a scale that stuck, a customer who was short. It goes in the tally at the end of the day.' },
      { say: 'If a customer bargains and you are not the owner, smile and say ज़रा रुकिए, then ask the owner. The price is not yours to change.' },
      {
        lab: {
          title: 'Weighing and billing',
          at: 0,
          intro: 'Come to the demonstration table. The scale is here, and so is the price list. Serve this customer all the way to the change.',
          steps: [
            { do: 'Hear the order', see: 'A customer says, “आधा किलो टमाटर और एक दर्जन केले दीजिए।” On the list, tomatoes are 50 a kilo and bananas 60 a dozen.' },
            {
              do: 'Work out the total',
              ask: 'Half a kilo of tomatoes is 25, and a dozen bananas is 60. What is कुल?',
              replies: ['कुल पचासी रुपये', 'कुल पैंसठ रुपये', 'कुल पचहत्तर रुपये'],
              right: 0,
              why: '25 + 60 = 85: पचासी. पैंसठ is 65 and पचहत्तर is 75.',
            },
            {
              do: 'Hear a request',
              ask: 'She says “ज़रा तौल दीजिए.” What has she asked?',
              replies: ['Please wait', 'Please weigh it', 'Please pack it'],
              right: 1,
              why: 'तौलना is “to weigh,” so तौल दीजिए is “please weigh it for me.” Put it on the scale where she can see the number.',
            },
            { do: 'Give the change', see: 'She hands you a सौ का नोट. 100 − 85 = 15, so you say, “यह लीजिए, पंद्रह रुपये वापस।” You count up: पचासी, नब्बे, सौ.' },
            {
              do: 'Meet a big note',
              ask: 'A customer offers a पाँच सौ का नोट for a ₹30 bill, and your box is almost out of small notes. What do you say?',
              replies: ['माफ़ कीजिए, छुट्टे नहीं हैं', 'बस, इतना ही।', 'कितने का है?'],
              right: 0,
              why: 'माफ़ कीजिए, छुट्टे नहीं हैं is “sorry, I have no change.” It is honest. The owner can break the note, or the customer can find a smaller one.',
            },
          ],
          record: 'In your own words: how do you count change back to a customer, and why that way?',
          after: 'Weighed, added, and the change counted up. That is how a stall stays honest.',
        },
      },
      { listen: { text: 'पाँच सौ का नोट', ask: 'What is the customer holding out?', replies: ['A 50-rupee note', 'A 500-rupee note', 'A 5,000-rupee note'], right: 1, why: 'पाँच सौ is five hundred. पचास would be fifty, and five thousand is पाँच हज़ार.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Do you have change?', accept: tr(['आपके पास छुट्टे हैं', 'आपके पास छुट्टे हैं?', 'आपके पास छुट्टे हैं क्या'], ['aapke', 'apke'], ['paas', 'pas'], ['chhutte', 'chutte', 'chhute', 'chute'], ['hain', 'hai', 'hein']), hint: 'aapke paas …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Here you are, thirty-five rupees back.', accept: tr(['यह लीजिए, पैंतीस रुपये वापस', 'ये लीजिए, पैंतीस रुपये वापस', 'यह लीजिए पैंतीस रुपये वापस'], ['yah', 'yeh', 'ye'], ['lijiye', 'lijie', 'leejiye', 'leejie'], ['paintees', 'paintis', 'pentis', 'paintiis'], RUPAYE, ['wapas', 'vapas', 'vaapas', 'waapas']), hint: 'yeh lijiye, … wapas' } },
      { speak: { text: 'माफ़ कीजिए, छुट्टे नहीं हैं', say: 'māf kījiye, chhuṭṭe nahīṅ haiṅ · maaf kee-ji-yeh, chhut-teh na-hee(n) hai(n)', means: 'Sorry, I have no change' } },
      {
        say: 'The result of your day is a tally for the owner, written while you still remember it. Keep it short, true and specific, like this one.',
        board: {
          title: 'The end-of-day tally',
          lines: [
            'Saturday: 9 kg potatoes, 6 kg onions, 4 dozen bananas',
            'Cash in the box: counted twice, matches the sheet',
            'Problem: out of small notes at 11:00',
            'Note: two customers asked for a 500 change',
            'Tomorrow: bring 20 ten-rupee notes',
          ],
        },
      },
      { note: { prompt: 'Write a short end-of-day message to the owner: what sold, what the box holds, and one problem you noticed.', example: 'Sold 9 kg potatoes and 4 dozen bananas. The box matches the sheet. We ran out of small notes at 11, so please bring more.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A price list reads item, price, measure: आलू तीस रुपये किलो. Half a kilo costs half; add the items and say कुल.',
      'Ask and answer about change with आपके पास छुट्टे हैं?, यह लीजिए, … रुपये वापस and माफ़ कीजिए, छुट्टे नहीं हैं.',
      'Count change up from the bill to the note: पैंसठ, सत्तर, अस्सी, सौ.',
      'One honest price for everyone, and a written tally for the owner at the end of the day.',
    ],
    words: [
      { term: 'आलू (ālū)', means: 'potato', say: 'aa-loo' },
      { term: 'प्याज़ (pyāz)', means: 'onion', say: 'pyaaz' },
      { term: 'टमाटर (ṭamāṭar)', means: 'tomato', say: 'ta-maa-tar' },
      { term: 'छुट्टे (chhuṭṭe)', means: 'small change', say: 'chhut-teh' },
      { term: 'वापस (vāpas)', means: 'back', say: 'vaa-pas' },
      { term: 'तौल दीजिए (taul dījiye)', means: 'please weigh it for me', say: 'taul dee-ji-yeh' },
      { term: 'सौ का नोट (sau kā noṭ)', means: 'a hundred-rupee note', say: 'sau kaa not' },
      { term: 'यह लीजिए (yah lījiye)', means: 'here you are', say: 'yuh lee-ji-yeh' },
      { term: 'रसीद (rasīd)', means: 'receipt', say: 'ra-seed' },
      { term: 'मालिक (mālik)', means: 'owner', say: 'maa-lik' },
    ],
    homework: {
      deed: 'Play shop: price list, three customers, change, and a written tally',
      how: '1. On paper write a price list of eight things in Hindi, each with a price and a measure, like आलू तीस रुपये किलो. 2. Invent three customers, each buying two or three things in different amounts. 3. For each, write the total in Hindi words and the change from a note you choose. 4. Say each exchange aloud, both parts, and record one. 5. End with a three-line tally in English. Keep the sheet and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hind103-11',
    title: 'Messages and calls: placing and confirming an order',
    minutes: 13,
    goals: [
      'Write an order message with what, how much and when',
      'Answer a call with जी, कहिए and confirm the order back',
      'Keep a customer’s details private',
    ],
    steps: [
      {
        say: 'Many small shops take orders on WhatsApp or by phone, and many customers write Hindi in Roman letters. Both are normal. Today you handle both.',
        board: {
          title: 'HIND 103 · Messages and calls',
          lines: [
            'नमस्ते जी, मुझे आधा किलो जलेबी चाहिए।',
            'mujhe aadha kilo jalebi chahiye',
            'आज शाम को दीजिए। कुल कितना हुआ?',
            'ऑर्डर पक्का है। धन्यवाद!',
            'greet · order · when · confirm',
          ],
        },
      },
      { say: 'Whichever script you use, an order message has four parts: a greeting, what you want, when you want it, and a thank-you. Keep that order.' },
      {
        say: 'The “when” is the new part. आज is today. कल means tomorrow, and also yesterday, but beside a request it means tomorrow. Then the time of day.',
        board: {
          title: 'When',
          lines: [
            'आज = today · कल = tomorrow (or yesterday)',
            'सुबह morning · दोपहर afternoon · शाम evening',
            'आज शाम को दीजिए।   This evening, please.',
            'कल सुबह दीजिए।   Tomorrow morning, please.',
          ],
        },
      },
      { phrase: { text: 'आज शाम को दीजिए', say: 'āj shām ko dījiye · aaj shaam ko dee-ji-yeh', means: 'Please give it this evening' } },
      { phrase: { text: 'कल सुबह दीजिए', say: 'kal subah dījiye · kul su-bah dee-ji-yeh', means: 'Please give it tomorrow morning' } },
      { speak: { text: 'मुझे आधा किलो जलेबी चाहिए', say: 'mujhe ādhā kilo jalebī chāhiye · mu-jheh aa-dhaa ki-lo ja-leh-bee chaa-hi-yeh', means: 'I need half a kilo of jalebi' } },
      {
        check: {
          ask: 'A customer writes “कल सुबह दीजिए.” When does she want the order?',
          replies: ['This evening', 'Yesterday afternoon', 'Tomorrow morning'],
          right: 2,
          why: 'कल beside a request means tomorrow, and सुबह is morning. आज शाम would be this evening.',
        },
      },
      { say: 'Roman-letter Hindi has no fixed spelling. “chahiye,” “chaahiye” and “chahie” are one word. Read it by sound, and if you are unsure, ask: फिर से लिखिए.' },
      {
        say: 'To type Devanagari, add the Hindi keyboard in your phone’s settings. The Roman-letter kind turns “chai” into चाय as you type. Menus differ by phone.',
        board: {
          title: 'Typing Hindi on a phone',
          lines: [
            'Settings → Keyboard → add Hindi',
            'pick the Roman-letter (transliteration) kind',
            'type chai → चाय · kitna → कितना',
            'tap the word on the suggestion bar',
          ],
        },
      },
      { say: 'जी is your friend in messages. It means yes and adds respect: “जी, ठीक है.” “हाँ जी.” Use it once or twice in a message and it reads warmly.' },
      { phrase: { text: 'हैलो, जी कहिए', say: 'hailo, jī kahiye · hai-lo, jee ka-hi-yeh', means: 'Hello, how can I help? (answering a call)' } },
      { say: 'On the phone nobody sees your face, so fixed phrases matter more. जी, कहिए is how a shop answers. If you cannot follow, say ज़रा धीरे बोलिए.' },
      { speak: { text: 'ज़रा धीरे बोलिए', say: 'zarā dhīre boliye · za-raa dhee-reh bo-li-yeh', means: 'Please speak a little slowly' } },
      {
        say: 'Now the shop’s job: confirm. Repeat four things: what, how much, when, and the price. Then ask ठीक है? and wait for जी.',
        board: {
          title: 'The confirmation',
          lines: [
            'आधा किलो जलेबी   (what, how much)',
            'आज शाम   (when)',
            'कुल एक सौ साठ रुपये   (price)',
            'ठीक है? — जी, ठीक है।',
            'ऑर्डर पक्का है।   The order is confirmed.',
          ],
        },
      },
      { phrase: { text: 'ऑर्डर पक्का है', say: 'ordar pakkā hai · or-dar pak-kaa hai', means: 'The order is confirmed' } },
      {
        check: {
          ask: 'Which confirmation repeats the what, the when and the price?',
          replies: ['धन्यवाद, नमस्ते', 'आधा किलो जलेबी, आज शाम, कुल 160 रुपये — ठीक है?', 'आप कितने का है?'],
          right: 1,
          why: 'It names the item and amount, the time and the total, then asks ठीक है? The others only thank or ask a broken question.',
        },
      },
      { say: 'An order sheet holds names, numbers and addresses. Keep it private: never post a customer’s details in a group chat or share a photo of the sheet.' },
      {
        check: {
          ask: 'A friend asks you for a customer’s phone number from your order sheet. What do you do?',
          replies: ['Keep it private and do not share it', 'Send it, since they are a friend', 'Post it in the shop’s group chat'],
          right: 0,
          why: 'A customer gave the number for their order only. Sharing it without their say-so breaks their trust, and it is not yours to give.',
        },
      },
      {
        lab: {
          title: 'Answering an order message',
          at: 1,
          intro: 'Come to the writing slates. A message has arrived at the shop, and you are the one who answers it. Meenu will read it out.',
          steps: [
            { do: 'Read the message', see: 'It says, “नमस्ते जी, मुझे एक किलो लड्डू चाहिए, कल सुबह।” Greeting, एक किलो लड्डू, कल सुबह. Three parts, easy to repeat.' },
            {
              do: 'Choose the reply',
              ask: 'Which reply confirms the order?',
              replies: ['एक किलो लड्डू, कल सुबह — ठीक है?', 'आधा किलो लड्डू, आज शाम', 'कुल कितना हुआ?'],
              right: 0,
              why: 'It repeats the item, the amount and the day, and asks ठीक है? The second changes the order, and the third asks for a total you have not given.',
            },
            {
              do: 'Give the total',
              ask: 'The customer asks कुल कितना हुआ? The total is 200. Which reply is right?',
              replies: ['कुल दो रुपये सौ।', 'कुल दो सौ चाहिए।', 'कुल दो सौ रुपये।'],
              right: 2,
              why: 'The number comes first and then the unit: दो सौ रुपये. The first scrambles it, and the second says “I need 200.”',
            },
            { do: 'Close the message', see: 'You finish, “ऑर्डर पक्का है। धन्यवाद जी!” Then you add the order to your sheet: name, item, amount, day, price. The price is the part that gets forgotten.' },
          ],
          record: 'In your own words: write your reply to the customer, with all four parts.',
          after: 'A clean message, and a clean sheet. That is a small shop run well.',
        },
      },
      { say: 'If a message is unclear, ask before you pack anything. “कितने किलो?” takes ten seconds; a wrong box of sweets takes a day to put right.' },
      { say: 'Keep each message to one order. One order per message makes a mistake easy to see, and long messages hide them.' },
      { say: 'End with धन्यवाद, which is enough. For a regular customer add नमस्ते जी, and the shop feels like a place that knows them.' },
      { listen: { text: 'आज शाम को आइए', ask: 'What is she asking you to do?', replies: ['Call tomorrow morning', 'Come tomorrow morning', 'Come this evening'], right: 2, why: 'आज शाम को is “this evening,” and आइए is “please come.” She wants you at her shop tonight.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I need half a kilo of jalebi.', accept: tr(['मुझे आधा किलो जलेबी चाहिए', 'मुझे आधा किलो जलेबी चाहिये'], MUJHE, AADHA, KILO, ['jalebi', 'jalebee', 'jilebi', 'jalebi'], CHAHIYE), hint: 'mujhe aadha … chahiye' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please give it tomorrow morning.', accept: tr(['कल सुबह दीजिए', 'कल सुबह दीजिये', 'कल सुबह दे दीजिए'], 'kal', ['subah', 'subha', 'subeh', 'suba'], DIJIYE), hint: 'kal … dijiye' } },
      { speak: { text: 'ऑर्डर पक्का है, धन्यवाद', say: 'ordar pakkā hai, dhanyavād · or-dar pak-kaa hai, dhun-yuh-vaad', means: 'The order is confirmed, thank you' } },
      { note: { prompt: 'Write a customer’s order message and your confirmation reply, both in Hindi (Roman letters are fine).', example: 'नमस्ते जी, मुझे आधा किलो जलेबी चाहिए, आज शाम। — आधा किलो जलेबी, आज शाम, कुल 160 रुपये — ठीक है?' } },
      { pause: PAUSE },
    ],
    recap: [
      'An order message has four parts in order: greeting, what and how much, when, thank-you. आज शाम, कल सुबह and so on give the time.',
      'Roman-letter spelling varies; read by sound. A Hindi keyboard turns Roman letters into Devanagari as you type.',
      'Confirm by repeating the what, the how much, the when and the price, then ठीक है? and wait for जी.',
      'An order sheet is private: never share a customer’s name, number or address without their say-so.',
    ],
    words: [
      { term: 'जलेबी (jalebī)', means: 'jalebi (a sweet)', say: 'ja-leh-bee' },
      { term: 'लड्डू (laḍḍū)', means: 'laddu (a sweet)', say: 'lad-doo' },
      { term: 'आज (āj)', means: 'today', say: 'aaj' },
      { term: 'कल (kal)', means: 'tomorrow; yesterday', say: 'kul' },
      { term: 'सुबह (subah)', means: 'morning', say: 'su-bah' },
      { term: 'दोपहर (dopahar)', means: 'afternoon', say: 'do-pa-har' },
      { term: 'शाम (shām)', means: 'evening', say: 'shaam' },
      { term: 'पक्का (pakkā)', means: 'confirmed; sure', say: 'pak-kaa' },
      { term: 'हैलो (hailo)', means: 'hello (on the phone)', say: 'hai-lo' },
      { term: 'ऑर्डर (ordar)', means: 'order', say: 'or-dar' },
      { term: 'जी, कहिए (jī, kahiye)', means: 'yes, how can I help?', say: 'jee, ka-hi-yeh' },
    ],
    homework: {
      deed: 'Write three order messages and a phone script, and send one to yourself',
      how: '1. Write three order messages in Hindi, each with a greeting, an item and amount, a day and time, and a thank-you. 2. Type one on your phone with a Hindi keyboard (turn it on in settings). 3. Send that message to yourself or to a friend who agrees to it. 4. Write a short phone script: the shop’s answer, the order, the read-back and the total. 5. Read the script aloud once, both parts. Keep the messages and the script.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hind103-12',
    title: 'The help desk: welcoming a Hindi speaker',
    minutes: 13,
    goals: [
      'Welcome a guest, ask their name and the size of their party',
      'Say honestly how much Hindi you speak and ask for slower speech',
      'Know when to call a professional interpreter, and hand off in writing',
    ],
    steps: [
      {
        say: 'Picture a volunteer shift at a help desk, at a community event or a library. A Hindi-speaking family walks up, and you are the first face they see.',
        board: {
          title: 'HIND 103 · The help desk',
          lines: [
            'नमस्ते! आइए, बैठिए।',
            'आपका नाम क्या है?',
            'कृपया नाम लिखिए।',
            'मैं थोड़ी हिंदी बोलता हूँ।',
            'ज़रा रुकिए।',
          ],
        },
      },
      { say: 'Your job is not to know everything. It is to welcome, learn what the guest needs, and pass them to the right person. Hindi helps with the first two.' },
      { say: 'Welcome first: नमस्ते, then आइए, बैठिए, with a hand toward the chair. After unit two you can say these without thinking.' },
      { phrase: { text: 'नमस्ते! आइए, बैठिए', say: 'namaste! āiye, baiṭhiye · na-mas-teh! aa-i-yeh, bai-thi-yeh', means: 'Hello! Please come in, please sit' } },
      {
        say: 'Then the name. आपका नाम क्या है? uses आपका, “your,” the polite twin of मेरा. The guest answers मेरा नाम … है. Then count the party.',
        board: {
          title: 'Name and party',
          lines: [
            'आपका नाम क्या है?   What is your name?',
            'मेरा नाम मीना है।   My name is Meena.',
            'आपका = your (polite) · मेरा = my',
            'कितने लोग हैं?   How many people are there?',
            'चार लोग हैं।   Four people.',
          ],
        },
      },
      { phrase: { text: 'आपका नाम क्या है?', say: 'āpkā nām kyā hai? · aap-kaa naam kyaa hai', means: 'What is your name?' } },
      { phrase: { text: 'कितने लोग हैं?', say: 'kitne log haiṅ? · kit-neh log hai(n)', means: 'How many people are there?' } },
      { speak: { text: 'आपका नाम क्या है?', say: 'āpkā nām kyā hai? · aap-kaa naam kyaa hai', means: 'What is your name?' } },
      {
        check: {
          ask: 'You want to ask a guest for her name. Which question is right?',
          replies: ['मेरा नाम क्या है?', 'आपका नाम क्या है?', 'आपको नाम क्या चाहिए?'],
          right: 1,
          why: 'आपका is “your,” so आपका नाम क्या है? is “what is your name?” The first asks about your own name, and the last asks what name she needs.',
        },
      },
      { say: 'Then the sign-in sheet. कृपया नाम लिखिए, “please write your name,” and you point to the line. Pointing helps more than any word.' },
      { phrase: { text: 'कृपया नाम लिखिए', say: 'kṛpayā nām likhiye · kri-pa-yaa naam li-khi-yeh', means: 'Please write your name' } },
      {
        say: 'Be honest about your Hindi. मैं थोड़ी हिंदी बोलता हूँ is “I speak a little Hindi,” and a woman says बोलती हूँ. Then ask for slower speech.',
        board: {
          title: 'Honest about your Hindi',
          lines: [
            'मैं थोड़ी हिंदी बोलता हूँ।   (a man)',
            'मैं थोड़ी हिंदी बोलती हूँ।   (a woman)',
            'ज़रा धीरे बोलिए।   Please speak slowly.',
            'फिर से कहिए।   Please say it again.',
          ],
        },
      },
      { speak: { text: 'मैं थोड़ी हिंदी बोलता हूँ', say: 'maiṅ thoṛī hindī boltā hūṅ · maiṅ tho-ree hin-dee bol-taa hoo(n)', means: 'I speak a little Hindi (a woman says बोलती)' } },
      { speak: { text: 'ज़रा धीरे बोलिए', say: 'zarā dhīre boliye · za-raa dhee-reh bo-li-yeh', means: 'Please speak a little slowly' } },
      { say: 'Honesty about your level is a kindness. A guest who knows you speak a little will slow down and use easy words, and trust you more than a bluffer.' },
      {
        check: {
          ask: 'A guest tries to describe a medical problem, and you understand only part of it. What is the right move?',
          replies: ['Guess what she means and advise her', 'Say ज़रा रुकिए and bring a staff member or an interpreter', 'Tell her to come back tomorrow'],
          right: 1,
          why: 'Medical, legal, immigration and police matters need a trained interpreter, because a guess can hurt someone. Many offices and hospitals can arrange one; ask the staff.',
        },
      },
      { say: 'That is a firm rule: in serious matters a professional interpreter does the interpreting, never a volunteer with a few phrases.' },
      { say: 'Hospitality comes next, and Hindi has a lovely routine: पानी पीजिए, “please have some water.” If the guest says no thank you, accept it and smile.' },
      { phrase: { text: 'पानी पीजिए', say: 'pānī pījiye · paa-nee pee-ji-yeh', means: 'Please have some water' } },
      { say: 'Then the sheet itself: the names on it are for staff only. Turn the clipboard face down when you step away, and never photograph it.' },
      {
        say: 'The result of your shift is a handoff in English to the staff member: facts only, no guesses about people. Here is what a good one holds.',
        board: {
          title: 'The handoff note',
          lines: [
            'Guest: Meena, party of four',
            'Language: Hindi; follows slow English',
            'Need: library card, asked at the desk',
            'Mentioned a doctor: needs an interpreter',
            'Waiting at the desk, offered water',
          ],
        },
      },
      {
        lab: {
          title: 'A shift at the help desk',
          at: 0,
          intro: 'Come to the demonstration table. I will be the guest. Welcome her, learn what she needs, and pass her on properly.',
          steps: [
            {
              do: 'Welcome the family',
              ask: 'A family arrives. What do you say first?',
              replies: ['कृपया नाम मत लिखिए।', 'नमस्ते! आइए, बैठिए।', 'बस, इतना ही।'],
              right: 1,
              why: 'नमस्ते and आइए, बैठिए welcome a guest. The first says “please don’t write your name,” and the last ends an order.',
            },
            {
              do: 'Ask her name',
              ask: 'Which question asks the mother’s name?',
              replies: ['आपका नाम क्या है?', 'आपका नाम कितना है?', 'मुझे नाम चाहिए?'],
              right: 0,
              why: 'आपका नाम क्या है? is “what is your name?” कितना asks how much, which does not fit a name.',
            },
            { do: 'Count the party', see: 'She answers, “चार लोग हैं।” Four people. You write on the sheet: party of 4.' },
            {
              do: 'Say what you speak',
              ask: 'She speaks fast. What do you say?',
              replies: ['कृपया नाम लिखिए', 'पानी पीजिए', 'ज़रा धीरे बोलिए, मैं थोड़ी हिंदी बोलता हूँ'],
              right: 2,
              why: 'You ask for slower speech and you are honest about your level. A woman says बोलती हूँ.',
            },
            { do: 'She mentions a doctor', see: 'She says something about a डॉक्टर, and you catch only that word. You say ज़रा रुकिए and go to find the staff member. You do not try to work out more.' },
            {
              do: 'Write the handoff',
              ask: 'Which note belongs in the handoff?',
              replies: ['She looked ill, probably her stomach', 'Meena, party of four. Mentioned a doctor; needs interpreter.', 'No notes needed, they seem fine'],
              right: 1,
              why: 'Facts only, and the interpreter flagged. Guessing at someone’s health, or leaving it out, would not help anyone.',
            },
          ],
          record: 'In your own words: write the handoff note you would leave for the staff member.',
          after: 'Welcome, name, honesty, a careful handoff. That is a good help-desk volunteer, in any language.',
        },
      },
      { say: 'End the visit well: धन्यवाद, फिर आइए, “thank you, please come again.” A good goodbye is the last thing a guest remembers.' },
      { listen: { text: 'चार लोग हैं', ask: 'How many people are there?', replies: ['Two', 'Three', 'Four'], right: 2, why: 'चार is four, so चार लोग हैं is “there are four people.” तीन would be three.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): What is your name?', accept: tr(['आपका नाम क्या है', 'आपका नाम क्या है?', 'आपका नाम क्या हैं'], ['aapka', 'apka'], ['naam', 'nam'], ['kya', 'kyaa'], HAI), hint: 'aapka naam …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please write your name.', accept: tr(['कृपया नाम लिखिए', 'कृपया नाम लिखिये', 'कृपया अपना नाम लिखिए', 'नाम लिखिए'], [...['kripya', 'kripaya', 'kirpya', 'kripa'], ''], ['naam', 'nam'], ['likhiye', 'likhie', 'likhiyeh', 'likhiyae']), hint: 'kripya … likhiye' } },
      { speak: { text: 'धन्यवाद, फिर आइए', say: 'dhanyavād, phir āiye · dhun-yuh-vaad, phir aa-i-yeh', means: 'Thank you, please come again' } },
      { explain: { ask: 'Explain in your own words why a volunteer should not interpret in a medical conversation.', look: ['interpreter', 'trained', 'mistake', 'safe', 'guess'], model: 'A volunteer who knows a few phrases can misunderstand something important, and a wrong guess about someone’s health can hurt them. A trained interpreter is accurate and neutral, so in medical, legal or police matters I ask the staff to arrange one.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Welcome with नमस्ते and आइए, बैठिए. Ask आपका नाम क्या है? and कितने लोग हैं?, and point to the sheet with कृपया नाम लिखिए.',
      'Be honest: मैं थोड़ी हिंदी बोलता / बोलती हूँ, then ज़रा धीरे बोलिए. Guests trust honesty more than bluffing.',
      'For medical, legal, immigration and police matters, say ज़रा रुकिए and bring a trained interpreter or staff member.',
      'Hand off in writing with facts only, keep the sign-in sheet private, and end with धन्यवाद, फिर आइए.',
    ],
    words: [
      { term: 'आपका (āpkā)', means: 'your (polite)', say: 'aap-kaa' },
      { term: 'नाम (nām)', means: 'name', say: 'naam' },
      { term: 'लोग (log)', means: 'people', say: 'log' },
      { term: 'लिखिए (likhiye)', means: 'please write', say: 'li-khi-yeh' },
      { term: 'कृपया (kṛpayā)', means: 'please (formal)', say: 'kri-pa-yaa' },
      { term: 'हिंदी (hindī)', means: 'Hindi', say: 'hin-dee' },
      { term: 'थोड़ी (thoṛī)', means: 'a little (with a feminine word)', say: 'tho-ree' },
      { term: 'बोलता / बोलती (boltā / boltī)', means: 'speaks (a man / a woman)', say: 'bol-taa / bol-tee' },
      { term: 'धीरे (dhīre)', means: 'slowly', say: 'dhee-reh' },
      { term: 'पीजिए (pījiye)', means: 'please drink; have some', say: 'pee-ji-yeh' },
      { term: 'फिर आइए (phir āiye)', means: 'please come again', say: 'phir aa-i-yeh' },
    ],
    homework: {
      deed: 'Make a Hindi welcome card and a handoff note; find local interpreters',
      how: '1. On one page, write six lines a help-desk volunteer could say: the welcome, the name question, the party question, the sign-in line, your honest line and the goodbye. Add the English under each. 2. Write a blank handoff note with the five lines from the board. 3. Look up whether your library, hospital or city office offers interpreter or language services, and write down what you find and how to ask. 4. Say the six lines aloud twice. 5. If you know a Hindi speaker, ask them to read the card for mistakes. Keep the card and the note.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hind103-13',
    title: 'Project, step 1: plan your Hindi market pack',
    minutes: 13,
    goals: [
      'Choose a scene and write a can-do goal that a friend could test',
      'Pick the fifteen phrases the scene needs',
      'Plan the scene’s prices and the four sittings of the project',
    ],
    steps: [
      {
        say: 'For four lessons you build one thing you can keep: a market pack. A phrase sheet, a twelve-line script, and a recording of you saying it.',
        board: {
          title: 'HIND 103 · Your Hindi market pack',
          lines: [
            '1 plan · 2 write and say · 3 check · 4 show',
            'a phrase sheet + a script + a recording',
            'one scene: you buy three things',
            'yours to keep: proof of what you can do',
          ],
        },
      },
      { say: 'It is made in your voice, from units one and two and the job. Nobody else’s pack will look like it, and every part is homework you really do.' },
      {
        say: 'First choose a scene. Pick the place you would most like to use Hindi in. Any of these four works, and the choice is yours.',
        board: {
          title: 'Choose your scene',
          lines: [
            '1. a market stall (bargain for a gift)',
            '2. a chai and snack stall (a food order)',
            '3. a vegetable stall (weights and change)',
            '4. a sweet shop, by message (an order)',
            'any one is fine: pick the one you would use',
          ],
        },
      },
      { say: 'Whichever you pick, a scene has beats. You greet, ask, say what you want and how much, hear the price, react, counter, settle, and thank. Eight beats.' },
      {
        say: 'Each beat is one or two lines. Here are the eight with the phrase you already own for each. Your script will fill them with your own things.',
        board: {
          title: 'The eight beats',
          lines: [
            '1 greet: नमस्ते · 2 ask: कितने का है?',
            '3 want: मुझे … चाहिए · 4 hear: … रुपये',
            '5 react: बहुत महँगा है',
            '6 counter: … रुपये में दीजिए',
            '7 settle: ठीक है, यह दीजिए · 8 thank: धन्यवाद',
          ],
        },
      },
      { phrase: { text: 'नमस्ते! यह कितने का है?', say: 'namaste! yah kitne kā hai? · na-mas-teh! yuh kit-neh kaa hai', means: 'Hello! How much is this?' } },
      { phrase: { text: 'मुझे आधा किलो आम चाहिए', say: 'mujhe ādhā kilo ām chāhiye · mu-jheh aa-dhaa ki-lo aam chaa-hi-yeh', means: 'I need half a kilo of mangoes' } },
      { say: 'Next, a goal. A can-do goal says what you will be able to do, in a sentence anyone can test: “I can buy three things and bargain once, in Hindi.”' },
      {
        say: 'A weak goal is a wish. A strong goal is something a friend could check in two minutes, with a stopwatch and a smile.',
        board: {
          title: 'Can-do goals',
          lines: [
            'Weak: “learn Hindi shopping”',
            'Strong: “buy three things, ask each price”',
            'Strong: “bargain once and reach a price”',
            'Test it: can a friend check it in two minutes?',
          ],
        },
      },
      {
        check: {
          ask: 'Which is a good can-do goal for your pack?',
          replies: ['I will study Hindi shopping', 'I will buy three things in Hindi, ask each price, and bargain once', 'I will become fluent'],
          right: 1,
          why: 'It says what you will do, how many times, and in what language, so a friend can check it. The others are wishes with no test.',
        },
      },
      { say: 'Choose your phrases by use, not by liking. For each one, ask: will I say this, or hear it, in my scene? If neither, leave it out. Fifteen is plenty.' },
      { say: 'A good fifteen: about six you will say, five you will hear, and four to survive. Say: want, polite requests, counter. Hear: prices, कितने?, और कुछ?.' },
      { speak: { text: 'यह बहुत महँगा है, थोड़ा कम कीजिए', say: 'yah bahut mahaṅgā hai, thoṛā kam kījiye · yuh ba-hoot ma-hn-gaa hai, tho-raa kum kee-ji-yeh', means: 'This is very expensive, please lower it a little' } },
      { phrase: { text: 'ठीक है, यह दीजिए', say: 'ṭhīk hai, yah dījiye · theek hai, yuh dee-ji-yeh', means: 'OK, give me this one' } },
      { phrase: { text: 'ज़रा धीरे बोलिए', say: 'zarā dhīre boliye · za-raa dhee-reh bo-li-yeh', means: 'Please speak a little slowly' } },
      { speak: { text: 'आधा किलो आम दीजिए', say: 'ādhā kilo ām dījiye · aa-dhaa ki-lo aam dee-ji-yeh', means: 'Please give me half a kilo of mangoes' } },
      {
        check: {
          ask: 'Your scene is a vegetable stall. Which of these is a survival phrase, the kind you keep for when you are lost?',
          replies: ['आलू तीस रुपये किलो हैं', 'आधा किलो प्याज़ दीजिए', 'कुल पैंसठ रुपये', 'फिर से कहिए'],
          right: 3,
          why: 'फिर से कहिए, “please say it again,” rescues a conversation whatever the scene. The other three are prices and orders for this particular stall.',
        },
      },
      { say: 'The four survivors, then: ज़रा धीरे बोलिए, फिर से कहिए, माफ़ कीजिए, and कोई बात नहीं. They go in every pack, whatever the scene.' },
      {
        solve: {
          title: 'Plan the prices',
          prompt: 'Your script buys आधा किलो आम (80 a kilo), एक दर्जन केले (60 a dozen) and दो किलो आलू (30 a kilo). What total should the seller say, कुल?',
          answer: 160,
          unit: 'rupees',
          hints: ['Mangoes: half of 80. Bananas: 60. Potatoes: 2 × 30.', '40 + 60 + 60.', 'That makes 160.'],
          solution: 'Mangoes ½ × 80 = 40. Bananas 60. Potatoes 2 × 30 = 60. Total 40 + 60 + 60 = 160 rupees, एक सौ साठ रुपये.',
          after: 'एक सौ साठ रुपये. Plan the sums first, and the seller’s lines will be honest.',
        },
      },
      { say: 'In the script you play yourself. The seller’s lines can be simple: a price, a short answer, a nod. The hard work is yours, and that is the point.' },
      { say: 'Last, the plan: four sittings, one per lesson: plan, write, check, show. Each is 20 to 40 minutes at home, with paper, a pen and a phone.' },
      {
        lab: {
          title: 'Sorting phrases into beats',
          at: 1,
          intro: 'Come to the writing slates. Meenu has chalked phrases on cards. Your job is to say which beat of a scene each one belongs to.',
          steps: [
            {
              do: 'Pick up the first card',
              ask: '“आधा किलो आम दीजिए” belongs to which beat?',
              replies: ['greet', 'want', 'thank'],
              right: 1,
              why: 'Saying what and how much you want is the “want” beat. A greeting is नमस्ते, and a thank-you is धन्यवाद.',
            },
            {
              do: 'Pick up the second card',
              ask: '“यह बहुत महँगा है” belongs to which beat?',
              replies: ['react', 'settle', 'greet'],
              right: 0,
              why: 'Saying the price is too much is the “react” beat. “Settle” is ठीक है, यह दीजिए.',
            },
            {
              do: 'Pick up the third card',
              ask: '“कोई बात नहीं, धन्यवाद” belongs to which beat?',
              replies: ['want', 'ask', 'thank'],
              right: 2,
              why: 'It closes the scene kindly, so it is the thank-you beat. It also works as a polite goodbye when you do not buy.',
            },
            { do: 'Look for a missing beat', see: 'Meenu points: “Where is the counter-offer?” A script with no “दो सौ रुपये में दीजिए” has skipped the heart of a bargain. All eight beats must be there.' },
          ],
          record: 'In your own words: write the eight beats of your scene in order, one short line each.',
          after: 'Sorted. If you can name the beat, you can write the line that fits it.',
        },
      },
      { listen: { text: 'यह कितने का है?', ask: 'What is being asked?', replies: ['What is this called?', 'How much is this?', 'Where is this?'], right: 1, why: 'कितने का है is “how much is it?” It is the second beat of nearly every scene.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I need half a kilo of mangoes.', accept: tr(['मुझे आधा किलो आम चाहिए', 'मुझे आधा किलो आम चाहिये'], MUJHE, AADHA, KILO, ['aam', 'am', 'aaam'], CHAHIYE), hint: 'mujhe aadha … chahiye' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): This is very expensive, please lower it a little.', accept: tr(['यह बहुत महँगा है, थोड़ा कम कीजिए', 'यह बहुत महँगा है थोड़ा कम कीजिए', 'ये बहुत महँगा है, थोड़ा कम कीजिए', 'यह बहुत महंगा है, थोड़ा कम कीजिए'], ['yah', 'yeh', 'ye'], 'bahut', ['mahanga', 'mehnga', 'mahnga', 'mehenga', 'mahenga'], HAI, THODA, 'kam', KIJIYE), hint: 'yeh bahut … hai, thoda …' } },
      { speak: { text: 'फिर से कहिए, धन्यवाद', say: 'phir se kahiye, dhanyavād · phir seh ka-hi-yeh, dhun-yuh-vaad', means: 'Please say it again, thank you' } },
      { note: { prompt: 'Write your can-do goal in one sentence, and name the scene you chose.', example: 'I can buy three things at a vegetable stall, ask each price, and bargain once, all in Hindi.' } },
      { pause: PAUSE },
    ],
    recap: [
      'The project is a market pack: a one-page phrase sheet, a twelve-line script and a recording of you saying it, built over four lessons.',
      'A scene has eight beats: greet, ask, want, hear the price, react, counter, settle, thank. Each beat is one or two lines.',
      'A can-do goal says what you will do, how many times and in what language, so a friend can test it.',
      'Fifteen phrases: about six to say, five to hear, four to survive. Plan the prices first so the seller’s total is true.',
    ],
    words: [
      { term: 'योजना (yojanā)', means: 'plan', say: 'yo-ja-naa' },
      { term: 'लक्ष्य (lakshya)', means: 'goal; aim', say: 'luk-shyuh' },
      { term: 'अभ्यास (abhyās)', means: 'practice', say: 'ab-hyaas' },
      { term: 'तैयार (taiyār)', means: 'ready', say: 'tai-yaar' },
      { term: 'शुरू (shurū)', means: 'start; beginning', say: 'shu-roo' },
      { term: 'दोबारा (dobārā)', means: 'again; once more', say: 'do-baa-raa' },
      { term: 'सही (sahī)', means: 'right; correct', say: 'sa-hee' },
      { term: 'दाम (dām)', means: 'price', say: 'daam' },
    ],
    homework: {
      deed: 'Plan your Hindi market pack: scene, goal, fifteen phrases, prices',
      how: '1. Choose your scene from the four on the board. 2. Write your can-do goal in one sentence. 3. On one page list fifteen phrases from this class, with the meaning beside each: six to say, five to hear, four to survive. 4. Choose three things to buy, give each a price and a measure, and add them up on paper. 5. Put four sittings in your calendar, one for each lesson of the project. Keep the plan page: it is the first part of your pack.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hind103-14',
    title: 'Project, step 2: write the script and say it aloud',
    minutes: 13,
    goals: [
      'Write a twelve-line scene using your fifteen phrases',
      'Check every line for form, number and order before you say it',
      'Record a first take and note where you stumbled',
    ],
    steps: [
      {
        say: 'Today you write the scene. Twelve lines, you and the seller in turn, following the eight beats from your plan. Plain and short beats clever.',
        board: {
          title: 'HIND 103 · Write it, say it',
          lines: [
            '12 lines · you and the seller in turn',
            'every line made from your fifteen phrases',
            'check: ending · number · order',
            'then say it aloud, then record it',
            'the first take is for finding mistakes',
          ],
        },
      },
      { say: 'Write the Hindi in Devanagari with the romanization under it, smaller. You read the Devanagari when you perform; the romanization is your safety net.' },
      {
        say: 'Here is the shape of an opening, from a different scene than yours. Notice how short each line is, and how each one is one beat.',
        board: {
          title: 'A sample opening',
          lines: [
            'Y: नमस्ते जी! आम कितने रुपये किलो हैं?',
            'S: अस्सी रुपये किलो।',
            'Y: मुझे आधा किलो आम चाहिए।',
            'S: और कुछ?',
            'Y: एक दर्जन केले दीजिए।',
          ],
        },
      },
      { phrase: { text: 'आम कितने रुपये किलो हैं?', say: 'ām kitne rupaye kilo haiṅ? · aam kit-neh roo-pa-yeh ki-lo hai(n)', means: 'How many rupees a kilo are the mangoes?' } },
      { phrase: { text: 'मुझे आधा किलो आम चाहिए', say: 'mujhe ādhā kilo ām chāhiye · mu-jheh aa-dhaa ki-lo aam chaa-hi-yeh', means: 'I need half a kilo of mangoes' } },
      { phrase: { text: 'कुल कितना हुआ?', say: 'kul kitnā huā? · kul kit-naa hoo-aa', means: 'How much does it come to in all?' } },
      { phrase: { text: 'ठीक है, यह दीजिए', say: 'ṭhīk hai, yah dījiye · theek hai, yuh dee-ji-yeh', means: 'OK, give me this one' } },
      { say: 'Use your own scene’s words, not these. The sample shows the shape: ask a price, say what and how much, answer और कुछ?, then ask for the total.' },
      { say: 'Do the arithmetic before you write the seller’s lines. A script that is wrong about money teaches you the wrong thing, so check every total.' },
      {
        check: {
          ask: 'Which line of a script says what you want, with the right pattern?',
          replies: ['मैं आधा किलो आम चाहिए', 'मुझे आधा किलो आम है', 'मुझे आधा किलो आम चाहिए', 'मेरा आधा किलो आम चाहिए'],
          right: 2,
          why: 'मुझे plus the thing plus चाहिए is the frame. मैं and मेरा are the wrong forms, and है is only “is.”',
        },
      },
      {
        say: 'Before you say a line, run five checks on it. It takes a few seconds a line, and it catches nearly every mistake you will make in this class.',
        board: {
          title: 'Check each line',
          lines: [
            '1 मुझे (not मैं) before चाहिए',
            '2 -इए: दीजिए, कीजिए, लीजिए, पीजिए',
            '3 कितना / कितने / कितनी match the thing',
            '4 का / की / के match the thing',
            '5 numbers: say each back as digits',
          ],
        },
      },
      {
        check: {
          ask: 'You wrote “यह कितनी का है?” for a bag, and a bag is masculine. What is the fix?',
          replies: ['यह कितने का है?', 'यह कितनी की है?', 'यह कितना की है?'],
          right: 0,
          why: 'कितने never changes with the thing; का / की / के does. A bag is masculine, so का. “कितनी का” mixes the two kinds.',
        },
      },
      { say: 'If you are stuck for a word, look it up in this class’s glossary or a dictionary, then write it on your sheet with its sound. Never leave a blank.' },
      { say: 'Read the whole script once with a timer. Two minutes is about right for twelve short lines. Much longer means the lines are too long.' },
      { say: 'Keep each line short. If you cannot say it in one breath, split it into two lines. Short lines are easier to say, and easier to check.' },
      { say: 'Now say it aloud before you record anything. Read each line twice, slowly. Where your mouth stumbles, mark the word: that is the word to drill.' },
      { say: 'Drill with the end first. Say the last two words, then the last four, then the whole line. The end is where people give up, so say it most.' },
      {
        say: 'Then record. A quiet room, the phone a hand from your mouth, and one take of the whole scene. Do not stop for mistakes; it is only a first take.',
        board: {
          title: 'Recording checklist',
          lines: [
            'a quiet room, the phone a hand from your mouth',
            'one take, no stopping for mistakes',
            'name the file: hindi-pack-take1',
            'write down three places you stumbled',
            'keep the script and the file together',
          ],
        },
      },
      { speak: { text: 'मुझे आधा किलो आम चाहिए', say: 'mujhe ādhā kilo ām chāhiye · mu-jheh aa-dhaa ki-lo aam chaa-hi-yeh', means: 'I need half a kilo of mangoes' } },
      { speak: { text: 'दो सौ रुपये में दीजिए', say: 'do sau rupaye meṅ dījiye · do sau roo-pa-yeh meh(n) dee-ji-yeh', means: 'Please give it for two hundred rupees' } },
      { speak: { text: 'ठीक है, यह दीजिए, धन्यवाद', say: 'ṭhīk hai, yah dījiye, dhanyavād · theek hai, yuh dee-ji-yeh, dhun-yuh-vaad', means: 'OK, give me this, thank you' } },
      {
        lab: {
          title: 'Rehearsal at the stall',
          at: 2,
          intro: 'Come to the chai stall. Raju will play the seller, and you play the part you wrote. Pick the right line for each beat.',
          steps: [
            {
              do: 'Raju greets you',
              ask: 'He says, “नमस्ते! आपको क्या चाहिए?” Which line answers?',
              replies: ['मुझे दो चाय चाहिए', 'कुल कितना हुआ?', 'ठीक है, यह दीजिए'],
              right: 0,
              why: 'He asked what you need, so you say what you want. The others come later in the scene.',
            },
            {
              do: 'Raju asks “और कुछ?”',
              ask: 'You have everything you wanted. What do you say?',
              replies: ['मुझे चाय नहीं चाहिए', 'और कुछ चाहिए?', 'बस, इतना ही।'],
              right: 2,
              why: 'बस, इतना ही closes the order. The first says no tea, and the second asks him the question back.',
            },
            {
              do: 'Ask for the total',
              ask: 'Which line asks how much it comes to?',
              replies: ['आपका नाम क्या है?', 'कितने लोग हैं?', 'कुल कितना हुआ?'],
              right: 2,
              why: 'कुल कितना हुआ? is “how much in all?” The others ask your name or how many people.',
            },
            { do: 'Pay and take the change', see: 'Raju says, “कुल पचास रुपये।” You hand over a सौ का नोट and he says, “यह लीजिए, पचास रुपये वापस।” You needed no new words: you used the set.' },
          ],
          record: 'In your own words: which line did you hesitate on, and how will you drill it?',
          after: 'A whole scene, no new words. Your script will work the same way.',
        },
      },
      { listen: { text: 'यह लीजिए, पचास रुपये वापस', ask: 'What is Raju doing?', replies: ['Asking for more money', 'Asking the price', 'Giving change'], right: 2, why: 'यह लीजिए is “here you are,” and पचास रुपये वापस is “fifty rupees back.” He is handing you your change.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): How many rupees a kilo are the mangoes?', accept: tr(['आम कितने रुपये किलो हैं', 'आम कितने रुपये किलो हैं?', 'आम कितने रुपये किलो है'], ['aam', 'am'], KITNE, RUPAYE, KILO, ['hain', 'hai', 'hein']), hint: 'aam kitne … kilo …' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): That is all, thank you.', accept: tr(['बस, इतना ही, धन्यवाद', 'बस इतना ही धन्यवाद', 'बस इतना ही, धन्यवाद'], 'bas', ['itna', 'itnaa'], ['hi', 'hee'], ['dhanyavad', 'dhanyawad', 'dhanyavaad', 'dhanyawaad']), hint: 'bas, itna … , dhanyavad' } },
      { note: { prompt: 'Write the three places you stumbled in your first take, and what you will drill for each.', example: 'I stumbled on कितने रुपये किलो. Drill: say किलो हैं, then रुपये किलो हैं, then the whole line.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A script is twelve short lines in turn, one beat each. Check the arithmetic first, so every total is honest.',
      'Check every line five ways: मुझे before चाहिए, the -इए form, कितना/कितने/कितनी, का/की/के, and the numbers.',
      'Say the lines aloud before you record. Drill from the end of a line backward; the end is where people give up.',
      'Record one full take in a quiet room, name the file, and write down three places you stumbled.',
    ],
    words: [
      { term: 'पहला (pahlā)', means: 'first', say: 'peh-laa' },
      { term: 'दोबारा (dobārā)', means: 'again; once more', say: 'do-baa-raa' },
      { term: 'बातचीत (bātchīt)', means: 'conversation', say: 'baat-cheet' },
      { term: 'अभ्यास (abhyās)', means: 'practice', say: 'ab-hyaas' },
      { term: 'ग़लती (galtī)', means: 'mistake', say: 'gal-tee' },
      { term: 'आवाज़ (āvāz)', means: 'voice; sound', say: 'aa-vaaz' },
      { term: 'धीरे-धीरे (dhīre-dhīre)', means: 'slowly; little by little', say: 'dhee-reh dhee-reh' },
      { term: 'कुल कितना हुआ? (kul kitnā huā?)', means: 'how much in all?', say: 'kul kit-naa hoo-aa' },
    ],
    homework: {
      deed: 'Write your twelve-line scene, check it, and record take one',
      how: '1. Write your twelve-line scene in Devanagari with the romanization under each line, you and the seller in turn, covering all eight beats. 2. Do the arithmetic for every price and total on a spare line. 3. Run the five checks on each line and fix what they find. 4. Read each line aloud twice, marking any word you stumble on. 5. Record one full take on your phone, name the file hindi-pack-take1, and write down three stumbles. Keep the script and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hind103-15',
    title: 'Project, step 3: check it, fix it, test it on a person',
    minutes: 13,
    goals: [
      'Listen back and find your mistakes with a checklist',
      'Fix the common errors and keep a mistake log',
      'Get one real person’s feedback, safely',
    ],
    steps: [
      {
        say: 'Writers revise, and so do speakers. Today you listen to take one like a critic who is on your side, and then make take two better.',
        board: {
          title: 'HIND 103 · Check and improve',
          lines: [
            'listen back · mark · fix · record again',
            'checklist: form · number · sound · flow',
            'one real listener: a friend or a teacher',
            'a mistake log, three entries is enough',
            'take two should beat take one',
          ],
        },
      },
      { say: 'Listen with a pencil. Play the recording once through without stopping, then again line by line, marking every line that sounded wrong or slow.' },
      {
        say: 'Mark against four things. Form is your grammar, number is every price, sound is how it came out, and flow is whether you could keep going.',
        board: {
          title: 'The four-part checklist',
          lines: [
            '1 Form: मुझे, -इए, कितना/कितने/कितनी, का/की/के',
            '2 Number: every price as it is on your sheet',
            '3 Sound: ट ठ ड curled · त थ द at the teeth',
            '4 Flow: no long gaps; ठीक है said smoothly',
            'tick each line four times',
          ],
        },
      },
      { say: 'A word on sound. The Hindi ट, ठ and ड curl the tongue back. त, थ and द touch the teeth. English speakers find that difference hard.' },
      { phrase: { text: 'ठीक है, तीन चाय', say: 'ṭhīk hai, tīn chāy · theek hai, teen chaay', means: 'OK, three teas (a curled ṭh, then a teeth t)' } },
      { phrase: { text: 'बैठिए, दीजिए', say: 'baiṭhiye, dījiye · bai-thi-yeh, dee-ji-yeh', means: 'Please sit, please give' } },
      { speak: { text: 'ठीक है, तीन चाय', say: 'ṭhīk hai, tīn chāy · theek hai, teen chaay', means: 'OK, three teas' } },
      {
        check: {
          ask: 'Which sound do you make with the tongue curled back?',
          replies: ['the त in तीन', 'the ट in टमाटर', 'the द in दो'],
          right: 1,
          why: 'ट, ठ and ड are the curled-tongue sounds, as in टमाटर. त, थ and द touch the teeth, as in तीन and दो.',
        },
      },
      { say: 'Now the common slips of this class. Keep the list beside you. You will find one in take one, and that is good news: it can be fixed.' },
      {
        say: 'Here they are. Each slip comes from carrying an English habit over, so each one has a clear fix.',
        board: {
          title: 'The usual slips',
          lines: [
            'मैं चाय चाहिए ✗  →  मुझे चाय चाहिए ✓',
            'देइए ✗  →  दीजिए ✓',
            'कितना चीनी ✗  →  कितनी चीनी ✓',
            'चौदह (14) and चालीस (40) sound alike: listen',
            'दो सौ पचास = ढाई सौ: both say 250',
          ],
        },
      },
      {
        check: {
          ask: 'In your script you wrote “मैं एक चाय चाहिए.” What is the fix?',
          replies: ['मैं एक चाय है', 'मेरा एक चाय चाहिए', 'मुझे एक चाय चाहिए'],
          right: 2,
          why: 'चाहिए needs the को-form of the person, मुझे. मैं and मेरा are wrong here, and है would only say “there is.”',
        },
      },
      {
        lab: {
          title: 'The mistake hunt',
          at: 1,
          intro: 'Come to the writing slates. Meenu has chalked a flawed script on them, with three slips hidden. Find each one and fix it.',
          steps: [
            {
              do: 'Read the first slate',
              ask: '“नमस्ते! मैं आधा किलो आम चाहिए.” What is wrong?',
              replies: ['मैं should be मुझे', 'आम should be केले', 'चाहिए should be है'],
              right: 0,
              why: 'The want frame needs मुझे. That is slip one, and the most common one of the class.',
            },
            {
              do: 'Read the second slate',
              ask: '“आपको कितनी आम चाहिए?” आम is masculine and several. What is wrong?',
              replies: ['आपको should be आप', 'कितनी should be कितने', 'चाहिए should be दीजिए'],
              right: 1,
              why: 'आम is masculine, so the question is कितने आम. कितनी is for feminine things like चीनी.',
            },
            {
              do: 'Read the third slate',
              ask: '“देइए एक दर्जन केले.” Which word fixes the first word?',
              replies: ['दीजिए', 'देजिए', 'दीइए'],
              right: 0,
              why: 'देना is one of the four irregular verbs: दीजिए. The rule that gives देइए does not apply to it.',
            },
            { do: 'Hear Meenu’s advice', see: 'Meenu says: “Three slips, and I have made all three myself. Write each in your log, fix it, and say the fixed line three times.” The log is how a slip goes away.' },
          ],
          record: 'In your own words: write the three slips and their fixes in a mistake log.',
          after: 'Found and fixed. You now know where to look in take one.',
        },
      },
      { say: 'Compare with a real voice: play a clip of a Hindi speaker saying your hardest word on a pronunciation site, and copy it twice before you record again.' },
      { say: 'Fix the same way in your own script. Rewrite the line, say it three times, and add the slip and its fix to your mistake log.' },
      {
        say: 'Keep the log short and honest. Three entries are enough. It is a to-do list for take two, not a confession.',
        board: {
          title: 'The mistake log',
          lines: [
            'Line 3: said मैं → fix: मुझे',
            'Line 7: कितनी आम → कितने आम',
            'Line 9: ठीक said with a teeth t → drill',
            'check these three first on take two',
          ],
        },
      },
      { say: 'Now a real listener. Ask a friend, classmate or teacher, ideally a Hindi speaker, to hear it once and name the one thing to fix. One is enough.' },
      { say: 'If you look for a partner online, treat them as a stranger: first name only, never your address or workplace, and keep to the site’s own chat.' },
      { phrase: { text: 'क्या यह सही है?', say: 'kyā yah sahī hai? · kyaa yuh sa-hee hai', means: 'Is this right?' } },
      { phrase: { text: 'ज़रा धीरे, फिर से कहिए', say: 'zarā dhīre, phir se kahiye · za-raa dhee-reh, phir seh ka-hi-yeh', means: 'Slowly, please say it again' } },
      { say: 'Take two should be better in three places, not perfect. Pick the three marks that matter most and fix those. Progress you can hear is the goal.' },
      { speak: { text: 'क्या यह सही है?', say: 'kyā yah sahī hai? · kyaa yuh sa-hee hai', means: 'Is this right?' } },
      { speak: { text: 'बैठिए, दीजिए', say: 'baiṭhiye, dījiye · bai-thi-yeh, dee-ji-yeh', means: 'Please sit, please give' } },
      { listen: { text: 'क्या यह सही है?', ask: 'What is she asking?', replies: ['What is this?', 'Is this right?', 'Is this ready?'], right: 1, why: 'क्या यह सही है? is “is this right?” It is the best question to ask a Hindi speaker who is listening to you.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Is this right?', accept: tr(['क्या यह सही है', 'क्या यह सही है?', 'क्या ये सही है', 'यह सही है क्या'], ['kya', 'kyaa'], ['yah', 'yeh', 'ye'], ['sahi', 'sahee'], HAI), hint: 'kya yeh … hai' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): Please say it again, slowly.', accept: tr(['ज़रा धीरे फिर से कहिए', 'धीरे से फिर कहिए', 'फिर से धीरे कहिए', 'फिर से कहिए, धीरे'], [...['zara', 'jara'], ''], ['dhire', 'dheere', 'dhiire'], ['phir', 'fir'], ['se', ''], ['kahiye', 'kahie', 'kahiyeh', 'kahiyae']), hint: 'dhire … kahiye' } },
      { explain: { ask: 'Explain in your own words how you will use the checklist and the mistake log to make take two better.', look: ['checklist', 'mistake log', 'take two', 'listen', 'fix'], model: 'I listen to take one with the four-part checklist and mark each line that is wrong. I write the three worst slips in a mistake log with their fixes, drill them, and check those lines first in take two.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Listen to take one with a pencil, twice: once through, then line by line. Check form, number, sound and flow on every line.',
      'ट ठ ड curl the tongue back and त थ द touch the teeth. Most slips are habits carried over: मैं for मुझे, देइए, कितनी for कितने.',
      'Keep a short mistake log of three slips and fixes, drill them, and check them first on take two.',
      'Ask one real listener क्या यह सही है? and take one fix from them. Online, treat a partner as a stranger.',
    ],
    words: [
      { term: 'ग़लती (galtī)', means: 'mistake', say: 'gal-tee' },
      { term: 'सही (sahī)', means: 'right; correct', say: 'sa-hee' },
      { term: 'क्या यह सही है? (kyā yah sahī hai?)', means: 'is this right?', say: 'kyaa yuh sa-hee hai' },
      { term: 'दोबारा (dobārā)', means: 'again; once more', say: 'do-baa-raa' },
      { term: 'सुनिए (suniye)', means: 'please listen', say: 'su-ni-yeh' },
      { term: 'ठीक कीजिए (ṭhīk kījiye)', means: 'please fix it', say: 'theek kee-ji-yeh' },
      { term: 'अच्छा (acchā)', means: 'good; I see', say: 'ach-chhaa' },
      { term: 'आवाज़ (āvāz)', means: 'voice; sound', say: 'aa-vaaz' },
    ],
    homework: {
      deed: 'Listen back, log three mistakes, record take two, ask one person',
      how: '1. Play take one twice: once through, then line by line, marking each line with the four-part checklist. 2. Write a mistake log with your three worst slips and their fixes. 3. Rewrite those lines and say each three times. 4. Record take two and name the file hindi-pack-take2. 5. Play it for one person, ideally a Hindi speaker, a classmate or a teacher, and ask क्या यह सही है? Write down the one thing they tell you to fix. Keep the log, both takes and their note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hind103-16',
    title: 'Project, step 4: finish it, show it, and what comes next',
    minutes: 14,
    goals: [
      'Record the final take and put your pack together',
      'Say honestly what you can do in Hindi, on a résumé and in an interview',
      'Choose what to learn next and keep a small daily habit',
    ],
    steps: [
      {
        say: 'This is the finishing lesson. You have a plan, a script, a mistake log and a take two. Today: the final take, the pack, and how to talk about it.',
        board: {
          title: 'HIND 103 · Finish and show it',
          lines: [
            'final take · pack · show it',
            'a résumé line · an interview answer',
            'next: HIND 104 and a daily habit',
            'be honest: say what you can do',
            'it is yours to keep',
          ],
        },
      },
      { say: 'Record the final take after one slow warm-up read. Keep the best take, not the first. If it is good in the middle and bad at the end, record it again.' },
      {
        say: 'Then build the pack. Four things in one folder, with a date on it. It does not need to be fancy; it needs to be complete.',
        board: {
          title: 'The pack',
          lines: [
            '1 the phrase sheet: fifteen phrases, one page',
            '2 the script: twelve lines, checked',
            '3 the recording: your final take',
            '4 your goal and your mistake log',
            'one folder, one date on it',
          ],
        },
      },
      { say: 'Add a line you will use in real life: मैं हिंदी सीख रहा हूँ, “I am learning Hindi.” A woman says सीख रही हूँ. HIND 104 explains it; it is a chunk now.' },
      { phrase: { text: 'मैं हिंदी सीख रहा हूँ', say: 'maiṅ hindī sīkh rahā hūṅ · maiṅ hin-dee seekh ra-haa hoo(n)', means: 'I am learning Hindi (a woman says सीख रही हूँ)' } },
      { phrase: { text: 'मैं थोड़ी हिंदी बोलता हूँ', say: 'maiṅ thoṛī hindī boltā hūṅ · maiṅ tho-ree hin-dee bol-taa hoo(n)', means: 'I speak a little Hindi (a woman says बोलती)' } },
      { phrase: { text: 'आपको क्या चाहिए?', say: 'āpko kyā chāhiye? · aap-ko kyaa chaa-hi-yeh', means: 'What do you need?' } },
      { phrase: { text: 'धन्यवाद, फिर आइए', say: 'dhanyavād, phir āiye · dhun-yuh-vaad, phir aa-i-yeh', means: 'Thank you, please come again' } },
      { speak: { text: 'मैं थोड़ी हिंदी बोलता हूँ', say: 'maiṅ thoṛī hindī boltā hūṅ · maiṅ tho-ree hin-dee bol-taa hoo(n)', means: 'I speak a little Hindi (a woman says बोलती)' } },
      { speak: { text: 'मैं हिंदी सीख रहा हूँ', say: 'maiṅ hindī sīkh rahā hūṅ · maiṅ hin-dee seekh ra-haa hoo(n)', means: 'I am learning Hindi (a woman says सीख रही हूँ)' } },
      {
        say: 'Now show it. There are three good ways, and none needs an audience of more than one person.',
        board: {
          title: 'Showing it',
          lines: [
            '1. play it for a friend; ask for one comment',
            '2. keep it in a dated folder on your computer',
            '3. try one line in real life in a shop or restaurant',
            '   (a smile and धन्यवाद are always welcome)',
            'staff may answer in English: that is fine',
          ],
        },
      },
      { say: 'If you try it out, keep it small: one request, one thank-you. A shop that answers in English is being helpful, not correcting you. Say धन्यवाद.' },
      {
        check: {
          ask: 'At an Indian restaurant you order in Hindi, and the waiter replies in English. What is the best response?',
          replies: ['Feel embarrassed and stop trying', 'Say धन्यवाद and carry on with your order in either language', 'Insist that he must speak Hindi'],
          right: 1,
          why: 'He is being helpful, and your effort was noticed. Thank him and carry on. A language is learned by using it where it is easy to be understood.',
        },
      },
      {
        say: 'Now the résumé. Language lines are short, specific and true. A beginner’s line says what you can do and at which level.',
        board: {
          title: 'On a résumé',
          lines: [
            'Languages: Hindi, beginner (A1, self-assessed)',
            'Can order food, ask prices and bargain politely',
            'Reads Devanagari slowly',
            'Project: recorded a two-minute market scene',
            'not: “fluent in Hindi”',
          ],
        },
      },
      { say: 'A1 is the first step of a European scale many schools use: A1–A2 beginner, B1–B2 independent, C1–C2 proficient. Claim A1 only if it is true.' },
      {
        check: {
          ask: 'Which résumé line is honest and useful for a beginner?',
          replies: ['Fluent in Hindi', 'Hindi: native level', 'Beginner Hindi (A1): can order, ask prices and bargain politely'],
          right: 2,
          why: 'It names the level and the exact things you can do, so a reader can believe it. “Fluent” and “native” would fall apart in one sentence of real Hindi.',
        },
      },
      {
        say: 'In an interview it is the same three moves: name it, show it, aim it. Say where you are, give the proof, and say what you are learning next.',
        board: {
          title: 'An interview answer',
          lines: [
            'Name: “I’m learning Hindi, at beginner level.”',
            'Show: “I built a market pack and recorded a scene.”',
            'Aim: “I can order and ask prices, and I’m now',
            'learning to ask for directions.”',
          ],
        },
      },
      { say: 'Say it in thirty seconds. A true, specific answer beats a big claim every time, and it leaves the interviewer curious rather than doubtful.' },
      {
        lab: {
          title: 'A mock interview',
          at: 0,
          intro: 'Come to the demonstration table. I am the interviewer, and Hindi is on your résumé. Answer honestly, the way you would in a real room.',
          steps: [
            {
              do: 'She opens the question',
              ask: 'She says, “I see Hindi on your résumé. Tell me about it.” What do you open with?',
              replies: ['“I’m fluent.”', '“I’m a beginner; I built a market pack and recorded a scene.”', '“I just know a few words.”'],
              right: 1,
              why: 'It names the level and points to proof. “Fluent” is a claim you cannot back, and “a few words” undersells real work.',
            },
            { do: 'She asks for proof', see: 'She says, “Can you show me?” You answer, “Yes, here is the recording and my phrase sheet.” You need not perform on the spot: the folder speaks for you.' },
            {
              do: 'She tests you',
              ask: 'She says in Hindi, “आपको क्या चाहिए?” What do you answer?',
              replies: ['मैं चाय चाहिए', 'चाय मुझे दीजिए नहीं', 'मुझे एक चाय चाहिए'],
              right: 2,
              why: 'You use the frame you know. मैं is the wrong form, and the second scrambles the words.',
            },
            {
              do: 'She asks what is next',
              ask: 'What is a good, honest answer?',
              replies: ['I will learn to ask for directions, in HIND 104', 'I will be fluent next month', 'Nothing, I am done'],
              right: 0,
              why: 'It names a real, near step. A promise of fluency next month is not believable, and “nothing” ends the story.',
            },
          ],
          record: 'In your own words: write your thirty-second answer about your Hindi.',
          after: 'Honest, specific and aimed forward. That answer would hold up in any room.',
        },
      },
      { say: 'Now what next. HIND 104 teaches getting around: where things are, and directions. Then HIND 201 puts your Hindi into the past, to tell what happened.' },
      { say: 'Keep the habit small: ten minutes, a few phrases aloud, one Hindi song or children’s video with subtitles. Ten daily minutes beat a Sunday hour.' },
      { say: 'Last, look at what you made. Compare take one with the final take and write down three things that got better. That list is your proof.' },
      { listen: { text: 'मैं हिंदी सीख रहा हूँ', ask: 'What is he saying?', replies: ['He teaches Hindi', 'He is learning Hindi', 'He speaks Hindi well'], right: 1, why: 'सीख रहा हूँ is “am learning,” so the sentence is “I am learning Hindi.” It is the most honest Hindi sentence a beginner can say.' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I am learning Hindi.', accept: tr(['मैं हिंदी सीख रहा हूँ', 'मैं हिंदी सीख रही हूँ', 'मैं हिन्दी सीख रहा हूँ', 'मैं हिन्दी सीख रही हूँ', 'मैं हिंदी सीख रहा हूं', 'मैं हिंदी सीख रही हूं'], ['main', 'mai', 'mein'], ['hindi', 'hindee'], ['seekh', 'sikh', 'seeekh'], ['raha', 'rahaa', 'rahi', 'rahee'], ['hoon', 'hun', 'hu']), hint: 'main hindi … raha hoon' } },
      { translate: { ask: 'Write in Hindi (romanization is fine): I speak a little Hindi.', accept: tr(['मैं थोड़ी हिंदी बोलता हूँ', 'मैं थोड़ी हिंदी बोलती हूँ', 'मैं थोड़ी हिन्दी बोलता हूँ', 'मैं थोड़ी हिन्दी बोलती हूँ', 'मैं थोड़ी हिंदी बोलता हूं', 'मैं थोड़ी हिंदी बोलती हूं'], ['main', 'mai', 'mein'], ['thodi', 'thori', 'thodee'], ['hindi', 'hindee'], ['bolta', 'bolti', 'boltaa', 'boltee'], ['hoon', 'hun', 'hu']), hint: 'main thodi hindi … hoon' } },
      { speak: { text: 'फिर आइए, धन्यवाद', say: 'phir āiye, dhanyavād · phir aa-i-yeh, dhun-yuh-vaad', means: 'Please come again, thank you' } },
      { note: { prompt: 'Write your résumé line for Hindi and your thirty-second interview answer. Both must be true.', example: 'Hindi, beginner (A1, self-assessed): can order, ask prices and bargain politely. Project: a recorded market scene.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Finish with the best take, and keep the pack together: phrase sheet, script, recording, goal and mistake log, in one dated folder.',
      'Show it to one person, or try one line in real life. If staff answer in English, thank them and carry on.',
      'Write language on a résumé honestly: the level and exactly what you can do. In an interview: name it, show it, aim it.',
      'Next is HIND 104, getting around, then HIND 201, the past. Keep a ten-minute daily habit and list what got better.',
    ],
    words: [
      { term: 'सीख रहा हूँ (sīkh rahā hūṅ)', means: 'am learning (a man)', say: 'seekh ra-haa hoo(n)' },
      { term: 'सीख रही हूँ (sīkh rahī hūṅ)', means: 'am learning (a woman)', say: 'seekh ra-hee hoo(n)' },
      { term: 'भाषा (bhāshā)', means: 'language', say: 'bhaa-shaa' },
      { term: 'प्रगति (pragati)', means: 'progress', say: 'pra-ga-ti' },
      { term: 'हर रोज़ (har roz)', means: 'every day', say: 'har roz' },
      { term: 'अनुभव (anubhav)', means: 'experience', say: 'a-nu-bhav' },
      { term: 'आगे (āge)', means: 'next; ahead', say: 'aa-geh' },
      { term: 'दिखाइए (dikhāiye)', means: 'please show', say: 'dikh-aa-i-yeh' },
    ],
    homework: {
      deed: 'Finish and show your Hindi pack; write your résumé line and answer',
      how: '1. Record your final take (name it hindi-pack-final) after one slow warm-up read. 2. Put the phrase sheet, script, recording, goal and mistake log in one dated folder. 3. Play the final take for one person and write down what they say. 4. Write a one-line résumé entry and a thirty-second interview answer, both strictly true. 5. Write three things that improved between take one and the final take, and plan ten minutes a day for the next four weeks. Optional: try one line in Hindi at an Indian shop or restaurant, politely, if there is one near you.',
    },
  },
];

export const EXAM = [
  {
    ask: 'You tell a seller you need milk. Which sentence is right?',
    replies: ['मैं दूध चाहिए', 'मुझे दूध है', 'मुझे दूध चाहिए', 'दूध मैं चाहिए'],
    right: 2,
    why: 'Person with को first (मैं becomes मुझे), then the thing, then चाहिए. है is only “is”; it does not ask for anything.',
  },
  {
    ask: 'The word को joins with मैं to make a single word, “to me.” Which is it?',
    replies: ['मेरा', 'मुझे', 'मुझमें', 'मैंको'],
    right: 1,
    why: 'मैं + को becomes मुझे. मेरा is “my,” and मुझमें would mean “in me.”',
  },
  {
    ask: 'Which sentence says “Meenu does not need sugar”?',
    replies: ['मीनू को चीनी नहीं चाहिए', 'मीनू चीनी को नहीं चाहिए', 'मीनू को नहीं चीनी चाहिए', 'मीनू नहीं चाहिए चीनी को'],
    right: 0,
    why: 'The name takes को, then the thing, and नहीं stands right before चाहिए.',
  },
  {
    ask: 'You want to ask a guest, politely, to sit down. Which is right?',
    replies: ['बैठ', 'बैठो', 'बैठना', 'बैठिए'],
    right: 3,
    why: 'The stem plus इए is the polite request: बैठिए. बैठो is for a friend, and बैठ is only for someone very close.',
  },
  {
    ask: 'Which is the polite request for पीना, “to drink”?',
    replies: ['पीइए', 'पिइए', 'पीजिए', 'पियिए'],
    right: 2,
    why: 'पीना is one of the four irregular verbs, with देना, करना and लेना: पीजिए.',
  },
  {
    ask: 'You are bargaining and want to offer fifty rupees for the thing. Which sentence names your price?',
    replies: ['पचास रुपये चाहिए', 'पचास रुपये में दीजिए', 'यह पचास रुपये महँगा है', 'पचास रुपये को दीजिए'],
    right: 1,
    why: 'में here means “for”: पचास रुपये में दीजिए is “please give it for fifty rupees.” पचास रुपये चाहिए says you need fifty rupees.',
  },
  {
    ask: 'You hear “चालीस रुपये.” How much is that?',
    replies: ['14 rupees', '40 rupees', '4 rupees', '400 rupees'],
    right: 1,
    why: 'चालीस is forty. चौदह is fourteen, चार is four, and four hundred is चार सौ.',
  },
  {
    ask: 'You pick up a sari, a साड़ी, which is feminine. Which question asks its price?',
    replies: ['यह कितने का है?', 'यह कितनी का है?', 'यह कितना की है?', 'यह कितने की है?'],
    right: 3,
    why: 'कितने never changes. The का / की / के agrees with the thing, and साड़ी is feminine, so की.',
  },
  {
    ask: 'A seller says “सौ रुपये.” You want it cheaper, politely. Which do you say?',
    replies: ['यह बहुत सस्ता है', 'सौ रुपये दीजिए', 'थोड़ा कम कीजिए', 'मुझे सौ चाहिए'],
    right: 2,
    why: 'थोड़ा कम कीजिए is “please lower it a little.” सस्ता would be a compliment, and the others only repeat the price.',
  },
  {
    ask: 'A stall’s menu shows ₹३०. How do you say that price?',
    replies: ['तीस रुपये', 'तेरह रुपये', 'तीन रुपये', 'तीन सौ रुपये'],
    right: 0,
    why: 'The digits ३ and ० read “30”: तीस. तेरह is thirteen, and तीन सौ is three hundred.',
  },
  {
    ask: 'You want to ask how many bananas a customer needs. केले is masculine and several. Which question is right?',
    replies: ['आपको कितनी केले चाहिए?', 'आपको कितने केले चाहिए?', 'आपको कितना केले चाहिए?', 'आपको कितने केली चाहिए?'],
    right: 1,
    why: 'केले is masculine and several, so कितने. कितनी is for feminine things, and कितना for one masculine thing or a mass like दूध.',
  },
  {
    ask: 'आम सौ रुपये किलो हैं. You buy ढाई किलो आम. How much do you pay?',
    replies: ['150 rupees', '200 rupees', '250 rupees', '300 rupees'],
    right: 2,
    why: 'ढाई is two and a half. 2½ kilos at 100 a kilo is 250 rupees, ढाई सौ रुपये.',
  },
  {
    ask: 'Which of these is NOT a real polite request?',
    replies: ['लीजिए', 'पीजिए', 'सुनिए', 'करइए'],
    right: 3,
    why: 'करना is irregular: its request is कीजिए. करइए is the rule wrongly applied to it, and nobody says it. The others are real.',
  },
  {
    ask: 'A seller says “साढ़े चार सौ रुपये.” What is the price?',
    replies: ['450 rupees', '405 rupees', '540 rupees', '350 rupees'],
    right: 0,
    why: 'साढ़े चार is four and a half, so साढ़े चार सौ is 450. साढ़े तीन सौ would be 350.',
  },
  {
    ask: 'A customer tells you she is allergic to peanuts. What is the right move?',
    replies: ['Tell her the food is probably fine', 'Leave it off the ticket to keep it short', 'Take the order and decide later', 'Say ज़रा रुकिए and check with the cook before the food is made'],
    right: 3,
    why: 'Only the cook knows what is in each dish, and the allergy goes on the ticket first. Guessing can make someone seriously ill.',
  },
  {
    ask: 'The bill is कुल पचासी रुपये and the customer hands you a सौ का नोट. How much change do you give?',
    replies: ['15 rupees', '25 rupees', '5 rupees', '115 rupees'],
    right: 0,
    why: '100 − 85 = 15, पंद्रह रुपये. Count it up from the bill: पचासी, नब्बे, सौ.',
  },
  {
    ask: 'A customer messages, “कल सुबह दीजिए,” about a kilo of laddu. Which reply confirms the order best?',
    replies: ['धन्यवाद, नमस्ते', 'आधा किलो लड्डू, आज शाम — ठीक है?', 'एक किलो लड्डू, कल सुबह — ठीक है?', 'कुल कितना हुआ?'],
    right: 2,
    why: 'A good confirmation repeats the item, the amount and the day, then asks ठीक है? Only the last one matches the order.',
  },
  {
    ask: 'A guest asks you to explain a legal form in Hindi. You know only a few phrases. What do you do?',
    replies: ['Translate it as best you can', 'Say ज़रा रुकिए and ask staff to arrange a qualified interpreter', 'Tell them it is not important', 'Ask a child nearby to translate it'],
    right: 1,
    why: 'Legal, medical, immigration and police matters need a trained interpreter, because a small mistake can have large results.',
  },
  {
    ask: 'Why should you record yourself and listen back before you show your market pack to anyone?',
    replies: ['It shows mistakes you cannot hear while you are speaking', 'It makes the script shorter', 'It means you do not need to practice', 'It proves you are fluent'],
    right: 0,
    why: 'While you speak, you are busy producing. Listening back lets you act as a critic and mark the slips in form, number and sound.',
  },
  {
    ask: 'An interviewer asks about Hindi on your résumé. You are a beginner who built a market pack. Which answer is best?',
    replies: ['“I’m fluent, I’m just out of practice.”', 'Beginner level: I built a market pack, recorded a scene, and I am learning to ask directions next', '“I just know a few words.”', '“It is basically native level.”'],
    right: 1,
    why: 'It names your level, gives proof and says what is next. It is true and specific, so it is believable.',
  },
];
