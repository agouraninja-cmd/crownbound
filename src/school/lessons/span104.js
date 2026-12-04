// SPAN 104 — Getting Around. Professor Soledad Villaseñor, the Patio Room, the
// Spanish House (Manytongues, the Language Campus). The room speaks es-ES.
// The fourth Spanish class, travel and the unexpected: tickets, timetables on the
// 24-hour clock and a hotel desk; the body, the pharmacy and the doctor with doler
// and tener; ser and estar for describing people and places; and weather, seasons
// and comparing with más… que. The stations: the demonstration table (0), the
// café table with Joaquín the waiter (1), the market stall with Doña Carmen (2).
//
// Pronunciation lines ("say") follow SPAN 101–103: the stressed syllable in
// capitals, ah eh ee oh oo for the vowels, rr for a rolled r, the s sound for c
// and z, and b for both b and v. The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'span104-1',
    title: 'En la estación: tickets, timetables and a hotel',
    minutes: 14,
    goals: [
      'Buy a one-way or round-trip ticket and ask when and where a train leaves',
      'Read a time on the 24-hour clock, as timetables in Spain write it',
      'Check in to a hotel and ask a few simple questions',
    ],
    steps: [
      {
        say: '¡Buenos días! Today you travel. First a ticket window, then a timetable, then a hotel desk. You already know most of the words.',
        board: {
          title: 'SPAN 104 · Lesson 1: En la estación',
          lines: [
            'Buying a ticket',
            'Timetables and the 24-hour clock',
            'Where and when: andén, sale, llega',
            'At the hotel: reserva, habitación',
          ],
        },
      },
      {
        say: 'To buy a ticket you say quisiera, which you know from the café. In Spain a ticket is un billete. In Latin America it is un boleto (or un pasaje).',
        board: {
          title: 'Comprar un billete',
          lines: [
            'un billete (Spain) · un boleto (Latin America)',
            'de ida = one-way · de ida y vuelta = round trip',
            'el tren · el autobús · el avión',
            'el horario = the timetable',
            'el andén = the platform',
          ],
        },
      },
      { phrase: { text: 'Un billete de ida y vuelta a Sevilla, por favor.', say: 'oon bee-YEH-teh deh EE-dah ee BWEHL-tah ah seh-BEE-yah, pohr fah-BOHR', means: 'A round-trip ticket to Seville, please.' } },
      { speak: { text: 'Quisiera un billete de ida a Madrid.', say: 'kee-SYEH-rah oon bee-YEH-teh deh EE-dah ah mah-DREED', means: 'I would like a one-way ticket to Madrid.' } },
      { say: 'Say perdone before your question, and por favor after it. If you miss something, ask ¿Puede repetir, por favor? from SPAN 103.' },
      {
        say: 'Now timetables. Two verbs matter: sale, it leaves, and llega, it arrives. The question is the same shape as ¿A qué hora es?',
        board: {
          title: 'Salida y llegada',
          lines: [
            '¿A qué hora sale el tren? = When does it leave?',
            '¿A qué hora llega? = When does it arrive?',
            'La salida = departure · la llegada = arrival',
            'retrasado = delayed',
            'El viaje dura dos horas. = The trip lasts two hours.',
          ],
        },
      },
      { phrase: { text: '¿A qué hora sale el tren? ¿A qué hora llega?', say: 'ah keh OH-rah SAH-leh ehl TREHN? ah keh OH-rah YEH-gah', means: 'What time does the train leave? What time does it arrive?' } },
      { say: 'Llega is a regular -ar form, like the verbs of SPAN 102. Sale comes from salir, to leave, whose yo form is irregular: salgo.' },
      { speak: { text: '¿A qué hora llega el tren a Sevilla?', say: 'ah keh OH-rah YEH-gah ehl TREHN ah seh-BEE-yah', means: 'What time does the train get to Seville?' } },
      {
        check: {
          ask: 'You want to know when the train gets to Seville. Which question do you ask?',
          replies: ['¿A qué hora sale?', '¿A qué hora llega?', '¿De qué andén sale?'],
          right: 1,
          why: 'Llega is it arrives, so ¿A qué hora llega? asks when it gets there. Sale asks when it leaves, and andén asks which platform.',
        },
      },
      { say: 'Timetables in Spain use the 24-hour clock. After noon the hours keep counting: one o’clock in the afternoon is las trece, 13:00.' },
      {
        say: 'To say a 24-hour time, read the hour as a plain number, then the minutes, with no y. To get the p.m. time in your head, subtract twelve.',
        board: {
          title: 'El reloj de 24 horas',
          lines: [
            '08:00 → las ocho',
            '13:00 → las trece (13 − 12 = 1 p.m.)',
            '15:30 → las quince treinta (3:30 p.m.)',
            '18:45 → las dieciocho cuarenta y cinco (6:45 p.m.)',
            '20:15 → las veinte quince (8:15 p.m.)',
          ],
        },
      },
      {
        check: {
          ask: 'The board says the train leaves at 17:20. What time is that?',
          replies: ['5:20 p.m.', '7:20 p.m.', '3:20 p.m.'],
          right: 0,
          why: 'Seventeen minus twelve is five, so 17:20 is 5:20 in the afternoon. In Spanish: las diecisiete veinte.',
        },
      },
      { say: 'In speech people still say las tres de la tarde. The 24-hour form is for timetables, tickets and show times. You will hear both.' },
      { phrase: { text: '¿De qué andén sale el tren?', say: 'deh keh ahn-DEHN SAH-leh ehl TREHN', means: 'Which platform does the train leave from?' } },
      { say: 'The answer is del andén cuatro: de + el makes del, like in the last class. And la vía is the track. The platform number is what you need.' },
      {
        say: 'Now a hotel. Say you have a booking, say what room you need and ask the few things a traveler always asks.',
        board: {
          title: 'En el hotel',
          lines: [
            'Tengo una reserva a nombre de Smith.',
            'una habitación individual · una habitación doble',
            '¿Para cuántas noches? — Para dos noches.',
            '¿Está incluido el desayuno? · la llave (key)',
            '¿Hay wifi? · la contraseña (password)',
          ],
        },
      },
      { phrase: { text: 'Tengo una reserva a nombre de Smith.', say: 'TEHN-goh OO-nah reh-SEHR-bah ah NOHM-breh deh SMEETH', means: 'I have a reservation under the name Smith.' } },
      { speak: { text: '¿A qué hora es el desayuno?', say: 'ah keh OH-rah ehs ehl deh-sah-YOO-noh', means: 'What time is breakfast?' } },
      {
        check: {
          ask: 'The desk clerk asks “¿Para cuántas noches?” What does she want to know?',
          replies: ['What time you arrive', 'How many guests', 'How many nights you stay'],
          right: 2,
          why: 'Noches is nights, and ¿para cuántas…? asks how many. Answer: Para dos noches, for two nights.',
        },
      },
      { say: 'The clerk will ask for your passport: ¿Me da su pasaporte? In some countries you may hear una reservación. Ask the check-out time, too.' },
      {
        lab: {
          title: 'At the ticket window',
          at: 0,
          intro: 'Come to the demonstration table. I set up a ticket window with a brass grille, a timetable board and a clerk’s bell. You are the traveler.',
          steps: [
            { do: 'Read the board', see: 'Seville: sale 09:15, llega 11:45. Sale 13:30, llega 16:00. Sale 17:20, llega 19:50. The same price for each.' },
            {
              do: 'Choose a train',
              ask: 'You must arrive before noon. Which train do you take?',
              replies: ['The one that leaves at 09:15', 'The one that leaves at 13:30', 'The one that leaves at 17:20'],
              right: 0,
              why: 'The 09:15 train arrives at 11:45, before noon. The other two arrive in the afternoon or evening.',
            },
            {
              do: 'Say the time of the 13:30 train',
              ask: 'How do you say 13:30 in Spanish?',
              replies: ['las tres treinta', 'las trece treinta', 'las treinta y trece'],
              right: 1,
              why: 'Thirteen is las trece, then the minutes: las trece treinta. It is 1:30 in the afternoon.',
            },
            {
              do: 'Ask for your ticket',
              ask: 'You will come back by train tomorrow. Which ticket do you ask for?',
              replies: ['Un billete de ida y vuelta a Sevilla', 'Un billete de ida a Sevilla', 'Un billete de llegada a Sevilla'],
              right: 0,
              why: 'A round trip is de ida y vuelta: going and returning. De ida is only the way there.',
            },
            { do: 'Hear the clerk', see: 'He stamps your ticket: “Sale del andén cuatro, a las nueve y cuarto. El viaje dura dos horas y media.” You note the platform, the time and the length.' },
          ],
          record: 'Write the whole exchange at a ticket window in Spanish: your ticket, the time and the platform.',
          after: 'That is a trip. A station anywhere in the Spanish-speaking world runs on these same few questions.',
        },
      },
      { translate: { ask: 'Write in Spanish: A round-trip ticket to Seville, please.', accept: ['Un billete de ida y vuelta a Sevilla, por favor.', 'un billete de ida y vuelta a sevilla por favor', 'un billete de ida y vuelta a sevilla', 'un boleto de ida y vuelta a sevilla, por favor', 'un boleto de ida y vuelta a sevilla por favor'], hint: 'un billete de … y …' } },
      { translate: { ask: 'Write in Spanish: What time does the train leave?', accept: ['¿A qué hora sale el tren?', 'a qué hora sale el tren'], hint: '¿A qué hora …?' } },
      { translate: { ask: 'Write in Spanish: I have a reservation.', accept: ['Tengo una reserva.', 'tengo una reservación'], hint: 'tener, yo form' } },
      {
        listen: {
          text: 'El tren sale a las dieciocho cuarenta.',
          ask: 'When does the train leave?',
          replies: ['8:40 p.m.', '4:40 p.m.', '6:40 p.m.'],
          right: 2,
          why: 'Dieciocho is 18, and 18 minus 12 is 6, so 18:40 is 6:40 in the evening.',
        },
      },
      { explain: { ask: 'Explain how to turn a 24-hour time like 17:20 into a regular time.', look: ['subtract', 'twelve', 'afternoon'], model: 'After twelve, subtract twelve to get the afternoon time. 17 minus 12 is 5, so 17:20 is 5:20 p.m. In Spanish: las diecisiete veinte.' } },
      { pause: '¿Preguntas? Any questions about tickets, the 24-hour clock or the hotel? Ask me — hold V to talk, or type it.' },
      { say: 'Real timetables are the best practice. A few minutes with one of them, said aloud in Spanish, beats a page of exercises.' },
    ],
    recap: [
      'Un billete de ida is one way, de ida y vuelta is a round trip. Billete is Spain; boleto is Latin America.',
      '¿A qué hora sale? asks when it leaves, ¿a qué hora llega? when it arrives, ¿de qué andén? which platform.',
      'Timetables use the 24-hour clock: after twelve, subtract twelve. 15:30 is las quince treinta.',
      'At a hotel: tengo una reserva a nombre de…, una habitación individual or doble, ¿para cuántas noches?',
    ],
    words: [
      { term: 'el billete', means: 'the ticket (Spain)', say: 'ehl bee-YEH-teh' },
      { term: 'de ida y vuelta', means: 'round trip', say: 'deh EE-dah ee BWEHL-tah' },
      { term: 'el tren', means: 'the train', say: 'ehl TREHN' },
      { term: 'el andén', means: 'the platform', say: 'ehl ahn-DEHN' },
      { term: 'el horario', means: 'the timetable', say: 'ehl oh-RAH-ryoh' },
      { term: 'sale', means: 'it leaves', say: 'SAH-leh' },
      { term: 'llega', means: 'it arrives', say: 'YEH-gah' },
      { term: 'la habitación', means: 'the room', say: 'lah ah-bee-tah-SYOHN' },
      { term: 'la reserva', means: 'the reservation', say: 'lah reh-SEHR-bah' },
      { term: 'la llave', means: 'the key', say: 'lah YAH-beh' },
      { term: 'el desayuno', means: 'breakfast', say: 'ehl deh-sah-YOO-noh' },
      { term: 'la contraseña', means: 'the password', say: 'lah kohn-trah-SEH-nyah' },
    ],
    homework: {
      deed: 'Plan a real train trip in Spanish and write what you would say at the window',
      how: 'Open the Spanish-language page of a rail company, such as Renfe in Spain. Find three departures between two cities and write each time in Spanish on the 24-hour clock, with the platform if shown. Then write the whole dialogue at a ticket window, with your ticket, time and a question.',
      link: 'https://www.renfe.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'span104-2',
    title: 'Me duele…: the body, the pharmacy, the doctor',
    minutes: 14,
    goals: [
      'Name the main parts of the body and say what hurts with me duele and me duelen',
      'Describe common symptoms with tengo, and ask for something at a pharmacy',
      'Ask for a doctor or an emergency, and know the emergency number in Spain',
    ],
    steps: [
      {
        say: '¡Hola! This is a lesson you hope never to need, and the one you will be happiest to know. Today you say what is wrong.',
        board: {
          title: 'SPAN 104 · Lesson 2: Me duele…',
          lines: [
            'The body',
            'Me duele, me duelen: what hurts',
            'Tengo fiebre, tengo tos: symptoms',
            'The pharmacy, the doctor, an emergency',
          ],
        },
      },
      {
        say: 'First the body. Learn each word with its article, so you know if it is el or la. You will point at things here, so it helps.',
        board: {
          title: 'El cuerpo',
          lines: [
            'la cabeza · el cuello · la garganta · el pecho',
            'el estómago · la espalda · el brazo · la mano',
            'la pierna · la rodilla · el pie · el ojo',
            'la nariz · la boca · el oído (inner ear)',
            'el diente = tooth · la muela = back tooth',
          ],
        },
      },
      { phrase: { text: 'la cabeza, la garganta, el estómago', say: 'lah kah-BEH-sah, lah gahr-GAHN-tah, ehl ehs-TOH-mah-goh', means: 'the head, the throat, the stomach' } },
      { say: 'Spanish does not say my head hurts. It says the head hurts me: me duele la cabeza. It works like me gusta from SPAN 102.' },
      {
        say: 'The thing that hurts is the subject, so the verb is duele for one thing and duelen for more than one.',
        board: {
          title: 'Me duele, me duelen',
          lines: [
            'Me duele la cabeza. (one thing)',
            'Me duelen los pies. (more than one)',
            'duele → duelen, like gusta → gustan',
            'Use la, el, los: la cabeza, not mi cabeza',
            '¿Dónde te duele? · ¿Le duele aquí? (formal)',
          ],
        },
      },
      { phrase: { text: 'Me duele la cabeza.', say: 'meh DWEH-leh lah kah-BEH-sah', means: 'My head hurts.' } },
      { phrase: { text: 'Me duelen los pies.', say: 'meh DWEH-lehn lohs PYEHS', means: 'My feet hurt.' } },
      { speak: { text: 'Me duele la garganta.', say: 'meh DWEH-leh lah gahr-GAHN-tah', means: 'My throat hurts.' } },
      {
        check: {
          ask: 'Your back hurts. Which sentence is right?',
          replies: ['Me duele la espalda.', 'Me duele mi espalda.', 'Me duelen la espalda.'],
          right: 0,
          why: 'Espalda is one thing, so duele, and a body part takes the article, not mi: me duele la espalda. That is the natural way to say it.',
        },
      },
      {
        say: 'Another way to say what is wrong is tengo plus the symptom. You know tener from SPAN 102. Estar helps for how you feel.',
        board: {
          title: 'Los síntomas',
          lines: [
            'Tengo fiebre (fever) · tengo tos (cough)',
            'Tengo dolor de cabeza · dolor de estómago',
            'Tengo gripe (flu) · tengo un resfriado (a cold)',
            'Estoy mareado/a = I feel dizzy',
            'Estoy enfermo/a = I am sick',
          ],
        },
      },
      { phrase: { text: 'Tengo fiebre y tos.', say: 'TEHN-goh FYEH-breh ee TOHS', means: 'I have a fever and a cough.' } },
      { say: 'To start any visit, say me siento mal: I feel unwell. Then say where it hurts. That order helps whoever is listening.' },
      { speak: { text: 'Tengo dolor de cabeza.', say: 'TEHN-goh doh-LOHR deh kah-BEH-sah', means: 'I have a headache.' } },
      { say: 'Notice enfermo and enferma. After estoy, the adjective matches you: a man says enfermo, a woman says enferma. Same for mareado and mareada.' },
      {
        check: {
          ask: 'You have a fever. Which sentence says so?',
          replies: ['Estoy fiebre.', 'Soy fiebre.', 'Tengo fiebre.'],
          right: 2,
          why: 'In Spanish you have a fever: tengo fiebre. Estoy and soy do not go with a noun like fiebre.',
        },
      },
      {
        say: 'At a pharmacy you ask for something for a problem. Pharmacists in many countries can advise on small problems without a doctor.',
        board: {
          title: 'En la farmacia',
          lines: [
            'Necesito algo para la tos. = I need something for…',
            'una pastilla · un jarabe (syrup) · una crema',
            'sin receta = no prescription · con receta',
            'paracetamol (acetaminophen) · ibuprofeno',
            'Una pastilla cada ocho horas, con comida.',
          ],
        },
      },
      { phrase: { text: 'Necesito algo para la tos.', say: 'neh-seh-SEE-toh AHL-goh PAH-rah lah TOHS', means: 'I need something for a cough.' } },
      { say: 'Paracetamol is the name used in Spain and Latin America for what Americans call acetaminophen. Cada ocho horas means every eight hours.' },
      { say: 'Tell them any allergy: soy alérgico a la penicilina, alérgica for a woman. These are phrases, not medicine. Follow the label and the pharmacist.' },
      {
        say: 'If it is serious, ask for a doctor. And know the emergency number before you need it. In Spain and across the European Union it is 112.',
        board: {
          title: 'El médico y la emergencia',
          lines: [
            'Necesito un médico. · Tengo cita. (an appointment)',
            'Soy alérgico/a a la penicilina.',
            'Es una emergencia. · Llame a una ambulancia.',
            'Spain and the EU: 112',
            'Check the number for each country: Mexico uses 911',
          ],
        },
      },
      { speak: { text: 'Necesito un médico. Es una emergencia.', say: 'neh-seh-SEE-toh oon MEH-dee-koh. ehs OO-nah eh-mehr-HEHN-syah', means: 'I need a doctor. It is an emergency.' } },
      {
        lab: {
          title: 'At the pharmacy counter',
          at: 0,
          intro: 'Come to the demonstration table. It is a pharmacy counter now, with jars and a brass scale. I play the pharmacist. Tell me what is wrong.',
          steps: [
            { do: 'Greet the pharmacist', see: 'She looks up from her ledger: “Buenas tardes. ¿Qué le pasa?” That means: what is the matter? She waits, pen in hand.' },
            {
              do: 'Say your throat hurts',
              ask: 'You have a sore throat. What do you say?',
              replies: ['Me duele la garganta.', 'Me duelen la garganta.', 'Me duele mi garganta.'],
              right: 0,
              why: 'Garganta is one thing: duele. And a body part takes the article, not mi: me duele la garganta. Me duelen is for more than one.',
            },
            { do: 'Answer her question', see: 'She nods: “¿Tiene fiebre?” You say “Sí, tengo un poco de fiebre,” a little fever. She writes it down and reaches for a box.' },
            {
              do: 'Read her instructions',
              ask: 'She says “Una pastilla cada ocho horas, con comida.” How often do you take it?',
              replies: ['Eight times a day', 'Once a day, before bed', 'Every eight hours, with food'],
              right: 2,
              why: 'Cada ocho horas is every eight hours, and con comida is with food. One pill each time.',
            },
            {
              do: 'Listen to her advice',
              ask: 'She adds: “Tiene que beber mucha agua y descansar.” What is her advice?',
              replies: ['Drink a lot of water and rest', 'Stop drinking water', 'Go to work as usual'],
              right: 0,
              why: 'Tiene que is you have to, beber is drink, mucha agua is a lot of water, and descansar is to rest.',
            },
            {
              do: 'Mention an allergy',
              ask: 'Which sentence says you are allergic to penicillin?',
              replies: ['Tengo alérgico la penicilina.', 'Me duele la penicilina.', 'Soy alérgico a la penicilina.'],
              right: 2,
              why: 'Soy alérgico a followed by the thing is the standard way (alérgica for a woman). It is worth knowing by heart.',
            },
          ],
          record: 'Write a short dialogue in Spanish between you and a pharmacist: one symptom, one question, and one instruction.',
          after: 'That is the whole visit. If you ever need it abroad, you will say it calmly. Better still: you will help someone else.',
        },
      },
      { translate: { ask: 'Write in Spanish: My head hurts.', accept: ['Me duele la cabeza.'], hint: 'me duele + la …' } },
      { translate: { ask: 'Write in Spanish: My feet hurt.', accept: ['Me duelen los pies.'], hint: 'more than one: duelen' } },
      { translate: { ask: 'Write in Spanish: I have a fever.', accept: ['Tengo fiebre.', 'tengo una fiebre'], hint: 'tener, yo form' } },
      { translate: { ask: 'Write in Spanish: I need a doctor.', accept: ['Necesito un médico.', 'necesito un doctor', 'necesito una médica', 'necesito una doctora'], hint: 'necesitar, yo form' } },
      {
        listen: {
          text: '¿Dónde le duele?',
          ask: 'What is the doctor asking?',
          replies: ['When did it start?', 'Where does it hurt?', 'Do you have a fever?'],
          right: 1,
          why: '¿Dónde le duele? is the formal where does it hurt? Dónde is where, and le duele is it hurts you.',
        },
      },
      { explain: { ask: 'Explain why we say me duele la cabeza, and when it becomes me duelen.', look: ['subject', 'plural', 'la'], model: 'The thing that hurts is the subject, so the verb agrees with it: duele for one, duelen for more. A body part takes the article, la cabeza, not mi.' } },
      { pause: '¿Preguntas? Any questions about the body, doler or the pharmacy? Ask me — hold V to talk, or type it.' },
      { say: 'Learn the emergency number for any country you visit. It takes one minute and might be the most useful minute you spend.' },
    ],
    recap: [
      'Me duele + one thing, me duelen + more than one, with an article: me duele la cabeza, me duelen los pies.',
      'Tengo + symptom: tengo fiebre, tengo tos, tengo dolor de cabeza. Estoy enfermo or enferma says you are sick.',
      'At a pharmacy: necesito algo para…, cada ocho horas, sin receta. Say any allergy: soy alérgico/a a…',
      'In Spain and across the EU the emergency number is 112. Check the number for each country you visit.',
    ],
    words: [
      { term: 'me duele', means: 'it hurts me', say: 'meh DWEH-leh' },
      { term: 'me duelen', means: 'they hurt me', say: 'meh DWEH-lehn' },
      { term: 'la cabeza', means: 'the head', say: 'lah kah-BEH-sah' },
      { term: 'la garganta', means: 'the throat', say: 'lah gahr-GAHN-tah' },
      { term: 'el estómago', means: 'the stomach', say: 'ehl ehs-TOH-mah-goh' },
      { term: 'la espalda', means: 'the back', say: 'lah ehs-PAHL-dah' },
      { term: 'el pie', means: 'the foot', say: 'ehl PYEH' },
      { term: 'la tos', means: 'the cough', say: 'lah TOHS' },
      { term: 'la fiebre', means: 'the fever', say: 'lah FYEH-breh' },
      { term: 'la pastilla', means: 'the pill', say: 'lah pahs-TEE-yah' },
      { term: 'el médico', means: 'the doctor', say: 'ehl MEH-dee-koh' },
      { term: 'necesito', means: 'I need', say: 'neh-seh-SEE-toh' },
      { term: 'la receta', means: 'the prescription', say: 'lah rreh-SEH-tah' },
      { term: 'alérgico', means: 'allergic (a man)', say: 'ah-LEHR-hee-koh' },
    ],
    homework: {
      deed: 'Label the body in Spanish and look up the emergency number for a country',
      how: 'Draw a simple body on paper and label at least fifteen parts in Spanish with their articles. Write five sentences with me duele or me duelen. Then look up the emergency number for a Spanish-speaking country you might visit, and write it in Spanish as “En … el número de emergencias es …”.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'span104-3',
    title: '¿Ser o estar? Describing people and places',
    minutes: 14,
    goals: [
      'Choose ser for what something is and estar for where it is and how it is now',
      'Describe a person or a place with adjectives that agree in gender and number',
      'Spot the pairs whose meaning changes with the verb, like ser aburrido and estar aburrido',
    ],
    steps: [
      {
        say: '¡Buenos días! Spanish has two verbs for to be. English speakers fear this lesson, but two ideas cover nearly everything.',
        board: {
          title: 'SPAN 104 · Lesson 3: ¿Ser o estar?',
          lines: [
            'ser: what something is',
            'estar: where it is, how it is now',
            'Adjectives that agree',
            'Pairs that change meaning',
          ],
        },
      },
      {
        say: 'You know both verbs by now. Ser came in SPAN 101 and estar in SPAN 103. Here they are side by side.',
        board: {
          title: 'ser y estar',
          lines: [
            'soy · eres · es · somos · sois · son',
            'estoy · estás · está · estamos · estáis · están',
            'ser = what someone or something IS',
            'estar = WHERE it is, and HOW it is right now',
            'Rule of thumb: lasting trait → ser · passing state → estar',
          ],
        },
      },
      { say: 'Ser says what someone or something is: name, job, origin, looks and personality. So do the time and the date, as in SPAN 102: son las tres.' },
      { phrase: { text: 'Mi hermana es muy simpática.', say: 'mee ehr-MAH-nah ehs mwee seem-PAH-tee-kah', means: 'My sister is very nice.' } },
      { speak: { text: 'Soy de Chicago y soy estudiante.', say: 'soy deh chee-KAH-goh ee soy ehs-too-DYAHN-teh', means: 'I am from Chicago and I am a student.' } },
      { say: 'Estar says where it is, and how it is right now: mood, health, a state that can change. Estoy cansado. La sopa está fría.' },
      { phrase: { text: 'Hoy está cansada.', say: 'oy ehs-TAH kahn-SAH-dah', means: 'Today she is tired.' } },
      { phrase: { text: 'La sopa está fría. Mi casa está en Chicago.', say: 'lah SOH-pah ehs-TAH FREE-ah. mee KAH-sah ehs-TAH ehn chee-KAH-goh', means: 'The soup is cold. My house is in Chicago.' } },
      { speak: { text: 'La sopa está fría.', say: 'lah SOH-pah ehs-TAH FREE-ah', means: 'The soup is cold.' } },
      { phrase: { text: 'Mi tío es médico y es de México.', say: 'mee TEE-oh ehs MEH-dee-koh ee ehs deh MEH-hee-koh', means: 'My uncle is a doctor and he is from Mexico.' } },
      {
        say: 'Adjectives describe, and they agree with the noun, like colors did. Most end in -o, with four forms. Some end in -e or a consonant.',
        board: {
          title: 'Adjetivos',
          lines: [
            'alto, alta, altos, altas = tall',
            'simpático/a · trabajador/a (hard-working)',
            'inteligente · joven (no gender change)',
            'jóvenes, inteligentes: plural adds -s or -es',
            'cansado/a · contento/a · enfermo/a · triste',
          ],
        },
      },
      { speak: { text: 'Estoy cansado. Mi padre es alto.', say: 'ehs-TOY kahn-SAH-doh. mee PAH-dreh ehs AHL-toh', means: 'I am tired. My father is tall.' } },
      {
        check: {
          ask: 'The coffee has been sitting a while. Fill the gap: “El café ___ frío.”',
          replies: ['es', 'soy', 'está'],
          right: 2,
          why: 'Cold coffee is a state right now, not what coffee is, so estar: el café está frío.',
        },
      },
      { say: 'A job takes no article after ser: es médico, not es un médico. Where you are from takes de: soy de Chicago, es de Valencia.' },
      { say: 'Estar also says where a thing is: la sopa está en la mesa. But where an event happens takes ser. The party is at my house: la fiesta es en mi casa.' },
      { say: 'Two more uses of ser: whose it is, and what it is made of. Es de Ana. Es de madera.' },
      {
        check: {
          ask: 'How do you say “My uncle is a doctor”?',
          replies: ['Mi tío está médico.', 'Mi tío es médico.', 'Mi tío tiene médico.'],
          right: 1,
          why: 'A job says what someone is, so ser, and without an article: mi tío es médico.',
        },
      },
      {
        say: 'Now the fun part. Some adjectives change meaning with the verb. The same word can mean one thing with ser and another with estar.',
        board: {
          title: 'Same word, two meanings',
          lines: [
            'Marta es aburrida. = Marta is boring.',
            'Marta está aburrida. = Marta is bored.',
            'Es listo. = He is clever. · Está listo. = He is ready.',
            'La manzana es verde. = It is a green apple.',
            'La manzana está verde. = It is not ripe yet.',
          ],
        },
      },
      {
        check: {
          ask: 'Ana está aburrida. What does that say?',
          replies: ['Ana is bored right now.', 'Ana is boring.', 'Ana is clever.'],
          right: 0,
          why: 'With estar the adjective describes how she is now: bored. Ana es aburrida would mean she is a boring person.',
        },
      },
      { say: 'The two verbs also change a question. ¿Cómo es? asks what someone is like. ¿Cómo está? asks how they are right now.' },
      { say: 'When you are not sure, ask: is it what the thing is, or how it is right now? Then pick ser or estar. That one question solves most cases.' },
      {
        lab: {
          title: 'Joaquín describes his family',
          at: 1,
          intro: 'Come to the café table. Joaquín shows a photo on his phone and describes his sister. Listen for ser and estar.',
          steps: [
            { do: 'Listen to the description', see: 'He says: “Mi hermana Lucía es alta y simpática. Es de Valencia. Hoy está cansada.” Tall, nice and from Valencia are ser. Tired today is estar.' },
            {
              do: 'Ask why',
              ask: 'Why does he say “es de Valencia” but “está cansada”?',
              replies: ['Where she is from is what she is, and tired is a passing state', 'Valencia is a city and cansada is a verb', 'There is no difference between them'],
              right: 0,
              why: 'Her origin does not change, so ser. Being tired changes by the hour, so estar.',
            },
            {
              do: 'Say her job',
              ask: 'Lucía is a doctor. Which is right: “Lucía ___ médica.”',
              replies: ['es', 'está', 'tiene'],
              right: 0,
              why: 'A job says what someone is: ser. Lucía es médica, without an article.',
            },
            {
              do: 'Taste the soup',
              ask: 'The soup has gone cold. Which sentence is right?',
              replies: ['La sopa es fría.', 'La sopa está fría.', 'La sopa soy fría.'],
              right: 1,
              why: 'Cold is the soup’s state right now, so estar: la sopa está fría.',
            },
            {
              do: 'Catch a joke',
              ask: 'Joaquín laughs: “Mi hermana no es aburrida.” What does he mean?',
              replies: ['My sister is not boring', 'My sister is not bored', 'My sister is not tired'],
              right: 0,
              why: 'With ser, aburrida means boring. She is not a boring person. No está aburrida would mean she is not bored.',
            },
            { do: 'Hear his rule', see: 'He taps the table: “Con ser y estar, piensa: ¿qué es, o cómo está ahora?” Think: what is it, or how is it now?' },
          ],
          record: 'Describe someone you know in four sentences: two with ser and two with estar.',
          after: 'The pairs you just heard are the hardest part of ser and estar. The rest is practice.',
        },
      },
      { translate: { ask: 'Write in Spanish: I am tired.', accept: ['Estoy cansado.', 'estoy cansada'], hint: 'estar, yo form' } },
      { translate: { ask: 'Write in Spanish: She is tall.', accept: ['Ella es alta.', 'es alta'], hint: 'a trait: ser' } },
      { translate: { ask: 'Write in Spanish: The soup is cold.', accept: ['La sopa está fría.', 'la sopa esta fria'], hint: 'a state: estar' } },
      {
        listen: {
          text: 'Mi madre es alta, pero hoy está enferma.',
          ask: 'What does the speaker say about the speaker’s mother?',
          replies: ['She is a doctor, and she is tired', 'She is tall, but she is sick today', 'She is short, but she is happy today'],
          right: 1,
          why: 'Es alta is she is tall, a trait, and hoy está enferma is today she is sick, a passing state.',
        },
      },
      { note: { prompt: 'In your own words: how do you decide between ser and estar? Add one sentence of each.', example: 'Mi hermano es alto. Hoy está cansado.' } },
      { pause: '¿Preguntas? Any questions about ser and estar, or about adjectives? Ask me — hold V to talk, or type it.' },
      { say: 'You will get some wrong, even after years. Native speakers just know it. You will too, with practice and a little patience.' },
    ],
    recap: [
      'Ser says what something is: identity, job, origin, traits, time, whose and what it is made of.',
      'Estar says where it is and how it is right now: location, mood, health, a changing state.',
      'Adjectives agree in gender and number: alto, alta, altos, altas. Inteligente and joven keep one gender form.',
      'Some adjectives change meaning: ser aburrido is boring, estar aburrido is bored; ser listo is clever, estar listo is ready.',
    ],
    words: [
      { term: 'ser', means: 'to be (what it is)', say: 'sehr' },
      { term: 'estar', means: 'to be (where, how now)', say: 'ehs-TAHR' },
      { term: 'alto', means: 'tall', say: 'AHL-toh' },
      { term: 'simpático', means: 'nice, friendly', say: 'seem-PAH-tee-koh' },
      { term: 'joven', means: 'young', say: 'HOH-behn' },
      { term: 'cansado', means: 'tired', say: 'kahn-SAH-doh' },
      { term: 'enfermo', means: 'sick', say: 'ehn-FEHR-moh' },
      { term: 'contento', means: 'happy, pleased', say: 'kohn-TEHN-toh' },
      { term: 'triste', means: 'sad', say: 'TREES-teh' },
      { term: 'aburrido', means: 'boring (ser), bored (estar)', say: 'ah-boo-RREE-doh' },
      { term: 'listo', means: 'clever (ser), ready (estar)', say: 'LEES-toh' },
      { term: 'frío', means: 'cold', say: 'FREE-oh' },
    ],
    homework: {
      deed: 'Describe three people you know in Spanish with ser and estar',
      how: 'Choose three real people: a relative, a friend and a public figure. For each, write two sentences with ser (who they are, what they are like) and two with estar (where they are, how they feel today). Underline each verb and write why you chose it. Read them aloud.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'span104-4',
    title: 'Weather, seasons and comparing: más… que',
    minutes: 14,
    goals: [
      'Describe the weather with hace, llueve, nieva and está nublado',
      'Name the seasons and say what the weather is like in each',
      'Compare two things with más… que, menos… que and tan… como',
    ],
    steps: [
      {
        say: '¡Hola! Weather is the safest small talk in any language, and the comparing you learn here works for everything else too.',
        board: {
          title: 'SPAN 104 · Lesson 4: El tiempo',
          lines: [
            'The weather: hace, llueve, nieva',
            'The seasons and the months',
            'Temperature in Celsius',
            'Comparing: más… que, menos… que',
          ],
        },
      },
      {
        say: 'For most weather Spanish uses hace, literally it makes. Hace frío: it makes cold. A few use other verbs, so learn them as chunks.',
        board: {
          title: '¿Qué tiempo hace?',
          lines: [
            'Hace sol · hace calor · hace frío · hace viento',
            'Hace buen tiempo · hace mal tiempo',
            'Llueve = it rains · Nieva = it snows',
            'Está nublado · Hay niebla · Hay tormenta',
            '¿Qué tiempo hace hoy? = How is the weather today?',
          ],
        },
      },
      { phrase: { text: '¿Qué tiempo hace hoy? Hace sol y hace calor.', say: 'keh TYEHM-poh AH-seh OY? AH-seh SOHL ee AH-seh KAH-lohr', means: 'How is the weather today? It is sunny and hot.' } },
      { phrase: { text: 'Hoy llueve y hace frío.', say: 'oy YWEH-beh ee AH-seh FREE-oh', means: 'Today it rains and it is cold.' } },
      { speak: { text: 'Hoy hace mucho calor.', say: 'oy AH-seh MOO-choh kah-LOHR', means: 'Today it is very hot.' } },
      { say: 'With hace, very is mucho, since calor and frío are nouns. You may hear hace muy frío, but mucho is standard. Muy goes with adjectives: muy nublado.' },
      {
        check: {
          ask: 'It is freezing today. Which sentence says “It is very cold”?',
          replies: ['Es mucho frío.', 'Hace mucho frío.', 'Está mucho frío.'],
          right: 1,
          why: 'Frío is a noun after hace, so very is mucho: hace mucho frío. Está is not used for weather like this.',
        },
      },
      { say: 'A quick reaction is ¡Qué + the noun!: ¡Qué calor! ¡Qué frío! It means how hot, how cold. People say it all day long when the weather turns.' },
      { say: 'For how a person feels, Spanish does not use hace. A person has cold or heat: tengo frío, tengo calor. Hace frío is only the weather.' },
      {
        check: {
          ask: 'You are cold in a warm room because you are tired. Which fits you?',
          replies: ['Hace frío.', 'Soy frío.', 'Tengo frío.'],
          right: 2,
          why: 'A person has cold: tengo frío. Hace frío describes the weather, and soy frío would mean you are a cold person.',
        },
      },
      {
        say: 'Spanish speakers give temperatures in Celsius: hace veinticinco grados. Here is how Celsius lines up with Fahrenheit.',
        board: {
          title: 'Los grados',
          lines: [
            'Hace 25 grados. = It is 25 degrees (Celsius).',
            '0° = 32°F · 10° = 50°F · 20° = 68°F',
            '30° = 86°F · 40° = 104°F',
            'To convert: °C × 9 ÷ 5 + 32',
            'Más de treinta grados = more than 30 degrees',
          ],
        },
      },
      {
        say: 'Now the seasons. Say en before a season: en verano, en invierno. Months work the same way: en julio, en enero.',
        board: {
          title: 'Las estaciones',
          lines: [
            'la primavera · el verano · el otoño · el invierno',
            'en verano · en invierno = in summer, in winter',
            'En julio hace calor en Madrid.',
            'En Buenos Aires, julio es invierno.',
            'South of the equator the seasons are reversed.',
          ],
        },
      },
      { phrase: { text: 'En invierno hace frío y nieva.', say: 'ehn een-BYEHR-noh AH-seh FREE-oh ee NYEH-bah', means: 'In winter it is cold and it snows.' } },
      {
        say: 'Last, comparing. Más plus an adjective plus que means more than. Menos … que is less than, and tan … como is as … as.',
        board: {
          title: 'Comparar: más… que',
          lines: [
            'Madrid es más grande que Sevilla.',
            'En verano hace más calor que en invierno.',
            'menos … que = less than · tan … como = as … as',
            'Adjectives still agree: más caras que',
            'Before a number: más de veinte grados',
          ],
        },
      },
      { speak: { text: 'Madrid es más grande que Sevilla.', say: 'mah-DREED ehs mahs GRAHN-deh keh seh-BEE-yah', means: 'Madrid is bigger than Seville.' } },
      { say: 'Tan … como compares equals: mi hermano es tan alto como yo. My brother is as tall as I am. Notice que after más and como after tan.' },
      { speak: { text: 'En verano hace más calor que en invierno.', say: 'ehn beh-RAH-noh AH-seh mahs kah-LOHR keh ehn een-BYEHR-noh', means: 'In summer it is hotter than in winter.' } },
      { say: 'Four comparisons are special: mejor, better; peor, worse; mayor, older; and menor, younger. They never take más: mi hermana es mayor que yo.' },
      { phrase: { text: 'Mi hermana es mayor que yo.', say: 'mee ehr-MAH-nah ehs mah-YOHR keh YOH', means: 'My sister is older than me.' } },
      { say: 'To say the most, put el, la, los or las before más: la más barata, the cheapest. The adjective agrees with what you are comparing.' },
      { say: 'Two words for prices: caro, expensive, and barato, cheap. They agree: las fresas son caras, los tomates son baratos.' },
      {
        check: {
          ask: 'Which sentence says “It is more than thirty degrees”?',
          replies: ['Hace más de treinta grados.', 'Hace más que treinta grados.', 'Hace más como treinta grados.'],
          right: 0,
          why: 'Before a number, more than is más de. Más que is for comparing two things, as in más calor que ayer.',
        },
      },
      {
        lab: {
          title: 'Comparing at the market',
          at: 2,
          intro: 'Come to the market stall. Doña Carmen labeled her fruit, all by the kilo: tomatoes 3 euros, oranges 2, strawberries 5. Let us compare.',
          steps: [
            { do: 'Listen to Carmen', see: 'She says: “Las fresas son más caras que las naranjas.” Fresas is feminine plural, so caras. The strawberries cost 5 euros and the oranges 2.' },
            {
              do: 'Compare oranges and tomatoes',
              ask: 'Tomatoes cost 3 euros a kilo, oranges 2. Which sentence is true?',
              replies: ['Las naranjas son más baratas que los tomates.', 'Los tomates son más baratos que las naranjas.', 'Las naranjas son más caras que los tomates.'],
              right: 0,
              why: 'Oranges cost less, so they are more barato than the tomatoes. Baratas agrees with naranjas: feminine plural.',
            },
            {
              do: 'Find the most expensive',
              ask: 'Which fruit is “la más cara”?',
              replies: ['los tomates', 'las fresas', 'las naranjas'],
              right: 1,
              why: 'Strawberries cost the most, 5 euros a kilo. Fresas is feminine, so la más cara.',
            },
            {
              do: 'Compare tomatoes and strawberries',
              ask: 'Complete: “Los tomates son ___ caros que las fresas.”',
              replies: ['menos', 'más', 'tan'],
              right: 0,
              why: 'Tomatoes cost 3 and strawberries 5, so the tomatoes are less expensive: menos caros que las fresas.',
            },
            { do: 'Chat about the weather', see: 'Carmen fans herself: “Hoy hace mucho sol y hace más de treinta grados. ¡Qué calor!” It is hot, over thirty degrees.' },
          ],
          record: 'Write four comparisons about things you know: two with más… que, one with menos… que and one with tan… como.',
          after: 'Weather and comparing together make half of all small talk. Now you have both.',
        },
      },
      { translate: { ask: 'Write in Spanish: It is cold.', accept: ['Hace frío.', 'hace frio'], hint: 'hace + noun' } },
      { translate: { ask: 'Write in Spanish: It is raining.', accept: ['Llueve.', 'está lloviendo'], hint: 'one word' } },
      { translate: { ask: 'Write in Spanish: Madrid is bigger than Seville.', accept: ['Madrid es más grande que Sevilla.'], hint: 'más … que' } },
      { translate: { ask: 'Write in Spanish: I am hot.', accept: ['Tengo calor.'], hint: 'People have heat.' } },
      {
        listen: {
          text: 'Hoy hace mucho frío y nieva.',
          ask: 'What is the weather?',
          replies: ['Hot and sunny', 'Rainy and warm', 'Very cold and snowing'],
          right: 2,
          why: 'Hace mucho frío is very cold, and nieva is it snows.',
        },
      },
      { note: { prompt: 'In your own words: describe the weather in your town in each of the four seasons, in Spanish.', example: 'En verano hace calor. En invierno hace frío y nieva.' } },
      { pause: '¿Preguntas? Any questions about the weather, the seasons or comparing? Ask me — hold V to talk, or type it.' },
      { say: 'That finishes the first four classes. You can greet, order, ask the way, plan, and cope when something goes wrong. ¡Felicidades!' },
    ],
    recap: [
      'Most weather uses hace: hace sol, calor, frío, viento, buen tiempo. Llueve, nieva and está nublado are chunks. Very is mucho: hace mucho frío.',
      'People have heat and cold: tengo calor, tengo frío. Hace frío is only the weather.',
      'Más + adjective + que is more than, menos … que is less than, tan … como is as … as. Mejor, peor, mayor, menor are special.',
      'Before a number it is más de: más de treinta grados. Celsius: 0° is 32°F, 20° is 68°F, 30° is 86°F.',
    ],
    words: [
      { term: 'hace calor', means: 'it is hot', say: 'AH-seh kah-LOHR' },
      { term: 'hace frío', means: 'it is cold', say: 'AH-seh FREE-oh' },
      { term: 'hace sol', means: 'it is sunny', say: 'AH-seh SOHL' },
      { term: 'caro / barato', means: 'expensive / cheap', say: 'KAH-roh / bah-RAH-toh' },
      { term: 'llueve', means: 'it rains', say: 'YWEH-beh' },
      { term: 'nieva', means: 'it snows', say: 'NYEH-bah' },
      { term: 'está nublado', means: 'it is cloudy', say: 'ehs-TAH noo-BLAH-doh' },
      { term: 'la primavera', means: 'spring', say: 'lah pree-mah-BEH-rah' },
      { term: 'el verano', means: 'summer', say: 'ehl beh-RAH-noh' },
      { term: 'el otoño', means: 'autumn, fall', say: 'ehl oh-TOH-nyoh' },
      { term: 'el invierno', means: 'winter', say: 'ehl een-BYEHR-noh' },
      { term: 'más… que', means: 'more … than', say: 'MAHS … keh' },
      { term: 'menos… que', means: 'less … than', say: 'MEH-nohs … keh' },
      { term: 'mejor', means: 'better', say: 'meh-HOHR' },
    ],
    homework: {
      deed: 'Read a Spanish weather forecast and compare three cities in Spanish',
      how: 'Open the Spanish weather service’s forecast, AEMET, or any Spanish-language weather page. Choose three cities. For each, write the weather and the temperature in Spanish. Then write four comparisons: “En Madrid hace más frío que en Sevilla.” Say them aloud.',
      link: 'https://www.aemet.es',
    },
  },
];

export const EXAM = [
  {
    ask: 'The timetable says the train leaves at 18:45. What time is that?',
    replies: ['6:45 p.m.', '8:45 p.m.', '4:45 p.m.', '6:15 p.m.'],
    right: 0,
    why: 'Eighteen minus twelve is six, so 18:45 is 6:45 in the evening. In Spanish: las dieciocho cuarenta y cinco.',
  },
  {
    ask: 'You will return the way you came. Which ticket do you ask for?',
    replies: ['un billete de ida', 'un billete de ida y vuelta', 'un billete de llegada', 'un billete de andén'],
    right: 1,
    why: 'De ida y vuelta is a round trip. De ida is one way only.',
  },
  {
    ask: 'At the hotel desk the clerk asks “¿Para cuántas noches?” What does she want to know?',
    replies: ['How many guests', 'What time you arrive', 'How many nights you are staying', 'What your name is'],
    right: 2,
    why: 'Noches is nights. ¿Para cuántas noches? asks how many nights you will stay.',
  },
  {
    ask: 'Your feet hurt. Which sentence is correct?',
    replies: ['Me duele los pies.', 'Me duelen pies.', 'Me duelen los pies.', 'Tengo duelen los pies.'],
    right: 2,
    why: 'Pies is plural, so the verb is duelen, and a body part takes the article: me duelen los pies.',
  },
  {
    ask: 'The pharmacist says: “Una pastilla cada ocho horas, con comida.” How do you take it?',
    replies: ['One pill every eight hours, with food', 'Eight pills a day', 'One pill in the morning, before eating', 'One pill after eight meals'],
    right: 0,
    why: 'Cada ocho horas is every eight hours, and con comida is with food.',
  },
  {
    ask: 'Which sentence says you have a fever?',
    replies: ['Soy fiebre.', 'Estoy fiebre.', 'Hago fiebre.', 'Tengo fiebre.'],
    right: 3,
    why: 'Spanish says I have a fever: tengo fiebre. Soy and estoy do not go with a noun like fiebre.',
  },
  {
    ask: 'Fill the gaps: “Mi tío ___ médico, pero hoy ___ enfermo.”',
    replies: ['está / es', 'es / está', 'es / es', 'está / está'],
    right: 1,
    why: 'A job says what he is: es médico. Being sick today is a passing state: está enfermo.',
  },
  {
    ask: 'Your friend says: “Ana está aburrida.” What does that mean?',
    replies: ['Ana is boring.', 'Ana is clever.', 'Ana is ready.', 'Ana is bored right now.'],
    right: 3,
    why: 'With estar, aburrida describes how she is now: bored. Ana es aburrida would mean she is boring.',
  },
  {
    ask: 'It is 35 degrees Celsius and the sun is shining. Which sentence fits?',
    replies: ['Hace calor y hace sol.', 'Hace frío y llueve.', 'Está frío y hay sol.', 'Soy calor y hay sol.'],
    right: 0,
    why: 'Hot and sunny: hace calor y hace sol. Weather takes hace, not ser or estar.',
  },
  {
    ask: 'Which sentence is correct? Madrid is bigger than Seville.',
    replies: ['Madrid es más grande de Sevilla.', 'Madrid es grande más que Sevilla.', 'Madrid es tan grande que Sevilla.', 'Madrid es más grande que Sevilla.'],
    right: 3,
    why: 'More than is más … que: Madrid es más grande que Sevilla. Tan needs como, and de goes before a number.',
  },
];
