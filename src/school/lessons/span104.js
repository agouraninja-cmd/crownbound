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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'span104-5',
    title: 'Horarios en práctica: delays, changes, platforms',
    minutes: 13,
    goals: [
      'Read a departure board with times, platforms and delays',
      'Work out a new departure time and the length of a trip',
      'Ask about direct trains and changes, and say you may miss a train',
    ],
    steps: [
      {
        say: '¡Buenos días! In Unit 1 the trains ran on time. Today they do not. You will read a real board and fix the plan.',
        board: {
          title: 'SPAN 104 · Lesson 5: Horarios en práctica',
          lines: [
            'Read a departure board',
            'Add a delay, find the trip length',
            'Direct trains and changes',
            'Late people, delayed trains',
          ],
        },
      },
      {
        say: 'Here is a board like the one in a station. Read across: where it goes, when, which platform, and the status.',
        board: {
          title: 'El tablero de salidas',
          lines: [
            'Destino · Hora · Andén · Estado',
            'Sevilla · 09:15 · 4 · A tiempo',
            'Valencia · 10:40 · 2 · Retrasado 20 min',
            'Málaga · 11:05 · — · Cancelado',
            'Zaragoza · 12:30 · 6 · A tiempo',
          ],
        },
      },
      { say: 'A tiempo is on time. Retrasado is delayed, and the delay comes with con: sale con veinte minutos de retraso. Cancelado means it is not running.' },
      { phrase: { text: 'El tren a Valencia sale con veinte minutos de retraso.', say: 'ehl TREHN ah bah-LEHN-syah SAH-leh kohn BAYN-teh mee-NOO-tohs deh reh-TRAH-soh', means: 'The train to Valencia leaves twenty minutes late.' } },
      { say: 'Listen for the number in a delay. Veinte, quince and diez are the usual ones. Repeat it back: ¿Veinte minutos? That catches mishearing.' },
      {
        say: 'A delay moves the time forward. To add minutes in your head, count up to the next hour first, then add what is left.',
        board: {
          title: 'Hora + retraso = nueva hora',
          lines: [
            '10:40 + 20 min = 11:00 → las once',
            '17:50 + 35 min = 18:25 → las dieciocho veinticinco',
            'Count to the next hour first, then add the rest.',
            'Ahora sale a las once. = It now leaves at eleven.',
          ],
        },
      },
      {
        check: {
          ask: 'A train is due at 14:50 and is 25 minutes late. When does it leave?',
          replies: ['15:25', '15:15', '14:75'],
          right: 1,
          why: 'Ten minutes takes you to 15:00, and fifteen more makes 15:15. There is no 14:75: minutes stop at 59.',
        },
      },
      { say: 'In a station announcement the time is spoken fast: las catorce cincuenta. Write the digits as you hear them, then do the sum.' },
      { say: 'For the length of a trip, subtract. Sale a las nueve quince and llega a las once cuarenta y cinco: two hours and thirty minutes, dos horas y media.' },
      {
        solve: {
          title: 'How long is the trip?',
          prompt: 'A train leaves at 13:35 and arrives at 16:05. How many minutes does the trip last?',
          answer: 150,
          unit: 'minutes',
          hints: ['From 13:35 to 14:00 is 25 minutes.', 'From 14:00 to 16:05 is two hours and five minutes, which is 125 minutes. Add the two parts.'],
          solution: '13:35 to 14:00 is 25 minutes. 14:00 to 16:05 is 2 h 5 min, or 125 minutes. 25 + 125 = 150 minutes: dos horas y media.',
          after: 'Two and a half hours: dos horas y media. Counting to the hour first makes it easy.',
        },
      },
      {
        say: 'Not every trip is direct. A change is un transbordo. The clerk says tiene que cambiar, you must change. You say tengo que cambiar.',
        board: {
          title: 'Cambios y frecuencia',
          lines: [
            '¿Hay un tren directo? = Is there a direct train?',
            'Tiene que cambiar de tren en Madrid. = You must change.',
            'un transbordo = a change of trains',
            '¿Cada cuánto pasa el tren? = How often does it run?',
            'Hay un tren cada hora. = There is a train every hour.',
          ],
        },
      },
      { phrase: { text: '¿Hay un tren directo a Valencia?', say: 'ay oon TREHN dee-REHK-toh ah bah-LEHN-syah', means: 'Is there a direct train to Valencia?' } },
      { phrase: { text: 'Tengo que cambiar de tren en Madrid.', say: 'TEHN-goh keh kahm-BYAHR deh TREHN ehn mah-DREED', means: 'I have to change trains in Madrid.' } },
      { speak: { text: '¿Cada cuánto pasa el tren a Sevilla?', say: 'KAH-dah KWAHN-toh PAH-sah ehl TREHN ah seh-BEE-yah', means: 'How often does the train to Seville run?' } },
      {
        check: {
          ask: 'The clerk says “Tiene que cambiar de tren en Madrid.” What must you do?',
          replies: ['Wait for a direct train', 'Buy a ticket to Madrid', 'Change trains in Madrid'],
          right: 2,
          why: 'Tiene que is the polite you form of tener que, must. Cambiar de tren is to change trains, so you change in Madrid.',
        },
      },
      {
        say: 'Two small traps. Tarde means late for a person, and it also means afternoon. A train is not tarde: it is retrasado.',
        board: {
          title: 'Tarde, retrasado, perder',
          lines: [
            'Llego tarde. = I arrive late.',
            'El tren está retrasado. = The train is delayed.',
            'por la tarde = in the afternoon',
            '¡Voy a perder el tren! = I am going to miss the train!',
          ],
        },
      },
      { speak: { text: '¡Voy a perder el tren!', say: 'boy ah pehr-DEHR ehl TREHN', means: 'I am going to miss the train!' } },
      {
        check: {
          ask: 'The board shows “Málaga · 11:05 · Cancelado.” What do you ask the clerk?',
          replies: ['¿A qué hora llega a Valencia?', '¿Qué andén es?', '¿Cuál es el próximo tren a Málaga?'],
          right: 2,
          why: 'Cancelado means the train is not running. The useful question is which one is next: ¿cuál es el próximo tren?',
        },
      },
      { say: 'Check your own work in three steps. Read the hour. Do the sum in your head. Then say the new time aloud in Spanish words.' },
      { say: 'Say the new time as a full sentence: sale a las once. It shows the clerk what you understood, and you can be corrected on the spot.' },
      { note: { prompt: 'Write three departures in Spanish words, one with a delay added.', example: 'Sale a las trece quince. Con retraso: a las trece cuarenta.' } },
      { say: 'Two more phrases help in a crowd. Perdone, ¿es este el andén cuatro? and ¿Puede repetir el andén? Both are polite and short.' },
      { phrase: { text: 'Perdone, ¿es este el andén cuatro?', say: 'pehr-DOH-neh, ehs EHS-teh ehl ahn-DEHN KWAH-troh', means: 'Excuse me, is this platform four?' } },
      { speak: { text: '¿Puede repetir el andén, por favor?', say: 'PWEH-deh reh-peh-TEER ehl ahn-DEHN, pohr fah-BOHR', means: 'Can you repeat the platform, please?' } },
      { pause: '¿Preguntas? Any questions about delays, changes or the 24-hour clock? Ask me — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Reading the departure board',
          at: 0,
          intro: 'Come to the demonstration table. The brass board is flipping its cards. Read it like a traveler with a train to catch.',
          steps: [
            { do: 'Read the board', see: 'The cards click over: Valencia 10:40, andén 2, retrasado 20 minutos. Málaga 11:05, cancelado. Zaragoza 12:30, andén 6, a tiempo.' },
            {
              do: 'Find your new time',
              ask: 'You are going to Valencia. When does the train now leave?',
              replies: ['10:20', '11:00', '11:40'],
              right: 1,
              why: '10:40 plus twenty minutes is 11:00, las once.',
            },
            {
              do: 'Handle the cancelled train',
              ask: 'Málaga is cancelado. Which question helps?',
              replies: ['¿Cuál es el próximo tren a Málaga?', '¿Hay un tren directo a Valencia?', '¿Para cuántas noches?'],
              right: 0,
              why: 'Próximo is next. After a cancellation you ask which train is next.',
            },
            { do: 'Say your platform', see: 'The clerk points: “Zaragoza, del andén seis.” You answer: “Del andén seis, gracias.” Repeating a number back is the best check there is.' },
          ],
          record: 'Write the clerk’s answer and your reply in Spanish, with the new time and the platform.',
          after: 'You read a board and rescued a trip. Real stations are only louder.',
        },
      },
      { translate: { ask: 'Write in Spanish: Is there a direct train to Valencia?', accept: ['¿Hay un tren directo a Valencia?', 'hay un tren directo a valencia'], hint: '¿Hay un …' } },
      { translate: { ask: 'Write in Spanish: I have to change trains in Madrid.', accept: ['Tengo que cambiar de tren en Madrid.', 'tengo que hacer transbordo en madrid'], hint: 'tener que + infinitive' } },
      {
        listen: {
          text: 'El tren a Zaragoza sale con diez minutos de retraso.',
          ask: 'What is the news?',
          replies: ['The train to Zaragoza is ten minutes late', 'The train to Zaragoza is cancelled', 'The train to Zaragoza leaves at 10:10'],
          right: 0,
          why: 'Con diez minutos de retraso is ten minutes late. Retraso is the delay.',
        },
      },
    ],
    recap: [
      'A board gives destino, hora, andén and estado: a tiempo, retrasado or cancelado.',
      'A delay moves the time forward: count to the next hour, then add the rest. The length of a trip is a subtraction.',
      'Ask ¿hay un tren directo?, say tengo que cambiar de tren, and after a cancellation ask ¿cuál es el próximo tren?',
      'A person is late, llego tarde. A train is delayed, está retrasado. ¡Voy a perder el tren! is I will miss it.',
    ],
    words: [
      { term: 'a tiempo', means: 'on time', say: 'ah TYEHM-poh' },
      { term: 'retrasado', means: 'delayed', say: 'reh-trah-SAH-doh' },
      { term: 'el retraso', means: 'the delay', say: 'ehl reh-TRAH-soh' },
      { term: 'cancelado', means: 'cancelled', say: 'kahn-seh-LAH-doh' },
      { term: 'directo', means: 'direct', say: 'dee-REHK-toh' },
      { term: 'el transbordo', means: 'the change (of trains)', say: 'ehl trahns-BOHR-doh' },
      { term: 'cambiar de tren', means: 'to change trains', say: 'kahm-BYAHR deh TREHN' },
      { term: 'el próximo', means: 'the next one', say: 'ehl PROHK-see-moh' },
      { term: 'perder', means: 'to miss, to lose', say: 'pehr-DEHR' },
      { term: 'tarde', means: 'late, afternoon', say: 'TAHR-deh' },
    ],
    homework: {
      deed: 'Read a real Spanish timetable: add a delay and find a trip length',
      how: '1. Open the Spanish page of a rail or bus company, such as Renfe in Spain. 2. Choose a route and write down three departures with their arrival times. 3. For each, write the trip length in minutes and then as hours and minutes in Spanish. 4. Pretend the second train is 25 minutes late and write its new time in Spanish words. 5. Say all three answers aloud once.',
      link: 'https://www.renfe.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'span104-6',
    title: 'Síntomas en práctica: how long, how bad, since when',
    minutes: 13,
    goals: [
      'Say how long you have had a symptom with desde hace and desde',
      'Answer a pharmacist’s usual questions about fever, medicines and allergies',
      'Avoid the false friends that cause real mix-ups',
    ],
    steps: [
      {
        say: '¡Hola! In Unit 1 you said what hurts. A pharmacist needs more: how long, how bad, and a few safety questions. Today you answer all of them.',
        board: {
          title: 'SPAN 104 · Lesson 6: Síntomas en práctica',
          lines: [
            'How long: desde hace, desde',
            'How bad: mucho, un poco, más de noche',
            'The pharmacist’s questions',
            'False friends to avoid',
          ],
        },
      },
      {
        say: 'Desde hace plus a length of time means for. Desde plus a starting point means since. The verb stays in the present.',
        board: {
          title: 'Desde hace · desde',
          lines: [
            'Tengo tos desde hace dos días. = for two days',
            'Me duele la garganta desde ayer. = since yesterday',
            'Estoy mareado desde hace una hora.',
            'desde hace + a length · desde + a starting point',
            '¿Desde cuándo? = Since when? How long?',
          ],
        },
      },
      { say: 'Notice tengo, not tuve. Spanish says I have a cough for two days, where English says I have had one. The present tense is right.' },
      { say: 'Hook: desde hace takes a length of time, like dos días. A starting point, like ayer or las ocho, takes plain desde.' },
      { phrase: { text: 'Tengo tos desde hace dos días.', say: 'TEHN-goh TOHS DEHS-deh AH-seh dohs DEE-ahs', means: 'I have had a cough for two days.' } },
      { phrase: { text: 'Me duele la garganta desde ayer.', say: 'meh DWEH-leh lah gahr-GAHN-tah DEHS-deh ah-YEHR', means: 'My throat has hurt since yesterday.' } },
      {
        check: {
          ask: 'You have had a headache since this morning. Which sentence fits?',
          replies: ['Tengo dolor de cabeza desde hace esta mañana.', 'Tuve dolor de cabeza desde esta mañana.', 'Tengo dolor de cabeza desde esta mañana.'],
          right: 2,
          why: 'Desde plus a starting point: desde esta mañana. Desde hace needs a length of time, such as dos horas, and the verb stays in the present.',
        },
      },
      {
        say: 'Now how bad. Mucho is a lot and un poco is a little. You can also say when it is worse, with más.',
        board: {
          title: 'Cuánto duele',
          lines: [
            'Me duele mucho. = It hurts a lot.',
            'Me duele un poco. = It hurts a little.',
            'Me duele más por la noche. = It hurts more at night.',
            'No me duele nada. = It does not hurt at all.',
            'un dolor fuerte · un dolor leve = a strong · a mild pain',
          ],
        },
      },
      { speak: { text: 'Me duele un poco, pero no tengo fiebre.', say: 'meh DWEH-leh oon POH-koh, PEH-roh noh TEHN-goh FYEH-breh', means: 'It hurts a little, but I do not have a fever.' } },
      { say: 'Point as you speak. Aquí is here: me duele aquí. A pharmacist across a counter understands a finger and one word perfectly.' },
      {
        say: 'The pharmacist uses usted, the polite you: tiene, toma. You answer with yo: tengo, tomo. Tomar is regular: tomo, tomas, toma.',
        board: {
          title: 'Las preguntas del farmacéutico',
          lines: [
            '¿Qué le pasa? = What is the matter?',
            '¿Desde cuándo tiene los síntomas?',
            '¿Tiene fiebre? · ¿Toma algún medicamento?',
            '¿Es alérgico/a a algo?',
            'No tomo ningún medicamento. · Soy alérgica a la penicilina.',
          ],
        },
      },
      { speak: { text: 'No, no tomo ningún medicamento.', say: 'noh, noh TOH-moh neen-GOON meh-dee-kah-MEHN-toh', means: 'No, I do not take any medicine.' } },
      { say: 'If you do not understand a question, say no entiendo and ask for it slowly. Both are polite, and nobody minds.' },
      { phrase: { text: '¿Puede hablar más despacio, por favor?', say: 'PWEH-deh ah-BLAHR mahs dehs-PAH-syoh, pohr fah-BOHR', means: 'Can you speak more slowly, please?' } },
      {
        check: {
          ask: 'The pharmacist asks “¿Toma algún medicamento?” What does she want to know?',
          replies: ['Whether you have an allergy', 'Whether you take any medicine', 'Whether you have a prescription'],
          right: 1,
          why: 'Toma comes from tomar, to take. Algún medicamento is any medicine. Allergies are ¿Es alérgico a algo?',
        },
      },
      {
        say: 'Then she tells you how to take it. Learn the pattern: how often, for how long, and with or without food.',
        board: {
          title: 'Cómo tomarlo',
          lines: [
            'cada ocho horas = every eight hours',
            'tres veces al día = three times a day',
            'antes de comer · después de comer · con comida',
            'durante tres días = for three days',
            'máximo cuatro al día = four a day at most',
          ],
        },
      },
      {
        solve: {
          title: 'Reading a dose',
          prompt: 'The label says: “Una pastilla cada seis horas durante tres días.” How many pills do you take in all?',
          answer: 12,
          unit: 'pills',
          hints: ['Every six hours means 24 ÷ 6 doses in a day.', 'That is 4 pills a day, for 3 days.'],
          solution: '24 ÷ 6 = 4 pills a day. 4 pills × 3 days = 12 pills in all.',
          after: 'Twelve. Always follow the label and your pharmacist, not only my arithmetic.',
        },
      },
      { speak: { text: 'Sí, soy alérgica a la penicilina.', say: 'see, soy ah-LEHR-hee-kah ah lah peh-nee-see-LEE-nah', means: 'Yes, I am allergic to penicillin.' } },
      { say: 'Doses are the one place to be exact. If a number is unclear, ask the pharmacist to write it down.' },
      { phrase: { text: '¿Me lo puede escribir, por favor?', say: 'meh loh PWEH-deh ehs-kree-BEER, pohr fah-BOHR', means: 'Can you write it down for me, please?' } },
      {
        say: 'Last, the false friends. Some Spanish words look English and mean something else. A mix-up in a pharmacy is more than a joke.',
        board: {
          title: 'Falsos amigos',
          lines: [
            'embarazada = pregnant, not embarrassed',
            'Embarrassed: tengo vergüenza · estoy avergonzado/a',
            'constipado (Spain) = has a head cold',
            'Constipation: estreñimiento',
            'Estoy caliente can mean something else. Say tengo calor.',
          ],
        },
      },
      {
        check: {
          ask: 'A friend says “Estoy embarazada.” What does she mean?',
          replies: ['She is embarrassed', 'She is tired', 'She is pregnant'],
          right: 2,
          why: 'Embarazada means pregnant. To say embarrassed, use tengo vergüenza or estoy avergonzada.',
        },
      },
      { say: 'Check yourself before you talk to a real person. Does the body part have its article? Does the verb match? Is it desde or desde hace?' },
      { explain: { ask: 'Explain the difference between desde and desde hace, with one example of each.', look: ['since', 'length', 'present'], model: 'Desde plus a starting point means since: desde ayer. Desde hace plus a length of time means for: desde hace dos días. Both use the present tense: tengo tos.' } },
      { pause: '¿Preguntas? Any questions about desde hace, doses or false friends? Ask me — hold V to talk, or type it.' },
      {
        lab: {
          title: 'The pharmacist’s questions',
          at: 0,
          intro: 'Come to the pharmacy counter. I am the pharmacist and you have a bad cold. Answer in Spanish, with how long and how bad.',
          steps: [
            { do: 'Hear the questions', see: 'She asks: “¿Qué le pasa? ¿Desde cuándo? ¿Tiene fiebre?” That is what, since when, and fever.' },
            {
              do: 'Say how long',
              ask: 'You have had a cough for three days. What do you say?',
              replies: ['Tengo tos desde tres días.', 'Tuve tos desde hace tres días.', 'Tengo tos desde hace tres días.'],
              right: 2,
              why: 'Desde hace plus a length of time, with the verb in the present.',
            },
            {
              do: 'Answer about medicine',
              ask: 'She asks “¿Toma algún medicamento?” You take none. What do you say?',
              replies: ['No tomo ningún medicamento.', 'Tengo ningún medicamento.', 'No soy medicamento.'],
              right: 0,
              why: 'Tomo is I take, and ningún is no, not any. No tomo ningún medicamento means I do not take any medicine.',
            },
            { do: 'Understand the dose', see: 'She writes on the box: “Una cada ocho horas, con comida, máximo tres al día.” One every eight hours, with food, three a day at most.' },
          ],
          record: 'Write the pharmacist’s three questions and your three answers in Spanish.',
          after: 'You gave what, how long and how bad. A pharmacist can help from that, in any Spanish-speaking country.',
        },
      },
      { translate: { ask: 'Write in Spanish: I have had a fever for two days.', accept: ['Tengo fiebre desde hace dos días.', 'Hace dos días que tengo fiebre.'], hint: 'desde hace + a length' } },
      { translate: { ask: 'Write in Spanish: My stomach hurts a lot.', accept: ['Me duele mucho el estómago.', 'Me duele el estómago mucho'], hint: 'me duele + article' } },
      {
        listen: {
          text: 'Tengo tos desde hace una semana.',
          ask: 'How long has she had the cough?',
          replies: ['Since yesterday', 'For a week', 'For a day'],
          right: 1,
          why: 'Desde hace una semana is for a week. Semana is week.',
        },
      },
    ],
    recap: [
      'Desde hace + a length means for, and desde + a starting point means since. The verb stays in the present: tengo tos desde hace dos días.',
      'Say how bad with mucho, un poco and más por la noche. The pharmacist asks ¿desde cuándo?, ¿tiene fiebre?, ¿toma algún medicamento?',
      'Doses: cada ocho horas, tres veces al día, con comida. Work out the total, and follow the label.',
      'Embarazada means pregnant. Say tengo calor, never estoy caliente.',
    ],
    words: [
      { term: 'desde hace', means: 'for (a length of time)', say: 'DEHS-deh AH-seh' },
      { term: 'desde', means: 'since', say: 'DEHS-deh' },
      { term: 'el farmacéutico', means: 'the pharmacist', say: 'ehl fahr-mah-SEH-oo-tee-koh' },
      { term: 'el medicamento', means: 'the medicine', say: 'ehl meh-dee-kah-MEHN-toh' },
      { term: 'la alergia', means: 'the allergy', say: 'lah ah-LEHR-hyah' },
      { term: 'tres veces al día', means: 'three times a day', say: 'trehs BEH-sehs ahl DEE-ah' },
      { term: 'un poco', means: 'a little', say: 'oon POH-koh' },
      { term: 'embarazada', means: 'pregnant', say: 'ehm-bah-rah-SAH-dah' },
      { term: 'la vergüenza', means: 'embarrassment, shame', say: 'lah behr-GWEHN-sah' },
    ],
    homework: {
      deed: 'Write a pharmacy script in Spanish for an imaginary cold and read it aloud',
      how: '1. Imagine a cold: sore throat, a cough for three days, no fever. 2. Write what you would say in Spanish, with how long and how bad, in four or five sentences. 3. Write the pharmacist’s four questions and your answers. 4. Look up two dose words you are unsure of in a Spanish-English dictionary and add them. 5. Read the whole script aloud twice and keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'span104-7',
    title: 'Ser o estar en práctica: choose the verb, catch the slip',
    minutes: 13,
    goals: [
      'Choose ser or estar on new sentences with a quick two-part test',
      'Use estar with -ando or -iendo to say what is happening now',
      'Catch the pairs that change meaning, like estar abierto and ser seguro',
    ],
    steps: [
      {
        say: '¡Buenos días! In Lesson 3 you learned the idea. Today you use it fast, on new sentences, and learn to catch your own slips.',
        board: {
          title: 'SPAN 104 · Lesson 7: Ser o estar en práctica',
          lines: [
            'A two-part test',
            'Estar + -ando / -iendo: right now',
            'Words that change meaning',
            'Catching your own slips',
          ],
        },
      },
      {
        say: 'Use a two-part test. Does the sentence say what something is, who, from where, whose, or the time? That is ser. Where it is or how it is now? Estar.',
        board: {
          title: 'La prueba de dos preguntas',
          lines: [
            'SER: what, who, from where, whose, made of, the time',
            'ESTAR: where it is, how it is now, feelings, health',
            'El museo es grande. (what it is like)',
            'El museo está cerrado. (how it is today)',
            'Mi casa es de madera. · Mi casa está lejos.',
          ],
        },
      },
      { say: 'One trap from Lesson 3: an event takes ser. La estación está en el centro, a place. La reunión es en el centro, an event.' },
      { say: 'Same place, different verb: la fiesta es aquí, but el hotel está aquí. The party is an event, the hotel is a thing.' },
      {
        check: {
          ask: 'Fill the gap: “La reunión ___ en el hotel” (the meeting takes place at the hotel).',
          replies: ['está', 'es', 'son'],
          right: 1,
          why: 'An event takes ser for where it happens: la reunión es en el hotel. A building or object would take estar.',
        },
      },
      {
        say: 'Estar also pairs with a verb ending: -ando for -ar verbs and -iendo for -er and -ir verbs. It says what is happening right now.',
        board: {
          title: 'Estar + -ando / -iendo',
          lines: [
            'esperar → esperando · hablar → hablando',
            'comer → comiendo · salir → saliendo',
            'Estoy esperando el tren. = I am waiting for the train.',
            'El tren está llegando. = The train is arriving now.',
            'Está lloviendo. = It is raining right now.',
          ],
        },
      },
      { phrase: { text: 'Estoy esperando el tren.', say: 'ehs-TOY ehs-peh-RAHN-doh ehl TREHN', means: 'I am waiting for the train.' } },
      { phrase: { text: 'Estamos comiendo en el café.', say: 'ehs-TAH-mohs koh-MYEHN-doh ehn ehl kah-FEH', means: 'We are eating at the café.' } },
      { say: 'For -er and -ir verbs it is -iendo. Beber is bebiendo and escribir is escribiendo. These regular ones cover what you need today.' },
      { speak: { text: 'El tren está llegando al andén.', say: 'ehl TREHN ehs-TAH yeh-GAHN-doh ahl ahn-DEHN', means: 'The train is arriving at the platform.' } },
      { say: 'You will hear this in a station: estamos llegando a Sevilla. We are arriving. When you hear it, gather your bag.' },
      { phrase: { text: 'Estamos llegando a Sevilla.', say: 'ehs-TAH-mohs yeh-GAHN-doh ah seh-BEE-yah', means: 'We are arriving in Seville.' } },
      { speak: { text: 'La estación está cerca del hotel.', say: 'lah ehs-tah-SYOHN ehs-TAH SEHR-kah dehl oh-TEHL', means: 'The station is near the hotel.' } },
      {
        check: {
          ask: 'You are waiting for a friend right now. Which sentence says so?',
          replies: ['Soy esperando a mi amigo.', 'Estoy esperando a mi amigo.', 'Estoy espero a mi amigo.'],
          right: 1,
          why: 'Right now takes estar plus -ando: estoy esperando. Soy never goes with -ando, and espero cannot follow estoy.',
        },
      },
      {
        say: 'Some adjectives change meaning with the verb. These show up at stations, hotels and restaurants all the time.',
        board: {
          title: 'Dos verbos, dos significados',
          lines: [
            'Es abierto = open-minded · Está abierto = it is open',
            'La farmacia está abierta hasta las nueve.',
            'Es seguro = it is safe · Estoy seguro = I am sure',
            'Mi tío es rico = he is rich · La sopa está rica = tasty',
            'Es listo = clever · Está listo = ready',
          ],
        },
      },
      { phrase: { text: 'La farmacia está abierta hasta las nueve.', say: 'lah fahr-MAH-syah ehs-TAH ah-BYEHR-tah AHS-tah lahs NWEH-beh', means: 'The pharmacy is open until nine.' } },
      { say: 'Estar cerrado is the opposite: closed right now. You will see Cerrado on doors and hear ¿Está abierto? asked about every shop.' },
      { speak: { text: 'Estoy seguro de que sale a las diez.', say: 'ehs-TOY seh-GOO-roh deh keh SAH-leh ah lahs DYEHS', means: 'I am sure it leaves at ten.' } },
      { say: 'Seguro is a good one for travelers. ¿Es seguro el agua? asks if the water is safe. ¿Estás seguro? asks if you are sure.' },
      {
        check: {
          ask: 'Which sentence says the soup tastes good?',
          replies: ['La sopa es rica.', 'La sopa está rica.', 'La sopa tiene rica.'],
          right: 1,
          why: 'With food, estar rica says it tastes good right now. Es rico about a person means rich.',
        },
      },
      { say: 'Here is a trick for your own slips. Add “right now” to the sentence. If it still makes sense, use estar. If it sounds odd, use ser.' },
      { say: 'She is tired right now: makes sense, so está cansada. She is a doctor right now: odd, so es médica. The trick catches most slips.' },
      { explain: { ask: 'Explain how you decide between ser and estar on a new sentence.', look: ['what', 'where', 'now'], model: 'Ask whether the sentence says what something is, who, from where or what time it is: ser. If it says where it is or how it is right now, use estar. Adding “right now” also helps.' } },
      { pause: '¿Preguntas? Any questions about ser, estar or the verbs that change meaning? Ask me — hold V to talk, or type it.' },
      {
        solve: {
          title: 'Ser or estar?',
          prompt: 'Which verb fits the gap: “Mis padres son de Ohio, pero hoy ___ en Madrid”? Type ser or estar.',
          answer: 'estar',
          accept: ['están', 'estan', 'esta', 'está'],
          hints: ['Where people are right now is a location.', 'Locations of people and things use estar.'],
          solution: 'The parents’ origin is ser: son de Ohio. Where they are today is a location, so estar: hoy están en Madrid.',
          after: 'Están en Madrid. Origin is ser, location is estar.',
        },
      },
      {
        lab: {
          title: 'Joaquín’s slate',
          at: 1,
          intro: 'Come to the café table. Joaquín chalks the day’s notes on a slate, and some of his sentences hide a slip. Find it.',
          steps: [
            { do: 'Read the slate', see: 'It says: “La terraza está abierta. La sopa está rica. El camarero es de Sevilla. Hoy Joaquín es cansado.”' },
            {
              do: 'Check the terrace',
              ask: 'Why does he say “La terraza está abierta”?',
              replies: ['Abierta is a person', 'It is open right now, a state', 'A terrace is made of wood'],
              right: 1,
              why: 'Whether it is open is how it is today, a state, so estar.',
            },
            {
              do: 'Check the waiter',
              ask: 'Why does he say “El camarero es de Sevilla”?',
              replies: ['Because he is tired', 'Because it is an event', 'Because origin is what someone is'],
              right: 2,
              why: 'Where someone is from is origin, which is ser.',
            },
            {
              do: 'Fix the slip',
              ask: 'Which version of the last sentence is correct?',
              replies: ['Hoy Joaquín está cansado.', 'Hoy Joaquín tiene cansado.', 'Hoy Joaquín es cansado.'],
              right: 0,
              why: 'Tired is a passing state, so estar: está cansado. With ser, es cansado would mean he is a tiring person.',
            },
          ],
          record: 'Write six sentences about your own café: three with ser and three with estar.',
          after: 'You caught the slip. Reading your own sentences with “right now” will catch yours too.',
        },
      },
      { translate: { ask: 'Write in Spanish: I am waiting for the train.', accept: ['Estoy esperando el tren.'], hint: 'estar + -ando' } },
      { translate: { ask: 'Write in Spanish: The pharmacy is open.', accept: ['La farmacia está abierta.'], hint: 'abierta agrees with farmacia' } },
      {
        listen: {
          text: 'La estación está cerrada hoy, pero el hotel es muy grande.',
          ask: 'What does she say about the station?',
          replies: ['It is closed today', 'It is very big', 'It is far away'],
          right: 0,
          why: 'Está cerrada hoy is it is closed today. The hotel is the big one.',
        },
      },
    ],
    recap: [
      'Test a sentence: what, who, from where, whose, the time or an event is ser. Where it is, how it is now, feelings and health are estar.',
      'Estar + -ando or -iendo says what is happening right now: estoy esperando, está llegando.',
      'Some words change with the verb: es abierto and está abierto, es seguro and estoy seguro, es rico and está rica.',
      'Add “right now” to your own sentence. If it still works, use estar.',
    ],
    words: [
      { term: 'abierto/a', means: 'open', say: 'ah-BYEHR-toh' },
      { term: 'cerrado/a', means: 'closed', say: 'seh-RRAH-doh' },
      { term: 'seguro/a', means: 'sure, safe', say: 'seh-GOO-roh' },
      { term: 'rico/a', means: 'rich, tasty', say: 'RREE-koh' },
      { term: 'listo/a', means: 'clever, ready', say: 'LEES-toh' },
      { term: 'esperar', means: 'to wait for', say: 'ehs-peh-RAHR' },
      { term: 'lejos', means: 'far', say: 'LEH-hohs' },
      { term: 'cerca', means: 'near', say: 'SEHR-kah' },
    ],
    homework: {
      deed: 'Describe a real place in ten Spanish sentences and mark ser or estar',
      how: '1. Choose a place you know well: your kitchen, a café, your campus library. 2. Write ten sentences about it in Spanish: five with ser and five with estar. 3. Include at least one with -ando or -iendo, such as está lloviendo or estoy estudiando. 4. Next to each verb, write in brackets why you chose it. 5. Read it aloud and fix one sentence you are unsure of.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'span104-8',
    title: 'El tiempo en práctica: forecasts and what to pack',
    minutes: 13,
    goals: [
      'Read a Spanish forecast: máxima, mínima and the chance of rain',
      'Say what the weather will do with va a, and what to pack with si',
      'Compare two cities from a forecast',
    ],
    steps: [
      {
        say: '¡Hola! You can describe the weather. Today you read a forecast the way a traveler does, and decide what to put in the bag.',
        board: {
          title: 'SPAN 104 · Lesson 8: El tiempo en práctica',
          lines: [
            'Reading a forecast',
            'Celsius to Fahrenheit',
            'Va a + infinitive',
            'What to pack: si llueve…',
          ],
        },
      },
      {
        say: 'A forecast is the same few words every day. Learn to scan for the high, the low and the chance of rain.',
        board: {
          title: 'El pronóstico',
          lines: [
            'Máxima: 28 grados · Mínima: 16 grados',
            'Probabilidad de lluvia: 70 %',
            'por la mañana · por la tarde · por la noche',
            'cielo despejado = clear sky',
            'cielos nubosos = cloudy skies',
          ],
        },
      },
      { say: 'Máxima is the high and mínima is the low. Say 70 % as setenta por ciento. You know the numbers from SPAN 103.' },
      { phrase: { text: 'La máxima es de veintiocho grados.', say: 'lah MAHK-see-mah ehs deh bayn-tee-OH-choh GRAH-dohs', means: 'The high is twenty-eight degrees.' } },
      { phrase: { text: 'Hay un setenta por ciento de probabilidad de lluvia.', say: 'ay oon seh-TEHN-tah pohr SYEHN-toh deh proh-bah-bee-lee-DAHD deh YOO-byah', means: 'There is a seventy percent chance of rain.' } },
      { say: 'A forecast also names wind and sky. Viento fuerte is strong wind, and cielo despejado means no clouds at all.' },
      { say: 'You will not always convert exactly. Twenty degrees is 68 and thirty is 86: keep those two in your head, and the rest falls between them.' },
      {
        solve: {
          title: 'Celsius to Fahrenheit',
          prompt: 'The forecast says the high is 28 degrees Celsius. What is that in degrees Fahrenheit? Use °C × 9 ÷ 5 + 32.',
          answer: 82.4,
          tolerance: 0.5,
          unit: '°F',
          hints: ['28 × 9 = 252. Then divide by 5.', '252 ÷ 5 = 50.4. Then add 32.'],
          solution: '28 × 9 = 252. 252 ÷ 5 = 50.4. 50.4 + 32 = 82.4°F, a warm summer day.',
          after: 'About 82°F. Celsius first, and the number makes sense.',
        },
      },
      {
        say: 'To say what the weather will do, use ir a plus an infinitive, from SPAN 103. The verb ir does the work, and the weather word follows.',
        board: {
          title: 'Va a + infinitivo',
          lines: [
            'Mañana va a llover. = It is going to rain tomorrow.',
            'Va a hacer frío por la noche.',
            'Va a haber tormenta. = There will be a storm.',
            'Esta tarde va a estar nublado.',
            'El sábado va a hacer sol.',
          ],
        },
      },
      { phrase: { text: 'Mañana va a llover por la tarde.', say: 'mah-NYAH-nah bah ah yoh-BEHR pohr lah TAHR-deh', means: 'Tomorrow it will rain in the afternoon.' } },
      { speak: { text: 'Esta noche va a hacer frío.', say: 'EHS-tah NOH-cheh bah ah ah-SEHR FREE-oh', means: 'Tonight it is going to be cold.' } },
      { speak: { text: 'El sábado va a hacer sol.', say: 'ehl SAH-bah-doh bah ah ah-SEHR SOHL', means: 'On Saturday it will be sunny.' } },
      { say: 'Notice va a hacer for weather. Hacer stays, because hace frío uses it. The only change is the first verb, ir.' },
      {
        check: {
          ask: 'Which sentence says “It is going to be hot tomorrow”?',
          replies: ['Mañana hace a calor.', 'Mañana va a ser calor.', 'Mañana va a hacer calor.'],
          right: 2,
          why: 'Weather takes hacer, so after va a it is hacer calor. Ser is not used for weather.',
        },
      },
      {
        say: 'Now what to pack. Si plus the present, then the present: si llueve, necesito un paraguas. If it rains, I need an umbrella.',
        board: {
          title: 'Qué llevar',
          lines: [
            'un paraguas = an umbrella · una chaqueta = a jacket',
            'unas gafas de sol = sunglasses · una gorra = a cap',
            'un abrigo = a coat · unas botas = boots',
            'Si llueve, necesito un paraguas.',
            'Si hace frío, necesito un abrigo.',
          ],
        },
      },
      { phrase: { text: 'Si llueve, necesito un paraguas.', say: 'see YWEH-beh neh-seh-SEE-toh oon pah-RAH-gwahs', means: 'If it rains, I need an umbrella.' } },
      { say: 'Si can start either half: necesito un paraguas si llueve. The order of the two halves does not change the meaning.' },
      { speak: { text: 'Si hace sol, necesito gafas de sol.', say: 'see AH-seh SOHL, neh-seh-SEE-toh GAH-fahs deh SOHL', means: 'If it is sunny, I need sunglasses.' } },
      {
        check: {
          ask: 'The forecast says “Mínima de cinco grados, viento del norte.” What should you pack?',
          replies: ['Sunglasses only', 'A warm jacket', 'A swimsuit'],
          right: 1,
          why: 'Five degrees Celsius is 41°F, and a north wind feels colder. You need something warm.',
        },
      },
      {
        say: 'A few slips to avoid. These are the ones learners repeat, and each fix is a short rule.',
        board: {
          title: 'Errores comunes',
          lines: [
            'Not hace 70 %: hay un 70 % de probabilidad de lluvia.',
            'El tiempo = weather and time: context tells you which.',
            'Hace calor, never está calor. Tengo calor for you.',
            'Más de + number · más que + thing compared',
            'Celsius first: 28° is warm, 28°F is freezing.',
          ],
        },
      },
      {
        check: {
          ask: 'You read “Hay un 70 % de probabilidad de lluvia.” What should you expect?',
          replies: ['Probably rain', 'Probably sun', 'No rain at all'],
          right: 0,
          why: 'Seventy percent chance of rain means rain is likely, so pack the umbrella.',
        },
      },
      { say: 'And compare two cities, as in Lesson 4: en Sevilla hace más calor que en Bilbao. The high is more than twenty degrees: más de veinte.' },
      { phrase: { text: 'En Sevilla hace más calor que en Bilbao.', say: 'ehn seh-BEE-yah AH-seh mahs kah-LOHR keh ehn beel-BAH-oh', means: 'It is hotter in Seville than in Bilbao.' } },
      { say: 'A real forecast has words you do not know. Skip them. The numbers and the weather words you know are enough to decide.' },
      { note: { prompt: 'Write tomorrow’s forecast for your town in Spanish: high, low and chance of rain.', example: 'Mañana la máxima es de 20 grados y la mínima de 9. Hay un 30 % de probabilidad de lluvia.' } },
      { pause: '¿Preguntas? Any questions about forecasts, va a or what to pack? Ask me — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Doña Carmen’s forecast',
          at: 2,
          intro: 'Come to the market stall. Doña Carmen chalks two forecasts on her slate, and she is packing for a trip. Help her plan.',
          steps: [
            { do: 'Read the slate', see: 'It says: “Sevilla: 34 grados, sol. Bilbao: 22 grados, lluvia 80 %.”' },
            {
              do: 'Compare the cities',
              ask: 'Which sentence is true?',
              replies: ['Hace más calor en Sevilla que en Bilbao.', 'Hace más calor en Bilbao que en Sevilla.', 'Hace menos calor en Sevilla que en Bilbao.'],
              right: 0,
              why: 'Thirty-four is more than twenty-two, so it is hotter in Seville: más calor en Sevilla que en Bilbao.',
            },
            {
              do: 'Pack for Bilbao',
              ask: 'Carmen goes to Bilbao. Which sentence fits the forecast?',
              replies: ['Si hace sol, necesito un paraguas.', 'Si llueve, necesito gafas de sol.', 'Si llueve, necesito un paraguas.'],
              right: 2,
              why: 'Rain at 80 % means an umbrella: si llueve, necesito un paraguas.',
            },
            { do: 'Chat about it', see: 'She fans herself: “¡Qué calor en Sevilla!” You answer: “Sí, hace más de treinta grados.” Thirty-four is more than thirty.' },
          ],
          record: 'Write both forecasts in Spanish and one sentence saying which city is hotter.',
          after: 'A forecast, a comparison and a packing decision, all in Spanish. That is real travel planning.',
        },
      },
      { translate: { ask: 'Write in Spanish: Tomorrow it is going to rain.', accept: ['Mañana va a llover.'], hint: 'ir a + infinitive' } },
      { translate: { ask: 'Write in Spanish: The high is twenty degrees.', accept: ['La máxima es de veinte grados.', 'La máxima es veinte grados.'], hint: 'la máxima' } },
      {
        listen: {
          text: 'Esta noche va a hacer frío y va a llover.',
          ask: 'What is the forecast for tonight?',
          replies: ['Cold and rain', 'Hot and sunny', 'Windy and clear'],
          right: 0,
          why: 'Va a hacer frío is it will be cold, and va a llover is it will rain.',
        },
      },
    ],
    recap: [
      'A forecast gives la máxima, la mínima and the probabilidad de lluvia: scan for those three.',
      'Convert °C × 9 ÷ 5 + 32 to check a number that surprises you: 28°C is 82.4°F.',
      'Va a + infinitive says what will happen: mañana va a llover. Si + present gives the plan: si llueve, necesito un paraguas.',
      'Weather takes hacer, not ser or estar. Más de goes before a number, más que before the thing compared.',
    ],
    words: [
      { term: 'el pronóstico', means: 'the forecast', say: 'ehl proh-NOHS-tee-koh' },
      { term: 'la máxima', means: 'the high', say: 'lah MAHK-see-mah' },
      { term: 'la mínima', means: 'the low', say: 'lah MEE-nee-mah' },
      { term: 'la lluvia', means: 'the rain', say: 'lah YOO-byah' },
      { term: 'el paraguas', means: 'the umbrella', say: 'ehl pah-RAH-gwahs' },
      { term: 'la chaqueta', means: 'the jacket', say: 'lah chah-KEH-tah' },
      { term: 'el abrigo', means: 'the coat', say: 'ehl ah-BREE-goh' },
      { term: 'las gafas de sol', means: 'sunglasses', say: 'lahs GAH-fahs deh SOHL' },
      { term: 'despejado', means: 'clear (sky)', say: 'dehs-peh-HAH-doh' },
    ],
    homework: {
      deed: 'Read a real forecast for a Spanish-speaking city and write a packing list',
      how: '1. Open the forecast page of a Spanish-speaking city, for example on the Spanish weather service. 2. Write the high, the low and the chance of rain in Spanish. 3. Convert the high to Fahrenheit and check it makes sense. 4. Write four sentences: two with va a and two with si, saying what you would pack. 5. Compare it with your own town in one sentence with más… que.',
      link: 'https://www.aemet.es',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'span104-9',
    title: 'En recepción: checking in a guest at a hotel desk',
    minutes: 13,
    goals: [
      'Check in a Spanish-speaking guest politely, using usted',
      'Fill in a registration card and give a room, dates and breakfast times',
      'Protect a guest’s privacy and write a short welcome note',
    ],
    steps: [
      {
        say: '¡Buenas tardes! Now you work the front desk of a hotel in the U.S. A guest arrives at ten at night, tired, and speaks only Spanish.',
        board: {
          title: 'SPAN 104 · Lesson 9: En recepción',
          lines: [
            'The case: a guest arrives late',
            'Usted at the desk',
            'The registration card',
            'Privacy, and a welcome note',
          ],
        },
      },
      {
        say: 'At work you say usted, the polite you. The verb ends as for he or she: tiene, permite. These are the lines a clerk says every day.',
        board: {
          title: 'Con el huésped',
          lines: [
            'Bienvenido/a a nuestro hotel. = Welcome to our hotel.',
            '¿Tiene una reserva? · ¿A nombre de quién?',
            '¿Me permite su pasaporte, por favor?',
            'Un momento, por favor. = One moment, please.',
            '¿Cómo se escribe su apellido?',
          ],
        },
      },
      { phrase: { text: 'Bienvenido a nuestro hotel. ¿Tiene una reserva?', say: 'byehn-beh-NEE-doh ah NWEHS-troh oh-TEHL. TYEH-neh OO-nah reh-SEHR-bah', means: 'Welcome to our hotel. Do you have a reservation?' } },
      { say: 'Many Spanish speakers have two surnames, the father’s and then the mother’s, like García López. Both belong in the last-name box.' },
      { phrase: { text: '¿Cómo se escribe su apellido?', say: 'KOH-moh seh ehs-KREE-beh soo ah-peh-YEE-doh', means: 'How do you spell your last name?' } },
      { say: 'Spell the name back letter by letter, with the alphabet from SPAN 101. Nothing causes more trouble at a desk than a wrong name.' },
      {
        say: 'Hotels register every guest with a name, an ID and the dates. Read each line aloud and point to where the guest writes.',
        board: {
          title: 'La tarjeta de registro',
          lines: [
            'Nombre y apellido = first and last name',
            'Nacionalidad · número de pasaporte',
            'Fecha de llegada · fecha de salida',
            'del doce al catorce de marzo = March 12 to 14',
            'Firma = signature · Aquí, por favor.',
          ],
        },
      },
      { phrase: { text: 'Su habitación es la trescientos cinco.', say: 'soo ah-bee-tah-SYOHN ehs lah trehs-SYEHN-tohs SEEN-koh', means: 'Your room is 305.' } },
      { say: 'Say numbers in groups and write them down: trescientos cinco, 305. Never count on a guest hearing a number once.' },
      {
        say: 'Privacy is part of the job. Write the room number on the key sleeve and do not say it aloud where others can hear.',
        board: {
          title: 'Reglas del mostrador',
          lines: [
            'Check ID before giving a key',
            'Write the room number; do not announce it',
            'Never give a guest’s name or room to a caller',
            'Offer to connect the call or take a message',
          ],
        },
      },
      {
        check: {
          ask: 'A caller asks for a guest’s room number. What do you do?',
          replies: ['Give it, since he sounds friendly', 'Offer to connect the call or take a message', 'Read the guest’s name from the card'],
          right: 1,
          why: 'Hotels do not give out a guest’s room number to callers. Offer to connect the call or take a message.',
        },
      },
      { speak: { text: '¿Me permite su pasaporte, por favor?', say: 'meh pehr-MEE-teh soo pah-sah-POHR-teh, pohr fah-BOHR', means: 'May I have your passport, please?' } },
      { say: 'This rule protects the guest, and you: if you never announce a room, you never have to explain why a stranger knew it.' },
      {
        say: 'Then the answers guests always need: breakfast, check-out, the elevator and the wifi. Keep them on a card by the desk.',
        board: {
          title: 'Las preguntas de siempre',
          lines: [
            'El desayuno es de siete a diez, en el comedor.',
            'La salida es a las once de la mañana.',
            'El ascensor está a la derecha.',
            'La contraseña del wifi está en la tarjeta.',
          ],
        },
      },
      { speak: { text: 'El desayuno es de siete a diez.', say: 'ehl deh-sah-YOO-noh ehs deh SYEH-teh ah DYEHS', means: 'Breakfast is from seven to ten.' } },
      { speak: { text: 'La salida es a las once de la mañana.', say: 'lah sah-LEE-dah ehs ah lahs OHN-seh deh lah mah-NYAH-nah', means: 'Check-out is at eleven in the morning.' } },
      { say: 'Dates matter at check-in: del doce al catorce de marzo is two nights. Count the nights aloud together, so you both see the same number.' },
      { phrase: { text: '¿Para cuántas noches es la reserva?', say: 'PAH-rah KWAHN-tahs NOH-chehs ehs lah reh-SEHR-bah', means: 'For how many nights is the reservation?' } },
      {
        check: {
          ask: 'A guest asks “¿A qué hora es la salida?” at the hotel desk. What does he want to know?',
          replies: ['Where the exit is', 'What time breakfast is', 'What time check-out is'],
          right: 2,
          why: 'La salida can mean the exit, but a question about the hour at a hotel desk is check-out time. Context decides.',
        },
      },
      {
        say: 'Your tools are a reservation system, a key card and a registration card. The same Spanish works whatever the software is called.',
        board: {
          title: 'Una nota de bienvenida',
          lines: [
            'Bienvenido, señor García.',
            'Su habitación es la 305. La salida es a las 11.',
            'El desayuno es de 7 a 10 en el comedor.',
            'La contraseña del wifi está en su llave.',
            'Para cualquier cosa, estamos en recepción.',
          ],
        },
      },
      { say: 'When a guest has a problem, like a cold room or a key that fails, say lo siento and offer a fix. Do not argue, and do not blame.' },
      { note: { prompt: 'Write a four-line welcome note in Spanish for a guest: room, check-out, breakfast and wifi.', example: 'Su habitación es la 210. La salida es a las 12.' } },
      { pause: '¿Preguntas? Any questions about the desk, the card or privacy? Ask me — hold V to talk, or type it.' },
      {
        lab: {
          title: 'The front desk',
          at: 0,
          intro: 'Come to the demonstration table. It is a hotel desk tonight, with a brass bell and a key rack. I am the guest, and you are the clerk.',
          steps: [
            { do: 'Hear the guest', see: 'She sets down a heavy bag: “Buenas noches. Tengo una reserva a nombre de García López.” Two surnames: both go in the last-name box.' },
            {
              do: 'Ask for her ID',
              ask: 'Which sentence asks politely for her passport?',
              replies: ['¿Para cuántas noches?', '¿Me permite su pasaporte, por favor?', '¿Cómo está el tiempo?'],
              right: 1,
              why: '¿Me permite su pasaporte? is the polite request. The other two ask about nights and the weather.',
            },
            {
              do: 'Give room and check-out',
              ask: 'Her room is 305 and check-out is 11:00. Which sentence says both?',
              replies: ['Su habitación es la trescientos cincuenta; la salida es a las once.', 'Su habitación es la trescientos cinco; la salida es a las once.', 'Su habitación es la tres cientos cinco; la salida es a las veintitrés.'],
              right: 1,
              why: '305 is trescientos cinco, and 11:00 in the morning is las once. The others change the room or the hour.',
            },
            { do: 'Answer about breakfast', see: 'She asks “¿A qué hora es el desayuno?” You say “De siete a diez, en el comedor.” You write 305 on the key sleeve instead of saying it across the lobby.' },
          ],
          record: 'Write the whole check-in in Spanish: greeting, ID, room, check-out and breakfast.',
          after: 'That is a full check-in: polite, clear and private. Employers hire people who can do this.',
        },
      },
      { translate: { ask: 'Write in Spanish: Welcome to our hotel. Do you have a reservation?', accept: ['Bienvenido a nuestro hotel. ¿Tiene una reserva?', 'Bienvenida a nuestro hotel. ¿Tiene una reserva?', 'Bienvenidos a nuestro hotel. ¿Tiene una reserva?'], hint: 'Bienvenido a …' } },
      { translate: { ask: 'Write in Spanish: Breakfast is from seven to ten.', accept: ['El desayuno es de siete a diez.'], hint: 'de … a …' } },
      {
        listen: {
          text: 'Su habitación es la doscientos doce.',
          ask: 'What is the room number?',
          replies: ['112', '212', '221'],
          right: 1,
          why: 'Doscientos is 200 and doce is 12, so 212.',
        },
      },
    ],
    recap: [
      'At work say usted: ¿tiene una reserva?, ¿me permite su pasaporte? Many guests have two surnames, and both go on the card.',
      'Give the room as a number, and give it in writing: do not announce it, and never give it to a caller.',
      'Keep the standing answers ready: el desayuno es de siete a diez, la salida es a las once, el ascensor está a la derecha.',
      'A short welcome note puts room, check-out, breakfast and wifi in four lines.',
    ],
    words: [
      { term: 'el huésped', means: 'the guest', say: 'ehl WEHS-pehd' },
      { term: 'la recepción', means: 'the front desk', say: 'lah reh-sehp-SYOHN' },
      { term: 'el apellido', means: 'the last name', say: 'ehl ah-peh-YEE-doh' },
      { term: 'la firma', means: 'the signature', say: 'lah FEER-mah' },
      { term: 'la salida', means: 'check-out, exit', say: 'lah sah-LEE-dah' },
      { term: 'el comedor', means: 'the dining room', say: 'ehl koh-meh-DOHR' },
      { term: 'el ascensor', means: 'the elevator', say: 'ehl ah-sehn-SOHR' },
      { term: 'bienvenido/a', means: 'welcome', say: 'byehn-beh-NEE-doh' },
      { term: 'la nota', means: 'the note', say: 'lah NOH-tah' },
    ],
    homework: {
      deed: 'Write a one-page Spanish welcome sheet for a guest, and read it aloud',
      how: '1. Imagine a guest staying at your home or at a place you know. 2. Write a welcome sheet in Spanish with six lines: a greeting, the wifi name and password, check-out time, where the kitchen or breakfast is, the bathroom, and who to ask for help. 3. Write all times in Spanish words. 4. Look up any word you do not know in a Spanish-English dictionary. 5. Read it aloud and, if you can, show it to a Spanish speaker.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'span104-10',
    title: 'Atención al viajero: helping a rider, writing an alert',
    minutes: 13,
    goals: [
      'Help a Spanish-speaking rider with a stop, a fare and a transfer',
      'Say a short service announcement clearly in Spanish',
      'Write a service alert with the facts riders need first',
    ],
    steps: [
      {
        say: '¡Buenos días! Now you are the one behind the counter. A rider with a suitcase asks how to reach the airport, and then the bus is late.',
        board: {
          title: 'SPAN 104 · Lesson 10: Atención al viajero',
          lines: [
            'The case: a rider and a late bus',
            'Fare, platform, transfer',
            'An announcement',
            'A service alert',
          ],
        },
      },
      {
        say: 'You use usted and short sentences. Say less, and say it clearly. Numbers matter most: the route, the platform and the fare.',
        board: {
          title: 'En el mostrador',
          lines: [
            '¿A dónde va? = Where are you going?',
            'Tiene que tomar el autobús doce.',
            'Sale del andén tres, cada quince minutos.',
            'Cuesta dos dólares con cincuenta.',
            'Puede pagar con tarjeta o en efectivo.',
          ],
        },
      },
      { phrase: { text: 'Tiene que tomar el autobús doce.', say: 'TYEH-neh keh toh-MAHR ehl ow-toh-BOOS DOH-seh', means: 'You have to take bus twelve.' } },
      { speak: { text: 'Sale del andén tres, cada quince minutos.', say: 'SAH-leh dehl ahn-DEHN trehs, KAH-dah KEEN-seh mee-NOO-tohs', means: 'It leaves from platform three, every fifteen minutes.' } },
      { say: 'For the fare, say dólares then con and the cents: dos dólares con cincuenta is $2.50. Show the amount on a screen or write it down, too.' },
      {
        check: {
          ask: 'A rider asks “¿Cuánto cuesta?” The fare is $2.50. What do you say?',
          replies: ['Cuesta cincuenta con dos dólares.', 'Cuesta dos dólares con cincuenta.', 'Cuesta doce dólares con cinco.'],
          right: 1,
          why: 'Dos dólares con cincuenta is two dollars and fifty cents. The other two change the numbers.',
        },
      },
      { say: 'The ticket machine is la máquina expendedora, its screen is la pantalla, and the transit card is la tarjeta de transporte. Point as you name them.' },
      { speak: { text: '¿Necesita ayuda con la maleta?', say: 'neh-seh-SEE-tah ah-YOO-dah kohn lah mah-LEH-tah', means: 'Do you need help with the suitcase?' } },
      { say: 'Repeat the key numbers back: ¿autobús doce, andén tres? A rider who hears it twice and sees it written will rarely board the wrong bus.' },
      { phrase: { text: 'Puede pagar con tarjeta o en efectivo.', say: 'PWEH-deh pah-GAHR kohn tahr-HEH-tah oh ehn eh-fehk-TEE-boh', means: 'You can pay by card or in cash.' } },
      { say: 'Ask about access too: ¿necesita el ascensor? Elevators and ramps are part of the job, and a rider with a suitcase or a stroller will thank you.' },
      {
        say: 'An announcement has the same order every time: who it is for, what, where and a thank-you. Speak slowly and say it once more.',
        board: {
          title: 'Un anuncio',
          lines: [
            'Atención, pasajeros. = Attention, passengers.',
            'El autobús doce sale con quince minutos de retraso.',
            'Sale del andén tres.',
            'Gracias por su paciencia.',
          ],
        },
      },
      { phrase: { text: 'Atención, pasajeros. El autobús doce sale con retraso.', say: 'ah-tehn-SYOHN, pah-sah-HEH-rohs. ehl ow-toh-BOOS DOH-seh SAH-leh kohn reh-TRAH-soh', means: 'Attention, passengers. Bus twelve is leaving late.' } },
      { speak: { text: 'Gracias por su paciencia.', say: 'GRAH-syahs pohr soo pah-SYEHN-syah', means: 'Thank you for your patience.' } },
      {
        say: 'A written service alert is read in five seconds. Put the route, the delay and the platform first, then thank them. Do not tell the whole story.',
        board: {
          title: 'AVISO',
          lines: [
            'AVISO: Autobús 12 con retraso',
            'Hoy sale con 15 minutos de retraso.',
            'Salida: andén 3. La ruta no cambia.',
            'Gracias por su paciencia.',
          ],
        },
      },
      {
        check: {
          ask: 'What should come first in a service alert?',
          replies: ['A long apology', 'The route, the delay and what riders should do', 'The history of the delay'],
          right: 1,
          why: 'Riders scan for “does this affect me?” Put the route, the delay and the action first, and thank them briefly after.',
        },
      },
      { say: 'Say only what the agency says. If you do not know the time, say no sé, voy a preguntar. A made-up time can send a rider away from a coming bus.' },
      { phrase: { text: 'No lo sé. Voy a preguntar.', say: 'noh loh SEH. boy ah preh-goon-TAHR', means: 'I do not know. I am going to ask.' } },
      { say: 'Be patient with accents and speed. Speak a little slower, not louder, and point to the map. Loud is not clearer.' },
      { say: 'If a rider is lost, unwell or in danger, call your supervisor or emergency services. In the U.S. that number is 911. You are information, not rescue.' },
      { say: 'Before you post a notice, ask: does it name the route, the time and the platform? Would a friend who reads only Spanish know what to do?' },
      { note: { prompt: 'Write a three-line service alert in Spanish for a delayed bus: route, delay and platform.', example: 'AVISO: Autobús 5 con retraso. Sale con 10 minutos de retraso. Andén 2.' } },
      { pause: '¿Preguntas? Any questions about fares, announcements or alerts? Ask me — hold V to talk, or type it.' },
      { translate: { ask: 'Write in Spanish: You have to take bus twelve.', accept: ['Tiene que tomar el autobús doce.', 'Tiene que tomar el autobús 12.'], hint: 'tiene que + infinitive' } },
      { translate: { ask: 'Write in Spanish: It costs two dollars fifty.', accept: ['Cuesta dos dólares con cincuenta.', 'Cuesta dos con cincuenta.'], hint: 'dólares con …' } },
      {
        listen: {
          text: 'El autobús doce sale del andén tres con diez minutos de retraso.',
          ask: 'Where does the bus leave from?',
          replies: ['Platform two', 'Platform three', 'Platform ten'],
          right: 1,
          why: 'Del andén tres is from platform three. The ten is the minutes of delay.',
        },
      },
    ],
    recap: [
      'Help with usted and short sentences: ¿a dónde va?, tiene que tomar el autobús doce, cuesta dos dólares con cincuenta.',
      'An announcement goes in order: atención, pasajeros, what, where, gracias por su paciencia. Say it slowly and repeat it.',
      'A service alert puts the route, the delay and the platform first, in about three lines.',
      'Say only what the agency says. No lo sé, voy a preguntar is better than a guess.',
    ],
    words: [
      { term: 'el autobús', means: 'the bus', say: 'ehl ow-toh-BOOS' },
      { term: 'la maleta', means: 'the suitcase', say: 'lah mah-LEH-tah' },
      { term: 'la tarifa', means: 'the fare', say: 'lah tah-REE-fah' },
      { term: 'el dólar', means: 'the dollar', say: 'ehl DOH-lahr' },
      { term: 'en efectivo', means: 'in cash', say: 'ehn eh-fehk-TEE-boh' },
      { term: 'la pantalla', means: 'the screen', say: 'lah pahn-TAH-yah' },
      { term: 'el aviso', means: 'the notice, alert', say: 'ehl ah-BEE-soh' },
      { term: 'el anuncio', means: 'the announcement', say: 'ehl ah-NOON-syoh' },
      { term: 'la paciencia', means: 'patience', say: 'lah pah-SYEHN-syah' },
      { term: 'la ruta', means: 'the route', say: 'lah RROO-tah' },
    ],
    homework: {
      deed: 'Write a Spanish alert and announcement for a real bus or train route',
      how: '1. Look up a real route on your local transit agency’s website. 2. Imagine it is 15 minutes late. 3. Write a three-line service alert in Spanish: the route, the delay and the platform or stop. 4. Write a four-line announcement in Spanish with atención, pasajeros and gracias por su paciencia. 5. Record yourself reading the announcement slowly on your phone and listen back. Do not post either one: it is practice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'span104-11',
    title: 'En la farmacia: helping a customer within your limits',
    minutes: 14,
    goals: [
      'Help a Spanish-speaking customer find a product and read its label aloud',
      'Know what a store clerk may not do: diagnose, advise on a dose, share private details',
      'Hand a customer’s question to the pharmacist with a clear note',
    ],
    steps: [
      {
        say: '¡Buenas tardes! You work at a drugstore counter in the U.S., and you are not the pharmacist. A customer comes in worried about his daughter’s fever.',
        board: {
          title: 'SPAN 104 · Lesson 11: En la farmacia',
          lines: [
            'The case: a worried father',
            'What you may say, and may not',
            'Reading a label aloud',
            'A note for the pharmacist',
          ],
        },
      },
      {
        say: 'First, know your limits. A clerk can point, read and fetch. A clerk cannot decide what a person should take.',
        board: {
          title: 'Lo que puede y no puede hacer',
          lines: [
            'YES: find the shelf, read the label aloud',
            'YES: call the pharmacist, take a message',
            'NO: choose a medicine for a symptom',
            'NO: say how much to give, even a guess',
            'NO: share what another customer bought',
          ],
        },
      },
      { phrase: { text: 'Un momento, voy a llamar al farmacéutico.', say: 'oon moh-MEHN-toh, boy ah yah-MAHR ahl fahr-mah-SEH-oo-tee-koh', means: 'One moment, I am going to call the pharmacist.' } },
      { say: 'Start every contact with a greeting: buenas tardes, ¿en qué puedo ayudarle? It tells him he is welcome before he says a word.' },
      { phrase: { text: '¿En qué puedo ayudarle?', say: 'ehn KEH PWEH-doh ah-yoo-DAHR-leh', means: 'How can I help you?' } },
      { say: 'Tone matters as much as words. A worried parent needs calm, short sentences and your full attention, not a lecture.' },
      {
        say: 'These are the sentences that keep you inside your lane and still help the customer. Practice them until they are automatic.',
        board: {
          title: 'Frases para el mostrador',
          lines: [
            'Eso lo decide el farmacéutico.',
            'Yo no puedo recomendar medicinas.',
            'Aquí está la etiqueta. = Here is the label.',
            'La etiqueta dice: una cada ocho horas.',
            'El farmacéutico le puede ayudar.',
          ],
        },
      },
      { speak: { text: 'Yo no puedo recomendar medicinas.', say: 'yoh noh PWEH-doh reh-koh-mehn-DAHR meh-dee-SEE-nahs', means: 'I cannot recommend medicines.' } },
      { speak: { text: 'El farmacéutico le puede ayudar.', say: 'ehl fahr-mah-SEH-oo-tee-koh leh PWEH-deh ah-yoo-DAHR', means: 'The pharmacist can help you.' } },
      { say: 'Never say no hablo español and turn away. Say un momento, voy a buscar ayuda. Finding help is the job, and it takes one sentence.' },
      { say: 'You may read a label aloud word for word. Do not turn a dose into your own words. If the label is in English, the pharmacist can give it in Spanish.' },
      { say: 'Many U.S. pharmacies can reach an interpreter by phone within minutes. If yours can, that is the safest way to talk about health.' },
      {
        check: {
          ask: 'A customer asks “¿Cuánta medicina le doy a mi hija?” (How much medicine do I give my daughter?) What do you do?',
          replies: ['Say a dose from memory', 'Read an adult dose from the box', 'Get the pharmacist, who answers him'],
          right: 2,
          why: 'Only the pharmacist decides a dose, especially for a child. You fetch him, and you do not guess.',
        },
      },
      { say: 'If someone cannot breathe, will not wake up or seems very ill, call 911 at once. Do not look for a shelf and do not guess.' },
      { phrase: { text: 'Es una emergencia. Voy a llamar al 911.', say: 'ehs OO-nah eh-mehr-HEHN-syah. boy ah yah-MAHR ahl NWEH-beh OO-noh OO-noh', means: 'This is an emergency. I am going to call 911.' } },
      {
        say: 'Privacy is the other half of the job. What a customer says and buys is private, even from the next person in line.',
        board: {
          title: 'La privacidad',
          lines: [
            'What a customer buys and says is private',
            'Speak softly; move aside if others wait',
            'Do not use a child to interpret health talk',
            'Do not repeat a name or medicine across the store',
            'U.S. pharmacies follow a privacy law (HIPAA)',
          ],
        },
      },
      {
        check: {
          ask: 'A customer’s ten-year-old son offers to translate her medical questions. What is best?',
          replies: ['Let him, since children learn fast', 'Use the pharmacist or an interpreter line', 'Guess from her gestures'],
          right: 1,
          why: 'Health information needs an accurate interpreter. A child can mistranslate, and it is not fair to ask him. Use the pharmacist or an interpreter line.',
        },
      },
      {
        say: 'While you wait for the pharmacist, collect facts for a handoff. Who is it for, what was said, how long, any allergy told. Write facts, not guesses.',
        board: {
          title: 'Handoff note (in English)',
          lines: [
            'Customer asks about a child, age 6, fever 2 days.',
            'Allergies: customer says none.',
            'Question: which medicine and how much.',
            'He speaks Spanish only. Needs interpreter.',
            'I told him: wait here, pharmacist is coming.',
          ],
        },
      },
      { phrase: { text: '¿Cuántos años tiene la niña?', say: 'KWAHN-tohs AH-nyohs TYEH-neh lah NEE-nyah', means: 'How old is the girl?' } },
      { speak: { text: '¿Es alérgica a algún medicamento?', say: 'ehs ah-LEHR-hee-kah ah ahl-GOON meh-dee-kah-MEHN-toh', means: 'Is she allergic to any medicine?' } },
      { say: 'Ask him to say the instruction back: ¿puede repetirlo? You check the number, and the pharmacist checks that he understood it.' },
      { explain: { ask: 'Explain what you may and may not do at the counter, and why.', look: ['pharmacist', 'decide', 'label'], model: 'I can find products, read labels aloud, call the pharmacist and take a message. I cannot choose a medicine or a dose, because only the pharmacist is trained and licensed to decide that.' } },
      { pause: '¿Preguntas? Any questions about limits, privacy or handoffs? Ask me — hold V to talk, or type it.' },
      {
        lab: {
          title: 'The pharmacy counter',
          at: 0,
          intro: 'Come to the pharmacy counter. I play the worried father and you work the register. Stay within your limits.',
          steps: [
            { do: 'Hear the father', see: 'He says: “Mi hija tiene fiebre desde hace dos días. ¿Qué medicina le doy?” His daughter has had a fever for two days and he wants a medicine.' },
            {
              do: 'Give your first answer',
              ask: 'What do you say first?',
              replies: ['Dos pastillas, creo.', 'Un momento, voy a llamar al farmacéutico.', 'Esa medicina es buena para todo.'],
              right: 1,
              why: 'You may not choose a medicine or a dose. You call the pharmacist, who decides.',
            },
            {
              do: 'Write your note',
              ask: 'Which fact goes in the note for the pharmacist?',
              replies: ['I think she has the flu', 'Give her the red syrup', 'Girl, fever for two days, he asks what medicine'],
              right: 2,
              why: 'Write what was said, not a diagnosis or a recommendation.',
            },
            { do: 'Hand over', see: 'The pharmacist comes. You say “El farmacéutico le puede ayudar.” The father says “Gracias.” You step back and keep what you heard to yourself.' },
          ],
          record: 'Write your handoff note in English and one line in Spanish for the father.',
          after: 'That is the job: kind, clear and inside your lane. The pharmacist does the rest.',
        },
      },
      { translate: { ask: 'Write in Spanish: The pharmacist can help you.', accept: ['El farmacéutico le puede ayudar.', 'El farmacéutico puede ayudarle.', 'La farmacéutica le puede ayudar.'], hint: 'le puede ayudar' } },
      { translate: { ask: 'Write in Spanish: I cannot recommend medicines.', accept: ['No puedo recomendar medicinas.', 'Yo no puedo recomendar medicinas.', 'No puedo recomendar medicamentos.'], hint: 'poder + infinitive' } },
      {
        listen: {
          text: 'Mi hijo tiene tos desde ayer.',
          ask: 'What is the customer telling you?',
          replies: ['His wife has been coughing for a day', 'His son has had a fever since yesterday', 'His son has had a cough since yesterday'],
          right: 2,
          why: 'Mi hijo is my son, tiene tos is has a cough, and desde ayer is since yesterday.',
        },
      },
    ],
    recap: [
      'A clerk may point, read a label aloud, call the pharmacist and take a message. A clerk may not choose a medicine or a dose.',
      'Say eso lo decide el farmacéutico and un momento, voy a llamar al farmacéutico. For a real emergency, call 911.',
      'What a customer says and buys is private. Use the pharmacist or an interpreter line, never a child.',
      'A handoff note holds facts only: who, what was said, how long, allergies told, and what he asked.',
    ],
    words: [
      { term: 'la etiqueta', means: 'the label', say: 'lah eh-tee-KEH-tah' },
      { term: 'la medicina', means: 'the medicine', say: 'lah meh-dee-SEE-nah' },
      { term: 'el mostrador', means: 'the counter', say: 'ehl mohs-trah-DOHR' },
      { term: 'recomendar', means: 'to recommend', say: 'reh-koh-mehn-DAHR' },
      { term: 'decidir', means: 'to decide', say: 'deh-see-DEER' },
      { term: 'la emergencia', means: 'the emergency', say: 'lah eh-mehr-HEHN-syah' },
      { term: 'la privacidad', means: 'privacy', say: 'lah pree-bah-see-DAHD' },
      { term: 'el intérprete', means: 'the interpreter', say: 'ehl een-TEHR-preh-teh' },
      { term: 'el hijo / la hija', means: 'the son / the daughter', say: 'ehl EE-hoh / lah EE-hah' },
    ],
    homework: {
      deed: 'Read a real medicine label aloud in Spanish and write a handoff note',
      how: '1. Choose an over-the-counter product you already have at home, such as a cold medicine. Do not take anything. 2. Find the Drug Facts label and copy three lines: what it is for, the directions, and one warning. 3. Write each line in Spanish with your best words and check unfamiliar words in a dictionary. 4. Write a five-line handoff note in English for a pharmacist about an imaginary customer. 5. Read the Spanish aloud and keep both pages.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'span104-12',
    title: 'De excursión: planning a day and messaging a group',
    minutes: 14,
    goals: [
      'Plan a day around a forecast, with a plan B',
      'Write a clear group message in Spanish: when, where, what to bring',
      'Give safety reminders for sun, heat and water',
    ],
    steps: [
      {
        say: '¡Buenos días! You are a guide at a hotel desk, planning a walk for a family who speak only Spanish. The forecast has rain in the afternoon.',
        board: {
          title: 'SPAN 104 · Lesson 12: De excursión',
          lines: [
            'The case: a family’s day trip',
            'Plan A, plan B',
            'The group message',
            'Safety reminders',
          ],
        },
      },
      {
        say: 'A plan has five facts: what, when, where to meet, what to bring and what if. If any is missing, someone shows up wrong.',
        board: {
          title: 'El plan',
          lines: [
            'Qué: una caminata al lago. = a walk to the lake',
            'Cuándo: el sábado a las nueve de la mañana.',
            'Dónde: en la entrada del hotel.',
            'Qué llevar: agua, gorra, chaqueta.',
            'Si llueve: vamos al museo. = plan B',
          ],
        },
      },
      { phrase: { text: 'La caminata es el sábado a las nueve de la mañana.', say: 'lah kah-mee-NAH-tah ehs ehl SAH-bah-doh ah lahs NWEH-beh deh lah mah-NYAH-nah', means: 'The walk is on Saturday at nine in the morning.' } },
      { phrase: { text: 'Nos vemos en la entrada del hotel.', say: 'nohs BEH-mohs ehn lah ehn-TRAH-dah dehl oh-TEHL', means: 'We will meet at the hotel entrance.' } },
      { say: 'Names and numbers are where plans fail. Put the meeting place and the hour on separate lines so each can be found at a glance.' },
      { say: 'Write the hour with de la mañana or de la tarde. Then nobody reads nine o’clock as the evening, and nobody arrives twelve hours off.' },
      { say: 'In Spain times are often written like 9:00 h, or 21:00. In a message to a family, 9:00 de la mañana is the clearest of all.' },
      {
        say: 'The weather decides the plan. Check the forecast the evening before and again in the morning, and plan around the dry hours.',
        board: {
          title: 'El pronóstico decide',
          lines: [
            'Pronóstico: lluvia por la tarde (70 %).',
            'Plan A: salimos a las nueve y volvemos a la una.',
            'Si llueve por la mañana, vamos al museo.',
            'Máxima de 30 grados: llevamos más agua.',
          ],
        },
      },
      {
        check: {
          ask: 'The forecast is 70 % rain after 2 p.m. Which plan is best?',
          replies: ['Walk from 9 to 1, museum if it rains earlier', 'Walk from 3 to 7', 'Cancel because rain is possible'],
          right: 0,
          why: 'Walk in the dry hours and keep a plan B. Cancelling for any chance of rain is too cautious, and 3 to 7 is when it rains.',
        },
      },
      { speak: { text: 'Salimos a las nueve y volvemos a la una.', say: 'sah-LEE-mohs ah lahs NWEH-beh ee bohl-BEH-mohs ah lah OO-nah', means: 'We leave at nine and come back at one.' } },
      { speak: { text: 'Si llueve por la mañana, vamos al museo.', say: 'see YWEH-beh pohr lah mah-NYAH-nah, BAH-mohs ahl moo-SEH-oh', means: 'If it rains in the morning, we go to the museum.' } },
      {
        say: 'A group message is short. A greeting, the plan, what to bring, and one question that needs an answer.',
        board: {
          title: 'El mensaje',
          lines: [
            'Buenos días, familia García:',
            'Mañana salimos a las 9:00 de la mañana desde la entrada.',
            'Llevamos agua, gorra y una chaqueta.',
            'Si llueve por la mañana, vamos al museo.',
            '¿Pueden confirmar? Gracias.',
          ],
        },
      },
      { say: 'End with a question like ¿pueden confirmar? Silence is not a yes. In a group chat, one clear question gets one clear answer.' },
      { speak: { text: '¿Pueden confirmar, por favor?', say: 'PWEH-dehn kohn-feer-MAHR, pohr fah-BOHR', means: 'Can you confirm, please?' } },
      { say: 'Safety is part of the job. Remind people about water, sun and shoes: agua, protector solar, zapatos cómodos. And never promise good weather.' },
      {
        say: 'Say the reminders in plain sentences. Es importante plus an infinitive is polite and clear.',
        board: {
          title: 'Seguridad',
          lines: [
            'Es importante llevar agua y protector solar.',
            'Zapatos cómodos, por favor.',
            'Si alguien se siente mal, paramos.',
            'En caso de emergencia, llamamos al 911.',
          ],
        },
      },
      { phrase: { text: 'Es importante llevar agua y protector solar.', say: 'ehs eem-pohr-TAHN-teh yeh-BAHR AH-gwah ee proh-tehk-TOHR soh-LAHR', means: 'It is important to bring water and sunscreen.' } },
      {
        check: {
          ask: 'The forecast says “Hace calor.” Which reminder fits?',
          replies: ['Es importante llevar un abrigo.', 'Es importante llevar un paraguas.', 'Es importante llevar agua y gorra.'],
          right: 2,
          why: 'Hace calor means it is hot, so water and a cap. A coat or an umbrella is for cold or rain.',
        },
      },
      { say: 'If the forecast changes, tell them at once: hay un cambio de plan. Late news is worse than a changed plan, so send it as soon as you know.' },
      { phrase: { text: 'Hay un cambio de plan.', say: 'ay oon KAHM-byoh deh PLAHN', means: 'There is a change of plan.' } },
      { say: 'Keep a short list of your own: the meeting place, the phone number to call and plan B. Give a printed copy to anyone not on a phone.' },
      { note: { prompt: 'Write your own group message in Spanish for a day out: greeting, time, meeting place, what to bring and plan B.', example: 'Hola a todos: el domingo salimos a las 10:00 de la mañana.' } },
      { pause: '¿Preguntas? Any questions about plans, messages or safety? Ask me — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Joaquín’s meeting spot',
          at: 1,
          intro: 'Come to the café table. Joaquín hosts the family before the walk. I give you the forecast, and you plan.',
          steps: [
            { do: 'Read the slate', see: 'It says: “Sábado. Máxima 24 grados. Lluvia 70 % por la tarde.” Joaquín asks: “¿Qué hacemos?”' },
            {
              do: 'Pick the hour',
              ask: 'Which start time keeps the walk dry?',
              replies: ['A las cuatro de la tarde', 'A las nueve de la mañana', 'A las seis de la tarde'],
              right: 1,
              why: 'The rain comes in the afternoon, so nine in the morning is the dry hour.',
            },
            {
              do: 'Write plan B',
              ask: 'Which line goes in the message for plan B?',
              replies: ['Si hace sol, vamos al museo siempre.', 'El museo está lloviendo.', 'Si llueve por la mañana, vamos al museo.'],
              right: 2,
              why: 'Si plus the present, then what you do: a clear plan B.',
            },
            { do: 'Close the message', see: 'Joaquín nods at the last line, “¿Pueden confirmar?” He says one clear question gets a clear answer.' },
          ],
          record: 'Write the finished group message in Spanish, five short lines.',
          after: 'A real message you could send tonight. Guides and hosts write ones like it every week.',
        },
      },
      { translate: { ask: 'Write in Spanish: If it rains, we go to the museum.', accept: ['Si llueve, vamos al museo.'], hint: 'si + present' } },
      { translate: { ask: 'Write in Spanish: Can you confirm, please?', accept: ['¿Pueden confirmar, por favor?', '¿Puede confirmar, por favor?', '¿Pueden confirmar?'], hint: 'poder + confirmar' } },
      {
        listen: {
          text: 'Mañana salimos a las nueve y llevamos agua.',
          ask: 'What time do they leave, and what do they bring?',
          replies: ['Eleven, and an umbrella', 'Nine, and water', 'Nine, and a coat'],
          right: 1,
          why: 'A las nueve is at nine, and llevamos agua is we bring water.',
        },
      },
    ],
    recap: [
      'A plan has five facts: what, when, where to meet, what to bring and what if. Write the hour with de la mañana or de la tarde.',
      'Plan around the dry hours and keep a plan B: si llueve por la mañana, vamos al museo.',
      'A group message is greeting, plan, what to bring and one question: ¿pueden confirmar?',
      'Safety reminders use es importante + infinitive. Tell the group at once if the plan changes.',
    ],
    words: [
      { term: 'la caminata', means: 'the walk, hike', say: 'lah kah-mee-NAH-tah' },
      { term: 'el plan', means: 'the plan', say: 'ehl PLAHN' },
      { term: 'la entrada', means: 'the entrance', say: 'lah ehn-TRAH-dah' },
      { term: 'llevar', means: 'to bring, to carry', say: 'yeh-BAHR' },
      { term: 'confirmar', means: 'to confirm', say: 'kohn-feer-MAHR' },
      { term: 'el protector solar', means: 'sunscreen', say: 'ehl proh-tehk-TOHR soh-LAHR' },
      { term: 'cómodo/a', means: 'comfortable', say: 'KOH-moh-doh' },
      { term: 'el museo', means: 'the museum', say: 'ehl moo-SEH-oh' },
      { term: 'el cambio', means: 'the change', say: 'ehl KAHM-byoh' },
    ],
    homework: {
      deed: 'Write a Spanish group message for a real outing, with plan B and safety',
      how: '1. Pick a real outing you might do this month, with friends or family. 2. Check the real forecast for that day. 3. Write a five-line message in Spanish: greeting, time with de la mañana or de la tarde, meeting place, what to bring and plan B. 4. Add one safety reminder with es importante. 5. If you can, send it to a friend or tutor who reads Spanish and ask them to confirm they understood.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'span104-13',
    title: 'Mi tarjeta de viaje, paso 1: plan the card',
    minutes: 13,
    goals: [
      'Choose a trip and list the scenes you will face',
      'Decide what goes on a one-page card, and what you expect to hear',
      'Set a test that tells you the card works',
    ],
    steps: [
      {
        say: '¡Hola! For the next four lessons you build one thing and keep it: a pocket travel card in Spanish, and a two-minute recording that uses it.',
        board: {
          title: 'SPAN 104 · Lesson 13: Mi tarjeta de viaje',
          lines: [
            'The project: a one-page travel card',
            '13 plan · 14 build · 15 check · 16 show',
            'About twenty lines, one page',
            'And a two-minute recording',
          ],
        },
      },
      { say: 'Why a card? Under stress people reach for a short list, not a textbook. A good card holds only the sentences you really need, ready to read aloud.' },
      {
        say: 'Start with situations, not sentences. Pick a real or imagined trip, then list the scenes you will meet on it.',
        board: {
          title: 'Primero, las escenas',
          lines: [
            'The trip: where, when, how long',
            'Scene 1: station or airport (ticket, time, platform)',
            'Scene 2: hotel (reservation, key, breakfast)',
            'Scene 3: something goes wrong (pharmacy, doctor)',
            'Scene 4: weather and plans',
          ],
        },
      },
      { phrase: { text: 'Voy a viajar a Sevilla en octubre.', say: 'boy ah byah-HAHR ah seh-BEE-yah ehn ohk-TOO-breh', means: 'I am going to travel to Seville in October.' } },
      { say: 'Choose a trip that matters: a city you hope to visit, family abroad, or a job with Spanish speakers. A real trip makes you care about every line.' },
      { say: 'For each scene write two kinds of lines: what you will say, and what you will probably hear. Guessing the answers is how you prepare your ear.' },
      {
        check: {
          ask: 'Which list is best for the card?',
          replies: ['Every word from the four classes', 'Only lines you already say perfectly', 'The lines you will say and the answers you expect to hear'],
          right: 2,
          why: 'A card works when it covers what you will really say, and what you will really hear back. Listing everything is too long, and only easy lines teach nothing.',
        },
      },
      { speak: { text: 'Voy a hacer una tarjeta de viaje.', say: 'boy ah ah-SEHR OO-nah tahr-HEH-tah deh BYAH-heh', means: 'I am going to make a travel card.' } },
      { say: 'Keep it small. Twenty lines you can say beat two hundred you cannot. You can add more later, once the first twenty are solid.' },
      {
        say: 'Count your lines. One page holds about twenty. Divide them across the scenes and give the hardest scene the most.',
        board: {
          title: 'Veinte líneas',
          lines: [
            'Estación: 5 lines',
            'Hotel: 5 lines',
            'Salud: 6 lines, the scene that matters most',
            'Tiempo y plan: 4 lines',
            'Total: 20 lines, one page',
          ],
        },
      },
      { phrase: { text: 'Necesito una habitación para dos noches.', say: 'neh-seh-SEE-toh OO-nah ah-bee-tah-SYOHN PAH-rah dohs NOH-chehs', means: 'I need a room for two nights.' } },
      { phrase: { text: 'Me duele la cabeza desde ayer.', say: 'meh DWEH-leh lah kah-BEH-sah DEHS-deh ah-YEHR', means: 'My head has hurt since yesterday.' } },
      { say: 'Be honest about the pace. Four sittings of fifteen to forty-five minutes is enough. Put the dates in your calendar, or the card stays an idea.' },
      {
        check: {
          ask: 'Why guess what you will hear, as well as what you will say?',
          replies: ['Answers are shorter than questions', 'Because you cannot answer what you cannot understand', 'To make the card longer'],
          right: 1,
          why: 'Half of any conversation is listening. If you prepare the likely answers, you recognize them when you hear them fast.',
        },
      },
      {
        say: 'Set your test now, before you build. A card is done when it passes these checks, not when it feels finished.',
        board: {
          title: 'La prueba',
          lines: [
            'Test 1: I can say each line in ten seconds',
            'Test 2: I understand each expected answer',
            'Test 3: a Spanish speaker can read it and follow',
            'Test 4: a two-minute recording with the card',
          ],
        },
      },
      { speak: { text: 'Quisiera un billete de ida y vuelta.', say: 'kee-SYEH-rah oon bee-YEH-teh deh EE-dah ee BWEHL-tah', means: 'I would like a round-trip ticket.' } },
      { say: 'Pick lines by how often they will happen. A ticket and a hotel come up on every trip, so they earn a place. A rare phrase can wait.' },
      { phrase: { text: '¿A qué hora sale el tren a Madrid?', say: 'ah keh OH-rah SAH-leh ehl TREHN ah mah-DREED', means: 'What time does the train to Madrid leave?' } },
      { say: 'Plan the personal part. If you like, put your name, a contact and any allergy at the top: soy alérgico a… It is your information, on your card.' },
      { speak: { text: 'Mañana va a llover en Sevilla.', say: 'mah-NYAH-nah bah ah yoh-BEHR ehn seh-BEE-yah', means: 'Tomorrow it is going to rain in Seville.' } },
      { say: 'Emergency numbers differ by country. 112 works across the European Union, but check the country you picked and write the right one on the card.' },
      { note: { prompt: 'Write your trip in one sentence and name your four scenes.', example: 'Voy a Sevilla en octubre: estación, hotel, salud y tiempo.' } },
      { pause: '¿Preguntas? Any questions about the plan, the scenes or the test? Ask me — hold V to talk, or type it.' },
      { translate: { ask: 'Write in Spanish: I am going to travel to Seville in October.', accept: ['Voy a viajar a Sevilla en octubre.'], hint: 'ir a + infinitive' } },
      { translate: { ask: 'Write in Spanish: I need a room for two nights.', accept: ['Necesito una habitación para dos noches.', 'Quisiera una habitación para dos noches.'], hint: 'Necesito …' } },
      {
        listen: {
          text: 'Voy a viajar a Madrid en marzo.',
          ask: 'Where is she going, and when?',
          replies: ['Seville, in October', 'Madrid, in May', 'Madrid, in March'],
          right: 2,
          why: 'Madrid is the city and en marzo is in March.',
        },
      },
    ],
    recap: [
      'Plan by situations first: a trip, then four scenes: station, hotel, something wrong, and weather and plans.',
      'Each scene has lines you say and answers you expect to hear. One page holds about twenty lines.',
      'Set a test before you build: say each line in ten seconds, understand the answers, have a person read it, and record two minutes.',
      'Put the right emergency number for the country on the card, and only your own details.',
    ],
    words: [
      { term: 'el proyecto', means: 'the project', say: 'ehl proh-YEHK-toh' },
      { term: 'la tarjeta de viaje', means: 'the travel card', say: 'lah tahr-HEH-tah deh BYAH-heh' },
      { term: 'viajar', means: 'to travel', say: 'byah-HAHR' },
      { term: 'el viaje', means: 'the trip', say: 'ehl BYAH-heh' },
      { term: 'la frase', means: 'the sentence, phrase', say: 'lah FRAH-seh' },
      { term: 'la situación', means: 'the situation', say: 'lah see-too-ah-SYOHN' },
      { term: 'la prueba', means: 'the test', say: 'lah PRWEH-bah' },
      { term: 'importante', means: 'important', say: 'eem-pohr-TAHN-teh' },
    ],
    homework: {
      deed: 'Plan your Spanish travel card: trip, four scenes, twenty lines and a test',
      how: '1. Choose a trip, real or imagined, and write it in one Spanish sentence. 2. Name your four scenes: station, hotel, something wrong, weather and plans. 3. In English, list the twenty lines you want to say: five, five, six and four. 4. Add eight answers you expect to hear. 5. Copy the four tests from the board and set a date for each. Keep the page: you build from it next lesson.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'span104-14',
    title: 'Mi tarjeta de viaje, paso 2: build the card',
    minutes: 14,
    goals: [
      'Build each line from a pattern you know, not word by word',
      'Check words and verbs in a dictionary and a short checklist',
      'Lay the card out so it can be read at arm’s length',
    ],
    steps: [
      {
        say: '¡Buenos días! Today you turn the plan into a card. Build from patterns, check each word, and lay it out so you can read it on a platform.',
        board: {
          title: 'SPAN 104 · Lesson 14: Build the card',
          lines: [
            'Build from patterns',
            'Use a dictionary the right way',
            'A checklist for every line',
            'A readable layout',
          ],
        },
      },
      {
        say: 'Build each line from a pattern, not word by word. The patterns from these four classes are safe, and they cover most of a trip.',
        board: {
          title: 'Patrones seguros',
          lines: [
            'Quisiera + noun: Quisiera un billete.',
            'Necesito + noun: Necesito un médico.',
            'Me duele + body part: Me duele la cabeza.',
            'Tengo + noun: Tengo fiebre.',
            'Va a + infinitive: Va a llover.',
          ],
        },
      },
      { say: 'Word by word breaks: Spanish says me duele la cabeza, not mi cabeza duele. If you translate one word at a time, stop and look for a pattern.' },
      {
        check: {
          ask: 'Which line is built from a pattern you know?',
          replies: ['Mi cabeza es dolor.', 'Me duele la cabeza.', 'Yo tengo dolor mi cabeza.'],
          right: 1,
          why: 'Me duele plus the body part is the pattern from Lesson 2. The others translate English word by word.',
        },
      },
      { phrase: { text: 'Busco la palabra en el diccionario.', say: 'BOOS-koh lah pah-LAH-brah ehn ehl deek-syoh-NAH-ryoh', means: 'I look for the word in the dictionary.' } },
      {
        say: 'Use a dictionary well. Look at the part of speech, the gender and an example sentence, and check whether a word is Spain or Latin America.',
        board: {
          title: 'El diccionario',
          lines: [
            'Noun: el or la? (el andén, la llave)',
            'Verb: look up the infinitive, then conjugate',
            'Read the example sentence for the pattern',
            'Spain or Latin America? billete or boleto',
            'Translator apps: a first draft, never the last word',
          ],
        },
      },
      { say: 'Translator apps are fine for a first draft. They can slip on ser and estar and on polite forms, so check each line against a pattern from class.' },
      { speak: { text: 'Quisiera un billete de ida y vuelta a Sevilla.', say: 'kee-SYEH-rah oon bee-YEH-teh deh EE-dah ee BWEHL-tah ah seh-BEE-yah', means: 'I would like a round-trip ticket to Seville.' } },
      {
        say: 'Run every line through the same short checklist. Five questions catch most mistakes before anyone else sees them.',
        board: {
          title: 'La lista de control',
          lines: [
            'El or la agrees with the noun',
            'The adjective agrees: cansado or cansada',
            'Ser or estar: what, or where and now?',
            '¿ and ¡ at the start, accents in place',
            'Usted for strangers: tiene, puede, permite',
          ],
        },
      },
      {
        check: {
          ask: 'You wrote “Yo estoy médico.” What is the fix?',
          replies: ['Yo soy médico.', 'Yo tengo médico.', 'Yo estoy un médico.'],
          right: 0,
          why: 'A job says what someone is, so ser: yo soy médico. No article is needed after ser for a job.',
        },
      },
      { phrase: { text: 'Mi tarjeta tiene veinte frases.', say: 'mee tahr-HEH-tah TYEH-neh BAYN-teh FRAH-sehs', means: 'My card has twenty sentences.' } },
      { say: 'Build the scene that matters most first: health. If you run short of time, you want the pharmacy lines done and the weather lines unfinished.' },
      { phrase: { text: '¿Dónde está la farmacia, por favor?', say: 'DOHN-deh ehs-TAH lah fahr-MAH-syah, pohr fah-BOHR', means: 'Where is the pharmacy, please?' } },
      {
        say: 'Now the layout. You will read this card with one hand, in a noisy place, so type big and keep it plain.',
        board: {
          title: 'El diseño',
          lines: [
            'Spanish: large and dark',
            'English: smaller, underneath',
            'One box per scene, with a number',
            'Leave white space between lines',
            'Name and allergies at the top, if you wish',
          ],
        },
      },
      { say: 'Add a line of expected answers under each scene, marked with an ear. Oído: “Sale del andén cuatro.” Reading them ahead of time trains your ear.' },
      { speak: { text: 'Me duele la cabeza desde ayer.', say: 'meh DWEH-leh lah kah-BEH-sah DEHS-deh ah-YEHR', means: 'My head has hurt since yesterday.' } },
      { say: 'Add your own pronunciation help in plain letters, like this class does: ah-BYEHR-toh. It is for you alone, so spell it however you like.' },
      { phrase: { text: 'Es una frase corta y clara.', say: 'ehs OO-nah FRAH-seh KOHR-tah ee KLAH-rah', means: 'It is a short, clear sentence.' } },
      { speak: { text: 'Voy a leer la tarjeta en voz alta.', say: 'boy ah leh-EHR lah tahr-HEH-tah ehn BOHS AHL-tah', means: 'I am going to read the card out loud.' } },
      { say: 'Say each line aloud as you write it. If a line is hard to say, it will be hard to use. Make it shorter, or break it in two.' },
      { say: 'Do not write every word you might need. A card with the likely lines is useful. A card with everything is a book.' },
      { note: { prompt: 'Draft one scene of your card: five Spanish lines with English under each.', example: 'Quisiera un billete de ida. (I would like a one-way ticket.)' } },
      { pause: '¿Preguntas? Any questions about patterns, the dictionary or the layout? Ask me — hold V to talk, or type it.' },
      { translate: { ask: 'Write in Spanish: I would like a room for two nights.', accept: ['Quisiera una habitación para dos noches.', 'Necesito una habitación para dos noches.'], hint: 'Quisiera + noun' } },
      { translate: { ask: 'Write in Spanish: My head has hurt since yesterday.', accept: ['Me duele la cabeza desde ayer.'], hint: 'me duele + article' } },
      {
        listen: {
          text: 'Quisiera una habitación doble para tres noches.',
          ask: 'What does the speaker want?',
          replies: ['A single room for two nights', 'A double room for three nights', 'A table for three'],
          right: 1,
          why: 'Habitación doble is a double room, and para tres noches is for three nights.',
        },
      },
    ],
    recap: [
      'Build lines from patterns you know: quisiera, necesito, me duele, tengo, va a. Do not translate word by word.',
      'In a dictionary check the gender, the verb’s infinitive, an example sentence, and Spain or Latin America. A translator app is a first draft only.',
      'Run each line through the checklist: article, agreement, ser or estar, ¿ ¡ and accents, and usted.',
      'Lay it out big and plain: Spanish large, English small below, one box a scene, expected answers marked with an ear.',
    ],
    words: [
      { term: 'el diccionario', means: 'the dictionary', say: 'ehl deek-syoh-NAH-ryoh' },
      { term: 'la palabra', means: 'the word', say: 'lah pah-LAH-brah' },
      { term: 'el patrón', means: 'the pattern', say: 'ehl pah-TROHN' },
      { term: 'buscar', means: 'to look for', say: 'boos-KAHR' },
      { term: 'corto/a', means: 'short', say: 'KOHR-toh' },
      { term: 'claro/a', means: 'clear', say: 'KLAH-roh' },
      { term: 'en voz alta', means: 'out loud', say: 'ehn BOHS AHL-tah' },
      { term: 'el diseño', means: 'the layout, design', say: 'ehl dee-SEH-nyoh' },
    ],
    homework: {
      deed: 'Build the first draft of your Spanish travel card',
      how: '1. Use your plan from last time. 2. Write the Spanish lines, health and station scenes first, each from a pattern in the class, with English under each. Stop at 45 minutes and finish the rest before you test next time. 3. Look up every word you are not sure of in a dictionary and check gender and verb form. 4. Run each line through the five-question checklist and mark it done. 5. Add the eight expected answers with an ear mark. 6. Lay it out on one page, on paper or a document, and save it.',
      link: 'https://www.spanishdict.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'span104-15',
    title: 'Mi tarjeta de viaje, paso 3: check and improve it',
    minutes: 14,
    goals: [
      'Find your own errors by reading aloud and recording',
      'Ask a real person a question that gets real help',
      'Fix the five biggest errors and test the card again',
    ],
    steps: [
      {
        say: '¡Hola! A card feels done long before it is. Today you test it, find what is wrong, and fix the five errors that matter most.',
        board: {
          title: 'SPAN 104 · Lesson 15: Check and improve',
          lines: [
            'Read aloud, record, listen',
            'Find errors by type',
            'Ask a real person',
            'Fix the top five',
          ],
        },
      },
      { say: 'Your eyes forgive errors that your ear catches. Read the card aloud, slowly. Anywhere you stumble is a place to look closer.' },
      { say: 'Slow is the secret. Read at half your normal speed and say every ending, like -o and -a. Errors hide in the endings you skip.' },
      {
        say: 'Learn the usual error types. Each one has a quick check, and between them they cover most of what learners get wrong.',
        board: {
          title: 'Tipos de error',
          lines: [
            'Gender: la tren → el tren',
            'Body part: mi cabeza → la cabeza',
            'Ser or estar: soy cansado → estoy cansado',
            'Accents and ¿ ¡ marks left out',
            'Times: 18:45 is las dieciocho cuarenta y cinco',
          ],
        },
      },
      {
        check: {
          ask: 'Which line has a gender error?',
          replies: ['El tren sale a las diez.', 'Los trenes salen a las diez.', 'La tren sale a las diez.'],
          right: 2,
          why: 'Tren is masculine, so el tren. La tren has the wrong article, and the sentence sounds wrong to a speaker at once.',
        },
      },
      { phrase: { text: 'Voy a grabar mi voz.', say: 'boy ah grah-BAHR mee BOHS', means: 'I am going to record my voice.' } },
      { say: 'Record yourself on your phone and listen as if someone else spoke. Then hear a native voice say the same line, such as dictionary audio, and compare.' },
      {
        say: 'Then ask a real person, and ask well. A general “is it good?” gets a polite yes. A specific question gets real help.',
        board: {
          title: 'Preguntar bien',
          lines: [
            'Who: a Spanish speaker, tutor or teacher',
            'Ask: Would you say it this way?',
            'Ask: Which line sounds odd?',
            'Ask: Did you understand everything?',
            'Say gracias, and thank them for their time',
          ],
        },
      },
      { phrase: { text: '¿Se dice así?', say: 'seh DEE-seh ah-SEE', means: 'Is it said like this?' } },
      { say: 'Ask about respect too: tú or usted? With a stranger, usted is the safe choice, and they will tell you if tú is fine.' },
      { phrase: { text: 'Tengo cinco errores en mi lista.', say: 'TEHN-goh SEEN-koh eh-RROH-rehs ehn mee LEES-tah', means: 'I have five errors on my list.' } },
      {
        check: {
          ask: 'You ask “Is my card good?” and she says “Yes, great.” What is a better next question?',
          replies: ['Is it good? Please say yes.', 'Which line would you say differently?', 'Is it short?'],
          right: 1,
          why: 'A question that asks for a specific fix gets a specific answer. A general question mostly gets politeness.',
        },
      },
      { speak: { text: 'Gracias por su ayuda.', say: 'GRAH-syahs pohr soo ah-YOO-dah', means: 'Thank you for your help.' } },
      { say: 'Fix errors in three steps. Circle the line, name the type of error, then write the fix and say it aloud.',
        board: {
          title: 'Corregir en tres pasos',
          lines: [
            '1. Circle the line that stumbled',
            '2. Name the error type',
            '3. Write the fix and say it aloud',
            'Do five, then test again',
          ],
        },
      },
      { phrase: { text: 'No entiendo. ¿Puede repetir, por favor?', say: 'noh ehn-TYEHN-doh. PWEH-deh reh-peh-TEER, pohr fah-BOHR', means: 'I do not understand. Can you repeat, please?' } },
      { say: 'Keep an error log: the line, the error and the fix. Three lines of it tell you what to study next better than any score.' },
      { say: 'Do not fix everything at once. Five errors fixed well teach more than twenty fixed in a hurry. Pick the ones that would confuse a listener most.' },
      { speak: { text: 'Voy a corregir cinco errores.', say: 'boy ah koh-rreh-HEER SEEN-koh eh-RROH-rehs', means: 'I am going to correct five errors.' } },
      {
        solve: {
          title: 'Count the errors',
          prompt: 'A draft has five lines: 1 “El tren es retrasado.” 2 “Me duele la cabeza.” 3 “Soy cansado.” 4 “Tengo fiebre desde hace dos días.” 5 “Hace calor.” How many lines hold an error?',
          answer: 2,
          unit: 'lines',
          hints: ['Check ser and estar in each line.', 'Ask of each line: does it say what something is, or how it is right now?'],
          solution: 'Lines 1 and 3 use ser for a passing state: el tren está retrasado, estoy cansado. Lines 2, 4 and 5 are correct. Two lines hold an error.',
          after: 'Two: both ser and estar slips. They are the commonest in beginners’ work.',
        },
      },
      { say: 'Now test yourself: cover the English and say what each Spanish line means, then cover the Spanish. Notice what you hesitate on.' },
      { speak: { text: 'El tren sale a las diez.', say: 'ehl TREHN SAH-leh ah lahs DYEHS', means: 'The train leaves at ten.' } },
      { say: 'Retest after fixing. Read the card aloud and record it again, then compare the two recordings. The second should have fewer stumbles.' },
      { explain: { ask: 'Explain how you will check your card before you show it to anyone.', look: ['aloud', 'record', 'ask'], model: 'I read it aloud, record myself and listen, run each line through the checklist, then ask a Spanish speaker which line sounds odd. I fix the five biggest errors and test again.' } },
      { pause: '¿Preguntas? Any questions about checking, asking or fixing? Ask me — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Joaquín’s red pen',
          at: 1,
          intro: 'Come to the café table. Joaquín marks travelers’ cards with a red pen. Help him correct this draft.',
          steps: [
            { do: 'Read the draft', see: 'The draft says: 1 “La tren sale a las diez.” 2 “Me duele mi cabeza.” 3 “Hoy soy cansado.” Joaquín taps the first line.' },
            {
              do: 'Fix line 1',
              ask: 'Which version is correct?',
              replies: ['El tren sale a las diez.', 'La tren sale a la diez.', 'Los tren sale a las diez.'],
              right: 0,
              why: 'Tren is masculine: el tren. Las diez is right, since every hour but one o’clock takes las.',
            },
            {
              do: 'Fix line 2',
              ask: 'Which version is correct?',
              replies: ['Me duelen mi cabeza.', 'Me duele la cabeza.', 'Mi cabeza me duele la.'],
              right: 1,
              why: 'A body part takes the article, not mi, and one thing means duele.',
            },
            {
              do: 'Fix line 3',
              ask: 'Which version is correct?',
              replies: ['Hoy soy cansado.', 'Hoy tengo cansado.', 'Hoy estoy cansado.'],
              right: 2,
              why: 'Tired today is a passing state, so estar: hoy estoy cansado.',
            },
          ],
          record: 'Write the three corrected lines and name the kind of error in each.',
          after: 'A gender slip, a body part and ser or estar: three of the commonest errors, caught. Hunt for them in your card.',
        },
      },
      { translate: { ask: 'Write in Spanish: Is it said like this?', accept: ['¿Se dice así?'], hint: 'se dice …' } },
      { translate: { ask: 'Write in Spanish: Thank you for your help.', accept: ['Gracias por su ayuda.', 'Gracias por tu ayuda.'], hint: 'gracias por …' } },
      {
        listen: {
          text: '¿Se dice así?',
          ask: 'What is the speaker checking?',
          replies: ['The time', 'Whether a sentence is said that way', 'The weather'],
          right: 1,
          why: '¿Se dice así? asks if it is said like this. It is the question to ask a Spanish speaker about a line.',
        },
      },
    ],
    recap: [
      'Read your card aloud and record it: stumbles point to errors. Compare with a native voice.',
      'The usual errors are gender, body parts with mi, ser or estar, missing accents and marks, and times. Check for each type.',
      'Ask a real person a specific question: would you say it this way? Which line sounds odd? Then thank them.',
      'Keep an error log, fix the five biggest errors, and test again with the English or the Spanish covered.',
    ],
    words: [
      { term: 'el error', means: 'the mistake', say: 'ehl eh-RROHR' },
      { term: 'corregir', means: 'to correct', say: 'koh-rreh-HEER' },
      { term: 'grabar', means: 'to record', say: 'grah-BAHR' },
      { term: 'la voz', means: 'the voice', say: 'lah BOHS' },
      { term: 'la ayuda', means: 'the help', say: 'lah ah-YOO-dah' },
      { term: 'se dice', means: 'it is said', say: 'seh DEE-seh' },
      { term: 'revisar', means: 'to check, review', say: 'reh-bee-SAHR' },
      { term: 'mejorar', means: 'to improve', say: 'meh-hoh-RAHR' },
    ],
    homework: {
      deed: 'Test your travel card: record it, ask a person, fix the five biggest errors',
      how: '1. Read the whole card aloud and record it on your phone. Listen back and mark every place you stumbled. 2. Run the error types over all twenty lines and circle what you find. 3. Ask one real Spanish speaker, tutor or teacher two specific questions about it. If you cannot reach one, compare with dictionary audio. 4. Write an error log of at least five lines: the line, the error, the fix. 5. Fix them on the card and say it aloud again.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'span104-16',
    title: 'Mi tarjeta de viaje, paso 4: finish it and show it',
    minutes: 14,
    goals: [
      'Finish the card and carry out your two-minute conversation',
      'Describe the project honestly on a résumé and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: '¡Buenos días! Last step. You finish the card, perform it for two minutes, and learn how to show it to an employer without overclaiming.',
        board: {
          title: 'SPAN 104 · Lesson 16: Finish and show',
          lines: [
            'Finish the card',
            'Perform two minutes',
            'Show it: résumé and interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A card is finished when it passes your test. Here is the finish line. Check each box honestly, then put a copy where you will use it.',
        board: {
          title: 'La meta',
          lines: [
            'All twenty lines checked, errors fixed',
            'Readable: big Spanish, small English',
            'Name and contact at the top, if you wish',
            'One page, printed or on your phone',
            'Saved: a PDF, a photo or a note',
          ],
        },
      },
      { say: 'Keep a copy where you will use it: a photo on your phone’s home screen, a folded page with your passport. A card in a drawer helps no one.' },
      { say: 'Find one real audience if you can. Show the card to a Spanish speaker, or to anyone, and say one line aloud. The first showing is the hardest.' },
      {
        say: 'Now the two-minute conversation. Three short scenes and one repair, with a greeting and thanks around each.',
        board: {
          title: 'Dos minutos',
          lines: [
            'Scene 1: the ticket (30 seconds)',
            'Scene 2: the hotel (30 seconds)',
            'Scene 3: a cough at the pharmacy (40 seconds)',
            'One repair: no sé la palabra. ¿Cómo se dice…?',
            'Greeting and thanks around each scene',
          ],
        },
      },
      { phrase: { text: 'No sé la palabra. ¿Cómo se dice en español?', say: 'noh SEH lah pah-LAH-brah. KOH-moh seh DEE-seh ehn ehs-pah-NYOHL', means: 'I do not know the word. How do you say it in Spanish?' } },
      { speak: { text: 'Muchas gracias por su ayuda. ¡Adiós!', say: 'MOO-chahs GRAH-syahs pohr soo ah-YOO-dah. ah-DYOHS', means: 'Thank you very much for your help. Goodbye!' } },
      {
        check: {
          ask: 'You are stuck on a word in the middle of a conversation. What do you say?',
          replies: ['Nothing, and wait for a rescue', 'No sé la palabra. ¿Cómo se dice…?', 'Change to English and stop'],
          right: 1,
          why: 'A repair line keeps the conversation going and teaches you the word. Silence and giving up both end it.',
        },
      },
      { phrase: { text: '¡Buen viaje! Hasta luego.', say: 'bwehn BYAH-heh. AHS-tah LWEH-goh', means: 'Have a good trip! See you later.' } },
      { phrase: { text: 'Hasta pronto. Gracias por todo.', say: 'AHS-tah PROHN-toh. GRAH-syahs pohr TOH-doh', means: 'See you soon. Thanks for everything.' } },
      { phrase: { text: '¿Me puede ayudar, por favor?', say: 'meh PWEH-deh ah-yoo-DAHR, pohr fah-BOHR', means: 'Can you help me, please?' } },
      {
        say: 'On a résumé, be specific about what you did and honest about your level. A true “beginner” with a finished project beats a claim of fluency.',
        board: {
          title: 'En el currículum',
          lines: [
            'Skills: Basic Spanish (beginner)',
            'Say it honestly: beginner, not “fluent”',
            'Project: built a one-page Spanish travel card',
            'Tested with a Spanish speaker (only if you did)',
            'Add an audio sample of the two-minute role play',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is best for you right now?',
          replies: ['Fluent in Spanish', 'Spanish: A+ student', 'Basic Spanish (beginner); built and tested a Spanish travel card'],
          right: 2,
          why: 'It is true, specific and shows a finished project. “Fluent” will fail in the first real conversation, and a grade says nothing a manager can use.',
        },
      },
      {
        say: 'In an interview, tell it as a short story: the situation, the task, what you did and what happened. Thirty seconds is enough.',
        board: {
          title: 'En la entrevista',
          lines: [
            'Situation: I wanted to help Spanish speakers and travel',
            'Task: a one-page card of key phrases',
            'Action: planned it, built it, tested it with a person',
            'Result: 20 checked lines and a two-minute recording',
            'Lesson: a real person found what I could not',
          ],
        },
      },
      { speak: { text: 'Quisiera un billete, por favor. Buenos días.', say: 'kee-SYEH-rah oon bee-YEH-teh, pohr fah-BOHR. BWEH-nohs DEE-ahs', means: 'I would like a ticket, please. Good morning.' } },
      { say: 'Keep a version of the card for each trip. Cities change but the patterns repeat: swap the place and keep the lines.' },
      { speak: { text: '¡Hasta pronto! Muchas gracias.', say: 'AHS-tah PROHN-toh! MOO-chahs GRAH-syahs', means: 'See you soon! Thank you very much.' } },
      { say: 'If you share the card or recording, remove your phone number, allergies and address first. Share the skill, not your private details.' },
      { say: 'What next? SPAN 201 teaches the past, so you can say what happened. And find real conversation: a teacher, a classmate, a neighbor or a tutor.' },
      { say: 'If you want a certificate, the Instituto Cervantes gives official DELE exams from level A1. You do not need one to be useful, but it is a real goal.' },
      { say: 'Keep practicing in small pieces. Ten minutes a day of speaking beats two hours once a month. Use your card as the warm-up.' },
      { note: { prompt: 'Write your résumé line and a 30-second interview answer about this project.', example: 'Basic Spanish (beginner); built and tested a one-page Spanish travel card.' } },
      { pause: '¿Preguntas? Any questions about finishing, sharing or what to learn next? Ask me — hold V to talk, or type it.' },
      {
        lab: {
          title: 'Doña Carmen’s two minutes',
          at: 2,
          intro: 'Come to the market stall. Doña Carmen turns an hourglass: two minutes. She plays a traveler’s helper, and you use your card.',
          steps: [
            { do: 'Start the hourglass', see: 'Doña Carmen smiles: “¡Buenos días! ¿En qué puedo ayudarle?” She is the clerk at your window, and the sand starts to run.' },
            {
              do: 'Open politely',
              ask: 'Which opening fits a stranger at a ticket window?',
              replies: ['¡Hola, chaval! ¿Qué pasa?', 'Un billete. Ya.', 'Buenos días. Quisiera un billete de ida y vuelta, por favor.'],
              right: 2,
              why: 'A greeting, quisiera and por favor: polite and clear for a stranger. The others are too casual or too curt.',
            },
            {
              do: 'Repair a gap',
              ask: 'You forget the word “platform.” What do you say?',
              replies: ['Silence, until you find it', 'No sé la palabra. ¿Cómo se dice «platform»?', 'Nothing, and walk away'],
              right: 1,
              why: 'The repair line keeps her talking and teaches you the word: andén.',
            },
            { do: 'Hear the end', see: 'The sand runs out. Doña Carmen nods: “¡Muy bien! Se entiende todo.” You understood her answers and she understood you. That is what the card is for.' },
          ],
          record: 'Write your two-minute conversation as a script, then record it once.',
          after: 'You planned it, built it, checked it and performed it. That is a finished project, and it is yours.',
        },
      },
      { translate: { ask: 'Write in Spanish: Thank you very much for your help.', accept: ['Muchas gracias por su ayuda.', 'Muchas gracias por tu ayuda.', 'Gracias por su ayuda.'], hint: 'muchas gracias por …' } },
      { translate: { ask: 'Write in Spanish: I do not know the word.', accept: ['No sé la palabra.'], hint: 'saber: yo sé' } },
      {
        listen: {
          text: '¡Buen viaje y hasta pronto!',
          ask: 'What does the speaker wish you?',
          replies: ['A good night and good luck', 'A happy birthday', 'A good trip and see you soon'],
          right: 2,
          why: 'Buen viaje is have a good trip, and hasta pronto is see you soon.',
        },
      },
    ],
    recap: [
      'A card is finished when it passes your test: all lines checked, readable, one page, and saved where you will use it.',
      'Carry out the two minutes: three scenes, one repair line, a greeting and thanks. No sé la palabra, ¿cómo se dice…? keeps you talking.',
      'On a résumé be specific and honest: Basic Spanish (beginner), and the project you finished. Tell it in an interview as a thirty-second story.',
      'Before you share it, remove private details. For what comes next, try SPAN 201, a real conversation partner, and later an official A1 exam.',
    ],
    words: [
      { term: 'el currículum', means: 'the résumé', say: 'ehl koo-RREE-koo-loom' },
      { term: 'la entrevista', means: 'the interview', say: 'lah ehn-treh-BEES-tah' },
      { term: 'principiante', means: 'beginner', say: 'preen-see-PYAHN-teh' },
      { term: 'el nivel', means: 'the level', say: 'ehl nee-BEHL' },
      { term: 'el resultado', means: 'the result', say: 'ehl reh-sool-TAH-doh' },
      { term: 'buen viaje', means: 'have a good trip', say: 'bwehn BYAH-heh' },
      { term: 'hasta luego', means: 'see you later', say: 'AHS-tah LWEH-goh' },
      { term: 'el idioma', means: 'the language', say: 'ehl ee-DYOH-mah' },
    ],
    homework: {
      deed: 'Finish your travel card, perform your two minutes and write your résumé line',
      how: '1. Make the final one-page card from your fixed draft and save a copy on your phone. 2. Run your two-minute conversation aloud, with a Spanish speaker or friend if you can, or recorded. 3. Write your résumé line and a 30-second interview answer. 4. Take out your private details, then share the card or recording with one person. 5. Write the next thing you will learn and the date you will start.',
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
  {
    ask: 'A train due at 16:50 is running 30 minutes late. When does it now leave?',
    replies: ['17:30', '16:80', '17:20', '17:00'],
    right: 2,
    why: 'Ten minutes takes you to 17:00, and twenty more makes 17:20. There is no 16:80: minutes stop at 59.',
  },
  {
    ask: 'Which sentence says “I have had a headache for two days”?',
    replies: ['Tengo dolor de cabeza desde hace dos días.', 'Tuve dolor de cabeza desde dos días.', 'Tengo dolor de cabeza hace dos días desde.', 'Soy dolor de cabeza desde hace dos días.'],
    right: 0,
    why: 'Desde hace plus a length of time, with the verb in the present: tengo dolor de cabeza desde hace dos días.',
  },
  {
    ask: 'The pharmacy is open right now. Which sentence says so?',
    replies: ['La farmacia es abierta.', 'La farmacia tiene abierta.', 'La farmacia hace abierta.', 'La farmacia está abierta.'],
    right: 3,
    why: 'Whether it is open is how it is now, so estar: la farmacia está abierta. Es abierto would describe an open-minded person.',
  },
  {
    ask: 'A draft travel card says “Hoy soy cansado.” What is the best fix?',
    replies: ['Hoy tengo cansado.', 'Hoy estoy cansado.', 'Hoy hago cansado.', 'Hoy soy cansada.'],
    right: 1,
    why: 'Tired today is a passing state, so estar: hoy estoy cansado. A speaker who says soy cansado sounds like someone tiring.',
  },
  {
    ask: 'The forecast gives a high of 20 degrees Celsius. About what is that in Fahrenheit?',
    replies: ['58°F', '68°F', '72°F', '86°F'],
    right: 1,
    why: '20 × 9 ÷ 5 + 32 = 68°F. It is worth knowing: 20° is 68, 30° is 86.',
  },
  {
    ask: 'The forecast is rain in the afternoon. Which sentence is a good plan B for the morning walk?',
    replies: ['Si llueve por la mañana, vamos al museo.', 'Si hace sol, llueve.', 'Llueve si museo vamos.', 'Hace lluvia al museo.'],
    right: 0,
    why: 'Si plus the present, then what you do: si llueve por la mañana, vamos al museo. The others are not sentences.',
  },
  {
    ask: 'At a hotel desk a caller asks for a guest’s room number. What should the clerk do?',
    replies: ['Read the number from the card', 'Say the number slowly so he can write it', 'Give the guest’s name instead', 'Offer to connect the call or take a message'],
    right: 3,
    why: 'Hotels never give out a guest’s room number to callers. Offer to connect the call or take a message.',
  },
  {
    ask: 'A drugstore clerk, who is not the pharmacist, is asked how much medicine to give a child. What should the clerk do?',
    replies: ['Give a dose from the box', 'Get the pharmacist and let him answer', 'Give a dose from memory', 'Suggest a stronger medicine'],
    right: 1,
    why: 'Only the pharmacist decides a dose, and especially for a child. A clerk fetches him and does not guess.',
  },
  {
    ask: 'In a written service alert for a late bus, what should come first?',
    replies: ['A long apology', 'The history of the line', 'The route, the delay and what riders should do', 'A joke to calm riders'],
    right: 2,
    why: 'Riders scan for “does this affect me?” The route, the delay and the action come first, and a brief thanks after.',
  },
  {
    ask: 'You are starting your Spanish travel card. What is the best first step?',
    replies: ['Copy a phrasebook', 'Choose the trip and list the scenes you will face', 'Memorize every verb form', 'Print the card'],
    right: 1,
    why: 'Plan from situations: pick the trip, name the scenes, then choose the lines for each. Building before planning gives a card full of lines you never use.',
  },
];
