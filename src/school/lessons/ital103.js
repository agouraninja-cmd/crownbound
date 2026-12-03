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
      { translate: { ask: 'Write in Italian: How much are the tomatoes?', accept: ['quanto costano i pomodori', 'quanto costano i pomodori?'], hint: 'More than one thing, so costano.' } },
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
      { say: 'Scusi is for strangers; scusa for friends. To pass someone, say Permesso? If the person you ask says Non sono di qui, I’m not from here, ask someone else.' },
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
      { translate: { ask: 'Write in Italian: Where is the bank?', accept: ['dov’è la banca', 'dove è la banca', 'scusi dov’è la banca'], hint: 'dov’è + la + the place.' } },
      { translate: { ask: 'Write in Italian: next to the church', accept: ['accanto alla chiesa'], hint: 'accanto a + la = accanto alla …' } },
      { translate: { ask: 'Write in Italian, to a stranger: Turn left.', accept: ['giri a sinistra'], hint: 'giri + a + the side.' } },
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
      { say: 'If you are not sure of your plans, say Dipende, it depends, or Non lo so ancora, I don’t know yet. Plans can stay loose until the day, and that is normal.' },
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
      { translate: { ask: 'Write in Italian: Tomorrow I go to the market.', accept: ['domani vado al mercato', 'vado al mercato domani'], hint: 'Time word + vado + al mercato.' } },
      { translate: { ask: 'Write in Italian: See you at eight.', accept: ['ci vediamo alle otto', 'ci vediamo alle 8'], hint: 'ci vediamo, then alle + the hour.' } },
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
      { translate: { ask: 'Write in Italian: I have to go to the bank.', accept: ['devo andare in banca', 'devo andare alla banca'], hint: 'devo + the infinitive andare.' } },
      { translate: { ask: 'Write in Italian: I can’t come tomorrow.', accept: ['non posso venire domani', 'domani non posso venire'], hint: 'non + posso + venire.' } },
      { translate: { ask: 'Write in Italian: Do you want a coffee? (to a friend)', accept: ['vuoi un caffè', 'vuoi un caffe'], hint: 'tu form of volere: vuoi.' } },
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
];
