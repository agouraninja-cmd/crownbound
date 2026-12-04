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
];
