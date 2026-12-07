// PORT 301 — Reading Real Things. Professor Amílcar Mascarenhas, the Bate-Papo
// Room, the Portuguese House (Manytongues, the Language Campus). The room
// speaks pt-BR. The seventh Portuguese class, in the Portuguese of Brazil:
// reading what Brazilians really read. Signs, notices and a lunch menu; the
// news (headlines in the present tense, cognates by their endings, falsos
// amigos); text messages and ads (vc, tb, pq, n, hj, blz, vlw, kkk), and a
// formal email (Prezado, Atenciosamente, Att.); and a crônica, read without a
// dictionary by guessing from the word family, the grammar and the scene. All
// the printed texts here are written for the class (invented, in the real
// style of each kind), none quoted from a real paper. The stations: the
// demonstration table (0), the newsstand with Dona Zuleide (1), the boteco
// table with Caetano (2).
//
// Pronunciation lines ("say") follow PORT 101 to 202: the stressed syllable in
// capitals; an unstressed final o is "oo", final e "ee", final a "uh"; d before
// an ee sound is "j", t is "ch"; "(nasal)" marks a nasal vowel; an r that
// starts a word, or rr, is written "h"; an l that ends a syllable is a w sound.
// The shape of all of it is in ./index.js.

const PAUSE_1 = 'Perguntas? Ask me about signs, the menu, or any word you could not read. Hold V to talk, or type it.';
const PAUSE_2 = 'Perguntas? Ask me about headlines, cognates or the falsos amigos. Hold V to talk, or type it.';
const PAUSE_3 = 'Perguntas? Ask me about the abbreviations, ads or the formal email. Hold V to talk, or type it.';
const PAUSE_4 = 'Perguntas? Ask me about the crônica, or how to guess a word. Hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'port301-1',
    title: 'Signs, notices and a lunch menu',
    minutes: 13,
    goals: [
      'Read common signs, from Empurre to Proibido estacionar',
      'Get the point of a short notice to residents',
      'Read a lunch menu, with its prices and fine print',
    ],
    steps: [
      {
        say: 'Bom dia! In PORT 202 you learned to say what you think. Now you learn to read. We start where every reader starts: the signs on the street.',
        board: {
          title: 'PORT 301 · Lesson 1: Signs and a menu',
          lines: [
            'Signs are short and bossy: one word, or Proibido + verb',
            'A notice says who, what and when',
            'A menu says what comes with what, and what it costs',
            'Prices: R$ 28,00 = vinte e oito reais',
          ],
        },
      },
      { say: 'You already know most of these words. A sign leaves out everything polite, so reading one is like reading a telegram: keep the nouns, spot the verb.' },
      {
        say: 'First, the door and the shop window. Empurre and Puxe are commands, the você form: push and pull. Aberto and Fechado are open and closed.',
        board: {
          title: 'On the door',
          lines: [
            'Entrada · Saída — way in · way out',
            'Empurre · Puxe — push · pull',
            'Aberto · Fechado — open · closed',
            'Saída de emergência — emergency exit',
            'Banheiro: Feminino · Masculino — restroom: women · men',
          ],
        },
      },
      { say: 'You will also see Sanitários or WC on a restroom door. Look at the little figures: a skirt means Feminino, the other Masculino.' },
      { phrase: { text: 'Saída de emergência', say: 'sah-EE-duh jee ee-mehr-ZHAYN-see-uh (nasal)', means: 'Emergency exit' } },
      { phrase: { text: 'Empurre', say: 'ayn-POO-hee (nasal)', means: 'Push (on a door)' } },
      { say: 'Beware: puxe looks like push, but it means pull. That is a false friend. Many people have yanked at a door that said Empurre.' },
      {
        say: 'Next, the sign that forbids. Proibido plus an infinitive. Or Não plus a você command, like Não pise na grama (do not step on the grass).',
        board: {
          title: 'Forbidding',
          lines: [
            'Proibido fumar — no smoking',
            'Proibido estacionar — no parking',
            'Não pise na grama — keep off the grass',
            'Cuidado: piso molhado — caution: wet floor',
          ],
        },
      },
      { phrase: { text: 'Proibido fumar', say: 'proh-ee-BEE-doo foo-MAR', means: 'No smoking' } },
      { speak: { text: 'Proibido fumar', say: 'proh-ee-BEE-doo foo-MAR', means: 'No smoking' } },
      { phrase: { text: 'Cuidado: piso molhado', say: 'kwee-DAH-doo PEE-zoo moh-LYAH-doo', means: 'Caution: wet floor' } },
      {
        check: {
          ask: 'You see “Proibido estacionar” on a wall by the curb. What does it tell you?',
          replies: ['Parking is free here', 'You may not park here', 'Parking is for visitors only'],
          right: 1,
          why: 'Proibido means forbidden. Estacionar is to park, a verb in the infinitive. The sign says no parking, with no please and no explanation.',
        },
      },
      {
        say: 'Two more patterns on signs. For sale and for rent use the verb with se: Vende-se casa, Aluga-se quarto. It reads “a house is sold here”.',
        board: {
          title: 'For sale · for rent',
          lines: [
            'Vende-se casa — house for sale',
            'Aluga-se quarto — room for rent',
            'Fila preferencial — priority line',
            'Liquidação — clearance sale',
            'Desconto — discount',
          ],
        },
      },
      { phrase: { text: 'Aluga-se apartamento', say: 'ah-LOO-gah-see ah-pahr-chee-MAYN-too (nasal)', means: 'Apartment for rent' } },
      { translate: { ask: 'Write in Portuguese, as a sign: No parking.', accept: ['Proibido estacionar', 'proibido estacionar', 'não estacione', 'não estacionar', 'é proibido estacionar', 'proibido estacionar aqui', 'estacionamento proibido'], hint: 'Proibido …' } },
      {
        say: 'Now a notice, the kind taped to the door of an apartment building. Read it once for the gist: who, what, when. Do not stop at the words you miss.',
        board: {
          title: 'Aviso aos moradores',
          lines: [
            'Amanhã, das 8h às 12h,',
            'não haverá água no prédio.',
            'A caixa-d’água será limpa.',
            'Guardem água para o café da manhã.',
          ],
        },
      },
      {
        check: {
          ask: 'Read the notice. What will happen tomorrow, and why?',
          replies: ['The building will lose its elevator for the morning', 'There will be no water from 8 to 12, because the tank is being cleaned', 'The water will be dirty all day', 'The residents must leave from 8 to 12'],
          right: 1,
          why: 'Não haverá água is there will be no water, and limpa is cleaned. Caixa-d’água is the water tank. Moradores are residents, and the last line says to save some water.',
        },
      },
      { say: 'Note Guardem água. A notice speaks to every resident at once, so the command ends in -em, the plural. A single person would hear Guarde.' },
      {
        say: 'Now lunch. The prato do dia, the dish of the day, usually comes with rice and beans. Study these menu words first.',
        board: {
          title: 'Reading a menu',
          lines: [
            'Prato do dia — dish of the day',
            'Acompanha — it comes with',
            'Por quilo — a buffet paid by weight',
            'Couvert — a cover charge for bread and snacks',
            'Taxa de serviço 10% — service charge, often optional',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a lunch board with Caetano',
          at: 2,
          intro: 'Come over to the boteco table. Caetano is hungry and has the lunch board in his hand. Read it with him.',
          steps: [
            { do: 'Read the top line', see: 'PRATO DO DIA: bife acebolado, arroz, feijão e batata frita, R$ 28,00. Acompanha salada. Below it: Frango grelhado com purê, R$ 26,00. Peixe frito com farofa, R$ 32,00.' },
            {
              do: 'Work out “acebolado”',
              ask: 'Cebola is onion. What is a “bife acebolado”?',
              replies: ['A steak cooked with onions', 'A steak that is very spicy', 'A steak with cheese on top'],
              right: 0,
              why: 'The word has cebola inside it, plus -ado, like “-ed”. A bife acebolado is a steak with onions, a very common plate.',
            },
            {
              do: 'Read the drinks',
              see: 'BEBIDAS: suco de laranja R$ 8,00. Refrigerante R$ 7,00. Água com gás R$ 5,00. Água sem gás R$ 4,00. Caetano: “Com gás é com bolhinhas, sabe?” (With gas has little bubbles, you know.)',
            },
            {
              do: 'Add up your lunch',
              ask: 'You order the prato do dia and one suco de laranja. What do you pay before any service charge?',
              replies: ['R$ 34,00', 'R$ 40,00', 'R$ 36,00'],
              right: 2,
              why: 'The dish is R$ 28,00 and the juice R$ 8,00. Twenty-eight plus eight is thirty-six. Salad is included because the line says acompanha salada.',
            },
            {
              do: 'Read the fine print',
              ask: 'The bottom says “Taxa de serviço de 10% opcional”. What is it?',
              replies: ['A 10% tax the restaurant must charge you', 'A 10% discount for paying in cash', 'A 10% tip the restaurant adds, and you may choose not to pay'],
              right: 2,
              why: 'Taxa de serviço is a service charge, a tip added to the bill. This menu marks it opcional, so you may decline it. Always read the bottom of the bill.',
            },
          ],
          record: 'Write one real sign or menu line from your own day and say what it means in Portuguese.',
          after: 'Muito bem. A menu is a small text with big rules. Now you know most of them.',
        },
      },
      { say: 'Menus also say how a dish is cooked: grelhado is grilled, frito fried, assado roasted, cozido boiled. Learn those and you can order.' },
      { speak: { text: 'Eu queria o prato do dia, por favor.', say: 'EH-oo keh-REE-uh oo PRAH-too doo JEE-uh por fah-VOR', means: 'I would like the dish of the day, please.' } },
      { speak: { text: 'Quanto custa o suco de laranja?', say: 'KWAHN-too KOOS-tah oo SOO-koo jee lah-RAHN-zhuh', means: 'How much is the orange juice?' } },
      { translate: { ask: 'Write in Portuguese: The restroom is closed.', accept: ['O banheiro está fechado.', 'o banheiro esta fechado', 'banheiro fechado', 'o banheiro fechou', 'o sanitário está fechado'], hint: 'O banheiro … fechado.' } },
      {
        listen: {
          text: 'O prato do dia é frango grelhado com arroz.',
          ask: 'What is the dish of the day?',
          replies: ['Grilled chicken with rice', 'Fried fish with rice', 'Steak with onions'],
          right: 0,
          why: 'Frango is chicken and grelhado is grilled. The fish would be peixe frito and the steak bife.',
        },
      },
      {
        check: {
          ask: 'A sign on a pharmacy window reads “Aberto 24 horas”. What can you count on?',
          replies: ['It opens at 24 o’clock', 'It is closed for 24 hours', 'It is open all day and all night'],
          right: 2,
          why: 'Aberto is open, and 24 horas is twenty-four hours, so around the clock. Fechado would be the word for closed.',
        },
      },
      { pause: PAUSE_1 },
      {
        note: {
          prompt: 'Think of a sign or a menu in your own town. Write it in Portuguese and note which words you already knew.',
          example: 'Proibido estacionar. I knew estacionar because of “station” and “stay”.',
        },
      },
      { say: 'Good. You read this lesson with the words you knew and the pattern you saw. That is how readers work. Next time: the news.' },
    ],
    recap: [
      'Signs are short: Empurre, Puxe, Proibido + infinitive, Cuidado, Vende-se, Aluga-se.',
      'A notice answers who, what and when. Read for the gist before you hunt for words.',
      'On a menu, acompanha means it comes with, por quilo is by weight and the taxa de serviço is a usual 10% that a bill may mark optional.',
      'Prices are written R$ 28,00, with a comma for the cents, and said vinte e oito reais.',
    ],
    words: [
      { term: 'empurre', means: 'push', say: 'ayn-POO-hee (nasal)' },
      { term: 'puxe', means: 'pull', say: 'POO-shee' },
      { term: 'proibido', means: 'forbidden', say: 'proh-ee-BEE-doo' },
      { term: 'cuidado', means: 'caution, careful', say: 'kwee-DAH-doo' },
      { term: 'aberto / fechado', means: 'open / closed', say: 'ah-BEHR-too / feh-SHAH-doo' },
      { term: 'saída', means: 'exit', say: 'sah-EE-duh' },
      { term: 'vende-se', means: 'for sale', say: 'VAYN-jee-see (nasal)' },
      { term: 'aluga-se', means: 'for rent', say: 'ah-LOO-gah-see' },
      { term: 'prato do dia', means: 'dish of the day', say: 'PRAH-too doo JEE-uh' },
      { term: 'acompanha', means: 'comes with', say: 'ah-kohm-PAH-nyuh' },
      { term: 'por quilo', means: 'by weight (a buffet)', say: 'por KEE-loo' },
      { term: 'taxa de serviço', means: 'service charge', say: 'TAH-shuh jee sehr-VEE-soo' },
    ],
    homework: {
      deed: 'Read five real Portuguese signs or menu lines and say what each means',
      how: 'Find five real examples in Portuguese: a restaurant menu on a website (search “cardápio” and a Brazilian city), a photo of a sign, or a building notice. For each, write the Portuguese and your English in one line. Mark the one you needed most to guess.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'port301-2',
    title: 'The news: headlines, cognates and falsos amigos',
    minutes: 13,
    goals: [
      'Read a headline in its short, present-tense style',
      'Use word endings to spot cognates, and avoid common falsos amigos',
      'Pull who, what, where and how much from a short article',
    ],
    steps: [
      {
        say: 'Bem-vindo de volta. Dona Zuleide has the front pages out. Today you read the news, and you need no dictionary for most of it.',
        board: {
          title: 'PORT 301 · Lesson 2: The news',
          lines: [
            'Headlines: present tense for what happened',
            'Cognates: -ção, -dade, -ico, -mente',
            'Falsos amigos: look like English, mean something else',
            'An article: who, what, where, when, how much',
          ],
        },
      },
      { say: 'Headlines have a style: few small words, and the verb in the present, even for news that already happened. Governo anuncia: the government announced.' },
      {
        say: 'Look at these. The present tense means it just happened. A future plan uses vai plus the infinitive, or the future form. Context tells you which.',
        board: {
          title: 'Reading headlines',
          lines: [
            'Prefeitura anuncia obras em 12 bairros',
            'Time vence e vai à final do campeonato',
            'Chuva forte alaga ruas e atrasa ônibus',
            'Escolas terão aulas de robótica a partir de março',
          ],
        },
      },
      { phrase: { text: 'Time vence e vai à final', say: 'CHEE-mee VAYN-see ee vah-ee ah fee-NAHW', means: 'The team wins and goes to the final.' } },
      { say: 'Vence is wins, and in a headline also won. Alaga is new, but chuva is rain and ruas is streets, so alaga means floods. You guessed from the scene.' },
      {
        check: {
          ask: 'The headline reads “Prefeitura anuncia obras em 12 bairros”. What happened?',
          replies: ['Twelve neighborhoods asked for new buildings', 'City hall announced construction work in twelve neighborhoods', 'The city will stop all work next year'],
          right: 1,
          why: 'Prefeitura is city hall, anuncia is announces (or announced), and obras are works or construction. Bairros are neighborhoods.',
        },
      },
      {
        say: 'Your first weapon is the cognate. Many Portuguese words end in a pattern that matches an English one. Spot the ending and you can read the word.',
        board: {
          title: 'Cognate endings',
          lines: [
            '-ção = -tion: inflação, eleição, população, educação',
            '-dade = -ty: cidade, universidade, oportunidade',
            '-ico = -ic: econômico, político, histórico',
            '-mente = -ly: rapidamente, finalmente',
            '-oso = -ous: famoso, perigoso, curioso',
          ],
        },
      },
      { phrase: { text: 'A inflação sobe e a população reclama.', say: 'ah een-flah-SOWN (nasal) SOH-bee ee ah poh-poo-lah-SOWN (nasal) heh-KLAH-muh', means: 'Inflation rises and the people complain.' } },
      { speak: { text: 'A educação é uma oportunidade.', say: 'ah eh-doo-kah-SOWN (nasal) EH OO-muh oh-por-too-nee-DAH-jee', means: 'Education is an opportunity.' } },
      { say: 'Notice: cidade is city, universidade is university, oportunidade is opportunity. One ending, one job, in hundreds of words.' },
      { say: 'Headlines are packed with these long words, so a reader who knows the endings gets through a front page in a minute.' },
      { say: 'The trap is the falso amigo, the false friend. It looks like an English word and means something else. Learn the main ones once and they stop biting.' },
      {
        say: 'These are the ones that appear in the news most. Notice that some are the opposite of what your eye expects.',
        board: {
          title: 'Falsos amigos',
          lines: [
            'atualmente = currently  (not “actually”: na verdade)',
            'pretender = to intend  (not “pretend”)',
            'assistir = to watch  (to assist = ajudar)',
            'resumir = to summarize  (not “resume”)',
            'oficina = workshop  (office = escritório)',
          ],
        },
      },
      {
        check: {
          ask: 'A headline says “Governo pretende reduzir filas nos hospitais”. What does the government do?',
          replies: ['It pretends to reduce lines', 'It intends to reduce the lines at hospitals', 'It refuses to reduce the lines'],
          right: 1,
          why: 'Pretender is to intend, one of the most famous falsos amigos. Reduzir is reduce and filas are lines or queues.',
        },
      },
      {
        say: 'More: biblioteca is a library, a bookstore is a livraria. Lanche is a snack. Parentes are relatives, not parents.',
        board: {
          title: 'More falsos amigos',
          lines: [
            'biblioteca = library  (bookstore = livraria)',
            'parentes = relatives  (parents = pais)',
            'lanche = snack  (lunch = almoço)',
            'puxar = to pull  (to push = empurrar)',
            'esquisito = strange',
          ],
        },
      },
      { phrase: { text: 'Eu pretendo ler o jornal hoje.', say: 'EH-oo preh-TAYN-doo leh-HAR oo zhor-NAHW OH-zhee', means: 'I intend to read the paper today.' } },
      { translate: { ask: 'Write in Portuguese: I am watching the news.', accept: ['Eu estou assistindo ao jornal.', 'estou assistindo ao jornal', 'eu estou assistindo o jornal', 'estou assistindo o jornal', 'eu estou assistindo às notícias', 'estou assistindo às notícias', 'eu assisto ao jornal', 'assisto ao jornal', 'estou assistindo ao noticiário', 'eu estou assistindo ao noticiário', 'estou vendo o jornal', 'eu estou vendo o jornal', 'estou vendo as notícias', 'eu estou vendo as notícias'], hint: 'Eu estou … ao jornal.' } },
      {
        say: 'Now an article. The main facts are in its first sentences. Read for who, what, where, when, how much. A word you miss may not matter.',
        board: {
          title: 'Notícia',
          lines: [
            'Prefeitura inaugura biblioteca no Jardim das Flores',
            'A biblioteca tem 5 mil livros e abre de segunda a sábado,',
            'das 9h às 18h. A entrada é gratuita. Haverá oficinas de',
            'leitura para crianças. A obra custou R$ 2 milhões.',
          ],
        },
      },
      {
        lab: {
          title: 'The newsstand: headlines and the library story',
          at: 1,
          intro: 'Come to the newsstand. Dona Zuleide has put a few headlines out for you, and she is watching to see how you do.',
          steps: [
            { do: 'Read the first front page', see: 'Dona Zuleide taps the paper: “Comece pela manchete.” The big print says: TIME VENCE E VAI À FINAL. Smaller: Chuva forte alaga ruas e atrasa ônibus.' },
            {
              do: 'Read the sports headline',
              ask: 'What happened to the team?',
              replies: ['It lost and went home', 'It won and goes to the final', 'It will play tomorrow'],
              right: 1,
              why: 'Vence is wins, in the headline’s present tense, and vai à final is goes to the final. Both mean the news already happened.',
            },
            {
              do: 'Read the weather story',
              ask: 'Why are the buses late?',
              replies: ['Heavy rain flooded the streets', 'The bus drivers are on strike', 'A fire closed the road'],
              right: 0,
              why: 'Chuva forte is heavy rain and ruas are streets, so alaga means floods. Atrasa ônibus is delays buses, so the flooding is the cause.',
            },
            { do: 'Turn to the third page', see: 'Dona Zuleide: “Agora uma notícia de bairro.” You read the library story: Prefeitura inaugura biblioteca no Jardim das Flores. A entrada é gratuita.' },
            {
              do: 'Check the price of entry',
              ask: 'From the library story, how much does it cost to enter?',
              replies: ['R$ 2 milhões', 'Nothing: the entrance is free', 'R$ 5 a person'],
              right: 1,
              why: 'Gratuita means free of charge. The R$ 2 milhões is what the building cost the city, not the price of entry.',
            },
            {
              do: 'Watch the false friend',
              ask: 'Haverá oficinas de leitura. What will the library host?',
              replies: ['Reading workshops', 'A reading office', 'Reading contests'],
              right: 0,
              why: 'An oficina is a workshop. It looks like office, but the word for office is escritório. A car repair shop is an oficina too.',
            },
          ],
          record: 'Pick one headline from a Brazilian news site and write what you think it says before you check.',
          after: 'Parabéns. You just read three stories at a newsstand. Real readers do exactly this, headline first.',
        },
      },
      { speak: { text: 'Prefeitura anuncia obras.', say: 'preh-fay-TOO-ruh ah-NOON-see-uh OH-brahs', means: 'City hall announces construction.' } },
      { phrase: { text: 'A entrada é gratuita.', say: 'ah ayn-TRAH-duh EH grah-too-EE-tuh', means: 'Entry is free.' } },
      { speak: { text: 'Eu assisto ao jornal toda manhã.', say: 'EH-oo ah-SEES-too ow zhor-NAHW toh-duh mahn-YAHN (nasal)', means: 'I watch the news every morning.' } },
      { translate: { ask: 'Write in Portuguese: The library is free.', accept: ['A biblioteca é gratuita.', 'a biblioteca é grátis', 'a biblioteca e gratuita', 'a biblioteca é de graça'], hint: 'A biblioteca … gratuita.' } },
      {
        listen: {
          text: 'Atualmente, a biblioteca abre aos sábados.',
          ask: 'What does she say?',
          replies: ['The library is currently open on Saturdays', 'The library actually closes on Saturdays', 'The library will open next Saturday'],
          right: 0,
          why: 'Atualmente is currently or these days, not actually. Abre aos sábados is opens on Saturdays.',
        },
      },
      { pause: PAUSE_2 },
      {
        explain: {
          ask: 'In your own words, how do you read a Portuguese headline, and what is a falso amigo?',
          look: ['present', 'cognate', 'false', 'friend', 'context', 'gist'],
          model: 'Headlines use the present tense for news that just happened and leave out small words. I read the nouns first and use cognate endings like -ção. A falso amigo looks like an English word but means something else, like pretender, which means to intend.',
        },
      },
      { say: 'Excelente. You can now pick up a Brazilian paper without a dictionary and get the idea. Next: text messages, ads and one very polite email.' },
    ],
    recap: [
      'Headlines use the present tense for news that just happened, and drop articles and small words.',
      'Cognate endings: -ção is -tion, -dade is -ty, -ico is -ic, -mente is -ly, -oso is -ous.',
      'Falsos amigos: pretender intends, assistir watches, atualmente is currently, oficina is a workshop, biblioteca is a library.',
      'Read an article for who, what, where, when and how much, and let a few unknown words go.',
    ],
    words: [
      { term: 'manchete', means: 'headline', say: 'mahn-SHEH-chee (nasal)' },
      { term: 'notícia', means: 'news item, piece of news', say: 'noh-CHEE-see-uh' },
      { term: 'jornal', means: 'newspaper', say: 'zhor-NAHW' },
      { term: 'prefeitura', means: 'city hall', say: 'preh-fay-TOO-ruh' },
      { term: 'gratuito', means: 'free of charge', say: 'grah-too-EE-too' },
      { term: 'atualmente', means: 'currently', say: 'ah-too-ahw-MAYN-chee (nasal)' },
      { term: 'pretender', means: 'to intend', say: 'preh-tayn-DEHR (nasal)' },
      { term: 'assistir', means: 'to watch', say: 'ah-sees-CHEER' },
      { term: 'oficina', means: 'workshop; repair shop', say: 'oh-fee-SEE-nuh' },
      { term: 'biblioteca', means: 'library', say: 'bee-blee-oh-TEH-kuh' },
      { term: 'parentes', means: 'relatives', say: 'pah-RAYN-cheess (nasal)' },
      { term: 'inflação', means: 'inflation', say: 'een-flah-SOWN (nasal)' },
    ],
    homework: {
      deed: 'Read three real Brazilian headlines and the first lines of one article',
      how: 'Open a Brazilian news site (G1, Folha, UOL or any other). Copy three headlines, write what each says in English, then read the first two sentences of one article and note who, what, where and how much. Circle every cognate and any falso amigo you find.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'port301-3',
    title: 'Texts, ads and a formal email: vc, tb, att.',
    minutes: 13,
    goals: [
      'Read text-message abbreviations such as vc, tb, pq, n and blz',
      'Read an ad, with its offers and its fine print',
      'Read and write the frame of a formal email',
    ],
    steps: [
      {
        say: 'Oi, tudo bem? Today you read three kinds of writing that are not in any textbook: texts, ads, and a formal email. Each has its own code.',
        board: {
          title: 'PORT 301 · Lesson 3: Texts, ads, email',
          lines: [
            'Texts: vc, tb, pq, n, hj, blz, vlw, kkk',
            'Ads: promoção, frete grátis, sem juros',
            'Formal email: Prezado… Atenciosamente',
            'Know who you are writing to',
          ],
        },
      },
      { say: 'Texts also spell speech: tô is estou, tá is está, né is não é. You will meet them again in PORT 302.' },
      { say: 'Capitals mean shouting, as in English, and a kkk or a smile makes even a blunt message friendly. Read the mood as well as the words.' },
      { say: 'Brazilians text fast. They shorten words by dropping vowels, and the shortened word is the one you will see. It is a code, but it is a small one.' },
      {
        say: 'Start with the ones you will see in nearly every text. Say each in your head as the full word, then read the sentence.',
        board: {
          title: 'Texting code',
          lines: [
            'vc = você · tb = também · q = que · n = não',
            'hj = hoje · td = tudo · mt = muito · msg = mensagem',
            'fds = fim de semana · dps = depois',
            'blz = beleza (OK) · vlw = valeu (thanks)',
            'bjs = beijos · flw = falou (bye) · kkk, rsrs = haha',
          ],
        },
      },
      { phrase: { text: 'Vc vem hj? Tb vou!', say: 'voh-SEH VAYN (nasal) OH-zhee? tahm-BAYN (nasal) VOH', means: 'Are you coming today? I am going too!' } },
      { say: 'Watch pq. It is one abbreviation for two words: por que (why) and porque (because). Read the sentence and you know which one it is.' },
      {
        check: {
          ask: 'A friend texts: “Pq vc n veio ontem?” What does pq mean here?',
          replies: ['Because', 'Why', 'Perhaps'],
          right: 1,
          why: 'It is a question about yesterday: why didn’t you come? A reply like “Pq tive aula” would use pq as because. The question mark gives it away.',
        },
      },
      { phrase: { text: 'Blz, a gente se fala amanhã. Bjs!', say: 'beh-LEH-zuh ah ZHAYN-chee see FAH-lah ah-mahn-YAHN BAY-zhoos', means: 'OK, we will talk tomorrow. Kisses!' } },
      { say: 'Ads are written in short, loud bursts. They love the imperative: Aproveite, Compre, Confira. It is the same você command you saw on the signs.' },
      { speak: { text: 'Bom dia, gostaria de saber o preço.', say: 'bohn JEE-uh goh-stah-REE-uh jee sah-BEHR oo PREH-soo', means: 'Good morning, I would like to know the price.' } },
      { speak: { text: 'Valeu! Até amanhã.', say: 'vah-LEH-oo ah-TEH ah-mahn-YAHN (nasal)', means: 'Thanks! See you tomorrow.' } },
      { say: 'Laughter is written kkk or rsrs. More k’s means more laughing. Nobody counts the letters, and nobody is laughing at you.' },
      { say: 'One more trick: letters stand for sounds. q is que and n is não, so “o q vc quer?” is o que você quer, what do you want. Say it aloud and it opens up.' },
      {
        say: 'Now ads. An ad promises a lot in few words and puts the real terms in tiny print. Read the big words, then check the small ones.',
        board: {
          title: 'Reading an ad',
          lines: [
            'Promoção! Leve 3, pague 2 — take 3, pay for 2',
            'Frete grátis acima de R$ 99 — free shipping over R$ 99',
            'Em até 10x sem juros — up to 10 payments, no interest',
            'Válido até domingo — valid until Sunday',
            'Consulte condições — see the terms',
          ],
        },
      },
      {
        lab: {
          title: 'Caetano’s phone: a text, an ad and an email',
          at: 2,
          intro: 'Come over to the boteco table. Caetano has his phone out and wants help reading things that popped up all at once.',
          steps: [
            { do: 'Read his friend’s text', see: 'On the screen: “Oi! Vc vem hj? Tô com fome rs. Pq n vem mais cedo? Bjs.” Caetano: “É a minha prima. Ela escreve assim.”' },
            {
              do: 'Read the question in the text',
              ask: 'What does the cousin ask?',
              replies: ['Are you coming today? Why not come earlier?', 'Did you eat today? Why not come tomorrow?', 'Are you hungry? Why not eat earlier?'],
              right: 0,
              why: 'Vc vem hj? is Are you coming today? Pq n vem mais cedo? is Why don’t you come earlier? Tô com fome is I’m hungry. The cousin is the one hungry.',
            },
            { do: 'Open the ad', see: 'A shop banner: PROMOÇÃO! Leve 3 camisetas e pague 2. Cada uma R$ 40,00. Frete grátis acima de R$ 99. Em até 10x sem juros. Válido até domingo.' },
            {
              do: 'Do the math',
              ask: 'You take three shirts at R$ 40 each. How much do you pay?',
              replies: ['R$ 120,00', 'R$ 80,00', 'R$ 99,00'],
              right: 1,
              why: 'Leve 3, pague 2 means you pay for two: 2 × 40 = R$ 80,00. Without the promotion it would be R$ 120,00.',
            },
            { do: 'Open the email', see: 'Prezada Sra. Lima, Segue em anexo o documento solicitado. Aguardo retorno. Atenciosamente, Marcos Dias.' },
            {
              do: 'Read the email’s closing request',
              ask: 'What does “Aguardo retorno” ask?',
              replies: ['I will return the document tomorrow', 'I am waiting for your reply', 'Please attach another document'],
              right: 1,
              why: 'Aguardar is to wait for, and retorno is a reply or return. Segue em anexo means attached is, and Atenciosamente is the formal closing, like sincerely.',
            },
          ],
          record: 'Write one real message you could send to a friend in texting code, then the same in full words.',
          after: 'Three texts, three codes. You switched registers in seconds, and that is real reading.',
        },
      },
      {
        say: 'A formal email has a fixed frame. Open with Prezado or Prezada, say what you want, close with Atenciosamente, often shortened to Att.',
        board: {
          title: 'Formal email frame',
          lines: [
            'Prezado Sr. Souza, / Prezada Sra. Lima, / Prezados,',
            'Gostaria de saber… · Segue em anexo…',
            'Aguardo retorno. · Desde já agradeço.',
            'Atenciosamente, / Cordialmente, / Att.',
            'With a friend: Oi, Ana, … Abs / Beijos',
          ],
        },
      },
      { phrase: { text: 'Prezada Sra. Lima, segue em anexo o documento.', say: 'preh-ZAH-duh seen-YOH-ruh LEE-muh SEH-gee ayn ah-NEK-soo oo doh-koo-MAYN-too (nasal)', means: 'Dear Ms. Lima, the document is attached.' } },
      { phrase: { text: 'Aguardo retorno. Atenciosamente.', say: 'ah-GWAR-doo heh-TOR-noo. ah-tayn-see-oh-zah-MAYN-chee (nasal)', means: 'I await your reply. Sincerely.' } },
      { speak: { text: 'Desde já agradeço.', say: 'DEHZ-jee zhah ah-grah-DEH-soo', means: 'Thanks in advance.' } },
      {
        check: {
          ask: 'You are writing to a company about a job. Which closing fits best?',
          replies: ['Bjs e até mais!', 'Valeu, flw!', 'Atenciosamente,', 'Abraço, kkk'],
          right: 2,
          why: 'Atenciosamente is the standard formal closing. Bjs, valeu, flw and kkk are for friends. Between them, Abs or Abraço is friendly but still polite.',
        },
      },
      { translate: { ask: 'Write in Portuguese, as a text: I am coming today too.', accept: ['Eu vou hoje também.', 'vou hoje também', 'eu vou hj tb', 'vou hj tb', 'tb vou hj', 'eu venho hoje também', 'venho hoje também', 'eu também vou hoje', 'também vou hoje', 'eu também venho hoje', 'hoje eu também vou', 'eu também vou hj', 'tb vou hoje'], hint: 'Eu … hoje …' } },
      { translate: { ask: 'Write in Portuguese: Thanks, see you tomorrow.', accept: ['Obrigado, até amanhã.', 'obrigado até amanhã', 'obrigada, até amanhã', 'obrigada até amanhã', 'valeu, até amanhã', 'valeu até amanhã', 'obrigado, a gente se vê amanhã', 'obrigada, a gente se vê amanhã', 'obrigado, nos vemos amanhã', 'obrigada, nos vemos amanhã', 'obrigado, te vejo amanhã', 'obrigada, te vejo amanhã', 'valeu, a gente se vê amanhã'], hint: 'Obrigado, até …' } },
      {
        listen: {
          text: 'Segue em anexo o contrato.',
          ask: 'What does the email say?',
          replies: ['The contract is attached', 'The contract will be sent next week', 'Please return the contract'],
          right: 0,
          why: 'Segue em anexo means attached is, a stock phrase for sending a file. The contract is the thing attached.',
        },
      },
      {
        code: {
          title: 'A formal email',
          kind: 'write',
          prompt: 'In Portuguese, write a short formal email (four to eight sentences) to a language school. Say who you are, say you would like to know about a course, ask about its price, and close properly.',
          starter: 'Oi, tudo bem?',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Opens with Prezado, Prezada or Prezados', uses: 'Prezad[oa]s?\\b', flags: 'i' },
            { name: 'Uses gostaria', uses: '\\bgostaria\\b', flags: 'i' },
            { name: 'Asks at least one question', uses: '\\?' },
            { name: 'Closes with Atenciosamente or Cordialmente', uses: '(Atenciosamente|Cordialmente)', flags: 'i' },
          ],
          hints: [
            'Open with Prezados, and say your name: Meu nome é …',
            'Use gostaria de saber: Gostaria de saber mais sobre o curso de português.',
            'Ask something with a question mark: Qual é o preço do curso? Then close with Atenciosamente, and your name.',
          ],
          solution: 'Prezados,\n\nMeu nome é Ana Silva e sou estudante. Gostaria de saber mais sobre o curso de português para iniciantes. Qual é o preço? Há aulas à noite? Desde já agradeço.\n\nAtenciosamente,\nAna Silva',
          review: 'The professor looks for the formal frame (Prezado, gostaria, Atenciosamente), a clear request, a question, and no texting code such as vc or pq in a formal email.',
          after: 'Perfeito. That is a real email you could send, and a Brazilian school would take it seriously.',
        },
      },
      { pause: PAUSE_3 },
      {
        note: {
          prompt: 'Write three texting abbreviations you will need to read and what each stands for, then add the one that surprised you.',
          example: 'vc = você, tb = também, pq = por que or porque. The pq with two meanings surprised me.',
        },
      },
      { say: 'Bom trabalho. Next time: no texting code, no ad. Just one page of real writing, a crônica, and you read it without a dictionary.' },
    ],
    recap: [
      'Texting code drops vowels: vc, tb, q, n, hj, td, mt, msg, fds. Say the full word in your head and read.',
      'Pq is por que or porque. Blz is OK, vlw thanks, flw bye, bjs kisses, kkk and rsrs laughing.',
      'An ad puts the offer in big print and the terms in small: Leve 3, pague 2; frete grátis; em até 10x sem juros; consulte condições.',
      'A formal email opens with Prezado, says what you want, and closes with Atenciosamente or Att. Texting code stays out of it.',
    ],
    words: [
      { term: 'vc / tb', means: 'você / também', say: 'voh-SEH / tahm-BAYN (nasal)' },
      { term: 'hoje', means: 'today', say: 'OH-zhee' },
      { term: 'beleza', means: 'OK, cool', say: 'beh-LEH-zuh' },
      { term: 'valeu', means: 'thanks (casual)', say: 'vah-LEH-oo' },
      { term: 'promoção', means: 'sale, special offer', say: 'proh-moh-SOWN (nasal)' },
      { term: 'frete grátis', means: 'free shipping', say: 'FREH-chee GRAH-cheess' },
      { term: 'sem juros', means: 'with no interest', say: 'sayn ZHOO-roos (nasal)' },
      { term: 'prezado', means: 'dear (formal)', say: 'preh-ZAH-doo' },
      { term: 'atenciosamente', means: 'sincerely', say: 'ah-tayn-see-oh-zah-MAYN-chee (nasal)' },
      { term: 'segue em anexo', means: 'attached is', say: 'SEH-gee ayn ah-NEK-soo (nasal)' },
      { term: 'aguardo retorno', means: 'I await your reply', say: 'ah-GWAR-doo heh-TOR-noo' },
      { term: 'desde já agradeço', means: 'thanks in advance', say: 'DEHZ-jee zhah ah-grah-DEH-soo' },
    ],
    homework: {
      deed: 'Write a formal email in Portuguese and a text to a friend, then compare',
      how: 'Write a four-sentence formal email in Portuguese to a real or made-up business (a shop, a school, a hotel): Prezado…, gostaria de saber…, a question, Atenciosamente. Then write the same news in a text to a friend, in texting code. Underline the words that changed.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'port301-4',
    title: 'A crônica: a real page without a dictionary',
    minutes: 14,
    goals: [
      'Say what a crônica is and how it differs from a news story',
      'Guess a new word from its family, its grammar and its scene',
      'Read a short crônica for its gist and its small joke',
    ],
    steps: [
      {
        say: 'Boa tarde! Today you read a real kind of page, one that Brazil made its own: the crônica. We read it with no dictionary at all.',
        board: {
          title: 'PORT 301 · Lesson 4: A crônica',
          lines: [
            'Crônica: a short, witty essay in the newspaper',
            'A small scene, a smile, a thought',
            'Read for the gist; guess the new words',
            'Four tools: cognates, word family, grammar, scene',
          ],
        },
      },
      { say: 'A crônica is not a history chronicle. It is a short piece on an ordinary moment: the bakery, the bus, a neighbor. The tone is warm and a little funny.' },
      { say: 'Rubem Braga, Fernando Sabino, Clarice Lispector and Luis Fernando Verissimo all wrote crônicas for newspapers. People still read them.' },
      {
        say: 'You do not need every word. You need tools for the ones you miss. Here are the four that readers use without noticing.',
        board: {
          title: 'Guessing a new word',
          lines: [
            '1. Cognate: does it look like an English word?',
            '2. Family: do you know a word with the same root?',
            '3. Grammar: is it a noun, verb, adjective? an ending?',
            '4. Scene: what would make sense here?',
            'If none work: skip it and keep reading.',
          ],
        },
      },
      { phrase: { text: 'Sono é a vontade de dormir.', say: 'SOH-noo EH ah vohn-TAH-jee jee dor-MEER', means: 'Sleep is the wish to sleep.' } },
      { say: 'Try the family tool. Sono is sleep: tenho sono, I am sleepy. So what is sonolenta? An ending like -lenta often means full of that quality.' },
      {
        check: {
          ask: 'You know that sono is sleep. In “Dona Lúcia aparece sonolenta”, what is she like?',
          replies: ['Angry', 'Sleepy', 'Hungry'],
          right: 1,
          why: 'Sonolenta comes from sono. An -lento or -lenta ending, like violento, often means having a lot of something. Sleepy fits a woman who has just got out of bed.',
        },
      },
      {
        say: 'Here is the crônica, in a shortened form. First read it for the gist, once, quickly. Who are the two people, and what do they say?',
        board: {
          title: 'A padaria do seu Aurélio',
          lines: [
            'Todo sábado, o seu Aurélio abre a padaria às cinco. O cheiro',
            'do pão fresco acorda a rua inteira. Dona Lúcia aparece de',
            'chinelo, sonolenta, e pede seis pãezinhos e um pouquinho',
            'de conversa. — O senhor está com cara de cansado — diz ela.',
            '— É a idade, dona Lúcia. Mas, se eu parar, quem acorda o bairro?',
          ],
        },
      },
      { say: 'The gist: Seu Aurélio, a baker, opens at five every Saturday. The smell wakes the street and a neighbor comes in. He is tired, but proud.' },
      { say: 'Now tools. Pãezinhos is pão plus -zinho, the little ending: rolls. Pouquinho is a little bit. Cara de cansado is a tired face.' },
      {
        check: {
          ask: 'Dona Lúcia tells him “O senhor está com cara de cansado.” What is she saying?',
          replies: ['You look tired', 'You look hungry', 'You look younger'],
          right: 0,
          why: 'Cara is face and cansado is tired, so he has a tired face. She says it kindly, and he answers with a joke about age.',
        },
      },
      { say: 'Notice how little the writer explains. A crônica trusts you. It sets a scene and lets you smile at the end. Reading is a kind of listening.' },
      { phrase: { text: 'Todo sábado, o padeiro abre às cinco.', say: 'TOH-doo SAH-bah-doo oo pah-DAY-roo AH-bree ahs SEEN-koo', means: 'Every Saturday, the baker opens at five.' } },
      { speak: { text: 'O cheiro do pão acorda a rua inteira.', say: 'oo SHAY-roo doo POWN (nasal) ah-KOR-duh ah HOO-uh een-TAY-ruh', means: 'The smell of bread wakes the whole street.' } },
      { phrase: { text: 'Eu estou com sono.', say: 'EH-oo ehs-TOH kohm SOH-noo', means: 'I am sleepy.' } },
      { speak: { text: 'Eu estou com sono hoje.', say: 'EH-oo ehs-TOH kohm SOH-noo OH-zhee', means: 'I am sleepy today.' } },
      { translate: { ask: 'Write in Portuguese: The bakery opens at five.', accept: ['A padaria abre às cinco.', 'a padaria abre as cinco', 'a padaria abre às 5', 'a padaria abre às cinco horas', 'a padaria abre às 5h'], hint: 'A padaria … às cinco.' } },
      {
        say: 'The last line: Se eu parar is if I stop, the future subjunctive from PORT 202. Quem acorda o bairro? is the joke: he is the alarm clock.',
        board: {
          title: 'How the joke works',
          lines: [
            'He is tired. He could stop and rest.',
            'But: Se eu parar, quem acorda o bairro?',
            'His tiredness has a purpose.',
            'A crônica ends on a smile, not a lesson.',
          ],
        },
      },
      {
        lab: {
          title: 'A second crônica at the newsstand',
          at: 1,
          intro: 'Come to the newsstand. Dona Zuleide has cut a short crônica out of Sunday’s paper. Read it with her, and trust your four tools.',
          steps: [
            { do: 'Read the clipping once', see: 'Na fila do banco, um senhor me contou que nunca usa o celular. “Prefiro olhar as pessoas”, disse. Achei que ele exagerava. Mas, enquanto esperava, percebi que eu era o único de cabeça baixa, olhando a tela.' },
            {
              do: 'Guess “exagerava”',
              ask: 'Think of English “exaggerate”. What did the narrator think of the man?',
              replies: ['That he was lying and angry', 'That he was exaggerating', 'That he was right'],
              right: 1,
              why: 'Exagerava is a cognate of exaggerated, and the imperfect shows a thought he had at that time. Then the story turns: he was wrong.',
            },
            {
              do: 'Guess “cabeça baixa”',
              ask: 'Cabeça is head. Everyone looks at a screen. What does “de cabeça baixa” describe?',
              replies: ['With the head down', 'With the head up', 'With a headache'],
              right: 0,
              why: 'Baixa is low or down, as in baixo. The scene supplies the rest: people looking down at their phones.',
            },
            { do: 'Read the last line', see: 'O senhor sorriu: “Na minha idade, o tempo é caro demais para gastar na tela.” Dona Zuleide: “Gostei do final.” (I liked the ending.)' },
            {
              do: 'Find the point',
              ask: 'What is the small point of the crônica?',
              replies: ['Phones are bad and should be banned', 'The narrator was the one looking down, and the old man had it right', 'The old man could not afford a phone'],
              right: 1,
              why: 'The narrator noticed himself in the scene. The old man makes a gentle point about time. A crônica ends with a smile, not a rule.',
            },
          ],
          record: 'In two sentences, write what the crônica was about and the one word you guessed and how.',
          after: 'Muito bem. You read a whole page with no dictionary. That is what you came here for.',
        },
      },
      { say: 'The little ending -inho or -inha is usually affection, not size: pouquinho, pãezinhos. PORT 302 gives it a whole lesson.' },
      { speak: { text: 'O tempo é caro demais para gastar.', say: 'oo TAYM-poo EH KAH-roo jee-MAH-eess PAH-rah gah-STAR', means: 'Time is too dear to waste.' } },
      { translate: { ask: 'Write in Portuguese: A little bit of conversation.', accept: ['um pouquinho de conversa', 'um pouquinho de papo', 'um pouco de papo', 'um pouco de conversa', 'um bocadinho de conversa', 'uma conversinha'], hint: 'Um pouquinho de …' } },
      {
        listen: {
          text: 'Dona Lúcia aparece de chinelo, sonolenta.',
          ask: 'How does Dona Lúcia arrive?',
          replies: ['Sleepy and in slippers', 'Angry and in shoes', 'Hungry and with a basket'],
          right: 0,
          why: 'Sonolenta is sleepy, from sono, and de chinelo is in slippers or sandals. The scene is a woman who has just left her bed.',
        },
      },
      { phrase: { text: 'Se eu parar, quem acorda o bairro?', say: 'see EH-oo pah-RAR kayn ah-KOR-duh oo BAHY-hoo', means: 'If I stop, who wakes the neighborhood?' } },
      {
        code: {
          title: 'Summarize the crônica',
          kind: 'write',
          prompt: 'In Portuguese, write three to six short sentences summarizing “A padaria do seu Aurélio”: who he is, what he does, who comes, what she says and how he answers.',
          starter: 'A padaria abre cedo.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Mentions the baker (Aurélio or padeiro)', uses: '(Aur[eé]lio|padeiro)', flags: 'i' },
            { name: 'Mentions the bakery or the bread', uses: '(padaria|pão|pães|pãezinhos)', flags: 'i' },
            { name: 'Mentions Dona Lúcia', uses: 'L[úu]cia', flags: 'i' },
            { name: 'Says he wakes the neighborhood or the street', uses: '(acorda|acordar)', flags: 'i' },
          ],
          hints: [
            'Start with the baker: O seu Aurélio é padeiro e abre a padaria às cinco.',
            'Add who comes: A Dona Lúcia aparece sonolenta e pede pãezinhos.',
            'End with his joke: Ele diz que, se parar, ninguém acorda o bairro.',
          ],
          solution: 'O seu Aurélio abre a padaria às cinco da manhã todo sábado. O cheiro do pão acorda a rua. A Dona Lúcia aparece sonolenta e pede seis pãezinhos. Ela diz que ele está cansado. Ele responde que, se parar, ninguém acorda o bairro.',
          review: 'The professor looks for the who, what and joke of the crônica, in simple correct Portuguese, with the baker, Dona Lúcia, the bread and acordar.',
          after: 'Perfeito. You read it, you understood it, and you retold it in Portuguese.',
        },
      },
      { pause: PAUSE_4 },
      {
        explain: {
          ask: 'In your own words, how do you handle a word you do not know when you read Portuguese?',
          look: ['cognate', 'family', 'root', 'grammar', 'scene', 'skip', 'gist'],
          model: 'I look for a cognate, then for a word with the same root, like sono and sonolenta. I check the grammar and the ending, and I use the scene. If none of those work, I skip the word and keep reading for the gist.',
        },
      },
      { say: 'That is PORT 301. You can read signs, headlines, texts and a crônica. Read one real thing every week, because reading keeps it alive.' },
    ],
    recap: [
      'A crônica is a short, witty newspaper essay about an ordinary moment, ending on a smile rather than a lesson.',
      'To guess a word: cognate, same root, grammar and ending, then the scene. Skip it if none work.',
      'Endings carry meaning: -zinho and -inho are little or affectionate, -lento often means full of (sonolento).',
      'Read for the gist first. You can enjoy a whole page without understanding every word.',
    ],
    words: [
      { term: 'crônica', means: 'a short newspaper essay', say: 'KROH-nee-kuh' },
      { term: 'padaria', means: 'bakery', say: 'pah-dah-REE-uh' },
      { term: 'sono', means: 'sleep; sleepiness', say: 'SOH-noo' },
      { term: 'sonolento', means: 'sleepy', say: 'soh-noh-LAYN-too (nasal)' },
      { term: 'cheiro', means: 'smell', say: 'SHAY-roo' },
      { term: 'cansado', means: 'tired', say: 'kahn-SAH-doo (nasal)' },
      { term: 'bairro', means: 'neighborhood', say: 'BAHY-hoo' },
      { term: 'fila', means: 'line, queue', say: 'FEE-luh' },
      { term: 'tela', means: 'screen', say: 'TEH-luh' },
      { term: 'pouquinho', means: 'a little bit', say: 'poh-KEEN-yoo' },
      { term: 'exagerar', means: 'to exaggerate', say: 'eh-zah-zheh-RAR' },
      { term: 'inteiro', means: 'whole, entire', say: 'een-TAY-roo' },
    ],
    homework: {
      deed: 'Read one real crônica and retell it in five Portuguese sentences',
      how: 'Search “crônica curta” and choose a short one from a Brazilian site or paper (try Rubem Braga, Fernando Sabino or Verissimo). Read it once for the gist. Mark three words you guessed and say which tool worked. Then retell it in five sentences.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'port301-5',
    title: 'Practice: a notice, a bill and the fine print',
    minutes: 13,
    goals: [
      'Read a notice with dates and times and say who, what, when and what to do',
      'Check a restaurant bill line by line, couvert and service charge included',
      'Catch the mistakes readers make with dates, sums and fine print',
    ],
    steps: [
      {
        say: 'Bem-vindo à prática. In unit 1 you learned to read signs and a menu. Now the pages get longer, the numbers matter, and we check ourselves.',
        board: {
          title: 'PORT 301 · Lesson 5: Notice, bill, fine print',
          lines: [
            'Same skills, harder pages',
            'Dates and times in a notice',
            'A bill: items, couvert, service charge',
            'Check your own sum before you trust it',
          ],
        },
      },
      { say: 'A good reader asks four questions of any notice: who is it for, what happens, when, and what must I do? Keep them in your head.' },
      {
        say: 'Here is a notice like the ones taped inside an elevator. Read it once for the gist, then answer the four questions.',
        board: {
          title: 'Aviso aos moradores',
          lines: [
            'Dedetização do prédio',
            'Dia 14, sábado, das 9h às 11h.',
            'Os moradores devem guardar os alimentos.',
            'Dúvidas? Falar com a portaria.',
          ],
        },
      },
      { say: 'Who: moradores, the residents. What: dedetização, pest control. When: Saturday the 14th, nine to eleven. To do: guardar os alimentos.' },
      { say: 'Guardar os alimentos means put the food away. A notice almost always ends with the one thing you must do, so look for the command.' },
      { phrase: { text: 'Das nove às onze horas.', say: 'dahs NOH-vee ahs OHN-zee OH-rahs (nasal)', means: 'From nine to eleven.' } },
      { phrase: { text: 'Falar com a portaria.', say: 'fah-LAR kohm ah por-tah-REE-uh (nasal)', means: 'Speak to the front desk.' } },
      { phrase: { text: 'Guardem os alimentos.', say: 'GWAR-daym oos ah-lee-MAYN-toos (nasal)', means: 'Put the food away (all of you).' } },
      { speak: { text: 'Guardem os alimentos, por favor.', say: 'GWAR-daym oos ah-lee-MAYN-toos por fah-VOR (nasal)', means: 'Please put the food away.' } },
      {
        say: 'Now the trap. Brazilians write the day first, then the month. So 05/11 is the fifth of November. And 19h30 is half past seven in the evening.',
        board: {
          title: 'Dates and times',
          lines: [
            '05/11 = 5 de novembro (day, then month)',
            '19h30 = 7:30 PM (24-hour clock)',
            'das 9h às 11h = from nine to eleven',
            'até o dia 20 = up to the 20th',
          ],
        },
      },
      {
        check: {
          ask: 'A notice says “Reunião dia 05/11, às 19h30.” When is the meeting?',
          replies: ['May 11 at 7:30 PM', 'November 5 at 7:30 PM', 'November 5 at 7:30 AM', 'May 11 at 7:30 AM'],
          right: 1,
          why: 'Day comes first, so 05/11 is the fifth of November. And 19h30 is on the 24-hour clock: 19 is seven in the evening.',
        },
      },
      { say: 'Now money. At the end of a meal comes a conta. Study its lines before you meet one.' },
      {
        say: 'A conta lists what you ordered, adds it up, and then adds the extras. Those extras are where people get surprised.',
        board: {
          title: 'Reading a conta',
          lines: [
            'Consumo — what you ordered',
            'Couvert — a per-person charge (snacks or music)',
            'Serviço 10% — a tip many places add',
            'Total — what you pay, split by pessoas',
          ],
        },
      },
      { phrase: { text: 'A conta, por favor.', say: 'ah KOHN-tah (nasal) por fah-VOR', means: 'The bill, please.' } },
      { phrase: { text: 'Está incluído o serviço?', say: 'ehs-TAH een-kloo-EE-doo oo sehr-VEE-soo', means: 'Is the service included?' } },
      { speak: { text: 'Pode dividir a conta?', say: 'POH-jee jee-vee-JEER ah KOHN-tah (nasal)', means: 'Can you split the bill?' } },
      {
        solve: {
          title: 'Add up a table’s bill',
          prompt: 'A table orders 2 pratos do dia at R$ 28,00 each, 1 frango grelhado at R$ 26,00 and 3 sucos at R$ 8,00 each. Service is 10% of the items. What is the total, in reais?',
          answer: 116.6,
          tolerance: 0.05,
          unit: 'reais',
          accept: ['116,60', '116,6'],
          hints: [
            'Add the items first: 2 × 28, then 26, then 3 × 8.',
            'The items come to 56 + 26 + 24 = R$ 106,00.',
            'Ten percent of 106 is 10,60. Add it to 106.',
          ],
          solution: 'Items: 2 × 28 = 56; 1 × 26 = 26; 3 × 8 = 24. Subtotal 56 + 26 + 24 = R$ 106,00. Service: 10% of 106 = R$ 10,60. Total: 106 + 10,60 = R$ 116,60.',
          after: 'Certo. Items first, extras last. That order keeps you from losing a line.',
        },
      },
      { say: 'To check a sum, add the items in a different order. If you get the same subtotal twice, you can trust it. That is how accountants work too.' },
      {
        lab: {
          title: 'A bill with a mistake',
          at: 2,
          intro: 'Come to the boteco table. Caetano has the conta from his lunch, and something looks wrong. Check it with him.',
          steps: [
            { do: 'Read the bill', see: 'Caetano’s conta: 2 pratos do dia R$ 56,00. 2 sucos de laranja R$ 18,00. 1 água sem gás R$ 4,00. Couvert R$ 10,00. Serviço 10%: R$ 8,80. Total: R$ 96,80.' },
            {
              do: 'Check the juice line',
              ask: 'One suco costs R$ 8,00. Is the line “2 sucos, R$ 18,00” right?',
              replies: ['Yes, two juices cost 18', 'No, it should be R$ 16,00', 'No, it should be R$ 20,00'],
              right: 1,
              why: 'Two times eight is sixteen. The bill charged R$ 2,00 too much, and the service charge was figured on the wrong subtotal as well.',
            },
            {
              do: 'Fix the subtotal',
              ask: 'With the juice corrected, what is the subtotal before the 10%?',
              replies: ['R$ 86,00', 'R$ 88,00', 'R$ 84,00'],
              right: 0,
              why: 'The items now are 56 + 16 + 4 + 10 for the couvert, which is R$ 86,00. The old subtotal was 88.',
            },
            { do: 'Ask politely', see: 'Caetano calls the waiter: “Moço, acho que tem um erro aqui. Dois sucos são R$ 16,00, não é?” The waiter checks, smiles and fixes it.' },
          ],
          record: 'Write in Portuguese the sentence you would say to a waiter about a mistake on your bill.',
          after: 'Muito bem. Checking a bill is polite and normal. Nobody minds a correct sum.',
        },
      },
      { speak: { text: 'Acho que tem um erro na conta.', say: 'AH-shoo kee tayn oom EH-hoo nah KOHN-tah (nasal)', means: 'I think there is a mistake in the bill.' } },
      { translate: { ask: 'Write in Portuguese: The bill, please.', accept: ['A conta, por favor.', 'a conta por favor', 'a conta, por gentileza', 'por favor, a conta', 'me vê a conta, por favor', 'pode trazer a conta, por favor'], hint: 'A conta, …' } },
      { translate: { ask: 'Write in Portuguese: The notice is for the residents.', accept: ['O aviso é para os moradores.', 'o aviso e para os moradores', 'o aviso é dos moradores', 'aviso aos moradores', 'o aviso é aos moradores', 'esse aviso é para os moradores'], hint: 'O aviso é … os moradores.' } },
      {
        check: {
          ask: 'A menu says “Couvert R$ 12,00 por pessoa.” Four people sit down and eat the bread. What is the couvert in all?',
          replies: ['R$ 12,00', 'R$ 24,00', 'R$ 36,00', 'R$ 48,00'],
          right: 3,
          why: 'Por pessoa means per person. Four people at R$ 12,00 each is R$ 48,00, before any service charge.',
        },
      },
      {
        listen: {
          text: 'A conta deu cento e vinte reais.',
          ask: 'How much was the bill?',
          replies: ['R$ 100', 'R$ 120', 'R$ 210'],
          right: 1,
          why: 'Cento e vinte is one hundred and twenty. Deu here means it came to, as in “the bill came to”.',
        },
      },
      {
        say: 'Here are the four mistakes that cost real money. Notice that every one is about slowing down, not about hard grammar.',
        board: {
          title: 'Mistakes readers make',
          lines: [
            'Reading 05/11 as May 11 (it is November 5)',
            'Forgetting couvert and the 10% in the total',
            'Skipping the fine print at the bottom',
            'Trusting a sum you added only once',
          ],
        },
      },
      { say: 'When a number matters, read it twice. When a date matters, say it out loud in words. You will catch most mistakes that way.' },
      { pause: 'Perguntas? Ask me about dates, times, the bill, or any line of the notice. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Find a real receipt or bill. Write in your own words the four questions you ask of a notice, and one number you would double-check.',
          example: 'Who, what, when, what to do. On my receipt I would double-check the tip line.',
        },
      },
      { say: 'Boa prática. Next time we do the same with a full news article, where the numbers hide in the sentences.' },
    ],
    recap: [
      'Ask four questions of a notice: who is it for, what happens, when, and what must I do.',
      'Dates run day first: 05/11 is November 5. Times often use the 24-hour clock: 19h30 is 7:30 PM.',
      'A conta has the items, a per-person couvert, a 10% service charge and the total. Add the items first, the extras last.',
      'Check a sum by adding in a different order, and read dates and numbers twice.',
    ],
    words: [
      { term: 'aviso', means: 'notice', say: 'ah-VEE-zoo' },
      { term: 'morador', means: 'resident', say: 'moh-rah-DOR' },
      { term: 'dedetização', means: 'pest control', say: 'deh-deh-chee-zah-SOWN (nasal)' },
      { term: 'portaria', means: 'front desk, doorman’s desk', say: 'por-tah-REE-uh' },
      { term: 'conta', means: 'bill, check', say: 'KOHN-tah (nasal)' },
      { term: 'couvert', means: 'cover charge (snacks, music)', say: 'koo-VEHR' },
      { term: 'por pessoa', means: 'per person', say: 'por peh-SOH-uh' },
      { term: 'erro', means: 'mistake', say: 'EH-hoo' },
      { term: 'dividir', means: 'to split, to divide', say: 'jee-vee-JEER' },
      { term: 'dúvida', means: 'question, doubt', say: 'DOO-vee-duh' },
    ],
    homework: {
      deed: 'Check one real bill or receipt line by line and write what you found',
      how: '1. Pick a real receipt, restaurant bill or utility bill (yours, or a Brazilian sample menu online). 2. Re-add the items in a different order and note whether the total matches. 3. Write three sentences in Portuguese about it, like “O total é…”. 4. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'port301-6',
    title: 'Practice: a full news article, step by step',
    minutes: 14,
    goals: [
      'Pull who, what, where, when and how much from a full article',
      'Read percentages and “segundo” the way a newspaper uses them',
      'Spot five more falsos amigos before they trick you',
    ],
    steps: [
      {
        say: 'Bom dia. In lesson 2 you read headlines and a few lines. Today you read a whole article, with numbers inside the sentences.',
        board: {
          title: 'PORT 301 · Lesson 6: A full article',
          lines: [
            'Read the headline, then the first line',
            'Numbers hide in the sentences: mark them',
            'Segundo = according to',
            'More falsos amigos',
          ],
        },
      },
      { say: 'A news article is an upside-down pyramid: the key facts come first. If you only read the first two sentences, you already have the news.' },
      {
        say: 'Here is an article, written for this class in the style of a city paper. Read it once, fast. Then we take it apart.',
        board: {
          title: 'Ponte Velha reabre amanhã',
          lines: [
            'A prefeitura reabre amanhã a Ponte Velha, fechada há três',
            'meses para reforma. As obras custaram R$ 4,5 milhões e',
            'melhoraram o acesso ao centro. Cerca de 20 mil carros',
            'passam por ali todo dia. Segundo o prefeito, a obra',
            'terminou no prazo. A ponte abre às 6h, com faixa de ônibus.',
          ],
        },
      },
      { say: 'Who: a prefeitura. What: reopens a bridge. When: tomorrow, at 6h. How much: R$ 4,5 milhões. How many cars: about 20 mil a day.' },
      { say: 'Two small words. Segundo here means according to, not second. Reforma is a renovation, so a ponte fechada para reforma is closed for repairs.' },
      { say: 'Notice há três meses: há plus a time means ago or for. So fechada há três meses is closed for three months.' },
      { phrase: { text: 'Segundo o prefeito, a obra terminou.', say: 'seh-GOON-doo oo preh-FAY-too ah OH-brah teh-mee-NOH', means: 'According to the mayor, the work is finished.' } },
      { phrase: { text: 'Fechada há três meses.', say: 'feh-SHAH-dah ah trehs MEH-zees', means: 'Closed for three months.' } },
      { phrase: { text: 'A obra custou quatro milhões.', say: 'ah OH-brah koos-TOH KWAH-troo mee-LYOH-eess (nasal)', means: 'The work cost four million.' } },
      { phrase: { text: 'A ponte fechou para reforma.', say: 'ah POHN-chee feh-SHOH PAH-rah heh-FOR-mah (nasal)', means: 'The bridge closed for renovation.' } },
      {
        check: {
          ask: 'The article says “Segundo o prefeito, a obra terminou no prazo.” What does segundo mean?',
          replies: ['Second', 'According to', 'Secondly', 'In a second'],
          right: 1,
          why: 'Segundo before a person or a source means according to. The mayor says so. Prazo is the deadline, so the work ended on time.',
        },
      },
      {
        say: 'Newspapers love percentages. Learn the pattern: sobe means rises, cai means falls, and a number with por cento says how much.',
        board: {
          title: 'Numbers in the news',
          lines: [
            'sobe · aumenta — goes up',
            'cai · diminui — goes down',
            'subiu 10% — rose 10 percent',
            'cerca de · em torno de — about',
            'milhão · bilhão — million · billion',
          ],
        },
      },
      { speak: { text: 'A ponte abre amanhã às seis.', say: 'ah POHN-chee AH-bree ah-mah-NYAHN ahs SEH-eess (nasal)', means: 'The bridge opens tomorrow at six.' } },
      { speak: { text: 'O preço subiu dez por cento.', say: 'oo PREH-soo soo-BEE-oo dehz por SAYN-too (nasal)', means: 'The price went up ten percent.' } },
      {
        solve: {
          title: 'How big was the increase?',
          prompt: 'A headline says: “Passagem de ônibus sobe de R$ 4,00 para R$ 4,40.” By what percent did the fare rise?',
          answer: 10,
          unit: '%',
          accept: ['10%', '10 por cento'],
          hints: [
            'First find how much it rose: 4,40 minus 4,00.',
            'It rose R$ 0,40. Divide that by the old price, 4,00.',
            '0,40 ÷ 4,00 = 0,10, which is ten percent.',
          ],
          solution: 'The rise is 4,40 − 4,00 = R$ 0,40. Divide by the old fare: 0,40 ÷ 4,00 = 0,10, which is 10%.',
          after: 'Certo. Always divide by the old number, not the new one.',
        },
      },
      {
        say: 'Now five more falsos amigos. They look like English and lie. Say each one to yourself with its real meaning.',
        board: {
          title: 'More falsos amigos',
          lines: [
            'esquisito = odd, strange (not exquisite)',
            'êxito = success (not exit)',
            'realizar = to carry out (not only to realize)',
            'colégio = school (not college)',
            'costume = habit (not a costume)',
          ],
        },
      },
      {
        check: {
          ask: 'A headline says “Show é um êxito de público.” What happened?',
          replies: ['The show had an exit', 'The show was a success with the audience', 'The show was cancelled', 'The show was a strange one'],
          right: 1,
          why: 'Êxito means success. The exit is saída. A falso amigo is only a trap if you read it as English.',
        },
      },
      { say: 'Costume is the one people trust most. Ter o costume de ler is to be in the habit of reading. A Halloween costume is fantasia in Portuguese.' },
      { say: 'The way to beat a falso amigo is to check it against the sentence. If the English meaning makes no sense there, stop and think again.' },
      {
        lab: {
          title: 'The price of tomatoes',
          at: 1,
          intro: 'Come to the newsstand. Dona Zuleide has clipped a short story from the business page. Take it apart with her.',
          steps: [
            { do: 'Read the clipping', see: 'Preço do tomate cai 12% em um mês. O quilo do tomate caiu de R$ 10,00 para R$ 8,80, segundo a central de abastecimento. A queda se deve à colheita maior. O preço da cebola, ao contrário, subiu.' },
            {
              do: 'Read the verb',
              ask: 'Caiu is the past of cair. What happened to the price of tomatoes?',
              replies: ['It rose', 'It fell', 'It stayed the same'],
              right: 1,
              why: 'Cai means falls, and the headline says cai 12%. The numbers agree: from 10,00 to 8,80.',
            },
            {
              do: 'Find the cause',
              ask: 'Colheita means harvest. What caused the drop, according to the story?',
              replies: ['A bigger harvest', 'A strike', 'A smaller harvest'],
              right: 0,
              why: 'A queda se deve à colheita maior means the drop is due to the bigger harvest. Se deve a means is due to.',
            },
            {
              do: 'Read the contrast',
              ask: 'The story ends: “O preço da cebola, ao contrário, subiu.” What does it say?',
              replies: ['Onions also fell', 'Onions, on the contrary, rose', 'Onions are not sold'],
              right: 1,
              why: 'Ao contrário is on the contrary, a signal that the next fact goes the other way. Subiu is rose.',
            },
          ],
          record: 'In one line, write who or what the story is about, and the two numbers it gives.',
          after: 'Muito bem. Percentages, a cause and a contrast: you read the whole story.',
        },
      },
      { speak: { text: 'A queda se deve à colheita maior.', say: 'ah KEH-dah see DEH-vee ah koh-LYAY-tah mah-YOR', means: 'The drop is due to the bigger harvest.' } },
      { translate: { ask: 'Write in Portuguese: The bridge opens tomorrow at six.', accept: ['A ponte abre amanhã às seis.', 'a ponte abre amanha as seis', 'a ponte abre amanhã às 6h', 'a ponte abre amanhã às 6', 'a ponte abre às seis amanhã', 'a ponte abre amanhã às seis horas', 'a ponte reabre amanhã às seis'], hint: 'A ponte abre … às seis.' } },
      { translate: { ask: 'Write in Portuguese: The price fell ten percent.', accept: ['O preço caiu dez por cento.', 'o preco caiu dez por cento', 'o preço caiu 10%', 'o preço caiu 10 por cento', 'o preço caiu dez por cento em um mês', 'o preço baixou dez por cento', 'o preço diminuiu dez por cento'], hint: 'O preço … dez por cento.' } },
      {
        listen: {
          text: 'O prefeito diz que a obra custou quatro milhões.',
          ask: 'What does the mayor say?',
          replies: ['The work cost four million', 'The work will take four months', 'The work saved four million'],
          right: 0,
          why: 'Custou is cost, in the past, and quatro milhões is four million. Obra is the work, the construction.',
        },
      },
      {
        say: 'A last habit: after reading, say the news in one sentence in your own words. If you cannot, read the first two sentences again.',
        board: {
          title: 'The one-sentence test',
          lines: [
            'Who did what, where, and when?',
            'One number that matters',
            'One word you guessed',
            'If you cannot say it, read the top again',
          ],
        },
      },
      { pause: 'Perguntas? Ask me about the article, the percentages or the falsos amigos. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words, how do you take apart a news article, and what does segundo mean in it?',
          look: ['who', 'what', 'first', 'numbers', 'according', 'headline'],
          model: 'I read the headline and the first two sentences for who, what, where and when, then mark the numbers. I look for words like sobe, cai and cerca de. Segundo before a person or a source means according to, not second.',
        },
      },
      { say: 'Excelente. Next time the reading gets shorter and faster: text messages, group chats and the ads with their installments.' },
    ],
    recap: [
      'An article puts the key facts first. Read the headline and first two sentences, then mark the numbers.',
      'Segundo before a person means according to. Sobe and cai are goes up and goes down; cerca de means about.',
      'To find a percent, divide the change by the old number: 4,00 to 4,40 is 0,40 ÷ 4,00 = 10%.',
      'Falsos amigos: esquisito is odd, êxito is success, realizar is carry out, colégio is school, costume is habit.',
    ],
    words: [
      { term: 'segundo', means: 'according to', say: 'seh-GOON-doo (nasal)' },
      { term: 'reforma', means: 'renovation, repairs', say: 'heh-FOR-mah' },
      { term: 'prazo', means: 'deadline, time limit', say: 'PRAH-zoo' },
      { term: 'cerca de', means: 'about, around', say: 'SEHR-kah jee' },
      { term: 'subir', means: 'to go up', say: 'soo-BEER' },
      { term: 'cair', means: 'to fall', say: 'kah-EER' },
      { term: 'queda', means: 'drop, fall', say: 'KEH-dah' },
      { term: 'esquisito', means: 'odd, strange', say: 'ehs-kee-ZEE-too' },
      { term: 'êxito', means: 'success', say: 'AY-zee-too' },
      { term: 'costume', means: 'habit, custom', say: 'kohs-TOO-mee' },
    ],
    homework: {
      deed: 'Take apart one real Brazilian news article with who, what, where, when, how much',
      how: '1. Open a Brazilian news site and choose a short article with at least one number. 2. Write who, what, where, when and how much in English, one line each. 3. Circle every “segundo” and any falso amigo. 4. Say the news in one sentence in Portuguese. 5. Keep the page.',
      link: 'https://g1.globo.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'port301-7',
    title: 'Practice: group chats, ads and installments',
    minutes: 13,
    goals: [
      'Read a fast group chat full of abbreviations and slang',
      'Work out what an ad really costs: parcelas, à vista and discounts',
      'Know which shortcut belongs in a text and which does not',
    ],
    steps: [
      {
        say: 'Oi, pessoal! In lesson 3 you met vc, tb and pq. Today you read a real chat at speed, and then you work out what an ad really asks you to pay.',
        board: {
          title: 'PORT 301 · Lesson 7: Chats, ads, installments',
          lines: [
            'More chat code: tá, tô, pra, tava',
            'Reading a chat: say the full words in your head',
            'Ads: de/por, à vista, parcelas, sem juros',
            'Do the math before you click buy',
          ],
        },
      },
      { say: 'Texting in Brazil also shrinks sounds you hear. Tá is está, tô is estou, pra is para, and tava is estava. You say them every day without noticing.' },
      {
        say: 'Here is a short chat between two friends. Read it once, fast, and say each message to yourself with its full words.',
        board: {
          title: 'Um chat de amigos',
          lines: [
            'Ana: vc vai hj? pq n respondeu?',
            'Léo: tava sem net kkk. vou sim, mas chego tarde',
            'Ana: blz. o jogo é às 20h, n esquece',
            'Léo: fechou! me manda o endereço',
            'Ana: já mandei, olha lá. bjs',
          ],
        },
      },
      { say: 'Tava sem net is I was without internet. Fechou! means deal, or OK, agreed. Olha lá is look up there, meaning check the message above.' },
      { phrase: { text: 'Tô sem internet hoje.', say: 'toh sayn een-tehr-NEH-chee OH-zhee (nasal)', means: 'I have no internet today.' } },
      { phrase: { text: 'Tá bom, fechou!', say: 'tah bohm feh-SHOH (nasal)', means: 'OK, deal!' } },
      {
        check: {
          ask: 'A friend writes “n vou pq tô cansado.” What does she mean?',
          replies: ['I am going because I am tired', 'I am not going because I am tired', 'I am not going because it is far', 'I am going, are you tired?'],
          right: 1,
          why: 'N is não, vou is I go, pq is porque here, and tô cansado is I am tired. A message with “n” and a reason says: I am not going, because I am tired.',
        },
      },
      { say: 'Reading a chat is a skill of speed. Do not stop at a shortcut. Fill it in the way you would say it aloud, and keep moving.' },
      { phrase: { text: 'Chego tarde, mas vou sim.', say: 'SHEH-goo TAR-jee mahs voh seem (nasal)', means: 'I will be late, but I am coming.' } },
      { speak: { text: 'Tá bom, me manda o endereço.', say: 'tah bohm mee MAHN-dah oo ayn-deh-REH-soo (nasal)', means: 'OK, send me the address.' } },
      { say: 'Now the ads. Brazilian ads show a big price with installments. The number in big print is almost never the total.' },
      { say: 'So the habit is: find the old price, the new price, the installments and the fine print. Then do the sum yourself.' },
      {
        say: 'Here is an ad for a refrigerator. Notice the three prices. Which one do you actually pay?',
        board: {
          title: 'Geladeira 400 litros',
          lines: [
            'DE R$ 3.200 POR R$ 2.400',
            'Em até 10x de R$ 240 sem juros',
            'À vista no Pix: 5% de desconto',
            'Frete grátis para capitais · Consulte condições',
          ],
        },
      },
      { say: 'De is the old price and por is the new one. À vista means in one payment, now. Pix is Brazil’s instant bank transfer. And 10x is ten installments.' },
      { phrase: { text: 'Posso pagar em dez vezes?', say: 'POH-soo pah-GAR ayn dehz VEH-zeess', means: 'Can I pay in ten installments?' } },
      { speak: { text: 'Tem desconto à vista?', say: 'tayn dehs-KOHN-too ah VEES-tah (nasal)', means: 'Is there a discount for paying in one go?' } },
      {
        solve: {
          title: 'The price à vista',
          prompt: 'The refrigerator costs R$ 2.400 normally. Paying à vista with Pix gives a 5% discount. How many reais do you pay?',
          answer: 2280,
          unit: 'reais',
          accept: ['R$ 2.280', '2.280', '2280,00'],
          hints: [
            'Find the discount first: 5% of 2.400.',
            '5% of 2.400 is 120.',
            'Take it off: 2.400 − 120.',
          ],
          solution: '5% of 2.400 = 0,05 × 2.400 = 120. You pay 2.400 − 120 = R$ 2.280.',
          after: 'Certo. And the big “DE R$ 3.200” was never the price you paid.',
        },
      },
      {
        lab: {
          title: 'Caetano’s phone: a chat and an ad',
          at: 2,
          intro: 'Come to the boteco table. Caetano is holding his phone out to you. Read what is on it.',
          steps: [
            { do: 'Read the chat', see: 'Júlia: oi! vc ñ vem hj? / Caetano: tô sem grana kkk / Júlia: e se eu pagar o café? / Caetano: aí eu vou! blz?' },
            {
              do: 'Decode the shortcut',
              ask: 'Caetano says “tô sem grana”. What is grana?',
              replies: ['Money, in slang', 'Time', 'Hunger'],
              right: 0,
              why: 'Grana is slang for money. Tô sem grana is I am broke, and Júlia answers by offering to pay for the coffee.',
            },
            { do: 'Read the ad', see: 'On the screen: TÊNIS RUN · DE R$ 300 POR R$ 240 · 6x de R$ 40 sem juros · Cupom BEMVINDO10: 10% off na primeira compra.' },
            {
              do: 'Work out the installments',
              ask: 'What is the total of “6x de R$ 40 sem juros”?',
              replies: ['R$ 46,00', 'R$ 240,00', 'R$ 400,00'],
              right: 1,
              why: 'Six times forty is 240, the same as the promotional price. Sem juros means no interest, so the total does not grow.',
            },
            {
              do: 'Weigh the coupon',
              ask: 'Using the coupon on R$ 240, how much is taken off?',
              replies: ['R$ 10,00', 'R$ 24,00', 'R$ 60,00'],
              right: 1,
              why: 'Ten percent of 240 is 24, so you would pay R$ 216,00. A coupon like this usually works on the first purchase only.',
            },
          ],
          record: 'Write one real ad price you know, and say in Portuguese what it would cost à vista and in parcelas.',
          after: 'Muito bem. You read the chat, you read the ad, and you did the math. That is real shopping in Brazil.',
        },
      },
      { speak: { text: 'Vou ver se tem frete grátis.', say: 'voh vehr see tayn FREH-chee GRAH-cheess (nasal)', means: 'I will see if there is free shipping.' } },
      { translate: { ask: 'Write in Portuguese: I am without internet today.', accept: ['Estou sem internet hoje.', 'estou sem internet hoje', 'tô sem internet hoje', 'to sem internet hoje', 'eu estou sem internet hoje', 'hoje estou sem internet', 'estou sem net hoje', 'tô sem net hj'], hint: 'Estou … internet hoje.' } },
      { translate: { ask: 'Write in Portuguese: Can I pay in six installments?', accept: ['Posso pagar em seis vezes?', 'posso pagar em seis vezes', 'posso pagar em 6x', 'posso pagar em seis parcelas', 'dá para pagar em seis vezes', 'posso parcelar em seis vezes', 'dá pra pagar em seis vezes', 'posso pagar em 6 vezes'], hint: 'Posso pagar em … vezes?' } },
      {
        check: {
          ask: 'An ad says “Em até 6x de R$ 50 sem juros.” What is the most you pay in all?',
          replies: ['R$ 56,00', 'R$ 50,00', 'R$ 300,00', 'R$ 350,00'],
          right: 2,
          why: 'Six installments of R$ 50 make R$ 300. Sem juros means there is no extra interest, so 300 is the total.',
        },
      },
      {
        listen: {
          text: 'Chego tarde, mas vou sim.',
          ask: 'What does the speaker say?',
          replies: ['I am not coming', 'I will arrive late, but I am coming', 'I arrived early'],
          right: 1,
          why: 'Chego tarde is I arrive late, and vou sim is I am going, yes. Mas means but.',
        },
      },
      { say: 'Kkk and rsrs are laughing, like haha. A long kkkkkk is a big laugh. Nothing rude in it, but it never belongs in a formal email.' },
      {
        say: 'One more rule: the shortcut that suits a friend is wrong in other places. Know which to read and which to write.',
        board: {
          title: 'Where shortcuts belong',
          lines: [
            'Friends, a group chat: vc, tô, pq, kkk — fine',
            'A shop, a bank, a boss: write full words',
            'An email to a school: no emoji, no “vc”',
            'Reading is easy; writing needs a choice',
          ],
        },
      },
      { pause: 'Perguntas? Ask me about the chat shortcuts, the installments or the ad. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write two chat shortcuts you can now read, what each stands for, and one place where you would not use them.',
          example: 'tô = estou, pra = para. I would not use them in an email to my professor.',
        },
      },
      { say: 'Bom trabalho. Next time we read slowly again, with a second crônica and a way to check how well you read.' },
    ],
    recap: [
      'Chat code mirrors speech: tá is está, tô is estou, pra is para, tava is estava; n is não, ñ also, and grana is slang for money.',
      'An ad’s big number is rarely the total. À vista is one payment now, parcelas are installments, and sem juros means no extra interest.',
      '10x de R$ 240 is R$ 2.400 in all. To apply a discount, take the percent of the price off the price.',
      'A shortcut that is fine with a friend is wrong in an email to a school or a boss.',
    ],
    words: [
      { term: 'tô / tá', means: 'estou / está', say: 'toh / tah' },
      { term: 'pra', means: 'para, to, for', say: 'prah' },
      { term: 'tava', means: 'estava, was', say: 'TAH-vah' },
      { term: 'fechou', means: 'OK, deal', say: 'feh-SHOH' },
      { term: 'grana', means: 'money (slang)', say: 'GRAH-nah' },
      { term: 'à vista', means: 'in one payment', say: 'ah VEES-tah' },
      { term: 'parcela', means: 'installment', say: 'par-SEH-lah' },
      { term: 'sem juros', means: 'no interest', say: 'sayn ZHOO-roos (nasal)' },
      { term: 'desconto', means: 'discount', say: 'dehs-KOHN-too (nasal)' },
      { term: 'cupom', means: 'coupon', say: 'koo-POHM (nasal)' },
      { term: 'Pix', means: 'Brazil’s instant bank transfer', say: 'peeks' },
    ],
    homework: {
      deed: 'Read a real chat and a real ad, and work out one price',
      how: '1. Find a short real chat in Portuguese: a public comment thread, a song page or a language forum. 2. Rewrite five messages with the full words. 3. Find one Brazilian online ad with parcelas and work out the total and the price with any discount. 4. Keep both pages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'port301-8',
    title: 'Practice: a second crônica and how well you read',
    minutes: 14,
    goals: [
      'Read a new crônica in three passes: gist, guesses and tone',
      'Measure your own reading speed and how much you understood',
      'Retell a crônica in two or three sentences of your own',
    ],
    steps: [
      {
        say: 'Boa tarde! In lesson 4 you read a crônica with four tools. Today you read a new one in three passes, and you measure how well you read.',
        board: {
          title: 'PORT 301 · Lesson 8: Three passes',
          lines: [
            'Pass 1: the gist, fast, no stopping',
            'Pass 2: underline the guesses, use the tools',
            'Pass 3: the tone and the small point',
            'Then: measure and retell',
          ],
        },
      },
      { say: 'Good readers do not read once, slowly. They read three times, each time for a different job. The second and third reads are fast.' },
      {
        say: 'Here is a short crônica, written for this class. Do pass one now: read it straight through, as quickly as you can, and do not stop.',
        board: {
          title: 'O ônibus das sete',
          lines: [
            'Todo dia o ônibus das sete atrasa, e todo dia a mesma moça',
            'sorri para mim no ponto. Nunca dissemos uma palavra. Hoje',
            'o ônibus chegou na hora. Entrei, olhei pela janela e vi a',
            'moça correndo, atrasada. Pedi ao motorista: — Espera só',
            'um minutinho.',
          ],
        },
      },
      { say: 'Pass one: a bus is always late, and a young woman always smiles at the narrator at the stop. Today it was on time, and she was running.' },
      { say: 'Pass two is for words. Ponto is the bus stop. Atrasa and atrasada are kin to atraso, a delay. Minutinho is minuto plus the little ending.' },
      { phrase: { text: 'O ônibus atrasa todo dia.', say: 'oo OH-nee-boos ah-TRAH-zah TOH-doo JEE-uh', means: 'The bus is late every day.' } },
      { phrase: { text: 'O ponto de ônibus fica na esquina.', say: 'oo POHN-too jee OH-nee-boos FEE-kah nah ehs-KEE-nah (nasal)', means: 'The bus stop is on the corner.' } },
      { phrase: { text: 'Ela corre, atrasada.', say: 'EH-lah KOH-hee ah-trah-ZAH-dah', means: 'She runs, late.' } },
      { phrase: { text: 'Espera só um minutinho.', say: 'ehs-PEH-rah soh oom mee-noo-CHEE-nyoo (nasal)', means: 'Wait just a little minute.' } },
      {
        check: {
          ask: 'Pass three, the point. Why does the narrator ask the driver to wait?',
          replies: ['He is late for work', 'He wants the young woman to catch the bus', 'The bus has a problem', 'He wants to talk to the driver'],
          right: 1,
          why: 'The moça is running, late, and the bus that is always late is today on time. By asking for um minutinho the narrator does her a small kindness. Nobody says it; the scene does.',
        },
      },
      { say: 'Tone is the third thing. This one is warm and a bit funny: a silent friendship at a bus stop, and a joke about the bus finally being punctual.' },
      { say: 'Notice what the crônica does not say. It never says the narrator likes her. A small kindness tells you, and the reader smiles.' },
      { say: 'Reading well is partly trusting yourself. If your idea of the point fits every sentence, it is probably right.' },
      {
        say: 'Now measure yourself. Speed matters because a reader who is too slow loses the thread. Time yourself on a text and count the words.',
        board: {
          title: 'Reading speed',
          lines: [
            'Time a text: words ÷ minutes = words per minute',
            'Track it week to week: the number should rise',
            'Then answer: what happened? who? why?',
            'Speed with no understanding is not reading',
          ],
        },
      },
      {
        solve: {
          title: 'Words per minute',
          prompt: 'You read a crônica of 240 words in 4 minutes, with the dictionary closed. How many words a minute is that?',
          answer: 60,
          unit: 'words a minute',
          hints: [
            'Words per minute means words divided by minutes.',
            'Divide 240 by 4.',
            '240 ÷ 4 = 60.',
          ],
          solution: '240 words ÷ 4 minutes = 60 words a minute. It is a good pace for someone reading a new language with no dictionary.',
          after: 'Certo. Track it from week to week: the number should rise as the words become familiar.',
        },
      },
      { speak: { text: 'Pedi ao motorista para esperar.', say: 'peh-JEE ow moh-toh-REES-tah PAH-rah ehs-peh-RAR', means: 'I asked the driver to wait.' } },
      { speak: { text: 'Hoje o ônibus chegou na hora.', say: 'OH-zhee oo OH-nee-boos sheh-GOH nah OH-rah', means: 'Today the bus arrived on time.' } },
      {
        lab: {
          title: 'Two summaries at the newsstand',
          at: 1,
          intro: 'Come to the newsstand. Dona Zuleide has two student summaries of the bus crônica and wants your opinion.',
          steps: [
            { do: 'Read summary A', see: 'A: “O ônibus chega sempre atrasado. Uma moça sorri no ponto. Hoje ela corre e o narrador pede ao motorista para esperar.”' },
            { do: 'Read summary B', see: 'B: “É uma história sobre transporte público e política. O narrador reclama do governo e do preço da passagem.”' },
            {
              do: 'Judge them',
              ask: 'Which summary is faithful to the crônica?',
              replies: ['A, it keeps the scene and the kindness', 'B, it explains the big topic', 'Both are equally good'],
              right: 0,
              why: 'B invents a political topic that is not in the text. A has the bus, the moça, the running and the favor: the same things the crônica has.',
            },
            {
              do: 'Check a guess',
              ask: 'Someone guessed that “atrasada” means “happy”. Which tool would have caught the mistake?',
              replies: ['Cognate: it looks like English', 'The scene: she is running to catch a bus', 'Looking up every word first'],
              right: 1,
              why: 'The scene says she is running after the bus left, so happy cannot be right. The word family atraso, delay, agrees: she is late.',
            },
          ],
          record: 'Write a one-sentence summary of the bus crônica in English, and one word you guessed.',
          after: 'Muito bem. A good summary keeps what the text has and adds nothing.',
        },
      },
      { speak: { text: 'A moça sorri para mim no ponto.', say: 'ah MOH-sah SOH-hee PAH-rah meen noo POHN-too (nasal)', means: 'The young woman smiles at me at the stop.' } },
      { translate: { ask: 'Write in Portuguese: The bus is late today.', accept: ['O ônibus está atrasado hoje.', 'o onibus esta atrasado hoje', 'o ônibus atrasou hoje', 'o ônibus atrasa hoje', 'hoje o ônibus está atrasado', 'o ônibus está atrasado hj', 'hoje o ônibus atrasou'], hint: 'O ônibus … atrasado hoje.' } },
      { translate: { ask: 'Write in Portuguese: Wait a minute, please.', accept: ['Espera um minuto, por favor.', 'espera um minuto por favor', 'espere um minuto, por favor', 'espere um minutinho, por favor', 'espera um minutinho', 'um minuto, por favor', 'aguarde um minuto, por favor', 'só um minuto, por favor'], hint: 'Espera … minuto, …' } },
      {
        listen: {
          text: 'A moça sorri e o ônibus parte.',
          ask: 'What happens?',
          replies: ['The young woman cries and runs off', 'The young woman smiles and the bus leaves', 'The bus is late again'],
          right: 1,
          why: 'Sorri is smiles and parte is leaves. The bus leaves, and the smile is the small human moment the crônica is about.',
        },
      },
      {
        code: {
          title: 'Retell the bus crônica',
          kind: 'write',
          prompt: 'In Portuguese, write two to four short sentences retelling “O ônibus das sete”: the bus, the moça, and what the narrator does today.',
          starter: 'O ônibus atrasa.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Mentions the bus', uses: '(ônibus|onibus)', flags: 'i' },
            { name: 'Mentions the moça or a girl or woman', uses: '(moça|moca|garota|mulher|menina)', flags: 'i' },
            { name: 'Says the narrator asks the driver to wait', uses: '(esper|pede|pediu)', flags: 'i' },
          ],
          hints: [
            'Start with the bus: O ônibus das sete atrasa todo dia.',
            'Add the moça: Uma moça sorri para o narrador no ponto.',
            'End with the favor: Hoje ele pede ao motorista para esperar.',
          ],
          solution: 'O ônibus das sete atrasa todo dia, e uma moça sorri para o narrador no ponto. Hoje o ônibus chega na hora. O narrador vê a moça correndo e pede ao motorista para esperar.',
          review: 'The professor looks for the bus, the moça, and the narrator’s favor, in simple correct Portuguese, with nothing invented that is not in the text.',
          after: 'Perfeito. You read it, understood the point and retold it in Portuguese.',
        },
      },
      {
        say: 'To finish the practice unit, here is a quick way to judge any reading. Ask three questions after you read.',
        board: {
          title: 'Did I read it?',
          lines: [
            'Can I say what happened in one sentence?',
            'Can I name two details I read, not guessed?',
            'Can I point to a word I guessed, and how?',
            'If not twice out of three, read it again',
          ],
        },
      },
      {
        check: {
          ask: 'After a first pass you can say only “a bus, a girl, something about waiting”. What is the best next move?',
          replies: ['Give up on the text', 'Look up every word in a dictionary', 'Read again, guessing the words you missed with the four tools', 'Translate it word for word'],
          right: 2,
          why: 'A second pass with the tools is the point of the method. The first pass gave you the frame, and the guesses fill it in.',
        },
      },
      { pause: 'Perguntas? Ask me about the bus crônica, the three passes or how to measure your reading. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write in your own words what you do in each of the three passes, and which one you usually skip.',
          example: 'Gist, guesses, tone. I usually skip the third and miss the joke.',
        },
      },
      { say: 'You now read signs, bills, articles, chats, ads and a crônica, and you check your own work. That is a reader, not a tourist.' },
      { say: 'Excelente. Unit 3 takes you to the work world: a job ad, a rental ad, a form and a report. Real documents, real tasks.' },
    ],
    recap: [
      'Read a crônica three times: the gist fast, then the guesses with your four tools, then the tone and the small point.',
      'Reading speed is words divided by minutes. Track it, but only count a reading you understood.',
      'A faithful summary keeps what the text has and invents nothing. The scene corrects a wrong guess.',
      'Three questions judge a reading: what happened in one sentence, two details you read, and one word you guessed and how.',
    ],
    words: [
      { term: 'ponto de ônibus', means: 'bus stop', say: 'POHN-too jee OH-nee-boos (nasal)' },
      { term: 'atraso', means: 'delay', say: 'ah-TRAH-zoo' },
      { term: 'atrasado', means: 'late, delayed', say: 'ah-trah-ZAH-doo' },
      { term: 'moça', means: 'young woman', say: 'MOH-sah' },
      { term: 'motorista', means: 'driver', say: 'moh-toh-REES-tah' },
      { term: 'janela', means: 'window', say: 'zhah-NEH-lah' },
      { term: 'sorrir', means: 'to smile', say: 'soh-HEER' },
      { term: 'minutinho', means: 'a little minute', say: 'mee-noo-CHEE-nyoo (nasal)' },
      { term: 'resumo', means: 'summary', say: 'heh-ZOO-moo' },
      { term: 'tom', means: 'tone', say: 'tohm (nasal)' },
    ],
    homework: {
      deed: 'Read a short crônica in three passes, time it and retell it in two sentences',
      how: '1. Find a short crônica in Portuguese online (search “crônica curta” and read one under 300 words). 2. Pass one: read straight through and time it. 3. Pass two: underline three words and write how you guessed each. 4. Pass three: write the point in one English sentence. 5. Retell it in two Portuguese sentences. Keep the page.',
      link: 'https://pt.wikipedia.org/wiki/Cr%C3%B4nica',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'port301-9',
    title: 'On the job: a job ad and your application',
    minutes: 14,
    goals: [
      'Read a Brazilian job ad: requirements, extras, benefits and the deadline',
      'Match the ad against what you can honestly offer',
      'Write the short formal email that sends your currículo',
    ],
    steps: [
      {
        say: 'Bom dia. From today the reading is work reading: real documents that people use to get things done. We start with the one that matters most, a job ad.',
        board: {
          title: 'PORT 301 · Lesson 9: A job ad and an application',
          lines: [
            'A vaga: requisitos, diferenciais, benefícios',
            'Match the ad to your own life, honestly',
            'The e-mail that sends your currículo',
            'The result: something an employer reads in 30 seconds',
          ],
        },
      },
      { say: 'The case: a small company needs an administrative assistant, and you want to apply. Before you write one word, you read the ad like a checklist.' },
      {
        say: 'This ad is written for the class, in the style of the ones on job sites and in shop windows. Read it once for the gist.',
        board: {
          title: 'VAGA: Auxiliar administrativo (CLT)',
          lines: [
            'Requisitos: ensino médio completo; Excel básico',
            'Diferencial: inglês intermediário',
            'Benefícios: vale-transporte, vale-refeição, plano de saúde',
            'Horário: segunda a sexta, das 9h às 18h',
            'Enviar currículo para vagas@exemplo.com.br até 20/11',
          ],
        },
      },
      { say: 'Vaga is a job opening. CLT is a formal contract under Brazilian labor law, with a signed work card and rights. It is the usual employment.' },
      { say: 'Read the ad in the order the recruiter does: requisitos first, then the hours, then the deadline. If you fail a requisito, the rest hardly matters.' },
      { say: 'Requisitos are what you must have. A diferencial is a plus, not a must. Benefícios are the extras, like a transit pass and a meal allowance.' },
      { phrase: { text: 'Estou me candidatando à vaga.', say: 'ehs-TOH mee kahn-jee-dah-DAHN-doo ah VAH-gah (nasal)', means: 'I am applying for the job.' } },
      { phrase: { text: 'Segue em anexo o meu currículo.', say: 'SEH-gee ayn ah-NEK-soo oo MEH-oo koo-HEE-koo-loo (nasal)', means: 'My résumé is attached.' } },
      { phrase: { text: 'Tenho ensino médio completo.', say: 'TAYN-yoo ayn-SEE-noo MEH-jee-oo kohm-PLEH-too (nasal)', means: 'I have finished high school.' } },
      {
        check: {
          ask: 'The ad says “Diferencial: inglês intermediário.” What does it mean for you?',
          replies: ['You must speak fluent English or you will not be hired', 'Intermediate English is a plus, not a must', 'The job is taught in English', 'The company pays for English classes'],
          right: 1,
          why: 'A diferencial is an extra that sets one candidate apart. It is not in the requisitos, so you can apply without it, and it helps if you have it.',
        },
      },
      {
        say: 'Now match yourself to the ad. Be honest. Say what you have, name what you lack, and never claim a skill you could not show in an interview.',
        board: {
          title: 'Match the ad',
          lines: [
            'Requisito I have: say it plainly',
            'Requisito I lack: say what I am doing about it',
            'Diferencial I have: mention it once',
            'Do not claim what you cannot show',
          ],
        },
      },
      { speak: { text: 'Tenho Excel básico e quero aprender mais.', say: 'TAYN-yoo EK-sehl BAH-zee-koo ee KEH-roo ah-prayn-DEHR mah-EESS (nasal)', means: 'I have basic Excel and want to learn more.' } },
      { say: 'A requisito you lack is not the end. Say it plainly, and say what you are doing about it: Estou aprendendo Excel. That honesty reads well.' },
      { say: 'The email you send is short. Employers read dozens, so yours says who you are, which job, what is attached, and a polite close.' },
      {
        lab: {
          title: 'Reading a job ad with a recruiter',
          at: 0,
          intro: 'Come to the demonstration table. A recruiter has an ad laid out beside a few résumés. Learn to read it the way she does.',
          steps: [
            { do: 'Read the ad together', see: 'She underlines Requisitos, then Horário, then the date. “Primeiro eu vejo se a pessoa tem o básico. Depois, o horário e o prazo.” (First I see if the person has the basics. Then the hours and the deadline.)' },
            {
              do: 'Sort the requirements',
              ask: 'Which one of these is a requisito in the ad?',
              replies: ['Excel básico', 'Inglês intermediário', 'Plano de saúde'],
              right: 0,
              why: 'Excel básico is under Requisitos. Inglês is a diferencial and plano de saúde is a benefit the company gives you.',
            },
            {
              do: 'Check the deadline',
              ask: 'The ad says “até 20/11”. When must you send the résumé?',
              replies: ['By November 20', 'By January 11', 'On the 20th of every month'],
              right: 0,
              why: 'Day comes first, so 20/11 is November 20. Até means up to, so sending it on the 19th is on time.',
            },
            { do: 'Spot a red flag', see: 'Another ad: “Ganhe muito dinheiro em casa! Pague uma taxa para começar.” She says: “Se pede dinheiro de quem procura emprego, desconfie.” (If it asks a job seeker for money, be suspicious.)' },
          ],
          record: 'In your own words, write the one rule the recruiter gave about ads that ask for money.',
          after: 'Muito bem. A real employer does not charge to hire you. Reading a job ad also means reading what is wrong with one.',
        },
      },
      {
        check: {
          ask: 'You have everything in the requisitos except Excel. What is the best move?',
          replies: ['Say you know Excel well', 'Do not apply', 'Apply and say you are learning Excel', 'Hide the Excel line'],
          right: 2,
          why: 'Be honest and show effort. Claiming a skill you cannot show costs you in the interview, and a true “estou aprendendo” often keeps the door open.',
        },
      },
      { phrase: { text: 'Enviar currículo até o dia vinte.', say: 'ayn-vee-AR koo-HEE-koo-loo ah-TEH oo JEE-ah VEEN-chee (nasal)', means: 'Send your résumé by the 20th.' } },
      { speak: { text: 'Estou aprendendo Excel.', say: 'ehs-TOH ah-prayn-DAYN-doo EK-sehl (nasal)', means: 'I am learning Excel.' } },
      { speak: { text: 'Aguardo retorno. Atenciosamente.', say: 'ah-GWAR-doo heh-TOR-noo. ah-tayn-see-oh-zah-MAYN-chee (nasal)', means: 'I await your reply. Sincerely.' } },
      { translate: { ask: 'Write in Portuguese: I am applying for the job.', accept: ['Estou me candidatando à vaga.', 'estou me candidatando a vaga', 'estou me candidatando para a vaga', 'eu estou me candidatando à vaga', 'candidato-me à vaga', 'me candidato à vaga', 'estou me candidatando à vaga de auxiliar'], hint: 'Estou me … à vaga.' } },
      { translate: { ask: 'Write in Portuguese: My résumé is attached.', accept: ['Segue em anexo o meu currículo.', 'segue em anexo meu currículo', 'segue em anexo o currículo', 'o meu currículo segue em anexo', 'meu currículo está em anexo', 'segue anexo o meu currículo', 'em anexo, o meu currículo', 'segue o meu currículo em anexo'], hint: 'Segue em … o meu currículo.' } },
      {
        listen: {
          text: 'Precisamos de alguém com Excel básico.',
          ask: 'What does the company need?',
          replies: ['Someone with basic Excel', 'Someone who sells Excel', 'Someone who teaches English'],
          right: 0,
          why: 'Precisamos de is we need, and alguém is someone. Com Excel básico is with basic Excel.',
        },
      },
      {
        say: 'Now you write the email. Use the frame from lesson 3: Prezados, who you are, which vaga, what is attached, a polite close. Keep it short.',
        board: {
          title: 'The application email',
          lines: [
            'Assunto: Candidatura — Auxiliar administrativo',
            'Prezados, meu nome é … e me candidato à vaga …',
            'Tenho … e quero aprender …',
            'Segue em anexo o meu currículo.',
            'Atenciosamente, + nome',
          ],
        },
      },
      {
        code: {
          title: 'Apply for the job',
          kind: 'write',
          prompt: 'In Portuguese, write the short email (four to eight sentences) that applies for the administrative assistant job. Say who you are, name the vaga, say what you can do, mention the attached currículo and close properly.',
          starter: 'Oi, quero o emprego.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Opens with Prezado, Prezada or Prezados', uses: 'Prezad[oa]s?\\b', flags: 'i' },
            { name: 'Names the vaga', uses: '\\bvaga\\b', flags: 'i' },
            { name: 'Mentions the currículo', uses: 'curr[ií]culo', flags: 'i' },
            { name: 'Says it is attached', uses: '(anexo|anexado|em anexo)', flags: 'i' },
            { name: 'Closes with Atenciosamente or Cordialmente', uses: '(Atenciosamente|Cordialmente)', flags: 'i' },
          ],
          hints: [
            'Open with Prezados, and then your name: Meu nome é …',
            'Name the job: Estou me candidatando à vaga de auxiliar administrativo. Say one thing you can do: Tenho Excel básico.',
            'Add Segue em anexo o meu currículo. Then close with Atenciosamente, and your name.',
          ],
          solution: 'Prezados,\n\nMeu nome é Ana Silva e estou me candidatando à vaga de auxiliar administrativo. Tenho ensino médio completo e Excel básico. Quero aprender mais e trabalhar em equipe. Segue em anexo o meu currículo. Fico à disposição para uma entrevista.\n\nAtenciosamente,\nAna Silva',
          review: 'The professor looks for the formal frame, the named vaga, one honest thing the applicant can do, the attachment, a polite close, and no texting code.',
          after: 'Perfeito. An employer could read that in thirty seconds and know exactly what you want.',
        },
      },
      { pause: 'Perguntas? Ask me about the ad, the benefits, the email or the red flags. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Look at the four parts of an ad: requisitos, diferencial, benefícios and prazo. Write one real job you might want and which part you already match.',
          example: 'Library assistant. I match the requisito of basic computer use, but not the diferencial.',
        },
      },
      { say: 'Keep your currículo to one page, with your name, contact, studies and what you can do. Fancy designs do not replace plain, true lines.' },
      { say: 'Bom trabalho. Next time: you want to rent a place, and you read an ad where the price on top is not the whole price.' },
    ],
    recap: [
      'A job ad has requisitos (must have), diferenciais (a plus), benefícios (extras like vale-transporte) and a deadline. Read it as a checklist.',
      'CLT is the usual formal contract. Match the ad to your life honestly, and never claim a skill you could not show.',
      'The application email: Prezados, who you are, which vaga, one thing you can do, Segue em anexo o meu currículo, Atenciosamente.',
      'A job that asks a job seeker to pay money to start is a warning sign.',
    ],
    words: [
      { term: 'vaga', means: 'job opening; also a parking space', say: 'VAH-gah' },
      { term: 'requisito', means: 'requirement', say: 'heh-kee-ZEE-too' },
      { term: 'diferencial', means: 'a plus, an advantage', say: 'jee-feh-rayn-see-AHW (nasal)' },
      { term: 'benefício', means: 'benefit', say: 'beh-neh-FEE-see-oo' },
      { term: 'vale-transporte', means: 'transit pass benefit', say: 'VAH-lee trahns-POR-chee (nasal)' },
      { term: 'vale-refeição', means: 'meal allowance', say: 'VAH-lee heh-fay-SOWN (nasal)' },
      { term: 'currículo', means: 'résumé, CV', say: 'koo-HEE-koo-loo' },
      { term: 'candidatar-se', means: 'to apply', say: 'kahn-jee-dah-TAR-see (nasal)' },
      { term: 'entrevista', means: 'interview', say: 'ayn-treh-VEES-tah (nasal)' },
      { term: 'prazo', means: 'deadline', say: 'PRAH-zoo' },
    ],
    homework: {
      deed: 'Read one real Brazilian job ad and write a short application email',
      how: '1. Find a real job ad in Portuguese on a Brazilian job site or a company page. 2. Make three lists: requisitos, diferenciais, benefícios. Mark what you could honestly offer. 3. Write the application email in Portuguese: Prezados, who you are, the vaga, one skill, Segue em anexo…, Atenciosamente. Do not send it unless you really want that job. 4. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'port301-10',
    title: 'On the job: a rental ad and the real monthly cost',
    minutes: 14,
    goals: [
      'Read a Brazilian rental ad: rent, condomínio, IPTU and the deposit',
      'Work out what a place really costs a month',
      'Write a polite message to the owner with the right questions',
    ],
    steps: [
      {
        say: 'Boa tarde. Today the case is a home. You want to rent a small apartment, and the ad shows one price on top. Your job is to find the real one.',
        board: {
          title: 'PORT 301 · Lesson 10: A rental ad',
          lines: [
            'Aluguel + condomínio + IPTU = the real cost',
            'Caução or fiador: the safety for the owner',
            'Questions to ask before you visit',
            'The message that gets an answer',
          ],
        },
      },
      { say: 'This lesson teaches reading and good questions. If you ever sign a contract, a lawyer or an experienced adult reads it too. This is not legal advice.' },
      {
        say: 'Here is an ad written for the class in the usual style. Read it for the gist, and notice that three different amounts are on one line.',
        board: {
          title: 'Aluga-se apto 2 quartos',
          lines: [
            '1 vaga de garagem, perto do metrô',
            'Aluguel R$ 1.800 · Condomínio R$ 450 · IPTU R$ 100',
            'Caução ou fiador · Contrato de 12 meses',
            'Não aceita animais · Visitas: sábado, das 10h às 16h',
            'Contato: WhatsApp com a Sra. Marta',
          ],
        },
      },
      { say: 'Condomínio is the monthly fee for the building’s shared costs, like the doorman and cleaning. IPTU is the city property tax. Tenants often pay both.' },
      { say: 'Ads shrink words to save space: apto is apartamento, 2 qts is two bedrooms, and vaga means a parking space here. Read them out in full.' },
      { say: 'Caução is a deposit, held in case of damage or unpaid rent. A fiador is a guarantor, a person who promises to pay if you cannot.' },
      { say: 'Four words to hunt for in an ad: quanto (how much), quando (when), onde (where) and incluso (included). They tell you whether to visit.' },
      { phrase: { text: 'O condomínio está incluído?', say: 'oo kohn-doh-MEE-nee-oo ehs-TAH een-kloo-EE-doo (nasal)', means: 'Is the condominium fee included?' } },
      { phrase: { text: 'Quanto é o aluguel por mês?', say: 'KWAHN-too eh oo ah-loo-GEHL por mehs (nasal)', means: 'How much is the rent per month?' } },
      { phrase: { text: 'Posso visitar no sábado?', say: 'POH-soo vee-zee-TAR noo SAH-bah-doo', means: 'Can I visit on Saturday?' } },
      {
        check: {
          ask: 'The ad says “Aluguel R$ 1.800 · Condomínio R$ 450 · IPTU R$ 100.” What is the aluguel?',
          replies: ['The monthly rent for the place itself', 'The building’s monthly fee', 'The city property tax', 'The deposit for damage'],
          right: 0,
          why: 'Aluguel is the rent. Condomínio is the building’s monthly fee, and IPTU is the city property tax. The deposit would be the caução.',
        },
      },
      {
        say: 'Now do the sum a careful tenant does. The price that matters is not the rent alone. It is every amount you must pay each month.',
        board: {
          title: 'The real monthly cost',
          lines: [
            'Aluguel R$ 1.800',
            '+ Condomínio R$ 450',
            '+ IPTU R$ 100',
            '= what you really pay each month',
          ],
        },
      },
      {
        solve: {
          title: 'What does the apartment really cost?',
          prompt: 'The ad lists aluguel R$ 1.800, condomínio R$ 450 and IPTU R$ 100, all monthly and all paid by the tenant. What is the real monthly cost, in reais?',
          answer: 2350,
          unit: 'reais',
          accept: ['R$ 2.350', '2.350', '2350,00'],
          hints: [
            'Add all three monthly amounts.',
            '1.800 + 450 comes to 2.250.',
            'Then add the 100 of IPTU.',
          ],
          solution: 'Aluguel 1.800 + condomínio 450 + IPTU 100 = R$ 2.350 a month. The ad’s first number was R$ 550 short of the real cost.',
          after: 'Certo. A budget uses the real number, not the one in big print.',
        },
      },
      { speak: { text: 'Quanto é o condomínio e o IPTU?', say: 'KWAHN-too eh oo kohn-doh-MEE-nee-oo ee oo ee-peh-teh-OO (nasal)', means: 'How much are the condo fee and the property tax?' } },
      {
        lab: {
          title: 'Looking at an apartment ad with Caetano',
          at: 2,
          intro: 'Come to the boteco table. Caetano is looking for a new place, and he has three ads on his phone. Help him read them.',
          steps: [
            { do: 'Read the second ad', see: 'Caetano shows: “Kitnet mobiliada, R$ 1.200, condomínio incluso, IPTU incluso. Sem vaga. Fiador ou 2 meses de caução.”' },
            {
              do: 'Find the real cost',
              ask: 'With condomínio and IPTU both included, what does Caetano pay a month?',
              replies: ['R$ 1.200', 'R$ 1.200 plus condo and tax', 'R$ 2.400'],
              right: 0,
              why: 'Incluso means included. The rent covers everything, so R$ 1.200 is the monthly cost, and no extra bills for condo or tax.',
            },
            {
              do: 'Decode the extras',
              ask: 'The ad says “Kitnet mobiliada”. What is it?',
              replies: ['A small furnished studio', 'A kitchen with a net', 'A small shop'],
              right: 0,
              why: 'A kitnet is a very small studio, and mobiliada is furnished, from móveis, furniture. Sem vaga means it has no parking space.',
            },
            {
              do: 'Pick the question',
              ask: 'Which question matters most before Caetano signs?',
              replies: ['Can I see the contract before I decide?', 'Is the building tall?', 'Do you like football?'],
              right: 0,
              why: 'A contract is the document that sets everything: price, deposit, length, who fixes what. Reading it before you decide is always right.',
            },
          ],
          record: 'Write the three costs you would ask about first when you read any rental ad.',
          after: 'Muito bem. Now you read an ad the way a careful tenant does.',
        },
      },
      {
        check: {
          ask: 'An ad says “Aluguel R$ 1.200, condomínio R$ 300 à parte.” What does à parte mean for your budget?',
          replies: ['The condo fee is included', 'The condo fee is a separate charge on top', 'The condo fee is free', 'The rent is separate'],
          right: 1,
          why: 'À parte means separate, so you pay the R$ 300 on top of the R$ 1.200. The real monthly cost is R$ 1.500.',
        },
      },
      { phrase: { text: 'Quero ver o contrato antes.', say: 'KEH-roo vehr oo kohn-TRAH-too AHN-chees (nasal)', means: 'I want to see the contract first.' } },
      { speak: { text: 'Posso ver o contrato antes?', say: 'POH-soo vehr oo kohn-TRAH-too AHN-chees (nasal)', means: 'May I see the contract first?' } },
      { speak: { text: 'Gostaria de visitar o apartamento.', say: 'goh-stah-REE-ah jee vee-zee-TAR oo ah-par-tah-MAYN-too (nasal)', means: 'I would like to visit the apartment.' } },
      { translate: { ask: 'Write in Portuguese: Is the condominium fee included?', accept: ['O condomínio está incluído?', 'o condominio esta incluido', 'o condomínio está incluso?', 'o condomínio está incluso', 'o condomínio está incluído no aluguel?', 'o condomínio está incluso no aluguel?', 'o condomínio é incluído?', 'está incluído o condomínio?', 'o condomínio está incluído no preço?'], hint: 'O condomínio … incluído?' } },
      { translate: { ask: 'Write in Portuguese: I would like to visit on Saturday.', accept: ['Gostaria de visitar no sábado.', 'gostaria de visitar no sabado', 'eu gostaria de visitar no sábado', 'gostaria de visitar sábado', 'gostaria de ir visitar no sábado', 'queria visitar no sábado', 'eu queria visitar no sábado', 'gostaria de fazer uma visita no sábado'], hint: 'Gostaria de … no sábado.' } },
      {
        listen: {
          text: 'O aluguel é mil e oitocentos reais.',
          ask: 'How much is the rent?',
          replies: ['R$ 1.800', 'R$ 1.080', 'R$ 800'],
          right: 0,
          why: 'Mil e oitocentos is one thousand eight hundred. Mil e oitenta would be 1.080, a different number.',
        },
      },
      {
        say: 'Now write to the owner. A good first message is polite, short and asks the questions that settle whether to visit.',
        board: {
          title: 'The message to the owner',
          lines: [
            'Bom dia, Sra. Marta. Vi o anúncio do apartamento.',
            'Gostaria de saber se o condomínio inclui água.',
            'Posso visitar no sábado às 11h?',
            'Obrigado(a). Atenciosamente, + nome',
          ],
        },
      },
      {
        code: {
          title: 'Write to the owner',
          kind: 'write',
          prompt: 'In Portuguese, write a polite message (three to six sentences) to the owner. Greet her, say you saw the ad for the apartment, ask whether the condomínio is included, ask when you can visit and thank her.',
          starter: 'Oi.',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Greets her (Bom dia, Boa tarde, Boa noite or Olá)', uses: '(Bom dia|Boa tarde|Boa noite|Olá|Ola)', flags: 'i' },
            { name: 'Mentions the apartment', uses: '(apartamento|apto|anúncio)', flags: 'i' },
            { name: 'Asks at least one question', uses: '\\?' },
            { name: 'Asks about the condomínio', uses: 'condom[ií]nio', flags: 'i' },
            { name: 'Thanks her', uses: 'obrigad[oa]', flags: 'i' },
          ],
          hints: [
            'Start with a greeting: Boa tarde, Sra. Marta.',
            'Say why you write: Vi o anúncio do apartamento. Then ask: O condomínio está incluído?',
            'Ask about a visit: Posso visitar no sábado? Close with Obrigado.',
          ],
          solution: 'Boa tarde, Sra. Marta. Vi o anúncio do apartamento de dois quartos e tenho interesse. O condomínio está incluído no aluguel? Posso visitar no sábado às 11h? Obrigado pela atenção.',
          review: 'The professor looks for a greeting, a clear reason, a question about the condomínio, a question about a visit, politeness and a thank-you, with no texting shortcuts.',
          after: 'Perfeito. That message gets an answer, because it is polite and it asks real questions.',
        },
      },
      { pause: 'Perguntas? Ask me about the costs, the caução, the fiador or the message. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words, why is the aluguel not the real monthly cost, and what would you ask before visiting?',
          look: ['condomínio', 'IPTU', 'add', 'included', 'deposit', 'contract'],
          model: 'The real cost adds the condomínio and the IPTU to the aluguel, if the tenant pays them. Before visiting I would ask whether those are included, what the caução or fiador is, and I would ask to see the contract.',
        },
      },
      { say: 'Also compare ads. Write each place’s real monthly cost in a column, so a low rent with a high condomínio does not fool you.' },
      { say: 'And never pay a deposit or send money before you have visited, seen the place and read the contract. Pressure to pay fast is a warning sign.' },
      { say: 'Bom trabalho. Next time: forms. Brazil loves them, and you need three small numbers to fill almost every one.' },
    ],
    recap: [
      'The real monthly cost is aluguel plus condomínio plus IPTU, unless the ad says incluso. Add them yourself.',
      'Caução is a deposit and a fiador a guarantor. Ask to read the contract first, and have a lawyer or experienced adult read it with you.',
      'A good first message: a greeting, the reason you write, one or two real questions, thanks.',
      'Incluso and incluído mean included. Mobiliada means furnished and sem vaga means no parking.',
    ],
    words: [
      { term: 'aluguel', means: 'rent', say: 'ah-loo-GEHL' },
      { term: 'condomínio', means: 'building fee; the building', say: 'kohn-doh-MEE-nee-oo (nasal)' },
      { term: 'IPTU', means: 'city property tax', say: 'ee-peh-teh-OO' },
      { term: 'caução', means: 'deposit', say: 'kow-SOWN (nasal)' },
      { term: 'fiador', means: 'guarantor', say: 'fee-ah-DOR' },
      { term: 'contrato', means: 'contract', say: 'kohn-TRAH-too (nasal)' },
      { term: 'incluso', means: 'included', say: 'een-KLOO-zoo' },
      { term: 'mobiliada', means: 'furnished', say: 'moh-bee-lee-AH-dah' },
      { term: 'anúncio', means: 'ad', say: 'ah-NOON-see-oo' },
      { term: 'inquilino', means: 'tenant', say: 'een-kee-LEE-noo' },
    ],
    homework: {
      deed: 'Read a real Brazilian rental ad and work out the real monthly cost',
      how: '1. Find a real rental ad in Portuguese (search “aluga-se apartamento” and a Brazilian city). 2. Write down aluguel, condomínio, IPTU and any other amount. 3. Add them to find the real monthly cost, and note if anything is incluso. 4. Write three questions in Portuguese you would ask the owner. Do not contact anyone. 5. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'port301-11',
    title: 'On the job: forms, CPF, CEP and a delivery notice',
    minutes: 13,
    goals: [
      'Read a Brazilian form and know what goes in each field',
      'Read a delivery notice and work out when the package arrives',
      'Write a polite message to customer service about a late order',
    ],
    steps: [
      {
        say: 'Boa tarde. Brazil runs on forms, and you find them everywhere: a shop, a clinic, a website. Today you learn to read one without getting stuck.',
        board: {
          title: 'PORT 301 · Lesson 11: Forms and a delivery',
          lines: [
            'Nome, data, CPF, CEP, telefone com DDD',
            'Campos com * are required',
            'A delivery notice: pedido, prazo, destinatário',
            'The message to customer service',
          ],
        },
      },
      { say: 'Practice with made-up data only. Never put your real tax number or address on an example, and never type them on a site you do not trust.' },
      {
        say: 'Here is a typical form for a store account, written for the class. Notice the shape of each field. The shape tells you what to type.',
        board: {
          title: 'Cadastro',
          lines: [
            'Nome completo* · Data de nascimento*: dd/mm/aaaa',
            'CPF*: 000.000.000-00 (11 digits)',
            'CEP*: 00000-000 (8 digits)',
            'Telefone com DDD*: (11) 99999-9999',
            '* Campos obrigatórios',
          ],
        },
      },
      { say: 'The CPF is a person’s tax number, eleven digits. The CEP is the postal code, eight digits. The DDD is the area code, the two digits in parentheses.' },
      { say: 'Many sites check the CPF with a formula and refuse a wrong one. So a red error on the CPF almost always means a typo, not a rejection of you.' },
      { say: 'Aaaa is the year, four digits, and dd and mm are day and month. Obrigatório means required. A star beside a field means you cannot skip it.' },
      { phrase: { text: 'Campos obrigatórios.', say: 'KAHM-pooss oh-bree-gah-TOH-ree-oos (nasal)', means: 'Required fields.' } },
      { phrase: { text: 'Data de nascimento.', say: 'DAH-tah jee nahs-see-MAYN-too (nasal)', means: 'Date of birth.' } },
      { phrase: { text: 'Digite o seu CEP.', say: 'jee-ZHEE-chee oo SEH-oo seh-ee-PEH', means: 'Type your postal code.' } },
      {
        check: {
          ask: 'A field says “Data de nascimento: dd/mm/aaaa.” You were born on March 7, 1998. What do you type?',
          replies: ['03/07/1998', '07/03/1998', '1998/03/07', '07/03/98'],
          right: 1,
          why: 'The order is day, month, year. March 7 is 07/03, with the four-digit year 1998. The first reply is July 3.',
        },
      },
      {
        say: 'After you buy something, a notice follows. It says where the package is, who it is for and when it should arrive. Read it for those three things.',
        board: {
          title: 'Aviso de entrega',
          lines: [
            'Seu pedido saiu para entrega.',
            'Previsão: hoje, até as 18h.',
            'Tentativa sem sucesso: destinatário ausente.',
            'Retire na agência dos Correios em 7 dias.',
          ],
        },
      },
      { say: 'Pedido is the order. Previsão is the expected time. Destinatário ausente means the person it was for was not home, so the carrier left a card.' },
      { speak: { text: 'O meu pedido ainda não chegou.', say: 'oo MEH-oo peh-JEE-doo ah-EEN-yoo nown sheh-GOH (nasal)', means: 'My order has not arrived yet.' } },
      {
        solve: {
          title: 'When does it arrive?',
          prompt: 'You place an order on Wednesday. The store promises delivery in 3 dias úteis, meaning business days, Monday to Friday. On what day of the week does it arrive at the latest? Answer in Portuguese, one word.',
          answer: 'segunda',
          accept: ['segunda-feira', 'segunda feira', 'segundafeira'],
          hints: [
            'Count business days only: Thursday is the first.',
            'Thursday is 1, Friday is 2.',
            'The next business day after Friday is the third.',
          ],
          solution: 'Dias úteis are business days. Thursday is day 1, Friday day 2, and Saturday and Sunday are not counted, so day 3 is Monday: segunda-feira.',
          after: 'Certo. Dias úteis leave out the weekend. A prazo in dias corridos would count every day.',
        },
      },
      { say: 'Rule of thumb for any form: read every field before you type, use the shape shown, and stop if a page asks for more than it needs.' },
      { say: 'A useful pair: dias úteis do not count weekends and holidays, and dias corridos count every day. Always check which one a prazo uses.' },
      {
        lab: {
          title: 'Filling a form with made-up data',
          at: 0,
          intro: 'Come to the demonstration table. A clerk has a blank form and a card of invented details. Fill in the form with her.',
          steps: [
            { do: 'Read the fields', see: 'The clerk points: “Nome, data de nascimento, CPF, CEP, telefone com DDD. Os campos com estrela são obrigatórios. Aqui usamos dados inventados.” (Here we use invented data.)' },
            {
              do: 'Place the CEP',
              ask: 'The invented CEP is 12345-678. Which field does it go in?',
              replies: ['CEP', 'CPF', 'DDD'],
              right: 0,
              why: 'The CEP has eight digits with a hyphen, 00000-000. The CPF has eleven digits with dots and a hyphen, and the DDD is just two digits.',
            },
            {
              do: 'Place the phone',
              ask: 'The invented phone is (21) 98888-1234. What is the DDD?',
              replies: ['21', '98888', '1234'],
              right: 0,
              why: 'The DDD is the area code in parentheses at the start. The rest is the number itself.',
            },
            { do: 'Read the error', see: 'After you press Enviar, the page shows in red: “CPF inválido. Verifique os números.” The clerk: “Quase sempre é um dígito a mais ou a menos.” (Almost always it is one digit too many or too few.)' },
          ],
          record: 'Write the shape of a CPF, a CEP and a phone number with DDD, using zeros as digits.',
          after: 'Muito bem. You know what goes in each field and what an error usually means.',
        },
      },
      {
        check: {
          ask: 'A delivery card says “Destinatário ausente. Retire na agência em 7 dias.” What should you do?',
          replies: ['Wait, the carrier will return tomorrow', 'Pick up the package at the post office within 7 days', 'Send the package back yourself', 'Do nothing, it is cancelled'],
          right: 1,
          why: 'Retire is a command: pick up. Na agência is at the branch, and em 7 dias gives you the time limit. Ausente says why the carrier did not leave it.',
        },
      },
      { phrase: { text: 'CPF inválido. Verifique os números.', say: 'seh-peh-EF-ee een-VAH-lee-doo. veh-ree-FEE-kee oos NOO-meh-roos', means: 'Invalid CPF. Check the numbers.' } },
      { speak: { text: 'Meu CEP é um dois três quatro cinco.', say: 'MEH-oo seh-ee-PEH eh oom DOH-eess trehs KWAH-troo SEEN-koo (nasal)', means: 'My postal code is one two three four five.' } },
      { speak: { text: 'Tenho dúvida sobre este campo.', say: 'TAYN-yoo DOO-vee-dah SOH-bree EHS-chee KAHM-poo (nasal)', means: 'I have a question about this field.' } },
      { translate: { ask: 'Write in Portuguese: My order has not arrived.', accept: ['O meu pedido não chegou.', 'o meu pedido nao chegou', 'meu pedido não chegou', 'o meu pedido ainda não chegou', 'meu pedido ainda não chegou', 'o pedido não chegou', 'minha encomenda não chegou', 'a minha encomenda não chegou'], hint: 'O meu … não chegou.' } },
      { translate: { ask: 'Write in Portuguese: Required fields.', accept: ['Campos obrigatórios.', 'campos obrigatorios', 'campos obrigatórios', 'os campos obrigatórios', 'campo obrigatório', 'preenchimento obrigatório', 'campos de preenchimento obrigatório'], hint: 'Campos …' } },
      {
        listen: {
          text: 'O destinatário estava ausente na entrega.',
          ask: 'What happened with the delivery?',
          replies: ['The recipient was not there', 'The package was lost', 'The package arrived early'],
          right: 0,
          why: 'Destinatário is the person receiving it, and ausente is absent. Estava ausente means was not there.',
        },
      },
      {
        say: 'Now the case. Your order is late, and you write to the customer service, the SAC. Be polite, give the order number and say what you want.',
        board: {
          title: 'The message to the SAC',
          lines: [
            'Boa tarde. Meu pedido número 12345 está atrasado.',
            'O prazo era dia 10 e ainda não chegou.',
            'Gostaria de saber onde ele está.',
            'Obrigado(a). + nome',
          ],
        },
      },
      {
        code: {
          title: 'Write to customer service',
          kind: 'write',
          prompt: 'In Portuguese, write a polite message (three to six sentences) to a store about a late order. Greet them, give an order number, say the order has not arrived, ask where it is and thank them.',
          starter: 'Cadê meu pedido?',
          tests: [
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Greets them (Bom dia, Boa tarde, Boa noite or Olá)', uses: '(Bom dia|Boa tarde|Boa noite|Olá|Ola)', flags: 'i' },
            { name: 'Mentions the pedido and a number', uses: 'pedido[^.]*\\d', flags: 'i' },
            { name: 'Says it has not arrived or is late', uses: '(não chegou|atrasad|ainda não)', flags: 'i' },
            { name: 'Asks at least one question or says gostaria', uses: '(\\?|gostaria)', flags: 'i' },
            { name: 'Thanks them', uses: 'obrigad[oa]', flags: 'i' },
          ],
          hints: [
            'Start with a greeting: Boa tarde.',
            'Give the order: Meu pedido número 12345 ainda não chegou.',
            'Ask what you need: Gostaria de saber onde ele está. Then thank them: Obrigado.',
          ],
          solution: 'Boa tarde. Meu pedido número 12345 ainda não chegou, e o prazo era dia 10. Gostaria de saber onde ele está. Podem me dar uma previsão de entrega? Obrigado pela atenção.',
          review: 'The professor looks for a polite greeting, the order number, the problem, a clear request and thanks, in simple correct Portuguese with no shortcuts.',
          after: 'Perfeito. A message like that is answered fast, because it has the number and a clear question.',
        },
      },
      { pause: 'Perguntas? Ask me about the form fields, dias úteis or the customer-service message. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the shape of a CPF, a CEP and a phone number with a DDD, and one thing a delivery notice tells you.',
          example: 'CPF 000.000.000-00, CEP 00000-000, (11) 99999-9999. A notice says the expected time.',
        },
      },
      { say: 'Bom trabalho. Next time you turn a news article into a short brief for a boss, and learn to check what you read.' },
    ],
    recap: [
      'A form’s field shows its shape: dd/mm/aaaa for dates, CPF with eleven digits, CEP with eight, and a phone number with its DDD. A star means required.',
      'A delivery notice gives the pedido, the previsão and what to do if the destinatário was ausente.',
      'Dias úteis skip weekends and holidays; dias corridos count every day. Check which one a deadline uses.',
      'A message to a store: a greeting, the order number, the problem, a clear request and thanks. Use made-up data when you practice.',
    ],
    words: [
      { term: 'cadastro', means: 'registration form', say: 'kah-DAHS-troo' },
      { term: 'CPF', means: 'personal tax number', say: 'seh-peh-EF-ee' },
      { term: 'CEP', means: 'postal code', say: 'seh-ee-PEH' },
      { term: 'DDD', means: 'area code', say: 'deh-deh-DEH' },
      { term: 'obrigatório', means: 'required', say: 'oh-bree-gah-TOH-ree-oo' },
      { term: 'pedido', means: 'order', say: 'peh-JEE-doo' },
      { term: 'previsão', means: 'expected time, forecast', say: 'preh-vee-ZOWN (nasal)' },
      { term: 'destinatário', means: 'recipient', say: 'dehs-chee-nah-TAH-ree-oo' },
      { term: 'ausente', means: 'absent, not there', say: 'ow-ZAYN-chee (nasal)' },
      { term: 'dias úteis', means: 'business days', say: 'JEE-ahs OO-cheyss' },
    ],
    homework: {
      deed: 'Read a Brazilian form and delivery notice; fill the form with invented data',
      how: '1. Find a sample form in Portuguese online (a store sign-up page or a public sample) and read every field. Do not type real personal data or submit it. 2. Copy the fields on paper and write invented data in each, in the right shape. 3. Find a real example of a delivery message in Portuguese or write one from what you learned, and underline pedido, previsão and prazo. 4. Write a three-sentence message to a store about a late order. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'port301-12',
    title: 'On the job: a news brief for your team',
    minutes: 14,
    goals: [
      'Turn a news article into a short brief a colleague can read in a minute',
      'Tell news, opinion and sponsored content apart',
      'Read a percentage story correctly, and check a claim before sharing it',
    ],
    steps: [
      {
        say: 'Bom dia. Here is a real office task. Your manager says: leia esta notícia e me mande um resumo. Read this news and send me a summary.',
        board: {
          title: 'PORT 301 · Lesson 12: A news brief',
          lines: [
            'The brief: Assunto, Resumo, Por que importa, Fonte',
            'News, opinion or an ad? Check the label',
            'Percent or percentage points?',
            'Check a claim before you pass it on',
          ],
        },
      },
      { say: 'A brief is short and complete: what it is about, what happened, why it matters, and where it comes from. Your manager reads it in a minute.' },
      {
        say: 'Here is an article written for the class in the style of a city paper. Read it once, then we build the brief.',
        board: {
          title: 'Biblioteca abrirá aos domingos',
          lines: [
            'A prefeitura anunciou que a Biblioteca Central vai abrir',
            'aos domingos, das 9h às 15h, a partir de 3 de março.',
            'A medida atende a um pedido de moradores. A entrada',
            'continua gratuita. Segundo a secretária de Cultura, dois',
            'funcionários serão contratados para o novo horário.',
          ],
        },
      },
      { say: 'The gist: the city library will open on Sundays, nine to three, starting March 3. It is free, and two people will be hired.' },
      { say: 'A brief is not a copy. You choose the three or four facts that your reader needs, and you leave out the rest.' },
      { say: 'Notice the future with vai abrir and serão contratados, plus segundo for a source. A reader of news watches for what will happen and for who says so.' },
      { phrase: { text: 'A biblioteca vai abrir aos domingos.', say: 'ah bee-blee-oh-TEH-kah vai ah-BREER ows doh-MEEN-gooss (nasal)', means: 'The library will open on Sundays.' } },
      { phrase: { text: 'A entrada continua gratuita.', say: 'ah ayn-TRAH-dah kohn-chee-NOO-ah grah-too-EE-tah (nasal)', means: 'Entry is still free.' } },
      { phrase: { text: 'Resumo da notícia.', say: 'heh-ZOO-moo dah noh-CHEE-see-ah', means: 'Summary of the news.' } },
      {
        check: {
          ask: 'The article says “A entrada continua gratuita.” What does it tell the reader?',
          replies: ['Entry becomes free', 'Entry is still free', 'Entry costs a little', 'Entry stops being free'],
          right: 1,
          why: 'Continua means it keeps being, so entry was free and still is. Gratuita is free of charge.',
        },
      },
      {
        say: 'Before you pass any story on, look at its label. Newspapers mark what is news, what is a writer’s opinion and what is paid advertising.',
        board: {
          title: 'What kind of text is it?',
          lines: [
            'Notícia — a report of facts',
            'Opinião · Editorial — someone’s point of view',
            'Publicidade · Patrocinado — a paid ad',
            'Check the label and the source, then share',
          ],
        },
      },
      { speak: { text: 'Isso é opinião, não é notícia.', say: 'EE-soo eh oh-pee-nee-OWN nown eh noh-CHEE-see-ah (nasal)', means: 'That is opinion, not news.' } },
      { say: 'Before you share it, ask who says so and whether a second reliable paper reports it. A fact in one place only should make you slow down.' },
      { say: 'And one trap with numbers. If a rate goes from 8% to 6%, it fell two percentage points, not two percent. Newspapers say pontos percentuais.' },
      {
        solve: {
          title: 'Percentage points',
          prompt: 'A headline says: “Desemprego cai de 8% para 6%.” By how many percentage points did the unemployment rate fall?',
          answer: 2,
          unit: 'points',
          accept: ['2 pontos', '2 pontos percentuais', '2 pp'],
          hints: [
            'Subtract the new rate from the old one.',
            '8 minus 6.',
            'The difference is 2 points.',
          ],
          solution: '8% − 6% = 2 percentage points. It is also a drop of one quarter of the old rate, 25%, but the plain gap between the two rates is 2 pontos percentuais.',
          after: 'Certo. A careful reader keeps points and percent apart, and so does a careful writer.',
        },
      },
      {
        lab: {
          title: 'Which kind of text? At the newsstand',
          at: 1,
          intro: 'Come to the newsstand. Dona Zuleide has three clippings on the counter and asks you to sort them before they go in your brief.',
          steps: [
            { do: 'Read clipping 1', see: 'The title: “Prefeitura reabre ponte após obras”. First line: “A prefeitura reabriu ontem a Ponte Velha. Segundo a secretaria, as obras custaram R$ 4,5 milhões.”' },
            {
              do: 'Label clipping 1',
              ask: 'Is clipping 1 a news report, an opinion or an ad?',
              replies: ['A news report', 'An opinion piece', 'An ad'],
              right: 0,
              why: 'It states facts, with who, when and how much, and names a source with segundo. News reports do that.',
            },
            { do: 'Read clipping 2', see: 'The label in the corner says OPINIÃO. The first line: “Na minha opinião, a ponte demorou demais e a cidade merecia mais respeito.”' },
            {
              do: 'Label clipping 2',
              ask: 'Why is clipping 2 not a good source for your brief’s facts?',
              replies: ['It is one writer’s opinion, not a report', 'It is too short', 'It is about a bridge'],
              right: 0,
              why: 'The label OPINIÃO and the words “na minha opinião” say it is a point of view. You may quote it as an opinion, but never as a fact.',
            },
            { do: 'Read clipping 3', see: 'The corner says PUBLICIDADE: “Compre agora o novo carro e ganhe 3 anos de garantia!” Dona Zuleide: “Esse é anúncio, nem leia como notícia.”' },
          ],
          record: 'Write the three labels Dona Zuleide taught you and what each one means.',
          after: 'Muito bem. Reading the label first saves you from passing an ad or an opinion on as news.',
        },
      },
      {
        check: {
          ask: 'You find a story on a social network with no source and “passe adiante!” at the end. What is the best step?',
          replies: ['Share it fast', 'Check it against a reliable news site first', 'Delete your account', 'Add your own details'],
          right: 1,
          why: 'A claim with no source and a push to share is the classic shape of a rumor. Check the label and look for the same fact in a reliable paper before you pass it on.',
        },
      },
      { phrase: { text: 'Segundo a secretária, são dois funcionários.', say: 'seh-GOON-doo ah seh-kreh-TAH-ree-ah sown doh-eess foon-see-oh-NAH-ree-oos (nasal)', means: 'According to the secretary, it is two employees.' } },
      { speak: { text: 'A fonte é o jornal da cidade.', say: 'ah FOHN-chee eh oo zhor-NAHW dah see-DAH-jee (nasal)', means: 'The source is the city paper.' } },
      { speak: { text: 'Segue o resumo da notícia.', say: 'SEH-gee oo heh-ZOO-moo dah noh-CHEE-see-ah', means: 'Here is the summary of the news.' } },
      { translate: { ask: 'Write in Portuguese: The library will open on Sundays.', accept: ['A biblioteca vai abrir aos domingos.', 'a biblioteca vai abrir aos domingos', 'a biblioteca abrirá aos domingos', 'a biblioteca vai abrir no domingo', 'a biblioteca vai abrir aos domingos.', 'a biblioteca vai funcionar aos domingos', 'a biblioteca abre aos domingos', 'a biblioteca vai ficar aberta aos domingos'], hint: 'A biblioteca … aos domingos.' } },
      { translate: { ask: 'Write in Portuguese: Summary of the news.', accept: ['Resumo da notícia.', 'resumo da noticia', 'resumo da notícia', 'o resumo da notícia', 'resumo das notícias', 'resumo da matéria', 'resumo da reportagem'], hint: 'Resumo da …' } },
      {
        listen: {
          text: 'A biblioteca abre aos domingos, das nove às três.',
          ask: 'When is the library open on Sundays?',
          replies: ['From 9 to 3', 'From 3 to 9', 'All day and night'],
          right: 0,
          why: 'Das nove às três is from nine to three, here nine to fifteen hours. Aos domingos means on Sundays.',
        },
      },
      {
        say: 'Now write your brief. Use the four parts, in Portuguese, and keep the sentences simple. Your manager wants facts, not decoration.',
        board: {
          title: 'The brief',
          lines: [
            'Assunto: Biblioteca aos domingos',
            'Resumo: what, who, when, in two sentences',
            'Por que importa: one sentence',
            'Fonte: jornal, data',
          ],
        },
      },
      {
        code: {
          title: 'Write the brief',
          kind: 'write',
          prompt: 'In Portuguese, write the brief (three to eight short sentences) on the library article. Use the labels Assunto, Resumo, Por que importa and Fonte, and say the opening hours.',
          starter: 'Li uma notícia.',
          tests: [
            { name: 'Three to eight sentences', sentences: [3, 8] },
            { name: 'Has the label Assunto', uses: 'Assunto', flags: 'i' },
            { name: 'Has the label Fonte', uses: 'Fonte', flags: 'i' },
            { name: 'Mentions the library', uses: 'biblioteca', flags: 'i' },
            { name: 'Mentions Sunday', uses: 'domingo', flags: 'i' },
            { name: 'Gives the hours or the free entry', uses: '(9h|nove|15h|três|gratuit)', flags: 'i' },
          ],
          hints: [
            'Start with Assunto: Biblioteca Central aos domingos.',
            'Say it in Resumo: A biblioteca vai abrir aos domingos, das 9h às 15h, a partir de 3 de março.',
            'End with Por que importa and Fonte: the name of the paper and the date.',
          ],
          solution: 'Assunto: Biblioteca Central aos domingos.\n\nResumo: A prefeitura anunciou que a biblioteca vai abrir aos domingos, das 9h às 15h, a partir de 3 de março. A entrada continua gratuita.\n\nPor que importa: Os moradores terão mais um dia para estudar e ler.\n\nFonte: jornal da cidade, 1 de março.',
          review: 'The professor looks for the four labels, the real facts of the article only (the library, Sundays, the hours, free entry), short simple sentences, and a named source.',
          after: 'Perfeito. A manager could read that in a minute and know what to do with it.',
        },
      },
      { pause: 'Perguntas? Ask me about the brief, the labels or the percentage points. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words, what goes in a news brief, and how do you check a story before you share it?',
          look: ['assunto', 'resumo', 'fonte', 'label', 'opinion', 'source'],
          model: 'A brief has the subject, a short summary of what happened and when, why it matters, and the source. Before sharing I check the label, whether it is news, opinion or an ad, and I check who says it and whether a reliable source reports the same thing.',
        },
      },
      { say: 'Say where the facts come from in the brief itself: segundo a prefeitura, de acordo com o jornal. A reader trusts a brief that names its source.' },
      { say: 'Excelente. That is unit 3. Now you take it all and build one project of your own: a reading journal in Portuguese, in real life.' },
    ],
    recap: [
      'A brief has four parts: Assunto, Resumo (what, who, when), Por que importa and Fonte. Keep the sentences short.',
      'Check the label first: notícia, opinião or editorial, publicidade or patrocinado. Quote an opinion as an opinion, never as a fact.',
      'From 8% to 6% is a fall of two percentage points (pontos percentuais), not two percent.',
      'Before you share a story, check who says it and whether a reliable source reports the same fact.',
    ],
    words: [
      { term: 'resumo', means: 'summary', say: 'heh-ZOO-moo' },
      { term: 'assunto', means: 'subject, topic', say: 'ah-SOON-too (nasal)' },
      { term: 'fonte', means: 'source', say: 'FOHN-chee (nasal)' },
      { term: 'notícia', means: 'news item', say: 'noh-CHEE-see-ah' },
      { term: 'opinião', means: 'opinion', say: 'oh-pee-nee-OWN (nasal)' },
      { term: 'publicidade', means: 'advertising', say: 'poo-blee-see-DAH-jee' },
      { term: 'patrocinado', means: 'sponsored', say: 'pah-troh-see-NAH-doo' },
      { term: 'ponto percentual', means: 'percentage point', say: 'POHN-too pehr-sayn-too-AHW (nasal)' },
      { term: 'funcionário', means: 'employee', say: 'foon-see-oh-NAH-ree-oo (nasal)' },
      { term: 'contratar', means: 'to hire', say: 'kohn-trah-TAR (nasal)' },
    ],
    homework: {
      deed: 'Write a one-minute news brief in Portuguese from one real article',
      how: '1. Choose a short real news article from a Brazilian news site. Check its label: news, opinion or an ad. 2. Write a brief with four lines: Assunto, Resumo (two sentences), Por que importa, Fonte (the paper and the date). 3. Check one fact by finding a second reliable source that reports it. 4. Keep the page.',
      link: 'https://g1.globo.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'port301-13',
    title: 'Project: plan your reading journal',
    minutes: 13,
    goals: [
      'Choose ten real texts of four kinds for your own reading journal',
      'Design one entry that you will fill in the same way every time',
      'Set a plan, a time budget and a clear sign that you finished',
    ],
    steps: [
      {
        say: 'Bom dia. For four lessons you build one thing and keep it: a diário de leitura, a reading journal in Portuguese. Today is the plan.',
        board: {
          title: 'PORT 301 · Lesson 13: Plan the journal',
          lines: [
            'The project: a journal of ten real texts',
            'Four kinds: signs, news, chats and ads, crônicas',
            'One entry shape, the same every time',
            'A time budget and a finish line',
          ],
        },
      },
      { say: 'A project is more than homework. It is a thing that exists at the end, and that you can show to a teacher, a friend or an employer.' },
      {
        say: 'Here is the project. Ten real texts, in four kinds, each read and written up in one short entry. All of it on paper or in one document.',
        board: {
          title: 'The ten texts',
          lines: [
            '3 signs, menus or notices (lesson 1, lesson 5)',
            '3 news items (lessons 2, 6, 12)',
            '2 chats or ads (lessons 3, 7)',
            '2 crônicas (lessons 4, 8)',
          ],
        },
      },
      { say: 'Start from what you already enjoy. If you like football, your news items can be sports. A journal you care about is a journal you finish.' },
      { say: 'Why these ten? They are the four kinds you have read in this class. A journal that covers all four proves you can read what Brazilians really read.' },
      { say: 'Choose public texts only: a menu on a website, a news page, an ad, a published crônica. Never copy private messages from other people.' },
      {
        say: 'Every entry has the same six parts. Because the shape never changes, filling one takes minutes, and your journal is easy for anyone to read.',
        board: {
          title: 'One entry',
          lines: [
            'Fonte: where it is from · Data: when you read it',
            'Tipo: sign, news, chat or ad, crônica',
            'Ideia principal: one sentence',
            'Três palavras novas, and how you guessed each',
            'Uma pergunta: what you still wonder',
          ],
        },
      },
      { phrase: { text: 'Fonte e data da leitura.', say: 'FOHN-chee ee DAH-tah dah lay-TOO-rah (nasal)', means: 'Source and date of the reading.' } },
      { phrase: { text: 'A ideia principal do texto.', say: 'ah ee-DEH-ee-ah preen-see-PAHW doo TEHS-too (nasal)', means: 'The main idea of the text.' } },
      { phrase: { text: 'Quatro tipos de texto.', say: 'KWAH-troo CHEE-pooss jee TEHS-too', means: 'Four kinds of text.' } },
      { phrase: { text: 'Palavras novas que eu li.', say: 'pah-LAH-vrahs NOH-vahs kee EH-oo lee', means: 'New words that I read.' } },
      {
        check: {
          ask: 'You want your journal to cover signs, news, chats or ads, and crônicas. Which plan fits?',
          replies: ['Ten news stories', 'Three signs or menus, three news items, two chats or ads, two crônicas', 'Ten crônicas', 'Two of each, and a song'],
          right: 1,
          why: 'The point is variety: the four kinds you practiced. Ten of one kind would show only one skill, and the song is a different project.',
        },
      },
      {
        check: {
          ask: 'Which finish line is clear enough to say yes or no to?',
          replies: ['I will improve my Portuguese', 'Ten entries, a one-page summary and each read aloud', 'I will try my best', 'I will read a lot'],
          right: 1,
          why: 'You can look at your pages and say yes or no. The other three cannot be measured, so you would never know whether you finished.',
        },
      },
      { say: 'Now the schedule: four sittings. Today you plan and read two texts. The rest of the reading happens in the next two sittings.' },
      {
        say: 'Decide when you will sit down, and for how long. A small plan you keep is better than a big plan you drop in a week.',
        board: {
          title: 'The plan',
          lines: [
            'Sitting 1 (today): list the ten texts, write up two',
            'Sitting 2: read and write up five more',
            'Sitting 3: write up the last three, check them',
            'Sitting 4: tidy, one-page summary, show it',
          ],
        },
      },
      { speak: { text: 'Vou ler dez textos em português.', say: 'voh lehr dehz TEHS-tohs ayn por-too-GEHS (nasal)', means: 'I am going to read ten texts in Portuguese.' } },
      {
        solve: {
          title: 'The time budget',
          prompt: 'You plan 10 minutes for each of the 3 signs, menus or notices, 20 minutes for each of the 3 news items, 10 minutes for each of the 2 chats or ads and 25 minutes for each of the 2 crônicas. How many minutes is the whole journal?',
          answer: 160,
          unit: 'minutes',
          accept: ['160 minutes', '160 min'],
          hints: [
            'Work out each kind: 3 × 10, then 3 × 20, then 2 × 10, then 2 × 25.',
            'That is 30, 60, 20 and 50.',
            'Add them: 30 + 60 + 20 + 50.',
          ],
          solution: 'Signs: 3 × 10 = 30. News: 3 × 20 = 60. Chats and ads: 2 × 10 = 20. Crônicas: 2 × 25 = 50. Total: 30 + 60 + 20 + 50 = 160 minutes, about 55 minutes in each of the first three sittings, where the reading happens.',
          after: 'Certo. Under an hour a sitting is easy to keep, and you can see the whole plan.',
        },
      },
      { say: 'If a sitting goes badly, do not drop the plan. Shrink the next one, and keep the date. A short sitting still counts.' },
      { say: 'Your finish line should be clear, so you can say yes or no. For example: ten entries done, one page of summary, and you can read each one aloud.' },
      { speak: { text: 'Vou escrever uma ideia por texto.', say: 'voh ehs-kreh-VEHR OO-mah ee-DEH-ee-ah por TEHS-too', means: 'I will write one idea per text.' } },
      { speak: { text: 'Meu objetivo é ler melhor.', say: 'MEH-oo ob-zheh-CHEE-voo eh lehr meh-LYOR', means: 'My goal is to read better.' } },
      { translate: { ask: 'Write in Portuguese: I am going to read ten texts.', accept: ['Vou ler dez textos.', 'vou ler dez textos', 'eu vou ler dez textos', 'eu vou ler 10 textos', 'vou ler 10 textos', 'vou ler dez textos em português', 'eu vou ler dez textos em português', 'vou ler dez textos curtos'], hint: 'Vou … dez textos.' } },
      { translate: { ask: 'Write in Portuguese: My goal is to read better.', accept: ['Meu objetivo é ler melhor.', 'meu objetivo e ler melhor', 'o meu objetivo é ler melhor', 'minha meta é ler melhor', 'a minha meta é ler melhor', 'meu objetivo é ler melhor em português', 'minha meta é ler melhor em português', 'o meu objetivo é ler melhor em português'], hint: 'Meu objetivo é …' } },
      {
        listen: {
          text: 'Vou ler cinco textos hoje e cinco amanhã.',
          ask: 'What is the plan?',
          replies: ['Five texts today and five tomorrow', 'Ten texts today', 'Five texts in all'],
          right: 0,
          why: 'Cinco textos hoje is five texts today, and cinco amanhã is five tomorrow. Together they make ten.',
        },
      },
      {
        say: 'Last, write the plan in Portuguese, for yourself, in a few sentences. Say what the journal is, what you will read, and your goal.',
        board: {
          title: 'My plan, in Portuguese',
          lines: [
            'Meu projeto é um diário de leitura.',
            'Vou ler dez textos: …',
            'Meu objetivo é …',
            'Vou terminar até …',
          ],
        },
      },
      {
        code: {
          title: 'Write your plan',
          kind: 'write',
          prompt: 'In Portuguese, write four to eight sentences about your project: say it is a diário de leitura, that you will read dez textos including crônicas, and what your goal is.',
          starter: 'Meu plano.',
          tests: [
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Says diário', uses: 'di[aá]rio', flags: 'i' },
            { name: 'Says dez or 10 texts', uses: '(dez|\\b10\\b)', flags: 'i' },
            { name: 'Says vou ler', uses: 'vou ler', flags: 'i' },
            { name: 'Mentions crônicas', uses: 'cr[ôo]nica', flags: 'i' },
            { name: 'Says the goal (objetivo or meta)', uses: '(objetivo|meta)', flags: 'i' },
          ],
          hints: [
            'Start with the project: Meu projeto é um diário de leitura.',
            'Say what you will read: Vou ler dez textos, com notícias, mensagens e crônicas.',
            'End with the goal: Meu objetivo é ler melhor em português.',
          ],
          solution: 'Meu projeto é um diário de leitura. Vou ler dez textos em português. Vou ler sinais, notícias, anúncios e duas crônicas. Para cada texto, vou escrever uma ideia principal e três palavras novas. Meu objetivo é ler melhor, sem dicionário.',
          review: 'The professor looks for a clear statement of the project, ten texts of the four kinds, vou ler in use, and one real goal, in simple correct Portuguese.',
          after: 'Perfeito. You have a plan in the language you are learning. Now it is yours to carry out.',
        },
      },
      { pause: 'Perguntas? Ask me about the ten texts, the entry, the time budget or the finish line. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the ten texts you plan to read, as a list of kinds and where you will find each one. Say which one you are most looking forward to.',
          example: '3 menus online, 3 news from G1, 2 ads, 2 crônicas. I look forward to the crônicas.',
        },
      },
      { say: 'Bom trabalho. Tomorrow’s homework is the real start: your list of ten texts, with the first two read. Next lesson we read and write up the rest.' },
    ],
    recap: [
      'The project is a diário de leitura: ten real, public texts of four kinds, three signs or menus, three news items, two chats or ads, two crônicas.',
      'Each entry has the same six parts: fonte, data, tipo, ideia principal, três palavras novas with how you guessed them, and one question.',
      'Add the time per kind to get your budget. Here it is 160 minutes, about 55 minutes in each of the three reading sittings.',
      'A finish line you can say yes or no to keeps a project from fading: ten entries, a one-page summary and a reading aloud.',
    ],
    words: [
      { term: 'diário de leitura', means: 'reading journal', say: 'jee-AH-ree-oo jee lay-TOO-rah (nasal)' },
      { term: 'leitura', means: 'reading', say: 'lay-TOO-rah' },
      { term: 'texto', means: 'text', say: 'TEHS-too' },
      { term: 'fonte', means: 'source', say: 'FOHN-chee (nasal)' },
      { term: 'ideia principal', means: 'main idea', say: 'ee-DEH-ee-ah preen-see-PAHW (nasal)' },
      { term: 'objetivo', means: 'goal', say: 'ob-zheh-CHEE-voo' },
      { term: 'meta', means: 'goal, target', say: 'MEH-tah' },
      { term: 'plano', means: 'plan', say: 'PLAH-noo' },
      { term: 'dez', means: 'ten', say: 'dehz' },
      { term: 'terminar', means: 'to finish', say: 'tehr-mee-NAR' },
    ],
    homework: {
      deed: 'Plan the reading journal: list ten real texts and read the first two',
      how: '1. Make a page (paper or a document) titled “Diário de leitura”. 2. Draw the six-part entry template from the board. 3. List the ten texts you will read: three signs, menus or notices, three news items, two chats or ads, two crônicas. Write the place or link for each; use public pages only. 4. Write the plan in Portuguese in four sentences. 5. Read and write up the first two entries. Keep the page.',
      link: 'https://g1.globo.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'port301-14',
    title: 'Project: read and fill in the journal',
    minutes: 14,
    goals: [
      'Read each kind of text with a short routine and write up its entry',
      'Record new words and how you guessed them, three to an entry',
      'Keep going when a text is hard, and keep the time you set',
    ],
    steps: [
      {
        say: 'Boa tarde. This is the doing lesson. You read, you guess, you write up. We practice one full entry here, so yours go faster at home.',
        board: {
          title: 'PORT 301 · Lesson 14: Read and write up',
          lines: [
            'A routine for every text: three passes, then the entry',
            'Three new words an entry, with how you guessed',
            'When stuck: skip, guess, move on',
            'Keep to the time you set',
          ],
        },
      },
      { say: 'The routine is the one you know. Pass one for the gist, pass two for words with the four tools, pass three for the point. Then, the entry.' },
      {
        say: 'Here is a short text to practice on, written for the class. Do pass one: read it once, quickly, and do not stop.',
        board: {
          title: 'Feira de livros usados',
          lines: [
            'No sábado, na praça central, das 8h às 14h,',
            'acontece a feira de livros usados do bairro.',
            'A entrada é gratuita. Traga livros para trocar',
            'e leve para casa outros que você quiser.',
          ],
        },
      },
      { say: 'Pass one: a free used-book fair on Saturday in the main square, eight to two, where you can swap books. Who, what, where, when: all there.' },
      { say: 'Pass two: words. Feira is a fair. Usados is used, from usar. Trocar is to swap, and leve is a command from levar, to take. Guess, then check.' },
      { phrase: { text: 'Traga livros para trocar.', say: 'TRAH-gah LEE-vroos PAH-rah troh-KAR', means: 'Bring books to swap.' } },
      { phrase: { text: 'Fico até as duas horas.', say: 'FEE-koo ah-TEH ahs DOO-ahs OH-rahs', means: 'I stay until two o’clock.' } },
      { phrase: { text: 'A feira é no sábado.', say: 'ah FAY-rah eh noo SAH-bah-doo', means: 'The fair is on Saturday.' } },
      { phrase: { text: 'A entrada é gratuita.', say: 'ah ayn-TRAH-dah eh grah-too-EE-tah (nasal)', means: 'Entry is free.' } },
      {
        check: {
          ask: 'You read “livros usados”. You know usar means to use. What do you guess?',
          replies: ['Used books', 'Useful books', 'New books', 'Usual books'],
          right: 0,
          why: 'The word family usar and the scene, a swap fair, both point to used books. Useful would be úteis, and usual would be comuns.',
        },
      },
      {
        say: 'Pass three is the point: a neighborhood fair for swapping books, an invitation. Now the entry. Look at how a finished one reads.',
        board: {
          title: 'A finished entry',
          lines: [
            'Fonte: cartaz do bairro · Data: 12/03 · Tipo: aviso',
            'Ideia: feira de livros usados, sábado, grátis, troca',
            'Palavras: usados (usar), trocar (troca), leve (levar)',
            'Como: família da palavra; cena; família da palavra',
            'Pergunta: o que significa “acontece”?',
          ],
        },
      },
      { speak: { text: 'Acontece uma feira no bairro.', say: 'ah-kohn-TEH-see OO-mah FAY-rah noo BAHY-hoo (nasal)', means: 'A fair is happening in the neighborhood.' } },
      {
        say: 'Keep each text to the time you set. A timer on your phone helps. When it rings, finish your entry, even if one word is still a mystery.',
        board: {
          title: 'The time rule',
          lines: [
            'Sign, menu, notice: 10 minutes',
            'News: 20 minutes',
            'Chat or ad: 10 minutes',
            'Crônica: 25 minutes',
          ],
        },
      },
      { say: 'Choose texts at the right size. If a news article is five pages long, pick the first two paragraphs. Short and finished beats long and abandoned.' },
      { say: 'Notice how little the entry says. One sentence for the idea, three words, one question. The shape does the work.' },
      { say: 'Read aloud at least one sentence from each text. It trains your ear, and it shows you which sentences you only half understood.' },
      { say: 'Your questions matter too. Writing “I do not know what acontece means” is a useful line. It tells you what to look up, and it is honest.' },
      {
        lab: {
          title: 'A journal entry with Caetano',
          at: 2,
          intro: 'Come to the boteco table. Caetano has read the fair notice and started his entry. Help him finish it with the same routine.',
          steps: [
            { do: 'Read his idea line', see: 'Caetano’s entry begins: “Ideia: uma feira de livros no sábado, gratuita, onde dá para trocar livros.” He is proud of it.' },
            {
              do: 'Check the idea line',
              ask: 'Is Caetano’s idea line complete?',
              replies: ['Yes: it gives what, when, price and the swap', 'No, it needs the weather', 'No, it should copy the whole text'],
              right: 0,
              why: 'It names the event, the day, that it is free and that you can swap. One sentence with the main facts is exactly what the entry asks for.',
            },
            {
              do: 'Judge a guess',
              ask: 'Caetano guessed “praça” means “plaza” from the fair’s place. Which tool did he use?',
              replies: ['Cognate, because it looks like plaza or place', 'He looked it up in a dictionary', 'Grammar, from its ending'],
              right: 0,
              why: 'Praça looks like plaza and place, and the scene, a square where a fair is held, agrees. A good guess uses two tools at once.',
            },
            { do: 'Add the question', see: 'Caetano writes: “Pergunta: o que é ‘acontece’?” He says: “Anotei, depois eu confiro no dicionário.” (I noted it, I will check it in the dictionary later.)' },
          ],
          record: 'Write one entry line of your own, in the shape Fonte, Tipo, Ideia, using any real text you have read.',
          after: 'Muito bem. A short entry, filled the same way each time, is the secret to finishing the journal.',
        },
      },
      {
        solve: {
          title: 'Words to review',
          prompt: 'Your journal will hold 10 entries with 3 new words each. If you review 5 of those words a day, how many days does it take to go through all of them once?',
          answer: 6,
          unit: 'days',
          accept: ['6 days', 'six days'],
          hints: [
            'First find how many words there are in all: 10 × 3.',
            'That is 30 words.',
            'Divide 30 by 5 words a day.',
          ],
          solution: '10 entries × 3 words = 30 words. At 5 words a day, 30 ÷ 5 = 6 days to review them all once. Go back over them a few days later to make them stick.',
          after: 'Certo. A little review every day beats a big one once.',
        },
      },
      { speak: { text: 'Eu adivinhei esta palavra pelo contexto.', say: 'EH-oo ah-jee-vee-NYAY ES-tah pah-LAH-vrah PEH-loo kohn-TEHKS-too (nasal)', means: 'I guessed this word from the context.' } },
      { speak: { text: 'Hoje eu li dois textos.', say: 'OH-zhee EH-oo lee DOH-eess TEHS-tohs', means: 'Today I read two texts.' } },
      { translate: { ask: 'Write in Portuguese: Today I read a text.', accept: ['Hoje eu li um texto.', 'hoje eu li um texto', 'hoje li um texto', 'eu li um texto hoje', 'li um texto hoje', 'hoje eu li um texto em português', 'hoje li um texto em português'], hint: 'Hoje eu … um texto.' } },
      { translate: { ask: 'Write in Portuguese: Entry is free.', accept: ['A entrada é gratuita.', 'a entrada e gratuita', 'a entrada é grátis', 'entrada gratuita', 'entrada grátis', 'a entrada é de graça', 'a entrada é livre', 'a entrada não custa nada'], hint: 'A entrada … gratuita.' } },
      {
        listen: {
          text: 'Leve livros para trocar no sábado.',
          ask: 'What does the notice ask you to do?',
          replies: ['Bring books to swap on Saturday', 'Buy books on Saturday', 'Return books on Monday'],
          right: 0,
          why: 'Leve is take or bring, here from levar, and trocar is to swap. No sábado is on Saturday.',
        },
      },
      {
        check: {
          ask: 'You are stuck on a word in your fourth text and the clock says your time is up. What is best?',
          replies: ['Quit the journal', 'Stay until you know every word', 'Guess, write the word as a question, and move on', 'Copy a translation'],
          right: 2,
          why: 'A reader keeps going. Your guess and your question go in the entry, and you look it up later with a dictionary.',
        },
      },
      {
        code: {
          title: 'Write the idea line',
          kind: 'write',
          prompt: 'In Portuguese, write the Ideia principal of the book fair notice in two to four short sentences: what the fair is, when and where it takes place, and whether it costs anything.',
          starter: 'Tem uma feira.',
          tests: [
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: 'Mentions the fair (feira)', uses: 'feira', flags: 'i' },
            { name: 'Mentions books (livros)', uses: 'livros?', flags: 'i' },
            { name: 'Says Saturday', uses: 's[áa]bado', flags: 'i' },
            { name: 'Says it is free (gratuita, grátis, de graça)', uses: '(gratuit|gr[áa]tis|de gra[çc]a)', flags: 'i' },
          ],
          hints: [
            'Start with the event: A feira de livros usados acontece no bairro.',
            'Add the time and place: É no sábado, na praça central, das 8h às 14h.',
            'Add the price: A entrada é gratuita e dá para trocar livros.',
          ],
          solution: 'A feira de livros usados acontece no sábado, na praça central, das 8h às 14h. A entrada é gratuita. Cada pessoa pode levar livros para trocar com outros.',
          review: 'The professor looks for the main facts only: the fair, the books, Saturday and free entry, in short simple Portuguese with nothing invented.',
          after: 'Perfeito. That is a real idea line. Write ones like it for your own ten texts.',
        },
      },
      { pause: 'Perguntas? Ask me about the routine, the entry, the words you guess or what to do when you are stuck. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words, what is the routine for each text, and what do you do with a word you cannot guess?',
          look: ['three passes', 'gist', 'guess', 'entry', 'question', 'move on'],
          model: 'I read for the gist, read again guessing words with the four tools, then read for the point, and write the entry. A word I cannot guess goes in as a question with my best guess, and I look it up later with a dictionary.',
        },
      },
      { say: 'Bom trabalho. Next lesson, you check the entries you wrote and improve them. Checking is where the learning happens.' },
    ],
    recap: [
      'Use one routine for every text: pass one for the gist, pass two for words with the four tools, pass three for the point, then write the entry.',
      'An entry is short: an idea line with the main facts, three new words with how you guessed them, and one honest question.',
      'When you are stuck, guess, write the word as a question and move on. Look it up later with a dictionary.',
      'Review your words a little each day: thirty words at five a day is six days for one pass.',
    ],
    words: [
      { term: 'feira', means: 'fair, market', say: 'FAY-rah' },
      { term: 'usado', means: 'used, second-hand', say: 'oo-ZAH-doo' },
      { term: 'trocar', means: 'to swap, to exchange', say: 'troh-KAR' },
      { term: 'levar', means: 'to take, to carry', say: 'leh-VAR' },
      { term: 'trazer', means: 'to bring', say: 'trah-ZEHR' },
      { term: 'praça', means: 'public square', say: 'PRAH-sah' },
      { term: 'acontecer', means: 'to happen', say: 'ah-kohn-teh-SEHR (nasal)' },
      { term: 'anotar', means: 'to note down', say: 'ah-noh-TAR' },
      { term: 'conferir', means: 'to check', say: 'kohn-feh-REER (nasal)' },
      { term: 'ideia', means: 'idea', say: 'ee-DEH-ee-ah' },
    ],
    homework: {
      deed: 'Read and write up five more entries in the reading journal',
      how: '1. Read five more of your ten texts with the routine: gist, words, point. Time each one and keep to your budget. 2. For each, fill the six-part entry in your journal: fonte, data, tipo, ideia principal, three new words with how you guessed, one question. 3. Underline one entry you are proud of and one you found hard. 4. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'port301-15',
    title: 'Project: check and improve your entries',
    minutes: 14,
    goals: [
      'Check your guessed words against a dictionary and score yourself',
      'Find falsos amigos and weak summaries in your own entries',
      'Rewrite the weakest entries and know what to do next',
    ],
    steps: [
      {
        say: 'Bom dia. You have most of your entries. Now you check them. A reader who never checks keeps a mistake forever. Checking is the lesson.',
        board: {
          title: 'PORT 301 · Lesson 15: Check and improve',
          lines: [
            'Re-read cold, after a day or two',
            'Check each guess: right, close or wrong',
            'Audit for falsos amigos',
            'Rewrite the weakest entries',
          ],
        },
      },
      { say: 'Check with a clear head. Wait a day or two, and re-read your entries as if someone else wrote them. Mistakes show up much more easily.' },
      { say: 'Step one: take each word you guessed and look it up in a good dictionary. Mark it right, close, or wrong. Be honest. This is only for you.' },
      {
        say: 'Use a Portuguese dictionary made for Brazil, and compare the meaning to your guess in your own notes. Keep the score in a small table.',
        board: {
          title: 'Score your guesses',
          lines: [
            'Word · my guess · dictionary · right, close, wrong',
            'trocar · swap · to exchange · right',
            'praça · plaza · public square · close',
            'esquisito · exquisite · odd · wrong (falso amigo)',
          ],
        },
      },
      { phrase: { text: 'Eu acertei esta palavra.', say: 'EH-oo ah-sehr-TAY ES-tah pah-LAH-vrah', means: 'I got this word right.' } },
      { phrase: { text: 'Eu errei, era um falso amigo.', say: 'EH-oo eh-HAY EH-rah oom FAHW-soo ah-MEE-goo (nasal)', means: 'I was wrong, it was a false friend.' } },
      { phrase: { text: 'Esta palavra me enganou.', say: 'ES-tah pah-LAH-vrah mee ayn-gah-NOH (nasal)', means: 'This word fooled me.' } },
      { phrase: { text: 'Quase certo.', say: 'KWAH-zee SEHR-too', means: 'Almost right.' } },
      {
        check: {
          ask: 'You guessed “esquisito” means “exquisite”. The dictionary says “estranho, diferente”. How do you score it?',
          replies: ['Right', 'Close', 'Wrong, and a falso amigo to remember', 'Right in the right context'],
          right: 2,
          why: 'Esquisito means odd or strange, not exquisite. It is one of the falsos amigos. Marking it wrong, and writing it down, is how you stop falling for it.',
        },
      },
      { say: 'Close is a real score. A word that is nearly right, like plaza for praça, shows your tools work. You only refine the meaning.' },
      { say: 'Wrong guesses are the most useful ones. Each wrong one teaches you something that a correct guess never would. Keep them in a short list.' },
      {
        check: {
          ask: 'Your idea line for the book fair says “a fair, Saturday, free, and the best event of the year”. What is wrong?',
          replies: ['Nothing is wrong', 'The best event of the year is invented: the text does not say it', 'It is missing the word “fair”', 'It should be longer'],
          right: 1,
          why: 'The audit asks if anything is invented or an opinion. The text never says best event, so that part goes. The facts, fair, Saturday and free, are true.',
        },
      },
      {
        say: 'Step two: audit your summaries. For every idea line, ask three questions. Is it true to the text? Does it have the facts? Did I invent anything?',
        board: {
          title: 'Audit an idea line',
          lines: [
            'True: does the text say it?',
            'Complete: who, what, when, where, how much?',
            'Clean: nothing invented, no opinion added',
            'If any answer is no: rewrite it',
          ],
        },
      },
      { speak: { text: 'Eu confiro no dicionário.', say: 'EH-oo kohn-FEE-roo noo jee-see-oh-NAH-ree-oo (nasal)', means: 'I check it in the dictionary.' } },
      { speak: { text: 'Este resumo está incompleto.', say: 'EHS-chee heh-ZOO-moo ehs-TAH een-kohm-PLEH-too (nasal)', means: 'This summary is incomplete.' } },
      {
        solve: {
          title: 'Your guessing score',
          prompt: 'You guessed 12 words in your entries. After checking with the dictionary, 9 were right. What percent of your guesses were right?',
          answer: 75,
          unit: '%',
          accept: ['75%', '75 por cento'],
          hints: [
            'Divide the right guesses by all the guesses: 9 ÷ 12.',
            '9 ÷ 12 = 0,75.',
            'As a percent that is 75.',
          ],
          solution: '9 ÷ 12 = 0,75, which is 75%. A good score at this stage. The point is that you can watch the number rise from one journal to the next.',
          after: 'Certo. A score you can measure shows you whether you are improving.',
        },
      },
      {
        lab: {
          title: 'Dona Zuleide checks three guesses',
          at: 1,
          intro: 'Come to the newsstand. Dona Zuleide has a dictionary and three guesses from another student’s journal. Mark them with her.',
          steps: [
            { do: 'Read the guesses', see: 'Three guesses written in the journal: atualmente = actually; colégio = college; biblioteca = bookstore. Dona Zuleide opens the dictionary and marks colégio herself: wrong, it is a school.' },
            {
              do: 'Score “atualmente”',
              ask: 'The dictionary says atualmente means “neste momento”, currently. The guess was “actually”. Score?',
              replies: ['Right', 'Wrong, a falso amigo: it means currently', 'Close'],
              right: 1,
              why: 'Atualmente is currently, in this moment. Actually would be na verdade. It is a falso amigo from the list.',
            },
            {
              do: 'Score “biblioteca”',
              ask: 'The guess was “bookstore”. A library lends books and a bookstore sells them. What is biblioteca?',
              replies: ['A bookstore', 'A library, and the guess was wrong', 'A school'],
              right: 1,
              why: 'Biblioteca is a library. A bookstore is a livraria. Both have books, which is why the mistake is easy to make.',
            },
            { do: 'Hear the lesson', see: 'Dona Zuleide: “Errar faz parte. O que importa é anotar o erro e não repetir.” (Making mistakes is part of it. What matters is noting the mistake and not repeating it.)' },
          ],
          record: 'Write one word you guessed wrong in your own journal and the true meaning.',
          after: 'Muito bem. Checking is not a punishment. It is the quickest way to stop making the same mistake.',
        },
      },
      { say: 'Step three: ask a real person. A teacher, a friend or a language partner who reads Portuguese can read one entry and tell you if it is right.' },
      { say: 'A reader’s correction is a gift. Write it in your entry in a different color, so you can see how your first try changed.' },
      { say: 'Share only what is safe: your own entries about public texts, never private details. Ask a specific question, like “Is my idea line accurate?”.' },
      { speak: { text: 'Pode ler o meu resumo, por favor?', say: 'POH-jee lehr oo MEH-oo heh-ZOO-moo por fah-VOR', means: 'Could you read my summary, please?' } },
      { translate: { ask: 'Write in Portuguese: I was wrong, it is a false friend.', accept: ['Eu errei, é um falso amigo.', 'eu errei é um falso amigo', 'errei, é um falso amigo', 'eu errei, era um falso amigo', 'errei, era um falso amigo', 'eu errei, isso é um falso amigo', 'errei, é falso amigo', 'estava errado, é um falso amigo'], hint: 'Eu …, é um falso amigo.' } },
      { translate: { ask: 'Write in Portuguese: Could you read my summary?', accept: ['Pode ler o meu resumo?', 'pode ler o meu resumo', 'pode ler meu resumo?', 'você pode ler o meu resumo?', 'você pode ler meu resumo', 'poderia ler o meu resumo?', 'poderia ler meu resumo', 'pode ler o meu resumo, por favor?'], hint: 'Pode … o meu resumo?' } },
      {
        listen: {
          text: 'Quase certo, mas falta um detalhe.',
          ask: 'What does the reader say about your summary?',
          replies: ['It is almost right, but a detail is missing', 'It is completely wrong', 'It is perfect'],
          right: 0,
          why: 'Quase certo is almost right, and falta um detalhe means a detail is missing. A useful reply points to exactly what to add.',
        },
      },
      {
        say: 'Last, improve. Pick your two weakest entries. Fix the guess, fill the missing fact or cut the invented one, and rewrite the idea line.',
        board: {
          title: 'Rewrite the weakest two',
          lines: [
            '1. Choose the two weakest entries',
            '2. Fix each wrong guess with its true meaning',
            '3. Add the missing fact, cut what is invented',
            '4. Re-read aloud: does it sound right?',
          ],
        },
      },
      {
        code: {
          title: 'Report on your checking',
          kind: 'write',
          prompt: 'In Portuguese, write three to five sentences about what checking showed you: one word you got right, one you got wrong and what you will do next. Use the words palavra and vou.',
          starter: 'Hoje li.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Uses palavra or palavras', uses: 'palavras?', flags: 'i' },
            { name: 'Says one was right (acertei, certo)', uses: '(acertei|certa|certo)', flags: 'i' },
            { name: 'Says one was wrong (errei, errada, errado)', uses: '(errei|errad[ao])', flags: 'i' },
            { name: 'Says what you will do (vou)', uses: '\\bvou\\b', flags: 'i' },
          ],
          hints: [
            'Start with a right word: Eu acertei a palavra “trocar”.',
            'Add a wrong one: Eu errei a palavra “esquisito”, que é um falso amigo.',
            'End with the next step: Vou escrever os falsos amigos numa lista.',
          ],
          solution: 'Eu acertei a palavra “trocar” pela família da palavra. Eu errei a palavra “esquisito”, porque é um falso amigo. Agora sei que esquisito quer dizer estranho. Vou escrever os falsos amigos numa lista e revisar todos os dias.',
          review: 'The professor looks for an honest report: a word that was right, one that was wrong and what it taught, and a concrete next step with vou, in simple correct Portuguese.',
          after: 'Perfeito. Honest checking written in Portuguese is the best proof that you are improving.',
        },
      },
      { pause: 'Perguntas? Ask me about checking, the dictionary, falsos amigos or the rewrites. Hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your guessing score so far (right, close, wrong) and the one mistake you most want not to repeat.',
          example: '9 right, 2 close, 1 wrong. I do not want to mix up biblioteca and livraria again.',
        },
      },
      { say: 'Bom trabalho. Next lesson you finish the journal and learn how to show it, on a résumé, in a portfolio and in an interview.' },
    ],
    recap: [
      'Re-read your entries a day or two later. Check each guess against a dictionary and mark it right, close or wrong. Wrong ones teach the most.',
      'Audit every idea line: true to the text, complete with the facts, and nothing invented. A reader can check one entry for you, using only public texts.',
      'Score yourself: right guesses divided by all guesses, as a percent. 9 of 12 is 75%.',
      'Rewrite your two weakest entries, then read them aloud.',
    ],
    words: [
      { term: 'acertar', means: 'to get right', say: 'ah-sehr-TAR' },
      { term: 'errar', means: 'to get wrong, to make a mistake', say: 'eh-HAR' },
      { term: 'quase', means: 'almost', say: 'KWAH-zee' },
      { term: 'certo', means: 'right, correct', say: 'SEHR-too' },
      { term: 'falso amigo', means: 'false friend', say: 'FAHW-soo ah-MEE-goo (nasal)' },
      { term: 'conferir', means: 'to check, to verify', say: 'kohn-feh-REER (nasal)' },
      { term: 'dicionário', means: 'dictionary', say: 'jee-see-oh-NAH-ree-oo' },
      { term: 'incompleto', means: 'incomplete', say: 'een-kohm-PLEH-too (nasal)' },
      { term: 'detalhe', means: 'detail', say: 'deh-TAH-lyee' },
      { term: 'livraria', means: 'bookstore', say: 'lee-vrah-REE-ah' },
    ],
    homework: {
      deed: 'Check your journal against a dictionary and rewrite the two weakest entries',
      how: '1. Leave your entries for a day, then re-read them. 2. Look up every word you guessed in a Brazilian Portuguese dictionary and mark it right, close or wrong. 3. Work out your score: right guesses divided by all guesses. 4. Audit each idea line: true, complete, nothing invented. 5. Rewrite your two weakest entries. 6. Finish any entries still missing, so you have ten. Keep the page.',
      link: 'https://www.dicio.com.br',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'port301-16',
    title: 'Project: finish it, show it and name it',
    minutes: 14,
    goals: [
      'Finish the journal with a one-page summary of what you read and learned',
      'Say what the project shows in an interview, and write it on a résumé honestly',
      'Choose your next steps for reading Portuguese',
    ],
    steps: [
      {
        say: 'Boa tarde. Last lesson of the class. You finish the diário and you learn to show it. A project nobody sees does not help you.',
        board: {
          title: 'PORT 301 · Lesson 16: Finish and show it',
          lines: [
            'A one-page summary of the journal',
            'Say it in an interview',
            'Name it honestly on a résumé',
            'Choose what to read and learn next',
          ],
        },
      },
      { say: 'First, finish. Make sure all ten entries are there, in the same shape, and checked. Then tidy the pages so a stranger can read them.' },
      {
        say: 'Next comes the one-page summary. It shows the journal at a glance, so nobody has to read ten entries to understand what you did.',
        board: {
          title: 'The one-page summary',
          lines: [
            'The ten texts, by kind, in a short table',
            'Your three best entries, with the idea lines',
            'Your guessing score: from the first to the last',
            'Three things you learned',
          ],
        },
      },
      { say: 'Add a short line to each of your three best entries, saying why you chose it. A reader likes to know what you were proud of.' },
      { say: 'Numbers help. If your score went from 60% to 80%, say so. A fact like that is stronger than the sentence “I improved my Portuguese”.' },
      { phrase: { text: 'Eu li dez textos reais em português.', say: 'EH-oo lee dehz TEHS-tohs heh-AH-eess ayn por-too-GEHS (nasal)', means: 'I read ten real texts in Portuguese.' } },
      { phrase: { text: 'Mantive um diário de leitura.', say: 'mahn-CHEE-vee oom jee-AH-ree-oo jee lay-TOO-rah (nasal)', means: 'I kept a reading journal.' } },
      { phrase: { text: 'Meu nível é intermediário.', say: 'MEH-oo NEE-vehw eh een-tehr-meh-jee-AH-ree-oo (nasal)', means: 'My level is intermediate.' } },
      { phrase: { text: 'Aprendi a adivinhar palavras.', say: 'ah-prayn-JEE ah ah-jee-vee-NYAR pah-LAH-vrahs (nasal)', means: 'I learned to guess words.' } },
      {
        check: {
          ask: 'Which line about the project is strongest in an interview?',
          replies: ['I am fluent in Portuguese', 'I read ten real texts and my guess score went from 60% to 80%', 'I like Portuguese', 'I did a class once'],
          right: 1,
          why: 'It is specific, it can be checked and it shows growth. “Fluent” is a claim you cannot prove, and the others say nothing concrete.',
        },
      },
      {
        say: 'Now the interview. Use a short story: what you did, how you checked it, and what you can do now. Say it in two languages if the job needs both.',
        board: {
          title: 'The interview answer',
          lines: [
            'What I did: a journal of ten real Portuguese texts',
            'How I checked: dictionary, a reader, a score',
            'What changed: 60% to 80% on my guesses',
            'What I can do now: read signs, news, ads, a crônica',
          ],
        },
      },
      { speak: { text: 'Eu consigo ler notícias e anúncios.', say: 'EH-oo kohn-SEE-goo lehr noh-CHEE-see-ahs ee ah-NOON-see-oos (nasal)', means: 'I can read news and ads.' } },
      {
        say: 'And the résumé. Name your level honestly, and name the proof. Employers trust a modest level with proof more than a big word with none.',
        board: {
          title: 'On a résumé',
          lines: [
            'Portuguese (Brazil): reading, intermediate (self-assessed)',
            'Kept a journal of 10 real texts: news, ads, crônicas',
            'Levels run A1, A2, B1, B2, C1, C2 (A1 = beginner)',
            'Only claim a level you could show',
          ],
        },
      },
      { say: 'The CEFR, a European scale, runs from A1, beginner, to C2, near-native. Be modest, and let your portfolio prove more than your word.' },
      {
        lab: {
          title: 'A mock interview with Caetano',
          at: 2,
          intro: 'Come to the boteco table. Caetano plays an interviewer who knows you kept a reading journal. Answer him.',
          steps: [
            { do: 'Hear the question', see: 'Caetano, formal for the game: “Conte-me sobre esse diário de leitura. O que você fez e o que mudou?” (Tell me about this reading journal. What did you do and what changed?)' },
            {
              do: 'Pick the best answer',
              ask: 'Which answer is best?',
              replies: ['Eu li dez textos reais, conferi com o dicionário e minha taxa de acerto subiu', 'Eu estudei muito', 'Foi legal'],
              right: 0,
              why: 'It says what you did, how you checked and the result, in one breath. The others are true but give the interviewer nothing to remember.',
            },
            {
              do: 'Be honest about a limit',
              ask: 'He asks: “Você lê português fluentemente?” What is an honest, strong reply?',
              replies: ['Sim, perfeitamente', 'Leio em nível intermediário e continuo praticando', 'Não sei nada'],
              right: 1,
              why: 'It names a real level without exaggeration and shows you are still learning. Overclaiming can be found out in the interview itself.',
            },
            { do: 'Close the interview', see: 'Caetano smiles: “Obrigado pela conversa. Entramos em contato.” (Thank you for talking with us. We will be in touch.) You answer: “Eu que agradeço.” (The thanks are mine.)' },
          ],
          record: 'Write, in your own words, your one-minute answer about the journal, in English or Portuguese.',
          after: 'Muito bem. You said what you did, how you checked it and what it shows. That is all an interviewer asks.',
        },
      },
      { say: 'Show it to someone real: a teacher, a friend, a language partner. Say one sentence in Portuguese about it, and ask what they think.' },
      { say: 'Next steps. The next class, PORT 302, is conversation and culture. For the real world, keep reading every week: a news page, a crônica, a menu.' },
      { say: 'If you ever want a certificate, Brazil’s official exam for foreigners is the Celpe-Bras. It tests reading, writing, listening and speaking together.' },
      {
        check: {
          ask: 'On your résumé you want to describe your reading in Portuguese. Which wording is safest?',
          replies: ['Native', 'Reading: intermediate (self-assessed)', 'Perfect', 'Advanced, no proof'],
          right: 1,
          why: 'It gives a level that is honest, says how it was judged and invites a question that your journal can answer. The others cannot be shown.',
        },
      },
      { translate: { ask: 'Write in Portuguese: I read ten real texts.', accept: ['Eu li dez textos reais.', 'eu li dez textos reais', 'li dez textos reais', 'eu li dez textos de verdade', 'eu li 10 textos reais', 'li 10 textos reais', 'eu li dez textos reais em português', 'li dez textos reais em português'], hint: 'Eu … dez textos reais.' } },
      { translate: { ask: 'Write in Portuguese: I can read news and ads.', accept: ['Eu consigo ler notícias e anúncios.', 'eu consigo ler noticias e anuncios', 'consigo ler notícias e anúncios', 'eu sei ler notícias e anúncios', 'sei ler notícias e anúncios', 'eu posso ler notícias e anúncios', 'eu leio notícias e anúncios', 'leio notícias e anúncios'], hint: 'Eu consigo … notícias e anúncios.' } },
      {
        listen: {
          text: 'Meu português melhorou muito neste ano.',
          ask: 'What does the speaker say?',
          replies: ['My Portuguese improved a lot this year', 'My Portuguese is worse this year', 'I will learn Portuguese next year'],
          right: 0,
          why: 'Melhorou is improved, muito is a lot, and neste ano is this year.',
        },
      },
      { speak: { text: 'Fiz um diário com dez textos.', say: 'feez oom jee-AH-ree-oo kohm dehz TEHS-tohs (nasal)', means: 'I made a journal with ten texts.' } },
      { speak: { text: 'Quero continuar lendo todo dia.', say: 'KEH-roo kohn-chee-NWAR LAYN-doo TOH-doo JEE-ah (nasal)', means: 'I want to keep reading every day.' } },
      {
        code: {
          title: 'Present yourself as a reader',
          kind: 'write',
          prompt: 'In Portuguese, write four to seven sentences presenting yourself as a reader of Portuguese. Say you read dez textos reais, name two kinds, say what you can do now and what you want to read next.',
          starter: 'Eu estudo português.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Says li or leio', uses: '\\b(li|leio|ler|lendo)\\b', flags: 'i' },
            { name: 'Says dez textos or the journal', uses: '(dez textos|di[aá]rio)', flags: 'i' },
            { name: 'Names a kind of text', uses: '(not[íi]cias?|an[úu]ncios?|cr[ôo]nicas?|mensagens|cardápio|placas)', flags: 'i' },
            { name: 'Says what you can do (consigo, sei, posso)', uses: '(consigo|sei |posso)', flags: 'i' },
            { name: 'Says what you want next (quero, vou)', uses: '(quero|\\bvou\\b)', flags: 'i' },
          ],
          hints: [
            'Start with the project: Eu li dez textos reais em português.',
            'Name two kinds and say what you can do: Eu consigo ler notícias e crônicas.',
            'End with what you want next: Quero ler mais crônicas e conversar com brasileiros.',
          ],
          solution: 'Eu li dez textos reais em português e fiz um diário de leitura. Li notícias, anúncios e crônicas. Agora eu consigo ler uma notícia curta sem dicionário. Também sei adivinhar palavras novas. Quero continuar lendo uma crônica por semana.',
          review: 'The professor looks for an honest, specific self-presentation: the journal, two kinds of text, a real ability and a next step, in simple correct Portuguese with no exaggeration.',
          after: 'Perfeito. That paragraph could open a real conversation in Portuguese, and it is all true.',
        },
      },
      { pause: 'Perguntas? Ask me about the one-page summary, the interview, the résumé line or what to read next. Hold V to talk, or type it.' },
      {
        explain: {
          ask: 'In your own words, what does your reading journal prove, and how would you describe your Portuguese honestly on a résumé?',
          look: ['ten', 'texts', 'journal', 'checked', 'reading', 'self-assessed'],
          model: 'It proves I can read real Portuguese: ten texts in four kinds, with the words I guessed and checked and a score that rose. On a résumé I would write Portuguese, reading, intermediate, self-assessed, and name the journal as proof.',
        },
      },
      { say: 'Parabéns. You came in reading signs and you leave reading a crônica, and you made something real. Keep the journal, and keep reading.' },
    ],
    recap: [
      'Finish the journal: ten checked entries, then a one-page summary with the ten texts, your three best entries, your score and three things learned.',
      'In an interview say what you did, how you checked it and what changed, with a number if you have one.',
      'On a résumé name your level honestly: Portuguese (Brazil), reading, intermediate, self-assessed. The levels run A1 to C2. Name the journal as proof.',
      'Keep reading every week. PORT 302 is next, and the Celpe-Bras is Brazil’s official exam for foreigners.',
    ],
    words: [
      { term: 'resumo', means: 'summary', say: 'heh-ZOO-moo' },
      { term: 'entrevista', means: 'interview', say: 'ayn-treh-VEES-tah (nasal)' },
      { term: 'currículo', means: 'résumé', say: 'koo-HEE-koo-loo' },
      { term: 'nível', means: 'level', say: 'NEE-vehw' },
      { term: 'conseguir', means: 'to manage to, to be able to', say: 'kohn-seh-GEER (nasal)' },
      { term: 'melhorar', means: 'to improve', say: 'meh-lyoh-RAR' },
      { term: 'adivinhar', means: 'to guess', say: 'ah-jee-vee-NYAR' },
      { term: 'manter', means: 'to keep, to maintain', say: 'mahn-TEHR (nasal)' },
      { term: 'continuar', means: 'to continue', say: 'kohn-chee-noo-AR (nasal)' },
      { term: 'parabéns', means: 'congratulations', say: 'pah-rah-BAYNSS (nasal)' },
    ],
    homework: {
      deed: 'Finish the journal, write its one-page summary and one résumé line',
      how: '1. Make sure all ten entries are done and checked. 2. Write the one-page summary: a table of the ten texts by kind, your three best entries, your guess score from first to last, three things you learned. 3. Write one honest résumé line about your Portuguese and the journal. 4. Say your one-minute interview answer aloud twice, and record it on your phone if you like. 5. Choose the next three texts you will read this month. Keep the pages.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A sign on a staircase says “Cuidado: piso molhado”. What should you do?',
    replies: ['Walk fast to get past', 'Take care, the floor is wet', 'Wait, the stairs are closed', 'Clean the floor'],
    right: 1,
    why: 'Cuidado is caution and piso molhado is wet floor. The sign warns you; it does not close anything or ask you to clean.',
  },
  {
    ask: 'A menu line reads “Prato do dia: frango grelhado, R$ 26,00. Acompanha arroz e feijão.” What does acompanha mean here?',
    replies: ['It is served with a companion', 'It is for two people', 'It costs extra', 'It comes with rice and beans'],
    right: 3,
    why: 'Acompanha means it comes with, so rice and beans are part of the price. It has nothing to do with a companion.',
  },
  {
    ask: 'A newspaper headline says “Governo anuncia novas escolas”. When did the announcement happen?',
    replies: ['It will happen in the future', 'It is happening every day', 'It just happened; the present tense is the headline style', 'It never happened'],
    right: 2,
    why: 'Headlines use the present tense for news that just happened. The future usually uses vai plus an infinitive or a future form.',
  },
  {
    ask: 'An article says the school is “gratuita”. What does that tell you?',
    replies: ['It is very large', 'It is for girls only', 'It is gratuitously bad', 'It is free of charge'],
    right: 3,
    why: 'Gratuito means free of charge. It looks like English gratuitous, but when a school is gratuita, it simply costs nothing.',
  },
  {
    ask: 'You read “Atualmente, ele mora em Recife.” What does atualmente mean?',
    replies: ['Currently', 'Actually', 'Eventually', 'Previously'],
    right: 0,
    why: 'Atualmente means at present, a falso amigo for actually. Actually is na verdade, and eventually is finalmente or no fim.',
  },
  {
    ask: 'A friend texts “Pq vc n me ligou?” Reading the code, what is the question?',
    replies: ['Why did you not call me?', 'Because you did not call me', 'Where did you call me?', 'When did you call me?'],
    right: 0,
    why: 'Pq is por que, here a question word, vc is você and n is não. Because a message starts with a question word, pq means why.',
  },
  {
    ask: 'An ad says “Leve 3, pague 2” on shirts at R$ 30 each. What do you pay for three shirts?',
    replies: ['R$ 90', 'R$ 30', 'R$ 60', 'R$ 45'],
    right: 2,
    why: 'Leve 3 pague 2 means you take three and pay for two. Two times thirty is R$ 60.',
  },
  {
    ask: 'Which closing suits a formal email to someone you have not met?',
    replies: ['Bjs!', 'Atenciosamente,', 'Valeu, flw', 'Kkk, até mais'],
    right: 1,
    why: 'Atenciosamente (or Att.) is the standard formal closing. The others are for friends.',
  },
  {
    ask: 'In a crônica you meet “sonolento”, and you know that “sono” means sleep. What is the best guess?',
    replies: ['Sleepy', 'Strong', 'Slow', 'Lonely'],
    right: 0,
    why: 'Using the word family: sonolento comes from sono, and an ending like -lento often means full of it. So sleepy.',
  },
  {
    ask: 'What is the most useful first step when reading a crônica with words you do not know?',
    replies: ['Stop at every unknown word and look it up', 'Translate it word for word into English', 'Read only the title', 'Read it all once for the gist and guess as you go'],
    right: 3,
    why: 'Read for the gist first, using cognates, word family, grammar and scene. Looking up every word kills the flow, and the story is lost.',
  },
  {
    ask: 'A notice says “Obras na rua dia 03/12, das 8h às 17h.” When is the work?',
    replies: ['March 12, from 8 AM to 5 PM', 'March 12, from 8 to 17 minutes', 'December 3, from 8 AM to 5 PM', 'December 3, at eight o’clock only'],
    right: 2,
    why: 'Dates run day first, so 03/12 is December 3. And 17h on the 24-hour clock is 5 PM, so the work runs from eight to five.',
  },
  {
    ask: 'A bill shows R$ 150,00 of food and a service charge of 10%. What do you pay in all?',
    replies: ['R$ 165,00', 'R$ 160,00', 'R$ 151,00', 'R$ 175,00'],
    right: 0,
    why: 'Ten percent of 150 is 15, and 150 + 15 is R$ 165,00. Add the extras to the subtotal, not before it.',
  },
  {
    ask: 'An ad says “Em até 12x de R$ 90 sem juros.” What is the total?',
    replies: ['R$ 102', 'R$ 540', 'R$ 900', 'R$ 1.080'],
    right: 3,
    why: 'Twelve installments of R$ 90 make R$ 1.080. Sem juros means no extra interest, so that is the whole price.',
  },
  {
    ask: 'A review says “O filme foi esquisito.” What does it mean?',
    replies: ['The film was exquisite', 'The film was odd', 'The film was long', 'The film was exciting'],
    right: 1,
    why: 'Esquisito is a falso amigo. It means odd or strange, not exquisite.',
  },
  {
    ask: 'You are writing your résumé. Which line about your Portuguese is honest and has proof?',
    replies: ['Fluent, because I read a crônica once', 'Native level, reading and writing', 'Reading: intermediate, self-assessed; a journal of ten real texts', 'Knows a few words'],
    right: 2,
    why: 'It names a modest level, says how it was judged and points to proof. Overclaiming a level can be found out in the interview.',
  },
  {
    ask: 'A job ad says “Requisitos: ensino médio completo; Excel básico.” What is required?',
    replies: ['Finished high school and basic Excel', 'A university degree', 'Two years in an office', 'Fluent English'],
    right: 0,
    why: 'Ensino médio completo is finished high school, and Excel básico is basic Excel. Both are under Requisitos, so both are must-haves.',
  },
  {
    ask: 'A rental ad lists aluguel R$ 1.500, condomínio R$ 400 and IPTU R$ 100, all paid by the tenant. What is the monthly cost?',
    replies: ['R$ 1.500', 'R$ 1.900', 'R$ 2.100', 'R$ 2.000'],
    right: 3,
    why: 'Add all three: 1.500 + 400 + 100 = R$ 2.000. The rent alone is only part of the cost.',
  },
  {
    ask: 'A form asks for your CEP. What is it?',
    replies: ['Your tax number', 'Your postal code', 'Your area code', 'Your date of birth'],
    right: 1,
    why: 'The CEP is the eight-digit postal code. The tax number is the CPF, and the area code is the DDD.',
  },
  {
    ask: 'A headline says unemployment fell from 8% to 6%. By how many percentage points did it fall?',
    replies: ['25', '8', '2', '6'],
    right: 2,
    why: 'The gap between 8% and 6% is 2 percentage points, pontos percentuais. A fall of 25% would be the share of the old rate, which is a different number.',
  },
  {
    ask: 'What should every entry in your reading journal hold?',
    replies: ['The source, the type, the main idea in one sentence, three new words and a question', 'A word-for-word translation of the whole text', 'Only a list of every unknown word', 'A rating from one to five stars'],
    right: 0,
    why: 'The same short shape each time makes the journal easy to fill and easy to read. A full translation would take far too long and would hide your own reading.',
  },
];
