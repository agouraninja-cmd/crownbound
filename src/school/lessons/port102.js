// PORT 102 — Everyday Life. Professor Thaís Vasconcelos, the Veranda Room, the
// Portuguese House (Manytongues, the Language Campus). The room speaks pt-BR.
// The second Portuguese class, in the Portuguese of Brazil: the family, with
// ter, o and a, um and uma, meu and minha; ordering at a lanchonete with eu
// queria; the time and the days of the week; and the present tense of regular
// -ar, -er and -ir verbs for a daily routine. The stations: the demonstration
// table (0), the juice bar with Jussara (1), the ticket window with Seu
// Raimundo (2).
//
// Pronunciation lines ("say") follow PORT 101's conventions: the stressed
// syllable in capitals; an unstressed final o is "oo", final e "ee", final a
// "uh"; d before an ee sound is "j", t is "ch"; "(nasal)" marks a nasal vowel;
// an r that starts a word, or rr, is written "h"; an l that ends a syllable is
// a w sound (almoço = ow-MOH-soo). The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'port102-1',
    title: 'Minha família: ter, o and a, meu and minha',
    minutes: 13,
    goals: [
      'Use o, a, um and uma with masculine and feminine nouns',
      'Say what you have with the verb ter',
      'Talk about your family with meu and minha',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Welcome back. Today you talk about the people who matter most to you: your family.',
        board: {
          title: 'PORT 102 · Lesson 1: Minha família',
          lines: [
            'Every noun is masculine or feminine: o and a',
            'Ter: eu tenho, você tem…',
            'The family: pai, mãe, irmão, irmã…',
            'Meu and minha: my',
          ],
        },
      },
      { say: 'In Portuguese every noun is masculine or feminine, even a table. You do not need a reason. You learn the noun with its little word.' },
      {
        say: 'The little words are o and a for the, um and uma for a. Most nouns ending in o are masculine and most ending in a are feminine, but not all.',
        board: {
          title: 'O, a, um, uma',
          lines: [
            'o pai — the father · um pai — a father',
            'a mãe — the mother · uma mãe — a mother',
            'o dia (masculine!) · a noite, a tarde (feminine)',
            'plural: os pais · as mães · uns · umas',
          ],
        },
      },
      { say: 'Remember bom dia, boa tarde and boa noite? Dia is masculine, so bom. Tarde and noite are feminine, so boa. Now you know why.' },
      {
        say: 'Here is the family. Learn each pair with its o or a. Irmão and irmã, avô and avó, differ only by their last sound.',
        board: {
          title: 'A família',
          lines: [
            'o pai / a mãe · os pais = parents',
            'o irmão / a irmã · os irmãos = brothers, or siblings',
            'o filho / a filha · o avô / a avó',
            'o tio / a tia · o primo / a prima',
            'os avós = grandparents',
          ],
        },
      },
      { phrase: { text: 'o pai, a mãe', say: 'oo PIE, ah MY (nasal)', means: 'the father, the mother' } },
      { say: 'Watch the accents. Avô, with a hat, is the grandfather, and avó, with an acute accent, is the grandmother. Only the accent tells them apart.' },
      { phrase: { text: 'o irmão, a irmã', say: 'oo eer-MOW, ah eer-MUH (nasal)', means: 'the brother, the sister' } },
      { say: 'The plural of a mixed group is masculine. Os irmãos can mean brothers, or brothers and sisters. Two sisters are as irmãs.' },
      {
        check: {
          ask: 'Which one means “a grandmother”?',
          replies: ['um avô', 'uma avó', 'uma tio'],
          right: 1,
          why: 'Avó is a grandmother, a feminine word, so it takes uma. Avô is a grandfather, and tio is masculine, so uma tio is wrong.',
        },
      },
      {
        say: 'Now to say what you have. Ter means to have, and it is irregular. Tenho is I have, and tem is you have, he has or she has.',
        board: {
          title: 'Ter = to have',
          lines: [
            'eu tenho — I have',
            'você tem · ele tem · ela tem',
            'nós temos — we have',
            'vocês têm · eles têm — the accent marks the plural',
            'tenho = TEN-yoo · tem = TAYN (nasal) · temos = TAY-moos',
          ],
        },
      },
      { phrase: { text: 'Eu tenho uma irmã.', say: 'EH-oo TEN-yoo OO-muh eer-MUH (nasal)', means: 'I have a sister.' } },
      { phrase: { text: 'Você tem irmãos?', say: 'voh-SEH TAYN eer-MOWS', means: 'Do you have brothers or sisters?' } },
      { say: 'There is no special word for a question. The words stay the same and your voice rises at the end. To say no, put não in front of the verb.' },
      { phrase: { text: 'Eu não tenho irmãos.', say: 'EH-oo NOW TEN-yoo eer-MOWS', means: 'I don’t have siblings.' } },
      { speak: { text: 'Eu tenho uma irmã.', say: 'EH-oo TEN-yoo OO-muh eer-MUH (nasal)', means: 'I have a sister.' } },
      {
        say: 'Last, my. Meu goes with masculine words and minha with feminine ones. It agrees with the thing owned, not you: a man says minha irmã.',
        board: {
          title: 'Meu, minha, seu, sua',
          lines: [
            'meu pai · minha mãe — my father · my mother',
            'meus irmãos · minhas irmãs — plural',
            'seu pai · sua mãe — your (you, with você)',
            'The word follows the thing owned, not the owner.',
            'meu = MEH-oo · minha = MEEN-yuh',
          ],
        },
      },
      { speak: { text: 'Meu pai e minha mãe.', say: 'MEH-oo PIE ee MEEN-yuh MY (nasal)', means: 'My father and my mother.' } },
      { speak: { text: 'Você tem irmãos?', say: 'voh-SEH TAYN eer-MOWS', means: 'Do you have brothers or sisters?' } },
      { say: 'Brazilians may add the article: o meu pai, a minha mãe. Both ways are right. Seu and sua mean your, and they go with você.' },
      {
        check: {
          ask: 'Complete: “___ irmã se chama Ana.” (my sister)',
          replies: ['Meu', 'Minha', 'Meus'],
          right: 1,
          why: 'Irmã is feminine and singular, so my is minha. It agrees with the sister, not with who is speaking.',
        },
      },
      {
        check: {
          ask: 'Complete: “Minha avó ___ três filhos.”',
          replies: ['tem', 'tenho', 'têm'],
          right: 0,
          why: 'One person, she, takes tem. Tenho goes with eu and têm, with the accent, goes with plural people.',
        },
      },
      {
        lab: {
          title: 'Jussara’s family photos',
          at: 1,
          intro: 'Come over to the juice bar. Jussara has her family photos tucked beside the blender, and she wants to show them to you.',
          steps: [
            { do: 'Look at the first photo', see: 'Jussara points at an older couple: “Meu pai e minha mãe.” My father and my mother. They are standing in front of a mango tree.' },
            {
              do: 'Ask about siblings',
              ask: 'How do you ask: do you have siblings?',
              replies: ['Você tem irmãos?', 'Você tenho irmãos?', 'Eu tem irmãos?'],
              right: 0,
              why: 'With você the verb is tem. Tenho goes with eu. And the question is just the words with a rising voice.',
            },
            {
              do: 'Listen to her answer',
              ask: 'She says “Tenho dois irmãos e uma irmã.” How many siblings does she have in all?',
              replies: ['Two', 'Three', 'Four'],
              right: 1,
              why: 'Dois irmãos are two brothers and uma irmã is one sister: three in all.',
            },
            {
              do: 'Tell her about your family',
              ask: 'You have a sister but no brother. What do you say?',
              replies: ['Tenho uma irmã e não tenho irmão.', 'Tenho um irmã e não tem irmãos.', 'Eu temos uma irmã.'],
              right: 0,
              why: 'Tenho goes with eu, uma goes with the feminine irmã, and não goes before the verb. For none, use the singular irmão.',
            },
            { do: 'Give the photo back', see: 'You say “Que família bonita!” She beams: “Obrigada!” What a lovely family! You have just made a friend.' },
          ],
          record: 'In your own words: how do you say who is in your family, using ter and meu or minha?',
          after: 'That is a real conversation about family. In Brazil, that is how friendships begin.',
        },
      },
      {
        listen: {
          text: 'Eu tenho três filhos.',
          ask: 'What did she say?',
          replies: ['I have three children.', 'I have three brothers.', 'I have three aunts.'],
          right: 0,
          why: 'Tenho is I have, três is three and filhos are children (or sons). Irmãos are brothers and tias are aunts.',
        },
      },
      { translate: { ask: 'Write in Portuguese: my mother', accept: ['minha mãe', 'a minha mãe'], hint: 'Feminine: minha …' } },
      { translate: { ask: 'Write in Portuguese: I have two brothers.', accept: ['Eu tenho dois irmãos.', 'eu tenho dois irmãos', 'tenho dois irmãos'], hint: 'Tenho dois …' } },
      {
        note: {
          prompt: 'Write three sentences about your own family in Portuguese, using tenho and meu or minha.',
          example: 'Tenho uma irmã. Meu pai se chama Tom. Minha mãe é professora.',
        },
      },
      { pause: 'Perguntas? Ask me about gender, ter or any family word. Hold V to talk, or type it.' },
      { say: 'Gender feels strange at first. Learn every new noun with its o or a, and your ear will learn the pattern by itself.' },
    ],
    recap: [
      'Every noun is masculine or feminine: o and um for masculine, a and uma for feminine. Learn each noun with its word.',
      'Ter is to have: eu tenho, você tem, nós temos, vocês têm. For no, put não before the verb.',
      'The family comes in pairs: pai and mãe, irmão and irmã, filho and filha, avô and avó, tio and tia.',
      'Meu goes with masculine words and minha with feminine ones, and each agrees with the thing owned.',
    ],
    words: [
      { term: 'o pai', means: 'the father', say: 'oo PIE' },
      { term: 'a mãe', means: 'the mother', say: 'ah MY (nasal)' },
      { term: 'o irmão', means: 'the brother', say: 'oo eer-MOW' },
      { term: 'a irmã', means: 'the sister', say: 'ah eer-MUH' },
      { term: 'o filho / a filha', means: 'the son / the daughter', say: 'oo FEE-lyoo / ah FEE-lyuh' },
      { term: 'o avô / a avó', means: 'the grandfather / the grandmother', say: 'oo ah-VOH / ah ah-VAW' },
      { term: 'o tio / a tia', means: 'the uncle / the aunt', say: 'oo CHEE-oo / ah CHEE-uh' },
      { term: 'o primo / a prima', means: 'the cousin (m / f)', say: 'oo PREE-moo / ah PREE-muh' },
      { term: 'eu tenho', means: 'I have', say: 'EH-oo TEN-yoo' },
      { term: 'você tem', means: 'you have', say: 'voh-SEH TAYN' },
      { term: 'meu', means: 'my (masculine)', say: 'MEH-oo' },
      { term: 'minha', means: 'my (feminine)', say: 'MEEN-yuh' },
      { term: 'seu / sua', means: 'your (with você)', say: 'SEH-oo / SOO-uh' },
      { term: 'a família', means: 'the family', say: 'ah fah-MEE-lyuh' },
    ],
    homework: {
      deed: 'Draw your family tree and name eight people in Portuguese',
      how: 'Draw your family tree on paper and label at least eight people in Portuguese: minha mãe, meu pai, minha avó, meus primos. Then write five sentences with tenho and tem, such as Tenho dois primos. Say them aloud and read them to someone, or record them as a voice note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'port102-2',
    title: 'Na lanchonete: eu queria um suco, por favor',
    minutes: 13,
    goals: [
      'Read a short lanchonete menu: suco, café, pão de queijo, coxinha',
      'Order politely with eu queria and por favor',
      'Ask for the check and answer the server’s questions',
    ],
    steps: [
      {
        say: 'Oi! Today we go to a lanchonete, the snack bar found on almost every corner in Brazil. By the end you will order a whole lunch.',
        board: {
          title: 'PORT 102 · Lesson 2: Na lanchonete',
          lines: [
            'Reading the cardápio (the menu)',
            'Eu queria… por favor',
            'Um or uma · com or sem',
            'A conta, por favor',
          ],
        },
      },
      { say: 'A lanchonete serves juice, coffee and savory snacks. Some give you a card, a comanda, and you pay the cashier on your way out.' },
      {
        say: 'First the cardápio. Juices come with suco de and the fruit. Many snacks are things Brazilians eat every day, so learn the names.',
        board: {
          title: 'O cardápio',
          lines: [
            'suco de laranja / maracujá / abacaxi / manga',
            'água (com gás · sem gás) · café · cafezinho',
            'pão de queijo — small baked cheese rolls',
            'coxinha — a fried croquette of shredded chicken',
            'pastel — a crisp fried pastry with a filling',
          ],
        },
      },
      { say: 'Cafezinho is a small, strong, sweet black coffee, served everywhere. Café com leite is coffee with milk, usually a breakfast drink.' },
      { phrase: { text: 'suco de maracujá', say: 'SOO-koo jee mah-rah-koo-ZHAH', means: 'passion fruit juice' } },
      { phrase: { text: 'pão de queijo', say: 'POW jee KAY-zhoo', means: 'cheese bread' } },
      {
        say: 'To order, use eu queria. It means I would like, and it is soft and polite. Add por favor at the end and you are done.',
        board: {
          title: 'Ordering',
          lines: [
            'Eu queria um suco de laranja, por favor.',
            'Eu queria uma água sem gás, por favor.',
            'Vou querer um café. — I’ll have a coffee.',
            'Me vê uma coxinha. — casual, among friends',
            'Quero… is fine, but queria sounds softer',
          ],
        },
      },
      { say: 'Queria is a past form of querer used for politeness, like “I was hoping for.” You will meet that past tense in PORT 201. For now, use it as a chunk.' },
      { phrase: { text: 'Eu queria um suco de laranja, por favor.', say: 'EH-oo keh-REE-uh oong SOO-koo jee lah-RAN-zhuh, poor fah-VOR', means: 'I would like an orange juice, please.' } },
      { speak: { text: 'Eu queria um café, por favor.', say: 'EH-oo keh-REE-uh oong kah-FEH, poor fah-VOR', means: 'I would like a coffee, please.' } },
      { speak: { text: 'Vou querer um suco de manga.', say: 'VOH keh-REHR oong SOO-koo jee MAN-guh', means: 'I’ll have a mango juice.' } },
      {
        check: {
          ask: 'Which order is the most polite?',
          replies: ['Quero um café.', 'Me dá um café.', 'Eu queria um café, por favor.'],
          right: 2,
          why: 'Eu queria … por favor is the soft, polite way to ask. Quero and me dá are shorter, bolder ways that sound blunt to a stranger.',
        },
      },
      {
        say: 'Remember um and uma from last time. Água is feminine, so uma água. Dois becomes duas for feminine words. And com and sem mean with and without.',
        board: {
          title: 'Um, uma, com, sem',
          lines: [
            'um suco, um café · uma água, uma coxinha',
            'dois sucos · duas águas',
            'com gelo / sem gelo — with / without ice',
            'com açúcar / sem açúcar — with / without sugar',
            'com = KOH · sem = SAYN (both nasal)',
          ],
        },
      },
      {
        check: {
          ask: 'You want a sparkling water. Which is correct? “Eu queria ___ água com gás.”',
          replies: ['um', 'uma', 'uns'],
          right: 1,
          why: 'Água is a feminine word, so it takes uma: uma água. Um is for masculine words and uns is plural.',
        },
      },
      {
        say: 'The server asks questions too. Pois não? is a polite how can I help you? Mais alguma coisa? asks if you want anything else.',
        board: {
          title: 'What you will hear',
          lines: [
            'Pois não? — Yes, how can I help you?',
            'Mais alguma coisa? — Anything else?',
            'Só isso, obrigado. — That’s all, thanks.',
            'Aqui ou para levar? — Here or to go?',
            'A conta, por favor. — The check, please.',
          ],
        },
      },
      { say: 'Each region adds its own foods: açaí from the Amazon, tapioca in the Northeast. If you are unsure, ask O que você recomenda? What do you recommend?' },
      { say: 'You already know the numbers from PORT 101, so the check is easy to follow. Quanto é? asks how much, and the answer is a number plus reais.' },
      { speak: { text: 'A conta, por favor.', say: 'ah KOHN-tuh, poor fah-VOR', means: 'The check, please.' } },
      { phrase: { text: 'Só isso, obrigado.', say: 'SOH EE-soo, oh-bree-GAH-doo', means: 'That’s all, thanks.' } },
      { say: 'Brazilians are friendly in a lanchonete. They chat with the server and ask about your day. A smile and a bom dia will make it a better snack.' },
      {
        lab: {
          title: 'Ordering at the juice bar',
          at: 1,
          intro: 'Come over to the juice bar. Jussara has her mangoes out. It is lunchtime, and this time you will order for yourself.',
          steps: [
            { do: 'Greet Jussara', see: 'You say “Boa tarde!” She answers “Oi, tudo bem? Vai querer suco de quê?” What juice will you have?' },
            {
              do: 'Choose a juice',
              ask: 'You want passion fruit juice. What do you say?',
              replies: ['Eu queria um suco de maracujá, por favor.', 'Eu queria uma suco de maracujá, por favor.', 'Queria um maracujá suco.'],
              right: 0,
              why: 'Suco is masculine, so um suco. And the pattern is suco de + the fruit. Uma suco is the wrong gender.',
            },
            {
              do: 'Add a snack',
              ask: 'Add a cheese bread. How do you say it?',
              replies: ['E um pão de queijo, por favor.', 'E uma pão de queijo, por favor.'],
              right: 0,
              why: 'Pão is masculine, so um pão de queijo. E means and.',
            },
            { do: 'Answer her question', see: 'She asks “Mais alguma coisa?” You say “Só isso, obrigado.” (or obrigada.) She nods and starts the blender.' },
            { do: 'Ask for the check', see: 'You say “A conta, por favor.” Jussara says “São quinze reais.” Fifteen reais. You pay and smile: “Obrigado!”' },
          ],
          record: 'Write your own order for a snack bar: a drink and a snack, in Portuguese, with um or uma and por favor.',
          after: 'That is a whole order, start to finish. The best Portuguese lessons begin with a juice.',
        },
      },
      {
        solve: {
          title: 'The bill',
          prompt: 'At the lanchonete, a mango juice costs `nove` reais, a cheese bread costs `seis` reais and a coxinha costs `oito` reais. How many reais is the whole order? Type the number.',
          answer: 23,
          unit: 'reais',
          accept: ['vinte e três', 'vinte e tres'],
          hints: ['Turn each word into digits: nove is 9 and seis is 6.', 'Oito is 8. Now add 9 + 6 + 8.'],
          solution: 'nove = 9, seis = 6, oito = 8. 9 + 6 + 8 = 23: vinte e três reais.',
          after: 'Vinte e três. You can read the bill and order lunch.',
        },
      },
      {
        listen: {
          text: 'Mais alguma coisa?',
          ask: 'What did the server ask?',
          replies: ['Anything else?', 'How much is it?', 'Here or to go?'],
          right: 0,
          why: 'Mais alguma coisa? asks whether you want anything more. How much is quanto é? and here or to go is aqui ou para levar?',
        },
      },
      { translate: { ask: 'Write in Portuguese: I would like a coffee, please.', accept: ['Eu queria um café, por favor.', 'eu queria um café, por favor', 'queria um café, por favor', 'eu queria um café por favor', 'por favor, eu queria um café'], hint: 'Eu queria … por favor.' } },
      { translate: { ask: 'Write in Portuguese: orange juice', accept: ['suco de laranja', 'um suco de laranja', 'o suco de laranja'], hint: 'suco de …' } },
      { translate: { ask: 'Write in Portuguese: a water without gas', accept: ['uma água sem gás', 'água sem gás'], hint: 'Água is feminine: uma …' } },
      {
        note: {
          prompt: 'Write your own order for a lanchonete in Portuguese: a drink and a snack, with um or uma, and por favor.',
          example: 'Eu queria um suco de manga e uma coxinha, por favor.',
        },
      },
      { pause: 'Perguntas? Ask me about food words, queria or anything on a Brazilian menu. Hold V to talk, or type it.' },
      { say: 'Next time you are at a Brazilian restaurant, or a cafe that has one dish with a Portuguese name, say it in Portuguese. People love it.' },
    ],
    recap: [
      'A lanchonete is a snack bar. Read the cardápio: suco de laranja, café, pão de queijo, coxinha, pastel.',
      'Order with Eu queria + um or uma + the item + por favor. Vou querer is I’ll have; me vê is casual.',
      'Água is feminine: uma água. Com and sem say with and without: sem gelo, com açúcar.',
      'Answer Mais alguma coisa? with Só isso, obrigado, and ask for the check with A conta, por favor.',
    ],
    words: [
      { term: 'o suco', means: 'the juice', say: 'oo SOO-koo' },
      { term: 'a laranja', means: 'the orange', say: 'ah lah-RAN-zhuh' },
      { term: 'o maracujá', means: 'passion fruit', say: 'oo mah-rah-koo-ZHAH' },
      { term: 'o café', means: 'the coffee', say: 'oo kah-FEH' },
      { term: 'o pão de queijo', means: 'cheese bread', say: 'oo POW jee KAY-zhoo' },
      { term: 'a coxinha', means: 'chicken croquette', say: 'ah koh-SHEEN-yuh' },
      { term: 'a água', means: 'the water', say: 'ah AH-gwuh' },
      { term: 'eu queria', means: 'I would like', say: 'EH-oo keh-REE-uh' },
      { term: 'vou querer', means: 'I’ll have', say: 'VOH keh-REHR' },
      { term: 'com / sem', means: 'with / without', say: 'KOH / SAYN' },
      { term: 'o cardápio', means: 'the menu', say: 'oo kar-DAH-pyoo' },
      { term: 'a conta', means: 'the check', say: 'ah KOHN-tuh' },
      { term: 'mais alguma coisa?', means: 'anything else?', say: 'MYZ ow-GOO-muh KOY-zuh' },
      { term: 'só isso', means: 'that’s all', say: 'SOH EE-soo' },
    ],
    homework: {
      deed: 'Read a Brazilian menu and write your own order in Portuguese',
      how: 'Find a real Brazilian menu online, such as a lanchonete, padaria or a pizza place in São Paulo. Pick a drink and two foods. Write a full order with Eu queria… por favor, then say it aloud twice. If you can, order Brazilian food or a cafezinho in real life and say the order in Portuguese.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'port102-3',
    title: 'Que horas são? Time, and segunda to domingo',
    minutes: 14,
    goals: [
      'Ask and tell the time, on the hour, half hour and quarter',
      'Say at what time something happens with às',
      'Name the days of the week and say today, tomorrow and on Monday',
    ],
    steps: [
      {
        say: 'Oi! Today you learn when: what time it is and what day. They are the small words that make plans possible.',
        board: {
          title: 'PORT 102 · Lesson 3: Que horas são?',
          lines: [
            'Que horas são? É uma hora. São duas horas.',
            'e meia · e quinze · para as…',
            'A que horas? Às oito.',
            'segunda-feira to domingo',
          ],
        },
      },
      { say: 'To ask the time, say Que horas são? Hora is feminine, so one o’clock is É uma hora, with é and uma. Every other hour is São, plural.' },
      {
        say: 'Past the hour you add e and the minutes. Meia is half, and noon and midnight have names of their own.',
        board: {
          title: 'Telling the time',
          lines: [
            'É uma hora. · São duas horas. · São cinco horas.',
            'É meio-dia. · É meia-noite.',
            'São três e meia. — 3:30',
            'São quatro e quinze. — 4:15',
            'São duas e vinte. — 2:20',
          ],
        },
      },
      { say: 'Meio-dia is literally half day, and meia-noite half night. Meia is half, the same word as in e meia.' },
      { say: 'Fim de semana, literally end of week, is the weekend. On a Friday, people wish you bom fim de semana, a good weekend.' },
      { phrase: { text: 'Que horas são?', say: 'kee OH-rahs SOW (nasal)', means: 'What time is it?' } },
      { phrase: { text: 'São duas e meia.', say: 'SOW DOO-ahs ee MAY-uh', means: 'It is two thirty.' } },
      { phrase: { text: 'É meio-dia.', say: 'EH MAY-oo JEE-uh', means: 'It is noon.' } },
      {
        say: 'After the half hour Brazilians count backward. São dez para as três is ten to three. Da manhã, da tarde or da noite says a.m. or p.m.',
        board: {
          title: 'To the hour, and a.m. / p.m.',
          lines: [
            'São dez para as três. — 2:50 (ten to three)',
            'São cinco para as oito. — 7:55',
            'São oito da manhã. — 8 a.m.',
            'São três da tarde. · São dez da noite.',
            'Schedules use 24 hours: 14h30 = duas e meia da tarde',
          ],
        },
      },
      { speak: { text: 'São três e meia da tarde.', say: 'SOW TRAYSS ee MAY-uh dah TAR-jee', means: 'It is three thirty in the afternoon.' } },
      {
        check: {
          ask: 'What time is it? “São sete e meia da noite.”',
          replies: ['7:30 a.m.', '6:30 p.m.', '7:30 p.m.'],
          right: 2,
          why: 'Sete e meia is 7:30, and da noite means it is night, so 7:30 p.m. A.m. would be da manhã.',
        },
      },
      {
        say: 'To say at what time, use às with the hour. For one o’clock it is à uma, an exception, and noon is ao meio-dia. Ask with A que horas?',
        board: {
          title: 'At what time?',
          lines: [
            'A que horas é a aula? — At what time is class?',
            'É às dez. · Às duas e meia.',
            'À uma hora. · Ao meio-dia. · À meia-noite.',
            'O ônibus sai às oito. — The bus leaves at eight.',
          ],
        },
      },
      { speak: { text: 'A que horas é a aula?', say: 'ah kee OH-rahs EH ah OW-luh', means: 'At what time is the class?' } },
      { speak: { text: 'Às oito da manhã.', say: 'AHS OY-too dah mah-NYUH (nasal)', means: 'At eight in the morning.' } },
      {
        say: 'Now the days. Look at the wall exhibit: Portuguese numbers its weekdays. Segunda is second, terça third, quarta fourth, quinta fifth and sexta sixth.',
        board: {
          title: 'Os dias da semana',
          lines: [
            'segunda-feira · terça-feira · quarta-feira',
            'quinta-feira · sexta-feira',
            'sábado · domingo',
            'In speech: na segunda, na terça… no sábado, no domingo',
            'Days are not capitalized.',
          ],
        },
      },
      { phrase: { text: 'segunda-feira, terça-feira', say: 'seh-GOON-duh FAY-ruh, TEHR-suh FAY-ruh', means: 'Monday, Tuesday' } },
      { phrase: { text: 'sábado, domingo', say: 'SAH-bah-doo, doh-MEEN-goo', means: 'Saturday, Sunday' } },
      { say: 'Feira also means a market or fair. The weekday meaning comes from a Latin word for a day of rest or festival. Sábado and domingo have no -feira.' },
      { say: 'Brazilians drop -feira in speech: segunda, terça, quarta. And na segunda means on Monday, no sábado on Saturday.' },
      {
        check: {
          ask: 'Today is quinta-feira. What day is tomorrow?',
          replies: ['sexta-feira', 'quarta-feira', 'sábado'],
          right: 0,
          why: 'Quinta is fifth and sexta is sixth, so tomorrow is sexta-feira. Quarta is the day before today.',
        },
      },
      {
        say: 'Last, today, tomorrow and the question. Que dia é hoje? asks what day it is today. Hoje é terça-feira answers it, and amanhã is tomorrow.',
        board: {
          title: 'Hoje e amanhã',
          lines: [
            'Que dia é hoje? — What day is it today?',
            'Hoje é terça-feira. — Today is Tuesday.',
            'Amanhã é quarta. — Tomorrow is Wednesday.',
            'hoje = OH-zhee · amanhã = ah-mah-NYUH',
          ],
        },
      },
      {
        lab: {
          title: 'The departures board',
          at: 2,
          intro: 'Come over to the ticket window. Seu Raimundo has the board of departures behind him and he is reading it out to you.',
          steps: [
            { do: 'Read the first line', see: 'The board says “São Paulo, sai 8h, chega 12h.” Seu Raimundo reads it: “O ônibus sai às oito e chega ao meio-dia.”' },
            {
              do: 'Work out the trip',
              ask: 'The bus leaves at eight and arrives at noon. How long is the trip?',
              replies: ['Four hours', 'Eight hours', 'Twelve hours'],
              right: 0,
              why: 'From eight in the morning to noon is four hours. Às oito is eight o’clock and ao meio-dia is noon.',
            },
            {
              do: 'Read the second line',
              ask: 'The board says 14h30. How does he say it?',
              replies: ['Duas e meia da tarde', 'Quatro e meia da tarde', 'Duas e meia da manhã'],
              right: 0,
              why: '14h30 is 2:30 in the afternoon: duas e meia da tarde. Fourteen minus twelve is two.',
            },
            {
              do: 'Ask when it leaves',
              ask: 'How do you ask: at what time does the bus leave?',
              replies: ['A que horas sai o ônibus?', 'Que horas é o ônibus?', 'Qual dia sai o ônibus?'],
              right: 0,
              why: 'A que horas? asks at what time. Sai is leaves. Que horas é? asks what time it is now.',
            },
            { do: 'Read the days', see: 'A sign says “Segunda a sexta, das seis às dez.” He explains: Monday to Friday, from six to ten. Sábado and domingo have a different timetable.' },
          ],
          record: 'Write the times of your own day in Portuguese: when you wake, eat lunch and sleep.',
          after: 'Times and days are what make a plan real. You can now read a timetable.',
        },
      },
      {
        solve: {
          title: 'How long is the trip?',
          prompt: 'A bus leaves `às sete e meia da manhã` and arrives `ao meio-dia`. How many hours is the trip? Type the number.',
          answer: 4.5,
          tolerance: 0.01,
          unit: 'hours',
          accept: ['4:30', '4h30', '4,5'],
          hints: ['Turn the times into numbers: sete e meia is 7:30 a.m., meio-dia is 12:00.', 'From 7:30 to 12:00 is four hours and thirty minutes.'],
          solution: 'Sete e meia da manhã is 7:30 a.m. Meio-dia is 12:00. From 7:30 to 12:00 is 4 hours 30 minutes, 4.5 hours.',
          after: 'Quatro horas e meia. Now you can plan a trip in Portuguese.',
        },
      },
      {
        listen: {
          text: 'O ônibus sai às oito e meia.',
          ask: 'When does the bus leave?',
          replies: ['8:00', '9:30', '8:30'],
          right: 2,
          why: 'Às oito e meia is half past eight: 8:30. Às oito would be eight o’clock.',
        },
      },
      { translate: { ask: 'Write in Portuguese: It is two thirty.', accept: ['São duas e meia.', 'são duas e meia', 'são duas e trinta', 'são duas horas e meia'], hint: 'São … e meia.' } },
      { translate: { ask: 'Write in Portuguese: Friday', accept: ['sexta-feira', 'sexta', 'sexta feira'], hint: 'The sixth day.' } },
      { translate: { ask: 'Write in Portuguese: Today is Sunday.', accept: ['Hoje é domingo.', 'hoje é domingo'], hint: 'Hoje é …' } },
      {
        explain: {
          ask: 'Explain how to say one o’clock and half past three in Portuguese, and how to say “at three thirty.”',
          look: ['é uma', 'são', 'e meia', 'às'],
          model: 'One o’clock is É uma hora, and the other hours use São: São três e meia. At three thirty is Às três e meia.',
        },
      },
      { pause: 'Perguntas? Ask me about the time, the days or how to say a date. Hold V to talk, or type it.' },
      { say: 'This week, ask someone Que horas são? and tell yourself the day each morning: Hoje é terça-feira. Small habits last.' },
    ],
    recap: [
      'Ask Que horas são? One o’clock is É uma hora; the others use São: São duas horas.',
      'Add e meia, e quinze or e vinte after the hour. Meio-dia is noon and meia-noite is midnight.',
      'Say at what time with às: Às oito. For one o’clock, À uma, and for noon, Ao meio-dia.',
      'Days: segunda, terça, quarta, quinta, sexta, sábado, domingo. Say Hoje é… and na segunda, no sábado.',
    ],
    words: [
      { term: 'que horas são?', means: 'what time is it?', say: 'kee OH-rahs SOW' },
      { term: 'a hora', means: 'the hour', say: 'ah OH-ruh' },
      { term: 'meio-dia', means: 'noon', say: 'MAY-oo JEE-uh' },
      { term: 'meia-noite', means: 'midnight', say: 'MAY-uh NOY-chee' },
      { term: 'e meia', means: 'half past', say: 'ee MAY-uh' },
      { term: 'para as', means: 'to the hour (ten to three)', say: 'PAH-ruh ahs' },
      { term: 'da manhã', means: 'in the morning', say: 'dah mah-NYUH' },
      { term: 'segunda-feira', means: 'Monday', say: 'seh-GOON-duh FAY-ruh' },
      { term: 'sexta-feira', means: 'Friday', say: 'SAYS-tuh FAY-ruh' },
      { term: 'sábado', means: 'Saturday', say: 'SAH-bah-doo' },
      { term: 'domingo', means: 'Sunday', say: 'doh-MEEN-goo' },
      { term: 'hoje', means: 'today', say: 'OH-zhee' },
      { term: 'amanhã', means: 'tomorrow', say: 'ah-mah-NYUH' },
      { term: 'a semana', means: 'the week', say: 'ah seh-MAH-nuh' },
    ],
    homework: {
      deed: 'Write your week’s schedule in Portuguese, with days and times',
      how: 'Take a normal week and write seven lines in Portuguese: the day and one thing with its time, such as Na segunda, às nove, estudo or Na sexta, às seis, janto. If you do not yet know a verb, write the thing in English and the time in Portuguese. Say each line aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'port102-4',
    title: 'Meu dia: the present tense of -ar, -er and -ir verbs',
    minutes: 14,
    goals: [
      'Conjugate regular -ar, -er and -ir verbs in the present',
      'Describe your daily routine with times and frequency words',
      'Ask and answer where someone lives and works',
    ],
    steps: [
      {
        say: 'Oi! Today you learn to say what you do. Portuguese verbs change their endings, but the pattern is regular, and one pattern covers hundreds of verbs.',
        board: {
          title: 'PORT 102 · Lesson 4: Meu dia',
          lines: [
            'Verbs end in -ar, -er or -ir',
            'Drop the ending, add the person’s ending',
            'Daily routine: acordo, trabalho, janto',
            'sempre · às vezes · nunca',
          ],
        },
      },
      { say: 'Almost every verb in the dictionary ends in -ar, -er or -ir. That is its infinitive. Falar is to speak, comer is to eat and abrir is to open.' },
      {
        say: 'Cut off the last two letters and add an ending. For eu it is always -o. For você, ele and ela, -a for -ar verbs and -e for -er and -ir.',
        board: {
          title: 'Present tense endings',
          lines: [
            'eu: -o (all three groups)',
            'você, ele, ela: -a (-ar) · -e (-er, -ir)',
            'nós: -amos · -emos · -imos',
            'vocês, eles: -am · -em · -em',
            'Drop -ar, -er or -ir, add the ending.',
          ],
        },
      },
      {
        say: 'Here are the three verbs in full. Look at the stem, fal-, com-, abr-. It never changes. Only the ending does.',
        board: {
          title: 'Three regular verbs',
          lines: [
            'falar: falo · fala · falamos · falam',
            'comer: como · come · comemos · comem',
            'abrir: abro · abre · abrimos · abrem',
            'falo = FAH-loo · fala = FAH-luh · falam = FAH-low (nasal)',
          ],
        },
      },
      { say: 'Spelling tip: almoçar has a cedilla. The ç is just an s sound before a, o or u, so almoço is ow-MOH-soo.' },
      { say: 'Ser and ter, which you know, are irregular. Most verbs follow today’s pattern, and a few common ones break it. You will meet those in later classes.' },
      { phrase: { text: 'falo, fala, falamos, falam', say: 'FAH-loo, FAH-luh, fah-LAH-moos, FAH-low (nasal)', means: 'I speak, you speak, we speak, they speak' } },
      { phrase: { text: 'como, come, comemos, comem', say: 'KOH-moo, KOH-mee, koh-MAY-moos, KOH-mayn', means: 'I eat, you eat, we eat, they eat' } },
      { say: 'Brazilians often say a gente, “the people,” in place of nós, with the verb of você: a gente fala, a gente come. It means we, and it is very common.' },
      { say: 'To learn any new verb, check its ending first: is it -ar, -er or -ir? Then you can already say it for eu, você and nós.' },
      { speak: { text: 'Eu falo um pouco de português.', say: 'EH-oo FAH-loo oong POH-koo jee poor-too-GAYSS', means: 'I speak a little Portuguese.' } },
      {
        check: {
          ask: 'Complete: “Nós ___ português na aula.” (estudar)',
          replies: ['estudamos', 'estudam', 'estudo'],
          right: 0,
          why: 'Nós takes -amos for an -ar verb: estudamos. Estudam goes with vocês or eles and estudo with eu.',
        },
      },
      {
        say: 'Now a day in the life. Most of these are -ar verbs, so you already know how to use them. Skip eu in speech: the ending tells us who.',
        board: {
          title: 'Meu dia',
          lines: [
            'Acordo às sete. — I wake up at seven.',
            'Tomo café da manhã. · Almoço ao meio-dia.',
            'Trabalho das nove às cinco. — from nine to five',
            'Janto às oito. · Estudo à noite.',
            'Moro em Chicago. — I live in Chicago.',
          ],
        },
      },
      { phrase: { text: 'Eu acordo às sete.', say: 'EH-oo ah-KOR-doo ahs SEH-chee', means: 'I wake up at seven.' } },
      { phrase: { text: 'Trabalho das nove às cinco.', say: 'trah-BAH-lyoo dahs NOH-vee ahs SEEN-koo', means: 'I work from nine to five.' } },
      { speak: { text: 'Eu acordo às sete.', say: 'EH-oo ah-KOR-doo ahs SEH-chee', means: 'I wake up at seven.' } },
      { say: 'Two questions for a new friend: Onde você mora? Onde você trabalha? Answer with the verb: Moro em Chicago. Trabalho em um hospital.' },
      { speak: { text: 'Eu moro em Chicago.', say: 'EH-oo MOH-roo ayn shee-KAH-goo', means: 'I live in Chicago.' } },
      {
        say: 'Say how often too. Sempre is always, às vezes is sometimes, nunca is never. Não goes before the verb, and nunca stands alone: Nunca como carne.',
        board: {
          title: 'How often',
          lines: [
            'sempre — always · às vezes — sometimes',
            'nunca — never · todo dia — every day',
            'Eu nunca como carne. — I never eat meat.',
            'Eu não trabalho no domingo.',
            'Onde você mora? · Onde você trabalha?',
          ],
        },
      },
      {
        check: {
          ask: 'Complete: “Eles ___ português.” (aprender, to learn)',
          replies: ['aprende', 'aprendemos', 'aprendem'],
          right: 2,
          why: 'Eles takes -em for an -er verb: aprendem. Aprende goes with você, ele or ela and aprendemos with nós.',
        },
      },
      {
        lab: {
          title: 'Sentence cards',
          at: 0,
          intro: 'Come over to the demonstration table. I have cards for pronouns, verbs and endings. Build the sentences and see whether they sound right.',
          steps: [
            {
              do: 'Build: “Ela ___ português” with falar',
              ask: 'Which card completes it?',
              replies: ['falo', 'fala', 'falam'],
              right: 1,
              why: 'Ela, she, takes the você form: -a for an -ar verb. So fala. Falo goes with eu and falam with plural people.',
            },
            {
              do: 'Build: “Nós ___ pão de queijo” with comer',
              ask: 'Which card completes it?',
              replies: ['como', 'comem', 'comemos'],
              right: 2,
              why: 'Nós takes -emos for an -er verb: comemos. Como is eu and comem is vocês or eles.',
            },
            {
              do: 'Build: “Elas ___ a porta” with abrir',
              ask: 'Which card completes it?',
              replies: ['abre', 'abrem', 'abrimos'],
              right: 1,
              why: 'Elas, they, takes -em: abrem. Abre goes with ela and abrimos with nós.',
            },
            { do: 'Turn over the “a gente” card', see: 'The card reads “A gente come.” The professor taps it: a gente takes the você form of the verb and means we. Casual and very Brazilian.' },
          ],
          record: 'Write one sentence for each of the three verb groups, with a different person each time.',
          after: 'Three groups, one pattern. Now every regular verb you learn is yours.',
        },
      },
      {
        solve: {
          title: 'Complete the verb',
          prompt: 'Type the correct form of the verb. Nós ___ das nove às cinco. (trabalhar, to work)',
          answer: 'trabalhamos',
          accept: ['nós trabalhamos', 'nos trabalhamos'],
          hints: ['Trabalhar is an -ar verb. Cut -ar and the stem is trabalh-.', 'Nós takes -amos. Stem trabalh- plus -amos.'],
          solution: 'Trabalhar is an -ar verb. The stem is trabalh-. Nós takes -amos: trabalhamos. Nós trabalhamos das nove às cinco.',
          after: 'Trabalhamos. A regular pattern, a real sentence.',
        },
      },
      {
        listen: {
          text: 'Eu acordo às sete e tomo café.',
          ask: 'What does she do?',
          replies: ['Wakes up at seven and has coffee', 'Goes to work at seven', 'Eats lunch at seven'],
          right: 0,
          why: 'Acordo is I wake up, às sete is at seven, and tomo café is I have coffee. She says nothing about work or lunch.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I work from nine to five.', accept: ['Eu trabalho das nove às cinco.', 'eu trabalho das nove às cinco', 'trabalho das nove às cinco'], hint: 'Trabalho das …' } },
      { translate: { ask: 'Write in Portuguese: We eat at noon.', accept: ['Nós comemos ao meio-dia.', 'nós comemos ao meio-dia', 'comemos ao meio-dia', 'a gente come ao meio-dia'], hint: 'Comemos …' } },
      { translate: { ask: 'Write in Portuguese: I speak a little Portuguese.', accept: ['Eu falo um pouco de português.', 'eu falo um pouco de português', 'falo um pouco de português'], hint: 'um pouco de …' } },
      {
        explain: {
          ask: 'Explain how to conjugate a regular verb like falar or comer for eu and for nós.',
          look: ['stem', '-o', '-amos', '-emos'],
          model: 'Cut off -ar, -er or -ir to get the stem. For eu add -o: falo, como. For nós add -amos, -emos or -imos: falamos, comemos.',
        },
      },
      { pause: 'Perguntas? Ask me about any verb, a daily routine or a gente. Hold V to talk, or type it.' },
      { say: 'Parabéns, you finished PORT 102. Describe your day aloud each morning this week, in the shower if you like. By Friday you will not need notes.' },
    ],
    recap: [
      'A verb ends in -ar, -er or -ir. Cut it off and add the ending for the person: eu -o, você -a or -e, nós -amos, -emos or -imos.',
      'Falar, comer and abrir show the pattern: falo, como, abro; fala, come, abre; falam, comem, abrem.',
      'A gente plus the você form means we, as in a gente fala.',
      'Say your day with times and with sempre, às vezes and nunca: Acordo às sete. Nunca como carne.',
    ],
    words: [
      { term: 'falar', means: 'to speak', say: 'fah-LAR' },
      { term: 'comer', means: 'to eat', say: 'koh-MEHR' },
      { term: 'abrir', means: 'to open', say: 'ah-BREER' },
      { term: 'acordar', means: 'to wake up', say: 'ah-kor-DAR' },
      { term: 'trabalhar', means: 'to work', say: 'trah-bah-LYAR' },
      { term: 'estudar', means: 'to study', say: 'ees-too-DAR' },
      { term: 'morar', means: 'to live (in a place)', say: 'moh-RAR' },
      { term: 'jantar', means: 'to have dinner', say: 'zhan-TAR' },
      { term: 'almoçar', means: 'to have lunch', say: 'ow-moh-SAR' },
      { term: 'aprender', means: 'to learn', say: 'ah-pren-DEHR' },
      { term: 'a gente', means: 'we (casual)', say: 'ah ZHEN-chee' },
      { term: 'sempre', means: 'always', say: 'SEN-pree' },
      { term: 'às vezes', means: 'sometimes', say: 'ahs VEH-zees' },
      { term: 'nunca', means: 'never', say: 'NOON-kuh' },
    ],
    homework: {
      deed: 'Write and say ten sentences about your day in Portuguese',
      how: 'Write ten sentences about a normal day: when you wake up, what you eat, where you work or study, and what you never do. Use eu, nós and a gente at least once, and sempre, às vezes or nunca twice. Say them aloud and record yourself, or tell them to a language partner.',
    },
  },
  {
    id: 'port102-5',
    title: 'Practice: age, numbers and the whole family',
    minutes: 12,
    goals: [
      'Say your age and other people’s with ter, never ser',
      'Pick dois or duas, meu or minha, by the noun’s gender',
      'Describe a family tree in order, with names and ages',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? This is Unit 2: practice. You know the pieces. Now we use them until they come out fast. Today, your family, with ages.',
        board: {
          title: 'PORT 102 · Lesson 5: Practice',
          lines: [
            'Age with ter: tenho vinte anos',
            'Quantos irmãos? Quantas irmãs?',
            'Meu or minha: check the noun first',
            'A family tree, said out loud',
          ],
        },
      },
      {
        say: 'First trap. English says I am twenty. Portuguese says I have twenty years: Eu tenho vinte anos. Saying Eu sou vinte anos is a classic mistake.',
        board: {
          title: 'Age with ter',
          lines: [
            'Eu tenho vinte anos. — I am twenty.',
            'Quantos anos você tem? — How old are you?',
            'Minha mãe tem cinquenta anos.',
            'Elas têm trinta anos. (plural: têm)',
            'ter + number + anos. Never ser.',
          ],
        },
      },
      {
        say: 'The numbers come from PORT 101. Join tens and ones with e: trinta e cinco, quarenta e oito, sessenta e dois. Then say anos.',
      },
      {
        phrase: { text: 'Quantos anos você tem?', say: 'KWAN-toos AH-noos voh-SEH TAYN (nasal)', means: 'How old are you?' },
      },
      {
        phrase: {
          text: 'Eu tenho vinte e cinco anos.',
          say: 'EH-oo TEN-yoo VEEN-chee ee SEEN-koo AH-noos',
          means: 'I am twenty-five years old.',
        },
      },
      {
        speak: {
          text: 'Eu tenho vinte e cinco anos.',
          say: 'EH-oo TEN-yoo VEEN-chee ee SEEN-koo AH-noos',
          means: 'I am twenty-five years old.',
        },
      },
      {
        check: {
          ask: 'Which sentence says “My father is 52”?',
          replies: ['Meu pai é cinquenta e dois anos.', 'Meu pai tem cinquenta e dois anos.', 'Meu pai tenho cinquenta e dois anos.'],
          right: 1,
          why: 'Age uses ter, and a father is ele, so tem. Sou and é say am and is, which is not how Portuguese counts years. Tenho goes with eu.',
        },
      },
      {
        say: 'Now counting people. Dois and duas both mean two, and they agree with the noun: dois irmãos, duas irmãs. Um and uma work the same way.',
        board: {
          title: 'Dois or duas',
          lines: [
            'dois irmãos · duas irmãs',
            'um filho · uma filha',
            'Tenho dois tios e duas tias.',
            'Quantos primos? Quantas primas?',
            'Quantos and quantas agree too.',
          ],
        },
      },
      {
        say: 'The question word agrees as well. Ask Quantos irmãos você tem? about brothers, and Quantas irmãs você tem? about sisters only.',
      },
      {
        phrase: {
          text: 'Tenho dois irmãos e duas irmãs.',
          say: 'TEN-yoo DOYSS eer-MOWS ee DOO-ahs eer-MUHS (nasal)',
          means: 'I have two brothers and two sisters.',
        },
      },
      {
        speak: {
          text: 'Quantos irmãos você tem?',
          say: 'KWAN-toos eer-MOWS voh-SEH TAYN (nasal)',
          means: 'How many siblings do you have?',
        },
      },
      {
        check: {
          ask: 'Complete: “Minha avó tem ___ netas.” (two granddaughters)',
          replies: ['dois', 'duas', 'uma'],
          right: 1,
          why: 'Netas is feminine plural, so two is duas. Dois goes with masculine words, and uma means one, not two.',
        },
      },
      { say: 'To catch your own mistakes, ask of every noun: masculine or feminine? Then fix the little word.' },
      {
        say: 'People write meu mãe because they look at themselves, not at the noun. The little word follows the noun, always.',
      },
      {
        say: 'A few more relatives. Neto and neta are grandson and granddaughter. Sobrinho and sobrinha are nephew and niece. Marido is husband and esposa is wife.',
        board: {
          title: 'More family',
          lines: [
            'o neto / a neta — grandson / granddaughter',
            'o sobrinho / a sobrinha — nephew / niece',
            'o marido / a esposa — husband / wife',
            'mais velho — older · mais novo — younger',
            'meu irmão mais novo — my younger brother',
          ],
        },
      },
      {
        say: 'Ages can be plural too. With two people use têm, with the accent: Meus avós têm setenta anos. One person is tem, two or more is têm.',
      },
      {
        phrase: {
          text: 'Meu sobrinho tem seis anos.',
          say: 'MEH-oo soh-BREEN-yoo TAYN SAYS AH-noos',
          means: 'My nephew is six years old.',
        },
      },
      {
        say: 'Name each person with se chama. Minha avó se chama Rosa. It means is called. Start with the oldest generation and move down to yourself.',
        board: {
          title: 'A family tree, in order',
          lines: [
            'Minha avó se chama Rosa. Ela tem setenta anos.',
            'Minha mãe se chama Ana. Ela tem quarenta e cinco.',
            'Eu tenho um irmão. Ele se chama Pedro.',
            'Order: avós, pais, irmãos, eu',
          ],
        },
      },
      {
        say: 'Say the whole tree slowly, one person at a time. Two short sentences are better than one long one that goes wrong.',
      },
      {
        speak: {
          text: 'Minha avó se chama Rosa.',
          say: 'MEEN-yuh ah-VAW see SHAH-muh HOH-zuh',
          means: 'My grandmother is called Rosa.',
        },
      },
      {
        solve: {
          title: 'Ages in the family',
          prompt: 'Rosa tem setenta anos. A filha dela, Ana, tem quarenta e cinco. O filho de Ana, Pedro, tem quinze. How many years older is Rosa than her neto Pedro?',
          answer: 55,
          unit: 'years',
          hints: ['Rosa is 70 and Pedro is 15.', 'Subtract: 70 − 15.'],
          solution: 'Setenta is 70 and quinze is 15. 70 − 15 = 55. Rosa has fifty-five years more than her grandson.',
          after: 'Cinquenta e cinco. You can do family math in Portuguese.',
        },
      },
      {
        listen: {
          text: 'Minha mãe tem quarenta e cinco anos.',
          ask: 'How old is her mother?',
          replies: ['Fifteen', 'Forty-five', 'Fifty-four'],
          right: 1,
          why: 'Quarenta is 40 and cinco is 5, so forty-five. Quinze would be fifteen, and fifty-four is cinquenta e quatro.',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: I am twenty-five years old.',
          accept: ['Eu tenho vinte e cinco anos.', 'eu tenho vinte e cinco anos', 'tenho vinte e cinco anos'],
          hint: 'Tenho … anos.',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: How old is your brother? (use seu)',
          accept: [
            'Quantos anos seu irmão tem?',
            'Quantos anos o seu irmão tem?',
            'quantos anos seu irmão tem',
            'Que idade seu irmão tem?',
          ],
          hint: 'Quantos anos …',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: My grandmother has two sons and one daughter.',
          accept: ['Minha avó tem dois filhos e uma filha.', 'minha avó tem dois filhos e uma filha'],
          hint: 'dois filhos e …',
        },
      },
      {
        note: {
          prompt: 'Write three sentences about three real people in your family: a name, a relation, an age. Check each noun’s gender and use ter for age.',
          example: 'Meu irmão se chama Pedro. Ele tem vinte anos. Minha mãe tem quarenta e cinco anos.',
        },
      },
      { pause: 'Perguntas? Ask me about ages, dois and duas, or any relative. Hold V to talk, or type it.' },
      {
        say: 'Good. The check is the habit: verb first, then each noun’s gender, then the numbers. Do those three passes on every sentence you write this week.',
      },
    ],
    recap: [
      'Age uses ter and anos: Tenho vinte anos. Quantos anos você tem? Never ser.',
      'Dois and duas, um and uma, meu and minha, quantos and quantas all follow the noun’s gender.',
      'Check your sentence in three passes: the verb, each noun’s gender, then the numbers.',
      'Describe a family tree oldest first with se chama and ter: Minha avó se chama Rosa. Ela tem setenta anos.',
    ],
    words: [
      { term: 'anos', means: 'years', say: 'AH-noos' },
      { term: 'quantos / quantas', means: 'how many (m / f)', say: 'KWAN-toos / KWAN-tahs' },
      { term: 'dois / duas', means: 'two (m / f)', say: 'DOYSS / DOO-ahs' },
      { term: 'se chama', means: 'is called', say: 'see SHAH-muh' },
      { term: 'o neto / a neta', means: 'grandson / granddaughter', say: 'oo NEH-too / ah NEH-tuh' },
      { term: 'o sobrinho', means: 'nephew', say: 'oo soh-BREEN-yoo' },
      { term: 'a sobrinha', means: 'niece', say: 'ah soh-BREEN-yuh' },
      { term: 'o marido', means: 'husband', say: 'oo mah-REE-doo' },
      { term: 'a esposa', means: 'wife', say: 'ah ees-POH-zuh' },
      { term: 'mais velho', means: 'older', say: 'mighs VEH-lyoo' },
      { term: 'mais novo', means: 'younger', say: 'mighs NOH-voo' },
    ],
    homework: {
      deed: 'Say your family tree in Portuguese: names, relations and ages',
      how: '1. Take a sheet of paper and draw your family tree: grandparents, parents, siblings, you. Choose at least eight people.\n2. Under each person write one sentence: Minha avó se chama Rosa. Ela tem setenta anos.\n3. Do three checks on every sentence: the verb (ter for age), each noun’s gender (meu or minha, dois or duas), the numbers.\n4. Say the sentences aloud and record a voice note on your phone. Keep the paper and the recording.',
    },
  },
  {
    id: 'port102-6',
    title: 'Practice: order a full meal and pay the bill',
    minutes: 13,
    goals: [
      'Order two or more items politely, with the right plurals',
      'Read and say prices in reais',
      'Handle the usual questions from the counter',
    ],
    steps: [
      {
        say: 'Oi! Lesson 2 gave you eu queria um suco. Today we order a whole meal and pay for it, the way a real customer does.',
        board: {
          title: 'PORT 102 · Lesson 6: Practice',
          lines: [
            'Several items: e, dois, duas',
            'Plural: pão de queijo → pães de queijo',
            'Prices: R$ 12,50',
            'Counter questions and the bill',
          ],
        },
      },
      {
        say: 'Join items with e. Eu queria um suco de manga e um pão de queijo, por favor. For more than one, use dois or duas and make the noun plural.',
        board: {
          title: 'A full order',
          lines: [
            'Eu queria um suco de manga e um pão de queijo.',
            'Eu queria dois pães de queijo, por favor.',
            'Eu queria duas águas e uma coxinha.',
            'um pão → dois pães · uma água → duas águas',
            'Order: item, quantity, por favor',
          ],
        },
      },
      {
        say: 'Notice the order of an order: what you want, how many, then por favor. Short and clear beats long and clever, at a counter.',
      },
      {
        say: 'Plurals are easy for most words: add s. Words ending in ão usually change to ões or ães. Pão becomes pães, and pão de queijo becomes pães de queijo.',
      },
      {
        phrase: {
          text: 'Eu queria dois pães de queijo, por favor.',
          say: 'EH-oo keh-REE-uh DOYSS PIE-ees jee KAY-zhoo, poor fah-VOR',
          means: 'I would like two cheese breads, please.',
        },
      },
      {
        phrase: {
          text: 'Eu queria duas águas e uma coxinha.',
          say: 'EH-oo keh-REE-uh DOO-ahs AH-gwahs ee OO-muh koh-SHEEN-yuh',
          means: 'I would like two waters and a coxinha.',
        },
      },
      {
        speak: {
          text: 'Eu queria um suco de manga, por favor.',
          say: 'EH-oo keh-REE-uh oong SOO-koo jee MAN-guh, poor fah-VOR',
          means: 'I would like a mango juice, please.',
        },
      },
      {
        check: {
          ask: 'You want two juices and one coffee. Which order is right?',
          replies: [
            'Eu queria dois sucos e um café, por favor.',
            'Eu queria duas sucos e uma café, por favor.',
            'Eu queria um sucos e dois café, por favor.',
          ],
          right: 0,
          why: 'Suco and café are masculine, so dois sucos and um café. Duas and uma are for feminine nouns, and the noun after dois must be plural.',
        },
      },
      {
        say: 'The counter talks back. Listen for these: Mais alguma coisa? is anything else. Para comer aqui ou para levar? is eat here or take away.',
        board: {
          title: 'What the counter says',
          lines: [
            'Mais alguma coisa? — Anything else?',
            'Para comer aqui ou para levar?',
            'Só isso, obrigado. — That’s all, thanks.',
            'Aceita cartão? — Do you take cards?',
            'A conta, por favor.',
          ],
        },
      },
      { speak: { text: 'Só isso, obrigado.', say: 'SOH EE-soo oh-bree-GAH-doo', means: 'That’s all, thank you.' } },
      {
        phrase: { text: 'Só isso, obrigado.', say: 'SOH EE-soo oh-bree-GAH-doo', means: 'That’s all, thank you.' },
      },
      {
        say: 'Prices use a comma for the decimal point, the opposite of English. R$ 12,50 is doze reais e cinquenta centavos. Often you only hear doze e cinquenta.',
        board: {
          title: 'Prices',
          lines: [
            'R$ 8,00 — oito reais',
            'R$ 12,50 — doze reais e cinquenta',
            'R$ 1,00 — um real (singular!)',
            'Quanto é? — How much is it?',
            'comma for cents, period for thousands',
          ],
        },
      },
      {
        phrase: {
          text: 'Quanto é? São doze reais e cinquenta.',
          say: 'KWAN-too EH? sow DOH-zee hay-ICE ee seen-KWEN-tuh',
          means: 'How much is it? It’s twelve reais fifty.',
        },
      },
      {
        say: 'A real, one, is singular: um real. Everything else is plural: dois reais, vinte reais. The word real changes to reais.',
      },
      {
        speak: { text: 'São vinte e dois reais.', say: 'sow VEEN-chee ee DOYSS hay-ICE', means: 'It is twenty-two reais.' },
      },
      {
        check: {
          ask: 'How do you read R$ 12,50?',
          replies: ['doze reais e cinquenta', 'um dois reais e cinco', 'doze mil e cinquenta'],
          right: 0,
          why: 'The comma separates reais from centavos, so twelve reais and fifty. It is not a thousands mark, which in Brazil is a period.',
        },
      },
      {
        say: 'The common mistakes: forgetting the plural (dois suco), mixing um and uma, and ordering with quero alone, which sounds blunt. Queria stays soft.',
      },
      {
        say: 'Some people say me vê or vou querer instead of eu queria. They are casual and common. As a learner, queria is always safe and always polite.',
      },
      {
        say: 'Check your own order before you say it: is every noun plural where it should be, and does each um or uma match its noun?',
      },
      {
        say: 'Now to the juice bar. Jussara will ask you a question, and you will pay the bill. Go ahead, I will wait here.',
      },
      {
        lab: {
          title: 'A full order at the juice bar',
          at: 1,
          intro: 'Come over to the juice bar. Jussara is busy, and you are going to place a full order and pay it.',
          steps: [
            {
              do: 'Order two mango juices',
              ask: 'Which order is correct?',
              replies: [
                'Eu queria dois sucos de manga, por favor.',
                'Eu queria duas sucos de manga, por favor.',
                'Eu queria um sucos de manga, por favor.',
              ],
              right: 0,
              why: 'Suco is masculine, so dois, and the noun is plural: sucos. Duas is for feminine words.',
            },
            {
              do: 'Add something to eat',
              ask: 'Which sentence adds a cheese bread?',
              replies: ['E um pão de queijo, por favor.', 'E uma pão de queijo, por favor.', 'E um pães de queijo, por favor.'],
              right: 0,
              why: 'Pão is masculine and you want one: um pão de queijo. Uma is the wrong gender and pães is plural.',
            },
            {
              do: 'Answer Jussara’s question',
              see: 'Jussara asks, “Mais alguma coisa?” You say, “Só isso, obrigado.” She nods and taps the register.',
            },
            {
              do: 'Ask the price',
              ask: 'Jussara says “São vinte e dois reais.” How much is that?',
              replies: ['22 reais', '12 reais', '20 reais'],
              right: 0,
              why: 'Vinte is 20 and dois is 2, so vinte e dois is 22. Doze would be twelve.',
            },
          ],
          record: 'Write the full order and the price you paid in Portuguese, in your own words.',
          after: 'Order, answer, pay. That is a real transaction.',
        },
      },
      {
        solve: {
          title: 'Add the bill',
          prompt: 'Dois sucos a dez reais cada e quatro pães de queijo a cinco reais cada. How many reais is the whole order?',
          answer: 40,
          unit: 'reais',
          accept: ['quarenta'],
          hints: ['Two juices at 10 each is 2 × 10.', 'Four breads at 5 each is 4 × 5. Add the two totals.'],
          solution: '2 × 10 = 20 and 4 × 5 = 20. 20 + 20 = 40 reais: quarenta reais.',
          after: 'Quarenta reais. You checked the bill before you paid.',
        },
      },
      {
        listen: {
          text: 'Para comer aqui ou para levar?',
          ask: 'What does the server ask?',
          replies: ['Anything else?', 'Eat here or take away?', 'Cash or card?'],
          right: 1,
          why: 'Para comer aqui ou para levar? asks whether you eat here or take it away. Anything else is mais alguma coisa, and cash or card is dinheiro ou cartão.',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: I would like two waters, please.',
          accept: [
            'Eu queria duas águas, por favor.',
            'eu queria duas águas, por favor',
            'queria duas águas, por favor',
            'eu queria duas águas por favor',
          ],
          hint: 'duas …',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: That is all, thank you.',
          accept: ['Só isso, obrigado.', 'só isso, obrigada', 'Só isso, obrigada.', 'só isso obrigado'],
          hint: 'Só …',
        },
      },
      {
        note: {
          prompt: 'Write your own order for two people at a lanchonete: two drinks and two snacks, with the right plurals, and then the bill, a conta.',
          example: 'Eu queria dois sucos de laranja e dois pães de queijo, por favor.',
        },
      },
      {
        pause: 'Perguntas? Ask me about plurals, prices or anything the counter might say. Hold V to talk, or type it.',
      },
      {
        say: 'Good work. When you order in real life this week, count the number, then pick the gender, then say the plural. In that order. It turns into a habit.',
      },
    ],
    recap: [
      'Order several items with e, and give each noun the right number and gender: dois sucos, duas águas.',
      'Words ending in ão often become ães or ões: pão, pães. Check each plural before you say it.',
      'Prices use a comma for cents: R$ 12,50 is doze reais e cinquenta. A real is um real, not reais.',
      'The counter asks Mais alguma coisa? and Para comer aqui ou para levar? Answer Só isso, obrigado.',
    ],
    words: [
      { term: 'dois / duas', means: 'two (m / f)', say: 'DOYSS / DOO-ahs' },
      { term: 'pães', means: 'breads (plural of pão)', say: 'PIE-ees' },
      { term: 'a coxinha', means: 'fried chicken croquette', say: 'ah koh-SHEEN-yuh' },
      { term: 'mais alguma coisa?', means: 'anything else?', say: 'mighs ow-GOO-muh KOY-zuh' },
      { term: 'para levar', means: 'to take away', say: 'PAH-ruh leh-VAR' },
      { term: 'aqui', means: 'here', say: 'ah-KEE' },
      { term: 'só isso', means: 'that’s all', say: 'SOH EE-soo' },
      { term: 'o real / os reais', means: 'real / reais (currency)', say: 'oo hay-OW / ooz hay-ICE' },
      { term: 'o centavo', means: 'cent', say: 'oo sen-TAH-voo' },
      { term: 'aceita cartão?', means: 'do you take cards?', say: 'ah-SAY-tuh kar-TOW (nasal)' },
    ],
    homework: {
      deed: 'Write a full Portuguese order and its bill from a real menu',
      how: '1. Open a real Brazilian menu online (search “cardápio lanchonete” or a padaria in São Paulo).\n2. Pick two drinks and two foods. Write the whole order with Eu queria… por favor, using dois or duas where you need them.\n3. Add up the prices from the menu and write the total as words: quarenta e cinco reais.\n4. Say the order aloud twice and record it. Save the page with the order and the total.',
    },
  },
  {
    id: 'port102-7',
    title: 'Practice: schedules, 24-hour times and the week',
    minutes: 12,
    goals: [
      'Read a bus schedule written on the 24-hour clock',
      'Say the time and at what time, with é, são, à and às',
      'Say what you do on which day, and every week',
    ],
    steps: [
      {
        say: 'Oi! Lesson 3 taught you the clock and the days. Today you use them on something real: a schedule, the kind posted at a bus station.',
        board: {
          title: 'PORT 102 · Lesson 7: Practice',
          lines: [
            'Schedules use 24 hours: 14h30',
            'É or são? À or às?',
            'Days: na segunda, aos domingos',
            'Read a timetable, then plan a week',
          ],
        },
      },
      {
        say: 'Written schedules in Brazil use the 24-hour clock: 14h30 is half past two in the afternoon. Out loud, people usually say duas e meia da tarde.',
        board: {
          title: '24-hour and spoken',
          lines: [
            '08h00 — oito horas · oito da manhã',
            '12h00 — meio-dia',
            '14h30 — duas e meia da tarde',
            '18h45 — seis e quarenta e cinco da tarde',
            '21h15 — nove e quinze da noite',
          ],
        },
      },
      {
        say: 'To turn 14h into spoken time, subtract twelve: 14 minus 12 is two. So 14h is duas da tarde. Add da manhã, da tarde or da noite so no one is confused.',
      },
      {
        say: 'Keep the two clocks apart. Never write 14 horas da tarde: 14h already means afternoon, so da tarde belongs to the 12-hour way.',
      },
      {
        phrase: {
          text: 'O ônibus sai às quatorze horas.',
          say: 'oo OH-nee-boos SIGH ahs kah-TOR-zees OH-rahs',
          means: 'The bus leaves at 14:00.',
        },
      },
      {
        phrase: {
          text: 'Que horas são? São duas e meia.',
          say: 'kee OH-rahs sow? sow DOO-ahs ee MAY-uh',
          means: 'What time is it? It is half past two.',
        },
      },
      {
        say: 'Say it slowly the first time, then at speed. Schedules are read fast at a station, so train your ear on the numbers.',
      },
      {
        speak: {
          text: 'O ônibus chega às dezoito horas.',
          say: 'oo OH-nee-boos SHEH-guh ahs dee-ZOY-too OH-rahs',
          means: 'The bus arrives at 18:00.',
        },
      },
      {
        speak: {
          text: 'Que horas são? São duas e meia.',
          say: 'kee OH-rahs sow? sow DOO-ahs ee MAY-uh',
          means: 'What time is it? It is half past two.',
        },
      },
      {
        check: {
          ask: 'A ticket says “Partida: 16h30.” How would you say that time out loud?',
          replies: ['quatro e meia da tarde', 'seis e meia da tarde', 'quatro e meia da manhã'],
          right: 0,
          why: '16 minus 12 is 4, so four thirty in the afternoon: quatro e meia da tarde. Seis would be 18h, and da manhã is for the morning.',
        },
      },
      {
        say: 'Now the small words that trip people. É uma hora, but São duas, três, quatro horas. One o’clock is singular, the rest plural.',
        board: {
          title: 'É, são, à, às',
          lines: [
            'É uma hora. · É meio-dia. · É meia-noite.',
            'São duas horas. · São dez para as três.',
            'À uma hora. · Às duas horas. (at)',
            'À uma, but às duas, às três…',
            'A que horas? — At what time?',
          ],
        },
      },
      {
        say: 'For at what time, use à with one o’clock and às with the others, because à is a plus a and às is a plus as. You hear them as one sound.',
      },
      {
        phrase: {
          text: 'A que horas o ônibus sai? À uma hora.',
          say: 'ah kee OH-rahs oo OH-nee-boos SIGH? ah OO-muh OH-rah',
          means: 'At what time does the bus leave? At one.',
        },
      },
      {
        check: {
          ask: 'Which is correct for “at three”?',
          replies: ['à três horas', 'às três horas', 'é três horas'],
          right: 1,
          why: 'Three is plural, so às três horas. À is only for one o’clock, and é três horas would say it is three, not at three.',
        },
      },
      {
        say: 'Days and habits. One day takes no or na: Na segunda eu trabalho. No sábado eu estudo. Every week of that day takes aos: aos domingos.',
        board: {
          title: 'Days and habits',
          lines: [
            'Na segunda eu trabalho. — On Monday',
            'No sábado eu estudo.',
            'Aos domingos eu descanso. — On Sundays',
            'de segunda a sexta — Monday to Friday',
            'Eu trabalho de segunda a sexta.',
          ],
        },
      },
      {
        say: 'Between two days use de … a …: de segunda a sexta. Say the weekday names whole: segunda-feira, terça-feira. In speech, feira often drops off.',
      },
      {
        phrase: {
          text: 'Eu trabalho de segunda a sexta.',
          say: 'EH-oo trah-BAH-lyoo jee seh-GOON-duh ah SEHS-tuh',
          means: 'I work Monday to Friday.',
        },
      },
      {
        speak: {
          text: 'Aos domingos eu descanso.',
          say: 'OWS doh-MEEN-goos EH-oo dees-KAN-soo',
          means: 'On Sundays I rest.',
        },
      },
      {
        solve: {
          title: 'How long is the trip?',
          prompt: 'The schedule says: Partida 14h15, Chegada 17h45. How many minutes does the trip take?',
          answer: 210,
          unit: 'minutes',
          hints: ['From 14h15 to 17h15 is three hours, which is 180 minutes.', 'From 17h15 to 17h45 is 30 minutes more.'],
          solution: '14h15 to 17h15 is 3 hours = 180 minutes. 17h15 to 17h45 is 30 more. 180 + 30 = 210 minutes.',
          after: 'Duzentos e dez minutos. Three and a half hours of conversation on the bus.',
        },
      },
      {
        say: 'Check your own answer: say the time two ways, 24-hour and spoken. If they disagree, you subtracted wrong.',
      },
      {
        say: 'Subtraction is how you find a trip’s length. Count the whole hours first, then the extra minutes, and add the two.',
      },
      {
        listen: {
          text: 'O ônibus sai às quinze e quarenta.',
          ask: 'When does the bus leave?',
          replies: ['At 3:40 p.m.', 'At 5:40 p.m.', 'At 1:40 p.m.'],
          right: 0,
          why: 'Quinze is 15, which is 3 p.m., and quarenta is 40: 3:40 p.m. Dezessete would be five o’clock.',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: I work from Monday to Friday.',
          accept: [
            'Eu trabalho de segunda a sexta.',
            'eu trabalho de segunda a sexta',
            'trabalho de segunda a sexta',
            'Trabalho de segunda a sexta-feira.',
            'Eu trabalho de segunda a sexta-feira.',
          ],
          hint: 'de segunda …',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: The bus leaves at eight.',
          accept: ['O ônibus sai às oito.', 'o ônibus sai às oito', 'o onibus sai as oito', 'O ônibus sai às oito horas.'],
          hint: 'sai às …',
        },
      },
      {
        explain: {
          ask: 'Explain how to say the time 17h30 out loud, and when to use à or às for at what time.',
          look: ['subtract', 'doze', 'às', 'à uma'],
          model: 'Subtract 12 from 17 to get five: cinco e meia da tarde. For at what time, use às with plural hours (às cinco) and à only for one o’clock (à uma).',
        },
      },
      { pause: 'Perguntas? Ask me about the 24-hour clock, à and às, or the days. Hold V to talk, or type it.' },
      {
        say: 'Practice with something real: next time you see a bus or train timetable, read three times out loud in Portuguese. Subtract twelve in your head.',
      },
    ],
    recap: [
      'Schedules use 24 hours; subtract 12 for the afternoon: 14h30 is duas e meia da tarde.',
      'É uma hora, São duas horas. À uma, but às duas, às três.',
      'Na segunda, no sábado for one day; aos domingos for every Sunday; de segunda a sexta for a range.',
      'Trip time is the difference between the two times: count whole hours first, then minutes.',
    ],
    words: [
      { term: 'a partida', means: 'departure', say: 'ah par-CHEE-duh' },
      { term: 'a chegada', means: 'arrival', say: 'ah sheh-GAH-duh' },
      { term: 'da manhã', means: 'in the morning', say: 'dah mahn-YUH (nasal)' },
      { term: 'da tarde', means: 'in the afternoon', say: 'dah TAR-jee' },
      { term: 'da noite', means: 'at night', say: 'dah NOY-chee' },
      { term: 'meio-dia', means: 'noon', say: 'MAY-oo JEE-uh' },
      { term: 'meia-noite', means: 'midnight', say: 'MAY-uh NOY-chee' },
      { term: 'a que horas?', means: 'at what time?', say: 'ah kee OH-rahs' },
      { term: 'de segunda a sexta', means: 'Monday to Friday', say: 'jee seh-GOON-duh ah SEHS-tuh' },
      { term: 'aos domingos', means: 'on Sundays', say: 'OWS doh-MEEN-goos' },
      { term: 'descansar', means: 'to rest', say: 'dees-kan-SAR' },
    ],
    homework: {
      deed: 'Read a real timetable in Portuguese and plan your own week',
      how: '1. Find a real Brazilian bus or flight timetable online (search “horários de ônibus São Paulo Rio”).\n2. Pick three trips and write each one: Parte às quatorze e quinze. Chega às dezessete e quarenta e cinco. Write the trip’s length in minutes.\n3. Write a week for yourself, Monday to Sunday, with one activity and one time per day: Na segunda eu estudo às oito da noite.\n4. Read the six sentences aloud and keep the page.',
    },
  },
  {
    id: 'port102-8',
    title: 'Practice: regular verbs, questions and não',
    minutes: 13,
    goals: [
      'Conjugate regular -ar, -er and -ir verbs for eu, você, nós and eles',
      'Ask yes-or-no questions and answer with the verb',
      'Spot and fix the usual verb mistakes in your own sentences',
    ],
    steps: [
      {
        say: 'Oi! You met the three verb patterns in Lesson 4. Today you drill them on new verbs and on the mistakes people really make.',
        board: {
          title: 'PORT 102 · Lesson 8: Practice',
          lines: ['Stem + ending, every time', 'New verbs: beber, escrever, partir…', 'Questions and não', 'Catching your own mistakes'],
        },
      },
      {
        say: 'First, more verbs, same pattern. Ar: cozinhar, caminhar, chegar. Er: beber, escrever, vender. Ir: partir, assistir, abrir.',
        board: {
          title: 'New verbs, same pattern',
          lines: [
            '-ar: cozinhar, caminhar, chegar',
            '-er: beber, escrever, vender',
            '-ir: partir, assistir, abrir',
            'Stem + eu -o · você -a / -e · nós -amos / -emos / -imos',
          ],
        },
      },
      {
        say: 'Take beber, to drink. The stem is beb-. Eu bebo, você bebe, nós bebemos, eles bebem. Now partir, to leave: parto, parte, partimos, partem.',
      },
      {
        phrase: {
          text: 'Eu bebo água todo dia.',
          say: 'EH-oo BEH-boo AH-gwuh TOH-doo JEE-uh',
          means: 'I drink water every day.',
        },
      },
      {
        say: 'Assistir, in Brazil, is also to watch TV or a series: Eu assisto série à noite. Casual speech drops the little word that formal writing adds.',
      },
      {
        phrase: { text: 'Nós partimos às oito.', say: 'nohs par-CHEE-moos ahs OY-too', means: 'We leave at eight.' },
      },
      {
        phrase: { text: 'Vocês bebem café?', say: 'voh-SEHS BEH-bayn kah-FEH', means: 'Do you all drink coffee?' },
      },
      {
        speak: { text: 'Ela escreve um e-mail.', say: 'EH-luh ehs-KREH-vee oong ee-MAY-oo', means: 'She writes an e-mail.' },
      },
      {
        say: 'The most common mistake is the wrong ending. Eu fala is wrong: eu always ends in -o, so eu falo. Say who it is, then check the ending.',
      },
      {
        check: {
          ask: 'Which sentence is correct?',
          replies: ['Eu escreve um e-mail.', 'Eu escrevo um e-mail.', 'Eu escrevem um e-mail.'],
          right: 1,
          why: 'Eu always takes -o, so escrevo. Escreve is for você, ele or ela, and escrevem is plural.',
        },
      },
      {
        speak: {
          text: 'Nós bebemos café de manhã.',
          say: 'nohs beh-BAY-moos kah-FEH jee mahn-YUH',
          means: 'We drink coffee in the morning.',
        },
      },
      {
        say: 'The second mistake is mixing the nós endings. Ar verbs take -amos, but er verbs take -emos and ir verbs take -imos. Falamos, bebemos, partimos.',
      },
      {
        say: 'A question keeps the same words and your voice rises: Você trabalha aos sábados? Answer yes with the verb: Trabalho. For no, add não: Não trabalho.',
        board: {
          title: 'Questions and answers',
          lines: [
            'Você trabalha aos sábados?',
            'Trabalho. / Sim, trabalho. — Yes.',
            'Não trabalho. / Não, não trabalho. — No.',
            'Vocês bebem café? — Bebemos. / Não bebemos.',
            'Onde você trabalha? — Trabalho em…',
          ],
        },
      },
      {
        phrase: {
          text: 'Você trabalha aos sábados?',
          say: 'voh-SEH trah-BAH-lyuh OWS SAH-bah-doos',
          means: 'Do you work on Saturdays?',
        },
      },
      {
        speak: {
          text: 'Não, não trabalho aos sábados.',
          say: 'NOW, NOW trah-BAH-lyoo OWS SAH-bah-doos',
          means: 'No, I don’t work on Saturdays.',
        },
      },
      {
        say: 'Third, spelling. In the present the stem stays put: chego, chega, chegamos. Only almoçar needs care: ç stays before a, o and u, as in almoço.',
        board: {
          title: 'Spelling to watch',
          lines: [
            'chegar: chego, chega, chegamos',
            'almoçar: almoço, almoça, almoçamos',
            'Stem fal-, beb-, part- never changes',
            'eles: -am (ar), -em (er, ir)',
            'falam, bebem, partem',
          ],
        },
      },
      {
        check: {
          ask: 'Complete: “Vocês ___ café de manhã?” (beber)',
          replies: ['bebe', 'bebem', 'bebemos'],
          right: 1,
          why: 'Vocês takes the plural -em for an er verb: bebem. Bebe is for você and bebemos is nós.',
        },
      },
      {
        say: 'Practice tip: keep a card with one verb of each family. When a new verb appears, ask which card it belongs on, and copy that pattern.',
      },
      {
        say: 'Do not translate word by word from English. Portuguese does not need I do or you do, so do you work? is just Você trabalha?',
      },
      {
        say: 'One last check. After you write a verb, cover the ending and ask who is doing it. If you cannot tell from the ending alone, the ending is wrong.',
      },
      {
        solve: {
          title: 'Pick the form',
          prompt: 'Type the correct form. Nós ___ o ônibus às oito. (pegar, to catch, an -ar verb)',
          answer: 'pegamos',
          accept: ['nós pegamos', 'nos pegamos'],
          hints: ['Pegar is an -ar verb, so the stem is peg-.', 'Nós takes -amos. Stem peg- plus -amos.'],
          solution: 'Pegar is an -ar verb with the stem peg-. Nós takes -amos: pegamos. Nós pegamos o ônibus às oito.',
          after: 'Pegamos. You caught that one.',
        },
      },
      {
        listen: {
          text: 'Eles escrevem e bebem café.',
          ask: 'What do they do?',
          replies: ['They write and drink coffee', 'They sell coffee', 'They leave early'],
          right: 0,
          why: 'Escrevem is they write and bebem is they drink. Sell would be vendem and leave would be partem.',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: I drink water every day.',
          accept: [
            'Eu bebo água todo dia.',
            'eu bebo água todo dia',
            'bebo água todo dia',
            'Eu bebo água todos os dias.',
            'Bebo água todos os dias.',
          ],
          hint: 'Bebo …',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: Do you work on Saturdays? (você)',
          accept: ['Você trabalha aos sábados?', 'você trabalha aos sábados', 'trabalha aos sábados', 'Você trabalha no sábado?'],
          hint: 'Você trabalha …',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: We leave at eight.',
          accept: [
            'Nós partimos às oito.',
            'nós partimos às oito',
            'partimos às oito',
            'A gente parte às oito.',
            'Nós partimos às oito horas.',
          ],
          hint: 'Partimos …',
        },
      },
      {
        note: {
          prompt: 'Write six sentences about your week, two with an -ar verb, two with -er and two with -ir. Then cover each ending and ask who is doing it.',
          example: 'Eu caminho todo dia. Nós bebemos café. Eles partem às oito.',
        },
      },
      { pause: 'Perguntas? Ask me about any verb, an ending or a spelling. Hold V to talk, or type it.' },
      {
        say: 'Well done. You can say what you do, ask what others do and fix your own slips. That is the end of the practice unit. Next, Portuguese at work.',
      },
    ],
    recap: [
      'Stem plus ending: eu -o, você -a or -e, nós -amos, -emos or -imos, eles -am or -em.',
      'Beber, escrever, vender, partir, assistir and abrir follow the same pattern as falar and comer.',
      'A question keeps the same words and a rising voice; answer with the verb: Trabalho. Or Não trabalho.',
      'Check your own verbs: who is doing it, then the ending; watch chego and almoço for spelling.',
    ],
    words: [
      { term: 'beber', means: 'to drink', say: 'beh-BEHR' },
      { term: 'escrever', means: 'to write', say: 'ehs-kreh-VEHR' },
      { term: 'vender', means: 'to sell', say: 'ven-DEHR' },
      { term: 'partir', means: 'to leave', say: 'par-CHEER' },
      { term: 'assistir', means: 'to watch', say: 'ah-sees-CHEER' },
      { term: 'cozinhar', means: 'to cook', say: 'koh-zeen-YAR' },
      { term: 'caminhar', means: 'to walk', say: 'kah-meen-YAR' },
      { term: 'chegar', means: 'to arrive', say: 'sheh-GAR' },
      { term: 'pegar', means: 'to catch, to take', say: 'peh-GAR' },
      { term: 'todo dia', means: 'every day', say: 'TOH-doo JEE-uh' },
      { term: 'descansar', means: 'to rest', say: 'dees-kan-SAR' },
    ],
    homework: {
      deed: 'Write and fix ten verb sentences about your own week',
      how: '1. Write ten sentences about your week with ten different regular verbs: three -ar, three -er, three -ir and one more. Use eu in four, nós or a gente in two, and eles in two.\n2. Check each one: who is doing it, then the ending. Fix any mistakes and keep a note of what you fixed.\n3. Turn three of them into questions and answer them: Você caminha todo dia? Caminho.\n4. Read all ten aloud and keep the page.',
    },
  },
  {
    id: 'port102-9',
    title: 'On the job: welcome a Brazilian client or guest',
    minutes: 12,
    goals: [
      'Greet a visitor, ask a name and spell it back',
      'Take and read out an e-mail address and a phone number',
      'Write a short message to a Brazilian contact',
    ],
    steps: [
      {
        say: 'Oi! Welcome to Unit 3. Now Portuguese does a job. Today you work at a front desk. Carlos Lima, a supplier from Campinas, has just walked in.',
        board: {
          title: 'PORT 102 · Lesson 9: On the job',
          lines: [
            'Case: a visitor at the front desk',
            'Greeting, name, spelling',
            'E-mail, phone, business card',
            'A short message in Portuguese',
          ],
        },
      },
      {
        say: 'Start warm. Bom dia, seja bem-vindo is good morning, welcome, to a man. To a woman it is seja bem-vinda. Then offer help: Em que posso ajudar?',
        board: {
          title: 'A warm start',
          lines: ['Bom dia! · Boa tarde!', 'Seja bem-vindo! (to a man)', 'Seja bem-vinda! (to a woman)', 'Em que posso ajudar?'],
        },
      },
      {
        say: 'Em que posso ajudar is a set phrase. For now learn it whole, like a greeting. Posso comes from a verb you will study in PORT 103.',
      },
      {
        phrase: {
          text: 'Bom dia! Seja bem-vindo.',
          say: 'bohn JEE-uh! SAY-zhuh bayn-VEEN-doo',
          means: 'Good morning! Welcome.',
        },
      },
      { phrase: { text: 'Em que posso ajudar?', say: 'ayn kee POH-soo ah-zhoo-DAR', means: 'How can I help?' } },
      { speak: { text: 'Seja bem-vinda!', say: 'SAY-zhuh bayn-VEEN-duh', means: 'Welcome! (to a woman)' } },
      {
        say: 'Next, the name. You know Qual é o seu nome? Add the last name: Qual é o seu sobrenome? Then check the spelling: Como se escreve?',
        board: {
          title: 'Names at the desk',
          lines: [
            'Qual é o seu nome?',
            'Qual é o seu sobrenome?',
            'Como se escreve? — How is it spelled?',
            'Silva: S – I – L – V – A',
            'Read it back to be sure.',
          ],
        },
      },
      { phrase: { text: 'Como se escreve?', say: 'KOH-moo see ehs-KREH-vee', means: 'How do you spell it?' } },
      {
        speak: {
          text: 'Qual é o seu sobrenome?',
          say: 'kwow EH oo SEH-oo soh-bree-NOH-mee',
          means: 'What is your last name?',
        },
      },
      {
        say: 'Spell with the letters from PORT 101: esse, i, ele, vê, a. Always read the name back. A wrong spelling on a badge or a contract is a real mistake.',
      },
      {
        say: 'Three more desk phrases help. Um momento, por favor is one moment, please. Por aqui, por favor is this way, please. Both are polite and short.',
        board: {
          title: 'Desk phrases',
          lines: [
            'Um momento, por favor. — One moment.',
            'Por aqui, por favor. — This way, please.',
            'Obrigado pela visita. — Thanks for visiting.',
            'Smile: it is part of the language',
          ],
        },
      },
      { speak: { text: 'Por aqui, por favor.', say: 'poor ah-KEE, poor fah-VOR', means: 'This way, please.' } },
      {
        say: 'Keep your voice friendly and your pace slow. A visitor who hears a calm greeting in Portuguese, even a simple one, feels welcome at once.',
      },
      {
        say: 'Contact details are next. In an e-mail address, @ is arroba and a dot is ponto. So carlos@exemplo.com is carlos arroba exemplo ponto com.',
        board: {
          title: 'E-mail and phone',
          lines: [
            'carlos@exemplo.com',
            'carlos arroba exemplo ponto com',
            '.com.br — ponto com ponto br',
            'Phone: say each digit, in small groups',
            'nove oito sete seis · quatro três dois um',
          ],
        },
      },
      {
        phrase: {
          text: 'O e-mail é carlos arroba exemplo ponto com.',
          say: 'oo ee-MAY-oo EH KAR-loos ah-HOH-bah eh-ZEM-ploo POHN-too KOHM',
          means: 'The e-mail is carlos@exemplo.com.',
        },
      },
      {
        phrase: {
          text: 'Meu telefone é nove oito sete seis, quatro três dois um.',
          say: 'MEH-oo teh-leh-FOH-nee EH NOH-vee OY-too SEH-chee SAYS, KWAH-troo TRAYS DOYSS OON',
          means: 'My phone is 9876 4321.',
        },
      },
      {
        check: {
          ask: 'How do you say carlos@exemplo.com.br out loud?',
          replies: [
            'carlos arroba exemplo ponto com ponto br',
            'carlos ponto exemplo arroba com br',
            'carlos arroba exemplo com ponto br',
          ],
          right: 0,
          why: 'Say arroba for @ and ponto for each dot: arroba exemplo, ponto com, ponto br. The other orders swap the pieces.',
        },
      },
      {
        say: 'In Brazil, WhatsApp is the normal tool for work messages as well as friends. Many businesses give a WhatsApp number on the card as well as an e-mail.',
      },
      {
        say: 'The business card, o cartão de visita, usually lists nome, empresa, cargo, telefone and e-mail. Cargo is job title. Asking to copy it is polite.',
      },
      {
        say: 'Ethics at the desk: ask how someone likes to be called, keep their phone and e-mail to yourself, and never post their details publicly without asking.',
      },
      {
        check: {
          ask: 'A visitor gives you his phone number. What is the right thing to do with it?',
          replies: ['Post it in the company chat group', 'Use it only for the visit, and keep it private', 'Give it to a friend who asks'],
          right: 1,
          why: 'Contact details are private. You use them for the reason they were given, and you do not share them without permission.',
        },
      },
      {
        listen: {
          text: 'Meu e-mail é maria arroba exemplo ponto com ponto br.',
          ask: 'What is her e-mail?',
          replies: ['maria@exemplo.com.br', 'maria.exemplo@com.br', 'maria@exemplo.br.com'],
          right: 0,
          why: 'Arroba is @, then exemplo, ponto com, ponto br: maria@exemplo.com.br.',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: What is your last name?',
          accept: ['Qual é o seu sobrenome?', 'qual é o seu sobrenome', 'qual o seu sobrenome', 'Qual é seu sobrenome?'],
          hint: 'Qual é …',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: Welcome! (to a woman)',
          accept: ['Seja bem-vinda!', 'seja bem-vinda', 'Bem-vinda!', 'bem-vinda'],
          hint: 'Seja …',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: How do you spell it?',
          accept: ['Como se escreve?', 'como se escreve', 'Como se escreve isso?', 'Como escreve?'],
          hint: 'Como se …',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'A message to Carlos',
          prompt: 'You are Maria, at the front desk. Write a short WhatsApp message in Portuguese to Carlos Lima: greet him, say who you are, say his reunião is às dez, na sala dois, and welcome him.',
          starter: 'Hello Carlos, your meeting is at ten.',
          tests: [
            { name: 'Greets him (Olá or Bom dia)', uses: 'Ol[aá]|Bom dia', flags: 'i' },
            { name: 'Says reunião', uses: 'reuni[aã]o', flags: 'i' },
            { name: 'Gives the time (às dez)', uses: '[aà]s dez|10 ?h', flags: 'i' },
            { name: 'Names the room (sala)', uses: 'sala', flags: 'i' },
            { name: 'No English left', lacks: 'meeting|hello|your', flags: 'i' },
            { name: 'About 12 to 45 words', words: [12, 45] },
          ],
          hints: [
            'Start with Olá, Carlos! Then say who you are: Aqui é a Maria, da recepção.',
            'Sua reunião é às dez, na sala dois. End with Seja bem-vindo!',
          ],
          solution: 'Olá, Carlos! Aqui é a Maria, da recepção. Sua reunião é às dez, na sala dois. Seja bem-vindo!',
          review: 'Look for a greeting, who she is, the time with às, the room, and a welcome. Plain, polite and short.',
          after: 'That message is ready to send. A Brazilian client would be glad to get it.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you would say to a visitor in the first minute at a front desk, in Portuguese.',
          example: 'Bom dia! Seja bem-vindo. Em que posso ajudar?',
        },
      },
      {
        pause: 'Perguntas? Ask me about greetings, spelling aloud, e-mail or WhatsApp at work. Hold V to talk, or type it.',
      },
      {
        say: 'You can now welcome a Brazilian visitor, take their details and tell them where to go. That is a real job skill. Keep the greeting short and warm.',
      },
    ],
    recap: [
      'Greet warmly: Bom dia, seja bem-vindo (or bem-vinda). Then Em que posso ajudar?',
      'Ask Qual é o seu sobrenome? and Como se escreve? Then read it back.',
      'In an e-mail, @ is arroba and a dot is ponto. Say phone numbers in small groups of digits.',
      'Contact details are private: use them for the visit and never share them without asking.',
    ],
    words: [
      { term: 'seja bem-vindo', means: 'welcome (to a man)', say: 'SAY-zhuh bayn-VEEN-doo' },
      { term: 'seja bem-vinda', means: 'welcome (to a woman)', say: 'SAY-zhuh bayn-VEEN-duh' },
      { term: 'o sobrenome', means: 'last name', say: 'oo soh-bree-NOH-mee' },
      { term: 'como se escreve?', means: 'how is it spelled?', say: 'KOH-moo see ehs-KREH-vee' },
      { term: 'o cartão de visita', means: 'business card', say: 'oo kar-TOW jee vee-ZEE-tuh' },
      { term: 'o e-mail', means: 'e-mail', say: 'oo ee-MAY-oo' },
      { term: 'arroba', means: 'the @ sign', say: 'ah-HOH-bah' },
      { term: 'ponto', means: 'dot, point', say: 'POHN-too' },
      { term: 'o telefone', means: 'telephone', say: 'oo teh-leh-FOH-nee' },
      { term: 'a reunião', means: 'meeting', say: 'ah hay-oo-nee-OW' },
      { term: 'a recepção', means: 'front desk', say: 'ah heh-sep-SOW' },
      { term: 'a empresa', means: 'company', say: 'ah ayn-PREH-zuh' },
    ],
    homework: {
      deed: 'Write a Portuguese welcome and a contact card for a pretend visitor',
      how: '1. Imagine a Brazilian visitor named Ana Souza arriving at a place you know: your workplace, school office or club.\n2. Write the exchange: greeting, Em que posso ajudar?, her name and last name, and Como se escreve?\n3. Make a contact card for her with nome, empresa, telefone and e-mail, and write how you would say the e-mail and phone aloud, with arroba and ponto.\n4. Write a three-sentence WhatsApp message like the one in class. Say it all aloud once and keep the page. Use made-up details, not a real person’s.',
    },
  },
  {
    id: 'port102-10',
    title: 'On the job: take an order and ask about allergies',
    minutes: 14,
    goals: [
      'Take and read back an order on a comanda',
      'Ask about allergies and pass the answer on correctly',
      'Add up a bill with a 10% service charge',
    ],
    steps: [
      {
        say: 'Oi! Today you work a Saturday shift at a juice bar. A customer is ordering, and one thing matters more than the order: allergies.',
        board: {
          title: 'PORT 102 · Lesson 10: On the job',
          lines: [
            'Case: an order and an allergy',
            'Comanda, cardápio, a read-back',
            'Você tem alguma alergia?',
            'Totals with 10% service',
          ],
        },
      },
      {
        say: 'A comanda is the order slip. At many Brazilian places you get one when you sit, and the staff write each item on it. The cardápio is the menu.',
      },
      {
        say: 'Take the order with what you know: Vai querer o quê? is what will you have. The customer says Eu queria dois sucos e um pão de queijo, por favor.',
      },
      {
        phrase: { text: 'O que você vai querer?', say: 'oo kee voh-SEH vigh keh-REHR', means: 'What will you have?' },
      },
      {
        phrase: {
          text: 'Você tem alguma alergia?',
          say: 'voh-SEH TAYN ow-GOO-muh ah-lehr-ZHEE-uh',
          means: 'Do you have any allergies?',
        },
      },
      {
        speak: {
          text: 'Você tem alguma alergia?',
          say: 'voh-SEH TAYN ow-GOO-muh ah-lehr-ZHEE-uh',
          means: 'Do you have any allergies?',
        },
      },
      {
        say: 'Ask every time, before the order is made. An allergy is not a preference. A customer may say Sou alérgico a amendoim: I am allergic to peanuts.',
        board: {
          title: 'Allergy words',
          lines: [
            'Sou alérgico a amendoim. (man)',
            'Sou alérgica a leite. (woman)',
            'amendoim · leite · ovo · camarão',
            'castanhas — tree nuts · glúten — gluten',
            'sem amendoim — without peanuts',
          ],
        },
      },
      {
        phrase: {
          text: 'Sou alérgica a amendoim.',
          say: 'soh ah-LEHR-zhee-kuh ah ah-men-DWEEN',
          means: 'I am allergic to peanuts.',
        },
      },
      {
        say: 'Be honest about what you do not know. If you are not sure something has peanuts, do not guess. Say Não tenho certeza, eu pergunto para a cozinha.',
        board: {
          title: 'Never guess',
          lines: [
            'Não tenho certeza. — I’m not sure.',
            'Eu pergunto para a cozinha.',
            'A paçoca contém amendoim.',
            'contém — it contains',
            'Sem amendoim, por favor.',
          ],
        },
      },
      {
        speak: {
          text: 'Não tenho certeza. Eu pergunto para a cozinha.',
          say: 'NOW TEN-yoo sehr-TEH-zuh. EH-oo pehr-GOON-too PAH-ruh ah koh-ZEEN-yuh',
          means: 'I’m not sure. I’ll ask the kitchen.',
        },
      },
      {
        check: {
          ask: 'A customer says “Sou alérgico a amendoim.” You are not sure whether the paçoca has any. What do you do?',
          replies: ['Say it is probably fine', 'Say you are not sure and ask the kitchen', 'Say nothing and take the order'],
          right: 1,
          why: 'With an allergy you never guess. Não tenho certeza, eu pergunto para a cozinha is exactly the honest answer, and it protects the customer.',
        },
      },
      {
        say: 'Write the allergy on the comanda in clear capitals: SEM AMENDOIM. Then say it to the cook too. Two ways, so it is never lost.',
      },
      {
        say: 'Menu words: suco, vitamina, coxinha. A vitamina is usually fruit blended with milk; a suco usually is not. That matters for milk, so ask.',
      },
      {
        say: 'Learn the allergy words as a small set, not one by one: amendoim, leite, ovo, camarão, castanhas, glúten. Say them aloud until none makes you stop.',
      },
      {
        speak: {
          text: 'Sem amendoim, por favor.',
          say: 'SAYN ah-men-DWEEN, poor fah-VOR',
          means: 'Without peanuts, please.',
        },
      },
      {
        say: 'At the till, say the total clearly and slowly: São cinquenta reais. Do not rush a customer, least of all one who has told you about an allergy.',
      },
      {
        say: 'A calm, slow, clear voice is always right in an allergy case. Practice saying the allergy sentences until they are automatic.',
      },
      {
        say: 'Read the order back before you leave: Então são dois sucos e um pão de queijo, sem amendoim. É isso? The customer says É isso, or corrects you.',
        board: {
          title: 'Read it back',
          lines: [
            'Então são dois sucos e um pão de queijo.',
            'Sem amendoim.',
            'É isso? — Is that it?',
            'É isso mesmo. — That’s right.',
            'Não, é um suco só. — No, just one juice.',
          ],
        },
      },
      {
        phrase: {
          text: 'Então são dois sucos. É isso?',
          say: 'EN-tow sow DOYSS SOO-koos. EH EE-soo',
          means: 'So that is two juices. Is that right?',
        },
      },
      {
        check: {
          ask: 'Which phrase checks that the order is right?',
          replies: ['É isso?', 'Quanto é?', 'Boa noite.'],
          right: 0,
          why: 'É isso? asks whether that is it, which is how you check an order. Quanto é? asks the price, and boa noite is a greeting.',
        },
      },
      {
        lab: {
          title: 'A Saturday order with an allergy',
          at: 1,
          intro: 'Come over to the juice bar. I will be the customer. You are behind the counter with a comanda in hand.',
          steps: [
            {
              do: 'Greet and ask the order',
              ask: 'Which question takes the order?',
              replies: ['O que você vai querer?', 'Quanto é?', 'Como se escreve?'],
              right: 0,
              why: 'O que você vai querer? asks what they will have. Quanto é? is the price and como se escreve? is for spelling.',
            },
            {
              do: 'Ask about allergies',
              ask: 'Which question asks about allergies?',
              replies: ['Você tem alguma alergia?', 'Você tem irmãos?', 'Você tem uma conta?'],
              right: 0,
              why: 'Alergia is allergy. Irmãos is siblings and conta is the bill, so the others ask something else.',
            },
            {
              do: 'Hear the answer',
              see: 'She says, “Sou alérgica a amendoim.” You write SEM AMENDOIM at the top of the comanda and underline it.',
            },
            {
              do: 'Check the paçoca',
              ask: 'She points at the paçoca and asks if it is safe. What do you say?',
              replies: ['Não tenho certeza. Eu pergunto para a cozinha.', 'Acho que sim.', 'Tem um pouco, mas não faz mal.'],
              right: 0,
              why: 'You do not guess about an allergy. Say you are not sure and ask the kitchen. The others are risky: acho que sim is “I think so”.',
            },
            {
              do: 'Read the order back',
              see: 'You say, “Então são dois sucos de maracujá, sem amendoim. É isso?” She smiles: “É isso mesmo.” The slip goes to the kitchen.',
            },
          ],
          record: 'Write the comanda you wrote, with the allergy clearly marked, in Portuguese.',
          after: 'That is how a careful server works. The allergy was asked, written, checked and said twice.',
        },
      },
      {
        solve: {
          title: 'The bill with service',
          prompt: 'A comanda reads: 3 sucos a R$ 12 cada e 2 coxinhas a R$ 7 cada. The bill adds 10% de serviço. How many reais is the total?',
          answer: 55,
          unit: 'reais',
          hints: [
            'Three juices at 12 each is 3 × 12. Two coxinhas at 7 each is 2 × 7.',
            '36 + 14 = 50. Ten percent of 50 is 5. Add it.',
          ],
          solution: '3 × 12 = 36 and 2 × 7 = 14. 36 + 14 = 50. Ten percent of 50 is 5, so 50 + 5 = 55 reais.',
          after: 'Cinquenta e cinco reais. Service is usually shown on the bill, and many places make it optional.',
        },
      },
      {
        listen: {
          text: 'Sem leite, por favor.',
          ask: 'What does the customer ask for?',
          replies: ['No milk', 'More milk', 'A glass of water'],
          right: 0,
          why: 'Sem is without, and leite is milk, so no milk. More would be mais leite.',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: Do you have any allergies?',
          accept: ['Você tem alguma alergia?', 'você tem alguma alergia', 'tem alguma alergia', 'Tem alguma alergia?'],
          hint: 'Você tem alguma …',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: Without peanuts, please.',
          accept: ['Sem amendoim, por favor.', 'sem amendoim, por favor', 'sem amendoim por favor', 'Sem amendoim.'],
          hint: 'Sem …',
        },
      },
      {
        explain: {
          ask: 'Explain what you do, step by step, when a customer tells you about a food allergy.',
          look: ['ask', 'write', 'kitchen', 'read back'],
          model: 'Ask about allergies before the order. Write the allergy on the comanda, tell the kitchen, never guess (say you are not sure and ask), and read the order back.',
        },
      },
      {
        pause: 'Perguntas? Ask me about allergy words, the comanda or how to say a total. Hold V to talk, or type it.',
      },
      {
        say: 'You took the order, kept the customer safe and checked the bill. Remember: the allergy is the first thing, not the last. Obrigado, and bom trabalho.',
      },
    ],
    recap: [
      'Ask Você tem alguma alergia? every time, before the order is made, and write the answer on the comanda.',
      'Never guess about an allergy: Não tenho certeza, eu pergunto para a cozinha.',
      'Read the order back with É isso? before it goes to the kitchen.',
      'A bill may add 10% de serviço: find the subtotal, take ten percent, add it.',
    ],
    words: [
      { term: 'a comanda', means: 'order slip', say: 'ah koh-MAN-duh' },
      { term: 'o cardápio', means: 'menu', say: 'oo kar-DAH-pyoo' },
      { term: 'a alergia', means: 'allergy', say: 'ah ah-lehr-ZHEE-uh' },
      { term: 'alérgico / alérgica', means: 'allergic (m / f)', say: 'ah-LEHR-zhee-koo / ah-LEHR-zhee-kuh' },
      { term: 'o amendoim', means: 'peanut', say: 'oo ah-men-DWEEN' },
      { term: 'o leite', means: 'milk', say: 'oo LAY-chee' },
      { term: 'o ovo', means: 'egg', say: 'oo OH-voo' },
      { term: 'sem', means: 'without', say: 'SAYN (nasal)' },
      { term: 'contém', means: 'it contains', say: 'kohn-TAYN' },
      { term: 'a cozinha', means: 'kitchen', say: 'ah koh-ZEEN-yuh' },
      { term: 'é isso?', means: 'is that right?', say: 'EH EE-soo' },
      { term: 'o serviço', means: 'service charge', say: 'oo sehr-VEE-soo' },
    ],
    homework: {
      deed: 'Write a comanda for a pretend customer with a food allergy',
      how: '1. Pick a real Brazilian menu online (search “cardápio” for a lanchonete or padaria) and choose a pretend customer who is allergic to one food, such as peanuts or milk.\n2. Write the whole exchange in Portuguese: the order, Você tem alguma alergia?, the answer, and one thing you are not sure of (Não tenho certeza).\n3. Write the comanda: the items, the allergy marked in capitals, and the read-back sentence ending in É isso?\n4. Add up the bill with prices from the menu and a 10% service line. Keep the page. This is practice only: never advise a real person about their allergy.',
    },
  },
  {
    id: 'port102-11',
    title: 'On the job: confirm a meeting in Brasília time',
    minutes: 13,
    goals: [
      'Propose and confirm a meeting by e-mail in Portuguese',
      'Convert a meeting time between a U.S. city and Brasília',
      'Say the day, the 24-hour time and the time zone clearly',
    ],
    steps: [
      {
        say: 'Oi! Your manager asks you to confirm a Tuesday meeting with Carlos in São Paulo. Today you write the e-mail, with the right day, hour and time zone.',
        board: {
          title: 'PORT 102 · Lesson 11: On the job',
          lines: [
            'Case: confirm a meeting abroad',
            'E-mail: Olá, Confirmo, Atenciosamente',
            'Brasília time and the clock',
            'Time zones: say which one',
          ],
        },
      },
      {
        say: 'Choose words by the reader. Olá, Carlos is friendly and normal at work. For a very formal first contact, Prezado Carlos is the old-style greeting.',
        board: {
          title: 'Greeting and closing',
          lines: [
            'Olá, Carlos! — normal at work',
            'Prezado Carlos, — more formal',
            'Obrigado! (man) · Obrigada! (woman)',
            'Atenciosamente, — formal sign-off',
            'Abraço, — friendlier',
          ],
        },
      },
      {
        say: 'Start with the request. Eu queria marcar uma reunião na terça-feira. Marcar is to schedule, a regular -ar verb. Queria keeps it polite.',
      },
      {
        phrase: {
          text: 'Eu queria marcar uma reunião na terça-feira.',
          say: 'EH-oo keh-REE-uh mar-KAR OO-muh hay-oo-nee-OW nah TEHR-sah FAY-rah',
          means: 'I would like to schedule a meeting on Tuesday.',
        },
      },
      {
        say: 'To confirm, use the verb confirmar in the eu form: Confirmo a reunião de terça-feira, às dez horas. Short, clear, with day and time.',
        board: {
          title: 'Confirming',
          lines: [
            'Confirmo a reunião de terça-feira.',
            'às dez horas · às quatorze horas',
            'horário de Brasília · horário de Nova York',
            'Mando o convite hoje.',
            'Obrigado! · Atenciosamente,',
          ],
        },
      },
      {
        phrase: {
          text: 'Confirmo a reunião de terça-feira.',
          say: 'kohn-FEER-moo ah hay-oo-nee-OW jee TEHR-sah FAY-rah',
          means: 'I confirm the meeting on Tuesday.',
        },
      },
      {
        phrase: {
          text: 'Obrigado pela atenção.',
          say: 'oh-bree-GAH-doo PEH-lah ah-ten-SOW',
          means: 'Thank you for your attention.',
        },
      },
      {
        speak: { text: 'Atenciosamente, Maria.', say: 'ah-ten-see-oh-zah-MEN-chee, mah-REE-uh', means: 'Sincerely, Maria.' },
      },
      {
        speak: {
          text: 'Mando o convite hoje.',
          say: 'MAN-doo oo kohn-VEE-chee OH-zhee',
          means: 'I’ll send the invitation today.',
        },
      },
      {
        say: 'Put the day first, then the hour, then the zone: terça-feira, às dez horas, horário de Nova York. Readers look for those three things.',
      },
      {
        say: 'Your manager gave you the meeting. If the day, hour or guests are unclear, ask before you write. A wrong confirmation costs more than a question.',
      },
      {
        say: 'Always say the time zone. São Paulo, Rio and Brasília share one clock, horário de Brasília. Brazil has had no daylight saving time since 2019.',
      },
      {
        say: 'Brasília time is three hours behind UTC all year. New York is five hours behind UTC in winter, so in January it is two hours behind Brasília.',
        board: {
          title: 'A January example',
          lines: [
            'Nova York: 10h da manhã',
            'Brasília: 12h, meio-dia',
            'Brasília is 2 hours ahead of New York in winter',
            'In U.S. summer time the gap is 1 hour',
            'Always check a time converter.',
          ],
        },
      },
      {
        say: 'The U.S. changes clocks in March and November, so the gap moves between one and two hours. Do not memorize it: check a converter and name the zone.',
      },
      {
        check: {
          ask: 'A meeting is at 10h in New York in January. What time is it in Brasília?',
          replies: ['8h', '12h', '13h'],
          right: 1,
          why: 'In winter Brasília is two hours ahead of New York, so 10h becomes 12h. In U.S. summer the gap is one hour, which is why you check.',
        },
      },
      {
        phrase: {
          text: 'Em Brasília são doze horas.',
          say: 'ayn brah-ZEEL-yuh sow DOH-zee OH-rahs',
          means: 'In Brasília it is twelve o’clock.',
        },
      },
      {
        speak: {
          text: 'Às dez horas, horário de Nova York.',
          say: 'ahs DEHSS OH-rahs, oh-RAH-ryoo jee NOH-vuh YORK',
          means: 'At ten, New York time.',
        },
      },
      {
        solve: {
          title: 'Convert the time',
          prompt: 'In January the meeting is at 10h in New York. Brasília is 2 hours ahead. At what hour, on the 24-hour clock, does it start in Brasília? Type the hour number.',
          answer: 12,
          unit: 'h',
          accept: ['12h', 'doze'],
          hints: ['Brasília is ahead, so add hours.', '10 + 2.'],
          solution: 'Brasília is two hours ahead of New York in January. 10 + 2 = 12, so the meeting starts at 12h in Brasília.',
          after: 'Doze horas. A time with a zone is a time nobody gets wrong.',
        },
      },
      {
        say: 'Close politely. Obrigado, then Atenciosamente, a formal sign-off like sincerely. For friendlier work e-mails, Abraço, a hug, is common.',
      },
      {
        check: {
          ask: 'Which closing is the formal one for a work e-mail?',
          replies: ['Atenciosamente,', 'Beijos,', 'Tchau!'],
          right: 0,
          why: 'Atenciosamente is the standard formal sign-off. Beijos and Tchau are friendly or casual.',
        },
      },
      {
        listen: {
          text: 'A reunião é na quarta-feira, às quinze horas, horário de Brasília.',
          ask: 'When is the meeting?',
          replies: ['Tuesday at 3 p.m.', 'Wednesday at 3 p.m., Brasília time', 'Wednesday at 5 p.m., Brasília time'],
          right: 1,
          why: 'Quarta-feira is Wednesday, quinze is 15h, which is 3 p.m., and the time zone is Brasília.',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: I confirm the meeting on Tuesday.',
          accept: [
            'Confirmo a reunião de terça-feira.',
            'confirmo a reunião de terça-feira',
            'Eu confirmo a reunião de terça-feira.',
            'Confirmo a reunião na terça-feira.',
          ],
          hint: 'Confirmo a …',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: At ten, Brasília time.',
          accept: [
            'Às dez horas, horário de Brasília.',
            'às dez horas, horário de Brasília',
            'às dez, horário de Brasília',
            'Às dez, horário de Brasília.',
          ],
          hint: 'Às …',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Confirm the meeting',
          prompt: 'Write the e-mail to Carlos: greet him, confirm the reunião de terça-feira at ten, horário de Nova York, say that in Brasília it is doze horas, say you send the convite today, and sign off.',
          starter: 'Hi Carlos, the meeting is on Tuesday at ten.',
          tests: [
            { name: 'Greets him (Olá, Prezado or Bom dia)', uses: 'Ol[aá]|Prezad|Bom dia', flags: 'i' },
            { name: 'Names terça-feira', uses: 'ter[cç]a', flags: 'i' },
            { name: 'Says the time in Brasília', uses: 'Bras[ií]lia', flags: 'i' },
            { name: 'Says doze', uses: 'doze|12 ?h', flags: 'i' },
            { name: 'Signs off (Obrigado or Atenciosamente)', uses: 'Obrigad|Atenciosamente', flags: 'i' },
            { name: 'No English left', lacks: 'meeting|hello|tuesday', flags: 'i' },
            { name: 'About 20 to 70 words', words: [20, 70] },
          ],
          hints: [
            'Start with Olá, Carlos! Then Confirmo a reunião de terça-feira, às dez horas, horário de Nova York.',
            'Em Brasília são doze horas. Mando o convite hoje. End with Obrigado! and Atenciosamente.',
          ],
          solution: 'Olá, Carlos! Confirmo a reunião de terça-feira, às dez horas, horário de Nova York. Em Brasília são doze horas. Mando o convite do calendário hoje. Obrigado! Atenciosamente, Maria',
          review: 'Look for a greeting, the confirmed day, both times with their zones, the promised invitation and a polite sign-off.',
          after: 'Clear, polite, with both time zones. Carlos will know exactly when to show up.',
        },
      },
      {
        pause: 'Perguntas? Ask me about time zones, confirming a time or how to end an e-mail. Hold V to talk, or type it.',
      },
      {
        note: {
          prompt: 'Write your own confirmation line for a meeting next week: the day, the hour and the time zone, in Portuguese.',
          example: 'Confirmo a reunião de quarta-feira, às catorze horas, horário de Brasília.',
        },
      },
      {
        say: 'Save the calendar invitation with the same day, hour and zone as your e-mail. Two matching records are better than one.',
      },
      {
        say: 'Good. A meeting is only set when both sides read the same day, hour and zone. Say all three, in writing, every time.',
      },
    ],
    recap: [
      'To confirm: Confirmo a reunião de terça-feira, às dez horas. Day, hour and time zone, every time.',
      'Brasília time is UTC−3 all year, with no daylight saving since 2019; the gap with a U.S. city changes, so check a converter.',
      'Convert by adding or subtracting the gap: 10h New York in January is 12h in Brasília.',
      'End with Obrigado and a sign-off: Atenciosamente is formal, Abraço is friendlier.',
    ],
    words: [
      { term: 'marcar', means: 'to schedule', say: 'mar-KAR' },
      { term: 'confirmar', means: 'to confirm', say: 'kohn-feer-MAR' },
      { term: 'mandar', means: 'to send', say: 'man-DAR' },
      { term: 'o convite', means: 'invitation', say: 'oo kohn-VEE-chee' },
      { term: 'o horário', means: 'time, schedule', say: 'oo oh-RAH-ryoo' },
      { term: 'horário de Brasília', means: 'Brasília time', say: 'oh-RAH-ryoo jee brah-ZEEL-yuh' },
      { term: 'hoje', means: 'today', say: 'OH-zhee' },
      { term: 'atenciosamente', means: 'sincerely (formal)', say: 'ah-ten-see-oh-zah-MEN-chee' },
      { term: 'abraço', means: 'hug (friendly sign-off)', say: 'ah-BRAH-soo' },
      { term: 'terça-feira', means: 'Tuesday', say: 'TEHR-sah FAY-rah' },
      { term: 'quarta-feira', means: 'Wednesday', say: 'KWAR-tah FAY-rah' },
    ],
    homework: {
      deed: 'Write a meeting confirmation in Portuguese with two time zones',
      how: '1. Pick a pretend meeting with a Brazilian contact: a day, an hour in your city, and a topic.\n2. Look up the time in São Paulo on a time converter (search “time converter”). Do it for the real date, because daylight saving time can change the gap.\n3. Write the e-mail in Portuguese: greeting, Confirmo a reunião…, both times with their zones, Mando o convite hoje, a sign-off.\n4. Read it aloud once and keep the page. Do not send it to a real person unless you really have such a meeting.',
      link: 'https://www.timeanddate.com/worldclock/converter.html',
    },
  },
  {
    id: 'port102-12',
    title: 'On the job: opening hours, a sign and a shift handoff',
    minutes: 13,
    goals: [
      'Write a sign of opening hours in Portuguese',
      'Hand a shift over to a colleague in clear present-tense sentences',
      'Keep a handoff accurate, short and private',
    ],
    steps: [
      {
        say: 'Oi! You manage a small shop. Two jobs today: a sign with the hours for the door, and a note for the next shift. Both must be clear and correct.',
        board: {
          title: 'PORT 102 · Lesson 12: On the job',
          lines: [
            'Case: a shop, a sign, a handoff',
            'Horário de funcionamento',
            'das nove às dezoito',
            'Handoff: what I did, what is next',
          ],
        },
      },
      {
        say: 'A sign of hours is called horário de funcionamento. It lists the days and the hours: de segunda a sexta, das nove às dezoito horas.',
        board: {
          title: 'A sign on the door',
          lines: [
            'Horário de funcionamento',
            'Segunda a sexta: das 9h às 18h',
            'Sábado: das 9h às 13h',
            'Domingo: fechado',
            'Aberto · Fechado',
          ],
        },
      },
      {
        say: 'For a range of hours use das … às …: das nove às dezoito. Aberto means open and fechado means closed. They are the words on every door.',
      },
      {
        phrase: {
          text: 'Abrimos de segunda a sexta, das nove às dezoito horas.',
          say: 'ah-BREE-moos jee seh-GOON-duh ah SEHS-tuh, dahs NOH-vee ahs dee-ZOY-too OH-rahs',
          means: 'We open Monday to Friday, from nine to six.',
        },
      },
      {
        phrase: { text: 'Fechamos aos domingos.', say: 'feh-SHAH-moos OWS doh-MEEN-goos', means: 'We close on Sundays.' },
      },
      { speak: { text: 'Abrimos às nove.', say: 'ah-BREE-moos ahs NOH-vee', means: 'We open at nine.' } },
      {
        check: {
          ask: 'Which sign says the shop is closed on Sundays?',
          replies: ['Domingo: fechado', 'Domingo: aberto', 'Domingo: das 9h às 18h'],
          right: 0,
          why: 'Fechado means closed. Aberto is open, and an hour range would say it opens that day.',
        },
      },
      {
        say: 'Now the handoff, a passagem de turno. A colleague takes over and needs to know three things: what you did, what is waiting, and who arrives when.',
      },
      {
        say: 'Keep it in short present-tense sentences you already know. Hoje eu abro a loja às oito. Fecho às dezoito horas. A Ana chega às quatorze horas.',
        board: {
          title: 'The handoff note',
          lines: [
            'Hoje eu abro a loja às oito.',
            'Fecho às dezoito horas.',
            'A Ana chega às quatorze horas.',
            'O cliente liga às quinze horas.',
            'Vendemos muitos sucos hoje.',
          ],
        },
      },
      {
        phrase: {
          text: 'A Ana chega às quatorze horas.',
          say: 'ah AH-nuh SHEH-guh ahs kah-TOR-zees OH-rahs',
          means: 'Ana arrives at two p.m.',
        },
      },
      {
        speak: {
          text: 'Hoje eu abro a loja às oito.',
          say: 'OH-zhee EH-oo AH-broo ah LOH-zhuh ahs OY-too',
          means: 'Today I open the shop at eight.',
        },
      },
      {
        say: 'Be accurate. A handoff that says the wrong hour sends someone to a closed door. Write every time on the 24-hour clock, and every day by its name.',
      },
      {
        say: 'Ethics. Keep customers’ names, phone numbers and the day’s cash out of a group chat. A handoff shares what the next person needs, not private details.',
      },
      {
        check: {
          ask: 'Which belongs in a handoff note sent to the whole team?',
          replies: ['The delivery comes at 10h tomorrow', 'A customer’s home address', 'Your friend’s phone number'],
          right: 0,
          why: 'A delivery time is what the next shift needs. A customer’s address and a friend’s phone are private and do not belong in a team message.',
        },
      },
      {
        say: 'Say problems honestly and early: O freezer não funciona. Naming a problem is better than hiding it; the next person can plan around it.',
      },
      {
        say: 'Signs use short words. Empurre and puxe are push and pull, on a door. Atendimento is customer service, and Volto já means back soon.',
        board: {
          title: 'Sign words',
          lines: ['Aberto · Fechado', 'Empurre · Puxe — push · pull', 'Atendimento — customer service', 'Volto já — back soon'],
        },
      },
      { phrase: { text: 'Volto já.', say: 'VOHL-too ZHAH', means: 'I will be right back.' } },
      {
        speak: { text: 'Fecho às dezoito horas.', say: 'FEH-shoo ahs dee-ZOY-too OH-rahs', means: 'I close at six p.m.' },
      },
      {
        say: 'Write the sign large and plain, so it can be read from the street. Days on the left, hours on the right, and the closed day last.',
      },
      {
        say: 'Check the sign against the real hours before you put it up. A wrong sign sends customers to a locked door and costs you their trust.',
      },
      {
        listen: {
          text: 'Abrimos às nove e fechamos às dezessete horas.',
          ask: 'When does the shop open and close?',
          replies: ['Opens at 9, closes at 17h', 'Opens at 7, closes at 19h', 'Opens at 9, closes at 19h'],
          right: 0,
          why: 'Nove is 9, and dezessete is 17 on the 24-hour clock, five in the afternoon. Dezenove would be 19h.',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: We close on Sundays.',
          accept: [
            'Fechamos aos domingos.',
            'fechamos aos domingos',
            'Nós fechamos aos domingos.',
            'Fechamos no domingo.',
            'A gente fecha aos domingos.',
          ],
          hint: 'Fechamos …',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: I open the shop at eight.',
          accept: ['Eu abro a loja às oito.', 'eu abro a loja às oito', 'abro a loja às oito', 'Abro a loja às oito horas.'],
          hint: 'Abro a loja …',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'The handoff note',
          prompt: 'Write a handoff note to the next shift in four to six short sentences: you open the shop at eight, you close at dezoito horas, a colleague arrives às quatorze horas, and one problem you noticed. No customers’ names.',
          starter: 'Hello team, I open the shop at eight. Ana comes at two.',
          tests: [
            { name: 'Says you open (abro or abrimos)', uses: 'abro|abrimos', flags: 'i' },
            { name: 'Says you close (fecho or fechamos)', uses: 'fecho|fechamos', flags: 'i' },
            { name: 'Uses às with a time', uses: '[aà]s (oito|quatorze|catorze|dezoito|\\d)', flags: 'i' },
            { name: 'Names a problem (problema or não funciona)', uses: 'problema|n[aã]o funciona', flags: 'i' },
            { name: 'No English left', lacks: 'hello|team|open|comes', flags: 'i' },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'About 20 to 80 words', words: [20, 80] },
          ],
          hints: [
            'Start with Hoje eu abro a loja às oito. Then Fecho às dezoito horas.',
            'Add A Ana chega às quatorze horas. End with the problem: O freezer não funciona.',
          ],
          solution: 'Hoje eu abro a loja às oito. Fecho às dezoito horas. A Ana chega às quatorze horas. Vendemos muitos sucos. Tem um problema: o freezer não funciona.',
          review: 'Look for clear present-tense sentences, correct 24-hour times with às, and one honest problem named. No private details.',
          after: 'That is a handoff the next shift can act on. It is short, exact and honest.',
        },
      },
      {
        note: {
          prompt: 'Write the opening hours of a place you know as a Portuguese sign: two lines of days and hours, and fechado for one day.',
          example: 'Segunda a sexta: das 9h às 18h. Domingo: fechado.',
        },
      },
      { pause: 'Perguntas? Ask me about signs, hours or the handoff. Hold V to talk, or type it.' },
      {
        say: 'Now you can post the hours and hand the shift over. That is the end of the job unit. Next, your own project, and you will keep what you make.',
      },
    ],
    recap: [
      'A sign of hours uses days and das … às …: Segunda a sexta, das 9h às 18h. Domingo: fechado.',
      'Use the verbs you know for a handoff: abro, fecho, chega, vendemos. One short sentence each.',
      'Write times on the 24-hour clock and days by name, so nobody reads them wrong.',
      'Be honest about problems and keep private details, such as customers’ names and the day’s cash, out of team messages.',
    ],
    words: [
      { term: 'aberto', means: 'open', say: 'ah-BEHR-too' },
      { term: 'fechado', means: 'closed', say: 'feh-SHAH-doo' },
      { term: 'abrir', means: 'to open', say: 'ah-BREER' },
      { term: 'fechar', means: 'to close', say: 'feh-SHAR' },
      { term: 'a loja', means: 'shop', say: 'ah LOH-zhuh' },
      {
        term: 'o horário de funcionamento',
        means: 'opening hours',
        say: 'oo oh-RAH-ryoo jee foon-syoh-nah-MEN-too',
      },
      { term: 'a passagem de turno', means: 'shift handoff', say: 'ah pah-SAH-zhayn jee TOOR-noo' },
      { term: 'a colega', means: 'colleague', say: 'ah koh-LEH-guh' },
      { term: 'chegar', means: 'to arrive', say: 'sheh-GAR' },
      { term: 'o problema', means: 'problem', say: 'oo proh-BLEH-muh' },
      { term: 'funcionar', means: 'to work (a machine)', say: 'foon-syoh-NAR' },
    ],
    homework: {
      deed: 'Write a Portuguese sign of hours and a handoff note for a place you know',
      how: '1. Pick a place you know well: a shop, a library, a gym or a club. Look up its real opening hours.\n2. Write the sign in Portuguese: Horário de funcionamento, the days, the hours with das … às …, and fechado for the day it closes.\n3. Write a handoff note of five short sentences: when you open, when you close, who comes and when, and one problem. Use no private details.\n4. Say the note aloud once, with times on the 24-hour clock. Keep the page.',
    },
  },
  {
    id: 'port102-13',
    title: 'Project: plan your two-minute Portuguese introduction',
    minutes: 12,
    goals: [
      'Choose an audience and a goal for a recorded introduction',
      'Plan twelve sentences in four parts: you, family, food, your day',
      'Record a first baseline to measure your progress',
    ],
    steps: [
      {
        say: 'Oi! Unit 4 is your project. Over four lessons you make one real thing: a two-minute recorded introduction in Portuguese, with a script. You keep it.',
        board: {
          title: 'PORT 102 · Lesson 13: Project',
          lines: [
            'Project: Minha apresentação',
            'Four parts: eu, família, comida, dia',
            'Twelve sentences, about two minutes',
            'Step 1 of 4: plan it',
          ],
        },
      },
      {
        say: 'The four steps are plan, make, check and finish. Today is the plan. A good plan is small: a short introduction you finish beats a long one you drop.',
      },
      {
        say: 'First, who is it for? A Brazilian pen pal, a language partner, a coworker, or a future you. Choose one real listener.',
      },
      {
        say: 'Second, the goal. Write it as a can-do sentence: By the end I can introduce myself, my family, my food and my day, in twelve sentences, clearly.',
        board: {
          title: 'Your plan',
          lines: [
            'Audience: one real listener',
            'Goal: a can-do sentence',
            'Eu: 3 sentences',
            'Família · Comida · Meu dia: 3 each',
            'Total: 12 sentences, ~2 minutes',
          ],
        },
      },
      {
        say: 'Each part uses what you know. Eu: name, age, where you live. Família: ter and meu. Comida: eu queria and what you like. Meu dia: times and verbs.',
        board: {
          title: 'What goes in each part',
          lines: [
            'Eu: Meu nome é… Tenho… anos. Moro em…',
            'Família: tenho… irmãos · minha mãe',
            'Comida: eu gosto de… · eu queria…',
            'Meu dia: acordo às… · trabalho… · janto…',
          ],
        },
      },
      {
        say: 'Pick words you can already say. If a sentence needs something you have not learned, change the sentence, not your level.',
      },
      { say: 'Name the listener in your head and imagine saying it to them. A real person in mind makes the sentences simpler and warmer.' },
      {
        phrase: {
          text: 'Oi! Meu nome é Maria e eu tenho vinte e cinco anos.',
          say: 'OH-ee! MEH-oo NOH-mee EH mah-REE-uh ee EH-oo TEN-yoo VEEN-chee ee SEEN-koo AH-noos',
          means: 'Hi! My name is Maria and I am twenty-five.',
        },
      },
      {
        phrase: { text: 'Eu moro em Chicago.', say: 'EH-oo MOH-roo ayn shee-KAH-goo', means: 'I live in Chicago.' },
      },
      {
        phrase: {
          text: 'Eu tenho dois irmãos e uma irmã.',
          say: 'EH-oo TEN-yoo DOYSS eer-MOWS ee OO-muh eer-MUH',
          means: 'I have two brothers and a sister.',
        },
      },
      {
        phrase: {
          text: 'Eu gosto de suco de manga.',
          say: 'EH-oo GOH-stoo jee SOO-koo jee MAN-guh',
          means: 'I like mango juice.',
        },
      },
      {
        say: 'Gosto de is I like, as in Eu gosto de suco. It is a handy chunk for your food part. You will study it properly later; use it as a set phrase for now.',
      },
      {
        speak: { text: 'Oi! Meu nome é Maria.', say: 'OH-ee! MEH-oo NOH-mee EH mah-REE-uh', means: 'Hi! My name is Maria.' },
      },
      {
        speak: { text: 'Eu moro em Chicago.', say: 'EH-oo MOH-roo ayn shee-KAH-goo', means: 'I live in Chicago.' },
      },
      {
        speak: {
          text: 'Eu gosto de suco de manga.',
          say: 'EH-oo GOH-stoo jee SOO-koo jee MAN-guh',
          means: 'I like mango juice.',
        },
      },
      {
        say: 'Be honest about the level. This is about A1, the beginner level on a scale teachers use worldwide: simple sentences about yourself and daily life.',
        board: {
          title: 'Levels, simply',
          lines: [
            'A1: simple sentences about yourself',
            'A2: everyday talk, short messages',
            'B1: handle most travel and work talk',
            'You are building A1 today',
          ],
        },
      },
      {
        say: 'Every part needs a sample sentence now, not later. Writing one for each part today proves the plan works before you spend a week on it.',
      },
      {
        say: 'Set a day and an hour for each of the next three lessons’ homework. A plan with a time on it is much more likely to happen.',
        board: {
          title: 'Your schedule',
          lines: ['Step 2: write and record', 'Step 3: check and fix', 'Step 4: finish and show', 'Write a day and an hour for each'],
        },
      },
      {
        check: {
          ask: 'Your plan has four parts of three sentences each. How many sentences is that?',
          replies: ['Seven', 'Twelve', 'Sixteen'],
          right: 1,
          why: 'Four parts times three sentences is twelve. Seven adds the parts instead, and sixteen would be four sentences each.',
        },
      },
      {
        solve: {
          title: 'How long will it be?',
          prompt: 'You plan twelve sentences. Each sentence takes about ten seconds to say, slowly and clearly. How many seconds is the whole introduction?',
          answer: 120,
          unit: 'seconds',
          accept: ['2 minutes', 'two minutes', 'dois minutos'],
          hints: ['Twelve sentences at ten seconds each.', '12 × 10.'],
          solution: '12 × 10 = 120 seconds, which is exactly two minutes.',
          after: 'Cento e vinte segundos. Two minutes, as planned.',
        },
      },
      {
        check: {
          ask: 'Which goal sentence is the best for a plan?',
          replies: [
            'I will become fluent in Portuguese',
            'I can say twelve sentences about me, my family, my food and my day',
            'I will study a lot',
          ],
          right: 1,
          why: 'A good goal is small, specific and checkable. Twelve sentences you can count is something you can finish. “Fluent” and “a lot” cannot be checked.',
        },
      },
      {
        listen: {
          text: 'Eu tenho dois irmãos e moro em Chicago.',
          ask: 'What does she say?',
          replies: ['She has two siblings and lives in Chicago', 'She works in Chicago', 'She has two sisters'],
          right: 0,
          why: 'Tenho dois irmãos is I have two brothers or siblings, and moro em Chicago is I live in Chicago.',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: I live in Chicago.',
          accept: ['Eu moro em Chicago.', 'eu moro em chicago', 'moro em Chicago', 'Moro em Chicago.'],
          hint: 'Moro em …',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: I have two brothers and a sister.',
          accept: ['Eu tenho dois irmãos e uma irmã.', 'eu tenho dois irmãos e uma irmã', 'tenho dois irmãos e uma irmã'],
          hint: 'dois irmãos e …',
        },
      },
      {
        note: {
          prompt: 'Write your plan: your listener, your can-do goal, and a few words for each of the four parts (eu, família, comida, meu dia).',
          example: 'Listener: my language partner. Goal: twelve sentences about me, my family, my food and my day.',
        },
      },
      { pause: 'Perguntas? Ask me about the plan, the four parts or the level. Hold V to talk, or type it.' },
      {
        say: 'One more step for your homework: record a baseline. Say what you can now, whatever it is. In lesson 16 you will play it beside your final recording.',
      },
    ],
    recap: [
      'A small project you finish beats a big one you drop: one listener, one goal, twelve sentences.',
      'Four parts, three sentences each: eu, família, comida, meu dia, using what you already know.',
      'Write the goal as a can-do sentence you can check; this class is about A1, the beginner level.',
      'Record a baseline now so you can hear your progress at the end.',
    ],
    words: [
      { term: 'a apresentação', means: 'introduction, presentation', say: 'ah ah-pree-zen-tah-SOW' },
      { term: 'o roteiro', means: 'script, outline', say: 'oo hoh-TAY-roo' },
      { term: 'a gravação', means: 'recording', say: 'ah grah-vah-SOW' },
      { term: 'gravar', means: 'to record', say: 'grah-VAR' },
      { term: 'o objetivo', means: 'goal', say: 'oo ob-zheh-CHEE-voo' },
      { term: 'o plano', means: 'plan', say: 'oo PLAH-noo' },
      { term: 'gosto de', means: 'I like', say: 'GOH-stoo jee' },
      { term: 'moro em', means: 'I live in', say: 'MOH-roo ayn' },
      { term: 'iniciante', means: 'beginner', say: 'ee-nee-see-AN-chee' },
      { term: 'o nível', means: 'level', say: 'oo NEE-vew' },
    ],
    homework: {
      deed: 'Project step 1: plan your two-minute Portuguese introduction',
      how: '1. Choose one real listener (a language partner, friend, coworker or your future self).\n2. Write your goal as a can-do sentence you can check.\n3. Make a page with four headings, Eu, Família, Comida, Meu dia, and write three sentence ideas under each in English or Portuguese.\n4. Record one voice memo on your phone of what you can say right now in Portuguese. It can be short and messy. Keep the memo and the plan page.',
    },
  },
  {
    id: 'port102-14',
    title: 'Project: write the script and record your first take',
    minutes: 13,
    goals: [
      'Write clear short sentences and join them with e, mas, também',
      'Fix common mistakes in a draft before you record',
      'Record a clean first take on your phone',
    ],
    steps: [
      {
        say: 'Oi! Step 2 of your project: make it. You write the script, then record a first take. Perfect comes later; today it just has to exist.',
        board: {
          title: 'PORT 102 · Lesson 14: Project',
          lines: ['Step 2 of 4: do it', 'Short sentences, twelve of them', 'Join: e, mas, também, depois', 'Record a first take'],
        },
      },
      {
        say: 'Write short sentences. For a beginner, one idea per sentence is the rule. Eu tenho vinte e cinco anos. Eu moro em Chicago. Easy to say, easy to check.',
      },
      {
        say: 'Then join a few with small words. E is and, mas is but, também is also, depois is then. They make the speech sound like you, not a list.',
        board: {
          title: 'Small joining words',
          lines: [
            'e — and: Moro em Chicago e trabalho aqui.',
            'mas — but: Gosto de café, mas não bebo hoje.',
            'também — also: Também estudo português.',
            'depois — then: Depois eu janto.',
          ],
        },
      },
      {
        phrase: {
          text: 'Moro em Chicago e trabalho em um hospital.',
          say: 'MOH-roo ayn shee-KAH-goo ee trah-BAH-lyoo ayn oong ohs-pee-TOW',
          means: 'I live in Chicago and work in a hospital.',
        },
      },
      {
        phrase: {
          text: 'Também estudo português à noite.',
          say: 'tahm-BAYN ehs-TOO-doo poor-too-GAYSS ah NOY-chee',
          means: 'I also study Portuguese at night.',
        },
      },
      {
        speak: {
          text: 'Eu gosto de café, mas não bebo à noite.',
          say: 'EH-oo GOH-stoo jee kah-FEH, mighs NOW BEH-boo ah NOY-chee',
          means: 'I like coffee, but I don’t drink it at night.',
        },
      },
      {
        speak: {
          text: 'Depois eu janto com minha família.',
          say: 'deh-POYSS EH-oo ZHAN-too kohn MEEN-yuh fah-MEEL-yuh',
          means: 'Then I have dinner with my family.',
        },
      },
      {
        say: 'Before you record, run the checks from Unit 2. Verb ending for the person. Meu or minha by the noun. Dois or duas. Ter for age, never ser.',
        board: {
          title: 'Check the draft',
          lines: [
            'Verb: who is doing it? the ending',
            'Gender: meu / minha, um / uma',
            'Age: tenho … anos',
            'Time: às, 24-hour or spoken, one way',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence has no mistake?',
          replies: ['Eu sou vinte anos.', 'Minha irmão se chama Pedro.', 'Eu moro em Chicago.'],
          right: 2,
          why: 'Moro em Chicago is correct. Eu sou vinte anos should be tenho vinte anos, and minha irmão should be meu irmão.',
        },
      },
      {
        lab: {
          title: 'The script workshop',
          at: 0,
          intro: 'Come over to the demonstration table. I have a draft with some slips in it. Fix each sentence before it goes in the script.',
          steps: [
            {
              do: 'Fix: “Eu sou vinte e cinco anos.”',
              ask: 'Which sentence is correct?',
              replies: ['Eu tenho vinte e cinco anos.', 'Eu tem vinte e cinco anos.', 'Eu estou vinte e cinco anos.'],
              right: 0,
              why: 'Age uses ter, and eu takes tenho. Tem is the você form, and estou is a different verb.',
            },
            {
              do: 'Fix: “Minha irmão se chama Pedro.”',
              ask: 'Which is correct?',
              replies: ['Minha irmão se chama Pedro.', 'Meu irmão se chama Pedro.', 'Meus irmão se chama Pedro.'],
              right: 1,
              why: 'Irmão is masculine and singular, so meu. The word follows the noun, not the speaker.',
            },
            {
              do: 'Fix: “Nós come às oito.”',
              ask: 'Which is correct?',
              replies: ['Nós come às oito.', 'Nós comemos às oito.', 'Nós comem às oito.'],
              right: 1,
              why: 'Nós takes -emos for an -er verb: comemos. Come is for você and comem is for plural people.',
            },
            {
              do: 'Join two short sentences',
              see: 'You write “Moro em Chicago e trabalho em um hospital.” The professor nods: one e, and the speech flows.',
            },
          ],
          record: 'Write the corrected version of each sentence and one sentence of your own with mas or também.',
          after: 'Four fixes, one script a little cleaner. This is how real drafts are made.',
        },
      },
      {
        say: 'Now record. Find a quiet room. Hold the phone a hand’s width from your mouth, in a voice recorder app or a video. Speak a little slower than normal.',
      },
      {
        say: 'Give yourself a short deadline for the first take: today. A first take done today beats a perfect one planned for next month.',
      },
      {
        say: 'Do not stop for mistakes. Read the whole script, then listen. Record up to three takes and keep the best. You are not performing; you are practicing.',
      },
      {
        say: 'Write the four parts in order, three sentences each, with a short pause between parts when you record.',
        board: {
          title: 'The script, in order',
          lines: [
            'Eu: nome, idade, onde moro',
            'Família: ter, meu, minha',
            'Comida: eu gosto de, eu queria',
            'Meu dia: acordo, trabalho, janto',
          ],
        },
      },
      {
        say: 'Count your sentences. Twelve is the target. If you have fifteen, cut. If you have eight, add one idea to each part.',
      },
      {
        say: 'Use only words you are sure of. A simple sentence said well beats a fancy one said wrong. Check new words in a dictionary like Michaelis Online.',
      },
      {
        phrase: {
          text: 'Minha família é pequena.',
          say: 'MEEN-yuh fah-MEEL-yuh EH peh-KEH-nuh',
          means: 'My family is small.',
        },
      },
      {
        phrase: {
          text: 'Acordo às sete e tomo café.',
          say: 'ah-KOR-doo ahs SEH-chee ee TOH-moo kah-FEH',
          means: 'I wake at seven and have coffee.',
        },
      },
      {
        speak: {
          text: 'Acordo às sete e tomo café.',
          say: 'ah-KOR-doo ahs SEH-chee ee TOH-moo kah-FEH',
          means: 'I wake at seven and have coffee.',
        },
      },
      {
        check: {
          ask: 'Which word means “but”?',
          replies: ['mas', 'também', 'depois'],
          right: 0,
          why: 'Mas means but. Também is also and depois is then, so they join sentences differently.',
        },
      },
      {
        note: {
          prompt: 'Write the first sentence of each of the four parts of your own script: eu, família, comida, meu dia.',
          example: 'Meu nome é Maria. Tenho dois irmãos. Gosto de manga. Acordo às sete.',
        },
      },
      {
        say: 'Read the script aloud before recording, once with your finger under each word. You will catch spots where your tongue trips before the phone does.',
      },
      {
        listen: {
          text: 'Eu moro em Chicago e trabalho em um hospital.',
          ask: 'Where does she work?',
          replies: ['At a hospital', 'At a school', 'At a bakery'],
          right: 0,
          why: 'Trabalho em um hospital is I work at a hospital. A school would be uma escola and a bakery uma padaria.',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: I also study Portuguese.',
          accept: ['Também estudo português.', 'também estudo português', 'Eu também estudo português.', 'Eu estudo português também.'],
          hint: 'Também …',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: I like coffee, but I do not drink it at night.',
          accept: [
            'Eu gosto de café, mas não bebo à noite.',
            'eu gosto de café, mas não bebo à noite',
            'Gosto de café, mas não bebo à noite.',
            'Eu gosto de café, mas eu não bebo à noite.',
          ],
          hint: 'Eu gosto de café, mas …',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Your Eu section',
          prompt: 'Write the first part of your script, about you, in four to six short sentences in Portuguese: your name (Meu nome é…), your age with tenho, where you live (moro em) and one thing you do (trabalho or estudo).',
          starter: 'My name is Maria. I live in Chicago.',
          tests: [
            { name: 'Gives a name (Meu nome é)', uses: 'meu nome é|me chamo', flags: 'i' },
            { name: 'Says the age with tenho … anos', uses: 'tenho .{1,30}anos', flags: 'i' },
            { name: 'Says where you live (moro em)', uses: 'moro em', flags: 'i' },
            { name: 'Says what you do (trabalho or estudo)', uses: 'trabalho|estudo', flags: 'i' },
            { name: 'No English left', lacks: '\\bmy\\b|\\bname\\b|\\bI live\\b', flags: 'i' },
            { name: 'Four to six sentences', sentences: [4, 6] },
          ],
          hints: [
            'Meu nome é Maria. Eu tenho vinte e cinco anos.',
            'Moro em Chicago e trabalho em um hospital. Também estudo português à noite.',
          ],
          solution: 'Meu nome é Maria. Eu tenho vinte e cinco anos. Moro em Chicago e trabalho em um hospital. Também estudo português à noite.',
          review: 'Look for short correct sentences: name, age with ter, where she lives, what she does. Joining words are a plus.',
          after: 'That is your first part. The other three follow the same recipe.',
        },
      },
      { pause: 'Perguntas? Ask me about the script, joining words or recording. Hold V to talk, or type it.' },
      {
        say: 'Today, done is the goal. Write the twelve sentences, record take one and save it. Next time you check and improve it. Boa gravação.',
      },
    ],
    recap: [
      'Write one idea per sentence, then join some with e, mas, também and depois.',
      'Check every sentence: the verb ending, meu or minha, dois or duas, ter for age.',
      'Record in a quiet room, a hand’s width from the phone, slowly, without stopping for mistakes.',
      'A first take only has to exist; improving it is the next step.',
    ],
    words: [
      { term: 'também', means: 'also', say: 'tahm-BAYN' },
      { term: 'mas', means: 'but', say: 'MIGHS' },
      { term: 'depois', means: 'then, after', say: 'deh-POYSS' },
      { term: 'primeiro', means: 'first', say: 'pree-MAY-roo' },
      { term: 'o roteiro', means: 'script', say: 'oo hoh-TAY-roo' },
      { term: 'o rascunho', means: 'draft', say: 'oo hahs-KOON-yoo' },
      { term: 'gravar', means: 'to record', say: 'grah-VAR' },
      { term: 'devagar', means: 'slowly', say: 'deh-vah-GAR' },
      { term: 'a gravação', means: 'recording', say: 'ah grah-vah-SOW' },
      { term: 'a primeira versão', means: 'first version', say: 'ah pree-MAY-ruh vehr-ZOW' },
    ],
    homework: {
      deed: 'Project step 2: write your twelve-sentence script and record take one',
      how: '1. Write twelve short sentences, three for each part: Eu, Família, Comida, Meu dia. Join a few with e, mas or também.\n2. Run the four checks on each one: verb ending, meu or minha, dois or duas, ter for age. Fix what you find.\n3. Read it aloud once, then record take one on your phone in a quiet room. Speak slowly and do not stop for mistakes.\n4. Save the script page and the recording. You will improve both next time.',
    },
  },
  {
    id: 'port102-15',
    title: 'Project: check, fix and improve your recording',
    minutes: 12,
    goals: [
      'Find your own mistakes with a checklist and by listening',
      'Improve the sounds that matter most: nasals and soft d and t',
      'Ask one real person for feedback and use it',
    ],
    steps: [
      {
        say: 'Oi! Step 3 of your project: check and improve it. Today you play your recording back like a teacher and fix what you find.',
        board: {
          title: 'PORT 102 · Lesson 15: Project',
          lines: ['Step 3 of 4: check and improve', 'Read it with a checklist', 'Listen back for sounds', 'Ask one person, then fix'],
        },
      },
      {
        say: 'Check the writing first, with a pencil. Mark every verb and ask who is doing it. Mark every noun and its little word. Mark every number and time.',
        board: {
          title: 'The checklist',
          lines: [
            'Verb ending matches the person',
            'Meu / minha, um / uma match the noun',
            'Age uses ter; plurals are right',
            'Times: às, one clock throughout',
          ],
        },
      },
      {
        phrase: { text: 'Eu tenho vinte anos.', say: 'EH-oo TEN-yoo VEEN-chee AH-noos', means: 'I am twenty years old.' },
      },
      {
        phrase: {
          text: 'Meu irmão se chama Pedro.',
          say: 'MEH-oo eer-MOW see SHAH-muh PEH-droo',
          means: 'My brother is called Pedro.',
        },
      },
      {
        speak: { text: 'Eu tenho vinte anos.', say: 'EH-oo TEN-yoo VEEN-chee AH-noos', means: 'I am twenty years old.' },
      },
      {
        say: 'Then listen back, eyes closed. Do not judge yourself. Just notice: where did you stop, where did you rush, which words did you not like?',
      },
      {
        say: 'Two sounds matter most. The nasal vowels: pão, mãe, não, with the sound through the nose. And d and t before an ee sound: dia sounds like JEE-uh.',
        board: {
          title: 'Sounds to fix first',
          lines: [
            'pão, mãe, não: sound through the nose',
            'dia = JEE-uh · tarde = TAR-jee',
            'Final -o is oo: falo = FAH-loo',
            'Stress the capital syllable: eer-MOW',
          ],
        },
      },
      {
        speak: {
          text: 'Minha mãe não bebe café.',
          say: 'MEEN-yuh MIGH-n(nasal) NOW BEH-bee kah-FEH',
          means: 'My mother doesn’t drink coffee.',
        },
      },
      {
        speak: {
          text: 'O dia começa às sete.',
          say: 'oo JEE-uh koh-MEH-suh ahs SEH-chee',
          means: 'The day starts at seven.',
        },
      },
      {
        say: 'Compare with a native voice. A site such as Forvo has real Brazilian speakers saying single words. Search a word, pick a voice from Brazil.',
      },
      {
        say: 'Keep a change log: before, after and why. Five rows are enough, and the why teaches you the rule.',
        board: {
          title: 'Change log',
          lines: ['Before: Eu sou vinte anos', 'After: Eu tenho vinte anos', 'Why: age uses ter', 'Five rows are enough'],
        },
      },
      {
        phrase: {
          text: 'Pode repetir, por favor?',
          say: 'POH-jee heh-peh-CHEER, poor fah-VOR',
          means: 'Can you repeat, please?',
        },
      },
      {
        say: 'Be kind to yourself. Every learner winces at their own recording. That reaction means your ear is getting better, which is the point.',
      },
      {
        say: 'Do one pass at a time: first the writing, then the sounds, then the feedback. Trying to fix everything at once fixes nothing.',
      },
      {
        say: 'Record again after fixing. Compare take one and take two, and note one thing that is clearly better. That is your proof of progress.',
      },
      {
        check: {
          ask: 'Which sound do learners often forget in pão and mãe?',
          replies: ['The nasal sound, through the nose', 'A hard k', 'A rolled r in the middle'],
          right: 0,
          why: 'The tilde marks a nasal vowel, with air through the nose. Leave it out and pão becomes pau, a stick, as the map on the wall says.',
        },
      },
      {
        say: 'Ask one real person for feedback: a Brazilian friend, a tutor or a language partner. Ask: Is it clear? What is one thing to fix?',
      },
      {
        phrase: { text: 'Está claro para você?', say: 'ehs-TAH KLAH-roo PAH-ruh voh-SEH', means: 'Is it clear to you?' },
      },
      {
        say: 'Privacy rule. Share the recording only with someone you trust. Never share your address, phone or workplace details publicly; leave them out.',
      },
      {
        check: {
          ask: 'Who should hear your recording first?',
          replies: ['Anyone online, with your address in it', 'One person you trust, with private details left out', 'No one, ever'],
          right: 1,
          why: 'One trusted person gives real feedback and keeps you safe. Leave out private details, and do not wait until it is perfect.',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Fix the draft',
          prompt: 'This draft has four mistakes. Rewrite it correctly in Portuguese, keeping the same meaning: age with ter, meu for a brother, the right verb ending for eu, and the right ending for nós.',
          starter: 'Eu sou vinte anos. Minha irmão se chama Pedro. Eu fala português. Nós come às oito.',
          tests: [
            { name: 'Age with tenho', uses: 'tenho vinte anos', flags: 'i' },
            { name: 'No eu sou vinte', lacks: 'sou vinte', flags: 'i' },
            { name: 'Meu irmão (masculine)', uses: 'meu irm[aã]o', flags: 'i' },
            { name: 'No minha irmão', lacks: 'minha irm[aã]o', flags: 'i' },
            { name: 'Eu falo', uses: 'eu falo', flags: 'i' },
            { name: 'No eu fala', lacks: 'eu fala\\b', flags: 'i' },
            { name: 'Nós comemos', uses: 'n[oó]s comemos', flags: 'i' },
          ],
          hints: [
            'Age is tenho: Eu tenho vinte anos. A brother is masculine: meu irmão.',
            'Eu always ends in -o: falo. Nós with an -er verb ends in -emos: comemos.',
          ],
          solution: 'Eu tenho vinte anos. Meu irmão se chama Pedro. Eu falo português. Nós comemos às oito.',
          review: 'Look for the four fixes: tenho for age, meu irmão, falo, comemos. The rest is unchanged.',
          after: 'All four fixed. That is exactly the work of a checking pass.',
        },
      },
      {
        listen: {
          text: 'Está claro? Só mais uma coisa: fale mais devagar.',
          ask: 'What does the listener ask?',
          replies: ['To speak more slowly', 'To speak louder', 'To record again tomorrow'],
          right: 0,
          why: 'Fale mais devagar is speak more slowly. Louder would be mais alto. The only new word is devagar.',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: Is it clear to you?',
          accept: ['Está claro para você?', 'está claro para você', 'Está claro?', 'Isso está claro para você?'],
          hint: 'Está …',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: My mother does not drink coffee.',
          accept: ['Minha mãe não bebe café.', 'minha mãe não bebe café', 'A minha mãe não bebe café.'],
          hint: 'Minha mãe …',
        },
      },
      {
        explain: {
          ask: 'Explain, in your own words, how you will check and improve your recording this week.',
          look: ['checklist', 'listen', 'feedback', 'record'],
          model: 'Check the script with the checklist: verb ending, gender, ter for age, times. Listen back for nasals and soft d and t, ask one person for feedback, fix what they say and record again.',
        },
      },
      { pause: 'Perguntas? Ask me about the checklist, sounds or feedback. Hold V to talk, or type it.' },
      {
        say: 'Your homework is the cycle: check, fix, re-record, then log five changes. Small fixes add up. Next time you finish it and show it.',
      },
    ],
    recap: [
      'Check the script with a checklist: verb ending, meu or minha, ter for age, plurals, times.',
      'Listen back for the nasals (pão, mãe) and the soft d and t before ee.',
      'Ask one trusted person: Está claro? What is one thing to fix? Keep private details out.',
      'Fix, re-record and keep a log of five changes, so you can see your progress.',
    ],
    words: [
      { term: 'corrigir', means: 'to correct', say: 'koh-hee-ZHEER' },
      { term: 'o erro', means: 'mistake', say: 'oo EH-hoo' },
      { term: 'ouvir', means: 'to hear, to listen', say: 'oh-VEER' },
      { term: 'claro', means: 'clear', say: 'KLAH-roo' },
      { term: 'devagar', means: 'slowly', say: 'deh-vah-GAR' },
      { term: 'a opinião', means: 'opinion', say: 'ah oh-pee-nee-OW' },
      { term: 'o comentário', means: 'comment', say: 'oo koh-men-TAH-ryoo' },
      { term: 'melhorar', means: 'to improve', say: 'meh-lyoh-RAR' },
      { term: 'mais alto', means: 'louder', say: 'MIGHS OW-too' },
      { term: 'a versão', means: 'version', say: 'ah vehr-ZOW' },
    ],
    homework: {
      deed: 'Project step 3: check, fix, re-record and log five changes',
      how: '1. Take your script and apply the checklist with a pencil: every verb, noun, number and time. Fix mistakes.\n2. Listen to your recording. Note three places to improve: a nasal, a soft d or t, a stumble. Look up two words on a pronunciation site such as Forvo and copy the Brazilian voice.\n3. Ask one person you trust to listen and answer: Está claro? What is one thing to fix? Leave private details out of the recording.\n4. Re-record take two. Log five changes in a table: before, after, why. Save the new script, the recording and the log.',
      link: 'https://forvo.com',
    },
  },
  {
    id: 'port102-16',
    title: 'Project: finish it, show it and put it to work',
    minutes: 13,
    goals: [
      'Finish the recording and share it with one real person',
      'Name your Portuguese honestly on a résumé or in an interview',
      'Plan what you will learn next',
    ],
    steps: [
      {
        say: 'Oi! Last step of your project: finish it and show it. You made a script, checked it, and recorded it twice. Today it becomes something you can use.',
        board: {
          title: 'PORT 102 · Lesson 16: Project',
          lines: [
            'Step 4 of 4: finish and show it',
            'Final take and a title',
            'Share it with one real person',
            'Résumé, interview and next steps',
          ],
        },
      },
      {
        say: 'Finish means deciding it is done. Pick the best take, name the file clearly, like minha-apresentacao.m4a, and add a title: Minha apresentação, Maria.',
      },
      {
        phrase: {
          text: 'Oi, eu me chamo Maria. Esta é minha apresentação.',
          say: 'OH-ee, EH-oo mee SHAH-moo mah-REE-uh. EHS-tuh EH MEEN-yuh ah-pree-zen-tah-SOW',
          means: 'Hi, my name is Maria. This is my introduction.',
        },
      },
      {
        speak: {
          text: 'Muito prazer. Obrigada por ouvir!',
          say: 'MWEEN-too prah-ZEHR. oh-bree-GAH-duh poor oh-VEER',
          means: 'Nice to meet you. Thanks for listening!',
        },
      },
      {
        say: 'Show it to one real person: a Brazilian friend, your tutor, a language partner, or a classmate. Ask them to reply in Portuguese, even one sentence.',
      },
      {
        say: 'Keep the project. Put the script, the recording and your change log in one folder, with the baseline recording from lesson 13. That is your portfolio.',
        board: {
          title: 'Your portfolio folder',
          lines: [
            'Script (final version)',
            'Recording (final take)',
            'Baseline recording from lesson 13',
            'Change log: five fixes',
            'Short note: what you learned',
          ],
        },
      },
      {
        speak: {
          text: 'Parabéns! Eu falo um pouco de português.',
          say: 'pah-rah-BAYNS! EH-oo FAH-loo oong POH-koo jee poor-too-GAYSS',
          means: 'Congratulations! I speak a little Portuguese.',
        },
      },
      {
        say: 'Play the baseline from lesson 13 and then your final take. Hearing the difference is the point. It is proof for you, and a good thing to tell others.',
      },
      {
        say: 'Now the résumé, honestly. List Portuguese (Brazilian), beginner (A1). Do not write fluent. An honest beginner line, with proof, beats a big claim.',
        board: {
          title: 'On a résumé',
          lines: [
            'Languages',
            'English: native',
            'Portuguese (Brazilian): beginner, A1',
            'Project: two-minute recorded introduction',
            'Honest levels build trust',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest for you after this class?',
          replies: ['Portuguese: fluent', 'Portuguese (Brazilian): beginner, A1', 'Portuguese: advanced reader'],
          right: 1,
          why: 'A beginner level with a named scale is true and checkable. Fluent and advanced would be a claim you could not back up in a conversation.',
        },
      },
      {
        say: 'In an interview, say what you did: I am learning Brazilian Portuguese, I recorded an introduction, and I practice daily. Short, true, specific.',
      },
      {
        say: 'Practice that answer aloud once or twice. It should take under twenty seconds, and you should be able to say it without your notes.',
      },
      {
        check: {
          ask: 'A hiring manager asks about your Portuguese. What is the best answer?',
          replies: [
            'I am nearly fluent',
            'I took a class once',
            'I am a beginner at A1; I recorded a two-minute introduction and practice daily',
          ],
          right: 2,
          why: 'Name your level, give one concrete thing you did, and show you keep learning. That is honest and memorable.',
        },
      },
      {
        say: 'If someone replies in Portuguese, stay calm and use what you know: Pode falar mais devagar? Can you speak more slowly? It is a good thing to say.',
      },
      { phrase: { text: 'Muito prazer.', say: 'MWEEN-too prah-ZEHR', means: 'Nice to meet you.' } },
      {
        phrase: { text: 'Obrigada por ouvir.', say: 'oh-bree-GAH-duh poor oh-VEER', means: 'Thanks for listening.' },
      },
      {
        speak: {
          text: 'Esta é minha apresentação.',
          say: 'EHS-tuh EH MEEN-yuh ah-pree-zen-tah-SOW',
          means: 'This is my introduction.',
        },
      },
      {
        say: 'Plan your next thirty days now, in writing: how often you practice, what you do, and one person you will tell. A plan that is written gets done.',
        board: {
          title: 'What next',
          lines: [
            'PORT 103: shopping and directions',
            'A one-minute voice note each week',
            'One conversation a month',
            'Re-record this project in three months',
          ],
        },
      },
      {
        say: 'Share only what you want to. The recording is yours; a private folder is a fine place for it. Showing one person is enough to make it count.',
      },
      {
        phrase: {
          text: 'Pode falar mais devagar, por favor?',
          say: 'POH-jee fah-LAR mighs deh-vah-GAR, poor fah-VOR',
          means: 'Can you speak more slowly, please?',
        },
      },
      {
        code: {
          kind: 'write',
          title: 'Your interview answer',
          prompt: 'Write two to four sentences, in English, that you could say in an interview about your Portuguese. Name your level honestly, one thing you did in this project, and how you keep learning.',
          starter: '',
          tests: [
            { name: 'Mentions Portuguese', uses: 'Portuguese', flags: 'i' },
            { name: 'Names the level (beginner or A1)', uses: 'beginner|A1', flags: 'i' },
            { name: 'Mentions the project (recorded or introduction)', uses: 'record|introduc', flags: 'i' },
            { name: 'Does not claim fluency', lacks: '(?<!not )(?<!n\\u2019t )fluent|advanced', flags: 'i' },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'About 25 to 80 words', words: [25, 80] },
          ],
          hints: [
            'Start with your level: I am learning Brazilian Portuguese at a beginner level, about A1.',
            'Add what you did: I recorded a two-minute introduction. End with how you keep learning.',
          ],
          solution: 'I am learning Brazilian Portuguese at a beginner level, about A1. I wrote and recorded a two-minute introduction about my family, my food and my day. I practice a little every day, and I am starting the next class.',
          review: 'Look for an honest level, one concrete thing done, and a plan to keep learning. No claim of fluency.',
          after: 'Honest, specific and short. That answer is ready for a real interview.',
        },
      },
      {
        listen: {
          text: 'Obrigado por ouvir. Gostei muito da sua apresentação.',
          ask: 'What does the listener say?',
          replies: ['He liked the introduction very much', 'He wants to hear it again', 'He did not understand it'],
          right: 0,
          why: 'Gostei muito is I liked it a lot. Da sua apresentação is of your introduction. Obrigado por ouvir is thanks for listening.',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: Nice to meet you.',
          accept: ['Muito prazer.', 'muito prazer', 'Prazer em conhecer você.', 'Muito prazer em conhecer você.', 'Prazer.'],
          hint: 'Muito …',
        },
      },
      {
        translate: {
          ask: 'Write in Portuguese: Can you speak more slowly, please?',
          accept: [
            'Pode falar mais devagar, por favor?',
            'pode falar mais devagar, por favor',
            'Pode falar mais devagar?',
            'Você pode falar mais devagar, por favor?',
          ],
          hint: 'Pode falar mais …',
        },
      },
      {
        note: {
          prompt: 'Write your next 30 days: how often you will practice, what you will do (the next class PORT 103, a weekly voice note) and one person you will tell.',
          example: 'I will record a one-minute voice note every Sunday and start PORT 103.',
        },
      },
      {
        pause: 'Perguntas? Ask me about the résumé line, the interview or what to learn next. Hold V to talk, or type it.',
      },
      {
        say: 'Parabéns. You finished PORT 102 and made something real. Next is PORT 103, Getting Things Done: shopping, directions, plans. Keep your folder.',
      },
    ],
    recap: [
      'Finish means choosing the best take, naming the files and sharing it with one real person.',
      'Keep a portfolio folder: final script, final recording, baseline, change log and a note.',
      'On a résumé be honest: Portuguese (Brazilian), beginner, A1; never claim fluent.',
      'In an interview name your level, one thing you did, and how you keep learning; then plan your next 30 days.',
    ],
    words: [
      { term: 'compartilhar', means: 'to share', say: 'kom-par-chee-LYAR' },
      { term: 'mostrar', means: 'to show', say: 'mohs-TRAR' },
      { term: 'o currículo', means: 'résumé', say: 'oo koo-HEE-koo-loo' },
      { term: 'iniciante', means: 'beginner', say: 'ee-nee-see-AN-chee' },
      { term: 'o nível', means: 'level', say: 'oo NEE-vew' },
      { term: 'muito prazer', means: 'nice to meet you', say: 'MWEEN-too prah-ZEHR' },
      { term: 'parabéns', means: 'congratulations', say: 'pah-rah-BAYNS' },
      { term: 'devagar', means: 'slowly', say: 'deh-vah-GAR' },
      { term: 'obrigada por ouvir', means: 'thanks for listening (f)', say: 'oh-bree-GAH-duh poor oh-VEER' },
      { term: 'a próxima aula', means: 'the next class', say: 'ah PROH-see-muh OW-luh' },
    ],
    homework: {
      deed: 'Project step 4: finish, share your recording and update your résumé',
      how: '1. Choose your best take, name the file clearly, and add a title line: Minha apresentação, plus your name.\n2. Share it with one person you trust and ask for one sentence of reply, in Portuguese if they can.\n3. Make your portfolio folder: final script, final recording, the baseline from lesson 13, the change log and a short note about what you learned.\n4. Write one résumé line (Portuguese (Brazilian): beginner, A1) and a three-sentence interview answer. Write your next 30 days of practice on one page.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which sentence is correct? You are talking about your sister.',
    replies: ['Meu irmã é professora.', 'Minha irmã é professora.', 'Minhas irmã é professora.', 'Meu irmão é professora.'],
    right: 1,
    why: 'Irmã is feminine and singular, so it needs minha. Meu is for masculine words.',
  },
  {
    ask: 'Which one is correct? “Eu ___ dois irmãos.”',
    replies: ['tem', 'têm', 'temos', 'tenho'],
    right: 3,
    why: 'Eu takes tenho. Tem is for você, ele or ela, têm for plural people and temos for nós.',
  },
  {
    ask: 'You are at a lanchonete and want a coffee. What do you say?',
    replies: ['Eu queria um café, por favor.', 'Eu sou um café, por favor.', 'Eu tenho um café, por favor.', 'Boa noite, um café, de nada.'],
    right: 0,
    why: 'Eu queria is the soft, polite way to order, and por favor completes it. Sou is I am and tenho is I have.',
  },
  {
    ask: 'Which noun takes uma?',
    replies: ['água', 'pão', 'suco', 'café'],
    right: 0,
    why: 'Água is feminine, so uma água. Pão, suco and café are masculine, so they take um.',
  },
  {
    ask: 'You want a juice without ice. What do you say?',
    replies: ['um suco com gelo', 'um suco de gelo', 'um suco sem gelo', 'um suco sem açúcar'],
    right: 2,
    why: 'Sem is without, so sem gelo. Com is with and açúcar is sugar.',
  },
  {
    ask: 'It is 3:30 in the afternoon. How do you say it?',
    replies: ['É três e meia da tarde.', 'São três e meia da tarde.', 'São três para as meia da tarde.', 'É uma e meia da tarde.'],
    right: 1,
    why: 'Every hour but one o’clock is plural, so São três e meia. Da tarde says p.m.',
  },
  {
    ask: 'The bus leaves at eight. How do you say that?',
    replies: ['O ônibus sai às oito.', 'O ônibus sai o oito.', 'O ônibus sai em oito horas.', 'O ônibus sai ao oito.'],
    right: 0,
    why: 'To say at what time, use às with the hour: às oito. Ao is for the singular noon, ao meio-dia.',
  },
  {
    ask: 'Which day comes right after quinta-feira?',
    replies: ['sábado', 'quarta-feira', 'domingo', 'sexta-feira'],
    right: 3,
    why: 'Quinta is fifth and sexta is sixth, so sexta-feira, Friday, comes next. Sábado is Saturday.',
  },
  {
    ask: 'Fill the gap: “Nós ___ pão de queijo.” (comer)',
    replies: ['como', 'comem', 'comemos', 'come'],
    right: 2,
    why: 'Nós takes -emos for an -er verb: comemos. Como is eu, come is você or ele and comem is plural.',
  },
  {
    ask: 'Which sentence says “I never eat meat”?',
    replies: ['Eu sempre como carne.', 'Eu às vezes como carne.', 'Eu como carne não.', 'Eu nunca como carne.'],
    right: 3,
    why: 'Nunca means never, and it comes before the verb: Eu nunca como carne. Sempre is always and às vezes is sometimes.',
  },
  {
    ask: 'You want to say “My grandfather is 80.” Which sentence is correct?',
    replies: ['Meu avô é oitenta anos.', 'Meu avô tem oitenta anos.', 'Minha avô tem oitenta anos.', 'Meu avô tenho oitenta anos.'],
    right: 1,
    why: 'Age uses ter, and he is ele, so tem. Minha is feminine, so it does not agree with avô, and tenho goes with eu.',
  },
  {
    ask: 'You are ordering two coffees and two waters. Which order is correct?',
    replies: [
      'Eu queria dois cafés e duas águas, por favor.',
      'Eu queria duas cafés e dois águas, por favor.',
      'Eu queria dois café e duas água, por favor.',
      'Eu queria um cafés e uma águas, por favor.',
    ],
    right: 0,
    why: 'Café is masculine, so dois cafés. Água is feminine, so duas águas. Both nouns are plural after two.',
  },
  {
    ask: 'A bus schedule says “Partida 19h30.” How do you say that time out loud?',
    replies: ['sete e meia da manhã', 'seis e meia da noite', 'sete e meia da noite', 'nove e meia da noite'],
    right: 2,
    why: '19 minus 12 is 7, so seven thirty at night: sete e meia da noite. Da manhã is morning, and the other hours do not match 19h.',
  },
  {
    ask: 'Which sentence says “We always eat at noon”?',
    replies: [
      'Nós sempre comem ao meio-dia.',
      'Eu sempre como ao meio-dia.',
      'Nós sempre comer ao meio-dia.',
      'Nós sempre comemos ao meio-dia.',
    ],
    right: 3,
    why: 'Nós takes -emos for an -er verb: comemos. Comem is plural, como goes with eu, and comer is the infinitive.',
  },
  {
    ask: 'A customer says “Sou alérgico a amendoim” and you are not sure whether a snack has peanuts. What do you say?',
    replies: [
      'Acho que está tudo bem.',
      'Pode comer, é pouco.',
      'Não tenho certeza. Eu pergunto para a cozinha.',
      'Sem problema, ninguém liga.',
    ],
    right: 2,
    why: 'With an allergy you never guess. Say you are not sure and ask the kitchen. The others make up an answer that could hurt the customer.',
  },
  {
    ask: 'A meeting is at 10h in New York in January, when Brasília is two hours ahead. What time is it in Brasília?',
    replies: ['8h', '12h', '13h', '10h'],
    right: 1,
    why: 'Brasília is ahead, so add two hours: 12h. In U.S. summer the gap is one hour, so always check a converter and name the time zone.',
  },
  {
    ask: 'How do you say the e-mail ana@exemplo.com.br out loud?',
    replies: [
      'ana ponto exemplo arroba com br',
      'ana arroba exemplo ponto com ponto br',
      'ana arroba exemplo com ponto br',
      'ana exemplo arroba ponto com br',
    ],
    right: 1,
    why: 'Arroba is @ and ponto is the dot: ana arroba exemplo, ponto com, ponto br. The other orders put the words in the wrong places.',
  },
  {
    ask: 'A sign on a shop reads “Segunda a sexta: das 9h às 18h. Domingo: fechado.” What does it tell you?',
    replies: [
      'Open Monday to Friday, closed on Sunday',
      'Closed Monday to Friday, open Sunday',
      'Open every day from 9 to 18',
      'Open on Sunday until 18h',
    ],
    right: 0,
    why: 'Segunda a sexta is Monday to Friday, with the hours given, and domingo fechado means closed on Sunday.',
  },
  {
    ask: 'You record your project and a listener asks you to speak more slowly. Which phrase did they use?',
    replies: ['Fale mais alto.', 'Fale mais cedo.', 'Fale mais devagar.', 'Fale mais depois.'],
    right: 2,
    why: 'Devagar means slowly, so fale mais devagar is speak more slowly. Mais alto is louder, and cedo is early.',
  },
  {
    ask: 'Which résumé line is honest for someone who finished this class and made a two-minute introduction?',
    replies: [
      'Portuguese: fluent',
      'Portuguese (Brazilian): native-level',
      'Portuguese: advanced',
      'Portuguese (Brazilian): beginner, A1',
    ],
    right: 3,
    why: 'A beginner level on a named scale is true and you can show proof. Fluent, native-level and advanced are claims you could not support in a conversation.',
  },
];
