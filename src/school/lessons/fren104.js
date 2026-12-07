// FREN 104 — Getting Around. Professor Gaspard Beauchêne, the Café Room, the French
// House (Manytongues, the Language Campus). The room speaks fr-FR.
// The fourth French class: stations and hotels (tickets, the 24-hour clock, a room
// for the night), the body and the pharmacy (j’ai mal à…, depuis, the doctor and
// the emergency numbers), adjectives that agree (feminine, plural, position,
// hair and eyes) and the weather, seasons and comparing (plus … que, meilleur).
// The stations: the demonstration table (0), the café table with Bastien the
// waiter (1), the bakery counter with Madame Odile (2).
//
// Pronunciation lines ("say") follow FREN 101: lower case, hyphens between
// syllables, a capital N after a vowel for a nasal, "ew" for the French u, "uh"
// for eu and the weak e, "zh" for j. Words from FREN 103 come back on purpose:
// the near future, vouloir / pouvoir / devoir, au / du, the prices. The shape of
// all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'fren104-1',
    title: 'À la gare: tickets, timetables and a hotel room',
    minutes: 13,
    goals: [
      'Buy a train ticket and ask about times and platforms',
      'Read and say times on the 24-hour clock',
      'Ask for a hotel room, for how many people and how many nights',
    ],
    steps: [
      {
        say: 'Bonjour! You can order bread and ask the way. Now you travel. Today: the train station and the hotel at the end of the line.',
        board: {
          title: 'FREN 104 · Lesson 1: À la gare',
          lines: [
            'Tickets: aller simple, aller-retour',
            'Timetables on the 24-hour clock',
            'Platforms and delays',
            'A hotel room: people, nights, breakfast',
          ],
        },
      },
      {
        say: 'At the ticket window, a few words do almost everything. Aller simple is one way, aller-retour is round trip, billet is ticket.',
        board: {
          title: 'The ticket window',
          lines: [
            'un billet — a ticket',
            'un aller simple — one way',
            'un aller-retour — round trip',
            'en seconde classe / en première classe',
            'pour + the city: un aller simple pour Lyon',
          ],
        },
      },
      { phrase: { text: 'Un aller simple pour Lyon, s’il vous plaît.', say: 'uhN nah-lay saNpl poor lee-ohN, seel voo pleh', means: 'A one-way ticket to Lyon, please.' } },
      { speak: { text: 'Un aller-retour pour Bordeaux.', say: 'uhN nah-lay ruh-toor poor bohr-doh', means: 'A round-trip ticket to Bordeaux.' } },
      { say: 'You already know je voudrais. Add the ticket and the place. Say bonjour first, as everywhere in France, and merci at the end.' },
      {
        say: 'Now timetables. On a station board, French uses the 24-hour clock. After noon, keep counting past twelve: 14 h is quatorze heures.',
        board: {
          title: 'The 24-hour clock',
          lines: [
            '13 h treize heures · 14 h quatorze heures',
            '15 h quinze · 16 h seize · 17 h dix-sept',
            '18 h dix-huit · 20 h vingt heures · 23 h vingt-trois',
            '14 h 35 = quatorze heures trente-cinq',
            'Spoken, people say deux heures et demie (2:30).',
          ],
        },
      },
      { say: 'Say the minutes after the hour, in order. 14 h 35 is simply quatorze heures trente-cinq. No quarter-to, no half-past: the board is exact.' },
      { phrase: { text: 'Le train part à quatorze heures trente-cinq.', say: 'luh traN pahr ah kah-tohrz uhr trahNt-saNk', means: 'The train leaves at 14:35 (2:35 p.m.).' } },
      {
        check: {
          ask: 'The board says 17 h 10. How do you say it?',
          replies: ['sept heures dix', 'dix-sept heures dix', 'dix-sept heures et demie'],
          right: 1,
          why: 'Seventeen plus ten minutes: dix-sept heures dix, which is 5:10 p.m. Sept heures dix is 7:10, and et demie is half past.',
        },
      },
      {
        say: 'To ask about a train, ask at what time it leaves or arrives. Partir is to leave, arriver is to arrive. And voie is the platform track.',
        board: {
          title: 'Times and platforms',
          lines: [
            'À quelle heure part le train pour Lyon ?',
            'À quelle heure arrive-t-il ?',
            'Le train part de la voie 4. — from platform 4',
            'Il a dix minutes de retard. — ten minutes late',
            'Je dois changer de train ? — Do I have to change?',
          ],
        },
      },
      { say: 'À quelle heure is at what time. Part is a form of partir, to leave. Le train part is the train leaves. Arrive-t-il is does it arrive.' },
      { phrase: { text: 'À quelle heure part le train pour Lyon ?', say: 'ah kehl uhr pahr luh traN poor lee-ohN', means: 'What time does the train to Lyon leave?' } },
      { speak: { text: 'Il a dix minutes de retard.', say: 'eel ah dees mee-newt duh ruh-tahr', means: 'It’s ten minutes late.' } },
      { say: 'Notice dois in je dois changer de train ? You met devoir last class. Here it asks: do I have to change trains? The answer is often oui or non.' },
      {
        listen: {
          text: 'Le train pour Dijon part à quinze heures dix, voie deux.',
          ask: 'When and from where does the train to Dijon leave?',
          replies: ['At 3:10 p.m., platform 2', 'At 5:10 p.m., platform 2', 'At 3:10 p.m., platform 12'],
          right: 0,
          why: 'Quinze heures dix is 15 h 10, or 3:10 p.m. Voie deux is platform 2. Quinze (15) is easy to confuse with cinq (5) in a rush.',
        },
      },
      {
        lab: {
          title: 'The departures board',
          at: 0,
          intro: 'Come to the demonstration table. I have chalked up a departures board and set out a hotel key. You are the traveler today.',
          steps: [
            { do: 'Read the departures board', see: 'Chalked up: Lyon 14 h 35, voie 4 · Dijon 15 h 10, voie 2 · Marseille 16 h 05, voie 7. Every time is in the 24-hour clock.' },
            {
              do: 'Say the Lyon departure',
              ask: 'On a 24-hour board, how is 14 h 35 said?',
              replies: ['deux heures trente-cinq', 'quatorze heures trente-cinq', 'quatre heures et demie'],
              right: 1,
              why: 'Fourteen is quatorze, then trente-cinq. On a 24-hour board deux heures trente-cinq would be 2:35 in the night, and quatre heures et demie is 4:30.',
            },
            {
              do: 'You want the train to Marseille',
              ask: 'Which platform do you go to?',
              replies: ['voie 2', 'voie 4', 'voie 7'],
              right: 2,
              why: 'Marseille 16 h 05 leaves from voie 7. Voie 4 is Lyon, and voie 2 is Dijon.',
            },
            { do: 'Buy a one-way ticket to Dijon', see: 'You say “Un aller simple pour Dijon, s’il vous plaît.” The clerk taps her screen: “En seconde classe ?” You nod: “Oui, merci.”' },
            {
              do: 'Check into the hotel',
              ask: 'You need a room for two people for three nights. Which sentence?',
              replies: ['Je voudrais une chambre pour trois personnes, deux nuits.', 'Je voudrais une chambre pour deux personnes, trois nuits.', 'Je voudrais deux chambres pour trois nuits.'],
              right: 1,
              why: 'Pour deux personnes is for two people, and trois nuits is three nights. The first sentence swaps the numbers.',
            },
            { do: 'Ask about breakfast', see: 'You say “Le petit déjeuner est compris ?” The receptionist answers: “Oui, de sept heures à dix heures.” Compris means included.' },
          ],
          record: 'Write a sentence in French that asks for a room for one person for two nights, and one that asks if breakfast is included.',
          after: 'That is a complete trip: ticket, platform, bed. You could do it in France tomorrow.',
        },
      },
      {
        say: 'Here is the hotel in a nutshell. A single room is une chambre simple, a double bed is une chambre double. Ask the price per night.',
        board: {
          title: 'The hotel',
          lines: [
            'une chambre pour deux personnes — a room for two',
            'pour deux nuits — for two nights',
            'C’est combien la nuit ? — How much a night?',
            'Le petit déjeuner est compris ? — Breakfast included?',
            'Voici votre clé. — Here is your key.',
          ],
        },
      },
      { say: 'A hotel will ask how many nights and for how many people. Pour plus the number, in both cases. Pour deux personnes, pour trois nuits.' },
      { phrase: { text: 'Je voudrais une chambre pour deux personnes.', say: 'zhuh voo-dreh ewn shahNbr poor duh pehr-sohn', means: 'I would like a room for two people.' } },
      { say: 'If you booked ahead, you say j’ai réservé une chambre. That is a past tense. For now, learn it as one phrase. You will build it in FREN 201.' },
      { speak: { text: 'C’est combien la nuit ?', say: 'seh kohN-byaN lah nwee', means: 'How much is it a night?' } },
      {
        check: {
          ask: 'You want a room for one person for two nights. Which is right?',
          replies: ['pour une personne, pour deux nuits', 'pour deux personnes, pour une nuit', 'pour deux nuits, pour deux personnes'],
          right: 0,
          why: 'Une personne is one person and deux nuits is two nights. In the second reply the numbers are swapped.',
        },
      },
      { say: 'You now have a trip in your pocket: ticket, time, platform, room. All in sentences that begin with je voudrais or à quelle heure.' },
      { translate: { ask: 'Write in French: A round-trip ticket to Paris, please.', accept: ['Un aller-retour pour Paris, s’il vous plaît.', 'un aller-retour pour paris s’il vous plaît', 'un aller retour pour paris s’il vous plaît', 'un aller-retour pour paris', 'un aller retour pour paris', 'je voudrais un aller-retour pour paris', 'je voudrais un aller retour pour paris', 'je voudrais un aller-retour pour paris s’il vous plaît'], hint: 'Un … pour Paris, s’il vous plaît.' } },
      { translate: { ask: 'Write in French: The train leaves at 16 h 05.', accept: ['Le train part à seize heures cinq.', 'le train part à seize heures zéro cinq', 'le train part à 16 h 05', 'le train part à 16h05', 'le train part à 16 heures 05'], hint: 'Le train … à seize heures …' } },
      { note: { prompt: 'In your own words: how do you read 21 h 45 and ask for a hotel room for two for one night?', example: 'Vingt et une heures quarante-cinq. Je voudrais une chambre pour deux personnes, pour une nuit.' } },
      { pause: 'Des questions ? Any questions about tickets, times or hotels? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'Tickets: un aller simple, un aller-retour, en seconde classe. Ask with je voudrais, and say bonjour first.',
      'Stations use the 24-hour clock: 14 h 35 is quatorze heures trente-cinq. Voie is the platform.',
      'Ask À quelle heure part le train ? and Je dois changer de train ? Il a dix minutes de retard means ten minutes late.',
      'Hotel: une chambre pour deux personnes, pour trois nuits; le petit déjeuner est compris ? Je dois, je voudrais and c’est combien come back.',
    ],
    words: [
      { term: 'un billet', means: 'a ticket', say: 'uhN bee-yeh' },
      { term: 'un aller simple', means: 'a one-way ticket', say: 'uhN nah-lay saNpl' },
      { term: 'un aller-retour', means: 'a round-trip ticket', say: 'uhN nah-lay ruh-toor' },
      { term: 'le train', means: 'the train', say: 'luh traN' },
      { term: 'la gare', means: 'the station', say: 'lah gahr' },
      { term: 'la voie', means: 'the platform track', say: 'lah vwah' },
      { term: 'partir', means: 'to leave', say: 'pahr-teer' },
      { term: 'arriver', means: 'to arrive', say: 'ah-ree-vay' },
      { term: 'le retard', means: 'the delay', say: 'luh ruh-tahr' },
      { term: 'changer de train', means: 'to change trains', say: 'shahN-zhay duh traN' },
      { term: 'une chambre', means: 'a room', say: 'ewn shahNbr' },
      { term: 'une nuit', means: 'a night', say: 'ewn nwee' },
      { term: 'le petit déjeuner', means: 'breakfast', say: 'luh puh-tee day-zhuh-nay' },
      { term: 'compris', means: 'included', say: 'kohN-pree' },
    ],
    homework: {
      deed: 'Plan a pretend trip in French: tickets, times and a room',
      how: 'Look up a real train timetable for a French route on the SNCF Connect site (or any timetable). Pick one trip. Write in French: the ticket you would ask for, the departure and arrival times on the 24-hour clock, how you would ask the platform, and a hotel booking for your first night (people, nights, breakfast). Say all of it aloud as if at the counters.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'fren104-2',
    title: 'J’ai mal à…: the body, the pharmacy, the doctor',
    minutes: 13,
    goals: [
      'Name the main parts of the body and say what hurts with j’ai mal à',
      'Ask for help at a pharmacy and understand a simple instruction',
      'Say how long it has hurt with depuis, and know the emergency numbers',
    ],
    steps: [
      {
        say: 'Bonjour! Nobody plans to be ill on a trip, but it happens. Today you learn to say what hurts and ask for help calmly.',
        board: {
          title: 'FREN 104 · Lesson 2: J’ai mal à…',
          lines: [
            'The body, with le, la, les',
            'J’ai mal à… — it hurts',
            'At the pharmacy and the doctor',
            'Depuis — for how long',
            'Emergency numbers',
          ],
        },
      },
      {
        say: 'First the body. Each part has its gender, so learn it with le or la. Les dents is plural. Les yeux, the eyes, is irregular.',
        board: {
          title: 'The body',
          lines: [
            'la tête · le nez · la bouche · les dents · l’oreille',
            'la gorge · le dos · le ventre · le bras · la main',
            'la jambe · le genou · le pied',
            'l’œil (eye) → les yeux (eyes)',
          ],
        },
      },
      { phrase: { text: 'la tête, le dos, la main, le pied', say: 'lah teht, luh doh, lah maN, luh pyay', means: 'the head, the back, the hand, the foot' } },
      {
        say: 'To say something hurts, use avoir mal à. Literally, I have pain at. You know à plus le is au. The same melting happens here.',
        board: {
          title: 'J’ai mal à…',
          lines: [
            'J’ai mal à la tête. — My head hurts.',
            'J’ai mal au ventre. — My stomach hurts.',
            'J’ai mal aux dents. — My teeth hurt.',
            'J’ai mal à l’oreille. — My ear hurts.',
            'J’ai mal partout. — It hurts everywhere.',
          ],
        },
      },
      { speak: { text: 'J’ai mal à la tête.', say: 'zhay mahl ah lah teht', means: 'I have a headache.' } },
      {
        check: {
          ask: 'Your teeth hurt. Which is right? J’ai mal … dents.',
          replies: ['au', 'aux', 'à la'],
          right: 1,
          why: 'Dents is plural, so à + les melts into aux: j’ai mal aux dents. Au is for one masculine word, as in au ventre.',
        },
      },
      { say: 'Say it plainly. People understand j’ai mal à la tête at once, even with an accent. Point if you need to: here, la tête, le dos.' },
      { say: 'To ask someone, use où avez-vous mal ? Where does it hurt? When you press a sore spot, ça fait mal means that hurts. You will hear both questions.' },
      { phrase: { text: 'Où avez-vous mal ?', say: 'oo ah-vay-voo mahl', means: 'Where does it hurt?' } },
      { phrase: { text: 'Ça fait mal.', say: 'sah feh mahl', means: 'That hurts.' } },
      {
        say: 'Other things you may need to say. J’ai de la fièvre is I have a fever. Je tousse is I’m coughing. Je suis malade means I’m sick.',
        board: {
          title: 'Feeling ill',
          lines: [
            'J’ai de la fièvre. — I have a fever.',
            'J’ai un rhume. — I have a cold.',
            'Je tousse. — I’m coughing.',
            'Je suis malade / fatigué(e). — I’m sick / tired.',
            'Ça ne va pas bien. — I’m not well.',
          ],
        },
      },
      { say: 'In France, a pharmacy shows a green cross. Pharmacists give advice, and for small problems they are a good first stop. Say bonjour, as ever.' },
      {
        say: 'At the pharmacy, say what you need. Then listen for the pharmacist’s questions. Allergies matter. Always answer honestly.',
        board: {
          title: 'At the pharmacy',
          lines: [
            'Avez-vous quelque chose contre le mal de gorge ?',
            'Je suis allergique à la pénicilline.',
            'une ordonnance — a prescription',
            'Prenez un comprimé matin et soir. — Take one tablet…',
          ],
        },
      },
      { phrase: { text: 'Avez-vous quelque chose contre le mal de gorge ?', say: 'ah-vay-voo kehl-kuh shohz kohNtr luh mahl duh gohrzh', means: 'Do you have something for a sore throat?' } },
      { speak: { text: 'Je suis allergique à la pénicilline.', say: 'zhuh swee zah-lehr-zheek ah lah pay-nee-see-leen', means: 'I’m allergic to penicillin.' } },
      { say: 'A word of care: prenez un comprimé matin et soir is only a sample of the form. Always follow the real label and the pharmacist’s own advice.' },
      {
        lab: {
          title: 'At the pharmacy counter',
          at: 2,
          intro: 'Come over to the bakery counter. Madame Odile has hung a green cross on it for the day, and she is the pharmacist.',
          steps: [
            { do: 'Greet the pharmacist', see: 'You say “Bonjour, madame.” She says “Bonjour ! Qu’est-ce que je peux faire pour vous ?” What can I do for you? Greeting first, even here.' },
            {
              do: 'Say your throat hurts',
              ask: 'Which sentence is right?',
              replies: ['J’ai mal à la gorge.', 'J’ai mal au gorge.', 'Je suis mal à la gorge.'],
              right: 0,
              why: 'La gorge is feminine, so à la. Au gorge breaks that rule, and je suis mal is not how French says it.',
            },
            {
              do: 'She asks: “Depuis quand ?”',
              ask: 'You have been sick since yesterday. What do you say?',
              replies: ['Pour hier.', 'Dans hier.', 'Depuis hier.'],
              right: 2,
              why: 'Depuis hier is since yesterday. Dans is in, as in dans deux jours, and pour does not fit here.',
            },
            { do: 'Answer her allergy question', see: 'She asks “Vous êtes allergique à quelque chose ?” You answer honestly: “Non, je ne suis pas allergique,” or “Je suis allergique à …” and name it.' },
            {
              do: 'She gives you a box: “Prenez un comprimé matin et soir.”',
              ask: 'When do you take a tablet?',
              replies: ['Morning and evening', 'Only at night', 'Every hour'],
              right: 0,
              why: 'Matin et soir is morning and evening. Always check the real label, too.',
            },
            { do: 'Pay and thank her', see: 'You ask “Ça fait combien ?” She says “Huit euros cinquante.” You pay by card: “Merci, madame. Au revoir !” The same words as the bakery.' },
          ],
          record: 'Write, in French, what you would say to a pharmacist for a headache and a fever, and how long you have had them.',
          after: 'Calm, polite and clear. That is exactly what a pharmacist wants to hear.',
        },
      },
      { say: 'Now depuis, since or for. French uses the present tense with it. J’ai mal à la gorge depuis hier is I have had a sore throat since yesterday.' },
      { say: 'Depuis hier is since yesterday. Depuis deux jours is for two days. The verb stays in the present, because the pain is still there.' },
      {
        check: {
          ask: 'You have had a headache for two days. Which sentence is right?',
          replies: ['J’ai mal à la tête depuis hier jours.', 'Je suis mal à la tête depuis deux jours.', 'J’ai mal à la tête depuis deux jours.'],
          right: 2,
          why: 'Avoir mal à plus the present, then depuis deux jours. French uses the present because the headache is still going on.',
        },
      },
      {
        say: 'Emergencies. In France, 15 is the SAMU, medical emergencies. 112 works anywhere in the European Union. Au secours means help.',
        board: {
          title: 'Emergencies',
          lines: [
            'Au secours ! — Help!',
            'J’ai besoin d’un médecin. — I need a doctor.',
            'Appelez une ambulance ! — Call an ambulance!',
            '15 = SAMU (medical) · 112 = anywhere in the EU',
            'Je dois voir un médecin. — I have to see a doctor.',
          ],
        },
      },
      { phrase: { text: 'J’ai besoin d’un médecin.', say: 'zhay buh-zwaN duhN mayd-saN', means: 'I need a doctor.' } },
      { speak: { text: 'Appelez une ambulance !', say: 'ahp-lay ewn ahN-bew-lahNs', means: 'Call an ambulance!' } },
      {
        listen: {
          text: 'Qu’est-ce qui ne va pas ?',
          ask: 'What is the doctor asking?',
          replies: ['What time is it?', 'What is wrong?', 'Where do you live?'],
          right: 1,
          why: 'Qu’est-ce qui ne va pas ? is what’s wrong, literally what is not going. Va is aller, which you know.',
        },
      },
      { translate: { ask: 'Write in French: My stomach hurts.', accept: ['J’ai mal au ventre.', 'j’ai mal à l’estomac'], hint: 'J’ai mal … ventre.' } },
      { translate: { ask: 'Write in French: I have had a fever since yesterday.', accept: ['J’ai de la fièvre depuis hier.', 'depuis hier, j’ai de la fièvre', 'depuis hier j’ai de la fièvre'], hint: 'J’ai de la fièvre … hier.' } },
      { explain: { ask: 'Explain how you say something hurts, and how you say for how long.', look: ['avoir mal', 'à', 'depuis'], model: 'Avoir mal à plus the body part: j’ai mal à la tête, au ventre, aux dents. For how long, depuis plus the time with the present: depuis hier.' } },
      { pause: 'Des questions ? Any questions about the body or the pharmacy? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'Learn body parts with le or la: la tête, le dos, la main, le pied; l’œil → les yeux.',
      'J’ai mal à + the part, with au and aux: j’ai mal à la tête, au ventre, aux dents.',
      'At the pharmacy: greet, say what you need, answer the allergy question honestly. Depuis plus the present tells how long.',
      'Emergencies: au secours, j’ai besoin d’un médecin, appelez une ambulance. In France, 15 is SAMU; 112 works in the EU.',
    ],
    words: [
      { term: 'la tête', means: 'the head', say: 'lah teht' },
      { term: 'le ventre', means: 'the stomach; belly', say: 'luh vahNtr' },
      { term: 'le dos', means: 'the back', say: 'luh doh' },
      { term: 'la gorge', means: 'the throat', say: 'lah gohrzh' },
      { term: 'les dents', means: 'the teeth', say: 'lay dahN' },
      { term: 'j’ai mal à', means: 'I have pain in', say: 'zhay mahl ah' },
      { term: 'la fièvre', means: 'the fever', say: 'lah fyehvr' },
      { term: 'un rhume', means: 'a cold', say: 'uhN rewm' },
      { term: 'la pharmacie', means: 'the pharmacy', say: 'lah fahr-mah-see' },
      { term: 'un médecin', means: 'a doctor', say: 'uhN mayd-saN' },
      { term: 'une ordonnance', means: 'a prescription', say: 'ewn ohr-doh-nahNs' },
      { term: 'allergique', means: 'allergic', say: 'ah-lehr-zheek' },
      { term: 'depuis', means: 'since; for', say: 'duh-pwee' },
      { term: 'au secours !', means: 'help!', say: 'oh suh-koor' },
    ],
    homework: {
      deed: 'Label your body in French and rehearse a pharmacy visit',
      how: 'Write twelve body parts from today’s list on sticky notes, with le, la or l’ in front, and stick them where they belong (or label a drawing). Say each aloud. Then write a six-line pharmacy dialogue: greeting, what hurts (j’ai mal à…), since when (depuis…), the allergy question, and thanks. Say both parts aloud. Learn 15 and 112.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'fren104-3',
    title: 'Il est grand, elle est petite: adjectives that agree',
    minutes: 13,
    goals: [
      'Make an adjective agree in gender and number with its noun',
      'Know which adjectives go before the noun',
      'Describe a person: size, hair, eyes and character',
    ],
    steps: [
      {
        say: 'Bonjour! In English an adjective never changes. In French it agrees with its noun. Today you learn the pattern, and it is simpler than it sounds.',
        board: {
          title: 'FREN 104 · Lesson 3: Adjectives that agree',
          lines: [
            'Feminine and plural endings',
            'The patterns that repeat',
            'Where the adjective goes',
            'Describing people: hair, eyes, character',
          ],
        },
      },
      {
        say: 'Rule one: for a feminine noun, add an e. Rule two: for a plural, add an s. A final consonant that was silent now wakes up with the e.',
        board: {
          title: 'Agreement',
          lines: [
            'grand (m.) → grande (f.) → grands, grandes',
            'petit → petite → petits, petites',
            'vert → verte → verts, vertes',
            'Already ends in e: jeune, rouge, facile — no change',
            'grahN → grahNd · puh-tee → puh-teet',
          ],
        },
      },
      { phrase: { text: 'Il est grand. Elle est grande.', say: 'eel eh grahN. ehl eh grahNd', means: 'He is tall. She is tall.' } },
      { speak: { text: 'Il est petit. Elle est petite.', say: 'eel eh puh-tee. ehl eh puh-teet', means: 'He is short. She is short.' } },
      {
        check: {
          ask: 'The girls are small. Which sentence is right?',
          replies: ['Les filles sont petit.', 'Les filles sont petites.', 'Les filles sont petite.'],
          right: 1,
          why: 'Filles is feminine and plural, so petit takes both: e and s, petites. Petit and petite each miss one.',
        },
      },
      { say: 'In speech the feminine often sounds different, and that is your clue: grand, grande. A written e after a consonant makes that consonant heard.' },
      {
        say: 'A few endings repeat so often that you can predict them. Learn these as families. Each masculine goes to a feminine in the same way.',
        board: {
          title: 'Patterns that repeat',
          lines: [
            '-eux → -euse: heureux → heureuse',
            '-if → -ive: sportif → sportive',
            '-ien, -on double the n: italien → italienne, bon → bonne',
            '-er → -ère: premier → première · cher → chère',
            '-il → -ille: gentil → gentille',
          ],
        },
      },
      { phrase: { text: 'Elle est heureuse et sportive.', say: 'ehl eh uh-ruhz ay spohr-teev', means: 'She is happy and athletic.' } },
      { say: 'The plural: add s, except when it already ends in s or x. Gros stays gros, heureux stays heureux. Words in -al become -aux: national, nationaux.' },
      {
        say: 'Colors follow the same rules. Rouge, jaune and rose never change for gender. Marron and orange never change at all. Blanc becomes blanche.',
        board: {
          title: 'Colors',
          lines: [
            'rouge · jaune · bleu · vert(e) · noir(e) · gris(e)',
            'blanc → blanche · violet → violette',
            'une robe rouge · des robes rouges',
            'marron, orange: never change',
            'Colors come after the noun.',
          ],
        },
      },
      {
        say: 'Position. Most adjectives go after the noun: une voiture rouge. A handful go before it. Remember BAGS: beauty, age, goodness and size.',
        board: {
          title: 'BAGS: before the noun',
          lines: [
            'Beauty: beau, joli · Age: jeune, vieux, nouveau',
            'Goodness: bon, mauvais · Size: petit, grand, gros',
            'une petite maison · un bon repas',
            'un joli village · une jeune fille',
            'Everything else goes after: une voiture rouge',
          ],
        },
      },
      { say: 'A few adjectives change meaning with position. Un grand homme is a great man. Un homme grand is a tall one. Learn grand with care.' },
      { say: 'Three adjectives have a special form before a masculine word starting with a vowel: un bel homme, un nouvel hôtel, un vieil ami. Say them smoothly.' },
      { say: 'Say a pair aloud: un grand garçon, une grande fille. In grande the d is heard; in grand it is not. You can hear the gender before you see it.' },
      { phrase: { text: 'Un bon repas, un joli village.', say: 'uhN bohN ruh-pah, uhN zhoh-lee vee-lahzh', means: 'A good meal, a pretty village.' } },
      { speak: { text: 'Une voiture rouge.', say: 'ewn vwah-tewr roozh', means: 'A red car.' } },
      { phrase: { text: 'Une petite maison blanche.', say: 'ewn puh-teet meh-zohN blahNsh', means: 'A small white house.' } },
      {
        check: {
          ask: 'A red car: which is right?',
          replies: ['une rouge voiture', 'un voiture rouge', 'une voiture rouge'],
          right: 2,
          why: 'Voiture is feminine, so une, and color comes after the noun: une voiture rouge. Rouge ends in e, so it stays the same.',
        },
      },
      {
        say: 'Now people. For hair and eyes, French says il a les cheveux and les yeux, plus an adjective in the plural.',
        board: {
          title: 'Describing a person',
          lines: [
            'Il a les cheveux courts / longs / bruns / blonds.',
            'Elle a les yeux bleus / verts / marron.',
            'Il est sportif · gentil · drôle · timide',
            'Elle est sympa — one form for him and for her.',
          ],
        },
      },
      { say: 'Hair is plural in French: les cheveux. So its adjectives are plural, and so are the eyes, les yeux. Marron never changes: les yeux marron.' },
      { speak: { text: 'Elle a les cheveux bruns et les yeux verts.', say: 'ehl ah lay shuh-vuh bruhN ay lay zyuh vehr', means: 'She has brown hair and green eyes.' } },
      {
        lab: {
          title: 'People-watching with Bastien',
          at: 1,
          intro: 'Come and sit at the café table. Bastien has the best view of the street, so he will describe the customers.',
          steps: [
            { do: 'Listen to Bastien’s first description', see: 'He nods at the window: “Une grande femme brune, avec un chapeau rouge.” Grande goes before (size), brune after, and rouge stays rouge.' },
            {
              do: 'Describe a short man',
              ask: 'Which is right for “a short man”?',
              replies: ['un homme petite', 'un petit homme', 'une petit homme'],
              right: 1,
              why: 'Petit is a BAGS word, so it goes before the noun. Homme is masculine, so petit with no e: un petit homme.',
            },
            {
              do: 'Describe two girls',
              ask: 'The girls are tall and happy. Which is right?',
              replies: ['Elles sont grand et heureux.', 'Elles sont grandes et heureuses.', 'Elles sont grandes et heureux.'],
              right: 1,
              why: 'Both adjectives must agree with the feminine plural: grandes et heureuses. Heureux for a woman becomes heureuse.',
            },
            { do: 'Listen to the boy by the door', see: 'Bastien: “Il a les cheveux courts et les yeux verts.” Cheveux and yeux are plural, so the adjectives take an s: short hair, green eyes.' },
            {
              do: 'Bastien says: “Marie est sportive.”',
              ask: 'What does sportive tell you?',
              replies: ['Marie is a boy', 'Marie is shy', 'Marie is a girl or woman, and athletic'],
              right: 2,
              why: 'The feminine -ive tells you the person is female, and sportive means athletic. A boy would be sportif.',
            },
          ],
          record: 'Describe a person you know in French in three sentences: size, hair and eyes, and one trait of character.',
          after: 'Look at what you did. You chose the right ending every time. That is agreement, and it is a habit, not a puzzle.',
        },
      },
      {
        listen: {
          text: 'Elle est gentille et drôle.',
          ask: 'What does she say about the person?',
          replies: ['A man, kind and funny', 'A woman, kind and funny', 'A woman, tall and thin'],
          right: 1,
          why: 'Gentille, with its y sound at the end, and elle est tell you it is a woman. Drôle means funny, and gentille means kind.',
        },
      },
      { translate: { ask: 'Write in French: She is tall and happy.', accept: ['Elle est grande et heureuse.'], hint: 'Elle est gran… et heureu…' } },
      { translate: { ask: 'Write in French: He has brown eyes. (use marron)', accept: ['Il a les yeux marron.', 'il a des yeux marron'], hint: 'Il a les yeux …' } },
      { note: { prompt: 'In your own words: how do you make an adjective feminine and plural, and which adjectives come before the noun?', example: 'Add e then s. BAGS adjectives go before: une petite maison.' } },
      { pause: 'Des questions ? Any questions about agreement or describing people? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'An adjective agrees with its noun: add e for feminine and s for plural: grand, grande, grands, grandes.',
      'Families repeat: -eux → -euse, -if → -ive, -ien → -ienne, -er → -ère, -on → -onne. Plurals in -s or -x stay.',
      'Most adjectives come after the noun; BAGS (beauty, age, goodness, size) come before: une petite maison.',
      'Describe: il a les cheveux courts et les yeux verts; elle est sportive et gentille.',
    ],
    words: [
      { term: 'grand / grande', means: 'tall; big', say: 'grahN / grahNd' },
      { term: 'petit / petite', means: 'small; short', say: 'puh-tee / puh-teet' },
      { term: 'gentil / gentille', means: 'kind; nice', say: 'zhahN-tee / zhahN-teey' },
      { term: 'heureux / heureuse', means: 'happy', say: 'uh-ruh / uh-ruhz' },
      { term: 'sportif / sportive', means: 'athletic', say: 'spohr-teef / spohr-teev' },
      { term: 'beau / belle', means: 'handsome; beautiful', say: 'boh / behl' },
      { term: 'jeune', means: 'young', say: 'zhuhn' },
      { term: 'les cheveux', means: 'hair', say: 'lay shuh-vuh' },
      { term: 'les yeux', means: 'eyes', say: 'lay zyuh' },
      { term: 'brun(e)', means: 'brown (hair); dark', say: 'bruhN / brewn' },
      { term: 'blond(e)', means: 'blond', say: 'blohN / blohNd' },
      { term: 'rouge', means: 'red', say: 'roozh' },
      { term: 'noir(e)', means: 'black', say: 'nwahr' },
      { term: 'drôle', means: 'funny', say: 'drohl' },
    ],
    homework: {
      deed: 'Describe three people in French, with agreement',
      how: 'Pick three people: a friend, a family member, and a person from a photo or a TV show. For each, write three sentences in French: size, hair and eyes, and character. Underline every adjective and check its ending against the noun: feminine e, plural s, the special families. Read them aloud, then check each ending once more.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'fren104-4',
    title: 'Il fait beau: weather, seasons and comparing',
    minutes: 13,
    goals: [
      'Describe the weather and the temperature',
      'Name the seasons and say in spring, in summer, in autumn, in winter',
      'Compare two things with plus… que, moins… que and meilleur',
    ],
    steps: [
      {
        say: 'Bonjour! Last lesson. The weather: the oldest small talk in the world, and the best way to start any conversation with a stranger.',
        board: {
          title: 'FREN 104 · Lesson 4: Il fait beau',
          lines: [
            'Il fait… · Il y a… · Il pleut',
            'The seasons and the months',
            'plus … que, moins … que, aussi … que',
            'meilleur: better',
          ],
        },
      },
      {
        say: 'Most weather uses il fait plus an adjective or noun. Some use il y a, and a few have their own verbs: il pleut, il neige.',
        board: {
          title: 'The weather',
          lines: [
            'Il fait beau / mauvais · chaud / froid / frais',
            'Il pleut. — It’s raining. · Il neige. — It’s snowing.',
            'Il y a du soleil · du vent · des nuages',
            'Il y a du brouillard · un orage (storm)',
            'Quel temps fait-il ? — What’s the weather like?',
          ],
        },
      },
      { phrase: { text: 'Quel temps fait-il ?', say: 'kehl tahN feh-teel', means: 'What’s the weather like?' } },
      { speak: { text: 'Il fait beau et il y a du soleil.', say: 'eel feh boh ay eel ee ah dew soh-lay', means: 'It’s nice out and it’s sunny.' } },
      { say: 'Notice that le temps means both weather and time. Quel temps fait-il is the weather. Quelle heure est-il is the time. Context does the rest.' },
      {
        say: 'For temperature, France uses Celsius. Zero is freezing, 20 is mild, 30 is hot. Say the number, then degrés. Below zero, say moins.',
        board: {
          title: 'Temperatures (Celsius)',
          lines: [
            'Il fait vingt degrés. — 20°C, mild',
            'Il fait trente degrés. — 30°C, hot',
            'Il fait moins cinq. — minus five',
            '0°C freezing · 10°C cool · 20°C mild · 30°C hot',
          ],
        },
      },
      { say: 'Notice that il fait is the verb faire, to do or make, used for weather. Say il fait chaud, never il est chaud. French says it makes hot.' },
      { phrase: { text: 'Il fait moins cinq.', say: 'eel feh mwaN saNk', means: 'It’s minus five.' } },
      {
        check: {
          ask: 'It is 3°C and you are cold. Which phrase fits best?',
          replies: ['Il fait chaud.', 'Il fait froid.', 'Il fait trente degrés.'],
          right: 1,
          why: 'Three degrees Celsius is cold: il fait froid. Chaud is hot, and trente degrés is 30, which is hot.',
        },
      },
      {
        say: 'The four seasons. Mind the little word before them: au printemps, but en été, en automne, en hiver. En goes before vowels.',
        board: {
          title: 'The seasons',
          lines: [
            'le printemps — spring → au printemps',
            'l’été — summer → en été',
            'l’automne — autumn → en automne',
            'l’hiver — winter → en hiver',
            'Months: en janvier, en juillet (you know them already)',
          ],
        },
      },
      { say: 'In English, we say in winter, in summer. French does the same, but the little word changes: au printemps, en été, en automne, en hiver.' },
      { phrase: { text: 'En hiver, il neige.', say: 'ahN nee-vehr, eel nehzh', means: 'In winter, it snows.' } },
      {
        check: {
          ask: 'Which is right for “in summer”?',
          replies: ['au été', 'dans été', 'en été'],
          right: 2,
          why: 'Été starts with a vowel, so en été. Only printemps takes au: au printemps.',
        },
      },
      { say: 'Now plans meet weather. Il va pleuvoir means it’s going to rain. That is the near future from last class: aller plus pleuvoir.' },
      { phrase: { text: 'Demain, il va pleuvoir.', say: 'duh-maN, eel vah pluh-vwahr', means: 'Tomorrow, it’s going to rain.' } },
      { speak: { text: 'Demain, il va pleuvoir.', say: 'duh-maN, eel vah pluh-vwahr', means: 'Tomorrow, it’s going to rain.' } },
      {
        say: 'Now comparing. Use plus, moins or aussi, then the adjective, then que. The adjective agrees with the first thing, as always.',
        board: {
          title: 'Comparing',
          lines: [
            'plus + adjective + que — more … than',
            'moins + adjective + que — less … than',
            'aussi + adjective + que — as … as',
            'Il fait plus chaud à Marseille qu’à Paris.',
            'Elle est plus grande que lui. — Use moi, toi, lui, elle.',
          ],
        },
      },
      { say: 'Que melts before a vowel: qu’à Paris, qu’en hiver. And after que, if you name a person, use moi, toi, lui, elle: plus grand que moi.' },
      { speak: { text: 'Il fait plus chaud à Marseille qu’à Paris.', say: 'eel feh plew shoh ah mahr-sehy kah pah-ree', means: 'It’s warmer in Marseille than in Paris.' } },
      { say: 'Careful: bon, good, is special. Not plus bon but meilleur: ce café est meilleur que ce thé. Moins bon and aussi bon are fine.' },
      { say: 'Meilleur is an adjective, so it agrees: meilleure, meilleurs, meilleures. And bien, the adverb, becomes mieux: elle chante mieux que moi.' },
      { say: 'Before the lab, a habit: take a forecast one city at a time and catch two things, the weather word and the number: Brest, il pleut, quatorze degrés.' },
      {
        lab: {
          title: 'The weather map',
          at: 0,
          intro: 'Come to the demonstration table. I have chalked the day’s weather map for four cities. Read it, compare, and say what is coming.',
          steps: [
            { do: 'Read the map', see: 'Chalked up: Brest, pluie, 14 degrés · Paris, nuages, 19 · Lyon, soleil, 24 · Marseille, soleil et vent, 27. A made-up day.' },
            {
              do: 'Say the weather in Lyon',
              ask: 'Quel temps fait-il à Lyon ?',
              replies: ['Il neige.', 'Il y a un orage.', 'Il fait beau, il y a du soleil.'],
              right: 2,
              why: 'Lyon has soleil and 24 degrees. Il fait beau, il y a du soleil is just right. It isn’t snowing or stormy there.',
            },
            {
              do: 'Compare two cities',
              ask: 'Which sentence is true on the map?',
              replies: ['Il fait plus chaud à Paris qu’à Lyon.', 'Il fait plus chaud à Marseille qu’à Brest.', 'Il fait moins chaud à Marseille qu’à Brest.'],
              right: 1,
              why: 'Marseille at 27 is warmer than Brest at 14, so plus chaud. Paris at 19 is cooler than Lyon at 24.',
            },
            { do: 'Say what Brest has today', see: 'You say “À Brest, il pleut et il fait 14 degrés.” You can already tell a friend there what to pack.' },
            { do: 'Forecast tomorrow’s rain in Lyon', see: 'The forecast says rain. You say: “Demain, il va pleuvoir à Lyon.” Aller plus infinitive: the near future from FREN 103.' },
          ],
          record: 'Write three sentences in French about today’s weather where you are, then compare it with another city using plus … que.',
          after: 'Weather, plans, comparison: three skills in one sentence. Small talk, solved.',
        },
      },
      {
        listen: {
          text: 'Il fait moins chaud à Brest qu’à Lyon.',
          ask: 'What did you hear?',
          replies: ['Brest is colder than Lyon', 'Brest is warmer than Lyon', 'Brest is as warm as Lyon'],
          right: 0,
          why: 'Moins chaud que is less warm than, so Brest is colder. Plus would be warmer, and aussi would be the same.',
        },
      },
      { translate: { ask: 'Write in French: It is raining.', accept: ['Il pleut.'], hint: 'Il …' } },
      { translate: { ask: 'Write in French: She is taller than he is. (use lui)', accept: ['Elle est plus grande que lui.'], hint: 'Elle est plus … que lui.' } },
      { explain: { ask: 'Explain how you compare two things in French, and what you use for “better”.', look: ['plus', 'que', 'meilleur'], model: 'Plus (or moins, aussi) + adjective + que: elle est plus grande que lui. For better, use meilleur, not plus bon.' } },
      { pause: 'Des questions ? Any questions about weather, seasons or comparing? Ask me — hold V to talk, or type it.' },
    ],
    recap: [
      'Weather: il fait beau / chaud / froid, il pleut, il neige, il y a du soleil / du vent. Quel temps fait-il ?',
      'Temperatures are Celsius: il fait vingt degrés, il fait moins cinq. Seasons: au printemps, en été, en automne, en hiver.',
      'Compare with plus / moins / aussi + adjective + que: il fait plus chaud à Marseille qu’à Paris. After que, use moi, toi, lui, elle.',
      'Good is meilleur, not plus bon. Il va pleuvoir is the near future for rain.',
    ],
    words: [
      { term: 'il fait beau', means: 'it’s nice out', say: 'eel feh boh' },
      { term: 'il fait chaud', means: 'it’s hot', say: 'eel feh shoh' },
      { term: 'il fait froid', means: 'it’s cold', say: 'eel feh frwah' },
      { term: 'il pleut', means: 'it’s raining', say: 'eel pluh' },
      { term: 'il neige', means: 'it’s snowing', say: 'eel nehzh' },
      { term: 'le soleil', means: 'the sun', say: 'luh soh-lay' },
      { term: 'le vent', means: 'the wind', say: 'luh vahN' },
      { term: 'un nuage', means: 'a cloud', say: 'uhN new-ahzh' },
      { term: 'un orage', means: 'a storm', say: 'uhN noh-rahzh' },
      { term: 'le printemps', means: 'spring', say: 'luh praN-tahN' },
      { term: 'l’été', means: 'summer', say: 'lay-tay' },
      { term: 'l’hiver', means: 'winter', say: 'lee-vehr' },
      { term: 'plus … que', means: 'more … than', say: 'plew … kuh' },
      { term: 'meilleur', means: 'better', say: 'meh-yuhr' },
    ],
    homework: {
      deed: 'Report the weather in a French city and compare two cities',
      how: 'Look up today’s weather in two French cities on Météo-France (meteofrance.com) or any weather site. Write in French what the weather is in each, with the temperature, and compare them with plus … que, moins … que or aussi … que. Add a sentence about tomorrow with il va. Say your report aloud as a short weather bulletin.',
    },
  },
  {
    "id": "fren104-5",
    "title": "Practice: trains that run late, rooms that go wrong",
    "minutes": 13,
    "goals": [
      "Read times and delays fast, and work out how long a trip takes",
      "Say a train is late or cancelled and ask for the next one",
      "Report a problem with a hotel room politely and work out the bill"
    ],
    "steps": [
      {
        "say": "Bonjour! Unit 1 gave you the tools. Today you use them when plans break: a late train, a cancelled one, a hotel room that is not right.",
        "board": {
          "title": "FREN 104 · Lesson 5: When plans go wrong",
          "lines": [
            "Read times and delays fast",
            "Late and cancelled trains",
            "Asking for the next train",
            "A hotel room that is not right"
          ]
        }
      },
      {
        "say": "First, speed. Say the hour, then the minutes, and check you kept the first digit: 15 h is quinze, not cinq. That slip costs travelers trains."
      },
      {
        "say": "Here is one worked case. To find a trip’s length, count up to the next full hour, add the whole hours, then add the last minutes.",
        "board": {
          "title": "A worked case: how long is the trip?",
          "lines": [
            "Départ 14 h 35 · arrivée 17 h 10",
            "14 h 35 → 15 h 00 = 25 minutes",
            "15 h 00 → 17 h 00 = 120 minutes",
            "17 h 00 → 17 h 10 = 10 minutes · total 155"
          ]
        }
      },
      {
        "phrase": {
          "text": "Le trajet dure deux heures trente-cinq.",
          "say": "luh trah-zheh dewr duh zuhr trahNt-saNk",
          "means": "The trip lasts two hours thirty-five."
        }
      },
      {
        "say": "Your turn. Use the same method on a new trip. Write the minutes on paper, then type the total."
      },
      {
        "solve": {
          "title": "How long is the trip?",
          "prompt": "Un train part à 9 h 50 et arrive à 12 h 20. How many minutes does the trip last?",
          "answer": 150,
          "unit": "minutes",
          "hints": [
            "From 9 h 50 to 10 h 00 is 10 minutes.",
            "Then 10 h to 12 h is 120 minutes, and 12 h to 12 h 20 is 20 more."
          ],
          "solution": "9 h 50 to 10 h 00 = 10 min. 10 h 00 to 12 h 00 = 120 min. 12 h 00 to 12 h 20 = 20 min. Total: 10 + 120 + 20 = 150 minutes, which is deux heures trente.",
          "after": "Two hours thirty, so 150 minutes. The same method works on any timetable."
        }
      },
      {
        "say": "Now trouble. When a train is late, the board says so, and the announcement uses the same few words every time. Learn them and you will follow it.",
        "board": {
          "title": "Late and cancelled",
          "lines": [
            "Le train a vingt minutes de retard.",
            "Le train est supprimé. — cancelled",
            "une correspondance — a connection",
            "Le prochain train part à 16 h 10."
          ]
        }
      },
      {
        "phrase": {
          "text": "Le train est supprimé.",
          "say": "luh traN eh sew-pree-may",
          "means": "The train is cancelled."
        }
      },
      {
        "speak": {
          "text": "Le train a vingt minutes de retard.",
          "say": "luh traN ah vaN mee-newt duh ruh-tahr",
          "means": "The train is twenty minutes late."
        }
      },
      {
        "say": "If you have a connection, the real worry is missing it. French says rater: je vais rater ma correspondance, I am going to miss my connection."
      },
      {
        "phrase": {
          "text": "Je vais rater ma correspondance.",
          "say": "zhuh veh rah-tay mah koh-rehs-pohN-dahNs",
          "means": "I’m going to miss my connection."
        }
      },
      {
        "check": {
          "ask": "The 15 h 20 train is forty minutes late. When does it really leave?",
          "replies": [
            "À seize heures.",
            "À quinze heures.",
            "À seize heures quarante."
          ],
          "right": 0,
          "why": "15 h 20 plus forty minutes is 16 h 00: seize heures. Fifteen heures would be earlier, and 16 h 40 adds the forty twice."
        }
      },
      {
        "say": "When you are in trouble, ask in this order: what happened, when is the next one, what do I do. Pouvez-vous is can you; you know it from FREN 103.",
        "board": {
          "title": "Asking for help",
          "lines": [
            "Pouvez-vous m’aider, s’il vous plaît ?",
            "À quelle heure est le prochain train ?",
            "Il y a un autre train ?",
            "Je dois changer de train ?"
          ]
        }
      },
      {
        "speak": {
          "text": "À quelle heure est le prochain train ?",
          "say": "ah kehl uhr eh luh proh-shaN traN",
          "means": "What time is the next train?"
        }
      },
      {
        "phrase": {
          "text": "Il y a un autre train ?",
          "say": "eel ee ah uhN nohtr traN",
          "means": "Is there another train?"
        }
      },
      {
        "lab": {
          "title": "The delayed board",
          "at": 0,
          "intro": "Come to the demonstration table. I have chalked a bad afternoon on the board: one train late, one cancelled. You have a connection to catch.",
          "steps": [
            {
              "do": "Read the board",
              "see": "Chalked up: Lyon 14 h 35, retard 20 minutes · Dijon 15 h 10, supprimé · Marseille 16 h 05, voie 7. Your connection leaves Lyon at 17 h 30."
            },
            {
              "do": "Work out the new time",
              "ask": "When does the Lyon train really leave?",
              "replies": [
                "14 h 55",
                "14 h 15",
                "15 h 35"
              ],
              "right": 0,
              "why": "14 h 35 plus twenty minutes is 14 h 55: quatorze heures cinquante-cinq. Minus twenty would be 14 h 15."
            },
            {
              "do": "Tell the clerk about Dijon",
              "ask": "Which sentence says the Dijon train is cancelled?",
              "replies": [
                "Le train de Dijon est en avance.",
                "Le train de Dijon est supprimé.",
                "Le train de Dijon part à Dijon."
              ],
              "right": 1,
              "why": "Supprimé means cancelled. En avance means early, which would be a nice surprise."
            },
            {
              "do": "Ask for the next train",
              "see": "You say “À quelle heure est le prochain train pour Dijon ?” The clerk answers “À dix-sept heures vingt, voie 3.” You write 17 h 20 and voie 3."
            },
            {
              "do": "Check your connection",
              "ask": "The Lyon train arrives at 16 h 55. Your connection leaves at 17 h 30. Do you have time?",
              "replies": [
                "Non : il part à 16 h 30.",
                "Oui : il reste une heure.",
                "Oui : il reste trente-cinq minutes."
              ],
              "right": 2,
              "why": "16 h 55 to 17 h 30 is 35 minutes: trente-cinq. It is enough, but not by much."
            }
          ],
          "record": "Write in French what you say when your train is late and you may miss your connection.",
          "after": "You read the board, did the sums and asked in French. That is a real travel skill."
        }
      },
      {
        "say": "Notice what you just used: the 24-hour clock, retard, prochain, vous. Nothing was new. Practice only makes it quick."
      },
      {
        "say": "Now the hotel. A room is rarely perfect, and a calm, polite complaint usually gets fixed. State the problem, then ask for the fix.",
        "board": {
          "title": "A room that is not right",
          "lines": [
            "Il n’y a pas de serviettes.",
            "La clé ne marche pas.",
            "La chambre est trop bruyante.",
            "Pouvez-vous changer la chambre ?"
          ]
        }
      },
      {
        "say": "Look at il n’y a pas de serviettes. After a negative, the article drops: de, not des. Il y a des serviettes, but il n’y a pas de serviettes."
      },
      {
        "check": {
          "ask": "There is no soap in the room. Which sentence is right?",
          "replies": [
            "Il n’y a pas du savon.",
            "Il n’y a pas des savon.",
            "Il n’y a pas de savon."
          ],
          "right": 2,
          "why": "After n’y a pas, du, de la and des all become de: pas de savon. Du savon is for a sentence with no negative."
        }
      },
      {
        "speak": {
          "text": "Il n’y a pas de serviettes dans la chambre.",
          "say": "eel nee ah pah duh sehr-vyeht dahN lah shahNbr",
          "means": "There are no towels in the room."
        }
      },
      {
        "speak": {
          "text": "Pouvez-vous changer la chambre, s’il vous plaît ?",
          "say": "poo-vay-voo shahN-zhay lah shahNbr, seel voo pleh",
          "means": "Can you change the room, please?"
        }
      },
      {
        "say": "Look at the slips people really make with all of this, and check your own sentences against the list before you say them.",
        "board": {
          "title": "Mistakes people really make",
          "lines": [
            "quinze said as cinq: 15 h ≠ 5 h",
            "il n’y a pas des… → il n’y a pas de…",
            "14 h 35 said as deux heures trente-cinq",
            "tu to a clerk or receptionist → vous"
          ]
        }
      },
      {
        "say": "Last piece: the bill. Hotels add a tourist tax in many French towns, per person per night, on top of the room. Check the total before you pay."
      },
      {
        "solve": {
          "title": "The hotel bill",
          "prompt": "A hotel room costs 78 euros a night. You stay three nights. The town adds a tourist tax of 1.50 euros per person per night, and there are two of you. What is the total in euros?",
          "answer": 243,
          "tolerance": 0.5,
          "unit": "euros",
          "hints": [
            "First the room: 78 euros times 3 nights.",
            "The tax is 1.50 times 2 people times 3 nights."
          ],
          "solution": "Room: 78 × 3 = 234 euros. Tax: 1.50 × 2 people × 3 nights = 9 euros. Total: 234 + 9 = 243 euros.",
          "after": "Room plus tax, two hundred forty-three euros. Always add the tax in your head before the desk does."
        }
      },
      {
        "listen": {
          "text": "Le train pour Lyon a trente minutes de retard.",
          "ask": "What did you hear?",
          "replies": [
            "The Lyon train is thirty minutes late",
            "The Lyon train leaves in thirty minutes",
            "The Lyon train is thirty minutes early"
          ],
          "right": 0,
          "why": "A trente minutes de retard is thirty minutes late. Retard is delay, which you know from the board."
        }
      },
      {
        "translate": {
          "ask": "Write in French: The train is cancelled.",
          "accept": [
            "Le train est supprimé.",
            "le train est annulé"
          ],
          "hint": "Le train est …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: There are no towels in the room.",
          "accept": [
            "Il n’y a pas de serviettes dans la chambre.",
            "il n’y a pas de serviettes",
            "il n’y a pas de serviette dans la chambre",
            "il n’y a pas de serviette"
          ],
          "hint": "Il n’y a pas … dans la chambre."
        }
      },
      {
        "note": {
          "prompt": "In your own words: your train is cancelled and you will miss a connection. What do you say, in what order?",
          "example": "Le train est supprimé. À quelle heure est le prochain train ? Je vais rater ma correspondance."
        }
      },
      {
        "pause": "Des questions ? Any questions about delays, times or hotel problems? Ask me — hold V to talk, or type it."
      }
    ],
    "recap": [
      "Trip length: count to the next full hour, add whole hours, add the last minutes. 14 h 35 to 17 h 10 is 155 minutes.",
      "Le train est supprimé, il a vingt minutes de retard, je vais rater ma correspondance, à quelle heure est le prochain train ?",
      "A hotel problem: state it, then ask for the fix. After n’y a pas, the article becomes de: pas de serviettes.",
      "Add the tourist tax before you pay: room times nights, plus tax times people times nights. Use vous with every clerk."
    ],
    "words": [
      {
        "term": "une correspondance",
        "means": "a connection",
        "say": "ewn koh-rehs-pohN-dahNs"
      },
      {
        "term": "supprimé",
        "means": "cancelled",
        "say": "sew-pree-may"
      },
      {
        "term": "le prochain train",
        "means": "the next train",
        "say": "luh proh-shaN traN"
      },
      {
        "term": "rater",
        "means": "to miss (a train)",
        "say": "rah-tay"
      },
      {
        "term": "le trajet",
        "means": "the trip; the journey",
        "say": "luh trah-zheh"
      },
      {
        "term": "durer",
        "means": "to last",
        "say": "dew-ray"
      },
      {
        "term": "une serviette",
        "means": "a towel",
        "say": "ewn sehr-vyeht"
      },
      {
        "term": "bruyant",
        "means": "noisy",
        "say": "brwee-yahN"
      },
      {
        "term": "ne marche pas",
        "means": "doesn’t work",
        "say": "nuh mahrsh pah"
      }
    ],
    "homework": {
      "deed": "Plan a real train trip and hotel bill in French",
      "how": "1. Open SNCF Connect and look up one real train for a date next month, for example Paris to Lyon. Do not buy anything. 2. Write the departure and arrival times as French words on the 24-hour clock, and work out the trip length in minutes. 3. Pretend it is 30 minutes late: write the new departure time and three French sentences you would say at the desk. 4. Look up one hotel’s price per night. Work out three nights plus a made-up tourist tax of 1.50 euros per person per night for two people. 5. Say it all aloud once.",
      "link": "https://www.sncf-connect.com"
    }
  },
  {
    "id": "fren104-6",
    "title": "Practice: saying what hurts, how long and how often",
    "minutes": 13,
    "goals": [
      "Give a full report: where it hurts, since when and what else",
      "Choose between depuis and pendant",
      "Read a medicine label’s instructions and work out the totals"
    ],
    "steps": [
      {
        "say": "Bonjour! You know j’ai mal à and depuis. Today you use them the way a pharmacist needs to hear them, and you learn to read what you are handed.",
        "board": {
          "title": "FREN 104 · Lesson 6: At the pharmacy",
          "lines": [
            "A full report: where, since when, what else",
            "Depuis or pendant",
            "Reading a label",
            "The pharmacist’s questions"
          ]
        }
      },
      {
        "say": "A pharmacist needs four facts: where it hurts, since when, what else you feel, and your allergies. Give them in that order and she can help fast."
      },
      {
        "say": "Here is one complete report. Notice it is only four short sentences. You do not need long French to be clear.",
        "board": {
          "title": "A full report",
          "lines": [
            "J’ai mal à la gorge depuis hier.",
            "J’ai aussi de la fièvre depuis ce matin.",
            "Ça me fait mal quand j’avale.",
            "Je ne suis pas allergique."
          ]
        }
      },
      {
        "phrase": {
          "text": "Ça me fait mal quand j’avale.",
          "say": "sah muh feh mahl kahN zhah-vahl",
          "means": "It hurts when I swallow."
        }
      },
      {
        "say": "Quand plus the present tells when it hurts: quand je marche, quand je mange, quand j’avale. Ça me fait mal is the pain you feel on that movement."
      },
      {
        "speak": {
          "text": "J’ai mal à la tête depuis ce matin.",
          "say": "zhay mahl ah lah teht duh-pwee suh mah-taN",
          "means": "I’ve had a headache since this morning."
        }
      },
      {
        "say": "Now the pair that confuses everyone. Depuis counts from a moment up to now. Pendant gives a length of time, planned or finished.",
        "board": {
          "title": "Depuis or pendant",
          "lines": [
            "depuis hier — since yesterday, until now",
            "depuis deux jours — for two days, still true",
            "pendant sept jours — for seven days (a set stretch)",
            "Prenez-le pendant sept jours."
          ]
        }
      },
      {
        "say": "English says I have had a cough for two days, in the past. French says je tousse depuis deux jours, in the present, because it is still going on."
      },
      {
        "check": {
          "ask": "The pharmacist says to take it for seven days. Which word fits? Prenez-le … sept jours.",
          "replies": [
            "depuis",
            "dans",
            "pendant"
          ],
          "right": 2,
          "why": "Pendant gives a planned length: pendant sept jours. Depuis counts from a past moment until now, and dans means in, as in dans deux jours."
        }
      },
      {
        "say": "Next, a label. Medicine labels use the same words everywhere. This one is made up, to read, not to follow.",
        "board": {
          "title": "Reading a label (made up)",
          "lines": [
            "Prenez deux comprimés, trois fois par jour.",
            "Avant les repas ou après les repas.",
            "Pendant cinq jours.",
            "Ne dépassez pas la dose."
          ]
        }
      },
      {
        "say": "A word of safety. We read labels here to understand them. Take only what a pharmacist or a doctor gives you, and follow the real label in your hand."
      },
      {
        "phrase": {
          "text": "Prenez deux comprimés, trois fois par jour.",
          "say": "pruh-nay duh kohN-pree-may, trwah fwah pahr zhoor",
          "means": "Take two tablets, three times a day."
        }
      },
      {
        "solve": {
          "title": "Count the tablets",
          "prompt": "The label says: « Prenez deux comprimés, trois fois par jour, pendant cinq jours. » How many tablets is that in all?",
          "answer": 30,
          "unit": "tablets",
          "hints": [
            "First find how many tablets a day: two, three times.",
            "Then multiply the daily number by the five days."
          ],
          "solution": "Per day: 2 × 3 = 6 tablets. For five days: 6 × 5 = 30 tablets.",
          "after": "Thirty tablets. Reading the numbers right is exactly what keeps people safe."
        }
      },
      {
        "phrase": {
          "text": "Ne dépassez pas la dose.",
          "say": "nuh day-pah-say pah lah dohz",
          "means": "Do not go over the dose."
        }
      },
      {
        "say": "Now listen for her questions. They come in the same order as your report, so you can answer in the same order.",
        "board": {
          "title": "What the pharmacist asks",
          "lines": [
            "Depuis combien de temps ?",
            "Où avez-vous mal ?",
            "Vous avez de la fièvre ?",
            "Vous prenez déjà un médicament ?"
          ]
        }
      },
      {
        "listen": {
          "text": "Depuis combien de temps avez-vous mal ?",
          "ask": "What is she asking?",
          "replies": [
            "How long have you had the pain?",
            "Where do you have the pain?",
            "How much does it cost?"
          ],
          "right": 0,
          "why": "Depuis combien de temps is for how long, literally since how much time. You answer with depuis and a time."
        }
      },
      {
        "speak": {
          "text": "Je prends déjà un médicament.",
          "say": "zhuh prahN day-zhah uhN may-dee-kah-mahN",
          "means": "I’m already taking a medicine."
        }
      },
      {
        "say": "Always say every medicine you already take and every allergy. If you have the box, show it. Pointing at it is fine and often clearer than words."
      },
      {
        "lab": {
          "title": "At the pharmacy counter",
          "at": 2,
          "intro": "Come to the bakery counter. Madame Odile has hung her green cross on it again. Give her your report and read what she hands you.",
          "steps": [
            {
              "do": "Say what and since when",
              "see": "You say “J’ai mal à la gorge depuis deux jours.” Madame Odile nods: “Et vous avez de la fièvre ?” You answer: “Un peu, depuis hier.”"
            },
            {
              "do": "Check your sentence",
              "ask": "You have been coughing for three days, and you still cough. Which is right?",
              "replies": [
                "Je tousse pendant trois jours.",
                "Je tousse depuis trois jours.",
                "J’ai toussé depuis trois jours."
              ],
              "right": 1,
              "why": "It is still going on, so the present with depuis. Pendant gives a set length, and the past does not go with depuis here."
            },
            {
              "do": "Hear the instructions",
              "see": "She hands you a made-up box: “Prenez un comprimé, deux fois par jour, après les repas, pendant six jours.”"
            },
            {
              "do": "Read it back",
              "ask": "How many tablets will you take in all?",
              "replies": [
                "6",
                "12",
                "24"
              ],
              "right": 1,
              "why": "One tablet, twice a day, for six days: 1 × 2 × 6 = 12."
            },
            {
              "do": "When do you take them?",
              "ask": "Which is right?",
              "replies": [
                "Before meals",
                "Only at night",
                "After meals"
              ],
              "right": 2,
              "why": "Après les repas is after meals. Avant les repas would be before."
            }
          ],
          "record": "Write the whole report you would give a pharmacist: where, since when, what else, and allergies.",
          "after": "Where, how long, what else, allergies. Four facts, and she can help you."
        }
      },
      {
        "say": "If you did not understand, say so. Nobody minds. Pouvez-vous répéter, plus lentement is one of the most useful sentences in any language."
      },
      {
        "phrase": {
          "text": "Pouvez-vous répéter, plus lentement ?",
          "say": "poo-vay-voo ray-pay-tay, plew lahN-tuh-mahN",
          "means": "Can you repeat, more slowly?"
        }
      },
      {
        "say": "Check your own sentences against the usual slips before you speak.",
        "board": {
          "title": "Mistakes people really make",
          "lines": [
            "à le oreille → à l’oreille",
            "depuis + past tense → depuis + present",
            "pendant for until now → depuis",
            "le gorge → la gorge (check the noun)"
          ]
        }
      },
      {
        "check": {
          "ask": "Your ear hurts. Which sentence is right?",
          "replies": [
            "J’ai mal au oreille.",
            "J’ai mal à le oreille.",
            "J’ai mal à l’oreille."
          ],
          "right": 2,
          "why": "Oreille is feminine and starts with a vowel, so à l’oreille. Au is for masculine nouns with a consonant, and à le is never written."
        }
      },
      {
        "solve": {
          "title": "How long does the box last?",
          "prompt": "A box holds 24 tablets. The label says: « Prenez deux comprimés, deux fois par jour. » How many days does one box last?",
          "answer": 6,
          "unit": "days",
          "hints": [
            "First find the tablets taken in one day.",
            "Then divide the 24 tablets by that number."
          ],
          "solution": "Per day: 2 × 2 = 4 tablets. 24 ÷ 4 = 6 days."
        }
      },
      {
        "explain": {
          "ask": "Explain when you use depuis and when you use pendant.",
          "look": [
            "depuis",
            "pendant",
            "now"
          ],
          "model": "Depuis counts from a moment in the past up to now, with the present tense: j’ai mal depuis hier. Pendant gives a length of time, planned or finished: prenez-le pendant sept jours."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I have had a cough for three days.",
          "accept": [
            "Je tousse depuis trois jours.",
            "Je tousse depuis 3 jours.",
            "depuis trois jours, je tousse"
          ],
          "hint": "Je … depuis trois jours."
        }
      },
      {
        "translate": {
          "ask": "Write in French: Take it for five days.",
          "accept": [
            "Prenez-le pendant cinq jours.",
            "Prenez-les pendant cinq jours.",
            "Prenez ça pendant cinq jours."
          ],
          "hint": "Prenez-le … cinq jours."
        }
      },
      {
        "speak": {
          "text": "Je tousse depuis hier.",
          "say": "zhuh too duh-pwee yehr",
          "means": "I’ve been coughing since yesterday."
        }
      },
      {
        "pause": "Des questions ? Any questions about depuis, pendant or reading a label? Ask me — hold V to talk, or type it."
      }
    ],
    "recap": [
      "A full report has four facts in order: where it hurts, since when, what else, and allergies.",
      "Depuis plus the present counts up to now: je tousse depuis trois jours. Pendant gives a set length: prenez-le pendant cinq jours.",
      "Read a label as numbers: deux comprimés, trois fois par jour, pendant cinq jours is 30 tablets. Never go over the dose.",
      "Say every medicine you take, show the box if you can, and ask Pouvez-vous répéter, plus lentement ? whenever you need it."
    ],
    "words": [
      {
        "term": "pendant",
        "means": "for; during",
        "say": "pahN-dahN"
      },
      {
        "term": "quand",
        "means": "when",
        "say": "kahN"
      },
      {
        "term": "ça me fait mal",
        "means": "it hurts me",
        "say": "sah muh feh mahl"
      },
      {
        "term": "un comprimé",
        "means": "a tablet",
        "say": "uhN kohN-pree-may"
      },
      {
        "term": "la dose",
        "means": "the dose",
        "say": "lah dohz"
      },
      {
        "term": "un médicament",
        "means": "a medicine",
        "say": "uhN may-dee-kah-mahN"
      },
      {
        "term": "trois fois par jour",
        "means": "three times a day",
        "say": "trwah fwah pahr zhoor"
      },
      {
        "term": "avant les repas",
        "means": "before meals",
        "say": "ah-vahN lay ruh-pah"
      },
      {
        "term": "après les repas",
        "means": "after meals",
        "say": "ah-preh lay ruh-pah"
      },
      {
        "term": "depuis combien de temps",
        "means": "for how long",
        "say": "duh-pwee kohN-byaN duh tahN"
      }
    ],
    "homework": {
      "deed": "Make a pocket health card in French for yourself",
      "how": "1. On an index card or in a phone note, write in French your own details: je suis allergique à … (or je n’ai pas d’allergie), and je prends … (or je ne prends pas de médicament). Only your own information. 2. Add four sentences: j’ai mal à …, depuis …, j’ai besoin d’un médecin, appelez une ambulance. 3. Add the numbers 15 and 112, and Pouvez-vous répéter, plus lentement ? 4. Say every line aloud once. 5. Keep the card private and carry it on your next trip. It is practice, not medical advice."
    }
  },
  {
    "id": "fren104-7",
    "title": "Practice: adjectives that agree, on harder cases",
    "minutes": 13,
    "goals": [
      "Check any phrase with a three-step routine: noun, ending, place",
      "Use the irregular feminines and the forms bel, nouvel and vieil",
      "Describe a lost object with agreeing adjectives and colors"
    ],
    "steps": [
      {
        "say": "Bonjour! Unit 1 gave you the rules. Today you meet the rule-breakers, and a routine to check any phrase in ten seconds.",
        "board": {
          "title": "FREN 104 · Lesson 7: Agreement practice",
          "lines": [
            "A three-step check",
            "Irregular feminines",
            "bel, nouvel, vieil",
            "Colors that never change"
          ]
        }
      },
      {
        "say": "The best learners of French do not memorize every phrase. They run the same short check on each one. Here it is.",
        "board": {
          "title": "The three-step check",
          "lines": [
            "1. Find the noun: gender and number",
            "2. Give every adjective that gender and number",
            "3. Place it: BAGS before, the rest after",
            "Then say it aloud: do you hear the feminine?"
          ]
        }
      },
      {
        "say": "Try it on: a white house, big. Maison is feminine singular. So grand becomes grande and blanc becomes blanche. Size goes before, color after."
      },
      {
        "phrase": {
          "text": "Une grande maison blanche.",
          "say": "ewn grahNd meh-zohN blahNsh",
          "means": "A big white house."
        }
      },
      {
        "say": "Now the rule-breakers. Many feminines are not just an e. Learn them in pairs, the masculine and then the feminine, and say each pair aloud.",
        "board": {
          "title": "Irregular feminines",
          "lines": [
            "blanc → blanche · long → longue · doux → douce",
            "nouveau → nouvelle · vieux → vieille · beau → belle",
            "frais → fraîche · cher → chère · gros → grosse",
            "bon → bonne · gentil → gentille · italien → italienne"
          ]
        }
      },
      {
        "say": "Three adjectives have a second masculine form before a vowel sound: bel, nouvel, vieil. Un bel hôtel, un nouvel ami, un vieil homme."
      },
      {
        "speak": {
          "text": "Un bel hôtel, un nouvel ami.",
          "say": "uhN behl oh-tehl, uhN noo-vehl ah-mee",
          "means": "A beautiful hotel, a new friend."
        }
      },
      {
        "say": "The plural of words in -eau is -eaux: beau becomes beaux, nouveau becomes nouveaux. They sound the same as the singular. Only the x on paper shows it."
      },
      {
        "check": {
          "ask": "Which is right? Des … hôtels.",
          "replies": [
            "beau",
            "beaus",
            "beaux"
          ],
          "right": 2,
          "why": "Beau takes an x in the plural: des beaux hôtels. Beaus does not exist, and beau is the singular."
        }
      },
      {
        "solve": {
          "title": "Feminine of vieux",
          "prompt": "Type the feminine form of vieux, as in: une … dame.",
          "answer": "vieille",
          "hints": [
            "It does not end in -e after x, so the ending changes.",
            "It ends in -ille, like gentille."
          ],
          "solution": "Vieux becomes vieille: une vieille dame. The same family as nouveau and nouvelle, beau and belle."
        }
      },
      {
        "solve": {
          "title": "Plural of nouveau",
          "prompt": "Type the plural form of nouveau, as in: des … hôtels.",
          "answer": "nouveaux",
          "hints": [
            "Words in -eau take an x in the plural.",
            "Add x to the whole word."
          ],
          "solution": "Nouveau becomes nouveaux: des nouveaux hôtels. Beau becomes beaux in the same way."
        }
      },
      {
        "say": "Notice the sound: bel, nouvel and vieil end like belle, nouvelle and vieille. That is why they exist: they avoid a clash of vowels."
      },
      {
        "say": "Colors have their own rules. Two kinds of color never change: names of things, like marron and orange, and shades like bleu clair and vert foncé.",
        "board": {
          "title": "Colors that never change",
          "lines": [
            "marron, orange: des yeux marron",
            "bleu clair, vert foncé: never change",
            "une valise bleu foncé · des sacs vert clair",
            "bleu or vert alone agree: une valise bleue"
          ]
        }
      },
      {
        "phrase": {
          "text": "Une valise bleu foncé.",
          "say": "ewn vah-leez bluh fohN-say",
          "means": "A dark blue suitcase."
        }
      },
      {
        "say": "With two adjectives, each keeps its own place: une jolie petite maison is a pretty little house, and une voiture rouge et noire a red and black car."
      },
      {
        "phrase": {
          "text": "Une jolie petite maison.",
          "say": "ewn zhoh-lee puh-teet meh-zohN",
          "means": "A pretty little house."
        }
      },
      {
        "say": "The same habit works for people and for things. Here the thing is the point: a clerk can only find your bag from what you say."
      },
      {
        "say": "Now a real use: a lost suitcase. At a lost-property desk you describe the object, not the story: size, color, one detail. Agreement shows which one.",
        "board": {
          "title": "A lost suitcase (a made-up report)",
          "lines": [
            "Ma valise est perdue.",
            "Elle est grande et noire.",
            "Elle a un ruban rouge et une étiquette blanche.",
            "Elle est assez vieille."
          ]
        }
      },
      {
        "speak": {
          "text": "Ma valise est grande et noire.",
          "say": "mah vah-leez eh grahNd ay nwahr",
          "means": "My suitcase is big and black."
        }
      },
      {
        "phrase": {
          "text": "Elle est assez vieille.",
          "say": "ehl eh tah-say vyehy",
          "means": "It’s quite old."
        }
      },
      {
        "speak": {
          "text": "Elle a un ruban rouge et une étiquette blanche.",
          "say": "ehl ah uhN rew-baN roozh ay ewn ay-tee-keht blahNsh",
          "means": "It has a red ribbon and a white tag."
        }
      },
      {
        "lab": {
          "title": "Lost property at the café",
          "at": 1,
          "intro": "Come and sit at the café table. Bastien keeps a lost-property shelf and he is describing what is on it. Match your adjectives to his nouns.",
          "steps": [
            {
              "do": "Hear Bastien’s list",
              "see": "He holds up a made-up note: “Une grande valise bleue, un vieux parapluie noir et un petit sac marron.”"
            },
            {
              "do": "Pick the umbrella’s form",
              "ask": "Parapluie is masculine. Which is right: un … parapluie noir?",
              "replies": [
                "vieille",
                "vieil",
                "vieux"
              ],
              "right": 2,
              "why": "Parapluie is masculine singular and starts with a consonant sound, so vieux. Vieil is for a vowel sound, and vieille is feminine."
            },
            {
              "do": "Describe the bag",
              "ask": "Sac is masculine, and marron never changes. Which is right?",
              "replies": [
                "un sac petit marron",
                "un petit sac marron",
                "une petite sac marrons"
              ],
              "right": 1,
              "why": "Petit is a BAGS word, so it goes before: un petit sac. Marron never changes. The other two break gender or position."
            },
            {
              "do": "Describe two bags",
              "ask": "Two small blue bags. Which is right?",
              "replies": [
                "deux petits sacs bleus",
                "deux petits sacs bleu",
                "deux petites sacs bleus"
              ],
              "right": 0,
              "why": "Sacs is masculine plural, so petits and bleus. Petites is feminine, and bleu without s would be singular."
            },
            {
              "do": "Report to Bastien",
              "see": "You say “Ma valise est grande et bleue, avec un ruban rouge.” He writes it down and says “C’est noté.”"
            }
          ],
          "record": "Describe one thing you own in French with two adjectives, matching the noun.",
          "after": "Find the noun first, then match the adjectives. You did that four times without a slip."
        }
      },
      {
        "say": "Check yourself against the slips people really make, and remember: when you are unsure of a noun’s gender, a dictionary tells you in a second.",
        "board": {
          "title": "Mistakes people really make",
          "lines": [
            "une femme heureux → une femme heureuse",
            "un beau hôtel → un bel hôtel",
            "une valise bleue foncé → une valise bleu foncé",
            "des yeux marrons → des yeux marron"
          ]
        }
      },
      {
        "check": {
          "ask": "Which is right? Elle a les yeux …",
          "replies": [
            "marrons",
            "marron",
            "marronnes"
          ],
          "right": 1,
          "why": "Marron is also the name of a chestnut, so as a color it never changes: les yeux marron."
        }
      },
      {
        "listen": {
          "text": "Une grande valise bleue et un vieux sac.",
          "ask": "What do you hear?",
          "replies": [
            "A big blue suitcase and an old bag",
            "A small blue suitcase and an old bag",
            "A big blue suitcase and a new bag"
          ],
          "right": 0,
          "why": "Grande, bleue and vieux: big, blue, old. Valise is feminine, so grande and bleue. Sac is masculine, so vieux."
        }
      },
      {
        "translate": {
          "ask": "Write in French: an old friend (a man).",
          "accept": [
            "Un vieil ami.",
            "un vieil ami"
          ],
          "hint": "Un vi… ami."
        }
      },
      {
        "translate": {
          "ask": "Write in French: She has green eyes and long hair.",
          "accept": [
            "Elle a les yeux verts et les cheveux longs.",
            "elle a des yeux verts et des cheveux longs",
            "elle a les yeux verts et de longs cheveux",
            "elle a de longs cheveux et les yeux verts"
          ],
          "hint": "Elle a les yeux … et les cheveux …"
        }
      },
      {
        "note": {
          "prompt": "In your own words: what are the three steps for checking an adjective in a French phrase?",
          "example": "Find the noun and its gender and number, match each adjective, then place it: BAGS before, the rest after."
        }
      },
      {
        "pause": "Des questions ? Any questions about agreement or colors? Ask me — hold V to talk, or type it."
      }
    ],
    "recap": [
      "Check any phrase in three steps: find the noun’s gender and number, match every adjective, then place it (BAGS before, the rest after).",
      "Irregular feminines come in pairs: blanc / blanche, long / longue, nouveau / nouvelle, vieux / vieille, beau / belle, frais / fraîche.",
      "Before a vowel sound: un bel hôtel, un nouvel ami, un vieil homme. Plural of -eau is -eaux: beaux, nouveaux.",
      "Marron and orange never change, and neither do shades like bleu foncé. Describe a lost object by size, color and one detail."
    ],
    "words": [
      {
        "term": "nouveau / nouvelle",
        "means": "new",
        "say": "noo-voh / noo-vehl"
      },
      {
        "term": "vieux / vieille",
        "means": "old",
        "say": "vyuh / vyehy"
      },
      {
        "term": "long / longue",
        "means": "long",
        "say": "lohN / lohNg"
      },
      {
        "term": "blanc / blanche",
        "means": "white",
        "say": "blahN / blahNsh"
      },
      {
        "term": "cher / chère",
        "means": "dear; expensive",
        "say": "shehr"
      },
      {
        "term": "bel",
        "means": "beautiful (before a vowel)",
        "say": "behl"
      },
      {
        "term": "beaux",
        "means": "beautiful (plural)",
        "say": "boh"
      },
      {
        "term": "foncé",
        "means": "dark (a shade)",
        "say": "fohN-say"
      },
      {
        "term": "clair",
        "means": "light (a shade)",
        "say": "klehr"
      },
      {
        "term": "une valise",
        "means": "a suitcase",
        "say": "ewn vah-leez"
      },
      {
        "term": "perdu(e)",
        "means": "lost",
        "say": "pehr-dew"
      }
    ],
    "homework": {
      "deed": "Build an adjective table and describe five things at home",
      "how": "1. In a spreadsheet or on paper, make four columns: masculine, feminine, masculine plural, feminine plural. 2. Fill in twelve adjectives, at least six from today’s irregular list. 3. Pick five objects in your room and write one French sentence for each with two adjectives, matching the noun. 4. Check every sentence with the three steps, and look up any noun’s gender in a dictionary. 5. Say the five sentences aloud.",
      "link": "https://www.wordreference.com/enfr/"
    }
  },
  {
    "id": "fren104-8",
    "title": "Practice: forecasts, packing and comparing places",
    "minutes": 13,
    "goals": [
      "Read a French forecast and turn Celsius into Fahrenheit",
      "Decide what to pack, with donc",
      "Compare amounts with plus de and moins de, and use meilleur and mieux"
    ],
    "steps": [
      {
        "say": "Bonjour! You know il fait chaud and plus … que. Today you read a forecast like the ones French sites print, and use it to decide what to pack.",
        "board": {
          "title": "FREN 104 · Lesson 8: Forecasts and comparing",
          "lines": [
            "Reading a forecast",
            "Celsius to Fahrenheit",
            "Packing, with donc",
            "plus de, meilleur, mieux"
          ]
        }
      },
      {
        "say": "A forecast gives you the day in parts, a number, and a warning. Read it in that order and you will not be surprised by the afternoon.",
        "board": {
          "title": "A made-up forecast",
          "lines": [
            "Demain à Lyon : le matin, nuageux.",
            "L’après-midi, du soleil. Il va faire beau.",
            "Températures : entre huit et dix-sept degrés.",
            "Le soir, il y a du vent."
          ]
        }
      },
      {
        "say": "Nuageux is cloudy. Le matin, l’après-midi and le soir are the parts of the day. Il va faire beau is the near future of il fait beau: it will be nice."
      },
      {
        "phrase": {
          "text": "Le matin, il y a des nuages.",
          "say": "luh mah-taN, eel ee ah day new-ahzh",
          "means": "In the morning there are clouds."
        }
      },
      {
        "phrase": {
          "text": "Entre huit et dix-sept degrés.",
          "say": "ahNtr weet ay dee-seht duh-gray",
          "means": "Between eight and seventeen degrees."
        }
      },
      {
        "phrase": {
          "text": "Il va faire beau demain.",
          "say": "eel vah fehr boh duh-maN",
          "means": "It’s going to be nice tomorrow."
        }
      },
      {
        "say": "Celsius feels odd to an American. Rough shortcut: double it and add thirty. The exact rule is times nine, divide by five, add thirty-two."
      },
      {
        "solve": {
          "title": "Celsius to Fahrenheit",
          "prompt": "The forecast for Montréal says 25 degrees Celsius. What is that in degrees Fahrenheit? Use × 9 ÷ 5 + 32.",
          "answer": 77,
          "tolerance": 0.5,
          "unit": "°F",
          "hints": [
            "First 25 × 9 = 225, then divide by 5.",
            "225 ÷ 5 = 45. Now add 32."
          ],
          "solution": "25 × 9 = 225. 225 ÷ 5 = 45. 45 + 32 = 77 °F. The shortcut gives 80, close enough for packing.",
          "after": "Seventy-seven Fahrenheit, a warm day. Now you can read any French forecast."
        }
      },
      {
        "say": "Now turn weather into a decision. Donc means so. First the weather, then donc, then what you take. Prendre is to take: je prends.",
        "board": {
          "title": "Deciding what to pack",
          "lines": [
            "Il va pleuvoir, donc je prends un parapluie.",
            "Il fait froid, donc je prends un manteau.",
            "Il y a du soleil, donc je prends des lunettes.",
            "je prends · tu prends · il prend"
          ]
        }
      },
      {
        "speak": {
          "text": "Il va pleuvoir, donc je prends un parapluie.",
          "say": "eel vah pluh-vwahr, dohNk zhuh prahN uhN pah-rah-plwee",
          "means": "It’s going to rain, so I’m taking an umbrella."
        }
      },
      {
        "check": {
          "ask": "It is minus two and windy. What do you take?",
          "replies": [
            "des lunettes de soleil",
            "un manteau",
            "un parapluie"
          ],
          "right": 1,
          "why": "Moins deux is below freezing, so un manteau, a coat. Sunglasses are for sun and an umbrella is for rain."
        }
      },
      {
        "say": "One more tip: French writes the number and the unit with a space, like 17 °C, and says dix-sept degrés. Read the unit before anything else."
      },
      {
        "say": "Next, comparing amounts. With an adjective, plus comes straight before it: plus chaud. With a noun you add de: plus de soleil, moins de pluie.",
        "board": {
          "title": "Comparing amounts",
          "lines": [
            "plus de soleil que — more sun than",
            "moins de pluie que — less rain than",
            "Brest a plus de pluie que Lyon.",
            "Adjective: plus chaud · noun: plus de pluie"
          ]
        }
      },
      {
        "say": "After plus de and moins de there is never an article. Not plus du soleil, not plus de la pluie: just plus de soleil, plus de pluie."
      },
      {
        "phrase": {
          "text": "Brest a plus de pluie que Lyon.",
          "say": "brehst ah plew duh plwee kuh lee-ohN",
          "means": "Brest has more rain than Lyon."
        }
      },
      {
        "check": {
          "ask": "Fill in: Il y a … vent à Brest qu’à Lyon.",
          "replies": [
            "plus du",
            "plus des",
            "plus de"
          ],
          "right": 2,
          "why": "After plus, moins and a noun comes de with no article: plus de vent. Plus du is a common slip from du vent."
        }
      },
      {
        "say": "Meilleur describes a noun and agrees with it: la météo est meilleure demain. Mieux goes with a verb: on voit mieux quand il y a du soleil."
      },
      {
        "speak": {
          "text": "La météo est meilleure demain.",
          "say": "lah may-tay-oh eh meh-yuhr duh-maN",
          "means": "The weather is better tomorrow."
        }
      },
      {
        "speak": {
          "text": "Il y a du vent le soir.",
          "say": "eel ee ah dew vahN luh swahr",
          "means": "There is wind in the evening."
        }
      },
      {
        "say": "Notice how the tools fit together: the weather gives the reason, donc gives the decision, and plus de gives the comparison."
      },
      {
        "say": "Check your own sentences against the slips people really make, especially il fait, which English speakers keep turning into il est.",
        "board": {
          "title": "Mistakes people really make",
          "lines": [
            "il est froid → il fait froid",
            "plus bon → meilleur",
            "plus du soleil → plus de soleil",
            "70 °F is about 21 °C, not 70 degrees"
          ]
        }
      },
      {
        "say": "And always read the unit. A French forecast means Celsius. Pack from the number without converting, and you wear a coat in a heat wave."
      },
      {
        "solve": {
          "title": "How much warmer?",
          "prompt": "Lyon is 24 degrees and Brest is 14 degrees. How many degrees warmer is Lyon?",
          "answer": 10,
          "unit": "degrees",
          "hints": [
            "Subtract the smaller number from the larger.",
            "24 minus 14."
          ],
          "solution": "24 − 14 = 10 degrees. Il fait dix degrés de plus à Lyon qu’à Brest."
        }
      },
      {
        "lab": {
          "title": "The four-day map",
          "at": 0,
          "intro": "Come to the demonstration table. I have chalked a made-up week for Lyon: day, weather, temperature. Read it, compare it, and decide what to pack.",
          "steps": [
            {
              "do": "Read the board",
              "see": "Chalked up: lundi, soleil, 22 · mardi, nuages, 18 · mercredi, pluie, 13 · jeudi, pluie et vent, 9. All in degrees Celsius."
            },
            {
              "do": "Compare two days",
              "ask": "Which sentence is true?",
              "replies": [
                "Il fait plus chaud lundi que mardi.",
                "Il fait moins chaud lundi que jeudi.",
                "Il fait aussi chaud mercredi que lundi."
              ],
              "right": 0,
              "why": "Lundi is 22 and mardi is 18, so lundi is warmer: plus chaud. Jeudi at 9 is the coldest day."
            },
            {
              "do": "Pack for Wednesday",
              "ask": "Wednesday is 13 degrees and rainy. Which line fits?",
              "replies": [
                "Il pleut, donc je prends des lunettes.",
                "Il pleut, donc je prends un parapluie.",
                "Il fait chaud, donc je prends un parapluie."
              ],
              "right": 1,
              "why": "Rain means an umbrella: donc je prends un parapluie. Sunglasses are for sun, and 13 degrees is not hot."
            },
            {
              "do": "Convert Monday",
              "see": "Monday is 22 °C. Twenty-two times nine over five is 39.6, plus thirty-two: about 72 °F, a mild spring day."
            },
            {
              "do": "Compare amounts",
              "ask": "Monday has sun and Wednesday has rain. Which is right?",
              "replies": [
                "Lundi a plus soleil que mercredi.",
                "Lundi a plus du soleil que mercredi.",
                "Lundi a plus de soleil que mercredi."
              ],
              "right": 2,
              "why": "Plus de plus the noun, with no article: plus de soleil. Plus du soleil and plus soleil are both slips."
            }
          ],
          "record": "Write three sentences about next week’s weather where you live and what you will pack.",
          "after": "Forecast, number, decision. That is how weather turns into a plan."
        }
      },
      {
        "listen": {
          "text": "Demain, il fait plus froid qu’aujourd’hui.",
          "ask": "What do you hear?",
          "replies": [
            "Tomorrow will be colder than today",
            "Tomorrow will be warmer than today",
            "Tomorrow will be as cold as today"
          ],
          "right": 0,
          "why": "Plus froid que is colder than. Plus chaud would be warmer, and aussi would be the same."
        }
      },
      {
        "translate": {
          "ask": "Write in French: Tomorrow it is going to be cold.",
          "accept": [
            "Demain, il va faire froid.",
            "demain il va faire froid"
          ],
          "hint": "Demain, il va … froid."
        }
      },
      {
        "translate": {
          "ask": "Write in French: There is more rain in Brest than in Lyon.",
          "accept": [
            "Il y a plus de pluie à Brest qu’à Lyon.",
            "il pleut plus à Brest qu’à Lyon",
            "Brest a plus de pluie que Lyon."
          ],
          "hint": "Il y a plus … pluie à Brest …"
        }
      },
      {
        "explain": {
          "ask": "Explain when you say plus + adjective and when you say plus de + noun.",
          "look": [
            "plus",
            "de",
            "noun"
          ],
          "model": "With an adjective, plus comes straight before it: il fait plus chaud. With a noun, you add de and no article: il y a plus de soleil."
        }
      },
      {
        "pause": "Des questions ? Any questions about forecasts, packing or comparing? Ask me — hold V to talk, or type it."
      }
    ],
    "recap": [
      "Read a forecast in parts: le matin, l’après-midi, le soir, then the number and the warning. Il va faire beau is the near future.",
      "French forecasts use Celsius. To convert: times nine, divide by five, add thirty-two. 25 °C is 77 °F.",
      "Turn weather into a plan with donc: il va pleuvoir, donc je prends un parapluie.",
      "Plus chaud with an adjective, plus de pluie with a noun and no article. Meilleur goes with a noun, mieux with a verb."
    ],
    "words": [
      {
        "term": "la météo",
        "means": "the weather forecast",
        "say": "lah may-tay-oh"
      },
      {
        "term": "la température",
        "means": "the temperature",
        "say": "lah tahN-pay-rah-tewr"
      },
      {
        "term": "un parapluie",
        "means": "an umbrella",
        "say": "uhN pah-rah-plwee"
      },
      {
        "term": "un manteau",
        "means": "a coat",
        "say": "uhN mahN-toh"
      },
      {
        "term": "des lunettes de soleil",
        "means": "sunglasses",
        "say": "day lew-neht duh soh-lay"
      },
      {
        "term": "nuageux",
        "means": "cloudy",
        "say": "new-ah-zhuh"
      },
      {
        "term": "le matin",
        "means": "the morning",
        "say": "luh mah-taN"
      },
      {
        "term": "l’après-midi",
        "means": "the afternoon",
        "say": "lah-preh mee-dee"
      },
      {
        "term": "le soir",
        "means": "the evening",
        "say": "luh swahr"
      },
      {
        "term": "donc",
        "means": "so; therefore",
        "say": "dohNk"
      },
      {
        "term": "mieux",
        "means": "better (with a verb)",
        "say": "myuh"
      },
      {
        "term": "plus de",
        "means": "more (of a noun)",
        "say": "plew duh"
      }
    ],
    "homework": {
      "deed": "Keep a five-day weather log in French",
      "how": "1. Make a table with five rows. Each day, spend three minutes on it. 2. Each day write in French: the date, the weather (il fait… / il pleut…), the temperature in Celsius and in Fahrenheit. 3. From day two, add one comparison with the day before using plus … que, moins … que or plus de. 4. Add what you wore or packed with donc. 5. Read the five entries aloud on the last day. Check the Celsius figure on Météo-France or any forecast site.",
      "link": "https://meteofrance.com"
    }
  },
  {
    "id": "fren104-9",
    "title": "On the job: checking a guest in at a hotel desk",
    "minutes": 14,
    "goals": [
      "Check a French-speaking guest in: reservation, ID, room, floor and breakfast",
      "Explain check-out time and the tourist tax clearly",
      "Write a short handoff note for the next person on duty"
    ],
    "steps": [
      {
        "say": "Bonjour! Unit 3 is the job. Today you work a hotel front desk, and a French-speaking guest is walking in with his suitcase.",
        "board": {
          "title": "FREN 104 · Lesson 9: Au comptoir de l’hôtel",
          "lines": [
            "The case: Monsieur Girard arrives",
            "Greeting and the reservation",
            "ID, key, floor, breakfast",
            "The handoff note"
          ]
        }
      },
      {
        "say": "It is six. Monsieur Girard has driven from Lyon, speaks no English, and is tired. A calm desk in French is the best welcome he can get."
      },
      {
        "say": "First, the standards of a good front desk. They are the same in any language, and a guest notices every one of them.",
        "board": {
          "title": "Standards of a good front desk",
          "lines": [
            "Bonjour first, vous always, and a smile",
            "Check the name against the reservation",
            "Ask for ID: passport or identity card",
            "Say the room number quietly, or write it down"
          ]
        }
      },
      {
        "say": "Your tools: the reservation screen, the key card, the invoice (la facture) and a form. Guests from outside the EU fill in a police form."
      },
      {
        "say": "Now the check-in itself. These are the sentences you will say, in the order you will say them. Learn the order, and the French follows.",
        "board": {
          "title": "The check-in",
          "lines": [
            "Bonjour monsieur. Vous avez une réservation ?",
            "À quel nom, s’il vous plaît ?",
            "Votre passeport, s’il vous plaît.",
            "Voici votre clé : chambre 8, au troisième étage."
          ]
        }
      },
      {
        "phrase": {
          "text": "Vous avez une réservation ?",
          "say": "voo zah-vay ewn ray-zehr-vah-syohN",
          "means": "Do you have a reservation?"
        }
      },
      {
        "phrase": {
          "text": "À quel nom, s’il vous plaît ?",
          "say": "ah kehl nohN, seel voo pleh",
          "means": "Under what name, please?"
        }
      },
      {
        "phrase": {
          "text": "Votre passeport, s’il vous plaît.",
          "say": "voh-truh pahs-pohr, seel voo pleh",
          "means": "Your passport, please."
        }
      },
      {
        "say": "A French fact that trips everyone: the ground floor is le rez-de-chaussée. Le premier étage is one floor up, le troisième three floors up."
      },
      {
        "check": {
          "ask": "A guest’s room is au deuxième étage. How many floors up is that from the ground floor?",
          "replies": [
            "One",
            "Two",
            "Three"
          ],
          "right": 1,
          "why": "The ground floor is le rez-de-chaussée, zero. Premier étage is one up, deuxième is two up. In the U.S. that would be the third floor."
        }
      },
      {
        "speak": {
          "text": "Voici votre clé, chambre huit.",
          "say": "vwah-see voh-truh klay, shahNbr weet",
          "means": "Here is your key, room eight."
        }
      },
      {
        "speak": {
          "text": "Le petit déjeuner est servi de sept à dix heures.",
          "say": "luh puh-tee day-zhuh-nay eh sehr-vee duh seht ah dee zuhr",
          "means": "Breakfast is served from seven to ten."
        }
      },
      {
        "say": "Habit worth keeping: say a number in words, and write it on paper too. A tired guest remembers what he can see."
      },
      {
        "say": "The end of the stay has its own sentences. Check-out is often before eleven or noon, but your hotel sets it. The tax is its own bill line.",
        "board": {
          "title": "Check-out and the bill",
          "lines": [
            "Le départ est avant onze heures.",
            "La taxe de séjour est en plus.",
            "Voici votre facture.",
            "Bon séjour !"
          ]
        }
      },
      {
        "say": "La taxe de séjour is a small tourist tax, per person per night. Each town sets its own, so show it on its own line and the guest sees why."
      },
      {
        "phrase": {
          "text": "Le départ est avant onze heures.",
          "say": "luh day-pahr eh tah-vahN ohN-zuhr",
          "means": "Check-out is before eleven o’clock."
        }
      },
      {
        "speak": {
          "text": "Bon séjour !",
          "say": "bohN say-zhoor",
          "means": "Enjoy your stay!"
        }
      },
      {
        "lab": {
          "title": "The front desk",
          "at": 1,
          "intro": "Come to the café table. Bastien will play Monsieur Girard, just in from the road. You are at the desk.",
          "steps": [
            {
              "do": "Greet him",
              "see": "Bastien sets down a made-up suitcase: “Bonjour. J’ai une réservation au nom de Girard.” You answer: “Bonjour monsieur. Un instant, s’il vous plaît.”"
            },
            {
              "do": "Confirm the name",
              "ask": "Which sentence asks under what name the booking is?",
              "replies": [
                "Quelle heure est-il ?",
                "À quel nom, s’il vous plaît ?",
                "Où est la gare ?"
              ],
              "right": 1,
              "why": "À quel nom is under what name, the first thing a desk asks. The other two are about the time and the station."
            },
            {
              "do": "Take his ID",
              "see": "You say “Votre passeport, s’il vous plaît.” He hands it over. You check the name on the screen, then give the passport back."
            },
            {
              "do": "Give him the room",
              "ask": "Room 8, third floor. What do you say?",
              "replies": [
                "Chambre trois, au huitième étage.",
                "Chambre huit, au rez-de-chaussée.",
                "Chambre huit, au troisième étage."
              ],
              "right": 2,
              "why": "Chambre huit, au troisième étage: room, then floor. The others swap the numbers or send him to the ground floor."
            },
            {
              "do": "Answer about breakfast",
              "ask": "He asks: « Le petit déjeuner, c’est à quelle heure ? » It is 7 to 10. What do you say?",
              "replies": [
                "De sept heures à dix heures.",
                "À dix-sept heures dix.",
                "Avant onze heures."
              ],
              "right": 0,
              "why": "De sept heures à dix heures is from seven to ten. Dix-sept heures dix is 5:10 p.m., and avant onze heures is check-out."
            }
          ],
          "record": "Write in French the five things you say when you check a guest in, in order.",
          "after": "Name, ID, room, floor, breakfast. That is a check-in, and it took you one minute."
        }
      },
      {
        "say": "Say prices slowly and show the number on paper. “Deux cent quarante-trois euros” is long, and a tired guest wants to read it, not only hear it."
      },
      {
        "say": "Now the part an employer notices: the handoff. When your shift ends, the next person must know what you know, without asking you."
      },
      {
        "say": "A good handoff note has who, which room, how long, any special request, and what is left to do. Short lines, times in 24 hours, no extra words.",
        "board": {
          "title": "A handoff note (model)",
          "lines": [
            "Objet : Arrivée de M. Girard, chambre 8",
            "M. Girard arrive à 18 h.",
            "Chambre 8 : deux nuits, deux personnes.",
            "Petit déjeuner compris. Départ avant 11 h."
          ]
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "The handoff note",
          "prompt": "Write the handoff note for the night manager, in French, in four short lines: the subject (Objet), the guest and the room, how many nights and people, and breakfast or check-out.",
          "starter": "Objet : ",
          "tests": [
            {
              "name": "Starts with an Objet line",
              "uses": "Objet"
            },
            {
              "name": "Names the room (chambre)",
              "uses": "chambre"
            },
            {
              "name": "Says how many nights",
              "uses": "nuits?"
            },
            {
              "name": "Mentions breakfast or check-out",
              "uses": "petit déjeuner|départ",
          "flags": "i"
            },
            {
              "name": "Is four short lines, about 15 to 70 words",
              "words": [
                15,
                70
              ]
            },
            {
              "name": "Uses vous or no pronoun, never tu",
              "lacks": "\\btu\\b"
            }
          ],
          "hints": [
            "Start with Objet : Arrivée de M. Girard, chambre 8.",
            "Next line: Chambre 8 : deux nuits, deux personnes.",
            "Finish with Petit déjeuner compris. Départ avant 11 h."
          ],
          "solution": "Objet : Arrivée de M. Girard, chambre 8\nM. Girard arrive à 18 h.\nChambre 8 : deux nuits, deux personnes.\nPetit déjeuner compris, de 7 h à 10 h.\nDépart dimanche avant 11 h.",
          "review": "Look for a clear Objet line, the room and the nights, breakfast and check-out, times in the 24-hour style, and no tu.",
          "after": "Clear, short, complete. The night manager can act on that without calling you."
        }
      },
      {
        "check": {
          "ask": "A guest walks up. Which opening is best at a hotel desk?",
          "replies": [
            "Salut, tu as une réservation ?",
            "Bonjour madame, vous avez une réservation ?",
            "Madame, réservation ?"
          ],
          "right": 1,
          "why": "Bonjour first, vous with a guest, and a full question. The other two are too casual or too curt for a desk."
        }
      },
      {
        "listen": {
          "text": "Le petit déjeuner est de sept heures à dix heures.",
          "ask": "When is breakfast?",
          "replies": [
            "From 7 to 10 a.m.",
            "From 10 to 11 a.m.",
            "From 5 to 7 p.m."
          ],
          "right": 0,
          "why": "De sept heures à dix heures is from 7 to 10. Dix-sept would be 5 p.m., and the clock after noon keeps counting."
        }
      },
      {
        "translate": {
          "ask": "Write in French: Here is your key, room twelve.",
          "accept": [
            "Voici votre clé, chambre douze.",
            "voici votre clé chambre douze",
            "voici votre clé, chambre 12"
          ],
          "hint": "Voici votre …, chambre …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: Check-out is before eleven o’clock.",
          "accept": [
            "Le départ est avant onze heures.",
            "le départ est avant 11 heures",
            "le départ est avant 11 h"
          ],
          "hint": "Le départ est … onze heures."
        }
      },
      {
        "note": {
          "prompt": "In your own words: the steps of a check-in, in order, and what you say at each.",
          "example": "Greet, ask the name, ID, give the room and floor, breakfast time, check-out time."
        }
      },
      {
        "pause": "Des questions ? Any questions about the desk, the floors or the note? Ask me — hold V to talk, or type it."
      }
    ],
    "recap": [
      "A check-in goes: greet, reservation and name, ID, room and floor, breakfast, check-out. Vous with every guest.",
      "The ground floor is le rez-de-chaussée, so le deuxième étage is two floors up (the third floor in the U.S.).",
      "The tourist tax, la taxe de séjour, is charged per person per night and shown on its own line of the bill.",
      "A handoff note is short and complete: subject, who, room, nights, breakfast, check-out, times in 24 hours."
    ],
    "words": [
      {
        "term": "la réservation",
        "means": "the reservation",
        "say": "lah ray-zehr-vah-syohN"
      },
      {
        "term": "la clé",
        "means": "the key",
        "say": "lah klay"
      },
      {
        "term": "le rez-de-chaussée",
        "means": "the ground floor",
        "say": "luh ray-duh-shoh-say"
      },
      {
        "term": "un étage",
        "means": "a floor; a storey",
        "say": "uhN nay-tahzh"
      },
      {
        "term": "le passeport",
        "means": "the passport",
        "say": "luh pahs-pohr"
      },
      {
        "term": "la facture",
        "means": "the invoice; the bill",
        "say": "lah fahk-tewr"
      },
      {
        "term": "la taxe de séjour",
        "means": "the tourist tax",
        "say": "lah tahks duh say-zhoor"
      },
      {
        "term": "le départ",
        "means": "the departure; check-out",
        "say": "luh day-pahr"
      },
      {
        "term": "un séjour",
        "means": "a stay",
        "say": "uhN say-zhoor"
      },
      {
        "term": "à quel nom",
        "means": "under what name",
        "say": "ah kehl nohN"
      }
    ],
    "homework": {
      "deed": "Write a check-in script and a handoff note in French",
      "how": "1. Invent a guest and a small hotel. 2. Write the whole check-in as a dialogue: greeting, reservation, name, ID, room and floor (count the French way), breakfast times, check-out time, the tourist tax, goodbye. 3. Write the handoff note for the night manager in four lines with times on the 24-hour clock. 4. Read the dialogue aloud twice, once as each person, and record it on your phone if you can. 5. Check every vous and every number against your notes."
    }
  },
  {
    "id": "fren104-10",
    "title": "On the job: helping a traveler at the station",
    "minutes": 14,
    "goals": [
      "Tell a traveler his train is cancelled and offer the next one",
      "Write a clear itinerary in French with times, station and platform",
      "Say what you cannot decide and send him to the right window"
    ],
    "steps": [
      {
        "say": "Bonjour! Today you work an information desk at a station. A traveler comes up whose train has just been cancelled, and he needs your help.",
        "board": {
          "title": "FREN 104 · Lesson 10: À l’accueil de la gare",
          "lines": [
            "The case: a cancelled train",
            "Standards of a helper",
            "Tools: board, app, machine, window",
            "The written itinerary"
          ]
        }
      },
      {
        "say": "The traveler is Monsieur Roux. He speaks no English. His 14 h 35 train from Paris to Lyon is supprimé, and he has a meeting in Lyon at 18 h 30."
      },
      {
        "say": "First the standards. A good helper is slow, clear and honest. Those three habits matter more than perfect grammar.",
        "board": {
          "title": "Standards of a helper",
          "lines": [
            "Speak slowly and keep sentences short",
            "Give times on the 24-hour clock, always",
            "Write it down: times, station, platform",
            "Never promise what you do not know"
          ]
        }
      },
      {
        "say": "Tools: the board, the SNCF Connect app, the ticket machine (la borne) and the window (le guichet). Platforms are often posted twenty minutes ahead."
      },
      {
        "say": "Name the station, not only the city. Big cities have several. Paris Gare de Lyon is a station in Paris, and Lyon Part-Dieu is Lyon’s main one."
      },
      {
        "say": "Now the words. You open with an offer to help, then you give the news, then the next step. In that order he stays calm.",
        "board": {
          "title": "Helping a traveler",
          "lines": [
            "Je peux vous aider ?",
            "Votre train est supprimé.",
            "Le prochain part à 15 h 55.",
            "Je vous écris l’horaire."
          ]
        }
      },
      {
        "phrase": {
          "text": "Je peux vous aider ?",
          "say": "zhuh puh voo zeh-day",
          "means": "Can I help you?"
        }
      },
      {
        "phrase": {
          "text": "Votre train est supprimé.",
          "say": "voh-truh traN eh sew-pree-may",
          "means": "Your train is cancelled."
        }
      },
      {
        "speak": {
          "text": "Votre train part à quinze heures cinquante-cinq.",
          "say": "voh-truh traN pahr ah kaNz uhr saN-kahNt-saNk",
          "means": "Your train leaves at 15:55."
        }
      },
      {
        "say": "One more habit: when the traveler repeats a time back, listen for a wrong digit. Quinze and cinq, seize and six, sound alike when said fast."
      },
      {
        "say": "Say what you can do before what you cannot. Je regarde tout de suite, I am looking right now, calms a person more than a long apology."
      },
      {
        "phrase": {
          "text": "Je regarde tout de suite.",
          "say": "zhuh ruh-gahrd too duh sweet",
          "means": "I’m looking right now."
        }
      },
      {
        "check": {
          "ask": "The next train leaves at 15 h 55. How do you say it to him?",
          "replies": [
            "Le prochain train part à cinq heures cinquante-cinq.",
            "Le prochain train part à quinze heures cinquante-cinq.",
            "Le prochain train part à trois heures et demie."
          ],
          "right": 1,
          "why": "Quinze heures cinquante-cinq is 15 h 55. Cinq heures would be five in the morning, and trois heures et demie is 3:30."
        }
      },
      {
        "say": "The real product here is a card in his hand. Write a short itinerary, point at each line, and say it. Then he can check you, and check himself later.",
        "board": {
          "title": "Itinéraire pour M. Roux",
          "lines": [
            "Départ : 15 h 55, Paris Gare de Lyon",
            "Voie : à confirmer (affichée vers 15 h 35)",
            "Arrivée : 17 h 55, Lyon Part-Dieu",
            "Pour un TGV, la réservation est obligatoire."
          ]
        }
      },
      {
        "say": "Check the card before you hand it over: the times twice, the station names, the platform note. A wrong digit on a card does more harm than no card."
      },
      {
        "solve": {
          "title": "Will he make the meeting?",
          "prompt": "The next train arrives in Lyon at 17 h 55. Monsieur Roux’s meeting starts at 18 h 30. How many minutes are there between the arrival and the meeting?",
          "answer": 35,
          "unit": "minutes",
          "hints": [
            "From 17 h 55 to 18 h 00 is 5 minutes.",
            "Then add the 30 minutes from 18 h 00 to 18 h 30."
          ],
          "solution": "17 h 55 to 18 h 00 = 5 minutes. 18 h 00 to 18 h 30 = 30 minutes. Total: 5 + 30 = 35 minutes. Tell him the time is short, and let him decide.",
          "after": "Thirty-five minutes. Tell him the number plainly and let him plan the rest."
        }
      },
      {
        "speak": {
          "text": "Je vous écris l’horaire.",
          "say": "zhuh voo zay-kree loh-rehr",
          "means": "I’ll write the timetable for you."
        }
      },
      {
        "speak": {
          "text": "Pour un TGV, la réservation est obligatoire.",
          "say": "poor uhN tay-zhay-vay, lah ray-zehr-vah-syohN eh toh-blee-gah-twahr",
          "means": "For a TGV, a reservation is required."
        }
      },
      {
        "say": "If he asks about a refund, do not promise. Refund rules belong to the railway, and you are not the one to decide them. Send him to the right window."
      },
      {
        "phrase": {
          "text": "Vous pouvez demander au guichet.",
          "say": "voo poo-vay duh-mahN-day oh gee-sheh",
          "means": "You can ask at the ticket window."
        }
      },
      {
        "lab": {
          "title": "The information desk",
          "at": 0,
          "intro": "Come to the demonstration table. I have chalked the board for Paris Gare de Lyon. You are at the desk, and Monsieur Roux is waiting.",
          "steps": [
            {
              "do": "Read the board",
              "see": "Chalked up: Paris–Lyon 14 h 35, supprimé · Paris–Lyon 15 h 55, voie à venir · Paris–Lyon 16 h 55, voie à venir. His meeting is at 18 h 30."
            },
            {
              "do": "Give him the news",
              "ask": "Which sentence tells him his train is cancelled?",
              "replies": [
                "Votre train est en retard.",
                "Votre train est supprimé.",
                "Votre train part à Lyon."
              ],
              "right": 1,
              "why": "Supprimé is cancelled. En retard is late, which is different, and he would wait for a train that is not coming."
            },
            {
              "do": "Ask about the platform",
              "ask": "The board shows no voie yet. What do you tell him?",
              "replies": [
                "La voie est affichée vers quinze heures trente-cinq.",
                "La voie est le numéro quinze.",
                "Il n’y a pas de train."
              ],
              "right": 0,
              "why": "Platforms are often posted about twenty minutes ahead: around 15 h 35 for a 15 h 55 train. Never guess a number."
            },
            {
              "do": "Write the itinerary",
              "see": "You write: Départ 15 h 55, Paris Gare de Lyon. Voie à confirmer. Arrivée 17 h 55, Lyon Part-Dieu. You point at each line as you say it."
            },
            {
              "do": "Handle the refund question",
              "ask": "He asks about a refund. What do you say?",
              "replies": [
                "Oui, vous êtes remboursé.",
                "Je ne sais rien.",
                "Je ne peux pas décider. Vous pouvez demander au guichet."
              ],
              "right": 2,
              "why": "Say what you cannot decide and where he can go. A promise you cannot keep causes trouble, and “I know nothing” leaves him stuck."
            }
          ],
          "record": "Write in French three sentences you would say to a traveler whose train is cancelled.",
          "after": "News, next train, itinerary, honest hand-off. That is exactly what a good desk does."
        }
      },
      {
        "say": "Look at what you built: not single sentences, but a small system: the offer, the news, the card, the hand-off. Systems travel well."
      },
      {
        "check": {
          "ask": "A traveler asks you something about refund rules that you do not know. What is best?",
          "replies": [
            "Oui, bien sûr, vous êtes remboursé.",
            "Je ne peux pas décider. Vous pouvez demander au guichet.",
            "Je ne sais pas. Au revoir."
          ],
          "right": 1,
          "why": "You say what you cannot decide and send him to the person who can. A guessed promise or a bare goodbye both leave him worse off."
        }
      },
      {
        "listen": {
          "text": "Le train de Lyon part à seize heures cinquante-cinq.",
          "ask": "When does the next Lyon train leave?",
          "replies": [
            "At 4:55 p.m.",
            "At 6:55 p.m.",
            "At 5:15 p.m."
          ],
          "right": 0,
          "why": "Seize heures cinquante-cinq is 16 h 55, or 4:55 p.m. Seize (16) and six are easy to confuse when you hear them fast."
        }
      },
      {
        "translate": {
          "ask": "Write in French: Your train is cancelled. The next one leaves at 15 h 55.",
          "accept": [
            "Votre train est supprimé. Le prochain part à quinze heures cinquante-cinq.",
            "votre train est supprimé le prochain part à 15 h 55",
            "votre train est supprimé, le prochain train part à 15 h 55"
          ],
          "hint": "Votre train est … Le prochain …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: You can ask at the ticket window.",
          "accept": [
            "Vous pouvez demander au guichet.",
            "vous pouvez poser la question au guichet"
          ],
          "hint": "Vous pouvez … au guichet."
        }
      },
      {
        "explain": {
          "ask": "Explain what goes on a written itinerary and why you hand it over.",
          "look": [
            "times",
            "station",
            "platform"
          ],
          "model": "It lists the departure and arrival times on the 24-hour clock, the station names, the platform if known and any reservation need. A written card lets the traveler check you and himself later."
        }
      },
      {
        "pause": "Des questions ? Any questions about the desk, the itinerary or hand-offs? Ask me — hold V to talk, or type it."
      }
    ],
    "recap": [
      "At the desk: offer help, give the news, give the next step. Speak slowly and give times on the 24-hour clock.",
      "Write an itinerary: departure, station, platform note, arrival, reservation. Check every digit twice before you hand it over.",
      "Name the station, not only the city. A platform is often posted about twenty minutes before the train leaves.",
      "Say what you cannot decide and send him on: Vous pouvez demander au guichet. Never promise a refund."
    ],
    "words": [
      {
        "term": "l’accueil",
        "means": "the information desk; the welcome",
        "say": "lah-kuhy"
      },
      {
        "term": "le guichet",
        "means": "the ticket window",
        "say": "luh gee-sheh"
      },
      {
        "term": "la borne",
        "means": "the ticket machine",
        "say": "lah bohrn"
      },
      {
        "term": "l’horaire",
        "means": "the timetable",
        "say": "loh-rehr"
      },
      {
        "term": "un itinéraire",
        "means": "an itinerary",
        "say": "uhN nee-tee-nay-rehr"
      },
      {
        "term": "obligatoire",
        "means": "required",
        "say": "oh-blee-gah-twahr"
      },
      {
        "term": "affiché",
        "means": "posted; displayed",
        "say": "ah-fee-shay"
      },
      {
        "term": "le remboursement",
        "means": "the refund",
        "say": "luh rahN-boor-suh-mahN"
      },
      {
        "term": "tout de suite",
        "means": "right away",
        "say": "too duh sweet"
      }
    ],
    "homework": {
      "deed": "Write an itinerary card in French for a real train trip",
      "how": "1. On SNCF Connect, find one real train, for example Paris to Lyon, for a date next month. Do not buy anything. 2. Write an Itinéraire card in French: date, departure station and time, a note on the platform, arrival station and time, any change, and whether a reservation is needed. 3. Pick an invented meeting 30 to 60 minutes after arrival and work out the minutes between. 4. Write the three sentences you would say to hand the card to a traveler. 5. Say them aloud.",
      "link": "https://www.sncf-connect.com"
    }
  },
  {
    "id": "fren104-11",
    "title": "On the job: when a guest is ill — who to call",
    "minutes": 14,
    "goals": [
      "Ask an ill guest what is wrong and offer help the right way",
      "Know the emergency numbers and give the address first on a call",
      "Write a factual incident note for the manager"
    ],
    "steps": [
      {
        "say": "Bonjour! Today the job is harder. A guest is ill, and you are the only one at the desk. Your work is to get real help quickly and kindly.",
        "board": {
          "title": "FREN 104 · Lesson 11: Un client malade",
          "lines": [
            "The case: a guest with a fever",
            "Your job: listen, calm, call",
            "Who to call: 15 and 112",
            "The incident note"
          ]
        }
      },
      {
        "say": "It is ten at night. Madame Girard comes down pale. She has had a fever and a stomach ache since the afternoon, and she asks you what to do."
      },
      {
        "say": "First the standards. They protect the guest, and they protect you. Read each line, then notice what is missing: you never treat anyone.",
        "board": {
          "title": "What you do, and do not do",
          "lines": [
            "Stay calm, speak slowly, use vous",
            "Ask, listen, write down her words",
            "Never give medicine or a diagnosis",
            "Keep her information private"
          ]
        }
      },
      {
        "say": "Hotel staff are not medical staff. Your job is to help her reach real help fast, and to tell that help the facts clearly and in order."
      },
      {
        "say": "Start with questions, in a gentle voice. Then offer to call a doctor. Offering lets her decide, and a guest who decides stays calmer.",
        "board": {
          "title": "Questions at the desk",
          "lines": [
            "Asseyez-vous, s’il vous plaît.",
            "Qu’est-ce qui ne va pas ?",
            "Depuis quand avez-vous de la fièvre ?",
            "Je peux appeler un médecin ?"
          ]
        }
      },
      {
        "phrase": {
          "text": "Qu’est-ce qui ne va pas ?",
          "say": "kehs-kee nuh vah pah",
          "means": "What is wrong?"
        }
      },
      {
        "phrase": {
          "text": "Je peux appeler un médecin ?",
          "say": "zhuh puh ah-play uhN mayd-saN",
          "means": "Can I call a doctor?"
        }
      },
      {
        "speak": {
          "text": "Depuis quand avez-vous de la fièvre ?",
          "say": "duh-pwee kahN ah-vay-voo duh lah fyehvr",
          "means": "Since when have you had a fever?"
        }
      },
      {
        "speak": {
          "text": "Asseyez-vous, s’il vous plaît.",
          "say": "ah-seh-yay-voo, seel voo pleh",
          "means": "Please sit down."
        }
      },
      {
        "check": {
          "ask": "Which sentence asks her permission before you call a doctor?",
          "replies": [
            "J’appelle un médecin.",
            "Appelez un médecin !",
            "Je peux appeler un médecin ?"
          ],
          "right": 2,
          "why": "Je peux appeler un médecin ? asks, so she decides. The first states what you will do, and the second is an order."
        }
      },
      {
        "say": "In a real emergency you do not ask first. Chest pain, trouble breathing, fainting, heavy bleeding, a bad fall: call at once. Learn these numbers now.",
        "board": {
          "title": "Emergency numbers in France",
          "lines": [
            "15 — SAMU, the medical emergency service",
            "112 — any emergency, anywhere in the EU",
            "17 — police · 18 — the fire brigade",
            "114 — emergency by text, if you cannot hear or speak"
          ]
        }
      },
      {
        "say": "On the phone: give the address first, say what is happening, then answer their questions. Stay on the line until they say you can hang up."
      },
      {
        "say": "Speak more slowly than feels natural when you call. If they ask, spell the street name letter by letter, and repeat the number of the building."
      },
      {
        "say": "Here is a call in French. It is short on purpose. The address comes first, because help cannot go where it does not know.",
        "board": {
          "title": "The call",
          "lines": [
            "Je suis à l’hôtel Beau Séjour, rue Victor Hugo.",
            "Il y a une cliente malade.",
            "Elle a de la fièvre et mal au ventre.",
            "Je reste au téléphone."
          ]
        }
      },
      {
        "phrase": {
          "text": "Il y a une cliente malade.",
          "say": "eel ee ah ewn klee-ahNt mah-lahd",
          "means": "There is a sick guest."
        }
      },
      {
        "speak": {
          "text": "Je suis à l’hôtel, rue Victor Hugo.",
          "say": "zhuh swee zah loh-tehl, rew vik-tohr ew-goh",
          "means": "I’m at the hotel, rue Victor Hugo."
        }
      },
      {
        "phrase": {
          "text": "Elle a de la fièvre et mal au ventre.",
          "say": "ehl ah duh lah fyehvr ay mahl oh vahNtr",
          "means": "She has a fever and a stomach ache."
        }
      },
      {
        "say": "EU guests may carry a European Health Insurance Card, la CEAM. Others should check their travel insurance. Never ask for card numbers in the lobby."
      },
      {
        "lab": {
          "title": "The night desk",
          "at": 1,
          "intro": "Come to the café table. Bastien plays a guest who is unwell. You are alone at the desk. Stay calm, ask, and offer help.",
          "steps": [
            {
              "do": "Seat him",
              "see": "Bastien leans on the desk, pale: “Je ne me sens pas bien.” You say “Asseyez-vous, s’il vous plaît. Qu’est-ce qui ne va pas ?”"
            },
            {
              "do": "Understand him",
              "ask": "He says “J’ai mal au ventre et j’ai de la fièvre.” What does he have?",
              "replies": [
                "A headache and a cold",
                "A stomach ache and a fever",
                "A sore throat and a cough"
              ],
              "right": 1,
              "why": "Mal au ventre is stomach ache and de la fièvre is fever. You know both from the pharmacy lessons."
            },
            {
              "do": "Offer help",
              "ask": "Which question offers help the right way?",
              "replies": [
                "Je donne un comprimé.",
                "C’est rien, ça va passer.",
                "Je peux appeler un médecin ?"
              ],
              "right": 2,
              "why": "Offering to call a doctor gets him real help. Staff never give medicine, and “it will pass” is only a guess."
            },
            {
              "do": "Write down his words",
              "see": "You write his words, not your guess: “fièvre depuis cet après-midi, mal au ventre.” The doctor will want his own description."
            },
            {
              "do": "Choose the number",
              "ask": "He faints. Which number do you call first?",
              "replies": [
                "17",
                "18",
                "15"
              ],
              "right": 2,
              "why": "15 is the SAMU, the medical emergency number. 17 is police and 18 is the fire brigade. 112 would also work."
            }
          ],
          "record": "Write in French what you say on the phone to the emergency number: address, what is happening, who.",
          "after": "Seat him, ask, offer, record, call. That order is what a calm night desk does."
        }
      },
      {
        "say": "Notice what the lab asked of you: not medicine, but listening, asking permission and calling the right number. That is the whole job."
      },
      {
        "say": "Afterwards, write a note for the manager: the times, what the guest said, who you called and when. Facts only. No guesses and no diagnosis.",
        "board": {
          "title": "An incident note (model)",
          "lines": [
            "Objet : Cliente malade, chambre 8",
            "22 h 05 : la cliente dit « J’ai mal au ventre ».",
            "22 h 10 : j’appelle le médecin.",
            "22 h 40 : le médecin arrive."
          ]
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "The incident note",
          "prompt": "Write the incident note for the manager, in French: a subject line, what the guest says, the time you call the doctor, and the time he arrives. Four short lines, with times in the 24-hour style.",
          "starter": "Objet : ",
          "tests": [
            {
              "name": "Starts with an Objet line",
              "uses": "Objet"
            },
            {
              "name": "Names the doctor (médecin)",
              "uses": "médecin"
            },
            {
              "name": "Gives at least three times like 22 h 05",
              "count": "\\b\\d{1,2} h \\d{2}",
              "min": 3
            },
            {
              "name": "Reports what she says (mal or fièvre)",
              "uses": "mal|fièvre"
            },
            {
              "name": "Is about 15 to 60 words",
              "words": [
                15,
                60
              ]
            },
            {
              "name": "Uses no tu",
              "lacks": "\\btu\\b"
            }
          ],
          "hints": [
            "Begin with Objet : Cliente malade, chambre 8.",
            "Put the time first on each line: 22 h 05 : …",
            "End with the doctor’s arrival: 22 h 40 : le médecin arrive."
          ],
          "solution": "Objet : Cliente malade, chambre 8\n22 h 05 : la cliente dit « J’ai mal au ventre ».\n22 h 10 : j’appelle le médecin.\n22 h 40 : le médecin arrive.",
          "review": "Look for facts only: the times, her words, who was called. Nothing about what the illness might be.",
          "after": "Times, her words, the call. A manager can read that in ten seconds."
        }
      },
      {
        "check": {
          "ask": "What belongs in an incident note about an ill guest?",
          "replies": [
            "Facts: times, her words, who you called",
            "Your guess about the illness",
            "The medicine you think she needs"
          ],
          "right": 0,
          "why": "Write what happened and what was said, with times. Guessing at illnesses or medicines is not your job and can mislead the doctor."
        }
      },
      {
        "listen": {
          "text": "Il y a un client malade au deuxième étage.",
          "ask": "What is the call about?",
          "replies": [
            "A sick guest on the second floor",
            "A lost guest in the lobby",
            "A late guest at breakfast"
          ],
          "right": 0,
          "why": "Client malade is sick guest, and deuxième étage is the second floor above the ground floor."
        }
      },
      {
        "translate": {
          "ask": "Write in French: Can I call a doctor?",
          "accept": [
            "Je peux appeler un médecin ?",
            "je peux appeler un médecin",
            "puis-je appeler un médecin"
          ],
          "hint": "Je peux … un médecin ?"
        }
      },
      {
        "translate": {
          "ask": "Write in French: She has a fever and a stomach ache.",
          "accept": [
            "Elle a de la fièvre et mal au ventre.",
            "elle a de la fièvre et elle a mal au ventre"
          ],
          "hint": "Elle a … fièvre et mal …"
        }
      },
      {
        "explain": {
          "ask": "Explain what a hotel worker does and does not do when a guest is ill.",
          "look": [
            "doctor",
            "call",
            "medicine"
          ],
          "model": "The worker stays calm, asks what is wrong, offers to call a doctor, calls 15 or 112 in an emergency, and writes down facts. The worker never gives medicine or a diagnosis."
        }
      },
      {
        "pause": "Des questions ? Any questions about the numbers, the call or the note? Ask me — hold V to talk, or type it."
      }
    ],
    "recap": [
      "With an ill guest: stay calm, ask what is wrong, offer to call a doctor, and never give medicine or a diagnosis.",
      "Emergency numbers in France: 15 SAMU, 112 any emergency in the EU, 17 police, 18 fire brigade, 114 by text.",
      "On the phone, give the address first, say what is happening, answer their questions and stay on the line.",
      "An incident note holds facts only: times, her words, who you called. No guesses."
    ],
    "words": [
      {
        "term": "appeler",
        "means": "to call",
        "say": "ah-play"
      },
      {
        "term": "une urgence",
        "means": "an emergency",
        "say": "ewn ewr-zhahNs"
      },
      {
        "term": "le SAMU",
        "means": "the medical emergency service",
        "say": "luh sah-moo"
      },
      {
        "term": "un client / une cliente",
        "means": "a guest; a customer",
        "say": "uhN klee-ahN / ewn klee-ahNt"
      },
      {
        "term": "le médecin de garde",
        "means": "the doctor on call",
        "say": "luh mayd-saN duh gahrd"
      },
      {
        "term": "asseyez-vous",
        "means": "please sit down",
        "say": "ah-seh-yay-voo"
      },
      {
        "term": "rester",
        "means": "to stay",
        "say": "rehs-tay"
      },
      {
        "term": "l’adresse",
        "means": "the address",
        "say": "lah-drehs"
      },
      {
        "term": "je ne me sens pas bien",
        "means": "I don’t feel well",
        "say": "zhuh nuh muh sahN pah byaN"
      }
    ],
    "homework": {
      "deed": "Write an emergency-call script and an incident note in French",
      "how": "1. On a card, write the French emergency numbers (15, 17, 18, 112, 114) and what each is for. 2. Write a short call script for a sick guest: the address first, what is happening, who is ill, and “Je reste au téléphone.” Invent the hotel and street. 3. Write a four-line incident note with times in the 24-hour style. 4. Say the call script aloud twice, slowly. Never dial a real emergency number to practice: this is paper and voice only."
    }
  },
  {
    "id": "fren104-12",
    "title": "On the job: a welcome sheet and a Plan B for rain",
    "minutes": 14,
    "goals": [
      "Write a one-page welcome sheet for French-speaking guests",
      "Build a Plan B with s’il pleut and vous pouvez",
      "Check a sheet for agreement, vous and units before it goes out"
    ],
    "steps": [
      {
        "say": "Bonjour! Today you work for a guesthouse, une maison d’hôtes. French guests arrive Friday, rain is forecast, and the owner wants a welcome sheet.",
        "board": {
          "title": "FREN 104 · Lesson 12: La fiche d’accueil",
          "lines": [
            "The case: a guesthouse and a rainy week",
            "What a good welcome sheet holds",
            "S’il pleut: a Plan B",
            "Checking before it goes out"
          ]
        }
      },
      {
        "say": "The owner is busy. She hands you the facts: breakfast, check-out, the weekend’s forecast and a museum nearby. You turn them into one clear page."
      },
      {
        "say": "Standards first. A welcome sheet is read once, quickly, often with luggage in hand. So it must be short, clear and polite.",
        "board": {
          "title": "A good welcome sheet",
          "lines": [
            "One page, big enough to read",
            "Vous, never tu",
            "Times in 24 hours, temperatures in °C",
            "Facts first, then the Plan B"
          ]
        }
      },
      {
        "say": "Your tools: a word processor, the forecast from Météo-France, and the owner’s phone number. Print the sheet, and also send it the day before."
      },
      {
        "say": "Here is the top of the sheet. Notice how much is facts: a welcome, two times, a forecast and what to take. Nothing is decoration.",
        "board": {
          "title": "The sheet (model)",
          "lines": [
            "Bienvenue à la maison des Tilleuls !",
            "Petit déjeuner : de 7 h 30 à 9 h 30.",
            "Samedi : 12 °C et de la pluie.",
            "Prenez un parapluie et un manteau."
          ]
        }
      },
      {
        "phrase": {
          "text": "Bienvenue à la maison des Tilleuls !",
          "say": "byaN-vuh-new ah lah meh-zohN day tee-yuhl",
          "means": "Welcome to the Linden House!"
        }
      },
      {
        "phrase": {
          "text": "Le petit déjeuner est de sept heures trente à neuf heures trente.",
          "say": "luh puh-tee day-zhuh-nay eh duh seht uhr trahNt ah nuhv uhr trahNt",
          "means": "Breakfast is from 7:30 to 9:30."
        }
      },
      {
        "say": "Write numbers the way guests read them: 7 h 30, 12 °C, with a space before the unit. Small habits like this make a page look careful."
      },
      {
        "say": "Now the Plan B. S’il pleut is si plus il, and it always becomes s’il. After si, use the present: s’il pleut, vous pouvez visiter le musée.",
        "board": {
          "title": "Plan B: si + present",
          "lines": [
            "S’il pleut, vous pouvez visiter le musée.",
            "S’il fait beau, vous pouvez marcher au lac.",
            "S’il fait froid, prenez un manteau.",
            "Si + il = s’il · but si elle stays si elle"
          ]
        }
      },
      {
        "speak": {
          "text": "S’il pleut, vous pouvez visiter le musée.",
          "say": "seel pluh, voo poo-vay vee-zee-tay luh mew-zay",
          "means": "If it rains, you can visit the museum."
        }
      },
      {
        "phrase": {
          "text": "S’il fait beau, vous pouvez marcher au lac.",
          "say": "seel feh boh, voo poo-vay mahr-shay oh lahk",
          "means": "If it’s nice, you can walk to the lake."
        }
      },
      {
        "check": {
          "ask": "Complete: … pleut, prenez un parapluie.",
          "replies": [
            "Si il",
            "S’il",
            "Si ils"
          ],
          "right": 1,
          "why": "Si before il always becomes s’il: s’il pleut. Si il is never written."
        }
      },
      {
        "say": "A rainy Saturday is not a bad Saturday. A sheet with a good Plan B makes the weather a guest of the house, not an enemy of it."
      },
      {
        "say": "A good Plan B names a real place and its hours. “Visit the museum” without when it opens helps nobody. Check hours on the museum’s own site."
      },
      {
        "phrase": {
          "text": "Le musée est ouvert de dix heures à dix-huit heures.",
          "say": "luh mew-zay eh too-vehr duh dee zuhr ah deez-weet uhr",
          "means": "The museum is open from 10 to 18."
        }
      },
      {
        "say": "Guests love a comparison they can use: samedi est plus froid que vendredi, and il y a plus de pluie le matin que l’après-midi."
      },
      {
        "speak": {
          "text": "Samedi est plus froid que vendredi.",
          "say": "sahm-dee eh plew frwah kuh vahN-druh-dee",
          "means": "Saturday is colder than Friday."
        }
      },
      {
        "say": "Before it goes out, check agreement: la chambre est grande, les chambres sont petites. Every adjective matches its noun, and every you is vous."
      },
      {
        "speak": {
          "text": "La chambre est grande et la vue est magnifique.",
          "say": "lah shahNbr eh grahNd ay lah vew eh mah-nyee-feek",
          "means": "The room is big and the view is wonderful."
        }
      },
      {
        "lab": {
          "title": "The weekend forecast",
          "at": 0,
          "intro": "Come to the demonstration table. I have chalked the weekend’s made-up forecast. Turn it into lines for the sheet.",
          "steps": [
            {
              "do": "Read the board",
              "see": "Chalked up: vendredi, nuages, 15 °C · samedi, pluie, 12 °C · dimanche, soleil, 18 °C. The guests arrive Friday and leave Sunday before 11 h."
            },
            {
              "do": "Write the Saturday line",
              "ask": "Which line is right for the sheet?",
              "replies": [
                "Samedi : soleil et 12 °C. Prenez un parapluie.",
                "Samedi : pluie et 12 °C. Prenez un parapluie.",
                "Samedi : pluie et 12 °C. Prenez des lunettes."
              ],
              "right": 1,
              "why": "The forecast says rain, so un parapluie. Soleil and lunettes belong to Sunday."
            },
            {
              "do": "Compare two days",
              "ask": "Which sentence is true?",
              "replies": [
                "Dimanche est plus chaud que samedi.",
                "Dimanche est moins chaud que vendredi.",
                "Samedi est plus chaud que vendredi."
              ],
              "right": 0,
              "why": "Sunday at 18 degrees is warmer than Saturday at 12: plus chaud. Friday at 15 is warmer than Saturday, not colder."
            },
            {
              "do": "Build the Plan B",
              "ask": "Saturday is rainy. Which Plan B fits?",
              "replies": [
                "S’il pleut, vous pouvez aller à la plage.",
                "S’il fait beau, vous pouvez visiter le musée.",
                "S’il pleut, vous pouvez visiter le musée."
              ],
              "right": 2,
              "why": "S’il pleut, then an indoor idea: the museum. The beach is for sun, and s’il fait beau is the wrong condition."
            },
            {
              "do": "Check the hours",
              "see": "The museum’s site says open 10 h to 18 h, closed Monday. You add to the sheet: “Le musée est ouvert de 10 h à 18 h.”"
            }
          ],
          "record": "Write the Sunday line of the sheet in French, with the weather, the temperature and one thing to do.",
          "after": "Facts, units and a Plan B. A guest with that sheet needs no one to explain it."
        }
      },
      {
        "say": "Last, a fresh pair of eyes. Ask a colleague to read it. A missing accent, a tu that slipped in, a wrong time: others see them first."
      },
      {
        "code": {
          "kind": "write",
          "title": "The Saturday lines",
          "prompt": "Write the Saturday part of the welcome sheet in French: the weather and temperature, what to take, and a Plan B that starts with S’il pleut. Three short lines.",
          "starter": "Samedi : ",
          "tests": [
            {
              "name": "Names the day (Samedi)",
              "uses": "samedi",
          "flags": "i"
            },
            {
              "name": "Gives the temperature in °C or degrés",
              "uses": "°C|degrés"
            },
            {
              "name": "Says what to take (parapluie or manteau)",
              "uses": "parapluie|manteau"
            },
            {
              "name": "Has a Plan B starting with S’il pleut",
              "uses": "S[’']il pleut"
            },
            {
              "name": "Is about 12 to 60 words",
              "words": [
                12,
                60
              ]
            },
            {
              "name": "Uses vous or commands, never tu, ton or ta",
              "lacks": "\\b(tu|ton|ta)\\b"
            }
          ],
          "hints": [
            "Start: Samedi : de la pluie et 12 °C.",
            "Next: Prenez un parapluie et un manteau.",
            "End with S’il pleut, vous pouvez visiter le musée."
          ],
          "solution": "Samedi : de la pluie et 12 °C.\nPrenez un parapluie et un manteau.\nS’il pleut, vous pouvez visiter le musée.",
          "review": "Look for the day, the temperature, what to take, a correct s’il pleut Plan B, and vous throughout.",
          "after": "A guest can act on every line. That is what a welcome sheet is for."
        }
      },
      {
        "check": {
          "ask": "Which line is best on a sheet for guests you have never met?",
          "replies": [
            "Tu peux prendre un parapluie.",
            "Prenez un parapluie, s’il vous plaît.",
            "Parapluie, ok ?"
          ],
          "right": 1,
          "why": "Vous and a full, polite sentence. Tu is too familiar for guests, and a single word is too curt."
        }
      },
      {
        "listen": {
          "text": "S’il pleut demain, le musée est une bonne idée.",
          "ask": "What is the advice?",
          "replies": [
            "If it rains tomorrow, the museum is a good idea",
            "If it is sunny, go to the museum",
            "Tomorrow the museum is closed"
          ],
          "right": 0,
          "why": "S’il pleut is if it rains, and une bonne idée is a good idea. Fermé would be closed."
        }
      },
      {
        "translate": {
          "ask": "Write in French: If it rains, take an umbrella.",
          "accept": [
            "S’il pleut, prenez un parapluie.",
            "s’il pleut prenez un parapluie",
            "s’il pleut, vous prenez un parapluie"
          ],
          "hint": "S’il …, prenez un …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: Breakfast is from 7:30 to 9:30.",
          "accept": [
            "Le petit déjeuner est de sept heures trente à neuf heures trente.",
            "le petit déjeuner est de 7 h 30 à 9 h 30",
            "le petit déjeuner est de 7h30 à 9h30"
          ],
          "hint": "Le petit déjeuner est de … à …"
        }
      },
      {
        "explain": {
          "ask": "Explain how you build a Plan B sentence in French.",
          "look": [
            "si",
            "present",
            "vous pouvez"
          ],
          "model": "Start with si and the weather in the present, using s’il before il: s’il pleut. Then say what guests can do: vous pouvez visiter le musée, with a real place and its hours."
        }
      },
      {
        "pause": "Des questions ? Any questions about the sheet or the Plan B? Ask me — hold V to talk, or type it."
      }
    ],
    "recap": [
      "A welcome sheet is one page: a welcome, practical facts with 24-hour times, the forecast in °C, what to take, a Plan B.",
      "Plan B: si plus the present, then vous pouvez or a command. Si before il becomes s’il: s’il pleut, vous pouvez visiter le musée.",
      "Name a real place and its opening hours. Check hours on the place’s own site before you print.",
      "Before it goes out: agreement, vous not tu, units, and a colleague’s eyes."
    ],
    "words": [
      {
        "term": "une maison d’hôtes",
        "means": "a guesthouse",
        "say": "ewn meh-zohN doht"
      },
      {
        "term": "bienvenue",
        "means": "welcome",
        "say": "byaN-vuh-new"
      },
      {
        "term": "la fiche d’accueil",
        "means": "the welcome sheet",
        "say": "lah feesh dah-kuhy"
      },
      {
        "term": "s’il pleut",
        "means": "if it rains",
        "say": "seel pluh"
      },
      {
        "term": "le musée",
        "means": "the museum",
        "say": "luh mew-zay"
      },
      {
        "term": "ouvert",
        "means": "open",
        "say": "oo-vehr"
      },
      {
        "term": "fermé",
        "means": "closed",
        "say": "fehr-may"
      },
      {
        "term": "la vue",
        "means": "the view",
        "say": "lah vew"
      },
      {
        "term": "magnifique",
        "means": "wonderful",
        "say": "mah-nyee-feek"
      }
    ],
    "homework": {
      "deed": "Write a one-page welcome sheet in French for a real place",
      "how": "1. Pick a place: your home for a visitor, a café, a club, or an invented guesthouse. 2. Write one page in French: a welcome, three practical facts with 24-hour times, tomorrow’s forecast in °C, what to take, and a Plan B with s’il pleut. 3. Check agreement, vous and accents, then save it as a PDF or print it. 4. Show it to one person and ask what was unclear. 5. Fix that one thing.",
      "link": "https://meteofrance.com"
    }
  },
  {
    "id": "fren104-13",
    "title": "Project: plan your French travel guide",
    "minutes": 13,
    "goals": [
      "Choose a real city and define what your guide must hold",
      "Plan four sections and a finish line you can check",
      "Schedule the project in four sittings and find facts at their source"
    ],
    "steps": [
      {
        "say": "Bonjour! Unit 4 is one project, carried through four lessons: plan it, build it, check it, show it. At the end you own a real thing.",
        "board": {
          "title": "FREN 104 · Lesson 13: Plan your guide",
          "lines": [
            "The project: Mon guide de voyage",
            "One city, four sections",
            "A finish line you can check",
            "Four sittings"
          ]
        }
      },
      {
        "say": "The project is a pocket travel guide in French: two pages you could really use on a trip, built from everything in this class. It is yours to keep."
      },
      {
        "say": "Here is the whole project in one board. Read it twice. Everything we do in the next three lessons fits inside it.",
        "board": {
          "title": "The project",
          "lines": [
            "Mon guide de voyage: two pages, in French",
            "One real city where French is spoken",
            "Four sections, five sentences each",
            "Plus a sixty-second spoken tour"
          ]
        }
      },
      {
        "say": "Choose the city first, one you could really visit: Lyon, Montréal, Brussels, Geneva or Québec City. A real place gives real times and weather."
      },
      {
        "say": "French is spoken in all of those, with small local differences. Check one local fact per section, such as a station name or a weather source."
      },
      {
        "say": "Now the four sections. Each one is a situation from this class, and each one will be a box on your page, with a title in French.",
        "board": {
          "title": "The four sections",
          "lines": [
            "1. Transport: tickets, times, delays",
            "2. Hôtel: a room, nights, a problem",
            "3. Santé: what hurts, pharmacy, 15 and 112",
            "4. Gens et météo: describing, forecast, Plan B"
          ]
        }
      },
      {
        "say": "A guide for you is not a guide for everyone. Decide who it is for: you, a friend, a school trip. That choice tells you which sentences to keep."
      },
      {
        "say": "For each section choose five sentences you would really need, from units 1 to 3. Fewer and better wins. You must be able to say every one aloud."
      },
      {
        "phrase": {
          "text": "Je vais préparer un guide de voyage.",
          "say": "zhuh veh pray-pah-ray uhN geed duh vwah-yahzh",
          "means": "I’m going to prepare a travel guide."
        }
      },
      {
        "phrase": {
          "text": "Mon guide a quatre parties.",
          "say": "mohN geed ah kahtr pahr-tee",
          "means": "My guide has four parts."
        }
      },
      {
        "say": "Find facts at the source: the transport company’s site, the tourist office, Météo-France. Write the date you checked beside each time."
      },
      {
        "say": "List your sources as you go: the site, the page and the date. Then in the third sitting you can recheck any fact in a minute."
      },
      {
        "phrase": {
          "text": "Je choisis la ville de Lyon.",
          "say": "zhuh shwah-zee lah veel duh lee-ohN",
          "means": "I’m choosing the city of Lyon."
        }
      },
      {
        "phrase": {
          "text": "Chaque partie a cinq phrases.",
          "say": "shahk pahr-tee ah saNk frahz",
          "means": "Each part has five sentences."
        }
      },
      {
        "check": {
          "ask": "Which five sentences belong in your Transport box?",
          "replies": [
            "All the verbs you know",
            "Any five that sound fancy",
            "Five you would really need and can say aloud"
          ],
          "right": 2,
          "why": "A guide is for use. Choose the sentences you would really need, and only ones you can say. Fancy or long lists fail at the counter."
        }
      },
      {
        "speak": {
          "text": "Mon guide est prêt dans quatre jours.",
          "say": "mohN geed eh preh dahN kahtr zhoor",
          "means": "My guide is ready in four days."
        }
      },
      {
        "say": "Define done now: four boxes of five sentences, every time checked at its source, and a spoken version recorded. A visible finish line stops drift.",
        "board": {
          "title": "Planning in four sittings",
          "lines": [
            "Today: choose, list, fix the layout",
            "Sitting 2: write all the sections",
            "Sitting 3: check, test, improve",
            "Sitting 4: finish, record, show"
          ]
        }
      },
      {
        "check": {
          "ask": "What should you check at its source before it goes in the guide?",
          "replies": [
            "The French verb tables",
            "Times, prices and opening hours",
            "The color of the page"
          ],
          "right": 1,
          "why": "Times, prices and hours change and are easy to get wrong. Grammar you can check with this class’s notes."
        }
      },
      {
        "speak": {
          "text": "Je vais visiter Lyon en mai.",
          "say": "zhuh veh vee-zee-tay lee-ohN ahN meh",
          "means": "I’m going to visit Lyon in May."
        }
      },
      {
        "speak": {
          "text": "Je vérifie les horaires.",
          "say": "zhuh vay-ree-fee lay zoh-rehr",
          "means": "I’m checking the timetables."
        }
      },
      {
        "lab": {
          "title": "The model guide",
          "at": 0,
          "intro": "Come to the demonstration table. I have laid out a made-up finished guide for Lyon, so you can see what you are building.",
          "steps": [
            {
              "do": "Look at the model",
              "see": "Two pages, four boxes, each titled in French. In each box, five sentences, the French in bold and the English small underneath."
            },
            {
              "do": "Choose the scope",
              "ask": "Which scope is right for a first guide?",
              "replies": [
                "Every sentence you know, in any order",
                "Four sections, five sentences each",
                "One long paragraph about the whole country"
              ],
              "right": 1,
              "why": "A small, fixed scope gets finished. The others are too loose or too big to finish or use."
            },
            {
              "do": "Choose the source",
              "ask": "Where do you check Lyon’s weather for the guide?",
              "replies": [
                "A friend’s guess",
                "Météo-France or another real forecast site",
                "This lesson’s board"
              ],
              "right": 1,
              "why": "Check weather at a real forecast source and write the date. A friend’s guess may be wrong, and this board is made up."
            },
            {
              "do": "Plan your sittings",
              "see": "Bastien hands you a calendar. You mark four dates and write one job on each: plan, write, check, show."
            },
            {
              "do": "Pick a title",
              "ask": "Which title fits the section on pharmacy and emergencies?",
              "replies": [
                "Hôtel",
                "Gens et météo",
                "Santé"
              ],
              "right": 2,
              "why": "Santé is health. Hôtel and Gens et météo are the other sections."
            }
          ],
          "record": "Write the city, the four section titles and the date of each sitting.",
          "after": "A city, four boxes, four dates. That is a real plan, and plans like this are how projects get finished."
        }
      },
      {
        "say": "Notice what you just did: you chose a small scope, a source and a calendar before writing a word. Experienced workers do the same, in any field."
      },
      {
        "listen": {
          "text": "Mon guide a quatre parties et vingt phrases.",
          "ask": "How many sentences does the guide hold?",
          "replies": [
            "20",
            "4",
            "24"
          ],
          "right": 0,
          "why": "Quatre parties and vingt phrases: four parts and twenty sentences. Une phrase is a sentence."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I am going to visit Lyon in May.",
          "accept": [
            "Je vais visiter Lyon en mai.",
            "je vais visiter lyon en mai"
          ],
          "hint": "Je vais … Lyon en mai."
        }
      },
      {
        "translate": {
          "ask": "Write in French: My guide has four parts.",
          "accept": [
            "Mon guide a quatre parties.",
            "mon guide a quatre sections"
          ],
          "hint": "Mon guide a … parties."
        }
      },
      {
        "note": {
          "prompt": "In your own words: describe your guide: the city, the sections and when you will finish.",
          "example": "Mon guide est pour Lyon, avec quatre parties. Je vais le finir dans quatre séances."
        }
      },
      {
        "pause": "Des questions ? Any questions about the plan or the scope? Ask me — hold V to talk, or type it."
      }
    ],
    "recap": [
      "The project is Mon guide de voyage: a two-page pocket guide for one real city, in French, with a spoken tour.",
      "Scope it small: four sections of five sentences, all sayable aloud. Define a finish line you can check.",
      "Check times, prices and hours at their source and write the date you checked. Facts go old fast.",
      "Plan four sittings: plan, write, check, show. Each lesson’s homework is that step, done in real life."
    ],
    "words": [
      {
        "term": "un guide",
        "means": "a guide",
        "say": "uhN geed"
      },
      {
        "term": "une partie",
        "means": "a part; a section",
        "say": "ewn pahr-tee"
      },
      {
        "term": "un projet",
        "means": "a project",
        "say": "uhN proh-zheh"
      },
      {
        "term": "choisir",
        "means": "to choose",
        "say": "shwah-zeer"
      },
      {
        "term": "vérifier",
        "means": "to check",
        "say": "vay-ree-fyay"
      },
      {
        "term": "préparer",
        "means": "to prepare",
        "say": "pray-pah-ray"
      },
      {
        "term": "une source",
        "means": "a source",
        "say": "ewn soors"
      },
      {
        "term": "prêt",
        "means": "ready",
        "say": "preh"
      },
      {
        "term": "chaque",
        "means": "each",
        "say": "shahk"
      },
      {
        "term": "une ville",
        "means": "a city",
        "say": "ewn veel"
      }
    ],
    "homework": {
      "deed": "Plan your guide: city, four sections, a done list and dates",
      "how": "1. Choose your city and write one line on why. 2. Make a page with four boxes titled Transport, Hôtel, Santé and Gens et météo. 3. In each box list five French sentences you want, taken from your notes and earlier homework from units 1 to 3. 4. Write four sitting dates and one job for each. 5. At the top, write your done list: sentences, times checked at their source, four passes, a recording. Keep the page: you will use it in the next three lessons."
    }
  },
  {
    "id": "fren104-14",
    "title": "Project: write the pages",
    "minutes": 14,
    "goals": [
      "Write each section from patterns you can say, not from a translator",
      "Add a real fact with its date and source to each section",
      "Save a dated draft and say each section aloud"
    ],
    "steps": [
      {
        "say": "Bonjour! Today you build. Write each section from your plan: the French, a short English line under it, and one real fact you checked at its source.",
        "board": {
          "title": "FREN 104 · Lesson 14: Write the pages",
          "lines": [
            "Build all four sections",
            "Write from patterns",
            "Typing accents",
            "Real facts with a date"
          ]
        }
      },
      {
        "say": "Write from what you know, not a translator. Word-for-word translation builds sentences you cannot say. Take a lesson pattern and swap the nouns."
      },
      {
        "say": "Here are the patterns that did most of the work in this class. Each blank is yours to fill with your city, your times and your own details.",
        "board": {
          "title": "Patterns to reuse",
          "lines": [
            "Je voudrais un aller simple pour ___.",
            "À quelle heure part le train pour ___ ?",
            "J’ai mal à ___ depuis ___.",
            "Il fait ___ et il y a ___."
          ]
        }
      },
      {
        "say": "Typing accents is a skill. On a phone, hold the letter: hold e for é, è, ê. On a computer, add the French keyboard in settings and practice it."
      },
      {
        "say": "Here is one finished section, Transport. Notice it is only four lines and each one does a job. You can say all of it in under twenty seconds.",
        "board": {
          "title": "TRANSPORT (model)",
          "lines": [
            "Un aller simple pour Lyon, s’il vous plaît.",
            "À quelle heure part le train ?",
            "Le train a vingt minutes de retard.",
            "Je dois changer de train ?"
          ]
        }
      },
      {
        "phrase": {
          "text": "J’écris cinq phrases pour chaque partie.",
          "say": "zhay-kree saNk frahz poor shahk pahr-tee",
          "means": "I write five sentences for each part."
        }
      },
      {
        "phrase": {
          "text": "Je vérifie l’heure sur le site officiel.",
          "say": "zhuh vay-ree-fee luhr sewr luh seet oh-fee-syehl",
          "means": "I check the time on the official site."
        }
      },
      {
        "phrase": {
          "text": "Cette partie est finie.",
          "say": "seht pahr-tee eh fee-nee",
          "means": "This part is finished."
        }
      },
      {
        "phrase": {
          "text": "La date est à côté de l’horaire.",
          "say": "lah daht eh tah koh-tay duh loh-rehr",
          "means": "The date is next to the time."
        }
      },
      {
        "say": "Now make it a guide, not a phrase list. Add one local fact to each section, and the date you checked it. A phrasebook cannot give a reader that.",
        "board": {
          "title": "A guide, not a phrase list",
          "lines": [
            "One local fact per section",
            "A station name: Part-Dieu, Gare de Lyon",
            "A pharmacy sign: la croix verte",
            "The date checked next to each time"
          ]
        }
      },
      {
        "solve": {
          "title": "How many are left?",
          "prompt": "Your guide has 4 sections with 5 sentences each. You already have 9 sentences written in your notes. How many do you still have to write?",
          "answer": 11,
          "unit": "sentences",
          "hints": [
            "First find the total: 4 sections times 5 sentences.",
            "Then subtract the 9 you already have."
          ],
          "solution": "Total: 4 × 5 = 20 sentences. You have 9, so 20 − 9 = 11 sentences still to write.",
          "after": "Eleven to go. A number like that turns a vague project into one you can finish."
        }
      },
      {
        "say": "As you write, run the three-step agreement check from Lesson 7. Then read each sentence aloud once. If you stumble saying it, make it simpler."
      },
      {
        "speak": {
          "text": "Voici mon guide de voyage.",
          "say": "vwah-see mohN geed duh vwah-yahzh",
          "means": "Here is my travel guide."
        }
      },
      {
        "speak": {
          "text": "J’ai besoin d’un aller simple pour Lyon.",
          "say": "zhay buh-zwaN duhN nah-lay saNpl poor lee-ohN",
          "means": "I need a one-way ticket to Lyon."
        }
      },
      {
        "say": "Two kinds of sentence belong in every box: the one you will say, and the one you will hear back. Add the reply you expect, like “Voie 4.”"
      },
      {
        "say": "If you get stuck, go back to the unit 3 cases: a desk, a station, a night call, a welcome sheet. Your guide is those jobs in pocket size."
      },
      {
        "speak": {
          "text": "Mon guide est presque fini.",
          "say": "mohN geed eh prehs-kuh fee-nee",
          "means": "My guide is almost finished."
        }
      },
      {
        "say": "Keep each box to a half page. If a box overflows, you have too many sentences: cut the weakest and keep the ones you would truly say."
      },
      {
        "lab": {
          "title": "Reading a draft with Bastien",
          "at": 1,
          "intro": "Come and sit at the café table. Bastien has read a made-up draft Transport box and he has marked what is weak. Help him fix it.",
          "steps": [
            {
              "do": "See the draft",
              "see": "Bastien reads a made-up box: “Un billet à Lyon. Le train part à deux heures. Je dois changer ?” He circles all three lines."
            },
            {
              "do": "Fix the ticket line",
              "ask": "Which is the best fix for “Un billet à Lyon”?",
              "replies": [
                "Billet Lyon.",
                "Un billet pour Lyon.",
                "Un aller simple pour Lyon, s’il vous plaît."
              ],
              "right": 2,
              "why": "The full polite sentence names the kind of ticket and says please. The other two are too short for a counter."
            },
            {
              "do": "Fix the time",
              "ask": "He wrote “part à deux heures” for the 14 h 35 train. What is better?",
              "replies": [
                "part à quatorze heures trente-cinq",
                "part à deux heures trente-cinq",
                "part à quatre heures et demie"
              ],
              "right": 0,
              "why": "On a timetable use the 24-hour clock: quatorze heures trente-cinq. Deux heures trente-cinq would be 2:35 at night."
            },
            {
              "do": "Add the source",
              "see": "Under the time you write: “Horaire vérifié sur SNCF Connect, le 12 mai.” Now a reader knows when it was checked and where."
            },
            {
              "do": "Fix the agreement",
              "ask": "He wrote “une petit valise noir”. What is right?",
              "replies": [
                "une petite valise noir",
                "un petit valise noire",
                "une petite valise noire"
              ],
              "right": 2,
              "why": "Valise is feminine, so une, petite and noire. Petite goes before the noun (BAGS), and noire goes after."
            }
          ],
          "record": "Write one section of your guide in French, in five sentences.",
          "after": "You fixed a polite line, a clock time and an agreement. That is what drafting is: spotting and fixing."
        }
      },
      {
        "say": "Say each box aloud as you finish it. A guide you cannot say is a guide you cannot use at a counter, and saying it finds the clumsy sentences fast."
      },
      {
        "say": "At the end of every sitting, save a copy with a dated name like guide-v1. Then a mistake in the next sitting can never cost you the work of this one."
      },
      {
        "check": {
          "ask": "You need a sentence you do not know. What is best?",
          "replies": [
            "Copy every word from a translator",
            "Reuse a pattern from the lessons and swap the nouns",
            "Leave a blank in the guide"
          ],
          "right": 1,
          "why": "A pattern you can say beats a translated sentence you cannot. A blank leaves the guide unfinished."
        }
      },
      {
        "check": {
          "ask": "Where does a train time go in the guide?",
          "replies": [
            "Anywhere, times never change",
            "Only in English",
            "With the date you checked it and its source"
          ],
          "right": 2,
          "why": "Times change, so the guide shows when you checked and where. Without a date a reader cannot trust it."
        }
      },
      {
        "listen": {
          "text": "Cette partie du guide est finie.",
          "ask": "What did she say?",
          "replies": [
            "This part of the guide is finished",
            "This part of the guide is lost",
            "This part of the guide is long"
          ],
          "right": 0,
          "why": "Finie is finished. Perdue would be lost and longue would be long. Finie agrees with partie, which is feminine."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I write five sentences for each part.",
          "accept": [
            "J’écris cinq phrases pour chaque partie.",
            "j’écris cinq phrases pour chaque section"
          ],
          "hint": "J’écris cinq … pour chaque …"
        }
      },
      {
        "translate": {
          "ask": "Write in French: I check the time on the official site.",
          "accept": [
            "Je vérifie l’heure sur le site officiel.",
            "je vérifie l’horaire sur le site officiel"
          ],
          "hint": "Je vérifie … sur le site …"
        }
      },
      {
        "explain": {
          "ask": "Explain why you write from patterns instead of translating word for word.",
          "look": [
            "patterns",
            "say",
            "nouns"
          ],
          "model": "Patterns from the lessons are sentences I can say and trust, so I swap in my own nouns. Word-for-word translation gives sentences I cannot say and may not be correct."
        }
      },
      {
        "pause": "Des questions ? Any questions about writing the sections? Ask me — hold V to talk, or type it."
      }
    ],
    "recap": [
      "Write from patterns you can say, swapping in your own nouns: je voudrais un aller simple pour ___.",
      "Each section holds a few useful sentences plus one local fact and the date you checked it.",
      "Run the agreement check as you write, say each box aloud, and simplify any sentence you stumble on.",
      "Save a dated copy at the end of every sitting: guide-v1 now, guide-v2 next."
    ],
    "words": [
      {
        "term": "écrire",
        "means": "to write",
        "say": "ay-kreer"
      },
      {
        "term": "une phrase",
        "means": "a sentence",
        "say": "ewn frahz"
      },
      {
        "term": "le site officiel",
        "means": "the official site",
        "say": "luh seet oh-fee-syehl"
      },
      {
        "term": "fini(e)",
        "means": "finished",
        "say": "fee-nee"
      },
      {
        "term": "utile",
        "means": "useful",
        "say": "ew-teel"
      },
      {
        "term": "à côté de",
        "means": "next to",
        "say": "ah koh-tay duh"
      },
      {
        "term": "une copie",
        "means": "a copy",
        "say": "ewn koh-pee"
      },
      {
        "term": "une date",
        "means": "a date",
        "say": "ewn daht"
      },
      {
        "term": "un modèle",
        "means": "a model",
        "say": "uhN moh-dehl"
      },
      {
        "term": "simplifier",
        "means": "to simplify",
        "say": "saN-plee-fyay"
      }
    ],
    "homework": {
      "deed": "Write all four sections of your guide",
      "how": "1. Using your plan page, write the four sections: each with five French sentences and a short English line below each. 2. For Transport and for the weather, check one real time or forecast at its source and write the date next to it. 3. Add one local fact to each section. 4. Say each section aloud as you finish it and simplify any sentence you stumble on. 5. Save the file as guide-v1 with today’s date."
    }
  },
  {
    "id": "fren104-15",
    "title": "Project: check it, test it, improve it",
    "minutes": 14,
    "goals": [
      "Check your guide in four passes: agreement, accents, sense and sound",
      "Test one box on a real reader and fix the worst problems first",
      "Save an improved version and a short list of what you changed"
    ],
    "steps": [
      {
        "say": "Bonjour! A first draft is never the guide. The guide is the draft after you have checked it. Today you check in four passes and fix the worst first.",
        "board": {
          "title": "FREN 104 · Lesson 15: Check and improve",
          "lines": [
            "Four passes: agreement, accents, sense, sound",
            "Test it on a real person",
            "Fix in order of harm",
            "Version 2"
          ]
        }
      },
      {
        "say": "Do one pass at a time. If you hunt for everything at once, you miss most of it. Your eyes can only look for one kind of mistake at a time."
      },
      {
        "say": "Here are the four passes, in the order that works best. Each one has a single question to ask of every line.",
        "board": {
          "title": "The four passes",
          "lines": [
            "1. Agreement: noun, then each adjective",
            "2. Accents and apostrophes: é è ê ç à",
            "3. Sense: does the line do its job?",
            "4. Sound: say it aloud and listen"
          ]
        }
      },
      {
        "say": "For agreement, circle every adjective and its noun, and match them with the three steps from Lesson 7. For gender, look the noun up if you are unsure."
      },
      {
        "say": "For accents, hunt the pairs an accent changes. A missing accent can turn a word into another one, and the reader may stop.",
        "board": {
          "title": "Words an accent changes",
          "lines": [
            "a (has) · à (to, at)",
            "ou (or) · où (where)",
            "la (the) · là (there)",
            "Où est la gare ? Elle a mal à la tête."
          ]
        }
      },
      {
        "check": {
          "ask": "Which pair of sentences is spelled correctly?",
          "replies": [
            "Où est la gare ? Elle a mal à la tête.",
            "Ou est la gare ? Elle à mal a la tête.",
            "Où est la gare ? Elle à mal a la tête."
          ],
          "right": 0,
          "why": "Où with an accent asks where. Elle a is she has, with no accent, and à la tête has the accent because it means at or in."
        }
      },
      {
        "check": {
          "ask": "You wrote: Je voudrais le chambre pour deux nuits. What is the fix?",
          "replies": [
            "la chambre pour deux nuit",
            "le chambres pour deux nuits",
            "une chambre pour deux nuits"
          ],
          "right": 2,
          "why": "Chambre is feminine, and you are asking for a room, so une chambre. Nuits is plural because of deux."
        }
      },
      {
        "say": "Now test it on a real person. Ask a friend or a French speaker to read one box aloud. Watch where they stop. Do not defend: write it down."
      },
      {
        "say": "Use a dictionary to check a word and its gender: WordReference or Larousse. Use a translator only to look up one word, never to write a sentence."
      },
      {
        "phrase": {
          "text": "Je corrige mes erreurs.",
          "say": "zhuh koh-reezh may zay-ruhr",
          "means": "I’m correcting my mistakes."
        }
      },
      {
        "phrase": {
          "text": "Il y a une faute ici.",
          "say": "eel ee ah ewn foht ee-see",
          "means": "There is a mistake here."
        }
      },
      {
        "phrase": {
          "text": "Pouvez-vous lire cette partie ?",
          "say": "poo-vay-voo leer seht pahr-tee",
          "means": "Can you read this part?"
        }
      },
      {
        "phrase": {
          "text": "Qu’est-ce que vous avez compris ?",
          "say": "kehs-kuh voo zah-vay kohN-pree",
          "means": "What did you understand?"
        }
      },
      {
        "say": "Fix in order of harm. A wrong time or number can send someone to the wrong place; a wrong adjective only sounds odd. So start with the worst.",
        "board": {
          "title": "Fix in this order",
          "lines": [
            "First: anything that changes the meaning (times)",
            "Then: gender and agreement",
            "Then: accents and apostrophes",
            "Last: style and neatness"
          ]
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Find and fix",
          "prompt": "This draft of a hotel box has four mistakes: a wrong gender, a wrong agreement, a missing accent and a tu. Fix it by rewriting all three lines.",
          "starter": "Je voudrais un chambre pour deux nuits.\nLa chambre est petit et bruyante.\nOu est la clé ? Tu peux m’aider ?",
          "tests": [
            {
              "name": "Asks for une chambre",
              "uses": "une chambre"
            },
            {
              "name": "No “un chambre” left",
              "lacks": "un chambre"
            },
            {
              "name": "Says the room est petite",
              "uses": "est petite"
            },
            {
              "name": "Has Où with its accent",
              "uses": "Où est"
            },
            {
              "name": "Uses vous, with no tu",
              "lacks": "\\btu\\b",
              "flags": "i"
            },
            {
              "name": "Asks Pouvez-vous or Vous pouvez",
              "uses": "Pouvez-vous|Vous pouvez",
              "flags": "i"
            },
            {
              "name": "Stays about 15 to 40 words",
              "words": [
                15,
                40
              ]
            }
          ],
          "hints": [
            "Chambre is feminine: une chambre.",
            "Petit must agree with chambre: petite.",
            "Où with an accent asks where, and tu becomes vous: Pouvez-vous m’aider ?"
          ],
          "solution": "Je voudrais une chambre pour deux nuits.\nLa chambre est petite et bruyante.\nOù est la clé ? Pouvez-vous m’aider ?",
          "review": "Look for the four fixes: une chambre, petite, Où with its accent, and vous in place of tu.",
          "after": "Four mistakes, four fixes. Do the same pass on your own guide and it gets noticeably better."
        }
      },
      {
        "speak": {
          "text": "Merci pour vos conseils.",
          "say": "mehr-see poor voh kohN-say-yuh",
          "means": "Thank you for your advice."
        }
      },
      {
        "speak": {
          "text": "C’est plus clair maintenant.",
          "say": "say plew klehr maN-tuh-nahN",
          "means": "It’s clearer now."
        }
      },
      {
        "speak": {
          "text": "Je change la première phrase.",
          "say": "zhuh shahNzh lah pruh-myehr frahz",
          "means": "I’m changing the first sentence."
        }
      },
      {
        "say": "Do the sound pass last, aloud. Where your tongue trips, the sentence is too hard: shorten it. A short sentence said well beats a long one."
      },
      {
        "say": "Notice which mistake you repeat most. Write its rule on a card and keep it by your desk. One repeated mistake fixed is worth ten random ones."
      },
      {
        "say": "Keep a short list of what you found and what you changed. It shows how you work, and it will help you in the last lesson."
      },
      {
        "say": "Save the improved file as guide-v2, and keep v1. That way you can always see what changed, and nothing you fixed can be lost by accident."
      },
      {
        "listen": {
          "text": "Il y a une faute dans cette phrase.",
          "ask": "What does she point out?",
          "replies": [
            "There is a name in this sentence",
            "There is a mistake in this sentence",
            "There is a door in this sentence"
          ],
          "right": 1,
          "why": "Une faute is a mistake. She is telling you that something in the sentence needs fixing."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I correct my mistakes.",
          "accept": [
            "Je corrige mes erreurs.",
            "je corrige mes fautes"
          ],
          "hint": "Je … mes erreurs."
        }
      },
      {
        "translate": {
          "ask": "Write in French: Can you read this part, please?",
          "accept": [
            "Pouvez-vous lire cette partie, s’il vous plaît ?",
            "pouvez-vous lire cette partie",
            "vous pouvez lire cette partie"
          ],
          "hint": "Pouvez-vous … cette partie ?"
        }
      },
      {
        "note": {
          "prompt": "In your own words: the four passes and the first problem you will fix in your own guide.",
          "example": "Agreement, accents, sense, sound. I will fix the train times first."
        }
      },
      {
        "pause": "Des questions ? Any questions about checking or improving? Ask me — hold V to talk, or type it."
      }
    ],
    "recap": [
      "Check in four passes, one at a time: agreement, accents, sense, then sound. Each pass asks one question of every line.",
      "An accent can change a word: a / à, ou / où, la / là. A missing one can stop a reader.",
      "Test a box on a real person and write down where they stop. Do not defend your draft.",
      "Fix in order of harm: times and numbers first, then agreement, accents and style. Save as version 2."
    ],
    "words": [
      {
        "term": "une faute",
        "means": "a mistake",
        "say": "ewn foht"
      },
      {
        "term": "une erreur",
        "means": "an error",
        "say": "ewn eh-ruhr"
      },
      {
        "term": "corriger",
        "means": "to correct",
        "say": "koh-ree-zhay"
      },
      {
        "term": "relire",
        "means": "to reread",
        "say": "ruh-leer"
      },
      {
        "term": "un conseil",
        "means": "a piece of advice",
        "say": "uhN kohN-say"
      },
      {
        "term": "une version",
        "means": "a version",
        "say": "ewn vehr-syohN"
      },
      {
        "term": "le sens",
        "means": "the meaning",
        "say": "luh sahNs"
      },
      {
        "term": "clair",
        "means": "clear",
        "say": "klehr"
      },
      {
        "term": "lire",
        "means": "to read",
        "say": "leer"
      }
    ],
    "homework": {
      "deed": "Check your guide in four passes and test one box on a person",
      "how": "1. Open guide-v1 and do the four passes one at a time with a marker: agreement, accents, sense, sound. 2. Look up any noun you are unsure of in a dictionary. 3. Ask one person to read one box aloud and note where they stop. 4. Fix the most harmful problems first: times and numbers, then agreement. 5. Save as guide-v2 and write a five-line list of what you changed.",
      "link": "https://www.wordreference.com/enfr/"
    }
  },
  {
    "id": "fren104-16",
    "title": "Project: finish it, show it, keep learning",
    "minutes": 14,
    "goals": [
      "Finish and package the guide, with a recorded sixty-second tour",
      "Put the project on a résumé or profile honestly, with a level",
      "Tell the project in three sentences and choose what to learn next"
    ],
    "steps": [
      {
        "say": "Bonjour! Last sitting. Today you finish the guide, package it, record a short tour, and learn to say what you can do in French honestly, to anyone.",
        "board": {
          "title": "FREN 104 · Lesson 16: Finish and show",
          "lines": [
            "The finish line",
            "Package and record",
            "Résumé, portfolio, interview",
            "What to learn next"
          ]
        }
      },
      {
        "say": "You have a plan, a draft and a second version. Today is the finish. A project counts when someone else can see it, so make it something to hand over."
      },
      {
        "say": "Here is the finish line you set in Lesson 13. Tick every line before you call it done, and fix the one that is not ticked.",
        "board": {
          "title": "The finish line",
          "lines": [
            "Four sections, twenty sentences",
            "Times checked, with date and source",
            "Four passes done, version 2 saved",
            "A PDF with your name, and a recording"
          ]
        }
      },
      {
        "say": "Check the finish line with fresh eyes. Leave the guide for an hour, then open it. Mistakes you could not see while writing jump out after a break."
      },
      {
        "say": "Export to PDF so the layout cannot shift, and keep the editable file too. Put your name and the date on it. Then it is finished work, not a draft."
      },
      {
        "say": "The tour is your proof of speaking. Record sixty seconds on your phone: hello, the city, one sentence from each section. Keep the best take.",
        "board": {
          "title": "A sixty-second tour (script)",
          "lines": [
            "Bonjour ! Voici mon guide de voyage pour Lyon.",
            "Transport : À quelle heure part le train ?",
            "Hôtel : Je voudrais une chambre. Santé : J’ai mal à la tête.",
            "Gens et météo : Demain, il va faire beau."
          ]
        }
      },
      {
        "phrase": {
          "text": "Je parle un peu français.",
          "say": "zhuh pahrl uhN puh frahN-seh",
          "means": "I speak a little French."
        }
      },
      {
        "phrase": {
          "text": "Je peux demander l’heure et décrire une personne.",
          "say": "zhuh puh duh-mahN-day luhr ay day-kreer ewn pehr-sohn",
          "means": "I can ask the time and describe a person."
        }
      },
      {
        "phrase": {
          "text": "J’étudie le français depuis trois mois.",
          "say": "zhay-tew-dee luh frahN-seh duh-pwee trwah mwah",
          "means": "I’ve been studying French for three months."
        }
      },
      {
        "phrase": {
          "text": "Je voudrais continuer à apprendre.",
          "say": "zhuh voo-dreh kohN-tee-new-ay ah ah-prahNdr",
          "means": "I’d like to keep learning."
        }
      },
      {
        "say": "On a résumé, say what you can do, not only what you took: “Handles travel situations in French.” Be honest about level, and show proof.",
        "board": {
          "title": "On a résumé or profile",
          "lines": [
            "Languages: French, elementary (A1–A2)",
            "Project: Mon guide de voyage, 2 pages, 20 sentences",
            "Skills: tickets, hotel desk, pharmacy, weather",
            "Show: the PDF and a 60-second recording"
          ]
        }
      },
      {
        "say": "A1 and A2 are the first two steps of the CEFR, the European scale of language levels. DELF is the official French diploma, with exams from A1 upward."
      },
      {
        "check": {
          "ask": "Which line is honest and strong for a résumé after this class?",
          "replies": [
            "Fluent in French",
            "Studied French",
            "French: elementary (A1–A2); wrote a two-page travel guide"
          ],
          "right": 2,
          "why": "It names a level and shows proof. “Fluent” would be untrue, and “studied French” says nothing about what you can do."
        }
      },
      {
        "say": "A portfolio is a folder of finished work. Keep this PDF and the recording in one, with a line on what each shows. Add to it as you go."
      },
      {
        "say": "In an interview, tell it as a story in three sentences: what you built, what you checked, what you learned. Then stop and let the interviewer ask."
      },
      {
        "speak": {
          "text": "Voici ce que je sais faire.",
          "say": "vwah-see suh kuh zhuh seh fehr",
          "means": "Here is what I can do."
        }
      },
      {
        "speak": {
          "text": "Je suis fier de mon guide.",
          "say": "zhuh swee fyehr duh mohN geed",
          "means": "I’m proud of my guide."
        }
      },
      {
        "speak": {
          "text": "Je vais continuer le français.",
          "say": "zhuh veh kohN-tee-new-ay luh frahN-seh",
          "means": "I’m going to keep going with French."
        }
      },
      {
        "check": {
          "ask": "What is DELF?",
          "replies": [
            "A French verb tense",
            "A kind of train ticket",
            "An official French diploma, with levels from A1",
            "A hotel booking site"
          ],
          "right": 2,
          "why": "DELF is an official diploma in French as a foreign language, with exams from A1 up. It is a real way to prove your level."
        }
      },
      {
        "say": "Do not stop here. A little French every day beats a lot once a month. Ten minutes aloud, five days a week, is a plan you can actually keep."
      },
      {
        "say": "What next? FREN 201 teaches the past, so you can say what happened. Outside the game, try TV5Monde’s learning site and slow news from RFI.",
        "board": {
          "title": "What to learn next",
          "lines": [
            "FREN 201: tell stories in the past",
            "Listen daily: ten minutes of slow French news",
            "Talk: one real conversation a week",
            "Keep the guide: update it for each new trip"
          ]
        }
      },
      {
        "lab": {
          "title": "Show and tell",
          "at": 1,
          "intro": "Come to the café table. Bastien will be your audience. Show him the finished guide, say it, and tell him what you can do.",
          "steps": [
            {
              "do": "Lay out the guide",
              "see": "On the table lies a made-up finished guide: two pages, four boxes, a PDF stamp with a name and a date, and a phone with a sixty-second recording."
            },
            {
              "do": "Check the finish line",
              "ask": "Which of these is NOT on the finish line?",
              "replies": [
                "Times checked with date and source",
                "Every word of French you know",
                "A sixty-second spoken tour"
              ],
              "right": 1,
              "why": "The guide holds a small, useful set, not everything you know. The other two are on the list."
            },
            {
              "do": "Say the tour",
              "see": "You say: “Bonjour ! Voici mon guide de voyage pour Lyon.” Bastien nods and holds up a made-up timer. Sixty seconds, no more."
            },
            {
              "do": "Write the résumé line",
              "ask": "Which résumé line is honest?",
              "replies": [
                "French: native-level",
                "French: elementary (A1–A2), with a two-page guide as proof",
                "French: fluent"
              ],
              "right": 1,
              "why": "It states a level and shows proof. Native-level and fluent would not be true after one class."
            },
            {
              "do": "Pick the next step",
              "ask": "Where do you go to learn to tell what happened yesterday?",
              "replies": [
                "FREN 201",
                "FREN 101",
                "It cannot be learned"
              ],
              "right": 0,
              "why": "FREN 201 teaches the past tenses. FREN 101 is the sounds and greetings, which you have already learned."
            }
          ],
          "record": "Write your three-sentence interview story: what you built, what you checked and what you learned.",
          "after": "A finished thing, honestly described. That is more than most people can show in any language."
        }
      },
      {
        "listen": {
          "text": "Je suis fière de mon guide.",
          "ask": "How does she feel about her guide?",
          "replies": [
            "Proud of it",
            "Afraid of it",
            "Tired of it"
          ],
          "right": 0,
          "why": "Fière is proud. The final e shows that the speaker is a woman: a man says fier."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I speak a little French.",
          "accept": [
            "Je parle un peu français.",
            "je parle un peu le français"
          ],
          "hint": "Je parle un … français."
        }
      },
      {
        "translate": {
          "ask": "Write in French: I am proud of my guide. (a woman speaking)",
          "accept": [
            "Je suis fière de mon guide."
          ],
          "hint": "Je suis fi… de mon guide."
        }
      },
      {
        "explain": {
          "ask": "Explain how you would describe your guide in an interview, in three parts.",
          "look": [
            "built",
            "checked",
            "learned"
          ],
          "model": "I built a two-page travel guide in French, I checked every time and forecast at its source and fixed my own mistakes, and I learned to handle travel situations and keep improving my work."
        }
      },
      {
        "pause": "Des questions ? Any questions about the résumé, the interview or what to learn next? Ask me — hold V to talk, or type it."
      }
    ],
    "recap": [
      "Finish means a checked guide as a PDF with your name and the date, plus a sixty-second spoken tour.",
      "Put it on a résumé honestly: a level (elementary, A1–A2), the project in one line, and what it shows.",
      "In an interview, tell it in three sentences: what you built, what you checked, what you learned.",
      "Next: FREN 201 for the past, ten minutes of slow French news a day, one real conversation a week, then DELF A2."
    ],
    "words": [
      {
        "term": "un CV",
        "means": "a résumé",
        "say": "uhN say-vay"
      },
      {
        "term": "un portfolio",
        "means": "a portfolio",
        "say": "uhN pohr-tuh-fuh-yoh"
      },
      {
        "term": "le niveau",
        "means": "the level",
        "say": "luh nee-voh"
      },
      {
        "term": "fier / fière",
        "means": "proud",
        "say": "fyehr"
      },
      {
        "term": "continuer",
        "means": "to continue",
        "say": "kohN-tee-new-ay"
      },
      {
        "term": "apprendre",
        "means": "to learn",
        "say": "ah-prahNdr"
      },
      {
        "term": "un examen",
        "means": "an exam",
        "say": "uhN nehg-zah-maN"
      },
      {
        "term": "un entretien",
        "means": "an interview",
        "say": "uhN nahN-truh-tyaN"
      },
      {
        "term": "enregistrer",
        "means": "to record",
        "say": "ahN-ruh-zhees-tray"
      },
      {
        "term": "un peu",
        "means": "a little",
        "say": "uhN puh"
      }
    ],
    "homework": {
      "deed": "Finish your guide, record the tour and write your résumé line",
      "how": "1. Check your finish line from Lesson 13 and finish whatever is missing. 2. Export a PDF with your name and the date, and keep the editable file. 3. Record a sixty-second spoken tour with the script from today, listen once and keep your best take. 4. Write a résumé or profile line with your honest level and the project in one line. 5. Write your three-sentence interview story and say it aloud. If you like, share the PDF with one person.",
      "link": "https://www.france-education-international.fr"
    }
  },
];

export const EXAM = [
  {
    ask: 'At the station you want a one-way ticket to Lyon. What do you ask for?',
    replies: ['un aller-retour pour Lyon', 'un aller simple pour Lyon', 'une chambre pour Lyon', 'une voie pour Lyon'],
    right: 1,
    why: 'Aller simple is one way and aller-retour is round trip. A chambre is a hotel room, and a voie is a platform.',
  },
  {
    ask: 'A timetable shows 18 h 20. How do you say it?',
    replies: ['dix-huit heures vingt', 'huit heures vingt', 'dix-huit heures et demie', 'vingt heures dix-huit'],
    right: 0,
    why: 'Eighteen is dix-huit, then vingt for twenty minutes. Huit heures vingt is 8:20, and et demie is half past.',
  },
  {
    ask: 'You need a room for two people for three nights. Which sentence is right?',
    replies: ['Je voudrais trois chambres pour deux nuits.', 'Je voudrais une chambre pour trois personnes, deux nuits.', 'Je voudrais deux personnes pour trois chambres.', 'Je voudrais une chambre pour deux personnes, trois nuits.'],
    right: 3,
    why: 'Pour deux personnes is for two people and trois nuits is three nights. The other sentences swap the numbers or the nouns.',
  },
  {
    ask: 'Your teeth hurt. Which sentence is right?',
    replies: ['J’ai mal au dents.', 'Je suis mal aux dents.', 'J’ai mal aux dents.', 'J’ai mal à la dents.'],
    right: 2,
    why: 'Dents is plural, so à + les melts into aux: j’ai mal aux dents. Au is for one masculine word.',
  },
  {
    ask: 'You have had a sore throat for two days. Which sentence says it?',
    replies: ['J’ai mal à la gorge depuis deux jours.', 'J’ai mal à la gorge pendant deux jours maintenant.', 'Je suis mal à la gorge dans deux jours.', 'J’avais mal à la gorge depuis deux jours.'],
    right: 0,
    why: 'Depuis plus a present-tense verb says the pain started two days ago and still continues. Dans would mean in two days.',
  },
  {
    ask: 'A woman is athletic. How do you say it?',
    replies: ['Elle est sportif.', 'Elle est sportifs.', 'Elle est sportives.', 'Elle est sportive.'],
    right: 3,
    why: 'The feminine of -if is -ive: sportive. Sportif is masculine, and sportifs and sportives are plural.',
  },
  {
    ask: 'Which is right for “a small white house”?',
    replies: ['une maison petite blanche', 'une petite maison blanche', 'un petit maison blanc', 'une blanche maison petite'],
    right: 1,
    why: 'Petit is a BAGS adjective, so it goes before: une petite maison. Colors go after: blanche, feminine to match maison.',
  },
  {
    ask: 'What does “Il fait moins chaud à Brest qu’à Lyon” mean?',
    replies: ['Brest is warmer than Lyon.', 'Brest is as warm as Lyon.', 'Brest is colder than Lyon.', 'Lyon is colder than Brest.'],
    right: 2,
    why: 'Moins chaud que is less warm than, so Brest is colder. Plus would mean warmer, and aussi would mean equal.',
  },
  {
    ask: 'Which sentence says “in summer” correctly?',
    replies: ['au été', 'en été', 'en l’été', 'à été'],
    right: 1,
    why: 'Été starts with a vowel, so en été. Only le printemps takes au: au printemps.',
  },
  {
    ask: 'You say the coffee is better than the tea. Which is right?',
    replies: ['Le café est plus bon que le thé.', 'Le café est meilleure que le thé.', 'Le café est plus meilleur que le thé.', 'Le café est meilleur que le thé.'],
    right: 3,
    why: 'The comparative of bon is meilleur, and it agrees with café, masculine. Plus bon and plus meilleur are wrong, and meilleure is the feminine.',
  },
  {
    "ask": "A train leaves at 10 h 50 and arrives at 13 h 20. How long is the trip?",
    "replies": [
      "Three hours thirty",
      "Two hours twenty",
      "Two hours thirty",
      "Two hours forty"
    ],
    "right": 2,
    "why": "From 10 h 50 to 11 h is 10 minutes, then two hours to 13 h, then 20 more: two hours thirty."
  },
  {
    "ask": "There are no towels in the room. Which sentence is right?",
    "replies": [
      "Il n’y a pas des serviettes.",
      "Il n’y a pas de serviettes.",
      "Il n’y a pas les serviettes.",
      "Il y a pas de serviettes."
    ],
    "right": 1,
    "why": "After a negative, des becomes de: il n’y a pas de serviettes. Les is wrong here, and the ne is needed."
  },
  {
    "ask": "Your throat has hurt since Monday and it still hurts. Which sentence is right?",
    "replies": [
      "J’ai mal à la gorge pendant lundi.",
      "J’ai eu mal à la gorge depuis lundi.",
      "J’ai mal à la gorge dans lundi.",
      "J’ai mal à la gorge depuis lundi."
    ],
    "right": 3,
    "why": "Depuis with the present counts from a past moment up to now. Pendant gives a set length, and dans means in."
  },
  {
    "ask": "Which phrase is correct for “a handsome friend” (a man)?",
    "replies": [
      "un bel ami",
      "un beau ami",
      "un belle ami",
      "un bel amie"
    ],
    "right": 0,
    "why": "Ami is masculine and starts with a vowel, so beau becomes bel: un bel ami. Belle is feminine."
  },
  {
    "ask": "Which is right for “brown eyes”?",
    "replies": [
      "les yeux marrons",
      "les yeux marron",
      "les yeux marronnes",
      "les yeux marrone"
    ],
    "right": 1,
    "why": "Marron is also the name of a chestnut, so as a color it never changes: les yeux marron."
  },
  {
    "ask": "Which is right? Brest a … pluie que Lyon.",
    "replies": [
      "plus du",
      "plus de la",
      "plus de",
      "plus des"
    ],
    "right": 2,
    "why": "After plus or moins and a noun comes de with no article: plus de pluie."
  },
  {
    "ask": "A hotel guest faints at the desk. What does the worker do?",
    "replies": [
      "Give him a medicine from the drawer",
      "Wait to see if it passes",
      "Ask him what illness he has",
      "Call 15, give the address, and stay on the line"
    ],
    "right": 3,
    "why": "Hotel staff never treat anyone. In an emergency they call 15 or 112, give the address first, and stay on the line."
  },
  {
    "ask": "Which number is the SAMU, the medical emergency service in France?",
    "replies": [
      "15",
      "17",
      "18",
      "114"
    ],
    "right": 0,
    "why": "15 is the SAMU. 17 is the police, 18 is the fire brigade, and 114 is an emergency number by text."
  },
  {
    "ask": "Which résumé line is honest after finishing FREN 104?",
    "replies": [
      "French: fluent",
      "French: native-level",
      "French: elementary (A1–A2); wrote a two-page travel guide",
      "French: bilingual"
    ],
    "right": 2,
    "why": "It states a real level and shows proof. Fluent, native-level and bilingual would not be true after one class."
  },
  {
    "ask": "In your guide project, why do you write the date next to a train time?",
    "replies": [
      "It makes the page longer",
      "It shows when you checked, because times change",
      "It is a French rule",
      "It helps with accents"
    ],
    "right": 1,
    "why": "Times change, so the date shows a reader when you checked the source. Without it the time cannot be trusted."
  },
];
