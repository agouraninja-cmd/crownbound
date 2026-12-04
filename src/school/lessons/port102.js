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
];
