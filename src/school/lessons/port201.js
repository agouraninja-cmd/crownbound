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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'port201-5',
    title: 'Nós e eles: we and they in the past',
    minutes: 12,
    goals: [
      'Choose the right past form for nós, a gente and eles',
      'Tell a singular group word like a família from a true plural',
      'Say what you did together with someone, in the perfeito',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Welcome to Unit 2. In Unit 1 you learned the pasts. Now you practice them until they come out without thinking.',
        board: {
          title: 'PORT 201 · Lesson 5: Nós e eles',
          lines: [
            'Most stories are about more than just me',
            'nós + eles in the perfeito, regular and irregular',
            'a gente — we, in everyday speech',
            'a família, o pessoal — one group, one verb',
          ],
        },
      },
      { say: 'Stories are rarely only about eu. You went with a friend, your family arrived, your coworkers left early. So today is all about the plural.' },
      {
        say: 'Here are both plurals side by side. Look at how the regular ones are almost alike, and how the irregular ones keep their stem.',
        board: {
          title: 'Nós and eles in the perfeito',
          lines: [
            'falar: falamos · falaram',
            'comer: comemos · comeram · abrir: abrimos · abriram',
            'ir/ser: fomos · foram · fazer: fizemos · fizeram',
            'ter: tivemos · tiveram · dizer: dissemos · disseram',
          ],
        },
      },
      { say: 'For nós, an -ar verb looks just like the present: falamos. The same with -ir. The time word, ontem, is what tells you it is past.' },
      { phrase: { text: 'Nós fizemos uma festa.', say: 'NOHS fee-ZEH-moos OO-muh FEHS-chuh', means: 'We had a party.' } },
      { say: 'Notice nós fizemos. The stem fiz- stays, and the ending -emos is the same one you know from comemos. Irregulars borrow regular endings.' },
      { say: 'Eles always ends in -ram: falaram, comeram, foram, fizeram. When you hear that nasal -ram at the end, the story has more than one person in it.' },
      { phrase: { text: 'Os meus pais viajaram para Salvador.', say: 'oos MEH-oos PYS vee-ah-ZHAH-row (nasal) PAH-ruh sahw-vah-DOR', means: 'My parents traveled to Salvador.' } },
      {
        say: 'In everyday speech, Brazilians often say a gente instead of nós. It looks plural, but the verb is the ele form. A gente foi, not a gente fomos.',
        board: {
          title: 'A gente takes the ele form',
          lines: [
            'a gente foi · a gente fez · a gente tinha',
            'A gente foi à praia. — We went to the beach.',
            'Nós fomos à praia. — the same, a bit more careful',
            'Both are fine. Pick one and stay with it.',
          ],
        },
      },
      { phrase: { text: 'A gente foi à praia.', say: 'ah ZHAYN-chee FOY ah PRY-uh', means: 'We went to the beach.' } },
      { say: 'You will hear nós fomos in class and on the news, and a gente foi among friends. Both are right. The second one is more relaxed.' },
      {
        check: {
          ask: 'Ontem a gente ___ ao cinema. Which form fits?',
          replies: ['fomos', 'foi', 'foram'],
          right: 1,
          why: 'A gente is grammatically singular, so it takes the ele form: foi. Fomos goes with nós, and foram goes with eles.',
        },
      },
      {
        say: 'One more trap. Some words name a group but are grammatically singular: a família, o pessoal, a turma. They take the singular verb.',
        board: {
          title: 'One group word, one verb',
          lines: [
            'A minha família chegou tarde. (not chegaram)',
            'O pessoal saiu cedo. · A turma gostou.',
            'Os meus pais chegaram. — two people, plural',
            'Ask: is the subject one word or two people?',
          ],
        },
      },
      { phrase: { text: 'A minha família chegou tarde.', say: 'ah MEEN-yuh fah-MEE-lee-uh sheh-GOH TAR-jee', means: 'My family arrived late.' } },
      { speak: { text: 'Nós almoçamos juntos.', say: 'NOHS ahw-moh-SAH-moos ZHOON-toos', means: 'We had lunch together.' } },
      {
        check: {
          ask: 'Eu e a minha irmã ___ o jantar. Which form fits?',
          replies: ['fiz', 'fizemos', 'fizeram'],
          right: 1,
          why: 'Eu e a minha irmã is eu plus someone, so it is nós: fizemos. Fiz is only eu, and fizeram is for people you are not part of.',
        },
      },
      { say: 'A quick method. Before you pick the verb, ask: who is in this sentence, and am I one of them? If yes, nós. If not, eles. One person, ele.' },
      { speak: { text: 'Eles chegaram tarde.', say: 'EH-leess sheh-GAH-row (nasal) TAR-jee', means: 'They arrived late.' } },
      { speak: { text: 'Eu e a minha irmã fizemos o jantar.', say: 'EH-oo ee ah MEEN-yuh eer-MAN fee-ZEH-moos oo zhan-TAR', means: 'My sister and I made dinner.' } },
      {
        lab: {
          title: 'Caetano and the family Sunday',
          at: 2,
          intro: 'Come over to the boteco table. Caetano spent Sunday with the whole family, and every verb is plural.',
          steps: [
            { do: 'Hear the morning', see: 'Caetano: “No domingo, nós fomos à casa dos meus avós. Os meus primos chegaram cedo, e a minha avó fez um bolo.” (On Sunday we went to my grandparents’ house. My cousins arrived early and my grandmother made a cake.)' },
            {
              do: 'Who arrived early?',
              ask: 'In “Os meus primos chegaram cedo,” who arrived?',
              replies: ['His cousins, more than one', 'His grandmother', 'Caetano, alone'],
              right: 0,
              why: 'Chegaram ends in -ram and the subject is os meus primos: more than one person. His grandmother is a avó, and her verb was fez.',
            },
            {
              do: 'Who made the cake?',
              ask: 'In “a minha avó fez um bolo,” who made the cake?',
              replies: ['He and his cousins', 'His grandmother', 'His grandparents'],
              right: 1,
              why: 'Fez is the ela form of fazer, and the subject is a minha avó, one person. If they all made it, it would be fizeram.',
            },
            { do: 'Hear the afternoon', see: 'Caetano: “Depois do almoço, a gente jogou dominó. Os meus avós ganharam, é claro!” (After lunch we played dominoes. My grandparents won, of course!)' },
            {
              do: 'Say it yourself',
              ask: 'How do you say “We ate the whole cake”?',
              replies: ['Nós comeram o bolo todo.', 'Nós comemos o bolo todo.', 'Nós comi o bolo todo.'],
              right: 1,
              why: 'Nós in the past of comer is comemos. Comeram goes with eles, and comi goes with eu.',
            },
          ],
          record: 'Write three sentences about something you did with other people, using nós or a gente, and one about what they did, with eles.',
          after: 'Muito bem. Caetano says the cake was the best part.',
        },
      },
      { translate: { ask: 'Write in Portuguese: We went to the beach.', accept: ['Nós fomos à praia.', 'fomos à praia', 'a gente foi à praia', 'nós fomos para a praia', 'fomos para a praia', 'a gente foi pra praia', 'nós fomos pra praia', 'fomos pra praia'], hint: 'Nós … à praia.' } },
      { translate: { ask: 'Write in Portuguese: They did the homework.', accept: ['Eles fizeram a lição de casa.', 'eles fizeram o dever de casa', 'fizeram a lição de casa', 'fizeram o dever de casa', 'eles fizeram a lição', 'eles fizeram o dever'], hint: 'Eles … a lição de casa.' } },
      {
        listen: {
          text: 'Os meus pais viajaram ontem.',
          ask: 'Who traveled yesterday?',
          replies: ['My parents', 'My friend', 'I did'],
          right: 0,
          why: 'Viajaram ends in -ram, so more than one person, and os meus pais is my parents. If it were one person it would be viajou.',
        },
      },
      { say: 'When you retell a day, mix them. Eu for what you did alone, nós or a gente for the group, eles for what other people did.' },
      { pause: 'Perguntas? Ask me about nós, a gente, eles, or which verb goes with which group word. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write four sentences in Portuguese about something you did with other people last week. Use nós or a gente, and eles once.',
          example: 'Nós fomos ao cinema. A gente comeu pizza. Os meus amigos chegaram tarde.',
        },
      },
      { say: 'Ótimo. Plural pasts are the backbone of any group story. Next time we add five more irregular verbs to your list.' },
    ],
    recap: [
      'Nós: falamos, comemos, fomos, fizemos. Eles: falaram, comeram, foram, fizeram.',
      'A gente takes the ele form: a gente foi. A group word like a família is singular: a família chegou.',
      'Before choosing a verb, ask who is in the sentence and whether you are one of them.',
      'The time word tells you nós falamos is past, since falamos looks like the present.',
    ],
    words: [
      { term: 'a gente', means: 'we (everyday speech)', say: 'ah ZHAYN-chee' },
      { term: 'a família', means: 'the family', say: 'ah fah-MEE-lee-uh' },
      { term: 'os meus pais', means: 'my parents', say: 'oos MEH-oos PYS' },
      { term: 'o pessoal', means: 'the folks, the gang', say: 'oo peh-soo-AHW' },
      { term: 'juntos', means: 'together', say: 'ZHOON-toos' },
      { term: 'os primos', means: 'the cousins', say: 'oos PREE-moos' },
      { term: 'os avós', means: 'the grandparents', say: 'oos ah-VAWS' },
      { term: 'viajaram', means: 'they traveled', say: 'vee-ah-ZHAH-row (nasal)' },
      { term: 'fizemos', means: 'we did, we made', say: 'fee-ZEH-moos' },
      { term: 'a festa', means: 'the party', say: 'ah FEHS-tuh' },
    ],
    homework: {
      deed: 'Record a 30-second voice memo about something you did with others',
      how: '1. Think of one thing you did with other people this week (a meal, a trip, a game). 2. Write five sentences in Portuguese, using nós or a gente at least twice and eles at least once. 3. Circle each verb and check its ending against today’s board. 4. Record yourself on your phone reading it aloud, leaning on the ending. Keep the recording: you will use it again in Unit 4.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'port201-6',
    title: 'More irregular pasts: querer, pôr, trazer, ler, sair',
    minutes: 13,
    goals: [
      'Use the pasts of querer, pôr, trazer, ler and sair',
      'Keep eu and ele apart in pus and pôs, and in li and leu',
      'Check a verb form in a real Portuguese conjugation site',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? In Unit 1 you learned fui, fiz, tive and disse. Today five more verbs that come up all the time in real stories.',
        board: {
          title: 'PORT 201 · Lesson 6: Cinco verbos a mais',
          lines: [
            'querer — to want · pôr — to put',
            'trazer — to bring · ler — to read',
            'sair — to leave, to go out',
            'Learn them in a sentence, not as a list.',
          ],
        },
      },
      { say: 'The trick is to learn each one inside a short sentence you could really say. A list of forms fades by tomorrow. A sentence you said aloud stays.' },
      {
        say: 'First querer and pôr. Both change their stem. Eu and ele sound alike in querer: quis. In pôr they differ: pus is eu, pôs is ele.',
        board: {
          title: 'querer · pôr',
          lines: [
            'querer: quis · quis · quisemos · quiseram',
            'pôr: pus · pôs · pusemos · puseram',
            'Eu quis ajudar. · Ela quis sair.',
            'Eu pus o livro na mesa. · Ele pôs a mesa.',
          ],
        },
      },
      { phrase: { text: 'Eu pus o livro na mesa.', say: 'EH-oo POOS oo LEE-vroo nah MEH-zuh', means: 'I put the book on the table.' } },
      { say: 'Keep the circumflex on pôs. And do not mix it up with pode: pôs is the past of pôr, while pode is the present of poder.' },
      {
        say: 'Now trazer, ler and sair. Trazer has a very odd stem: trouxe. Ler is simple but easy to blur. Sair needs the accent on saí and saímos.',
        board: {
          title: 'trazer · ler · sair',
          lines: [
            'trazer: trouxe · trouxe · trouxemos · trouxeram',
            'ler: li · leu · lemos · leram',
            'sair: saí · saiu · saímos · saíram',
            'Ele trouxe pão. · Eu li o jornal. · Saí cedo.',
          ],
        },
      },
      { phrase: { text: 'Ele trouxe pão para o café.', say: 'EH-lee TROH-see POW (nasal) PAH-ruh oo kah-FEH', means: 'He brought bread for breakfast.' } },
      { phrase: { text: 'Eu li o jornal de manhã.', say: 'EH-oo LEE oo zhor-NAHW jee mahn-YAN (nasal)', means: 'I read the paper this morning.' } },
      {
        check: {
          ask: 'Which sentence means “I left early yesterday”?',
          replies: ['Ontem eu saiu cedo.', 'Ontem eu saí cedo.', 'Ontem eu sair cedo.'],
          right: 1,
          why: 'Eu in the past of sair is saí, with the accent. Saiu is for você, ele or ela, and sair is the infinitive.',
        },
      },
      { say: 'Nós lemos is both we read now and we read then, just like falamos. A time word makes the past clear.' },
      { speak: { text: 'Ontem eu saí cedo do trabalho.', say: 'ON-tayn (nasal) EH-oo sah-EE SEH-doo doo trah-BAH-lyoo', means: 'Yesterday I left work early.' } },
      { phrase: { text: 'Nós saímos juntos depois do trabalho.', say: 'NOHS sah-EE-moos ZHOON-toos deh-POYS doo trah-BAH-lyoo', means: 'We left together after work.' } },
      { say: 'A good habit: look up each new verb in a conjugation site. Many people in Brazil use conjugacao.com.br. Type the verb and read its perfeito.' },
      { say: 'If one of the five is hard, make it trouxe. It looks nothing like trazer, so put it on a card and say it until it comes.' },
      { say: 'Ler has a twin in the present: eles leem. The past is leram, and the double e is gone. Sair has a cousin, cair: caí, caiu, caíram.' },
      {
        say: 'Here is a whole morning with the five verbs. Read it down the board, one line at a time, and picture each thing you did.',
        board: {
          title: 'Uma manhã com os cinco verbos',
          lines: [
            'Eu saí de casa às oito.',
            'Eu trouxe o almoço numa sacola.',
            'Eu pus tudo na mesa.',
            'Eu li um e-mail e quis um café.',
          ],
        },
      },
      {
        solve: {
          title: 'Which form of trazer?',
          prompt: 'Ontem eu ___ o bolo para a festa. Type the missing word: the eu form of trazer in the perfeito.',
          answer: 'trouxe',
          accept: ['trouxe'],
          hints: [
            'You need trazer in the past, for eu.',
            'The stem is trouxe, and eu and ele are alike.',
            'The word is trouxe.',
          ],
          solution: 'Trazer is irregular: trouxe, trouxe, trouxemos, trouxeram. Eu and ele share the same form: Ontem eu trouxe o bolo.',
          after: 'Trouxe, trouxe, trouxemos, trouxeram. It never changes its stem.',
        },
      },
      {
        check: {
          ask: 'Ela ___ as chaves na mesa. (pôr) You mean she put them down. Which form?',
          replies: ['pus', 'pôs', 'puseram'],
          right: 1,
          why: 'Ela is one person, so the ele form: pôs, with the accent. Pus is eu, and puseram is eles.',
        },
      },
      {
        lab: {
          title: 'Dona Zuleide opens the stand',
          at: 1,
          intro: 'Come over to the newsstand. Dona Zuleide opened up early today, and she tells you what she did, in order.',
          steps: [
            { do: 'Hear her morning', see: 'Dona Zuleide: “Hoje eu saí de casa às cinco e trouxe os jornais. Pus tudo na mesa e li as manchetes.” (Today I left home at five and brought the papers. I put everything on the table and read the headlines.)' },
            {
              do: 'Who brought the papers?',
              ask: 'Who brought the papers, and what verb tells you?',
              replies: ['She did: trouxe', 'He did: pôs', 'They did: trouxeram'],
              right: 0,
              why: 'Trouxe is the eu form here, since she is speaking: I brought. Pôs would be ele and a different verb, and trouxeram would be eles.',
            },
            {
              do: 'Which verb is “pus”?',
              ask: 'In “Pus tudo na mesa,” pus is the past of…',
              replies: ['pôr, to put', 'poder, to be able', 'pegar, to take'],
              right: 0,
              why: 'Pus is the eu form of pôr in the perfeito. It does not come from poder, whose eu form is pude.',
            },
            {
              do: 'Finish her sentence',
              ask: 'She says, “Depois eu ___ o jornal.” She means: I read it. Which form?',
              replies: ['leu', 'li', 'leram'],
              right: 1,
              why: 'Eu in the past of ler is li. Leu is for ele or ela, and leram is for eles.',
            },
          ],
          record: 'Write three sentences about what you did when you woke up today, using at least two verbs from this lesson.',
          after: 'Ótimo. Dona Zuleide says the early customers are the best ones.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I read a book yesterday.', accept: ['Ontem eu li um livro.', 'ontem li um livro', 'eu li um livro ontem', 'li um livro ontem'], hint: 'Ontem eu … um livro.' } },
      { translate: { ask: 'Write in Portuguese: She put the keys on the table.', accept: ['Ela pôs as chaves na mesa.', 'ela colocou as chaves na mesa', 'pôs as chaves na mesa', 'colocou as chaves na mesa'], hint: 'Ela … as chaves na mesa.' } },
      { speak: { text: 'Ela quis ajudar, mas saiu cedo.', say: 'EH-luh KEES ah-zhoo-DAR MAHS sah-EE-oo SEH-doo', means: 'She wanted to help, but she left early.' } },
      { speak: { text: 'Eles trouxeram o almoço.', say: 'EH-leess troh-SEH-row (nasal) oo ahw-MOH-soo', means: 'They brought lunch.' } },
      {
        listen: {
          text: 'Ele trouxe o pão e eu fiz o café.',
          ask: 'Who made the coffee?',
          replies: ['He did', 'I did', 'We both did'],
          right: 1,
          why: 'Eu fiz is I made, and fiz is the eu form of fazer. Trouxe, brought the bread, was his job.',
        },
      },
      { say: 'Say the five once more, as five tiny stories: Eu quis. Eu pus. Eu trouxe. Eu li. Eu saí. The accents are the notes of the tune.' },
      { pause: 'Perguntas? Ask me about pus and pôs, saí, or how to use a conjugation site. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain in your own words how to keep eu and ele apart in pôr, and why pôs is not the same as pode.',
          look: ['pus', 'pôs', 'eu', 'ele', 'accent', 'pode'],
          model: 'Pus is eu and pôs is ele. The circumflex on pôs is part of its spelling, and pôs must not be confused with pode, which is the present of a different verb, poder.',
        },
      },
      { say: 'Muito bem. Next time we look at verbs whose meaning changes, depending on which past you choose.' },
    ],
    recap: [
      'Querer: quis. Pôr: pus (eu), pôs (ele). Trazer: trouxe. Ler: li, leu. Sair: saí, saiu.',
      'Watch the accents: saí, saímos, pôs. And pôs (past of pôr) is not pode (present of poder).',
      'Learn each verb inside a short sentence you could really say, then say it aloud.',
      'Look up a new verb in a conjugation site, such as conjugacao.com.br, and read its perfeito.',
    ],
    words: [
      { term: 'querer', means: 'to want', say: 'keh-REHR' },
      { term: 'quis', means: 'I, he, she wanted (and acted)', say: 'KEES' },
      { term: 'pôr', means: 'to put', say: 'POR' },
      { term: 'pus / pôs', means: 'I put / he, she put', say: 'POOS / POHS' },
      { term: 'trazer', means: 'to bring', say: 'trah-ZEHR' },
      { term: 'trouxe', means: 'I, he, she brought', say: 'TROH-see' },
      { term: 'ler', means: 'to read', say: 'LEHR' },
      { term: 'li / leu', means: 'I read / he, she read', say: 'LEE / LEH-oo' },
      { term: 'sair', means: 'to leave, go out', say: 'sah-EER' },
      { term: 'saí / saiu', means: 'I left / he, she left', say: 'sah-EE / sah-EE-oo' },
    ],
    homework: {
      deed: 'Build a card of the five new verbs with a sentence of your own each',
      how: '1. On paper or a note, write the five verbs: querer, pôr, trazer, ler, sair. 2. For each, write the eu form and one true sentence from your own day, such as Ontem eu li um e-mail longo. 3. Open conjugacao.com.br and check each of the five forms in the perfeito. Fix any you got wrong. 4. Say all five sentences aloud twice. Keep the card.',
      link: 'https://www.conjugacao.com.br',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'port201-7',
    title: 'Queria ou quis? Verbs that change meaning',
    minutes: 13,
    goals: [
      'Tell queria from quis and podia from pude by what each means',
      'Say what you refused or could not do, with não quis and não pude',
      'Use sabia and soube, tinha que and tive que, in a short story',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Some verbs mean different things in the two pasts. This is where learners often sound a little off, so we practice it.',
        board: {
          title: 'PORT 201 · Lesson 7: Queria ou quis?',
          lines: [
            'queria — I wanted (a state) · quis — I chose to',
            'podia — I was able · pude — I managed to',
            'sabia — I knew · soube — I found out',
            'tinha que — I had to (a duty) · tive que — I had to, and did',
          ],
        },
      },
      { say: 'The idea is the same as Lesson 4. The imperfeito is a state, how things were. The perfeito is an event. These verbs just show it strongly.' },
      { say: 'Why does Portuguese bother? Because the two pasts answer different questions. Queria answers how I felt. Quis answers what I did about it.' },
      { say: 'A test you can use: if you can add “and then I decided,” it is quis. If you can add “all that time,” it is queria.' },
      {
        say: 'Start with querer. Eu queria ir is a background wish: I wanted to go. Eu quis ir is a move: I decided to go. And não quis means I refused.',
        board: {
          title: 'querer: queria, quis',
          lines: [
            'Eu queria sair. — I wanted to leave (a state)',
            'Eu quis sair. — I decided, I tried to leave',
            'Ele não quis comer. — He refused to eat.',
            'Eu queria ajudar, mas não pude. — I wanted to, I could not.',
          ],
        },
      },
      { phrase: { text: 'Eu queria ir, mas não pude.', say: 'EH-oo keh-REE-uh EER MAHS NOW (nasal) POO-jee', means: 'I wanted to go, but I could not.' } },
      { phrase: { text: 'Ele não quis comer nada.', say: 'EH-lee NOW (nasal) KEES koh-MEHR NAH-duh', means: 'He refused to eat anything.' } },
      {
        say: 'Poder works the same way. Podia is I was able to, in general. Pude is I managed to, that time. Não pude is I could not, that time.',
        board: {
          title: 'poder: podia, pude',
          lines: [
            'Eu podia nadar. — I could swim (I was able)',
            'Eu pude nadar. — I managed to swim (that time)',
            'Não pude ir à festa. — I could not go (that day)',
            'pude · pôde · pudemos · puderam',
          ],
        },
      },
      { phrase: { text: 'Ontem eu não pude trabalhar.', say: 'ON-tayn (nasal) EH-oo NOW (nasal) POO-jee trah-bah-LAR', means: 'Yesterday I could not work.' } },
      {
        check: {
          ask: 'Your friend invited you and you said no. Which sentence says “I refused to go”?',
          replies: ['Eu não queria ir.', 'Eu não quis ir.', 'Eu não podia ir.'],
          right: 1,
          why: 'Não quis is the perfeito: you decided no, and that decision happened. Não queria only describes a state of mind, and não podia says you were not able.',
        },
      },
      {
        say: 'Sabia is I already knew, and soube is I found out. Tinha que is a duty, with no word on whether I did it. Tive que is I had to, and I did.',
        board: {
          title: 'sabia · soube · tinha que · tive que',
          lines: [
            'Eu sabia. — I knew (already)',
            'Eu soube ontem. — I found out yesterday',
            'Eu tinha que sair. — I had to leave (a duty)',
            'Eu tive que sair. — I had to leave (and did)',
          ],
        },
      },
      { phrase: { text: 'Eu soube da notícia ontem.', say: 'EH-oo SOH-bee dah noh-CHEE-see-uh ON-tayn (nasal)', means: 'I found out the news yesterday.' } },
      { say: 'Do not memorize a table of meanings. Ask one question: is this a state in the background, or a thing that happened in the story?' },
      { say: 'So Eu queria ajudar, mas não pude is a very useful sentence. The first verb is the wish. The second is the closed door.' },
      {
        check: {
          ask: 'Eu ___ ontem que o jogo foi cancelado. You learned it just then. Which verb?',
          replies: ['soube', 'sabia', 'sei'],
          right: 0,
          why: 'Learning news at a moment is soube, an event. Sabia would say you knew before, and sei is the present.',
        },
      },
      {
        solve: {
          title: 'Queria or quis?',
          prompt: 'Eu ___ ir à festa, mas estava cansado. Type the missing word: I wanted to go, as a state, not an action.',
          answer: 'queria',
          accept: ['queria'],
          hints: [
            'Wanting, as a background feeling, is the imperfeito.',
            'The choice is between queria and quis.',
            'The word is queria.',
          ],
          solution: 'Queria: a wish in the background, which did not turn into action. Quis would say I decided to go, and then I would have gone.',
          after: 'Queria, a state, with mas estava cansado. Good.',
        },
      },
      { speak: { text: 'Eu tive que sair mais cedo.', say: 'EH-oo CHEE-vee kee sah-EER MYS SEH-doo', means: 'I had to leave earlier.' } },
      { speak: { text: 'Eu não sabia de nada.', say: 'EH-oo NOW (nasal) sah-BEE-uh jee NAH-duh', means: 'I knew nothing about it.' } },
      { speak: { text: 'Ela não quis falar comigo.', say: 'EH-luh NOW (nasal) KEES fah-LAR koh-MEE-goo', means: 'She did not want to talk to me.' } },
      {
        lab: {
          title: 'Caetano: why I did not go',
          at: 2,
          intro: 'Come over to the boteco table. Caetano missed a party, and he tells you why, with the verbs of this lesson.',
          steps: [
            { do: 'Hear the excuse', see: 'Caetano: “Eu queria ir à festa, mas tive que trabalhar até tarde. Quando saí, já eram onze horas.” (I wanted to go to the party, but I had to work late. When I left, it was already eleven.)' },
            {
              do: 'Why did he miss it?',
              ask: 'Why did Caetano miss the party?',
              replies: ['He refused to go', 'He had to work late', 'He did not know about it'],
              right: 1,
              why: 'Tive que trabalhar until late: he had to work, and he did. He wanted to go (queria), so he did not refuse.',
            },
            { do: 'Hear the second part', see: 'Caetano: “Só soube depois que a Marina cantou. Fiquei triste, porque eu não sabia que ela cantava.” (I only found out afterwards that Marina sang. I was sad because I did not know she sang.)' },
            {
              do: 'Soube or sabia?',
              ask: 'Why does Caetano say “soube” in one place and “sabia” in the other?',
              replies: ['Soube is learning news, sabia is not knowing before', 'They are the same verb, so no difference', 'Soube is a habit, sabia is an event'],
              right: 0,
              why: 'Soube is finding out, a moment. Não sabia is a state before it: he did not know. The pair tells the whole story.',
            },
            {
              do: 'Say it yourself',
              ask: 'How do you say “I wanted to help, but I could not”?',
              replies: ['Eu queria ajudar, mas não pude.', 'Eu queria ajudar, mas não quis.', 'Eu queria ajudar, mas não sei.'],
              right: 0,
              why: 'Queria is the wish, and não pude says you could not that time. The second option says you refused to help, which contradicts the wish, and não sei is the present.',
            },
          ],
          record: 'Write three sentences about something you wanted to do but could not, using queria and não pude.',
          after: 'Ótimo. A good excuse in Portuguese is one queria and one não pude.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I wanted to go, but I could not.', accept: ['Eu queria ir, mas não pude.', 'queria ir mas não pude', 'eu queria ir mas não pude', 'queria ir, mas não pude'], hint: 'Eu queria …, mas …' } },
      { translate: { ask: 'Write in Portuguese: I found out yesterday.', accept: ['Eu soube ontem.', 'soube ontem', 'ontem eu soube', 'ontem soube'], hint: 'Eu … ontem.' } },
      {
        listen: {
          text: 'Ele não quis ir ao médico.',
          ask: 'What happened?',
          replies: ['He could not go to the doctor', 'He refused to go to the doctor', 'He went to the doctor'],
          right: 1,
          why: 'Não quis is a refusal: he did not want to, and decided against it. If he could not, it would be não pôde.',
        },
      },
      { say: 'Listen for these pairs in songs and series. A character who says eu queria is dreaming. One who says eu quis has acted.' },
      { say: 'And não pude is a polite way to decline, too. Eu não pude ir sounds kinder than eu não quis ir, which sounds like a refusal.' },
      { pause: 'Perguntas? Ask me about queria and quis, podia and pude, or sabia and soube. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'In your notebook, write one sentence each with queria, quis, pude, soube. Make them true things from your own life.',
          example: 'Eu queria dormir. Eu quis sair. Não pude ir. Soube da notícia ontem.',
        },
      },
      { say: 'Ótimo. These pairs make your stories sound real. Next time we check your own writing for the usual mistakes.' },
    ],
    recap: [
      'Queria is a wish in the background. Quis is a decision, and não quis is I refused.',
      'Podia is I was able. Pude is I managed to, and não pude is I could not, that time.',
      'Sabia is I already knew. Soube is I found out. Tinha que is a duty, tive que is I had to, and did.',
      'Ask one question: a state in the background, or a thing that happened in the story?',
    ],
    words: [
      { term: 'queria', means: 'I wanted (a state)', say: 'keh-REE-uh' },
      { term: 'não quis', means: 'I refused, I did not want to', say: 'NOW (nasal) KEES' },
      { term: 'podia', means: 'I was able, I could', say: 'poh-JEE-uh' },
      { term: 'pude', means: 'I managed to', say: 'POO-jee' },
      { term: 'não pude', means: 'I could not (that time)', say: 'NOW (nasal) POO-jee' },
      { term: 'sabia', means: 'I knew', say: 'sah-BEE-uh' },
      { term: 'soube', means: 'I found out', say: 'SOH-bee' },
      { term: 'tive que', means: 'I had to (and did)', say: 'CHEE-vee kee' },
      { term: 'tinha que', means: 'I had to (a duty)', say: 'CHEEN-yuh kee' },
      { term: 'mas', means: 'but', say: 'MAHS' },
      { term: 'a notícia', means: 'the news', say: 'ah noh-CHEE-see-uh' },
    ],
    homework: {
      deed: 'Write a short excuse story with queria, não pude and tive que',
      how: '1. Think of a real time you could not do something you wanted to do (a party, a class, a call). 2. Write five sentences in Portuguese that tell it: what you wanted (queria), why you could not (não pude or tive que), and what you found out afterwards (soube). 3. Underline each of these four verbs and check it is right for its meaning. 4. Read it aloud once. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'port201-8',
    title: 'Edit your own story: the usual mistakes',
    minutes: 12,
    goals: [
      'Spot the five most common mistakes in the Portuguese past',
      'Fix a flawed paragraph by asking who, scene or event, irregular',
      'Use a short checklist on your own writing',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? A story is not finished when you write it. It is finished when you read it back and fix it. Today you become your own editor.',
        board: {
          title: 'PORT 201 · Lesson 8: Edit your story',
          lines: [
            'Five mistakes nearly every learner makes',
            'A checklist of five questions',
            'Fix it, say it, keep the fixed version',
            'Mistakes are how everyone learns it',
          ],
        },
      },
      { say: 'Native speakers edit too. A writer in Brazil reads the page aloud and listens for what sounds wrong. A checklist helps you hear it.' },
      { say: 'None of these mistakes stops a Brazilian from understanding you. They only mark you as a learner. Fixing them makes you smooth.' },
      {
        say: 'Mistake one: using a verb for the wrong person. Eu falou, instead of eu falei. The ending must match who did it.',
        board: {
          title: 'Mistakes 1 and 2',
          lines: [
            '1. Wrong person: Eu falou → Eu falei',
            '2. Regular endings on an irregular: Eu fazi → Eu fiz',
            'Eu fazi o jantar → Eu fiz o jantar',
            'Eu foi ao mercado → Eu fui ao mercado',
          ],
        },
      },
      { say: 'Mistake two is the one you will make most. You know -ei, so you stick it on fazer and get fazi. Learn the irregulars: fiz, tive, fui.' },
      { phrase: { text: 'Eu fiz o jantar e ele lavou os pratos.', say: 'EH-oo FEES oo zhan-TAR ee EH-lee lah-VOH oos PRAH-toos', means: 'I made dinner and he washed the dishes.' } },
      {
        say: 'Mistake three is the wrong past. Todo dia eu comi pão is wrong: a habit needs comia. A finished event wants the perfeito.',
        board: {
          title: 'Mistakes 3, 4 and 5',
          lines: [
            '3. Wrong past: Todo dia eu comi → comia',
            '4. Spelling in eu: Eu pagei → Eu paguei',
            '4. Eu ficei → Eu fiquei · Eu almoçei, not almosei',
            '5. A missing time word: add ontem, antes, depois',
          ],
        },
      },
      { phrase: { text: 'Eu fiquei em casa o dia todo.', say: 'EH-oo fee-KAY ayn KAH-zuh oo JEE-uh TOH-doo', means: 'I stayed home all day.' } },
      { phrase: { text: 'Todo dia eu comia pão com manteiga.', say: 'TOH-doo JEE-uh EH-oo koh-MEE-uh POW (nasal) kohm mahn-TAY-guh', means: 'Every day I ate bread and butter.' } },
      { say: 'Mistake four is spelling in eu: paguei needs the u, and fiquei needs qu. Mistake five is a missing time word, which leaves your reader lost.' },
      { phrase: { text: 'Eu paguei a conta e saí.', say: 'EH-oo pah-GAY ah KOHN-tuh ee sah-EE', means: 'I paid the bill and left.' } },
      {
        check: {
          ask: 'Which sentence has a mistake?',
          replies: ['Ontem eu fiz o jantar.', 'Ontem eu fazi o jantar.', 'Ontem eu fui ao mercado.'],
          right: 1,
          why: 'Fazi is a regular ending on an irregular verb: the past of fazer for eu is fiz. The other two sentences are correct.',
        },
      },
      {
        say: 'Here is your checklist. Five questions you ask of every verb. Say them with me, and keep them on a card next to your desk.',
        board: {
          title: 'The editor’s checklist',
          lines: [
            '1. Who did it? Does the ending match?',
            '2. Scene or event? Imperfeito or perfeito?',
            '3. Is it one of the irregulars? Check fui, fiz, tive…',
            '4. Is the spelling of eu right: -qu, -gu, -c?',
            '5. Is there a time word, so the reader knows when?',
          ],
        },
      },
      { say: 'Listen to yourself. Record a story and play it back. If a verb makes you wince, mark it. Your ear is a better editor than your eye.' },
      { say: 'When you are unsure, simplify. Swap a hard verb for a regular one you know. A short correct sentence beats a long wrong one.' },
      { speak: { text: 'Quem fez? Foi cena ou foi evento?', say: 'KAYN FEHS FOY SEH-nuh oo FOY eh-VEN-too', means: 'Who did it? Was it a scene or an event?' } },
      {
        solve: {
          title: 'Fix the verb',
          prompt: 'Ontem eu ___ o jantar. The writer wrote “fazi”. Type the correct word: the eu form of fazer in the perfeito.',
          answer: 'fiz',
          accept: ['fiz'],
          hints: [
            'Fazer is irregular, so fazi cannot be right.',
            'It is the same stem as fiz, fez, fizemos.',
            'The word is fiz.',
          ],
          solution: 'Fazer: fiz, fez, fizemos, fizeram. The -ei ending belongs to regular verbs only. Ontem eu fiz o jantar.',
          after: 'Fiz. Mistake two, fixed.',
        },
      },
      {
        check: {
          ask: 'Which sentence uses the right past for a habit?',
          replies: ['Todo dia eu corri no parque.', 'Todo dia eu corria no parque.', 'Todo dia eu corro no parque.'],
          right: 1,
          why: 'Todo dia says habit, and a habit in the past is the imperfeito: corria. Corri is one finished run, and corro is the present.',
        },
      },
      { speak: { text: 'Eu paguei a conta ontem.', say: 'EH-oo pah-GAY ah KOHN-tuh ON-tayn (nasal)', means: 'I paid the bill yesterday.' } },
      {
        code: {
          title: 'Edit the paragraph',
          kind: 'write',
          prompt: 'This paragraph has three mistakes: a regular ending on fazer, the wrong person for falar, and the wrong past for a habit. Rewrite it with all three fixed.',
          starter: 'Ontem eu fazi o jantar. Eu falou com a minha mãe. Todo dia eu comi pão.',
          tests: [
            { name: 'No “fazi”', lacks: '\\bfazi\\b', flags: 'i' },
            { name: 'No “eu falou”', lacks: '\\beu falou\\b', flags: 'i' },
            { name: 'No “eu comi” for a habit', lacks: 'dia eu comi\\b', flags: 'i' },
            { name: 'Uses “fiz”', uses: '\\bfiz\\b', flags: 'i' },
            { name: 'Three sentences or more', sentences: [3, 8] },
          ],
          hints: [
            'Fazer for eu in the perfeito is not fazi.',
            'Eu with falar ends in -ei.',
            'A habit with todo dia needs comia.',
          ],
          solution: 'Ontem eu fiz o jantar. Eu falei com a minha mãe. Todo dia eu comia pão.',
          review: 'The professor checks that fiz, falei and comia replace the three mistakes, and that the sentences still make sense together.',
          after: 'Três erros, três acertos. That is what an editor does.',
        },
      },
      { translate: { ask: 'Write in Portuguese: Yesterday I paid the bill.', accept: ['Ontem eu paguei a conta.', 'ontem paguei a conta', 'eu paguei a conta ontem', 'paguei a conta ontem'], hint: 'Ontem eu … a conta.' } },
      { translate: { ask: 'Write in Portuguese: Every day I played in the street.', accept: ['Todo dia eu brincava na rua.', 'todo dia brincava na rua', 'eu brincava na rua todo dia', 'brincava na rua todo dia'], hint: 'Todo dia eu … na rua.' } },
      { speak: { text: 'Todo dia eu corria no parque.', say: 'TOH-doo JEE-uh EH-oo koh-HEE-uh noo PAR-kee', means: 'Every day I ran in the park.' } },
      {
        listen: {
          text: 'Eu fiquei em casa ontem.',
          ask: 'What did she do?',
          replies: ['She stayed home yesterday', 'She went home yesterday', 'She is staying home'],
          right: 0,
          why: 'Fiquei is eu, past, of ficar: I stayed. Ontem says it is finished, and em casa says where.',
        },
      },
      { say: 'Keep a mistake list. Write each fix once, in a whole sentence. In a month most of them will be gone, and the list shows your progress.' },
      { pause: 'Perguntas? Ask me about any of the five mistakes, or how to read your own writing back. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain in your own words how you would check a paragraph of your own for mistakes in the past.',
          look: ['who', 'scene', 'event', 'irregular', 'spelling', 'time'],
          model: 'I would go verb by verb: does the ending match who did it? Is it a scene or an event, so imperfeito or perfeito? Is it an irregular like fiz? Is the eu spelling right, and does a time word tell when?',
        },
      },
      { say: 'Muito bem. You can now edit. In Unit 3 you use all of this at work: interviews, reports and meetings.' },
    ],
    recap: [
      'The five usual mistakes: wrong person, regular ending on an irregular, wrong past, eu spelling, no time word.',
      'Fazi is wrong, fiz is right. Todo dia eu comi is wrong, comia is right.',
      'Check every verb with five questions: who, scene or event, irregular, eu spelling, time word.',
      'Read it aloud and listen: your ear catches what your eye misses.',
    ],
    words: [
      { term: 'o erro', means: 'the mistake', say: 'oo EH-hoo' },
      { term: 'corrigir', means: 'to correct, to fix', say: 'koh-hee-ZHEER' },
      { term: 'a conta', means: 'the bill', say: 'ah KOHN-tuh' },
      { term: 'paguei', means: 'I paid', say: 'pah-GAY' },
      { term: 'fiquei', means: 'I stayed', say: 'fee-KAY' },
      { term: 'corria', means: 'I ran, used to run', say: 'koh-HEE-uh' },
      { term: 'o evento', means: 'the event', say: 'oo eh-VEN-too' },
      { term: 'a cena', means: 'the scene', say: 'ah SEH-nuh' },
      { term: 'ontem à tarde', means: 'yesterday afternoon', say: 'ON-tayn (nasal) ah TAR-jee' },
    ],
    homework: {
      deed: 'Correct a page of your own Portuguese writing with the checklist',
      how: '1. Take the page you wrote for the last homework (or write five new past sentences about last week). 2. Copy the five checklist questions onto a card. 3. Go verb by verb and put a tick or a fix next to each one. 4. Write the corrected version below it and read it aloud. 5. Keep both, the first draft and the fixed one, so you can see what changed.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'port201-9',
    title: 'Fale um pouco sobre você: your story in an interview',
    minutes: 14,
    goals: [
      'Tell your work and study history in the perfeito and the imperfeito',
      'Describe what a job was like with the imperfeito, and what you achieved with the perfeito',
      'Build a 60-second answer to Fale um pouco sobre você',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Welcome to Unit 3. From now on the stories are real work. Today: a job interview in Brazil, where the first question is always the same.',
        board: {
          title: 'PORT 201 · Lesson 9: Entrevista de emprego',
          lines: [
            'Fale um pouco sobre você. — Tell me about yourself.',
            'Perfeito: Trabalhei lá por dois anos.',
            'Imperfeito: Eu atendia os clientes todo dia.',
            'The tools: o currículo, a vaga, a entrevista',
          ],
        },
      },
      { say: 'Picture a café in São Paulo that wants an attendant. Mariana applies. She has a currículo, which is a one-page résumé, and now she has to talk.' },
      { say: 'Interviewers in Brazil open with Fale um pouco sobre você. It is not small talk. It is a request for a short story: who you are and what you did.' },
      { phrase: { text: 'Fale um pouco sobre você.', say: 'FAH-lee oom POH-koo SOH-bree voh-SEH', means: 'Tell me a bit about yourself.' } },
      {
        say: 'Jobs and studies that ended are events, so the perfeito. Me formei is I graduated. Trabalhei is I worked. Fiz um estágio is I did an internship.',
        board: {
          title: 'Your history in the perfeito',
          lines: [
            'Me formei em Administração há dois anos.',
            'Trabalhei como atendente por dois anos.',
            'Fiz um estágio numa loja.',
            'Saí porque queria aprender mais.',
          ],
        },
      },
      { phrase: { text: 'Me formei em Administração há dois anos.', say: 'mee for-MAY ayn ahd-mee-nees-trah-SOW (nasal) AH doys AH-noos', means: 'I graduated in Business two years ago.' } },
      { phrase: { text: 'Trabalhei como atendente por dois anos.', say: 'trah-bah-LAY KOH-moo ah-ten-DEN-chee por DOYS AH-noos', means: 'I worked as an attendant for two years.' } },
      { say: 'Por dois anos says how long. Use por plus a time for the length of something, and há plus a time for how long ago. Two small words, two questions.' },
      {
        say: 'Now the duties. What you did every day on the job is a habit in the past, so it takes the imperfeito: eu atendia, eu organizava, eu ajudava.',
        board: {
          title: 'What the job was like: the imperfeito',
          lines: [
            'Eu atendia os clientes todo dia.',
            'Eu organizava o estoque. — I kept the stock in order',
            'Eu trabalhava com uma equipe de cinco pessoas.',
            'Eu aprendi muito. — one result, the perfeito',
          ],
        },
      },
      { phrase: { text: 'Eu atendia os clientes todo dia.', say: 'EH-oo ah-ten-JEE-uh oos klee-EN-chees TOH-doo JEE-uh', means: 'I served the customers every day.' } },
      {
        check: {
          ask: 'In “Eu atendia os clientes todo dia,” why is it atendia and not atendi?',
          replies: ['It was a daily habit, so the imperfeito', 'It happened only once, so the perfeito', 'It is a future plan'],
          right: 0,
          why: 'Todo dia marks a habit, and a habit in the past is the imperfeito: atendia. Atendi would sound like one single event.',
        },
      },
      { say: 'The result of the job is an event. Eu aprendi muito. Fui promovida, I was promoted. Those are things that happened once, so the perfeito.' },
      { say: 'Why you left is a good place for a verb pair. Saí is the event, I left. Queria is the reason in the background: I wanted to learn more.' },
      { say: 'Notice the small words that tie it together: depois, então, e. Depois trabalhei, então saí. They make a list of jobs sound like a story.' },
      { say: 'The standard is honesty. Say what you really did, and what you really learned. A short true story beats a long grand one, and interviewers do check.' },
      {
        say: 'Here is the shape of a good answer. Put it on a card. Sixty seconds, three parts: who you are now, what you did, and what you want next.',
        board: {
          title: 'A 60-second answer',
          lines: [
            '1. Quem sou: Eu sou estudante de Administração.',
            '2. O que fiz: Trabalhei… Fiz… Aprendi…',
            '3. O que quero: Quero aprender mais com vocês.',
            'End with thanks: Obrigada pela oportunidade.',
          ],
        },
      },
      { speak: { text: 'Trabalhei lá por dois anos.', say: 'trah-bah-LAY LAH por DOYS AH-noos', means: 'I worked there for two years.' } },
      { speak: { text: 'Eu me formei há dois anos.', say: 'EH-oo mee for-MAY AH doys AH-noos', means: 'I graduated two years ago.' } },
      { speak: { text: 'Aprendi muito com a equipe.', say: 'ah-prayn-JEE MWEEN-too kohm ah eh-KEE-pee', means: 'I learned a lot with the team.' } },
      {
        lab: {
          title: 'Caetano plays the interviewer',
          at: 2,
          intro: 'Come over to the boteco table. Caetano is the café manager today, and Mariana is answering his questions. Listen to her.',
          steps: [
            { do: 'Hear her opening', see: 'Mariana: “Me formei há dois anos. Depois trabalhei numa padaria por um ano. Eu atendia os clientes e organizava o estoque.” (I graduated two years ago, then worked at a bakery a year, serving customers, keeping stock.)' },
            {
              do: 'Which verbs are duties?',
              ask: 'Which two verbs describe what her daily work was like?',
              replies: ['formei and trabalhei', 'atendia and organizava', 'trabalhei and aprendi'],
              right: 1,
              why: 'Atendia and organizava are imperfeito: her regular duties. Formei and trabalhei are events: she graduated and she worked there for a year.',
            },
            { do: 'Hear why she left', see: 'Mariana: “Saí porque queria aprender mais sobre café. Fiz um curso e aprendi a fazer cappuccino.” (I left because I wanted to learn more about coffee. I took a course and learned to make cappuccino.)' },
            {
              do: 'Why did she leave?',
              ask: 'Why does she use “queria” and not “quis” here?',
              replies: ['She refused to stay', 'It was her wish in the background', 'It happened in an instant'],
              right: 1,
              why: 'Queria is the wish behind the decision: she wanted to learn more. Saí is the event. Quis would mean a sudden choice, or a refusal.',
            },
            {
              do: 'Say it yourself',
              ask: 'How do you say “I took a course and learned a lot”?',
              replies: ['Eu fiz um curso e aprendia muito.', 'Eu fiz um curso e aprendi muito.', 'Eu faço um curso e aprendi muito.'],
              right: 1,
              why: 'Both are results, events: fiz and aprendi. Aprendia would suggest a habit of learning, and faço is the present.',
            },
          ],
          record: 'Write the first three sentences of your own 60-second answer, in Portuguese: who you are, one thing you did, one thing you learned.',
          after: 'Ótimo. Mariana got the job, and Caetano wants a cappuccino.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I worked at a store for two years.', accept: ['Eu trabalhei numa loja por dois anos.', 'trabalhei numa loja por dois anos', 'eu trabalhei em uma loja por dois anos', 'trabalhei em uma loja por dois anos', 'eu trabalhei numa loja durante dois anos', 'trabalhei numa loja durante dois anos'], hint: 'Eu … numa loja por dois anos.' } },
      { translate: { ask: 'Write in Portuguese: I left because I wanted to learn more.', accept: ['Saí porque queria aprender mais.', 'eu saí porque queria aprender mais', 'sai porque queria aprender mais', 'eu sai porque queria aprender mais'], hint: 'Saí porque …' } },
      {
        listen: {
          text: 'Trabalhei lá por três anos e aprendi muito.',
          ask: 'How long did she work there?',
          replies: ['Two years', 'Three years', 'One year'],
          right: 1,
          why: 'Por três anos is for three years, and trabalhei is the finished past. Aprendi muito is what she learned: a lot.',
        },
      },
      {
        check: {
          ask: 'At the end of the interview you want to ask what comes next. Which line is natural?',
          replies: ['Qual é o próximo passo?', 'Qual foi o próximo passo?', 'Qual era o próximo passo?'],
          right: 0,
          why: 'You are asking about what is coming, so the present: Qual é o próximo passo? The past forms would ask about a step that is already over.',
        },
      },
      { pause: 'Perguntas? Ask me about the perfeito and imperfeito in an interview, or about the currículo. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write in Portuguese, in your notebook: two sentences about what you did (perfeito) and one about your daily duties (imperfeito).',
          example: 'Trabalhei numa loja por um ano. Fiz um estágio. Eu atendia os clientes todo dia.',
        },
      },
      { say: 'Muito bem. You can tell your story to a stranger who decides something about you. Next time: the report you write when something goes wrong.' },
    ],
    recap: [
      'Jobs and studies that ended are the perfeito: me formei, trabalhei, fiz um estágio, saí.',
      'Daily duties on a job are the imperfeito: atendia, organizava, trabalhava com uma equipe.',
      'Use por for how long and há for how long ago. A result is one event: aprendi, fui promovida.',
      'A 60-second answer has three parts: who you are, what you did, and what you want next. Be honest.',
    ],
    words: [
      { term: 'a entrevista', means: 'the interview', say: 'ah en-treh-VEES-tuh' },
      { term: 'o currículo', means: 'the résumé', say: 'oo koo-HEE-koo-loo' },
      { term: 'a vaga', means: 'the job opening', say: 'ah VAH-guh' },
      { term: 'a empresa', means: 'the company', say: 'ah ayn-PREH-zuh' },
      { term: 'a equipe', means: 'the team', say: 'ah eh-KEE-pee' },
      { term: 'o estágio', means: 'the internship', say: 'oo ehs-TAH-zhee-oo' },
      { term: 'me formei', means: 'I graduated', say: 'mee for-MAY' },
      { term: 'atendia', means: 'I served (customers)', say: 'ah-ten-JEE-uh' },
      { term: 'aprendi', means: 'I learned', say: 'ah-prayn-JEE' },
      { term: 'a oportunidade', means: 'the opportunity', say: 'ah oh-por-too-nee-DAH-jee' },
    ],
    homework: {
      deed: 'Write and record your 60-second answer to “Fale um pouco sobre você”',
      how: '1. Think of a real job, internship, volunteer role, or school project you had. 2. Write six to eight sentences in Portuguese: who you are now, what you did (perfeito), what the work was like day to day (imperfeito), and what you learned. 3. Say only what is true. 4. Record yourself on your phone, aiming for about a minute. 5. Listen once and note two verbs to fix. Keep the text and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'port201-10',
    title: 'Houve um problema: reporting what happened at work',
    minutes: 14,
    goals: [
      'Write a short incident email: when, what happened, what was done, what is next',
      'Use houve and foi resolvido in a report, and the perfeito and imperfeito together',
      'Open and close a work email the way Brazilians do',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Something broke at work. Your manager was not there. Today you write the email that tells her what happened, in clear, calm Portuguese.',
        board: {
          title: 'PORT 201 · Lesson 10: Houve um problema',
          lines: [
            'Assunto: the subject line says it all',
            'Prezada Ana, · Atenciosamente,',
            'Quando? O que aconteceu? O que fizemos?',
            'Próximos passos: what happens now',
          ],
        },
      },
      { say: 'The case. You work at a café. Yesterday the internet went down at two, and the card machines stopped. You called support. It came back at three.' },
      { say: 'A good report answers four questions in order. When did it happen? What happened? What was done? And what happens next? Nothing else is needed.' },
      {
        say: 'Start with the subject line: Assunto, then a short label with the day. Then the greeting: Prezada Ana for a woman, Prezado João for a man.',
        board: {
          title: 'An incident email: the frame',
          lines: [
            'Assunto: Queda da internet — terça, 14h',
            'Prezada Ana,',
            '(the four parts, four short paragraphs)',
            'Atenciosamente, Marina',
          ],
        },
      },
      { phrase: { text: 'Houve um problema com o sistema.', say: 'OH-vee oom proh-BLEH-muh kohm oo sees-TEH-muh', means: 'There was a problem with the system.' } },
      { say: 'Houve is the perfeito of haver, there was. It is a useful stock word in reports: houve um problema, houve uma queda, houve um atraso.' },
      { phrase: { text: 'Ontem, às duas da tarde, a internet caiu.', say: 'ON-tayn (nasal) ahs DOO-ahs dah TAR-jee ah een-ter-NEH-chee kah-EE-oo', means: 'Yesterday at two in the afternoon, the internet went down.' } },
      { say: 'A report also stays calm. It uses plain verbs and no adjectives of feeling: not um desastre, just houve um problema.' },
      { say: 'Caiu is the past of cair, the cousin of sair you met in Lesson 6. Events in the report are in the perfeito: caiu, parou, avisei, resolveram.' },
      {
        say: 'And the background is the imperfeito. A internet estava lenta. Os clientes estavam esperando. That is the scene around the event.',
        board: {
          title: 'The event and the scene',
          lines: [
            'Event: A internet caiu às 14h.',
            'Scene: Havia dez clientes na fila.',
            'Scene: Os clientes estavam esperando.',
            'Event: Eu avisei o suporte.',
          ],
        },
      },
      { phrase: { text: 'Eu avisei o suporte, e eles resolveram em uma hora.', say: 'EH-oo ah-vee-ZAY oo soo-POR-chee ee EH-leess heh-zohl-VEH-row (nasal) ayn OO-muh OH-ruh', means: 'I told support, and they fixed it in an hour.' } },
      {
        check: {
          ask: 'Which sentence is the scene, not the event?',
          replies: ['A internet caiu às duas.', 'Os clientes estavam esperando na fila.', 'Eu avisei o suporte.'],
          right: 1,
          why: 'Estavam esperando is what was going on around the event: the background, in the imperfeito. The other two are things that happened.',
        },
      },
      { say: 'Reports like the passive. O problema foi resolvido às três: it was fixed at three. Foi plus a participle, and no one is blamed.' },
      {
        say: 'Stick to facts and times: 14h or às duas da tarde. Do not guess the cause, and do not blame. Say what you know and what you do not.',
        board: {
          title: 'Time words for a report',
          lines: [
            'às duas da tarde · às 14h',
            'ontem · hoje de manhã · na terça',
            'por uma hora · durante a tarde',
            'até as três · depois das três',
          ],
        },
      },
      { say: 'End by being useful. Fico à disposição para qualquer dúvida is the standard close: I am here for any questions. Then Atenciosamente and your name.' },
      { phrase: { text: 'Fico à disposição para qualquer dúvida.', say: 'FEE-koo ah jees-poh-zee-SOW (nasal) PAH-ruh kwahl-KEHR DOO-vee-duh', means: 'I am available for any questions.' } },
      { speak: { text: 'Prezado João, bom dia.', say: 'preh-ZAH-doo ZHWOW (nasal) BOHN (nasal) JEE-uh', means: 'Dear João, good morning.' } },
      { speak: { text: 'O sistema voltou às três horas.', say: 'oo sees-TEH-muh vohw-TOH ahs TRAYS OH-rahs', means: 'The system came back at three o’clock.' } },
      { speak: { text: 'Atenciosamente, Marina.', say: 'ah-ten-see-oh-zah-MEN-chee mah-REE-nuh', means: 'Sincerely, Marina.' } },
      {
        lab: {
          title: 'Dona Zuleide and the late delivery',
          at: 1,
          intro: 'Come over to the newsstand. The papers came late today and Dona Zuleide has to report it. Help her sort what happened.',
          steps: [
            { do: 'Hear her notes', see: 'Dona Zuleide: “O caminhão chegou às oito, atrasado. Chovia e a rua estava alagada. Liguei para a distribuidora.” (The truck came at eight, late. It rained and the street flooded. I called the distributor.)' },
            {
              do: 'Which part is scene?',
              ask: 'Which part is the scene in the imperfeito?',
              replies: ['O caminhão chegou às oito', 'Eu liguei para a distribuidora', 'Chovia e a rua estava alagada'],
              right: 2,
              why: 'Chovia and a rua estava alagada describe the weather and the street: the background. Chegou and liguei are events.',
            },
            { do: 'Hear what she did', see: 'Dona Zuleide: “A distribuidora pediu desculpas e mandou outro caminhão. O problema foi resolvido às onze.” (The distributor apologized and sent another truck. The problem was fixed at eleven.)' },
            {
              do: 'Which part is passive?',
              ask: 'Which sentence says what was done, without naming who did it?',
              replies: ['O problema foi resolvido às onze', 'A distribuidora mandou outro caminhão', 'Eu liguei para a distribuidora'],
              right: 0,
              why: 'Foi resolvido is the passive: ser plus a participle. It tells you the fix was done, and does not name who did it.',
            },
            {
              do: 'Write the opening line',
              ask: 'Which is the best first sentence of her email?',
              replies: ['Houve um atraso na entrega de hoje.', 'Eu estou muito brava com a distribuidora.', 'Acho que o motorista dormiu.'],
              right: 0,
              why: 'Houve um atraso states a fact, calmly. The other two give a feeling and a guess, and a report keeps to what you know.',
            },
          ],
          record: 'Write the four parts of a short report in Portuguese: when, what happened, what was done, what is next.',
          after: 'Ótimo. A calm report is the one people act on.',
        },
      },
      { translate: { ask: 'Write in Portuguese: The system stopped at ten.', accept: ['O sistema parou às dez horas.', 'o sistema parou às dez', 'o sistema parou as dez horas', 'o sistema parou às 10h', 'o sistema parou às dez da manhã'], hint: 'O sistema … às dez.' } },
      { translate: { ask: 'Write in Portuguese: I called support.', accept: ['Eu liguei para o suporte.', 'liguei para o suporte', 'eu liguei pro suporte', 'liguei pro suporte', 'eu liguei para o suporte técnico', 'liguei para o suporte técnico'], hint: 'Eu … para o suporte.' } },
      {
        listen: {
          text: 'A internet caiu às duas e voltou às três.',
          ask: 'How long was the internet down?',
          replies: ['One hour', 'Two hours', 'Three hours'],
          right: 0,
          why: 'It went down at two and came back at three: one hour. The numbers are times of day, not lengths.',
        },
      },
      {
        check: {
          ask: 'Which closing is standard for a formal work email in Brazil?',
          replies: ['Tchau, beijos', 'Atenciosamente', 'Até a próxima, valeu'],
          right: 1,
          why: 'Atenciosamente is the safe, standard close: sincerely. The other two are for friends and informal chats.',
        },
      },
      { pause: 'Perguntas? Ask me about houve, foi resolvido, the greeting or the close of a work email. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain in your own words which two tenses an incident report uses, and what each one is for.',
          look: ['perfeito', 'imperfeito', 'event', 'scene', 'background', 'happened'],
          model: 'The perfeito is for the events: what happened and what was done, like caiu, avisei, resolveram. The imperfeito is for the scene around them: what was going on, like estava lenta or estavam esperando.',
        },
      },
      { say: 'Muito bem. Next time: your own body. How to tell a doctor what happened, step by step.' },
    ],
    recap: [
      'An incident report answers four questions: when, what happened, what was done, what is next.',
      'Events are in the perfeito: caiu, avisei, resolveram. The scene is in the imperfeito: estavam esperando.',
      'Houve um problema opens a report. O problema foi resolvido tells the fix without naming a person.',
      'Frame: Assunto, Prezada Ana, the facts, Fico à disposição, Atenciosamente. Facts only, no blame.',
    ],
    words: [
      { term: 'o assunto', means: 'the subject (of an email)', say: 'oo ah-SOON-too' },
      { term: 'houve', means: 'there was (an event)', say: 'OH-vee' },
      { term: 'o problema', means: 'the problem', say: 'oo proh-BLEH-muh' },
      { term: 'a queda', means: 'the drop, the outage', say: 'ah KEH-duh' },
      { term: 'o suporte', means: 'support, the support team', say: 'oo soo-POR-chee' },
      { term: 'resolveram', means: 'they fixed, resolved', say: 'heh-zohl-VEH-row (nasal)' },
      { term: 'foi resolvido', means: 'it was fixed', say: 'FOY heh-zohl-VEE-doo' },
      { term: 'o atraso', means: 'the delay', say: 'oo ah-TRAH-zoo' },
      { term: 'atenciosamente', means: 'sincerely (email close)', say: 'ah-ten-see-oh-zah-MEN-chee' },
      { term: 'à disposição', means: 'available, at your disposal', say: 'ah jees-poh-zee-SOW (nasal)' },
    ],
    homework: {
      deed: 'Write an incident email in Portuguese about a small real problem',
      how: '1. Pick a small real problem from the last week (a late bus, a broken app, a class that was canceled). 2. Write an email of six to eight sentences in Portuguese with a subject line, a greeting, the four parts (when, what happened, what was done, what is next) and a close. 3. Use houve once, foi resolvido or foi enviado once, and one sentence of scene in the imperfeito. 4. Read it aloud. Keep it as a draft: do not send it unless it is to a practice partner.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'port201-11',
    title: 'No médico: telling a doctor what happened to you',
    minutes: 13,
    goals: [
      'Tell a doctor or pharmacist when it started, what you felt and what you took',
      'Use the perfeito for events and the imperfeito for how you felt',
      'Write a short health history card about yourself in Portuguese',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? In PORT 104 you learned the body and the pharmacy. Now you tell the story of how you got sick, because that is what a doctor asks for.',
        board: {
          title: 'PORT 201 · Lesson 11: No médico',
          lines: [
            'Quando começou? Desde quando?',
            'Comecei a sentir dor ontem à noite.',
            'Eu estava com febre. · A cabeça doía.',
            'O que você tomou? · Tomei um comprimido.',
          ],
        },
      },
      { say: 'A safety note first: this teaches you to describe yourself. It is not medical advice. See a real doctor. In an emergency in Brazil, call 192.' },
      { say: 'The case: a traveler wakes in Recife with a stomachache. She goes to a clinic or to a UBS, the free public health post. They ask: Desde quando?' },
      { phrase: { text: 'Comecei a sentir dor ontem à noite.', say: 'koh-meh-SAY ah sen-CHEER DOR ON-tayn (nasal) ah NOY-chee', means: 'I started to feel pain last night.' } },
      {
        say: 'The start of a symptom is an event, so the perfeito: comecei, senti, tomei, vomitei. Doctors listen for the moment it started, then for what you did.',
        board: {
          title: 'What happened: the perfeito',
          lines: [
            'A dor começou depois do almoço.',
            'Eu tomei um comprimido de manhã.',
            'Eu não comi nada. · Eu dormi mal.',
            'Eu tive febre ontem. · Fui ao banheiro.',
          ],
        },
      },
      { phrase: { text: 'Eu me senti mal ontem à noite.', say: 'EH-oo mee SEN-chee MAHW ON-tayn (nasal) ah NOY-chee', means: 'I felt unwell last night.' } },
      { phrase: { text: 'A dor começou depois do almoço.', say: 'ah DOR koh-meh-SOH deh-POYS doo ahw-MOH-soo', means: 'The pain started after lunch.' } },
      {
        say: 'How you felt is the scene, the imperfeito: eu estava com febre, a cabeça doía. The verb doer, to hurt, takes the body part as its subject.',
        board: {
          title: 'How I felt: the imperfeito',
          lines: [
            'Eu estava com febre. · Eu estava com frio.',
            'A cabeça doía o dia todo.',
            'A barriga doía quando eu comia.',
            'Eu me sentia fraco. — I felt weak',
          ],
        },
      },
      { phrase: { text: 'Eu estava com febre e não dormi bem.', say: 'EH-oo ehs-TAH-vuh kohm FEH-bree ee NOW (nasal) dor-MEE BAYN (nasal)', means: 'I had a fever and did not sleep well.' } },
      {
        check: {
          ask: 'Which sentence describes how you felt over the whole day?',
          replies: ['A cabeça doeu uma vez.', 'A cabeça doía o dia todo.', 'A cabeça vai doer.'],
          right: 1,
          why: 'Doía with o dia todo is the scene, the imperfeito: it hurt throughout. Doeu would be one moment, and vai doer is the future.',
        },
      },
      {
        check: {
          ask: 'Which question asks when your symptoms started?',
          replies: ['Quanto custa a consulta?', 'O que você comeu?', 'Desde quando você sente isso?'],
          right: 2,
          why: 'Desde quando means since when: it asks about the start. The first asks the price, and the second asks what you ate.',
        },
      },
      { say: 'Now the medicines. Tomei um comprimido is I took a pill. Many medicines in Brazil need a receita, a prescription.' },
      { say: 'At a farmácia you can ask about small things. Say what happened, then ask: O que você recomenda? The pharmacist decides, not you.' },
      { say: 'Tell the whole truth about what you took. Doctors need to know the name, the amount and the time. Never take another person’s prescription medicine.' },
      {
        say: 'Doctors also ask about allergies, alergias, and about illnesses you had before. Eu tive catapora is I had chickenpox, a perfectly normal sentence.',
        board: {
          title: 'The doctor’s questions',
          lines: [
            'Desde quando você sente isso?',
            'O que você comeu? · Tomou algum remédio?',
            'Você tem alguma alergia?',
            'Já teve isso antes? — Have you had this before?',
          ],
        },
      },
      { speak: { text: 'Ontem eu não comi nada.', say: 'ON-tayn (nasal) EH-oo NOW (nasal) koh-MEE NAH-duh', means: 'Yesterday I ate nothing.' } },
      { speak: { text: 'Eu não tomei nenhum remédio.', say: 'EH-oo NOW (nasal) toh-MAY neen-YOON (nasal) heh-MEH-jee-oo', means: 'I did not take any medicine.' } },
      { speak: { text: 'Minha cabeça doía o dia todo.', say: 'MEEN-yuh kah-BEH-suh doh-EE-uh oo JEE-uh TOH-doo', means: 'My head hurt all day.' } },
      { say: 'At the end, you ask: O que eu devo fazer? What should I do? Write it down. In a real visit, follow the doctor, not a lesson.' },
      { say: 'If you miss work or class, a doctor may give you an atestado, a signed note. You show it to your employer or school.' },
      {
        lab: {
          title: 'A consultation, step by step',
          at: 0,
          intro: 'Come over to the demonstration table. We act out a short visit. The doctor asks, and you pick the best Portuguese answer.',
          steps: [
            { do: 'Hear the first question', see: 'The doctor: “Bom dia. Desde quando você está com dor?” (Good morning. Since when have you been in pain?)' },
            {
              do: 'Answer when it began',
              ask: 'Which answer says the pain began last night?',
              replies: ['A dor começou ontem à noite.', 'A dor vai começar à noite.', 'A dor começava ontem à noite.'],
              right: 0,
              why: 'The start is a single event, so the perfeito: começou. Começava would suggest a repeated pain, and vai começar is the future.',
            },
            { do: 'Hear the next question', see: 'The doctor: “O que você sentiu? Teve febre?” (What did you feel? Did you have a fever?)' },
            {
              do: 'Say how it felt',
              ask: 'Which answer describes feeling feverish for a while?',
              replies: ['Eu vou ficar com febre.', 'Eu estava com febre.', 'Eu estou sem febre.'],
              right: 1,
              why: 'Estava com febre is the scene, how you were: feverish for some time. Estou sem febre says you have none now, and vou ficar is the future.',
            },
            { do: 'Hear the last question', see: 'The doctor: “Tomou algum remédio?” (Did you take any medicine?)' },
            {
              do: 'Say what you took',
              ask: 'Which answer says you took one pill this morning?',
              replies: ['Eu tomava um comprimido de manhã.', 'Eu tomei um comprimido hoje de manhã.', 'Eu tomo um comprimido amanhã.'],
              right: 1,
              why: 'One pill, once, this morning: the perfeito, tomei. Tomava would mean you took one regularly.',
            },
          ],
          record: 'Write four sentences telling a doctor how a cold or a headache of yours began: when, what you felt, what you took.',
          after: 'Muito bem. A clear story helps a doctor more than any single word.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I took a pill this morning.', accept: ['Eu tomei um comprimido hoje de manhã.', 'tomei um comprimido hoje de manhã', 'eu tomei um comprimido de manhã', 'tomei um comprimido de manhã', 'hoje de manhã eu tomei um comprimido', 'tomei um comprimido hoje cedo'], hint: 'Eu … um comprimido …' } },
      { translate: { ask: 'Write in Portuguese: The pain started last night.', accept: ['A dor começou ontem à noite.', 'a dor começou ontem a noite', 'a dor começou na noite passada', 'começou a dor ontem à noite'], hint: 'A dor … ontem à noite.' } },
      {
        listen: {
          text: 'Eu tive febre ontem, mas hoje não.',
          ask: 'How is the fever now?',
          replies: ['It got worse', 'It is gone today', 'She still has it'],
          right: 1,
          why: 'Tive febre ontem says she had it yesterday, and mas hoje não says not today. The fever is gone.',
        },
      },
      { pause: 'Perguntas? Ask me about the doctor’s questions, doer, or the difference between comecei and começava. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'In your notebook, write in Portuguese when something started (perfeito), how it felt (imperfeito), and what you took.',
          example: 'A dor começou ontem. Eu estava com febre. Tomei um comprimido.',
        },
      },
      { say: 'Muito bem. With this you can describe yourself in a clinic or a pharmacy. Next time we write down what other people said, in minutes.' },
    ],
    recap: [
      'When a symptom started is the perfeito: comecei, senti, tomei, tive. How you felt is the imperfeito: estava, doía.',
      'The doctor asks: Desde quando? O que você comeu? Tomou algum remédio? Tem alguma alergia?',
      'Many medicines need a receita. Tell the whole truth, and never take someone else’s medicine.',
      'This describes you. It is not advice: see a real doctor, and in an emergency in Brazil call 192.',
    ],
    words: [
      { term: 'a dor', means: 'the pain', say: 'ah DOR' },
      { term: 'a febre', means: 'the fever', say: 'ah FEH-bree' },
      { term: 'o remédio', means: 'the medicine', say: 'oo heh-MEH-jee-oo' },
      { term: 'o comprimido', means: 'the pill', say: 'oo kohm-pree-MEE-doo' },
      { term: 'a receita', means: 'the prescription', say: 'ah heh-SAY-tuh' },
      { term: 'a alergia', means: 'the allergy', say: 'ah ah-ler-ZHEE-uh' },
      { term: 'a consulta', means: 'the appointment, consultation', say: 'ah kohn-SOOL-tuh' },
      { term: 'desde quando', means: 'since when', say: 'DEHZ-jee KWAN-doo' },
      { term: 'doía', means: 'it hurt (for a while)', say: 'doh-EE-uh' },
      { term: 'começou', means: 'it started', say: 'koh-meh-SOH' },
    ],
    homework: {
      deed: 'Make a health history card about yourself in Portuguese',
      how: '1. On one page, write in Portuguese: Eu me chamo… and your age. 2. Add a line for allergies (Sou alérgico a… or Não tenho alergias) and for medicines you take regularly, if any. 3. Write three past sentences about an illness or injury you really had: Quando eu era criança, eu tive… 4. Add the key phrases A dor começou…, Eu estava com… and Tomei… 5. Keep it on your phone or in your wallet for travel, and do not post it online.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'port201-12',
    title: 'A ata: reporting what was said in a meeting',
    minutes: 14,
    goals: [
      'Report what someone said, with disse que and the imperfeito',
      'Write the pauta, decisions and next steps of a short meeting',
      'Send minutes that are accurate, fair and short',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Meetings end, and then someone writes up what happened. Today that is you, and the document is called uma ata.',
        board: {
          title: 'PORT 201 · Lesson 12: A ata',
          lines: [
            'Pauta: what the meeting is about',
            'Participantes: who was there',
            'Decisões: Ficou decidido que…',
            'Encaminhamentos: who does what, by when',
          ],
        },
      },
      { say: 'The case: a small bakery team met on Monday. The manager, Ana, covered orders and hours. Marina took notes and now writes the minutes.' },
      { say: 'Minutes need to be short, fair and accurate. People will read them to remember what was promised, so every word has to match what was really said.' },
      {
        say: 'To report what someone said, use disse que. The verb steps back: a present becomes the imperfeito, and a plan becomes ia plus a verb.',
        board: {
          title: 'Reporting what was said',
          lines: [
            '“Estou cansada.” → Ela disse que estava cansada.',
            '“O prazo é sexta.” → Ela disse que o prazo era sexta.',
            '“Vou mandar o relatório.” → Ela disse que ia mandar.',
            'Perguntou se… — asked if…',
          ],
        },
      },
      { phrase: { text: 'A gerente disse que a reunião era na sexta.', say: 'ah zheh-REN-chee JEE-see kee ah heh-oo-nee-OW (nasal) EH-ruh nah SEHS-tuh', means: 'The manager said the meeting was on Friday.' } },
      { say: 'Why the shift? The words were said in the past, so era, not é. Casual talk may keep the present, but minutes use the safe, stepped-back form.' },
      { phrase: { text: 'Ela disse que ia mandar o relatório.', say: 'EH-luh JEE-see kee EE-uh mahn-DAR oo heh-lah-TOH-ree-oo', means: 'She said she was going to send the report.' } },
      { say: 'Ia plus an infinitive is the everyday way. You learned ir in the imperfeito: ia, ia, íamos, iam. Eu ia ligar is I was going to call.' },
      {
        check: {
          ask: 'Ana said, “O prazo é sexta.” How do you report it?',
          replies: ['Ela disse que o prazo foi sexta.', 'Ela disse que o prazo era sexta.', 'Ela disse que o prazo será sexta.'],
          right: 1,
          why: 'Her words are past, so é shifts to era: Ela disse que o prazo era sexta. Foi would say the deadline already happened, and será is the future.',
        },
      },
      { say: 'Questions work the same way. Pedro perguntou se o prazo era sexta: asked whether. There is no question mark, since it is a report.' },
      { phrase: { text: 'O Pedro perguntou se o prazo era sexta.', say: 'oo PEH-droo per-goon-TOH see oo PRAH-zoo EH-ruh SEHS-tuh', means: 'Pedro asked if the deadline was Friday.' } },
      {
        say: 'Now decisions. Minutes use a handy stock phrase: Ficou decidido que. It is impersonal, so no one has to be named for a group decision.',
        board: {
          title: 'The minutes: useful phrases',
          lines: [
            'Ficou decidido que o prazo é sexta.',
            'Nós decidimos mudar o horário.',
            'Todos concordaram com o plano.',
            'Ana ficou de enviar o relatório até quarta.',
          ],
        },
      },
      { phrase: { text: 'Nós decidimos mudar o horário.', say: 'NOHS deh-see-JEE-moos moo-DAR oo oh-RAH-ree-oo', means: 'We decided to change the schedule.' } },
      { say: 'Ficar de plus a verb means to be the one who will do it. Ana ficou de enviar: Ana took it on. That line is the heart of the next steps.' },
      {
        say: 'Put it together on one page. This is the whole frame of a short ata. Four headings, and under each a line or two. That is all a team needs.',
        board: {
          title: 'Ata da reunião — segunda-feira, 10h',
          lines: [
            'Pauta: pedidos e horários',
            'Participantes: Ana, Pedro, Marina',
            'Decisões: Ficou decidido que…',
            'Encaminhamentos: Marina ficou de enviar a ata.',
          ],
        },
      },
      { say: 'The ethics of minutes are simple. Write what was said, not what you wish had been said. If you are not sure, ask. And do not share it beyond the team.' },
      { speak: { text: 'Participantes: Ana, Pedro e Marina.', say: 'par-chee-see-PAN-chees AH-nuh PEH-droo ee mah-REE-nuh', means: 'Participants: Ana, Pedro and Marina.' } },
      { speak: { text: 'Ficou decidido que o prazo é sexta.', say: 'fee-KOH deh-see-JEE-doo kee oo PRAH-zoo EH SEHS-tuh', means: 'It was decided that the deadline is Friday.' } },
      { speak: { text: 'Todos concordaram com o plano.', say: 'TOH-doos kohn-kor-DAH-row (nasal) kohm oo PLAH-noo', means: 'Everyone agreed with the plan.' } },
      {
        lab: {
          title: 'Caetano’s meeting, in his own words',
          at: 2,
          intro: 'Come over to the boteco table. Caetano just left a meeting and he tells you what his boss said. Turn it into minutes.',
          steps: [
            { do: 'Hear the boss’s words', see: 'Caetano: “A chefe disse: ‘Estou cansada, mas o prazo é sexta. Vou mandar o relatório amanhã.’” (The boss said: “I am tired, but the deadline is Friday. I will send the report tomorrow.”)' },
            {
              do: 'Report the deadline',
              ask: 'How do you report “o prazo é sexta”?',
              replies: ['A chefe disse que o prazo era sexta.', 'A chefe disse que o prazo foi sexta.', 'A chefe disse que o prazo seria sexta.'],
              right: 0,
              why: 'The words are past, so é becomes era. Foi would say the deadline already passed, and seria is the conditional, not needed here.',
            },
            {
              do: 'Report the plan',
              ask: 'How do you report “Vou mandar o relatório”?',
              replies: ['A chefe disse que vou mandar o relatório.', 'A chefe disse que ia mandar o relatório.', 'A chefe disse que mandou o relatório.'],
              right: 1,
              why: 'A plan in her words becomes ia plus the infinitive: ia mandar. Vou would be her own word again, not the report, and mandou would say she already sent it.',
            },
            { do: 'Hear the decision', see: 'Caetano: “No final, a equipe decidiu mudar o horário. Todos concordaram.” (In the end the team decided to change the schedule. Everyone agreed.)' },
            {
              do: 'Write the decision',
              ask: 'Which is the best minute line for this?',
              replies: ['A equipe ficou muito feliz.', 'Ficou decidido que o horário vai mudar.', 'Acho que o horário não é bom.'],
              right: 1,
              why: 'Ficou decidido que states the decision, neutrally. The other two give a feeling and an opinion, and minutes keep to what was decided.',
            },
          ],
          record: 'Write three lines of minutes for a real or an imagined meeting: one disse que, one decision, one next step.',
          after: 'Ótimo. Caetano says the minutes were better than the meeting.',
        },
      },
      { translate: { ask: 'Write in Portuguese: She said she was tired.', accept: ['Ela disse que estava cansada.', 'ela disse que estava cansado', 'ela falou que estava cansada', 'ela falou que estava cansado'], hint: 'Ela disse que … cansada.' } },
      { translate: { ask: 'Write in Portuguese: We decided to wait.', accept: ['Nós decidimos esperar.', 'decidimos esperar', 'a gente decidiu esperar', 'nós decidimos aguardar', 'decidimos aguardar'], hint: 'Nós … esperar.' } },
      {
        listen: {
          text: 'O gerente disse que o prazo era sexta-feira.',
          ask: 'What did the manager tell the team?',
          replies: ['The deadline was Friday', 'He would send the report', 'The meeting was canceled'],
          right: 0,
          why: 'Disse que o prazo era sexta-feira: the deadline was Friday. Nothing here is about a report or a cancellation.',
        },
      },
      {
        check: {
          ask: 'Which is the fairest way to write what Pedro asked in the minutes?',
          replies: ['Pedro perguntou se o prazo era sexta.', 'Pedro foi muito chato com o prazo.', 'Pedro disse que odeia prazos.'],
          right: 0,
          why: 'Perguntou se o prazo era sexta reports the question, neutrally. The other two judge him or put words in his mouth.',
        },
      },
      { pause: 'Perguntas? Ask me about disse que, ia mandar, ficou decidido, or how to set out minutes. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain in your own words how the verb changes when you report what someone said in the past.',
          look: ['presente', 'imperfeito', 'era', 'estava', 'ia', 'disse que'],
          model: 'After disse que, the present becomes the imperfeito: é becomes era, estou becomes estava. A plan, vou mandar, becomes ia mandar. The words were said in the past, so the verb steps back too.',
        },
      },
      { say: 'Parabéns. That ends Unit 3. You can tell your story, report a problem, describe your health and write up a meeting. Next, your own project.' },
    ],
    recap: [
      'To report words, use disse que and step the verb back: é becomes era, estou becomes estava, vou mandar becomes ia mandar.',
      'Questions: Pedro perguntou se o prazo era sexta. No question mark: it is a report.',
      'Minutes: Pauta, Participantes, Decisões (Ficou decidido que…), Encaminhamentos (Ana ficou de enviar…).',
      'Write what was said, not what you wish had been said. If you are unsure, ask the speaker.',
    ],
    words: [
      { term: 'a ata', means: 'the minutes of a meeting', say: 'ah AH-tuh' },
      { term: 'a reunião', means: 'the meeting', say: 'ah heh-oo-nee-OW (nasal)' },
      { term: 'a pauta', means: 'the agenda', say: 'ah POW-tuh' },
      { term: 'o prazo', means: 'the deadline', say: 'oo PRAH-zoo' },
      { term: 'ficou decidido', means: 'it was decided', say: 'fee-KOH deh-see-JEE-doo' },
      { term: 'concordaram', means: 'they agreed', say: 'kohn-kor-DAH-row (nasal)' },
      { term: 'perguntou se', means: 'asked whether', say: 'per-goon-TOH see' },
      { term: 'os encaminhamentos', means: 'the next steps, actions', say: 'oos ayn-kah-meen-yah-MEN-toos' },
      { term: 'o gerente / a gerente', means: 'the manager', say: 'oo / ah zheh-REN-chee' },
      { term: 'o relatório', means: 'the report', say: 'oo heh-lah-TOH-ree-oo' },
    ],
    homework: {
      deed: 'Write minutes in Portuguese for a real conversation or class',
      how: '1. Choose a real conversation, class or call from this week where something was decided or said. 2. Write minutes in Portuguese with four headings: Pauta, Participantes, Decisões and Encaminhamentos. 3. Use disse que at least twice, with the verb stepped back, and Ficou decidido que once. 4. Stick to what was really said. 5. Read it aloud once. Keep the page, and show it to a practice partner if you have one.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'port201-13',
    title: 'Planeje a sua história: plan your project',
    minutes: 13,
    goals: [
      'Choose one true story that is small enough to tell well',
      'Plan it as scenes in the imperfeito and events in the perfeito',
      'Pick the linking words and the listener for your story',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Welcome to Unit 4. Over four lessons you will make one real thing: a two-minute story in Portuguese, written, fixed and recorded.',
        board: {
          title: 'PORT 201 · Lesson 13: Planeje a sua história',
          lines: [
            'The project: a two-minute true story, in Portuguese',
            '13 plan it · 14 write it · 15 fix it · 16 record and show it',
            'Scenes in the imperfeito, events in the perfeito',
            'You keep it: a text and a recording',
          ],
        },
      },
      { say: 'Why this project? Because you can really do it in your own life, and at the end you can play it for a person. A story you made is proof you can speak.' },
      { say: 'Choose a story that is small, true and finished. A whole trip is too big. One afternoon of it, with a start, a problem and an end, is perfect.' },
      {
        say: 'Here are five kinds that work. Pick the one where you already know what happened, so your energy goes into Portuguese, not into inventing.',
        board: {
          title: 'Five stories that work',
          lines: [
            'Uma viagem — one day of a trip',
            'O meu primeiro dia — a first day somewhere',
            'Um erro engraçado — a funny mistake',
            'Uma surpresa · Uma pessoa importante',
          ],
        },
      },
      { phrase: { text: 'Eu vou contar uma história verdadeira.', say: 'EH-oo VOH kohn-TAR OO-muh ees-TOH-ree-uh ver-dah-DAY-ruh', means: 'I am going to tell a true story.' } },
      { say: 'Now the plan. A story is a short table. A scene, with the where, the when and the who. Then four or five events. Then how it ended.' },
      {
        say: 'Write the plan as short lines, in Portuguese, using words you already know. The scene goes in the imperfeito, and each event in the perfeito.',
        board: {
          title: 'The plan, as a table',
          lines: [
            'Cena: Era uma tarde de domingo. Eu estava na rua.',
            'Evento 1: Eu perdi a chave.',
            'Evento 2: Liguei para a minha irmã.',
            'Evento 3: Ela veio. · Fim: Tudo deu certo.',
          ],
        },
      },
      { phrase: { text: 'Era uma tarde de domingo e eu estava na rua.', say: 'EH-ruh OO-muh TAR-jee jee doh-MEEN-goo ee EH-oo ehs-TAH-vuh nah HOO-uh', means: 'It was a Sunday afternoon and I was in the street.' } },
      { say: 'Count your events. Four or five is enough for two minutes. If you have eight, you have two stories. Keep the best one and save the other for later.' },
      {
        check: {
          ask: 'Which plan line is a scene, to be written in the imperfeito?',
          replies: ['Eu perdi a chave.', 'Fazia calor e eu estava cansada.', 'Liguei para a minha irmã.'],
          right: 1,
          why: 'Fazia calor and estava cansada describe the background: the weather and a state. The other two lines are events that moved the story.',
        },
      },
      {
        say: 'Choose your linking words now, so they are ready. Pick four and write them beside your events. You met them all in Lesson 4.',
        board: {
          title: 'Linking words to choose from',
          lines: [
            'primeiro · depois · então · por fim',
            'de repente — suddenly',
            'enquanto — while · quando — when',
            'por isso — so, that is why',
          ],
        },
      },
      { say: 'Do not plan in English and translate. Write the plan in Portuguese from the start, in short lines, with the words you already own.' },
      { phrase: { text: 'Primeiro eu perdi a chave, depois liguei para a minha irmã.', say: 'pree-MAY-roo EH-oo pehr-JEE ah SHAH-vee deh-POYS lee-GAY PAH-ruh ah MEEN-yuh eer-MAN', means: 'First I lost the key, then I called my sister.' } },
      { phrase: { text: 'Por fim, tudo deu certo.', say: 'POOR FEEN (nasal) TOO-doo DEH-oo SEH-too', means: 'In the end, everything worked out.' } },
      { say: 'Last, choose your listener: a friend who is learning, a teacher, a language partner. You record for one real person, and that makes it easier.' },
      { say: 'You now have a story, a plan, four linking words and a listener. That is a project. Everything after this is the same plan, made better.' },
      { speak: { text: 'Era uma tarde de domingo.', say: 'EH-ruh OO-muh TAR-jee jee doh-MEEN-goo', means: 'It was a Sunday afternoon.' } },
      { speak: { text: 'De repente, o meu telefone tocou.', say: 'jee heh-PEN-chee oo MEH-oo teh-leh-FOH-nee toh-KOH', means: 'Suddenly, my phone rang.' } },
      { speak: { text: 'Depois liguei para a minha irmã.', say: 'deh-POYS lee-GAY PAH-ruh ah MEEN-yuh eer-MAN', means: 'Then I called my sister.' } },
      {
        lab: {
          title: 'The planning board',
          at: 0,
          intro: 'Come over to the demonstration table. A plan for a story called “A chave perdida” is laid out here. Read it, and see how it works.',
          steps: [
            { do: 'Read the scene', see: 'Scene: “Era uma tarde de domingo. Fazia calor e eu estava na rua. Eu tinha pressa.” (It was a Sunday afternoon. It was hot and I was in the street. I was in a hurry.)' },
            {
              do: 'Which verbs set the scene?',
              ask: 'Which verbs make this the scene?',
              replies: ['Era, fazia, estava, tinha', 'Perdi, liguei, veio', 'Fui, fiz, disse'],
              right: 0,
              why: 'Era, fazia, estava and tinha are all imperfeito: the day, the weather, where he was and how he felt. The other groups are events.',
            },
            { do: 'Read the events', see: 'Events: “Eu perdi a chave. Liguei para a minha irmã. Ela veio e abriu a porta. Por fim, tudo deu certo.” (I lost the key. I called my sister. She came and opened the door. In the end, it worked out.)' },
            {
              do: 'How many events?',
              ask: 'How many events does this plan have?',
              replies: ['Two', 'Three', 'Four'],
              right: 2,
              why: 'Perdi, liguei, veio and abriu: four events, in the perfeito, and then the ending. Four to five is a good size for two minutes.',
            },
            {
              do: 'Is it small enough?',
              ask: 'Why is this a good project story?',
              replies: ['It is one afternoon, with a problem and an ending', 'It covers a whole year', 'It has no problem at all'],
              right: 0,
              why: 'One afternoon, a clear problem and an ending: small, finished and easy to retell. A whole year is too big, and a story with no problem has nothing to move it.',
            },
          ],
          record: 'Write the scene and the first two events of your own story, in short lines, in Portuguese.',
          after: 'Ótimo. A plan like this one is half the story already written.',
        },
      },
      { translate: { ask: 'Write in Portuguese: It was a rainy day and I was at home.', accept: ['Era um dia de chuva e eu estava em casa.', 'era um dia de chuva e estava em casa', 'era um dia chuvoso e eu estava em casa', 'chovia e eu estava em casa', 'estava chovendo e eu estava em casa'], hint: 'Era um dia de … e eu …' } },
      { translate: { ask: 'Write in Portuguese: First I lost the key.', accept: ['Primeiro eu perdi a chave.', 'primeiro perdi a chave', 'eu perdi a chave primeiro', 'perdi a chave primeiro'], hint: 'Primeiro eu … a chave.' } },
      {
        listen: {
          text: 'Era uma tarde de domingo e eu estava na praia.',
          ask: 'Where was the speaker?',
          replies: ['At home', 'At the market', 'At the beach'],
          right: 2,
          why: 'Estava na praia is I was at the beach. Era uma tarde de domingo sets the day: a Sunday afternoon.',
        },
      },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'Write the plan of a story in Portuguese in six to ten short sentences: two scene lines in the imperfeito (era, estava, fazia, tinha) and at least three events in the perfeito.',
          starter: 'Cena: Era uma tarde de domingo.',
          tests: [
            { name: 'Six to ten sentences', sentences: [6, 10] },
            { name: 'A scene in the imperfeito (era, estava, fazia, tinha…)', uses: '\\b(era|eram|estava|estavam|fazia|tinha|tinham|chovia|havia|vinha|ia|morava)\\b', flags: 'i' },
            { name: 'Events in the perfeito (perdi, liguei, chegou, abriu…)', count: '\\b(\\w{3,}(ou|aram|ei|eu|iu|iram)|fui|foi|fiz|fez|tive|teve|disse|vi|viu|veio|vim|comi|abri|dormi|perdi|dei|deu|pude|estive|esteve)\\b', min: 3, flags: 'i' },
          ],
          hints: [
            'Start with the scene: Era uma tarde de domingo. Fazia calor e eu estava na rua.',
            'Then list the events: Perdi a chave. Liguei para a minha irmã. Ela chegou.',
            'Finish with the ending: Por fim, tudo deu certo.',
          ],
          solution: 'Era uma tarde de domingo. Fazia calor e eu estava na rua. Eu tinha pressa. Primeiro eu perdi a chave. Depois liguei para a minha irmã. Ela chegou e abriu a porta. Por fim, tudo deu certo.',
          review: 'The professor looks for a clear scene in the imperfeito, three or more events in the perfeito, a small true story, and the linking words.',
          after: 'Um plano de verdade! Next time you turn it into a draft.',
        },
      },
      {
        check: {
          ask: 'Your plan has eight events and a long trip. What is the best move?',
          replies: ['Tell it all, fast', 'Keep one afternoon with four or five events', 'Add more events'],
          right: 1,
          why: 'Two minutes holds one small story: one afternoon with four or five events. Telling it all fast, or adding more, makes it harder to tell well.',
        },
      },
      { pause: 'Perguntas? Ask me about choosing a story, the plan table, or the linking words. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your story choice in your notebook: the story in one line, your listener, and four linking words.',
          example: 'A chave perdida. Para a minha professora. Primeiro, depois, de repente, por fim.',
        },
      },
      { say: 'Muito bem. You have a story and a plan. Next time you write the first draft.' },
    ],
    recap: [
      'Choose a story that is small, true and finished: one afternoon, a problem and an end.',
      'Plan it as a table: a scene in the imperfeito and four or five events in the perfeito.',
      'Pick four linking words (primeiro, depois, de repente, por fim) and one real listener.',
      'Keep it to about two minutes. If you have eight events, you have two stories.',
    ],
    words: [
      { term: 'a história', means: 'the story', say: 'ah ees-TOH-ree-uh' },
      { term: 'verdadeiro', means: 'true', say: 'ver-dah-DAY-roo' },
      { term: 'contar', means: 'to tell (a story), to count', say: 'kohn-TAR' },
      { term: 'a cena', means: 'the scene', say: 'ah SEH-nuh' },
      { term: 'a chave', means: 'the key', say: 'ah SHAH-vee' },
      { term: 'perdi', means: 'I lost', say: 'pehr-JEE' },
      { term: 'o plano', means: 'the plan', say: 'oo PLAH-noo' },
      { term: 'a pressa', means: 'the hurry', say: 'ah PREH-suh' },
      { term: 'deu certo', means: 'it worked out', say: 'DEH-oo SEH-too' },
      { term: 'o ouvinte', means: 'the listener', say: 'oo oh-VEEN-chee' },
    ],
    homework: {
      deed: 'Choose your story and write its plan table in Portuguese',
      how: '1. Choose one true, small story from your own life: one afternoon with a problem and an ending. 2. Write the table: a scene (where, when, who, with era, estava, fazia, tinha), then four or five events in short lines in the perfeito, then the ending. 3. Write four linking words next to the events. 4. Write the name of your listener: a teacher, a friend, or a language partner. 5. Keep the page. It is the start of your project.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'port201-14',
    title: 'Escreva o rascunho: write the first draft',
    minutes: 14,
    goals: [
      'Turn each line of your plan into one to three short sentences',
      'Add scene detail with the imperfeito: weather, smell, feelings, who was there',
      'Write a first draft of 10 to 18 sentences with linking words',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Today you write the draft. A draft does not have to be good. It has to exist, so you can make it better in Lesson 15.',
        board: {
          title: 'PORT 201 · Lesson 14: O rascunho',
          lines: [
            'One plan line = one to three sentences',
            'Scene detail: tempo, cheiro, barulho, sentimentos',
            'Linking words keep it moving',
            '10 to 18 sentences · short and clear',
          ],
        },
      },
      { say: 'Open your plan from last time. Take it one line at a time. Each line becomes a sentence or two. You are not translating, you are expanding.' },
      {
        say: 'Here is the shape to aim for. A short scene, the events, a short ending. Together ten to eighteen sentences, which is about two minutes aloud.',
        board: {
          title: 'The shape of the draft',
          lines: [
            'Scene: three or four sentences (imperfeito)',
            'Events: five to eight sentences (perfeito)',
            'Ending: one or two sentences',
            'Total: ten to eighteen short sentences',
          ],
        },
      },
      { say: 'Use the words you know. If you cannot say it, say something simpler. Eu fiquei com medo is better than a clever sentence you cannot be sure of.' },
      {
        say: 'Now give the scene some life. The imperfeito lets you add what you saw, heard, smelled and felt. That is the part listeners remember.',
        board: {
          title: 'Scene detail in the imperfeito',
          lines: [
            'Fazia calor. · Chovia muito.',
            'Cheirava a café. · Havia muita gente na rua.',
            'Eu estava nervosa. · Eu tinha pressa.',
            'A rua estava cheia de gente.',
          ],
        },
      },
      { phrase: { text: 'Havia muita gente na rua.', say: 'ah-VEE-uh MWEEN-tuh ZHAYN-chee nah HOO-uh', means: 'There were many people in the street.' } },
      { say: 'Havia is the imperfeito of haver, there was and there were. It is the same word as houve from Lesson 10, but for a scene instead of an event.' },
      { say: 'Short sentences are your friend. Eight words that are right are better than twenty that might not be. You can always join them later.' },
      { phrase: { text: 'Cheirava a café e fazia calor.', say: 'shay-RAH-vuh ah kah-FEH ee fah-ZEE-uh kah-LOR', means: 'It smelled of coffee and it was hot.' } },
      { say: 'Two or three details are enough. Weather, one smell or sound, and how you felt. Do not describe everything. Choose what matters to the story.' },
      {
        say: 'Next the events. Each one is one short sentence in the perfeito, in order, and the linking words join them: primeiro, depois, de repente, então.',
        board: {
          title: 'Events in order',
          lines: [
            'Primeiro eu perdi a chave.',
            'Então liguei para a minha irmã.',
            'De repente, ela chegou com a chave de reserva.',
            'Por fim, abri a porta e entrei.',
          ],
        },
      },
      { phrase: { text: 'Eu fiquei com medo, mas continuei.', say: 'EH-oo fee-KAY kohm MEH-doo MAHS kohn-chee-noo-AY', means: 'I got scared, but I kept going.' } },
      { say: 'If someone speaks in your story, report it with disse que, as you did in Lesson 12. Ela disse que não sabia. It adds a second voice with one line.' },
      { phrase: { text: 'Ela disse que não sabia onde estava a chave.', say: 'EH-luh JEE-see kee NOW (nasal) sah-BEE-uh ON-jee ehs-TAH-vuh ah SHAH-vee', means: 'She said she did not know where the key was.' } },
      {
        check: {
          ask: 'Which sentence adds scene detail, not an event?',
          replies: ['Eu perdi a chave.', 'Chovia e eu estava com frio.', 'Liguei para a minha irmã.'],
          right: 1,
          why: 'Chovia and estava com frio describe the weather and how he felt: the background. The other two are events.',
        },
      },
      {
        check: {
          ask: 'Which linking word means “suddenly”?',
          replies: ['enquanto', 'por fim', 'de repente'],
          right: 2,
          why: 'De repente means suddenly. Enquanto is while, and por fim is finally.',
        },
      },
      { say: 'Write in a quiet place and write straight through. Do not stop to look up every word. Put a question mark by what you are unsure of.' },
      { speak: { text: 'Cheirava a café e fazia calor.', say: 'shay-RAH-vuh ah kah-FEH ee fah-ZEE-uh kah-LOR', means: 'It smelled of coffee and it was hot.' } },
      { speak: { text: 'Eu estava nervosa, mas tinha esperança.', say: 'EH-oo ehs-TAH-vuh ner-VOH-zuh MAHS CHEEN-yuh ehs-peh-RAN-suh', means: 'I was nervous, but I had hope.' } },
      { speak: { text: 'Então abri a porta e entrei.', say: 'ayn-TOW (nasal) ah-BREE ah POR-tuh ee ayn-TRAY', means: 'Then I opened the door and went in.' } },
      {
        lab: {
          title: 'Dona Zuleide improves a flat draft',
          at: 1,
          intro: 'Come over to the newsstand. Dona Zuleide wrote a flat little draft, and she wants your help to bring it to life.',
          steps: [
            { do: 'Read the flat version', see: 'Draft: “Eu fui à loja. Eu comprei pão. Eu voltei para casa.” (I went to the shop. I bought bread. I went back home.)' },
            {
              do: 'What is missing?',
              ask: 'What does this draft lack?',
              replies: ['Any events', 'Scene: weather, feelings, details', 'Any past tense'],
              right: 1,
              why: 'It has events and the right past, but nothing about the day, the place or how she felt. The scene is what is missing.',
            },
            { do: 'Read a richer version', see: 'Richer: “Era cedo e fazia frio. Eu estava com sono. Fui à loja e comprei pão. Cheirava a pão quente na rua.” (It was early and cold. I was sleepy. I went to the shop and bought bread. The street smelled of warm bread.)' },
            {
              do: 'Which line is new scene?',
              ask: 'Which sentence adds a scene detail?',
              replies: ['Fui à loja', 'Comprei pão', 'Cheirava a pão quente na rua'],
              right: 2,
              why: 'Cheirava is the imperfeito: a smell in the background. Fui and comprei are events, and they were already in the flat draft.',
            },
            {
              do: 'Add one yourself',
              ask: 'Which line best continues the scene?',
              replies: ['Eu estava com fome.', 'Eu estive com fome.', 'Eu estarei com fome.'],
              right: 0,
              why: 'A feeling in the background is the imperfeito: estava com fome. Estive would be a finished stay, and estarei is the future.',
            },
          ],
          record: 'Take one flat sentence from your plan and write two scene sentences around it.',
          after: 'Ótimo. See how two small details gave the bread a street?',
        },
      },
      { translate: { ask: 'Write in Portuguese: There were many people in the street.', accept: ['Havia muita gente na rua.', 'tinha muita gente na rua', 'havia muita gente na rua', 'muita gente estava na rua', 'a rua estava cheia de gente'], hint: 'Havia muita … na rua.' } },
      { translate: { ask: 'Write in Portuguese: She said she did not know.', accept: ['Ela disse que não sabia.', 'ela falou que não sabia', 'disse que não sabia', 'ela disse que nao sabia'], hint: 'Ela disse que …' } },
      {
        listen: {
          text: 'Fazia calor e havia muita gente na praia.',
          ask: 'What was the scene like?',
          replies: ['Cold and empty', 'Hot and crowded', 'Rainy and quiet'],
          right: 1,
          why: 'Fazia calor is it was hot, and havia muita gente is there were many people: hot and crowded.',
        },
      },
      {
        code: {
          title: 'Write your first draft',
          kind: 'write',
          prompt: 'Write the first draft of a true story in Portuguese: ten to eighteen sentences. Give a scene in the imperfeito, events in the perfeito and at least one linking word.',
          starter: 'Era uma tarde de domingo.',
          tests: [
            { name: 'Ten to eighteen sentences', sentences: [10, 18] },
            { name: 'Scene details in the imperfeito (era, estava, fazia, havia…)', count: '\\b(era|eram|estava|estavam|fazia|tinha|tinham|chovia|havia|vinha|ia|cheirava|morava)\\b', min: 3, flags: 'i' },
            { name: 'Events in the perfeito (perdi, liguei, chegou, abri…)', count: '\\b(\\w{3,}(ou|aram|ei|eu|iu|iram)|fui|foi|fiz|fez|tive|teve|disse|vi|viu|veio|vim|comi|abri|dormi|perdi|dei|deu|pude|estive|esteve)\\b', min: 4, flags: 'i' },
            { name: 'A linking word (primeiro, depois, então, de repente…)', uses: '\\b(de repente|depois|ent[aã]o|primeiro|por fim|enquanto|quando)\\b', flags: 'i' },
          ],
          hints: [
            'Write the scene first: where, when, weather, one smell or sound, how you felt.',
            'Then one sentence per event, in order, joined by primeiro, depois, de repente.',
            'Finish with how it ended, and one line about what you felt or learned.',
          ],
          solution: 'Era uma tarde de domingo e fazia muito calor. Eu estava na rua com pressa. Havia muita gente e cheirava a café. Primeiro eu perdi a chave. Procurei na bolsa, mas não achei. Fiquei com medo. Então liguei para a minha irmã. Ela disse que ia chegar em dez minutos. De repente, vi a minha irmã na esquina. Ela abriu a porta com a chave de reserva. Por fim, entrei em casa e comemos pão com café.',
          review: 'The professor looks for a clear scene in the imperfeito, events in the perfeito in order, linking words, a second voice with disse que, and eu forms spelled correctly.',
          after: 'Um rascunho de verdade! You will fix it next time. Do not fix it now.',
        },
      },
      { pause: 'Perguntas? Ask me about scene detail, havia, or how to link the events. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain in your own words how the draft is built: what goes in the imperfeito and what goes in the perfeito.',
          look: ['scene', 'event', 'perfeito', 'imperfeito', 'detail', 'order'],
          model: 'The scene is the imperfeito: the weather, the place, smells, feelings and who was there. The events are the perfeito, in order, joined by linking words like primeiro and de repente.',
        },
      },
      { say: 'Muito bem. You have a draft. Next time you check it, fix it and get a real person to read it.' },
    ],
    recap: [
      'Turn each plan line into one to three short sentences. Write straight through and do not stop to polish.',
      'The scene adds detail in the imperfeito: fazia calor, cheirava a café, havia muita gente, eu estava nervosa.',
      'The events go in order in the perfeito, joined by primeiro, então, de repente, por fim.',
      'Use disse que for one second voice. Use only words you are sure of. A simple sentence beats a clever wrong one.',
    ],
    words: [
      { term: 'o rascunho', means: 'the draft', say: 'oo hahs-KOON-yoo' },
      { term: 'havia', means: 'there was, there were', say: 'ah-VEE-uh' },
      { term: 'cheirava', means: 'it smelled', say: 'shay-RAH-vuh' },
      { term: 'o medo', means: 'the fear', say: 'oo MEH-doo' },
      { term: 'a gente', means: 'we (everyday); people', say: 'ah ZHAYN-chee' },
      { term: 'a esquina', means: 'the corner', say: 'ah ehs-KEE-nuh' },
      { term: 'a esperança', means: 'the hope', say: 'ah ehs-peh-RAN-suh' },
      { term: 'continuei', means: 'I kept going', say: 'kohn-chee-noo-AY' },
      { term: 'procurei', means: 'I looked for', say: 'proh-koo-RAY' },
      { term: 'nervoso, nervosa', means: 'nervous', say: 'ner-VOH-zoo, ner-VOH-zuh' },
    ],
    homework: {
      deed: 'Write the first draft of your story, 10 to 18 sentences, in Portuguese',
      how: '1. Open your plan table. 2. Write the draft straight through in 20 to 30 minutes, with no dictionary stops. 3. Give the scene two or three details in the imperfeito (weather, a smell or sound, how you felt). 4. Put the events in order in the perfeito, joined by linking words, and add one disse que line. 5. Put a question mark next to any word or verb you are unsure of. 6. Save the draft as a file or on paper. Do not fix it yet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'port201-15',
    title: 'Revise e melhore: check and improve it',
    minutes: 14,
    goals: [
      'Check your draft with the five-question checklist and by reading it aloud',
      'Ask a real person for corrections, in Portuguese, and take them well',
      'Make the second version shorter, clearer and more correct',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Your draft exists. Today you make it good. That means checking every verb, reading it aloud, and showing it to a real person.',
        board: {
          title: 'PORT 201 · Lesson 15: Revise e melhore',
          lines: [
            '1. The checklist, verb by verb',
            '2. Read it aloud, mark what stumbles',
            '3. Ask a person: Você pode corrigir?',
            '4. Write version two and keep both',
          ],
        },
      },
      { say: 'Work in two rounds. The first is for you, alone, with the checklist. The second is for a reader. Never hand over a draft you have not checked.' },
      { say: 'Revising is where most of the learning happens. You already know the checklist from Lesson 8. Today you use it on a story that is yours.' },
      {
        say: 'Go verb by verb with the five questions. Who did it? Scene or event? Irregular? Eu spelling? Time word? Put a mark by each fix.',
        board: {
          title: 'The checklist again',
          lines: [
            '1. Who did it? Does the ending match?',
            '2. Scene or event? Imperfeito or perfeito?',
            '3. Is it irregular: fui, fiz, tive, pus, trouxe?',
            '4. Eu spelling: paguei, fiquei, almocei',
            '5. Is there a time word or a linking word?',
          ],
        },
      },
      {
        say: 'When you read aloud, listen for three things. Does each sentence end where you take a breath? Does each verb sound right? Does the order make sense?',
        board: {
          title: 'Reading aloud: what to hear',
          lines: [
            'A sentence too long to say in one breath',
            'A verb that sounds wrong: fazi, falou',
            'A jump in the story with no linking word',
            'A word you cannot pronounce: change it',
          ],
        },
      },
      { say: 'Most fixes will be small: a wrong person, a perfeito where the scene needs imperfeito, a forgotten accent in saí. Fix them and move on.' },
      {
        solve: {
          title: 'Fix a verb in a draft',
          prompt: 'In a draft you find: “Ontem eu comeu pão.” Type the correct form of comer for eu in the perfeito.',
          answer: 'comi',
          accept: ['comi'],
          hints: [
            'Eu in the perfeito of an -er verb ends in -i.',
            'Comeu is for ele, ela or você.',
            'The word is comi.',
          ],
          solution: 'Comer: comi, comeu, comemos, comeram. Eu takes comi. Ontem eu comi pão.',
          after: 'Comi. Checklist question one, fixed.',
        },
      },
      { say: 'Now read the whole thing aloud, slowly. Where your tongue trips, the sentence may be too long or too hard. Shorten it, and mark it.' },
      {
        check: {
          ask: 'Which question asks a reader whether your sentence sounds natural?',
          replies: ['Isso soa natural?', 'Quanto custa?', 'Onde fica?'],
          right: 0,
          why: 'Isso soa natural? asks whether it sounds natural. Quanto custa asks the price, and onde fica asks where something is.',
        },
      },
      { say: 'Cut anything you cannot say with confidence. A short story told cleanly is better than a long one told in doubt. Two minutes is a limit, not a goal.' },
      { phrase: { text: 'Eu escrevi uma história em português.', say: 'EH-oo ehs-kreh-VEE OO-muh ees-TOH-ree-uh ayn por-too-GEHS', means: 'I wrote a story in Portuguese.' } },
      { say: 'Next a real reader. A teacher, a friend who speaks Portuguese, or a language-exchange partner. Ask in Portuguese. It is part of the practice.' },
      { phrase: { text: 'Você pode corrigir a minha história?', say: 'voh-SEH POH-jee koh-hee-ZHEER ah MEEN-yuh ees-TOH-ree-uh', means: 'Can you correct my story?' } },
      {
        say: 'Ask for what you want. Marque os erros, please, mark the mistakes. Or ask: Soa natural? Does it sound natural? Both are good questions.',
        board: {
          title: 'Asking for feedback',
          lines: [
            'Você pode corrigir a minha história?',
            'Pode marcar os erros?',
            'Isso soa natural?',
            'Obrigado pela ajuda! · Obrigada pela ajuda!',
          ],
        },
      },
      {
        check: {
          ask: 'A reader suggests changing one of your correct sentences to something you do not understand. What should you do?',
          replies: ['Change it without asking', 'Ask why, then decide', 'Ignore the reader'],
          right: 1,
          why: 'Ask why. Sometimes the change teaches you something, sometimes it is a matter of taste. Either way the choice is yours and you should understand it.',
        },
      },
      { say: 'And take it well. Everyone is corrected, even the people who speak Portuguese all their life. Say obrigado, fix what is right, and keep what is yours.' },
      { phrase: { text: 'Obrigada pela ajuda!', say: 'oh-bree-GAH-duh PEH-lah ah-ZHOO-duh', means: 'Thank you for the help!' } },
      { phrase: { text: 'Eu corrigi três erros.', say: 'EH-oo koh-hee-ZHEE TRAYS EH-hoos', means: 'I fixed three mistakes.' } },
      { speak: { text: 'Pode marcar os erros?', say: 'POH-jee mar-KAR oos EH-hoos', means: 'Can you mark the mistakes?' } },
      { speak: { text: 'Isso soa natural?', say: 'EE-soo SOH-uh nah-too-RAHW', means: 'Does that sound natural?' } },
      { speak: { text: 'Eu corrigi três erros.', say: 'EH-oo koh-hee-ZHEE TRAYS EH-hoos', means: 'I fixed three mistakes.' } },
      {
        lab: {
          title: 'Caetano reads a draft',
          at: 2,
          intro: 'Come over to the boteco table. Caetano is reading a friend’s draft aloud. Help him find what to fix.',
          steps: [
            { do: 'Hear the draft', see: 'Caetano reads: “Ontem eu fazi um bolo. Todo dia a minha avó cozinhou. De repente, a porta abriu, e eu estava feliz.” (Yesterday I made a cake. Every day my grandmother cooked. Suddenly the door opened and I was happy.)' },
            {
              do: 'Find the wrong form',
              ask: 'Which word is wrong in “Ontem eu fazi um bolo”?',
              replies: ['Ontem', 'fazi', 'bolo'],
              right: 1,
              why: 'Fazi is the regular ending on an irregular verb. The eu form is fiz: Ontem eu fiz um bolo.',
            },
            {
              do: 'Find the wrong past',
              ask: 'What is wrong in “Todo dia a minha avó cozinhou”?',
              replies: ['It should be a habit: cozinhava', 'It should be the future', 'Nothing is wrong'],
              right: 0,
              why: 'Todo dia is a habit, so the imperfeito: cozinhava. Cozinhou would mean she cooked once.',
            },
            { do: 'Check the last sentence', see: 'Caetano: “A porta abriu is an event, and estava feliz is how I felt. That sentence is right.”' },
            {
              do: 'Why is the last one right?',
              ask: 'Why is “a porta abriu, e eu estava feliz” correct?',
              replies: ['Both verbs are events', 'An event, then a feeling in the background', 'Both verbs are habits'],
              right: 1,
              why: 'Abriu is the event and estava feliz is the state behind it. That is the pair a story wants: perfeito moves, imperfeito paints.',
            },
          ],
          record: 'Find two mistakes in your own draft and write the fixed sentences in your notebook.',
          after: 'Ótimo. Caetano says you are a better editor than he is.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I wrote a story.', accept: ['Eu escrevi uma história.', 'escrevi uma história', 'eu escrevi uma historia', 'escrevi uma historia'], hint: 'Eu … uma história.' } },
      { translate: { ask: 'Write in Portuguese: I fixed three mistakes.', accept: ['Eu corrigi três erros.', 'corrigi três erros', 'eu corrigi tres erros', 'eu consertei três erros', 'consertei três erros'], hint: 'Eu … três erros.' } },
      {
        listen: {
          text: 'Ela corrigiu dois erros na minha história.',
          ask: 'How many mistakes did she fix?',
          replies: ['Two', 'Three', 'One'],
          right: 0,
          why: 'Dois erros is two mistakes, and corrigiu is she fixed. The story is mine, na minha história.',
        },
      },
      { pause: 'Perguntas? Ask me about the checklist, asking for feedback, or what to do with a correction. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'In your notebook, write the three most common mistakes you found in your own draft.',
          example: 'Fazi for fiz. Todo dia with a perfeito. I forgot the accent in saí.',
        },
      },
      { say: 'Muito bem. You have a version two, and you know your own usual mistakes. Next time: record it, show it, and say what it proves.' },
    ],
    recap: [
      'Revise verb by verb with the five questions, then read the whole story aloud and mark what stumbles.',
      'Cut anything you cannot say with confidence. Short and clean beats long and doubtful.',
      'Ask a real reader in Portuguese: Você pode corrigir a minha história? Isso soa natural?',
      'Thank them, ask why when you do not understand a change, and decide yourself what stays. Keep versions one and two.',
    ],
    words: [
      { term: 'revisar', means: 'to review, to revise', say: 'heh-vee-ZAR' },
      { term: 'corrigir', means: 'to correct', say: 'koh-hee-ZHEER' },
      { term: 'corrigi', means: 'I corrected', say: 'koh-hee-ZHEE' },
      { term: 'escrevi', means: 'I wrote', say: 'ehs-kreh-VEE' },
      { term: 'marcar', means: 'to mark', say: 'mar-KAR' },
      { term: 'a ajuda', means: 'the help', say: 'ah ah-ZHOO-duh' },
      { term: 'soar natural', means: 'to sound natural', say: 'soh-AR nah-too-RAHW' },
      { term: 'a versão', means: 'the version', say: 'ah ver-SOW (nasal)' },
      { term: 'o leitor', means: 'the reader', say: 'oo lay-TOR' },
      { term: 'a correção', means: 'the correction', say: 'ah koh-heh-SOW (nasal)' },
    ],
    homework: {
      deed: 'Revise your draft, get one real reader’s corrections, write version two',
      how: '1. Go through your draft verb by verb with the five checklist questions, and fix each mistake. 2. Read it aloud slowly, marking where you stumble, and shorten those lines. 3. Send it, or show it, to one real reader (a teacher, a friend who speaks Portuguese, or a language partner) with the question Você pode corrigir a minha história? 4. Write version two with the fixes you agree with, and write down why you did not take any you did not. 5. Keep both versions.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'port201-16',
    title: 'Grave e mostre: record it, show it, name it',
    minutes: 14,
    goals: [
      'Record a clean spoken version of your story and share it with someone',
      'Write one honest line about it for a résumé, a portfolio or a profile',
      'Say what the project proves in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Today you finish. You record the story, you show it to a person, and you decide what to say about it in the real world.',
        board: {
          title: 'PORT 201 · Lesson 16: Grave e mostre',
          lines: [
            'Record: a quiet room, slow, two or three takes',
            'Show: one real listener you choose',
            'Name it: one honest line for a résumé or profile',
            'Next: PORT 202, opinions, plans and feelings',
          ],
        },
      },
      { say: 'Start with the recording. You need only a phone and a quiet room. Open the voice memo app, lay the phone on a table, and read your version two.' },
      {
        say: 'A few tips. Speak slower than you think you need to. Lean on the stressed syllable. Take a breath at each full stop. And do two or three takes.',
        board: {
          title: 'Recording tips',
          lines: [
            'A quiet room, phone on a table',
            'Slower than feels natural',
            'Lean on the stressed syllable: fa-LEI',
            'Two or three takes. Keep the best.',
          ],
        },
      },
      { phrase: { text: 'Eu gravei a minha história em português.', say: 'EH-oo grah-VAY ah MEEN-yuh ees-TOH-ree-uh ayn por-too-GEHS', means: 'I recorded my story in Portuguese.' } },
      {
        say: 'Showing it takes three small steps. Send it, ask your two questions, and write down what you hear. Then say thanks.',
        board: {
          title: 'Showing it: three steps',
          lines: [
            '1. Send the recording and the text',
            '2. Ask: Deu para entender?',
            '3. Write down what they say',
            'Thank them: Obrigado por ouvir a minha história.',
          ],
        },
      },
      { say: 'Do not aim for perfect. You are not an actor. Aim for clear: a listener who knows Portuguese should follow the events. A small slip is fine.' },
      { say: 'Next, show it. Send the recording and the text to the listener you picked in Lesson 13. Share only with people you choose, and no personal details.' },
      { phrase: { text: 'Obrigado por ouvir a minha história.', say: 'oh-bree-GAH-doo por oh-VEER ah MEEN-yuh ees-TOH-ree-uh', means: 'Thank you for listening to my story.' } },
      { say: 'Ask two things: Deu para entender? Could you follow it? And: Qual parte ficou mais clara? Which part was clearest? Write down the answers.' },
      {
        say: 'Now name it. If it helps, put one honest line on a résumé, a profile or a portfolio. Say what you did, and claim no level you have not shown.',
        board: {
          title: 'One honest line',
          lines: [
            'Idiomas: Português — em desenvolvimento',
            'Gravei uma história de dois minutos em português.',
            'Escrevi, corrigi e pratiquei o texto.',
            'Levels A1 to C2: rate yourself honestly',
          ],
        },
      },
      { phrase: { text: 'Estou aprendendo português.', say: 'ehs-TOH ah-prayn-DAYN-doo por-too-GEHS', means: 'I am learning Portuguese.' } },
      { say: 'Levels run from A1, a beginner, to C2, near-native. If an employer needs proof, there is an official exam for non-native speakers, called Celpe-Bras.' },
      {
        check: {
          ask: 'You can tell a simple story in the past but you have no exam. What should your résumé line say?',
          replies: ['Português: fluente', 'Português: em desenvolvimento, conto histórias no passado', 'Português: nativo'],
          right: 1,
          why: 'Say what is true and show what you did. Fluente and nativo claim a level you have not proved, and an interviewer will test it.',
        },
      },
      { say: 'In an interview someone may ask: Você fala outra língua? You can answer in Portuguese with two honest sentences. Then the story is your proof.' },
      { phrase: { text: 'Já consigo contar uma história no passado.', say: 'ZHAH kohn-SEE-goo kohn-TAR OO-muh ees-TOH-ree-uh noo pah-SAH-doo', means: 'I can already tell a story in the past.' } },
      { speak: { text: 'Estou aprendendo português.', say: 'ehs-TOH ah-prayn-DAYN-doo por-too-GEHS', means: 'I am learning Portuguese.' } },
      { speak: { text: 'Gravei uma história de dois minutos.', say: 'grah-VAY OO-muh ees-TOH-ree-uh jee DOYS mee-NOO-toos', means: 'I recorded a two-minute story.' } },
      { speak: { text: 'Já consigo contar uma história no passado.', say: 'ZHAH kohn-SEE-goo kohn-TAR OO-muh ees-TOH-ree-uh noo pah-SAH-doo', means: 'I can already tell a story in the past.' } },
      {
        check: {
          ask: 'Which sentence thanks someone for listening to your story?',
          replies: ['Desculpe pelo atraso.', 'Boa viagem!', 'Obrigado por ouvir a minha história.'],
          right: 2,
          why: 'Obrigado por ouvir a minha história is thank you for listening to my story. The other two apologize for being late and wish a good trip.',
        },
      },
      { say: 'What next? PORT 202 gives you opinions, plans and feelings: eu acho que, vou, tomara que. Your story will have a future to point to.' },
      {
        lab: {
          title: 'Caetano is your first listener',
          at: 2,
          intro: 'Come over to the boteco table. Caetano is your first listener. He heard your story, and he tells you what he heard.',
          steps: [
            { do: 'Hear his reaction', see: 'Caetano: “Entendi tudo! Era uma tarde de domingo, você perdeu a chave e a sua irmã chegou.” (I got all of it! It was a Sunday afternoon, you lost the key and your sister came.)' },
            {
              do: 'What did he follow?',
              ask: 'What does Caetano’s reaction tell you?',
              replies: ['He did not understand', 'He followed the whole story', 'He only liked the ending'],
              right: 1,
              why: 'Entendi tudo is I got all of it. That is the goal: a listener who can follow the events from start to end.',
            },
            { do: 'Hear his tip', see: 'Caetano: “Só uma dica: no começo, fale um pouco mais devagar. Aí fica perfeito.” (Just one tip: at the start, speak a little slower. Then it is perfect.)' },
            {
              do: 'What should you do with the tip?',
              ask: 'What is the best use of Caetano’s tip?',
              replies: ['Ignore it', 'Record the start again, slower', 'Rewrite the whole story'],
              right: 1,
              why: 'A small tip is a small fix: record the first lines again, slower. The story itself works, so there is no need to rewrite it.',
            },
            {
              do: 'Say thanks',
              ask: 'How do you thank him?',
              replies: ['Obrigado pela dica!', 'Obrigado pelo erro!', 'Obrigado pela viagem!'],
              right: 0,
              why: 'Obrigado pela dica is thank you for the tip. Erro is a mistake and viagem is a trip, and neither fits.',
            },
          ],
          record: 'Write two lines: what your listener understood, and one thing you will do to improve the next recording.',
          after: 'Ótimo. A first listener is the best gift a story can get.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I recorded my story.', accept: ['Eu gravei a minha história.', 'gravei a minha história', 'eu gravei a minha historia', 'gravei a minha historia', 'eu gravei a minha história em português', 'gravei a minha história em português'], hint: 'Eu … a minha história.' } },
      { translate: { ask: 'Write in Portuguese: I am learning Portuguese.', accept: ['Eu estou aprendendo português.', 'estou aprendendo português', 'estou aprendendo portugues', 'eu estou aprendendo portugues', 'estou estudando português', 'eu estou estudando português'], hint: 'Eu estou … português.' } },
      {
        listen: {
          text: 'Eu gravei a minha história e mostrei para a minha professora.',
          ask: 'Who did she show the story to?',
          replies: ['Her sister', 'Her teacher', 'Her boss'],
          right: 1,
          why: 'Mostrei para a minha professora is I showed it to my teacher. Gravei is I recorded.',
        },
      },
      {
        code: {
          title: 'Write your one honest line',
          kind: 'write',
          prompt: 'Write two to four sentences in Portuguese about your project, for a portfolio or an interview. Say what you did in the perfeito and say honestly where your Portuguese is.',
          starter: 'Gravei uma história.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Says what you did in the perfeito (gravei, escrevi, corrigi…)', uses: '\\b(gravei|escrevi|corrigi|pratiquei|mostrei|aprendi|revisei)\\b', flags: 'i' },
            { name: 'Mentions Portuguese', uses: 'portugu', flags: 'i' },
          ],
          hints: [
            'Start with what you did: Gravei uma história de dois minutos em português.',
            'Add what you did to make it good: Escrevi, corrigi e pratiquei o texto.',
            'Finish with where you are: Estou aprendendo e já consigo contar uma história no passado.',
          ],
          solution: 'Gravei uma história de dois minutos em português. Escrevi o texto, corrigi os erros e pratiquei em voz alta. Estou aprendendo e já consigo contar uma história no passado.',
          review: 'The professor looks for honest claims, the perfeito for what was done, and short clear sentences with correct eu forms.',
          after: 'Uma linha honesta. That is what an employer remembers.',
        },
      },
      { pause: 'Perguntas? Ask me about recording, sharing, the résumé line, or what to study next. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain in your own words what your project proves, and how you would say it in an interview.',
          look: ['story', 'past', 'perfeito', 'imperfeito', 'wrote', 'recorded', 'honest'],
          model: 'It proves I can tell a story in Portuguese with both pasts, scene and events. I wrote it, corrected it, recorded it and shared it. I would say honestly that I am learning, and that I can already tell a story in the past.',
        },
      },
      { say: 'Parabéns! You finished PORT 201. You can tell what happened and how things were, and you have a story to prove it. Next: opinions, plans and feelings.' },
    ],
    recap: [
      'Record in a quiet room, slower than feels natural, two or three takes. Aim for clear, not perfect.',
      'Show it to one real listener you choose. Ask: Deu para entender? Qual parte ficou mais clara?',
      'Name it honestly: Português — em desenvolvimento. Say what you did, and do not claim a level you have not shown.',
      'Your proof is the story: Gravei uma história, escrevi, corrigi, pratiquei. Next is PORT 202.',
    ],
    words: [
      { term: 'gravar', means: 'to record', say: 'grah-VAR' },
      { term: 'gravei', means: 'I recorded', say: 'grah-VAY' },
      { term: 'mostrar', means: 'to show', say: 'mohs-TRAR' },
      { term: 'mostrei', means: 'I showed', say: 'mohs-TRAY' },
      { term: 'ouvir', means: 'to listen, to hear', say: 'oh-VEER' },
      { term: 'a dica', means: 'the tip', say: 'ah JEE-kuh' },
      { term: 'devagar', means: 'slowly', say: 'deh-vah-GAR' },
      { term: 'entendi', means: 'I understood', say: 'ayn-tayn-JEE' },
      { term: 'o idioma', means: 'the language', say: 'oo ee-jee-OH-muh' },
      { term: 'em desenvolvimento', means: 'in development, in progress', say: 'ayn deh-zen-vohl-vee-MEN-too' },
    ],
    homework: {
      deed: 'Record your story, share it with one listener and write your résumé line',
      how: '1. Read version two aloud into your phone’s voice memo app, in a quiet room, slowly. Make two or three takes and keep the best. Say no address, phone number or other private details in it. 2. Send the recording and the text to the one listener you chose, and ask Deu para entender? Qual parte ficou mais clara? 3. Write their answers down and, if the first lines need it, record them again. 4. Write one honest line about the project for a résumé, a profile or a portfolio, in Portuguese or English. 5. Save the text, the recording and the line in one folder. They are yours to keep.',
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
  {
    ask: 'Ontem a minha família ___ cedo para a festa. Which form of chegar fits?',
    replies: ['chegaram', 'chegou', 'chegamos', 'chegavam'],
    right: 1,
    why: 'A família is a singular group word, so it takes the singular verb: chegou. Chegaram would suit os meus pais, and chegamos goes with nós.',
  },
  {
    ask: 'Ontem eu e o Pedro ___ ao mercado. Which form of ir fits?',
    replies: ['fui', 'foi', 'fomos', 'foram'],
    right: 2,
    why: 'Eu e o Pedro is eu plus someone, so nós: fomos. Fui is only eu, foi is one person, and foram is for people you are not part of.',
  },
  {
    ask: 'Ele ___ o livro na mesa e saiu. Which form of pôr fits?',
    replies: ['pôs', 'pus', 'pôr', 'punha'],
    right: 0,
    why: 'Ele is one person, so the ele form of the perfeito: pôs, with the accent. Pus is eu, pôr is the infinitive and punha is the imperfeito.',
  },
  {
    ask: 'Eu ___ da notícia ontem à noite, por uma mensagem. Which verb says you found out?',
    replies: ['sabia', 'sei', 'saber', 'soube'],
    right: 3,
    why: 'Finding out at a moment is soube, an event. Sabia would say you already knew, sei is the present, and saber is the infinitive.',
  },
  {
    ask: 'Which sentence says “He refused to go”?',
    replies: ['Ele não queria ir.', 'Ele não quis ir.', 'Ele não podia ir.', 'Ele não sabia ir.'],
    right: 1,
    why: 'Não quis is the perfeito: a decision, a refusal. Não queria is only a state of mind, não podia says he was not able, and não sabia says he did not know.',
  },
  {
    ask: 'Which sentence has no mistake?',
    replies: ['Ontem eu fiz o jantar e paguei a conta.', 'Ontem eu fazi o jantar.', 'Ontem eu pagei a conta.', 'Ontem eu falou com ela.'],
    right: 0,
    why: 'Fiz is the irregular eu form of fazer, and paguei needs the u. Fazi is a regular ending on an irregular verb, pagei lacks the u, and falou is not eu.',
  },
  {
    ask: 'In a job interview you describe your daily duties at your old job. Which sentence fits, with todo dia?',
    replies: ['Eu atendi os clientes.', 'Eu atenderei os clientes.', 'Eu atendo os clientes.', 'Eu atendia os clientes todo dia.'],
    right: 3,
    why: 'Duties repeated every day in the past are the imperfeito: atendia. Atendi would be a single event, atenderei the future, and atendo the present.',
  },
  {
    ask: 'In an incident report, which sentence is the event, not the scene?',
    replies: ['Os clientes estavam esperando.', 'Fazia muito calor na loja.', 'A internet caiu às duas.', 'A fila estava longa.'],
    right: 2,
    why: 'Caiu is the perfeito: something that happened and moved the report on. The other three describe the background in the imperfeito.',
  },
  {
    ask: 'You have finished a draft of your project story. What is the best next step before recording?',
    replies: ['Read it aloud and check each verb with the checklist', 'Record it at once, since mistakes do not matter', 'Add five more events so it is long', 'Remove all the linking words'],
    right: 0,
    why: 'Reading aloud and checking every verb finds the usual mistakes before they are recorded. Adding events or removing links does not make it better.',
  },
  {
    ask: 'Last week Ana said, “O prazo é sexta.” Today the deadline has passed. In the minutes you write: Ana disse que o prazo ___ sexta.',
    replies: ['é', 'será', 'foi', 'era'],
    right: 3,
    why: 'After disse que, a present in her words steps back to the imperfeito: era. Keeping é would sound like the deadline is still ahead of you.',
  },
];
