// ITAL 104 — Getting Around. Professor Ginevra Tagliaferri, the Piazza Room, the
// Italian House (Manytongues, the Language Campus). The room speaks it-IT.
// The fourth Italian class: travel and the unexpected. Train tickets, stamping
// them and the departure board, a hotel room; the body, mi fa male, mal di…, the
// pharmacy and the doctor; adjectives that agree (alto, alta, alti, alte; grande;
// the colors; describing people and places); the weather, the seasons, Celsius
// and comparing with più… di. The stations: the demonstration table (0), the
// espresso bar with Beppe the barista (1), the market stall with Signora Ornella (2).
//
// Pronunciation lines ("say") follow ITAL 101–103: the stressed syllable in
// capitals; ah eh ee oh oo; ch as in "chin", j as in "jam", ky, ny, ly; a doubled
// consonant is held, so it is written doubled. The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ital104-1',
    title: 'Alla stazione: tickets, stamping them, and a hotel',
    minutes: 14,
    goals: [
      'Buy a train ticket and ask about times and platforms',
      'Know when a regional paper ticket must be stamped, and read a departure board',
      'Check in at a hotel and ask for a room',
    ],
    steps: [
      {
        say: 'Buongiorno! Welcome to ITAL 104. A trip goes right or wrong at three places: the station, the pharmacy, and the weather. We begin at the station.',
        board: {
          title: 'ITAL 104 · Lesson 1: Alla stazione',
          lines: [
            'Buy a ticket: andata, ritorno, classe',
            'Times and platforms: a che ora? da quale binario?',
            'Stamp it: convalidare il biglietto',
            'A hotel: una camera, una prenotazione',
          ],
        },
      },
      { say: 'Italy’s fast trains, like the Frecciarossa, connect the big cities. Regional trains, called regionali, stop in every town and cost much less.' },
      {
        say: 'At the ticket window, la biglietteria, you ask for a biglietto per a place. They will ask: one way or round trip? Which class?',
        board: {
          title: 'Alla biglietteria',
          lines: [
            'Un biglietto per Firenze, per favore.',
            'solo andata (one way) · andata e ritorno (round trip)',
            'prima classe · seconda classe',
            'A che ora parte il treno? Da quale binario?',
            'binario = platform · parte = it leaves',
          ],
        },
      },
      { phrase: { text: 'Un biglietto per Firenze, per favore.', say: 'oon bee-LYEHT-toh pehr fee-REHN-tseh, pehr fah-VOH-reh', means: 'A ticket to Florence, please.' } },
      { phrase: { text: 'Solo andata o andata e ritorno?', say: 'SOH-loh ahn-DAH-tah oh ahn-DAH-tah eh ree-TOHR-noh', means: 'One way or round trip?' } },
      { speak: { text: 'Andata e ritorno, seconda classe.', say: 'ahn-DAH-tah eh ree-TOHR-noh, seh-KOHN-dah KLAHS-seh', means: 'Round trip, second class.' } },
      { say: 'Most stations also have ticket machines, le biglietterie automatiche, with an English option. But a window is better when you have a question.' },
      { speak: { text: 'Da quale binario parte il treno?', say: 'dah KWAH-leh bee-NAH-ryoh PAHR-teh eel TREH-noh', means: 'Which platform does the train leave from?' } },
      { phrase: { text: 'A che ora parte il treno per Roma?', say: 'ah keh OH-rah PAHR-teh eel TREH-noh pehr ROH-mah', means: 'What time does the train to Rome leave?' } },
      {
        check: {
          ask: 'The clerk asks “Solo andata o andata e ritorno?” You are coming back tomorrow, on the same line. What do you say?',
          replies: ['Solo andata.', 'Andata e ritorno.', 'Seconda classe.'],
          right: 1,
          why: 'Andata is the trip out and ritorno the trip back. Andata e ritorno is a round trip. Solo andata is one way only.',
        },
      },
      {
        say: 'A rule that surprises visitors: on regional trains, a paper ticket with no date and time on it must be stamped in a machine on the platform.',
        board: {
          title: 'Convalidare il biglietto',
          lines: [
            'Regional paper ticket, no date or time: stamp it',
            'convalidare = to validate · la convalida = the validation',
            'No stamp: a fine, la multa',
            'Fast-train tickets name a train and a seat: no stamp',
            'Digital tickets: follow the ticket’s own instructions',
          ],
        },
      },
      { say: 'So the sentence you need is: Devo convalidare il biglietto. You know devo from last class. If you cannot find the machine: Dove posso convalidare?' },
      {
        say: 'Now the big board with departures. Partenze are departures, arrivi are arrivals. Times are on the 24-hour clock, as you learned in ITAL 102.',
        board: {
          title: 'Il tabellone',
          lines: [
            'PARTENZE (departures) · ARRIVI (arrivals)',
            'BINARIO 5 · ore 17.15 = alle diciassette e quindici',
            'in ritardo (late) · soppresso (canceled)',
            'Il treno è in ritardo di dieci minuti.',
          ],
        },
      },
      { say: 'If you do not catch an announcement, ask: Può ripetere, per favore? Or: Può parlare più lentamente? That is, could you speak more slowly?' },
      { phrase: { text: 'Il treno è in ritardo.', say: 'eel TREH-noh EH een ree-TAHR-doh', means: 'The train is late.' } },
      {
        check: {
          ask: 'The PARTENZE board says “Bologna · ore 17.15 · binario 3.” Which sentence is right?',
          replies: ['The train from Bologna arrives at 5:15 a.m.', 'The train to Bologna leaves at 5:15 p.m. from platform 3', 'The train to Bologna leaves at 7:15 from platform 17'],
          right: 1,
          why: 'Ore 17.15 on the 24-hour clock is 5:15 p.m. You are on the departures board, and the platform is binario 3.',
        },
      },
      {
        say: 'Now the hotel, l’albergo. You walk up to the desk. If you booked, you say Ho una prenotazione, and give the name it was booked under.',
        board: {
          title: 'In albergo',
          lines: [
            'Ho una prenotazione a nome Rossi.',
            'Vorrei una camera singola / doppia.',
            'per due notti · con bagno',
            'La colazione è inclusa?',
            'A che ora è il check-out?',
          ],
        },
      },
      { say: 'At check-in they ask for your passport or ID, il documento: hotels must register guests. Many cities add a tourist tax, la tassa di soggiorno.' },
      { say: 'The Italian hotel breakfast is small and sweet: a coffee, un cornetto, maybe fruit and bread. It is often served until about ten.' },
      { phrase: { text: 'Ho una prenotazione a nome Rossi.', say: 'OH OO-nah preh-noh-tah-TSYOH-neh ah NOH-meh ROHS-see', means: 'I have a reservation under the name Rossi.' } },
      { phrase: { text: 'Vorrei una camera doppia per due notti.', say: 'vohr-REH-ee OO-nah KAH-meh-rah DOHP-pyah pehr DOO-eh NOHT-tee', means: 'I would like a double room for two nights.' } },
      { speak: { text: 'La colazione è inclusa?', say: 'lah koh-lah-TSYOH-neh EH een-KLOO-zah', means: 'Is breakfast included?' } },
      {
        solve: {
          title: 'The room for three nights',
          prompt: 'A double room costs 85 euros a night. How many euros do you pay for three nights?',
          answer: 255,
          unit: 'euros',
          hints: [
            'You pay the nightly price once for each night.',
            'Multiply 85 by 3.',
            '85 × 3 = 255.',
          ],
          solution: 'Three nights at 85 € a night: 85 × 3 = 255 euros. In Italian: duecentocinquantacinque euro.',
          after: 'Duecentocinquantacinque euro. Say it aloud once, slowly.',
        },
      },
      {
        solve: {
          title: 'The tourist tax',
          prompt: 'A city charges 3 euros of tourist tax per person per night. Two people stay four nights. How many euros is the tax in all?',
          answer: 24,
          unit: 'euros',
          hints: [
            'Count the person-nights: two people for four nights.',
            'Then multiply by 3 euros.',
            '2 × 4 = 8 person-nights; 8 × 3 = 24.',
          ],
          solution: 'Person-nights: 2 people × 4 nights = 8. Tax: 8 × 3 € = 24 euros. Amounts differ by city, so ask: la tassa di soggiorno, quanto è?',
        },
      },
      {
        lab: {
          title: 'Ticket window and reception',
          at: 0,
          intro: 'Come to the demonstration table. It is the ticket window today, and the hotel desk next to it. Let’s get you to Florence and into a bed.',
          steps: [
            { do: 'Ask for the ticket', see: 'You say: “Un biglietto per Firenze, per favore.” The clerk answers: “Solo andata o andata e ritorno?” You say: “Solo andata.” She prints a regional ticket, with no date, time or seat on it.' },
            {
              do: 'Ask about the platform',
              ask: 'She says: “Il treno parte alle quattordici e trenta dal binario due.” When does it leave?',
              replies: ['At 2:30 p.m.', 'At 4:30 a.m.', 'At 12:30 p.m.'],
              right: 0,
              why: 'Quattordici is 14, so alle quattordici e trenta is 14:30, or 2:30 p.m. The platform is binario due, platform 2.',
            },
            { do: 'Stamp your ticket', see: 'Your ticket has no date or time, so you walk to the little machine: “Devo convalidare il biglietto.” You push it in and it clunks: the date and time print on it.' },
            { do: 'Check in at the hotel', see: 'At reception you say: “Ho una prenotazione a nome Rossi.” The receptionist says: “Buongiorno! Il documento, per favore. Una camera doppia per due notti?” You nod.' },
            {
              do: 'Ask about breakfast',
              ask: 'You want to know whether breakfast costs extra. What do you ask?',
              replies: ['La colazione è inclusa?', 'Dov’è la stazione?', 'A che ora parte il treno?'],
              right: 0,
              why: 'Inclusa means included. La colazione è inclusa? is exactly the question: is breakfast included in the price?',
            },
          ],
          record: 'Write a short dialogue at a ticket window in Italian: where to, one way or round trip, and the class.',
          after: 'Ticket stamped, room booked. That is a day of travel taken care of.',
        },
      },
      { translate: { ask: 'Write in Italian: A ticket to Rome, please.', accept: ['Un biglietto per Roma, per favore.', 'un biglietto per roma per favore', 'un biglietto per roma'], hint: 'un biglietto per + the city.' } },
      { translate: { ask: 'Write in Italian: I have a reservation.', accept: ['Ho una prenotazione.'], hint: 'avere: ho. Una prenotazione is feminine.' } },
      { translate: { ask: 'Write in Italian: round trip', accept: ['andata e ritorno'], hint: 'The trip out, and the trip back.' } },
      {
        listen: {
          text: 'Il treno per Milano parte dal binario sette.',
          ask: 'What did she say?',
          replies: ['The Milan train leaves from platform seven', 'The Milan train arrives at seven', 'The train to Rome leaves at seven'],
          right: 0,
          why: 'Parte is it leaves, dal binario sette is from platform seven. She is telling you where to stand, not the time.',
        },
      },
      {
        explain: {
          ask: 'Explain what you must do before boarding with a regional paper ticket that has no date or time on it, and why it matters.',
          look: ['stamp', 'convalidare', 'fine'],
          model: 'You must stamp it in the small machine on the platform: convalidare il biglietto. Without the stamp, a conductor can fine you: la multa.',
        },
      },
      { pause: 'Domande? Any questions about tickets, the board or the hotel? Ask me, hold V to talk or type it.' },
      { say: 'Next time we handle the unexpected: what to say when something hurts. Before then, plan a trip in your head, and say each step in Italian.' },
    ],
    recap: [
      'Un biglietto per… , solo andata or andata e ritorno, prima or seconda classe. A che ora parte? Da quale binario?',
      'A regional paper ticket with no date and time must be stamped before you board: convalidare il biglietto. Check the ticket’s own instructions.',
      'The board: partenze, arrivi, binario, in ritardo, soppresso. Times use the 24-hour clock.',
      'At a hotel: Ho una prenotazione a nome…; Vorrei una camera singola or doppia; La colazione è inclusa? Expect to show il documento.',
    ],
    words: [
      { term: 'il biglietto', means: 'the ticket', say: 'eel bee-LYEHT-toh' },
      { term: 'solo andata', means: 'one way', say: 'SOH-loh ahn-DAH-tah' },
      { term: 'andata e ritorno', means: 'round trip', say: 'ahn-DAH-tah eh ree-TOHR-noh' },
      { term: 'il binario', means: 'the platform', say: 'eel bee-NAH-ryoh' },
      { term: 'il treno', means: 'the train', say: 'eel TREH-noh' },
      { term: 'convalidare', means: 'to validate, to stamp', say: 'kohn-vah-lee-DAH-reh' },
      { term: 'in ritardo', means: 'late', say: 'een ree-TAHR-doh' },
      { term: 'la camera', means: 'the room', say: 'lah KAH-meh-rah' },
      { term: 'singola, doppia', means: 'single, double', say: 'SEEN-goh-lah, DOHP-pyah' },
      { term: 'la prenotazione', means: 'the reservation', say: 'lah preh-noh-tah-TSYOH-neh' },
      { term: 'la notte', means: 'the night', say: 'lah NOHT-teh' },
      { term: 'il documento', means: 'ID, the document', say: 'eel doh-koo-MEHN-toh' },
      { term: 'la colazione', means: 'breakfast', say: 'lah koh-lah-TSYOH-neh' },
      { term: 'inclusa', means: 'included (fem.)', say: 'een-KLOO-zah' },
    ],
    homework: {
      deed: 'Plan an imaginary Italian train trip and a hotel night in Italian',
      how: 'Pick two Italian cities. On the Trenitalia site, find a real train between them and write down in Italian: the time it leaves (24-hour clock), the platform if shown, the price and the class. Then write what you would say at the ticket window and at hotel reception, in six sentences, and read them aloud.',
      link: 'https://www.trenitalia.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ital104-2',
    title: 'Mi fa male…: the body, the pharmacy, the doctor',
    minutes: 14,
    goals: [
      'Name the main parts of the body and say what hurts with mi fa male',
      'Describe symptoms with ho mal di… and da for how long',
      'Ask for help at a pharmacy and with a doctor',
    ],
    steps: [
      {
        say: 'Buongiorno! Nobody plans to be ill on holiday, and everyone should know how to say it. Today you learn the body and how to ask for help.',
        board: {
          title: 'ITAL 104 · Lesson 2: Mi fa male…',
          lines: [
            'The body: la testa, il braccio, il piede',
            'What hurts: mi fa male…, ho mal di…',
            'How long: da due giorni',
            'The pharmacy and the doctor',
          ],
        },
      },
      {
        say: 'First the parts of the body. Learn each with its article, as always. Start with the head and the trunk.',
        board: {
          title: 'Il corpo (1)',
          lines: [
            'la testa (head) · il collo (neck) · la gola (throat)',
            'la schiena (back) · la pancia (belly)',
            'lo stomaco (stomach) · il cuore (heart)',
            'il naso (nose) · la bocca (mouth) · l’occhio (eye)',
            'il dente (tooth)',
          ],
        },
      },
      {
        say: 'Now the limbs. Watch the plurals: il braccio becomes le braccia, il dito becomes le dita, and la mano becomes le mani, even though it ends in o.',
        board: {
          title: 'Il corpo (2)',
          lines: [
            'il braccio → le braccia · la mano → le mani',
            'il dito → le dita · la gamba · il piede → i piedi',
            'il ginocchio (knee)',
            'Italian says the article, not “my”:',
            'la testa, not “la mia testa”',
          ],
        },
      },
      {
        say: 'To say something hurts, say Mi fa male, literally it does me hurt. The thing that hurts is the subject. One thing: fa. Several: fanno.',
      },
      { say: 'So: Mi fa male la testa, my head hurts, but Mi fanno male i piedi, my feet hurt. Ask yourself first: one thing, or several?' },
      { phrase: { text: 'Mi fa male la gola.', say: 'mee FAH MAH-leh lah GOH-lah', means: 'My throat hurts.' } },
      { phrase: { text: 'Mi fanno male i piedi.', say: 'mee FAHN-noh MAH-leh ee PYEH-dee', means: 'My feet hurt.' } },
      { speak: { text: 'Mi fa male la schiena.', say: 'mee FAH MAH-leh lah SKYEH-nah', means: 'My back hurts.' } },
      {
        check: {
          ask: 'Your legs hurt after a long walk. Which sentence is right?',
          replies: ['Mi fa male le gambe.', 'Mi fanno male le gambe.', 'Mi fanno male la gamba.'],
          right: 1,
          why: 'Le gambe is plural, so the verb is plural too: fanno. Mi fa male la gamba would be one leg.',
        },
      },
      {
        say: 'There is a second way. Ho mal di, I have an ache of. It is short, and you use it with no article: mal di testa, mal di gola, mal di pancia.',
        board: {
          title: 'Ho mal di…',
          lines: [
            'Ho mal di testa. · Ho mal di gola.',
            'Ho mal di pancia. · Ho mal di schiena.',
            'Ho mal di denti. · Ho mal di stomaco.',
            'Ho la febbre. · Ho la tosse. · Ho il raffreddore.',
            'Non mi sento bene. · Sto male. (I feel ill.)',
          ],
        },
      },
      { phrase: { text: 'Ho mal di testa e ho la febbre.', say: 'OH mahl dee TEH-stah eh OH lah FEHB-breh', means: 'I have a headache and I have a fever.' } },
      { speak: { text: 'Non mi sento bene.', say: 'nohn mee SEHN-toh BEH-neh', means: 'I don’t feel well.' } },
      {
        say: 'For how long, Italian uses the present and da. Ho mal di testa da due giorni: I have had a headache for two days, and I still do.',
      },
      {
        check: {
          ask: 'The doctor asks “Da quanto tempo ha la febbre?” You answer “Da ieri.” What did you say?',
          replies: ['Since yesterday', 'It was yesterday only', 'Until tomorrow'],
          right: 0,
          why: 'Da ieri means since yesterday. With da, the present tense says the problem started then and is still going on.',
        },
      },
      {
        say: 'The pharmacy, la farmacia, has a green cross sign. A pharmacist will advise you on minor problems. Use Ha qualcosa per…? Do you have something for…?',
        board: {
          title: 'In farmacia',
          lines: [
            'Ha qualcosa per il mal di gola?',
            'Vorrei qualcosa per la tosse.',
            'Serve la ricetta? (Do I need a prescription?)',
            'Una compressa due volte al giorno.',
            'dopo i pasti (after meals) · prima di dormire',
          ],
        },
      },
      { say: 'Not every pharmacy is open at night. Look for la farmacia di turno, the pharmacy on duty. A closed pharmacy usually posts the nearest one on its door.' },
      { phrase: { text: 'Ha qualcosa per il mal di gola?', say: 'AH kwahl-KOH-zah pehr eel mahl dee GOH-lah', means: 'Do you have something for a sore throat?' } },
      { phrase: { text: 'Serve la ricetta?', say: 'SEHR-veh lah ree-CHEHT-tah', means: 'Do I need a prescription?' } },
      { say: 'The pharmacist may say: Una compressa due volte al giorno, one tablet twice a day. Follow the label, and ask if you are unsure. That is her job.' },
      {
        say: 'For a doctor say il medico, or il dottore (man) and la dottoressa (woman). For an emergency, the number is 112, across the EU.',
        board: {
          title: 'Dal medico',
          lines: [
            'Ho bisogno di un medico.',
            'Sono allergico/a alle arachidi. (m. / f.)',
            'Il pronto soccorso = the emergency room',
            '112 = emergency number in Italy and the EU',
            'Aiuto! = Help!',
          ],
        },
      },
      { say: 'The doctor may ask: Dove le fa male? Where does it hurt? Point and say Qui, here, then say what it feels like: un dolore forte, a strong pain.' },
      { speak: { text: 'Ho bisogno di un medico.', say: 'OH bee-ZOH-nyoh dee oon MEH-dee-koh', means: 'I need a doctor.' } },
      { phrase: { text: 'Sono allergica alle arachidi.', say: 'SOH-noh ahl-LEHR-jee-kah AHL-leh ah-RAH-kee-dee', means: 'I’m allergic to peanuts. (a woman speaking)' } },
      {
        lab: {
          title: 'The body chart and the pharmacy',
          at: 0,
          intro: 'Come to the demonstration table. I have a chart of the body on it, and a pharmacy counter beside it. You are the patient.',
          steps: [
            { do: 'Point and name', see: 'You touch the chart and say: “La testa, la gola, la schiena, il braccio, le mani.” Each word is in the chart’s label. Say them with the article.' },
            {
              do: 'Say what hurts',
              ask: 'You point to both of your hands on the chart. What do you say?',
              replies: ['Mi fanno male le mani.', 'Mi fa male la mano.', 'Mi fanno male la mani.'],
              right: 0,
              why: 'Two hands: le mani, plural. So the verb is fanno. Mi fa male la mano would be one hand.',
            },
            { do: 'Go to the pharmacy', see: 'At the counter you say: “Buongiorno. Ho mal di gola da due giorni. Ha qualcosa?” The pharmacist nods and puts a box on the counter.' },
            {
              do: 'Read her instructions',
              ask: 'She says: “Una compressa due volte al giorno, dopo i pasti.” What do you do?',
              replies: ['Take one tablet twice a day, after meals', 'Take two tablets once a day, before meals', 'Take one tablet a week, after dinner'],
              right: 0,
              why: 'Una compressa is one tablet, due volte al giorno is twice a day, and dopo i pasti is after meals.',
            },
            { do: 'Ask about the prescription', see: 'You say: “Serve la ricetta?” She shakes her head: “No, è senza ricetta.” It needs no prescription. You pay and say: “Grazie, arrivederci!”' },
          ],
          record: 'Write three sentences about a time you felt ill: what hurt, and for how long. Use mi fa male and da.',
          after: 'You can now say what is wrong and get help, all in Italian. That is real confidence when you are far from home.',
        },
      },
      { translate: { ask: 'Write in Italian: My stomach hurts.', accept: ['Mi fa male lo stomaco.', 'mi fa male la pancia', 'ho mal di stomaco', 'ho mal di pancia', 'lo stomaco mi fa male', 'la pancia mi fa male', 'ho male allo stomaco', 'ho male alla pancia'], hint: 'Mi fa male, then lo stomaco or la pancia.' } },
      { translate: { ask: 'Write in Italian: My feet hurt.', accept: ['Mi fanno male i piedi.', 'i piedi mi fanno male', 'ho male ai piedi'], hint: 'Plural, so fanno.' } },
      { translate: { ask: 'Write in Italian: I have a fever.', accept: ['Ho la febbre.', 'ho febbre'], hint: 'avere + la febbre.' } },
      {
        listen: {
          text: 'Mi fa male la schiena da una settimana.',
          ask: 'What is the problem?',
          replies: ['A back that has hurt for a week', 'A headache that ended last week', 'A back that will hurt next week'],
          right: 0,
          why: 'La schiena is the back, mi fa male is it hurts me, and da una settimana is for a week, still going on.',
        },
      },
      {
        note: {
          prompt: 'In your own words: when do you use fa and when fanno after mi…male? Write one example of each.',
          example: 'Mi fa male la testa (one thing). Mi fanno male le gambe (several things).',
        },
      },
      { pause: 'Domande? Any questions about the body, the pharmacy or the doctor? Ask me, hold V to talk or type it.' },
      { say: 'Next time: describing people and places. Before then, name five body parts on yourself in Italian, with the article.' },
    ],
    recap: [
      'Mi fa male + one thing, mi fanno male + several: mi fa male la testa, mi fanno male i piedi. Use the article, not “my”.',
      'Ho mal di testa, di gola, di pancia, di schiena, di denti. Ho la febbre, la tosse, il raffreddore.',
      'Da + the present says how long: ho la tosse da due giorni. Da quanto tempo? asks for how long.',
      'In a pharmacy: Ha qualcosa per…? Serve la ricetta? In an emergency call 112; say Ho bisogno di un medico.',
    ],
    words: [
      { term: 'la testa', means: 'the head', say: 'lah TEH-stah' },
      { term: 'la gola', means: 'the throat', say: 'lah GOH-lah' },
      { term: 'la schiena', means: 'the back', say: 'lah SKYEH-nah' },
      { term: 'la pancia', means: 'the belly', say: 'lah PAHN-chah' },
      { term: 'il braccio', means: 'the arm (plural: le braccia)', say: 'eel BRAHT-choh' },
      { term: 'la mano', means: 'the hand (plural: le mani)', say: 'lah MAH-noh' },
      { term: 'il piede', means: 'the foot', say: 'eel PYEH-deh' },
      { term: 'mi fa male', means: 'it hurts me', say: 'mee FAH MAH-leh' },
      { term: 'ho mal di testa', means: 'I have a headache', say: 'OH mahl dee TEH-stah' },
      { term: 'la febbre', means: 'the fever', say: 'lah FEHB-breh' },
      { term: 'la tosse', means: 'the cough', say: 'lah TOHS-seh' },
      { term: 'la ricetta', means: 'the prescription', say: 'lah ree-CHEHT-tah' },
      { term: 'la compressa', means: 'the tablet', say: 'lah kohm-PREHS-sah' },
      { term: 'il medico', means: 'the doctor', say: 'eel MEH-dee-koh' },
    ],
    homework: {
      deed: 'Make an Italian card for emergencies, in your own words',
      how: 'On a card or a note on your phone write, in Italian: your name, “Sono allergico/a a…” (or “Non ho allergie”), “Ho bisogno di un medico”, “Mi fa male…” with three body parts, and the number 112. Say each line aloud. Keep it in your wallet when you travel. If you take any medicine, add its name and check the spelling with a pharmacist.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ital104-3',
    title: 'Com’è? Adjectives that agree: alto, alta, alti, alte',
    minutes: 14,
    goals: [
      'Make an adjective agree with its noun in gender and number',
      'Describe people, places and things, with colors, size and character',
      'Know where the adjective goes, and a few that go first',
    ],
    steps: [
      {
        say: 'Buongiorno! On your trip you will want to describe what you see: a tall man, a small hotel, a red scarf. Today adjectives, and how they change.',
        board: {
          title: 'ITAL 104 · Lesson 3: Com’è?',
          lines: [
            'Adjectives agree: alto, alta, alti, alte',
            'The adjectives in -e: grande, verde',
            'Colors, hair and eyes, character',
            'Where the adjective goes in the phrase',
          ],
        },
      },
      {
        say: 'In Italian, an adjective matches its noun in gender and number. Most adjectives have four endings, like alto, tall. They change just like nouns do.',
        board: {
          title: 'alto — four endings',
          lines: [
            'un ragazzo alto      due ragazzi alti',
            'una ragazza alta     due ragazze alte',
            'o = masculine singular · a = feminine singular',
            'i = masculine plural · e = feminine plural',
          ],
        },
      },
      { phrase: { text: 'Mio fratello è alto.', say: 'MEE-oh frah-TEHL-loh EH AHL-toh', means: 'My brother is tall.' } },
      { phrase: { text: 'Mia sorella è alta.', say: 'MEE-ah soh-REHL-lah EH AHL-tah', means: 'My sister is tall.' } },
      { speak: { text: 'Mia sorella è alta e bionda.', say: 'MEE-ah soh-REHL-lah EH AHL-tah eh BYOHN-dah', means: 'My sister is tall and blonde.' } },
      { say: 'Many adjectives end in -e. They only have two forms. Grande is both masculine and feminine, and its plural is grandi. Verde, verdi works the same way.' },
      {
        say: 'So the -e adjectives are easy: one form for singular, one for plural, any gender. Gentile, kind, is another one.',
        board: {
          title: 'grande — two endings',
          lines: [
            'un uomo gentile       una donna gentile',
            'due uomini gentili    due donne gentili',
            'un albergo grande     una camera grande',
            'due alberghi grandi   due camere grandi',
          ],
        },
      },
      {
        check: {
          ask: 'Complete: “Le mie sorelle sono ___.” (gentile)',
          replies: ['gentile', 'gentili', 'gentilo'],
          right: 1,
          why: 'Gentile ends in -e, so it has two forms: gentile in the singular and gentili in the plural. Sorelle is plural, so: gentili.',
        },
      },
      {
        say: 'Colors follow the same rules. Rosso, red, has four endings. Verde, green, has two. And a few colors never change at all: blu, rosa, viola.',
        board: {
          title: 'I colori',
          lines: [
            'rosso, giallo, nero, bianco: four endings',
            'verde, marrone: two endings (verdi, marroni)',
            'blu, rosa, viola: never change',
            'le scarpe rosse · i pantaloni blu · le mele verdi',
            'bianco → bianchi, bianche (the h keeps the hard c)',
          ],
        },
      },
      { phrase: { text: 'Le arance sono dolci e i limoni sono gialli.', say: 'leh ah-RAHN-cheh SOH-noh DOHL-chee eh ee lee-MOH-nee SOH-noh JAHL-lee', means: 'The oranges are sweet and the lemons are yellow.' } },
      {
        say: 'Where does it go? Usually after the noun: una camera grande, un caffè forte. A few short ones go before: bello, buono, piccolo, nuovo, vecchio.',
        board: {
          title: 'Where it goes',
          lines: [
            'After the noun, usually: una camera pulita (clean)',
            'Before the noun: bello, buono, piccolo, nuovo, vecchio',
            'Che bella giornata!    un buon caffè',
            'un piccolo albergo      una città antica',
          ],
        },
      },
      { say: 'Position can change meaning. Un uomo grande is a big, tall man; un grand’uomo is a great man. For now: after the noun is the safe place.' },
      { phrase: { text: 'Che bella giornata!', say: 'keh BEHL-lah johr-NAH-tah', means: 'What a beautiful day!' } },
      { speak: { text: 'Che bella giornata!', say: 'keh BEHL-lah johr-NAH-tah', means: 'What a beautiful day!' } },
      {
        say: 'Now people. The question is Com’è? for one person, Come sono? for several. You describe with essere and an adjective, or with avere and hair and eyes.',
        board: {
          title: 'Com’è?',
          lines: [
            'È alto/a · basso/a (short) · magro/a (thin)',
            'Ha i capelli biondi, castani, neri, lunghi, corti',
            'Ha gli occhi azzurri, verdi, marroni',
            'È simpatico, gentile, divertente, serio, timido',
            'simpatico = nice, likeable (not “sympathetic”)',
          ],
        },
      },
      { say: 'Very is molto before an adjective, and there it never changes: Sono molto alti. Too is troppo: troppo caro, too expensive, as at the market.' },
      { phrase: { text: 'Mio fratello è simpatico e divertente.', say: 'MEE-oh frah-TEHL-loh EH seem-PAH-tee-koh eh dee-vehr-TEHN-teh', means: 'My brother is nice and funny.' } },
      { speak: { text: 'Ha i capelli neri e gli occhi verdi.', say: 'AH ee kah-PEHL-lee NEH-ree eh lyee OHK-kee VEHR-dee', means: 'He has black hair and green eyes.' } },
      {
        say: 'Careful with a mixed group. If you describe a boy and a girl together, the adjective goes masculine plural. Marco e Anna sono alti.',
      },
      {
        say: 'And your own gender counts too. A man says Sono stanco, I’m tired. A woman says Sono stanca. Same for contento and contenta, happy.',
      },
      {
        check: {
          ask: 'Marco and Giulia are tired. Which sentence is right?',
          replies: ['Marco e Giulia sono stanche.', 'Marco e Giulia sono stanchi.', 'Marco e Giulia sono stanca.'],
          right: 1,
          why: 'With a mixed group, masculine plural wins: stanchi. The h keeps the hard c sound. Stanche is for all women.',
        },
      },
      {
        solve: {
          title: 'The two sisters',
          prompt: 'Complete with the right form of alto: “Le due sorelle sono ___.” Type one word.',
          answer: 'alte',
          hints: [
            'Sorelle is feminine and plural.',
            'Alto has four endings: o, a, i, e.',
            'Feminine plural ends in -e.',
          ],
          solution: 'Sorelle is feminine and plural, so alto becomes alte: le due sorelle sono alte.',
        },
      },
      {
        solve: {
          title: 'The oranges',
          prompt: 'Complete with the right form of dolce (sweet): “Le arance sono ___.” Type one word.',
          answer: 'dolci',
          hints: [
            'Dolce ends in -e: it has two forms.',
            'Arance is plural.',
            'The plural of an -e adjective ends in -i.',
          ],
          solution: 'Dolce is an -e adjective, so it has only dolce and dolci. Le arance is plural: dolci.',
        },
      },
      {
        lab: {
          title: 'Ornella’s stall, described',
          at: 2,
          intro: 'Come to the market stall. Signora Ornella is describing her tomatoes, zucchine and bananas, and she wants to hear you describe them back.',
          steps: [
            { do: 'Listen to her', see: 'Ornella says: “Questi pomodori sono rossi e maturi. Le banane sono dolci. Tutto è fresco!” Questi means these, maturi means ripe, and tutto è fresco is everything is fresh.' },
            {
              do: 'Describe the tomatoes',
              ask: 'Complete: “I pomodori sono ___.” (rosso)',
              replies: ['rossi', 'rosse', 'rosso'],
              right: 0,
              why: 'Pomodori is masculine plural, so rosso becomes rossi: i pomodori sono rossi.',
            },
            {
              do: 'Describe the zucchini',
              ask: 'Complete: “Le zucchine sono ___.” (verde)',
              replies: ['verde', 'verdi', 'verda'],
              right: 1,
              why: 'Zucchine is plural, and verde is an -e adjective: its plural is verdi. Le zucchine sono verdi.',
            },
            {
              do: 'Describe the banana',
              ask: 'Complete: “La banana è ___.” (giallo)',
              replies: ['giallo', 'gialle', 'gialla'],
              right: 2,
              why: 'Banana is feminine singular, so giallo takes the feminine singular ending: gialla.',
            },
            { do: 'Pay the compliment', see: 'You say: “Che frutta bellissima!” Ornella laughs and gives you a little basil: “Per Lei, un regalo.” Bellissima means very beautiful, with the feminine ending to match frutta.' },
          ],
          record: 'Describe a person you know in Italian in three sentences: height, hair and eyes, and character.',
          after: 'You are describing the world now: colors, sizes, people. That is half of any conversation.',
        },
      },
      { translate: { ask: 'Write in Italian: My sister is tall and blonde.', accept: ['Mia sorella è alta e bionda.'], hint: 'Both adjectives take the feminine ending.' } },
      { translate: { ask: 'Write in Italian: a small hotel', accept: ['un piccolo albergo', 'un albergo piccolo', 'un piccolo hotel', 'un hotel piccolo'], hint: 'Piccolo may go before the noun.' } },
      { translate: { ask: 'Write in Italian: the red tomatoes', accept: ['i pomodori rossi'], hint: 'Masculine plural: i pomodori, and rosso → rossi.' } },
      {
        listen: {
          text: 'Mio nonno è basso, ma molto simpatico.',
          ask: 'What do you learn about the speaker’s grandfather?',
          replies: ['He is short but very nice', 'He is tall and serious', 'He is old and tired'],
          right: 0,
          why: 'Basso is short, ma is but, and simpatico is likeable. Molto simpatico is very nice.',
        },
      },
      {
        note: {
          prompt: 'Write the four forms of an adjective you like, and a noun for each one.',
          example: 'alto, alta, alti, alte: un uomo alto, una donna alta, due uomini alti, due donne alte.',
        },
      },
      { pause: 'Domande? Any questions about agreement, colors or where the adjective goes? Ask me, hold V to talk or type it.' },
      { say: 'Next time: the weather, the seasons and how to compare things. Before then, describe three objects in your room in Italian, with agreement.' },
    ],
    recap: [
      'An adjective matches its noun in gender and number. alto has four endings: alto, alta, alti, alte; grande has two: grande, grandi.',
      'Colors agree too (rossa, rossi). Blu, rosa and viola never change. Bianco makes bianchi and bianche.',
      'The adjective usually follows the noun; bello, buono, piccolo, nuovo and vecchio often go first: una bella giornata.',
      'Describe people with essere (è alto, è simpatica) and avere (ha i capelli biondi). A mixed group takes the masculine plural.',
    ],
    words: [
      { term: 'alto, alta', means: 'tall (m., f.)', say: 'AHL-toh, AHL-tah' },
      { term: 'basso, bassa', means: 'short (m., f.)', say: 'BAHS-soh, BAHS-sah' },
      { term: 'grande', means: 'big, large', say: 'GRAHN-deh' },
      { term: 'piccolo', means: 'small', say: 'PEEK-koh-loh' },
      { term: 'simpatico', means: 'nice, likeable', say: 'seem-PAH-tee-koh' },
      { term: 'gentile', means: 'kind', say: 'jehn-TEE-leh' },
      { term: 'divertente', means: 'funny, fun', say: 'dee-vehr-TEHN-teh' },
      { term: 'i capelli', means: 'the hair', say: 'ee kah-PEHL-lee' },
      { term: 'gli occhi', means: 'the eyes', say: 'lyee OHK-kee' },
      { term: 'rosso', means: 'red', say: 'ROHS-soh' },
      { term: 'verde', means: 'green', say: 'VEHR-deh' },
      { term: 'giallo', means: 'yellow', say: 'JAHL-loh' },
      { term: 'bello', means: 'beautiful, nice', say: 'BEHL-loh' },
      { term: 'stanco', means: 'tired', say: 'STAHN-koh' },
    ],
    homework: {
      deed: 'Describe five people and five objects in Italian, with agreement',
      how: 'On paper, describe five people you know (height, hair, eyes, one character word) and five objects around you (size, color), always in a full sentence: Mia madre è bassa e ha i capelli castani. Then circle every adjective and check that it matches its noun in gender and number. Read the ten sentences aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ital104-4',
    title: 'Che tempo fa? Weather, seasons and comparing',
    minutes: 14,
    goals: [
      'Say what the weather is, and tell fa caldo from ho caldo',
      'Name the seasons and read temperatures in Celsius',
      'Compare things with più… di, meno… di and come',
    ],
    steps: [
      {
        say: 'Buongiorno! Last lesson of ITAL 104. Everyone talks about the weather, in every language, and in Italian you can also compare. Che tempo fa?',
        board: {
          title: 'ITAL 104 · Lesson 4: Che tempo fa?',
          lines: [
            'The weather: fa caldo, piove, nevica',
            'The seasons and temperatures in °C',
            'ho caldo (I feel hot) or fa caldo (it is hot)',
            'Comparing: più… di, meno… di, come',
          ],
        },
      },
      {
        say: 'The weather uses fa, from fare. Literally, it makes hot, it makes cold. A few other expressions use c’è, and a few are one-word verbs.',
        board: {
          title: 'Che tempo fa?',
          lines: [
            'Fa caldo · Fa freddo · Fa fresco · Fa bel tempo',
            'C’è il sole · C’è vento · C’è nebbia (fog)',
            'Piove (it rains) · Nevica (it snows)',
            'È nuvoloso (cloudy) · Il cielo è sereno (clear)',
          ],
        },
      },
      { phrase: { text: 'Che tempo fa oggi?', say: 'keh TEHM-poh FAH OHD-jee', means: 'What’s the weather like today?' } },
      { phrase: { text: 'Oggi fa freddo e piove.', say: 'OHD-jee FAH FREHD-doh eh PYOH-veh', means: 'Today it’s cold and it’s raining.' } },
      { phrase: { text: 'C’è il sole e fa caldo.', say: 'CHEH eel SOH-leh eh FAH KAHL-doh', means: 'It’s sunny and hot.' } },
      { speak: { text: 'Oggi c’è vento.', say: 'OHD-jee CHEH VEHN-toh', means: 'Today it’s windy.' } },
      {
        say: 'A trap. How you feel differs from the weather. For yourself use avere: Ho caldo, I’m hot; ho freddo, I’m cold. Fa caldo is the weather.',
      },
      { say: 'Do not say sono caldo or sono freddo for yourself. In Italian the weather does the making, fa, and you are the one who has the feeling, ho.' },
      {
        check: {
          ask: 'You are standing in the snow with no coat. What do you say about yourself?',
          replies: ['Fa freddo.', 'Ho freddo.', 'Sono freddo.'],
          right: 1,
          why: 'For how you feel, use avere: ho freddo. Fa freddo describes the weather. Sono freddo is not how Italians say it.',
        },
      },
      {
        say: 'Italy uses Celsius, not Fahrenheit. You say Ci sono venti gradi, there are twenty degrees. To convert to Fahrenheit, multiply by 9/5 and add 32.',
        board: {
          title: 'Celsius to Fahrenheit',
          lines: [
            '°F = °C × 9/5 + 32',
            '0 °C = 32 °F · 20 °C = 68 °F · 30 °C = 86 °F',
            'Ci sono venti gradi. (It is 20 °C.)',
            'cinque gradi sotto zero (−5 °C)',
          ],
        },
      },
      {
        solve: {
          title: 'A hot afternoon',
          prompt: 'The forecast says “Ci sono trentacinque gradi.” What is that in degrees Fahrenheit? Use °F = °C × 9/5 + 32.',
          answer: 95,
          unit: '°F',
          hints: [
            'Multiply 35 by 9/5, which is the same as multiplying by 1.8.',
            '35 × 1.8 = 63. Now add 32.',
            '63 + 32 = 95.',
          ],
          solution: '35 × 9/5 = 63. Then 63 + 32 = 95 °F. Trentacinque gradi is a very hot day.',
          after: 'Novantacinque gradi Fahrenheit. Pack a hat.',
        },
      },
      {
        solve: {
          title: 'A cool morning',
          prompt: 'The forecast says “Ci sono quindici gradi.” What is that in degrees Fahrenheit?',
          answer: 59,
          unit: '°F',
          hints: [
            'Use the same formula: multiply by 9/5, then add 32.',
            '15 × 1.8 = 27.',
            '27 + 32 = 59.',
          ],
          solution: '15 × 9/5 = 27. Then 27 + 32 = 59 °F. Quindici gradi is cool, and you want a jacket.',
        },
      },
      {
        say: 'The seasons: la primavera, l’estate, l’autunno, l’inverno. With a season you use in and no article: in estate, in inverno.',
        board: {
          title: 'Le stagioni',
          lines: [
            'la primavera (spring) · l’estate (summer)',
            'l’autunno (autumn) · l’inverno (winter)',
            'In estate fa molto caldo.',
            'In inverno nevica in montagna.',
          ],
        },
      },
      { phrase: { text: 'In estate fa molto caldo.', say: 'een eh-STAH-teh FAH MOHL-toh KAHL-doh', means: 'In summer it is very hot.' } },
      { phrase: { text: 'In inverno nevica in montagna.', say: 'een een-VEHR-noh NEH-vee-kah een mohn-TAH-nyah', means: 'In winter it snows in the mountains.' } },
      { speak: { text: 'In inverno nevica in montagna.', say: 'een een-VEHR-noh NEH-vee-kah een mohn-TAH-nyah', means: 'In winter it snows in the mountains.' } },
      {
        say: 'Now comparing. Più is more, meno is less. Più grande di means bigger than. The word for than is di. And come means as, for equal things.',
        board: {
          title: 'Comparare',
          lines: [
            'più … di (more … than): Roma è più grande di Bologna.',
            'meno … di (less … than): Oggi fa meno caldo di ieri.',
            'come (as … as): Marco è alto come Luca.',
            'di + il = del: più alto del fratello',
            'di + l’ = dell’: più veloce dell’autobus',
          ],
        },
      },
      { say: 'When both sides start with a word like in or a, use che, not di: Fa più caldo in estate che in inverno. Before a plain noun or name, use di.' },
      { say: 'And for equal things, come: Marco è alto come Luca. You may also hear tanto… quanto, but come will always do.' },
      { phrase: { text: 'Oggi fa più freddo di ieri.', say: 'OHD-jee fah PYOO FREHD-doh dee YEH-ree', means: 'Today it is colder than yesterday.' } },
      { speak: { text: 'Roma è più grande di Bologna.', say: 'ROH-mah EH PYOO GRAHN-deh dee boh-LOH-nyah', means: 'Rome is bigger than Bologna.' } },
      {
        check: {
          ask: 'Which sentence means “The train is faster than the bus”?',
          replies: ['Il treno è più veloce dell’autobus.', 'Il treno è veloce come più l’autobus.', 'Il treno è più veloce l’autobus.'],
          right: 0,
          why: 'Più veloce means faster, and di + l’autobus joins into dell’autobus. Più comes before the adjective, and di before what you compare to.',
        },
      },
      {
        say: 'For the best of all, add the article: il più, la più. Il Po è il fiume più lungo d’Italia. Questa è la camera più bella.',
        board: {
          title: 'Il superlativo',
          lines: [
            'il / la più + adjective',
            'Il Po è il fiume più lungo d’Italia.',
            'Questa è la camera più bella.',
            'buono → migliore · bene → meglio',
            'cattivo → peggiore · male → peggio',
          ],
        },
      },
      { say: 'Four irregular ones. Migliore is better, for a thing. Meglio is better, for how you do something. Peggiore and peggio are the same pair for worse.' },
      {
        check: {
          ask: 'You had a fever yesterday. Today you feel better. Which do you say?',
          replies: ['Sto migliore di ieri.', 'Sto meglio di ieri.', 'Sto più buono di ieri.'],
          right: 1,
          why: 'Meglio is the comparative of bene, used with verbs: sto meglio, I’m doing better. Migliore goes with a noun, like la migliore pizza.',
        },
      },
      {
        lab: {
          title: 'Talking about the weather with Beppe',
          at: 1,
          intro: 'Come to the espresso bar. Beppe is looking out the window and wants to talk about the weather. Join in.',
          steps: [
            { do: 'Start the conversation', see: 'You say: “Che tempo fa oggi?” Beppe sighs: “Oggi fa freddo e c’è nebbia. Ieri c’era il sole.” (Yesterday it was sunny. We will learn this form in ITAL 201.)' },
            {
              do: 'Compare the days',
              ask: 'Beppe says: “Oggi fa più freddo di ieri.” Which day was colder?',
              replies: ['Today', 'Yesterday', 'They are the same'],
              right: 0,
              why: 'Più freddo di ieri means colder than yesterday. Today is colder.',
            },
            { do: 'Say how you feel', see: 'You say: “Ho freddo. Vorrei un caffè caldo.” Beppe laughs: “Subito! Con un caffè si sente meno il freddo.” With a coffee you feel the cold less. He makes it.' },
            {
              do: 'Hear the weekend forecast',
              ask: 'Beppe says: “Sabato nevica in montagna.” What is the forecast?',
              replies: ['Snow in the mountains on Saturday', 'Rain in the city on Sunday', 'Sun in the mountains on Saturday'],
              right: 0,
              why: 'Sabato is Saturday, nevica is it snows, in montagna is in the mountains. A present verb with a day is a plan or a forecast.',
            },
            { do: 'Compare the seasons', see: 'You say: “In estate fa più caldo che in inverno, ma preferisco l’autunno.” Beppe nods: “Anch’io!” Preferisco means I prefer.' },
          ],
          record: 'Write three sentences about the weather where you live: now, in each season, and one comparison with più… di.',
          after: 'Small talk is a real skill. In Italy the weather is the start of every conversation.',
        },
      },
      { translate: { ask: 'Write in Italian: Today it is cold.', accept: ['Oggi fa freddo.', 'fa freddo oggi'], hint: 'The weather uses fa.' } },
      { translate: { ask: 'Write in Italian: It is raining.', accept: ['Piove.', 'sta piovendo'], hint: 'One word: a verb.' } },
      { translate: { ask: 'Write in Italian: Rome is bigger than Bologna.', accept: ['Roma è più grande di Bologna.'], hint: 'più + adjective + di.' } },
      {
        listen: {
          text: 'Domani nevica in montagna.',
          ask: 'What is the forecast?',
          replies: ['Snow in the mountains tomorrow', 'Rain at the sea tomorrow', 'Wind in the mountains yesterday'],
          right: 0,
          why: 'Domani is tomorrow, nevica is it snows, in montagna is in the mountains. The present verb with domani is a forecast.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between ho caldo and fa caldo, and how to say that one thing is bigger than another.',
          look: ['avere', 'weather', 'più'],
          model: 'Ho caldo uses avere and says how I feel. Fa caldo uses fare and says the weather is hot. For bigger than, say più grande di: Roma è più grande di Bologna.',
        },
      },
      { pause: 'Domande? Any questions about the weather, the seasons or comparing? Ask me, hold V to talk or type it.' },
      { say: 'That finishes ITAL 104. You can travel, ask for help, describe people and talk weather. Next is ITAL 201, where you tell stories in the past.' },
    ],
    recap: [
      'The weather uses fa (fa caldo, fa freddo), c’è (c’è il sole) or a verb (piove, nevica). For yourself use avere: ho caldo, ho freddo.',
      'Italy uses Celsius: ci sono venti gradi. °F = °C × 9/5 + 32. With a season use in: in estate, in inverno.',
      'Compare with più… di, meno… di and come: Roma è più grande di Bologna; di joins the article (del, dell’).',
      'The best: il / la più + adjective. Irregular: migliore (better), meglio (better, for verbs), peggiore, peggio.',
    ],
    words: [
      { term: 'che tempo fa?', means: 'what’s the weather like?', say: 'keh TEHM-poh FAH' },
      { term: 'fa caldo', means: 'it’s hot', say: 'FAH KAHL-doh' },
      { term: 'fa freddo', means: 'it’s cold', say: 'FAH FREHD-doh' },
      { term: 'piove', means: 'it’s raining', say: 'PYOH-veh' },
      { term: 'nevica', means: 'it’s snowing', say: 'NEH-vee-kah' },
      { term: 'il sole', means: 'the sun', say: 'eel SOH-leh' },
      { term: 'il vento', means: 'the wind', say: 'eel VEHN-toh' },
      { term: 'la nebbia', means: 'the fog', say: 'lah NEHB-byah' },
      { term: 'la primavera', means: 'spring', say: 'lah pree-mah-VEH-rah' },
      { term: 'l’estate', means: 'summer', say: 'leh-STAH-teh' },
      { term: 'l’autunno', means: 'autumn', say: 'lah-oo-TOON-noh' },
      { term: 'l’inverno', means: 'winter', say: 'leen-VEHR-noh' },
      { term: 'più… di', means: 'more… than', say: 'PYOO … dee' },
      { term: 'meglio', means: 'better (for verbs)', say: 'MEH-lyoh' },
    ],
    homework: {
      deed: 'Write three days of weather small talk in Italian',
      how: 'Look at the forecast for a city you know and for one in Italy, for the next three days. For each day write two sentences in Italian: the weather (fa caldo, piove, c’è il sole) and the temperature (ci sono … gradi). Then write three comparisons between the two cities with più… di or meno… di. Read all of it aloud. Convert one temperature to Fahrenheit.',
      link: 'https://www.ilmeteo.it',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ital104-5',
    title: 'A journey with a change: times, delays and a missed link',
    minutes: 13,
    goals: [
      'Plan a trip with a change of train and work out the time it takes',
      'Ask about connections and delays, and react when a train is canceled',
      'Catch the mistakes travelers really make with times and tickets',
    ],
    steps: [
      {
        say: 'Buongiorno! In unit one you learned the station. Today you practice it on a real kind of trip: two trains, one change, and a delay.',
        board: {
          title: 'ITAL 104 · Lesson 5: Un viaggio con cambio',
          lines: [
            'Two trains, one change: Bologna → Firenze → Roma',
            'Ask: Dove devo cambiare? C’è una coincidenza?',
            'Work out: how long is the trip, how long do I wait?',
            'Delays and canceled trains: what to say',
          ],
        },
      },
      { say: 'Cheaper trips often mean two regional trains. The place where you change gives you la coincidenza, the connection.' },
      { say: 'A short change is risky: if the first train is late, you can miss the second. So you always check the time you have between them.' },
      {
        say: 'Here is the trip on paper. The first train leaves Bologna at 9.10 and arrives in Firenze at 10.05. The second leaves at 10.30.',
        board: {
          title: 'Il mio viaggio',
          lines: [
            'Bologna 9.10 → Firenze 10.05',
            'Cambio a Firenze: aspetto 25 minuti',
            'Firenze 10.30 → Roma 12.15',
            'Quanto dura il viaggio? Dalle 9.10 alle 12.15.',
            'Three hours and five minutes in all.',
          ],
        },
      },
      { phrase: { text: 'Devo cambiare a Firenze.', say: 'DEH-voh kahm-BYAH-reh ah fee-REHN-tseh', means: 'I have to change at Florence.' } },
      { phrase: { text: 'Quanto dura il viaggio?', say: 'KWAHN-toh DOO-rah eel VYAHD-joh', means: 'How long does the trip take?' } },
      { speak: { text: 'C’è una coincidenza per Roma?', say: 'CHEH OO-nah koh-een-chee-DEHN-tsah pehr ROH-mah', means: 'Is there a connection to Rome?' } },
      {
        say: 'To find a wait, subtract the minutes when the hours match: 10.05 to 10.30 is 30 minus 5, so 25 minutes. Across an hour, go to the full hour first.',
      },
      {
        check: {
          ask: 'You arrive in Firenze at 10.05. The next train to Rome leaves at 10.30. How long do you wait?',
          replies: ['35 minutes', '25 minutes', '15 minutes'],
          right: 1,
          why: 'From 10.05 to 10.30 is 30 minus 5 = 25 minutes. Count the minutes on the clock, and do not count the hours when they are the same.',
        },
      },
      {
        say: 'Now a delay. The board says: Il treno per Firenze ha dieci minuti di ritardo. Ten minutes late is fine for a 25-minute change. Forty would not be.',
      },
      { phrase: { text: 'Dove devo cambiare?', say: 'DOH-veh DEH-voh kahm-BYAH-reh', means: 'Where do I have to change?' } },
      { phrase: { text: 'Il treno ha venti minuti di ritardo.', say: 'eel TREH-noh AH VEHN-tee mee-NOO-tee dee ree-TAHR-doh', means: 'The train is twenty minutes late.' } },
      {
        say: 'If a train is canceled, the board says soppresso. Do not panic. Go to the desk and ask for the next one. You use posso, which you know from ITAL 103.',
        board: {
          title: 'Un treno soppresso',
          lines: [
            'Il mio treno è soppresso.',
            'Posso prendere il prossimo treno?',
            'Posso cambiare il biglietto?',
            'prossimo = next · cambiare = to change, to exchange',
            'Ask at the desk, or check the app, before you buy again',
          ],
        },
      },
      { speak: { text: 'Posso prendere il prossimo treno?', say: 'POHS-soh PREHN-deh-reh eel PROHS-see-moh TREH-noh', means: 'May I take the next train?' } },
      { speak: { text: 'Il mio treno è soppresso.', say: 'eel MEE-oh TREH-noh EH sohp-PREHS-soh', means: 'My train is canceled.' } },
      {
        check: {
          ask: 'Your train is marked “soppresso” on the board. What is the best next step?',
          replies: ['Wait on the platform: it will come later', 'Ask at the desk: Posso prendere il prossimo treno?', 'Buy a new ticket for every train'],
          right: 1,
          why: 'Soppresso means canceled, so it will not come. Ask at the desk or check the app for the next train, and keep your ticket: you often may use it again.',
        },
      },
      {
        say: 'Strikes, scioperi, are common on Italian transport. A notice may say sciopero. Check the news the day before.',
      },
      { say: 'Always have a plan B: a later train, or a bus. A traveler who asks Posso prendere il prossimo treno? is rarely stuck for long.' },
      {
        say: 'Now four mistakes travelers really make. One: reading 17.15 as 7.15. Two: forgetting to stamp a regional ticket.',
        board: {
          title: 'Four common mistakes',
          lines: [
            '1. 17.15 is 5:15 p.m., not 7:15',
            '2. A regional paper ticket with no date: stamp it',
            '3. PARTENZE = leaving · ARRIVI = coming in',
            '4. Short change + late train = missed link',
            'Check the board, then check it again',
          ],
        },
      },
      { say: 'Three: mixing up partenze and arrivi. Four: a change too short to survive a late train. Now do the sums yourself, and check each against the board.' },
      {
        solve: {
          title: 'How long is the second train?',
          prompt: 'The second train leaves Firenze at 10.30 and arrives in Roma at 12.15. How many minutes is the ride? (Count from 10.30 to 12.15.)',
          answer: 105,
          unit: 'minutes',
          hints: [
            'From 10.30 to 11.30 is 60 minutes.',
            'From 11.30 to 12.15 is 45 minutes more.',
            '60 + 45 = 105.',
          ],
          solution: '10.30 to 11.30 = 60 minutes; 11.30 to 12.15 = 45 minutes. Total 105 minutes, one hour and 45 minutes.',
        },
      },
      {
        solve: {
          title: 'A delay on the first train',
          prompt: 'Your first train, due in Firenze at 10.05, is 20 minutes late. The next one leaves Firenze at 10.30. How many minutes do you have to walk to the new platform?',
          answer: 5,
          unit: 'minutes',
          hints: [
            'Add the delay to the arrival time: 10.05 plus 20 minutes.',
            'You arrive at 10.25. The train leaves at 10.30.',
            '10.30 minus 10.25 = 5 minutes.',
          ],
          solution: 'Arrival 10.05 + 20 minutes = 10.25. Departure 10.30. You have 5 minutes: run to the platform, and look at the board on arrival.',
          after: 'Five minutes. Ask the staff for the platform: Da quale binario?',
        },
      },
      {
        lab: {
          title: 'A change in Firenze',
          at: 0,
          intro: 'Come to the demonstration table. It is the station in Firenze. You have just arrived, the clock is ticking, and you have a train to catch.',
          steps: [
            { do: 'Read the board', see: 'The board shows: “Roma · ore 10.30 · binario 9 · in ritardo di 10 min.” Your first train came in at 10.05, so you check the minutes with care.' },
            {
              do: 'Work out the new time',
              ask: 'The Roma train is 10 minutes late. When does it now leave?',
              replies: ['At 10.20', 'At 10.40', 'At 11.30'],
              right: 1,
              why: 'It was due at 10.30. Add ten minutes of delay: 10.40. The platform is still binario 9.',
            },
            { do: 'Ask a staff member', see: 'You say: “Scusi, da quale binario parte il treno per Roma?” The staffer points up: “Binario nove, in fondo.” (Platform nine, at the end.)' },
            {
              do: 'Choose what to say about your ticket',
              ask: 'Your ticket is a regional paper ticket with no date or time. What do you do before boarding?',
              replies: ['Convalido il biglietto alla macchina', 'Compro un altro biglietto', 'Non faccio niente'],
              right: 0,
              why: 'Convalido il biglietto: I stamp the ticket. A regional paper ticket with no date or time on it has to be stamped before you board.',
            },
            { do: 'Board the train', see: 'You find the train, check the destination on the side, and climb in. “Roma Termini,” says the sign. You sit down: all is in order.' },
          ],
          record: 'In Italian, write the three questions you would ask at a station if your train were canceled.',
          after: 'You read the board, did the minutes and kept your ticket valid. That is how you travel without stress.',
        },
      },
      { translate: { ask: 'Write in Italian: Where do I have to change?', accept: ['Dove devo cambiare?', 'Dove devo cambiare treno?'], hint: 'dove + devo + cambiare.' } },
      { translate: { ask: 'Write in Italian: How long does the trip take?', accept: ['Quanto dura il viaggio?'], hint: 'quanto + dura (it lasts) + il viaggio.' } },
      {
        listen: {
          text: 'Il treno per Roma ha venti minuti di ritardo.',
          ask: 'What did you hear?',
          replies: ['The Rome train is 20 minutes late', 'The Rome train leaves at 20.00', 'The Rome train is canceled'],
          right: 0,
          why: 'Ritardo is delay, and venti minuti is twenty minutes. Ha venti minuti di ritardo is the standard way to say a train is twenty minutes late.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would work out whether a 25-minute change is safe if your first train is 20 minutes late.',
          look: ['ritardo', 'minutes', 'arrive'],
          model: 'Add the delay to the arrival time: the new arrival is 20 minutes later. Then count the minutes to the next departure. If very few remain, a change may be missed, so ask the staff.',
        },
      },
      { pause: 'Domande? Any questions about times, changes or delays? Ask me, hold V to talk or type it.' },
      { say: 'Next time the doctor and the pharmacy again, but this time in more detail. Before then, find a real two-train trip and work out how long it takes.' },
    ],
    recap: [
      'For a trip with a change, ask Dove devo cambiare? and C’è una coincidenza per…? A change is la coincidenza.',
      'Count minutes on the clock: 10.05 to 10.30 is 25 minutes. With a delay, add it to the arrival, then count to the next departure.',
      'Soppresso means canceled: ask Posso prendere il prossimo treno? Keep your ticket and ask at the desk.',
      'Watch for the four mistakes: 17.15 is 5:15 p.m., stamp regional tickets, mind partenze and arrivi, and leave margin for a change.',
    ],
    words: [
      { term: 'la coincidenza', means: 'the connection', say: 'lah koh-een-chee-DEHN-tsah' },
      { term: 'cambiare', means: 'to change', say: 'kahm-BYAH-reh' },
      { term: 'il ritardo', means: 'the delay', say: 'eel ree-TAHR-doh' },
      { term: 'soppresso', means: 'canceled (a train)', say: 'sohp-PREHS-soh' },
      { term: 'il prossimo', means: 'the next', say: 'eel PROHS-see-moh' },
      { term: 'il viaggio', means: 'the trip', say: 'eel VYAHD-joh' },
      { term: 'quanto dura?', means: 'how long does it last?', say: 'KWAHN-toh DOO-rah' },
      { term: 'lo sciopero', means: 'the strike', say: 'loh SHOH-peh-roh' },
      { term: 'aspettare', means: 'to wait', say: 'ah-speht-TAH-reh' },
    ],
    homework: {
      deed: 'Plan a real two-train trip and work out its time, wait and delay plan',
      how: '1. On Trenitalia or Italo (or any train site for a trip you really take), find a route with one change. 2. Write the times in Italian: Bologna alle nove e dieci. 3. Work out the ride, the wait at the change and how much margin you have if the first train is 20 minutes late. 4. Write three Italian sentences you would use if a train were canceled, and read them aloud.',
      link: 'https://www.trenitalia.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ital104-6',
    title: 'Symptoms in detail: how much and since when',
    minutes: 13,
    goals: [
      'Tell a pharmacist or doctor where, how much and since when something hurts',
      'Say no to a symptom and name an allergy with the right ending',
      'Read a dosage on a label and work out how many doses a day',
    ],
    steps: [
      {
        say: 'Buongiorno! Before, you said what hurts. A pharmacist needs more: how much, since when, and what you cannot take. Today we add the detail.',
        board: {
          title: 'ITAL 104 · Lesson 6: I sintomi',
          lines: [
            'How much: molto, un po’, troppo',
            'Since when: da ieri, da tre giorni',
            'No symptom: non ho la febbre',
            'Allergies and dosage on a label',
          ],
        },
      },
      {
        say: 'First, a pharmacist asks short questions. You answer in full sentences. Here is a real exchange. Read it once, then we take it apart.',
        board: {
          title: 'In farmacia: un dialogo',
          lines: [
            '— Dove le fa male?   — Mi fa male la gola.',
            '— Da quanto tempo?   — Da due giorni.',
            '— Ha la febbre?      — No, non ho la febbre.',
            '— Ha la tosse?       — Sì, ho un po’ di tosse.',
            '— È allergico a qualche medicina?   — No.',
          ],
        },
      },
      { phrase: { text: 'Mi fa male la gola da due giorni.', say: 'mee FAH MAH-leh lah GOH-lah dah DOO-eh JOHR-nee', means: 'My throat has hurt for two days.' } },
      { phrase: { text: 'Non ho la febbre, ma ho un po’ di tosse.', say: 'nohn OH lah FEHB-breh, mah OH oon POH dee TOHS-seh', means: 'I don’t have a fever, but I have a little cough.' } },
      { say: 'Notice who speaks how. The pharmacist uses Lei: ha, le fa, è allergico. You answer as yourself: ho, mi fa, sono allergico.' },
      { say: 'Say no with non before the verb: non ho la febbre, non mi fa male. Un po’ di means a little. Un po’ di tosse is a little cough.' },
      {
        check: {
          ask: 'Which sentence means “I don’t have a headache”?',
          replies: ['Non ho mal di testa.', 'Ho non mal di testa.', 'No ho mal di testa.'],
          right: 0,
          why: 'Non comes right before the verb: non ho. Ho non and no ho are not Italian.',
        },
      },
      {
        say: 'To say how bad it is, add molto before the adjective or after a verb: mi fa molto male. A mild one is un po’. Too much is troppo.',
      },
      { speak: { text: 'Non ho la febbre.', say: 'nohn OH lah FEHB-breh', means: 'I don’t have a fever.' } },
      { speak: { text: 'Mi fa molto male la schiena.', say: 'mee FAH MOHL-toh MAH-leh lah SKYEH-nah', means: 'My back hurts a lot.' } },
      { speak: { text: 'Ho un po’ di mal di testa.', say: 'OH oon POH dee mahl dee TEH-stah', means: 'I have a bit of a headache.' } },
      {
        say: 'Allergies matter most. Sono allergico a, a man; sono allergica a, a woman. The a becomes alla, alle, ai or agli with the noun. Say it clearly.',
        board: {
          title: 'Le allergie',
          lines: [
            'Sono allergico (m.) / allergica (f.)',
            '… alla penicillina · alle noci · ai gamberi',
            '… al glutine · alle arachidi',
            'Non posso prendere l’aspirina.',
            'Se non è sicuro: Può controllare? (Can you check?)',
          ],
        },
      },
      { phrase: { text: 'Ho bisogno di un medico.', say: 'OH bee-ZOH-nyoh dee oon MEH-dee-koh', means: 'I need a doctor.' } },
      { phrase: { text: 'Sono allergica alla penicillina.', say: 'SOH-noh ahl-LEHR-jee-kah AHL-lah peh-nee-cheel-LEE-nah', means: 'I’m allergic to penicillin. (a woman speaking)' } },
      {
        check: {
          ask: 'A man tells the pharmacist about his allergy to nuts (le noci). Which sentence is right?',
          replies: ['Sono allergica alle noci.', 'Sono allergico alle noci.', 'Sono allergico a le noci.'],
          right: 1,
          why: 'A man says allergico. A + le joins as alle. Allergica is what a woman says, and a le is never written together that way.',
        },
      },
      {
        say: 'The label tells you how much to take. Una compressa is one tablet, ogni otto ore is every eight hours, due volte al giorno is twice a day.',
        board: {
          title: 'Le istruzioni',
          lines: [
            'una compressa ogni otto ore = every 8 hours',
            'due volte al giorno = twice a day',
            'prima / dopo i pasti = before / after meals',
            'con un bicchiere d’acqua = with a glass of water',
            'Leggere il foglietto illustrativo (read the leaflet)',
          ],
        },
      },
      { say: 'You are reading the label, not choosing a medicine. The pharmacist chooses. If you are not sure what a label says, ask: Può spiegarmi come si prende?' },
      {
        solve: {
          title: 'Tablets in a day',
          prompt: 'The label says “una compressa ogni otto ore.” How many tablets do you take in 24 hours?',
          answer: 3,
          unit: 'tablets',
          hints: [
            'Divide the 24 hours of a day by 8.',
            '24 ÷ 8 = ...',
            '24 ÷ 8 = 3.',
          ],
          solution: 'A day has 24 hours. One tablet every 8 hours means 24 ÷ 8 = 3 tablets a day. In Italian: tre compresse al giorno.',
        },
      },
      {
        solve: {
          title: 'How many days will the box last?',
          prompt: 'A box holds 20 tablets. The label says “due compresse al giorno.” For how many days does the box last?',
          answer: 10,
          unit: 'days',
          hints: [
            'You use 2 tablets every day.',
            'Divide the box by the tablets per day.',
            '20 ÷ 2 = 10.',
          ],
          solution: '20 tablets ÷ 2 a day = 10 days. Finish the treatment as the label or the doctor says, and not by feel.',
          after: 'Dieci giorni. Read the leaflet before you start.',
        },
      },
      { say: 'A strong symptom, one that lasts for days or comes with a high fever, is not a pharmacy job. Say: Ho bisogno di un medico. Emergency: 112.' },
      { say: 'Let’s practice it at the counter. Give the facts in this order: where it hurts, how much, since when, and what you do not have.' },
      {
        lab: {
          title: 'At the pharmacy counter',
          at: 0,
          intro: 'Come to the demonstration table. It is la farmacia today, with a green cross over the counter. The pharmacist is waiting for you.',
          steps: [
            { do: 'Greet and describe', see: 'You say: “Buongiorno. Mi fa male la gola da due giorni, e ho un po’ di tosse.” The pharmacist nods: “Ha la febbre?”' },
            {
              do: 'Answer about the fever',
              ask: 'You do not have a fever. What do you say?',
              replies: ['Non ho la febbre.', 'Ho non la febbre.', 'Non sono la febbre.'],
              right: 0,
              why: 'Non ho la febbre: non goes before ho. Avere is used for fever: ho la febbre, non ho la febbre.',
            },
            { do: 'Mention your allergy', see: 'You add: “Sono allergico alla penicillina.” The pharmacist writes it down and says: “Grazie. Allora, niente antibiotici senza ricetta.” (Then no antibiotics without a prescription.)' },
            {
              do: 'Read the dosage',
              ask: 'She says: “Una compressa dopo i pasti, tre volte al giorno.” When do you take it?',
              replies: ['One tablet after meals, three times a day', 'Three tablets before bed', 'One tablet every three hours'],
              right: 0,
              why: 'Dopo i pasti is after meals, and tre volte al giorno is three times a day. One tablet each time.',
            },
            { do: 'Thank her', see: 'You say: “Grazie mille. Buona giornata!” She smiles: “Prego, e guarisca presto!” (Get well soon.)' },
          ],
          record: 'Write in Italian what you would tell a pharmacist: where it hurts, since when, and one thing you do not have.',
          after: 'You gave the where, the how much and the since when. A pharmacist needs exactly that.',
        },
      },
      { say: 'At the end she may say Guarisca presto, get well soon. Say Grazie mille, and you have done everything right.' },
      { translate: { ask: 'Write in Italian: I don’t have a fever.', accept: ['Non ho la febbre.'], hint: 'non + ho + la febbre.' } },
      { translate: { ask: 'Write in Italian: My head hurts since yesterday.', accept: ['Mi fa male la testa da ieri.', 'Ho mal di testa da ieri.'], hint: 'Mi fa male… or ho mal di…, then da ieri.' } },
      {
        listen: {
          text: 'Una compressa due volte al giorno, dopo i pasti.',
          ask: 'What does she tell you?',
          replies: ['One tablet twice a day, after meals', 'Two tablets once a day, before meals', 'One tablet every two hours'],
          right: 0,
          why: 'Una compressa is one tablet, due volte al giorno is twice a day, and dopo i pasti is after meals.',
        },
      },
      {
        note: {
          prompt: 'Write the five facts a pharmacist needs from you, in Italian or in English.',
          example: 'Where it hurts, how much, since when, what I do not have, any allergies.',
        },
      },
      { pause: 'Domande? Any questions about symptoms, allergies or labels? Ask me, hold V to talk or type it.' },
      { say: 'Next time we go back to adjectives and make them agree in harder cases: two kinds of nouns, nationalities and plurals with an h.' },
    ],
    recap: [
      'Give the where, the how much and the since when: Mi fa molto male la gola da due giorni. Un po’ di means a little.',
      'Say no with non before the verb: non ho la febbre. Say an allergy with the right ending: sono allergico (m.) or allergica (f.) alla penicillina.',
      'Read labels: una compressa ogni otto ore means 24 ÷ 8 = 3 a day; due volte al giorno means twice a day.',
      'You read the label; the pharmacist chooses the medicine. A strong or lasting symptom needs a doctor: Ho bisogno di un medico. Emergency: 112.',
    ],
    words: [
      { term: 'un po’ di', means: 'a little of', say: 'oon POH dee' },
      { term: 'molto', means: 'a lot, very', say: 'MOHL-toh' },
      { term: 'troppo', means: 'too much', say: 'TROHP-poh' },
      { term: 'da due giorni', means: 'for two days (still true)', say: 'dah DOO-eh JOHR-nee' },
      { term: 'la compressa', means: 'the tablet', say: 'lah kohm-PREHS-sah' },
      { term: 'ogni otto ore', means: 'every eight hours', say: 'OHN-nyee OHT-toh OH-reh' },
      { term: 'dopo i pasti', means: 'after meals', say: 'DOH-poh ee PAH-stee' },
      { term: 'allergico a', means: 'allergic to (m.)', say: 'ahl-LEHR-jee-koh ah' },
      { term: 'la ricetta', means: 'the prescription', say: 'lah ree-CHEHT-tah' },
      { term: 'guarire', means: 'to get well', say: 'gwah-REE-reh' },
    ],
    homework: {
      deed: 'Read a real medicine leaflet and write its dosage in Italian',
      how: '1. Look at the label of any over-the-counter product at home, for example a pain reliever, and find the “how to take it” line. 2. Write it in Italian in two sentences, using una compressa and ogni… ore or volte al giorno. 3. Work out how many a day you would take and how many days one box lasts. 4. Do NOT use it to treat yourself differently: this is only language practice. Ask a pharmacist for real advice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ital104-7',
    title: 'Adjectives that agree: harder cases and the usual slips',
    minutes: 13,
    goals: [
      'Make adjectives agree in mixed groups and with plurals ending in -chi, -che and -i',
      'Use nationalities and tell molto the adverb from molti the adjective',
      'Check a finished description for agreement slips, one word at a time',
    ],
    steps: [
      {
        say: 'Buongiorno! You know the four endings. Now the cases where people slip: odd plurals, nationalities and the word molto.',
        board: {
          title: 'ITAL 104 · Lesson 7: L’accordo',
          lines: [
            'Plurals with an h: stanco → stanchi, stanche',
            'Nationalities: americano, inglese, tedesco',
            'molto, molta, molti, molte: when it agrees',
            'Check every adjective with a three-question test',
          ],
        },
      },
      {
        say: 'First, plurals with a hard c or g. Adjectives in -co and -go add an h before i and e to keep the sound: stanco, stanchi, stanche.',
        board: {
          title: 'Plurals with c and g',
          lines: [
            'stanco → stanchi, stanche (an h keeps it hard)',
            'lungo → lunghi, lunga → lunghe',
            'bianco → bianchi · antico → antichi',
            'But: simpatico → simpatici (soft c, no h)',
            'Learn each word as you meet it; say it aloud',
          ],
        },
      },
      { say: 'Careful: simpatico makes simpatici, with a soft c, but antico makes antichi. Why? Stress on the third-from-last syllable (SIM-pa-ti-co) gives -ci.' },
      { say: 'Stress on the second-to-last (an-TI-co) gives -chi. That rule has exceptions, so look a word up when you are unsure.' },
      { phrase: { text: 'Le strade sono lunghe e i musei sono antichi.', say: 'leh STRAH-deh SOH-noh LOON-gheh eh ee moo-ZEH-ee SOH-noh ahn-TEE-kee', means: 'The roads are long and the museums are old.' } },
      { speak: { text: 'Siamo stanchi, ma contenti.', say: 'SYAH-moh STAHN-kee, mah kohn-TEHN-tee', means: 'We are tired but happy.' } },
      {
        check: {
          ask: 'Two women, Anna and Paola, are tired after the walk. How do you say it?',
          replies: ['Anna e Paola sono stanchi.', 'Anna e Paola sono stanche.', 'Anna e Paola sono stanca.'],
          right: 1,
          why: 'Two women are feminine plural, so stanche. Stanchi is for men or a mixed group. The h keeps the hard c.',
        },
      },
      {
        say: 'Nationalities are adjectives and agree like the rest, with no capital letter. Italiano has four endings, inglese two, tedesco makes tedeschi.',
        board: {
          title: 'Le nazionalità',
          lines: [
            'italiano/a/i/e · americano/a/i/e · spagnolo/a/i/e',
            'inglese · francese · cinese · irlandese (-i in the plural)',
            'tedesco → tedeschi, tedesche',
            'Sono americano. · Sono americana.',
            'una turista francese · due turisti tedeschi',
          ],
        },
      },
      { phrase: { text: 'Le scarpe sono nere e le borse sono rosse.', say: 'leh SKAHR-peh SOH-noh NEH-reh eh leh BOHR-seh SOH-noh ROHS-seh', means: 'The shoes are black and the bags are red.' } },
      { phrase: { text: 'La camera è piccola, ma le finestre sono grandi.', say: 'lah KAH-meh-rah EH PEEK-koh-lah, mah leh fee-NEH-streh SOH-noh GRAHN-dee', means: 'The room is small, but the windows are big.' } },
      { phrase: { text: 'Siamo due turisti americani.', say: 'SYAH-moh DOO-eh too-REE-stee ah-meh-ree-KAH-nee', means: 'We are two American tourists.' } },
      { speak: { text: 'Ci sono molti turisti oggi.', say: 'chee SOH-noh MOHL-tee too-REE-stee OHD-jee', means: 'There are many tourists today.' } },
      { speak: { text: 'Sono una turista tedesca.', say: 'SOH-noh OO-nah too-REE-stah teh-DEH-skah', means: 'I am a German tourist. (a woman)' } },
      {
        say: 'The big trap is molto. Before an adjective it means very and never changes. Before a noun it means many and agrees: molti turisti.',
        board: {
          title: 'molto: adverb or adjective?',
          lines: [
            'Sono molto stanchi. (very: never changes)',
            'Ci sono molti turisti. (many: agrees with turisti)',
            'Ho molta fame. · Ho molte domande.',
            'troppo / troppa / troppi / troppe works the same',
            'Test: can you say “very”? Then it never changes.',
          ],
        },
      },
      {
        check: {
          ask: 'Choose the right word: “In estate ci sono ___ turisti a Roma.”',
          replies: ['molto', 'molta', 'molti', 'molte'],
          right: 2,
          why: 'Here molti means many, and it agrees with turisti, masculine plural. Molto would only be right before an adjective, as in “molto stanchi.”',
        },
      },
      {
        say: 'Here is a three-question test for any adjective. What is the noun? Masculine or feminine, one or many? Which ending matches?',
      },
      { say: 'Another small point: an adjective for two nouns of different gender goes masculine plural: un libro e una penna nuovi.' },
      { say: 'Say the test aloud while you write. Most slips happen when you write fast and never ask the three questions.' },
      {
        say: 'Try it on: le camere ___ (pulito). Camere is feminine plural, so the ending is -e: pulite. Le camere sono pulite. The test never fails.',
      },
      { say: 'Test it on two quick cases before the lab. Remember: the adjective agrees with its noun, never with the owner.' },
      {
        solve: {
          title: 'The right ending',
          prompt: 'Complete with one word: “Le scarpe di Marco sono ___.” (nero)',
          answer: 'nere',
          hints: [
            'Scarpe is a feminine plural noun.',
            'Nero has four endings: nero, nera, neri, nere.',
            'Feminine plural ends in -e.',
          ],
          solution: 'Scarpe is feminine plural, so nero becomes nere: Le scarpe di Marco sono nere. Marco is a man, but the adjective agrees with scarpe, not with Marco.',
        },
      },
      {
        solve: {
          title: 'Many or very?',
          prompt: 'Complete with one word: “Roma ha ___ chiese antiche.” (many)',
          answer: 'molte',
          hints: [
            'Many modifies a noun here, so use the adjective that agrees.',
            'Chiese is feminine plural.',
            'Molto → molte.',
          ],
          solution: 'Chiese is feminine plural, and many modifies it: molte chiese antiche. Notice antiche also has an h to keep the hard c.',
          after: 'Molte chiese antiche. Una bella frase.',
        },
      },
      {
        lab: {
          title: 'Describing the market, with agreement',
          at: 2,
          intro: 'Come to the market stall. Signora Ornella wants you to describe her crates, and she checks every ending. No slips allowed.',
          steps: [
            {
              do: 'Describe the lemons',
              ask: 'Complete: “I limoni sono ___.” (giallo)',
              replies: ['gialli', 'gialle', 'giallo'],
              right: 0,
              why: 'Limoni is masculine plural, and giallo makes gialli.',
            },
            {
              do: 'Describe the peppers',
              ask: 'Complete: “I peperoni rossi sono molto ___.” (dolce)',
              replies: ['dolce', 'dolci', 'dolcie'],
              right: 1,
              why: 'Peperoni is plural, and dolce is an -e adjective: dolci. Molto stays molto before an adjective.',
            },
            { do: 'Count the customers', see: 'Ornella says: “Oggi ci sono molti clienti!” You say: “E molte persone stanche!” She laughs: “Tutti hanno molta fame, qui.” (Everyone is very hungry here.)' },
            {
              do: 'Describe the tomatoes',
              ask: 'Choose the best: “Ornella, i suoi pomodori sono ___.” (fresco)',
              replies: ['freschi', 'fresche', 'freschio'],
              right: 0,
              why: 'Pomodori is masculine plural. Fresco makes freschi, with an h to keep the hard sound.',
            },
            { do: 'Pay the compliment', see: 'You say: “Che frutta bella e fresca!” Ornella smiles, adds a little basil and says: “Grazie, Lei è molto gentile.”' },
          ],
          record: 'Write three sentences in Italian describing different things you can see, and check every ending.',
          after: 'Every ending checked, every slip caught. That is the habit that makes your Italian sound careful.',
        },
      },
      {
        code: {
          title: 'Describe your hotel room',
          kind: 'write',
          prompt: 'Write three to five Italian sentences describing a hotel room you would like. Use at least one color, one size, and one sentence in the plural.',
          starter: 'La camera è grande. Le finestre sono grande.',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Uses è or sono', uses: '(è|sono) ' },
            { name: 'Has a color', uses: '(ross|verd|bianc|blu|giall|ner|azzurr|marron)', flags: 'i' },
            { name: 'Uses a size word', uses: '(grand|piccol)', flags: 'i' },
            { name: 'No “grande” after a plural noun (it must be grandi)', lacks: '(finestre|camere|stanze) sono grande', flags: 'i' },
          ],
          hints: [
            'Start with the room: La camera è piccola e luminosa.',
            'Add colors with agreement: le pareti sono bianche.',
            'Check the plurals: le finestre sono grandi.',
          ],
          solution: 'La camera è piccola e luminosa. Le pareti sono bianche e le finestre sono grandi. Il letto è comodo e le lenzuola sono azzurre.',
          review: 'Look for agreement: each adjective must match its noun in gender and number.',
          after: 'Piccola, bianche, grandi, azzurre: all four endings, all correct. Brava or bravo!',
        },
      },
      { translate: { ask: 'Write in Italian: The tourists are tired.', accept: ['I turisti sono stanchi.', 'Le turiste sono stanche.'], hint: 'Stanco makes stanchi or stanche, with an h.' } },
      { translate: { ask: 'Write in Italian: There are many tourists.', accept: ['Ci sono molti turisti.', 'Ci sono molte turiste.'], hint: 'Many agrees with the noun: molti turisti.' } },
      {
        listen: {
          text: 'Le strade sono lunghe e le case sono antiche.',
          ask: 'What does she describe?',
          replies: ['Long roads and old houses', 'Short roads and new houses', 'Long houses and old roads'],
          right: 0,
          why: 'Lunghe goes with strade, long roads; antiche goes with case, old houses. Both are feminine plural, with an h before the e.',
        },
      },
      {
        explain: {
          ask: 'Explain how to tell whether molto should change in a sentence, and give one example of each case.',
          look: ['very', 'many', 'agrees'],
          model: 'If molto means very and comes before an adjective, it never changes: sono molto stanchi. If it means a lot or many and goes with a noun, it agrees: molti turisti, molte camere.',
        },
      },
      { pause: 'Domande? Any questions about plurals with an h, nationalities or molto? Ask me, hold V to talk or type it.' },
      { say: 'Before you hand in any description, read it twice: once for the meaning, and once only for the endings. That second reading catches the slips.' },
      { say: 'Next time the weather again, as you will really use it: a forecast, a comparison between two cities and a packing list.' },
    ],
    recap: [
      'Adjectives in -co and -go take an h in the plural: stanchi, lunghe. Exception: simpatico, stressed early, makes simpatici.',
      'Nationalities agree and take no capital: americano/a, tedesco (tedeschi, tedesche); inglese and francese have two forms.',
      'Molto before an adjective means very and never changes; before a noun it agrees: molti turisti, molte camere.',
      'Check agreement by asking: What is the noun? Masculine or feminine, one or many? Which ending matches?',
    ],
    words: [
      { term: 'stanco', means: 'tired', say: 'STAHN-koh' },
      { term: 'lungo', means: 'long', say: 'LOON-goh' },
      { term: 'antico', means: 'old, ancient', say: 'ahn-TEE-koh' },
      { term: 'americano', means: 'American', say: 'ah-meh-ree-KAH-noh' },
      { term: 'tedesco', means: 'German', say: 'teh-DEH-skoh' },
      { term: 'francese', means: 'French', say: 'frahn-CHEH-zeh' },
      { term: 'molti', means: 'many (m. pl.)', say: 'MOHL-tee' },
      { term: 'pulito', means: 'clean', say: 'poo-LEE-toh' },
      { term: 'fresco', means: 'fresh, cool', say: 'FREH-skoh' },
      { term: 'la strada', means: 'the street, the road', say: 'lah STRAH-dah' },
    ],
    homework: {
      deed: 'Write and check a 10-sentence description of a place you know',
      how: '1. Choose a place you know well: your room, your street or a café. 2. Write ten sentences in Italian describing it, with at least three plural nouns and two colors. 3. Underline every adjective and write the noun it belongs to beside it. 4. For each one, ask the three questions (noun, gender and number, ending) and fix any slip. 5. Read the final version aloud once.',
      link: 'https://www.wordreference.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ital104-8',
    title: 'A forecast, a comparison and a packing list',
    minutes: 13,
    goals: [
      'Read a short forecast for two cities and compare them with più, meno, di and che',
      'Convert between Celsius and Fahrenheit and say a temperature aloud',
      'Pick what to pack for a given forecast and say why',
    ],
    steps: [
      {
        say: 'Buongiorno! Now we use weather words and comparisons the way travelers do: read a forecast, compare two cities, and decide what to pack.',
        board: {
          title: 'ITAL 104 · Lesson 8: Le previsioni',
          lines: [
            'Read a forecast: oggi, domani, dopodomani',
            'Compare: più caldo di · meno… che · come',
            'Temperatures in °C: venti gradi',
            'What to pack: l’ombrello, la giacca, il cappello',
          ],
        },
      },
      {
        say: 'Here is a short forecast, as on the news. Italian uses the plain present for tomorrow: domani piove, not will rain.',
        board: {
          title: 'Previsioni per domani',
          lines: [
            'Milano: nuvoloso, 14 gradi, domani piove.',
            'Roma: soleggiato, 22 gradi, tira poco vento.',
            'Napoli: sereno, 24 gradi.',
            'Dolomiti: nevica sopra i 1.800 metri.',
            'Dopodomani: più freddo al nord.',
          ],
        },
      },
      { phrase: { text: 'Domani a Milano piove e fa freddo.', say: 'doh-MAH-nee ah mee-LAH-noh PYOH-veh eh FAH FREHD-doh', means: 'Tomorrow in Milan it rains and it is cold.' } },
      { phrase: { text: 'A Roma c’è il sole e fa caldo.', say: 'ah ROH-mah CHEH eel SOH-leh eh FAH KAHL-doh', means: 'In Rome it is sunny and warm.' } },
      { say: 'Now compare. Roma è più calda di Milano: di before a plain name. If both sides are phrases, use che: A Roma fa più caldo che a Milano.' },
      {
        check: {
          ask: 'Which sentence is right? You are comparing the weather in Rome and Milan.',
          replies: ['A Roma fa più caldo di a Milano.', 'A Roma fa più caldo che a Milano.', 'A Roma fa più caldo come a Milano.'],
          right: 1,
          why: 'Both sides start with a preposition, a Roma and a Milano, so use che. With only names you could say Roma è più calda di Milano.',
        },
      },
      {
        say: 'You can also say how much warmer. Forecasts are full of numbers, so practice the subtraction: higher minus lower is the difference.',
        board: {
          title: 'Quanti gradi di differenza?',
          lines: [
            'Roma 22 · Milano 14: otto gradi di differenza',
            'A Roma fa otto gradi in più rispetto a Milano.',
            'Napoli 24 · Roma 22: due gradi in più',
            'Fa caldo come ieri. (as warm as yesterday)',
            'Negative: meno due = −2; due gradi sotto zero',
          ],
        },
      },
      { speak: { text: 'A Roma fa più caldo che a Milano.', say: 'ah ROH-mah FAH PYOO KAHL-doh keh ah mee-LAH-noh', means: 'It is warmer in Rome than in Milan.' } },
      { speak: { text: 'A Napoli ci sono ventiquattro gradi.', say: 'ah NAH-poh-lee chee SOH-noh vehn-tee-KWAHT-troh GRAH-dee', means: 'In Naples it is 24 degrees.' } },
      { say: 'Test yourself with a quick sum. Write both temperatures, subtract, and say the answer in Italian: otto gradi.' },
      {
        solve: {
          title: 'The difference between two cities',
          prompt: 'Milano is 14 °C and Roma is 22 °C. By how many degrees is Roma warmer than Milano?',
          answer: 8,
          unit: 'degrees',
          hints: [
            'Subtract the lower temperature from the higher.',
            '22 − 14 = ...',
            '22 − 14 = 8.',
          ],
          solution: 'Roma 22, Milano 14. 22 − 14 = 8 degrees. In Italian: Roma è più calda di otto gradi.',
        },
      },
      {
        say: 'A traveler needs both scales. You know Celsius to Fahrenheit: multiply by 9/5 and add 32. To go back, subtract 32, then multiply by 5/9.',
        board: {
          title: 'Fahrenheit ↔ Celsius',
          lines: [
            '°F = °C × 9/5 + 32',
            '°C = (°F − 32) × 5/9',
            '10 °C = 50 °F · 20 °C = 68 °F · 30 °C = 86 °F',
            '68 °F = 20 °C · 50 °F = 10 °C',
            'Italy says gradi, always Celsius',
          ],
        },
      },
      { say: 'Here is the other direction. A friend at home gives you a Fahrenheit number, and you must turn it into degrees you can feel.' },
      {
        solve: {
          title: 'From Fahrenheit to Celsius',
          prompt: 'A friend at home says it is 50 °F. What is that in degrees Celsius? Use °C = (°F − 32) × 5/9.',
          answer: 10,
          unit: '°C',
          hints: [
            'Subtract 32 from 50 first.',
            '50 − 32 = 18. Now multiply by 5/9.',
            '18 × 5/9 = 10.',
          ],
          solution: '50 − 32 = 18. 18 × 5 ÷ 9 = 10 °C. In Italian: dieci gradi. A cool day: you want a jacket.',
          after: 'Dieci gradi. La giacca, per favore.',
        },
      },
      { say: 'One word you will hear in winter: sotto zero, below zero. Meno due means minus two, and due gradi sotto zero says the same.' },
      {
        check: {
          ask: 'Beppe says: “Domani a Milano ci sono due gradi sotto zero.” What is the forecast?',
          replies: ['Two degrees above zero', 'Two degrees below zero', 'Twelve degrees'],
          right: 1,
          why: 'Sotto zero means below zero, so it is −2 °C. A freezing day: you need a warm coat and gloves.',
        },
      },
      {
        say: 'Now packing. Let the forecast decide: rain, l’ombrello; cold, la giacca and i guanti; sun, il cappello and gli occhiali da sole.',
        board: {
          title: 'Che cosa metto in valigia?',
          lines: [
            'Piove: l’ombrello, l’impermeabile (raincoat)',
            'Fa freddo: la giacca, i guanti, la sciarpa',
            'C’è il sole: il cappello, gli occhiali da sole',
            'Fa caldo: la maglietta, i sandali, l’acqua',
            'Scarpe comode! You will walk a lot.',
          ],
        },
      },
      { say: 'Always check the forecast the evening before, and again in the morning. Weather in the mountains can change very fast.' },
      { say: 'Use the verb mettere, to put. Metto l’ombrello in valigia: I put the umbrella in my suitcase. Or use serve: Mi serve una giacca, I need a jacket.' },
      { phrase: { text: 'Domani a Napoli ci sono ventiquattro gradi.', say: 'doh-MAH-nee ah NAH-poh-lee chee SOH-noh vehn-tee-KWAHT-troh GRAH-dee', means: 'Tomorrow in Naples it is 24 degrees.' } },
      { phrase: { text: 'Mi serve un ombrello perché domani piove.', say: 'mee SEHR-veh oon ohm-BREHL-loh pehr-KEH doh-MAH-nee PYOH-veh', means: 'I need an umbrella because tomorrow it rains.' } },
      { speak: { text: 'Metto la giacca in valigia.', say: 'MEHT-toh lah JAHK-kah een vah-LEE-jah', means: 'I put the jacket in the suitcase.' } },
      {
        lab: {
          title: 'Packing with Beppe',
          at: 1,
          intro: 'Come to the espresso bar. Beppe has a forecast on his phone and is helping you pack. Answer him as you go.',
          steps: [
            { do: 'Ask about the weather', see: 'You say: “Che tempo fa domani a Milano?” Beppe reads: “Nuvoloso, quattordici gradi e piove nel pomeriggio.” (Cloudy, 14 degrees and rain in the afternoon.)' },
            {
              do: 'Decide what to take',
              ask: 'Beppe says: “Quattordici gradi e piove.” What do you most need?',
              replies: ['Una giacca e un ombrello', 'Gli occhiali da sole e il cappello', 'I sandali e una maglietta'],
              right: 0,
              why: 'Cool and rainy: a jacket and an umbrella. Sunglasses and sandals are for a hot, sunny day.',
            },
            { do: 'Compare with Rome', see: 'You say: “A Roma fa più caldo che a Milano.” Beppe nods: “Vero! Ventidue gradi, sole… Che fortuna!” (Lucky Rome.)' },
            {
              do: 'Hear a different forecast',
              ask: 'Beppe says: “A Napoli ci sono ventiquattro gradi e c’è il sole.” What do you pack?',
              replies: ['Un cappello e gli occhiali da sole', 'I guanti e la sciarpa', 'Un impermeabile'],
              right: 0,
              why: 'Twenty-four degrees and sun: a hat and sunglasses. Gloves and a scarf are for a cold day.',
            },
            { do: 'Order a coffee', see: 'You say: “Un caffè, per favore.” Beppe grins: “Subito! E buon viaggio!” (Right away! Have a good trip.)' },
          ],
          record: 'Write in Italian what you would pack for a rainy week in Milan and why, in two sentences.',
          after: 'You read the forecast, compared two cities and chose your bag. A real traveler does all three every time.',
        },
      },
      { translate: { ask: 'Write in Italian: It is warmer in Rome than in Milan.', accept: ['A Roma fa più caldo che a Milano.', 'Roma è più calda di Milano.', 'A Roma fa più caldo di Milano.'], hint: 'più caldo + che or di.' } },
      { translate: { ask: 'Write in Italian: Tomorrow it rains in Milan.', accept: ['Domani a Milano piove.', 'Domani piove a Milano.'], hint: 'The present tense with domani. Piovere: piove.' } },
      {
        listen: {
          text: 'Domani a Torino ci sono due gradi sotto zero e nevica.',
          ask: 'What is the forecast for Turin?',
          replies: ['Snow and two degrees below zero', 'Rain and two degrees above zero', 'Sun and twelve degrees'],
          right: 0,
          why: 'Sotto zero is below zero, and nevica is it snows. A cold, snowy day in Turin.',
        },
      },
      {
        note: {
          prompt: 'Write one sentence comparing the weather in two places you know, and one packing sentence.',
          example: 'A Roma fa più caldo che a Milano. Metto il cappello in valigia.',
        },
      },
      { pause: 'Domande? Any questions about forecasts, comparing or packing? Ask me, hold V to talk or type it.' },
      { say: 'That is unit two. Next we see how people who work with travelers use all this: at a hotel, a pharmacy and as a guide.' },
    ],
    recap: [
      'Read a forecast in the present: domani piove, dopodomani nevica. Compare with più… di (names) and più… che (two phrases).',
      'Differences are subtraction: Roma 22, Milano 14, otto gradi di differenza. Italy uses Celsius: °F = °C × 9/5 + 32; °C = (°F − 32) × 5/9.',
      'Sotto zero means below zero: due gradi sotto zero is −2 °C.',
      'Pack for the forecast: l’ombrello for rain, la giacca for cold, il cappello and gli occhiali da sole for sun, and scarpe comode always.',
    ],
    words: [
      { term: 'le previsioni', means: 'the forecast', say: 'leh preh-vee-ZYOH-nee' },
      { term: 'nuvoloso', means: 'cloudy', say: 'noo-voh-LOH-zoh' },
      { term: 'soleggiato', means: 'sunny', say: 'soh-lehd-JAH-toh' },
      { term: 'sotto zero', means: 'below zero', say: 'SOHT-toh DZEH-roh' },
      { term: 'l’ombrello', means: 'the umbrella', say: 'lohm-BREHL-loh' },
      { term: 'la giacca', means: 'the jacket', say: 'lah JAHK-kah' },
      { term: 'il cappello', means: 'the hat', say: 'eel kahp-PEHL-loh' },
      { term: 'la valigia', means: 'the suitcase', say: 'lah vah-LEE-jah' },
      { term: 'mi serve', means: 'I need', say: 'mee SEHR-veh' },
      { term: 'mettere', means: 'to put', say: 'MEHT-teh-reh' },
    ],
    homework: {
      deed: 'Read a real Italian forecast, compare two cities and make a packing list',
      how: '1. Open an Italian forecast site and pick two Italian cities. 2. Write the next day’s weather for both in Italian: sky, temperature, rain or sun. 3. Write one comparison sentence with più… che or più… di and the difference in degrees. 4. Convert one of the temperatures to Fahrenheit. 5. Write a six-item packing list in Italian that fits the forecast.',
      link: 'https://www.ilmeteo.it',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ital104-9',
    title: 'At the hotel desk: checking guests in',
    minutes: 14,
    goals: [
      'Run a check-in in Italian, from the name to the key and the floor',
      'Work out a guest’s bill with the room, the tourist tax and extras',
      'Write a short formal confirmation email',
    ],
    steps: [
      {
        say: 'Buongiorno! Unit three is about work. Today you stand behind a hotel desk and welcome a guest, the way a receptionist does.',
        board: {
          title: 'ITAL 104 · Lesson 9: Alla reception',
          lines: [
            'The case: a guest arrives and checks in',
            'The papers: booking, ID, receipt',
            'The rules: privacy and the tourist tax',
            'The follow-up: a formal confirmation email',
          ],
        },
      },
      { say: 'A receptionist does the same few steps with every guest. Learn the order and you can handle any check-in in Italian.' },
      {
        say: 'Greet, find the booking, ask for ID, give the key and the floor, and say when breakfast is. Here are the five steps as a script.',
        board: {
          title: 'Il check-in, passo per passo',
          lines: [
            '1. Buongiorno! A che nome è la prenotazione?',
            '2. Il documento, per favore.',
            '3. La camera è la 204, al secondo piano.',
            '4. Ecco la chiave. La colazione è dalle sette alle dieci.',
            '5. Il Wi-Fi è gratuito. Buon soggiorno!',
          ],
        },
      },
      { phrase: { text: 'A che nome è la prenotazione?', say: 'ah keh NOH-meh EH lah preh-noh-tah-TSYOH-neh', means: 'Under what name is the reservation?' } },
      { phrase: { text: 'Il documento, per favore.', say: 'eel doh-koo-MEHN-toh pehr fah-VOH-reh', means: 'Your ID, please.' } },
      { phrase: { text: 'Ecco la chiave.', say: 'EHK-koh lah KYAH-veh', means: 'Here is the key.' } },
      { phrase: { text: 'La camera è al secondo piano.', say: 'lah KAH-meh-rah EH ahl seh-KOHN-doh PYAH-noh', means: 'The room is on the second floor.' } },
      { say: 'Floors: il piano terra is the ground floor, then il primo piano, il secondo piano. The first floor is one up from the ground.' },
      {
        check: {
          ask: 'You tell a guest: “La camera è al secondo piano.” Where is the room?',
          replies: ['Two floors above the ground floor', 'On the ground floor', 'The second room on the left'],
          right: 0,
          why: 'Italian counts the ground floor as piano terra, so primo piano is one up and secondo piano is two up.',
        },
      },
      { speak: { text: 'La colazione è dalle sette alle dieci.', say: 'lah koh-lah-TSYOH-neh EH DAHL-leh SEHT-teh AHL-leh DYEH-chee', means: 'Breakfast is from seven to ten.' } },
      { speak: { text: 'Ecco la chiave della camera.', say: 'EHK-koh lah KYAH-veh DEHL-lah KAH-meh-rah', means: 'Here is the key to the room.' } },
      { speak: { text: 'Il Wi-Fi è gratuito.', say: 'eel WEE-fee EH grah-TOO-ee-toh', means: 'The Wi-Fi is free.' } },
      { say: 'Good service is small things: a smile, the name, and a clear sentence. Italians notice a polite Buongiorno before anything else.' },
      { say: 'Italian hotels have to register each guest from an ID, which is why you ask for il documento. Say it politely, and keep the ID safe.' },
      { say: 'A rule of the trade: never say a guest’s room number aloud where others can hear. Write it down, or hand over the key card in its folder.' },
      {
        say: 'Many cities add a tourist tax, la tassa di soggiorno, per person and per night. It is often paid at check-out. Always give a receipt.',
        board: {
          title: 'La tassa di soggiorno',
          lines: [
            'A city tax, per person, per night',
            'Often paid at check-out, in cash or by card',
            'The rate differs by city and by type of hotel',
            'Quanto è la tassa di soggiorno?',
            'Give a receipt: la ricevuta',
          ],
        },
      },
      {
        check: {
          ask: 'A guest asks “La colazione è inclusa?” and the booking says breakfast is included. What do you say?',
          replies: ['Sì, è inclusa, dalle sette alle dieci.', 'No, costa otto euro.', 'Sì, ma la colazione non c’è.'],
          right: 0,
          why: 'Inclusa matches colazione (feminine). Add the hours, as a good receptionist does, so the guest does not have to ask again.',
        },
      },
      { say: 'Now the bill. Go slowly, check each line, and say the total aloud in Italian. A wrong bill is the one mistake a guest remembers.' },
      {
        solve: {
          title: 'Room plus tourist tax',
          prompt: 'A double room costs 90 euros a night for three nights. The tourist tax is 2 euros per person per night for 2 guests. What is the total in euros?',
          answer: 282,
          unit: 'euros',
          hints: [
            'Room: 90 euros × 3 nights.',
            'Tax: 2 euros × 2 guests × 3 nights.',
            '270 + 12 = 282.',
          ],
          solution: 'Room: 90 × 3 = 270. Tax: 2 × 2 × 3 = 12. Total: 270 + 12 = 282 euros: duecentottantadue euro.',
        },
      },
      {
        solve: {
          title: 'Adding breakfast',
          prompt: 'The guests also take breakfast at 8 euros per person per morning, for 2 guests and 3 mornings. With the 282 euros from before, what is the final total?',
          answer: 330,
          unit: 'euros',
          hints: [
            'Breakfast: 8 euros × 2 guests × 3 mornings.',
            '8 × 2 × 3 = 48.',
            '282 + 48 = 330.',
          ],
          solution: 'Breakfast: 8 × 2 × 3 = 48. Total: 282 + 48 = 330 euros: trecentotrenta euro.',
          after: 'Trecentotrenta euro. Say it clearly, and offer the receipt.',
        },
      },
      {
        lab: {
          title: 'The front desk',
          at: 0,
          intro: 'Come to the demonstration table. It is the front desk of a small hotel, and a guest has just walked in with a suitcase.',
          steps: [
            { do: 'Greet and find the booking', see: 'You say: “Buongiorno! A che nome è la prenotazione?” The guest answers: “Rossi, una camera doppia per due notti.” You find the name on your list.' },
            {
              do: 'Ask for the ID',
              ask: 'What do you say to ask for his ID, politely?',
              replies: ['Il documento, per favore.', 'Dov’è il documento?', 'Ecco il documento.'],
              right: 0,
              why: 'Il documento, per favore is the polite request. Ecco il documento would mean “here is the ID,” said by the person giving it.',
            },
            {
              do: 'Give the room and the key',
              ask: 'The guest asks “Dov’è la mia camera?” Room 204 is two floors up. What do you say?',
              replies: ['La camera è al piano terra.', 'La camera è al secondo piano. Ecco la chiave.', 'La camera è chiusa.'],
              right: 1,
              why: 'Secondo piano is two floors above the ground floor, and Ecco la chiave hands over the key.',
            },
            {
              do: 'Protect his privacy',
              ask: 'Other guests are waiting close behind. How do you tell him the room number?',
              replies: ['Aloud, in a loud voice', 'On the key folder, handed over quietly', 'Not at all'],
              right: 1,
              why: 'Writing the number on the key folder protects his privacy. A receptionist does not announce room numbers where others can hear.',
            },
            { do: 'Say goodbye', see: 'You say: “Buon soggiorno! Per qualsiasi cosa, siamo qui.” He smiles: “Grazie mille.” The next guest steps up.' },
          ],
          record: 'Write the five steps of a check-in in Italian, one short line each.',
          after: 'Name, ID, floor, key and breakfast. That is a clean check-in in five steps.',
        },
      },
      { say: 'After a booking the hotel sends a confirmation email. It is formal: Gentile Signora Bianchi, at the start and Cordiali saluti at the end.' },
      {
        say: 'Le confermiamo means we confirm to you. Learn it as a set phrase. Another standard line is Restiamo a disposizione: we remain at your disposal.',
        board: {
          title: 'Un’email di conferma',
          lines: [
            'Gentile Signora Bianchi,',
            'Le confermiamo la prenotazione di una camera doppia',
            'per due notti, dal 12 al 14 maggio. Il prezzo è di 180 euro.',
            'La colazione è inclusa. Restiamo a disposizione.',
            'Cordiali saluti, Marco Rossi',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening is right for an email to a guest you have never met?',
          replies: ['Ciao Maria,', 'Gentile Signora Bianchi,', 'Ehi, buongiorno!'],
          right: 1,
          why: 'Gentile Signora is the standard formal greeting. Ciao is for friends, and a guest should get the polite form.',
        },
      },
      {
        code: {
          title: 'Confirm a booking by email',
          kind: 'write',
          prompt: 'Write a short formal email in Italian to Signora Bianchi: confirm a double room for two nights, say the price and that breakfast is included, and end politely.',
          starter: 'Ciao Maria, la camera è ok. Ciao.',
          tests: [
            { name: 'About 30 to 90 words', words: [30, 90] },
            { name: 'Formal greeting: Gentile Signora Bianchi', uses: 'Gentile Signora Bianchi', flags: 'i' },
            { name: 'Says how many nights', uses: 'notti', flags: 'i' },
            { name: 'Mentions breakfast', uses: 'colazione', flags: 'i' },
            { name: 'Formal closing: Cordiali saluti', uses: 'Cordiali saluti', flags: 'i' },
          ],
          hints: [
            'Start: Gentile Signora Bianchi, and a blank line.',
            'Then: Le confermiamo la prenotazione di una camera doppia per due notti.',
            'Add the price, say that breakfast is included, and end with Cordiali saluti.',
          ],
          solution: 'Gentile Signora Bianchi,\n\nLe confermiamo la prenotazione di una camera doppia per due notti, dal 12 al 14 maggio. Il prezzo è di 180 euro e la colazione è inclusa. L’arrivo è dopo le 14.00 e il check-out è entro le 11.00. Restiamo a disposizione per qualsiasi domanda.\n\nCordiali saluti,\nMarco Rossi',
          review: 'Look for a formal greeting and closing, the nights, the price and the breakfast, in short clear sentences.',
          after: 'A clean, polite confirmation. A guest would arrive knowing exactly what to expect.',
        },
      },
      { translate: { ask: 'Write in Italian: Your ID, please.', accept: ['Il documento, per favore.', 'Il Suo documento, per favore.'], hint: 'il documento + per favore.' } },
      { translate: { ask: 'Write in Italian: The room is on the third floor.', accept: ['La camera è al terzo piano.'], hint: 'terzo piano with al: al terzo piano.' } },
      {
        listen: {
          text: 'La colazione è dalle sette e mezza alle dieci.',
          ask: 'When is breakfast?',
          replies: ['From 7:30 to 10:00', 'From 7:00 to 10:30', 'At 10:00 only'],
          right: 0,
          why: 'Sette e mezza is half past seven, and alle dieci is until ten. The guest has two and a half hours.',
        },
      },
      {
        explain: {
          ask: 'Explain what a receptionist asks for at check-in and why, and one thing never to say aloud.',
          look: ['name', 'documento', 'room number'],
          model: 'She asks for the name of the booking and for the ID, because hotels must register each guest. She never says the guest’s room number aloud where others can hear.',
        },
      },
      { pause: 'Domande? Any questions about check-in, the bill or the email? Ask me, hold V to talk or type it.' },
      { say: 'Next time you help a traveler who is ill. Before then, find a real hotel confirmation email and read how it is worded.' },
    ],
    recap: [
      'A check-in has five steps: the name of the booking, the ID, the floor, the key and the breakfast hours. Il piano terra is the ground floor.',
      'Never say a guest’s room number aloud where others can hear. Ask for il documento politely: hotels register each guest.',
      'Check the bill line by line: room, tourist tax per person per night, extras. Say the total aloud and give la ricevuta.',
      'A confirmation email is formal: Gentile Signora…, Le confermiamo la prenotazione…, Cordiali saluti.',
    ],
    words: [
      { term: 'la conferma', means: 'the confirmation', say: 'lah kohn-FEHR-mah' },
      { term: 'la chiave', means: 'the key', say: 'lah KYAH-veh' },
      { term: 'il piano', means: 'the floor', say: 'eel PYAH-noh' },
      { term: 'il piano terra', means: 'the ground floor', say: 'eel PYAH-noh TEHR-rah' },
      { term: 'la ricevuta', means: 'the receipt', say: 'lah ree-cheh-VOO-tah' },
      { term: 'gratuito', means: 'free of charge', say: 'grah-TOO-ee-toh' },
      { term: 'il soggiorno', means: 'the stay', say: 'eel sohd-JOHR-noh' },
      { term: 'gentile', means: 'dear, kind (formal email)', say: 'jehn-TEE-leh' },
      { term: 'cordiali saluti', means: 'kind regards', say: 'kohr-DYAH-lee sah-LOO-tee' },
    ],
    homework: {
      deed: 'Write a formal hotel confirmation email in Italian for an imaginary guest',
      how: '1. Look up a real hotel in Italy on any booking site and note the room type and price per night. 2. Write a formal email in Italian to an imaginary guest: Gentile…, Le confermiamo…, nights, price, breakfast, check-in time, Cordiali saluti. 3. Work out the total with a tourist tax of 2 euros per person per night. 4. Read it aloud once and fix any ending that does not agree.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ital104-10',
    title: 'Helping a traveler: the pharmacy and the clinic',
    minutes: 14,
    goals: [
      'Speak for another person in the he or she form, without adding or deciding',
      'Know where to go for a pharmacy, a doctor out of hours and an emergency',
      'Write a short note about a friend’s symptoms for a pharmacist',
    ],
    steps: [
      {
        say: 'Buongiorno! A friend from home is ill in Italy and speaks no Italian. You will help at the pharmacy. Today you learn the job of the helper.',
        board: {
          title: 'ITAL 104 · Lesson 10: Aiutare un viaggiatore',
          lines: [
            'The case: a traveler with a stomach ache',
            'Speak for him: ha mal di pancia',
            'Your role: help, never decide',
            'The result: a note for the pharmacist',
          ],
        },
      },
      { say: 'It is a kind thing to do, and a job done every day by friends, hotel staff and volunteers. Done well, it takes patience more than vocabulary.' },
      { say: 'A helper has two rules. One: say what the person says, no more and no less. Two: never choose the medicine. That is the pharmacist’s job.' },
      {
        say: 'For another person you use the he or she form of the verb: lui ha, lei è, lui parla. For -are verbs the ending is -a, as in parla.',
        board: {
          title: 'Parlare per un altro',
          lines: [
            'Il mio amico ha mal di pancia da ieri.',
            'Non ha la febbre. Non ha altri sintomi.',
            'È allergico alla penicillina.',
            'Parla poco italiano. Parlo io, ma decide lui.',
            'ha · è · parla: the verb for “he” or “she”',
          ],
        },
      },
      { phrase: { text: 'Il mio amico ha mal di pancia.', say: 'eel MEE-oh ah-MEE-koh AH mahl dee PAHN-chah', means: 'My friend has a stomach ache.' } },
      { phrase: { text: 'Ha mal di pancia da ieri.', say: 'AH mahl dee PAHN-chah dah YEH-ree', means: 'He has had a stomach ache since yesterday.' } },
      { phrase: { text: 'Non ha la febbre.', say: 'nohn AH lah FEHB-breh', means: 'He doesn’t have a fever.' } },
      { phrase: { text: 'È allergico alla penicillina.', say: 'EH ahl-LEHR-jee-koh AHL-lah peh-nee-cheel-LEE-nah', means: 'He is allergic to penicillin.' } },
      {
        check: {
          ask: 'Your friend has had a stomach ache since yesterday. What do you tell the pharmacist?',
          replies: ['Ha mal di pancia da ieri.', 'Ho mal di pancia da ieri.', 'Mi fa male la pancia ieri.'],
          right: 0,
          why: 'You speak about him, so use ha. Ho would mean that you have the stomach ache.',
        },
      },
      { speak: { text: 'Parla poco italiano.', say: 'PAHR-lah POH-koh ee-tah-LYAH-noh', means: 'He speaks little Italian.' } },
      { speak: { text: 'Un momento, traduco.', say: 'oon moh-MEHN-toh trah-DOO-koh', means: 'One moment, I’ll translate.' } },
      { speak: { text: 'Può ripetere, per favore?', say: 'PWOH ree-PEH-teh-reh pehr fah-VOH-reh', means: 'Could you repeat, please?' } },
      { say: 'Some things are beyond a pharmacy: a high fever, strong pain, trouble breathing or a bad injury. Stop and call 112, or go to il pronto soccorso.' },
      {
        say: 'At night or on weekends the pharmacy may be closed. Look for la farmacia di turno. For a doctor out of hours there is la guardia medica.',
        board: {
          title: 'Chi chiamare, dove andare',
          lines: [
            'La farmacia: small problems, advice',
            'La guardia medica: a doctor out of hours',
            'Il pronto soccorso: the emergency room',
            '112: the emergency number across the EU',
            'Not sure? Ask the hotel: Può aiutarmi?',
          ],
        },
      },
      {
        check: {
          ask: 'Your friend has strong chest pain and trouble breathing. What is the right step?',
          replies: ['Go to the pharmacy and wait in line', 'Call 112 at once', 'Wait until the morning'],
          right: 1,
          why: 'Chest pain with trouble breathing is an emergency. Call 112 and say clearly: Ho bisogno di aiuto. Do not wait, and do not treat it yourself.',
        },
      },
      {
        say: 'If your friend has travel insurance, carry the card, the policy number and his passport. Check what your own plan covers before you travel.',
        board: {
          title: 'I documenti da portare',
          lines: [
            'Il passaporto o la carta d’identità',
            'L’assicurazione di viaggio: la tessera, il numero',
            'La lista dei farmaci e delle allergie',
            'Un numero di telefono da chiamare',
            'Tutto in una cartellina',
          ],
        },
      },
      { say: 'You may ask, translate and stay beside him. You may not diagnose, promise a cure or take his medicines for him. Stay inside that line.' },
      { say: 'What you learn about a friend’s health is private. Share it only with the people helping, and only what they need to know.' },
      { say: 'Italian pharmacies often close at lunch. A sign may say 8.30 to 12.30 and 15.30 to 19.30. Add the two stretches to see how long it is open.' },
      {
        solve: {
          title: 'The pharmacy’s hours',
          prompt: 'The sign says “aperta dalle 8.30 alle 12.30 e dalle 15.30 alle 19.30.” For how many hours a day is the pharmacy open in all?',
          answer: 8,
          unit: 'hours',
          hints: [
            'Morning: 8.30 to 12.30.',
            'Afternoon: 15.30 to 19.30. Each is the same length.',
            '4 hours + 4 hours = 8 hours.',
          ],
          solution: 'Morning: 12.30 − 8.30 = 4 hours. Afternoon: 19.30 − 15.30 = 4 hours. Together: 8 hours, from 8.30 to 19.30 with a break.',
        },
      },
      {
        solve: {
          title: 'Tablets for four days',
          prompt: 'The pharmacist tells your friend: one tablet three times a day for four days. How many tablets in all? (You are only counting what she says.)',
          answer: 12,
          unit: 'tablets',
          hints: [
            'Tablets per day: three.',
            'Multiply by the number of days.',
            '3 × 4 = 12.',
          ],
          solution: '3 tablets a day for 4 days: 3 × 4 = 12 tablets: dodici compresse. The pharmacist decides the dose; you only help with the words.',
          after: 'Dodici compresse. Now your friend knows exactly what to ask for.',
        },
      },
      { say: 'Last, the result. A short written note, in the he or she form, saves repeating yourself and helps if the pharmacist asks again.' },
      {
        code: {
          title: 'A note for the pharmacist',
          kind: 'write',
          prompt: 'Write three to six short Italian sentences about a friend: where it hurts and since when, one thing he does not have, and an allergy.',
          starter: 'Il mio amico sta male.',
          tests: [
            { name: 'About 15 to 70 words', words: [15, 70] },
            { name: 'Says since when (da ieri, da due giorni…)', uses: 'da (ieri|un|due|tre|quattro|stamattina)', flags: 'i' },
            { name: 'Says one thing he does not have (non ha)', uses: 'non ha', flags: 'i' },
            { name: 'Says an allergy (allergico or allergica)', uses: 'allergic', flags: 'i' },
          ],
          hints: [
            'Start: Il mio amico ha mal di… da ieri.',
            'Add: Non ha la febbre.',
            'End with: È allergico alla…, and a line to say who is speaking.',
          ],
          solution: 'Il mio amico ha mal di pancia da ieri. Non ha la febbre. È allergico alla penicillina. Parla poco italiano, per questo scrivo io.',
          review: 'Look for he/she forms (ha, è), a time with da, a negation, and an allergy with the right ending.',
          after: 'A short, clear note. A pharmacist reads that in ten seconds and knows what to ask.',
        },
      },
      { translate: { ask: 'Write in Italian: My friend has a stomach ache.', accept: ['Il mio amico ha mal di pancia.', 'La mia amica ha mal di pancia.'], hint: 'il mio amico + ha mal di pancia.' } },
      { translate: { ask: 'Write in Italian: He doesn’t have a fever.', accept: ['Non ha la febbre.', 'Lui non ha la febbre.'], hint: 'non + ha + la febbre.' } },
      {
        listen: {
          text: 'Il mio amico ha mal di stomaco da due giorni.',
          ask: 'What did the speaker say?',
          replies: ['His friend has had a stomach ache for two days', 'His friend has a fever from two days ago', 'His friend will see a doctor in two days'],
          right: 0,
          why: 'Mal di stomaco is a stomach ache, and da due giorni says it has lasted two days and still goes on.',
        },
      },
      {
        explain: {
          ask: 'Explain the two rules of a helper at the pharmacy, and one case where you call 112 instead.',
          look: ['say', 'decide', '112'],
          model: 'A helper says exactly what the person says, no more and no less, and never chooses the medicine, because that is the pharmacist’s job. For strong pain or trouble breathing, call 112.',
        },
      },
      { pause: 'Domande? Any questions about helping, the he or she form or where to go? Ask me, hold V to talk or type it.' },
      { say: 'Next time you guide visitors around a town: how to describe a place, give directions and check the hours.' },
    ],
    recap: [
      'To speak for another person use he or she forms: ha mal di pancia, non ha la febbre, è allergico, parla poco italiano.',
      'A helper says what the person says, no more, no less, and never chooses the medicine.',
      'Pharmacy for small problems, guardia medica out of hours, pronto soccorso for serious ones, 112 for an emergency.',
      'Health is private: share only what the people helping need, and carry the passport and insurance card.',
    ],
    words: [
      { term: 'il mio amico', means: 'my friend (m.)', say: 'eel MEE-oh ah-MEE-koh' },
      { term: 'la mia amica', means: 'my friend (f.)', say: 'lah MEE-ah ah-MEE-kah' },
      { term: 'la guardia medica', means: 'the doctor out of hours', say: 'lah GWAHR-dyah MEH-dee-kah' },
      { term: 'il pronto soccorso', means: 'the emergency room', say: 'eel PROHN-toh sohk-KOHR-soh' },
      { term: 'la farmacia di turno', means: 'the pharmacy on duty', say: 'lah fahr-mah-CHEE-ah dee TOOR-noh' },
      { term: 'l’assicurazione', means: 'the insurance', say: 'lahs-see-koo-rah-TSYOH-neh' },
      { term: 'il passaporto', means: 'the passport', say: 'eel pahs-sah-POHR-toh' },
      { term: 'tradurre', means: 'to translate', say: 'trah-DOOR-reh' },
      { term: 'decidere', means: 'to decide', say: 'deh-CHEE-deh-reh' },
    ],
    homework: {
      deed: 'Write a symptom note in Italian and find your own emergency numbers',
      how: '1. Write a six-sentence note in Italian about an imaginary friend: where it hurts, since when, one thing he does not have, and an allergy. 2. Use he or she forms: ha, non ha, è. 3. On a card, write in Italian the numbers 112 and your own country’s emergency number, and the words Ho bisogno di aiuto. 4. Check what your own travel insurance, if you have one, says about doctors abroad. This is language practice, not medical advice.',
      link: 'https://www.salute.gov.it',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ital104-11',
    title: 'Guiding visitors: describe a place and give directions',
    minutes: 14,
    goals: [
      'Describe a place, its age and its position, with the right endings',
      'Give directions, opening hours and prices to a visitor',
      'Work out walking times and the cost for a small group',
    ],
    steps: [
      {
        say: 'Buongiorno! Today you work at the tourist office, l’ufficio turistico. Visitors come in and ask what to see, where it is and when it opens.',
        board: {
          title: 'ITAL 104 · Lesson 11: La guida',
          lines: [
            'The case: visitors ask at the tourist office',
            'Describe a place: grande, antico, famoso',
            'Directions, hours and prices',
            'The result: a short tour for a group',
          ],
        },
      },
      { say: 'Tourists remember a town by its guide. A warm greeting costs nothing: Buongiorno, benvenuti a… (welcome to…).' },
      { say: 'A good guide is accurate first, friendly second. If you do not know an opening time, check it. Never invent a fact to sound clever.' },
      {
        say: 'First, describe. Use è for what a place is and c’è or ci sono for what is there. La piazza è grande; in piazza c’è una fontana.',
        board: {
          title: 'Descrivere un posto',
          lines: [
            'La piazza è grande e molto antica.',
            'In piazza c’è una fontana.',
            'Il castello è sulla collina, a dieci minuti a piedi.',
            'La chiesa è più antica del museo.',
            'In estate ci sono molti turisti.',
          ],
        },
      },
      { phrase: { text: 'La piazza è grande e molto antica.', say: 'lah PYAHT-tsah EH GRAHN-deh eh MOHL-toh ahn-TEE-kah', means: 'The square is big and very old.' } },
      { phrase: { text: 'In piazza c’è una fontana.', say: 'een PYAHT-tsah CHEH OO-nah fohn-TAH-nah', means: 'In the square there is a fountain.' } },
      { phrase: { text: 'Il castello è sulla collina.', say: 'eel kah-STEHL-loh EH SOOL-lah kohl-LEE-nah', means: 'The castle is on the hill.' } },
      { phrase: { text: 'La chiesa è più antica del museo.', say: 'lah KYEH-zah EH PYOO ahn-TEE-kah dehl moo-ZEH-oh', means: 'The church is older than the museum.' } },
      {
        say: 'Now hours and directions. Visitors need the day, the time and the way. Keep each sentence short, and say one thing at a time.',
        board: {
          title: 'Orari e indicazioni',
          lines: [
            'Il museo è aperto dalle nove alle cinque.',
            'È chiuso il lunedì.',
            'Sempre dritto, poi a destra.',
            'L’ingresso costa otto euro.',
            'La visita dura un’ora.',
          ],
        },
      },
      { say: 'Speak slowly and a little louder than natural, never shouting. A visitor who is lost is already tired, and short clear sentences help most.' },
      { say: 'Many museums close one day a week, often on Monday. Check the official website before you send anyone: opening times change.' },
      { speak: { text: 'Il museo è aperto dalle nove alle cinque.', say: 'eel moo-ZEH-oh EH ah-PEHR-toh DAHL-leh NOH-veh AHL-leh CHEEN-kweh', means: 'The museum is open from nine to five.' } },
      { speak: { text: 'È chiuso il lunedì.', say: 'EH KYOO-zoh eel loo-neh-DEE', means: 'It is closed on Mondays.' } },
      { speak: { text: 'Sempre dritto, poi a destra.', say: 'SEHM-preh DREET-toh, POH-ee ah DEH-strah', means: 'Straight ahead, then right.' } },
      {
        check: {
          ask: 'A sign says “Chiuso il lunedì.” A visitor asks if she can go on Monday. What do you answer?',
          replies: ['No, il museo è chiuso il lunedì.', 'Sì, è aperto tutto il giorno.', 'Sì, ma solo la mattina.'],
          right: 0,
          why: 'Chiuso il lunedì means closed on Mondays. Always give the clear answer first, then offer another day.',
        },
      },
      {
        say: 'Prices come in two kinds. Un biglietto intero is the full price. Un biglietto ridotto is reduced, for young people or students. Ask: Quanti anni ha?',
        board: {
          title: 'I prezzi',
          lines: [
            'intero = full price · ridotto = reduced',
            'gratuito = free (often for small children)',
            'Due adulti e due ragazzi, per favore.',
            'Quanto costa? Quanto dura la visita?',
            'Check the official site for today’s prices',
          ],
        },
      },
      {
        check: {
          ask: 'A visitor asks for “un biglietto intero.” What does she want?',
          replies: ['A full-price ticket', 'A free ticket', 'A ticket for a child'],
          right: 0,
          why: 'Intero means whole, so the full price. Ridotto is the reduced one, and gratuito means free.',
        },
      },
      { say: 'Visitors think in minutes, not kilometers. Say a dieci minuti a piedi, ten minutes on foot. Four kilometers an hour is a good guess.' },
      {
        solve: {
          title: 'A group at the museum',
          prompt: 'The museum charges 8 euros for each adult and 4 euros for each young person. A group has 4 adults and 2 young people. What do they pay in all?',
          answer: 40,
          unit: 'euros',
          hints: [
            'Adults: 4 × 8 euros.',
            'Young people: 2 × 4 euros.',
            '32 + 8 = 40.',
          ],
          solution: 'Adults: 4 × 8 = 32. Young people: 2 × 4 = 8. Total: 32 + 8 = 40 euros: quaranta euro.',
        },
      },
      {
        solve: {
          title: 'How long on foot?',
          prompt: 'The castle is 1.2 kilometers away. A visitor walks 4 kilometers an hour. How many minutes does the walk take?',
          answer: 18,
          unit: 'minutes',
          hints: [
            'At 4 km an hour, one kilometer takes 15 minutes.',
            '1.2 km is 1.2 × 15 minutes.',
            '1.2 × 15 = 18.',
          ],
          solution: 'At 4 km/h one km takes 60 ÷ 4 = 15 minutes. 1.2 × 15 = 18 minutes: diciotto minuti a piedi.',
          after: 'Diciotto minuti a piedi. A visitor can plan with that.',
        },
      },
      { say: 'Tourist offices also give out maps and lists of events. A good guide points at the map as she speaks: qui, here, and lì, there.' },
      { say: 'Now the tourist office, live. A visitor comes in with a map and a few questions. Answer with what you know, and check what you do not.' },
      {
        lab: {
          title: 'The tourist office',
          at: 1,
          intro: 'Come to the espresso bar. Today Beppe is a visitor in town, map in hand, with questions for the person at the tourist office: you.',
          steps: [
            { do: 'Welcome him', see: 'You say: “Buongiorno! Posso aiutarla?” Beppe unfolds the map: “Buongiorno! Cerco il museo. Dov’è?”' },
            {
              do: 'Give the way',
              ask: 'You want to say: straight ahead, then turn right. What do you say?',
              replies: ['Sempre dritto, poi a destra.', 'Sempre a destra, poi dritto.', 'Poi dritto, sempre a sinistra.'],
              right: 0,
              why: 'Sempre dritto means straight ahead, and poi a destra means then to the right.',
            },
            {
              do: 'Give the hours',
              ask: 'Today is Monday. Beppe asks: “È aperto oggi?” The sign says “chiuso il lunedì.” What do you say?',
              replies: ['Sì, è aperto.', 'No, oggi è chiuso: è chiuso il lunedì.', 'Sì, ma costa di più.'],
              right: 1,
              why: 'The sign says closed Mondays, and today is Monday, so say it plainly and suggest another day.',
            },
            { do: 'Describe the castle', see: 'You say: “Il castello è antico e molto bello. È sulla collina, a quindici minuti a piedi.” Beppe writes it on the map: “Perfetto!”' },
            { do: 'Offer a tip', see: 'You add: “Vada la mattina: ci sono meno turisti.” Beppe laughs: “Grazie, è davvero gentile.” He leaves a coffee on the house.' },
          ],
          record: 'Write in Italian the three things a visitor needs to know about a place you know: where, when, how much.',
          after: 'Where, when and how much. A visitor who knows those three things is happy.',
        },
      },
      { translate: { ask: 'Write in Italian: The museum is closed on Mondays.', accept: ['Il museo è chiuso il lunedì.'], hint: 'chiuso, with a masculine ending, and il lunedì.' } },
      { translate: { ask: 'Write in Italian: It is ten minutes on foot.', accept: ['È a dieci minuti a piedi.', 'Sono dieci minuti a piedi.', 'Dieci minuti a piedi.'], hint: 'a dieci minuti a piedi.' } },
      {
        listen: {
          text: 'Il castello è sulla collina, a quindici minuti a piedi.',
          ask: 'Where is the castle, and how far?',
          replies: ['On the hill, fifteen minutes on foot', 'In the square, fifty minutes by car', 'By the river, five minutes on foot'],
          right: 0,
          why: 'Sulla collina is on the hill, and a quindici minuti a piedi is fifteen minutes on foot.',
        },
      },
      {
        explain: {
          ask: 'Explain what a visitor needs to hear about a museum: where it is, when it is open, and what it costs.',
          look: ['dritto', 'aperto', 'euro'],
          model: 'Say where it is with directions: sempre dritto, poi a destra. Say when it is open and when closed: aperto dalle nove alle cinque, chiuso il lunedì. Say the price: l’ingresso costa otto euro.',
        },
      },
      { pause: 'Domande? Any questions about describing a place, hours or directions? Ask me, hold V to talk or type it.' },
      { say: 'Next time you plan a whole trip for a group: a table, a budget and a message everyone can read.' },
    ],
    recap: [
      'Describe with è and c’è: La piazza è grande e antica; in piazza c’è una fontana. Adjectives agree with the noun.',
      'Give directions, hours and prices plainly: sempre dritto, poi a destra; aperto dalle nove alle cinque; chiuso il lunedì; l’ingresso costa otto euro.',
      'Intero is full price, ridotto is reduced, gratuito is free. Check the official site before you promise a time or a price.',
      'Give distances in minutes on foot: at 4 km an hour, 1.2 km is 18 minutes.',
    ],
    words: [
      { term: 'l’ufficio turistico', means: 'the tourist office', say: 'loof-FEE-choh too-REE-stee-koh' },
      { term: 'la piazza', means: 'the square', say: 'lah PYAHT-tsah' },
      { term: 'il castello', means: 'the castle', say: 'eel kah-STEHL-loh' },
      { term: 'la collina', means: 'the hill', say: 'lah kohl-LEE-nah' },
      { term: 'aperto', means: 'open', say: 'ah-PEHR-toh' },
      { term: 'chiuso', means: 'closed', say: 'KYOO-zoh' },
      { term: 'intero', means: 'full price, whole', say: 'een-TEH-roh' },
      { term: 'ridotto', means: 'reduced (price)', say: 'ree-DOHT-toh' },
      { term: 'a piedi', means: 'on foot', say: 'ah PYEH-dee' },
      { term: 'la visita', means: 'the visit, the tour', say: 'lah VEE-zee-tah' },
    ],
    homework: {
      deed: 'Record a one-minute Italian mini tour of a place you know',
      how: '1. Choose a place near you: a park, a street, a campus building. 2. Write six short sentences in Italian: what it is, one adjective that agrees, what is there (c’è or ci sono), when it is open if it is, and how to walk there from where you live. 3. Time the walk with a map app and give it in minutes a piedi. 4. Record yourself reading it on your phone, and keep the file.',
      link: 'https://www.italia.it',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ital104-12',
    title: 'Planning a group trip: itinerary, budget and message',
    minutes: 14,
    goals: [
      'Lay out a weekend trip as a simple table of times, places and prices',
      'Work out a group budget and the cost per person',
      'Write a clear message to the group with the day, the time, the place and the cost',
    ],
    steps: [
      {
        say: 'Buongiorno! Last lesson of the unit. You plan a weekend in Florence for four people and send the plan. This is what a trip organizer does.',
        board: {
          title: 'ITAL 104 · Lesson 12: Il piano di viaggio',
          lines: [
            'The case: a weekend in Firenze for four',
            'The tool: a simple itinerary table',
            'The numbers: the budget and the cost per person',
            'The result: a clear message to the group',
          ],
        },
      },
      { say: 'An organizer’s job is to remove surprises. Everyone should know when, where, how much and what to bring before they leave home.' },
      {
        say: 'Here is the plan as a table. In a spreadsheet, Excel or Google Sheets, each event is one row: day, time, what, where, price.',
        board: {
          title: 'L’itinerario',
          lines: [
            'Sab 8.10 Bologna → Firenze 10.05 (treno)',
            'Sab 11.00 Albergo e deposito bagagli',
            'Sab 15.00 Museo · ingresso 8 € a persona',
            'Dom 12.30 Pranzo · 16.30 treno per Bologna',
            'Treno 24 € a persona · albergo 220 € in tutto',
          ],
        },
      },
      { phrase: { text: 'Sabato partiamo alle otto e dieci.', say: 'SAH-bah-toh pahr-TYAH-moh AHL-leh OHT-toh eh DYEH-chee', means: 'On Saturday we leave at 8:10.' } },
      { phrase: { text: 'Arriviamo a Firenze alle dieci e cinque.', say: 'ahr-ree-VYAH-moh ah fee-REHN-tseh AHL-leh DYEH-chee eh CHEEN-kweh', means: 'We arrive in Florence at 10:05.' } },
      { phrase: { text: 'Il biglietto costa ventiquattro euro a persona.', say: 'eel bee-LYEHT-toh KOH-stah vehn-tee-KWAHT-troh EH-oo-roh ah pehr-SOH-nah', means: 'The ticket costs 24 euros per person.' } },
      { phrase: { text: 'L’albergo è vicino alla stazione.', say: 'lahl-BEHR-goh EH vee-CHEE-noh AHL-lah stah-TSYOH-neh', means: 'The hotel is near the station.' } },
      { say: 'A plan uses the we form: partiamo, arriviamo, torniamo, portiamo. It always ends in -iamo. Use it all day when you speak for the group.' },
      {
        check: {
          ask: 'Which sentence says “We arrive in Florence at ten”?',
          replies: ['Arrivo a Firenze alle dieci.', 'Arriviamo a Firenze alle dieci.', 'Arrivano a Firenze alle dieci.'],
          right: 1,
          why: 'Arriviamo is the we form. Arrivo is I arrive, and arrivano is they arrive.',
        },
      },
      { speak: { text: 'Siamo in quattro.', say: 'SYAH-moh een KWAHT-troh', means: 'There are four of us.' } },
      { speak: { text: 'Portiamo scarpe comode e un ombrello.', say: 'pohr-TYAH-moh SKAHR-peh KOH-moh-deh eh oon ohm-BREHL-loh', means: 'We bring comfortable shoes and an umbrella.' } },
      { speak: { text: 'Domenica torniamo a Bologna.', say: 'doh-MEH-nee-kah tohr-NYAH-moh ah boh-LOH-nyah', means: 'On Sunday we go back to Bologna.' } },
      { say: 'Italian trains and hotels often ask for each traveler’s name. Spell every name as it is on the ID, and tell the group to bring it.' },
      { say: 'Before you pay for anything, check three things: names spelled as on the passports or IDs, the dates, and the cancellation rule.' },
      {
        say: 'Cancellazione gratuita means free cancellation, often until a date. Keep a copy of every confirmation, and check strikes and the weather.',
        board: {
          title: 'Prima di prenotare',
          lines: [
            'Nomi come sul documento',
            'Date e orari giusti',
            'Cancellazione gratuita? Fino a quando?',
            'Tengo una copia della conferma',
            'Il giorno prima: scioperi e meteo',
          ],
        },
      },
      { say: 'Leave a margin: arrive at the station fifteen minutes early, and book the hotel for the night before an early train if you can.' },
      { say: 'Money among friends needs to be clear. Say in advance who pays what, split shared costs evenly unless you agreed otherwise, and settle up soon.' },
      {
        solve: {
          title: 'The group budget',
          prompt: 'Four train tickets cost 24 euros each. The hotel costs 220 euros in all for the weekend. What is the total cost in euros?',
          answer: 316,
          unit: 'euros',
          hints: [
            'Trains: 4 × 24 euros.',
            '4 × 24 = 96.',
            '96 + 220 = 316.',
          ],
          solution: 'Trains: 4 × 24 = 96. Hotel: 220. Total: 96 + 220 = 316 euros: trecentosedici euro.',
        },
      },
      {
        solve: {
          title: 'The cost per person',
          prompt: 'The four friends split the total of 316 euros equally. How many euros does each person pay?',
          answer: 79,
          unit: 'euros',
          hints: [
            'Divide the total by the number of people.',
            '316 ÷ 4 = ...',
            '316 ÷ 4 = 79.',
          ],
          solution: '316 ÷ 4 = 79 euros each: settantanove euro a persona. Food and the museum are extra, so say so in the message.',
          after: 'Settantanove euro a persona. Put it in the message.',
        },
      },
      {
        say: 'The message to the group is short and friendly. Day, time, place, cost, and what to bring. Put one idea in each sentence, so nobody skips one.',
        board: {
          title: 'Il messaggio',
          lines: [
            'Ciao a tutti! Sabato partiamo alle 8.10.',
            'Ci vediamo in stazione alle 7.45.',
            'Il costo è 79 euro a persona.',
            'Portiamo il documento e scarpe comode.',
            'Domenica fa caldo: cappello e acqua!',
          ],
        },
      },
      {
        check: {
          ask: 'Which message gives the group everything it needs to meet?',
          replies: ['Ci vediamo sabato in stazione alle 7.45.', 'Ci vediamo sabato.', 'Ci vediamo in stazione.'],
          right: 0,
          why: 'It gives the day, the place and the time. The others leave out one of the three and someone will be late.',
        },
      },
      { say: 'Now write the message yourself, as you would send it on your phone. Four sentences or more, with a time and a cost.' },
      {
        code: {
          title: 'The message to the group',
          kind: 'write',
          prompt: 'Write four to seven Italian sentences to your group: the day and the train time, the hotel, what to bring, and the cost.',
          starter: 'Ciao a tutti! Andiamo a Firenze.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Gives a time with alle', uses: 'alle ', flags: 'i' },
            { name: 'Mentions the train', uses: 'treno', flags: 'i' },
            { name: 'Mentions the hotel', uses: '(albergo|hotel)', flags: 'i' },
            { name: 'Says what to bring', uses: '(ombrello|giacca|cappello|occhiali|scarpe)', flags: 'i' },
          ],
          hints: [
            'Start with a greeting, then the day: Sabato partiamo da Bologna alle 8.10.',
            'Add the train and the hotel.',
            'End with what to bring and the cost per person.',
          ],
          solution: 'Ciao a tutti! Sabato partiamo da Bologna alle 8.10 con il treno regionale. Arriviamo a Firenze alle 10.05 e andiamo all’albergo. Domenica fa caldo, quindi portiamo il cappello e scarpe comode. Il costo è 79 euro a persona.',
          review: 'Look for the we form, a clear time, the hotel and the train, and a sentence about what to bring.',
          after: 'A short, clear message. Four people know exactly when to be at the station.',
        },
      },
      { translate: { ask: 'Write in Italian: We leave at eight.', accept: ['Partiamo alle otto.'], hint: 'partire, we form: partiamo.' } },
      { translate: { ask: 'Write in Italian: There are four of us.', accept: ['Siamo in quattro.', 'Siamo quattro persone.'], hint: 'essere, we form: siamo.' } },
      {
        listen: {
          text: 'Ci vediamo sabato alle sette e quarantacinque in stazione.',
          ask: 'When and where do they meet?',
          replies: ['Saturday at 7:45 at the station', 'Sunday at 7:15 at the hotel', 'Saturday at 4:45 at the museum'],
          right: 0,
          why: 'Sabato is Saturday, alle sette e quarantacinque is 7:45, and in stazione is at the station.',
        },
      },
      {
        note: {
          prompt: 'List the five things a group needs to know before a trip, in Italian or in English.',
          example: 'When, where to meet, what it costs, what to bring, what to do if something goes wrong.',
        },
      },
      { pause: 'Domande? Any questions about the table, the budget or the message? Ask me, hold V to talk or type it.' },
      { say: 'That is unit three. In the last unit you build one real project, step by step, and you keep it. Come ready to choose.' },
    ],
    recap: [
      'A trip plan is a table: one row per event with day, time, what, where and price. Use the we form: partiamo, arriviamo, torniamo.',
      'Before paying, check names, dates and the cancellation rule. Keep copies of every confirmation, and check strikes and the weather the day before.',
      'Budget: add the costs, then divide by the number of people: 316 ÷ 4 = 79 euros each. Say what is not included.',
      'The message gives the day, the place, the time, the cost and what to bring, one idea per sentence.',
    ],
    words: [
      { term: 'l’itinerario', means: 'the itinerary', say: 'lee-tee-neh-RAH-ryoh' },
      { term: 'il deposito bagagli', means: 'the luggage storage', say: 'eel deh-POH-zee-toh bah-GAH-lyee' },
      { term: 'la cancellazione', means: 'the cancellation', say: 'lah kahn-chehl-lah-TSYOH-neh' },
      { term: 'a persona', means: 'per person', say: 'ah pehr-SOH-nah' },
      { term: 'in tutto', means: 'in all, in total', say: 'een TOOT-toh' },
      { term: 'partiamo', means: 'we leave', say: 'pahr-TYAH-moh' },
      { term: 'arriviamo', means: 'we arrive', say: 'ahr-ree-VYAH-moh' },
      { term: 'ci vediamo', means: 'see you, we meet', say: 'chee veh-DYAH-moh' },
      { term: 'il costo', means: 'the cost', say: 'eel KOH-stoh' },
    ],
    homework: {
      deed: 'Plan a real weekend trip as a table, a budget and a message in Italian',
      how: '1. In a spreadsheet or on paper, make a table with columns: day, time, what, where, price. 2. Fill it with a two-day trip you could really take (a nearby city is fine), with real train or bus times and prices. 3. Add up the total and divide by the number of travelers. 4. Write the group message in Italian in five sentences and send it to a friend, or save it as a note.',
      link: 'https://www.trenitalia.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ital104-13',
    title: 'Your project: plan your Italian trip kit',
    minutes: 13,
    goals: [
      'Choose a real trip and decide the four pages of your Italian trip kit',
      'Write a goal you can check at the end, and set four dates for the work',
      'Say your plan in simple Italian',
    ],
    steps: [
      {
        say: 'Buongiorno! Final unit: one real project, yours to keep. You will make an Italian trip kit. Today you plan it.',
        board: {
          title: 'ITAL 104 · Lesson 13: Il progetto',
          lines: [
            'The project: a four-page Italian trip kit',
            'Page 1: plan and budget · Page 2: station, hotel',
            'Page 3: health card · Page 4: weather, packing',
            'Today: choose the trip, set the pages, set the goal',
          ],
        },
      },
      { say: 'A project works when it is small, real and finished. Four pages and a two-minute recording is small enough to finish in four sittings.' },
      {
        say: 'Step one: choose a real trip. One you might take, or have dreamed about. A real place gives you real times and real prices to check.',
        board: {
          title: 'Scegliere il viaggio',
          lines: [
            'Where: a real city, with a train or bus you can look up',
            'When: a real weekend, not “someday”',
            'Who: alone, with a friend, with family',
            'How long: two or three days is enough',
            'Not: a trip you could never take',
          ],
        },
      },
      { say: 'Keep it modest. A weekend in one city is a better project than a month across the country, because you can finish it and check it.' },
      { phrase: { text: 'Devo preparare un kit di viaggio.', say: 'DEH-voh preh-pah-RAH-reh oon KEET dee VYAHD-joh', means: 'I have to prepare a travel kit.' } },
      { phrase: { text: 'Voglio imparare venti frasi.', say: 'VOH-lyoh eem-pah-RAH-reh VEHN-tee FRAH-zee', means: 'I want to learn twenty phrases.' } },
      { phrase: { text: 'Il progetto ha quattro pagine.', say: 'eel proh-JEHT-toh AH KWAHT-troh PAH-jee-neh', means: 'The project has four pages.' } },
      { phrase: { text: 'Parto con un amico.', say: 'PAHR-toh kohn oon ah-MEE-koh', means: 'I leave with a friend.' } },
      {
        say: 'Step two: the pages. Each page is one part of the trip you practiced this class: the plan, the station and hotel, the health card, the weather.',
        board: {
          title: 'Il kit in quattro pagine',
          lines: [
            'Pagina 1: il piano (tabella, prezzi, totale)',
            'Pagina 2: stazione e albergo (10 frasi)',
            'Pagina 3: scheda salute (allergie, 112, 4 frasi)',
            'Pagina 4: tempo e valigia (previsioni, lista, 6 frasi)',
            'Più una registrazione di due minuti',
          ],
        },
      },
      { say: 'For each page list the three moments where you will need Italian most: buying a ticket, asking for the key, saying what hurts.' },
      { speak: { text: 'Vorrei andare a Firenze in primavera.', say: 'vohr-REH-ee ahn-DAH-reh ah fee-REHN-tseh een pree-mah-VEH-rah', means: 'I would like to go to Florence in spring.' } },
      { speak: { text: 'Il viaggio dura tre giorni.', say: 'eel VYAHD-joh DOO-rah treh JOHR-nee', means: 'The trip lasts three days.' } },
      { speak: { text: 'Dormo in un piccolo albergo.', say: 'DOHR-moh een oon PEEK-koh-loh ahl-BEHR-goh', means: 'I sleep in a small hotel.' } },
      {
        say: 'Step three: a goal you can check. Not “learn Italian,” but something you can look at on the last day and say yes or no.',
        board: {
          title: 'Un obiettivo che si può controllare',
          lines: [
            'Not: “Learn Italian.”',
            'Yes: 20 phrases I can say without looking',
            'Yes: a plan I can read aloud in two minutes',
            'Yes: a kit a friend can understand',
            'On the last day: did I do it? Yes or no.',
          ],
        },
      },
      {
        check: {
          ask: 'Which goal can you check at the end of the project?',
          replies: ['I want to speak better Italian.', 'I can say 20 trip phrases without looking.', 'I will study a lot.'],
          right: 1,
          why: 'Twenty phrases is a number: on the last day you either can or cannot. The others cannot be checked.',
        },
      },
      {
        check: {
          ask: 'Why choose a real trip, and not an invented one?',
          replies: ['Real times and prices let you check your work', 'A real trip needs fewer phrases', 'A real trip needs no budget'],
          right: 0,
          why: 'With real trains and real prices you can look the facts up and find your own mistakes. An invented trip can never be wrong, so it teaches little.',
        },
      },
      { say: 'Step four: dates. Four sittings: plan, build, check, finish. Put each in your calendar with a day and time. No dates, no project.' },
      { say: 'Say it to someone. A project you have told a friend about is far more likely to be finished than one you kept to yourself.' },
      { say: 'Each sitting should be short, thirty to forty-five minutes, and end with something saved. Stopping at a clear point makes it easy to start again.' },
      { say: 'One safety rule from the start: keep passport numbers, card numbers and your home address out of the kit. A kit you share must be safe to share.' },
      {
        solve: {
          title: 'A first budget',
          prompt: 'Your trip: two train tickets at 35 euros each, 2 hotel nights at 80 euros a night, and food at 30 euros a day for 3 days. What is the total?',
          answer: 320,
          unit: 'euros',
          hints: [
            'Trains: 2 × 35. Hotel: 2 × 80. Food: 3 × 30.',
            '70 + 160 + 90.',
            '70 + 160 + 90 = 320.',
          ],
          solution: 'Trains: 2 × 35 = 70. Hotel: 2 × 80 = 160. Food: 3 × 30 = 90. Total: 70 + 160 + 90 = 320 euros: trecentoventi euro.',
        },
      },
      {
        solve: {
          title: 'How long will the project take?',
          prompt: 'You plan four sittings of 35 minutes each. How many minutes of work is that in all?',
          answer: 140,
          unit: 'minutes',
          hints: [
            'Multiply the sittings by the minutes of each.',
            '4 × 35 = ...',
            '4 × 35 = 140.',
          ],
          solution: '4 × 35 = 140 minutes, which is two hours and twenty minutes in all. Small enough to finish, so put the dates in your calendar.',
          after: 'Centoquaranta minuti. Two and a bit hours: a real, finishable project.',
        },
      },
      {
        lab: {
          title: 'The planning table',
          at: 0,
          intro: 'Come to the demonstration table. Your trip kit starts here, with a blank sheet and a pencil. Let’s set it up properly.',
          steps: [
            { do: 'Choose the trip', see: 'You write at the top: “Firenze, un fine settimana, con un amico.” (Florence, a weekend, with a friend.) A real place with real train times: a good start.' },
            {
              do: 'Write your goal',
              ask: 'Which line do you write under “Obiettivo”?',
              replies: ['Venti frasi che posso dire senza guardare.', 'Imparare tutto l’italiano.', 'Sentirmi più sicuro.'],
              right: 0,
              why: 'Twenty phrases is something you can check on the last day. “All of Italian” and “feeling more sure” cannot be measured.',
            },
            { do: 'List the four pages', see: 'You write: piano, stazione e albergo, scheda salute, tempo e valigia. Four pages, each a part of the trip you already practiced.' },
            {
              do: 'Set the dates',
              ask: 'You have four sittings to plan. What is the best way to set them?',
              replies: ['Put four dates with times in the calendar', 'Do them “when I have time”', 'Do all four in one night'],
              right: 0,
              why: 'A date and a time make a sitting real. “When I have time” rarely arrives, and one night leaves nothing for checking.',
            },
            { do: 'Pin it up', see: 'You pin the sheet where you will see it every day. At the top, in Italian: “Il mio kit di viaggio.” You smile: it is already a project.' },
          ],
          record: 'Write your trip, your four pages, your goal and your four dates in a single page, in English or Italian.',
          after: 'A trip, four pages, a goal and four dates. That is a plan, and a plan is the hard part.',
        },
      },
      {
        code: {
          title: 'Say your project in Italian',
          kind: 'write',
          prompt: 'Write four to six Italian sentences about your project: where you want to go, when, who with, and how long.',
          starter: 'Vado a Roma.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Says what you want (vorrei or voglio)', uses: '(vorrei|voglio)', flags: 'i' },
            { name: 'Says who with (con)', uses: ' con ', flags: 'i' },
            { name: 'Says how long (giorni, notti or weekend)', uses: '(giorni|notti|fine settimana|weekend)', flags: 'i' },
          ],
          hints: [
            'Start: Vorrei andare a… in…',
            'Add who with: Parto con…',
            'Finish with the length: Il viaggio dura… giorni.',
          ],
          solution: 'Vorrei andare a Firenze in primavera. Parto con un amico. Il viaggio dura tre giorni. Dormiamo in un piccolo albergo. Preparo un kit di viaggio di quattro pagine.',
          review: 'Look for a want (vorrei, voglio), a companion with con, a length of time, and correct verb endings.',
          after: 'Four sentences, and the whole project is in them. Read them aloud once.',
        },
      },
      { translate: { ask: 'Write in Italian: I would like to go to Florence in spring.', accept: ['Vorrei andare a Firenze in primavera.'], hint: 'vorrei + andare + a Firenze.' } },
      { translate: { ask: 'Write in Italian: I have to prepare a travel kit.', accept: ['Devo preparare un kit di viaggio.'], hint: 'devo + preparare + un kit di viaggio.' } },
      {
        listen: {
          text: 'Il mio progetto è un kit di viaggio di quattro pagine.',
          ask: 'What is her project?',
          replies: ['A four-page travel kit', 'A four-day trip', 'A four-person group'],
          right: 0,
          why: 'Un kit di viaggio is a travel kit, and quattro pagine is four pages. The project is the kit, not the trip itself.',
        },
      },
      {
        explain: {
          ask: 'Explain why a project goal has to be something you can check at the end, and give one example.',
          look: ['check', 'number', 'yes'],
          model: 'A goal you can check has a yes or no answer on the last day, so you know whether you did it. “20 phrases I can say without looking” is one; “learn Italian” is not.',
        },
      },
      { pause: 'Domande? Any questions about the project, the pages or the goal? Ask me, hold V to talk or type it.' },
      { say: 'Next time you build it. Before then, find real train times and a hotel for your trip.' },
    ],
    recap: [
      'A good project is small, real and finished: four pages and a two-minute recording, built in four sittings.',
      'Choose a real trip, so the times and prices can be checked. The four pages: plan, station and hotel, health card, weather and packing.',
      'Write a goal with a yes or no answer: twenty phrases I can say without looking. Put the four sittings in the calendar.',
      'Keep passport numbers, card numbers and your home address out of any kit you may share.',
    ],
    words: [
      { term: 'il progetto', means: 'the project', say: 'eel proh-JEHT-toh' },
      { term: 'la pagina', means: 'the page', say: 'lah PAH-jee-nah' },
      { term: 'l’obiettivo', means: 'the goal', say: 'loh-byeht-TEE-voh' },
      { term: 'preparare', means: 'to prepare', say: 'preh-pah-RAH-reh' },
      { term: 'imparare', means: 'to learn', say: 'eem-pah-RAH-reh' },
      { term: 'il kit di viaggio', means: 'the travel kit', say: 'eel KEET dee VYAHD-joh' },
      { term: 'la primavera', means: 'spring', say: 'lah pree-mah-VEH-rah' },
      { term: 'il fine settimana', means: 'the weekend', say: 'eel FEE-neh seht-tee-MAH-nah' },
      { term: 'controllare', means: 'to check', say: 'kohn-trohl-LAH-reh' },
    ],
    homework: {
      deed: 'Write a one-page plan for your Italian trip kit and set four dates',
      how: '1. Choose a real trip (a weekend in a real Italian city is fine). 2. On one page write: the trip and dates, who goes, and a first budget with at least two real prices (train and hotel). 3. List the four pages of the kit and write your checkable goal. 4. Put four sittings in your calendar. 5. Write four Italian sentences saying your plan, as in the exercise.',
      link: 'https://www.trenitalia.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ital104-14',
    title: 'Your project: build the kit, page by page',
    minutes: 14,
    goals: [
      'Build the four pages of your kit with real facts and short phrases',
      'Mark what you do not know yet instead of guessing',
      'Write a health card in Italian that is safe to share',
    ],
    steps: [
      {
        say: 'Buongiorno! Today you build the kit, page by page, with real data. Have your plan from last time next to you.',
        board: {
          title: 'ITAL 104 · Lesson 14: Costruire il kit',
          lines: [
            'Page 1: the plan, with real times and prices',
            'Page 2: five phrases each: station, hotel',
            'Page 3: the health card',
            'Page 4: weather and packing',
          ],
        },
      },
      { say: 'Build in this order: facts first, then phrases. Every phrase you write should answer a real moment on your trip.' },
      {
        say: 'Page one is the plan. Each line is a fact you have looked up. When you cannot find a fact, write da controllare, to be checked, and do not guess.',
        board: {
          title: 'Pagina 1: il piano',
          lines: [
            'Sab 8.10 Bologna → Firenze 10.05 (treno)',
            'Real times from a train site, 24-hour clock',
            'Real price: a persona, in tutto, a testa',
            'Albergo: nome, notti, prezzo, orario del check-in',
            'Unknown? Write: da controllare.',
          ],
        },
      },
      { phrase: { text: 'Dove devo convalidare il biglietto?', say: 'DOH-veh DEH-voh kohn-vah-lee-DAH-reh eel bee-LYEHT-toh', means: 'Where do I have to validate the ticket?' } },
      { phrase: { text: 'A che ora è il check-out?', say: 'ah keh OH-rah EH eel chehk-OWT', means: 'What time is check-out?' } },
      { phrase: { text: 'Ha qualcosa per il mal di testa?', say: 'AH kwahl-KOH-zah pehr eel mahl dee TEH-stah', means: 'Do you have something for a headache?' } },
      { phrase: { text: 'Che tempo fa domani?', say: 'keh TEHM-poh FAH doh-MAH-nee', means: 'What is the weather tomorrow?' } },
      { say: 'Page two is phrases by situation, not by alphabet. Station and hotel: five lines each, with how each one sounds written under it.' },
      { say: 'Write the sound in your own spelling if mine does not suit you. Anything that helps you say it right at the ticket window is correct.' },
      {
        say: 'Choose phrases you will really say, and keep each one short enough for one breath. Here is the first half of page two.',
        board: {
          title: 'Pagina 2: stazione e albergo',
          lines: [
            'Un biglietto per ___, andata e ritorno.',
            'Da quale binario parte il treno per ___?',
            'Devo convalidare il biglietto. Dove?',
            'Ho una prenotazione a nome ___.',
            'La colazione è inclusa? A che ora?',
          ],
        },
      },
      { speak: { text: 'Non parlo bene italiano.', say: 'nohn PAHR-loh BEH-neh ee-tah-LYAH-noh', means: 'I don’t speak Italian well.' } },
      { speak: { text: 'Può parlare più lentamente?', say: 'PWOH pahr-LAH-reh PYOO lehn-tah-MEHN-teh', means: 'Could you speak more slowly?' } },
      { speak: { text: 'Sono allergico alla penicillina.', say: 'SOH-noh ahl-LEHR-jee-koh AHL-lah peh-nee-cheel-LEE-nah', means: 'I’m allergic to penicillin.' } },
      {
        check: {
          ask: 'You cannot find the hotel’s check-out time. What do you write in the kit?',
          replies: ['Da controllare', 'A guess that sounds right', 'Nothing: leave the line out'],
          right: 0,
          why: 'Da controllare keeps the kit honest and tells you what to check. A wrong guess could cost you a night, and an empty line is forgotten.',
        },
      },
      {
        say: 'Page three is the health card. It is for your own use, or a friend who agrees. Put your allergies in Italian, the emergency number, and four phrases.',
        board: {
          title: 'Pagina 3: la scheda salute',
          lines: [
            'Nome: ___ · Sono allergico/a a: ___',
            'Il numero di emergenza è il 112.',
            'Ho bisogno di un medico.',
            'Mi fa male… · Ho mal di… · da…',
            'Keep any policy number off a shared copy.',
          ],
        },
      },
      {
        check: {
          ask: 'Which line may stay on a copy of the card you share with friends?',
          replies: ['Your passport number', 'Il numero di emergenza è il 112.', 'Your card number'],
          right: 1,
          why: 'The emergency number is public and helpful. Passport and card numbers must never be in a copy that you share.',
        },
      },
      { say: 'You can use a translator to look a word up, but never to write the whole page. The kit must be what you can say, not what a machine says.' },
      { say: 'Page four: the real forecast for your dates in Celsius, a six-item list and six phrases. Pages two to four hold twenty.' },
      {
        solve: {
          title: 'The cost per person',
          prompt: 'Your trip costs 320 euros in all for 2 travelers who split it equally. How many euros does each person pay?',
          answer: 160,
          unit: 'euros',
          hints: [
            'Divide the total by the number of travelers.',
            '320 ÷ 2 = ...',
            '320 ÷ 2 = 160.',
          ],
          solution: '320 ÷ 2 = 160 euros each: centosessanta euro a persona. Write it on page one next to the total.',
        },
      },
      {
        solve: {
          title: 'The forecast for a friend at home',
          prompt: 'The forecast for your trip says “venti gradi.” What is that in degrees Fahrenheit? Use °F = °C × 9/5 + 32.',
          answer: 68,
          unit: '°F',
          hints: [
            '20 × 9/5 = 36.',
            'Now add 32.',
            '36 + 32 = 68.',
          ],
          solution: '20 × 9/5 = 36, and 36 + 32 = 68 °F. Venti gradi is a mild day: a light jacket.',
          after: 'Sessantotto gradi Fahrenheit. A light jacket and comfortable shoes.',
        },
      },
      { say: 'Number your phrases. At the end you will count them, and the count is part of your goal: twenty you can say without looking.' },
      { say: 'Short is better. A phrase you can say in one breath is a phrase you will use. If a sentence is long, cut it in two.' },
      {
        check: {
          ask: 'Which phrase belongs in a good trip kit?',
          replies: ['Short, for a real moment, with how it sounds', 'Long and formal, so it sounds clever', 'Copied from a song'],
          right: 0,
          why: 'A kit is for the moment you need it: short, useful and easy to say. Style does not help at a ticket window.',
        },
      },
      {
        lab: {
          title: 'Assembling the kit',
          at: 0,
          intro: 'Come to the demonstration table. The four pages are laid out. Put the kit together, and keep it honest.',
          steps: [
            { do: 'Fill in page one', see: 'You write the real train times and price from the train site, and the hotel’s price per night. For the check-in time you write “da controllare.”' },
            {
              do: 'Pick a phrase for the station',
              ask: 'You will certainly need to ask which platform. Which phrase goes on page two?',
              replies: ['Da quale binario parte il treno?', 'Dov’è il bagno più vicino?', 'Quanto costa un caffè?'],
              right: 0,
              why: 'The platform question comes up at every station. The other phrases are useful but not the first thing on a train day.',
            },
            { do: 'Write the health card', see: 'You write: “Sono allergica alla penicillina. Il numero di emergenza è il 112.” You leave your policy number out of this copy, on purpose.' },
            {
              do: 'Choose what to pack',
              ask: 'The forecast says 12 gradi and pioggia. What goes on the list?',
              replies: ['Una giacca e un ombrello', 'Gli occhiali da sole e i sandali', 'Un costume da bagno'],
              right: 0,
              why: 'Twelve degrees and rain mean a jacket and an umbrella. Sunglasses and sandals are for a hot, sunny day.',
            },
            { do: 'Save it', see: 'You save the kit as one document, with the date at the top, and a second copy somewhere else. Four pages: a first draft, and a real one.' },
          ],
          record: 'Write the five lines of page two in your own words, and say each one aloud.',
          after: 'A first draft of all four pages. Nothing is perfect yet, and that is what the next lesson is for.',
        },
      },
      {
        code: {
          title: 'Write your health card',
          kind: 'write',
          prompt: 'Write your health card in Italian: your name, an allergy (or “nessuna allergia”), the emergency number and one phrase about what hurts.',
          starter: 'Scheda salute',
          tests: [
            { name: 'About 12 to 60 words', words: [12, 60] },
            { name: 'Gives your name (mi chiamo)', uses: 'mi chiamo', flags: 'i' },
            { name: 'Says an allergy or none', uses: '(allergic|nessuna allergia)', flags: 'i' },
            { name: 'Gives the emergency number 112', uses: '112' },
            { name: 'Says what hurts (mi fa male or ho mal di)', uses: '(mi fa male|mi fanno male|ho mal di)', flags: 'i' },
          ],
          hints: [
            'Start: Scheda salute. Mi chiamo…',
            'Add: Sono allergico/a a… or Nessuna allergia.',
            'End with: Il numero di emergenza è il 112. Mi fa male… / Ho mal di…',
          ],
          solution: 'Scheda salute. Mi chiamo Anna Rossi. Sono allergica alla penicillina. Il numero di emergenza è il 112. Se ho mal di testa, ho bisogno di un medico.',
          review: 'Look for the name, an allergy with the right ending, the number 112, and a correct symptom phrase.',
          after: 'A card that tells a stranger what matters in ten seconds.',
        },
      },
      { translate: { ask: 'Write in Italian: Where do I have to validate the ticket?', accept: ['Dove devo convalidare il biglietto?'], hint: 'dove + devo + convalidare + il biglietto.' } },
      { translate: { ask: 'Write in Italian: I’m allergic to penicillin. (a woman speaking)', accept: ['Sono allergica alla penicillina.'], hint: 'allergica, with the feminine ending.' } },
      {
        listen: {
          text: 'Il check-out è alle undici.',
          ask: 'What time is check-out?',
          replies: ['At eleven', 'At seven', 'At one'],
          right: 0,
          why: 'Alle undici is at eleven. Undici is 11, not to be confused with the hour of check-in.',
        },
      },
      {
        note: {
          prompt: 'Write the names of the four pages in Italian, with one line saying what goes on each.',
          example: 'Pagina 1: il piano. Times, prices, total, cost each.',
        },
      },
      { pause: 'Domande? Any questions about building the pages or the card? Ask me, hold V to talk or type it.' },
      { say: 'Next time you check and improve it, with a real person. Before then, finish your first draft of all four pages.' },
    ],
    recap: [
      'Build facts first, then phrases. Write da controllare where you do not know a fact, and never guess.',
      'Page two: five short phrases each for the station and the hotel, with how each sounds. Short phrases are used; long ones are not.',
      'Page three: a health card with your allergies in Italian, the emergency number 112 and four phrases. Keep private numbers off shared copies.',
      'Page four: the real forecast in Celsius, a six-item list, six weather phrases (twenty in all). Save the kit with the date, in two places.',
    ],
    words: [
      { term: 'da controllare', means: 'to be checked', say: 'dah kohn-trohl-LAH-reh' },
      { term: 'la scheda', means: 'the card, the sheet', say: 'lah SKEH-dah' },
      { term: 'la salute', means: 'health', say: 'lah sah-LOO-teh' },
      { term: 'l’allergia', means: 'the allergy', say: 'lahl-lehr-JEE-ah' },
      { term: 'il numero', means: 'the number', say: 'eel NOO-meh-roh' },
      { term: 'la frase', means: 'the phrase', say: 'lah FRAH-zeh' },
      { term: 'breve', means: 'short, brief', say: 'BREH-veh' },
      { term: 'utile', means: 'useful', say: 'OO-tee-leh' },
      { term: 'lentamente', means: 'slowly', say: 'lehn-tah-MEHN-teh' },
    ],
    homework: {
      deed: 'Build a first draft of all four pages of your Italian trip kit',
      how: '1. In a document or on paper, make four pages titled Il piano, Stazione e albergo, Scheda salute, Tempo e valigia. 2. Page 1: real train times and prices, the hotel, the total and the cost each; write da controllare for what you cannot find. 3. Page 2: ten short phrases with how they sound. 4. Page 3: your health card, without any policy or passport number. 5. Page 4: the forecast in Celsius, a six-item list and six short weather and packing phrases (with pages 2 and 3, that makes twenty). Save it with the date and a second copy.',
      link: 'https://www.ilmeteo.it',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ital104-15',
    title: 'Your project: check, test and improve it',
    minutes: 14,
    goals: [
      'Check your kit in three passes: facts, Italian and sound',
      'Keep an error log and fix the cause, not just the slip',
      'Test the kit with a real person and use what you learn',
    ],
    steps: [
      {
        say: 'Buongiorno! A kit is only good if it works. Today you test it, find the slips and fix them.',
        board: {
          title: 'ITAL 104 · Lesson 15: Controllare e migliorare',
          lines: [
            'Check the facts: times, prices, names',
            'Check the Italian: endings, accents, spelling',
            'Test it on a real person',
            'Keep an error log and fix the cause',
          ],
        },
      },
      { say: 'You are not looking for perfection. You are looking for what would actually stop you at a ticket window, in a hotel or at a pharmacy.' },
      { say: 'Check in layers. One pass for everything finds little. Three passes, each with one job, find nearly everything.' },
      {
        say: 'Pass one is facts, pass two is Italian, pass three is sound. After each pass, fix what you found before you start the next.',
        board: {
          title: 'Il controllo in tre passate',
          lines: [
            '1. Facts: times, prices, names, dates',
            '2. Italian: endings, accents, articles',
            '3. Sound: read each line aloud',
            'Fix and mark each correction',
            'Then test with a real person',
          ],
        },
      },
      { say: 'For the facts, open the train and hotel pages again. Do the times and prices still match? Write the date you checked at the top of the page.' },
      { say: 'For the Italian, look for four slips: a wrong adjective ending, a missing accent on è, a missing double letter, and ho where it should be ha.' },
      {
        say: 'Here are five slips seen in real beginners’ work. Read each pair: the slip first, then the fix.',
        board: {
          title: 'Gli errori più comuni',
          lines: [
            'Le camere sono grande  →  grandi',
            'Il mio amico ho mal di testa  →  ha',
            'Marco e alto  →  Marco è alto',
            'pizeria  →  pizzeria (double z)',
            'A Roma fa più caldo di a Milano  →  che a Milano',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence has a slip?',
          replies: ['Le valigie sono pesanti.', 'Il mio amico ho la febbre.', 'Siamo stanchi.'],
          right: 1,
          why: 'It is about a friend, so it needs ha: il mio amico ha la febbre. Ho is for yourself.',
        },
      },
      { say: 'Now test with a real person: a friend, a classmate, a tutor or a language partner. Ask them to read one page, and tell you what they understand.' },
      { say: 'If nobody is near, read the page aloud to a mirror or record yourself and listen. Hearing your own words finds slips your eyes skip.' },
      { say: 'Do not explain. Just listen, and write down every place where they hesitate. Those are the places where your kit is unclear.' },
      { phrase: { text: 'Può correggere il mio italiano, per favore?', say: 'PWOH kohr-REHD-jeh-reh eel MEE-oh ee-tah-LYAH-noh pehr fah-VOH-reh', means: 'Could you correct my Italian, please?' } },
      { phrase: { text: 'Come si dice “platform” in italiano?', say: 'KOH-meh see DEE-cheh PLAT-form een ee-tah-LYAH-noh', means: 'How do you say “platform” in Italian?' } },
      { phrase: { text: 'Che cosa significa “binario”?', say: 'keh KOH-zah seen-NYEE-fee-kah bee-NAH-ryoh', means: 'What does “binario” mean?' } },
      { phrase: { text: 'Scusi, non capisco.', say: 'SKOO-zee, nohn kah-PEE-skoh', means: 'Sorry, I don’t understand.' } },
      { speak: { text: 'Può ripetere, per favore?', say: 'PWOH ree-PEH-teh-reh pehr fah-VOH-reh', means: 'Could you repeat, please?' } },
      { speak: { text: 'Grazie, è molto utile.', say: 'GRAH-tsyeh, EH MOHL-toh OO-tee-leh', means: 'Thank you, it is very useful.' } },
      { speak: { text: 'Questa frase è corretta?', say: 'KWEH-stah FRAH-zeh EH kohr-REHT-tah', means: 'Is this sentence correct?' } },
      {
        say: 'Keep an error log with three columns: what I wrote, what it should be, and the rule. After a week the pattern shows, and you fix the cause.',
        board: {
          title: 'Il registro degli errori',
          lines: [
            'Scritto: le camere sono grande',
            'Corretto: le camere sono grandi',
            'Regola: plural noun, plural adjective',
            'Next week: check every adjective again',
          ],
        },
      },
      {
        check: {
          ask: 'Your error log shows “grande” wrong three times. What is the best response?',
          replies: ['Review the rule for -e adjectives and re-check every adjective', 'Ignore it: three is not many', 'Delete the entries'],
          right: 0,
          why: 'Three of the same slip means one rule is not yet solid. Review it and check all your adjectives, not only the three you found.',
        },
      },
      {
        solve: {
          title: 'The error rate',
          prompt: 'In a 60-word page you find 3 slips. What percentage of the words are slips?',
          answer: 5,
          unit: '%',
          hints: [
            'Divide the slips by the words.',
            '3 ÷ 60 = 0.05.',
            '0.05 × 100 = 5.',
          ],
          solution: '3 ÷ 60 = 0.05, which is 5%. Check the same page again after your fixes: the rate should go down.',
        },
      },
      {
        solve: {
          title: 'A second page',
          prompt: 'A second page has 80 words and 2 slips. What percentage of the words are slips?',
          answer: 2.5,
          unit: '%',
          tolerance: 0.1,
          hints: [
            'Divide the slips by the words.',
            '2 ÷ 80 = 0.025.',
            '0.025 × 100 = 2.5.',
          ],
          solution: '2 ÷ 80 = 0.025, which is 2.5%. It is better than the first page, so the log and the passes are working.',
          after: 'Due virgola cinque per cento. Better each time.',
        },
      },
      {
        lab: {
          title: 'The reader at the market stall',
          at: 2,
          intro: 'Come to the market stall. Signora Ornella has agreed to read one page of your kit, and say what she understands.',
          steps: [
            { do: 'Hand her the page', see: 'You say: “Può leggere questa pagina, per favore?” Ornella puts on her glasses and reads aloud, slowly, tapping each line with a finger.' },
            {
              do: 'Spot her pause',
              ask: 'Ornella frowns at “le camere sono grande.” What is the slip?',
              replies: ['Grande should be grandi', 'Camere should be camera', 'Sono should be è'],
              right: 0,
              why: 'Camere is plural, so the adjective must be plural: grandi. Grande is correct only with a singular noun.',
            },
            { do: 'Ask for a correction', see: 'You say: “Può correggere il mio italiano?” She takes your pencil and writes grandi in the margin: “Ecco, tutto il resto è chiaro.” (There, the rest is clear.)' },
            {
              do: 'Ask about a word',
              ask: 'You do not know how to say “platform.” What do you ask?',
              replies: ['Come si dice “platform” in italiano?', 'Dove è la piattaforma?', 'Quanto costa “platform”?'],
              right: 0,
              why: 'Come si dice… in italiano? is the standard way to ask for a word. The others ask something different.',
            },
            { do: 'Log it', see: 'You write in your error log: “le camere sono grande → grandi: plural noun, plural adjective.” Ornella nods: “Ora lo sai.” (Now you know.)' },
          ],
          record: 'Write one slip you found, the fix and the rule behind it, as one line of your error log.',
          after: 'A reader, a correction and a new line in your log. That is how a draft becomes a kit.',
        },
      },
      {
        code: {
          title: 'Correct the paragraph',
          kind: 'write',
          prompt: 'Rewrite this paragraph with every slip corrected. Keep the three sentences.',
          starter: 'Le camere sono grande. Il mio amico ho mal di testa. Marco e stanco.',
          tests: [
            { name: 'Three sentences', sentences: [3, 3] },
            { name: 'Plural adjective: sono grandi', uses: 'sono grandi', flags: 'i' },
            { name: 'He or she form: amico ha', uses: 'amico ha', flags: 'i' },
            { name: 'The accent on è: Marco è', uses: 'Marco è', flags: 'i' },
            { name: 'No “sono grande” left', lacks: 'sono grande( |\\.|$)', flags: 'i' },
          ],
          hints: [
            'Camere is plural, so the adjective needs the plural ending.',
            'A friend: ha, not ho.',
            'E without an accent means “and”; the verb is è.',
          ],
          solution: 'Le camere sono grandi. Il mio amico ha mal di testa. Marco è stanco.',
          review: 'Look for the three fixes: the plural adjective, ha for the friend, and the accent on è.',
          after: 'Three slips, three rules. Add them to your log and check your whole kit for the same ones.',
        },
      },
      { translate: { ask: 'Write in Italian: Could you correct my Italian, please?', accept: ['Può correggere il mio italiano, per favore?'], hint: 'può + correggere + il mio italiano.' } },
      { translate: { ask: 'Write in Italian: I don’t understand.', accept: ['Non capisco.', 'Scusi, non capisco.'], hint: 'non + capisco.' } },
      {
        listen: {
          text: 'In italiano si dice binario.',
          ask: 'What does she tell you?',
          replies: ['The Italian word for platform is binario', 'The platform is closed', 'The train leaves at binario'],
          right: 0,
          why: 'Si dice is “one says,” so she gives you the word: in Italian, a platform is binario.',
        },
      },
      {
        explain: {
          ask: 'Explain the three passes of checking your kit and why you also test it on a real person.',
          look: ['facts', 'Italian', 'sound'],
          model: 'Pass one checks the facts (times, prices), pass two the Italian (endings, accents), pass three the sound by reading aloud. A real person shows what is unclear, which you cannot see yourself.',
        },
      },
      { pause: 'Domande? Any questions about checking, the error log or testing? Ask me, hold V to talk or type it.' },
      { say: 'Next time you finish and show your kit, and you learn how to name the work honestly. Before then, test one page on a real person.' },
    ],
    recap: [
      'Check in three passes: facts (times, prices, names), Italian (endings, accents, spelling), sound (read aloud). Fix after each pass.',
      'Keep an error log: what you wrote, what it should be, the rule. The same slip three times means a rule needs review.',
      'Test with a real person: have them read a page and note where they hesitate. Do not explain; ask Può correggere il mio italiano?',
      'The error rate is slips ÷ words: 3 in 60 words is 5%. Check it again after your fixes: it should fall.',
    ],
    words: [
      { term: 'controllare', means: 'to check', say: 'kohn-trohl-LAH-reh' },
      { term: 'correggere', means: 'to correct', say: 'kohr-REHD-jeh-reh' },
      { term: 'l’errore', means: 'the mistake', say: 'lehr-ROH-reh' },
      { term: 'la regola', means: 'the rule', say: 'lah REH-goh-lah' },
      { term: 'corretto', means: 'correct, corrected', say: 'kohr-REHT-toh' },
      { term: 'significare', means: 'to mean', say: 'seen-nyee-fee-KAH-reh' },
      { term: 'come si dice…?', means: 'how do you say…?', say: 'KOH-meh see DEE-cheh' },
      { term: 'capire', means: 'to understand', say: 'kah-PEE-reh' },
      { term: 'ripetere', means: 'to repeat', say: 'ree-PEH-teh-reh' },
    ],
    homework: {
      deed: 'Check your kit in three passes, keep an error log and test one page',
      how: '1. Pass one: recheck every time and price against the real pages, and write the date. 2. Pass two: read the Italian line by line for the four slips (adjective ending, accent on è, double letter, ho or ha). 3. Pass three: read every line aloud. 4. Write an error log with at least five lines: what you wrote, the fix, the rule. 5. Show one page to a friend, classmate, tutor or language partner and note where they hesitate. If you meet someone online, follow the site’s safety rules and share no private details. 6. Fix what you found.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ital104-16',
    title: 'Your project: finish it, show it, name it',
    minutes: 14,
    goals: [
      'Finish the kit, make a two-minute recording and share it safely',
      'Describe the project on a résumé, in a portfolio and in a thirty-second interview answer',
      'Choose what to learn next, and keep a daily habit',
    ],
    steps: [
      {
        say: 'Buongiorno! Last lesson. Today you finish the kit, show it, and learn to name the work honestly, for an employer, a school or a friend.',
        board: {
          title: 'ITAL 104 · Lesson 16: Finire e mostrare',
          lines: [
            'Finish: a clean copy, saved, shared safely',
            'Show it: a two-minute recording',
            'Name it: résumé, portfolio, interview',
            'What next: ITAL 201 and real exams',
          ],
        },
      },
      { say: 'Finishing is a skill. Fix what matters, leave the rest, and stop. A finished kit beats a perfect one that never leaves your desk.' },
      {
        say: 'Here is a short list to finish with. When every line is true, the kit is done.',
        board: {
          title: 'La lista per finire',
          lines: [
            'Facts checked and dated',
            'Italian read aloud and corrected',
            'Private numbers removed',
            'Saved as a PDF and a second copy',
            'Shown to one real person',
          ],
        },
      },
      { say: 'Before you share anything, look once more for private numbers: passport, card, policy, address. If you find one, take it out of that copy.' },
      { phrase: { text: 'Presento il mio progetto.', say: 'preh-ZEHN-toh eel MEE-oh proh-JEHT-toh', means: 'I present my project.' } },
      { phrase: { text: 'Il kit ha quattro pagine.', say: 'eel KEET ah KWAHT-troh PAH-jee-neh', means: 'The kit has four pages.' } },
      { phrase: { text: 'Ho venti frasi utili.', say: 'OH VEHN-tee FRAH-zee OO-tee-lee', means: 'I have twenty useful phrases.' } },
      { phrase: { text: 'Parlo un po’ di italiano.', say: 'PAHR-loh oon POH dee ee-tah-LYAH-noh', means: 'I speak a little Italian.' } },
      { say: 'Now the recording. Read the phrases of page two slowly, then your plan from page one. Two minutes, on your phone. Listen back once, and keep it.' },
      { speak: { text: 'Preparo un kit di viaggio per Firenze.', say: 'preh-PAH-roh oon KEET dee VYAHD-joh pehr fee-REHN-tseh', means: 'I am preparing a travel kit for Florence.' } },
      { speak: { text: 'Sono principiante.', say: 'SOH-noh preen-chee-PYAHN-teh', means: 'I am a beginner.' } },
      { speak: { text: 'Grazie e a presto!', say: 'GRAH-tsyeh eh ah PREH-stoh', means: 'Thank you, and see you soon!' } },
      {
        say: 'Now name it honestly. A common scale for language level is the CEFR, from A1 to C2. After these four classes you are a beginner: roughly A1.',
        board: {
          title: 'Sul curriculum',
          lines: [
            'Italian: beginner (A1), self-assessed',
            'Project: Italian trip kit, plan, phrases, budget',
            'What I did: planned, wrote, tested, improved',
            'Evidence: PDF and a two-minute recording',
            'Never claim a level you have not been tested on',
          ],
        },
      },
      {
        check: {
          ask: 'Which line is the most honest for a beginner’s résumé?',
          replies: ['Fluent in Italian', 'Italian: beginner (A1), self-assessed', 'Native-level Italian'],
          right: 1,
          why: 'It says the level and how you know it. Overstating a language level is easy to catch and costs you trust.',
        },
      },
      { say: 'A portfolio entry has four lines: what I made, why, what I did, and what I learned. Six sentences and a file or link are enough.' },
      {
        say: 'In an interview, tell the project as a story in thirty seconds: the problem, what you did, the result. Show one page, and do not read all four.',
        board: {
          title: 'Trenta secondi',
          lines: [
            'Problem: I wanted to be ready for Italy',
            'What I did: a four-page kit with real times',
            'Result: twenty phrases I can say',
            'Learned: I check facts and endings twice',
            'Next: the past tense, ITAL 201',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about your project. What is the best way to start?',
          replies: ['It was just homework.', 'I made a four-page Italian trip kit and tested it with a real speaker.', 'I do not remember much.'],
          right: 1,
          why: 'Start with what you made and how you proved it works. Specific and short beats modest and vague.',
        },
      },
      { say: 'What next? ITAL 201 teaches the past tense, so you can tell what happened. Meanwhile, listen every day: radio, a podcast, a film with subtitles.' },
      { say: 'Real exams, such as CILS, CELI and PLIDA, certify Italian from level A1 up. A certificate is stronger than a self-assessed line.' },
      { say: 'Fifteen minutes a day beats two hours on Sunday. Put one phrase from your kit in your phone as a daily reminder, and say it aloud.' },
      {
        solve: {
          title: 'A daily habit',
          prompt: 'You study Italian for 15 minutes a day for 28 days. How many hours of study is that?',
          answer: 7,
          unit: 'hours',
          hints: [
            'Multiply 15 minutes by 28 days.',
            '15 × 28 = 420 minutes.',
            '420 ÷ 60 = 7.',
          ],
          solution: '15 × 28 = 420 minutes. 420 ÷ 60 = 7 hours: seven hours in a month, spread out so that it sticks.',
        },
      },
      {
        solve: {
          title: 'The road to ITAL 201',
          prompt: 'ITAL 201 has 16 lessons. If you do 2 lessons a week, how many weeks does it take?',
          answer: 8,
          unit: 'weeks',
          hints: [
            'Divide the lessons by the lessons a week.',
            '16 ÷ 2 = ...',
            '16 ÷ 2 = 8.',
          ],
          solution: '16 ÷ 2 = 8 weeks, about two months: otto settimane. A small steady pace gets you there.',
          after: 'Otto settimane. Put the first lesson in your calendar today.',
        },
      },
      {
        lab: {
          title: 'The thirty-second interview',
          at: 1,
          intro: 'Come to the espresso bar. Beppe is playing the interviewer, with a coffee and a pen. You have thirty seconds to tell him about your project.',
          steps: [
            { do: 'Open with the project', see: 'You say, in English (a job interview back home would be in English): “I made a four-page Italian trip kit.” Beppe nods and writes it down.' },
            {
              do: 'Say what you did',
              ask: 'Beppe asks: “What did you actually do?” Which answer is the best?',
              replies: ['I planned, wrote, tested it with a real speaker and fixed the slips.', 'It was a lot of work.', 'I just followed the lessons.'],
              right: 0,
              why: 'Four verbs, and the proof: tested with a real speaker. It shows the steps rather than a feeling.',
            },
            {
              do: 'Be honest about your level',
              ask: 'Beppe asks: “How good is your Italian?” What do you say?',
              replies: ['I am a beginner, about A1: I can handle a station, a hotel and a pharmacy.', 'I am fluent.', 'I do not know.'],
              right: 0,
              why: 'It names the level and what you can really do. Honest and specific is better than modest or boastful.',
            },
            { do: 'Show one page', see: 'You hand him page two. He reads: “Da quale binario parte il treno?” and smiles: “Molto utile!” He puts his pen down.' },
            { do: 'Close well', see: 'You say: “Grazie per il tempo. A presto!” Beppe laughs: “Il suo italiano è già buono. Un caffè?” You accept.' },
          ],
          record: 'Write your thirty-second answer in four lines: the problem, what you did, the result, what you learned.',
          after: 'Thirty seconds, four lines, and no exaggeration. That is a good interview answer.',
        },
      },
      {
        code: {
          title: 'Present your project in Italian',
          kind: 'write',
          prompt: 'Write four to six Italian sentences presenting your trip kit: what it is, how many pages, what is in it, and your level.',
          starter: 'Ciao.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'About 25 to 90 words', words: [25, 90] },
            { name: 'Mentions the kit', uses: 'kit', flags: 'i' },
            { name: 'Gives the number of pages', uses: '(tre|quattro|cinque) pagine', flags: 'i' },
            { name: 'Says your level (principiante)', uses: 'principiante', flags: 'i' },
          ],
          hints: [
            'Start: Presento il mio progetto: un kit di viaggio per…',
            'Add: Il kit ha quattro pagine.',
            'End with what is in it, and: Sono principiante.',
          ],
          solution: 'Presento il mio progetto: un kit di viaggio per Firenze. Il kit ha quattro pagine. Ci sono il piano, le frasi per la stazione e l’albergo, una scheda salute e il tempo. Preparo venti frasi utili e le leggo ad alta voce. Sono principiante, ma il kit funziona.',
          review: 'Look for the present tense, the number of pages with the right ending, what is in the kit, and an honest level.',
          after: 'Present tense, plain sentences, and a level that is honest. That is a project you can show.',
        },
      },
      { translate: { ask: 'Write in Italian: I am a beginner.', accept: ['Sono principiante.', 'Sono un principiante.', 'Sono una principiante.'], hint: 'essere + principiante.' } },
      { translate: { ask: 'Write in Italian: I present my project.', accept: ['Presento il mio progetto.'], hint: 'presentare, I form: presento.' } },
      {
        listen: {
          text: 'Il mio kit ha quattro pagine e venti frasi.',
          ask: 'What does the kit have?',
          replies: ['Four pages and twenty phrases', 'Twenty pages and four phrases', 'Four pages and forty phrases'],
          right: 0,
          why: 'Quattro pagine is four pages, and venti frasi is twenty phrases.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would describe your project in an interview in thirty seconds, and what you would show.',
          look: ['problem', 'result', 'page'],
          model: 'Say the problem (I wanted to be ready for Italy), what you did (a four-page kit with real times, tested with a real speaker), and the result (twenty phrases I can say). Show one page, not all four.',
        },
      },
      { pause: 'Domande? Any questions about finishing, the résumé line or what to learn next? Ask me, hold V to talk or type it.' },
      { say: 'Congratulations: you have finished ITAL 104 and made something real. Take the kit on a real trip, or to a friend, and use it. A presto!' },
    ],
    recap: [
      'Finish with a checklist: facts checked, Italian read aloud, private numbers removed, a PDF and a second copy, shown to one real person.',
      'Name the work honestly: “Italian: beginner (A1), self-assessed,” and the project in a line with its evidence. Never claim a level you have not tested.',
      'Tell it in thirty seconds: the problem, what you did, the result and what you learned. Show one page.',
      'Keep going: ITAL 201 for the past tense, real exams such as CILS, CELI or PLIDA, and fifteen minutes a day.',
    ],
    words: [
      { term: 'il curriculum', means: 'the résumé, the CV', say: 'eel koor-REE-koo-loom' },
      { term: 'il livello', means: 'the level', say: 'eel lee-VEHL-loh' },
      { term: 'principiante', means: 'a beginner', say: 'preen-chee-PYAHN-teh' },
      { term: 'presentare', means: 'to present, to introduce', say: 'preh-zehn-TAH-reh' },
      { term: 'il risultato', means: 'the result', say: 'eel ree-zool-TAH-toh' },
      { term: 'la registrazione', means: 'the recording', say: 'lah reh-jee-strah-TSYOH-neh' },
      { term: 'a presto', means: 'see you soon', say: 'ah PREH-stoh' },
      { term: 'ad alta voce', means: 'aloud', say: 'ahd AHL-tah VOH-cheh' },
      { term: 'finire', means: 'to finish', say: 'fee-NEE-reh' },
    ],
    homework: {
      deed: 'Finish your trip kit, record it, share it and write your résumé line',
      how: '1. Make the last fixes from your error log and save the kit as a PDF, with a second copy. Remove any private number. 2. Record two minutes on your phone: read the page-two phrases slowly, then your plan. 3. Share the PDF and the recording with one real person. 4. Write your résumé line (“Italian: beginner (A1), self-assessed”) and a six-sentence portfolio entry: what you made, why, what you did, what you learned. 5. Write your thirty-second interview answer. 6. Put your next step (ITAL 201) in your calendar.',
    },
  },
];

export const EXAM = [
  {
    ask: 'At the ticket window you want to go to Bologna today and come back the same evening. What do you ask for?',
    replies: ['Un biglietto solo andata per Bologna.', 'Un biglietto di prima classe per Bologna.', 'Un biglietto andata e ritorno per Bologna.', 'Un biglietto per Bologna in ritardo.'],
    right: 2,
    why: 'Andata e ritorno is round trip, exactly what you need. Solo andata is one way only, and in ritardo means late.',
  },
  {
    ask: 'You are about to board a regional train with a paper ticket that has no date or time on it. What do you do first?',
    replies: ['Ask for a hotel room', 'Convalidare il biglietto at the machine on the platform', 'Look for the pharmacy', 'Wait for the train to be in ritardo'],
    right: 1,
    why: 'A regional paper ticket with no date or time must be stamped in the machine on the platform before you board: convalidare il biglietto. Without it you may get a fine.',
  },
  {
    ask: 'The departures board says “Napoli · ore 18.40.” What time does the train leave?',
    replies: ['At 8:40 a.m.', 'At 1:40 p.m.', 'At 6:18 p.m.', 'At 6:40 p.m.'],
    right: 3,
    why: 'On the 24-hour clock, 18.40 is 6:40 p.m.: alle diciotto e quaranta. You subtract 12 from the hour.',
  },
  {
    ask: 'At the hotel desk you want to know whether breakfast costs extra. Which question is right?',
    replies: ['La colazione è inclusa?', 'Dov’è la colazione?', 'Ho una colazione?', 'A che ora parte la colazione?'],
    right: 0,
    why: 'Inclusa means included. La colazione è inclusa? asks whether breakfast is in the price. Parte is for trains.',
  },
  {
    ask: 'Both of your arms hurt after carrying luggage. Which sentence is right? Remember that braccio is irregular in the plural.',
    replies: ['Mi fa male le braccia.', 'Mi fanno male le braccia.', 'Mi fanno male i bracci.', 'Mi fa male il braccia.'],
    right: 1,
    why: 'The plural of il braccio is le braccia, and a plural subject takes fanno: mi fanno male le braccia.',
  },
  {
    ask: 'A doctor asks “Da quanto tempo ha la tosse?” You have had it for four days. What do you say?',
    replies: ['Avevo la tosse quattro giorni.', 'Ho la tosse fra quattro giorni.', 'Ho avuto la tosse domani.', 'Ho la tosse da quattro giorni.'],
    right: 3,
    why: 'Italian uses the present with da to say how long something has lasted and still lasts: ho la tosse da quattro giorni.',
  },
  {
    ask: 'In a pharmacy you ask for something for a sore throat. Which is right?',
    replies: ['Ho qualcosa per la gola.', 'Ha qualcosa per il mal di gola?', 'Vorrei una ricetta e una pancia.', 'Mi fanno male qualcosa.'],
    right: 1,
    why: 'Ha qualcosa per…? is the polite Lei question: do you have something for…? Il mal di gola is a sore throat.',
  },
  {
    ask: 'A woman tells you about her friends: Anna, Paola and Luca. She says they are all happy. What does she say?',
    replies: ['Sono contenti.', 'Sono contente.', 'Sono contento.', 'Sono contenta.'],
    right: 0,
    why: 'A mixed group takes the masculine plural: contenti. If it were Anna and Paola alone, it would be contente.',
  },
  {
    ask: 'It is 25 °C in Rome. What does the forecast say, and what is it in Fahrenheit?',
    replies: ['Ci sono venticinque gradi: 77 °F', 'Ci sono venticinque gradi: 57 °F', 'Ho venticinque gradi: 77 °F', 'Fa venticinque gradi: 45 °F'],
    right: 0,
    why: '25 × 9/5 = 45, and 45 + 32 = 77 °F. And Italian says ci sono venticinque gradi: there are twenty-five degrees.',
  },
  {
    ask: 'Which sentence means “Today it is colder than yesterday”?',
    replies: ['Oggi fa freddo come ieri.', 'Oggi fa meno freddo di ieri.', 'Oggi fa più freddo di ieri.', 'Ieri fa più freddo di oggi.'],
    right: 2,
    why: 'Più freddo di ieri is colder than yesterday. Meno freddo would be less cold, and come would say equally cold.',
  },
  {
    ask: 'Your first train is due in Firenze at 10.05 and runs 20 minutes late. Your connection leaves at 10.30. How long do you have to change trains?',
    replies: ['25 minutes', '5 minutes', '45 minutes', '15 minutes'],
    right: 1,
    why: 'Arrival with the delay is 10.25, and the connection leaves at 10.30, so 10.30 minus 10.25 leaves 5 minutes. Always add the delay to the arrival first.',
  },
  {
    ask: 'The label says “una compressa ogni otto ore.” How many tablets would that be in a full day?',
    replies: ['2 tablets', '4 tablets', '6 tablets', '3 tablets'],
    right: 3,
    why: 'A day has 24 hours, and 24 divided by 8 is 3 tablets. Ogni otto ore means every eight hours.',
  },
  {
    ask: 'Anna and Paola walked all day and are tired. How do you say it?',
    replies: ['Anna e Paola sono stanche.', 'Anna e Paola sono stanchi.', 'Anna e Paola sono stanca.', 'Anna e Paola sono stanchie.'],
    right: 0,
    why: 'Two women are feminine plural, so stanche, and the h keeps the hard c. Stanchi would be men or a mixed group.',
  },
  {
    ask: 'Which sentence says “There are many tourists in Rome in summer”?',
    replies: ['In estate a Roma ci sono molto turisti.', 'In estate a Roma ci sono molta turisti.', 'In estate a Roma ci sono molti turisti.', 'In estate a Roma ci sono molte turisti.'],
    right: 2,
    why: 'Molti means many and agrees with turisti, masculine plural. Molto stays unchanged only before an adjective, as in molto stanchi.',
  },
  {
    ask: 'At your hotel desk, other guests stand close behind a guest you are checking in. What is the best way to give him his room number?',
    replies: ['Say it loudly so he hears it', 'Announce it to the whole lobby', 'Skip it: he will find the room himself', 'Write it on the key folder and hand it over'],
    right: 3,
    why: 'A receptionist does not say a room number where others can hear. Writing it on the key folder protects the guest’s privacy.',
  },
  {
    ask: 'A friend has strong chest pain and cannot breathe well. You are in Italy. What do you do first?',
    replies: ['Call 112 at once', 'Walk to the pharmacy', 'Wait until the morning', 'Look for tablets at the hotel'],
    right: 0,
    why: 'Chest pain with trouble breathing is an emergency: 112 is the emergency number across the EU. A helper does not treat it alone.',
  },
  {
    ask: 'You are helping a friend at the pharmacy. He has no fever. How do you tell the pharmacist?',
    replies: ['Non ho la febbre.', 'Ho non la febbre.', 'Non ha la febbre.', 'Non è la febbre.'],
    right: 2,
    why: 'You speak about him, so use the he form: ha. Non goes before the verb. Non ho would mean that you have no fever.',
  },
  {
    ask: 'The sign at the museum says “Chiuso il lunedì.” Today is Monday and a visitor asks if it is open. What do you answer?',
    replies: ['Yes, it is open all day', 'No, today it is closed', 'Yes, but it costs more', 'Only in the morning'],
    right: 1,
    why: 'Chiuso il lunedì means closed on Mondays. Give the clear answer first, then offer another day.',
  },
  {
    ask: 'Which goal for the trip kit project can you check at the end?',
    replies: ['I want to speak better Italian.', 'I will study a lot.', 'I can say 20 trip phrases without looking.', 'I hope to feel confident.'],
    right: 2,
    why: 'Twenty phrases is a number, so on the last day the answer is yes or no. The other goals are feelings that cannot be measured.',
  },
  {
    ask: 'After four beginner classes, which line is the most honest on a résumé?',
    replies: ['Italian: fluent', 'Italian: native level', 'Italian: advanced (C1)', 'Italian: beginner (A1), self-assessed'],
    right: 3,
    why: 'It says the level and how you know it. Overstating a language level is easy to catch and costs trust.',
  },
];
