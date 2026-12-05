// PORT 302 — Conversation & Culture. Professor Amílcar Mascarenhas, the
// Bate-Papo Room, the Portuguese House (Manytongues, the Language Campus). The
// room speaks pt-BR. The eighth and last Portuguese class, in the Portuguese of
// Brazil: choosing the right "you" (você, tu, o senhor / a senhora, and the
// titles Dona, Seu, Doutor); the fillers and small endings of real talk (né,
// então, aí, tipo, pois é; -inho and -zinho; a few idioms); how the Portuguese
// of Brazil and of Portugal differ (words, a + infinitive against the gerund,
// where the pronoun goes, the sounds, a note on spelling); and one long
// conversation, with the ways to recover when you are stuck. The stations: the
// demonstration table (0), the newsstand with Dona Zuleide (1), the boteco
// table with Caetano (2).
//
// Pronunciation lines ("say") follow PORT 101 to 301: the stressed syllable in
// capitals; an unstressed final o is "oo", final e "ee", final a "uh"; d before
// an ee sound is "j", t is "ch"; "(nasal)" marks a nasal vowel; an r that
// starts a word, or rr, is written "h"; an l that ends a syllable is a w sound.
// The room's voice is Brazilian, so a phrase from Portugal is respelled the
// way a Brazilian voice reads it. The shape of all of it is in ./index.js.

