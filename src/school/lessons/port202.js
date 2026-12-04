// PORT 202 — Opinions, Plans & Feelings. Professor Amílcar Mascarenhas, the
// Bate-Papo Room, the Portuguese House (Manytongues, the Language Campus). The
// room speaks pt-BR. The sixth Portuguese class, in the Portuguese of Brazil:
// opinions (eu acho que, concordo, discordo, por que / porque), the future as
// people speak it (vou + infinitive, the present) and as it is written
// (-rei, -rá; farei, direi, trarei) with the conditional (-ria; gostaria,
// poderia), the present subjunctive after espero que, tomara que, quero que,
// duvido que and talvez, and the future subjunctive after se, quando and assim
// que (quiser, puder, tiver, fizer, for, vier). The stations: the demonstration
// table (0), the newsstand with Dona Zuleide (1), the boteco table with
// Caetano (2).
//
// Pronunciation lines ("say") follow PORT 101 to 104 and PORT 201: the stressed
// syllable in capitals; an unstressed final o is "oo", final e "ee", final a
// "uh"; d before an ee sound is "j", t is "ch"; "(nasal)" marks a nasal vowel;
// an r that starts a word, or rr, is written "h"; an l that ends a syllable is
// a w sound. The shape of all of it is in ./index.js.

const PAUSE_1 = 'Perguntas? Ask me about opinions, agreeing, disagreeing, or por que and porque. Hold V to talk, or type it.';
const PAUSE_2 = 'Perguntas? Ask me about vou, the written future, or the conditional. Hold V to talk, or type it.';
const PAUSE_3 = 'Perguntas? Ask me about the subjunctive, its forms or when it is used. Hold V to talk, or type it.';
const PAUSE_4 = 'Perguntas? Ask me about se, quando and the future subjunctive. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'port202-1',
    title: 'Eu acho que…: opinions, agreeing and disagreeing',
    minutes: 13,
    goals: [
      'Give an opinion with eu acho que and na minha opinião, and give a reason',
      'Agree, disagree and soften a disagreement politely',
      'Tell por que, porque and por quê apart',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Welcome to PORT 202. In PORT 201 you told stories. Now you say what you think, and in Brazil people love to say it.',
        board: {
          title: 'PORT 202 · Lesson 1: Eu acho que…',
          lines: [
            'Eu acho que… — I think that…',
            'Concordo · Discordo — I agree · I disagree',
            'Na minha opinião · Para mim — in my opinion',
            'porque · por que · mas — because · why · but',
          ],
        },
      },
      { say: 'The key verb is achar. Acho is I think, and also I find. Eu acho que, then a normal sentence. The verb after que is an ordinary one.' },
      {
        say: 'Here are the frames. Eu acho que is the everyday one. Na minha opinião is a little more formal, and para mim is relaxed. Add a reason with porque.',
        board: {
          title: 'Giving an opinion',
          lines: [
            'Eu acho que o filme é ótimo.',
            'Na minha opinião, o café é melhor.',
            'Para mim, é muito caro.',
            'achar: acho · acha · achamos · acham',
          ],
        },
      },
      { phrase: { text: 'Eu acho que o filme é ótimo.', say: 'EH-oo AH-shoo kee oo FEEW-mee EH AW-chee-moo', means: 'I think the movie is great.' } },
      { phrase: { text: 'Na minha opinião, o café é melhor.', say: 'nah MEEN-yuh oh-pee-nee-OW (nasal) oo kah-FEH EH meh-LYOR', means: 'In my opinion, coffee is better.' } },
      { say: 'To judge things, legal is nice or great. Chato is boring or annoying. Caro and barato you know. Gostoso is tasty, and difícil is hard.' },
      { say: 'Add strength with muito or um pouco. É muito legal is very nice. É um pouco caro is a little expensive. Small words make an opinion sound natural.' },
      { phrase: { text: 'Para mim, é muito caro.', say: 'PAH-ruh MEEN (nasal) EH MWEEN-too KAH-roo', means: 'For me, it is very expensive.' } },
      {
        check: {
          ask: 'A friend says “Eu acho que o filme é chato.” You loved it. Which reply is both honest and polite?',
          replies: ['Entendo, mas eu achei muito legal.', 'Concordo, é muito legal.', 'Eu também acho chato.'],
          right: 0,
          why: 'Entendo, mas… acknowledges the other view before you give yours. Concordo and Eu também acho chato both say you agree, and you do not.',
        },
      },
      {
        say: 'To agree, say Concordo, or Eu também, me too. To agree with something negative, say Nem eu. Você tem razão says you are right.',
        board: {
          title: 'Agreeing',
          lines: [
            'Concordo. · Concordo com você.',
            'Eu também. — me too (I like it, I think so)',
            'Nem eu. — me neither',
            'Você tem razão. · É verdade. — You are right.',
          ],
        },
      },
      { say: 'Notice that eu também follows the other person. If they say Eu gosto, you say Eu também. If they say Eu não gosto, you say Eu também não, or Nem eu.' },
      { phrase: { text: 'Eu também.', say: 'EH-oo tahm-BAYN (nasal)', means: 'Me too.' } },
      { phrase: { text: 'Você tem razão.', say: 'voh-SEH TAYN (nasal) hah-ZOW (nasal)', means: 'You are right.' } },
      {
        say: 'Disagreeing is easy, and being kind takes one more word. Do not say Você está errado. Say Entendo, mas… or Pode ser, mas… or Concordo em parte.',
        board: {
          title: 'Disagreeing without a fight',
          lines: [
            'Discordo. · Não concordo muito.',
            'Entendo, mas eu acho que…',
            'Pode ser, mas… · Será?',
            'Concordo em parte. — I agree in part.',
          ],
        },
      },
      { say: 'In a real conversation you also give a reason. Eu acho que é caro porque é grande. The word porque is your tool for it.' },
      { speak: { text: 'Concordo em parte.', say: 'kon-KOR-doo ayn PAR-chee', means: 'I agree in part.' } },
      {
        say: 'Watch three look-alikes. Por que, in two words, starts a question: Por que você acha isso? Porque, in one word, answers: porque é caro.',
        board: {
          title: 'por que · porque · por quê',
          lines: [
            'Por que você acha isso? — Why do you think so?',
            'Porque é muito caro. — Because it is very expensive.',
            'Você não vai? Por quê? — at the end: why?',
            'Eu achei ótimo. — I found it great (past of achar)',
          ],
        },
      },
      { speak: { text: 'Por que você acha isso?', say: 'POOR kee voh-SEH AH-shuh EE-soo', means: 'Why do you think so?' } },
      {
        check: {
          ask: 'Complete: “___ você acha que é caro?” You are asking a why question.',
          replies: ['Porque', 'Por quê', 'Por que'],
          right: 2,
          why: 'A why question that starts a sentence uses por que, in two words. Porque answers a question, and por quê is for the end of one: Você não vai? Por quê?',
        },
      },
      { say: 'Opinions also work in the past. Eu achei ótimo says I found it great. Use achei for something you have already seen, eaten or heard.' },
      {
        lab: {
          title: 'Caetano wants your opinion',
          at: 2,
          intro: 'Come over to the boteco table. Caetano is the kind of friend who always asks what you think. Say it, and be polite when you disagree.',
          steps: [
            { do: 'Hear his question', see: 'Caetano: “Eu acho que feijoada é o melhor prato do Brasil. E você? O que você acha?” (I think feijoada is the best dish in Brazil. And you? What do you think?)' },
            {
              do: 'Understand what he asked',
              ask: 'What did he ask?',
              replies: ['What do you want?', 'What do you do?', 'What do you think?'],
              right: 2,
              why: 'O que você acha? is the question for your opinion: What do you think? It uses achar, the same verb as eu acho.',
            },
            {
              do: 'You agree with him',
              ask: 'Which is a natural way to agree?',
              replies: ['Concordo! Eu também acho.', 'Nem eu.', 'Discordo totalmente.'],
              right: 0,
              why: 'Concordo and Eu também acho both say you agree. Nem eu is for negative things (me neither), and Discordo says the opposite.',
            },
            { do: 'Hear a bold opinion', see: 'Caetano: “Eu acho que futebol é chato.” (He thinks soccer is boring. In Brazil that is a brave thing to say.)' },
            {
              do: 'Disagree politely',
              ask: 'You love soccer. Which reply is polite?',
              replies: ['Você está errado.', 'Concordo, é muito chato.', 'Entendo, mas eu acho muito legal.'],
              right: 2,
              why: 'Entendo, mas eu acho muito legal acknowledges him and gives your view. Concordo, é muito chato says you agree, and you do not. Você está errado is blunt.',
            },
          ],
          record: 'Write three opinions in Portuguese about food, music or sports, each with eu acho que and a reason with porque.',
          after: 'Muito bem. A bate-papo is not a fight. You say what you think, and you let the other person do the same.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I think the movie is good.', accept: ['Eu acho que o filme é bom.', 'acho que o filme é bom', 'eu acho o filme bom', 'acho o filme bom'], hint: 'Eu acho que … é bom.' } },
      { translate: { ask: 'Write in Portuguese: I agree with you.', accept: ['Eu concordo com você.', 'concordo com você', 'eu concordo contigo', 'concordo contigo', 'eu concordo', 'concordo'], hint: 'Eu … com você.' } },
      { speak: { text: 'Eu acho que sim.', say: 'EH-oo AH-shoo kee SEEM (nasal)', means: 'I think so.' } },
      { speak: { text: 'Eu acho que não.', say: 'EH-oo AH-shoo kee NOW (nasal)', means: 'I do not think so.' } },
      {
        listen: {
          text: 'Eu acho que é muito caro.',
          ask: 'What does he think?',
          replies: ['It is very expensive', 'It is very cheap', 'It is very far'],
          right: 0,
          why: 'Caro is expensive, and muito is very. Barato is cheap, and longe is far.',
        },
      },
      { pause: PAUSE_1 },
      {
        note: {
          prompt: 'Write three opinions in Portuguese, each with eu acho que, plus how you would politely disagree with one of them.',
          example: 'Eu acho que o café é gostoso. Eu acho que o filme é longo porque tem três horas. Entendo, mas eu acho que não.',
        },
      },
      { say: 'Ótimo. You can say what you think. Next time you say what you will do and what you would like.' },
    ],
    recap: [
      'Eu acho que… gives an opinion, with an ordinary verb after que. Na minha opinião and para mim say it too.',
      'Agree with Concordo, Eu também, Nem eu and Você tem razão. Disagree gently: Entendo, mas… or Concordo em parte.',
      'Por que starts a why question. Porque is because. Por quê comes at the end of a question.',
      'Achar also works in the past: Eu achei ótimo, I found it great.',
    ],
    words: [
      { term: 'eu acho que', means: 'I think that', say: 'EH-oo AH-shoo kee' },
      { term: 'na minha opinião', means: 'in my opinion', say: 'nah MEEN-yuh oh-pee-nee-OW (nasal)' },
      { term: 'concordo', means: 'I agree', say: 'kon-KOR-doo' },
      { term: 'discordo', means: 'I disagree', say: 'jees-KOR-doo' },
      { term: 'você tem razão', means: 'you are right', say: 'voh-SEH TAYN (nasal) hah-ZOW (nasal)' },
      { term: 'eu também', means: 'me too', say: 'EH-oo tahm-BAYN (nasal)' },
      { term: 'nem eu', means: 'me neither', say: 'NAYN (nasal) EH-oo' },
      { term: 'por que', means: 'why (a question)', say: 'POOR kee' },
      { term: 'porque', means: 'because', say: 'poor-KEE' },
      { term: 'legal', means: 'nice, great, cool', say: 'leh-GOW' },
      { term: 'chato', means: 'boring, annoying', say: 'SHAH-too' },
      { term: 'gostoso', means: 'tasty', say: 'gohs-TOH-zoo' },
      { term: 'concordo em parte', means: 'I agree in part', say: 'kon-KOR-doo ayn PAR-chee' },
      { term: 'pode ser, mas…', means: 'maybe, but…', say: 'POH-jee SEHR MAHS' },
    ],
    homework: {
      deed: 'Give five opinions in Portuguese, with reasons, aloud or in writing',
      how: 'Pick five things you know well: a movie, a food, a song, a sport, a place. For each, write Eu acho que… and a reason with porque. Then write one polite disagreement as if a friend said the opposite: Entendo, mas… Read all six aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'port202-2',
    title: 'Vou, farei, gostaria: the future and the conditional',
    minutes: 14,
    goals: [
      'Talk about the future the way Brazilians speak it, with vou and the present',
      'Read and write the simple future (-rei, -rá) and its three irregulars',
      'Make polite requests and wishes with gostaria and poderia',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? There are three ways to talk about tomorrow in Portuguese. One is for speaking, one is for writing, and one is for being polite.',
        board: {
          title: 'PORT 202 · Lesson 2: Vou, farei, gostaria',
          lines: [
            'Vou viajar amanhã. — speech: going to',
            'Viajo amanhã. — the present, with a time word',
            'Viajarei amanhã. — writing, news, formal',
            'Gostaria de viajar. — would like (polite)',
          ],
        },
      },
      { say: 'In speech Brazilians nearly always use vou plus the infinitive: you learned it in PORT 103. Vou comer, vamos sair, ela vai chegar.' },
      { say: 'The present also works for the future if a time word is there. Amanhã eu trabalho. Semana que vem a gente viaja. Daqui a pouco eu chego.' },
      { phrase: { text: 'Daqui a pouco eu chego.', say: 'dah-KEE ah POH-koo EH-oo SHEH-goo', means: 'I will be there in a little while.' } },
      {
        say: 'The simple future, with -rei and -rá, is for writing: signs, news, horoscopes, promises. You add the ending to the whole infinitive.',
        board: {
          title: 'The simple future (written)',
          lines: [
            'falar → falarei · falará · falaremos · falarão',
            'comer → comerei · comerá · comeremos · comerão',
            'abrir → abrirei · abrirá · abriremos · abrirão',
            'Ela chegará amanhã. · O museu abrirá às nove.',
          ],
        },
      },
      { phrase: { text: 'Ela chegará amanhã.', say: 'EH-luh sheh-gah-RAH ah-mah-NYUH (nasal)', means: 'She will arrive tomorrow.' } },
      { say: 'Three verbs are irregular, and they are common: fazer, dizer and trazer. They lose a syllable: farei, direi, trarei. The endings stay the same.' },
      {
        say: 'Here they are. If you meet any other verb in a written future, just remove the ending and you will find the infinitive.',
        board: {
          title: 'The three irregular futures',
          lines: [
            'fazer → farei · fará · faremos · farão',
            'dizer → direi · dirá · diremos · dirão',
            'trazer → trarei · trará · traremos · trarão',
            'Eu farei o possível. — I will do what I can.',
          ],
        },
      },
      { phrase: { text: 'Eu farei o possível.', say: 'EH-oo fah-RAY oo poh-SEE-vew', means: 'I will do what I can.' } },
      {
        check: {
          ask: 'Which is the everyday spoken way to say “I am going to call you tomorrow”?',
          replies: ['Ligarei para você amanhã.', 'Vou ligar para você amanhã.', 'Ligaria para você amanhã.'],
          right: 1,
          why: 'In speech Brazilians use vou plus the infinitive. Ligarei is correct but written or formal, and ligaria is the conditional, a different meaning.',
        },
      },
      {
        say: 'Now the conditional, for what you would do and for politeness. Same stem as the future, but with the endings -ia. Eu and você are the same.',
        board: {
          title: 'The conditional: would',
          lines: [
            'falar → falaria · falaria · falaríamos · falariam',
            'comer → comeria · comeria · comeríamos · comeriam',
            'fazer → faria · dizer → diria · trazer → traria',
            'gostar → gostaria · poder → poderia',
          ],
        },
      },
      { say: 'Gostaria de is the polite way to say I would like. Poderia is could you. Both soften a request. Eu queria, from PORT 102, is the everyday one.' },
      { phrase: { text: 'Eu gostaria de um café, por favor.', say: 'EH-oo gohs-tah-REE-uh jee oom kah-FEH poor fah-VOR', means: 'I would like a coffee, please.' } },
      { phrase: { text: 'Você poderia me ajudar?', say: 'voh-SEH poh-deh-REE-uh mee ah-zhoo-DAR', means: 'Could you help me?' } },
      { say: 'In everyday speech you also hear Você podia me ajudar? with the imperfect form. That is perfectly natural. Poderia is a notch more polite.' },
      { say: 'The conditional also gives advice. No seu lugar, eu iria is in your place I would go. It is gentler than Você deve ir, you should go.' },
      { phrase: { text: 'No seu lugar, eu iria.', say: 'noo SEH-oo loo-GAR EH-oo ee-REE-uh', means: 'In your place, I would go.' } },
      { say: 'To close the loop: speak with vou, write with -rei and -rá, and ask with gostaria. Now go to the newsstand, where the written future lives.' },
      {
        lab: {
          title: 'The newsstand’s horoscope',
          at: 1,
          intro: 'Come over to the newsstand. Dona Zuleide reads the horoscope and the forecast, and both are written in the future you just learned.',
          steps: [
            { do: 'Hear the horoscope', see: 'Dona Zuleide: “Aqui diz: Você conhecerá alguém especial e terá uma semana feliz.” (It says here: You will meet someone special and have a happy week.)' },
            {
              do: 'Spot the ending',
              ask: 'Which ending marks “you will” in “conhecerá”?',
              replies: ['-ei', '-ia', '-á'],
              right: 2,
              why: 'The -á is for você, ele and ela in the simple future. The -ei is for eu, and -ia is the conditional.',
            },
            { do: 'Read the forecast', see: 'Under it: “Amanhã fará calor e a noite terminará com chuva.” (Tomorrow will be hot, and the night will end with rain.)' },
            {
              do: 'Find the irregular',
              ask: 'Which verb in the forecast is irregular?',
              replies: ['fará, from fazer', 'terminará, from terminar', 'chuva, from chover'],
              right: 0,
              why: 'Fará comes from fazer, whose future stem is far-. Terminará is regular: terminar plus á.',
            },
            {
              do: 'Ask politely for a paper',
              ask: 'Which request is the most polite?',
              replies: ['Me dá o jornal.', 'Eu gostaria de um jornal, por favor.', 'Eu quero o jornal.'],
              right: 1,
              why: 'Gostaria is the conditional of gostar and is the polite way to ask. Me dá and Eu quero are direct.',
            },
          ],
          record: 'Write a one-line horoscope for a friend in Portuguese, using two written futures such as conhecerá, terá or fará.',
          after: 'Bonito. Now you can read the horoscope, and the news, in the future tense.',
        },
      },
      {
        solve: {
          title: 'The written future',
          prompt: 'A sign says: “O museu ___ às nove horas amanhã.” Type the missing word: the simple future of abrir for ele, as it is written.',
          answer: 'abrirá',
          accept: ['abrira'],
          hints: [
            'Take the whole infinitive: abrir.',
            'Add the ending for ele: -á.',
            'The word is abrir plus á.',
          ],
          solution: 'The future is the infinitive plus the ending: abrir + á = abrirá. O museu abrirá às nove horas amanhã.',
          after: 'Abrirá. Remember the accent: abrirá is will open, abriria is would open.',
        },
      },
      {
        check: {
          ask: 'You are writing a formal note. Which is right for “I will tell the truth”?',
          replies: ['Eu direi a verdade.', 'Eu dizerei a verdade.', 'Eu diria a verdade.'],
          right: 0,
          why: 'Dizer is irregular in the future: direi. Dizerei is not a word, and diria is the conditional: I would say.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I would like a coffee, please.', accept: ['Eu gostaria de um café, por favor.', 'gostaria de um café por favor', 'eu gostaria de um café', 'gostaria de um café', 'eu queria um café, por favor', 'eu queria um café por favor', 'eu queria um café'], hint: 'Eu … de um café…' } },
      { translate: { ask: 'Write in Portuguese: She will arrive tomorrow.', accept: ['Ela chegará amanhã.', 'ela vai chegar amanhã', 'chegará amanhã', 'vai chegar amanhã', 'ela chega amanhã', 'chega amanhã', 'amanhã ela chegará', 'amanhã ela vai chegar', 'amanhã ela chega'], hint: 'Ela … amanhã.' } },
      { speak: { text: 'Eu gostaria de um café, por favor.', say: 'EH-oo gohs-tah-REE-uh jee oom kah-FEH poor fah-VOR', means: 'I would like a coffee, please.' } },
      { speak: { text: 'Você poderia me ajudar?', say: 'voh-SEH poh-deh-REE-uh mee ah-zhoo-DAR', means: 'Could you help me?' } },
      { speak: { text: 'Semana que vem eu vou viajar.', say: 'seh-MAH-nuh kee VAYN (nasal) EH-oo VOH vee-ah-ZHAR', means: 'Next week I am going to travel.' } },
      {
        listen: {
          text: 'Você poderia me ajudar?',
          ask: 'What did she ask?',
          replies: ['Could you help me?', 'Will you help me tomorrow?', 'Did you help me?'],
          right: 0,
          why: 'Poderia is the polite conditional: could you. Tomorrow would need amanhã, and the past would be você me ajudou.',
        },
      },
      { pause: PAUSE_2 },
      {
        explain: {
          ask: 'In your own words: when do you use vou plus the infinitive, and when the simple future with -rei?',
          look: ['speak', 'spoken', 'write', 'written', 'formal', 'news', 'vou'],
          model: 'In everyday speech you use vou plus the infinitive. The simple future, with -rei and -rá, is mostly written: news, signs, horoscopes, formal promises.',
        },
      },
      { say: 'Ótimo. You can plan, promise and ask politely. Next time you will say what you hope, with the subjunctive.' },
    ],
    recap: [
      'In speech, use vou plus the infinitive, or the present with a time word: Amanhã eu trabalho.',
      'The simple future is written: falarei, falará, falaremos, falarão. Irregular: farei, direi, trarei.',
      'The conditional, with -ia, is for would and politeness: gostaria de, poderia.',
      'Time words: amanhã, semana que vem, daqui a pouco.',
    ],
    words: [
      { term: 'amanhã', means: 'tomorrow', say: 'ah-mah-NYUH (nasal)' },
      { term: 'semana que vem', means: 'next week', say: 'seh-MAH-nuh kee VAYN (nasal)' },
      { term: 'daqui a pouco', means: 'in a little while', say: 'dah-KEE ah POH-koo' },
      { term: 'falarei', means: 'I will speak (written)', say: 'fah-lah-RAY' },
      { term: 'falará', means: 'he, she, you will speak', say: 'fah-lah-RAH' },
      { term: 'farei', means: 'I will do, make', say: 'fah-RAY' },
      { term: 'direi', means: 'I will say', say: 'jee-RAY' },
      { term: 'trarei', means: 'I will bring', say: 'trah-RAY' },
      { term: 'gostaria', means: 'I would like', say: 'gohs-tah-REE-uh' },
      { term: 'poderia', means: 'could, would be able', say: 'poh-deh-REE-uh' },
      { term: 'no seu lugar', means: 'in your place', say: 'noo SEH-oo loo-GAR' },
      { term: 'o possível', means: 'what is possible', say: 'oo poh-SEE-vew' },
    ],
    homework: {
      deed: 'Write five plans and three polite requests in Portuguese',
      how: 'Write five sentences about next week, in speech (vou plus the infinitive) and then rewrite two of them in the written future (-rei, -rá). Then write three polite requests with gostaria de and poderia, as if at a café, a hotel and a shop. Read the requests aloud, softly.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'port202-3',
    title: 'Tomara que…: the subjunctive for hopes and doubts',
    minutes: 14,
    goals: [
      'Form the present subjunctive of regular and common irregular verbs',
      'Use it after espero que, tomara que, quero que, duvido que and talvez',
      'Tell when the subjunctive is not needed (acho que, same subject)',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Today is the lesson everyone is afraid of: the subjunctive. It is smaller than you think, and Brazilians use it all day.',
        board: {
          title: 'PORT 202 · Lesson 3: Tomara que…',
          lines: [
            'Tomara que faça sol! — I hope it is sunny!',
            'Espero que você goste. — I hope you like it.',
            'Duvido que ele venha. — I doubt he will come.',
            'Talvez eu vá. — Maybe I will go.',
          ],
        },
      },
      { say: 'The subjunctive is not a tense. It is a mood: the way a verb sounds when the sentence is about hope, doubt, wish or what you want someone else to do.' },
      { say: 'Facts use the normal verb. Hopes, doubts and wishes use the subjunctive. Eu sei que ele vem. Mas: espero que ele venha. Same verb, different mood.' },
      {
        say: 'Forming it is a trick with vowels. Take the eu form of the present, drop the -o, and add the opposite vowel. Verbs in -ar get e. The others get a.',
        board: {
          title: 'Present subjunctive: the opposite vowel',
          lines: [
            'falo → fale · fale · falemos · falem',
            'como → coma · coma · comamos · comam',
            'abro → abra · abra · abramos · abram',
            'Espero que você goste. · Quero que você coma.',
          ],
        },
      },
      { phrase: { text: 'Espero que você goste.', say: 'ehs-PEH-roo kee voh-SEH GOHS-chee', means: 'I hope you like it.' } },
      { say: 'The spelling keeps the sound, as in cheguei and fiquei from PORT 201: chego gives chegue, fico gives fique, começo gives comece.' },
      { say: 'Irregular eu forms carry over: faço gives faça, tenho gives tenha, venho gives venha, digo gives diga. A few verbs break the trick.' },
      {
        say: 'Here are the common ones. Learn seja, esteja and vá first. Then tenha, faça, possa, venha, saiba and dê.',
        board: {
          title: 'Common irregular subjunctives',
          lines: [
            'ser → seja · estar → esteja · ir → vá',
            'ter → tenha · vir → venha · fazer → faça',
            'poder → possa · dizer → diga · ver → veja',
            'saber → saiba · dar → dê · querer → queira',
          ],
        },
      },
      { phrase: { text: 'Tomara que faça sol amanhã.', say: 'toh-MAH-ruh kee FAH-suh SOHW ah-mah-NYUH (nasal)', means: 'I hope it is sunny tomorrow.' } },
      {
        say: 'What triggers it? Hope: espero que, tomara que. Want: quero que. Doubt: duvido que. Maybe: talvez. Judgment: é importante que.',
        board: {
          title: 'What triggers the subjunctive',
          lines: [
            'Hope: Espero que · Tomara que',
            'Want: Quero que você venha.',
            'Doubt: Duvido que · Não acho que',
            'Maybe: Talvez eu vá. · Pode ser que chova.',
            'Judgment: É importante que você saiba.',
          ],
        },
      },
      { phrase: { text: 'Duvido que ele saiba.', say: 'doo-VEE-doo kee EH-lee SY-buh', means: 'I doubt he knows.' } },
      { say: 'Recall lesson 1. Eu acho que é caro uses the plain present. But Não acho que seja caro takes the subjunctive. An opinion is firm, a doubt is not.' },
      {
        check: {
          ask: 'Which sentence takes the subjunctive?',
          replies: ['Acho que ela chega cedo.', 'Sei que ela chega cedo.', 'Duvido que ela chegue cedo.'],
          right: 2,
          why: 'Duvido que expresses doubt, so the verb is in the subjunctive: chegue. Acho que and sei que state something as true, so they take the plain present, chega.',
        },
      },
      { say: 'One more rule. If you hope or want to do it yourself, use the infinitive: Espero conseguir. For someone else: Espero que você consiga.' },
      { say: 'Tomara is a wish all by itself. Tomara! means I hope so. And Tomara que não is I hope not. You will hear it in every conversation in Brazil.' },
      { say: 'Talvez, maybe, is the easiest trigger. Talvez eu vá, maybe I will go. In careful speech and writing, talvez is followed by the subjunctive.' },
      { phrase: { text: 'Espero que dê certo.', say: 'ehs-PEH-roo kee DEH SEHR-too', means: 'I hope it works out.' } },
      {
        lab: {
          title: 'Caetano’s big day',
          at: 2,
          intro: 'Come over to the boteco table. Caetano has a job interview tomorrow, and he is nervous. Give him your best hopes.',
          steps: [
            { do: 'Hear his news', see: 'Caetano: “Amanhã eu tenho uma entrevista de emprego. Tomara que dê tudo certo!” (Tomorrow I have a job interview. I hope it all goes well!)' },
            {
              do: 'Why dê?',
              ask: 'Why does he say “dê” and not “dá”?',
              replies: ['Tomara que asks for the subjunctive', 'Dá is a past form', 'It is a spelling mistake'],
              right: 0,
              why: 'Tomara que expresses hope and always takes the subjunctive. Dar is irregular there: dê. Dá is the plain present.',
            },
            {
              do: 'Wish him luck',
              ask: 'Which wish is correct?',
              replies: ['Espero que você consegue.', 'Espero que você consiga.', 'Espero que você conseguir.'],
              right: 1,
              why: 'From consigo, you drop the o and add the vowel a: consiga. Espero que triggers the subjunctive. Consegue is plain present, and conseguir is the infinitive.',
            },
            { do: 'Hear his worry', see: 'Caetano: “Estou nervoso. Não acho que eu esteja pronto.” (I am nervous. I do not think I am ready.)' },
            {
              do: 'Why esteja?',
              ask: 'Why “esteja” after “Não acho que”?',
              replies: ['Because estar is always irregular', 'Because it is the past', 'Because doubt takes the subjunctive'],
              right: 2,
              why: 'Não acho que expresses doubt, so it takes the subjunctive: esteja. Eu acho que… would be plain, estou. The irregular form is the effect, not the reason.',
            },
            {
              do: 'Reassure him',
              ask: 'Which sentence is the best encouragement?',
              replies: ['Acho que você esteja pronto.', 'Eu acho que você está pronto, sim!', 'Eu acho que você estar pronto.'],
              right: 1,
              why: 'A positive opinion with acho que takes the plain present: está. The subjunctive would need doubt or hope, as in Espero que você esteja pronto.',
            },
          ],
          record: 'Write three hopes for a friend in Portuguese, one each with Tomara que, Espero que and Quero que.',
          after: 'Tomara que ele consiga! You just met the subjunctive after hope and after doubt.',
        },
      },
      {
        check: {
          ask: 'Quero que você ___ amanhã. Which form of vir fits?',
          replies: ['vem', 'venha', 'vir'],
          right: 1,
          why: 'Quero que is a want about another person, so the subjunctive: venha, from venho. Vem is the plain present, and vir is the infinitive.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I hope you like it.', accept: ['Espero que você goste.', 'eu espero que você goste', 'espero que goste', 'eu espero que goste', 'espero que você goste disso', 'tomara que você goste', 'tomara que goste'], hint: 'Espero que você …' } },
      { translate: { ask: 'Write in Portuguese: Hopefully it won’t rain.', accept: ['Tomara que não chova.', 'espero que não chova', 'eu espero que não chova', 'tomara que não chova hoje', 'tomara que não chova amanhã'], hint: 'Tomara que não …' } },
      { speak: { text: 'Quero que você venha.', say: 'KEH-roo kee voh-SEH VEHN-yuh', means: 'I want you to come.' } },
      { speak: { text: 'Talvez eu vá.', say: 'tahw-VEHS EH-oo VAH', means: 'Maybe I will go.' } },
      { speak: { text: 'Não acho que seja caro.', say: 'NOW (nasal) AH-shoo kee SAY-zhuh KAH-roo', means: 'I do not think it is expensive.' } },
      {
        listen: {
          text: 'Tomara que ele venha!',
          ask: 'What does she hope?',
          replies: ['That he never comes', 'That he comes', 'That he stays home'],
          right: 1,
          why: 'Tomara que expresses hope, and venha is the subjunctive of vir: that he comes. The speaker wants it.',
        },
      },
      { pause: PAUSE_3 },
      {
        note: {
          prompt: 'In Portuguese, write three hopes with Tomara que, Espero que and Quero que. Then one doubt with Duvido que.',
          example: 'Tomara que faça sol. Espero que você goste. Quero que a Ana venha. Duvido que chova.',
        },
      },
      { say: 'Muito bem. You are using the subjunctive. Next time we use it for the future, after se and quando.' },
    ],
    recap: [
      'The present subjunctive: from the eu form, drop the -o and add the opposite vowel. -ar takes e, -er and -ir take a.',
      'Common irregulars: seja, esteja, vá, tenha, venha, faça, possa, saiba, dê.',
      'Triggers: espero que, tomara que, quero que, duvido que, não acho que, talvez, é importante que.',
      'Acho que and sei que take the plain present. If the subject is the same, use the infinitive: espero conseguir.',
    ],
    words: [
      { term: 'espero que', means: 'I hope that', say: 'ehs-PEH-roo kee' },
      { term: 'tomara que', means: 'I hope, hopefully', say: 'toh-MAH-ruh kee' },
      { term: 'quero que', means: 'I want (you) to', say: 'KEH-roo kee' },
      { term: 'duvido que', means: 'I doubt that', say: 'doo-VEE-doo kee' },
      { term: 'talvez', means: 'maybe', say: 'tahw-VEHS' },
      { term: 'seja', means: 'that (it) be', say: 'SAY-zhuh' },
      { term: 'esteja', means: 'that (it) be (state)', say: 'ehs-TAY-zhuh' },
      { term: 'vá', means: 'that (he) go', say: 'VAH' },
      { term: 'tenha', means: 'that (he) have', say: 'TEHN-yuh' },
      { term: 'faça', means: 'that (he) do, make', say: 'FAH-suh' },
      { term: 'venha', means: 'that (he) come', say: 'VEHN-yuh' },
      { term: 'possa', means: 'that (he) can', say: 'POH-suh' },
      { term: 'saiba', means: 'that (he) know', say: 'SY-buh' },
      { term: 'dê certo', means: 'work out well', say: 'DEH SEHR-too' },
    ],
    homework: {
      deed: 'Write ten sentences with the subjunctive about people you know',
      how: 'Write ten sentences in Portuguese about real people in your life: five hopes (Espero que… and Tomara que…), two wants (Quero que…) and three doubts (Duvido que… or Não acho que…). Underline each subjunctive verb and check its form against today’s board. Read the hopes aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'port202-4',
    title: 'Se você quiser: the future subjunctive',
    minutes: 14,
    goals: [
      'Form the future subjunctive from the eles form of the past',
      'Use it after se, quando, assim que and quem, for real future plans',
      'Make plans, invitations and promises that sound like a Brazilian',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? The last piece: the future subjunctive. It is the form behind Se você quiser, the most useful phrase in Brazilian invitations.',
        board: {
          title: 'PORT 202 · Lesson 4: Se você quiser',
          lines: [
            'Se você quiser, a gente vai. — If you want, we go.',
            'Se chover, eu fico em casa. — If it rains, I stay home.',
            'Quando eu chegar, eu ligo. — When I arrive, I call.',
            'Se Deus quiser! — God willing!',
          ],
        },
      },
      { say: 'Use it when something has not happened yet, and may or may not: If you want. If it rains. When I arrive. It is about a future possibility.' },
      {
        say: 'Forming it is easy, because you already know the eles form of the past from PORT 201. Take it, drop the -am, and what is left is your stem.',
        board: {
          title: 'The future subjunctive: from eles, past',
          lines: [
            'falaram → falar · comeram → comer · abriram → abrir',
            'fizeram → fizer · tiveram → tiver',
            'foram → for · vieram → vier · puderam → puder',
            'quiseram → quiser · disseram → disser',
          ],
        },
      },
      { say: 'For regular verbs, the eu and você forms look exactly like the infinitive: se eu falar, se você comer. Irregulars carry the irregular stem.' },
      {
        say: 'The endings: eu and você and ele add nothing. Nós adds -mos, and eles add -em. So se você quiser, se nós quisermos, se eles quiserem.',
        board: {
          title: 'The endings, with querer',
          lines: [
            'se eu quiser · se você quiser',
            'se nós quisermos',
            'se eles quiserem',
            'Se você quiser, eu vou com você.',
          ],
        },
      },
      { phrase: { text: 'Se você quiser, eu vou.', say: 'see voh-SEH kee-ZEHR EH-oo VOH', means: 'If you want, I will go.' } },
      { phrase: { text: 'Se chover, eu fico em casa.', say: 'see shoh-VEHR EH-oo FEE-koo ayn KAH-zuh', means: 'If it rains, I stay home.' } },
      {
        say: 'Quando works the same way for a single future time. Quando eu chegar, eu ligo. Assim que eu souber, aviso. Assim que means as soon as.',
        board: {
          title: 'quando · assim que · depois que',
          lines: [
            'Quando eu chegar, eu ligo para você.',
            'Assim que eu souber, eu aviso.',
            'Depois que você terminar, a gente sai.',
            'Quem quiser pode vir. — Whoever wants can come.',
          ],
        },
      },
      { speak: { text: 'Quando eu chegar, eu ligo.', say: 'KWAN-doo EH-oo sheh-GAR EH-oo LEE-goo', means: 'When I arrive, I call.' } },
      { say: 'Compare. Quando eu chego em casa, eu janto: that is a habit, so the present. Quando eu chegar amanhã, eu ligo: one future time, so the subjunctive.' },
      {
        check: {
          ask: 'Which sentence is a habit, not one future event?',
          replies: ['Quando eu chegar amanhã, eu ligo.', 'Quando eu chego em casa, eu janto.', 'Quando eu chegar, eu te aviso.'],
          right: 1,
          why: 'Quando eu chego em casa says what you do every time: a habit, so the present. The other two are about a future arrival that has not happened.',
        },
      },
      { say: 'Se works the same way. Se você puder, se eu tiver tempo, se você vier, se eu for ao Rio. Each says: it may happen, and if it does…' },
      { say: 'Quiser also gives you Como você quiser, as you like, and O que você quiser, whatever you want. These are common, and they sound very friendly.' },
      { phrase: { text: 'Como você quiser.', say: 'KOH-moo voh-SEH kee-ZEHR', means: 'As you like.' } },
      { say: 'Quem is also useful. Quem quiser pode vir means whoever wants can come. Onde você quiser is wherever you like. Same quiser, new shapes.' },
      { phrase: { text: 'Se Deus quiser!', say: 'see DEH-oos kee-ZEHR', means: 'God willing!' } },
      { say: 'A warning. An imaginary if, as in if I were rich, uses yet another form. We leave it aside. Today is for plans that are real and possible.' },
      {
        lab: {
          title: 'Building the form',
          at: 0,
          intro: 'Come over to the demonstration table. I have a few verbs laid out. Turn each one into its future subjunctive.',
          steps: [
            { do: 'Take the past: eles falaram', see: 'Cross out the -am: falaram becomes falar. For regular verbs the future subjunctive is the infinitive, so you already know it.' },
            {
              do: 'Take the past: eles tiveram',
              ask: 'What is the future subjunctive of ter?',
              replies: ['tiver', 'ter', 'tenha'],
              right: 0,
              why: 'Tiveram minus -am is tiver: se eu tiver tempo. Ter is the infinitive, and tenha is the present subjunctive from lesson 3.',
            },
            { do: 'Take the past: eles fizeram', see: 'Cross out the -am: fizer. Se você fizer o jantar, eu lavo os pratos. The stem fiz- stays in every person.' },
            {
              do: 'Take the past: eles foram',
              ask: 'What do you get for ir?',
              replies: ['vá', 'ir', 'for'],
              right: 2,
              why: 'Foram minus -am is for: se você for ao Rio. It is also the form for ser, since both verbs share one past.',
            },
          ],
          record: 'Write the future subjunctive for querer, poder, vir, dizer and saber.',
          after: 'Isso mesmo. One rule, and it works for every verb you know.',
        },
      },
      {
        solve: {
          title: 'The future subjunctive',
          prompt: 'Complete: “Se você ___ o bolo, eu levo o café.” Type the missing word: the future subjunctive of fazer for você.',
          answer: 'fizer',
          hints: [
            'Start from the past of eles: fizeram.',
            'Drop the -am from fizeram.',
            'What is left is fizer.',
          ],
          solution: 'Fazer in the past of eles is fizeram. Drop the -am: fizer. Se você fizer o bolo, eu levo o café.',
          after: 'Fizer. If you make the cake, I bring the coffee: a very Brazilian deal.',
        },
      },
      {
        lab: {
          title: 'Caetano makes weekend plans',
          at: 2,
          intro: 'Come over to the boteco table. Caetano is planning Sunday, and every plan has an if in it.',
          steps: [
            { do: 'Hear his invitation', see: 'Caetano: “Domingo eu vou ao parque. Se você quiser, venha comigo.” (Sunday I am going to the park. If you want, come with me.)' },
            {
              do: 'Understand the if',
              ask: 'What does “Se você quiser” mean?',
              replies: ['If you want to', 'Because you wanted', 'When you wanted'],
              right: 0,
              why: 'Quiser is the future subjunctive of querer. Se você quiser is if you want, about the future, so nothing has been decided yet.',
            },
            {
              do: 'Answer yes, with a condition',
              ask: 'How do you say “If I can, I will go”?',
              replies: ['Se eu posso, eu vou.', 'Se eu puder, eu vou.', 'Se eu possa, eu vou.'],
              right: 1,
              why: 'Puder is the future subjunctive of poder, from puderam. Posso is the plain present, and possa is the present subjunctive.',
            },
            { do: 'Hear his plan B', see: 'Caetano: “E se chover? A gente fica aqui no boteco e toma um café.” (And if it rains? We stay here at the boteco and have coffee.)' },
            {
              do: 'Promise to call',
              ask: 'Which says “When I arrive, I will call you”?',
              replies: ['Quando eu cheguei, eu ligo para você.', 'Quando eu chego, eu liguei para você.', 'Quando eu chegar, eu ligo para você.'],
              right: 2,
              why: 'A single future arrival uses quando plus the future subjunctive: chegar. The other two mix present and past in ways that do not match the meaning.',
            },
          ],
          record: 'Write, in Portuguese, three plans for this weekend, each with se or quando and the future subjunctive.',
          after: 'Combinado. In Brazil every plan is flexible, and the subjunctive is how you say it.',
        },
      },
      {
        check: {
          ask: 'Choose the verb: “Assim que ele ___, eu aviso.” (saber)',
          replies: ['sabe', 'souber', 'saiba'],
          right: 1,
          why: 'A future moment after assim que takes the future subjunctive. Souber comes from souberam, and sabe is the plain present. Saiba is the present subjunctive, which does not fit here.',
        },
      },
      {
        code: {
          title: 'Make plans for the weekend',
          kind: 'write',
          prompt: 'In Portuguese, write four to eight sentences of weekend plans. Use se and quando each at least once, with the future subjunctive: quiser, puder, tiver, chover, chegar…',
          starter: 'Se você quiser, a gente sai no sábado.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Uses se', uses: '\\bse\\b', flags: 'i' },
            { name: 'Uses quando', uses: '\\bquando\\b', flags: 'i' },
            { name: 'A future subjunctive (quiser, puder, tiver, chover, chegar…)', uses: '\\b(se|quando|assim que|depois que)\\s+(\\S+\\s+){0,2}(quiser|puder|tiver|fizer|chover|chegar|souber|vier|for|estiver|terminar|precisar|sair|ficar|acabar|voltar|começar|der|disser|quisermos|pudermos|tivermos)\\b', flags: 'i' },
          ],
          hints: [
            'Start with an invitation: Se você quiser, a gente sai no sábado.',
            'Add a plan B: Se chover, a gente fica em casa.',
            'Add a promise with quando: Quando eu chegar, eu te ligo.',
          ],
          solution: 'Se você quiser, a gente sai no sábado. Se fizer sol, vamos ao parque de manhã. Se chover, a gente fica em casa e faz um bolo. Quando eu chegar, eu te ligo. Se você puder, traga o café.',
          review: 'The professor looks for se and quando with the future subjunctive, a plan B, a promise, and forms that match: quiser, puder, chegar.',
          after: 'Combinado. Four lessons ago you could say ontem eu falei. Now you plan Sunday.',
        },
      },
      { translate: { ask: 'Write in Portuguese: If you want, we can go.', accept: ['Se você quiser, a gente pode ir.', 'se você quiser a gente pode ir', 'se você quiser, nós podemos ir', 'se você quiser nós podemos ir', 'se quiser, a gente pode ir', 'se quiser a gente pode ir', 'se quiser, nós podemos ir', 'se quiser nós podemos ir', 'se você quiser, podemos ir', 'se você quiser podemos ir', 'se quiser, podemos ir', 'se quiser podemos ir', 'a gente pode ir se você quiser', 'nós podemos ir se você quiser', 'podemos ir se você quiser', 'a gente pode ir se quiser', 'podemos ir se quiser'], hint: 'Se você …, a gente pode ir.' } },
      { translate: { ask: 'Write in Portuguese: If it rains, I stay home.', accept: ['Se chover, eu fico em casa.', 'se chover eu fico em casa', 'se chover, vou ficar em casa', 'se chover vou ficar em casa', 'se chover, eu vou ficar em casa', 'se chover eu vou ficar em casa', 'se chover, fico em casa', 'se chover fico em casa', 'eu fico em casa se chover', 'fico em casa se chover', 'eu vou ficar em casa se chover', 'vou ficar em casa se chover'], hint: 'Se …, eu fico em casa.' } },
      { speak: { text: 'Se chover, eu fico em casa.', say: 'see shoh-VEHR EH-oo FEE-koo ayn KAH-zuh', means: 'If it rains, I stay home.' } },
      { speak: { text: 'Se você puder, me avise.', say: 'see voh-SEH poo-DEHR mee ah-VEE-zee', means: 'If you can, let me know.' } },
      {
        listen: {
          text: 'Quando eu chegar, eu ligo para você.',
          ask: 'When will he call?',
          replies: ['When he arrives', 'When he left', 'Every day'],
          right: 0,
          why: 'Chegar is the future subjunctive, so the arrival has not happened yet. He will call when he gets there.',
        },
      },
      { pause: PAUSE_4 },
      {
        explain: {
          ask: 'In your own words, how do you form the future subjunctive, and when do you use it?',
          look: ['eles', 'past', 'drop', 'am', 'se', 'quando', 'future', 'not yet'],
          model: 'Take the eles form of the past, drop the -am, and you have it: falaram gives falar, quiseram gives quiser. Use it after se, quando and assim que when it is a future possibility.',
        },
      },
      { say: 'Parabéns. You can say what you think, plan, hope and promise. Next you read real things, and then you have a real conversation.' },
    ],
    recap: [
      'The future subjunctive: take the eles form of the past and drop the -am. Falaram gives falar, quiseram gives quiser, foram gives for.',
      'Endings: eu, você, ele add nothing. Nós adds -mos, and eles add -em.',
      'Use it after se, quando, assim que, depois que and quem, for something that has not happened yet.',
      'A habit uses the present: Quando eu chego, eu janto. A future moment uses the subjunctive: Quando eu chegar, eu ligo.',
    ],
    words: [
      { term: 'se', means: 'if', say: 'see' },
      { term: 'quando', means: 'when', say: 'KWAN-doo' },
      { term: 'assim que', means: 'as soon as', say: 'ah-SEEN (nasal) kee' },
      { term: 'depois que', means: 'after', say: 'deh-POYS kee' },
      { term: 'quiser', means: 'want (future subjunctive)', say: 'kee-ZEHR' },
      { term: 'puder', means: 'can (future subjunctive)', say: 'poo-DEHR' },
      { term: 'tiver', means: 'have (future subjunctive)', say: 'chee-VEHR' },
      { term: 'fizer', means: 'do, make (future subjunctive)', say: 'fee-ZEHR' },
      { term: 'for', means: 'go or be (future subjunctive)', say: 'FOR' },
      { term: 'vier', means: 'come (future subjunctive)', say: 'vee-EHR' },
      { term: 'souber', means: 'know (future subjunctive)', say: 'soh-BEHR' },
      { term: 'se Deus quiser', means: 'God willing', say: 'see DEH-oos kee-ZEHR' },
      { term: 'como você quiser', means: 'as you like', say: 'KOH-moo voh-SEH kee-ZEHR' },
    ],
    homework: {
      deed: 'Invite a real friend with Se você quiser… and plan with se and quando',
      how: 'Write six real plans for the week in Portuguese, three with se and the future subjunctive (Se chover, Se eu puder, Se você quiser) and three with quando or assim que (Quando eu chegar, Assim que eu terminar). Then use one as a real invitation in a message to someone, even in English with the Portuguese phrase.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A friend says “Eu acho que o show foi ótimo.” You agree. Which reply fits?',
    replies: ['Discordo totalmente.', 'Eu também achei!', 'Nem eu.', 'Por quê você acha?'],
    right: 1,
    why: 'Eu também achei means I thought so too. Discordo says the opposite, nem eu is for negative statements, and a question that starts a sentence takes por que, not por quê.',
  },
  {
    ask: 'Which completes a question asking why: “___ você gosta de samba?”',
    replies: ['Porque', 'Por quê', 'Porquê', 'Por que'],
    right: 3,
    why: 'A why question at the start uses por que, in two words. Porque is the answer, por quê ends a question, and porquê is a noun: o porquê, the reason.',
  },
  {
    ask: 'At a hotel desk you want to be polite. Which sentence fits: “Eu ___ de um quarto de casal.”',
    replies: ['gostaria', 'gostarei', 'gostando', 'gostei'],
    right: 0,
    why: 'Gostaria is the conditional of gostar, the polite way to ask for something. Gostarei is a future (I will like), gostando is a gerund, and gostei is a past.',
  },
  {
    ask: 'Which is the irregular written future of fazer for eu?',
    replies: ['fazerei', 'farerei', 'farei', 'fiz'],
    right: 2,
    why: 'Fazer, dizer and trazer shorten in the future: farei, direi, trarei. Fazerei and farerei are not words, and fiz is the past.',
  },
  {
    ask: 'Which sentence is the natural spoken way to say “I am going to call you tomorrow”?',
    replies: ['Ligarei para você amanhã.', 'Vou ligar para você amanhã.', 'Liguei para você amanhã.', 'Ligaria para você amanhã.'],
    right: 1,
    why: 'In speech Brazilians use vou plus the infinitive. Ligarei is written or formal, liguei is the past, and ligaria is the conditional.',
  },
  {
    ask: 'Complete: “Quero que você ___ mais água.” Which form of beber fits?',
    replies: ['bebe', 'beber', 'bebeu', 'beba'],
    right: 3,
    why: 'Quero que triggers the subjunctive. From bebo, drop the -o and add the opposite vowel: beba. Bebe is the plain present.',
  },
  {
    ask: 'Which sentence needs the subjunctive?',
    replies: ['Duvido que ele venha.', 'Sei que ele vem.', 'Acho que ele vem.', 'Vi que ele veio.'],
    right: 0,
    why: 'Duvido que expresses doubt, so the subjunctive venha. Sei que, acho que and vi que state something as a fact and take the plain present or past.',
  },
  {
    ask: 'Complete: “Tomara que ele ___ cedo amanhã.” (chegar)',
    replies: ['chega', 'chegar', 'chegue', 'chegou'],
    right: 2,
    why: 'Tomara que expresses a hope and takes the present subjunctive. From chego, the -ar verb gets e, with gu to keep the hard g: chegue.',
  },
  {
    ask: 'Complete: “Se você ___ tempo amanhã, me liga.” (ter)',
    replies: ['ter', 'tiver', 'tenha', 'teve'],
    right: 1,
    why: 'A real future possibility after se uses the future subjunctive. Tiveram minus -am is tiver. Ter is the infinitive, tenha is the present subjunctive, and teve is the past.',
  },
  {
    ask: 'Choose the verb: “Quando eu ___ em casa hoje à noite, eu te ligo.” (a single future arrival)',
    replies: ['chegar', 'chegaria', 'chegava', 'cheguei'],
    right: 0,
    why: 'Quando with one future moment takes the future subjunctive: chegar. Chegaria is a conditional, chegava is a past habit, and cheguei is a finished past.',
  },
];
