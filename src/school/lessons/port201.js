// PORT 201 — Telling Stories (the past). Professor Amílcar Mascarenhas, the
// Bate-Papo Room, the Portuguese House (Manytongues, the Language Campus). The
// room speaks pt-BR. The fifth Portuguese class, in the Portuguese of Brazil:
// the pretérito perfeito of regular verbs (-ei, -ou, -amos, -aram; -i, -eu,
// -emos, -eram; spelling in eu for -car, -gar, -çar), the irregular pasts
// (ir/ser, fazer, ter, dizer, estar, ver, vir, dar, poder), the imperfeito for
// habits, descriptions and time (falava, comia; era, tinha, vinha, punha; ir is
// regular), and the two woven together (scene and event, estava + gerund, a
// writing exercise). The stations: the demonstration table (0), the newsstand
// with Dona Zuleide (1), the boteco table with Caetano (2).
//
// Pronunciation lines ("say") follow PORT 101 to 104: the stressed syllable in
// capitals; an unstressed final o is "oo", final e "ee", final a "uh"; d before
// an ee sound is "j", t is "ch"; "(nasal)" marks a nasal vowel; an r that starts
// a word, or rr, is written "h"; an l that ends a syllable is a w sound. The
// -ram of the past is written "row (nasal)", as PORT 102 wrote falam "FAH-low".
// The shape of all of it is in ./index.js.

