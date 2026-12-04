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
];
