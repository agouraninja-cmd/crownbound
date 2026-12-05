// ITAL 103 — Getting Things Done. Professor Ginevra Tagliaferri, the Piazza Room,
// the Italian House (Manytongues, the Language Campus). The room speaks it-IT.
// The third Italian class: Italian for errands. Shopping at the market (prices,
// quantities, numbers past a hundred, paying), asking the way and following
// directions (dov’è, places, a destra, the articulated prepositions al / alla,
// the Lei commands you hear from strangers), making plans with the plain present
// and inviting people (dates, months, uscire, ti va di…?), and volere, potere
// and dovere with an infinitive. The stations: the demonstration table (0), the
// espresso bar with Beppe the barista (1), the market stall with Signora Ornella (2).
//
// Pronunciation lines ("say") follow ITAL 101 and 102: the stressed syllable in
// capitals; ah eh ee oh oo; ch as in "chin", j as in "jam", ky, ny, ly; a doubled
// consonant is held, so it is written doubled. Italian s between two vowels is
// written z (casa = KAH-zah). The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ital103-1',
    title: 'Al mercato: quanto costa? and big numbers',
    minutes: 13,
    goals: [
      'Ask a price with quanto costa and quanto costano, and understand the answer',
      'Order by the kilo, the etto and the liter, with di after the amount',
      'Say and read numbers past one hundred, and pay',
    ],
    steps: [
      {
        say: 'Buongiorno! Today you do the errand every Italian does: you shop at the market. You need prices, amounts, and numbers past a hundred.',
        board: {
          title: 'ITAL 103 · Lesson 1: Al mercato',
          lines: [
            'Ask a price: quanto costa? quanto costano?',
            'Ask for an amount: un chilo di…, due etti di…',
            'Numbers from 100 up: cento, mille',
            'Pay: pago in contanti, con la carta',
          ],
        },
      },
      {
        say: 'First the question you will ask all day. For one thing: Quanto costa? For several things: Quanto costano? Costa means it costs; costano, they cost.',
        board: {
          title: 'Quanto costa?',
          lines: [
            'Quanto costa il basilico?     (one thing)',
            'Quanto costano i pomodori?    (several)',
            'Costa tre euro.',
            'Costano due euro al chilo.    (al chilo = per kilo)',
          ],
        },
      },
      { phrase: { text: 'Quanto costa il basilico?', say: 'KWAHN-toh KOH-stah eel bah-ZEE-lee-koh', means: 'How much is the basil?' } },
      { phrase: { text: 'Quanto costano i pomodori?', say: 'KWAHN-toh KOH-stah-noh ee poh-moh-DOH-ree', means: 'How much are the tomatoes?' } },
      { speak: { text: 'Quanto costano i pomodori?', say: 'KWAHN-toh KOH-stah-noh ee poh-moh-DOH-ree', means: 'How much are the tomatoes?' } },
      { say: 'Most Italian towns have an outdoor market one or two mornings a week. Go early: the best produce goes first, and by lunchtime the stalls fold up.' },
      {
        say: 'Money. Euro never changes in the plural: un euro, due euro. For cents you just say e and the number: due euro e cinquanta.',
        board: {
          title: 'Euros, the Italian way',
          lines: [
            '1,00 €   un euro',
            '2,50 €   due euro e cinquanta',
            '0,80 €   ottanta centesimi',
            'A COMMA is the decimal point: 2,50 €',
            'A period marks thousands: 1.200 €',
          ],
        },
      },
      { phrase: { text: 'Costa due euro e cinquanta.', say: 'KOH-stah DOO-eh EH-oo-roh eh cheen-KWAHN-tah', means: 'It costs two euros fifty.' } },
      {
        check: {
          ask: 'A sign at the stall says 3,50 €. How do you say it?',
          replies: ['tre euro e cinquanta', 'trentacinque euro', 'tre e cinquanta centesimi'],
          right: 0,
          why: 'The comma is the decimal point, so 3,50 is three euros and fifty cents: tre euro e cinquanta. Trentacinque would be 35.',
        },
      },
      {
        say: 'Food is sold by weight. A chilo is a kilo, about 2.2 pounds. An etto is 100 grams, the way Italians buy ham and cheese.',
        board: {
          title: 'Buying by amount',
          lines: [
            'un chilo = 1 kg · mezzo chilo = 500 g · un etto = 100 g',
            'due etti = 200 g · un etto e mezzo = 150 g',
            'After an amount, DI and no article:',
            'un chilo di pomodori · un litro di latte',
            'una bottiglia d’acqua · un po’ di basilico (a little)',
          ],
        },
      },
      { say: 'You can also point. Questo is this one, quello is that one: Vorrei questo, per favore. And un po’ meno means a little less, if the scoop is too big.' },
      { say: 'So you never say un chilo dei pomodori. It is un chilo di pomodori. The amount, then di, then the thing.' },
      { phrase: { text: 'Vorrei un chilo di pomodori, per favore.', say: 'vohr-REH-ee oon KEE-loh dee poh-moh-DOH-ree pehr fah-VOH-reh', means: 'I would like a kilo of tomatoes, please.' } },
      { speak: { text: 'Vorrei due etti di prosciutto.', say: 'vohr-REH-ee DOO-eh EHT-tee dee proh-SHOOT-toh', means: 'I would like 200 grams of prosciutto.' } },
      {
        say: 'Now big numbers. You know zero to a hundred. Cento is 100, and each hundred is one word: duecento, trecento. Mille is 1,000.',
        board: {
          title: 'Numbers from 100',
          lines: [
            '100 cento · 200 duecento · 300 trecento · 600 seicento',
            '1.000 mille · 2.000 duemila · 3.000 tremila',
            'Numbers join up, with no “and”:',
            '150 centocinquanta · 421 quattrocentoventuno',
            '1.250 milleduecentocinquanta · 23 ventitré',
          ],
        },
      },
      { say: 'Small numbers inside a big one keep their rules: 21 is ventuno, 28 ventotto. So 128 is centoventotto. Read from left to right and add.' },
      { say: 'Mille changes in the plural: one mille, but two thousand is duemila. And tre takes an accent when it ends a number: ventitré, trentatré.' },
      { phrase: { text: 'Il telefono costa trecento euro.', say: 'eel teh-LEH-foh-noh KOH-stah treh-CHEHN-toh EH-oo-roh', means: 'The phone costs three hundred euros.' } },
      {
        check: {
          ask: 'Which number is “seicentocinquanta”?',
          replies: ['560', '650', '6.050'],
          right: 1,
          why: 'Sei plus cento is 600 (seicento), and cinquanta is 50. Seicentocinquanta is 650. Read it in parts and add.',
        },
      },
      {
        solve: {
          title: 'The total at the stall',
          prompt: 'Tomatoes cost 3 euros a kilo and lemons cost 2 euros a kilo. You buy 2 kilos of tomatoes and half a kilo of lemons. How many euros do you pay?',
          answer: 7,
          unit: 'euros',
          hints: [
            'Do the tomatoes first: 2 kilos at 3 euros a kilo.',
            'Half a kilo of lemons is half of 2 euros.',
            'Tomatoes 2 × 3 = 6. Lemons: 1. Add them.',
          ],
          solution: 'Tomatoes: 2 kg × 3 € = 6 €. Lemons: half a kilo costs half of 2 €, which is 1 €. Total: 6 + 1 = 7 euros, sette euro.',
          after: 'Sette euro. That is the arithmetic of every market stall in Italy.',
        },
      },
      {
        say: 'At the stall the seller says: Che cosa le do? What can I give you? You answer with vorrei. Then she asks: Altro? Anything else?',
        board: {
          title: 'At the stall',
          lines: [
            '— Che cosa le do?   — Vorrei un chilo di arance.',
            '— Altro?   — Basta così, grazie. (That’s all.)',
            '— Quant’è?   — Sono sei euro.',
            '— Pago in contanti / Pago con la carta.',
            '— Ecco il resto e lo scontrino. (change, receipt)',
          ],
        },
      },
      { say: 'Shops in Italy must give you a receipt, lo scontrino. Take it. And the fruit is not for touching: you ask, and the seller picks it for you.' },
      { phrase: { text: 'Basta così, grazie. Quant’è?', say: 'BAH-stah koh-ZEE, GRAHT-tsyeh. kwahn-TEH', means: 'That’s all, thank you. How much is it?' } },
      { speak: { text: 'Pago con la carta.', say: 'PAH-goh kohn lah KAHR-tah', means: 'I’ll pay by card.' } },
      {
        lab: {
          title: 'At the market stall',
          at: 2,
          intro: 'Come to the market stall. Signora Ornella has her tomatoes, lemons and basil out. Buy something and pay for it.',
          steps: [
            { do: 'Ask the price of the lemons', see: 'You say: “Quanto costano i limoni?” Ornella answers: “Due euro al chilo.” Two euros a kilo.' },
            {
              do: 'Work out half a kilo',
              ask: 'You want mezzo chilo of lemons. What do you pay?',
              replies: ['Un euro', 'Due euro', 'Quattro euro'],
              right: 0,
              why: 'Half a kilo costs half of the kilo price. Half of two euros is one euro: un euro.',
            },
            { do: 'Order the tomatoes', see: 'You say: “Vorrei un chilo di pomodori.” She weighs them: “Tre euro e cinquanta. Altro?”' },
            {
              do: 'Answer “Altro?”',
              ask: 'You have everything you need. What do you say?',
              replies: ['Basta così, grazie.', 'Quanto costa?', 'Ecco il resto.'],
              right: 0,
              why: 'Altro? means anything else? When you are done, say Basta così, grazie: that’s enough, thanks.',
            },
            { do: 'Pay', see: 'You say: “Pago in contanti.” Ornella counts out your change, il resto, and hands you the bag with the scontrino: “Ecco! Buona giornata!”' },
          ],
          record: 'Write your own market order in Italian: three things, each with an amount and di.',
          after: 'That is a whole purchase, start to finish. In a real market it takes about thirty seconds.',
        },
      },
      { translate: { ask: 'Write in Italian: How much are the tomatoes?', accept: ['Quanto costano i pomodori?'], hint: 'More than one thing, so costano.' } },
      { translate: { ask: 'Write in Italian: a kilo of lemons', accept: ['un chilo di limoni'], hint: 'After an amount: di, with no article.' } },
      { translate: { ask: 'Write the number in Italian words: 250', accept: ['duecentocinquanta', 'duecento cinquanta'], hint: 'Two hundred is one word: duecento…' } },
      {
        listen: {
          text: 'Sono sette euro e venti.',
          ask: 'How much do you pay?',
          replies: ['7,20 €', '17,20 €', '7,12 €'],
          right: 0,
          why: 'Sette euro e venti is 7 euros and 20 cents: 7,20 €. Seventeen would be diciassette.',
        },
      },
      {
        solve: {
          title: 'A number in one word',
          prompt: 'Write 1.200 in Italian as a single word, with no spaces. (Mille is 1,000; a hundred is cento.)',
          answer: 'milleduecento',
          accept: ['mille duecento'],
          hints: [
            'Say it in parts: one thousand, two hundred.',
            'Mille, then due and cento joined as duecento.',
            'Mille + duecento, written together.',
          ],
          solution: '1.200 is one thousand (mille) plus two hundred (duecento). Italian joins them: milleduecento.',
        },
      },
      {
        explain: {
          ask: 'Explain how to ask for an amount of something at a market, and what comes after the amount.',
          look: ['di', 'chilo', 'article'],
          model: 'You say the amount, then di, then the thing, with no article: un chilo di pomodori, due etti di prosciutto, un litro di latte.',
        },
      },
      { pause: 'Domande? Any questions about prices, amounts or the big numbers? Ask me, hold V to talk or type it.' },
      { say: 'Next time we find our way around town. Before then, price three things in your kitchen in euros, and say each number aloud.' },
    ],
    recap: [
      'Quanto costa? is for one thing, quanto costano? for several. In Italy a comma is the decimal point: 2,50 € is due euro e cinquanta.',
      'Amounts: un chilo, mezzo chilo, un etto (100 g), un litro. After an amount use di, no article: un chilo di pomodori.',
      'Cento is 100, mille 1,000, duemila 2,000. Numbers join up with no “and”: milleduecentocinquanta.',
      'At the stall: Vorrei… Altro? Basta così. Quant’è? Pago in contanti or con la carta. Take your scontrino.',
    ],
    words: [
      { term: 'quanto costa?', means: 'how much is it?', say: 'KWAHN-toh KOH-stah' },
      { term: 'quanto costano?', means: 'how much are they?', say: 'KWAHN-toh KOH-stah-noh' },
      { term: 'un chilo', means: 'a kilo', say: 'oon KEE-loh' },
      { term: 'un etto', means: '100 grams', say: 'oon EHT-toh' },
      { term: 'altro?', means: 'anything else?', say: 'AHL-troh' },
      { term: 'basta così', means: 'that’s all, that’s enough', say: 'BAH-stah koh-ZEE' },
      { term: 'quant’è?', means: 'how much is the total?', say: 'kwahn-TEH' },
      { term: 'il resto', means: 'the change', say: 'eel REH-stoh' },
      { term: 'lo scontrino', means: 'the receipt', say: 'loh skohn-TREE-noh' },
      { term: 'in contanti', means: 'in cash', say: 'een kohn-TAHN-tee' },
      { term: 'la carta', means: 'the card', say: 'lah KAHR-tah' },
      { term: 'duecento', means: 'two hundred', say: 'doo-eh-CHEHN-toh' },
      { term: 'mille', means: 'one thousand', say: 'MEEL-leh' },
      { term: 'duemila', means: 'two thousand', say: 'doo-eh-MEE-lah' },
    ],
    homework: {
      deed: 'Price ten things aloud in Italian, in euros, with amounts',
      how: 'Open the website of an Italian supermarket or look at a recipe in Italian, and pick ten items with prices. Say each aloud as a customer would: Quanto costa…? and the answer (due euro e cinquanta). Then buy imaginary amounts: un chilo di…, due etti di… Check any number you are unsure of in a dictionary that plays audio.',
      link: 'https://forvo.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ital103-2',
    title: 'Dov’è…? Places, prepositions and directions',
    minutes: 14,
    goals: [
      'Ask where a place is with dov’è and c’è, and name the places in a town',
      'Say where things are with a destra, davanti a, accanto a and the rest',
      'Understand directions from a stranger and join a and the article: al, alla',
    ],
    steps: [
      {
        say: 'Buongiorno! You are in a new town and your phone is dead. Today you learn to ask the way and, harder, to understand the answer.',
        board: {
          title: 'ITAL 103 · Lesson 2: Dov’è…?',
          lines: [
            'Ask: dov’è…? c’è…?',
            'The places in a town',
            'Where it is: a destra, davanti a, accanto a',
            'A + the article: al bar, alla banca',
            'Directions you will hear: vada, giri',
          ],
        },
      },
      {
        say: 'The question is Dov’è? It is dove è, squeezed together. For several things it is Dove sono? Start with Scusi, excuse me, to be polite.',
        board: {
          title: 'Dov’è…?',
          lines: [
            'Scusi, dov’è la farmacia?   (one place)',
            'Dove sono i bagni?   (several)',
            'C’è una farmacia qui vicino?   (is there one near here?)',
            'Sì, c’è.  /  Ci sono due banche.  (there are two)',
          ],
        },
      },
      { phrase: { text: 'Scusi, dov’è la farmacia?', say: 'SKOO-zee, doh-VEH lah fahr-mah-CHEE-ah', means: 'Excuse me, where is the pharmacy?' } },
      { phrase: { text: 'C’è una farmacia qui vicino?', say: 'CHEH OO-nah fahr-mah-CHEE-ah kwee vee-CHEE-noh', means: 'Is there a pharmacy near here?' } },
      { speak: { text: 'Scusi, dov’è la stazione?', say: 'SKOO-zee, doh-VEH lah stah-TSYOH-neh', means: 'Excuse me, where is the station?' } },
      {
        say: 'Learn the places with their articles, as always. These are the ones you will look for first when you are a stranger in a town.',
        board: {
          title: 'In città',
          lines: [
            'la banca · la farmacia · la posta (post office)',
            'il supermercato · il bar · il museo · il bagno',
            'la chiesa · la piazza · la stazione',
            'l’ospedale (hospital) · l’albergo (hotel)',
            'la fermata dell’autobus (the bus stop)',
          ],
        },
      },
      {
        check: {
          ask: 'You want to know if there are public restrooms nearby. Which question fits?',
          replies: ['Dov’è la banca?', 'Scusi, c’è un bagno qui vicino?', 'Quanto costa il bagno?'],
          right: 1,
          why: 'C’è means is there, and qui vicino means near here. Scusi, c’è un bagno qui vicino? asks exactly what you need.',
        },
      },
      { say: 'Addresses put the street first: Via Roma 12. Via is a street, viale a tree-lined avenue, corso a main street, vicolo an alley.' },
      {
        say: 'Now where things are. These little words answer dov’è. Most of them end in a or da, and that matters in a moment.',
        board: {
          title: 'Where is it?',
          lines: [
            'a destra (right) · a sinistra (left) · dritto (straight)',
            'davanti a (in front of) · dietro (behind)',
            'accanto a (next to) · di fronte a (opposite)',
            'vicino a (near) · lontano da (far from)',
            'tra la… e la… (between) · qui (here) · lì (there)',
          ],
        },
      },
      { phrase: { text: 'La banca è accanto alla posta.', say: 'lah BAHN-kah EH ahk-KAHN-toh AHL-lah POH-stah', means: 'The bank is next to the post office.' } },
      { say: 'See alla in that sentence? When a goes in front of la, they join: a plus la makes alla. This happens all the time, so learn it now.' },      {
        say: 'A joins with every article. In and da and di do the same: nel, nella, dal, dalla, del, della. It is one pattern for all four words.',
        board: {
          title: 'A + the article',
          lines: [
            'a + il = al        al bar · al museo',
            'a + la = alla      alla banca · alla stazione',
            'a + l’ = all’      all’ospedale',
            'a + lo = allo      allo stadio',
            'a + i / gli / le = ai / agli / alle',
          ],
        },
      },
      { phrase: { text: 'Il museo è dietro la chiesa.', say: 'eel moo-ZEH-oh EH DYEH-troh lah KYEH-zah', means: 'The museum is behind the church.' } },
      { speak: { text: 'La chiesa è davanti al museo.', say: 'lah KYEH-zah EH dah-VAHN-tee ahl moo-ZEH-oh', means: 'The church is in front of the museum.' } },
      {
        check: {
          ask: 'Complete: “Il bar è accanto ___ stazione.”',
          replies: ['al', 'alla', 'a la'],
          right: 1,
          why: 'Stazione is feminine, so the article is la, and a plus la joins into alla: accanto alla stazione. A la is never written.',
        },
      },
      {
        say: 'Here is what a stranger will say to you. These are Lei commands: Vada, go. Giri, turn. Prenda, take. You only need to recognize them.',
        board: {
          title: 'What you will hear',
          lines: [
            'Vada dritto. (go straight)   Giri a destra. (turn right)',
            'Prenda la prima strada a sinistra.',
            'Attraversi la piazza. (cross the square)',
            'È all’angolo / al semaforo. (on the corner / at the light)',
            'With a friend: vai dritto, gira, prendi, attraversa',
          ],
        },
      },
      { phrase: { text: 'Vada dritto, poi giri a sinistra.', say: 'VAH-dah DREET-toh, POH-ee JEE-ree ah see-NEE-strah', means: 'Go straight, then turn left.' } },
      { say: 'Scusi is for strangers; scusa for friends. To pass someone, say Permesso? If you hear Non sono di qui (I’m not from here), ask someone else.' },
      { say: 'For the order of streets use la prima, la seconda, la terza: the first, second, third. Poi means then. Dopo means after.' },
      { say: 'Before you go on, here is the secret. Do not memorize the whole route. Listen for the landmarks, the direction words and the turns, and ask again.' },
      {
        lab: {
          title: 'Reading a street plan',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out a plan of a little town. You are at the station, and you need to find three places.',
          steps: [
            { do: 'Read the plan', see: 'You are at la stazione. Straight ahead is la piazza. La chiesa is on the left of the piazza, la farmacia on the right. Il museo is behind the church.' },
            {
              do: 'Ask the way to the pharmacy',
              ask: 'She says: “Vada dritto fino alla piazza. La farmacia è a destra.” Where is it?',
              replies: ['Straight on, then right at the piazza', 'Behind the church', 'Left of the station'],
              right: 0,
              why: 'Vada dritto is go straight, fino alla piazza is as far as the square, and a destra is on the right. The pharmacy is on the right of the piazza.',
            },
            {
              do: 'Find the museum',
              ask: '“Il museo è dietro la chiesa.” Where is the museum?',
              replies: ['Behind the church', 'In front of the church', 'Next to the pharmacy'],
              right: 0,
              why: 'Dietro means behind. The museum stands behind the church, so you pass the church first.',
            },
            { do: 'Say your route', see: 'You say: “Vado alla farmacia, poi al museo.” Alla goes with the feminine farmacia and al with the masculine museo: a + la, a + il. Poi means then.' },
            { do: 'Thank her', see: 'You say: “Grazie mille!” She answers: “Si figuri!” That is the polite way to say don’t mention it, to someone you address as Lei.' },
          ],
          record: 'Write directions from your front door to a place nearby in Italian: dritto, a destra or a sinistra, and one landmark.',
          after: 'You just asked, understood and answered. Out in a real town, that is the whole job.',
        },
      },
      {
        say: 'Last, how far. È lontano? Is it far? Answers: È vicino, it’s near. Cinque minuti a piedi, five minutes on foot. Always ask before you set out.',
      },
      { phrase: { text: 'È lontano? No, è vicino.', say: 'EH lohn-TAH-noh? NOH, EH vee-CHEE-noh', means: 'Is it far? No, it is near.' } },
      { speak: { text: 'Grazie mille!', say: 'GRAHT-tsyeh MEEL-leh', means: 'Thanks a lot!' } },
      { translate: { ask: 'Write in Italian: Where is the bank?', accept: ['Dov’è la banca?', 'dove è la banca', 'scusi dov’è la banca'], hint: 'dov’è + la + the place.' } },
      { translate: { ask: 'Write in Italian: next to the church', accept: ['accanto alla chiesa'], hint: 'accanto a + la = accanto alla …' } },
      { translate: { ask: 'Write in Italian, to a stranger: Turn left.', accept: ['Giri a sinistra.'], hint: 'giri + a + the side.' } },
      {
        listen: {
          text: 'Giri a destra alla farmacia.',
          ask: 'What should you do?',
          replies: ['Turn right at the pharmacy', 'Turn left at the pharmacy', 'Go straight past the pharmacy'],
          right: 0,
          why: 'Giri is turn, a destra is to the right, and alla farmacia is at the pharmacy. You turn right where the pharmacy stands.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how do a and the article join? Give three examples with places.',
          example: 'a + il = al: al bar. a + la = alla: alla banca. a + l’ = all’: all’ospedale.',
        },
      },
      { pause: 'Domande? Any questions about directions or about al and alla? Ask me, hold V to talk or type it.' },
      { say: 'Next time we make plans. Before then, say aloud the route from your bed to your kitchen, in Italian, with at least two of today’s words.' },
    ],
    recap: [
      'Dov’è…? asks where one thing is, dove sono…? several; c’è…? asks whether there is one. Scusi comes first.',
      'Where it is: a destra, a sinistra, dritto, davanti a, dietro, accanto a, vicino a, lontano da, di fronte a, tra… e….',
      'A joins the article: al, allo, alla, all’, ai, agli, alle. In, da and di do the same: nel, dal, del.',
      'A stranger will say: Vada dritto, Giri a destra, Prenda la prima a sinistra. Answer with Grazie mille!',
    ],
    words: [
      { term: 'dov’è…?', means: 'where is…?', say: 'doh-VEH' },
      { term: 'c’è…?', means: 'is there…? there is', say: 'CHEH' },
      { term: 'la farmacia', means: 'the pharmacy', say: 'lah fahr-mah-CHEE-ah' },
      { term: 'la posta', means: 'the post office', say: 'lah POH-stah' },
      { term: 'a destra', means: 'to the right', say: 'ah DEH-strah' },
      { term: 'a sinistra', means: 'to the left', say: 'ah see-NEE-strah' },
      { term: 'dritto', means: 'straight on', say: 'DREET-toh' },
      { term: 'davanti a', means: 'in front of', say: 'dah-VAHN-tee ah' },
      { term: 'dietro', means: 'behind', say: 'DYEH-troh' },
      { term: 'accanto a', means: 'next to', say: 'ahk-KAHN-toh ah' },
      { term: 'vicino', means: 'near', say: 'vee-CHEE-noh' },
      { term: 'lontano', means: 'far', say: 'lohn-TAH-noh' },
      { term: 'vada', means: 'go (to a stranger)', say: 'VAH-dah' },
      { term: 'giri', means: 'turn (to a stranger)', say: 'JEE-ree' },
    ],
    homework: {
      deed: 'Give directions in Italian to three places you know well',
      how: 'Pick three real places near where you live: a store, a park, a library. For each, write or say aloud directions from your door as you would to a stranger, using tu or Lei: dov’è, a destra, a sinistra, dritto, davanti a, accanto a. Then open a map of an Italian town and trace one route in Italian.',
      link: 'https://www.openstreetmap.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ital103-3',
    title: 'Domani vado…: plans, dates and invitations',
    minutes: 14,
    goals: [
      'Talk about plans with the plain present and time words like domani and stasera',
      'Say and read dates and months, and tell sabato from il sabato',
      'Invite someone, accept, and politely decline',
    ],
    steps: [
      {
        say: 'Buongiorno! Today you stop living only in the present. You learn to say what you are doing tomorrow, and to ask a friend to join you.',
        board: {
          title: 'ITAL 103 · Lesson 3: Domani vado…',
          lines: [
            'Plans with the plain present',
            'Time words: domani, stasera, dopodomani',
            'Dates and the months of the year',
            'Invitations: ti va di…? andiamo…? ci vediamo',
          ],
        },
      },
      {
        say: 'Italian has a future tense, which you learn in ITAL 202. In daily talk the plain present does the job: Domani vado al mercato, tomorrow I go.',
      },
      { phrase: { text: 'Domani vado al mercato.', say: 'doh-MAH-nee VAH-doh ahl mehr-KAH-toh', means: 'Tomorrow I’m going to the market.' } },
      {
        say: 'A time word does the work. It tells the listener that this present is really the future. Learn these.',
        board: {
          title: 'When?',
          lines: [
            'oggi (today) · domani (tomorrow) · dopodomani (day after)',
            'stasera (tonight) · domani mattina · domani sera',
            'la settimana prossima (next week)',
            'il fine settimana (the weekend)',
            'tra due giorni (in two days)',
          ],
        },
      },
      { speak: { text: 'Domani mattina lavoro.', say: 'doh-MAH-nee maht-TEE-nah lah-VOH-roh', means: 'Tomorrow morning I’m working.' } },
      {
        say: 'You also need uscire, to go out. It is irregular, so learn it as it is: esco, esci, esce, usciamo, uscite, escono.',
        board: {
          title: 'uscire — to go out',
          lines: [
            'io esco          noi usciamo',
            'tu esci          voi uscite',
            'lui / lei esce   loro escono',
            'Stasera esco con gli amici.',
          ],
        },
      },
      { phrase: { text: 'Stasera esco con gli amici.', say: 'stah-SEH-rah EH-skoh kohn lyee ah-MEE-chee', means: 'Tonight I’m going out with friends.' } },
      { phrase: { text: 'Che cosa fai domani?', say: 'keh KOH-zah FAH-ee doh-MAH-nee', means: 'What are you doing tomorrow?' } },
      {
        check: {
          ask: 'What does “Stasera esco” mean?',
          replies: ['I went out last night', 'I’m going out tonight', 'I go out every evening'],
          right: 1,
          why: 'Stasera is tonight and esco is I go out. A present verb with a time word in the future means a plan: I’m going out tonight.',
        },
      },
      { say: 'If you are not sure of your plans, say Dipende, it depends, or Non lo so ancora, I don’t know yet. Plans can stay loose until the day.' },
      {
        say: 'Here is a small trap with days. Sabato with no article is this coming Saturday. Il sabato with il is every Saturday, a habit.',
        board: {
          title: 'Sabato or il sabato?',
          lines: [
            'Sabato vado al mare.     This Saturday I’m going to the sea.',
            'Il sabato vado al mare.  Every Saturday I go to the sea.',
            'La domenica dormo molto. (Sundays I sleep a lot.)',
          ],
        },
      },
      {
        check: {
          ask: 'You say “Il lunedì vado in palestra.” What are you telling your friend?',
          replies: ['I’m going to the gym next Monday', 'I go to the gym every Monday', 'I went to the gym on Monday'],
          right: 1,
          why: 'With the article il before the day, Italian describes a habit: every Monday. Without it, lunedì vado means this coming Monday.',
        },
      },
      {
        say: 'Dates. The day comes first, then the month: 3/4 is the third of April. Use il and a number: il cinque marzo. Only the first is special: il primo.',
        board: {
          title: 'Mesi e date',
          lines: [
            'gennaio · febbraio · marzo · aprile · maggio · giugno',
            'luglio · agosto · settembre · ottobre · novembre · dicembre',
            'il 5 marzo = il cinque marzo',
            'il 1° maggio = il primo maggio',
            'Months have no capital letter. 3/4 = 3 April.',
          ],
        },
      },
      { say: 'Your birthday is a date too: Quando è il tuo compleanno? Il mio compleanno è il nove luglio. When you hear a birthday, say Auguri!, best wishes.' },
      { say: 'Two Italian holidays to know: il due giugno is Republic Day, and Ferragosto, on il quindici agosto, is the midsummer holiday.' },
      { speak: { text: 'Oggi è il dodici ottobre.', say: 'OHD-jee EH eel DOH-dee-chee oht-TOH-breh', means: 'Today is the twelfth of October.' } },
      {
        solve: {
          title: 'The day after tomorrow',
          prompt: 'Oggi è giovedì. Che giorno è dopodomani? Answer with one Italian word.',
          answer: 'sabato',
          hints: [
            'Dopodomani is the day after tomorrow: two days from today.',
            'After giovedì comes venerdì, then…',
            'Giovedì, venerdì, sabato.',
          ],
          solution: 'Domani is tomorrow, venerdì. Dopodomani is the day after, two days from Thursday: sabato.',
        },
      },
      {
        say: 'Now invitations. To a friend: Ti va di…? Do you feel like…? To a stranger or a boss: Le va di…? Or propose with noi: Andiamo? Prendiamo?',
        board: {
          title: 'Inviting',
          lines: [
            'Ti va di andare al cinema?   (Do you feel like…?)',
            'Andiamo al cinema?   Prendiamo un aperitivo?   (Shall we…?)',
            'Ci vediamo alle otto.   (See you at eight.)',
            'Yes: Volentieri! · Certo! · Va bene.',
            'No: Purtroppo ho un impegno. (I have a commitment.)',
          ],
        },
      },
      { phrase: { text: 'Ti va di andare al cinema?', say: 'tee VAH dee ahn-DAH-reh ahl CHEE-neh-mah', means: 'Do you feel like going to the movies?' } },
      { phrase: { text: 'Prendiamo un aperitivo stasera?', say: 'prehn-DYAH-moh oon ah-peh-ree-TEE-voh stah-SEH-rah', means: 'Shall we have an aperitivo tonight?' } },
      { say: 'An aperitivo is a drink and a few snacks, usually early in the evening before dinner. It is a very normal way to invite a friend.' },
      { phrase: { text: 'Volentieri!', say: 'voh-lehn-TYEH-ree', means: 'Gladly! With pleasure!' } },
      { speak: { text: 'Purtroppo ho un impegno.', say: 'poor-TROHP-poh OH oon eem-PEH-nyoh', means: 'Unfortunately I have a commitment.' } },
      {
        lab: {
          title: 'Making a plan with Beppe',
          at: 1,
          intro: 'Come to the espresso bar. Beppe is wiping the counter. Ask what he does tomorrow, and invite him for an aperitivo.',
          steps: [
            { do: 'Ask Beppe about his plans', see: 'You say: “Che cosa fa domani?” (the Lei form, polite). He answers: “Domani lavoro fino alle sei. Poi sono libero.”' },
            {
              do: 'Understand his answer',
              ask: 'Beppe: “Domani lavoro fino alle sei.” When is he free?',
              replies: ['After six tomorrow', 'Before six tomorrow', 'He is not free tomorrow'],
              right: 0,
              why: 'Lavoro fino alle sei: I work until six. Poi sono libero: then I’m free. So he is free after six.',
            },
            { do: 'Invite him', see: 'You say: “Ci vediamo domani alle sette per un aperitivo?” Beppe smiles: “Volentieri! Dove?”' },
            {
              do: 'Choose the place',
              ask: 'He asks “Dove?” You want to meet in front of the bar. What do you say?',
              replies: ['Davanti al bar.', 'Dietro il bar.', 'Lontano dal bar.'],
              right: 0,
              why: 'Davanti a means in front of. Davanti al bar is in front of the bar. Dietro is behind and lontano is far.',
            },
            { do: 'Confirm', see: 'Beppe says: “Perfetto: domani alle sette davanti al bar. A domani!” A plan is four things: the day, the hour, the place, and a yes.' },
          ],
          record: 'Write a short invitation to a friend in Italian: what, which day, what time and where.',
          after: 'That is how plans are made. Day, hour, place, and a yes.',
        },
      },
      { translate: { ask: 'Write in Italian: Tomorrow I go to the market.', accept: ['Domani vado al mercato.', 'vado al mercato domani'], hint: 'Time word + vado + al mercato.' } },
      { translate: { ask: 'Write in Italian: See you at eight.', accept: ['Ci vediamo alle otto.', 'ci vediamo alle 8'], hint: 'ci vediamo, then alle + the hour.' } },
      { translate: { ask: 'Write the date in Italian words: May 3', accept: ['il tre maggio', 'tre maggio'], hint: 'il + number + month, no capital.' } },
      {
        listen: {
          text: 'Domani sera esco con Marco.',
          ask: 'What is the speaker’s plan?',
          replies: ['Going out with Marco tomorrow evening', 'Working with Marco tomorrow morning', 'Going out with Marco, as happened last night'],
          right: 0,
          why: 'Domani sera is tomorrow evening and esco is I go out. The present verb with a future time word is a plan.',
        },
      },
      {
        note: {
          prompt: 'Write three real plans you have for the coming days in Italian, each with a time word.',
          example: 'Domani mattina studio. Sabato esco con gli amici. Domenica vado al parco.',
        },
      },
      { pause: 'Domande? Any questions about plans, dates or invitations? Ask me, hold V to talk or type it.' },
      { say: 'Next time: three verbs for wanting, being able and having to. Before then, invite someone real, and use one Italian phrase in the invitation.' },
    ],
    recap: [
      'The plain present with a time word is a plan: Domani vado al mercato. Learn oggi, domani, dopodomani, stasera, la settimana prossima.',
      'Sabato is this Saturday; il sabato is every Saturday. Dates are day then month: il cinque marzo, but il primo maggio.',
      'Uscire is irregular: esco, esci, esce, usciamo, uscite, escono.',
      'Invite with Ti va di…? or the noi form (Andiamo? Prendiamo?). Answer Volentieri! or Purtroppo ho un impegno.',
    ],
    words: [
      { term: 'domani', means: 'tomorrow', say: 'doh-MAH-nee' },
      { term: 'dopodomani', means: 'the day after tomorrow', say: 'doh-poh-doh-MAH-nee' },
      { term: 'stasera', means: 'tonight, this evening', say: 'stah-SEH-rah' },
      { term: 'il fine settimana', means: 'the weekend', say: 'eel FEE-neh seht-tee-MAH-nah' },
      { term: 'la settimana prossima', means: 'next week', say: 'lah seht-tee-MAH-nah PROHS-see-mah' },
      { term: 'uscire', means: 'to go out', say: 'oo-SHEE-reh' },
      { term: 'ti va di…?', means: 'do you feel like…?', say: 'tee VAH dee' },
      { term: 'ci vediamo', means: 'see you (we’ll see each other)', say: 'chee veh-DYAH-moh' },
      { term: 'volentieri', means: 'gladly', say: 'voh-lehn-TYEH-ree' },
      { term: 'purtroppo', means: 'unfortunately', say: 'poor-TROHP-poh' },
      { term: 'un impegno', means: 'a commitment, something on', say: 'oon eem-PEH-nyoh' },
      { term: 'un aperitivo', means: 'an early-evening drink with snacks', say: 'oon ah-peh-ree-TEE-voh' },
      { term: 'gennaio', means: 'January', say: 'jehn-NAH-yoh' },
      { term: 'dicembre', means: 'December', say: 'dee-CHEHM-breh' },
    ],
    homework: {
      deed: 'Write your next seven days of plans in Italian',
      how: 'Open your calendar for the next week. For each day write one sentence in Italian that says what you are doing, with a time word or a day: Lunedì vado a lezione. Sabato sera esco. Write the date of one event as il … Then say each sentence aloud and send one real invitation to a friend with Ti va di…?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ital103-4',
    title: 'Volere, potere, dovere: want, can, must',
    minutes: 14,
    goals: [
      'Conjugate volere, potere and dovere in the present',
      'Use each with an infinitive to say what you want, can and must do',
      'Ask permission and politely refuse, and tell potere from sapere',
    ],
    steps: [
      {
        say: 'Buongiorno! Three verbs run most of daily life: I want, I can, I must. Learn them well and you can say nearly anything you need.',
        board: {
          title: 'ITAL 103 · Lesson 4: Volere, potere, dovere',
          lines: [
            'volere — to want',
            'potere — to be able, can, may',
            'dovere — to have to, must',
            'Each is followed by an INFINITIVE',
          ],
        },
      },
      {
        say: 'Volere comes first. It is irregular, with the stem voglio in the I form and the they form. The rest sounds more like the verb.',
        board: {
          title: 'volere — to want',
          lines: [
            'voglio · vuoi · vuole',
            'vogliamo · volete · vogliono',
            'Voglio imparare l’italiano.',
            'Non voglio lavorare oggi.',
          ],
        },
      },
      { phrase: { text: 'Voglio imparare l’italiano.', say: 'VOH-lyoh eem-pah-RAH-reh lee-tah-LYAH-noh', means: 'I want to learn Italian.' } },
      { say: 'With Lei it is vuole, but Che cosa vuole? sounds blunt. A waiter asks Che cosa prende? (What will you have?) or Che cosa desidera?' },
      { say: 'Notice the second verb stays in the infinitive: voglio imparare. There is no word for to in between. Never say voglio di imparare.' },
      { speak: { text: 'Non voglio lavorare oggi.', say: 'nohn VOH-lyoh lah-voh-RAH-reh OHD-jee', means: 'I don’t want to work today.' } },
      { say: 'A careful note. Voglio is direct. At a bar or a shop soften it with vorrei, I would like, which you know. Voglio is for friends and strong wishes.' },
      {
        say: 'Next, potere. It means can or may, so it asks permission and talks about what is possible. Posso entrare? May I come in?',
        board: {
          title: 'potere — can, may',
          lines: [
            'posso · puoi · può',
            'possiamo · potete · possono',
            'Posso entrare?   Può ripetere?',
            'Non posso venire domani.',
          ],
        },
      },
      { phrase: { text: 'Posso pagare con la carta?', say: 'POHS-soh pah-GAH-reh kohn lah KAHR-tah', means: 'May I pay by card?' } },
      { phrase: { text: 'Può ripetere, per favore?', say: 'PWOH ree-PEH-teh-reh pehr fah-VOH-reh', means: 'Could you repeat, please?' } },
      { speak: { text: 'Non posso venire domani.', say: 'nohn POHS-soh veh-NEE-reh doh-MAH-nee', means: 'I can’t come tomorrow.' } },
      {
        check: {
          ask: 'You ask a stranger to repeat something. Which is polite and correct?',
          replies: ['Puoi ripetere?', 'Può ripetere?', 'Posso ripetere?'],
          right: 1,
          why: 'With a stranger you use Lei, which takes the he/she form: può. Puoi is for a friend. Posso ripetere would mean may I repeat.',
        },
      },
      {
        say: 'Third, dovere, to have to. It is how you say I need to go. Devo andare. The stem changes: devo, devi, deve, and then dobbiamo.',
        board: {
          title: 'dovere — must, have to',
          lines: [
            'devo · devi · deve',
            'dobbiamo · dovete · devono',
            'Devo andare.',
            'Dobbiamo comprare il pane.',
          ],
        },
      },
      { say: 'Devo is also used lightly, among friends: Devo scappare! means I have to run. A useful way to leave a conversation.' },
      { phrase: { text: 'Devo andare.', say: 'DEH-voh ahn-DAH-reh', means: 'I have to go.' } },
      { phrase: { text: 'Dobbiamo comprare il pane.', say: 'dohb-BYAH-moh kohm-PRAH-reh eel PAH-neh', means: 'We have to buy the bread.' } },
      { speak: { text: 'Domani devo lavorare.', say: 'doh-MAH-nee DEH-voh lah-voh-RAH-reh', means: 'Tomorrow I have to work.' } },
      { say: 'A memory trick. The I form and the they form share a stem: voglio, vogliono; posso, possono; devo, devono. Learn those pairs together.' },
      {
        say: 'Now put them together with the plans from last lesson. Each sentence has a verb you have learned, plus an infinitive. That is the whole machine.',
        board: {
          title: 'Three verbs + infinitive',
          lines: [
            'Domani devo lavorare, ma sabato posso uscire.',
            'Voglio un gelato, ma devo studiare.',
            'Vuoi venire al cinema con me?',
            'Non possiamo, dobbiamo andare.',
          ],
        },
      },
      { phrase: { text: 'Vuoi venire al cinema con me?', say: 'VWOH-ee veh-NEE-reh ahl CHEE-neh-mah kohn MEH', means: 'Do you want to come to the movies with me?' } },
      {
        check: {
          ask: 'Which sentence is correct for “We have to buy the bread”?',
          replies: ['Dobbiamo di comprare il pane.', 'Dobbiamo comprare il pane.', 'Dobbiamo a comprare il pane.'],
          right: 1,
          why: 'After volere, potere and dovere the second verb goes straight into the infinitive, with no di and no a: dobbiamo comprare.',
        },
      },
      {
        say: 'English speakers miss this. Posso nuotare means I’m allowed to, or able right now. For a skill you know, say So nuotare, from sapere.',
      },
      { phrase: { text: 'So nuotare.', say: 'SOH nwoh-TAH-reh', means: 'I know how to swim.' } },
      {
        check: {
          ask: 'You have been swimming since you were five. How do you say “I can swim”?',
          replies: ['So nuotare.', 'Devo nuotare.', 'Voglio nuotare.'],
          right: 0,
          why: 'For a learned skill Italian uses sapere: So nuotare. Posso nuotare would mean I’m allowed to, or the pool is open. Voglio is I want to.',
        },
      },
      {
        lab: {
          title: 'At the bar with Beppe',
          at: 1,
          intro: 'Come to the espresso bar. You want a coffee, and Beppe has a rule for you. Use all three verbs.',
          steps: [
            { do: 'Say what you want', see: 'You say: “Voglio un caffè.” Beppe nods kindly: “Meglio: vorrei un caffè, per favore.” (Better.) Italians soften a want with vorrei.' },
            { do: 'Ask if you can pay first', see: 'You ask: “Posso pagare alla cassa?” Beppe: “Certo! Qui prima si paga alla cassa, poi porta lo scontrino al banco.” (Here you pay at the register first, then bring the receipt to the counter.)' },
            {
              do: 'Understand the rule',
              ask: 'Beppe says: “Senza scontrino non posso fare il caffè.” What can’t he do without a receipt?',
              replies: ['Make the coffee', 'Open the bar', 'Give change'],
              right: 0,
              why: 'Senza is without, and non posso is I can’t. Without a receipt he cannot make the coffee: fare il caffè.',
            },
            {
              do: 'Pick the verb',
              ask: 'You want to say “I have to pay.” Which one?',
              replies: ['Devo pagare.', 'Posso pagare.', 'Voglio pagare.'],
              right: 0,
              why: 'Devo is I have to, from dovere. Posso pagare is I may pay, and voglio pagare is I want to pay.',
            },
            { do: 'Leave', see: 'You finish at the bar and say: “Devo andare. Grazie, Beppe, a domani!” He answers: “Prego! A domani!”' },
          ],
          record: 'Write three sentences about yourself: one with voglio, one with posso and one with devo, each with an infinitive.',
          after: 'Three small verbs, and you can ask, explain and refuse. Use them every day.',
        },
      },
      { translate: { ask: 'Write in Italian: I have to go to the bank.', accept: ['Devo andare in banca.', 'devo andare alla banca'], hint: 'devo + the infinitive andare.' } },
      { translate: { ask: 'Write in Italian: I can’t come tomorrow.', accept: ['Non posso venire domani.', 'domani non posso venire'], hint: 'non + posso + venire.' } },
      { translate: { ask: 'Write in Italian: Do you want a coffee? (to a friend)', accept: ['Vuoi un caffè?', 'vuoi un caffe'], hint: 'tu form of volere: vuoi.' } },
      {
        listen: {
          text: 'Non possiamo uscire stasera.',
          ask: 'What did she say?',
          replies: ['We can’t go out tonight', 'We don’t want to go out tonight', 'We have to go out tonight'],
          right: 0,
          why: 'Possiamo is we can, from potere, and non makes it negative. Non possiamo uscire stasera: we can’t go out tonight.',
        },
      },
      {
        explain: {
          ask: 'Explain what the three verbs mean, and what form the next verb takes after them.',
          look: ['infinitive', 'want', 'must'],
          model: 'Volere is to want, potere is can or may, dovere is must. After each, the next verb stays in the infinitive, with no to, di or a: voglio mangiare, posso entrare, devo andare.',
        },
      },
      { pause: 'Domande? Any questions about the three verbs, or anything from this class? Ask me, hold V to talk or type it.' },
      { say: 'That finishes ITAL 103. You can shop, find your way, make plans and say what you want and must. Next is ITAL 104: trains, pharmacies, weather.' },
    ],
    recap: [
      'Volere: voglio, vuoi, vuole. Potere: posso, puoi, può. Dovere: devo, devi, deve. The I and they forms share a stem: voglio, vogliono.',
      'The next verb stays in the infinitive, with no di or a: voglio imparare, posso entrare, devo andare.',
      'Voglio is direct; use vorrei to ask politely. Può with a stranger, puoi with a friend.',
      'For a learned skill use sapere, not potere: So nuotare (I know how to swim).',
    ],
    words: [
      { term: 'volere', means: 'to want', say: 'voh-LEH-reh' },
      { term: 'voglio', means: 'I want', say: 'VOH-lyoh' },
      { term: 'vuoi', means: 'you want (tu)', say: 'VWOH-ee' },
      { term: 'potere', means: 'to be able to, can, may', say: 'poh-TEH-reh' },
      { term: 'posso', means: 'I can, I may', say: 'POHS-soh' },
      { term: 'può', means: 'he/she can; you can (Lei)', say: 'PWOH' },
      { term: 'dovere', means: 'to have to, must', say: 'doh-VEH-reh' },
      { term: 'devo', means: 'I have to', say: 'DEH-voh' },
      { term: 'dobbiamo', means: 'we have to', say: 'dohb-BYAH-moh' },
      { term: 'sapere', means: 'to know (how to)', say: 'sah-PEH-reh' },
      { term: 'so nuotare', means: 'I know how to swim', say: 'SOH nwoh-TAH-reh' },
      { term: 'la cassa', means: 'the cash register', say: 'lah KAHS-sah' },
      { term: 'senza', means: 'without', say: 'SEHN-tsah' },
      { term: 'meglio', means: 'better', say: 'MEH-lyoh' },
    ],
    homework: {
      deed: 'Write and say nine sentences with volere, potere and dovere',
      how: 'Write three sentences about your real week for each verb: what you want to do (voglio…), what you can or cannot do (posso… / non posso…) and what you have to do (devo…). Each needs an infinitive. Say all nine aloud. Then circle every infinitive and check that no di or a sits between the two verbs.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ital103-5',
    title: 'Practice: the shopping list, the total and the change',
    minutes: 13,
    goals: [
      'Work out a total and the change from prices per kilo and per etto',
      'Use ne to say “of it” or “of them” when you order',
      'Catch the three market mistakes in your own sentences',
    ],
    steps: [
      {
        say: 'Buongiorno! In lesson 1 you learned the market. Today you work it hard: a whole list, prices per etto, a total, and the change.',
        board: {
          title: 'ITAL 103 · Lesson 5: Practice',
          lines: [
            'A shopping list with prices',
            'Total and change: il totale, il resto',
            'ne: “of it, of them”',
            'Check your own work',
          ],
        },
      },
      {
        say: 'First a worked case. Prosciutto is 2,40 € all’etto, per 100 grams, and you want two etti. You also want 150 grams of pecorino at 12 € a kilo.',
        board: {
          title: 'A worked case',
          lines: [
            'Prosciutto: 2 etti × 2,40 € = 4,80 €',
            'Pecorino: 12 € al chilo = 1,20 € all’etto',
            'Un etto e mezzo = 1,5 × 1,20 € = 1,80 €',
            'Totale: 4,80 + 1,80 = 6,60 €',
          ],
        },
      },
      { say: 'Notice the trick. A price per kilo divided by ten is the price per etto. Then multiply by the etti you buy. You can do it in your head at the stall.' },
      { say: 'Try it on the pecorino: 12 divided by 10 is 1,20 € all’etto. An etto e mezzo is one and a half etti, so 1,5 times 1,20, which is 1,80 €.' },
      { phrase: { text: 'Quant’è in tutto?', say: 'kwahn-TEH een TOOT-toh', means: 'How much is it in all?' } },
      { say: 'At a market the seller may round a few cents, so do not be surprised if 6,58 becomes 6,50. Quant’è in tutto? is how you ask for the grand total.' },
      { phrase: { text: 'Il prosciutto costa due euro e quaranta all’etto.', say: 'eel proh-SHOOT-toh KOH-stah DOO-eh EH-oo-roh eh kwah-RAHN-tah ahl-LEHT-toh', means: 'The prosciutto costs 2.40 euros per 100 grams.' } },
      { speak: { text: 'Il totale è sei euro e sessanta.', say: 'eel toh-TAH-leh EH SEH-ee EH-oo-roh eh sehs-SAHN-tah', means: 'The total is 6.60 euros.' } },
      {
        say: 'Now a small word that makes you sound Italian: ne, meaning of it or of them. The seller asks: Quanti ne vuole? You answer: Ne prendo due etti.',
        board: {
          title: 'ne = of it, of them',
          lines: [
            '— Quanti pomodori vuole?   — Ne prendo un chilo.',
            '— Quanto prosciutto?   — Ne vorrei due etti.',
            'Ne goes BEFORE the verb.',
            'You keep the amount: ne prendo mezzo chilo',
          ],
        },
      },
      { say: 'You already said the thing a moment ago, so you do not repeat it. Ne takes its place. That is why Italians say ne prendo, not prendo pomodori.' },
      { say: 'The seller may also ask Quante ne vuole? when it is something feminine and plural, like arance. Quanti is for masculine plurals, like pomodori.' },
      { phrase: { text: 'Quante ne vuole?', say: 'KWAHN-teh neh VWOH-leh', means: 'How many of them do you want?' } },
      { phrase: { text: 'Ne prendo un chilo.', say: 'NEH PREHN-doh oon KEE-loh', means: 'I’ll take a kilo of them.' } },
      { phrase: { text: 'Ne vorrei due etti, per favore.', say: 'NEH vohr-REH-ee DOO-eh EHT-tee pehr fah-VOH-reh', means: 'I would like 200 grams of it, please.' } },
      { speak: { text: 'Basta così. Quant’è in tutto?', say: 'BAH-stah koh-ZEE. kwahn-TEH een TOOT-toh', means: 'That’s all. How much is it in all?' } },
      { speak: { text: 'Ne prendo mezzo chilo.', say: 'NEH PREHN-doh MEHD-zoh KEE-loh', means: 'I’ll take half a kilo of them.' } },
      {
        check: {
          ask: 'The seller asks “Quanti limoni vuole?” You want a kilo. Which answer is correct?',
          replies: ['Prendo ne un chilo.', 'Un chilo ne prendo di.', 'Ne prendo un chilo.'],
          right: 2,
          why: 'Ne stands in for the lemons and goes before the verb: ne prendo, then the amount. It never comes after prendo.',
        },
      },
      {
        say: 'Now the mistakes people really make. Three of them. Check your sentences for these every time, and most of your errors disappear.',
        board: {
          title: 'Three market mistakes',
          lines: [
            '1  costa / costano: match the THING (one or more)',
            '2  di + no article: un chilo di pomodori',
            '3  the comma: 2,50 € is due euro e cinquanta',
            'Read your sentence once for each',
          ],
        },
      },
      { say: 'Watch for the word offerta on a sign. It means special offer: una cassetta di pesche in offerta is a crate of peaches at a special price.' },
      { say: 'Now do one on your own. Work out the total first, then the change, and say the answer in Italian before you type it.' },
      {
        solve: {
          title: 'Total and change',
          prompt: 'You buy two etti of prosciutto at 2,40 € all’etto and a kilo of tomatoes at 2,50 €. You pay with a 10 euro note. How many euros do you get back?',
          answer: 2.7,
          tolerance: 0.01,
          unit: 'euros',
          accept: ['2,70', '2,7', '€2,70'],
          hints: [
            'Prosciutto first: two etti, each 2,40 €.',
            'Prosciutto 4,80 €, plus tomatoes 2,50 €. That is the total.',
            'The total is 7,30 €. Subtract it from 10.',
          ],
          solution: 'Prosciutto: 2 × 2,40 = 4,80 €. Tomatoes: 2,50 €. Total 7,30 €. Change: 10 − 7,30 = 2,70 €, due euro e settanta.',
          after: 'Due euro e settanta. Always check the resto before you walk away; it is polite and it is normal.',
        },
      },
      { say: 'To check your own work, do the sum a second way. Round up: about 5 euros plus about 2,50 is about 7,50. That is close to 7,30, so it is right.' },
      {
        check: {
          ask: 'Find the mistake: “Le arance costa due euro al chilo.”',
          replies: ['costa should be costano', 'al chilo should be dal chilo', 'due euro should be due euri'],
          right: 0,
          why: 'Le arance is plural, so the verb is costano. Euro never changes in the plural: due euro is correct. Al chilo is correct too.',
        },
      },
      {
        lab: {
          title: 'Fill a shopping list at the stall',
          at: 2,
          intro: 'Come to the market stall. You have a list: basil, lemons and tomatoes. Signora Ornella is waiting. Use ne and check your change.',
          steps: [
            { do: 'Ask the price of the tomatoes', see: 'You say: “Quanto costano i pomodori?” Ornella: “Due euro e cinquanta al chilo.”' },
            { do: 'Order with ne', see: 'She asks: “Quanti ne vuole?” You answer: “Ne prendo un chilo.” She weighs them and nods.' },
            {
              do: 'Check the total',
              ask: 'A kilo of tomatoes, 2,50 €, plus a bunch of basil at 1 €. What is the total?',
              replies: ['3,50 €', '2,50 €', '35 €'],
              right: 0,
              why: 'Add the two prices: 2,50 + 1,00 = 3,50 €, tre euro e cinquanta. Read the comma as the decimal point.',
            },
            {
              do: 'Count your change',
              ask: 'You give a 5 euro note. She hands back 1,50 €. Is that right?',
              replies: ['Yes: 5 − 3,50 = 1,50', 'No, it should be 2,50 €', 'No, it should be 0,50 €'],
              right: 0,
              why: 'Five minus 3,50 is 1,50, un euro e cinquanta. The change is right. Say Grazie, buona giornata!',
            },
          ],
          record: 'Write your own order in Italian with ne, one price per kilo and the total.',
          after: 'Order, total, change. That is a complete shop, and you checked every step yourself.',
        },
      },
      { translate: { ask: 'Write in Italian: I’ll take half a kilo of them.', accept: ['Ne prendo mezzo chilo.'], hint: 'Ne goes before the verb.' } },
      { translate: { ask: 'Write in Italian: How much are the lemons?', accept: ['Quanto costano i limoni?'], hint: 'More than one lemon: costano.' } },
      { translate: { ask: 'Write the number in Italian words: 1.500', accept: ['millecinquecento', 'mille cinquecento'], hint: 'Mille, then cinque and cento joined.' } },
      {
        listen: {
          text: 'Sono nove euro e cinquanta.',
          ask: 'What is the total?',
          replies: ['9,15 €', '19,50 €', '9,50 €'],
          right: 2,
          why: 'Nove euro e cinquanta is 9 euros and 50 cents: 9,50 €. Diciannove would be 19.',
        },
      },
      {
        note: {
          prompt: 'Write a price list in Italian: three foods, each with a price per kilo or per etto, in words.',
          example: 'I limoni costano due euro al chilo.',
        },
      },
      { pause: 'Domande? Any questions about totals, ne, or the three mistakes? Ask me, hold V to talk or type it.' },
    ],
    recap: [
      'A price per kilo divided by ten is the price per etto. Multiply by the etti you buy, add, and subtract from what you pay to get il resto.',
      'Ne means “of it” or “of them” and goes before the verb: ne prendo un chilo. Keep the amount.',
      'Check three things in every sentence: costa or costano, di with no article, and the comma as the decimal point.',
      'Check the change before you leave the stall. It is normal in Italy.',
    ],
    words: [
      { term: 'all’etto', means: 'per 100 grams', say: 'ahl-LEHT-toh' },
      { term: 'il totale', means: 'the total', say: 'eel toh-TAH-leh' },
      { term: 'il resto', means: 'the change', say: 'eel REH-stoh' },
      { term: 'ne', means: 'of it, of them', say: 'NEH' },
      { term: 'quanti ne vuole?', means: 'how many do you want?', say: 'KWAHN-tee neh VWOH-leh' },
      { term: 'prendo', means: 'I take, I’ll take', say: 'PREHN-doh' },
      { term: 'anche', means: 'also, too', say: 'AHN-keh' },
      { term: 'tutto', means: 'everything', say: 'TOOT-toh' },
      { term: 'la lista della spesa', means: 'the shopping list', say: 'lah LEE-stah DEHL-lah SPEH-zah' },
      { term: 'lo sconto', means: 'the discount', say: 'loh SKOHN-toh' },
    ],
    homework: {
      deed: 'Plan and say a real shopping list in Italian, with the total',
      how: '1. Look at a supermarket flyer or website from Italy (search a store such as Coop or Conad) and pick five foods with prices.\n2. Write a shopping list in Italian: each item with an amount and di, for example un chilo di mele.\n3. Work out the total in euros and the change from a 20 euro note, and write both in Italian words.\n4. Say your order aloud as if you were at the stall, using ne at least twice. Save the page or a voice memo to show.',
    },
  },

  {
    "id": "ital103-6",
    "title": "Practice: following directions and giving them",
    "minutes": 13,
    "goals": [
      "Follow a route of three or four steps and count the streets",
      "Give directions to someone else with the commands you hear",
      "Check a route by saying it back and estimating the time on foot"
    ],
    "steps": [
      {
        "say": "Buongiorno! In lesson 2 you learned places and turns. Today you follow whole routes, give one yourself, and check that it makes sense.",
        "board": {
          "title": "ITAL 103 · Lesson 6: Practice",
          "lines": [
            "A route in four steps",
            "Counting streets: la prima, la seconda",
            "Giving directions to someone",
            "Saying it back to check"
          ]
        }
      },
      {
        "say": "A route has steps, and every step has a verb. Listen for the verb first, then for the landmark. Here is a real route in four steps.",
        "board": {
          "title": "A worked route",
          "lines": [
            "Vada dritto fino al semaforo. (straight to the light)",
            "Giri a sinistra. (turn left)",
            "Prenda la seconda a destra. (second street, right)",
            "La farmacia è accanto alla banca. (next to the bank)"
          ]
        }
      },
      {
        "say": "Fino a means as far as. Fino al semaforo, fino alla piazza, fino all’incrocio. It is the a you know, joined to the article: al, alla, all’."
      },
      {
        "phrase": {
          "text": "Vada dritto fino al semaforo.",
          "say": "VAH-dah DREET-toh FEE-noh ahl seh-MAH-foh-roh",
          "means": "Go straight as far as the traffic light."
        }
      },
      {
        "say": "Now count the streets. La prima is the first, la seconda the second, la terza the third. They end in a because strada, street, is feminine.",
        "board": {
          "title": "Counting streets",
          "lines": [
            "la prima (1st) · la seconda (2nd)",
            "la terza (3rd) · la quarta (4th)",
            "Prenda la terza a sinistra.",
            "Take the third street on the left."
          ]
        }
      },
      {
        "say": "A tip: the first street is the first one you come to, not the one you stand on. Most wrong turns come from counting the street you are already on."
      },
      {
        "phrase": {
          "text": "Prenda la seconda a destra.",
          "say": "PREHN-dah lah seh-KOHN-dah ah DEH-strah",
          "means": "Take the second street on the right."
        }
      },
      {
        "check": {
          "ask": "You hear: “Prenda la terza a sinistra.” What do you do?",
          "replies": [
            "Take the second street on the left",
            "Take the third street on the left",
            "Take the third street on the right"
          ],
          "right": 1,
          "why": "La terza is the third, and a sinistra is on the left. Count the side streets on that side as you walk."
        }
      },
      {
        "say": "Street names carry a word first: via, viale, corso, piazza. Via Roma is Rome Street; a viale is a wide avenue, a corso a main street.",
        "board": {
          "title": "Street words",
          "lines": [
            "via Roma · viale Europa",
            "corso Garibaldi (a main street)",
            "piazza Dante (a square)",
            "vicolo (a narrow lane)"
          ]
        }
      },
      {
        "say": "Landmarks help more than names. Listen for il semaforo, the light, l’incrocio, the crossing, la rotonda, the roundabout, l’angolo, the corner."
      },
      {
        "phrase": {
          "text": "Vada dritto, poi giri a sinistra.",
          "say": "VAH-dah DREET-toh POH-ee JEE-ree ah see-NEE-strah",
          "means": "Go straight, then turn left."
        }
      },
      {
        "say": "If you feel lost, just ask again: Scusi, dov’è la stazione? Nobody minds a second question, and a second answer often clears everything up."
      },
      {
        "phrase": {
          "text": "All’incrocio giri a destra.",
          "say": "ahl-een-KROH-choh JEE-ree ah DEH-strah",
          "means": "At the crossing, turn right."
        }
      },
      {
        "say": "Now you give directions. To a stranger use Lei, like Vada and Giri. Say the main step first, then the landmark, and keep each step short."
      },
      {
        "say": "End by checking: Ha capito? Did you understand? If someone asks you to repeat, slow down: Vada… dritto… fino… al… semaforo. Never just say it louder."
      },
      {
        "speak": {
          "text": "Giri a sinistra all’angolo.",
          "say": "JEE-ree ah see-NEE-strah ahl-LAHN-goh-loh",
          "means": "Turn left at the corner."
        }
      },
      {
        "speak": {
          "text": "Ha capito?",
          "say": "AH kah-PEE-toh",
          "means": "Did you understand?"
        }
      },
      {
        "speak": {
          "text": "La farmacia è accanto alla banca.",
          "say": "lah fahr-mah-CHEE-ah EH ahk-KAHN-toh AHL-lah BAHN-kah",
          "means": "The pharmacy is next to the bank."
        }
      },
      {
        "say": "Italians often give distance as time: è a cinque minuti a piedi, it is five minutes on foot. A person walks about eighty meters a minute."
      },
      {
        "solve": {
          "title": "Minutes on foot",
          "prompt": "The museum is 400 meters away. You walk about 80 meters a minute. How many minutes does the walk take?",
          "answer": 5,
          "unit": "minutes",
          "after": "Cinque minuti a piedi. A good answer when a visitor asks: è lontano?",
          "hints": [
            "Divide the distance by your speed.",
            "400 meters at 80 meters a minute.",
            "400 ÷ 80."
          ],
          "solution": "400 ÷ 80 = 5. Five minutes: è a cinque minuti a piedi."
        }
      },
      {
        "check": {
          "ask": "You hear: “Vada dritto, poi prenda la seconda a destra.” You turn at the first street on the right. What went wrong?",
          "replies": [
            "You miscounted: it was the second street",
            "You used the wrong verb",
            "Nothing went wrong"
          ],
          "right": 0,
          "why": "Prenda la seconda means the second street. Turning at the first one is the classic counting mistake."
        }
      },
      {
        "lab": {
          "title": "Follow a route on the wall map",
          "at": 0,
          "intro": "Come to the demonstration table. The wall map of a little town hangs behind it. We will follow a route and then give one.",
          "steps": [
            {
              "do": "Find the starting point",
              "see": "A red pin marks the Piazza Room. Streets run out from it: via Roma ahead, corso Verdi to the right."
            },
            {
              "do": "Follow the first route",
              "ask": "A voice says: “Vada dritto fino al semaforo, poi giri a sinistra.” Which way do you turn at the light?",
              "replies": [
                "Right",
                "Left",
                "Straight on"
              ],
              "right": 1,
              "why": "Giri a sinistra is turn left. Vada dritto only takes you as far as the light."
            },
            {
              "do": "Follow the second route",
              "ask": "“Prenda la seconda a destra.” Three side streets branch off on your right. Which one do you take?",
              "replies": [
                "The first",
                "The second",
                "The third"
              ],
              "right": 1,
              "why": "La seconda is the second street. Count only the streets on your right."
            },
            {
              "do": "Give your own route",
              "see": "You say: “Vada dritto fino all’incrocio, poi giri a destra.” The pin moves to the library. “Ha capito?” you ask, and the voice says: “Capito, grazie!”"
            }
          ],
          "record": "Write a route from your door to the nearest shop in Italian, in three steps.",
          "after": "You followed a route and gave one. That is all a good guide does."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: Take the second street on the right.",
          "accept": [
            "Prenda la seconda a destra."
          ],
          "hint": "Start with the verb Prenda."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: Go straight as far as the corner.",
          "accept": [
            "Vada dritto fino all’angolo."
          ],
          "hint": "Fino a plus l’ before a vowel."
        }
      },
      {
        "listen": {
          "text": "Giri a destra al semaforo, poi vada dritto.",
          "ask": "What do you do first?",
          "replies": [
            "Go straight",
            "Turn left at the light",
            "Turn right at the light"
          ],
          "right": 2,
          "why": "Giri a destra al semaforo is turn right at the light. Poi vada dritto, then go straight, comes second."
        }
      },
      {
        "explain": {
          "ask": "Explain how you would check directions you have been given, and how you would give them well.",
          "look": [
            "say it back",
            "count",
            "landmark"
          ],
          "model": "Listen for the verb and the landmark, count the streets, and say the route back. To give directions, use a landmark, keep each step short, and ask Ha capito?"
        }
      },
      {
        "pause": "Domande? Any questions about routes, counting streets or giving directions? Ask me, hold V to talk or type it."
      },
      {
        "say": "Next time we make plans for a whole week. Before then, say a route out loud to a friend or the mirror, then ask: Ha capito?"
      }
    ],
    "recap": [
      "A route is steps: a verb, then a landmark. Fino a means as far as: fino al semaforo, fino all’incrocio.",
      "Count streets with la prima, la seconda, la terza, and never count the one you stand on.",
      "To give directions: Lei commands, short steps, a landmark, then Ha capito?",
      "Say a route back to check it. Distance is often time: a cinque minuti a piedi."
    ],
    "words": [
      {
        "term": "fino a",
        "means": "as far as",
        "say": "FEE-noh ah"
      },
      {
        "term": "il semaforo",
        "means": "the traffic light",
        "say": "eel seh-MAH-foh-roh"
      },
      {
        "term": "l’incrocio",
        "means": "the crossing",
        "say": "leen-KROH-choh"
      },
      {
        "term": "l’angolo",
        "means": "the corner",
        "say": "LAHN-goh-loh"
      },
      {
        "term": "la rotonda",
        "means": "the roundabout",
        "say": "lah roh-TOHN-dah"
      },
      {
        "term": "la prima",
        "means": "the first (street)",
        "say": "lah PREE-mah"
      },
      {
        "term": "la seconda",
        "means": "the second (street)",
        "say": "lah seh-KOHN-dah"
      },
      {
        "term": "la terza",
        "means": "the third (street)",
        "say": "lah TEHR-tsah"
      },
      {
        "term": "ha capito?",
        "means": "did you understand?",
        "say": "AH kah-PEE-toh"
      },
      {
        "term": "a piedi",
        "means": "on foot",
        "say": "ah PYEH-dee"
      }
    ],
    "homework": {
      "deed": "Give and follow a three-step route in Italian from a real map",
      "how": "1. Open a map of an Italian town (Bologna or Siena work well) in Google Maps, and pick a start and a place about ten minutes away on foot.\n2. Write the route in Italian in three or four steps, using vada dritto, giri, prenda la seconda and a landmark.\n3. Say it aloud as if to a stranger, then ask Ha capito?\n4. Check your steps against the map. Keep the page to show.",
      "link": "https://www.google.com/maps"
    }
  },
  {
    "id": "ital103-7",
    "title": "Practice: a week of plans, dates and invitations",
    "minutes": 13,
    "goals": [
      "Say a day, a date and a time for a plan, using the present for the future",
      "Invite someone and answer yes, no or maybe, with a reason",
      "Catch a mix-up in a plan by repeating back the day, date and time"
    ],
    "steps": [
      {
        "say": "Buongiorno! In lesson 3 you made plans with the plain present. Today you fill a whole week: dates, times, invitations, and the answers.",
        "board": {
          "title": "ITAL 103 · Lesson 7: Practice",
          "lines": [
            "A week of plans",
            "Day, date and time",
            "Inviting, accepting, refusing",
            "Checking a plan"
          ]
        }
      },
      {
        "say": "A plan needs three things: the day, the date and the time, in that order. Giovedì quindici maggio, alle sette. The day comes before the month.",
        "board": {
          "title": "Day, date, time",
          "lines": [
            "giovedì quindici maggio, alle sette",
            "il quindici maggio = May 15",
            "alle sette = at seven · all’una = at one",
            "alle diciannove = at 7 PM"
          ]
        }
      },
      {
        "say": "The first of the month is special: il primo maggio. All the others use the plain number: il due maggio, il tre maggio, il trenta maggio."
      },
      {
        "say": "Timetables use the 24-hour clock: il treno parte alle diciotto e trenta. In talk, people say alle sei e mezza. You need to understand both."
      },
      {
        "phrase": {
          "text": "Ci vediamo giovedì alle sette.",
          "say": "chee veh-DYAH-moh joh-veh-DEE AHL-leh SEHT-teh",
          "means": "See you Thursday at seven."
        }
      },
      {
        "speak": {
          "text": "Sabato è il dieci giugno.",
          "say": "SAH-bah-toh EH eel DYEH-chee JOO-nyoh",
          "means": "Saturday is June 10th."
        }
      },
      {
        "say": "The present does the work of the future, with a time word to show it. No new tense is needed. Just add the day.",
        "board": {
          "title": "Present for the future",
          "lines": [
            "Sabato vado al mercato.",
            "Domani esco con Marco.",
            "Il dodici parto per Roma.",
            "The time word makes it the future."
          ]
        }
      },
      {
        "check": {
          "ask": "Which sentence means “On Saturday I’m going to the market”?",
          "replies": [
            "Sabato va al mercato.",
            "Sabato vado al mercato.",
            "Sabato vado il mercato."
          ],
          "right": 1,
          "why": "Vado is the I form of andare, and a plus il makes al. Va is he or she goes, and il after andare is a common slip."
        }
      },
      {
        "say": "Now invite. Ti va di plus an infinitive, or Vuoi venire…? With a stranger or an older person use Lei: Le va di…? Vuole venire…?"
      },
      {
        "say": "Answers come in three sizes: yes, no, and maybe. A no should come with a reason and, if you can, another day.",
        "board": {
          "title": "Answers",
          "lines": [
            "Sì, volentieri! · Che bella idea!",
            "Purtroppo non posso: ho un impegno.",
            "Forse. Ti faccio sapere. (Maybe. I’ll tell you.)",
            "Sabato no, ma domenica sì."
          ]
        }
      },
      {
        "phrase": {
          "text": "A che ora ci vediamo?",
          "say": "ah keh OH-rah chee veh-DYAH-moh",
          "means": "What time shall we meet?"
        }
      },
      {
        "phrase": {
          "text": "Ti va di venire al cinema?",
          "say": "tee VAH dee veh-NEE-reh ahl CHEE-neh-mah",
          "means": "Do you feel like coming to the cinema?"
        }
      },
      {
        "say": "Put plans in your calendar the moment you agree to them. Write the day, the date and the hour, so the plan survives a busy week."
      },
      {
        "phrase": {
          "text": "Che bella idea! Volentieri.",
          "say": "keh BEHL-lah ee-DEH-ah voh-lehn-TYEH-ree",
          "means": "What a nice idea! Gladly."
        }
      },
      {
        "speak": {
          "text": "Purtroppo sabato non posso.",
          "say": "poor-TROHP-poh SAH-bah-toh nohn POHS-soh",
          "means": "Unfortunately I can’t on Saturday."
        }
      },
      {
        "say": "A good refusal offers another option: Sabato non posso, ma domenica sì. It tells your friend you want to meet. It is also easy to say."
      },
      {
        "speak": {
          "text": "Domenica sì, volentieri.",
          "say": "doh-MEH-nee-kah SEE voh-lehn-TYEH-ree",
          "means": "Sunday, yes, gladly."
        }
      },
      {
        "solve": {
          "title": "Which date?",
          "prompt": "Today is Monday the 3rd. A friend says: “Ci vediamo sabato.” What is the date of that Saturday? Give the number.",
          "answer": 8,
          "accept": [
            "otto"
          ],
          "after": "Sabato otto. Check the date as well as the day: it saves many mix-ups.",
          "hints": [
            "Count the days from Monday to Saturday.",
            "Monday is the 3rd, Tuesday the 4th.",
            "Saturday comes five days after Monday: 3 + 5."
          ],
          "solution": "Monday the 3rd, Tuesday the 4th, Wednesday the 5th, Thursday the 6th, Friday the 7th, Saturday the 8th: sabato otto."
        }
      },
      {
        "say": "Mix-ups come in three kinds. Repeat the plan back to catch each one before it costs you a missed meeting.",
        "board": {
          "title": "Three mix-ups",
          "lines": [
            "The wrong day: martedì or mercoledì?",
            "The wrong date: il 5 or il 15?",
            "The wrong hour: sette or diciassette?",
            "Repeat it back: Giovedì 15, alle 19."
          ]
        }
      },
      {
        "check": {
          "ask": "A friend writes: “Ci vediamo giovedì 15, alle 17.” You meant 7 PM. What do you reply?",
          "replies": [
            "Perfetto, alle cinque.",
            "Scusa: alle diciannove, non alle diciassette.",
            "Alle sette di mattina?"
          ],
          "right": 1,
          "why": "7 PM is alle diciannove. Alle diciassette is 5 PM. Naming both numbers makes the correction clear."
        }
      },
      {
        "say": "At the bar a sign may say ogni venerdì, every Friday. And a friend may ask A che ora?, at what time. Answer with alle and the hour."
      },
      {
        "lab": {
          "title": "Fix a plan over coffee",
          "at": 1,
          "intro": "Come to the espresso bar. Beppe has a chalkboard with a plan on it, and you want to invite a friend. Let us fix it properly.",
          "steps": [
            {
              "do": "Read the chalkboard",
              "see": "The board says: “Aperitivo ogni venerdì, ore 18:30.” Beppe smiles: “Ogni venerdì! Vieni?”"
            },
            {
              "do": "Read the time",
              "ask": "“Ore 18:30.” What time is that?",
              "replies": [
                "Half past six in the evening",
                "Half past eight",
                "Six in the morning"
              ],
              "right": 0,
              "why": "Diciotto e trenta is 6:30 PM. Take twelve off the hours of the 24-hour clock: 18 − 12 = 6."
            },
            {
              "do": "Invite your friend",
              "see": "You say: “Ti va di venire all’aperitivo venerdì?” Your friend answers: “Volentieri! A che ora?”"
            },
            {
              "do": "Answer “A che ora?”",
              "ask": "Your friend asks at what time. What do you say?",
              "replies": [
                "Alle sei e mezza.",
                "Venerdì.",
                "Al bar."
              ],
              "right": 0,
              "why": "A che ora asks for the hour, so the answer starts with alle: alle sei e mezza, at half past six."
            },
            {
              "do": "Confirm the plan",
              "see": "You say: “Allora ci vediamo venerdì alle diciotto e trenta.” Beppe waves: “A venerdì!”"
            }
          ],
          "record": "Write an invitation in Italian with a day, a date and a time.",
          "after": "Day, date and time, said back. That is how plans get kept."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: Tomorrow I’m going out with friends.",
          "accept": [
            "Domani esco con gli amici.",
            "Domani esco con degli amici.",
          "Domani esco con amici."
          ],
          "hint": "Uscire: io esco."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: Do you feel like going to the cinema on Saturday?",
          "accept": [
            "Ti va di andare al cinema sabato?",
            "Sabato ti va di andare al cinema?"
          ],
          "hint": "Ti va di + the infinitive."
        }
      },
      {
        "listen": {
          "text": "Ci vediamo martedì alle sei e mezza.",
          "ask": "When will you meet?",
          "replies": [
            "Tuesday at 6:30",
            "Thursday at 6:30",
            "Tuesday at 6:00"
          ],
          "right": 0,
          "why": "Martedì is Tuesday, and alle sei e mezza is half past six."
        }
      },
      {
        "explain": {
          "ask": "Explain how to invite someone and, if they refuse, keep the plan alive.",
          "look": [
            "ti va",
            "purtroppo",
            "ma"
          ],
          "model": "Say Ti va di plus an infinitive, with a day and a time. A refusal is Purtroppo non posso, then ma and another day: Sabato no, ma domenica sì."
        }
      },
      {
        "pause": "Domande? Any questions about dates, times or invitations? Ask me, hold V to talk or type it."
      },
      {
        "say": "Next time we practice the three big verbs in real requests. Before then, plan one real thing for your week, and write it out in Italian."
      }
    ],
    "recap": [
      "Say a plan as day, date, time: giovedì quindici maggio, alle sette. The first is il primo; the rest use plain numbers.",
      "The present does the work of the future: Sabato vado al mercato. Timetables use the 24-hour clock.",
      "Invite with Ti va di… or Le va di…; answer Volentieri, Purtroppo non posso, or Forse, and offer another day.",
      "Repeat the plan back to catch a wrong day, date or hour."
    ],
    "words": [
      {
        "term": "il primo",
        "means": "the first (of the month)",
        "say": "eel PREE-moh"
      },
      {
        "term": "ogni",
        "means": "every",
        "say": "OH-nyee"
      },
      {
        "term": "a che ora?",
        "means": "at what time?",
        "say": "ah keh OH-rah"
      },
      {
        "term": "alle diciannove",
        "means": "at 7 PM",
        "say": "AHL-leh dee-chahn-NOH-veh"
      },
      {
        "term": "forse",
        "means": "maybe",
        "say": "FOHR-seh"
      },
      {
        "term": "ti faccio sapere",
        "means": "I’ll let you know",
        "say": "tee FAHT-choh sah-PEH-reh"
      },
      {
        "term": "che bella idea",
        "means": "what a nice idea",
        "say": "keh BEHL-lah ee-DEH-ah"
      },
      {
        "term": "lunedì",
        "means": "Monday",
        "say": "loo-neh-DEE"
      },
      {
        "term": "martedì",
        "means": "Tuesday",
        "say": "mahr-teh-DEE"
      },
      {
        "term": "giovedì",
        "means": "Thursday",
        "say": "joh-veh-DEE"
      }
    ],
    "homework": {
      "deed": "Plan a real week in Italian and send one invitation",
      "how": "1. Open your calendar and pick three real plans for next week.\n2. Write each in Italian as day, date and time, for example: giovedì quindici maggio, alle sette.\n3. Write one invitation using Ti va di… for a real friend, family member or study partner, and send it as a message (in English if they do not speak Italian, with your Italian line added).\n4. Keep the page or a screenshot of the message."
    }
  },
  {
    "id": "ital103-8",
    "title": "Practice: want, can and must in real requests",
    "minutes": 13,
    "goals": [
      "Use all six forms of volere, potere and dovere",
      "Make a polite request or ask permission with può and posso",
      "Give a reason with perché and soften a no with ma"
    ],
    "steps": [
      {
        "say": "Buongiorno! In lesson 4 you met three verbs, mostly in the I form. Today you use all six forms, and make real requests with them.",
        "board": {
          "title": "ITAL 103 · Lesson 8: Practice",
          "lines": [
            "All six forms of three verbs",
            "Requests: può…? posso…?",
            "Reasons: perché, ma",
            "Needs: ho bisogno di"
          ]
        }
      },
      {
        "say": "These verbs are irregular, but you can learn them as a block. Say each row aloud until it runs on its own, from io to loro.",
        "board": {
          "title": "volere · potere · dovere",
          "lines": [
            "voglio · vuoi · vuole · vogliamo · volete · vogliono",
            "posso · puoi · può · possiamo · potete · possono",
            "devo · devi · deve · dobbiamo · dovete · devono"
          ]
        }
      },
      {
        "say": "Voi is the easy one: it keeps the infinitive’s stem, so volete, potete, dovete. The rest you learn by ear, and the io and loro rows are the oddest."
      },
      {
        "say": "Remember tu and Lei. With a friend: puoi, vuoi, devi. With a stranger: può, vuole, deve. It is the same verb as he or she, used politely."
      },
      {
        "phrase": {
          "text": "Che cosa volete fare stasera?",
          "say": "keh KOH-zah voh-LEH-teh FAH-reh stah-SEH-rah",
          "means": "What do you want to do tonight?"
        }
      },
      {
        "speak": {
          "text": "Ho bisogno di aiuto.",
          "say": "OH bee-ZOH-nyoh dee ah-YOO-toh",
          "means": "I need help."
        }
      },
      {
        "speak": {
          "text": "Possiamo pagare alla cassa?",
          "say": "pohs-SYAH-moh pah-GAH-reh AHL-lah KAHS-sah",
          "means": "Can we pay at the register?"
        }
      },
      {
        "check": {
          "ask": "Choose the right form: “Loro ___ venire domani.” (they want to)",
          "replies": [
            "vuole",
            "vogliamo",
            "vogliono"
          ],
          "right": 2,
          "why": "Loro takes the -ono form: vogliono. Vuole is he or she, and vogliamo is we."
        }
      },
      {
        "say": "Now requests. Può ripetere? is the polite can you. Posso asks permission for yourself: Posso entrare? Può aiutarmi? is can you help me.",
        "board": {
          "title": "Polite requests",
          "lines": [
            "Può ripetere, per favore?",
            "Può aiutarmi? (can you help me?)",
            "Posso entrare? (may I?)",
            "Posso pagare con la carta?"
          ]
        }
      },
      {
        "say": "Notice aiutarmi. The little word mi attaches to the end of the infinitive, which drops its final e: aiutare, aiutarmi. Same with aiutarla, help you."
      },
      {
        "phrase": {
          "text": "Può aiutarmi, per favore?",
          "say": "PWOH ah-yoo-TAHR-mee pehr fah-VOH-reh",
          "means": "Can you help me, please?"
        }
      },
      {
        "phrase": {
          "text": "Posso entrare?",
          "say": "POHS-soh ehn-TRAH-reh",
          "means": "May I come in?"
        }
      },
      {
        "speak": {
          "text": "Può ripetere, per favore?",
          "say": "PWOH ree-PEH-teh-reh pehr fah-VOH-reh",
          "means": "Can you repeat that, please?"
        }
      },
      {
        "say": "Dovere says must. But ho bisogno di says I need, and it is gentler. Ho bisogno di aiuto. Ho bisogno di un caffè. Use it before a noun."
      },
      {
        "phrase": {
          "text": "Ho bisogno di aiuto.",
          "say": "OH bee-ZOH-nyoh dee ah-YOO-toh",
          "means": "I need help."
        }
      },
      {
        "say": "One rule for all three verbs: the second verb stays in the infinitive. Devo andare, non posso venire, voglio mangiare. Never conjugate both verbs."
      },
      {
        "say": "For what is allowed in general, Italian says si può. Si può entrare? means may one come in? Non si può means it is not allowed."
      },
      {
        "say": "Voglio can sound blunt in a shop. Vorrei, I would like, is softer, and Italians use it all the time: Vorrei un caffè, per favore."
      },
      {
        "say": "Reasons: perché means because, and also why. And ma means but. A short reason is a full answer: devo lavorare says everything you need.",
        "board": {
          "title": "Reasons",
          "lines": [
            "Non posso, perché devo studiare.",
            "Vorrei venire, ma devo lavorare.",
            "Perché? — Perché ho un impegno.",
            "Mi dispiace, ma non posso. (I’m sorry, but…)"
          ]
        }
      },
      {
        "check": {
          "ask": "Which sentence means “I can’t come because I have to work”?",
          "replies": [
            "Non posso venire ma devo lavorare.",
            "Non devo venire perché posso lavorare.",
            "Non posso venire perché devo lavorare."
          ],
          "right": 2,
          "why": "Perché gives the reason, and the verbs match the meaning: posso for can, devo for have to. Ma means but, which changes the sense."
        }
      },
      {
        "solve": {
          "title": "The right form",
          "prompt": "Write the form of dovere for noi (we have to), one word.",
          "answer": "dobbiamo",
          "after": "Dobbiamo. That is the form you hear in every household and every office.",
          "hints": [
            "Dovere is irregular for noi.",
            "The stem changes to dobb-.",
            "Dobb- plus the ending -iamo."
          ],
          "solution": "Noi dobbiamo: dobb- plus -iamo. Dovere: devo, devi, deve, dobbiamo, dovete, devono."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: We can’t come tomorrow because we have to work.",
          "accept": [
            "Domani non possiamo venire perché dobbiamo lavorare.",
            "Non possiamo venire domani perché dobbiamo lavorare."
          ],
          "hint": "Possiamo… perché dobbiamo…"
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: May I pay by card?",
          "accept": [
            "Posso pagare con la carta?"
          ],
          "hint": "Posso plus the infinitive."
        }
      },
      {
        "listen": {
          "text": "Deve aspettare un momento.",
          "ask": "What does the person tell you?",
          "replies": [
            "You can leave now",
            "You may wait here",
            "You must wait a moment"
          ],
          "right": 2,
          "why": "Deve is must, and aspettare is to wait. Deve aspettare un momento is you must wait a moment."
        }
      },
      {
        "note": {
          "prompt": "Write three requests you could make in a shop or office, using posso or può.",
          "example": "Posso pagare con la carta? Può ripetere, per favore?"
        }
      },
      {
        "pause": "Domande? Any questions about the six forms, requests or reasons? Ask me, hold V to talk or type it."
      },
      {
        "say": "Next unit you use all of this on the job. Before then, say each row of the three verbs aloud once a day, io to loro, for three days."
      }
    ],
    "recap": [
      "Volere, potere and dovere in full: voglio, vuoi, vuole, vogliamo, volete, vogliono, and the same pattern for posso and devo.",
      "Ask politely: Può ripetere? Può aiutarmi? Posso entrare? The little word mi attaches to the infinitive.",
      "Ho bisogno di means I need, before a noun: Ho bisogno di aiuto.",
      "Give a reason with perché, soften with ma: Mi dispiace, ma non posso, perché devo lavorare."
    ],
    "words": [
      {
        "term": "volete",
        "means": "you (plural) want",
        "say": "voh-LEH-teh"
      },
      {
        "term": "vogliono",
        "means": "they want",
        "say": "VOH-lyoh-noh"
      },
      {
        "term": "possono",
        "means": "they can",
        "say": "POHS-soh-noh"
      },
      {
        "term": "dobbiamo",
        "means": "we have to",
        "say": "dohb-BYAH-moh"
      },
      {
        "term": "devono",
        "means": "they have to",
        "say": "DEH-voh-noh"
      },
      {
        "term": "ho bisogno di",
        "means": "I need",
        "say": "OH bee-ZOH-nyoh dee"
      },
      {
        "term": "perché",
        "means": "because, why",
        "say": "pehr-KEH"
      },
      {
        "term": "ma",
        "means": "but",
        "say": "MAH"
      },
      {
        "term": "aspettare",
        "means": "to wait",
        "say": "ah-speht-TAH-reh"
      },
      {
        "term": "un momento",
        "means": "a moment",
        "say": "oon moh-MEHN-toh"
      }
    ],
    "homework": {
      "deed": "Write and say six real requests with the three big verbs in Italian",
      "how": "1. Write down six things you might ask or say on a real errand: two with posso or può, two with devo or dobbiamo, and two with vorrei or voglio.\n2. Write a reason for two of them using perché.\n3. Say each sentence aloud twice. Record yourself on your phone if you can.\n4. Check each verb form against the table in your notes. Keep the page or the recording."
    }
  },
  {
    "id": "ital103-9",
    "title": "On the job: serving an Italian-speaking customer",
    "minutes": 13,
    "goals": [
      "Greet, serve, total and give change to a customer in polite Italian",
      "Ask about allergies and know when to say you are not sure",
      "Write a short handoff note for the next person on shift"
    ],
    "steps": [
      {
        "say": "Buongiorno! Unit 3 is Italian at work. Today you work a counter, the way people do in cafés, gift shops and market stalls.",
        "board": {
          "title": "ITAL 103 · Lesson 9: On the Job",
          "lines": [
            "A weekend shift at the counter",
            "Greeting and serving with Lei",
            "Total, change, receipt",
            "Allergies: ask, never guess"
          ]
        }
      },
      {
        "say": "Picture a small café in an American city. It is Saturday, and an Italian-speaking family comes in. You are the one behind the counter."
      },
      {
        "say": "Open warmly, then ask what they want. Use Lei: customers are strangers. Che cosa desidera? or Posso aiutarla? are the usual lines.",
        "board": {
          "title": "At the counter",
          "lines": [
            "Buongiorno! Che cosa desidera?",
            "Posso aiutarla?",
            "Altro? · Basta così?",
            "Contanti o carta?"
          ]
        }
      },
      {
        "phrase": {
          "text": "Che cosa desidera?",
          "say": "keh KOH-zah deh-ZEE-deh-rah",
          "means": "What would you like?"
        }
      },
      {
        "say": "Say the total clearly, in two parts, euros then cents: Sono otto euro e cinquanta. Then ask how they pay: Contanti o carta?"
      },
      {
        "speak": {
          "text": "Sono otto euro e cinquanta.",
          "say": "SOH-noh OHT-toh EH-oo-roh eh cheen-KWAHN-tah",
          "means": "It is eight euros fifty."
        }
      },
      {
        "say": "Cash: count the change back to the customer, out loud. Name what you received, then hand back the rest, and offer a receipt.",
        "board": {
          "title": "Change and receipt",
          "lines": [
            "Dieci euro. Ecco il resto: un euro e cinquanta.",
            "Vuole la ricevuta?",
            "Ecco a lei. (Here you are.)",
            "Grazie, arrivederci! Buona giornata!"
          ]
        }
      },
      {
        "speak": {
          "text": "Vuole la ricevuta?",
          "say": "VWOH-leh lah ree-cheh-VOO-tah",
          "means": "Would you like the receipt?"
        }
      },
      {
        "check": {
          "ask": "A customer pays with a 10 euro note for an 8,50 € order. How much change do you hand back?",
          "replies": [
            "1,50 €",
            "2,50 €",
            "1,05 €"
          ],
          "right": 0,
          "why": "10 minus 8,50 is 1,50: un euro e cinquanta. Say the amount aloud as you count it out."
        }
      },
      {
        "say": "Food work has one rule above all: never guess about allergies. Ask Ha qualche allergia? If you do not know what is in something, say so and ask.",
        "board": {
          "title": "Allergies",
          "lines": [
            "Ha qualche allergia?",
            "Contiene noci? (Does it contain nuts?)",
            "Non so. Chiedo al responsabile.",
            "Never guess. Ask the manager."
          ]
        }
      },
      {
        "phrase": {
          "text": "Ha qualche allergia?",
          "say": "AH kwahl-KEH ahl-lehr-JEE-ah",
          "means": "Do you have any allergies?"
        }
      },
      {
        "speak": {
          "text": "Non so. Chiedo al responsabile.",
          "say": "NOHN SOH. KYEH-doh ahl reh-spohn-SAH-bee-leh",
          "means": "I don’t know. I’ll ask the manager."
        }
      },
      {
        "check": {
          "ask": "A customer asks if a pastry has nuts. You are not sure. What do you say?",
          "replies": [
            "Sì, forse un po’.",
            "No, tranquilla.",
            "Non so. Chiedo al responsabile."
          ],
          "right": 2,
          "why": "With an allergy, a wrong answer can hurt someone. Say you do not know and ask the person who does."
        }
      },
      {
        "phrase": {
          "text": "Contanti o carta?",
          "say": "kohn-TAHN-tee oh KAHR-tah",
          "means": "Cash or card?"
        }
      },
      {
        "phrase": {
          "text": "Ecco il resto.",
          "say": "EHK-koh eel REH-stoh",
          "means": "Here is your change."
        }
      },
      {
        "say": "Prices must be right. If the sign and the till disagree, do not argue: tell the customer, and ask your manager. Honesty keeps customers."
      },
      {
        "say": "Tone matters as much as words. A smile and a calm voice are part of the job, and customers hear both, even when they miss a word."
      },
      {
        "say": "Customers who are still learning English will thank you for slow, clear Italian. Smile, speak slowly, and point. Gestures help."
      },
      {
        "say": "Always end the same way: Grazie, arrivederci! Buona giornata! And use Lei with adults. A child you can greet with tu: Ciao! Che cosa vuoi?"
      },
      {
        "say": "At the end of a shift, you leave a handoff note. It says what happened, what is left, and what needs a decision. Keep it short and factual.",
        "board": {
          "title": "A handoff note",
          "lines": [
            "Sat. morning shift · Giulia",
            "Italian family, four people: coffee and cornetti",
            "Asked about nuts: I checked with Marco",
            "Open: the nut-free list needs updating"
          ]
        }
      },
      {
        "lab": {
          "title": "Be the seller at the stall",
          "at": 2,
          "intro": "Come to the market stall. Signora Ornella lets you work her side today. A customer is waiting.",
          "steps": [
            {
              "do": "Greet the customer",
              "see": "You say: “Buongiorno! Che cosa desidera?” The customer: “Un chilo di pomodori e mezzo chilo di limoni, per favore.”"
            },
            {
              "do": "Work out the total",
              "ask": "Tomatoes are 3 € a kilo, lemons 2 € a kilo. A kilo of tomatoes and half a kilo of lemons. What is the total?",
              "replies": [
                "4 €",
                "5 €",
                "7 €"
              ],
              "right": 0,
              "why": "Tomatoes 3 €, plus half a kilo of lemons, half of 2 €, which is 1 €. The total is 4 €: quattro euro."
            },
            {
              "do": "Say the total",
              "see": "You say: “Sono quattro euro.” The customer hands you a 5 euro note."
            },
            {
              "do": "Give the change",
              "ask": "The customer gave you 5 € for a 4 € order. What change do you give?",
              "replies": [
                "Due euro",
                "Un euro",
                "Cinquanta centesimi"
              ],
              "right": 1,
              "why": "5 minus 4 is 1: un euro. Count it back aloud."
            },
            {
              "do": "Close politely",
              "see": "You say: “Ecco il resto. Grazie, buona giornata!” The customer: “Grazie, arrivederci!” Ornella nods: “Bene!”"
            }
          ],
          "record": "Write a three-line handoff note about this sale for the next shift.",
          "after": "You served a customer in Italian and kept the books straight."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: What would you like? (to a stranger)",
          "accept": [
            "Che cosa desidera?",
            "Cosa desidera?"
          ],
          "hint": "Desidera is the Lei form."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: Do you pay in cash or by card?",
          "accept": [
            "Paga in contanti o con la carta?",
            "Contanti o carta?",
            "Paga con contanti o con la carta?"
          ],
          "hint": "The Lei verb is paga."
        }
      },
      {
        "listen": {
          "text": "Vorrei due cornetti e un caffè, per favore.",
          "ask": "What does the customer want?",
          "replies": [
            "Two coffees",
            "A croissant and two coffees",
            "Two croissants and a coffee"
          ],
          "right": 2,
          "why": "Due cornetti is two croissants, and un caffè is one coffee."
        }
      },
      {
        "explain": {
          "ask": "Explain how you serve a customer in Italian and what you do when you are unsure about an allergy.",
          "look": [
            "Lei",
            "allergia",
            "responsabile"
          ],
          "model": "Greet with Buongiorno and ask Che cosa desidera?, using Lei. Give the total and change aloud. If you are unsure about an allergy, say Non so and ask the manager. Never guess."
        }
      },
      {
        "pause": "Domande? Any questions about serving customers, allergies or the handoff note? Ask me, hold V to talk or type it."
      },
      {
        "say": "Next time you help a visitor who is lost. Before then, say the counter sequence aloud, from Buongiorno to arrivederci, with a real price."
      }
    ],
    "recap": [
      "At the counter use Lei: Che cosa desidera? Posso aiutarla? Altro? Say the total in two parts, and count the change back aloud.",
      "Offer the receipt: Vuole la ricevuta? End with Grazie, arrivederci! Buona giornata!",
      "About allergies, never guess. Ask Ha qualche allergia? and, if you are unsure, say Non so, chiedo al responsabile.",
      "A handoff note is short and factual: what happened, what is left, and what needs a decision."
    ],
    "words": [
      {
        "term": "desiderare",
        "means": "to wish, to want (shop)",
        "say": "deh-zee-deh-RAH-reh"
      },
      {
        "term": "la ricevuta",
        "means": "the receipt",
        "say": "lah ree-cheh-VOO-tah"
      },
      {
        "term": "il cliente",
        "means": "the customer",
        "say": "eel klee-EHN-teh"
      },
      {
        "term": "il responsabile",
        "means": "the manager",
        "say": "eel reh-spohn-SAH-bee-leh"
      },
      {
        "term": "l’allergia",
        "means": "the allergy",
        "say": "lahl-lehr-JEE-ah"
      },
      {
        "term": "il cornetto",
        "means": "the croissant",
        "say": "eel kohr-NEHT-toh"
      },
      {
        "term": "le noci",
        "means": "the nuts",
        "say": "leh NOH-chee"
      },
      {
        "term": "ecco a lei",
        "means": "here you are",
        "say": "EHK-koh ah LEH-ee"
      },
      {
        "term": "chiedere",
        "means": "to ask",
        "say": "KYEH-deh-reh"
      },
      {
        "term": "buona giornata",
        "means": "have a good day",
        "say": "BWOH-nah johr-NAH-tah"
      }
    ],
    "homework": {
      "deed": "Role-play a counter sale in Italian and write a handoff note",
      "how": "1. Pick a real small business you know (a café, a bookstore, a stall) and write a price list of five items in euros.\n2. Write a six-line dialogue in Italian: greeting, order, total, payment, change, goodbye. Use Lei and at least one question about allergies.\n3. Say it aloud, playing both parts. Record it on your phone if you can.\n4. Write a three-line handoff note in English about the sale. Keep the page and the recording."
    }
  },
  {
    "id": "ital103-10",
    "title": "On the job: helping a lost visitor find the way",
    "minutes": 13,
    "goals": [
      "Understand a visitor’s question and answer with a landmark, steps and a time",
      "Admit when you are not sure and check the map instead of guessing",
      "Write a short directions card that a visitor can follow"
    ],
    "steps": [
      {
        "say": "Buongiorno! Today you work a visitor desk, the kind you find at festivals, museums and hotels. Your job: help someone find the way.",
        "board": {
          "title": "ITAL 103 · Lesson 10: On the Job",
          "lines": [
            "A visitor desk",
            "Understand the question, then answer",
            "Short steps, a landmark, a time",
            "Write a directions card"
          ]
        }
      },
      {
        "say": "You volunteer at an information desk at an Italian festival. A visitor holds out her phone: Mi scusi, cerco il museo. I am looking for the museum."
      },
      {
        "say": "Listen for the place first. Cerco means I am looking for. You may also hear Dov’è? or C’è…? and, always, È lontano? Is it far?",
        "board": {
          "title": "The visitor asks",
          "lines": [
            "Mi scusi, cerco il museo.",
            "Dov’è la stazione?",
            "C’è una farmacia qui vicino?",
            "È lontano? (Is it far?)"
          ]
        }
      },
      {
        "phrase": {
          "text": "Mi scusi, cerco il museo.",
          "say": "mee SKOO-zee CHEHR-koh eel moo-ZEH-oh",
          "means": "Excuse me, I’m looking for the museum."
        }
      },
      {
        "say": "Your answer has three parts: where you are now, the steps, and the time it takes. Point at the map as you say it.",
        "board": {
          "title": "Your answer",
          "lines": [
            "Siamo qui, davanti alla chiesa.",
            "Vada dritto fino alla piazza.",
            "Giri a destra, poi prenda la prima a sinistra.",
            "Il museo è a dieci minuti a piedi."
          ]
        }
      },
      {
        "phrase": {
          "text": "Vada dritto fino alla piazza.",
          "say": "VAH-dah DREET-toh FEE-noh AHL-lah PYAHT-tsah",
          "means": "Go straight as far as the square."
        }
      },
      {
        "say": "Name landmarks a person can really see: a church, a fountain, a bank. Directions like turn after 200 meters are hard to follow on foot."
      },
      {
        "speak": {
          "text": "Siamo qui, davanti alla chiesa.",
          "say": "SYAH-moh KWEE, dah-VAHN-tee AHL-lah KYEH-zah",
          "means": "We are here, in front of the church."
        }
      },
      {
        "say": "For a crossing, l’incrocio is masculine: il primo incrocio, il secondo incrocio. For a street it is la prima, la seconda. Match the noun."
      },
      {
        "say": "If you do not know, say so: Non lo so. Then check the map. A confident wrong answer sends a stranger the wrong way, and that is worse than a pause."
      },
      {
        "phrase": {
          "text": "Non lo so. Controllo la mappa.",
          "say": "nohn loh SOH. kohn-TROHL-loh lah MAHP-pah",
          "means": "I don’t know. I’ll check the map."
        }
      },
      {
        "check": {
          "ask": "You are not sure where the pharmacy is. What do you say?",
          "replies": [
            "Vada dritto, è lì.",
            "Non c’è nessuna farmacia.",
            "Non lo so. Controllo la mappa."
          ],
          "right": 2,
          "why": "Saying you will check is honest and helpful. A guess could send the visitor the wrong way."
        }
      },
      {
        "say": "Ask what the visitor needs. Some people use a wheelchair or push a stroller, and for them the shortest route may be the wrong one.",
        "board": {
          "title": "Needs on the way",
          "lines": [
            "Vuole andare a piedi o in autobus?",
            "Ha bisogno di un percorso senza scale?",
            "C’è l’ascensore? (Is there a lift?)",
            "Le scale sono a destra."
          ]
        }
      },
      {
        "phrase": {
          "text": "Ha bisogno di un percorso senza scale?",
          "say": "AH bee-ZOH-nyoh dee oon pehr-KOHR-soh SEHN-tsah SKAH-leh",
          "means": "Do you need a route without stairs?"
        }
      },
      {
        "say": "Check understanding: Ha capito? If she looks unsure, repeat the route slowly, or write it down. A small written card beats a long speech."
      },
      {
        "speak": {
          "text": "Il museo è a dieci minuti a piedi.",
          "say": "eel moo-ZEH-oh EH ah DYEH-chee mee-NOO-tee ah PYEH-dee",
          "means": "The museum is ten minutes on foot."
        }
      },
      {
        "say": "When she says Grazie mille, answer Prego! It means you are welcome. It is also what you say when you hand something over: Prego, ecco la mappa."
      },
      {
        "speak": {
          "text": "Ha capito? Scrivo la strada.",
          "say": "AH kah-PEE-toh. SKREE-voh lah STRAH-dah",
          "means": "Did you understand? I’ll write the route."
        }
      },
      {
        "say": "A good card has the destination at the top, so the visitor can show it to others, then three short steps at most, a landmark, and the time.",
        "board": {
          "title": "A directions card",
          "lines": [
            "Museo civico",
            "1  Dritto fino alla piazza",
            "2  A destra, poi la prima a sinistra",
            "3  Davanti alla fontana · 10 min"
          ]
        }
      },
      {
        "check": {
          "ask": "Which card helps a visitor most?",
          "replies": [
            "Only the street name",
            "A page of long sentences",
            "Three short numbered steps and the time"
          ],
          "right": 2,
          "why": "Short numbered steps with a landmark and a time are easy to follow on the move. Long text and bare names are not."
        }
      },
      {
        "solve": {
          "title": "Walking time",
          "prompt": "The museum is 600 meters away. The visitor walks slowly, about 60 meters a minute. How many minutes should you tell her?",
          "answer": 10,
          "unit": "minutes",
          "after": "Dieci minuti a piedi. Always answer with the visitor’s pace.",
          "hints": [
            "Divide the distance by the visitor’s speed.",
            "600 meters at 60 meters a minute.",
            "600 ÷ 60."
          ],
          "solution": "600 ÷ 60 = 10. Tell her: è a dieci minuti a piedi. Use the visitor’s pace, not your own."
        }
      },
      {
        "lab": {
          "title": "Answer a visitor at the map",
          "at": 0,
          "intro": "Come to the demonstration table. The wall map is our festival map. A visitor is asking for the station. Let us answer properly.",
          "steps": [
            {
              "do": "Hear the question",
              "see": "A visitor says: “Mi scusi, cerco la stazione.” On the map the station lies straight ahead, then right at the second crossing."
            },
            {
              "do": "Choose the route",
              "ask": "Which route is right?",
              "replies": [
                "Vada dritto, al secondo incrocio giri a destra.",
                "Giri a destra, poi vada dritto fino al semaforo.",
                "Giri a sinistra al primo incrocio."
              ],
              "right": 0,
              "why": "Dritto first, then right at the second crossing: al secondo incrocio giri a destra."
            },
            {
              "do": "Say the time",
              "see": "You say: “È a dieci minuti a piedi.” The visitor smiles: “Grazie mille!”"
            },
            {
              "do": "Check understanding",
              "ask": "You want to be sure she understood. What do you ask?",
              "replies": [
                "Quanto costa?",
                "Posso aiutarla?",
                "Ha capito?"
              ],
              "right": 2,
              "why": "Ha capito? means did you understand? It is the question that closes the job."
            }
          ],
          "record": "Write a card for a visitor looking for the station: start, three steps and the time.",
          "after": "Question, answer, check. That is the whole job at a visitor desk."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: Excuse me, I’m looking for the station.",
          "accept": [
            "Mi scusi, cerco la stazione.",
            "Scusi, cerco la stazione."
          ],
          "hint": "Cerco means I’m looking for."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: It is ten minutes on foot.",
          "accept": [
            "È a dieci minuti a piedi.",
            "Sono dieci minuti a piedi."
          ],
          "hint": "Give the distance in minutes."
        }
      },
      {
        "listen": {
          "text": "Vada dritto, poi giri a destra davanti alla chiesa.",
          "ask": "Where do you turn right?",
          "replies": [
            "At the corner",
            "After the church",
            "In front of the church"
          ],
          "right": 2,
          "why": "Davanti alla chiesa means in front of the church. You turn right there."
        }
      },
      {
        "note": {
          "prompt": "Write a three-step directions card in Italian for a real place near you, such as your school or a shop.",
          "example": "Dritto fino alla piazza. A destra. La biblioteca è accanto alla banca."
        }
      },
      {
        "pause": "Domande? Any questions about answering a visitor or writing the card? Ask me, hold V to talk or type it."
      },
      {
        "say": "Next time you take bookings and messages. Before then, give a friend directions to a real place in your town, in Italian."
      }
    ],
    "recap": [
      "Listen for the place: cerco is I am looking for. Answer with where you are, the steps, and the time on foot.",
      "If you are not sure, say Non lo so, controllo la mappa. Never guess.",
      "Ask what the visitor needs: Ha bisogno di un percorso senza scale?",
      "Write a short card: the destination, three steps, a landmark and the time. Then ask Ha capito?"
    ],
    "words": [
      {
        "term": "cerco",
        "means": "I’m looking for",
        "say": "CHEHR-koh"
      },
      {
        "term": "siamo qui",
        "means": "we are here",
        "say": "SYAH-moh KWEE"
      },
      {
        "term": "è lontano?",
        "means": "is it far?",
        "say": "EH lohn-TAH-noh"
      },
      {
        "term": "la mappa",
        "means": "the map",
        "say": "lah MAHP-pah"
      },
      {
        "term": "il percorso",
        "means": "the route",
        "say": "eel pehr-KOHR-soh"
      },
      {
        "term": "senza scale",
        "means": "without stairs",
        "say": "SEHN-tsah SKAH-leh"
      },
      {
        "term": "l’ascensore",
        "means": "the lift, elevator",
        "say": "lah-shehn-SOH-reh"
      },
      {
        "term": "la fontana",
        "means": "the fountain",
        "say": "lah fohn-TAH-nah"
      },
      {
        "term": "il museo",
        "means": "the museum",
        "say": "eel moo-ZEH-oh"
      },
      {
        "term": "controllare",
        "means": "to check",
        "say": "kohn-troh-LAH-reh"
      }
    ],
    "homework": {
      "deed": "Write a three-step directions card in Italian for a real route",
      "how": "1. Choose a real route near you that takes about ten minutes on foot, for example from the library to a café.\n2. Open a map and check the route and the walking time.\n3. Write a directions card in Italian: the destination at the top, three steps, one landmark, and the time.\n4. Say it aloud as if to a visitor, then ask Ha capito? Keep the card to show.",
      "link": "https://www.google.com/maps"
    }
  },
  {
    "id": "ital103-11",
    "title": "On the job: taking and changing bookings",
    "minutes": 13,
    "goals": [
      "Take a booking by phone or message with the four facts: name, date, time, people",
      "Spell a name with Italian city names and confirm the booking back",
      "Write a short confirmation message with the right polite opening and close"
    ],
    "steps": [
      {
        "say": "Buongiorno! Today you take bookings, the quiet backbone of restaurants, tour offices and language schools. A booking is a small contract.",
        "board": {
          "title": "ITAL 103 · Lesson 11: On the Job",
          "lines": [
            "Taking a booking",
            "Spelling a name aloud",
            "Confirming and changing it",
            "A short confirmation message"
          ]
        }
      },
      {
        "say": "You work at a small trattoria. The phone rings and a caller says: Vorrei prenotare un tavolo per quattro persone sabato alle venti."
      },
      {
        "phrase": {
          "text": "Vorrei prenotare un tavolo per quattro.",
          "say": "vohr-REH-ee preh-noh-TAH-reh oon TAH-voh-loh pehr KWAHT-troh",
          "means": "I’d like to book a table for four."
        }
      },
      {
        "say": "Every booking needs four facts: the name, the date and the time, how many people, and a way to reach them. Without all four it is not a booking.",
        "board": {
          "title": "The four facts",
          "lines": [
            "Il nome: a che nome?",
            "La data e l’ora: sabato 14, alle 20",
            "Quante persone: per quattro",
            "Un contatto: il numero di telefono"
          ]
        }
      },
      {
        "say": "Names are hard to hear. Italians spell with city names: R come Roma, O come Otranto, S come Savona, I come Imola. Rossi is R-O-S-S-I.",
        "board": {
          "title": "Spelling a name",
          "lines": [
            "Come si scrive? (How do you spell it?)",
            "R come Roma · O come Otranto",
            "S come Savona · I come Imola",
            "B come Bologna · A come Ancona"
          ]
        }
      },
      {
        "phrase": {
          "text": "Come si scrive?",
          "say": "KOH-meh see SKREE-veh",
          "means": "How do you spell it?"
        }
      },
      {
        "phrase": {
          "text": "Per quante persone?",
          "say": "pehr KWAHN-teh pehr-SOH-neh",
          "means": "For how many people?"
        }
      },
      {
        "say": "On a phone line small sounds vanish: sette and diciassette, tre and tredici. Say numbers slowly, and repeat them back: alle venti, alle venti."
      },
      {
        "speak": {
          "text": "R come Roma, O come Otranto.",
          "say": "EHR-reh KOH-meh ROH-mah, OH KOH-meh oh-TRAHN-toh",
          "means": "R as in Rome, O as in Otranto."
        }
      },
      {
        "say": "Now answer the caller. If you have room, say Certo, and ask for the details. If you are full, say so kindly, and offer another day.",
        "board": {
          "title": "Answering a booking",
          "lines": [
            "Certo. Per quando?",
            "Per quante persone?",
            "Mi dispiace, siamo al completo.",
            "Va bene venerdì alle venti?"
          ]
        }
      },
      {
        "speak": {
          "text": "Mi dispiace, siamo al completo.",
          "say": "mee dees-PYAH-cheh SYAH-moh ahl kohm-PLEH-toh",
          "means": "I’m sorry, we are full."
        }
      },
      {
        "check": {
          "ask": "The restaurant is full on Saturday. What is a helpful answer?",
          "replies": [
            "Mi dispiace, siamo al completo. Va bene venerdì?",
            "Non c’è posto. Arrivederci.",
            "Certo, sabato alle venti!"
          ],
          "right": 0,
          "why": "Say you are sorry and offer another day. That keeps the customer."
        }
      },
      {
        "say": "Then confirm everything back, in one sentence: Confermo: sabato quattordici, alle venti, per quattro, a nome Rossi. A wrong date costs a meal."
      },
      {
        "speak": {
          "text": "Confermo: sabato alle venti, per quattro.",
          "say": "kohn-FEHR-moh: SAH-bah-toh AHL-leh VEHN-tee pehr KWAHT-troh",
          "means": "I confirm: Saturday at eight, for four."
        }
      },
      {
        "say": "A booking is private. Never share a customer’s name or phone number with anyone who does not need it, and use it only for the booking."
      },
      {
        "say": "To change a booking, use spostare, to move: Devo spostare la prenotazione. Posso spostarla a domenica? Thank them: Grazie per la comprensione."
      },
      {
        "phrase": {
          "text": "Devo spostare la prenotazione.",
          "say": "DEH-voh spoh-STAH-reh lah preh-noh-tah-TSYOH-neh",
          "means": "I have to move the booking."
        }
      },
      {
        "say": "Written messages are slightly more formal. Open with Gentile, which means dear, and a name. Close with Cordiali saluti, kind regards.",
        "board": {
          "title": "A confirmation message",
          "lines": [
            "Gentile signora Rossi,",
            "confermo il tavolo per quattro persone,",
            "sabato 14 maggio alle ore 20.",
            "Cordiali saluti, Giulia · Trattoria Verdi"
          ]
        }
      },
      {
        "say": "With a friend, drop the formality: Ciao Marco, and close with A presto, see you soon. Match the closing to your relationship."
      },
      {
        "check": {
          "ask": "Which closing fits a formal message to a customer?",
          "replies": [
            "Ciao ciao!",
            "A dopo, amico",
            "Cordiali saluti"
          ],
          "right": 2,
          "why": "Cordiali saluti is the standard polite close in Italian business messages. Ciao and A presto belong to friends."
        }
      },
      {
        "solve": {
          "title": "How many tables",
          "prompt": "Tables seat 4 people. A group of 14 wants to book. How many tables do you need?",
          "answer": 4,
          "unit": "tables",
          "after": "Quattro tavoli. Always round up when people have to sit down.",
          "hints": [
            "Divide 14 by 4.",
            "14 ÷ 4 is 3 and a bit.",
            "Three tables hold 12. Two people are left over."
          ],
          "solution": "14 ÷ 4 = 3.5, and you cannot use half a table, so you need 4 tables."
        }
      },
      {
        "lab": {
          "title": "Take a booking at the bar",
          "at": 1,
          "intro": "Come to the espresso bar. Beppe’s phone is ringing, and for today you answer it. A caller wants a table.",
          "steps": [
            {
              "do": "Take the call",
              "see": "You say: “Buongiorno, Trattoria Verdi, posso aiutarla?” A woman answers: “Vorrei prenotare un tavolo per quattro persone sabato alle venti.”"
            },
            {
              "do": "Ask for the name",
              "ask": "What do you ask to get the caller’s name?",
              "replies": [
                "A che nome?",
                "Quanto costa?",
                "Dov’è il tavolo?"
              ],
              "right": 0,
              "why": "A che nome? means in what name? It is the usual way to ask for a booking’s name."
            },
            {
              "do": "Hear the spelling",
              "ask": "She spells: B come Bologna, I come Imola, A come Ancona, N come Napoli, C come Como, H come hotel, I come Imola. What is the name?",
              "replies": [
                "Bianco",
                "Banchi",
                "Bianchi"
              ],
              "right": 2,
              "why": "B-I-A-N-C-H-I is Bianchi. The city names give you the letters."
            },
            {
              "do": "Confirm the booking",
              "see": "You say: “Confermo: sabato alle venti, per quattro, a nome Bianchi.” She answers: “Perfetto, grazie!”"
            }
          ],
          "record": "Write the confirmation message for this booking in Italian, four lines.",
          "after": "Name, date, time and people, said back. Restaurants run on that."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: I’d like to book a table for four.",
          "accept": [
            "Vorrei prenotare un tavolo per quattro.",
            "Vorrei prenotare un tavolo per quattro persone."
          ],
          "hint": "Vorrei plus prenotare."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: Unfortunately we are full on Saturday.",
          "accept": [
            "Purtroppo sabato siamo al completo.",
            "Sabato siamo al completo, purtroppo.",
            "Purtroppo siamo al completo sabato."
          ],
          "hint": "Purtroppo, then the day."
        }
      },
      {
        "listen": {
          "text": "Confermo il tavolo per sei persone domenica alle tredici.",
          "ask": "What is confirmed?",
          "replies": [
            "A table for three on Sunday at 3 PM",
            "A table for six on Saturday at 1 AM",
            "A table for six on Sunday at 1 PM"
          ],
          "right": 2,
          "why": "Sei is six, domenica is Sunday, and tredici is 13: 1 PM."
        }
      },
      {
        "explain": {
          "ask": "Explain what a booking needs, and why you say it back.",
          "look": [
            "name",
            "date",
            "confirm"
          ],
          "model": "A booking needs a name, a date and time, the number of people, and a contact. You say it back so any mistake is found before the customer arrives."
        }
      },
      {
        "pause": "Domande? Any questions about taking bookings, spelling a name or the message? Ask me, hold V to talk or type it."
      },
      {
        "say": "Next time you handle a problem politely. Before then, write a booking message for a real or imagined table, and read it aloud."
      }
    ],
    "recap": [
      "A booking needs four facts: the name (a che nome?), the date and time, how many people, and a contact.",
      "Spell names with city names: R come Roma, O come Otranto. Come si scrive?",
      "If you are full, say Mi dispiace, siamo al completo and offer another day. To move one, Devo spostare la prenotazione.",
      "Open a message with Gentile, close with Cordiali saluti. With friends: Ciao and A presto."
    ],
    "words": [
      {
        "term": "prenotare",
        "means": "to book",
        "say": "preh-noh-TAH-reh"
      },
      {
        "term": "la prenotazione",
        "means": "the booking",
        "say": "lah preh-noh-tah-TSYOH-neh"
      },
      {
        "term": "il tavolo",
        "means": "the table",
        "say": "eel TAH-voh-loh"
      },
      {
        "term": "al completo",
        "means": "full, no room",
        "say": "ahl kohm-PLEH-toh"
      },
      {
        "term": "a che nome?",
        "means": "under what name?",
        "say": "ah keh NOH-meh"
      },
      {
        "term": "come si scrive?",
        "means": "how do you spell it?",
        "say": "KOH-meh see SKREE-veh"
      },
      {
        "term": "confermo",
        "means": "I confirm",
        "say": "kohn-FEHR-moh"
      },
      {
        "term": "spostare",
        "means": "to move, to change",
        "say": "spoh-STAH-reh"
      },
      {
        "term": "gentile",
        "means": "dear (in a letter)",
        "say": "jehn-TEE-leh"
      },
      {
        "term": "cordiali saluti",
        "means": "kind regards",
        "say": "kohr-DYAH-lee sah-LOO-tee"
      },
      {
        "term": "a presto",
        "means": "see you soon",
        "say": "ah PREH-stoh"
      }
    ],
    "homework": {
      "deed": "Write and say a booking dialogue and a confirmation message in Italian",
      "how": "1. Imagine a booking at a restaurant, a tour or a class: choose the name, date, time and number of people.\n2. Write a six-line phone dialogue in Italian: request, name, spelling, date, confirmation, goodbye.\n3. Write the confirmation message in four lines, with Gentile at the top and Cordiali saluti at the end.\n4. Read both aloud, spelling the name with city names. Keep the page."
    }
  },
  {
    "id": "ital103-12",
    "title": "On the job: handling a problem politely",
    "minutes": 13,
    "goals": [
      "Respond to a customer’s problem in four steps: listen, apologize, check, fix or pass on",
      "Say what you can and cannot do without promising too much",
      "Write a factual incident note for a manager"
    ],
    "steps": [
      {
        "say": "Buongiorno! Every job meets problems: the wrong change, a broken item, a mix-up. How you handle them matters more than the mistake itself.",
        "board": {
          "title": "ITAL 103 · Lesson 12: On the Job",
          "lines": [
            "A customer with a problem",
            "Listen, apologize, fix or pass on",
            "What you can promise",
            "An incident note for the manager"
          ]
        }
      },
      {
        "say": "A customer comes back to your counter. She is not angry, only worried: the change is wrong, or the item does not work. Stay calm and kind."
      },
      {
        "say": "There are four steps. Listen to the whole problem. Apologize. Check the facts. Then fix it yourself, or call the person who can.",
        "board": {
          "title": "Four steps",
          "lines": [
            "1  Ascolto. (I listen.)",
            "2  Mi dispiace. (I’m sorry.)",
            "3  Controllo. (I check.)",
            "4  Risolvo, o chiamo il responsabile."
          ]
        }
      },
      {
        "phrase": {
          "text": "Mi dispiace. Controllo subito.",
          "say": "mee dees-PYAH-cheh kohn-TROHL-loh SOO-bee-toh",
          "means": "I’m sorry. I’ll check right away."
        }
      },
      {
        "say": "Customers say the same few things. Learn to hear them fast, and you will know at once which step comes next.",
        "board": {
          "title": "What customers say",
          "lines": [
            "Il resto non è giusto. (The change is wrong.)",
            "Questo non funziona. (This doesn’t work.)",
            "Vorrei restituirlo. (I’d like to return it.)",
            "Vorrei un rimborso. (I’d like a refund.)"
          ]
        }
      },
      {
        "phrase": {
          "text": "Questo non funziona.",
          "say": "KWEH-stoh nohn foon-TSYOH-nah",
          "means": "This doesn’t work."
        }
      },
      {
        "phrase": {
          "text": "Vorrei un rimborso.",
          "say": "vohr-REH-ee oon reem-BOHR-soh",
          "means": "I’d like a refund."
        }
      },
      {
        "phrase": {
          "text": "Il resto non è giusto.",
          "say": "eel REH-stoh nohn EH JOO-stoh",
          "means": "The change is not right."
        }
      },
      {
        "say": "If you made the mistake, say so plainly: Ha ragione, mi scusi. It means you are right, I am sorry. Then fix it. A plain sorry beats an excuse."
      },
      {
        "speak": {
          "text": "Ha ragione, mi scusi.",
          "say": "AH rah-JOH-neh, mee SKOO-zee",
          "means": "You’re right, I’m sorry."
        }
      },
      {
        "say": "Promise only what you can do. A shop has rules, and you may not be allowed to give a refund. Offer the next step instead of just saying no."
      },
      {
        "speak": {
          "text": "Posso chiamare il responsabile.",
          "say": "POHS-soh kyah-MAH-reh eel reh-spohn-SAH-bee-leh",
          "means": "I can call the manager."
        }
      },
      {
        "check": {
          "ask": "A customer wants a refund and has no receipt. Your shop’s rule says no refund without one. What do you say?",
          "replies": [
            "Va bene, ecco i soldi.",
            "Mi dispiace, senza ricevuta non posso, ma posso chiamare il responsabile.",
            "Non possiamo, punto."
          ],
          "right": 1,
          "why": "You apologize, say honestly what you cannot do, and offer a next step. You do not break the rule, and you do not slam the door."
        }
      },
      {
        "say": "If a customer is upset, speak slowly, lower your voice and keep using Lei. Do not argue about who is right. Fix the problem, or pass it on."
      },
      {
        "say": "If anyone is hurt or unwell, stop everything and get help: in the U.S., call 911. That comes before any rule about refunds or paperwork."
      },
      {
        "say": "Thank them for waiting: Grazie per la pazienza. It means thank you for your patience, and it turns a complaint into a small friendship."
      },
      {
        "speak": {
          "text": "Un momento, per favore.",
          "say": "oon moh-MEHN-toh pehr fah-VOH-reh",
          "means": "One moment, please."
        }
      },
      {
        "say": "Write the note while it is fresh. A note written the same hour is exact; one written a week later is a guess. Keep it short and factual."
      },
      {
        "say": "After the problem, write it down. A good incident note has four parts: when, what happened, what you did, and what is still open. Facts only.",
        "board": {
          "title": "An incident note",
          "lines": [
            "When: Saturday, 11:20, the market stall",
            "What: change was 50 cents short on a 6,50 € sale",
            "What I did: checked, apologized, gave 50 cents",
            "Open: nothing. The customer left satisfied."
          ]
        }
      },
      {
        "check": {
          "ask": "Which line belongs in an incident note?",
          "replies": [
            "I think she was trying to get free things.",
            "The customer was rude and difficult.",
            "Change was 50 cents short; I corrected it."
          ],
          "right": 2,
          "why": "An incident note holds facts: what happened and what you did. Opinions about the customer do not belong in it."
        }
      },
      {
        "solve": {
          "title": "The right change",
          "prompt": "The bill was 17,80 €. The customer paid with a 20 euro note. How many euros of change does she get back?",
          "answer": 2.2,
          "tolerance": 0.01,
          "accept": [
            "2,20",
            "2,2"
          ],
          "unit": "euros",
          "after": "Due euro e venti. Checking the numbers calms the whole conversation.",
          "hints": [
            "Subtract the bill from what she paid.",
            "20 minus 17,80.",
            "Seventeen eighty plus twenty cents makes eighteen, then two more to twenty."
          ],
          "solution": "20 − 17,80 = 2,20. Change: due euro e venti."
        }
      },
      {
        "lab": {
          "title": "Fix the change at the stall",
          "at": 2,
          "intro": "Come to the market stall. A customer is back at Signora Ornella’s stall and she is puzzled about her change. You step in.",
          "steps": [
            {
              "do": "Hear the problem",
              "see": "The customer: “Scusi, il resto non è giusto.” You say: “Mi dispiace. Controlliamo insieme.”"
            },
            {
              "do": "Check the numbers",
              "ask": "The bill was 6,50 €. She paid with a 10 euro note and received 3 euros. What should she have received?",
              "replies": [
                "3 €",
                "3,50 €",
                "4 €"
              ],
              "right": 1,
              "why": "10 minus 6,50 is 3,50. She is 50 cents short: tre euro e cinquanta is right."
            },
            {
              "do": "Put it right",
              "see": "You say: “Ha ragione, mi scusi. Ecco cinquanta centesimi.” She smiles: “Grazie!”"
            },
            {
              "do": "Write the note",
              "ask": "You write a note for Signora Ornella. What goes in it?",
              "replies": [
                "Your opinion of the customer",
                "What happened and what you did",
                "Only the customer’s name"
              ],
              "right": 1,
              "why": "An incident note says what happened and what you did, in plain facts."
            }
          ],
          "record": "Write a three-line note to a manager about a customer problem: when, what happened, what you did.",
          "after": "Listen, apologize, check, fix, write it down. That is how a good worker handles a problem."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: I’m sorry. I’ll call the manager.",
          "accept": [
            "Mi dispiace. Chiamo il responsabile.",
            "Mi dispiace, chiamo il responsabile."
          ],
          "hint": "Chiamo means I call."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: The change is not right.",
          "accept": [
            "Il resto non è giusto."
          ],
          "hint": "Giusto means right, correct."
        }
      },
      {
        "listen": {
          "text": "Vorrei restituire questa giacca.",
          "ask": "What does the customer want?",
          "replies": [
            "To buy a jacket",
            "To try on a jacket",
            "To return a jacket"
          ],
          "right": 2,
          "why": "Restituire means to return, and la giacca is the jacket."
        }
      },
      {
        "explain": {
          "ask": "Explain what you do when a customer has a problem you cannot fix yourself.",
          "look": [
            "mi dispiace",
            "responsabile",
            "note"
          ],
          "model": "Listen, say Mi dispiace, and check the facts. If you cannot fix it, say what you can do, call the manager, and write a short factual note about what happened."
        }
      },
      {
        "pause": "Domande? Any questions about problems, what you can promise, or the note? Ask me, hold V to talk or type it."
      },
      {
        "say": "Next unit is your own project. Before then, remember a time something went wrong in a shop or at work, and say how you would handle it in Italian."
      }
    ],
    "recap": [
      "Four steps: ascolto, mi dispiace, controllo, risolvo o chiamo il responsabile.",
      "Hear the problem fast: Il resto non è giusto. Questo non funziona. Vorrei restituirlo. Vorrei un rimborso.",
      "Promise only what you can do: Posso chiamare il responsabile. Apologize plainly: Ha ragione, mi scusi.",
      "Write a factual incident note: when, what happened, what you did, what is still open."
    ],
    "words": [
      {
        "term": "ha ragione",
        "means": "you are right",
        "say": "AH rah-JOH-neh"
      },
      {
        "term": "il rimborso",
        "means": "the refund",
        "say": "eel reem-BOHR-soh"
      },
      {
        "term": "restituire",
        "means": "to return, to give back",
        "say": "reh-stee-too-EE-reh"
      },
      {
        "term": "funzionare",
        "means": "to work, to function",
        "say": "foon-tsyoh-NAH-reh"
      },
      {
        "term": "giusto",
        "means": "right, correct, fair",
        "say": "JOO-stoh"
      },
      {
        "term": "subito",
        "means": "right away",
        "say": "SOO-bee-toh"
      },
      {
        "term": "un errore",
        "means": "a mistake",
        "say": "oon ehr-ROH-reh"
      },
      {
        "term": "controlliamo",
        "means": "we check",
        "say": "kohn-trohl-LYAH-moh"
      },
      {
        "term": "chiamare",
        "means": "to call",
        "say": "kyah-MAH-reh"
      },
      {
        "term": "la giacca",
        "means": "the jacket",
        "say": "lah JAHK-kah"
      },
      {
        "term": "un momento",
        "means": "one moment",
        "say": "oon moh-MEHN-toh"
      }
    ],
    "homework": {
      "deed": "Write a polite problem dialogue in Italian and an incident note",
      "how": "1. Think of a real or imagined problem at a shop: wrong change, a broken item, a missing receipt.\n2. Write an eight-line dialogue in Italian between a customer and you as the worker, using Mi dispiace, Controllo and Posso chiamare il responsabile.\n3. Write a four-line incident note in English: when, what happened, what you did, what is still open.\n4. Read the dialogue aloud in a calm voice. Keep both pages."
    }
  },
  {
    "id": "ital103-13",
    "title": "Your project: plan an Italian errand day",
    "minutes": 13,
    "goals": [
      "Plan a four-scene Italian recording from the skills of this class",
      "Build a phrase bank in your own words and set a realistic length",
      "Choose a real listener and set four dates for the four sittings"
    ],
    "steps": [
      {
        "say": "Buongiorno! Unit 4 is yours. You carry one real project through four sittings, from the plan to the finished thing. Today we plan.",
        "board": {
          "title": "ITAL 103 · Lesson 13: Your Project",
          "lines": [
            "One project, four sittings",
            "Plan · Do · Check · Show",
            "Today: plan it",
            "Homework: your project plan"
          ]
        }
      },
      {
        "say": "Your project: an Italian errand day in your own voice. You write four short scenes, record them in about three minutes, get feedback, and improve it."
      },
      {
        "say": "Four sittings, one a lesson. Plan it today. Write the script and record a first take next. Then check and improve it, and last, finish and show it.",
        "board": {
          "title": "The four sittings",
          "lines": [
            "13  Plan: scenes, phrases, a listener",
            "14  Script, and recording take one",
            "15  Feedback, and recording take two",
            "16  Finish it, show it"
          ]
        }
      },
      {
        "say": "Why record yourself? You cannot hear your own mistakes while you are speaking. A recording is a mirror, and you can listen as often as you like."
      },
      {
        "check": {
          "ask": "Why do you record yourself speaking Italian?",
          "replies": [
            "To avoid practicing out loud",
            "To impress your listener",
            "To hear mistakes you cannot catch while speaking"
          ],
          "right": 2,
          "why": "While you speak, you are busy thinking. A recording lets you listen like a stranger and hear what needs work."
        }
      },
      {
        "say": "Scene one: the market. Scene two: asking the way. Scene three: a plan with an invitation. Scene four: a polite request or a problem.",
        "board": {
          "title": "Four scenes",
          "lines": [
            "1  Al mercato: price, order, pay",
            "2  Per strada: ask the way",
            "3  Un invito: day, date, time",
            "4  Un problema: ask politely"
          ]
        }
      },
      {
        "phrase": {
          "text": "Quanto costano i pomodori?",
          "say": "KWAHN-toh KOH-stah-noh ee poh-moh-DOH-ree",
          "means": "How much are the tomatoes?"
        }
      },
      {
        "say": "Each scene has two voices and three or four lines in all: twelve to sixteen lines in the project, about 45 seconds a scene."
      },
      {
        "speak": {
          "text": "Mi scusi, cerco la stazione.",
          "say": "mee SKOO-zee CHEHR-koh lah staht-TSYOH-neh",
          "means": "Excuse me, I’m looking for the station."
        }
      },
      {
        "say": "Build a phrase bank first: three phrases for each scene, taken from your own notes, so the script is yours and not a copy of the lessons.",
        "board": {
          "title": "A phrase bank",
          "lines": [
            "Mercato: ne prendo un chilo · Quant’è?",
            "Strada: vada dritto · giri a destra",
            "Invito: ti va di…? · ci vediamo giovedì",
            "Problema: mi dispiace · posso chiamare…"
          ]
        }
      },
      {
        "phrase": {
          "text": "Ti va di venire al mercato?",
          "say": "tee VAH dee veh-NEE-reh ahl mehr-KAH-toh",
          "means": "Do you feel like coming to the market?"
        }
      },
      {
        "say": "Two phrases will save you all project long. Come si dice…? asks how do you say it. Può parlare più lentamente? asks someone to slow down."
      },
      {
        "phrase": {
          "text": "Come si dice “receipt” in italiano?",
          "say": "KOH-meh see DEE-cheh reh-SEET een ee-tah-LYAH-noh",
          "means": "How do you say “receipt” in Italian?"
        }
      },
      {
        "phrase": {
          "text": "Ci vediamo giovedì alle sette.",
          "say": "chee veh-DYAH-moh joh-veh-DEE AHL-leh SEHT-teh",
          "means": "See you Thursday at seven."
        }
      },
      {
        "check": {
          "ask": "Which project plan is realistic for one student?",
          "replies": [
            "A thirty-minute film with ten actors",
            "A six-second clip",
            "Memorize a whole dictionary",
            "Four scenes of 45 seconds each, and one listener"
          ],
          "right": 3,
          "why": "A small project with a clear shape gets finished. Four short scenes and one listener is exactly that."
        }
      },
      {
        "say": "A small finished project beats a big one you never finish. Three minutes is plenty, and it is enough to show real progress."
      },
      {
        "say": "Choose your listener now: a friend, a classmate, or a tutor who speaks some Italian. Ask them today, and give a date, so the plan is real."
      },
      {
        "say": "Online partner? Use a language-exchange site. Chat there, no address, share your recording only with people you trust, and never meet alone."
      },
      {
        "speak": {
          "text": "Può ascoltare la mia registrazione?",
          "say": "PWOH ah-skohl-TAH-reh lah MEE-ah reh-jee-strah-TSYOH-neh",
          "means": "Can you listen to my recording?"
        }
      },
      {
        "solve": {
          "title": "Length of the recording",
          "prompt": "Four scenes of 45 seconds each. How many minutes is the whole recording?",
          "answer": 3,
          "unit": "minutes",
          "after": "Three minutes. That is a project you can finish in four sittings.",
          "hints": [
            "Multiply the scenes by the seconds.",
            "4 × 45 seconds.",
            "180 seconds, then divide by 60."
          ],
          "solution": "4 × 45 = 180 seconds. 180 ÷ 60 = 3 minutes."
        }
      },
      {
        "speak": {
          "text": "Può parlare più lentamente?",
          "say": "PWOH pahr-LAH-reh PYOO lehn-tah-MEHN-teh",
          "means": "Can you speak more slowly?"
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: Can you speak more slowly?",
          "accept": [
            "Può parlare più lentamente?",
            "Può parlare più piano?"
          ],
          "hint": "The Lei verb is può."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: Do you feel like coming to the market?",
          "accept": [
            "Ti va di venire al mercato?"
          ],
          "hint": "Ti va di… plus an infinitive."
        }
      },
      {
        "listen": {
          "text": "Ci vediamo giovedì alle sette al mercato.",
          "ask": "What is the plan?",
          "replies": [
            "Tuesday at 7, at the market",
            "Thursday at 7, at the market",
            "Thursday at 7, at the station"
          ],
          "right": 1,
          "why": "Giovedì is Thursday, alle sette is at seven, and al mercato is at the market."
        }
      },
      {
        "note": {
          "prompt": "Write your project plan: four scenes, a phrase bank of twelve, your listener and four dates.",
          "example": "Scene 1: market. Listener: my friend Anna. Dates: Mon, Wed, Fri, Sun."
        }
      },
      {
        "pause": "Domande? Any questions about the project, the scenes or the listener? Ask me, hold V to talk or type it."
      },
      {
        "say": "Next time you write the script and record your first take. Before then, write down your listener’s name and the date you will ask them."
      }
    ],
    "recap": [
      "The project: an Italian errand day. Four scenes, about three minutes, a script, a recording, feedback, and a better take.",
      "The four sittings: plan, script and take one, feedback and take two, finish and show.",
      "Build a phrase bank in your own words: three phrases for each scene. Use Come si dice…? when a word is missing.",
      "Choose a real listener now, and keep any online contact safe: on the site, no address, public places only."
    ],
    "words": [
      {
        "term": "la registrazione",
        "means": "the recording",
        "say": "lah reh-jee-strah-TSYOH-neh"
      },
      {
        "term": "la scena",
        "means": "the scene",
        "say": "lah SHEH-nah"
      },
      {
        "term": "il progetto",
        "means": "the project",
        "say": "eel proh-JEHT-toh"
      },
      {
        "term": "come si dice…?",
        "means": "how do you say…?",
        "say": "KOH-meh see DEE-cheh"
      },
      {
        "term": "più lentamente",
        "means": "more slowly",
        "say": "PYOO lehn-tah-MEHN-teh"
      },
      {
        "term": "ascoltare",
        "means": "to listen",
        "say": "ah-skohl-TAH-reh"
      },
      {
        "term": "il mercato",
        "means": "the market",
        "say": "eel mehr-KAH-toh"
      },
      {
        "term": "l’invito",
        "means": "the invitation",
        "say": "leen-VEE-toh"
      },
      {
        "term": "la richiesta",
        "means": "the request",
        "say": "lah ree-KYEH-stah"
      },
      {
        "term": "la stazione",
        "means": "the station",
        "say": "lah staht-TSYOH-neh"
      }
    ],
    "homework": {
      "deed": "Write your Italian errand-day project plan and ask your listener",
      "how": "1. Write one page headed Il mio progetto with the four scenes: market, directions, a plan with an invitation, and a polite request or problem.\n2. Under each scene list three phrases from your notes, twelve in all.\n3. Write the length (about 45 seconds a scene) and four dates for the four sittings.\n4. Ask a real listener to hear your recording later, in person or by message, and write their name on the page. Keep the page.",
      "link": "https://www.wordreference.com/iten/"
    }
  },
  {
    "id": "ital103-14",
    "title": "Your project: write the script and record take one",
    "minutes": 13,
    "goals": [
      "Write a short two-voice script from your phrase bank",
      "Check the script against the rules before you record",
      "Record a first take and listen back with a pen"
    ],
    "steps": [
      {
        "say": "Buongiorno! Sitting two: you do the project. You write your script, check it against the rules, and record a rough first take.",
        "board": {
          "title": "ITAL 103 · Lesson 14: Your Project",
          "lines": [
            "Sitting two: do it",
            "Write the script: two voices",
            "Record take one",
            "Listen back with a pen"
          ]
        }
      },
      {
        "say": "A script has two columns: who speaks, and what. Write Io for you, and name the other voice by role: Venditrice, Passante, Amico. Keep lines short.",
        "board": {
          "title": "Script layout",
          "lines": [
            "Scena 1 · Al mercato",
            "Io: Buongiorno! Quanto costano i pomodori?",
            "Venditrice: Due euro e cinquanta al chilo.",
            "Io: Ne prendo un chilo. Quant’è?"
          ]
        }
      },
      {
        "say": "Write what you would really say, in words you know. Use your phrase bank. If you reach for a word you lack, look it up and add it to the bank."
      },
      {
        "phrase": {
          "text": "Ne prendo un chilo. Quant’è?",
          "say": "NEH PREHN-doh oon KEE-loh. kwahn-TEH",
          "means": "I’ll take a kilo. How much is it?"
        }
      },
      {
        "say": "Do not forget the other voice. Write their lines too, with Lei for a stranger and tu for a friend. Check every scene for who is speaking."
      },
      {
        "speak": {
          "text": "Mi scusi, dov’è la farmacia?",
          "say": "mee SKOO-zee doh-VEH lah fahr-mah-CHEE-ah",
          "means": "Excuse me, where is the pharmacy?"
        }
      },
      {
        "say": "Check the script before recording, with the checks from this class. Most of the mistakes will turn up here, on paper, where they are cheap to fix.",
        "board": {
          "title": "Before you record",
          "lines": [
            "costa or costano?",
            "un chilo di… (no article)",
            "al, alla, all’: match the noun",
            "voglio, vuoi, vuole: match the person"
          ]
        }
      },
      {
        "phrase": {
          "text": "Sabato non posso, ma domenica sì.",
          "say": "SAH-bah-toh nohn POHS-soh MAH doh-MEH-nee-kah SEE",
          "means": "Saturday I can’t, but Sunday yes."
        }
      },
      {
        "check": {
          "ask": "Which line has a mistake? “Un chilo dei pomodori, per favore.”",
          "replies": [
            "Per favore should be per piacere",
            "Dei should be di: no article after an amount",
            "Pomodori should be pomodoro"
          ],
          "right": 1,
          "why": "After an amount you use di with no article: un chilo di pomodori. Dei is the classic slip."
        }
      },
      {
        "say": "Recording is easy. Use your phone’s voice memo or camera, find a quiet room, and hold the phone steady, a hand’s width from your mouth."
      },
      {
        "say": "Speak more slowly than feels natural. Italian holds its double consonants, so say pizza with a long zz, and leave a small breath between lines.",
        "board": {
          "title": "Recording tips",
          "lines": [
            "Quiet room, phone steady",
            "Slower than feels natural",
            "Hold the double consonants: pizza",
            "One go, then listen once"
          ]
        }
      },
      {
        "phrase": {
          "text": "Buongiorno, che cosa desidera?",
          "say": "bwohn-JOHR-noh keh KOH-zah deh-ZEE-deh-rah",
          "means": "Good morning, what would you like?"
        }
      },
      {
        "phrase": {
          "text": "Mi dispiace, ma non posso.",
          "say": "mee dees-PYAH-cheh mah nohn POHS-soh",
          "means": "I’m sorry, but I can’t."
        }
      },
      {
        "speak": {
          "text": "Ci vediamo giovedì alle sette.",
          "say": "chee veh-DYAH-moh joh-veh-DEE AHL-leh SEHT-teh",
          "means": "See you Thursday at seven."
        }
      },
      {
        "speak": {
          "text": "Vorrei un cappuccino, per favore.",
          "say": "vohr-REH-ee oon kahp-poot-CHEE-noh pehr fah-VOH-reh",
          "means": "I would like a cappuccino, please."
        }
      },
      {
        "say": "Do not stop to fix every slip. Record the whole script in one go, as a rough first take. Take one exists so that you can find mistakes."
      },
      {
        "say": "End each scene politely, with Grazie, arrivederci or A presto. It makes the recording sound finished, and it practices something you will use."
      },
      {
        "say": "When you finish, listen once with a pen. Mark three things: a mistake you heard, a word you were unsure of, and a line that sounded good."
      },
      {
        "say": "Name the file clearly, for example italiano-take1, and copy it to a second place. A recording that is lost is a sitting wasted."
      },
      {
        "check": {
          "ask": "You slip on a word halfway through take one. What do you do?",
          "replies": [
            "Delete everything and start again",
            "Stop and give up for the day",
            "Keep going to the end, and fix it in take two"
          ],
          "right": 2,
          "why": "Take one is rough on purpose. Finish it, listen back, and fix the slip in take two."
        }
      },
      {
        "solve": {
          "title": "Reading time",
          "prompt": "Your script has 180 words. You speak about 90 words a minute when you go slowly. How many minutes is take one?",
          "answer": 2,
          "unit": "minutes",
          "after": "About two minutes of speech. With pauses, close to the three you planned.",
          "hints": [
            "Divide the words by the words per minute.",
            "180 ÷ 90.",
            "Ninety words takes one minute."
          ],
          "solution": "180 ÷ 90 = 2. Take one runs about two minutes. With pauses and a little slack, nearer three."
        }
      },
      {
        "lab": {
          "title": "A rehearsal at the espresso bar",
          "at": 1,
          "intro": "Come to the espresso bar. Beppe will listen to scene one and tell you what he hears, before you press record.",
          "steps": [
            {
              "do": "Read your first line",
              "see": "You say: “Buongiorno! Quanto costa i pomodori?” Beppe raises an eyebrow: “I pomodori… sono più di uno!”"
            },
            {
              "do": "Find the mistake",
              "ask": "What is wrong with “Quanto costa i pomodori?”",
              "replies": [
                "Costa should be costano",
                "Pomodori should be pomodoro",
                "Quanto should be quanti"
              ],
              "right": 0,
              "why": "I pomodori is plural, so the verb is costano. Match the verb to the thing."
            },
            {
              "do": "Say it again, correctly",
              "see": "You say: “Quanto costano i pomodori?” Beppe nods: “Perfetto!”"
            },
            {
              "do": "Choose the recording tip",
              "ask": "Which tip helps your recording most?",
              "replies": [
                "Speak as fast as you can",
                "Record in a noisy café",
                "Speak slowly in a quiet room"
              ],
              "right": 2,
              "why": "A quiet room and a slow voice make every word clear, for you and for your listener."
            }
          ],
          "record": "Write the three lines of scene one and say them into your phone.",
          "after": "You found a mistake before pressing record. That is what the script check is for."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: Saturday I can’t, but Sunday yes.",
          "accept": [
            "Sabato non posso, ma domenica sì."
          ],
          "hint": "Posso, then ma."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: I’ll take a kilo of them.",
          "accept": [
            "Ne prendo un chilo."
          ],
          "hint": "Ne goes before the verb."
        }
      },
      {
        "listen": {
          "text": "Giri a destra, poi vada dritto.",
          "ask": "Which way do you go first?",
          "replies": [
            "Straight on",
            "Right",
            "Left"
          ],
          "right": 1,
          "why": "Giri a destra is turn right. Poi vada dritto, then go straight, comes second."
        }
      },
      {
        "explain": {
          "ask": "Explain why you record a rough first take and do not stop to fix every slip.",
          "look": [
            "listen",
            "mistake",
            "take two"
          ],
          "model": "A rough take one lets you hear your mistakes as a listener would. Stopping at each slip breaks the flow. You fix them after listening, in take two."
        }
      },
      {
        "pause": "Domande? Any questions about writing the script, checking it or recording? Ask me, hold V to talk or type it."
      },
      {
        "say": "Next time you get feedback and improve the recording. Before then, record take one and listen to it once with a pen."
      }
    ],
    "recap": [
      "A script has two columns: who speaks and what. Write both voices, with Lei for strangers and tu for friends.",
      "Check the script on paper first: costa or costano, di with no article, al and alla, and the right verb form.",
      "Record a rough first take in a quiet room, slowly, in one go. Listen back once with a pen.",
      "Name the file and keep a copy. Take one is for finding mistakes."
    ],
    "words": [
      {
        "term": "il copione",
        "means": "the script",
        "say": "eel koh-PYOH-neh"
      },
      {
        "term": "io",
        "means": "I (in a script)",
        "say": "EE-oh"
      },
      {
        "term": "il venditore",
        "means": "the seller (man)",
        "say": "eel vehn-dee-TOH-reh"
      },
      {
        "term": "la venditrice",
        "means": "the seller (woman)",
        "say": "lah vehn-dee-TREE-cheh"
      },
      {
        "term": "il passante",
        "means": "the passer-by",
        "say": "eel pahs-SAHN-teh"
      },
      {
        "term": "l’amico",
        "means": "the friend",
        "say": "lah-MEE-koh"
      },
      {
        "term": "registrare",
        "means": "to record",
        "say": "reh-jee-STRAH-reh"
      },
      {
        "term": "piano",
        "means": "slowly, softly",
        "say": "PYAH-noh"
      },
      {
        "term": "la pausa",
        "means": "the pause",
        "say": "lah POW-zah"
      },
      {
        "term": "prima",
        "means": "first, before",
        "say": "PREE-mah"
      }
    ],
    "homework": {
      "deed": "Write your four-scene Italian script and record a first take",
      "how": "1. Write the script from your plan: four scenes, two voices, twelve to sixteen lines in all.\n2. Check it line by line for costa or costano, di with no article, al and alla, and the verb forms.\n3. Record take one on your phone, slowly, in one go, in a quiet room.\n4. Listen once with a pen and mark a mistake, an unsure word and a good line. Save the script and the file."
    }
  },
  {
    "id": "ital103-15",
    "title": "Your project: get feedback and make it better",
    "minutes": 13,
    "goals": [
      "Check your own recording against the rules and keep a mistake log",
      "Ask a real listener for specific feedback and take it well",
      "Record take two and compare it with take one"
    ],
    "steps": [
      {
        "say": "Buongiorno! Sitting three: you check and improve. You work like an editor on your own recording, and then someone else listens.",
        "board": {
          "title": "ITAL 103 · Lesson 15: Your Project",
          "lines": [
            "Sitting three: check and improve",
            "Check against the rules",
            "Ask a real listener",
            "Take two, and compare"
          ]
        }
      },
      {
        "say": "First, you check take one yourself, line by line, against the rules from this class. Do it with your script in front of you and a pen.",
        "board": {
          "title": "The checks",
          "lines": [
            "The verb matches the thing: costa, costano",
            "di with no article: un chilo di…",
            "a + article: al, alla, all’",
            "Person and verb: vuoi, vuole"
          ]
        }
      },
      {
        "say": "Keep a mistake log with three parts: what I said, what it should be, and the rule. Writing the rule is what stops it coming back.",
        "board": {
          "title": "A mistake log",
          "lines": [
            "I said: Quanto costa i pomodori?",
            "Should be: Quanto costano i pomodori?",
            "Rule: plural thing, plural verb",
            "Next time: check costa or costano"
          ]
        }
      },
      {
        "phrase": {
          "text": "Che cosa devo migliorare?",
          "say": "keh KOH-zah DEH-voh mee-lyoh-RAH-reh",
          "means": "What should I improve?"
        }
      },
      {
        "say": "Sort your mistakes into three kinds: sounds, grammar and words. Sounds need your ears, grammar needs the rule, and words need a list."
      },
      {
        "speak": {
          "text": "Che cosa devo migliorare?",
          "say": "keh KOH-zah DEH-voh mee-lyoh-RAH-reh",
          "means": "What should I improve?"
        }
      },
      {
        "say": "Now ask a real listener, with a clear question. Not is it good? but can you tell me two things to improve? People answer a specific question better.",
        "board": {
          "title": "Asking for feedback",
          "lines": [
            "Può ascoltare la mia registrazione?",
            "Che cosa devo migliorare?",
            "Mi può dire due cose da migliorare?",
            "Grazie mille! È molto utile."
          ]
        }
      },
      {
        "phrase": {
          "text": "Mi può dire due cose da migliorare?",
          "say": "mee PWOH DEE-reh DOO-eh KOH-zeh dah mee-lyoh-RAH-reh",
          "means": "Can you tell me two things to improve?"
        }
      },
      {
        "say": "Listen to the feedback without arguing. Write down what they say, even if you disagree, and thank them. You can decide afterward what to change."
      },
      {
        "speak": {
          "text": "Grazie mille, è molto utile.",
          "say": "GRAHT-tsyeh MEEL-leh, EH MOHL-toh OO-tee-leh",
          "means": "Thank you so much, it’s very useful."
        }
      },
      {
        "say": "A native speaker may fix something that sounds fine to you. Ask Come si dice di solito? How do people usually say it? That is real learning."
      },
      {
        "phrase": {
          "text": "Come si dice di solito?",
          "say": "KOH-meh see DEE-cheh dee SOH-lee-toh",
          "means": "How do people usually say it?"
        }
      },
      {
        "check": {
          "ask": "A listener says one of your lines sounds unnatural. What is the best response?",
          "replies": [
            "Explain why you are right",
            "Delete the line and say nothing",
            "Write it down, ask how people say it, and thank them"
          ],
          "right": 2,
          "why": "You asked for help, so take it. Writing it down and asking how people usually say it turns a criticism into a lesson."
        }
      },
      {
        "say": "With no Italian speaker, use a dictionary with audio, such as Forvo, to compare sounds, or a conversation hour at a school or library."
      },
      {
        "say": "A listener’s two comments are a gift. If you miss one, ask: Può ripetere, per favore? Hearing it twice is not rude; it is how you learn."
      },
      {
        "phrase": {
          "text": "Capisco. Grazie!",
          "say": "kah-PEE-skoh GRAHT-tsyeh",
          "means": "I see. Thank you!"
        }
      },
      {
        "speak": {
          "text": "Può ripetere, per favore?",
          "say": "PWOH ree-PEH-teh-reh pehr fah-VOH-reh",
          "means": "Can you repeat that, please?"
        }
      },
      {
        "say": "Fix the three or four mistakes that matter most, not all at once. Record take two of the whole script, and keep take one to hear the change."
      },
      {
        "say": "Never delete your mistakes. A mistake you caught and explained is worth more than a line you got right by luck."
      },
      {
        "solve": {
          "title": "What share had a mistake",
          "prompt": "In take one, 6 lines out of 40 had a mistake. What percent of the lines had a mistake?",
          "answer": 15,
          "unit": "percent",
          "after": "Fifteen percent. Your goal for take two is to bring it down.",
          "hints": [
            "Divide the lines with a mistake by all the lines.",
            "6 ÷ 40.",
            "6 ÷ 40 is 0.15; make it a percent."
          ],
          "solution": "6 ÷ 40 = 0.15, which is 15%."
        }
      },
      {
        "check": {
          "ask": "Take one: 6 of 40 lines had a mistake. Take two: 2 of 40. How many fewer lines had a mistake?",
          "replies": [
            "2",
            "6",
            "4"
          ],
          "right": 2,
          "why": "6 minus 2 is 4 fewer lines with a mistake. That is real, measurable improvement."
        }
      },
      {
        "lab": {
          "title": "Check a script at the demonstration table",
          "at": 0,
          "intro": "Come to the demonstration table. A short script lies there with some mistakes in it. You have a pen, and a mistake log to fill.",
          "steps": [
            {
              "do": "Read the first line",
              "see": "The script says: “Un chilo dei limoni, per favore.” You frown and reach for the pen."
            },
            {
              "do": "Fix the first line",
              "ask": "How should “Un chilo dei limoni, per favore” read?",
              "replies": [
                "Un chilo il limoni, per favore.",
                "Un chilo di limoni, per favore.",
                "Un chilo dei limone, per favore."
              ],
              "right": 1,
              "why": "After an amount use di with no article: un chilo di limoni."
            },
            {
              "do": "Fix the second line",
              "ask": "The script says “Vado a il mercato.” Which is right?",
              "replies": [
                "Vado ai mercato.",
                "Vado a mercato il.",
                "Vado al mercato."
              ],
              "right": 2,
              "why": "A plus il joins into al: vado al mercato."
            },
            {
              "do": "Fix the third line",
              "ask": "To a stranger: “Signora, vuoi un caffè?” What is the polite form?",
              "replies": [
                "Signora, voglio un caffè?",
                "Signora, vogliamo un caffè?",
                "Signora, vuole un caffè?"
              ],
              "right": 2,
              "why": "A stranger gets Lei, which uses the he-she form: vuole."
            },
            {
              "do": "Log the mistakes",
              "see": "You write three rows in your log, each with its rule: di after an amount, a plus il makes al, Lei takes vuole."
            }
          ],
          "record": "Write your own mistake log with at least three rows from your take one.",
          "after": "Three mistakes, three rules. That is how a log makes you better."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: What should I improve?",
          "accept": [
            "Che cosa devo migliorare?",
            "Cosa devo migliorare?"
          ],
          "hint": "Devo comes from dovere."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: Thank you so much, it is very useful.",
          "accept": [
            "Grazie mille, è molto utile.",
            "Grazie mille, molto utile."
          ],
          "hint": "Grazie mille…"
        }
      },
      {
        "listen": {
          "text": "Può ascoltare la mia registrazione?",
          "ask": "What is she asking?",
          "replies": [
            "Whether you can pay for a recording",
            "Whether you can record her voice",
            "Whether you can listen to her recording"
          ],
          "right": 2,
          "why": "Può ascoltare is can you listen, and la mia registrazione is my recording."
        }
      },
      {
        "note": {
          "prompt": "Write your mistake log: three mistakes, the correction and the rule for each.",
          "example": "I said: dei limoni. Should be: di limoni. Rule: no article after an amount."
        }
      },
      {
        "pause": "Domande? Any questions about checking, feedback or take two? Ask me, hold V to talk or type it."
      },
      {
        "say": "Next time you finish and show your project. Before then, get your feedback and record take two."
      }
    ],
    "recap": [
      "Check take one against the rules: the verb matches the thing, di with no article, a plus the article, the right form for the person.",
      "Keep a mistake log: what I said, what it should be, and the rule.",
      "Ask a real listener a specific question: Mi può dire due cose da migliorare? Take it without arguing and thank them.",
      "Fix the few mistakes that matter most, record take two, and keep take one to hear the difference."
    ],
    "words": [
      {
        "term": "migliorare",
        "means": "to improve",
        "say": "mee-lyoh-RAH-reh"
      },
      {
        "term": "utile",
        "means": "useful",
        "say": "OO-tee-leh"
      },
      {
        "term": "di solito",
        "means": "usually",
        "say": "dee SOH-lee-toh"
      },
      {
        "term": "l’errore",
        "means": "the mistake",
        "say": "lehr-ROH-reh"
      },
      {
        "term": "correggere",
        "means": "to correct",
        "say": "kohr-REHD-jeh-reh"
      },
      {
        "term": "la regola",
        "means": "the rule",
        "say": "lah REH-goh-lah"
      },
      {
        "term": "il suono",
        "means": "the sound",
        "say": "eel SWOH-noh"
      },
      {
        "term": "la parola",
        "means": "the word",
        "say": "lah pah-ROH-lah"
      },
      {
        "term": "grazie mille",
        "means": "thank you so much",
        "say": "GRAHT-tsyeh MEEL-leh"
      },
      {
        "term": "il consiglio",
        "means": "the advice",
        "say": "eel kohn-SEE-lyoh"
      }
    ],
    "homework": {
      "deed": "Get feedback on your recording, log your mistakes, and record take two",
      "how": "1. Play take one for a real listener, in person or by message, and ask: Mi può dire due cose da migliorare? Write down what they say.\n2. If you have no listener, compare your sounds with audio on a dictionary site and note three differences.\n3. Write a mistake log with at least three rows: what I said, what it should be, and the rule.\n4. Record take two and listen to both takes. Keep the log and both files.",
      "link": "https://forvo.com"
    }
  },
  {
    "id": "ital103-16",
    "title": "Your project: finish it, show it, put it on a résumé",
    "minutes": 13,
    "goals": [
      "Finish the recording and write a one-page portfolio entry",
      "Write an honest résumé line with a language level",
      "Choose what to learn next and say a few lines about your project in Italian"
    ],
    "steps": [
      {
        "say": "Buongiorno! Sitting four: you finish and show it. The last step of any project is the one people skip: showing it to someone.",
        "board": {
          "title": "ITAL 103 · Lesson 16: Your Project",
          "lines": [
            "Sitting four: finish and show",
            "The final take",
            "A one-page portfolio entry",
            "A résumé line, honest"
          ]
        }
      },
      {
        "say": "Record the final take from your improved script, with your listener’s changes. Listen once, and do not redo it twenty times. Done is a skill."
      },
      {
        "say": "Choose the better of your takes, or trim one: your phone can cut the start and end. Name the file clearly, with the date: italiano-errand-day."
      },
      {
        "phrase": {
          "text": "Ecco la mia registrazione.",
          "say": "EHK-koh lah MEE-ah reh-jee-strah-TSYOH-neh",
          "means": "Here is my recording."
        }
      },
      {
        "say": "A portfolio entry is one page. It says what you made, how, what you learned, and where the recording is. Plain, honest and short.",
        "board": {
          "title": "One-page portfolio entry",
          "lines": [
            "Title: An errand day in Italian",
            "What: four scenes, 3 minutes, recorded",
            "How: plan, script, feedback, take two",
            "Learned: costano, di, al, vuole"
          ]
        }
      },
      {
        "speak": {
          "text": "Parlo un po’ di italiano.",
          "say": "PAHR-loh oon POH dee ee-tah-LYAH-noh",
          "means": "I speak a little Italian."
        }
      },
      {
        "say": "A résumé line must be true. List your level on the European scale, A1 to C2. After a first course like this, A1 is honest; A2 comes later.",
        "board": {
          "title": "A résumé line",
          "lines": [
            "Languages: English (native);",
            "Italian (A1, beginner, self-assessed)",
            "Project: recorded a 3-minute Italian role-play",
            "(market, directions, plans, a problem)"
          ]
        }
      },
      {
        "say": "Never write fluent unless it is true. Employers may test you. If you ever want a certificate, the exams are CILS, CELI and PLIDA."
      },
      {
        "phrase": {
          "text": "Studio italiano all’università.",
          "say": "STOO-dyoh ee-tah-LYAH-noh ahl-loo-nee-vehr-see-TAH",
          "means": "I study Italian at the university."
        }
      },
      {
        "say": "In an interview, say it in a minute: what the project was, one thing you did, one thing you learned. Be ready to say a few Italian lines. Never bluff."
      },
      {
        "say": "In Italian, answer simply: Sono principiante. Studio ogni giorno. Short and true is better than long and shaky."
      },
      {
        "phrase": {
          "text": "Sono principiante, ma imparo ogni giorno.",
          "say": "SOH-noh preen-chee-PYAHN-teh MAH eem-PAH-roh OH-nyee JOHR-noh",
          "means": "I’m a beginner, but I learn every day."
        }
      },
      {
        "speak": {
          "text": "Studio italiano ogni giorno.",
          "say": "STOO-dyoh ee-tah-LYAH-noh OH-nyee JOHR-noh",
          "means": "I study Italian every day."
        }
      },
      {
        "speak": {
          "text": "Mi piace l’italiano.",
          "say": "mee PYAH-cheh lee-tah-LYAH-noh",
          "means": "I like Italian."
        }
      },
      {
        "check": {
          "ask": "What is the honest way to show your level on a résumé?",
          "replies": [
            "Fluent in Italian",
            "Italian, no level given",
            "Italian (A1, beginner, self-assessed)",
            "Italian: bilingual"
          ],
          "right": 2,
          "why": "A level on the European scale with “self-assessed” is honest and gives a reader something to check. Fluent and bilingual are claims you would have to prove."
        }
      },
      {
        "say": "Show it to someone: send the recording to your listener, and thank them. A project is not finished until someone has seen or heard it."
      },
      {
        "phrase": {
          "text": "Questo è il mio progetto.",
          "say": "KWEH-stoh EH eel MEE-oh proh-JEHT-toh",
          "means": "This is my project."
        }
      },
      {
        "say": "What next? ITAL 104 takes you to stations, doctors and weather. ITAL 201 teaches the past tense, so you can tell stories. Add a little every day.",
        "board": {
          "title": "Next steps",
          "lines": [
            "ITAL 104: stations, doctors, weather",
            "ITAL 201: the past tense, telling stories",
            "A weekly conversation hour",
            "15 minutes a day beats 2 hours on Sunday"
          ]
        }
      },
      {
        "check": {
          "ask": "Which belongs in a one-page portfolio entry?",
          "replies": [
            "Only the title",
            "What you made, how, and what you learned",
            "A guess about your future salary"
          ],
          "right": 1,
          "why": "A portfolio entry shows the work, the process and what you learned. A title alone says nothing."
        }
      },
      {
        "say": "Keep everything in one folder: the script, both takes, the mistake log and the portfolio page. That folder is your proof of what you did."
      },
      {
        "solve": {
          "title": "The scale",
          "prompt": "The levels run A1, A2, B1, B2, C1, C2. If you are at A1, how many levels are above you?",
          "answer": 5,
          "unit": "levels",
          "after": "Five levels above. You have a clear next step, and A1 is an honest place to start.",
          "hints": [
            "List the levels in order after A1.",
            "A2, B1, B2, C1, C2.",
            "Count them."
          ],
          "solution": "After A1 come A2, B1, B2, C1 and C2: five levels above."
        }
      },
      {
        "lab": {
          "title": "Say it to Beppe",
          "at": 1,
          "intro": "Come to the espresso bar. Beppe asks about your project, the way an interviewer might. Answer in Italian, honestly.",
          "steps": [
            {
              "do": "Greet and answer",
              "see": "Beppe: “Buongiorno! Parla italiano?” You smile and answer."
            },
            {
              "do": "Say you speak a little",
              "ask": "How do you say that you speak a little Italian?",
              "replies": [
                "Parlo un po’ di italiano.",
                "Parlo perfettamente.",
                "Non parlo mai."
              ],
              "right": 0,
              "why": "Un po’ di means a little of. Parlo un po’ di italiano is a true, friendly answer."
            },
            {
              "do": "Give an honest level",
              "ask": "Beppe asks: “Che livello ha?” (What level do you have?) Which answer is honest at A1?",
              "replies": [
                "Come un madrelingua.",
                "Perfettamente!",
                "Poco: sono principiante."
              ],
              "right": 2,
              "why": "Poco means little and principiante means beginner. It is honest and still friendly."
            },
            {
              "do": "Order a coffee",
              "see": "Beppe grins: “Bene! Un caffè?” You order one and pay with a smile."
            }
          ],
          "record": "Say your one-minute summary aloud and write it down.",
          "after": "You answered honestly, in Italian, in a real situation. That is the whole project in one minute."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: I speak a little Italian.",
          "accept": [
            "Parlo un po’ di italiano.",
            "Parlo un po’ d’italiano.",
            "Parlo poco italiano."
          ],
          "hint": "A little: un po’."
        }
      },
      {
        "translate": {
          "ask": "Write in Italian: Here is my recording.",
          "accept": [
            "Ecco la mia registrazione."
          ],
          "hint": "Ecco means here is."
        }
      },
      {
        "listen": {
          "text": "Parlo poco italiano, ma studio ogni giorno.",
          "ask": "What does she say?",
          "replies": [
            "She speaks a lot but studies rarely",
            "She studies only on Sunday",
            "She speaks little Italian but studies every day"
          ],
          "right": 2,
          "why": "Poco is little, ma is but, and ogni giorno is every day."
        }
      },
      {
        "explain": {
          "ask": "Explain how you would describe this project to an employer, and what level you would write.",
          "look": [
            "A1",
            "self-assessed",
            "recording"
          ],
          "model": "I recorded a three-minute Italian role-play of four errands, after planning, scripting, feedback and a second take. I would write Italian (A1, beginner, self-assessed)."
        }
      },
      {
        "pause": "Domande? Any questions about showing your project, the résumé line or what to learn next? Ask me, hold V to talk or type it."
      },
      {
        "say": "Congratulazioni! You have finished this class. Before you go, send your recording to your listener and write your résumé line."
      }
    ],
    "recap": [
      "Finish by choosing the best take, naming the file, and sending it to someone. A project is done when it is shown.",
      "A portfolio entry is one page: what you made, how, what you learned, and where it is.",
      "A résumé line is honest: Italian (A1, beginner, self-assessed), plus the project. Never claim fluent.",
      "Next: ITAL 104 and 201, a weekly conversation hour, and fifteen minutes every day."
    ],
    "words": [
      {
        "term": "ecco",
        "means": "here is, here are",
        "say": "EHK-koh"
      },
      {
        "term": "il livello",
        "means": "the level",
        "say": "eel lee-VEHL-loh"
      },
      {
        "term": "un po’ di",
        "means": "a little of",
        "say": "oon POH dee"
      },
      {
        "term": "poco",
        "means": "little, not much",
        "say": "POH-koh"
      },
      {
        "term": "il principiante",
        "means": "the beginner",
        "say": "eel preen-chee-PYAHN-teh"
      },
      {
        "term": "studiare",
        "means": "to study",
        "say": "stoo-DYAH-reh"
      },
      {
        "term": "l’università",
        "means": "the university",
        "say": "loo-nee-vehr-see-TAH"
      },
      {
        "term": "mi piace",
        "means": "I like",
        "say": "mee PYAH-cheh"
      },
      {
        "term": "ogni giorno",
        "means": "every day",
        "say": "OH-nyee JOHR-noh"
      },
      {
        "term": "congratulazioni",
        "means": "congratulations",
        "say": "kohn-grah-too-lah-TSYOH-nee"
      }
    ],
    "homework": {
      "deed": "Finish your Italian recording, write the portfolio page and a résumé line",
      "how": "1. Record or choose your final take and name the file with the date.\n2. Write a one-page portfolio entry: title, what you made, how, what you learned, and where the recording is.\n3. Write a résumé line with an honest level, for example Italian (A1, beginner, self-assessed), and one line about the project.\n4. Send the recording to your listener, with thanks, and keep everything in one folder.",
      "link": "https://www.coe.int/en/web/common-european-framework-reference-languages"
    }
  },
];

export const EXAM = [
  {
    ask: 'At the market a sign says “Pomodori 3,50 € al chilo.” You want half a kilo. What do you owe?',
    replies: ['Due euro e venti', 'Tre euro e cinquanta', 'Un euro e settantacinque', 'Sette euro'],
    right: 2,
    why: 'Half a kilo costs half of 3,50, which is 1,75: un euro e settantacinque. The comma is the decimal point in Italy.',
  },
  {
    ask: 'Which is the correct way to ask for two hundred grams of prosciutto?',
    replies: ['Vorrei due etti di prosciutto.', 'Vorrei due etti del prosciutto.', 'Vorrei due etti prosciutto.', 'Vorrei due chili a prosciutto.'],
    right: 0,
    why: 'An etto is 100 grams, so due etti is 200 grams. After an amount you use di with no article: due etti di prosciutto.',
  },
  {
    ask: 'How do you write 1.250 in Italian words?',
    replies: ['mille e due cinquanta', 'mille duecentocinquanta e', 'duemilacinquanta', 'milleduecentocinquanta'],
    right: 3,
    why: 'Mille is 1,000, duecento is 200 and cinquanta is 50. Italian numbers join up with no “and”: milleduecentocinquanta.',
  },
  {
    ask: 'You are at the stall and you have everything you need. The seller asks “Altro?” What do you say?',
    replies: ['Altro, grazie.', 'Basta così, grazie.', 'Quanto costa altro?', 'Pago in contanti, altro.'],
    right: 1,
    why: 'Altro? means anything else? Basta così, grazie says that’s all, thanks. Then you ask Quant’è? to hear the total.',
  },
  {
    ask: 'A stranger says “Vada dritto, poi giri a sinistra.” What do you do?',
    replies: ['Turn left, then go straight', 'Go straight, then turn left', 'Go straight, then turn right', 'Turn left and stop'],
    right: 1,
    why: 'Vada dritto is go straight, poi is then, and giri a sinistra is turn left. The order is as spoken: straight first, then left.',
  },
  {
    ask: 'Complete: “Vado ___ ospedale.” (I’m going to the hospital.)',
    replies: ['al', 'alla', 'all’', 'allo'],
    right: 2,
    why: 'Ospedale begins with a vowel, so the article is l’ and a + l’ becomes all’: all’ospedale. Al and alla are for consonants.',
  },
  {
    ask: 'Your friend says “Il sabato vado al mare.” What is she telling you?',
    replies: ['She’s going to the sea this Saturday', 'She’s going to the sea last Saturday', 'She never goes to the sea on Saturdays', 'She goes to the sea every Saturday'],
    right: 3,
    why: 'With il before the day, the present describes a habit: every Saturday. Without the article, sabato vado means this coming Saturday.',
  },
  {
    ask: 'How do you say “May 1” in Italian?',
    replies: ['il uno maggio', 'il primo maggio', 'il maggio uno', 'l’uno maggio'],
    right: 1,
    why: 'The first of the month is the one date that is not a plain number: il primo maggio. Months take no capital letter in Italian.',
  },
  {
    ask: 'A friend invites you out tonight, but you must work. Which reply is correct?',
    replies: ['Purtroppo devo lavorare.', 'Purtroppo posso lavorare.', 'Purtroppo devo di lavorare.', 'Purtroppo voglio di lavorare.'],
    right: 0,
    why: 'Purtroppo is unfortunately, and devo lavorare is I have to work: dovere plus the infinitive, with no di or a.',
  },
  {
    ask: 'You have played the guitar for years. How do you say “I can play the guitar”?',
    replies: ['Posso suonare la chitarra.', 'Devo suonare la chitarra.', 'So suonare la chitarra.', 'Voglio suonare la chitarra.'],
    right: 2,
    why: 'For a learned skill, Italian uses sapere: So suonare la chitarra. Posso would mean you are allowed or the situation lets you.',
  },
  {
    "ask": "Prosciutto costs 2,40 € all’etto. You buy three etti and pay with a 10 euro note. What change do you get?",
    "replies": [
      "Due euro e venti",
      "Due euro e ottanta",
      "Tre euro e venti",
      "Quattro euro e sessanta"
    ],
    "right": 1,
    "why": "Three etti cost 3 × 2,40 = 7,20 €. Ten minus 7,20 is 2,80: due euro e ottanta."
  },
  {
    "ask": "You hear: “Vada dritto fino al semaforo, poi prenda la seconda a sinistra.” What do you do?",
    "replies": [
      "Go straight to the light, then take the second street on the left",
      "Go to the light, turn left, then go straight",
      "Turn left at the second light",
      "Take the second street on the right"
    ],
    "right": 0,
    "why": "Fino al semaforo is as far as the light, and la seconda a sinistra is the second street on the left, taken after it."
  },
  {
    "ask": "A friend writes: “Ci vediamo sabato 14, alle 19.” You are free only after 8 PM. Which reply is clearest?",
    "replies": [
      "Va bene, alle sette.",
      "Purtroppo alle diciannove non posso; alle venti sì.",
      "Alle diciassette, perfetto.",
      "Sabato no, ma alle sette sì."
    ],
    "right": 1,
    "why": "You name the hour you cannot do and the one you can: alle diciannove no, alle venti sì. That avoids a wrong hour."
  },
  {
    "ask": "Which sentence means “We can’t come because we have to work”?",
    "replies": [
      "Non possiamo venire perché dobbiamo lavorare.",
      "Non possiamo venire ma dobbiamo lavorare.",
      "Non posso venire perché dobbiamo lavorare.",
      "Non possiamo venire perché devo lavorare."
    ],
    "right": 0,
    "why": "Perché gives the reason, and both verbs are in the we form: possiamo and dobbiamo. Ma would mean but."
  },
  {
    "ask": "At a café counter a customer asks if a cake contains nuts and you are not sure. What do you say?",
    "replies": [
      "No, penso di no.",
      "Forse, ma non importa.",
      "Non so. Chiedo al responsabile.",
      "Di solito va bene, prenda pure."
    ],
    "right": 2,
    "why": "With an allergy, a guess can hurt someone. Say you do not know and ask the person who does."
  },
  {
    "ask": "At a visitor desk you are not sure of the way to the station. What is the best thing to do?",
    "replies": [
      "Point somewhere and sound sure",
      "Send her the way you think and hope",
      "Tell her it is closed",
      "Say Non lo so, controllo la mappa, and check it"
    ],
    "right": 3,
    "why": "Saying you will check and then checking the map is honest and helpful. A confident guess sends a stranger the wrong way."
  },
  {
    "ask": "Which four facts must a booking hold?",
    "replies": [
      "Date, weather, table color, price",
      "Name, address, age, menu",
      "Name, date and time, number of people, a contact",
      "Contact, tip, menu, parking"
    ],
    "right": 2,
    "why": "A booking needs who, when, how many, and a way to reach them. Then you say it back to confirm."
  },
  {
    "ask": "A customer says: “Il resto non è giusto.” After listening, what do you do first?",
    "replies": [
      "Tell her the till is never wrong",
      "Say Mi dispiace and check the numbers",
      "Ask her to leave",
      "Say nothing and wait"
    ],
    "right": 1,
    "why": "You apologize for the problem and check the facts. Only then do you fix it or call the manager."
  },
  {
    "ask": "Your project is four scenes of 45 seconds each. About how long is the recording?",
    "replies": [
      "About 2 minutes",
      "About 4 minutes",
      "About 6 minutes",
      "About 3 minutes"
    ],
    "right": 3,
    "why": "4 × 45 seconds is 180 seconds, which is 3 minutes."
  },
  {
    "ask": "Which résumé line about your Italian is honest and useful?",
    "replies": [
      "Italian: beginner (A1, self-assessed); recorded a 3-minute role-play",
      "Fluent in Italian",
      "Native-level Italian",
      "Certified Italian interpreter"
    ],
    "right": 0,
    "why": "It gives a level on the European scale, says it is self-assessed, and shows work you really did. The others are claims you could not support."
  },
];