const PAUSE_1 = 'Perguntas? Ask me about the endings, the stress, or the time words. Hold V to talk, or type it.';
const PAUSE_2 = 'Perguntas? Ask me about fui, fiz, tive, or which verb is which. Hold V to talk, or type it.';
const PAUSE_3 = 'Perguntas? Ask me about the imperfeito, its endings or when to use it. Hold V to talk, or type it.';
const PAUSE_4 = 'Perguntas? Ask me about telling a story, scene and event, or estava. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'port201-1',
    title: 'Ontem eu…: the pretérito perfeito',
    minutes: 14,
    goals: [
      'Say what you did with regular -ar, -er and -ir verbs',
      'Hear the difference between falo and falei, falam and falaram',
      'Use time words like ontem, semana passada and há dois dias',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Welcome to PORT 201. Until now you spoke in the present. Today you learn to say what already happened.',
        board: {
          title: 'PORT 201 · Lesson 1: Ontem eu…',
          lines: [
            'Ontem eu falei — yesterday I spoke',
            'The pretérito perfeito: what happened and is finished',
            'One set of endings for -ar, one for -er and -ir',
            'Time words: ontem, semana passada, há dois dias',
          ],
        },
      },
      { say: 'Every story is a list of things that happened. I woke up, I ate, I left. In Portuguese that is the pretérito perfeito, the finished past.' },
      {
        say: 'Start with -ar verbs. Take falar. Drop the -ar and add the ending. The endings tell you who did it.',
        board: {
          title: 'Perfeito: verbs in -ar (falar)',
          lines: [
            'eu falei · você, ele, ela falou',
            'nós falamos · eles, elas falaram',
            'Ontem eu trabalhei até as seis.',
            'Ela comprou pão. · Eles chegaram cedo.',
          ],
        },
      },
      { phrase: { text: 'Ontem eu trabalhei até as seis.', say: 'ON-tayn (nasal) EH-oo trah-bah-LAY ah-TEH ahs SAYS', means: 'Yesterday I worked until six.' } },
      { say: 'Listen to the stress. Falo, present, leans on FA. Falei leans on the last syllable: fa-LEI. The ending carries the stress, so you can hear the past.' },
      { phrase: { text: 'Ela comprou pão.', say: 'EH-luh kohm-PROH POW (nasal)', means: 'She bought bread.' } },
      { say: 'Same trap with eles. Eles falam, present, leans on FA. Eles falaram leans on LA, with a nasal ending. Listen for where the push falls.' },
      { phrase: { text: 'Eles chegaram cedo.', say: 'EH-leess sheh-GAH-row (nasal) SEH-doo', means: 'They arrived early.' } },
      {
        say: 'Now -er and -ir verbs. They share one set of endings, with i for eu and eu for você. Comer and abrir are your models.',
        board: {
          title: 'Perfeito: -er and -ir verbs',
          lines: [
            'comer: comi · comeu · comemos · comeram',
            'abrir: abri · abriu · abrimos · abriram',
            'Eu comi arroz e feijão. · Ele abriu a porta.',
            'beber, vender, aprender · partir, decidir, dormir',
          ],
        },
      },
      { phrase: { text: 'Eu comi arroz e feijão.', say: 'EH-oo koh-MEE ah-HOHS ee fay-ZHOW (nasal)', means: 'I ate rice and beans.' } },
      { speak: { text: 'Ele abriu a porta.', say: 'EH-lee ah-BREE-oo ah POR-tuh', means: 'He opened the door.' } },
      {
        check: {
          ask: 'You want to say “Yesterday I called my mother.” Which sentence is right?',
          replies: ['Ontem eu ligou para a minha mãe.', 'Ontem eu ligo para a minha mãe.', 'Ontem eu liguei para a minha mãe.'],
          right: 2,
          why: 'Eu in the past of an -ar verb ends in -ei. Ligou is for você, ele or ela, and ligo is the present. The g needs a u to stay hard: liguei.',
        },
      },
      {
        say: 'One spelling detail, only in the eu form. Verbs in -car, -gar and -çar change a letter, so the sound stays the same before the e.',
        board: {
          title: 'Spelling in eu: -car, -gar, -çar',
          lines: [
            'tocar → toquei (c becomes qu)',
            'pagar → paguei · chegar → cheguei (g becomes gu)',
            'almoçar → almocei · começar → comecei (ç becomes c)',
            'Only eu changes: você tocou, pagou, almoçou.',
          ],
        },
      },
      { phrase: { text: 'Eu almocei com um amigo.', say: 'EH-oo ahw-moh-SAY kohm oom ah-MEE-goo', means: 'I had lunch with a friend.' } },
      {
        say: 'Time words make the past clear. Ontem is yesterday, anteontem the day before, and há dois dias is two days ago. Há plus time means ago.',
        board: {
          title: 'Quando foi? When was it?',
          lines: [
            'ontem · anteontem · ontem à noite',
            'a semana passada · o mês passado · o ano passado',
            'hoje de manhã — this morning',
            'há dois dias · há uma semana — two days ago · a week ago',
          ],
        },
      },
      { speak: { text: 'Ontem à noite eu dormi cedo.', say: 'ON-tayn (nasal) ah NOY-chee EH-oo dor-MEE SEH-doo', means: 'Last night I went to bed early.' } },
      { say: 'For nós the past looks like the present: nós falamos, nós comemos. The time word tells you which. In speech, a gente falou is common, too.' },
      { say: 'To say no, put não before the verb: não trabalhei, I did not work. To ask, keep the words and lift your voice: Você comeu? Did you eat?' },
      { speak: { text: 'Você comeu ontem?', say: 'voh-SEH koh-MEH-oo ON-tayn (nasal)', means: 'Did you eat yesterday?' } },
      { say: 'One more thing before we practice. A good story keeps the same order the events happened: woke up, coffee, work, dinner. Listen to Caetano do it.' },
      {
        lab: {
          title: 'Caetano tells his yesterday',
          at: 2,
          intro: 'Come over to the boteco table. Caetano is waiting with a coffee. Listen to how he tells his whole day.',
          steps: [
            { do: 'Listen to his morning', see: 'Caetano: “Ontem eu acordei às sete, tomei café e trabalhei até as cinco.” (Yesterday I woke up at seven, had coffee and worked until five.)' },
            {
              do: 'Check the verb',
              ask: 'What does “trabalhei até as cinco” tell you?',
              replies: ['I work until five', 'I worked until five', 'I will work until five'],
              right: 1,
              why: 'Trabalhei is eu, past, of an -ar verb: I worked. Trabalho would be the present, and the future is vou trabalhar.',
            },
            { do: 'Listen to his evening', see: 'Caetano: “Depois eu jantei com a minha irmã. Ela cozinhou, e eu lavei os pratos.” (He had dinner with his sister. She cooked and he washed the dishes.)' },
            {
              do: 'Who did what?',
              ask: 'He says “Ela cozinhou.” Who cooked, and when?',
              replies: ['His sister, yesterday', 'He did, yesterday', 'His sister, every day'],
              right: 0,
              why: 'Ela is she, and -ou is the past ending for ela. Ela cozinhou: she cooked. Caetano himself did the dishes: lavei.',
            },
            {
              do: 'Tell him your lunch',
              ask: 'How do you say “I ate rice and beans”?',
              replies: ['Eu como arroz e feijão.', 'Eu comeu arroz e feijão.', 'Eu comi arroz e feijão.'],
              right: 2,
              why: 'Eu in the past of an -er verb ends in -i: comi. Comeu is for você, ele or ela, and como is the present.',
            },
          ],
          record: 'Write, in Portuguese, five things you did yesterday. Use at least one -ar, one -er and one -ir verb.',
          after: 'Ótimo. A bate-papo always begins the same way: tell me about your day.',
        },
      },
      {
        check: {
          ask: 'Ontem os meninos ___ futebol. Which form fits?',
          replies: ['jogou', 'jogaram', 'jogam'],
          right: 1,
          why: 'Os meninos is eles, and the past of eles in -ar verbs is -aram: jogaram. Jogou is one person, and jogam is the present.',
        },
      },
      { translate: { ask: 'Write in Portuguese: Yesterday I worked.', accept: ['Ontem eu trabalhei.', 'ontem trabalhei', 'eu trabalhei ontem', 'trabalhei ontem'], hint: 'Ontem eu …' } },
      { translate: { ask: 'Write in Portuguese: She opened the door.', accept: ['Ela abriu a porta.', 'abriu a porta'], hint: 'Ela … a porta.' } },
      { speak: { text: 'Eu estudei português ontem.', say: 'EH-oo ehs-too-DAY por-too-GEHS ON-tayn (nasal)', means: 'I studied Portuguese yesterday.' } },
      {
        listen: {
          text: 'Ela chegou ontem.',
          ask: 'When did she arrive?',
          replies: ['Tomorrow', 'Yesterday', 'Right now'],
          right: 1,
          why: 'Chegou is the past of chegar for ela, and ontem is yesterday. She arrived yesterday.',
        },
      },
      { pause: PAUSE_1 },
      {
        note: {
          prompt: 'Write three things you did yesterday in Portuguese: one with an -ar verb, one with an -er verb and one with an -ir verb.',
          example: 'Eu estudei. Eu comi pizza. Eu dormi tarde.',
        },
      },
      { say: 'Muito bem. You can already tell your day. Next time the verbs that break the pattern: fui, fiz, tive, disse.' },
    ],
    recap: [
      'The pretérito perfeito is the finished past. Falar: falei, falou, falamos, falaram.',
      'Comer and abrir: comi, comeu, comemos, comeram · abri, abriu, abrimos, abriram.',
      'Eu changes spelling in -car, -gar, -çar: toquei, paguei, almocei.',
      'Time words: ontem, semana passada, há dois dias. The stress marks the past: falo, but falei.',
    ],
    words: [
      { term: 'ontem', means: 'yesterday', say: 'ON-tayn (nasal)' },
      { term: 'anteontem', means: 'the day before yesterday', say: 'ahn-chee-ON-tayn (nasal)' },
      { term: 'a semana passada', means: 'last week', say: 'ah seh-MAH-nuh pah-SAH-duh' },
      { term: 'o ano passado', means: 'last year', say: 'oo AH-noo pah-SAH-doo' },
      { term: 'há dois dias', means: 'two days ago', say: 'AH doys JEE-ahs' },
      { term: 'falei', means: 'I spoke', say: 'fah-LAY' },
      { term: 'falou', means: 'he, she, you spoke', say: 'fah-LOH' },
      { term: 'falaram', means: 'they spoke', say: 'fah-LAH-row (nasal)' },
      { term: 'comi', means: 'I ate', say: 'koh-MEE' },
      { term: 'comeu', means: 'he, she, you ate', say: 'koh-MEH-oo' },
      { term: 'abri', means: 'I opened', say: 'ah-BREE' },
      { term: 'abriu', means: 'he, she, you opened', say: 'ah-BREE-oo' },
      { term: 'liguei', means: 'I called', say: 'lee-GAY' },
      { term: 'almocei', means: 'I had lunch', say: 'ahw-moh-SAY' },
    ],
    homework: {
      deed: 'Write and say five sentences about yesterday in Portuguese',
      how: 'On paper or in a note, write five sentences about yesterday, starting each with Ontem eu… Use at least two -ar verbs, one -er and one -ir. Circle each ending, then read the five sentences aloud, leaning on the last syllable of the eu verbs: fa-LEI.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'port201-2',
    title: 'Fui, fiz, tive: the irregular pasts',
    minutes: 14,
    goals: [
      'Use fui, fiz, tive and disse, and their you, we and they forms',
      'Tell ir from ser, and ver from vir, by the sense of the sentence',
      'Ask and answer O que você fez? and Como foi?',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? The verbs you use most in the past are the ones that break the pattern. Learn five and you can talk about almost any weekend.',
        board: {
          title: 'PORT 201 · Lesson 2: Fui, fiz, tive',
          lines: [
            'fui — I went / I was',
            'fiz — I did, I made',
            'tive — I had',
            'disse — I said, she said',
            'estive · vi · vim · dei — I was · I saw · I came · I gave',
          ],
        },
      },
      { say: 'They are irregular, so there is no formula. But the endings are close to the ones you know, and each verb keeps its own stem all the way through.' },
      {
        say: 'Ir and ser share one past. Fui is both I went and I was. The sentence tells you which one you mean.',
        board: {
          title: 'ir / ser (one past for both)',
          lines: [
            'fui · foi · fomos · foram',
            'Ontem eu fui ao mercado. — I went',
            'Fui à praia. · Fui para casa.',
            'Foi ótimo! · Eles foram professores. — it was · they were',
            'Spoken: Fui no mercado is heard everywhere, too.',
          ],
        },
      },
      { phrase: { text: 'Ontem eu fui ao mercado.', say: 'ON-tayn (nasal) EH-oo FOO-ee ow mer-KAH-doo', means: 'Yesterday I went to the market.' } },
      { say: 'Ao is a plus o, and à is a plus a: fui ao mercado, fui à praia. Fui para casa has no article. You met these contractions in PORT 103.' },
      { phrase: { text: 'Como foi a viagem?', say: 'KOH-moo FOY ah vee-AH-zhayn (nasal)', means: 'How was the trip?' } },
      {
        say: 'Now fazer, ter and dizer. Each one changes its stem: fiz, tive, disse. And ele and ela use their own forms: fez, teve. Disse stays the same.',
        board: {
          title: 'fazer · ter · dizer',
          lines: [
            'fazer: fiz · fez · fizemos · fizeram',
            'ter: tive · teve · tivemos · tiveram',
            'dizer: disse · disse · dissemos · disseram',
            'Eu fiz o jantar. · Tive que trabalhar. (I had to work)',
            'Ela disse que sim. · Não fiz nada.',
          ],
        },
      },
      { phrase: { text: 'Eu fiz o jantar.', say: 'EH-oo FEES oo zhan-TAR', means: 'I made dinner.' } },
      { phrase: { text: 'Eu tive um dia ótimo.', say: 'EH-oo CHEE-vee oom JEE-uh AW-chee-moo', means: 'I had a great day.' } },
      { speak: { text: 'Onde você foi ontem?', say: 'ON-jee voh-SEH FOY ON-tayn (nasal)', means: 'Where did you go yesterday?' } },
      { say: 'Notice that you do not need a perfect sentence to be understood. A plain Fui ao mercado is already a clear story. Speak first, polish later.' },
      { say: 'The question you will hear most is O que você fez? What did you do? Say it out loud. Fez is the você form of fazer.' },
      { speak: { text: 'O que você fez ontem?', say: 'oo kee voh-SEH FEHS ON-tayn (nasal)', means: 'What did you do yesterday?' } },
      {
        check: {
          ask: 'Ontem eles ___ muito trabalho. (ter) Which form fits?',
          replies: ['tiveram', 'teve', 'tinha'],
          right: 0,
          why: 'Eles is plural, so the past of ter is tiveram. Teve is for one person, and tinha is a different past you will learn in lesson 3.',
        },
      },
      {
        say: 'Five more irregulars you will use all the time. Ver is to see, vir is to come, estar is to be, dar is to give, and poder is to be able.',
        board: {
          title: 'estar · ver · vir · dar',
          lines: [
            'estar: estive · esteve · estivemos · estiveram',
            'ver: vi · viu · vimos · viram',
            'vir: vim · veio · viemos · vieram',
            'dar: dei · deu · demos · deram',
            'poder: pude · pôde · pudemos · puderam',
          ],
        },
      },
      { say: 'Watch ver and vir: vi is I saw, and vim is I came. Veio is came, and viu is saw. The sense of the sentence settles which verb it is.' },
      { say: 'Two small phrases to keep. Tive que plus a verb is I had to: tive que trabalhar. And fazer anos is to have a birthday: ele fez trinta anos.' },
      { say: 'Do not worry about memorizing it all at once. Say the five main verbs aloud every day for a week: fui, fiz, tive, disse, estive. They stick.' },
      {
        solve: {
          title: 'Which form of ir?',
          prompt: 'Ontem nós ___ ao cinema. Type the missing word: the nós form of ir in the past.',
          answer: 'fomos',
          accept: ['fomos'],
          hints: [
            'You need the past of ir, for nós.',
            'The set is fui, foi, ___, foram.',
            'The word is fomos.',
          ],
          solution: 'Ir: fui, foi, fomos, foram. The nós form is fomos: Ontem nós fomos ao cinema.',
          after: 'Fomos ao cinema. Note that fomos, for nós, is also the past of ser.',
        },
      },
      {
        lab: {
          title: 'Caetano’s weekend',
          at: 2,
          intro: 'Come over to the boteco table. Caetano is back from the weekend, and he is dying to tell you what he did.',
          steps: [
            { do: 'Hear the first part', see: 'Caetano: “No sábado eu fui à praia com a minha prima. Fizemos um piquenique.” (On Saturday I went to the beach with my cousin. We had a picnic.)' },
            {
              do: 'Check the verb',
              ask: 'What does “Fui à praia” say?',
              replies: ['I am going to the beach', 'I will go to the beach', 'I went to the beach'],
              right: 2,
              why: 'Fui is the past of ir, and the beach is a place you go to: I went. À is a plus a.',
            },
            { do: 'Hear the second part', see: 'Caetano: “Meu irmão veio também, mas não quis nadar. Disse que a água estava fria.” (My brother came too but did not want to swim. He said the water was cold.)' },
            {
              do: 'Which verb is “veio”?',
              ask: 'In “Meu irmão veio também,” veio is the past of…',
              replies: ['vir, to come', 'ver, to see', 'ir, to go'],
              right: 0,
              why: 'Veio is the você, ele, ela form of vir. Viu would be ver, to see. The brother came along.',
            },
            {
              do: 'Tell him about your weekend',
              ask: 'How do you say “I had a great weekend”?',
              replies: ['Eu tenho um ótimo fim de semana.', 'Eu fui um ótimo fim de semana.', 'Eu tive um ótimo fim de semana.'],
              right: 2,
              why: 'Tive is eu, past, of ter: I had. Fui would mean went or was, and does not fit with a weekend as the thing you had.',
            },
          ],
          record: 'Write what you did last weekend in Portuguese, using fui, fiz and tive at least once each.',
          after: 'Bom demais! A weekend story is one fui, one fiz, one tive and a laugh.',
        },
      },
      {
        check: {
          ask: 'You ask about a party and your friend answers “Foi ótimo!” What does it mean?',
          replies: ['I went to a great place.', 'It was great!', 'I will go, great.'],
          right: 1,
          why: 'After a question about the party, foi is the past of ser: it was. Ótimo describes the party. If foi were the verb ir, it would need a place.',
        },
      },
      { translate: { ask: 'Write in Portuguese: Yesterday I went to the market.', accept: ['Ontem eu fui ao mercado.', 'ontem fui ao mercado', 'eu fui ao mercado ontem', 'fui ao mercado ontem', 'ontem eu fui no mercado', 'ontem fui no mercado'], hint: 'Ontem eu … ao mercado.' } },
      { translate: { ask: 'Write in Portuguese: I had a great day.', accept: ['Eu tive um dia ótimo.', 'tive um dia ótimo', 'eu tive um ótimo dia', 'tive um ótimo dia'], hint: 'Eu … um dia ótimo.' } },
      { speak: { text: 'Eu não fiz nada.', say: 'EH-oo NOW (nasal) FEES NAH-duh', means: 'I did nothing.' } },
      {
        listen: {
          text: 'O que você fez ontem?',
          ask: 'What did she ask?',
          replies: ['What did you do yesterday?', 'Where did you go yesterday?', 'Who came yesterday?'],
          right: 0,
          why: 'O que is what and fez is the você form of fazer: What did you do? Where did you go would be Onde você foi?',
        },
      },
      { pause: PAUSE_2 },
      {
        explain: {
          ask: 'Explain in your own words how you can tell if fui means I went or I was.',
          look: ['place', 'went', 'was', 'context', 'ser', 'ir'],
          model: 'Fui is the past of both ir and ser. If a place follows (fui ao mercado), it is I went. If a thing or a quality follows (foi ótimo), it is was.',
        },
      },
      { say: 'Ótimo. Now you can tell what you did, not only how it went. Next time: how things used to be, with the imperfeito.' },
    ],
    recap: [
      'Ir and ser share one past: fui, foi, fomos, foram. A place after it means went.',
      'Fazer: fiz, fez. Ter: tive, teve. Dizer: disse. Tive que trabalhar means I had to work.',
      'Estar: estive. Ver: vi. Vir: vim. Dar: dei. Poder: pude.',
      'O que você fez? asks what you did. Onde você foi? asks where you went. Como foi? asks how it was.',
    ],
    words: [
      { term: 'fui', means: 'I went, I was', say: 'FOO-ee' },
      { term: 'foi', means: 'he, she went or was', say: 'FOY' },
      { term: 'fomos', means: 'we went, we were', say: 'FOH-moos' },
      { term: 'fiz', means: 'I did, I made', say: 'FEES' },
      { term: 'fez', means: 'he, she, you did or made', say: 'FEHS' },
      { term: 'tive', means: 'I had', say: 'CHEE-vee' },
      { term: 'teve', means: 'he, she, you had', say: 'TEH-vee' },
      { term: 'disse', means: 'I said, he said', say: 'JEE-see' },
      { term: 'estive', means: 'I was (somewhere)', say: 'ehs-CHEE-vee' },
      { term: 'vi', means: 'I saw', say: 'VEE' },
      { term: 'vim', means: 'I came', say: 'VEEN (nasal)' },
      { term: 'veio', means: 'he, she, you came', say: 'VAY-oo' },
      { term: 'dei', means: 'I gave', say: 'DAY' },
      { term: 'o fim de semana', means: 'the weekend', say: 'oo FEEN (nasal) jee seh-MAH-nuh' },
    ],
    homework: {
      deed: 'Tell a friend or the mirror what you did last weekend, in Portuguese',
      how: 'Write six sentences about last weekend using fui (where you went), fiz (what you did), tive (something you had) and one other verb from today. Then say them aloud as if telling a friend. Ask yourself the questions out loud: Onde você foi? O que você fez? Como foi?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'port201-3',
    title: 'Quando eu era criança: the imperfeito',
    minutes: 14,
    goals: [
      'Form the imperfeito of regular verbs and of ser, ter, vir and ir',
      'Describe how things used to be, with habits, scenes, ages and time',
      'Use time words like sempre, todo dia and às vezes with it',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? So far every past verb was a thing that happened. Now the other past: how things used to be.',
        board: {
          title: 'PORT 201 · Lesson 3: Quando eu era criança',
          lines: [
            'Eu morava em Recife. — I used to live in Recife',
            'The imperfeito: habits, scenes, how things were',
            'falava · comia · abria',
            'era · tinha · ia',
          ],
        },
      },
      { say: 'The imperfeito is the past of habit and description. It does not say that something began or ended. It paints the scene and goes on in the background.' },
      {
        say: 'It is the easiest past to form. For -ar verbs, drop the -ar and add -ava. The eu and você forms are the same.',
        board: {
          title: 'Imperfeito: -ar (falar)',
          lines: [
            'eu falava · você, ele, ela falava',
            'nós falávamos · eles, elas falavam',
            'Eu brincava na rua com os meus amigos.',
            'The stress stays on the -ava: fa-LA-va',
          ],
        },
      },
      { phrase: { text: 'Eu brincava na rua com os meus amigos.', say: 'EH-oo breen-KAH-vuh nah HOO-uh kohm oos MEH-oos ah-MEE-goos', means: 'I used to play in the street with my friends.' } },
      {
        say: 'For -er and -ir verbs, drop the ending and add -ia. Again eu and você are the same, and nós gets an accent: comíamos.',
        board: {
          title: 'Imperfeito: -er and -ir',
          lines: [
            'comer: comia · comia · comíamos · comiam',
            'abrir: abria · abria · abríamos · abriam',
            'Todo dia eu comia pão com manteiga.',
            'Minha avó abria a janela de manhã.',
          ],
        },
      },
      { phrase: { text: 'Todo dia eu comia pão com manteiga.', say: 'TOH-doo JEE-uh EH-oo koh-MEE-uh POW (nasal) kohm mahn-TAY-guh', means: 'Every day I ate bread and butter.' } },
      { say: 'Only four verbs are irregular in the imperfeito, and ir is not one of them. The four are ser, ter, vir and pôr.' },
      {
        say: 'Ser is era. Ter is tinha, vir is vinha and pôr is punha. Ir is regular: ia, ia, íamos, iam. Era and tinha you will use every day.',
        board: {
          title: 'The irregular imperfeito',
          lines: [
            'ser: era · era · éramos · eram',
            'ter: tinha · tinha · tínhamos · tinham',
            'vir: vinha · vinha · vínhamos · vinham',
            'pôr: punha · punha · púnhamos · punham',
            'ir is regular: ia · ia · íamos · iam',
          ],
        },
      },
      { phrase: { text: 'Quando eu era criança, eu morava no interior.', say: 'KWAN-doo EH-oo EH-ruh kree-AN-suh EH-oo moh-RAH-vuh noo een-teh-ree-OR', means: 'When I was a child, I lived in the countryside.' } },
      { phrase: { text: 'A gente tinha um cachorro.', say: 'ah ZHAYN-chee CHEEN-yuh oom kah-SHOH-hoo', means: 'We had a dog.' } },
      {
        say: 'When do you use it? Four jobs. Habit. Description. Age and time. And the weather. The same verb, in a scene.',
        board: {
          title: 'What the imperfeito is for',
          lines: [
            'Habit: Todo dia eu brincava na rua.',
            'Description: A casa era grande.',
            'Age, time: Eu tinha dez anos. · Eram duas horas.',
            'Weather: Fazia calor. · Chovia muito.',
          ],
        },
      },
      { say: 'Words that go with it: sempre is always, todo dia every day, às vezes sometimes, antigamente in the old days. Costumava plus a verb means used to.' },
      { phrase: { text: 'Eu tinha dez anos.', say: 'EH-oo CHEEN-yuh DEHS AH-noos', means: 'I was ten years old.' } },
      { speak: { text: 'Fazia muito calor no verão.', say: 'fah-ZEE-uh MWEEN-too kah-LOR noo veh-ROW (nasal)', means: 'It was very hot in the summer.' } },
      { say: 'Notice that age uses ter: eu tinha dez anos is I had ten years. And the hour is plural from two on: Era uma hora, but Eram duas horas.' },
      {
        check: {
          ask: 'Which sentence is a habit in the past?',
          replies: ['Ontem eu joguei bola.', 'Todo dia eu jogava bola.', 'Agora eu jogo bola.'],
          right: 1,
          why: 'Todo dia with jogava is the habit: I played every day. Joguei is one finished event, and jogo is the present.',
        },
      },
      { say: 'Compare. Ontem eu brinquei na rua: one afternoon, finished. Eu brincava na rua: it was my habit, and nobody says when it stopped.' },
      { say: 'Now go to the newsstand. Dona Zuleide has stories about the old days, and she tells them all in the imperfeito. Listen for the endings.' },
      {
        lab: {
          title: 'Dona Zuleide remembers the stand',
          at: 1,
          intro: 'Come over to the newsstand. Dona Zuleide has been selling papers here a long time, and she loves to remember.',
          steps: [
            { do: 'Hear how it was', see: 'Dona Zuleide: “Quando eu era menina, meu pai vendia jornal aqui. Eu lia gibi todo dia.” (When I was a girl, my father sold papers here. I read comics every day.)' },
            {
              do: 'Who sold the papers?',
              ask: 'Who sold the papers, and was that a habit or one event?',
              replies: ['Her father, as a habit', 'She did, once', 'Her father, yesterday'],
              right: 0,
              why: 'Meu pai vendia is the imperfeito of vender, a regular -er verb: he used to sell. Nothing says it happened once.',
            },
            { do: 'Hear the street', see: 'Dona Zuleide: “O jornal chegava às cinco da manhã. Fazia frio, mas a rua era cheia de gente.” (The paper arrived at five in the morning. It was cold, but the street was full of people.)' },
            {
              do: 'Spot the description',
              ask: 'Which part describes the scene instead of telling a habit?',
              replies: ['O jornal chegava às cinco', 'A rua era cheia de gente', 'Eu lia gibi'],
              right: 1,
              why: 'A rua era cheia de gente describes how the street looked: era plus a quality. The other two are things that happened over and over.',
            },
            {
              do: 'Say it yourself',
              ask: 'How do you say “We used to read comics every day”?',
              replies: ['A gente leu gibi todo dia.', 'A gente lia gibi todo dia.', 'A gente lê gibi todo dia.'],
              right: 1,
              why: 'Lia is the imperfeito of ler, for a gente or eu, and todo dia says it was a habit. Leu is one finished event, and lê is the present.',
            },
          ],
          record: 'Write three sentences about how your childhood home or street used to be, in Portuguese, using era, tinha and one habit.',
          after: 'Que bonito. Everyone has a street like that in their memory.',
        },
      },
      {
        check: {
          ask: 'What does “Eram oito horas” mean?',
          replies: ['It was eight o’clock.', 'They are eight hours.', 'He ate at eight.'],
          right: 0,
          why: 'Eram is the imperfeito of ser, plural because the hour is plural. Eram oito horas: it was eight o’clock. At one o’clock it is Era uma hora.',
        },
      },
      { translate: { ask: 'Write in Portuguese: When I was a child, I lived in Recife.', accept: ['Quando eu era criança, eu morava em Recife.', 'quando eu era criança eu morava em recife', 'quando eu era criança, morava em recife', 'quando eu era criança morava em recife', 'eu morava em recife quando era criança', 'eu morava em recife quando eu era criança', 'morava em recife quando era criança', 'morava em recife quando eu era criança', 'quando era criança, eu morava em recife', 'quando era criança eu morava em recife', 'quando era criança, morava em recife', 'quando era criança morava em recife'], hint: 'Quando eu … criança, eu …' } },
      { translate: { ask: 'Write in Portuguese: I used to play with my friends.', accept: ['Eu brincava com os meus amigos.', 'eu brincava com meus amigos', 'brincava com os meus amigos', 'brincava com meus amigos', 'eu costumava brincar com os meus amigos', 'eu costumava brincar com meus amigos'], hint: 'Eu … com os meus amigos.' } },
      { speak: { text: 'Eu tinha dez anos.', say: 'EH-oo CHEEN-yuh DEHS AH-noos', means: 'I was ten years old.' } },
      { speak: { text: 'Eram duas horas e chovia.', say: 'EH-row (nasal) DOO-ahs OH-rahs ee shoh-VEE-uh', means: 'It was two o’clock and it was raining.' } },
      {
        listen: {
          text: 'Meu avô contava histórias todas as noites.',
          ask: 'What did the grandfather do?',
          replies: ['He told a story last night', 'He will tell stories tonight', 'He told stories every night'],
          right: 2,
          why: 'Contava is the imperfeito, and todas as noites says every night: it was a habit. One story last night would be contou.',
        },
      },
      { pause: PAUSE_3 },
      {
        note: {
          prompt: 'Write, in Portuguese, five sentences about how you lived when you were ten. Use era, tinha, morava and one habit with todo dia or sempre.',
          example: 'Quando eu tinha dez anos, eu morava numa casa pequena. Eu brincava na rua todo dia.',
        },
      },
      { say: 'Ótimo. You can set a scene. Next time we put both pasts in one story, and you learn which one to choose.' },
    ],
    recap: [
      'The imperfeito is the past of habit, description, age, time and weather.',
      '-ar: falava, falavam. -er and -ir: comia, abria, comíamos, comiam. Eu and você are the same.',
      'Four irregulars: ser (era), ter (tinha), vir (vinha), pôr (punha). Ir is regular: ia.',
      'Age uses ter: eu tinha dez anos. The hour is Era uma hora, Eram duas horas.',
    ],
    words: [
      { term: 'quando eu era criança', means: 'when I was a child', say: 'KWAN-doo EH-oo EH-ruh kree-AN-suh' },
      { term: 'era / eram', means: 'was / were', say: 'EH-ruh / EH-row (nasal)' },
      { term: 'tinha', means: 'had (I, he, she, you)', say: 'CHEEN-yuh' },
      { term: 'morava', means: 'lived, used to live', say: 'moh-RAH-vuh' },
      { term: 'brincava', means: 'played, used to play', say: 'breen-KAH-vuh' },
      { term: 'comia', means: 'ate, used to eat', say: 'koh-MEE-uh' },
      { term: 'fazia calor', means: 'it was hot', say: 'fah-ZEE-uh kah-LOR' },
      { term: 'sempre', means: 'always', say: 'SAYM-pree (nasal)' },
      { term: 'todo dia', means: 'every day', say: 'TOH-doo JEE-uh' },
      { term: 'às vezes', means: 'sometimes', say: 'ahs VEH-zees' },
      { term: 'antigamente', means: 'in the old days', say: 'ahn-chee-gah-MAYN-chee (nasal)' },
      { term: 'costumava', means: 'used to (plus a verb)', say: 'kohs-too-MAH-vuh' },
      { term: 'o avô / a avó', means: 'grandfather / grandmother', say: 'oo ah-VOH / ah ah-VAW' },
    ],
    homework: {
      deed: 'Describe your childhood home aloud in Portuguese, six sentences',
      how: 'Think of the home or street where you lived at ten. Write six sentences about it in Portuguese: where you lived (morava), what the house was like (era), how old you were (tinha), what the weather was like (fazia) and two things you did every day (todo dia, sempre). Then read it aloud, once slowly, once at the speed of a story.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'port201-4',
    title: 'Perfeito or imperfeito? Telling a whole story',
    minutes: 14,
    goals: [
      'Choose between the perfeito and the imperfeito inside one story',
      'Use estava plus a gerund for what was going on when something happened',
      'Link a story with de repente, então, enquanto, quando and depois',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? You have the two pasts. Today you learn to choose between them, and that is how you tell a real story.',
        board: {
          title: 'PORT 201 · Lesson 4: Perfeito ou imperfeito?',
          lines: [
            'Perfeito: what happened, step by step',
            'Imperfeito: the scene, the habit, what was going on',
            'Era uma noite de chuva. O telefone tocou.',
            'Eu estava dormindo quando ele ligou.',
          ],
        },
      },
      { say: 'Think of a film. The imperfeito is the set: the weather, the room, who is there, what people are doing. The perfeito is the action.' },
      {
        say: 'Here is a tiny story. The scene is in the imperfeito. Each event that moves the plot is in the perfeito.',
        board: {
          title: 'A story: scene and events',
          lines: [
            'Era sábado e fazia sol. (scene)',
            'Eu estava em casa. (scene)',
            'De repente, o telefone tocou. (event)',
            'Era a minha amiga. Ela disse que estava na rua. (scene, event)',
          ],
        },
      },
      { say: 'You will not memorize a rule list. You will ask one question of every verb in a story: did something happen, or was it just there?' },
      { phrase: { text: 'Era sábado e fazia sol.', say: 'EH-ruh SAH-bah-doo ee fah-ZEE-uh SOHW', means: 'It was Saturday and it was sunny.' } },
      { phrase: { text: 'De repente, o telefone tocou.', say: 'jee heh-PEN-chee oo teh-leh-FOH-nee toh-KOH', means: 'Suddenly, the phone rang.' } },
      { say: 'A quick test. Did the thing start, end or interrupt? If yes, it is an event: perfeito. If it just was there, going on, it is the imperfeito.' },
      {
        say: 'For what was going on when something happened, Portuguese uses estava plus the gerund. You met the gerund in PORT 104.',
        board: {
          title: 'Estava + gerund: what was going on',
          lines: [
            'Eu estava dormindo quando o telefone tocou.',
            'Ela estava cozinhando quando eu cheguei.',
            'estar: estava · estava · estávamos · estavam',
            'Enquanto eu cozinhava, ele lia. — while',
          ],
        },
      },
      { phrase: { text: 'Ela estava cozinhando quando eu cheguei.', say: 'EH-luh ehs-TAH-vuh koh-zeen-YAN-doo KWAN-doo EH-oo sheh-GAY', means: 'She was cooking when I arrived.' } },
      { phrase: { text: 'Eu conheci a Ana em 2019.', say: 'EH-oo kohn-yeh-SEE ah AH-nuh ayn DOYS meel ee deh-zeh-NOH-vee', means: 'I met Ana in 2019.' } },
      { speak: { text: 'Eu estava dormindo quando o telefone tocou.', say: 'EH-oo ehs-TAH-vuh dor-MEEN-doo KWAN-doo oo teh-leh-FOH-nee toh-KOH', means: 'I was sleeping when the phone rang.' } },
      { say: 'You can also say eu dormia quando o telefone tocou. Both are right. Estava dormindo is just more common in speech.' },
      {
        say: 'A few verbs change meaning with the tense. Conhecia is I knew her. Conheci is I met her, a first meeting. Sabia is I knew, and soube is I found out.',
        board: {
          title: 'Same verb, two meanings',
          lines: [
            'Eu conhecia a Ana. — I knew Ana',
            'Eu conheci a Ana em 2019. — I met Ana in 2019',
            'Eu sabia. — I knew',
            'Eu soube ontem. — I found out yesterday',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence says you MET someone for the first time?',
          replies: ['Eu conheci o Pedro na festa.', 'Eu conhecia o Pedro na festa.', 'Eu conheço o Pedro na festa.'],
          right: 0,
          why: 'Conheci is the perfeito: a meeting happened. Conhecia would say you already knew him, and conheço is the present.',
        },
      },
      { say: 'Estava is also the scene. Eu estava com sono, I was sleepy. Eu estava feliz, I was happy. Feelings in a story are usually the background.' },
      { say: 'Now the glue. A story is not only verbs. You need little words that say when and in what order, and Portuguese has favorites for it.' },
      {
        say: 'Link the parts. Primeiro, depois and então are the steps. De repente is suddenly. Enquanto is while. And Era uma vez is the classic once upon a time.',
        board: {
          title: 'Words that carry a story',
          lines: [
            'primeiro · depois · então · por fim',
            'de repente — suddenly',
            'enquanto — while · quando — when',
            'por isso — so, that is why',
            'Era uma vez… — once upon a time',
          ],
        },
      },
      {
        lab: {
          title: 'Caetano tells a rainy night',
          at: 2,
          intro: 'Come over to the boteco table. Caetano says he has a story. Listen to which verbs set the scene and which one moves it.',
          steps: [
            { do: 'Hear the scene', see: 'Caetano: “Era uma noite de chuva e eu estava em casa.” (It was a rainy night and I was at home.)' },
            {
              do: 'Which tense is this?',
              ask: 'Era and estava are in…',
              replies: ['the perfeito, an event', 'the present, he is there now', 'the imperfeito, the scene'],
              right: 2,
              why: 'Era and estava set the scene: the weather and where he was. They are in the imperfeito, and no action has started yet.',
            },
            { do: 'Hear the event', see: 'Caetano: “De repente, alguém bateu na porta.” (Suddenly someone knocked on the door.)' },
            {
              do: 'Why bateu?',
              ask: 'Why does he say bateu and not batia?',
              replies: ['It is a habit', 'It is one event that interrupted the scene', 'It describes the room'],
              right: 1,
              why: 'Someone knocked once, and the knock interrupted the scene: that is an event, so the perfeito, bateu. Batia would mean a repeated knocking.',
            },
            {
              do: 'Finish his story',
              ask: 'Complete: “Eu abri a porta e ___ meu irmão.” (ver)',
              replies: ['vi', 'via', 'vir'],
              right: 0,
              why: 'He opened the door and saw his brother: a new step in the story, the perfeito, vi. Via would mean I was seeing him, and vir is the infinitive of another verb.',
            },
          ],
          record: 'Write, in Portuguese, the next two sentences of Caetano’s story: who was at the door, and what he said.',
          after: 'Ótimo. See how the verbs split the work? Imperfeito paints, perfeito moves.',
        },
      },
      {
        check: {
          ask: 'Choose the verb: “Eu ___ estudando quando ele chegou.”',
          replies: ['estava', 'estive', 'estou'],
          right: 0,
          why: 'It was going on when something else happened, so you use estava with the gerund. Estive would be a finished stay, and estou is the present.',
        },
      },
      {
        code: {
          title: 'Tell a short story',
          kind: 'write',
          prompt: 'Write a short story in Portuguese in four to eight sentences. Set the scene with the imperfeito (era, estava, fazia, tinha) and tell at least two events in the perfeito (fui, disse, chegou, abriu…).',
          starter: 'Era uma noite de chuva.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Scene in the imperfeito (era, estava, fazia, tinha…)', uses: '\\b(era|eram|estava|estavam|fazia|tinha|tinham|morava|chovia|havia|vinha|ia|lia|via|comia|sabia|vivia|\\w{2,}ava|\\w{2,}avam)\\b', flags: 'i' },
            { name: 'An event in the perfeito (chegou, fui, disse, abriu…)', uses: '\\b(\\w{3,}(ou|aram|ei|eu|iu|iram)|fui|foi|foram|fomos|fiz|fez|fizemos|tive|teve|disse|vi|viu|veio|vim|comi|abri|dormi|parti|bebi|vendi|dei|deu|pude|estive|esteve)\\b', flags: 'i' },
          ],
          hints: [
            'Start with the scene: Era uma noite de chuva. Eu estava em casa.',
            'Then an event: De repente, alguém bateu na porta. Eu abri e vi o meu irmão.',
            'End with what happened next: Ele disse que estava molhado, e eu fiz um café.',
          ],
          solution: 'Era uma noite de chuva e eu estava em casa. De repente, alguém bateu na porta. Eu abri e vi o meu irmão. Ele estava molhado e tinha frio. Eu fiz um café e conversamos até tarde.',
          review: 'The professor looks for a scene in the imperfeito, events in the perfeito, linking words, and eu forms spelled correctly.',
          after: 'Uma história de verdade! The scene in the imperfeito and the action in the perfeito.',
        },
      },
      { translate: { ask: 'Write in Portuguese: It was raining when I arrived.', accept: ['Chovia quando eu cheguei.', 'chovia quando cheguei', 'estava chovendo quando eu cheguei', 'estava chovendo quando cheguei', 'quando eu cheguei, chovia', 'quando eu cheguei estava chovendo', 'quando cheguei, chovia', 'quando cheguei estava chovendo'], hint: 'Use chovia or estava chovendo.' } },
      { translate: { ask: 'Write in Portuguese: I was sleeping when the phone rang.', accept: ['Eu estava dormindo quando o telefone tocou.', 'estava dormindo quando o telefone tocou', 'eu dormia quando o telefone tocou', 'dormia quando o telefone tocou', 'o telefone tocou quando eu estava dormindo', 'o telefone tocou quando eu dormia', 'quando o telefone tocou, eu estava dormindo', 'quando o telefone tocou eu estava dormindo', 'quando o telefone tocou, eu dormia', 'quando o telefone tocou eu dormia'], hint: 'Eu estava …' } },
      { speak: { text: 'Era uma vez uma menina que morava no interior.', say: 'EH-ruh OO-muh VEHS OO-muh meh-NEE-nuh kee moh-RAH-vuh noo een-teh-ree-OR', means: 'Once upon a time there was a girl who lived in the countryside.' } },
      { speak: { text: 'Primeiro eu fui ao mercado, depois voltei para casa.', say: 'pree-MAY-roo EH-oo FOO-ee ow mer-KAH-doo deh-POYS vohw-TAY PAH-ruh KAH-zuh', means: 'First I went to the market, then I went back home.' } },
      {
        listen: {
          text: 'Eu estava em casa quando ela ligou.',
          ask: 'What was going on, and what interrupted it?',
          replies: ['I was home; she called', 'She was home; I called', 'I called her at home'],
          right: 0,
          why: 'Eu estava em casa is the scene, and ela ligou is the event. I was at home when she called.',
        },
      },
      { pause: PAUSE_4 },
      {
        explain: {
          ask: 'In your own words, how do you choose between the perfeito and the imperfeito when you tell a story?',
          look: ['scene', 'event', 'happened', 'habit', 'background', 'action'],
          model: 'The imperfeito sets the scene and gives background, habits and what was going on. The perfeito is for events: things that happened, one after another, and finished.',
        },
      },
      { say: 'Parabéns. You can tell a story in Portuguese. Next time you say what you think and what you hope.' },
    ],
    recap: [
      'The perfeito moves the story: events that happened. The imperfeito paints the scene: weather, place, habit.',
      'Estava plus the gerund says what was going on when something else happened.',
      'Conhecia is I knew, conheci is I met. Sabia is I knew, soube is I found out.',
      'Link a story with primeiro, depois, então, de repente, enquanto and quando.',
    ],
    words: [
      { term: 'de repente', means: 'suddenly', say: 'jee heh-PEN-chee' },
      { term: 'então', means: 'then, so', say: 'ayn-TOW (nasal)' },
      { term: 'depois', means: 'afterwards', say: 'deh-POYS' },
      { term: 'primeiro', means: 'first', say: 'pree-MAY-roo' },
      { term: 'por fim', means: 'finally', say: 'poor FEEN (nasal)' },
      { term: 'enquanto', means: 'while', say: 'ayn-KWAN-too (nasal)' },
      { term: 'quando', means: 'when', say: 'KWAN-doo' },
      { term: 'era uma vez', means: 'once upon a time', say: 'EH-ruh OO-muh VEHS' },
      { term: 'estava + gerúndio', means: 'was doing', say: 'ehs-TAH-vuh + zheh-ROON-jee-oo' },
      { term: 'conheci', means: 'I met', say: 'kohn-yeh-SEE' },
      { term: 'soube', means: 'I found out', say: 'SOH-bee' },
      { term: 'tocou', means: 'rang, played (past)', say: 'toh-KOH' },
    ],
    homework: {
      deed: 'Write and tell a true story from your life in Portuguese',
      how: 'Choose something that really happened to you, such as a day that went wrong or a surprise. Write it in Portuguese in eight to twelve sentences: the scene in the imperfeito, the events in the perfeito, and linking words (primeiro, de repente, depois). Underline each verb and ask: scene or event? Then tell it aloud without reading.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Ontem eu ___ muito no escritório. Which form of trabalhar fits?',
    replies: ['trabalhei', 'trabalhou', 'trabalho', 'trabalhava'],
    right: 0,
    why: 'Ontem points to a finished past, and eu in the past of an -ar verb ends in -ei: trabalhei. Trabalhou is for você, ele or ela, and trabalho is the present.',
  },
  {
    ask: 'Which sentence says “They arrived early” in the pretérito perfeito?',
    replies: ['Eles chegam cedo.', 'Eles chegavam cedo.', 'Eles chegaram cedo.', 'Eles chegou cedo.'],
    right: 2,
    why: 'Eles in the past of an -ar verb ends in -aram. Chegam is the present, chegavam is the habit of arriving early, and chegou is for one person.',
  },
  {
    ask: 'How do you write “I paid” with pagar in the perfeito?',
    replies: ['Eu pagei', 'Eu paguei', 'Eu pagui', 'Eu pagou'],
    right: 1,
    why: 'Verbs in -gar need a u before the e so the g stays hard: paguei. Pagou is the form for você, ele or ela.',
  },
  {
    ask: 'Ontem nós ___ ao cinema. Which verb fits, in the past?',
    replies: ['vamos', 'iremos', 'fui', 'fomos'],
    right: 3,
    why: 'Nós in the past of ir is fomos. Vamos is the present, iremos is a written future, and fui is the eu form.',
  },
  {
    ask: 'What does “Ele fez um bolo” mean?',
    replies: ['He made a cake.', 'He said a cake.', 'He gave a cake.', 'He was a cake.'],
    right: 0,
    why: 'Fez is the ele form of fazer in the past: he made. Disse is dizer, deu is dar, and foi is ir or ser.',
  },
  {
    ask: 'Which sentence says “I had a headache yesterday” with a one-time event?',
    replies: ['Ontem eu fui dor de cabeça.', 'Ontem eu fiz dor de cabeça.', 'Ontem eu tive dor de cabeça.', 'Ontem eu disse dor de cabeça.'],
    right: 2,
    why: 'Tive is eu, past, of ter: I had. Fui, fiz and disse mean went or was, did or made, and said.',
  },
  {
    ask: 'Quando eu era criança, a gente ___ numa casa pequena. Which form fits?',
    replies: ['morou', 'morava', 'mora', 'vai morar'],
    right: 1,
    why: 'Quando eu era criança sets a scene of how things were, so you use the imperfeito: morava. Morou would be a single finished event.',
  },
  {
    ask: 'Todo inverno, na minha cidade, ___ muito frio. Which verb fits?',
    replies: ['faz', 'fará', 'fez', 'fazia'],
    right: 3,
    why: 'Todo inverno is a habit, and weather in a scene or habit is the imperfeito: fazia. Faz is the present, fará a written future, and fez one finished event.',
  },
  {
    ask: 'Eu estava dormindo quando o telefone ___. Which verb fits?',
    replies: ['tocou', 'tocava', 'toca', 'tocaria'],
    right: 0,
    why: 'The phone ringing is the event that interrupted the scene, so the perfeito: tocou. Estava dormindo is the scene.',
  },
  {
    ask: 'What does “Eu conheci a Ana em 2019” mean?',
    replies: ['I used to know Ana in 2019.', 'I do not know Ana.', 'I met Ana in 2019.', 'I will meet Ana in 2019.'],
    right: 2,
    why: 'Conheci is the perfeito of conhecer and means I met, a first meeting. Conhecia would be I knew her, already.',
  },
];