const PAUSE_1 = 'Perguntas? Ask me about você, tu, o senhor or the titles. Hold V to talk, or type it.';
const PAUSE_2 = 'Perguntas? Ask me about né, então, the little endings or the idioms. Hold V to talk, or type it.';
const PAUSE_3 = 'Perguntas? Ask me about Brazil, Portugal, or any word that differs. Hold V to talk, or type it.';
const PAUSE_4 = 'Perguntas? Ask me about keeping a conversation going, or what to say when you are stuck. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'port302-1',
    title: 'Você, tu, o senhor: choosing the right you',
    minutes: 13,
    goals: [
      'Choose você, tu or o senhor for the person in front of you',
      'Use the titles Dona, Seu and Doutor correctly',
      'Ask and answer politely with a senhora, o senhor and você',
    ],
    steps: [
      {
        say: 'Boa tarde! Welcome to PORT 302. Here you stop sounding like a textbook and start sounding like yourself. It begins with the smallest word: you.',
        board: {
          title: 'PORT 302 · Lesson 1: Choosing the right you',
          lines: [
            'você — the safe, everyday you',
            'tu — friends; the South and some regions; Portugal',
            'o senhor · a senhora — respect',
            'Dona · Seu · Doutor(a) — titles with a first name',
          ],
        },
      },
      { say: 'English has one you. Portuguese has several, and the one you pick tells people how you see them: a friend, a stranger, or someone you respect.' },
      {
        say: 'Você is your default. Brazilians use it with classmates, coworkers and people their own age. When in doubt in Brazil, você is safe.',
        board: {
          title: 'Você: the default',
          lines: [
            'Você é de onde? — Where are you from?',
            'Você quer um café? — Do you want a coffee?',
            'Verb: the same form as ele / ela',
            'Friends, classmates, people your age',
          ],
        },
      },
      { phrase: { text: 'Como o senhor se chama?', say: 'KOH-moo oo seen-YOR see SHAH-muh', means: 'What is your name? (to a man, formal)' } },
      { phrase: { text: 'Você é de onde?', say: 'voh-SEH EH jee OHN-jee', means: 'Where are you from?' } },
      { speak: { text: 'Bom dia, Dona Zuleide. A senhora está bem?', say: 'bohm JEE-uh DOH-nuh zoo-LAY-jee. ah seen-YOH-ruh ehs-TAH baym', means: 'Good morning, Dona Zuleide. Are you well?' } },
      { speak: { text: 'Você quer um café?', say: 'voh-SEH KEHR oom kah-FEH', means: 'Do you want a coffee?' } },
      {
        say: 'Then there is tu. In the South of Brazil, in parts of the Northeast and in Rio, many friends say tu. In Portugal it is the normal friendly you.',
        board: {
          title: 'Tu',
          lines: [
            'Tu és de onde? — Where are you from? (Portugal)',
            'Tu falas · tu comes · tu vais — the full tu forms',
            'In Brazil many say: tu fala, tu vai (você verb)',
            'As a learner: understand tu, speak você',
          ],
        },
      },
      { phrase: { text: 'Tu és de onde?', say: 'too EHSS jee OHN-jee', means: 'Where are you from? (with tu)' } },
      { say: 'In Brazil you will often hear tu with the você verb: tu vai. That is normal speech. In Portugal and careful writing, tu has its own endings: tu falas.' },
      { say: 'You will not need to say tu yourself. Say você, and when a friend says tu to you, just answer. It is a friendly sign, not a test.' },
      {
        check: {
          ask: 'You are chatting with a classmate your age in São Paulo. Which is the safest way to ask “Do you want some water?”',
          replies: ['O senhor quer água?', 'Você quer água?', 'Vossa Senhoria quer água?'],
          right: 1,
          why: 'Você is the everyday you in most of Brazil. O senhor is for someone you respect, and the last choice is a very old-fashioned formula nobody uses in conversation.',
        },
      },
      {
        say: 'Now respect. For older people, bosses and customers, use o senhor for a man and a senhora for a woman. The verb is the ele form.',
        board: {
          title: 'O senhor · a senhora',
          lines: [
            'O senhor gostaria de um café?',
            'A senhora está bem?',
            'Como o senhor se chama?',
            'Verb: still the ele / ela form',
          ],
        },
      },
      { phrase: { text: 'A senhora gostaria de um café?', say: 'ah seen-YOH-ruh goh-stah-REE-uh jee oom kah-FEH', means: 'Would you like a coffee? (to a woman, formal)' } },
      { speak: { text: 'O senhor pode me ajudar, por favor?', say: 'oo seen-YOR POH-jee mee ah-zhoo-DAR por fah-VOR', means: 'Can you help me, please? (to a man, formal)' } },
      { say: 'Titles help too. Dona goes with a woman’s first name: Dona Zuleide. Seu goes with a man’s: Seu José. Doutor is for physicians, often lawyers.' },
      {
        say: 'So how do you choose? Ask three quick questions: how old are they, what are we to each other, and where are we? Age and place come first.',
        board: {
          title: 'How to choose',
          lines: [
            'Friend or peer → você (or tu where it is local)',
            'Much older, a boss, a customer → o senhor / a senhora',
            'An older neighbor you know → Dona or Seu + first name',
            'A doctor, a lawyer → Doutor / Doutora (+ name)',
          ],
        },
      },
      {
        lab: {
          title: 'Who gets which you?',
          at: 1,
          intro: 'Come to the newsstand. Dona Zuleide has people coming in all morning, and each needs a different you from you.',
          steps: [
            {
              do: 'Greet Dona Zuleide',
              ask: 'She is an older woman who runs the stand. Which is best?',
              replies: ['Bom dia. Tu tens o jornal de hoje?', 'Bom dia, Dona Zuleide. A senhora tem o jornal de hoje?', 'E aí! Você tem jornal?'],
              right: 1,
              why: 'Dona plus her first name shows warmth, and a senhora shows respect for her age. The others are for a friend.',
            },
            { do: 'Hear her question', see: 'Dona Zuleide: “Você é estudante, meu bem?” An older person calls a younger one você, and meu bem, my dear, is affection. She does not use senhor for you.' },
            {
              do: 'Ask a man in a suit the time',
              ask: 'He looks about sixty and is a stranger. What do you say?',
              replies: ['Ei, que horas são?', 'Tu sabes que horas são?', 'O senhor sabe que horas são?'],
              right: 2,
              why: 'A stranger of that age gets o senhor. Ei is too abrupt, and tu is for friends or for people of your own age and place.',
            },
            {
              do: 'Meet Caetano’s cousin',
              ask: 'She is your age, a friend of a friend. What do you say?',
              replies: ['Você vai ao jogo?', 'A senhora vai ao jogo?', 'Vossa Excelência vai ao jogo?'],
              right: 0,
              why: 'Você is right for someone your age. A senhora would sound as if you were speaking to her mother, and the last one is for dignitaries.',
            },
            {
              do: 'Meet the doctor at the clinic next door',
              ask: 'She is a woman in her fifties and you just met. How do you ask her to explain?',
              replies: ['Doutora, você pode me explicar?', 'Doutora, a senhora pode me explicar?', 'Ei, explica aí.'],
              right: 1,
              why: 'A title and a senhora show respect for a professional you do not know. Você would be acceptable among peers but is thin here.',
            },
          ],
          record: 'List five real people in your life and write which you you would use with each in Portuguese.',
          after: 'Muito bem. You did not just conjugate. You judged people, and that is what real speakers do.',
        },
      },
      { say: 'In Portugal você can sound distant, so people use a name, tu or o senhor. In Brazil você works with almost anyone, and that is why it is your default.' },
      {
        check: {
          ask: 'Seu João, an older neighbor, waves at you. Which greeting fits best?',
          replies: ['Oi, João! Tudo certo?', 'Bom dia, Seu João. O senhor está bem?', 'E aí, cara, firmeza?'],
          right: 1,
          why: 'Seu plus the first name is the friendly respectful address for an older man, and o senhor continues it. The others are for friends your age.',
        },
      },
      { say: 'A small thing: in Brazil people say te even with você, as in Eu te ligo and Posso te ajudar? The textbook word, lhe, sounds formal in most of Brazil.' },
      { translate: { ask: 'Write in Portuguese: Would you like a coffee? (to an older man, formal)', accept: ['O senhor gostaria de um café?', 'o senhor quer um café', 'o senhor aceita um café', 'o senhor gostaria de café', 'o senhor quer café', 'o senhor aceita café', 'o senhor gostaria de um cafezinho', 'o senhor quer um cafezinho', 'o senhor aceita um cafezinho', 'o senhor gostaria de tomar um café', 'o senhor quer tomar um café'], hint: 'O senhor … de um café?' } },
      { translate: { ask: 'Write in Portuguese: How are you? (to an older woman, formal)', accept: ['Como a senhora está?', 'como a senhora esta', 'a senhora está bem', 'a senhora esta bem', 'como vai a senhora', 'como está a senhora', 'como a senhora vai', 'tudo bem com a senhora', 'a senhora vai bem'], hint: 'Como a senhora …?' } },
      {
        listen: {
          text: 'O senhor quer sentar aqui?',
          ask: 'What is being asked, and in what tone?',
          replies: ['Would you like to sit here? (polite, to a man)', 'Do you want to sit down? (to a friend)', 'Where would the man like to sit?'],
          right: 0,
          why: 'O senhor is the polite you for a man, with the verb in the ele form: quer. A friend would hear você quer sentar.',
        },
      },
      { pause: PAUSE_1 },
      {
        note: {
          prompt: 'Choose three people from your day. Which you would you use in Portuguese, and why?',
          example: 'My professor: o senhor. My roommate: você. The older woman at the shop: a senhora.',
        },
      },
      { say: 'Good. Pick wrong and the world forgives you, because a foreigner gets credit for trying. Pick right, and doors open a little wider.' },
    ],
    recap: [
      'Você is the everyday you in Brazil: friends, classmates, people your age. When in doubt, use it.',
      'Tu is the friendly you in Portugal and parts of Brazil. As a learner, understand it and speak você.',
      'O senhor and a senhora honor older people, bosses and customers, with the ele / ela verb.',
      'Dona plus a woman’s first name, Seu plus a man’s, Doutor or Doutora for a doctor or lawyer.',
    ],
    words: [
      { term: 'você', means: 'you (default)', say: 'voh-SEH' },
      { term: 'tu', means: 'you (friendly; Portugal, the South)', say: 'TOO' },
      { term: 'o senhor', means: 'you (to a man, respectful)', say: 'oo seen-YOR' },
      { term: 'a senhora', means: 'you (to a woman, respectful)', say: 'ah seen-YOH-ruh' },
      { term: 'Dona', means: 'title before a woman’s first name', say: 'DOH-nuh' },
      { term: 'Seu', means: 'title before a man’s first name', say: 'SEH-oo' },
      { term: 'doutor / doutora', means: 'doctor (also lawyers, as a courtesy)', say: 'doh-TOR / doh-TOH-ruh' },
      { term: 'te', means: 'you (object: eu te vejo)', say: 'chee' },
      { term: 'meu bem', means: 'my dear (an affectionate address)', say: 'MEH-oo BAYN (nasal)' },
    ],
    homework: {
      deed: 'Choose the right “you” for ten real or imagined people, then say five sentences',
      how: 'Write ten people you know or could meet (a friend, a boss, a taxi driver, a grandmother, a doctor, a neighbor). Beside each write você, tu or o senhor / a senhora. Then write five sentences in Portuguese, each addressed to one of them, and say them aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'port302-2',
    title: 'Né, então, -inho: fillers, diminutives and idioms',
    minutes: 13,
    goals: [
      'Use fillers like né, então and pois é to sound natural',
      'Make a diminutive with -inho and -zinho',
      'Understand and use a few common idioms',
    ],
    steps: [
      {
        say: 'Oi! Last time you chose the right you. Today you learn the little words that make speech sound like speech. Caetano will help.',
        board: {
          title: 'PORT 302 · Lesson 2: Small words',
          lines: [
            'Fillers: né, então, aí, tipo, pois é',
            'Endings: -inho, -inha, -zinho',
            'Idioms: quebrar um galho, dar um jeito',
            'Warmth, not grammar',
          ],
        },
      },
      { say: 'Real speech is full of small words that carry no facts. They keep talk going, soften a sentence, or ask for agreement. Without them you sound cold.' },
      { say: 'You already know a few from texts: tô, tá and né. Now you hear how they work in a mouth, with a rise, a pause and a smile.' },
      {
        say: 'The main fillers. Né is não é: right? Então is so. Aí is and then. Tipo is like. Sabe is you know. Pois é means yeah, I know.',
        board: {
          title: 'Fillers',
          lines: [
            'né? — right? isn’t it?',
            'então — so, then',
            'aí — and then, so',
            'tipo — like (…)',
            'pois é — yeah, exactly, I know',
          ],
        },
      },
      { say: 'Two more: tá or tá bom is OK, and olha gets attention: Olha, eu acho que… Use olha to open a thought, and tá to close it.' },
      { say: 'Do not stack fillers. One né or então in a sentence is warmth; five is a tic. Good speakers put them only at the joints.' },
      { phrase: { text: 'Está calor hoje, né?', say: 'ehs-TAH kah-LOR OH-zhee NEH', means: 'It is hot today, isn’t it?' } },
      { speak: { text: 'Pois é, fazer o quê?', say: 'POYS EH fah-ZEHR oo KEH', means: 'Yeah, what can you do?' } },
      { say: 'Pois é with a small shrug means you are agreeing and there is nothing to be done. Fazer o quê? is the same shrug in words. Do not say it in a hurry.' },
      {
        check: {
          ask: 'A friend says: “O trânsito hoje está horrível, né?” You want to agree. Which reply fits?',
          replies: ['Não, obrigado.', 'Pois é, horrível mesmo.', 'Tipo, eu comi.'],
          right: 1,
          why: 'Né asks for agreement, and pois é gives it, with mesmo meaning really. The others do not answer the question.',
        },
      },
      {
        say: 'Now the little endings. -inho and -inha mostly say affection, not size. A cafezinho is a small coffee, but often just a friendly one.',
        board: {
          title: 'The little endings',
          lines: [
            'Ends in o or a: drop it, add -inho / -inha',
            'gato → gatinho · casa → casinha',
            'pouco → pouquinho · amigo → amiguinho',
            'Ends in a stressed vowel, nasal or consonant: add -zinho',
            'café → cafezinho · pão → pãozinho (pãezinhos)',
          ],
        },
      },
      { phrase: { text: 'Quer um cafezinho?', say: 'KEHR oom kah-feh-ZEEN-yoo', means: 'Would you like a little coffee?' } },
      { phrase: { text: 'Um minutinho, por favor.', say: 'oom mee-noo-CHEEN-yoo por fah-VOR', means: 'Just a moment, please.' } },
      { say: 'Um minutinho is rarely sixty seconds. It is a soft way to ask for a short wait. The ending turns a request into a favor between friends.' },
      { say: 'A warning: an -inho can also tease. Bonitinho can mean cute, or a little too cute. Voice and smile tell you which, so listen for the tone.' },
      {
        say: 'Last, a few idioms. They sound strange word for word, so learn each as one piece. These four will take you far.',
        board: {
          title: 'Four idioms',
          lines: [
            'quebrar um galho — to do someone a favor',
            'dar um jeito — to find a way',
            'matar a saudade — to ease a longing',
            'cair a ficha — it finally clicked',
          ],
        },
      },
      {
        lab: {
          title: 'Caetano talks like a Brazilian',
          at: 2,
          intro: 'Come to the boteco table. Caetano is going to tell you about his morning, and he will not hold back. Listen through the little words.',
          steps: [
            { do: 'Listen to his story', see: 'Caetano: “Então, tipo, eu cheguei no ponto, né, e aí o ônibus já tinha saído. Pois é, fazer o quê? Cheguei atrasado na aula.”' },
            {
              do: 'Pull out the facts',
              ask: 'What actually happened?',
              replies: ['He missed the bus and was late for class', 'He caught the bus and arrived early', 'He did not go to class'],
              right: 0,
              why: 'Strip the fillers: he got to the stop, the bus had left, and he was late. Então, tipo, né and aí are only the glue.',
            },
            {
              do: 'Read the né',
              ask: 'What is Caetano doing with “né”?',
              replies: ['Asking you a question about the bus', 'Checking that you are with him, like “right?”', 'Saying no'],
              right: 1,
              why: 'Né is a tag asking for agreement. You reply with a nod, an é or a pois é, and the story goes on.',
            },
            { do: 'Ask for a favor', see: 'Caetano: “Pode quebrar um galho para mim? Preciso do seu caderno só um minutinho.” (Can you do me a favor? I need your notebook for just a little bit.)' },
            {
              do: 'Catch the idiom',
              ask: 'What does “quebrar um galho” ask?',
              replies: ['To break a branch', 'To do him a small favor', 'To leave quickly'],
              right: 1,
              why: 'Quebrar um galho is an idiom for helping someone out. Word for word it is to break a branch, but nobody hears it that way.',
            },
            {
              do: 'Offer him something',
              ask: 'How do you offer a small friendly coffee?',
              replies: ['Quer um cafeinho?', 'Quer um café pequeno?', 'Quer um cafezinho?'],
              right: 2,
              why: 'Café ends in a stressed vowel, so it takes -zinho: cafezinho. Cafeinho is not a word, and café pequeno is correct but not warm.',
            },
          ],
          record: 'Write one idiom you learned and a sentence you could really use it in.',
          after: 'Pois é. See how much warmth lives in the small words? Now you can use them.',
        },
      },
      { phrase: { text: 'Pode quebrar um galho para mim?', say: 'POH-jee keh-BRAR oom GAH-lyoo PAH-ruh MEEN (nasal)', means: 'Can you do me a favor?' } },
      { speak: { text: 'Estou com saudade de você.', say: 'ehs-TOH kohm sow-DAH-jee jee voh-SEH', means: 'I miss you.' } },
      { speak: { text: 'Então, tipo, foi assim, né.', say: 'ayn-TOWN CHEE-poo FOY ah-SEEN NEH (nasal)', means: 'So, like, that is how it was, right.' } },
      { translate: { ask: 'Write in Portuguese: Just a moment, please.', accept: ['Um minutinho, por favor.', 'só um minutinho', 'só um minutinho, por favor', 'um momento, por favor', 'só um momento', 'só um momento, por favor', 'um momentinho, por favor', 'só um momentinho, por favor', 'um minuto, por favor', 'só um minuto, por favor'], hint: 'Um … por favor.' } },
      { translate: { ask: 'Write in Portuguese: Would you like a little coffee?', accept: ['Quer um cafezinho?', 'aceita um cafezinho', 'você aceita um cafezinho', 'você quer um cafezinho', 'você gostaria de um cafezinho', 'gostaria de um cafezinho', 'quer tomar um cafezinho', 'você quer tomar um cafezinho', 'o senhor quer um cafezinho', 'a senhora quer um cafezinho', 'o senhor aceita um cafezinho', 'a senhora aceita um cafezinho'], hint: 'Quer um …?' } },
      {
        listen: {
          text: 'Pois é, fazer o quê?',
          ask: 'What is the speaker’s attitude?',
          replies: ['Excited about a plan', 'A shrug: nothing can be done', 'Angry and demanding'],
          right: 1,
          why: 'Pois é is yeah, and fazer o quê? is what can you do. Together they are a shrug of acceptance, usually with a small sigh.',
        },
      },
      {
        check: {
          ask: 'You want to say “a little house” warmly. Which is right?',
          replies: ['casazinha', 'casinha', 'casainho'],
          right: 1,
          why: 'Casa ends in unstressed a, so drop it and add -inha: casinha. -zinha is for words ending in a stressed vowel, a nasal or a consonant.',
        },
      },
      {
        code: {
          title: 'Sound like him',
          kind: 'write',
          prompt: 'In Portuguese, write four to eight sentences about your morning. Use né, então, at least one -inho or -zinho word, and pois é or the idiom dar um jeito.',
          starter: 'Hoje acordei cedo.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Uses né', uses: '(^|[^\\wÀ-ÿ])né(?![\\wÀ-ÿ])', flags: 'i' },
            { name: 'Uses então', uses: '\\bentão\\b', flags: 'i' },
            { name: 'A diminutive: -inho, -inha, -zinho or -zinha', uses: '(^|[^\\wÀ-ÿ])(?!minh|vizinh|caminh|sozinh|cozinh|farinh|linh|carinh|tinh|vinh|rainh|galinh|sobrinh|padrinh|madrinh|marinh|ninh|espinh|moinh|sardinh|focinh|adivinh|mesquinh|andorinh)[\\wÀ-ÿ]*(inh[oa]s?|zinh[oa]s?)(?![\\wÀ-ÿ])', flags: 'i' },
            { name: 'Uses pois é or dar um jeito', uses: '(pois é|d(ar|ei|ou|á|eu|ando|emos) um jeito)', flags: 'i' },
          ],
          hints: [
            'Open with então: Então, hoje acordei cedinho.',
            'Add a né and a diminutive: Tomei um cafezinho, né.',
            'Add pois é or dar um jeito: Pois é, o ônibus atrasou, mas dei um jeito.',
          ],
          solution: 'Então, hoje acordei cedinho. Tomei um cafezinho e comi um pãozinho, né. Aí o ônibus atrasou. Pois é, fazer o quê? Dei um jeito e cheguei a tempo. No fim foi um dia tranquilo.',
          review: 'The professor looks for natural fillers, a correct diminutive and an idiom in short sentences, not a stack of fillers in every line.',
          after: 'Perfeito. Notice how much more alive it sounds than a plain report.',
        },
      },
      { pause: PAUSE_2 },
      {
        explain: {
          ask: 'In your own words, how do you form a diminutive, and what does it usually do in Brazilian speech?',
          look: ['inho', 'zinho', 'drop', 'affection', 'soft', 'stressed', 'size'],
          model: 'If the word ends in o or a, drop it and add -inho or -inha: gato, gatinho. If it ends in a stressed vowel, a nasal or a consonant, add -zinho: café, cafezinho. It mostly adds affection or softens a request, not size.',
        },
      },
      { say: 'Excelente. You now have the glue of real speech. Next you hear how the language differs on the two shores of the ocean.' },
    ],
    recap: [
      'Né asks for agreement. Então, aí, tipo and sabe keep the talk going. Pois é agrees with a shrug.',
      'Words ending in o or a drop it and take -inho or -inha: gatinho, casinha, pouquinho.',
      'Words ending in a stressed vowel, a nasal or a consonant take -zinho: cafezinho, pãozinho.',
      'Idioms are learned whole: quebrar um galho, dar um jeito, matar a saudade, cair a ficha.',
    ],
    words: [
      { term: 'né', means: 'right? isn’t it?', say: 'NEH' },
      { term: 'então', means: 'so, then', say: 'ayn-TOWN (nasal)' },
      { term: 'aí', means: 'and then, so', say: 'ah-EE' },
      { term: 'tipo', means: 'like (a filler)', say: 'CHEE-poo' },
      { term: 'pois é', means: 'yeah, I know', say: 'POYS EH' },
      { term: 'fazer o quê?', means: 'what can you do?', say: 'fah-ZEHR oo KEH' },
      { term: 'cafezinho', means: 'a (little) coffee', say: 'kah-feh-ZEEN-yoo' },
      { term: 'minutinho', means: 'a moment', say: 'mee-noo-CHEEN-yoo' },
      { term: 'pouquinho', means: 'a little bit', say: 'poh-KEEN-yoo' },
      { term: 'quebrar um galho', means: 'to do a favor', say: 'keh-BRAR oom GAH-lyoo' },
      { term: 'dar um jeito', means: 'to find a way', say: 'dar oom ZHAY-too' },
      { term: 'matar a saudade', means: 'to ease a longing', say: 'mah-TAR ah sow-DAH-jee' },
    ],
    homework: {
      deed: 'Listen for fillers and diminutives in ten minutes of real Brazilian speech',
      how: 'Watch or listen to ten minutes of Brazilian talk (a podcast, a vlog, a YouTube interview). Tally every né, então, aí and tipo you hear, and write down every -inho or -zinho word with the base word. Then use three of them in sentences of your own.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'port302-3',
    title: 'Brazil and Portugal: one language, two musics',
    minutes: 13,
    goals: [
      'Name common words that differ between Brazil and Portugal',
      'Tell estou falando from estou a falar, and where the pronoun goes',
      'Recognize the main sound differences, and trust your Brazilian Portuguese anywhere',
    ],
    steps: [
      {
        say: 'Boa noite! Tonight you meet the other shore. Portugal and Brazil share one language with two musics, like American and British English.',
        board: {
          title: 'PORT 302 · Lesson 3: Two shores',
          lines: [
            'Words that differ: ônibus / autocarro',
            'Grammar: estou falando / estou a falar',
            'Sounds: dia as JEE-uh or DEE-uh',
            'Spelling: closer after a 1990 agreement',
          ],
        },
      },
      { say: 'Portuguese is official in nine countries. Brazil has about twenty times Portugal’s population, so most speakers talk the Brazilian way.' },
      {
        say: 'Words first. Same thing, different word. You will hear both on the road, so learn to read the other one.',
        board: {
          title: 'Same thing, two words',
          lines: [
            'ônibus (BR) · autocarro (PT) — bus',
            'trem · comboio — train',
            'celular · telemóvel — mobile phone',
            'suco · sumo — juice; sorvete · gelado — ice cream',
            'café da manhã · pequeno-almoço — breakfast',
          ],
        },
      },
      { phrase: { text: 'Eu tomo café da manhã às sete.', say: 'EH-oo TOH-moo kah-FEH dah mahn-YAHN ahs SEH-chee (nasal)', means: 'I have breakfast at seven. (Brazil)' } },
      { phrase: { text: 'Vou de trem para o centro.', say: 'VOH jee TRAYN PAH-ruh oo SAYN-troo (nasal)', means: 'I am going downtown by train. (Brazil)' } },
      { say: 'In Portugal that is Vou de comboio para o centro, and a restroom is a casa de banho. Both are good Portuguese. Use your listener’s word.' },
      {
        say: 'Careful: rapariga is simply girl in Portugal but an insult in parts of Brazil. Camisola is a sweater in Portugal, a nightgown in Brazil.',
        board: {
          title: 'Words to be careful with',
          lines: [
            'rapariga — girl (PT); an insult in parts of BR',
            'camisola — sweater (PT); nightgown (BR)',
            'menina / moça — girl, young woman in Brazil',
            'bilhete (PT) · passagem (BR) — a bus or plane ticket',
          ],
        },
      },
      {
        check: {
          ask: 'You are in Brazil and want to say “bus”. Which word do you use?',
          replies: ['autocarro', 'comboio', 'ônibus'],
          right: 2,
          why: 'Ônibus is the Brazilian word. Autocarro is Portugal’s bus and comboio is Portugal’s train. You will meet both words in books and films from Portugal.',
        },
      },
      {
        say: 'Now grammar. In Brazil you say estou falando, with the gerund. In Portugal you say estou a falar, with a and the infinitive. Both mean I am speaking.',
        board: {
          title: 'Two ways of doing',
          lines: [
            'BR: Estou falando com o meu amigo.',
            'PT: Estou a falar com o meu amigo.',
            'BR: Estou comendo. · PT: Estou a comer.',
            'Same meaning, a different shape',
          ],
        },
      },
      { phrase: { text: 'Estou a falar com o meu amigo.', say: 'ehs-TOH ah fah-LAR kohm oo MEH-oo ah-MEE-goo', means: 'I am talking with my friend. (Portugal)' } },
      { phrase: { text: 'Estou falando com o meu amigo.', say: 'ehs-TOH fah-LAHN-doo kohm oo MEH-oo ah-MEE-goo', means: 'I am talking with my friend. (Brazil)' } },
      { say: 'Pronouns move too. Brazilians put them first: Me dá um café. Portugal puts them after: Dá-me um café. Likewise Eu te vi, and Vi-te.' },
      {
        check: {
          ask: 'A friend in Lisbon says “Dá-me um minuto.” What does it mean, and what is the shape?',
          replies: ['Give me a minute; the pronoun follows the verb, as in Portugal', 'Give him a minute; it is Brazilian', 'I give a minute; the verb is dar', 'A minute, I give; it is a question'],
          right: 0,
          why: 'Me is attached after the verb, Dá-me, which is the European habit. Brazil would say Me dá um minuto. Both mean give me a minute.',
        },
      },
      {
        lab: {
          title: 'Two cards on the table',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out two breakfast cards: one from Rio, one from Lisbon. Tell me which is which.',
          steps: [
            { do: 'Read both cards', see: 'Rio: café da manhã, suco de laranja, pão com manteiga. Lisbon: pequeno-almoço, sumo de laranja, pão com manteiga. The same breakfast, with different names.' },
            {
              do: 'Find Portugal’s word for juice',
              ask: 'Which word on the Lisbon card means juice?',
              replies: ['suco', 'sumo', 'caldo'],
              right: 1,
              why: 'Sumo is juice in Portugal. Suco is the Brazilian word. Caldo is a broth.',
            },
            {
              do: 'Read a Lisbon friend’s text',
              ask: 'He writes: “Estou a comer.” What is he doing?',
              replies: ['He is eating', 'He is going to eat later', 'He is cooking for guests'],
              right: 0,
              why: 'Estou a comer is the Portuguese way to say I am eating, a plus the infinitive. A Brazilian says estou comendo.',
            },
            {
              do: 'Hear the sounds',
              ask: 'A voice says “dia” as DEE-uh, with a hard d. Whose Portuguese is it most likely?',
              replies: ['Brazil’s', 'Portugal’s', 'It cannot be told'],
              right: 1,
              why: 'In most of Brazil the d before an ee sound turns into a j: JEE-uh. Portugal keeps a plain d. It is one of the quickest ways to tell the two apart.',
            },
            {
              do: 'Choose your own',
              ask: 'You are going to live in Rio. Which should you learn to speak first?',
              replies: ['Brazilian Portuguese, and learn to read the other', 'European Portuguese', 'Both at once'],
              right: 0,
              why: 'Learn the one you will hear every day. The two are close enough that reading the other comes quickly, and people always understand a learner.',
            },
          ],
          record: 'Write three pairs of words (Brazil and Portugal) you learned today.',
          after: 'Muito bem. You read both cards without a dictionary. That is half the battle.',
        },
      },
      {
        say: 'Sounds differ too. Portugal drops or swallows unstressed vowels, so pequeno sounds like p’KEH-noo, and the s at the end of a word can sound like sh.',
        board: {
          title: 'Two musics',
          lines: [
            'BR: vowels open, d and t before ee become j and ch',
            'PT: vowels swallowed; pequeno ≈ p’KEH-noo',
            'PT: final s sounds like sh (mais ≈ maish)',
            'Rio: final s also sounds like sh',
          ],
        },
      },
      { say: 'The Brazilian voice you hear in this room reads the Portugal lines the Brazilian way. For the true sound, listen to a speaker from Lisbon or Porto.' },
      { say: 'When in doubt, ask: Como se diz isso em Portugal? Or No Brasil a gente fala… People love explaining their own words.' },
      { speak: { text: 'Posso usar o banheiro?', say: 'POH-soo oo-ZAR oo bahn-YAY-roo', means: 'May I use the restroom? (Brazil)' } },
      { speak: { text: 'Me dá um café, por favor.', say: 'mee DAH oom kah-FEH por fah-VOR', means: 'Give me a coffee, please. (Brazil)' } },
      { speak: { text: 'Eu quero um suco de laranja.', say: 'EH-oo KEH-roo oom SOO-koo jee lah-RAHN-zhuh', means: 'I want an orange juice. (Brazil)' } },
      { say: 'Spelling got closer after a 1990 agreement. A few differences remain, such as Antônio in Brazil against António in Portugal. Reading either is easy.' },
      { translate: { ask: 'Write in Portuguese (Brazil): I take the bus.', accept: ['Eu pego o ônibus.', 'pego o ônibus', 'eu vou de ônibus', 'vou de ônibus', 'eu tomo o ônibus', 'tomo o ônibus', 'eu pego ônibus', 'pego ônibus'], hint: 'Eu pego o …' } },
      { translate: { ask: 'Write in Portuguese (Brazil): Where is the restroom?', accept: ['Onde fica o banheiro?', 'onde é o banheiro', 'onde está o banheiro', 'cadê o banheiro', 'onde tem um banheiro'], hint: 'Onde … o banheiro?' } },
      {
        listen: {
          text: 'Vou de autocarro para o trabalho.',
          ask: 'Which country’s Portuguese is this?',
          replies: ['Portugal’s', 'Brazil’s', 'Neither one'],
          right: 0,
          why: 'Autocarro is Portugal’s word for bus. In Brazil it would be ônibus. Everything else in the sentence is the same in both places.',
        },
      },
      { pause: PAUSE_3 },
      {
        note: {
          prompt: 'Write three things that differ between Brazil and Portugal and one thing you expect to be the same.',
          example: 'Bus: ônibus and autocarro. Estou comendo and estou a comer. Dia: JEE-uh and DEE-uh. The grammar of the past is the same.',
        },
      },
      { say: 'Angola and Mozambique follow Portugal’s spelling and many of its words. Still, the wall is thin: speak what you learned and you will be understood.' },
    ],
    recap: [
      'Words differ: ônibus and autocarro, trem and comboio, celular and telemóvel, suco and sumo, café da manhã and pequeno-almoço.',
      'Brazil says estou falando; Portugal says estou a falar. Brazil puts the pronoun first: me dá; Portugal after: dá-me.',
      'Sounds: Brazil says JEE-uh for dia and keeps its vowels open; Portugal swallows unstressed vowels and sounds s as sh.',
      'Be careful with rapariga and camisola. Learn the Portuguese of the place you will live and read the other.',
    ],
    words: [
      { term: 'ônibus', means: 'bus (Brazil)', say: 'OH-nee-boos' },
      { term: 'autocarro', means: 'bus (Portugal)', say: 'ow-toh-KAH-hoo' },
      { term: 'trem', means: 'train (Brazil)', say: 'TRAYN (nasal)' },
      { term: 'comboio', means: 'train (Portugal)', say: 'kohm-BOY-oo' },
      { term: 'celular', means: 'mobile phone (Brazil)', say: 'seh-loo-LAR' },
      { term: 'telemóvel', means: 'mobile phone (Portugal)', say: 'teh-leh-MAW-vehw' },
      { term: 'suco', means: 'juice (Brazil)', say: 'SOO-koo' },
      { term: 'sumo', means: 'juice (Portugal)', say: 'SOO-moo' },
      { term: 'banheiro', means: 'restroom (Brazil)', say: 'bahn-YAY-roo' },
      { term: 'casa de banho', means: 'restroom (Portugal)', say: 'KAH-zuh jee BAHN-yoo' },
      { term: 'café da manhã', means: 'breakfast (Brazil)', say: 'kah-FEH dah mahn-YAHN' },
      { term: 'pequeno-almoço', means: 'breakfast (Portugal)', say: 'peh-KEH-noo ahw-MOH-soo' },
    ],
    homework: {
      deed: 'Hear the same sentence in Brazilian and Portuguese voices and compare',
      how: 'Find a short video or song from Brazil and one from Portugal (a news clip, a vlog, a song). Write down three words that differ from what you learned, and describe two sound differences you can hear. Look up any of the new words and add them to your list.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'port302-4',
    title: 'A real conversation: a bate-papo with no hurry',
    minutes: 14,
    goals: [
      'Keep a conversation going with questions and reactions',
      'Recover when you do not understand or lack a word',
      'Hold a bate-papo of about ten minutes in your own words',
    ],
    steps: [
      {
        say: 'Bom dia! This is the last lesson of the series, and the plan is simple: we talk. Caetano is at the table, and nobody is in a hurry.',
        board: {
          title: 'PORT 302 · Lesson 4: A bate-papo',
          lines: [
            'Open: E aí? Tudo bem?',
            'Answer with a detail, then ask back: E você?',
            'React: Nossa! Sério? Que legal!',
            'Stuck? Repeat, slow down, ask for the word',
          ],
        },
      },
      { say: 'A bate-papo is a chat: bate is to hit, papo is a bit of talk. The point is not facts. It is to be together, and a silence is no failure.' },
      {
        say: 'Good talk has a rhythm: you answer, add one detail, and ask back. A one-word answer is a closed door. A detail and a question is an open one.',
        board: {
          title: 'The rhythm',
          lines: [
            'Answer + one detail + a question back',
            'Eu fui ao parque. E você, o que fez?',
            'Not: Fui ao parque. (and then silence)',
            'Ask: Por quê? Como foi? E depois?',
          ],
        },
      },
      { phrase: { text: 'E você, o que acha?', say: 'ee voh-SEH oo kee AH-shuh', means: 'And you, what do you think?' } },
      { say: 'Next, reactions. A listener who says nothing sounds bored. Brazilians react out loud, and the small sounds matter as much as the words.' },
      {
        say: 'Here are the reactions you will use every day. Pick the one that fits the feeling, and say it with your face.',
        board: {
          title: 'Reactions',
          lines: [
            'Nossa! — Wow!',
            'Sério? — Really?',
            'Que legal! — How cool!',
            'Que pena! — What a shame!',
            'Imagina! — Not at all! / Imagine that!',
          ],
        },
      },
      { phrase: { text: 'Nossa, que legal!', say: 'NOH-suh kee leh-GAHW', means: 'Wow, how cool!' } },
      { speak: { text: 'Deixa eu pensar um minutinho.', say: 'DAY-shuh EH-oo payn-SAR oom mee-noo-CHEEN-yoo (nasal)', means: 'Let me think for a moment.' } },
      { speak: { text: 'Nossa, que pena!', say: 'NOH-suh kee PEH-nuh', means: 'Oh, what a shame!' } },
      {
        check: {
          ask: 'Your friend says “Perdi o ônibus e cheguei atrasado.” Which reaction fits?',
          replies: ['Que legal!', 'Nossa, que pena!', 'Imagina!'],
          right: 1,
          why: 'Missing the bus and being late is bad news, so Que pena. Que legal is for good news, and imagina is for a thank-you or a surprise.',
        },
      },
      {
        check: {
          ask: 'A friend says: “Eu fui à praia ontem.” Which reply keeps the talk going best?',
          replies: ['Ah.', 'Que legal! E como foi?', 'Praia.', 'Eu não sei.'],
          right: 1,
          why: 'It reacts and asks a follow-up. A one-word reply, or none, closes the door. Como foi? is the simplest follow-up there is.',
        },
      },
      {
        say: 'Now the hard part: getting stuck. You will miss a sentence or lack a word. This is normal, and the fix is a sentence, not an apology.',
        board: {
          title: 'When you are stuck',
          lines: [
            'Pode repetir, por favor? — Can you repeat?',
            'Pode falar mais devagar? — Can you slow down?',
            'Como se diz “…” em português? — How do you say…?',
            'Deixa eu pensar um minutinho. — Let me think.',
            'Quer dizer que…? — Do you mean that…?',
          ],
        },
      },
      { phrase: { text: 'Pode repetir, por favor?', say: 'POH-jee heh-peh-CHEER por fah-VOR', means: 'Can you repeat that, please?' } },
      { phrase: { text: 'Como se diz “umbrella” em português?', say: 'KOH-moo see JEES “umbrella” ayn pohr-too-GAYS (nasal)', means: 'How do you say “umbrella” in Portuguese?' } },
      { speak: { text: 'Pode falar mais devagar?', say: 'POH-jee fah-LAR MYS jee-vah-GAR', means: 'Can you speak more slowly?' } },
      { say: 'When you lack a word, go around it: é aquilo que a gente usa quando chove, the thing we use when it rains. People will give you the word.' },
      { say: 'Last tip: a ten-minute chat is just one small turn after another. Do not plan a speech. Take one turn, then the next, and let Caetano do his half.' },
      {
        lab: {
          title: 'A real bate-papo with Caetano',
          at: 2,
          intro: 'Come to the boteco table. Caetano pulls out a stool. This time we just talk. I will be quiet. Choose what you would say.',
          steps: [
            {
              do: 'Answer his greeting',
              ask: 'Caetano: “E aí! Tudo bem? Senta aí!” What do you say?',
              replies: ['Boa noite, senhor.', 'Tudo ótimo! E você?', 'Tchau, até logo.'],
              right: 1,
              why: 'A friend’s casual E aí gets a warm answer and a question back. The first is too formal, and tchau is goodbye.',
            },
            {
              do: 'Tell him about your weekend',
              ask: 'Caetano: “O que você fez no fim de semana?” Which reply is best?',
              replies: ['Nada.', 'Eu fazer parque.', 'Fui ao parque com uns amigos. E você?'],
              right: 2,
              why: 'It gives a past-tense answer, one detail and a question back. Nada closes the door and the second is not grammatical.',
            },
            { do: 'Hear a sentence you missed', see: 'Caetano says something fast about a show, and you only catch the word “banda”. He waits, smiling, with his coffee.' },
            {
              do: 'Ask him to repeat',
              ask: 'Which reply works best?',
              replies: ['Desculpa, pode repetir mais devagar?', 'Sorry, what?', 'Sim, sim (and nod)'],
              right: 0,
              why: 'A complete request in Portuguese, polite and short, gets you what you need. Nodding without understanding only delays the problem.',
            },
            {
              do: 'Lack a word',
              ask: 'You want to say “umbrella” and cannot. What do you do?',
              replies: ['Say it in English and stop talking', 'Change the subject', 'Ask: Como se diz “umbrella” em português?'],
              right: 2,
              why: 'Asking gets you the word (guarda-chuva) and you keep the talk. Changing the subject would hide the problem.',
            },
            {
              do: 'React to his news',
              ask: 'Caetano: “Choveu e eu perdi o ônibus!” What do you say?',
              replies: ['Que legal!', 'Nossa, que pena!', 'Eu também gosto.'],
              right: 1,
              why: 'Bad news calls for Que pena. Que legal would be a joke, and Eu também gosto does not answer him.',
            },
          ],
          record: 'Write the one sentence you most want to be able to say when you are stuck, in Portuguese.',
          after: 'Muito bem. See how little you needed to know, and how much you did with it?',
        },
      },
      { say: 'You now have a whole toolbox: a right you, a filler, a diminutive, an idiom, a reaction. Put them in your next real chat, one at a time.' },
      { say: 'Closing matters too. Do not just stop. Say it was good, say a gente se fala (we will talk), and say goodbye. Then you leave a friend, not a gap.' },
      { phrase: { text: 'Foi ótimo conversar com você!', say: 'FOY AW-chee-moo kohn-vehr-SAR kohm voh-SEH', means: 'It was great talking with you!' } },
      { speak: { text: 'Foi ótimo! A gente se fala. Tchau!', say: 'FOY AW-chee-moo. ah ZHAYN-chee see FAH-luh. CHOW', means: 'That was great! We will talk. Bye!' } },
      { say: 'Speak slowly if you need to. Caetano is in no hurry, and neither is anyone who truly wants to talk with you.' },
      { translate: { ask: 'Write in Portuguese: Could you repeat that, please?', accept: ['Pode repetir, por favor?', 'você pode repetir, por favor', 'o senhor pode repetir, por favor', 'a senhora pode repetir, por favor', 'pode repetir', 'poderia repetir, por favor', 'você poderia repetir, por favor', 'o senhor poderia repetir, por favor', 'a senhora poderia repetir, por favor', 'pode repetir isso, por favor', 'poderia repetir isso, por favor'], hint: 'Pode … por favor?' } },
      { translate: { ask: 'Write in Portuguese: How do you say “umbrella” in Portuguese?', accept: ['Como se diz “umbrella” em português?', 'como se diz umbrella em português', 'como se diz "umbrella" em português', 'como se diz umbrella em portugues', 'como é que se diz umbrella em português', 'como se fala umbrella em português', 'como se diz umbrella em portugues'], hint: 'Como se … em português?' } },
      {
        listen: {
          text: 'Nossa, que pena! Posso te ajudar?',
          ask: 'How does she react, and what does she offer?',
          replies: ['She is sorry about the news and offers to help', 'She is excited and offers a drink', 'She is angry and refuses to help'],
          right: 0,
          why: 'Nossa, que pena is what a shame, a sympathetic reaction. Posso te ajudar is can I help you. She offers help.',
        },
      },
      {
        code: {
          title: 'Write your bate-papo',
          kind: 'write',
          prompt: 'In Portuguese, write six to ten sentences of a chat with Caetano about your weekend. Greet him, tell what you did (past tense), react, ask him two questions, and say goodbye.',
          starter: 'Oi, Caetano!',
          tests: [
            { name: 'Six to ten sentences', sentences: [6, 10] },
            { name: 'At least two questions', count: '\\?', min: 2 },
            { name: 'A past-tense verb (fui, fiz, comi, joguei, assisti, vi, tive)', uses: '(^|[^\\wÀ-ÿ])(fui|fiz|comi|assisti|vi|tive|vimos|fomos|foi|fez|teve|dormi|li|ouvi|bebi|corri|conheci|estive|disse|saí|perdi|[\\wÀ-ÿ]{3,}(ei|aram|eu)|[\\wÀ-ÿ]{2,}iu|(?!estou(?![\\wÀ-ÿ]))[\\wÀ-ÿ]{3,}ou)(?![\\wÀ-ÿ])', flags: 'i' },
            { name: 'A reaction (Nossa, Sério, Que legal, Que pena)', uses: '(nossa|s[ée]rio|que legal|que pena)', flags: 'i' },
            { name: 'A filler (né, então, aí, tipo, pois é)', uses: '((^|[^\\wÀ-ÿ])(né|aí)(?![\\wÀ-ÿ])|\\bentão|\\btipo\\b|pois é)', flags: 'i' },
          ],
          hints: [
            'Greet him and answer: Oi, Caetano! Tudo ótimo, e você?',
            'Tell one thing in the past: Fui ao parque com uns amigos, né. Then ask him: E você, o que fez?',
            'React and say goodbye: Nossa, que legal! Foi ótimo conversar com você.',
          ],
          solution: 'Oi, Caetano! Tudo ótimo, e você? No sábado fui ao parque com uns amigos, né, e a gente comeu pão de queijo. E você, o que fez? Sério? Você foi ao show? Que legal! Foi ótimo conversar com você. Até mais!',
          review: 'The professor looks for a conversation that moves: a greeting, a past-tense answer with a detail, a reaction, questions back and a goodbye, with a natural filler or two.',
          after: 'Parabéns. That is a bate-papo. You are the one who wrote it, and that matters most.',
        },
      },
      { pause: PAUSE_4 },
      {
        explain: {
          ask: 'In your own words, what do you do when you do not understand something in a conversation?',
          look: ['repeat', 'slow', 'ask', 'word', 'around', 'pode', 'como se diz'],
          model: 'I do not pretend to understand. I ask Pode repetir, por favor? or Pode falar mais devagar? If I lack a word, I ask Como se diz … em português? or I describe it in other words and keep going.',
        },
      },
      { say: 'Parabéns! You can read Brazil and talk with it. Now find a real person, even once a week, and bate um papo. That is how the language becomes yours.' },
    ],
    recap: [
      'A good turn is an answer, one detail and a question back: Fui ao parque. E você?',
      'React out loud: Nossa, Sério?, Que legal!, Que pena!, Imagina!',
      'When stuck: Pode repetir, por favor? Pode falar mais devagar? Como se diz … em português? Deixa eu pensar um minutinho.',
      'End well: say it was good, that you will talk again, and say goodbye.',
    ],
    words: [
      { term: 'bate-papo', means: 'a chat', say: 'BAH-chee PAH-poo' },
      { term: 'nossa', means: 'wow', say: 'NOH-suh' },
      { term: 'sério', means: 'really, seriously', say: 'SEH-ree-oo' },
      { term: 'que legal', means: 'how cool', say: 'kee leh-GAHW' },
      { term: 'que pena', means: 'what a shame', say: 'kee PEH-nuh' },
      { term: 'imagina', means: 'not at all; imagine that', say: 'ee-mah-ZHEE-nuh' },
      { term: 'pode repetir?', means: 'can you repeat?', say: 'POH-jee heh-peh-CHEER' },
      { term: 'mais devagar', means: 'more slowly', say: 'MYS jee-vah-GAR' },
      { term: 'como se diz…?', means: 'how do you say…?', say: 'KOH-moo see JEES' },
      { term: 'deixa eu pensar', means: 'let me think', say: 'DAY-shuh EH-oo payn-SAR' },
      { term: 'quer dizer', means: 'it means; do you mean', say: 'kehr jee-ZEHR' },
      { term: 'a gente se fala', means: 'we will talk', say: 'ah ZHAYN-chee see FAH-luh' },
    ],
    homework: {
      deed: 'Have a real ten-minute conversation in Portuguese, or record yourself',
      how: 'Find a Portuguese speaker (a tutor, a language partner on an exchange app, a friend, a neighbor) and chat for ten minutes. Use the rhythm, three reactions and two ways to recover. If no one is free, record yourself talking for ten minutes to an imagined friend, then listen back and note three things to fix.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'port302-5',
    title: 'Switching registers: from o senhor to você',
    minutes: 12,
    goals: [
      'Switch from o senhor to você when someone invites you to',
      'Keep your pronouns and possessives consistent in one conversation',
      'Ask for a phone number politely in two registers',
    ],
    steps: [
      {
        say: 'Boa tarde! Unit 1 gave you the tools. Unit 2 is practice, and we start where real talk gets tricky: the you changes in the middle of a conversation.',
        board: {
          title: 'PORT 302 · Lesson 5: When the you changes',
          lines: [
            'Start safe: o senhor / a senhora',
            'Hear the invitation: Pode me chamar de você',
            'Switch, and stay switched',
            'Keep the pronouns consistent',
          ],
        },
      },
      { say: 'In life the right you is not fixed. You begin respectful, and a warm person says: relax, call me você. Now you must switch, and switch cleanly.' },
      { say: 'The rule is simple: the older or higher person offers the switch. You never ask a grandmother to drop the senhora. You wait, then accept.' },
      { phrase: { text: 'Pode me chamar de você.', say: 'POH-jee mee shah-MAR jee voh-SEH', means: 'You can call me você. (an invitation to drop the senhor)' } },
      { phrase: { text: 'Não precisa me chamar de senhora.', say: 'NOWN preh-SEE-zuh mee shah-MAR jee seen-YOH-ruh (nasal)', means: 'You do not need to call me senhora.' } },
      {
        check: {
          ask: 'Dona Maria, about seventy, says: “Não precisa me chamar de senhora, não.” What do you do?',
          replies: ['Keep saying a senhora to be safe', 'Switch to você and say Dona Maria, with a thank-you', 'Drop her title and use only her first name with tu'],
          right: 1,
          why: 'She offered, so take it. Dona plus her name keeps the warmth and você is easy. Keeping senhora ignores her gift, and tu with no title is too much.',
        },
      },
      {
        say: 'How do you know when you may switch? Listen for the invitation. If nobody offers and you are unsure, you can simply ask how to address the person.',
        board: {
          title: 'Reading the invitation',
          lines: [
            'Pode me chamar de você → switch to você',
            'Pode me tratar por tu → you may use tu; você is still fine',
            'Nothing said → stay with o senhor / a senhora',
            'Unsure? Como posso chamar o senhor?',
          ],
        },
      },
      {
        say: 'Notice what survives the switch. The title often stays: Dona Maria, Seu João. Only the you slides from senhora to você; the verb stays the same.',
        board: {
          title: 'After the invitation',
          lines: [
            'A senhora quer sentar? → Você quer sentar, Dona Maria?',
            'O senhor mora aqui? → Você mora aqui, Seu João?',
            'The title stays; the you softens',
            'The verb is still the ele / ela form',
          ],
        },
      },
      { speak: { text: 'Obrigado, Dona Maria. Você mora aqui há muito tempo?', say: 'oh-bree-GAH-doo DOH-nuh mah-REE-uh. voh-SEH MOH-ruh ah-KEE ah MWEE-too TAYM-poo (nasal)', means: 'Thank you, Dona Maria. Have you lived here a long time?' } },
      {
        say: 'Classic mistake: mixing forms, o senhor in the first half and teu in the second. People mix in speech; in careful writing, stay consistent.',
        board: {
          title: 'One person, one set',
          lines: [
            'senhor / senhora → o seu, a sua (not teu)',
            'você → seu, sua, te (common in Brazil)',
            'tu → teu, tua, te',
            'Pick one, then keep it',
          ],
        },
      },
      {
        check: {
          ask: 'You speak to an older man with o senhor. Which sentence stays consistent?',
          replies: ['O senhor pode me dar o teu número?', 'O senhor pode me passar o seu número?', 'Tu podes me passar o seu número?'],
          right: 1,
          why: 'O senhor goes with seu. Teu belongs to tu, so the first one breaks the set. The last one starts with tu but ends with seu, so it mixes too.',
        },
      },
      { say: 'Why it matters: a switch signals trust. Missing the invitation keeps people at arm’s length; rushing it before they offer can sound presumptuous.' },
      { phrase: { text: 'O senhor pode me passar o seu número?', say: 'oo seen-YOR POH-jee mee PAH-sar oo SEH-oo NOO-meh-roo', means: 'Could you give me your number? (to a man, formal)' } },
      { phrase: { text: 'Você pode me passar o seu número?', say: 'voh-SEH POH-jee mee PAH-sar oo SEH-oo NOO-meh-roo', means: 'Could you give me your number? (to a friend)' } },
      { say: 'The same sentence in two registers, and only the first word changed. That is the whole trick: build one frame, then swap the you.' },
      { say: 'The same idea holds in writing. A message to an older neighbor starts with Olá, Dona Marta and a senhora; once she writes você back, so do you.' },
      { say: 'Time to practice. Remember: listening comes first. Let the other person lead, then match them.' },
      {
        lab: {
          title: 'Follow the you at the newsstand',
          at: 1,
          intro: 'Come to the newsstand. Dona Zuleide is serving customers all morning, and the you keeps shifting. Your job is to follow it.',
          steps: [
            { do: 'Listen to Seu Armando and Dona Zuleide', see: 'Seu Armando, about seventy: “A senhora tem a revista de ontem?” Dona Zuleide: “Tenho sim. Pode me chamar de você, Seu Armando.”' },
            {
              do: 'Hear his answer',
              ask: 'Seu Armando says “Obrigado, Dona Zuleide. ___ tem o jornal também?” Which fits?',
              replies: ['A senhora', 'Você', 'Vossa Senhoria'],
              right: 1,
              why: 'After her invitation he switches to você and keeps Dona plus her name. Going back to a senhora would undo her kindness.',
            },
            {
              do: 'A student your age walks up',
              ask: 'She says “E aí, tudo bem?” What do you answer?',
              replies: ['Tudo bem, e a senhora?', 'Tudo ótimo! E você?', 'O senhor está bem?'],
              right: 1,
              why: 'Someone your age gets você. A senhora and o senhor would sound as if you were talking to her grandmother.',
            },
            {
              do: 'An elderly man sits down with a paper',
              ask: 'You do not know him. How do you ask if it is his?',
              replies: ['Esse jornal é seu?', 'Esse jornal é do senhor?', 'Esse jornal é teu?'],
              right: 1,
              why: 'Until he invites otherwise, he is o senhor, and a thing that belongs to him is do senhor. Seu is for você, and teu for tu.',
            },
          ],
          record: 'Write the two lines you would say to switch with an older neighbor who invites you.',
          after: 'Ótimo. You followed the you the way a native does, by listening first and choosing second.',
        },
      },
      { say: 'One last point. If someone uses tu with you, you do not have to copy them. Você is always acceptable, and understanding tu is enough.' },
      { speak: { text: 'Pode deixar, Dona Zuleide. Eu te ajudo.', say: 'POH-jee day-SHAR DOH-nuh zoo-LAY-jee. EH-oo chee ah-ZHOO-doo', means: 'Leave it to me, Dona Zuleide. I will help you.' } },
      { speak: { text: 'Que bom que o senhor veio!', say: 'kee BOHM kee oo seen-YOR VEH-yoo (nasal)', means: 'How nice that you came! (to a man, formal)' } },
      { translate: { ask: 'Write in Portuguese: Could you give me your number? (to an older man)', accept: ['O senhor pode me passar o seu número?', 'o senhor pode me dar o seu número', 'o senhor poderia me passar o seu número', 'o senhor poderia me dar o seu número', 'o senhor me passa o seu número', 'o senhor pode me passar seu número', 'o senhor pode me dar seu número'], hint: 'O senhor pode me … o seu …?' } },
      { translate: { ask: 'Write in Portuguese: Dona Maria, do you live here? (after she invites você)', accept: ['Dona Maria, você mora aqui?', 'você mora aqui, Dona Maria', 'Dona Maria, você mora por aqui', 'você mora por aqui, Dona Maria', 'Dona Maria, você mora aqui perto', 'você mora aqui perto, Dona Maria'], hint: 'Dona Maria, você … aqui?' } },
      {
        listen: {
          text: 'Pode me chamar de você, tá?',
          ask: 'What is the speaker doing?',
          replies: ['Asking you to leave', 'Inviting you to say você instead of o senhor', 'Asking what your name is'],
          right: 1,
          why: 'Pode me chamar de você is the classic invitation to drop the formal you. The tá at the end only checks that you agree.',
        },
      },
      { pause: 'Perguntas? Ask me about switching, titles like Dona and Seu, or mixing teu and seu. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write two sentences you would say to an older person before and after they invite you to say você.',
          example: 'Before: O senhor quer sentar? After: Obrigado! Você quer sentar, Seu João?',
        },
      },
      { say: 'Switching well is a small act of respect twice over: you honored them first, then you honored their invitation. Very few learners do both.' },
    ],
    recap: [
      'The older or higher person offers the switch; you wait for Pode me chamar de você, then take it.',
      'The title often stays after the switch (Dona Maria, Seu João); only the you softens, and the verb stays in the ele / ela form.',
      'Keep one set per person: senhor with seu, você with seu or te, tu with teu or te.',
      'Build one sentence frame and swap only the you; it works in every register.',
    ],
    words: [
      { term: 'pode me chamar de', means: 'you can call me (a name)', say: 'POH-jee mee shah-MAR jee' },
      { term: 'precisar', means: 'to need', say: 'preh-see-ZAR' },
      { term: 'passar', means: 'to pass, to hand over, to send', say: 'pah-SAR' },
      { term: 'número', means: 'number', say: 'NOO-meh-roo' },
      { term: 'seu / sua', means: 'your (with você or o senhor)', say: 'SEH-oo / SOO-uh' },
      { term: 'teu / tua', means: 'your (with tu)', say: 'TEH-oo / TOO-uh' },
      { term: 'pode deixar', means: 'leave it to me; no problem', say: 'POH-jee day-SHAR' },
      { term: 'há muito tempo', means: 'for a long time', say: 'ah MWEE-too TAYM-poo (nasal)' },
      { term: 'que bom que…', means: 'how nice that…', say: 'kee BOHM kee (nasal)' },
    ],
    homework: {
      deed: 'Write three short chats that switch from o senhor to você, then say them aloud',
      how: '1. Write three mini conversations of four lines each. In each, an older person starts formal and later invites you to say você.\n2. Underline every you and every your (seu, teu) and check that each person keeps one set.\n3. Read the three chats aloud and record yourself on your phone.\n4. Listen once and fix the line where you stumbled.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'port302-6',
    title: 'Softeners: é que, meio, acho que, sabe',
    minutes: 12,
    goals: [
      'Soften a no with é que and acho que',
      'Hedge a complaint with meio',
      'Place fillers at the joints of a sentence, not everywhere',
    ],
    steps: [
      {
        say: 'Oi! In Unit 1 you met né, então and the little endings. Today you practice the words that cushion a sentence, the way a pianist plays scales.',
        board: {
          title: 'PORT 302 · Lesson 6: Softeners',
          lines: [
            'é que — it is just that (a reason)',
            'meio — kind of, a bit',
            'acho que — I think',
            'sabe — you know',
          ],
        },
      },
      { say: 'Portuguese speakers rarely say a flat no. They cushion it. A learner who says just Não sounds blunt, even angry, though he only meant to be short.' },
      {
        say: 'The cushion has two parts: a softener, then a reason or an offer. É que eu não posso hoje is a soft no. The reason comes after é que.',
        board: {
          title: 'A soft no, in two parts',
          lines: [
            'Blunt: Não posso.',
            'Soft: É que eu não posso hoje.',
            'Softer: Acho que não vai dar.',
            'Warmest: …mas obrigado por convidar!',
          ],
        },
      },
      { phrase: { text: 'É que eu não posso hoje.', say: 'EH kee EH-oo NOWN POH-soo OH-zhee (nasal)', means: 'It is just that I cannot today.' } },
      { say: 'Another cushion is the offer. After a no, give a new time: Mas sábado eu posso. That turns a refusal into a plan, and the other person feels wanted.' },
      { phrase: { text: 'Acho que não vai dar.', say: 'AH-shoo kee NOWN vy DAH (nasal)', means: 'I think it will not work out. (a soft no)' } },
      {
        check: {
          ask: 'A friend invites you to a party, and you cannot go. Which reply is the softest?',
          replies: ['Não.', 'Não vou.', 'Ah, é que eu não posso, mas obrigado por convidar!'],
          right: 2,
          why: 'A softener, a reason and a thank-you. The first two are correct Portuguese but sound cold between friends.',
        },
      },
      {
        say: 'Meio is a hedge too: kind of, a bit. It softens a complaint: A comida está meio fria. Used this way, meio never changes for a woman or a plural.',
        board: {
          title: 'Meio: a gentle complaint',
          lines: [
            'A comida está meio fria. — a bit cold',
            'Estou meio cansado. — a bit tired',
            'Ela está meio triste. — a bit sad',
            'The word meio stays the same',
          ],
        },
      },
      { phrase: { text: 'A comida está meio fria.', say: 'ah koh-MEE-duh ehs-TAH MAY-oo FREE-uh', means: 'The food is a bit cold.' } },
      { say: 'Short answers need cushions too. Tá bom and beleza sound warmer than a bare Tá, which can come out curt.' },
      { speak: { text: 'Estou meio cansado hoje.', say: 'ehs-TOH MAY-oo kahn-SAH-doo OH-zhee (nasal)', means: 'I am a bit tired today.' } },
      {
        say: 'Now the discipline. Fillers belong at the joints, where one thought meets the next. Five in a row sounds nervous. Use one or two a sentence.',
        board: {
          title: 'Too many, or just right',
          lines: [
            'Too many: Tipo, então, né, eu, tipo, gosto, né, de café.',
            'Just right: Então, eu gosto de café, né.',
            'One at the start, one at the end',
            'Silence is not a mistake',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence sounds the most natural?',
          replies: ['Tipo, então, né, eu, tipo, gosto, né, de café.', 'Né né né eu gosto de café.', 'Então, eu gosto de café, né.'],
          right: 2,
          why: 'One filler opens the thought and one closes it. The others pile the fillers up until the sentence is lost.',
        },
      },
      { say: 'Sabe checks that the listener is following, as in a story: Sabe aquele café da esquina? It is a gentle you know, not a test of what he knows.' },
      { phrase: { text: 'Sabe aquele café da esquina?', say: 'SAH-bee ah-KEH-lee kah-FEH dah ees-KEE-nuh', means: 'You know that café on the corner?' } },
      { speak: { text: 'Não, obrigado, é que eu já comi.', say: 'NOWN oh-bree-GAH-doo EH kee EH-oo ZHAH KOH-mee (nasal)', means: 'No, thanks, it is just that I have already eaten.' } },
      { speak: { text: 'Beleza, a gente se fala.', say: 'beh-LEH-zuh ah ZHAYN-chee see FAH-luh (nasal)', means: 'Great, we will talk.' } },
      { say: 'Tone is half of it. A né with a rising voice asks. A né with a falling voice just nods along. Listen for the voice, not only the word.' },
      { say: 'Time to listen like a native. In fast talk, find the facts first, then notice the cushions around them.' },
      {
        lab: {
          title: 'Caetano’s message, unpacked',
          at: 2,
          intro: 'Come to the boteco table. Caetano sent you a text, and you will take it apart to find what he actually means.',
          steps: [
            { do: 'Read his message', see: 'Caetano: “Então, tipo, hoje eu não consigo, né, é que eu tenho prova amanhã. Mas sábado eu tô livre, sabe?”' },
            {
              do: 'Find the facts',
              ask: 'What is he really saying?',
              replies: ['He cannot today because of a test, but is free Saturday', 'He is free today and busy Saturday', 'He wants to cancel for good'],
              right: 0,
              why: 'Take out então, tipo, né and sabe, and you have it: not today, a test tomorrow, free Saturday. The fillers only cushion.',
            },
            {
              do: 'Read the é que',
              ask: 'What does “é que eu tenho prova amanhã” do in his message?',
              replies: ['It gives the reason for his soft no', 'It asks you a question', 'It changes the day to tomorrow'],
              right: 0,
              why: 'É que introduces a reason, an excuse or an explanation. It is the standard cushion after a no.',
            },
            {
              do: 'Answer him',
              ask: 'Which reply is kind, clear and natural?',
              replies: ['Não.', 'Beleza, sábado então! Boa sorte na prova!', 'Tipo, né, então, tá.'],
              right: 1,
              why: 'You accept his offer, repeat the day and wish him luck. The last one is only fillers and says nothing.',
            },
          ],
          record: 'Write one soft no you could really send this week, using é que or acho que.',
          after: 'Muito bem. You read the cushion and the content separately. That is real listening.',
        },
      },
      { say: 'That is the skill: reading the cushion and the content apart. Once you can, fast talk stops sounding like noise.' },
      { say: 'Writing works the same way. One softener at the start, a reason in the middle, and an offer or a thank-you at the end.' },
      { translate: { ask: 'Write in Portuguese: It is just that I have class tomorrow.', accept: ['É que eu tenho aula amanhã.', 'é que tenho aula amanhã', 'é que eu tenho aula amanha', 'é que amanhã eu tenho aula', 'é que eu tenho aula amanhã, sabe'], hint: 'É que … tenho …' } },
      { translate: { ask: 'Write in Portuguese: The coffee is a bit cold.', accept: ['O café está meio frio.', 'o café tá meio frio', 'o cafe esta meio frio', 'o café está um pouco frio', 'o café está meio gelado'], hint: 'O café está … frio.' } },
      {
        listen: {
          text: 'Acho que não vai dar hoje, sabe?',
          ask: 'What does the speaker mean?',
          replies: ['Yes, I will be there at once', 'Probably not today, I am afraid', 'What time is it today?'],
          right: 1,
          why: 'Acho que não vai dar is the soft way to say it probably will not work out. The sabe at the end just checks you understand.',
        },
      },
      { pause: 'Perguntas? Ask me about é que, meio, sabe, or how many fillers are too many. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write one blunt sentence in Portuguese, then rewrite it with a softener and a reason.',
          example: 'Blunt: Não posso. Soft: Ah, é que eu não posso hoje, desculpa.',
        },
      },
    ],
    recap: [
      'A soft no has two parts: a softener (é que, acho que) and then a reason or an offer.',
      'Meio hedges a complaint and never changes its ending: ela está meio triste.',
      'Fillers go at the joints of a thought; one or two a sentence is warmth, five is a tic.',
      'To find the facts in fast talk, mentally take out the fillers and read what is left.',
    ],
    words: [
      { term: 'é que', means: 'it is just that (introduces a reason)', say: 'EH kee' },
      { term: 'acho que', means: 'I think that', say: 'AH-shoo kee' },
      { term: 'meio', means: 'kind of, a bit', say: 'MAY-oo' },
      { term: 'sabe', means: 'you know (do you follow?)', say: 'SAH-bee' },
      { term: 'vai dar', means: 'it will work out', say: 'vy DAH' },
      { term: 'beleza', means: 'okay, great', say: 'beh-LEH-zuh' },
      { term: 'tô livre', means: 'I am free', say: 'TOH LEE-vree' },
      { term: 'prova', means: 'test, exam', say: 'PROH-vuh' },
      { term: 'boa sorte', means: 'good luck', say: 'BOH-uh SOR-chee' },
    ],
    homework: {
      deed: 'Send one real message in Portuguese with a soft no and a reason',
      how: '1. Think of one thing you could politely say no to this week (an invitation, a favor, a second helping).\n2. Write the reply in Portuguese with a softener (é que or acho que), a reason and a thank-you.\n3. Say it aloud twice, then send it to a Portuguese-speaking friend or tutor, or save it in a notes file.\n4. Keep the message to show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'port302-7',
    title: 'Little endings and idioms in action',
    minutes: 13,
    goals: [
      'Build diminutives correctly, including spelling changes and plurals',
      'Tell a warm diminutive from a teasing one',
      'Use four idioms in a sentence of your own',
    ],
    steps: [
      {
        say: 'Boa noite! Unit 1 showed you -inho and a few idioms. Tonight you build them yourself, with all the traps: spelling, plurals and tone.',
        board: {
          title: 'PORT 302 · Lesson 7: Endings in action',
          lines: [
            'Ends in o, a or e: -inho / -inha',
            'Ends in a stressed vowel, nasal or consonant: -zinho',
            'Spelling: c→qu, g→gu',
            'Plurals: pãezinhos, cafezinhos',
          ],
        },
      },
      { say: 'The rule you know: a word ending in an unstressed o, a or e drops it and takes -inho or -inha. Gato, gatinho. Casa, casinha. Leite, leitinho.' },
      { say: 'Second trap: spelling. A hard c or g would turn soft before an i, so it takes a letter: pouco becomes pouquinho and amigo becomes amiguinho.' },
      { say: 'Why does Portuguese love diminutives? They turn a plain request into a favor between friends. Um minutinho sounds warmer than um minuto.' },
      { phrase: { text: 'Só um pouquinho, por favor.', say: 'SOH oom poh-KEEN-yoo por fah-VOR', means: 'Just a little bit, please.' } },
      { phrase: { text: 'Meu amiguinho chegou.', say: 'MEH-oo ah-mee-GEEN-yoo sheh-GOH', means: 'My little friend has arrived.' } },
      {
        say: 'Third: a word ending in a stressed vowel, a nasal or a consonant takes -zinho after the whole word. Café, cafezinho. Pão, pãozinho. Papel, papelzinho.',
        board: {
          title: '-zinho: add it to the whole word',
          lines: [
            'café → cafezinho · pé → pezinho',
            'pão → pãozinho · mãe → mãezinha',
            'papel → papelzinho · mulher → mulherzinha',
            'Plural: both parts — pãezinhos, cafezinhos',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the correct diminutive of “pão”, bread roll, in the plural?',
          replies: ['pãozinhos', 'pãezinhos', 'pãinhos'],
          right: 1,
          why: 'The plural of pão is pães, and in the diminutive both parts take the plural: pãezinhos. Pãozinho is the singular.',
        },
      },
      { say: 'Let us test the rules on real words, with no list in front of you.' },
      {
        lab: {
          title: 'Make the diminutive',
          at: 0,
          intro: 'Come to the demonstration table. I have five cards with words on them. You will build the right little word for each.',
          steps: [
            {
              do: 'Turn over the first card: casa',
              ask: 'How do you make a small, cozy house?',
              replies: ['casazinha', 'casinha', 'casainha'],
              right: 1,
              why: 'Casa ends in an unstressed a, so you drop it and add -inha: casinha.',
            },
            {
              do: 'Turn over the second card: pouco',
              ask: 'How do you say “a tiny bit”?',
              replies: ['poucinho', 'pouquinho', 'pouzinho'],
              right: 1,
              why: 'The c would sound like an s before i, so it becomes qu to keep the hard sound: pouquinho.',
            },
            {
              do: 'Turn over the third card: café',
              ask: 'How do you make a friendly cup of coffee?',
              replies: ['cafezinho', 'cafeinho', 'cafinho'],
              right: 0,
              why: 'Café ends in a stressed vowel, so it keeps all its letters and takes -zinho: cafezinho.',
            },
            { do: 'Turn over the fourth card: agora', see: 'The card reads agorinha, right now, in a minute. Diminutives work on adverbs too: agorinha, rapidinho, devagarinho, pertinho. They soften a time or a distance.' },
            {
              do: 'Turn over the last card: irmão',
              ask: 'How do you say “little brother”?',
              replies: ['irmãozinho', 'irmãinho', 'irmanzinho'],
              right: 0,
              why: 'Irmão ends in a nasal, so it takes -zinho: irmãozinho. In the plural, irmãozinhos.',
            },
          ],
          record: 'Write the diminutive of three words from your own day.',
          after: 'Isso mesmo. Now you can build any little word you meet, not just the ones in a list.',
        },
      },
      { say: 'Notice the pattern: the last letter of the word tells you which ending to use. Look there first, every time.' },
      {
        say: 'Now tone. Most diminutives show affection, not size. But the ending can tease: Ele é bonitinho can mean cute, or a bit too pleased with himself.',
        board: {
          title: 'Warm, or teasing?',
          lines: [
            'Um cafezinho? — warm, friendly',
            'Um minutinho — soft request',
            'Bonitinho… — can be a gentle jab',
            'The face and voice decide',
          ],
        },
      },
      { say: 'Rule for a learner: use diminutives for food, time and family, where they are safe and warm. Skip them for looks or work until you hear the tone.' },
      { say: 'A last trap: names. João becomes Joãozinho and Zé becomes Zezinho. For a child or a friend it is affection; for your boss, never.' },
      {
        say: 'Idioms next. Four more to join the ones you know. Each is learned as one piece, because word for word they make no sense.',
        board: {
          title: 'Four idioms',
          lines: [
            'tirar de letra — to handle it with ease',
            'ficar de molho — to stay in and rest',
            'pagar mico — to embarrass yourself',
            'engolir sapo — to put up with something unpleasant',
          ],
        },
      },
      { say: 'A safety rule for idioms: use one only when you are sure of its feeling. A wrong idiom is funnier than a plain word, and not in a good way.' },
      { phrase: { text: 'Essa prova eu tiro de letra.', say: 'EH-suh PROH-vuh EH-oo CHEE-roo jee LEH-truh', means: 'I will handle that test with ease.' } },
      { phrase: { text: 'Estou de molho hoje.', say: 'ehs-TOH jee MOH-lyoo OH-zhee', means: 'I am staying in to rest today.' } },
      { speak: { text: 'Paguei mico na frente de todo mundo.', say: 'pah-GAY MEE-koo nah FRAYN-chee jee TOH-doo MOON-doo (nasal)', means: 'I embarrassed myself in front of everyone.' } },
      { speak: { text: 'Tive que engolir sapo no trabalho.', say: 'CHEE-vee kee ayn-goh-LEER SAH-poo noo trah-BAHL-yoo (nasal)', means: 'I had to put up with something unpleasant at work.' } },
      {
        check: {
          ask: 'A friend says “Estou de molho, gripado.” What is she doing?',
          replies: ['Soaking in a bath', 'Staying home to rest because she is sick', 'Cooking a stew'],
          right: 1,
          why: 'Ficar de molho means to stay in and rest, often when sick or hurt. The words about soaking are only the picture behind it.',
        },
      },
      { speak: { text: 'Um minutinho, já volto.', say: 'oom mee-noo-CHEEN-yoo ZHAH VOHL-too', means: 'Just a moment, I will be right back.' } },
      { translate: { ask: 'Write in Portuguese: Just a little coffee, please.', accept: ['Só um cafezinho, por favor.', 'só um cafezinho por favor', 'um cafezinho, por favor', 'só um pouquinho de café, por favor', 'um pouquinho de café, por favor', 'só um cafezinho, por gentileza', 'um cafezinho por favor'], hint: 'Só um …, por favor.' } },
      { translate: { ask: 'Write in Portuguese: I will handle it with ease.', accept: ['Eu tiro de letra.', 'tiro de letra', 'eu tiro isso de letra', 'isso eu tiro de letra', 'eu tiro de letra isso', 'tiro isso de letra'], hint: 'Eu tiro de …' } },
      {
        listen: {
          text: 'Paguei mico ontem, nossa!',
          ask: 'What happened to the speaker?',
          replies: ['They won a prize yesterday', 'They embarrassed themselves yesterday', 'They bought a monkey'],
          right: 1,
          why: 'Pagar mico is an idiom for embarrassing yourself. Mico is also a small monkey, but nobody hears that here.',
        },
      },
      { pause: 'Perguntas? Ask me about -inho and -zinho, spelling changes, plurals or the idioms. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write a sentence of your own with one diminutive and one of the four new idioms.',
          example: 'Estou de molho hoje, só quero um cafezinho e um filme.',
        },
      },
    ],
    recap: [
      'Unstressed o, a or e: drop it and add -inho or -inha; a hard c or g gains a letter (pouquinho, amiguinho).',
      'Stressed vowel, nasal or consonant: add -zinho to the whole word (cafezinho, pãozinho); the plural marks both parts.',
      'Diminutives usually mean affection; the same ending can tease, so use them for food, time and family first.',
      'Tirar de letra, ficar de molho, pagar mico and engolir sapo are learned as whole pieces.',
    ],
    words: [
      { term: 'pouquinho', means: 'a tiny bit', say: 'poh-KEEN-yoo' },
      { term: 'amiguinho', means: 'little friend', say: 'ah-mee-GEEN-yoo' },
      { term: 'pãozinho', means: 'little bread roll', say: 'pown-ZEEN-yoo (nasal)' },
      { term: 'agorinha', means: 'right now, in a moment', say: 'ah-goh-REEN-yuh' },
      { term: 'rapidinho', means: 'real quick', say: 'hah-pee-JEEN-yoo' },
      { term: 'tirar de letra', means: 'to handle with ease', say: 'chee-RAR jee LEH-truh' },
      { term: 'ficar de molho', means: 'to stay in and rest', say: 'fee-KAR jee MOH-lyoo' },
      { term: 'pagar mico', means: 'to embarrass yourself', say: 'pah-GAR MEE-koo' },
      { term: 'engolir sapo', means: 'to swallow something unpleasant', say: 'ayn-goh-LEER SAH-poo (nasal)' },
      { term: 'bonitinho', means: 'cute (can tease)', say: 'boh-nee-CHEEN-yoo' },
    ],
    homework: {
      deed: 'Write ten diminutives and four idiom sentences, then say them aloud',
      how: '1. Write ten words from your own day (food, places, people) and build the diminutive of each, checking the spelling rule.\n2. Make the plural of three of them.\n3. Write one sentence for each idiom: tirar de letra, ficar de molho, pagar mico, engolir sapo.\n4. Read them aloud and check each diminutive in a dictionary such as Dicio.',
      link: 'https://www.dicio.com.br',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'port302-8',
    title: 'Reading and translating between two shores',
    minutes: 13,
    goals: [
      'Rewrite a message from Portugal for a Brazilian reader',
      'Spot the words that change meaning between the two countries',
      'Choose between ingresso, passagem and bilhete',
    ],
    steps: [
      {
        say: 'Bom dia! You know the two shores speak differently. Today you practice the skill that uses it: reading one side and writing it for the other.',
        board: {
          title: 'PORT 302 · Lesson 8: Two shores, one message',
          lines: [
            'Words: autocarro / ônibus',
            'Grammar: estou a ler / estou lendo',
            'Pronouns: dá-me / me dá',
            'Careful words with a second meaning',
          ],
        },
      },
      { say: 'Here is a real task. A friend in Lisbon sends a text, and you show it to a Brazilian friend. You turn it into Brazilian Portuguese, line by line.' },
      { say: 'First, a reminder: neither side is wrong. Brazil and Portugal each have a full, correct Portuguese. Translating between them is a courtesy.' },
      {
        say: 'Work in three passes. First swap the vocabulary. Second, change the grammar. Third, move the pronouns. Always in that order, and the job gets easy.',
        board: {
          title: 'Three passes',
          lines: [
            '1. Vocabulary: comboio → trem',
            '2. Grammar: estou a esperar → estou esperando',
            '3. Pronouns: dá-me → me dá',
            'Then read it aloud once',
          ],
        },
      },
      { phrase: { text: 'Estou a esperar o comboio.', say: 'ehs-TOH ah ehs-peh-RAR oo kohm-BOY-oo', means: 'I am waiting for the train. (Portugal)' } },
      { phrase: { text: 'Estou esperando o trem.', say: 'ehs-TOH ehs-peh-RAHN-doo oo TRAYN (nasal)', means: 'I am waiting for the train. (Brazil)' } },
      { say: 'Next, a trap that is easy to miss: three words for a ticket. In Portugal a bilhete serves for a train, a bus or a show. In Brazil the words split.' },
      {
        say: 'In Brazil a passagem is a travel ticket: bus, plane or train. An ingresso is for a show or a match. A bilhete is mostly a note or lottery ticket.',
        board: {
          title: 'Ticket, in three words',
          lines: [
            'Portugal: bilhete for all of it',
            'Brazil, travel: passagem',
            'Brazil, a show or a match: ingresso',
            'Bilhete in Brazil: mostly a note or lottery ticket',
          ],
        },
      },
      {
        check: {
          ask: 'In Brazil, which word do you use to buy a ticket to a soccer match?',
          replies: ['passagem', 'ingresso', 'recibo'],
          right: 1,
          why: 'Ingresso is the ticket for an event. Passagem is for travel, and a recibo is a receipt.',
        },
      },
      { say: 'Tip: when a word has no clear partner, describe it. People on both shores understand a plain explanation, and will teach you the word.' },
      { phrase: { text: 'Já comprei a passagem.', say: 'ZHAH kohm-PRAY ah pah-SAH-zhayn (nasal)', means: 'I have already bought the ticket. (Brazil, travel)' } },
      { phrase: { text: 'Comprei dois ingressos para o jogo.', say: 'kohm-PRAY DOYS een-GREH-soos PAH-ruh oo ZHOH-goo', means: 'I bought two tickets for the game. (Brazil)' } },
      {
        say: 'More words that differ. Frigorífico is geladeira in Brazil, ecrã is tela, ficheiro is arquivo, miúdo is garoto or criança, and fixe is legal.',
        board: {
          title: 'Eight more pairs (Portugal → Brazil)',
          lines: [
            'frigorífico → geladeira · ecrã → tela',
            'ficheiro → arquivo · equipa → equipe',
            'miúdo → garoto, criança · fixe → legal',
            'gelado → sorvete · boleia → carona',
          ],
        },
      },
      {
        lab: {
          title: 'Translate a message from Lisbon',
          at: 0,
          intro: 'Come to the demonstration table. A text from a friend in Lisbon is on the card. You will turn it into Brazilian Portuguese, one pass at a time.',
          steps: [
            { do: 'Read the card', see: 'Card: “Estou a esperar o comboio. Já comprei o bilhete. Dá-me o teu telemóvel, que o meu ficou sem bateria.”' },
            {
              do: 'Pass one: the vocabulary',
              ask: 'Which pair of words changes for a Brazilian reader?',
              replies: ['comboio → trem, telemóvel → celular', 'bateria → bacteria', 'esperar → expirar'],
              right: 0,
              why: 'Comboio is trem and telemóvel is celular. Bateria is the same in both, and the other two are not translations at all.',
            },
            {
              do: 'Pass two: the grammar',
              ask: 'How does “estou a esperar” read in Brazil?',
              replies: ['estou esperando', 'estou a esperando', 'eu estar esperar'],
              right: 0,
              why: 'Brazil uses estar plus the gerund: estou esperando. The a plus the infinitive belongs to Portugal.',
            },
            {
              do: 'Pass three: the pronouns',
              ask: 'How does “dá-me o teu telemóvel” read in Brazil?',
              replies: ['Dá me o seu celular', 'Me dá o seu celular', 'Dá-me o teu celular'],
              right: 1,
              why: 'The pronoun goes first in Brazilian speech: Me dá. Seu replaces teu when the friend uses você, which is the usual Brazilian choice.',
            },
          ],
          record: 'Write the full Brazilian version of the card.',
          after: 'Perfeito. Three passes, and a Lisbon text reads like a São Paulo one.',
        },
      },
      { say: 'One word of care: some words offend on the other shore. In Portugal a bicha is a queue; in Brazil the word is an insult. Say fila in Brazil.' },
      { say: 'Fato is another trap. In Brazil it means a fact; in Portugal fato is a suit and a fact is facto. The 1990 spelling agreement left this gap.' },
      { say: 'Also, pick neutral words when you write for both shores. Casa, trabalho, amigo and obrigado work everywhere, so lean on them.' },
      { speak: { text: 'Estou na fila do cinema.', say: 'ehs-TOH nah FEE-luh doo see-NEH-mah', means: 'I am in the line at the movie theater. (Brazil)' } },
      { speak: { text: 'Vou pegar uma carona com meu amigo.', say: 'VOH peh-GAR OO-muh kah-HOH-nuh kohm MEH-oo ah-MEE-goo', means: 'I will catch a ride with my friend.' } },
      { speak: { text: 'A geladeira está quebrada.', say: 'ah zheh-lah-DAY-ruh ehs-TAH keh-BRAH-duh', means: 'The refrigerator is broken. (Brazil)' } },
      { say: 'Check your work: read it aloud. If a word still sounds like Lisbon, it is. A dictionary settles it: Priberam for Portugal, Dicio for Brazil.' },
      {
        check: {
          ask: 'A Portuguese friend writes “ecrã”. Which Brazilian word means the screen of a computer?',
          replies: ['tecla', 'telão', 'tela'],
          right: 2,
          why: 'Tela is a screen. A tecla is a key on a keyboard, and a telão is a huge screen, like the one in a stadium.',
        },
      },
      { translate: { ask: 'Write in Brazilian Portuguese: I am waiting for the bus.', accept: ['Estou esperando o ônibus.', 'estou esperando o onibus', 'eu estou esperando o ônibus', 'tô esperando o ônibus', 'estou esperando ônibus', 'eu tô esperando o ônibus'], hint: 'Estou …ando o …' } },
      { translate: { ask: 'Write in Brazilian Portuguese: I bought two tickets for the show.', accept: ['Comprei dois ingressos para o show.', 'comprei dois ingressos pro show', 'eu comprei dois ingressos para o show', 'eu comprei dois ingressos pro show', 'comprei dois ingressos para o espetáculo', 'eu comprei dois ingressos para o espetáculo'], hint: 'Comprei dois … para o show.' } },
      {
        listen: {
          text: 'Vou de autocarro e depois de comboio.',
          ask: 'Which country is this person probably from?',
          replies: ['Brazil', 'Portugal', 'Impossible to tell'],
          right: 1,
          why: 'Autocarro and comboio are the Portuguese words for bus and train. A Brazilian would say ônibus and trem.',
        },
      },
      { pause: 'Perguntas? Ask me about words that differ, passagem against ingresso, or the three passes. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Pick three words from today and write the Portugal word, the Brazil word, and one sentence in each.',
          example: 'autocarro / ônibus: Apanho o autocarro. Pego o ônibus.',
        },
      },
    ],
    recap: [
      'Turn a message from one shore to the other in three passes: vocabulary, grammar, then pronouns.',
      'In Brazil a trip needs a passagem and an event needs an ingresso; Portugal says bilhete for both.',
      'Estou a esperar (Portugal) is estou esperando (Brazil); dá-me is me dá.',
      'Some words offend on the other shore, such as bicha in Brazil; when unsure, ask or use the safe word.',
    ],
    words: [
      { term: 'passagem', means: 'travel ticket (Brazil)', say: 'pah-SAH-zhayn (nasal)' },
      { term: 'ingresso', means: 'event ticket (Brazil)', say: 'een-GREH-soo' },
      { term: 'bilhete', means: 'ticket (Portugal); a note (Brazil)', say: 'bee-LYEH-chee' },
      { term: 'geladeira', means: 'refrigerator (Brazil)', say: 'zheh-lah-DAY-ruh' },
      { term: 'frigorífico', means: 'refrigerator (Portugal)', say: 'free-goh-REE-fee-koo' },
      { term: 'tela', means: 'screen (Brazil)', say: 'TEH-luh' },
      { term: 'arquivo', means: 'file (Brazil)', say: 'ar-KEE-voo' },
      { term: 'carona', means: 'a ride (Brazil)', say: 'kah-ROH-nuh' },
      { term: 'fila', means: 'line, queue (Brazil)', say: 'FEE-luh' },
      { term: 'legal', means: 'cool, great (Brazil)', say: 'leh-GAHW' },
    ],
    homework: {
      deed: 'Turn a five-line message from Portugal into Brazilian Portuguese',
      how: '1. Write (or find in a Portuguese news site or social post) five short lines in Portugal Portuguese, using words like autocarro, comboio, telemóvel and a + infinitive.\n2. Rewrite them for Brazil with the three passes: vocabulary, grammar, pronouns.\n3. Mark each change and name which pass caused it.\n4. Read both versions aloud and keep the page.',
      link: 'https://www.priberam.pt/dlpo/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'port302-9',
    title: 'On the job: your first day at a Brazilian workplace',
    minutes: 13,
    goals: [
      'Introduce yourself to a new team in speech and in writing',
      'Choose the right greeting and closing for a chat and for an e-mail',
      'Use the office words reunião, pauta, prazo and retorno',
    ],
    steps: [
      {
        say: 'Bom dia! Unit 3 is the job: one real case a lesson, with the real tools. Today you start as an intern at a small company in São Paulo.',
        board: {
          title: 'PORT 302 · Lesson 9: First day at work',
          lines: [
            'Greet: Bom dia, muito prazer',
            'Say who you are and what you do here',
            'Tools: a team chat, e-mail, a reunião',
            'Result: a short hello to the team',
          ],
        },
      },
      { say: 'Your manager is Paula. Many Brazilian offices use first names, even with the boss. Until you hear it, start with a senhora and follow what you hear.' },
      {
        say: 'Introducing yourself has four parts: a greeting, your name and role, something warm, and one question. Short and friendly beats long and perfect.',
        board: {
          title: 'Meeting the team',
          lines: [
            'Muito prazer! — Nice to meet you',
            'Eu sou o novo estagiário / a nova estagiária',
            'Estou aqui para aprender com vocês',
            'Uma pergunta: onde fica a copa?',
          ],
        },
      },
      { phrase: { text: 'Muito prazer, eu sou o novo estagiário.', say: 'MWEE-too prah-ZEHR EH-oo SOH-oo oo NOH-voo es-tah-zhee-AH-ree-oo', means: 'Nice to meet you, I am the new intern. (a woman: a nova estagiária)' } },
      { phrase: { text: 'Estou aqui para aprender com vocês.', say: 'ehs-TOH ah-KEE PAH-ruh ah-prayn-DEHR kohm voh-SEHS', means: 'I am here to learn from you all.' } },
      { say: 'Gender matters: estagiário is a man and estagiária a woman. The same goes for obrigado and obrigada, and for novo and nova.' },
      { say: 'WhatsApp is common at work in Brazil, for quick news in a team group. E-mail and tools like Teams or Slack carry the formal side of the job.' },
      {
        check: {
          ask: 'Your boss writes in the team chat: “Pessoal, reunião às 15h, ok?” Who is she talking to?',
          replies: ['The whole team: “folks, everyone”', 'One person named Pessoal', 'The client'],
          right: 0,
          why: 'Pessoal is a friendly way to address a group, like folks or guys. It is not a name.',
        },
      },
      { say: 'Tone in a chat: short lines and an emoji are normal among colleagues. With a client or an older person, write whole sentences and skip the emoji.' },
      {
        say: 'E-mail greetings change with the reader. Olá, Paula is friendly and Prezada Dra. Paula is formal. Close with Atenciosamente, or Abraço to a friend.',
        board: {
          title: 'E-mail openers and closers',
          lines: [
            'Friendly: Olá, Paula, bom dia!',
            'Formal: Prezada Dra. Paula, / Prezado Sr. Almeida,',
            'A group: Prezados, / Olá, pessoal,',
            'Closings: Atenciosamente, · Abraço, · Att.',
          ],
        },
      },
      { phrase: { text: 'Prezados, segue em anexo o relatório.', say: 'preh-ZAH-doos SEH-gee ayn ah-NEHK-soo oo heh-lah-TOH-ree-oo', means: 'Dear all, the report is attached.' } },
      {
        say: 'Five office words now: reunião is a meeting, pauta its agenda, prazo the deadline, retorno a reply, and equipe the team.',
        board: {
          title: 'Office words',
          lines: [
            'reunião — meeting · pauta — agenda',
            'prazo — deadline · retorno — reply, feedback',
            'equipe — team · anexo — attachment',
            'Qual é o prazo? · Pode me dar um retorno?',
          ],
        },
      },
      { phrase: { text: 'Qual é a pauta da reunião?', say: 'KWAHW EH ah POW-tuh dah heh-oo-nee-OWN (nasal)', means: 'What is the agenda of the meeting?' } },
      {
        check: {
          ask: 'You write to Seu Almeida, an older client you have never met. Which opening fits?',
          replies: ['E aí, Almeida, tudo certo?', 'Prezado Sr. Almeida,', 'Oi, pessoal,'],
          right: 1,
          why: 'A stranger and an older client get the formal opening, Prezado Sr. plus the surname. The others are for friends or for a group chat.',
        },
      },
      { say: 'A rule of every workplace: keep work in work channels. Never post clients’ names or numbers in a personal chat, and ask before sharing a photo.' },
      { say: 'In person, a handshake comes with the greeting, and among friends sometimes a kiss on the cheek. Follow the other person’s lead, and smile.' },
      { speak: { text: 'Pode me explicar o prazo, por favor?', say: 'POH-jee mee ehs-plee-KAR oo PRAH-zoo por fah-VOR', means: 'Could you explain the deadline, please?' } },
      { speak: { text: 'Oi, pessoal, eu sou o João, o novo estagiário.', say: 'OY peh-SWAHW EH-oo SOH-oo oo ZHWOWN oo NOH-voo es-tah-zhee-AH-ree-oo (nasal)', means: 'Hi, everyone, I am João, the new intern.' } },
      { speak: { text: 'Obrigado pela recepção. Estou feliz de estar aqui.', say: 'oh-bree-GAH-doo PEH-lah heh-sep-SOWN ehs-TOH feh-LEEZ jee ehs-TAR ah-KEE (nasal)', means: 'Thank you for the welcome. I am happy to be here.' } },
      { say: 'Now run your first morning. Greet, give your name and role, say something warm, and ask one question. Dra. Paula is waiting at the table.' },
      {
        lab: {
          title: 'Your first meeting with the team',
          at: 0,
          intro: 'Come to the demonstration table. This is the meeting room, and Dra. Paula is about to introduce you. Choose each move as you would at work.',
          steps: [
            { do: 'Meet Dra. Paula', see: 'Dra. Paula smiles: “Bem-vindo à equipe! Aqui a gente se trata por você, mas com os clientes mais velhos usamos o senhor.”' },
            {
              do: 'Answer her',
              ask: 'How do you reply?',
              replies: ['Oi, tudo certo? Fala!', 'Muito prazer, Paula. Estou aqui para aprender!', 'Prezada Paula, atenciosamente.'],
              right: 1,
              why: 'A warm greeting, your thanks and your purpose. The first is too casual for a first day, and the last is an e-mail closing.',
            },
            { do: 'Read the team chat', see: 'Chat: “Reunião às 15h na sala 2. Quem confirma?” Two colleagues answer: “Confirmo!” and “Eu vou, sim.”' },
            {
              do: 'Answer the chat',
              ask: 'What does “Quem confirma?” ask?',
              replies: ['Who will confirm they are coming?', 'Who is the manager?', 'Who is late?'],
              right: 0,
              why: 'Confirmar is to confirm. The manager wants a yes from each person before the meeting.',
            },
            {
              do: 'Write to the client',
              ask: 'Your first e-mail goes to Seu Almeida. Which closing?',
              replies: ['Abraço!', 'Atenciosamente,', 'Beijos,'],
              right: 1,
              why: 'Atenciosamente is the safe formal closing. Abraço is for friendly colleagues, and Beijos is for family and close friends.',
            },
          ],
          record: 'Write your three-line hello for the team chat, in Portuguese.',
          after: 'Muito bem. You were polite, brief and curious. Employers value that in any language.',
        },
      },
      { say: 'Notice the order: people first, then tools, then tasks. In many Brazilian workplaces, taking a minute for people is part of the job, not a delay.' },
      { translate: { ask: 'Write in Portuguese: Nice to meet you. I am the new intern.', accept: ['Muito prazer, eu sou o novo estagiário.', 'muito prazer, eu sou a nova estagiária', 'prazer, eu sou o novo estagiário', 'prazer, eu sou a nova estagiária', 'muito prazer, sou o novo estagiário', 'muito prazer, sou a nova estagiária', 'prazer, sou o novo estagiário', 'prazer, sou a nova estagiária', 'muito prazer, eu sou o novo estagiario', 'muito prazer, eu sou a nova estagiaria'], hint: 'Muito prazer, eu sou o … estagiário.' } },
      { translate: { ask: 'Write in Portuguese: What is the deadline?', accept: ['Qual é o prazo?', 'qual o prazo', 'qual é o prazo final', 'qual é o prazo para entregar', 'qual o prazo final', 'quando é o prazo', 'qual é o prazo de entrega'], hint: 'Qual … o …?' } },
      {
        listen: {
          text: 'A reunião é amanhã às dez, na sala dois.',
          ask: 'When and where is the meeting?',
          replies: ['Today at two, in room ten', 'Tomorrow at ten, in room two', 'Tomorrow at two, downstairs'],
          right: 1,
          why: 'Amanhã is tomorrow, às dez is at ten and sala dois is room two. Numbers hide in fast speech, so listen for each one.',
        },
      },
      { pause: 'Perguntas? Ask me about greetings at work, e-mail closings, or the office words. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your own three-line hello for a team chat in Portuguese: greeting, who you are, one warm line.',
          example: 'Oi, pessoal! Eu sou a Ana, a nova estagiária. Estou feliz de estar aqui!',
        },
      },
    ],
    recap: [
      'Introduce yourself in four parts: a greeting, your name and role, something warm, and one question.',
      'Match the e-mail to the reader: Olá for a friend, Prezado or Prezada for a client, Atenciosamente to close.',
      'Pessoal greets a group; reunião, pauta, prazo and retorno are the words you will hear all week.',
      'Keep work in work channels and never share clients’ details in a personal chat.',
    ],
    words: [
      { term: 'reunião', means: 'meeting', say: 'heh-oo-nee-OWN (nasal)' },
      { term: 'pauta', means: 'agenda', say: 'POW-tuh' },
      { term: 'prazo', means: 'deadline', say: 'PRAH-zoo' },
      { term: 'retorno', means: 'reply, feedback', say: 'heh-TOR-noo' },
      { term: 'equipe', means: 'team', say: 'eh-KEE-pee' },
      { term: 'estagiário / estagiária', means: 'intern', say: 'es-tah-zhee-AH-ree-oo / -uh' },
      { term: 'prezado / prezada', means: 'dear (formal opening)', say: 'preh-ZAH-doo / -duh' },
      { term: 'atenciosamente', means: 'sincerely (a closing)', say: 'ah-tayn-see-oh-zah-MAYN-chee (nasal)' },
      { term: 'anexo', means: 'attachment', say: 'ah-NEHK-soo' },
      { term: 'pessoal', means: 'folks, everyone (to a group)', say: 'peh-SWAHW' },
    ],
    homework: {
      deed: 'Write a team-chat hello and a formal e-mail introduction in Portuguese',
      how: '1. Imagine you start a job at a Brazilian company. Write a three-line hello for the team chat.\n2. Write a five-line e-mail introducing yourself to an older client, with a formal opening and closing.\n3. Check each against the greetings and closings from this lesson.\n4. Read both aloud, then save them in one file to show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'port302-10',
    title: 'On the job: the phone and the front desk',
    minutes: 13,
    goals: [
      'Answer a call and take a name, a number and a time',
      'Spell a name and read a phone number back',
      'Write a short confirmation message',
    ],
    steps: [
      {
        say: 'Boa tarde! Today you work the front desk of a small clinic in Brazil. You book appointments: a name, a number, a time. No medical advice.',
        board: {
          title: 'PORT 302 · Lesson 10: The phone and the desk',
          lines: [
            'Answer: Alô? / the place, a greeting, a question',
            'Ask: nome, telefone, dia, hora',
            'Spell it, then read it back',
            'Confirm in writing',
          ],
        },
      },
      { say: 'In Brazil you answer a call with Alô. At work you add the name of the place, a greeting and an offer to help. It is short and friendly.' },
      { phrase: { text: 'Clínica Boa Vida, boa tarde. Em que posso ajudar?', say: 'KLEE-nee-kuh BOH-uh VEE-duh BOH-uh TAR-jee. ayn kee POH-soo ah-zhoo-DAR', means: 'Boa Vida Clinic, good afternoon. How can I help?' } },
      { say: 'Numbers are the hard part of a call. Two tricks: ask for the number in small groups, and say the digits one by one, not as big numbers.' },
      { phrase: { text: 'Qual é o seu nome completo?', say: 'KWAHW EH oo SEH-oo NOH-mee kohm-PLEH-too', means: 'What is your full name?' } },
      {
        say: 'To spell a name, Brazilians say a word for each letter. There is no single standard, but an easy set works: A de Ana, B de Bola, C de Casa.',
        board: {
          title: 'Spelling a name',
          lines: [
            'A de Ana · B de Bola · C de Casa',
            'D de Dado · E de Elefante · F de Faca',
            'Ask: Pode soletrar o sobrenome?',
            'Read it back: S-O-U-S-A, certo?',
          ],
        },
      },
      { phrase: { text: 'Pode soletrar o sobrenome, por favor?', say: 'POH-jee soh-leh-TRAR oo soh-bree-NOH-mee por fah-VOR', means: 'Could you spell the last name, please?' } },
      {
        say: 'Phone numbers have an area code called the DDD, two digits, then nine digits for a cell phone. Say them in small groups, then read them back.',
        board: {
          title: 'A phone number',
          lines: [
            '(11) 98765-4321',
            'DDD: onze',
            'nove oito sete seis cinco',
            'quatro três dois um',
          ],
        },
      },
      {
        check: {
          ask: 'A caller says: “onze, nove oito sete seis cinco, quatro três dois um.” Which number is it?',
          replies: ['(11) 98765-4321', '(11) 89765-4321', '(12) 98765-4321'],
          right: 0,
          why: 'Onze is the area code 11, then 9-8-7-6-5 and 4-3-2-1. Reading it back in groups catches a swapped digit before it costs a missed appointment.',
        },
      },
      { phrase: { text: 'Onze, nove oito sete seis cinco, quatro três dois um.', say: 'OHN-zee NOH-vee OY-too SEH-chee SAYS SEEN-koo KWAH-troo TRAYS DOYS OOM (nasal)', means: 'Eleven, nine eight seven six five, four three two one.' } },
      { say: 'Your tool is the agenda, the appointment book, on paper or screen. It holds name, phone, day, time and reason. Write no more than you need.' },
      { say: 'Brazil has a data protection law, the LGPD. A rule of thumb: keep people’s details where they belong, never in a personal chat.' },
      { say: 'On the phone nobody sees your face, so slow down a little, use o senhor or a senhora with a stranger, and say what you are doing while you wait.' },
      { say: 'If you did not catch something, do not guess. Say Desculpe, pode repetir? and write only what you are sure of.' },
      { phrase: { text: 'Só um momento, vou ver a agenda.', say: 'SOH oom moh-MAYN-too VOH vehr ah ah-ZHAYN-duh (nasal)', means: 'Just a moment, I will check the schedule.' } },
      { say: 'Days: segunda, terça, quarta, quinta and sexta are Monday to Friday. The -feira ending is often dropped in speech: segunda, not segunda-feira.' },
      { speak: { text: 'Vou repetir para confirmar.', say: 'VOH heh-peh-CHEER PAH-ruh kohn-feer-MAR', means: 'I will repeat it to confirm.' } },
      { speak: { text: 'Fica marcado para quinta-feira, às três da tarde.', say: 'FEE-kuh mar-KAH-doo PAH-ruh KEEN-tuh FAY-ruh ahs TRAYS dah TAR-jee', means: 'It is booked for Thursday at three in the afternoon.' } },
      { say: 'Close every call the same way: repeat the booking, thank the caller and wish them well. Obrigada pela ligação, tenha um bom dia.' },
      { speak: { text: 'Posso ajudar em mais alguma coisa?', say: 'POH-soo ah-zhoo-DAR ayn MYS ahw-GOO-muh KOY-zuh', means: 'Can I help with anything else?' } },
      {
        say: 'Limits matter. A desk books; it does not diagnose. For an emergency, say to call 192, the ambulance service, and alert the nurse now.',
        board: {
          title: 'The result: a confirmation message',
          lines: [
            'Olá, Ana! Sua consulta está marcada',
            'para quinta, às 15h, na Clínica Boa Vida.',
            'Chegue 10 minutos antes, por favor.',
            'Qualquer dúvida, é só responder. Abraço!',
          ],
        },
      },
      {
        check: {
          ask: 'A caller says he cannot breathe well. What does the front desk do first?',
          replies: ['Tell him which medicine to take', 'Book him for next week', 'Tell him to call 192 now and alert the nurse'],
          right: 2,
          why: 'A desk is not a doctor. Anything that sounds like an emergency goes to emergency help and to a clinician immediately.',
        },
      },
      {
        lab: {
          title: 'Take a booking from Caetano',
          at: 2,
          intro: 'Come to the boteco table. Caetano will phone the clinic, and you play the receptionist. Take the booking, step by step.',
          steps: [
            { do: 'Pick up the call', see: 'Caetano: “Alô? Eu queria marcar uma consulta para a semana que vem.”' },
            {
              do: 'Take his name',
              ask: 'What is a good first reply?',
              replies: ['Fala logo.', 'Claro! Qual é o seu nome completo?', 'Não sei.'],
              right: 1,
              why: 'Claro gives a warm yes and the next question gets the booking moving. The others are rude or unhelpful.',
            },
            { do: 'Hear the spelling', see: 'Caetano spells: “Sousa: S de sapo, O de ovo, U de uva, S de sapo, A de avião.”' },
            {
              do: 'Read it back',
              ask: 'Which spelling do you write down?',
              replies: ['Souza', 'Sousa', 'Sosa'],
              right: 1,
              why: 'Letter by letter: S, O, U, S, A. Many Brazilians write Souza, so the spelling really has to be checked.',
            },
            {
              do: 'Hear something worrying',
              ask: 'He adds: “Estou com muita dor no peito.” What do you do?',
              replies: ['Tell him to call 192 and alert the nurse', 'Advise him on a medicine', 'Book him for next week'],
              right: 0,
              why: 'Dor no peito is chest pain, which can be an emergency. The desk sends him to emergency help and a clinician, and gives no advice.',
            },
          ],
          record: 'Write the booking you took: name, number, day, time.',
          after: 'Muito bem. You booked clearly, checked each detail and knew where your job ends.',
        },
      },
      { translate: { ask: 'Write in Portuguese: How can I help?', accept: ['Em que posso ajudar?', 'como posso ajudar', 'posso ajudar', 'em que eu posso ajudar', 'em que posso ajudá-lo', 'em que posso ajudar o senhor', 'em que posso ajudar a senhora', 'em que posso ajudar você'], hint: 'Em que … ajudar?' } },
      { translate: { ask: 'Write in Portuguese: Could you spell your last name, please?', accept: ['Pode soletrar o sobrenome, por favor?', 'o senhor pode soletrar o sobrenome, por favor', 'a senhora pode soletrar o sobrenome, por favor', 'você pode soletrar o sobrenome, por favor', 'pode soletrar o seu sobrenome, por favor', 'pode soletrar seu sobrenome, por favor', 'pode soletrar o sobrenome'], hint: 'Pode … o sobrenome, por favor?' } },
      {
        listen: {
          text: 'Fica marcado para sexta, às nove e meia.',
          ask: 'When is the appointment?',
          replies: ['Friday at nine thirty', 'Saturday at nine', 'Friday at nine'],
          right: 0,
          why: 'Sexta is Friday, às nove e meia is at nine thirty. E meia, and a half, is the usual way to say half past.',
        },
      },
      { pause: 'Perguntas? Ask me about answering calls, spelling names, phone numbers or what a desk should never do. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write what you say when you answer the phone, then the three details you always read back.',
          example: 'Clínica Boa Vida, boa tarde! Nome, telefone e horário: eu sempre repito.',
        },
      },
    ],
    recap: [
      'Answer with the place, a greeting and an offer to help; keep it short and warm.',
      'Spell names with a word for each letter and read phone numbers in groups, then repeat both back.',
      'Write the booking in the agenda, send a confirmation message, and keep people’s details private.',
      'A front desk books and does not diagnose; an emergency goes to 192 and a clinician at once.',
    ],
    words: [
      { term: 'agenda', means: 'appointment book, schedule', say: 'ah-ZHAYN-duh (nasal)' },
      { term: 'consulta', means: 'appointment, visit', say: 'kohn-SOOL-tuh' },
      { term: 'marcar', means: 'to book, to schedule', say: 'mar-KAR' },
      { term: 'soletrar', means: 'to spell', say: 'soh-leh-TRAR' },
      { term: 'sobrenome', means: 'last name', say: 'soh-bree-NOH-mee' },
      { term: 'confirmar', means: 'to confirm', say: 'kohn-feer-MAR' },
      { term: 'anotar', means: 'to write down', say: 'ah-noh-TAR' },
      { term: 'recepção', means: 'front desk, reception', say: 'heh-sep-SOWN (nasal)' },
      { term: 'só um momento', means: 'just a moment', say: 'SOH oom moh-MAYN-too' },
      { term: 'e meia', means: 'and a half (half past)', say: 'ee MAY-uh' },
    ],
    homework: {
      deed: 'Write and role-play a phone booking in Portuguese, then write the confirmation',
      how: '1. Write a twelve-line phone dialogue between a receptionist and a caller booking a haircut, a class or a table. Use made-up names and numbers.\n2. Include spelling a name and reading a phone number back.\n3. Role-play it with someone, or record both voices yourself.\n4. Write the short WhatsApp confirmation the receptionist would send, and keep both pages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'port302-11',
    title: 'On the job: deadlines, meetings and a soft no',
    minutes: 13,
    goals: [
      'Ask for more time without losing trust',
      'Disagree in a meeting with respect',
      'Write a short e-mail and a short ata',
    ],
    steps: [
      {
        say: 'Oi! Today a manager asks for something you cannot do on time. Real work is full of this moment, and how you handle it builds trust.',
        board: {
          title: 'PORT 302 · Lesson 11: Time, meetings, a soft no',
          lines: [
            'Say what you CAN do',
            'Offer a new date',
            'Disagree with respect',
            'Put it in writing',
          ],
        },
      },
      { say: 'Your manager Paulo says: Preciso do relatório até quinta. You need until Friday morning. You will answer in three parts, and a flat no is not one.' },
      {
        say: 'The three parts are: show you understood, say what you can do, and offer a date. The warmth shows you care about the person as well as the task.',
        board: {
          title: 'Ask for time',
          lines: [
            'Entendi o pedido.',
            'Infelizmente quinta não vai dar.',
            'Consigo entregar sexta, às 10h. Pode ser?',
            'Posso te dar um retorno amanhã?',
          ],
        },
      },
      { say: 'In a chat, a message to your boss is fuller than one to a friend. Start with Oi, Paulo or Bom dia, Paulo, then give the point in one line.' },
      { phrase: { text: 'Consigo entregar até sexta.', say: 'kohn-SEE-goo ayn-treh-GAR ah-TEH SEHS-tuh (nasal)', means: 'I can deliver by Friday.' } },
      { phrase: { text: 'Posso te dar um retorno amanhã?', say: 'POH-soo chee DAR oom heh-TOR-noo ah-mahn-YAHN (nasal)', means: 'Can I give you an answer tomorrow?' } },
      {
        check: {
          ask: 'Paulo says: “Preciso do relatório até quinta.” You need until Friday. Which reply is best?',
          replies: ['Não dá.', 'Entendi. Consigo entregar sexta de manhã. Pode ser?', 'Tá bom, sem problema.'],
          right: 1,
          why: 'It shows you understood, says what you can do and offers a date. The last promises what you cannot deliver, and the first closes the door.',
        },
      },
      { say: 'An honesty note. Never say yes just to be nice. A date you cannot keep costs more than a clear answer today. Consigo até sexta is respected.' },
      {
        say: 'In a meeting, disagree by acknowledging first and giving a reason after. Entendo seu ponto, mas… works. Você está errado is a wall.',
        board: {
          title: 'Disagree with respect',
          lines: [
            'Entendo seu ponto, mas eu vejo de outro jeito.',
            'Concordo em parte. Minha dúvida é…',
            'Podemos testar primeiro?',
            'Never: Você está errado.',
          ],
        },
      },
      { phrase: { text: 'Entendo seu ponto, mas eu vejo de outro jeito.', say: 'ayn-TAYN-doo SEH-oo POHN-too mahs EH-oo VAY-zhoo jee OH-troo ZHAY-too (nasal)', means: 'I understand your point, but I see it another way.' } },
      { phrase: { text: 'Concordo em parte.', say: 'kohn-KOR-doo ayn PAR-chee', means: 'I agree in part.' } },
      { say: 'To join a conversation, wait for a breath and say Desculpe interromper, posso falar? To close a point, ask Ficou claro? or Alguma pergunta?' },
      {
        say: 'After a meeting someone writes the ata, the minutes: date, who came, what was decided, and who does what by when. One owner per task, in short lines.',
        board: {
          title: 'A short ata',
          lines: [
            'Data: 12/03 · Presentes: Paulo, Paula, João',
            'Decisão: o relatório vai para sexta',
            'Responsável: João · Prazo: sexta, 10h',
            'Próxima reunião: segunda, 15h',
          ],
        },
      },
      { say: 'Mind the date. Brazil writes day, then month: 12/03 is March 12. On a U.S. form, the same digits would read as December 3.' },
      { say: 'Say days, dates and hours twice. Quinta, dia doze, às dez: all three in one line prevents the classic mix-up.' },
      { speak: { text: 'Desculpe interromper, posso falar?', say: 'jees-KOOL-pee een-teh-hohn-PEHR POH-soo fah-LAR (nasal)', means: 'Sorry to interrupt, may I speak?' } },
      { speak: { text: 'Infelizmente não consigo entregar hoje.', say: 'een-feh-leez-MAYN-chee NOWN kohn-SEE-goo ayn-treh-GAR OH-zhee (nasal)', means: 'Unfortunately I cannot deliver today.' } },
      { speak: { text: 'Fica combinado assim.', say: 'FEE-kuh kohm-bee-NAH-doo ah-SEEN (nasal)', means: 'It is agreed that way.' } },
      {
        say: 'The e-mail has the same shape: greeting, thanks, the problem in one line, your proposal, a close. Five lines are plenty.',
        board: {
          title: 'E-mail asking for time',
          lines: [
            'Prezado Paulo,',
            'Obrigado pelo pedido. Infelizmente preciso de',
            'mais um dia: consigo entregar sexta, às 10h.',
            'Se ficar difícil, me avise. Atenciosamente, João',
          ],
        },
      },
      {
        check: {
          ask: 'In an ata, who owns a task?',
          replies: ['Everyone in the meeting together', 'One named person, with a deadline', 'Nobody until the next meeting'],
          right: 1,
          why: 'A task with several owners is a task nobody does. One name and one date make the ata useful.',
        },
      },
      {
        lab: {
          title: 'Paulo wants it by Thursday',
          at: 0,
          intro: 'Come to the demonstration table. Paulo has just asked for a report by Thursday, and you need until Friday morning. Choose each move.',
          steps: [
            { do: 'Hear Paulo', see: 'Paulo: “Preciso do relatório até quinta, tá?” He looks busy but friendly.' },
            {
              do: 'Give your first reply',
              ask: 'What do you say first?',
              replies: ['Impossível.', 'Entendi. Deixa eu ver a agenda e já te falo.', 'Tanto faz.'],
              right: 1,
              why: 'You show you understood and buy a minute to check. Impossível is a wall, and tanto faz sounds as if you do not care.',
            },
            {
              do: 'Ask for the extra day',
              ask: 'After checking, you need Friday morning. What do you say?',
              replies: ['Quinta, eu prometo.', 'Sexta.', 'Infelizmente quinta não vai dar, mas consigo entregar sexta às 10h. Pode ser?'],
              right: 2,
              why: 'A soft no, what you can do, a date and a question. The second is blunt, and the first is a promise you cannot keep.',
            },
            { do: 'Join the meeting', see: 'A colleague suggests skipping the test step to save time. You think that is risky.' },
            {
              do: 'Disagree politely',
              ask: 'Which sentence do you choose?',
              replies: ['Isso é uma ideia ruim.', 'Entendo, mas acho arriscado pular o teste. Podemos fazer um teste curto?', 'Tá bom.'],
              right: 1,
              why: 'You acknowledge the idea, give your reason and offer a middle path. Silence would let a risk through, and a flat insult ends the conversation.',
            },
          ],
          record: 'Write the sentence you would use to ask for more time on a real task.',
          after: 'Ótimo. You were honest, warm and clear, and Paulo will remember it.',
        },
      },
      { say: 'See the pattern: understood, what I can do, a date. It works for a deadline, a favor, an invitation, or a customer who wants too much.' },
      { say: 'If a deadline moves, say so early. A delay announced on Monday is a small problem; the same delay found on Thursday is a big one.' },
      { translate: { ask: 'Write in Portuguese: I can deliver by Friday.', accept: ['Consigo entregar até sexta.', 'eu consigo entregar até sexta', 'consigo entregar na sexta', 'consigo entregar até sexta-feira', 'eu consigo entregar até sexta-feira', 'posso entregar até sexta', 'eu posso entregar até sexta', 'dá para entregar até sexta'], hint: 'Consigo … até sexta.' } },
      { translate: { ask: 'Write in Portuguese: Unfortunately I cannot today.', accept: ['Infelizmente não consigo hoje.', 'infelizmente hoje não dá', 'infelizmente não posso hoje', 'infelizmente eu não consigo hoje', 'infelizmente hoje eu não consigo', 'infelizmente não vai dar hoje', 'infelizmente hoje não vai dar'], hint: 'Infelizmente … hoje.' } },
      {
        listen: {
          text: 'Concordo em parte, mas preciso de mais tempo.',
          ask: 'What does the speaker mean?',
          replies: ['I disagree completely', 'I agree in part, but I need more time', 'I need less time'],
          right: 1,
          why: 'Concordo em parte is a partial agreement, and mas preciso de mais tempo adds the need. It is a polite way to push back.',
        },
      },
      { pause: 'Perguntas? Ask me about asking for time, disagreeing, the ata, or what to do when you cannot deliver. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the three parts of a good answer to a deadline you cannot meet, in your own words.',
          example: 'I understood the request, I say what I can do, and I offer a new date.',
        },
      },
    ],
    recap: [
      'Answer a deadline in three parts: understood, what you can do, a new date, and never a flat no.',
      'Disagree by acknowledging first (Entendo seu ponto) and then giving a reason or a middle path.',
      'A short ata lists the date, who came, the decision, one owner and one deadline per task.',
      'Brazil writes dates day, then month, so 12/03 is March 12.',
    ],
    words: [
      { term: 'prazo', means: 'deadline', say: 'PRAH-zoo' },
      { term: 'entregar', means: 'to deliver, to hand in', say: 'ayn-treh-GAR (nasal)' },
      { term: 'relatório', means: 'report', say: 'heh-lah-TOH-ree-oo' },
      { term: 'infelizmente', means: 'unfortunately', say: 'een-feh-leez-MAYN-chee (nasal)' },
      { term: 'concordo em parte', means: 'I agree in part', say: 'kohn-KOR-doo ayn PAR-chee' },
      { term: 'entendo seu ponto', means: 'I understand your point', say: 'ayn-TAYN-doo SEH-oo POHN-too' },
      { term: 'ata', means: 'minutes of a meeting', say: 'AH-tuh' },
      { term: 'responsável', means: 'person in charge, owner', say: 'hehs-pohn-SAH-veew (nasal)' },
      { term: 'combinado', means: 'agreed, settled', say: 'kohm-bee-NAH-doo' },
      { term: 'pode ser?', means: 'is that okay?', say: 'POH-jee SEHR' },
    ],
    homework: {
      deed: 'Write a time-request e-mail and a five-line ata for a real meeting',
      how: '1. Invent a task you cannot finish on time. Write a five-line e-mail in Portuguese that thanks, explains in one line, offers a date and closes politely.\n2. At a real meeting (class, club, family or work), take notes.\n3. Write them up as an ata: date, who came, decision, one owner and deadline per task, next meeting.\n4. Read the e-mail aloud and keep both pages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'port302-12',
    title: 'On the job: helping a neighbor as an informal interpreter',
    minutes: 13,
    goals: [
      'Follow the rules of a helper who speaks for someone else',
      'Fill in a form correctly, including dates and family names',
      'Know when a certified interpreter is needed',
    ],
    steps: [
      {
        say: 'Boa noite! Today you help a Brazilian neighbor, Dona Rita, sign her grandson up for a library card. Interpreting is a real skill with real rules.',
        board: {
          title: 'PORT 302 · Lesson 12: Helping a neighbor',
          lines: [
            'Case: Dona Rita needs help with a form',
            'Tools: the form, a dictionary, your phone',
            'Standards: say it all, stay neutral',
            'Result: a short note for her',
          ],
        },
      },
      { say: 'First, know your role. A friend who helps with words is an informal helper. A professional interpreter is trained and certified. Both follow rules.' },
      { say: 'For anything medical, legal, about immigration or a child’s schooling, ask for a certified interpreter. Many U.S. offices offer one free.' },
      {
        say: 'The helper’s rules are few, and they are the same for the pros. Say everything, add nothing, speak as the person, stay neutral and keep it private.',
        board: {
          title: 'The helper’s rules',
          lines: [
            'Say everything; add nothing',
            'Speak as the person: eu, not ela diz',
            'No advice, no opinions of your own',
            'Keep it private; say when you do not know',
          ],
        },
      },
      { phrase: { text: 'Vou traduzir tudo o que o senhor disser.', say: 'VOH trah-doo-ZEER TOO-doo oo kee oo seen-YOR JEE-zehr', means: 'I will translate everything you say.' } },
      { phrase: { text: 'Como se escreve o seu sobrenome?', say: 'KOH-moo see ehs-KREH-vee oo SEH-oo soh-bree-NOH-mee', means: 'How is your last name written?' } },
      { phrase: { text: 'Preencha o formulário, por favor.', say: 'pree-AYN-shuh oo for-moo-LAH-ree-oo por fah-VOR (nasal)', means: 'Please fill in the form.' } },
      { say: 'Look at the person you speak to: the clerk when you speak for her, Dona Rita when you speak for him. Do not turn the talk into a chat with you.' },
      { phrase: { text: 'Eu preciso de um cartão da biblioteca.', say: 'EH-oo preh-SEE-zoo jee oom kar-TOWN dah bee-blee-oh-TEH-kuh (nasal)', means: 'I need a library card.' } },
      {
        say: 'A Brazilian form asks for nome completo, data de nascimento, endereço and telefone. Watch the date: day, month, year, so 03/04 is April 3.',
        board: {
          title: 'On the form',
          lines: [
            'nome completo — full name',
            'data de nascimento — date of birth (dia/mês/ano)',
            'endereço — address',
            'telefone · e-mail',
          ],
        },
      },
      {
        check: {
          ask: 'Dona Rita says her grandson was born on 03/04/2015, Brazilian style. What date goes on a U.S. form?',
          replies: ['March 4, 2015', 'April 3, 2015', 'April 3, 2051'],
          right: 1,
          why: 'Brazil writes day first: 03/04 is the third of April. On a U.S. form the month comes first, so write 04/03/2015, or spell the month out.',
        },
      },
      { say: 'Names can trip a form. Brazilians often carry two family names, the mother’s then the father’s; the last is usually used. If unsure, ask.' },
      {
        check: {
          ask: 'Her name is Rita Souza Lima, and the form has one box for last name. What do you do?',
          replies: ['Write Lima without asking', 'Ask which family name she uses, then write it', 'Leave the box blank'],
          right: 1,
          why: 'Only she knows which name she uses on her documents. A wrong guess can make her records not match later.',
        },
      },
      { say: 'Interpret in the first person. If she says Preciso de um cartão, tell the clerk I need a card, not she needs one. You are a voice.' },
      { speak: { text: 'Posso ajudar a senhora com o formulário?', say: 'POH-soo ah-zhoo-DAR ah seen-YOH-ruh kohm oo for-moo-LAH-ree-oo', means: 'Can I help you with the form?' } },
      { say: 'Work in short chunks: a sentence or two, then pause for the other side. Long speeches are where meaning gets lost.' },
      { speak: { text: 'Não sei essa palavra. Vou perguntar.', say: 'NOWN SAY EH-suh pah-LAH-vruh VOH per-goon-TAR (nasal)', means: 'I do not know that word. I will ask.' } },
      { speak: { text: 'Qual é a data de nascimento dele?', say: 'KWAHW EH ah DAH-tuh jee nah-see-MAYN-too DEH-lee (nasal)', means: 'What is his date of birth?' } },
      { say: 'Say when you do not know. A wrong guess on a form can cost her time or money. Ask the clerk, check a dictionary, or say you need a professional.' },
      {
        say: 'End with the result, a short note for her in Portuguese: what was done, what to bring next time, and where to ask for help.',
        board: {
          title: 'A note for Dona Rita',
          lines: [
            'Dona Rita, o pedido do cartão foi feito.',
            'Na próxima vez, traga um documento com foto.',
            'Confira no site da biblioteca o que eles pedem.',
            'Qualquer dúvida, me chame. Abraço, João',
          ],
        },
      },
      {
        lab: {
          title: 'At the library counter',
          at: 1,
          intro: 'Come to the newsstand. Imagine Dona Zuleide is the library clerk and Dona Rita stands beside you. You stand between them.',
          steps: [
            { do: 'Hear the clerk and Dona Rita', see: 'Clerk: “Child’s name and date of birth, please.” Dona Rita: “O nome dele é Lucas. Nasceu em 12/09/2016.”' },
            {
              do: 'Speak for her',
              ask: 'How do you say it to the clerk?',
              replies: ['His name is Lucas. He was born on September 12, 2016.', 'She says he is Lucas, maybe born in December.', 'Lucas. December 9, 2016.'],
              right: 0,
              why: 'Brazilian 12/09 is the twelfth of September. You say all of it and add nothing. The others swap the date or add a guess.',
            },
            { do: 'Hear a private worry', see: 'In a low voice Dona Rita tells you Lucas has been ill, and asks what medicine is good for him.' },
            {
              do: 'Respond kindly',
              ask: 'What do you do?',
              replies: ['Suggest the medicine you once took', 'Say kindly you cannot advise on medicine and she should ask a doctor or pharmacist', 'Tell the clerk about it'],
              right: 1,
              why: 'Medical advice is not your job, and her worry is private. You answer with kindness and point her to a professional.',
            },
            {
              do: 'Explain a term',
              ask: 'The clerk asks for “proof of residency.” How do you tell Dona Rita?',
              replies: ['Skip it, she probably knows', 'Um comprovante de residência: uma conta de luz ou de água com o seu endereço', 'Fale com o senhor da biblioteca'],
              right: 1,
              why: 'Explain the idea in plain words, with an example she knows. A bill with her address is a common proof; the clerk can confirm what counts.',
            },
          ],
          record: 'Write the three rules of a helper you will remember.',
          after: 'Muito bem. You were a clear, honest voice, and Dona Rita kept her dignity.',
        },
      },
      { say: 'Asking to repeat is no failure: Desculpe, pode repetir? is how you keep your promise to say everything accurately.' },
      { translate: { ask: 'Write in Portuguese: What is his date of birth?', accept: ['Qual é a data de nascimento dele?', 'qual a data de nascimento dele', 'qual é a data de nascimento do Lucas', 'qual é a data de nascimento dele?', 'quando ele nasceu', 'qual é a data de nascimento do menino'], hint: 'Qual é a … de nascimento dele?' } },
      { translate: { ask: 'Write in Portuguese: I need a library card.', accept: ['Eu preciso de um cartão da biblioteca.', 'preciso de um cartão da biblioteca', 'eu preciso de um cartão de biblioteca', 'preciso de um cartão de biblioteca', 'eu quero um cartão da biblioteca', 'quero um cartão da biblioteca', 'eu preciso de um cartão para a biblioteca', 'preciso de um cartão para a biblioteca'], hint: 'Eu preciso de um … da biblioteca.' } },
      {
        listen: {
          text: 'Preencha o formulário com letra de forma.',
          ask: 'What are you asked to do?',
          replies: ['Sign the form', 'Fill in the form in block letters', 'Bring the form tomorrow'],
          right: 1,
          why: 'Preencher is to fill in, and letra de forma is block capital letters, which keeps a form readable.',
        },
      },
      { pause: 'Perguntas? Ask me about interpreting, dates and names on forms, or when to call a certified interpreter. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'In your own words, why should a helper say everything and add nothing?',
          example: 'Because the people trust me to carry their words, and adding or cutting changes what they meant.',
        },
      },
    ],
    recap: [
      'A helper says everything, adds nothing, speaks as the person, gives no advice and keeps it private.',
      'Brazilian dates run day, month, year, and a full name often holds two family names, so check both.',
      'For medical, legal, immigration or school-decision talks, ask for a certified interpreter.',
      'Finish with a short note: what was done, what to bring, and where to ask for help.',
    ],
    words: [
      { term: 'formulário', means: 'form', say: 'for-moo-LAH-ree-oo' },
      { term: 'preencher', means: 'to fill in', say: 'pree-ayn-SHEHR (nasal)' },
      { term: 'data de nascimento', means: 'date of birth', say: 'DAH-tuh jee nah-see-MAYN-too (nasal)' },
      { term: 'endereço', means: 'address', say: 'ayn-deh-REH-soo (nasal)' },
      { term: 'sobrenome', means: 'family name', say: 'soh-bree-NOH-mee' },
      { term: 'comprovante', means: 'proof, receipt', say: 'kohm-proh-VAHN-chee (nasal)' },
      { term: 'intérprete', means: 'interpreter', say: 'een-TEHR-preh-chee (nasal)' },
      { term: 'cartão', means: 'card', say: 'kar-TOWN (nasal)' },
      { term: 'biblioteca', means: 'library', say: 'bee-blee-oh-TEH-kuh' },
      { term: 'letra de forma', means: 'block letters', say: 'LEH-truh jee FOR-muh' },
    ],
    homework: {
      deed: 'Fill in a Portuguese form for a made-up person and write a note about it',
      how: '1. Find a blank sign-up form in Portuguese (a library, a gym or a class), or draw one with nome completo, data de nascimento, endereço and telefone.\n2. Fill it in for an invented person, writing the date the Brazilian way.\n3. Write a four-line note in Portuguese saying what was done and what to bring next time.\n4. Write the three helper rules in your own words, and keep all of it.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'port302-13',
    title: 'Project: plan your ten-minute conversation',
    minutes: 13,
    goals: [
      'Choose a conversation partner and stay safe doing it',
      'Ask permission to record and invite a partner in Portuguese',
      'Build a one-page conversation kit and a baseline recording',
    ],
    steps: [
      {
        say: 'Oi! Unit 4 is your project, yours to keep. In four lessons you plan, hold, review and show one real ten-minute talk in Portuguese.',
        board: {
          title: 'PORT 302 · Lesson 13: Plan the project',
          lines: [
            'The project: a recorded ten-minute talk',
            'With a real speaker, with their consent',
            'A one-page kit and a before-and-after',
            'Four sittings: plan, do, review, show',
          ],
        },
      },
      { say: 'Why this project? What you learned, from você to né, becomes yours only when a real person answers back. Now you make that happen, on purpose.' },
      {
        say: 'Step one is the partner. It can be a friend or neighbor who speaks Portuguese, a paid tutor, or an exchange partner who wants your English in return.',
        board: {
          title: 'Where to find a partner',
          lines: [
            'A friend, coworker or neighbor',
            'A paid tutor (many sites offer trial lessons)',
            'A language-exchange partner: swap English for Portuguese',
            'A community group or class: ask at your library',
          ],
        },
      },
      { say: 'Stay safe online. Use the site’s own messages and video, share no address or money details, keep early calls short, and stop if anything feels off.' },
      {
        check: {
          ask: 'A new online partner asks for your home address and bank details “to send you a book.” What do you do?',
          replies: ['Send the address, it is only a book', 'Decline, keep to the site’s messages, and report it if it continues', 'Send only the bank details'],
          right: 1,
          why: 'A language partner never needs your address or your money details. Keep to the platform, say no, and report the request.',
        },
      },
      { say: 'Step two is consent. Before you record anyone, ask for permission. Keep the file private, and never share their voice without a clear yes.' },
      { say: 'First, a promise to yourself: this is practice, not a test. Nobody is grading you, and a partner who agrees to talk is already on your side.' },
      { phrase: { text: 'Posso gravar nossa conversa, só para estudar?', say: 'POH-soo grah-VAR NOH-suh kohn-vehr-SAH SOH PAH-ruh ehs-too-DAR', means: 'May I record our talk, just to study?' } },
      { phrase: { text: 'Oi! Estou aprendendo português e queria praticar.', say: 'OY ehs-TOH ah-prayn-DAYN-doo pohr-too-GAYS ee keh-REE-uh prah-chee-KAR (nasal)', means: 'Hi! I am learning Portuguese and would like to practice.' } },
      {
        say: 'Step three is the kit, on one page. It holds an opener, the you you will use, three softeners, an idiom and a diminutive, and three rescue phrases.',
        board: {
          title: 'Your one-page kit',
          lines: [
            '1 · An opener and a closer',
            '2 · The you: você or o senhor, and why',
            '3 · Three fillers or softeners',
            '4 · One idiom and one diminutive',
            '5 · Three rescue phrases, five topics',
          ],
        },
      },
      { phrase: { text: 'Tudo bem se eu gravar só o áudio?', say: 'TOO-doo bayn see EH-oo grah-VAR SOH oo AH-oo-jee-oo', means: 'Is it okay if I record just the audio?' } },
      { phrase: { text: 'Ninguém mais vai ouvir, só eu.', say: 'neen-GAYN MYS vy oh-VEER SOH EH-oo (nasal)', means: 'No one else will hear it, only me.' } },
      { say: 'Step four is the topics. Pick five easy ones from your own life: your day, family, food, a trip, a hobby. Easy topics let your Portuguese do the work.' },
      { say: 'Step five is the baseline. Record yourself alone for one minute, telling your day in Portuguese. That is your before. Do not fix it yet.' },
      {
        check: {
          ask: 'You are choosing topics for a first ten-minute talk. Which set is best?',
          replies: ['Your day, family, food and a trip', 'The subjunctive and Brazilian politics', 'A debate on the economy'],
          right: 0,
          why: 'Easy, personal topics let you spend your attention on the Portuguese. Hard topics burn it on content, and you stall.',
        },
      },
      { say: 'Make the invitation easy to say yes to: say how long it takes, that it is relaxed, and offer two times. Ten minutes is a small favor.' },
      { speak: { text: 'Podemos marcar uma conversa de dez minutos?', say: 'poh-DAY-moos mar-KAR OO-muh kohn-vehr-SAH jee DEHS mee-NOO-toos (nasal)', means: 'Can we set up a ten-minute talk?' } },
      { speak: { text: 'Que dia é melhor para você?', say: 'kee JEE-uh EH meh-LYOR PAH-ruh voh-SEH', means: 'Which day is best for you?' } },
      { speak: { text: 'Oi! Eu sou o João. Tudo bem com você?', say: 'OY EH-oo SOH-oo oo ZHWOWN. TOO-doo bayn kohm voh-SEH (nasal)', means: 'Hi! I am João. How are you?' } },
      {
        say: 'Put the time in your calendar with a reminder, and send the invitation in writing. A date on a calendar is the difference between a plan and a wish.',
        board: {
          title: 'The invitation message',
          lines: [
            'Oi, Marcos! Tudo bem?',
            'Estou aprendendo português e queria',
            'praticar uma conversa de dez minutos.',
            'Podemos marcar? Obrigado!',
          ],
        },
      },
      {
        lab: {
          title: 'Plan it with Caetano',
          at: 2,
          intro: 'Come to the boteco table. Caetano will play your partner, and you will settle the plan with him, one choice at a time.',
          steps: [
            { do: 'Hear his reply', see: 'Caetano: “Claro! Vamos conversar sim. Mas… você vai gravar? Eu fico meio sem jeito.” He sounds friendly, a little shy.' },
            {
              do: 'Answer about the recording',
              ask: 'How do you answer?',
              replies: ['Vou gravar sem avisar.', 'Só se você deixar. É só para eu estudar, e ninguém mais vai ouvir.', 'Todo mundo grava, não precisa pedir.'],
              right: 1,
              why: 'You ask, say the purpose and promise privacy. Recording without asking breaks trust and, in some places, the law.',
            },
            {
              do: 'Choose a topic',
              ask: 'He asks: “Sobre o que a gente fala?” What do you suggest?',
              replies: ['Política e economia', 'O nosso dia, a família e a comida', 'A gramática do subjuntivo'],
              right: 1,
              why: 'Personal, easy topics keep the talk flowing, and they bring out your Unit 1 and 2 phrases naturally.',
            },
            {
              do: 'Fix the time',
              ask: 'Which message fixes the plan clearly?',
              replies: ['Qualquer dia, tá?', 'Sábado, às dez da manhã, por vídeo. Pode ser?', 'Quando der.'],
              right: 1,
              why: 'A day, an hour and a way, with a question to confirm. The other two leave the plan open and it usually dies.',
            },
          ],
          record: 'Write the invitation you will really send, in Portuguese.',
          after: 'Ótimo. A real plan has a person, a time and a yes. Now go and get all three.',
        },
      },
      { say: 'The plan now has a person, a topic list, a kit and a date. That is the hard part of any project: deciding exactly what you will do and when.' },
      { translate: { ask: 'Write in Portuguese: May I record our talk?', accept: ['Posso gravar nossa conversa?', 'posso gravar a nossa conversa', 'posso gravar a conversa', 'posso gravar nossa conversa, só para estudar', 'posso gravar a nossa conversa, só para estudar', 'posso gravar nosso papo', 'posso gravar a conversa só para estudar'], hint: 'Posso … nossa conversa?' } },
      { translate: { ask: 'Write in Portuguese: Can we set up a ten-minute talk?', accept: ['Podemos marcar uma conversa de dez minutos?', 'a gente pode marcar uma conversa de dez minutos', 'podemos marcar uma conversa de 10 minutos', 'podemos marcar um papo de dez minutos', 'a gente pode marcar um papo de dez minutos', 'vamos marcar uma conversa de dez minutos', 'podemos combinar uma conversa de dez minutos'], hint: 'Podemos … uma conversa de dez minutos?' } },
      {
        listen: {
          text: 'Pode ser sábado, às dez da manhã?',
          ask: 'What is being proposed?',
          replies: ['Saturday at two in the afternoon', 'Saturday at ten in the morning', 'Sunday at ten at night'],
          right: 1,
          why: 'Sábado is Saturday and às dez da manhã is at ten in the morning. Pode ser? asks whether that suits you.',
        },
      },
      { pause: 'Perguntas? Ask me about finding a partner, staying safe, asking to record, or what goes in the kit. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the five topics you will bring to your conversation, and one reason for choosing each.',
          example: 'My day, my family, my favorite food, a trip, and soccer, because I can say something about each.',
        },
      },
    ],
    recap: [
      'Choose a partner you can trust: a friend, a tutor or an exchange partner; online, keep to the platform and share no address or money details.',
      'Ask permission before recording, say why, and keep the file private.',
      'Your one-page kit holds an opener, the you, three softeners, an idiom and a diminutive, rescue phrases and five easy topics.',
      'Record a one-minute baseline now, and fix a day, an hour and a way in writing.',
    ],
    words: [
      { term: 'gravar', means: 'to record', say: 'grah-VAR' },
      { term: 'marcar', means: 'to set up, to schedule', say: 'mar-KAR' },
      { term: 'conversa', means: 'conversation', say: 'kohn-VEHR-suh' },
      { term: 'assunto', means: 'topic, subject', say: 'ah-SOON-too' },
      { term: 'convite', means: 'invitation', say: 'kohn-VEE-chee' },
      { term: 'lembrete', means: 'reminder', say: 'laym-BREH-chee' },
      { term: 'só para estudar', means: 'just to study', say: 'SOH PAH-ruh ehs-too-DAR' },
      { term: 'pode ser?', means: 'is that okay?', say: 'POH-jee SEHR' },
      { term: 'intercâmbio', means: 'exchange (a language exchange)', say: 'een-tehr-KAHM-bee-oo' },
      { term: 'sem jeito', means: 'shy, awkward', say: 'sayn ZHAY-too (nasal)' },
    ],
    homework: {
      deed: 'Plan the project: a partner, a kit, topics, a baseline and an invitation sent',
      how: '1. Choose a partner (a friend, a tutor, or a language-exchange partner) and send the invitation in Portuguese, naming a day, an hour and a way.\n2. Write your one-page kit: opener, closer, the you, three softeners, one idiom, one diminutive, three rescue phrases.\n3. Write your five topics.\n4. Record a one-minute baseline telling your day in Portuguese, and save it. Keep everything for the next lessons.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'port302-14',
    title: 'Project: hold the conversation',
    minutes: 13,
    goals: [
      'Run a ten-minute talk with the rhythm answer, detail, question',
      'Use rescue phrases early when you are stuck',
      'Close warmly and plan the next talk',
    ],
    steps: [
      {
        say: 'Boa noite! Today is the day of the talk. This lesson is the plan for those ten minutes, and your homework is to hold them for real.',
        board: {
          title: 'PORT 302 · Lesson 14: Hold the conversation',
          lines: [
            'Before: kit at hand, phone charged, quiet place',
            'First minute: greet, confirm consent, start easy',
            'Middle: answer, add a detail, ask back',
            'End: thank, close, plan the next one',
          ],
        },
      },
      { say: 'Before you begin, warm up for five minutes. Say your kit aloud once, find a quiet place, charge the phone and decide which recorder you will use.' },
      { say: 'Ten minutes can feel long. If you tire, take a breath, sip some water and ask an easy question. Your partner is on your side.' },
      { say: 'Open warmly. You asked before inviting them; now put their yes on tape: Tudo bem gravar? Then start with an easy question.' },
      { phrase: { text: 'Que bom te ver! Tudo bem com você?', say: 'kee BOHM chee VEHR TOO-doo bayn kohm voh-SEH (nasal)', means: 'So good to see you! How are you?' } },
      {
        say: 'The rhythm of a good talk is answer, add a detail, ask back. If your answer is one word, add a detail. After a minute of talking, ask a question.',
        board: {
          title: 'The rhythm',
          lines: [
            'Answer: Eu moro em Denver.',
            'Add: Perto das montanhas.',
            'Ask back: E você, onde mora?',
            'Never end on a bare yes or no',
          ],
        },
      },
      {
        check: {
          ask: 'Your partner asks: “Você gosta de cozinhar?” Which answer keeps the talk alive?',
          replies: ['Gosto.', 'Gosto, principalmente de massa. E você, cozinha?', 'Não sei.'],
          right: 1,
          why: 'It answers, adds a detail and asks back, the whole rhythm in one line. A bare Gosto hands the talk back with nothing on it.',
        },
      },
      { phrase: { text: 'Me conta mais sobre isso.', say: 'mee KOHN-tuh MYS SOH-bree EE-soo (nasal)', means: 'Tell me more about that.' } },
      { phrase: { text: 'Que interessante! Eu não sabia disso.', say: 'kee een-teh-heh-SAHN-chee EH-oo NOWN sah-BEE-uh JEE-soo (nasal)', means: 'How interesting! I did not know that.' } },
      {
        say: 'You will get stuck, so use rescue phrases early, not late. Pode repetir? Mais devagar. Quer dizer…? Como se diz…? One breath, one phrase.',
        board: {
          title: 'Rescue phrases',
          lines: [
            'Pode repetir, por favor?',
            'Pode falar mais devagar?',
            'Não entendi essa palavra. O que quer dizer?',
            'Como se diz “…” em português?',
          ],
        },
      },
      { phrase: { text: 'Não entendi essa palavra. O que quer dizer?', say: 'NOWN ayn-chayn-JEE EH-suh pah-LAH-vruh. oo kee KEHR jee-ZEHR (nasal)', means: 'I did not understand that word. What does it mean?' } },
      { say: 'If you lack a word, go around it: a simpler word, a gesture, or what the thing is for. People rarely mind. Write the word down to look up later.' },
      { say: 'Do not correct yourself in every sentence. Let small mistakes pass and keep moving. Fluency is momentum, and mistakes are data for the next lesson.' },
      {
        check: {
          ask: 'Halfway through, you cannot remember the word for “umbrella.” What do you do?',
          replies: ['Stop and apologize for five minutes', 'Say what it is for: “aquilo que a gente usa quando chove”', 'End the call'],
          right: 1,
          why: 'Going around a word keeps the talk alive, and your partner usually supplies it. Stopping to apologize costs more than the missing word.',
        },
      },
      { say: 'React out loud while the other person talks: Sério? Nossa! Que legal! A listener who makes small sounds keeps the speaker going.' },
      { say: 'Keep a notepad open. Write down a good phrase you hear, and a word you were stuck on. After the call, spend five minutes on the list.' },
      {
        say: 'Close warmly and plan the next one. Say it was good, thank them for their patience and ask to talk again. Nobody forgets a warm ending.',
        board: {
          title: 'A warm close',
          lines: [
            'Foi ótimo conversar com você!',
            'Obrigado pela paciência.',
            'Vamos marcar de novo?',
            'A gente se fala. Tchau!',
          ],
        },
      },
      { speak: { text: 'Me conta mais sobre isso.', say: 'mee KOHN-tuh MYS SOH-bree EE-soo (nasal)', means: 'Tell me more about that.' } },
      { speak: { text: 'Foi ótimo conversar com você!', say: 'FOY AW-chee-moo kohn-vehr-SAR kohm voh-SEH', means: 'It was great talking with you!' } },
      { speak: { text: 'Vamos marcar de novo na semana que vem?', say: 'VAH-moos mar-KAR jee NOH-voo nah seh-MAH-nuh kee VAYN (nasal)', means: 'Shall we set up another one next week?' } },
      { say: 'If your partner cancels, do not wait. Take a trial lesson with a tutor, or record yourself answering your five topics aloud. A real person is best.' },
      {
        lab: {
          title: 'The middle of the talk',
          at: 2,
          intro: 'Come to the boteco table. Caetano is in the middle of a talk with you, and a few things are about to go wrong. Choose your moves.',
          steps: [
            { do: 'Hear Caetano', see: 'Caetano: “Ontem fui ao mercado e comprei umas goiabas. Você já provou goiaba?” You have not, and you do not know what a goiaba is.' },
            {
              do: 'Rescue yourself',
              ask: 'What do you say?',
              replies: ['Sim, sim.', 'Não conheço essa palavra. O que é goiaba?', 'Tchau.'],
              right: 1,
              why: 'Pretending to understand ends the talk later. Asking sends it forward, and Caetano is glad to explain his fruit.',
            },
            { do: 'Hear his answer', see: 'Caetano: “É uma fruta tropical, doce, rosa por dentro. Faço doce de goiaba, é uma delícia!” You are now free to ask back.' },
            {
              do: 'Ask back',
              ask: 'Which reply uses the whole rhythm?',
              replies: ['Legal.', 'Que legal! Eu nunca provei. Como você faz o doce?', 'Tá.'],
              right: 1,
              why: 'A reaction, a small detail about yourself and a question back. The other two end the thread in one word.',
            },
            {
              do: 'Watch the clock',
              ask: 'It is minute nine. How do you start to close?',
              replies: ['Silence until he leaves', 'Foi ótimo conversar! Vamos marcar de novo? Obrigado pela paciência.', 'Preciso ir. Tchau.'],
              right: 1,
              why: 'You say it was good, thank him and invite the next talk. Rushing off leaves a gap, not a friend.',
            },
          ],
          record: 'Write one rescue phrase you will use first, and why.',
          after: 'Muito bem. Being stuck did not stop you. It gave Caetano something to teach.',
        },
      },
      { translate: { ask: 'Write in Portuguese: Tell me more about that.', accept: ['Me conta mais sobre isso.', 'conta mais sobre isso', 'me fale mais sobre isso', 'fale mais sobre isso', 'me conta mais', 'me conte mais sobre isso', 'me fala mais sobre isso'], hint: 'Me conta … sobre isso.' } },
      { translate: { ask: 'Write in Portuguese: I did not understand that word.', accept: ['Não entendi essa palavra.', 'eu não entendi essa palavra', 'não entendi aquela palavra', 'eu não entendi aquela palavra', 'não entendi essa palavra, desculpa', 'não entendi a palavra', 'eu não entendi a palavra'], hint: 'Não … essa palavra.' } },
      {
        listen: {
          text: 'Desculpa, não entendi. Pode falar mais devagar?',
          ask: 'What does the speaker need?',
          replies: ['To hear it again, more slowly', 'To end the call', 'To say goodbye'],
          right: 0,
          why: 'Não entendi is I did not understand, and mais devagar is more slowly. It is the first rescue phrase of any learner.',
        },
      },
      { pause: 'Perguntas? Ask me about the rhythm, the rescue phrases, a partner who cancels, or how to close. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the rhythm of a good turn in your own words, and one question you will always have ready.',
          example: 'Answer, add one detail, ask back. My ready question: E você, o que acha?',
        },
      },
    ],
    recap: [
      'Prepare: kit at hand, a quiet place, a charged phone and a clear plan for the first minute.',
      'The rhythm of a turn is answer, add one detail, ask back; never end on a bare yes or no.',
      'Use a rescue phrase early; go around a missing word and write it down for later.',
      'Close warmly, thank them for the patience and plan the next talk; if a partner cancels, find another way to talk.',
    ],
    words: [
      { term: 'devagar', means: 'slowly', say: 'jee-vah-GAR' },
      { term: 'repetir', means: 'to repeat', say: 'heh-peh-CHEER' },
      { term: 'quer dizer', means: 'it means', say: 'KEHR jee-ZEHR' },
      { term: 'contar', means: 'to tell', say: 'kohn-TAR' },
      { term: 'palavra', means: 'word', say: 'pah-LAH-vruh' },
      { term: 'paciência', means: 'patience', say: 'pah-see-AYN-see-uh (nasal)' },
      { term: 'de novo', means: 'again', say: 'jee NOH-voo' },
      { term: 'semana que vem', means: 'next week', say: 'seh-MAH-nuh kee VAYN (nasal)' },
      { term: 'conhecer', means: 'to know (a thing, a person)', say: 'kohn-yeh-SEHR' },
      { term: 'goiaba', means: 'guava', say: 'goy-AH-buh' },
    ],
    homework: {
      deed: 'Hold your ten-minute conversation, record it with consent, note five phrases',
      how: '1. At the agreed time, hold the conversation. Before you press record, confirm they still agree, and say so again on the recording in the first minute. Then keep going for ten minutes with the rhythm and your rescue phrases.\n2. Afterward, write down five phrases or words you want to learn and three moments you got stuck.\n3. Save the recording privately.\n4. If your partner cancels, take a trial lesson with a tutor (only if you are happy to pay for it), or record yourself answering your five topics for ten minutes, and note which you did.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'port302-15',
    title: 'Project: listen back and improve',
    minutes: 13,
    goals: [
      'Review your own recording and mark what you hear',
      'Sort mistakes by whether they blocked understanding',
      'Write three fixes you can act on and test them',
    ],
    steps: [
      {
        say: 'Bom dia! Your talk is recorded. Today you listen back like a kind coach with a pencil. You will find three things to fix, not thirty.',
        board: {
          title: 'PORT 302 · Lesson 15: Listen back',
          lines: [
            'Listen once for feeling, once for facts',
            'Transcribe two minutes',
            'Mark: the you, fillers, rescues, blockers',
            'Pick three fixes, then try again',
          ],
        },
      },
      { say: 'Listen the first time without a pencil. Was it warm? Did it move? Did you laugh? That matters most, and it deserves a minute.' },
      { say: 'Then transcribe two minutes. It is slow work, and it is exactly where the learning is: you hear what you really said, not what you meant to say.' },
      {
        say: 'Mark the transcript with four signs. Each one answers a question about your talk, and none needs a teacher to read.',
        board: {
          title: 'Mark your transcript',
          lines: [
            'Circle every you and your: one set?',
            'Underline the fillers: too many, or none?',
            'Star every rescue phrase you used',
            'Box every moment you were not understood',
          ],
        },
      },
      { say: 'Now sort. A mistake that blocked understanding comes first. A mistake that did not block, such as a wrong ending, can wait. Fix what stopped the talk.' },
      {
        check: {
          ask: 'You said “eu sou com fome” and your partner understood. Another time you said “banheiro” for “banco” and she was lost. Which do you fix first?',
          replies: ['The first one, it was funnier', 'The banheiro mix-up, it blocked understanding', 'Neither, mistakes do not matter'],
          right: 1,
          why: 'The mix-up stopped the talk, so it goes first. Eu sou com fome should be estou com fome, but it did not block, so it can wait.',
        },
      },
      {
        say: 'Here is a simple scorecard for the two minutes. Four questions, each answered yes or no, and you will see your own pattern at a glance.',
        board: {
          title: 'Scorecard for two minutes',
          lines: [
            'One you the whole time? yes / no',
            'Did I ask at least three questions back?',
            'Did I use a rescue phrase when stuck?',
            'Was I understood most of the time?',
          ],
        },
      },
      { say: 'Count your fillers in the two minutes. None sounds stiff and a pile sounds nervous. Look for the ones at the joints, where they help the talk along.' },
      { phrase: { text: 'Ouvindo de novo, percebi que falo rápido demais.', say: 'oh-VEEN-doo jee NOH-voo pehr-seh-BEE kee FAH-loo HAH-pee-doo jee-MYS (nasal)', means: 'Listening again, I noticed I speak too fast.' } },
      { phrase: { text: 'Hoje eu errei, mas me fiz entender.', say: 'OH-zhee EH-oo eh-HAY mys mee FEEZ ayn-tayn-DEHR (nasal)', means: 'Today I made mistakes, but I made myself understood.' } },
      {
        say: 'Write your fixes so you can act on them. Each is one small action with an example sentence. A vague fix, like talk better, never gets done.',
        board: {
          title: 'Three good fixes',
          lines: [
            'Vague: Falar melhor.',
            'Good: Usar “estou com fome”, não “sou”.',
            'Good: Fazer uma pergunta a cada resposta.',
            'Good: Dizer “Pode repetir?” em vez de calar.',
          ],
        },
      },
      { phrase: { text: 'Na próxima vez, vou fazer mais perguntas.', say: 'nah PROH-see-muh VEHZ VOH fah-ZEHR MYS per-GOON-tahs', means: 'Next time I will ask more questions.' } },
      { say: 'Practice each fix alone first. Say the fixed sentence five times aloud, then once in a new sentence. Your own mouth makes it automatic.' },
      {
        check: {
          ask: 'Which of these is a good fix?',
          replies: ['Falar melhor.', 'Say “estou com fome” five times, then use it in a new sentence.', 'Stop saying né.'],
          right: 1,
          why: 'It is one small action with an example you can check. The first is vague, and the last throws away a filler that may be working well.',
        },
      },
      { say: 'Then try again: a five-minute second talk aimed only at your three fixes. Ask your partner to catch just those, so corrections do not bury you.' },
      { say: 'When a partner corrects you, take it kindly: Obrigado, anotei. Ask once for the right sentence, say it once and move on. Never argue grammar mid-talk.' },
      { phrase: { text: 'Percebi que preciso treinar mais as perguntas.', say: 'pehr-seh-BEE kee preh-SEE-zoo treh-ee-NAR MYS ahs per-GOON-tahs (nasal)', means: 'I noticed I need to practice questions more.' } },
      { speak: { text: 'Obrigado, anotei.', say: 'oh-bree-GAH-doo ah-noh-TAY', means: 'Thank you, I noted it.' } },
      { speak: { text: 'Pode me corrigir só nisso?', say: 'POH-jee mee koh-hee-ZHEER SOH NEE-soo', means: 'Can you correct me only on that?' } },
      { speak: { text: 'Vou treinar essa frase em casa.', say: 'VOH treh-ee-NAR EH-suh FRAH-zee ayn KAH-zuh (nasal)', means: 'I will practice this sentence at home.' } },
      { say: 'Finally, compare with your baseline. Play the one-minute recording from lesson 13, then two minutes of the talk. Note one thing that got better.' },
      {
        lab: {
          title: 'Mark a transcript',
          at: 1,
          intro: 'Come to the newsstand. Dona Zuleide has pinned up a short transcript of a learner’s talk. Mark it as you will mark your own.',
          steps: [
            { do: 'Read the transcript', see: 'Learner: “Eu sou com fome. Quero um pão, né, tipo, né?” Partner: “Fome? Você quer comer alguma coisa?” The learner nods and they both laugh.' },
            {
              do: 'Read the mistake',
              ask: 'What did “eu sou com fome” do to the talk?',
              replies: ['It made the partner check what he meant', 'Nothing at all', 'It was a filler problem'],
              right: 0,
              why: 'The partner had to stop and check. It did not break the talk, but a fix is worth it: estou com fome is the usual way to say it.',
            },
            {
              do: 'Write the fix',
              ask: 'Which fix can the learner actually do?',
              replies: ['Falar melhor.', 'Say “estou com fome” five times, then use it in a new sentence', 'Never be hungry again'],
              right: 1,
              why: 'One small action with an example. A vague fix has no first step, and a joke has no practice in it.',
            },
            {
              do: 'Read the fillers',
              ask: 'The partner says his né and tipo were natural. What do you do?',
              replies: ['Keep them, they sit at the joints', 'Drop all fillers', 'Use them in every sentence'],
              right: 0,
              why: 'Fillers at the joints are a sign of natural speech. Dropping them all sounds stiff, and a pile sounds nervous.',
            },
          ],
          record: 'Write your own three fixes from your recording.',
          after: 'Muito bem. You marked, sorted and chose. That is how every language coach works.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I made mistakes, but I made myself understood.', accept: ['Eu errei, mas me fiz entender.', 'errei, mas me fiz entender', 'eu errei mas me fiz entender', 'errei mas me fiz entender', 'eu cometi erros, mas me fiz entender', 'cometi erros, mas me fiz entender', 'eu errei, mas consegui me fazer entender', 'errei, mas consegui me fazer entender'], hint: 'Eu errei, mas me … entender.' } },
      { translate: { ask: 'Write in Portuguese: Next time I will ask more questions.', accept: ['Na próxima vez, vou fazer mais perguntas.', 'na próxima vez eu vou fazer mais perguntas', 'da próxima vez vou fazer mais perguntas', 'da próxima vez eu vou fazer mais perguntas', 'na próxima vez vou perguntar mais', 'na próxima vez eu vou perguntar mais', 'da próxima vez vou perguntar mais', 'da próxima vez eu vou perguntar mais'], hint: 'Na próxima …, vou fazer …' } },
      {
        listen: {
          text: 'Obrigado pela correção, anotei tudo.',
          ask: 'What does the speaker say?',
          replies: ['Thanks for the correction, I noted everything', 'I disagree with the correction', 'Please correct me again'],
          right: 0,
          why: 'Obrigado pela correção is thanks for the correction, and anotei tudo is I noted everything. It is the right response to feedback.',
        },
      },
      { pause: 'Perguntas? Ask me about transcribing, sorting mistakes, writing a fix or the second talk. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your three fixes, each as one small action with an example sentence.',
          example: '1. Use estou com fome, not sou. 2. Ask one question every turn. 3. Say Pode repetir? instead of staying quiet.',
        },
      },
    ],
    recap: [
      'Listen once for feeling and once for facts, then transcribe two minutes and mark the you, the fillers, the rescues and the blockers.',
      'Sort by impact: fix what blocked understanding first; small slips can wait.',
      'A good fix is one small action with an example sentence; practice it aloud, then in a new sentence.',
      'Hold a second, shorter talk aimed only at your three fixes and compare it with your baseline.',
    ],
    words: [
      { term: 'ouvir', means: 'to hear, to listen', say: 'oh-VEER' },
      { term: 'errar', means: 'to make a mistake', say: 'eh-HAR' },
      { term: 'corrigir', means: 'to correct', say: 'koh-hee-ZHEER' },
      { term: 'anotar', means: 'to note down', say: 'ah-noh-TAR' },
      { term: 'treinar', means: 'to practice, to train', say: 'treh-ee-NAR' },
      { term: 'perceber', means: 'to notice, to realize', say: 'pehr-seh-BEHR' },
      { term: 'rápido demais', means: 'too fast', say: 'HAH-pee-doo jee-MYS' },
      { term: 'da próxima vez', means: 'next time', say: 'dah PROH-see-muh VEHZ' },
      { term: 'melhorar', means: 'to improve', say: 'meh-lyoh-RAR' },
      { term: 'transcrição', means: 'transcript', say: 'trayns-kree-SOWN (nasal)' },
    ],
    homework: {
      deed: 'Transcribe two minutes of your talk, mark it, write three fixes, try them',
      how: '1. Listen to the recording once for the feeling. Then transcribe two minutes of it onto paper or a document.\n2. Mark it: circle the you and your, underline fillers, star rescue phrases, box moments you were not understood.\n3. Write three fixes, each one action with an example sentence, and say each five times aloud.\n4. Hold a second talk of about five minutes aimed at those fixes, or re-record a two-minute retelling, and note one thing that improved.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'port302-16',
    title: 'Project: finish it and show it',
    minutes: 13,
    goals: [
      'Write a one-page summary of the project with a before and an after',
      'Describe your level honestly on a résumé and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Parabéns! This is the last lesson of the series. You finish the project and learn to show it, honestly, to a school, an employer or a friend.',
        board: {
          title: 'PORT 302 · Lesson 16: Finish and show',
          lines: [
            'A one-page summary: what, who, what changed',
            'A résumé line and a portfolio piece',
            'A thirty-second answer for an interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Start with the one-page summary: the goal, the partner (a first name is enough), the date, the length, a before-and-after and your three fixes.',
        board: {
          title: 'The one-page summary',
          lines: [
            'Goal: a ten-minute conversation in Portuguese',
            'When and how: date, partner, recorded with consent',
            'Before → after: one clear difference',
            'Three fixes, and what I will do next',
          ],
        },
      },
      { say: 'A thought before the paperwork: you did something most learners never do. You spoke with a real person, for real, and then you studied what happened.' },
      { say: 'Name your level honestly. The CEFR runs A1 to C2. A2 is simple exchanges on familiar topics; B1 is handling most everyday situations.' },
      {
        say: 'Say what you did, then how you rate it. Fluent or bilingual invites a test you may not want. A true, specific line beats a big one.',
        board: {
          title: 'Say your level honestly',
          lines: [
            'Say what you did: ten minutes with a speaker',
            'Say how you rate it: self-assessed, about A2 to B1',
            'Avoid: fluent, bilingual, native-level',
            'Add proof: a summary or a clip you can show',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line about your project is honest and strong?',
          replies: ['Fluent Portuguese', 'Portuguese: self-assessed A2–B1; held a ten-minute talk with a native speaker', 'Bilingual in Portuguese and English'],
          right: 1,
          why: 'It names the level, says it is self-assessed and gives a checkable fact. The other two claim more than a ten-minute talk can show.',
        },
      },
      { say: 'An interview answer has three beats: what you did, what you learned, what it shows. Say it in English; if the job wants Portuguese, add two sentences.' },
      { phrase: { text: 'Falo português em nível conversacional.', say: 'FAH-loo pohr-too-GAYS ayn NEE-veew kohn-vehr-sah-syoh-NAHW (nasal)', means: 'I speak Portuguese at a conversational level.' } },
      { phrase: { text: 'Conversei dez minutos com um falante nativo.', say: 'kohn-vehr-SAY DEHS mee-NOO-toos kohm oom fah-LAHN-chee nah-CHEE-voo (nasal)', means: 'I talked for ten minutes with a native speaker.' } },
      { phrase: { text: 'Ainda estou aprendendo, e adoro praticar.', say: 'ah-EEN-duh ehs-TOH ah-prayn-DAYN-doo ee ah-DOH-roo prah-chee-KAR (nasal)', means: 'I am still learning, and I love to practice.' } },
      { phrase: { text: 'Posso mostrar uma gravação, se quiser.', say: 'POH-soo mohs-TRAR OO-muh grah-vah-SOWN see kee-ZEHR (nasal)', means: 'I can show a recording, if you like.' } },
      { say: 'For a portfolio, keep the summary and a thirty-second clip of your own voice. Never post a partner’s voice or name without a clear yes.' },
      {
        check: {
          ask: 'You want to put the full recording of your talk in an online portfolio. What must you do first?',
          replies: ['Nothing, you recorded it', 'Ask your partner, and share only your own voice if they say no', 'Post it and tell them afterward'],
          right: 1,
          why: 'Their voice is theirs. Ask first, and if the answer is no, share a clip of only yourself or the written summary.',
        },
      },
      {
        say: 'What next? Keep a weekly ten-minute talk, read a crônica a week, and consider an exam: CELPE-Bras for Brazil, CAPLE for Portugal.',
        board: {
          title: 'Where to go next',
          lines: [
            'A weekly ten-minute talk',
            'A crônica or news article a week',
            'An official exam: CELPE-Bras or CAPLE',
            'A trip, a club, a volunteer role',
          ],
        },
      },
      { say: 'Check each exam’s official site for dates, places and fees; they change. Treat an exam as a goal for your next project, not as a requirement.' },
      { say: 'On a résumé, put it in one line under Languages, not in your job history, unless the job uses Portuguese. Keep proof ready, not on the page.' },
      { speak: { text: 'Tive uma conversa de dez minutos em português.', say: 'CHEE-vee OO-muh kohn-VEHR-suh jee DEHS mee-NOO-toos ayn pohr-too-GAYS (nasal)', means: 'I had a ten-minute conversation in Portuguese.' } },
      { speak: { text: 'Quero continuar praticando toda semana.', say: 'KEH-roo kohn-chee-NWAR prah-chee-KAHN-doo TOH-duh seh-MAH-nuh (nasal)', means: 'I want to keep practicing every week.' } },
      { speak: { text: 'Muito obrigado pela paciência!', say: 'MWEE-too oh-bree-GAH-doo PEH-lah pah-see-AYN-see-uh (nasal)', means: 'Thank you so much for your patience!' } },
      { say: 'Thank your partner in writing, with one specific thing you learned from them. It keeps the friendship and makes the next conversation easy to ask for.' },
      {
        lab: {
          title: 'Show it to an interviewer',
          at: 0,
          intro: 'Come to the demonstration table. I will play an interviewer reading your résumé, and you will present your project, honestly and briefly.',
          steps: [
            { do: 'Hear the question', see: 'Interviewer: “I see Portuguese on your résumé. Tell me about it.” She smiles and waits.' },
            {
              do: 'Choose your answer',
              ask: 'Which answer is honest and strong?',
              replies: ['I am fluent, I have talked with lots of people.', 'I held a ten-minute talk, found three fixes and tried again. Maybe A2 to B1.', 'It is just something I did for class.'],
              right: 1,
              why: 'What you did, what you learned and how you rate it, with no inflation. The first claims too much, and the last throws the work away.',
            },
            { do: 'Hear the follow-up', see: 'Interviewer: “Can you say something in Portuguese?” You have thirty seconds.' },
            {
              do: 'Say it',
              ask: 'Which opening is best?',
              replies: ['Falo português em nível conversacional. Ainda estou aprendendo, e adoro praticar.', 'Eu sou fluente.', 'Não posso agora.'],
              right: 0,
              why: 'Two true sentences in simple Portuguese. A short true line beats a long shaky one, and it shows the skill you claim.',
            },
          ],
          record: 'Write the thirty-second answer you will give about this project.',
          after: 'Ótimo. You said what you did, what you learned and what it shows, with no inflation.',
        },
      },
      { say: 'You started this series with Oi, tudo bem? and you finish it with a ten-minute talk. That is a real distance, and it is yours.' },
      { translate: { ask: 'Write in Portuguese: I speak Portuguese at a conversational level.', accept: ['Falo português em nível conversacional.', 'eu falo português em nível conversacional', 'falo português num nível conversacional', 'eu falo português num nível conversacional', 'falo português em um nível conversacional', 'eu falo português em um nível conversacional', 'falo português de forma conversacional', 'eu falo português de forma conversacional'], hint: 'Falo português em nível …' } },
      { translate: { ask: 'Write in Portuguese: I want to keep practicing every week.', accept: ['Quero continuar praticando toda semana.', 'eu quero continuar praticando toda semana', 'quero continuar a praticar toda semana', 'eu quero continuar a praticar toda semana', 'quero seguir praticando toda semana', 'eu quero seguir praticando toda semana', 'quero continuar praticando toda a semana', 'eu quero continuar praticando toda a semana'], hint: 'Quero … praticando toda …' } },
      {
        listen: {
          text: 'Parabéns! Sua conversa foi ótima.',
          ask: 'What is being said to you?',
          replies: ['Congratulations, your conversation was great', 'Please try the conversation again', 'Your conversation was too short'],
          right: 0,
          why: 'Parabéns is congratulations, and foi ótima means it was great. It is the sentence you now have every right to hear.',
        },
      },
      { pause: 'Perguntas? Ask me about the summary, the résumé line, the interview, the exams or what to do next. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the thirty-second answer you would give in an interview about this project.',
          example: 'I held a recorded ten-minute talk in Portuguese, fixed three mistakes, and tried again. I would say between A2 and B1.',
        },
      },
    ],
    recap: [
      'A one-page summary holds the goal, the date, a before-and-after and your three fixes.',
      'Describe your level honestly: say what you did, say it is self-assessed (CEFR, such as A2–B1), and offer proof.',
      'An interview answer has three beats: what you did, what you learned, what it shows.',
      'Share only your own voice in a portfolio unless your partner clearly agrees; then plan a weekly talk or an official exam.',
    ],
    words: [
      { term: 'nível', means: 'level', say: 'NEE-veew' },
      { term: 'currículo', means: 'résumé, CV', say: 'koo-HEE-koo-loo' },
      { term: 'entrevista', means: 'interview', say: 'ayn-treh-VEES-tuh (nasal)' },
      { term: 'gravação', means: 'recording', say: 'grah-vah-SOWN (nasal)' },
      { term: 'falante nativo', means: 'native speaker', say: 'fah-LAHN-chee nah-CHEE-voo (nasal)' },
      { term: 'conversacional', means: 'conversational', say: 'kohn-vehr-sah-syoh-NAHW' },
      { term: 'parabéns', means: 'congratulations', say: 'pah-rah-BAYNS (nasal)' },
      { term: 'autoavaliação', means: 'self-assessment', say: 'ow-toh-ah-vah-lee-ah-SOWN (nasal)' },
      { term: 'certificado', means: 'certificate', say: 'sehr-chee-fee-KAH-doo' },
      { term: 'continuar', means: 'to continue', say: 'kohn-chee-NWAR' },
    ],
    homework: {
      deed: 'Finish it: a one-page summary, a résumé line, a spoken intro, a thank-you',
      how: '1. Write the one-page summary: goal, date, partner (first name), before and after, three fixes, next step.\n2. Write one honest résumé line about your Portuguese, with a level (for example A2–B1, self-assessed). You can check the levels on the Europass site.\n3. Record a thirty-second spoken intro in Portuguese, and write the English version of what you said.\n4. Send your partner a thank-you message that names one thing you learned from them.',
      link: 'https://europass.europa.eu',
    },
  },
];

export const EXAM = [
  {
    ask: 'You meet your friend’s grandmother for the first time. Which question is most fitting?',
    replies: ['Você quer sentar?', 'Ei, quer sentar?', 'A senhora quer sentar?', 'Tu queres sentar?'],
    right: 2,
    why: 'Someone much older, whom you have just met, gets a senhora, with the verb in the ela form. Você and tu are for peers, and ei is too abrupt.',
  },
  {
    ask: 'Which sentence uses the full tu verb ending, as in Portugal or careful writing?',
    replies: ['Tu vais ao jogo?', 'Tu vai ao jogo?', 'Tu vamos ao jogo?', 'Tu vão ao jogo?'],
    right: 0,
    why: 'Tu goes with -s: tu vais, tu falas, tu comes. Tu vai is the spoken Brazilian shortcut with the você verb. Vamos is nós and vão is eles.',
  },
  {
    ask: 'An older neighbor named José waves from his door. What is the friendliest respectful greeting?',
    replies: ['E aí, José!', 'Bom dia, Seu José. Tudo bem com o senhor?', 'Oi, tu. Tudo certo?', 'Bom dia, Doutor José.'],
    right: 1,
    why: 'Seu plus a man’s first name is the warm, respectful address, and o senhor goes with it. Doutor is for a doctor or lawyer.',
  },
  {
    ask: 'A friend says “Está frio hoje, né?” What does the né ask?',
    replies: ['For the time', 'For a drink', 'For a refusal', 'For agreement, like “right?”'],
    right: 3,
    why: 'Né is a short form of não é, a tag that checks you are with the speaker. You answer with pois é, é mesmo or a nod.',
  },
  {
    ask: 'How do you form the diminutive of “casa”, house?',
    replies: ['casazinha', 'casainha', 'casinha', 'casita'],
    right: 2,
    why: 'Casa ends in unstressed a, so drop it and add -inha: casinha. The -zinho form is for words ending in a stressed vowel, a nasal or a consonant. Casita is Spanish.',
  },
  {
    ask: 'A coworker says “Pode quebrar um galho para mim?” What does she want?',
    replies: ['A small favor', 'A branch from the tree', 'A new job', 'To leave early'],
    right: 0,
    why: 'Quebrar um galho is an idiom for doing someone a small favor. Word for word it is to break a branch, but nobody hears it that way.',
  },
  {
    ask: 'Which pair gives the Brazilian word and then the word used in Portugal?',
    replies: ['autocarro, ônibus', 'comboio, trem', 'ônibus, autocarro', 'telemóvel, celular'],
    right: 2,
    why: 'Brazil says ônibus; Portugal says autocarro. The others give the Portuguese word first. Trem and celular are the Brazilian words.',
  },
  {
    ask: 'Which sentence is the usual Brazilian way to say “I am eating”?',
    replies: ['Estou a comer.', 'Eu estar comer.', 'Estou comer.', 'Estou comendo.'],
    right: 3,
    why: 'Brazil uses estar plus the gerund: estou comendo. Estou a comer is the Portuguese form with a and the infinitive.',
  },
  {
    ask: 'You are talking with a friend and miss a sentence completely. What is the best thing to say?',
    replies: ['Sim, sim, claro', 'Desculpa, pode repetir mais devagar?', 'Eu não falo português', 'Tchau'],
    right: 1,
    why: 'A short polite request, in Portuguese, gets you what you need and keeps the talk going. Nodding along only hides the problem.',
  },
  {
    ask: 'Your friend says “Perdi o ônibus de novo.” Which reaction fits best?',
    replies: ['Que legal!', 'Imagina!', 'Parabéns!', 'Nossa, que pena!'],
    right: 3,
    why: 'Missing the bus again is bad news, so Nossa, que pena. Que legal and parabéns are for good news, and imagina is a reply to thanks.',
  },
  {
    ask: 'Dona Maria, about seventy, says “Pode me chamar de você.” What is the best response?',
    replies: ['Keep saying a senhora to be safe', 'Thank her, switch to você and keep Dona Maria', 'Switch to tu and drop her title', 'Ask her to say it again in writing'],
    right: 1,
    why: 'She offered, so accept warmly. Keeping Dona plus her name preserves the respect while você relaxes the verbs. Tu without her title would be too much.',
  },
  {
    ask: 'You are addressing an older man as o senhor. Which sentence stays consistent?',
    replies: ['O senhor pode me dar o teu número?', 'Tu podes me passar o seu número?', 'Você pode me dar o teu número, senhor?', 'O senhor pode me passar o seu número?'],
    right: 3,
    why: 'O senhor goes with seu. Teu belongs to tu, so mixing them breaks the set. The second starts with tu but ends with seu.',
  },
  {
    ask: 'A friend invites you out and you cannot go. Which reply is the warmest?',
    replies: ['Ah, é que eu não posso hoje, mas obrigado por convidar!', 'Não vou.', 'Não.', 'Não posso e pronto.'],
    right: 0,
    why: 'A softener, a reason and thanks. The others are correct Portuguese but sound cold, and the last sounds a little angry.',
  },
  {
    ask: 'What is the plural of “pãozinho”, a little bread roll?',
    replies: ['pãozinhos', 'pãinhos', 'pãezinhos', 'pãoszinhos'],
    right: 2,
    why: 'The plural of pão is pães, and in a diminutive both parts take the plural: pãezinhos. Pãozinho is the singular.',
  },
  {
    ask: 'A friend in Lisbon writes “Dá-me o teu telemóvel.” Which is the usual Brazilian version?',
    replies: ['Dá-me o teu celular.', 'Me dá o seu celular.', 'Me dá-te o celular.', 'Dá me o celular seu.'],
    right: 1,
    why: 'Brazil puts the pronoun first (me dá), says celular for telemóvel, and uses seu with você, the usual Brazilian you.',
  },
  {
    ask: 'Before recording your conversation partner for your project, what must you do?',
    replies: ['Ask permission and keep the file private', 'Record secretly and tell them later', 'Post it online so others can learn', 'Nothing, a voice is public'],
    right: 0,
    why: 'Consent comes first, and the file stays private unless they agree. Recording secretly breaks trust and, in some places, the law.',
  },
  {
    ask: 'A caller tells the clinic’s front desk he has chest pain and cannot breathe well. What does the desk do?',
    replies: ['Book the next free slot', 'Tell him which medicine to take', 'Ask him to call back tomorrow', 'Tell him to call 192 and alert the clinician at once'],
    right: 3,
    why: 'A desk books and does not diagnose. Anything that sounds like an emergency goes to emergency help and a clinician immediately.',
  },
  {
    ask: 'Your manager wants a report by Thursday and you need until Friday. Which reply is best?',
    replies: ['Tá bom, sem problema.', 'Impossível.', 'Entendi. Infelizmente quinta não vai dar, mas consigo entregar sexta às 10h. Pode ser?', 'Vou tentar.'],
    right: 2,
    why: 'It shows you understood, says what you can do and offers a date. A false yes costs trust later, and a flat no closes the door.',
  },
  {
    ask: 'A Brazilian form shows a birth date of 05/06/2014. Which day is that?',
    replies: ['May 6, 2014', 'June 5, 2014', 'June 5, 2041', 'May 6, 2041'],
    right: 1,
    why: 'Brazil writes the day first, so 05/06 is the fifth of June. A U.S. form would read the same digits as May 6, so spell the month out when helping.',
  },
  {
    ask: 'Which résumé line about your conversation project is honest?',
    replies: ['Fluent Portuguese', 'Bilingual in Portuguese and English', 'Portuguese: conversational, self-assessed A2–B1; held a ten-minute talk with a native speaker', 'Certified Portuguese interpreter'],
    right: 2,
    why: 'It states a level, says it is self-assessed and gives a checkable fact. The others claim more than one talk can show.',
  },
];
