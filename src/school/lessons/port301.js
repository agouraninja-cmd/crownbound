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
];
