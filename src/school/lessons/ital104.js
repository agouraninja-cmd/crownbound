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
];
