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
];
