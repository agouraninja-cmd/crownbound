// GERM 301 — Reading Real Things. Professor Emre Aydemir, the Stammtisch Room,
// the German House (Manytongues, the Language Campus). The room speaks de-DE.
// The seventh German class: reading what German speakers really read. Signs,
// notices and menus, and the long compound nouns taken apart from the end; the
// news — headline style, the passive (werden plus the participle) and the verb
// at the end of a clause; messages, an apartment ad and a formal email (Sehr
// geehrte…); and the opening of a Grimm tale in the original. The stations: the
// demonstration table (0), the newspaper rack with Frau Seidel (1), the
// stammtisch table with Uwe (2).
//
// Pronunciation lines ("say") follow GERM 101: stressed syllable in capitals,
// ah eh ee oh oo for the vowels, "uh" for the weak final -e and -er, hh for the
// soft ch of "ich", kh for the hard ch of "Bach", EW for ü and UH for ö. The
// towns and the news in the lessons are made up. The shape of all of it is in
// ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'germ301-1',
    title: 'Signs, notices and menus: taking long words apart',
    minutes: 13,
    goals: [
      'Read common signs, notices and a menu line without a dictionary',
      'Cut a long compound noun into its pieces, reading from the end',
      'Know the gender of a compound from its last word',
    ],
    steps: [
      {
        say: 'Guten Tag! Welcome to GERM 301. From today you do not practice German. You read it, the way it is written on real walls and menus.',
        board: {
          title: 'GERM 301 · Lesson 1: Signs and menus',
          lines: [
            'Compound nouns: German glues words together',
            'Read them from the END',
            'Signs and notices: commands in disguise',
            'Reading a menu and its prices',
          ],
        },
      },
      { say: 'The first thing you notice in real German is the long words. They look scary. They are not. They are short words holding hands.' },
      {
        say: 'Hand plus Schuh is Handschuh: a glove, literally a hand shoe. The last word names the thing. The first word says what kind.',
        board: {
          title: 'Compounds: read from the end',
          lines: [
            'die Hand + der Schuh = der Handschuh (glove)',
            'das Haus + die Tür = die Haustür (front door)',
            'der Tisch + die Lampe = die Tischlampe',
            'The LAST word is the thing, and sets the gender.',
          ],
        },
      },
      { say: 'Handschuh is a kind of shoe, not a kind of hand. So read from the right, then go back and ask: what kind of one?' },
      { phrase: { text: 'der Handschuh, die Haustür', say: 'dair HAHNT-shoo, dee HOWS-tewr', means: 'the glove, the front door' } },
      {
        check: {
          ask: 'Fahrrad is bicycle and Schloss is lock. What is a Fahrradschloss?',
          replies: ['A bicycle that looks like a lock', 'A lock for a bicycle', 'A castle for bicycles'],
          right: 1,
          why: 'The last word is the thing: a Schloss, a lock. Fahrrad says what kind. Schloss also means castle, so the context decides.',
        },
      },
      {
        say: 'Sometimes a little connector sits between the pieces. It is a habit of the first word. You learn it with the word, not by a rule.',
        board: {
          title: 'The little glue letters',
          lines: [
            'Arbeit-s-zeit (working hours)',
            'Geburt-s-tag (birthday)',
            'Sonne-n-schein (sunshine)',
            'Kind-er-garten · Hund-e-hütte (doghouse)',
          ],
        },
      },
      { say: 'When you cut a long word, drop the glue letter and look the pieces up. The s in Arbeitszeit belongs to the glue, not to Zeit.' },
      {
        say: 'Now a famous long one from road signs: Geschwindigkeitsbegrenzung. Cut it from the end. Begrenzung is a limit. Geschwindigkeit is speed.',
        board: {
          title: 'Cutting a long word',
          lines: [
            'Geschwindigkeitsbegrenzung',
            '= Geschwindigkeit + s + Begrenzung',
            '= speed + (glue) + limit',
            '= speed limit',
          ],
        },
      },
      { speak: { text: 'die Geschwindigkeitsbegrenzung', say: 'dee guh-SHVIN-dihh-kites-buh-GREN-tsoong', means: 'the speed limit' } },
      {
        say: 'Signs are the best practice. A sign has no time for full sentences. It uses a noun or an infinitive, and that is a command.',
        board: {
          title: 'Signs',
          lines: [
            'Ausgang · Eingang · Notausgang',
            'Eintritt frei (free admission)',
            'Rauchen verboten (no smoking)',
            'Drücken = push · Ziehen = pull (on a door)',
            'Geöffnet = open · Geschlossen = closed',
          ],
        },
      },
      { phrase: { text: 'Rauchen verboten', say: 'ROWKH-en fair-BOH-ten', means: 'No smoking' } },
      { phrase: { text: 'Eintritt frei', say: 'INE-trit FRY', means: 'Free admission' } },
      { phrase: { text: 'Vorsicht, Stufe!', say: 'FOR-zihht SHTOO-fuh', means: 'Watch out, step!' } },
      { phrase: { text: 'Bitte klingeln', say: 'BIT-uh KLING-eln', means: 'Please ring the bell' } },
      { speak: { text: 'Ausgang', say: 'OWS-gahng', means: 'Exit' } },
      { speak: { text: 'Notausgang', say: 'NOHT-ows-gahng', means: 'Emergency exit' } },
      {
        check: {
          ask: 'A fence says: Betreten der Baustelle verboten. Betreten means to step onto. What is it telling you?',
          replies: ['Do not enter the construction site', 'The construction site is open', 'Please ring the bell'],
          right: 0,
          why: 'Verboten means forbidden. Betreten is stepping onto a place, and the Baustelle, the construction site, is the place. So: no entry.',
        },
      },
      {
        say: 'Menus use the same trick. Many dishes are compounds, and the menu itself has a map of its own. Read the headings first.',
        board: {
          title: 'Die Speisekarte (the menu)',
          lines: [
            'die Vorspeise = starter · die Nachspeise = dessert',
            'das Hauptgericht = main course · die Beilage = side',
            'das Tagesgericht = dish of the day · Getränke = drinks',
            'Kartoffelsuppe = potato soup · Apfelstrudel = apple strudel',
            'Mittagstisch 8,90 € inkl. MwSt. (VAT included)',
          ],
        },
      },
      {
        say: 'Now the dishes. Cut from the end and the menu opens. Schweinebraten is roast pork. Käsespätzle is cheese noodles. The last word is the dish.',
      },
      { say: 'Prices use a comma, not a point: 9,50 € is neun Euro fünfzig. And inkl. MwSt. says the tax is already in the price.' },
      {
        check: {
          ask: 'Which article goes with Kartoffelsuppe? You know die Suppe.',
          replies: ['der Kartoffelsuppe', 'das Kartoffelsuppe', 'die Kartoffelsuppe'],
          right: 2,
          why: 'The last word sets the gender, and Suppe is feminine. So it is die Kartoffelsuppe. Whatever comes before does not matter.',
        },
      },
      {
        lab: {
          title: 'The sign cards',
          at: 0,
          intro: 'Come to the demonstration table. I have a stack of sign cards from real streets and a menu. Cut each long word from the end.',
          steps: [
            { do: 'Turn over “Fußgängerzone”', see: 'Fuß + Gänger + Zone. Foot, goer, zone: a zone for people on foot. It is a pedestrian zone, and cars are kept out.' },
            {
              do: 'Turn over “Parkscheinautomat”',
              ask: 'Park + Schein + Automat. What is it?',
              replies: ['A car that parks itself', 'A machine that sells parking tickets', 'A parking space for ticket sellers'],
              right: 1,
              why: 'Automat is the machine, the thing. Parkschein is a parking ticket. So it is a machine for parking tickets.',
            },
            { do: 'Cut “Geschwindigkeitsbegrenzung”', see: 'Geschwindigkeit + s + Begrenzung. The s is glue. A number on a round sign, and you are looking at a speed limit.' },
            {
              do: 'Turn over “Feuerlöscher”',
              ask: 'Feuer is fire, and löschen means put out. What hangs on the wall?',
              replies: ['A fire extinguisher', 'A fireplace', 'A fire alarm'],
              right: 0,
              why: 'A Löscher is one that puts things out, and Feuer says what. It is a fire extinguisher.',
            },
            {
              do: 'Read the menu card',
              ask: 'The card says: Mittagstisch 8,90 € inkl. Getränk. What is offered?',
              replies: ['A lunch special for 8.90 with a drink', 'A dinner table without drinks', 'A table for lunch guests only'],
              right: 0,
              why: 'Mittagstisch is the lunch special, and inkl. Getränk says a drink is included. Now you can order it.',
            },
          ],
          record: 'Cut two long German words you saw today into pieces, and write what each one means.',
          after: 'That is how every German reader does it: from the end, one piece at a time. The long words are just a chain.',
        },
      },
      { translate: { ask: 'Write the sign in German: Exit', accept: ['Ausgang', 'der ausgang'], hint: 'It begins with the word for out.' } },
      { translate: { ask: 'Write in German: potato soup', accept: ['Kartoffelsuppe', 'die kartoffelsuppe'], hint: 'One word. Potato first, soup last.' } },
      { translate: { ask: 'Write a sign in German: No smoking', accept: ['Rauchen verboten', 'nicht rauchen', 'bitte nicht rauchen', 'rauchverbot', 'rauchen nicht gestattet'], hint: 'Use a form of the word verboten, or nicht.' } },
      {
        listen: {
          text: 'Heute ist die Gemüsesuppe das Tagesgericht.',
          ask: 'What is the special today?',
          replies: ['Apple strudel', 'Vegetable soup', 'Roast pork'],
          right: 1,
          why: 'Tagesgericht is the dish of the day, and the sentence says it is the Gemüsesuppe, the vegetable soup. Suppe is the last word again.',
        },
      },
      {
        explain: {
          ask: 'Explain how to work out what a long German noun means, and which article it takes.',
          look: ['last', 'end', 'pieces', 'gender'],
          model: 'Cut it into pieces and read from the end. The last word is the thing and decides the gender. The earlier words say what kind.',
        },
      },
      { pause: 'Fragen? Any questions about compounds, signs or the menu? Hold V to talk, or type it.' },
      { say: 'Look around you this week. Every German word on a label is a puzzle you now know how to open. Take it apart from the end.' },
    ],
    recap: [
      'A compound noun is read from the end: the last word is the thing, and it sets the gender. The first words say what kind.',
      'A glue letter (s, n, er, e) may sit between the pieces: Arbeits-zeit. Drop it before you look the pieces up.',
      'Signs use a noun or an infinitive as a command: Rauchen verboten, Betreten verboten, Drücken, Ziehen.',
      'A menu runs Vorspeise, Hauptgericht, Beilage, Nachspeise. Prices use a comma: 9,50 € is neun Euro fünfzig.',
    ],
    words: [
      { term: 'der Ausgang', means: 'exit', say: 'dair OWS-gahng' },
      { term: 'der Eingang', means: 'entrance', say: 'dair INE-gahng' },
      { term: 'verboten', means: 'forbidden', say: 'fair-BOH-ten' },
      { term: 'die Öffnungszeiten', means: 'opening hours', say: 'dee UHF-noongs-tsy-ten' },
      { term: 'die Speisekarte', means: 'the menu', say: 'dee SHPY-zuh-KAR-tuh' },
      { term: 'das Tagesgericht', means: 'dish of the day', say: 'dahs TAH-ges-guh-rihht' },
      { term: 'die Vorspeise', means: 'starter', say: 'dee FOR-shpy-zuh' },
      { term: 'das Hauptgericht', means: 'main course', say: 'dahs HOWPT-guh-rihht' },
      { term: 'die Nachspeise', means: 'dessert', say: 'dee NAHKH-shpy-zuh' },
      { term: 'die Beilage', means: 'side dish', say: 'dee BY-lah-guh' },
      { term: 'die Fußgängerzone', means: 'pedestrian zone', say: 'dee FOOSS-geng-uh-tsoh-nuh' },
      { term: 'der Notausgang', means: 'emergency exit', say: 'dair NOHT-ows-gahng' },
    ],
    homework: {
      deed: 'Take apart ten long German words from real signs or menus',
      how: 'Open a German restaurant menu or a German city website (search for "Speisekarte" or "Stadtplan"). Pick ten long words. Cut each from the end, look up the pieces on DWDS, and write the pieces, the glue letter and the meaning in your notebook. Say each word aloud once.',
      link: 'https://www.dwds.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'germ301-2',
    title: 'The news: headlines, the passive, the verb at the end',
    minutes: 14,
    goals: [
      'Read a headline written in newspaper style',
      'Recognize and build the passive with werden and the participle',
      'Find the verb at the end of a long clause and get the main points of an article',
    ],
    steps: [
      {
        say: 'Guten Tag! Frau Seidel has fresh papers on the rack today. We read the news: short headlines, one short article, and the verbs that hide at the end.',
        board: {
          title: 'GERM 301 · Lesson 2: The news',
          lines: [
            'Headline style: short and telegraphic',
            'The passive: werden + participle',
            'The verb goes last: dass, weil, nachdem',
            'The five questions: wer, was, wo, wann, warum',
          ],
        },
      },
      { say: 'A headline is a telegram. It drops the articles. It uses the present tense for things that happened. And it often drops the helper verb too.' },
      {
        say: 'Look at the board. Each headline is the full sentence with pieces cut away. Your job is to put the little words back.',
        board: {
          title: 'Reading headlines',
          lines: [
            'Stadt baut neue Radwege',
            '= Die Stadt baut neue Radwege.',
            'Neue Brücke eröffnet',
            '= Eine neue Brücke wurde eröffnet.',
            'Zwei Verletzte nach Unfall (two injured after an accident)',
          ],
        },
      },
      { say: 'See the second one: eröffnet is a participle, with no helper. In a headline that means something was done. It has been opened.' },
      { phrase: { text: 'Neue Brücke eröffnet', say: 'NOY-uh BREW-kuh uh-RUHF-net', means: 'New bridge opened' } },
      {
        check: {
          ask: 'The headline reads: Straße gesperrt. Sperren means to block. What happened?',
          replies: ['The street is going to open', 'The street was blocked', 'A street sign fell'],
          right: 1,
          why: 'Gesperrt is a participle with no helper, so something was done to the street: it was blocked, or it is closed.',
        },
      },
      {
        say: 'Now the grammar behind it: the passive. The active tells who does something. The passive puts the thing that is done in front.',
        board: {
          title: 'The passive: werden + participle',
          lines: [
            'Active: Die Stadt baut die Brücke.',
            'Passive: Die Brücke wird gebaut.',
            'Past: Die Brücke wurde gebaut.',
            'With a doer: … von der Stadt gebaut.',
            'Plural: Die Brücken werden gebaut.',
          ],
        },
      },
      { say: 'Two changes. The old object, die Brücke, becomes the subject. And the verb becomes werden at second place, with the participle at the end.' },
      { say: 'If you want to name the doer, add von and the dative: von der Stadt, von der Polizei. Most of the time the doer is left out.' },
      { phrase: { text: 'Die Straße wird gesperrt.', say: 'dee SHTRAH-suh virt guh-SHPERT', means: 'The street is being closed.' } },
      { phrase: { text: 'Wer? Was? Wo? Wann? Warum?', say: 'vair? vahs? voh? vahn? vah-ROOM?', means: 'Who? What? Where? When? Why?' } },
      { say: 'Those five question words open every article. Ask them of the first paragraph, and you have the main points before you read the details.' },
      { phrase: { text: 'Die Brücke wurde gebaut.', say: 'dee BREW-kuh VOOR-duh guh-BOWT', means: 'The bridge was built.' } },
      { speak: { text: 'Die Brücke wurde gestern eröffnet.', say: 'dee BREW-kuh VOOR-duh GES-tern uh-RUHF-net', means: 'The bridge was opened yesterday.' } },
      {
        check: {
          ask: 'The text says: Das Haus wird von zwei Männern gebaut. Who builds, and who is built?',
          replies: ['The house builds the men', 'Two men build the house', 'The house was built last year'],
          right: 1,
          why: 'The subject of a passive is the thing that is done: das Haus. The doer comes after von: zwei Männern. So two men are building the house.',
        },
      },
      {
        say: 'After a modal you get the participle and werden, both at the end: Die Straße muss repariert werden. The street must be repaired.',
        board: {
          title: 'Passive after a modal; verb last',
          lines: [
            'Die Straße muss repariert werden.',
            'Er sagt, dass die Straße gesperrt wird.',
            'Die Bagger kommen, weil die Brücke repariert werden muss.',
            'In a clause with dass or weil: the verb is last.',
          ],
        },
      },
      { say: 'The hard part of real news is the long clause. Find the verb of the main clause first. Then find the verb at the very end of each small clause.' },
      { speak: { text: 'Neue Radwege werden gebaut.', say: 'NOY-uh RAHD-vay-guh VAIR-den guh-BOWT', means: 'New bike paths are being built.' } },
      { speak: { text: 'Die Stadt sagt, dass die Straße gesperrt wird.', say: 'dee SHTAHT zahkt dahs dee SHTRAH-suh guh-SHPERT virt', means: 'The city says that the street is being closed.' } },
      {
        say: 'Here is a short, made-up article about a made-up town. Read once for who, what, where, when and why. Do not stop for every word.',
        board: {
          title: 'Eichental: Neue Radwege werden gebaut',
          lines: [
            'Die Stadt Eichental baut im Sommer drei neue Radwege.',
            'Die Arbeiten beginnen am 1. Juni und sollen im',
            'September fertig sein. Die Hauptstraße wird teilweise',
            'gesperrt, weil die Bagger viel Platz brauchen. Die',
            'Kosten werden von Stadt und Land getragen.',
          ],
        },
      },
      {
        lab: {
          title: 'The Eichental article',
          at: 1,
          intro: 'Come to the newspaper rack. Frau Seidel has this article. Read it for the main points, and find the passives.',
          steps: [
            { do: 'Read the headline and find the passive', see: 'Radwege werden gebaut: werden plus a participle. Bike paths are being built. The city is doing it, but the headline puts the paths first.' },
            {
              do: 'Ask: wann?',
              ask: 'When does the work begin, and when should it be done?',
              replies: ['In June; by September', 'In September; by June', 'In the summer, with no date'],
              right: 0,
              why: 'The text says am 1. Juni, on the first of June, and im September fertig sein, to be finished in September.',
            },
            { do: 'Find the verb after weil', see: 'The verb is brauchen, last in its clause: weil die Bagger viel Platz brauchen. The Hauptstraße is closed because the diggers need room.' },
            {
              do: 'Ask: wer bezahlt?',
              ask: 'Die Kosten werden von Stadt und Land getragen. Who pays?',
              replies: ['Only the bike riders', 'The city and the state together', 'Nobody has said yet'],
              right: 1,
              why: 'A passive with von: the costs are carried by the town and by the Land, the state. Getragen is tragen, to carry, here to bear.',
            },
          ],
          record: 'Write the article’s five answers in English: who, what, where, when, why.',
          after: 'You got the main points of a real-style article with no dictionary. That is exactly how readers skim the news.',
        },
      },
      { translate: { ask: 'Write in German: The bridge was built.', accept: ['Die Brücke wurde gebaut.', 'die bruecke wurde gebaut', 'die brücke ist gebaut worden'], hint: 'wurde + the participle, at the end.' } },
      { translate: { ask: 'Write in German: The street is being closed.', accept: ['Die Straße wird gesperrt.', 'die strasse wird gesperrt'], hint: 'wird + gesperrt, at the end.' } },
      {
        listen: {
          text: 'Die Schule wird im Herbst eröffnet.',
          ask: 'What did the radio say?',
          replies: ['The school opens in the spring', 'The school was closed in the fall', 'The school is being opened in the fall'],
          right: 2,
          why: 'Wird eröffnet is a passive, and im Herbst is in the fall. The school will be opened then. Frühling is spring.',
        },
      },
      {
        note: {
          prompt: 'Find an English news sentence and write its passive and active forms in German.',
          example: 'The city repairs the road. → Die Stadt repariert die Straße. / Die Straße wird repariert.',
        },
      },
      { pause: 'Fragen? Any questions about the passive, or about where the verb hides? Hold V to talk, or type it.' },
      { say: 'Do this every day: one headline, one passive. In a month, the verbs at the end will come to you before you notice.' },
    ],
    recap: [
      'A headline drops articles and helpers. A bare participle (gesperrt, eröffnet) means something was done.',
      'The passive is werden plus the participle at the end: wird gebaut, wurde gebaut. The old object becomes the subject.',
      'Name the doer with von plus the dative, or leave it out. After a modal: repariert werden muss.',
      'In a clause with dass or weil the verb is last. Read for wer, was, wo, wann and warum, and skip the rest.',
    ],
    words: [
      { term: 'die Nachrichten', means: 'the news', say: 'dee NAHKH-rihh-ten' },
      { term: 'die Überschrift', means: 'headline', say: 'dee EW-ber-shrift' },
      { term: 'der Artikel', means: 'article', say: 'dair ar-TEE-kel' },
      { term: 'werden', means: 'to become; the passive helper', say: 'VAIR-den' },
      { term: 'gebaut', means: 'built', say: 'guh-BOWT' },
      { term: 'gesperrt', means: 'closed, blocked', say: 'guh-SHPERT' },
      { term: 'eröffnen', means: 'to open (officially)', say: 'air-UHF-nen' },
      { term: 'die Bürgermeisterin', means: 'the mayor (woman)', say: 'dee BEWR-ger-mys-tuh-rin' },
      { term: 'der Unfall', means: 'accident', say: 'dair OON-fahl' },
      { term: 'verletzt', means: 'injured', say: 'fair-LETST' },
      { term: 'die Kosten', means: 'the costs', say: 'dee KOS-ten' },
      { term: 'teilweise', means: 'partly', say: 'TILE-vy-zuh' },
    ],
    homework: {
      deed: 'Read ten German headlines and write the full sentence of five',
      how: 'Open tagesschau.de, or nachrichtenleicht.de for slower German. Pick ten headlines. For five of them, write out the full sentence with the articles and helper verbs put back. Underline every passive you find.',
      link: 'https://www.nachrichtenleicht.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'germ301-3',
    title: 'Messages, ads and a formal email: Sehr geehrte…',
    minutes: 14,
    goals: [
      'Read a chat message and an apartment ad, abbreviations included',
      'Know the parts of a formal email and what each one says',
      'Write a short formal reply with Sie, capitals and a proper close',
    ],
    steps: [
      {
        say: 'Guten Tag! Today you read what lands in your inbox: a friend’s message, an apartment ad and a stranger’s email. Three very different styles.',
        board: {
          title: 'GERM 301 · Lesson 3: Messages and emails',
          lines: [
            'Chat messages: short, no formalities',
            'Ads: abbreviations to decode',
            'The formal email: Sehr geehrte…',
            'Answering one yourself',
          ],
        },
      },
      { say: 'Start with the easy one. In a chat, people write the way they speak. The subject is often missing, and the verb comes first.' },
      {
        say: 'Look at the board. Bin gleich da means Ich bin gleich da. Hab’s vergessen means Ich habe es vergessen. Everything is short.',
        board: {
          title: 'A chat among friends',
          lines: [
            'Hey, kommst du heute Abend?',
            'Ja, bin gleich da! Hab’s fast vergessen.',
            'Super, bis später! LG Lena',
            'LG = liebe Grüße · VG = viele Grüße',
            'MfG = mit freundlichen Grüßen (formal)',
          ],
        },
      },
      { phrase: { text: 'Bin gleich da!', say: 'bin GLYHH dah', means: 'I’ll be right there!' } },
      { phrase: { text: 'Bis später!', say: 'biss SHPAY-ter', means: 'See you later!' } },
      { speak: { text: 'Hab’s fast vergessen!', say: 'hahps FAHST fair-GES-sen', means: 'I almost forgot!' } },
      { say: 'Other short forms you will meet: ca. for circa, z. B. for for example, usw. for and so on, ggf. for if applicable.' },
      {
        check: {
          ask: 'A friend writes: Hab’s vergessen, sorry! Which full sentence does that stand for?',
          replies: ['Ich habe es vergessen', 'Ich habe sie vergessen', 'Ich werde es vergessen'],
          right: 0,
          why: 'Hab’s is habe es: the ich is dropped and the e is dropped, and es sticks on. It means I forgot it.',
        },
      },
      {
        say: 'Now an ad. Apartment ads are the densest German you will read. Every abbreviation is a fact. The numbers matter the most.',
        board: {
          title: 'Eine Anzeige (an ad)',
          lines: [
            '2-Zi.-Whg., 52 m², 3. OG, Balkon, EBK',
            'Kaltmiete 640 €, Nebenkosten 150 €',
            'Kaution 3 Monatsmieten, frei ab 1. August',
            'Besichtigung nach Vereinbarung',
          ],
        },
      },
      { say: 'Zimmer-Wohnung is an apartment with that many rooms: two. The 3. OG is the third floor above the ground floor: an American fourth floor.' },
      { say: 'EBK is a fitted kitchen. Kaltmiete is the rent without heating and utilities. Nebenkosten are those extras. Together they are the Warmmiete.' },
      { say: 'Kaution is the deposit, and Besichtigung nach Vereinbarung means you see the place by appointment. Real facts hide in those two lines.' },
      { speak: { text: 'Kaltmiete und Nebenkosten', say: 'KAHLT-mee-tuh oont NAY-ben-kos-ten', means: 'base rent and extra costs' } },
      {
        check: {
          ask: 'An ad lists Kaltmiete 640 € and Nebenkosten 150 €. What will you pay every month in total?',
          replies: ['640 €', '490 €', '790 €'],
          right: 2,
          why: 'Kalt plus Nebenkosten is the Warmmiete: 640 + 150 = 790. The Kaution is a separate deposit, by law no more than three months of base rent.',
        },
      },
      {
        say: 'Last, the formal email. It has a fixed frame, and the frame is the whole difficulty. Learn it once and you can write to any office in Germany.',
        board: {
          title: 'The formal email',
          lines: [
            'Betreff: Anfrage zur Wohnung in Eichental',
            'Sehr geehrte Frau Becker,',
            'ich interessiere mich für die Wohnung. Könnten Sie mir',
            'bitte sagen, ob sie noch frei ist? Vielen Dank im Voraus.',
            'Mit freundlichen Grüßen · Mia Weber',
          ],
        },
      },
      { say: 'Sehr geehrte Frau Becker for a woman, Sehr geehrter Herr Becker for a man. If you do not know who reads it: Sehr geehrte Damen und Herren.' },
      { say: 'Note the comma after the greeting. The next word starts in lower case: ich. Sie, Ihr and Ihnen are capitalized when they mean the formal you.' },
      { phrase: { text: 'Sehr geehrte Damen und Herren,', say: 'zair guh-AIR-tuh DAH-men oont HAIR-ren', means: 'Dear Sir or Madam,' } },
      { phrase: { text: 'Mit freundlichen Grüßen', say: 'mit FROYNT-lih-hhen GREW-sen', means: 'Kind regards (formal)' } },
      { phrase: { text: 'Vielen Dank im Voraus.', say: 'FEE-len DAHNK im for-OWS', means: 'Many thanks in advance.' } },
      { speak: { text: 'Könnten Sie mir bitte sagen, ob die Wohnung noch frei ist?', say: 'KUHN-ten zee meer BIT-uh ZAH-gen, op dee VOH-noong nokh FRY ist', means: 'Could you please tell me whether the apartment is still free?' } },
      {
        lab: {
          title: 'The letter cards',
          at: 0,
          intro: 'Come to the demonstration table. Three pieces of mail are laid out. Decide who wrote each one, and in what style.',
          steps: [
            { do: 'Open the first card: “Hi Tom, kommst du um 8? LG”', see: 'Chat from a friend. The Hi, the du, the first name and the LG say it is informal. You can answer in the same style.' },
            {
              do: 'Open the ad card',
              ask: 'It says: 3. OG, EBK, ab sofort frei. Which is true?',
              replies: ['A kitchen is included, on an upper floor', 'It is on the ground floor', 'It is free of rent'],
              right: 0,
              why: 'EBK is the fitted kitchen, 3. OG the third floor above the ground floor, and ab sofort frei means free starting right now, not free of rent.',
            },
            { do: 'Open the third card: a formal email', see: 'It starts with Sehr geehrter Herr, uses Sie in capitals, and ends Mit freundlichen Grüßen. The writer is a stranger or an office.' },
            {
              do: 'Choose a close for your reply',
              ask: 'You write to a landlord you have never met. Which close fits?',
              replies: ['LG Mia', 'Mit freundlichen Grüßen', 'Bis später!'],
              right: 1,
              why: 'A landlord is a stranger in a formal setting, so Mit freundlichen Grüßen. LG is for friends, and Bis später for a chat.',
            },
          ],
          record: 'Write which mistakes would sound wrong in a formal email: for example du instead of Sie.',
          after: 'Three styles, one skill: look at the greeting and the pronoun, and you know how to answer.',
        },
      },
      { translate: { ask: 'Write in German: Dear Mr. Schmidt,', accept: ['Sehr geehrter Herr Schmidt,'], hint: 'Sehr geehrt… and watch the ending for a man.' } },
      { translate: { ask: 'Write in German: Thank you for your message. (formal)', accept: ['Vielen Dank für Ihre Nachricht.', 'danke für ihre nachricht', 'vielen dank fuer ihre nachricht', 'danke fuer ihre nachricht', 'besten dank für ihre nachricht', 'vielen dank für ihre mail', 'vielen dank für ihre e-mail', 'ich danke ihnen für ihre nachricht'], hint: 'Ihre, with a capital I.' } },
      {
        listen: {
          text: 'Mit freundlichen Grüßen, Mia Weber',
          ask: 'What kind of message ends like this?',
          replies: ['A chat with a friend', 'A formal email', 'A birthday card for a child'],
          right: 1,
          why: 'Mit freundlichen Grüßen is the standard formal close. It would sound stiff to a friend, who gets LG or Liebe Grüße.',
        },
      },
      {
        code: {
          title: 'Reply to the landlord',
          kind: 'write',
          prompt: 'Write a short formal email in German to Frau Becker. Ask whether the apartment is still free and say that you would like to see it on Saturday. Use Sie and close properly.',
          starter: 'Hi Frau Becker, ist die Wohnung noch frei? Lg Mia',
          tests: [
            { name: 'Greets Sehr geehrte Frau Becker,', uses: '(^|\\n)\\s*Sehr geehrte Frau Becker,' },
            { name: 'Asks politely with Sie or Ihre', uses: '\\b(Sie|Ihre|Ihr|Ihnen)\\b' },
            { name: 'Mentions the apartment', uses: 'Wohnung' },
            { name: 'Mentions Saturday', uses: 'Samstag|Sonnabend|samstags' },
            { name: 'Closes Mit freundlichen Grüßen', uses: 'Mit freundlichen Gr(ü|ue)ßen|Mit freundlichen Gruessen|Mit freundlichen Grüssen' },
            { name: 'No chat shortcut', lacks: '\\bLG\\b|\\bHi\\b', flags: 'i' },
          ],
          hints: [
            'Greeting first (a Betreff line above it is fine), then a comma, and a new line.',
            'Könnten Sie mir bitte sagen, ob … noch frei ist?',
            'Close with Mit freundlichen Grüßen and your name on the next line.',
          ],
          solution: 'Sehr geehrte Frau Becker,\n\nich interessiere mich für Ihre Wohnung. Könnten Sie mir bitte sagen, ob sie noch frei ist? Ich würde sie gern am Samstag besichtigen.\n\nMit freundlichen Grüßen\nMia Weber',
          review: 'The right greeting with a comma, Sie in capitals, one polite question about the apartment, the Saturday viewing, and Mit freundlichen Grüßen.',
          after: 'That email would be understood at any office in Germany. Capital Sie, the right greeting and the right close.',
        },
      },
      {
        explain: {
          ask: 'Explain the frame of a formal German email, from the first line to the last.',
          look: ['Betreff', 'Sehr geehrte', 'Sie', 'Mit freundlichen Grüßen'],
          model: 'A subject line (Betreff), then Sehr geehrte Frau or Herr and a comma. The body is in Sie, in capitals, starting lower case. It closes with Mit freundlichen Grüßen and a name.',
        },
      },
      { pause: 'Fragen? Any questions about ads, abbreviations or emails? Hold V to talk, or type it.' },
      { say: 'In a week of real German reading, this lesson shows up three times a day. Look at the greeting. It tells you everything.' },
    ],
    recap: [
      'Chat messages drop the subject and shorten words: bin gleich da, hab’s vergessen. LG and VG close a message to a friend.',
      'In an ad, learn the abbreviations: Zi., Whg., OG, EBK, Kaltmiete, Nebenkosten, Kaution. Kalt plus Nebenkosten is the Warmmiete.',
      'A formal email has Betreff, Sehr geehrte Frau / Sehr geehrter Herr, a body in capital Sie, and Mit freundlichen Grüßen.',
      'The comma after the greeting is followed by lower case. Sie, Ihr and Ihnen are always capitalized.',
    ],
    words: [
      { term: 'die Nachricht', means: 'message', say: 'dee NAHKH-rihht' },
      { term: 'die Anzeige', means: 'ad, notice', say: 'dee AHN-tsy-guh' },
      { term: 'die Wohnung', means: 'apartment', say: 'dee VOH-noong' },
      { term: 'die Kaltmiete', means: 'base rent', say: 'dee KAHLT-mee-tuh' },
      { term: 'die Nebenkosten', means: 'utilities and extras', say: 'dee NAY-ben-kos-ten' },
      { term: 'die Kaution', means: 'deposit', say: 'dee kow-TSYOHN' },
      { term: 'die Besichtigung', means: 'viewing (of a place)', say: 'dee buh-ZIHHT-ih-goong' },
      { term: 'der Betreff', means: 'subject line', say: 'dair buh-TREF' },
      { term: 'sehr geehrte Damen und Herren', means: 'dear Sir or Madam', say: 'zair guh-AIR-tuh DAH-men oont HAIR-ren' },
      { term: 'mit freundlichen Grüßen', means: 'kind regards', say: 'mit FROYNT-lih-hhen GREW-sen' },
      { term: 'im Voraus', means: 'in advance', say: 'im for-OWS' },
      { term: 'der Anhang', means: 'attachment', say: 'dair AHN-hahng' },
    ],
    homework: {
      deed: 'Decode one real German apartment ad and draft a formal inquiry',
      how: 'Open a German apartment site and pick one ad. Write what each abbreviation means and work out the Warmmiete. Then write a short formal email asking one question about the apartment, with the right greeting and close. Read it aloud once.',
      link: 'https://www.immobilienscout24.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'germ301-4',
    title: 'A Grimm fairy tale in the original',
    minutes: 14,
    goals: [
      'Read the opening of a Grimm tale in the Präteritum',
      'Recognize the diminutives -chen and -lein and old spellings like daß and ward',
      'Follow a tale by its verbs when some words are unknown',
    ],
    steps: [
      {
        say: 'Guten Tag! Today you read Grimm, in German. The tales are short, the verbs are mostly in the Präteritum, and you already know that tense.',
        board: {
          title: 'GERM 301 · Lesson 4: Grimm',
          lines: [
            'Opening and closing formulas',
            'Diminutives: -chen, -lein',
            'Old spellings: daß, ward',
            'Reading by the verbs',
          ],
        },
      },
      { say: 'Jacob and Wilhelm Grimm were language scholars first. They collected the tales and began a great dictionary. Their German is close to yours.' },
      {
        say: 'You know the Präteritum from GERM 201. In a tale it is everywhere, and a few forms come back again and again. Look for them first.',
        board: {
          title: 'The tale’s verbs',
          lines: [
            'war, hatte, lebte, wohnte',
            'ging, kam, sah, nahm, fand',
            'sagte, hieß (from heißen)',
            'Es war einmal … (Once upon a time …)',
          ],
        },
      },
      { phrase: { text: 'Es war einmal ein König.', say: 'ess vahr INE-mahl ine KUH-nihhg', means: 'Once upon a time there was a king.' } },
      {
        say: 'Habit one: diminutives. The endings -chen and -lein make a thing small and dear. They add an umlaut where they can, and they are always neuter.',
        board: {
          title: 'Diminutives: -chen and -lein',
          lines: [
            'das Haus → das Häuschen (little house)',
            'die Kappe → das Käppchen (little cap)',
            'der Bruder → das Brüderchen',
            'das Buch → das Büchlein (-lein: older, more southern)',
            'das Rotkäppchen = the little red cap',
          ],
        },
      },
      { say: 'Rotkäppchen is the girl named for her red cap. Because of -chen she is neuter: das Rotkäppchen. Her name is a tiny story of its own.' },
      {
        say: 'The story opens like this. Dirne is an old word for a young girl. Today it means something quite different, so never use it.',
        board: {
          title: 'The opening of Rotkäppchen',
          lines: [
            'Es war einmal eine kleine süße Dirne,',
            'die hatte jedermann lieb, der sie nur ansah,',
            'am allerliebsten aber ihre Großmutter.',
            'jedermann = everyone',
          ],
        },
      },
      { phrase: { text: 'das Häuschen, das Käppchen', say: 'dahs HOYSS-hhen, dahs KEP-hhen', means: 'the little house, the little cap' } },
      { say: 'Read the second line. Die hatte jedermann lieb: a girl whom everyone loved. The verb of the small clause, ansah, is last, joined from sah an.' },
      { phrase: { text: 'Es war einmal eine kleine süße Dirne, die hatte jedermann lieb.', say: 'ess vahr INE-mahl INE-uh KLY-nuh ZEW-suh DIR-nuh, dee HAH-tuh YAY-der-mahn LEEP', means: 'Once there was a sweet little girl whom everyone loved.' } },
      {
        check: {
          ask: 'The text says: eine Dirne, die hatte jedermann lieb. Who is loved?',
          replies: ['The girl is loved by everyone', 'The girl loves everyone', 'Everyone loves the grandmother'],
          right: 0,
          why: 'Die refers back to Dirne, and jedermann, everyone, is the one who has her lieb, who is fond of her. The girl is loved.',
        },
      },
      {
        say: 'Habit two: old words and spellings. Before the 1990s reform, dass was written daß, and old editions keep it. Ward is an old form of wurde.',
        board: {
          title: 'Old clothes, and dessen',
          lines: [
            'daß = dass (that; so that)',
            'ward = wurde (became, was)',
            'jedermann = jeder (everyone; a bookish word)',
            'dessen = whose: ein König, dessen Töchter …',
          ],
        },
      },
      { say: 'Dessen means whose and points back to the king. In another tale: …lebte ein König, dessen Töchter waren alle schön.' },
      { say: 'A storyteller speaks, and the verb waren comes early. Today you would write it last: dessen Töchter alle schön waren.' },
      {
        check: {
          ask: 'Es war einmal ein Müller, dessen Tochter schön war. Who was beautiful?',
          replies: ['The miller', 'The miller’s daughter', 'The mill'],
          right: 1,
          why: 'Dessen means whose, and it points back to Müller. So it is his daughter, seine Tochter, who was beautiful.',
        },
      },
      {
        say: 'Tales love rhythm and repetition, and so does the wolf. Rotkäppchen asks about his ears, his eyes and his hands. Each answer is the same pattern.',
        board: {
          title: 'The wolf’s answers',
          lines: [
            'Ei, Großmutter, was hast du für große Ohren?',
            'Daß ich dich besser hören kann.',
            'Ei, Großmutter, was hast du für große Augen?',
            'Daß ich dich besser sehen kann.',
          ],
        },
      },
      { say: 'In the pattern, was hast du für große Ohren means what big ears you have. And daß ich dich besser hören kann is so that I can hear you better.' },
      { speak: { text: 'Was hast du für große Ohren?', say: 'vahs hahst doo fewr GROH-suh OH-ren', means: 'What big ears you have!' } },
      { speak: { text: 'Und wenn sie nicht gestorben sind, dann leben sie noch heute.', say: 'oont ven zee nihht guh-SHTOR-ben zint, dahn LAY-ben zee nokh HOY-tuh', means: 'And if they have not died, they are living still.' } },
      { speak: { text: 'Dass ich dich besser sehen kann.', say: 'dahs ihh dihh BES-ser ZAY-en kahn', means: 'So that I can see you better.' } },
      { say: 'Some tales hold a song. In Rumpelstilzchen the little man sings that nobody knows his name. This is how the rhyme is usually quoted.' },
      { phrase: { text: 'Ach, wie gut, dass niemand weiß, dass ich Rumpelstilzchen heiß!', say: 'ahkh, vee GOOT, dahs NEE-mahnt VISE, dahs ihh ROOM-pel-shtilts-hhen HISE', means: 'Oh, how good that nobody knows that my name is Rumpelstiltskin!' } },
      { say: 'Tales often end with a formula too. Und wenn sie nicht gestorben sind, dann leben sie noch heute. And if they have not died, they live to this day.' },
      {
        lab: {
          title: 'Uwe reads aloud',
          at: 2,
          intro: 'Come to the stammtisch table. Uwe reads tales aloud on quiet nights. Follow the opening with him, one piece at a time.',
          steps: [
            { do: 'Listen to the first line', see: 'Es war einmal: once upon a time. It signals a tale. What follows is a being or a place, and the verbs will be in the Präteritum.' },
            {
              do: 'Find the verb: sie nur ansah',
              ask: 'Why is the verb ansah at the very end of the clause?',
              replies: ['It is a poem word', 'It is a small clause, so the verb goes last', 'It is a question'],
              right: 1,
              why: 'The clause is introduced by der, who, so the verb goes last. And the separable verb ansehen joins up: sie sah … an becomes sie ansah.',
            },
            { do: 'Underline every Präteritum verb', see: 'War, hatte, ansah. Three in the first lines, and war and hatte you know cold. Every unknown word can wait.' },
            {
              do: 'Find the diminutive',
              ask: 'The tale goes on: ein Käppchen von rotem Samt. Which word is a diminutive?',
              replies: ['Großmutter', 'Käppchen', 'jedermann'],
              right: 1,
              why: 'Käppchen is Kappe plus -chen, and it gets an umlaut. Großmutter and jedermann are ordinary words.',
            },
          ],
          record: 'Write in English the opening of Rotkäppchen as you understood it. Then compare it with the board.',
          after: 'You read the opening of a real Grimm tale without a dictionary. The rest is the same pattern again and again.',
        },
      },
      { translate: { ask: 'Write in German: Once upon a time there was a king.', accept: ['Es war einmal ein König.', 'es war einmal ein koenig'], hint: 'Es war einmal …' } },
      { translate: { ask: 'Write the Präteritum of gehen: he went.', accept: ['Er ging.', 'ging', 'sie ging', 'es ging'], hint: 'A strong verb: it changes its vowel.' } },
      {
        listen: {
          text: 'Es war einmal ein armer Müller.',
          ask: 'What did you hear?',
          replies: ['Once there was a poor miller', 'The miller is poor today', 'A poor man had a mill'],
          right: 0,
          why: 'Es war einmal opens the tale, and ein armer Müller is a poor miller. The tense is the Präteritum, a story from long ago.',
        },
      },
      {
        note: {
          prompt: 'Write two sentences of a tale of your own in German. Start with Es war einmal and use war or hatte.',
          example: 'Es war einmal ein Bäcker. Er hatte einen kleinen Hund.',
        },
      },
      { pause: 'Fragen? Any questions about the tale, the old spellings or the verbs? Hold V to talk, or type it.' },
      { say: 'You can read a tale in German now. Read one slowly, aloud, once a week, and your Präteritum will come back every time.' },
    ],
    recap: [
      'A tale opens with Es war einmal and uses the Präteritum: war, hatte, lebte, ging, kam, sah, sagte.',
      'The endings -chen and -lein make small, dear things: das Häuschen, das Käppchen. They are neuter, and add an umlaut where they can.',
      'Old forms are the same words in older clothes: daß is dass, ward is wurde, and jedermann is a bookish everyone. Dessen means whose.',
      'Read by the verbs: find the verb of the main clause, then the verbs at the end of the small clauses. Unknown words can wait.',
    ],
    words: [
      { term: 'das Märchen', means: 'fairy tale', say: 'dahs MAIR-hhen' },
      { term: 'es war einmal', means: 'once upon a time', say: 'ess vahr INE-mahl' },
      { term: 'der König', means: 'king', say: 'dair KUH-nihhg' },
      { term: 'das Rotkäppchen', means: 'little red cap, Red Riding Hood', say: 'dahs ROHT-kep-hhen' },
      { term: 'die Großmutter', means: 'grandmother', say: 'dee GROHSS-moo-ter' },
      { term: 'der Wolf', means: 'wolf', say: 'dair VOLF' },
      { term: 'das Häuschen', means: 'little house', say: 'dahs HOYSS-hhen' },
      { term: 'lieb haben', means: 'to be fond of', say: 'LEEP HAH-ben' },
      { term: 'jedermann', means: 'everyone', say: 'YAY-der-mahn' },
      { term: 'dessen', means: 'whose', say: 'DES-en' },
      { term: 'ward', means: 'became (old form of wurde)', say: 'VART' },
      { term: 'daß', means: 'that (old spelling of dass)', say: 'DAHSS' },
    ],
    homework: {
      deed: 'Read one Grimm tale in German, slowly, and retell it in English',
      how: 'Pick a short tale such as Rotkäppchen or Der Froschkönig on Projekt Gutenberg or Wikisource. Read it aloud once, underlining every Präteritum verb. Do not stop for every word. Then retell it in five English sentences.',
      link: 'https://www.projekt-gutenberg.org',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'germ301-5',
    title: 'Long words from contracts and forms: a cutting method',
    minutes: 13,
    goals: [
      'Cut a compound of four or five pieces with a method you can trust',
      'Spot the three classic mistakes: stopping early, cutting wrong, guessing the gender',
      'Check a cut by saying the pieces back as natural English',
    ],
    steps: [
      {
        say: 'Guten Tag! In Lesson 1 you cut speed limits and soup. Today the words come from contracts, insurance and labels, with four or five pieces.',
        board: {
          title: 'GERM 301 · Lesson 5: Long words, harder',
          lines: [
            'A method for five-piece compounds',
            'Words from contracts, forms and labels',
            'Three classic mistakes',
            'Checking a cut before you trust it',
          ],
        },
      },
      { say: 'The trick is not speed. It is order. If you follow the same steps every time, a long word never surprises you, even one you have never met.' },
      {
        say: 'Here is the method. Find the end first. Mark the glue letters. Split the word into two halves. Translate from the right. Then put it back together.',
        board: {
          title: 'The cutting method',
          lines: [
            '1  Find the END word: it is the thing',
            '2  Mark the glue letters (s, n, en, er)',
            '3  Split into two big halves first',
            '4  Translate from right to left',
            '5  Say it back as natural English',
          ],
        },
      },
      {
        say: 'Try it on Krankenversicherungskarte. The end is Karte, a card. Before it comes the glue s. What is left is Krankenversicherung. Split that too.',
        board: {
          title: 'Krankenversicherungskarte',
          lines: [
            'Kranken | versicherung | s | karte',
            'Krankenversicherung + Karte',
            'Kranken (sick people) + Versicherung (insurance)',
            '= health insurance card',
            'die Karte → die Krankenversicherungskarte',
          ],
        },
      },
      { phrase: { text: 'die Krankenversicherungskarte', say: 'dee KRAHN-ken-fair-ZIHH-uh-roongs-KAR-tuh', means: 'the health insurance card' } },
      { say: 'Say the pieces out loud once, with a tiny pause at each bar. Kranken, versicherung, karte. Your ear learns the cut faster than your eye.' },
      {
        say: 'Another from the paperwork: Haftpflichtversicherung. Haftpflicht is a duty to answer for damage, so this is liability insurance. Two halves again.',
      },
      { phrase: { text: 'die Haftpflichtversicherung', say: 'dee HAHFT-pflihht-fair-ZIHH-uh-roong', means: 'liability insurance' } },
      { phrase: { text: 'die Kündigungsfrist', say: 'dee KEWN-dih-goongs-frist', means: 'the notice period' } },
      { phrase: { text: 'der Mietvertrag', say: 'dair MEET-fair-trahk', means: 'the rental contract' } },
      { say: 'Frist is a word worth owning. It turns up in contracts, on forms and in letters from offices. A Frist is a deadline, and it is usually a real one.' },
      {
        check: {
          ask: 'A contract says: Die Kündigungsfrist beträgt drei Monate. Kündigung means giving notice. What does the sentence state?',
          replies: ['A fee for leaving early', 'The time you must give notice before leaving', 'The month the contract began'],
          right: 1,
          why: 'Frist is a time limit, a deadline. Kündigungsfrist is the notice period. Beträgt drei Monate says it lasts three months.',
        },
      },
      {
        say: 'Now the mistakes. Everyone makes them, so learn their faces. The first is stopping at the first word you know and guessing the rest.',
        board: {
          title: 'Three classic mistakes',
          lines: [
            '1  Stopping early: Mindesthaltbarkeitsdatum is a DATE',
            '2  Cutting in the wrong place: Stau|becken, not Staub|ecken',
            '3  Taking the gender from the FIRST word',
            'Fix: always start at the end, then test the English',
          ],
        },
      },
      { say: 'Mindesthaltbarkeitsdatum is on every package. Mindest, minimum; haltbar, keepable; keit makes a noun; s is glue; Datum ends it. A best-before date.' },
      { speak: { text: 'das Mindesthaltbarkeitsdatum', say: 'dahs MIN-dest-HAHLT-bahr-kites-DAH-toom', means: 'the best-before date' } },
      { say: 'Mistake one is the costly one. If you stop at Gebrauch, use, you never learn that the whole word is a set of instructions. Always reach the end.' },
      {
        check: {
          ask: 'On a map of a river valley you read Staubecken. Which cut gives a sensible meaning?',
          replies: ['Staub + Ecken, dust corners', 'Stau + Becken, a reservoir', 'St + aubecken, a street'],
          right: 1,
          why: 'Stau is a dammed-up flow and Becken is a basin: a reservoir. Staub-ecken is a legal cut but makes no sense on a river map. Context decides.',
        },
      },
      {
        say: 'Gender needs its own habit. The ending of the last word decides. These endings are always feminine, and these always neuter.',
        board: {
          title: 'The last word sets the gender',
          lines: [
            '-ung, -keit, -heit, -schaft, -tion: always die',
            '-chen, -lein: always das',
            'die Gebrauchsanweisung (instructions for use)',
            'die Haltbarkeit · die Wohnung · das Mädchen',
          ],
        },
      },
      {
        check: {
          ask: 'You know Anweisung ends in -ung. Which article goes with Gebrauchsanweisung?',
          replies: ['der', 'das', 'die'],
          right: 2,
          why: 'Words ending in -ung are always feminine, and the last word sets the gender. So it is die Gebrauchsanweisung.',
        },
      },
      { say: 'One more tip before the lab. Write the pieces with bars: Kranken|versicherungs|karte. The bars slow your eyes just enough to see where to cut.' },
      {
        lab: {
          title: 'The paperwork word cards',
          at: 0,
          intro: 'Come to the demonstration table. These cards come from real forms, a phone shop and a tram stop. Use the five steps on each one.',
          steps: [
            {
              do: 'Cut “Handyvertrag”',
              ask: 'Handy is a mobile phone, and Vertrag is a contract. What is it?',
              replies: ['A phone contract', 'A phone that signs contracts', 'A contract for a house'],
              right: 0,
              why: 'The end word is the thing: a Vertrag, a contract. Handy says what kind. Note that Handy is a German word for a mobile phone, not an English one.',
            },
            { do: 'Cut “Straßenbahnhaltestelle”', see: 'Straße + n + Bahn + Haltestelle. The street railway is the tram, and the stop is its Haltestelle. A tram stop, and it is feminine, because of -stelle.' },
            {
              do: 'Cut “Kinderermäßigung”',
              ask: 'Kinder is children, and Ermäßigung is a reduction. What is it?',
              replies: ['A discount for children', 'A children’s mood', 'A rule against children'],
              right: 0,
              why: 'Ermäßigung is a reduction, a discount, and Kinder says for whom. You see it on tickets and museum doors.',
            },
            { do: 'Say it back in English', see: 'If a cut gives you nonsense, such as “child moderation”, polish it: a discount for children. If it still makes no sense, you cut in the wrong place. Start again.' },
          ],
          record: 'Write one long word from a form and show its five steps.',
          after: 'Good. The method is the point: end first, halves next, then say it as real English.',
        },
      },
      { translate: { ask: 'Write in German: health insurance card', accept: ['Krankenversicherungskarte', 'die Krankenversicherungskarte', 'Krankenkassenkarte', 'die Krankenkassenkarte'], hint: 'Kranken is the first piece. Karte is the end.' } },
      { translate: { ask: 'Write in German: liability insurance', accept: ['Haftpflichtversicherung', 'die Haftpflichtversicherung'], hint: 'It ends in Versicherung.' } },
      { speak: { text: 'die Kündigungsfrist', say: 'dee KEWN-dih-goongs-frist', means: 'the notice period' } },
      { speak: { text: 'die Gebrauchsanweisung', say: 'dee guh-BROWKHS-ahn-vy-zoong', means: 'the instructions for use' } },
      {
        listen: {
          text: 'Die Kündigungsfrist beträgt zwei Wochen.',
          ask: 'How long is the notice period?',
          replies: ['Two months', 'Two days', 'Two weeks'],
          right: 2,
          why: 'Wochen are weeks. Frist is the period, and beträgt tells you its length. Two Wochen, two weeks.',
        },
      },
      {
        explain: {
          ask: 'Explain your method for a long German word you have never seen, and name one mistake it protects you from.',
          look: ['end', 'last', 'glue', 'halves', 'gender'],
          model: 'Find the last word first, mark the glue letters, split into two halves, translate from the right, and say it back in natural English. It protects you from stopping early or taking the gender from the first word.',
        },
      },
      { pause: 'Fragen? Any questions about the method, the glue letters or the gender endings? Hold V to talk, or type it.' },
      { say: 'This week, keep a list of long words with their cuts. In a month you will cut most of them in your head, and the rest in seconds.' },
    ],
    recap: [
      'Use the same five steps every time: end word, glue letters, two big halves, translate from the right, say it as natural English.',
      'The classic mistakes are stopping at the first word you know, cutting in the wrong place (Stau-becken), and taking the gender from the first word.',
      'The last word sets the gender: -ung, -keit, -heit, -schaft and -tion are die; -chen and -lein are das.',
      'If the English makes no sense, the cut is wrong. Recut before you move on.',
    ],
    words: [
      { term: 'die Kündigungsfrist', means: 'notice period', say: 'dee KEWN-dih-goongs-frist' },
      { term: 'der Vertrag', means: 'contract', say: 'dair fair-TRAHK' },
      { term: 'die Versicherung', means: 'insurance', say: 'dee fair-ZIHH-uh-roong' },
      { term: 'die Haftpflichtversicherung', means: 'liability insurance', say: 'dee HAHFT-pflihht-fair-ZIHH-uh-roong' },
      { term: 'das Mindesthaltbarkeitsdatum', means: 'best-before date', say: 'dahs MIN-dest-HAHLT-bahr-kites-DAH-toom' },
      { term: 'die Gebrauchsanweisung', means: 'instructions for use', say: 'dee guh-BROWKHS-ahn-vy-zoong' },
      { term: 'die Ermäßigung', means: 'discount, reduction', say: 'dee air-MAY-sih-goong' },
      { term: 'die Haltestelle', means: 'stop (bus, tram)', say: 'dee HAHL-tuh-shtel-uh' },
      { term: 'die Frist', means: 'deadline, time limit', say: 'dee FRIST' },
    ],
    homework: {
      deed: 'Cut ten long German words from a real contract, policy or form',
      how: '1. Find a German document online: a sample rental contract, an insurance leaflet or a form (search for "Mietvertrag Muster" or "Versicherung Merkblatt"). 2. Copy ten long words. 3. For each, write the five steps in a table: end word, glue letters, halves, meaning, article. 4. Put the meanings back together and check that each reads as natural English. Save the table.',
      link: 'https://www.dwds.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'germ301-6',
    title: 'The news in practice: the passive past and long sentences',
    minutes: 14,
    goals: [
      'Read the passive in the present, the past and the Perfekt (ist … worden)',
      'Take a long sentence apart by finding its verbs from the right',
      'Pull the five questions out of a news paragraph and say them back',
    ],
    steps: [
      {
        say: 'Guten Tag! In Lesson 2 you met the passive. Today you read it in real reports, where it comes in all tenses and the sentences run long.',
        board: {
          title: 'GERM 301 · Lesson 6: The news, harder',
          lines: [
            'The passive in three tenses',
            'worden or geworden?',
            'Long sentences: verbs from the right',
            'Wer, was, wo, wann, warum, and a summary',
          ],
        },
      },
      {
        say: 'You know wird gebaut and wurde gebaut. News reports love a third form for something already finished: ist gebaut worden.',
        board: {
          title: 'The passive in three tenses',
          lines: [
            'Present: Die Brücke wird gebaut.',
            'Past: Die Brücke wurde gebaut.',
            'Perfekt: Die Brücke ist gebaut worden.',
            'Two bridges: Die Brücken sind gebaut worden.',
          ],
        },
      },
      { say: 'Notice worden: the passive helper in the Perfekt, with no ge-. It ends a main clause. After dass, ist follows it: dass die Brücke gebaut worden ist.' },
      {
        say: 'Careful! worden is not geworden. Geworden is the Perfekt of werden used as becoming: Es ist kalt geworden. It got cold. Worden means a passive.',
        board: {
          title: 'worden or geworden?',
          lines: [
            'Das Haus ist gebaut worden. (passive: was built)',
            'Es ist kalt geworden. (became: got cold)',
            'worden comes after a participle',
            'geworden stands alone, or after an adjective',
          ],
        },
      },
      { phrase: { text: 'Die Brücke ist gebaut worden.', say: 'dee BREW-kuh ist guh-BOWT VOR-den', means: 'The bridge has been built.' } },
      { phrase: { text: 'Es ist kalt geworden.', say: 'ess ist KAHLT guh-VOR-den', means: 'It has gotten cold.' } },
      { say: 'One article can hold all three tenses. Wird is the news right now, wurde is the story, and ist … worden is the result you can see today.' },
      {
        check: {
          ask: 'The report says: Mehr als 40 Keller sind überflutet worden. What happened?',
          replies: ['More than 40 cellars became flooded by themselves', 'More than 40 cellars were flooded', 'More than 40 cellars will be flooded'],
          right: 1,
          why: 'Sind … worden is the Perfekt passive. Überflutet is the participle, and worden marks it as passive: they were flooded. It is already over.',
        },
      },
      {
        say: 'Now the long sentence. Do not read left to right. Find the verbs from the right. The last verb belongs to the smallest clause at the end.',
        board: {
          title: 'Long sentence: verbs from the right',
          lines: [
            'Die Feuerwehr, die seit sechs Uhr im Einsatz ist,',
            'sagt, dass die Lage ruhiger werden soll.',
            'Main clause: Die Feuerwehr sagt … (verb 2nd)',
            'Inside it: die … ist (a side note)',
            'At the end: dass … werden soll (verb last)',
          ],
        },
      },
      { say: 'Real reports are full of figures too: mehr als 40 means more than forty, and seit sechs Uhr means since six. Numbers are free facts, so collect them.' },
      { say: 'Count the commas. Each comma usually closes a small clause. Read the small clause, find its verb at the end, and then step back to the main line.' },
      { say: 'A useful habit is to underline each verb with a pencil. Then a long sentence looks like a short list of actions, and the nouns fill in around it.' },
      { phrase: { text: 'Die Lage soll ruhiger werden.', say: 'dee LAH-guh zol ROO-hih-ger VAIR-den', means: 'The situation is supposed to calm down.' } },
      { phrase: { text: 'Der Fluss ist über die Ufer getreten.', say: 'dair FLOOS ist EW-ber dee OO-fer guh-TRAY-ten', means: 'The river has overflowed its banks.' } },
      {
        check: {
          ask: 'In the sentence Er sagt, dass die Brücke gesperrt werden muss, which verb ends the clause?',
          replies: ['gesperrt', 'sagt', 'muss', 'Brücke'],
          right: 2,
          why: 'After dass the conjugated verb goes last: muss. Before it stands werden, and before that the participle gesperrt. The main verb sagt is up front.',
        },
      },
      {
        say: 'Here is a made-up report from a made-up town. Read it once for the five questions. Do not stop for single words.',
        board: {
          title: 'Hochwasser in Lindenfeld',
          lines: [
            'Nach dem starken Regen ist der Fluss in Lindenfeld',
            'über die Ufer getreten. Mehr als 40 Keller sind',
            'überflutet worden. Die Feuerwehr, die seit sechs Uhr im',
            'Einsatz ist, sagt, dass die Lage am Abend ruhiger werden',
            'soll. Die Schule bleibt zu, bis das Wasser abgelaufen ist.',
          ],
        },
      },
      {
        lab: {
          title: 'The Lindenfeld report',
          at: 1,
          intro: 'Come to the newspaper rack. Frau Seidel has the Lindenfeld report. Ask the five questions, find the passive and take the long sentence apart.',
          steps: [
            {
              do: 'Ask: was ist passiert?',
              ask: 'What happened in Lindenfeld?',
              replies: ['The river flooded over its banks', 'A school burned down', 'The fire brigade went on strike'],
              right: 0,
              why: 'Der Fluss ist über die Ufer getreten: the river stepped over its banks. Many cellars were flooded as a result.',
            },
            { do: 'Find the passive', see: 'Sind überflutet worden: Perfekt passive. We are not told who flooded them, and it is obvious: the water. That is typical of the passive.' },
            {
              do: 'Find the verbs of the Feuerwehr sentence',
              ask: 'Which verb is in second place in: Die Feuerwehr … sagt, dass …?',
              replies: ['ist', 'sagt', 'werden'],
              right: 1,
              why: 'Sagt is the main verb, in second place after the subject group. The ist and the soll werden belong to smaller clauses.',
            },
            {
              do: 'Ask: wie lange bleibt die Schule zu?',
              ask: 'How long does the school stay closed?',
              replies: ['Until the water has run off', 'Until the fire brigade leaves', 'For three days'],
              right: 0,
              why: 'Bis das Wasser abgelaufen ist: until the water has drained away. Bis introduces the clause, and the verb ist stands last.',
            },
          ],
          record: 'Write the five questions with their answers for the Lindenfeld report.',
          after: 'That is how a good reader works: questions first, then the verbs, then the details.',
        },
      },
      { say: 'Notice what we did not do. We never translated every word. We asked questions, found verbs, and the meaning followed on its own.' },
      { speak: { text: 'Mehr als vierzig Keller sind überflutet worden.', say: 'mair ahls FEER-tsihh KEL-ler zint EW-ber-FLOO-tet VOR-den', means: 'More than forty cellars have been flooded.' } },
      { speak: { text: 'Die Feuerwehr ist seit sechs Uhr im Einsatz.', say: 'dee FOY-er-vair ist zyte zeks OOR im INE-zahts', means: 'The fire brigade has been on duty since six o’clock.' } },
      { speak: { text: 'Die Schule bleibt zu.', say: 'dee SHOO-luh blypt TSOO', means: 'The school stays closed.' } },
      { translate: { ask: 'Write in German: The street has been closed. (passive Perfekt)', accept: ['Die Straße ist gesperrt worden.', 'Die Strasse ist gesperrt worden.'], hint: 'Use ist, the participle, then worden.' } },
      { translate: { ask: 'Write in German: The river became cold. (not passive)', accept: ['Der Fluss ist kalt geworden.', 'Der Fluß ist kalt geworden.'], hint: 'Use ist and geworden.' } },
      {
        listen: {
          text: 'Die Brücke ist gestern eröffnet worden.',
          ask: 'What was said?',
          replies: ['The bridge was opened yesterday.', 'The bridge will be opened tomorrow.', 'The bridge became wider.'],
          right: 0,
          why: 'Ist … eröffnet worden is the passive in the Perfekt, and gestern says when. Worden, not geworden, so it is a passive.',
        },
      },
      {
        note: {
          prompt: 'Write one passive sentence from today in three tenses: wird, wurde and ist … worden.',
          example: 'Die Straße wird gesperrt. Die Straße wurde gesperrt. Die Straße ist gesperrt worden.',
        },
      },
      { pause: 'Fragen? Any questions about worden, the long sentence or the five questions? Hold V to talk, or type it.' },
      { say: 'In your own reading, aim for the gist first. If you can answer wer, was, wo, wann and warum in German, you have read the report.' },
    ],
    recap: [
      'The passive has three forms to know: wird gebaut, wurde gebaut and ist gebaut worden. Worden has no ge- and comes last in a main clause.',
      'worden marks a passive; geworden means became. Es ist kalt geworden is not a passive.',
      'For a long sentence, count commas, find each small clause’s verb at its end, then return to the main verb in second place.',
      'Ask wer, was, wo, wann and warum of the first paragraph to get the main points before the details.',
    ],
    words: [
      { term: 'das Hochwasser', means: 'flood, high water', say: 'dahs HOHKH-vah-ser' },
      { term: 'überflutet', means: 'flooded', say: 'EW-ber-FLOO-tet' },
      { term: 'die Feuerwehr', means: 'fire brigade', say: 'dee FOY-er-vair' },
      { term: 'der Einsatz', means: 'operation, being on duty', say: 'dair INE-zahts' },
      { term: 'die Lage', means: 'situation', say: 'dee LAH-guh' },
      { term: 'das Ufer', means: 'river bank', say: 'dahs OO-fer' },
      { term: 'ablaufen', means: 'to run off, drain', say: 'AHP-low-fen' },
      { term: 'eröffnen', means: 'to open (officially)', say: 'air-UHF-nen' },
      { term: 'gesperrt', means: 'closed off, blocked', say: 'guh-SHPERT' },
    ],
    homework: {
      deed: 'Read one real German news report and answer the five questions',
      how: '1. Open a German news site and pick a short report (search the local news or the front page of tagesschau.de). 2. Find one passive and say which tense it is. 3. Write the five answers (wer, was, wo, wann, warum) in German, short. 4. Find one dass or weil clause and underline its last verb. Save the page with your notes.',
      link: 'https://www.tagesschau.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'germ301-7',
    title: 'Notices, labels and instructions you really meet',
    minutes: 12,
    goals: [
      'Read instructions in the infinitive and the polite imperative',
      'Read a food label, an ingredient list and a train notice',
      'Catch the small words that flip a meaning: nicht, kein, ohne, nur',
    ],
    steps: [
      {
        say: 'Guten Tag! Today you read the German of a shop, a package and a train platform. The sentences are short. The small words are everything.',
        board: {
          title: 'GERM 301 · Lesson 7: Notices and labels',
          lines: [
            'Instructions: infinitive and polite imperative',
            'Food labels and ingredient lists',
            'Train and public notices',
            'The small words: nicht, kein, ohne, nur',
          ],
        },
      },
      {
        say: 'Instructions come in two styles. A printed one uses the infinitive: Vor Gebrauch schütteln. A spoken or personal one uses Sie: Bitte schütteln Sie.',
        board: {
          title: 'Two ways to give an instruction',
          lines: [
            'Infinitive: Vor Gebrauch schütteln.',
            'Infinitive: Kühl lagern.',
            'Sie-form: Bitte nehmen Sie ein Ticket.',
            'Sie-form: Bitte schließen Sie die Tür.',
          ],
        },
      },
      { say: 'The verb is at the end in the infinitive style and at the front in the Sie style. Either way, the verb tells you what to do. Find it first.' },
      { say: 'Most notices fit one pattern: a noun, a small word, a verb. Spot the pattern, and a sign you have never seen becomes easy to read.' },
      { say: 'Watch the little word vor: it means before. Vor Gebrauch is before use, and nach dem Öffnen is after opening. Time words tell you when to act.' },
      { phrase: { text: 'Kühl lagern', say: 'KEWL LAH-gern', means: 'Store in a cool place' } },
      { phrase: { text: 'Vor Gebrauch schütteln', say: 'for guh-BROWKH SHEW-teln', means: 'Shake before use' } },
      {
        check: {
          ask: 'A bottle says: Nach dem Öffnen kühl lagern. What should you do?',
          replies: ['Keep it cool after opening it', 'Open it only when cool', 'Throw it away after opening'],
          right: 0,
          why: 'Nach dem Öffnen means after opening, and kühl lagern is the instruction: store it cool. The verb at the end is the order.',
        },
      },
      {
        say: 'Now a food label. These words are on every package in Germany, and one of them can matter for your health, so you must be sure of it.',
        board: {
          title: 'Auf der Verpackung (on the package)',
          lines: [
            'Zutaten: Weizenmehl, Zucker, Butter, Eier',
            'Mindestens haltbar bis: 12.05.',
            'Kann Spuren von Nüssen enthalten.',
            'Enthält Milch und Gluten.',
            'Nährwerte pro 100 g · ohne Zusatzstoffe',
          ],
        },
      },
      { say: 'Zutaten are the ingredients, listed from most to least. Kann Spuren von … enthalten means may contain traces of. With an allergy, never guess.' },
      { phrase: { text: 'Kann Spuren von Nüssen enthalten.', say: 'kahn SHPOO-ren fon NEW-sen en-HAHL-ten', means: 'May contain traces of nuts.' } },
      { say: 'Gluten is in wheat, barley and rye, and Laktose is milk sugar. Both words appear after Enthält or Ohne, so you know which side of the word you are on.' },
      {
        check: {
          ask: 'A biscuit label says: Ohne Palmöl, enthält Milch. What do you know?',
          replies: ['It has palm oil but no milk', 'It has no palm oil but it has milk', 'It has neither palm oil nor milk'],
          right: 1,
          why: 'Ohne means without, so no palm oil. Enthält means contains, so there is milk. Ohne and enthält point in opposite directions.',
        },
      },
      {
        say: 'Train notices are the third place. They use short phrases, numbers and platform words. They tell you what to do next, so read the verb or the noun.',
        board: {
          title: 'Am Bahnhof',
          lines: [
            'Zug fällt aus (the train is cancelled)',
            'Verspätung ca. 20 Min. (delay, about 20 minutes)',
            'Gleiswechsel: heute Gleis 7 (platform change)',
            'Nur mit Fahrschein (only with a ticket)',
            'Ersatzverkehr mit Bussen (replacement buses)',
          ],
        },
      },
      { phrase: { text: 'Der Zug fällt aus.', say: 'dair TSOOK felt OWS', means: 'The train is cancelled.' } },
      { say: 'Ersatzverkehr is a compound you can cut. Ersatz is a replacement, Verkehr is traffic. Replacement traffic: usually buses that stand in for a train.' },
      { say: 'The small words decide everything. Nicht, kein, ohne and nur each flip or narrow a meaning. Circle them before you read the rest of a notice.' },
      { say: 'Kein Zutritt and Zutritt frei differ by one small word, and they point opposite ways: no entry, and free to enter. One small word, one whole meaning.' },
      {
        check: {
          ask: 'A door says: Zutritt nur für Personal. Who may go in?',
          replies: ['Anyone with a ticket', 'Only the staff', 'Nobody at all'],
          right: 1,
          why: 'Nur für means only for, and Personal is the staff. Zutritt, access, is limited to them. Nur narrows it down.',
        },
      },
      {
        lab: {
          title: 'The notice board',
          at: 0,
          intro: 'Come to the demonstration table. I pinned up notices from a shop, a package and a platform. Read each one and say what you must do.',
          steps: [
            { do: 'Read “Bitte Pfandflaschen hier zurückgeben”', see: 'Pfand is a refundable deposit, and zurückgeben is to give back. Please return deposit bottles here. In Germany you get the deposit back at the machine.' },
            {
              do: 'Read “Gleiswechsel: Der Zug fährt heute von Gleis 7.”',
              ask: 'What should you do?',
              replies: ['Go to platform 7', 'Wait at the old platform', 'Buy a new ticket'],
              right: 0,
              why: 'Gleiswechsel is a platform change. Der Zug fährt heute von Gleis 7: the train leaves today from platform 7.',
            },
            {
              do: 'Read “Nicht in Kinderhände gelangen lassen”',
              ask: 'What is the warning?',
              replies: ['Let children hold it', 'Do not let children get at it', 'Keep it warm'],
              right: 1,
              why: 'Nicht … lassen is the warning: do not let it get into children’s hands. Kinderhände is Kinder plus Hände, children’s hands.',
            },
            { do: 'Read “Außer Betrieb”', see: 'Außer Betrieb means out of order, and it is on lifts and machines. A machine marked this way will not work. Look for another one.' },
          ],
          record: 'Copy one notice from your own life, in German, and write what you must do.',
          after: 'Short, plain and bossy. Notices are easy once you find the verb and the small words.',
        },
      },
      { speak: { text: 'Außer Betrieb', say: 'OW-ser buh-TREEP', means: 'Out of order' } },
      { speak: { text: 'Nur mit Fahrschein', say: 'noor mit FAR-shine', means: 'Only with a ticket' } },
      { speak: { text: 'Zutritt verboten', say: 'TSOO-trit fair-BOH-ten', means: 'No entry' } },
      { translate: { ask: 'Write in German: Shake before use', accept: ['Vor Gebrauch schütteln', 'Vor Gebrauch schuetteln', 'Vor dem Gebrauch schütteln'], hint: 'Begin with Vor. The verb is the last word.' } },
      { translate: { ask: 'Write in German: The train is cancelled.', accept: ['Der Zug fällt aus.', 'Der Zug fällt aus', 'Der Zug ist ausgefallen.'], hint: 'Use a form of ausfallen.' } },
      {
        listen: {
          text: 'Achtung! Verspätung ca. zwanzig Minuten.',
          ask: 'What does the announcement say?',
          replies: ['The train is twenty minutes early', 'The train is about twenty minutes late', 'The train is cancelled'],
          right: 1,
          why: 'Verspätung is a delay, and ca. is circa, about. So the train is about twenty minutes late. Early would be früher.',
        },
      },
      {
        note: {
          prompt: 'Write one notice you saw today, in German or English, and the one small word that decides its meaning.',
          example: 'Nur mit Fahrschein: nur means only, so a ticket is required.',
        },
      },
      { pause: 'Fragen? Any questions about labels, notices or the small words? Hold V to talk, or type it.' },
    ],
    recap: [
      'Instructions come as an infinitive at the end (Kühl lagern) or as a Sie-form at the front (Bitte schließen Sie die Tür). Find the verb first.',
      'On a label, Zutaten are the ingredients, enthält means contains and Kann Spuren von … enthalten means may contain traces. For an allergy, never guess.',
      'Train notices are short: fällt aus, Verspätung ca., Gleiswechsel, Ersatzverkehr. Read the number and the platform.',
      'Circle nicht, kein, ohne and nur first. Each flips or narrows a meaning.',
    ],
    words: [
      { term: 'die Zutaten', means: 'ingredients', say: 'dee TSOO-tah-ten' },
      { term: 'enthalten', means: 'to contain', say: 'ent-HAHL-ten' },
      { term: 'die Spuren', means: 'traces', say: 'dee SHPOO-ren' },
      { term: 'ohne', means: 'without', say: 'OH-nuh' },
      { term: 'nur', means: 'only', say: 'NOOR' },
      { term: 'die Verspätung', means: 'delay', say: 'dee fair-SHPAY-toong' },
      { term: 'das Gleis', means: 'platform, track', say: 'dahs GLICE' },
      { term: 'ausfallen', means: 'to be cancelled', say: 'OWS-fahl-len' },
      { term: 'der Fahrschein', means: 'ticket (for travel)', say: 'dair FAR-shine' },
      { term: 'das Pfand', means: 'deposit (on a bottle)', say: 'dahs PFAHNT' },
      { term: 'außer Betrieb', means: 'out of order', say: 'OW-ser buh-TREEP' },
    ],
    homework: {
      deed: 'Photograph or copy five German labels or notices and decode each one',
      how: '1. Find five German texts from real life: a package label, a notice on a website, a train announcement on the Deutsche Bahn site or a shop sign in a photo. 2. For each, write the verb or key noun, circle the small words, and say in English what it tells you to do. 3. Read one label aloud. Keep the page or photos as your record.',
      link: 'https://www.bahn.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'germ301-8',
    title: 'Answering well: tone, du or Sie, and a short email',
    minutes: 13,
    goals: [
      'Choose du or Sie, and the right greeting and close, for a message',
      'Use polite forms: ich würde gern, könnten Sie, ob with the verb last',
      'Write and check a short formal email with a checklist',
    ],
    steps: [
      {
        say: 'Guten Tag! In Lesson 3 you read a formal email. Today you write one, with the right tone for the person on the other end.',
        board: {
          title: 'GERM 301 · Lesson 8: Answering well',
          lines: [
            'Tone: du or Sie, greeting and close',
            'Polite forms from GERM 202',
            'Asking with ob: verb last',
            'A checklist for your own email',
          ],
        },
      },
      {
        say: 'Tone is a ladder of three rungs. Friends: du, Hallo, LG. Someone you know a little: Sie, Guten Tag. Strangers or officials: Sie, Sehr geehrte.',
        board: {
          title: 'The tone ladder',
          lines: [
            'Friend: Hallo Tim, … Liebe Grüße, Anna',
            'Colleague: Guten Tag Frau Berger, … Viele Grüße',
            'Official: Sehr geehrte Frau Berger, …',
            'Official close: Mit freundlichen Grüßen',
            'Unsure? Go one rung more formal.',
          ],
        },
      },
      { say: 'If you are unsure, go one rung up. Nobody is offended by being addressed too politely. Many people are offended by too little.' },
      { say: 'A good subject line is short and concrete: Terminabsage, Frage zur Anzeige, Bewerbung als Servicekraft. Say the topic, not a greeting.' },
      { say: 'One more rule: after the comma of a greeting, the next word starts with a small letter, as in the middle of a sentence. The name changes nothing.' },
      { phrase: { text: 'Guten Tag Frau Berger,', say: 'GOO-ten TAHK frow BAIR-ger', means: 'Hello, Ms. Berger,' } },
      { phrase: { text: 'Sehr geehrte Frau Dr. Roth,', say: 'zair guh-AIR-tuh frow DOK-tor ROHT', means: 'Dear Dr. Roth,' } },
      {
        say: 'Now the polite verbs from GERM 202. Ich würde gern, könnten Sie, hätten Sie. They soften a request. They turn a demand into an invitation.',
        board: {
          title: 'Polite requests',
          lines: [
            'Ich würde gern einen Termin vereinbaren.',
            'Könnten Sie mir bitte antworten?',
            'Hätten Sie am Mittwoch Zeit?',
            'Leider kann ich nicht kommen.',
            'Vielen Dank im Voraus.',
          ],
        },
      },
      {
        check: {
          ask: 'You write to an office you do not know. Which request is the most suitable?',
          replies: ['Schick mir den Termin!', 'Könnten Sie mir bitte einen Termin nennen?', 'Gib mir einen Termin.'],
          right: 1,
          why: 'Könnten Sie with bitte is polite and uses Sie. The other two use du forms and are commands, which are wrong with an office.',
        },
      },
      {
        say: 'To ask about something inside a sentence, use ob, if or whether, and send the verb to the end. Können Sie mir sagen, ob der Termin frei ist?',
        board: {
          title: 'Asking with ob',
          lines: [
            'Ist der Termin frei? (direct)',
            'Können Sie mir sagen, ob der Termin frei ist?',
            'Ich weiß nicht, ob ich kommen kann.',
            'ob + … + verb last',
          ],
        },
      },
      { phrase: { text: 'Könnten Sie mir bitte sagen, ob der Termin frei ist?', say: 'KUHN-ten zee meer BIT-uh ZAH-gen, op dair tair-MEEN FRY ist', means: 'Could you please tell me whether the appointment is free?' } },
      {
        check: {
          ask: 'Complete: Ich weiß nicht, ob ich morgen … (kommen / kann).',
          replies: ['kann kommen', 'kommen kann', 'kann ich kommen'],
          right: 1,
          why: 'After ob the verbs go last: ob ich morgen kommen kann. The modal kann is the very last word, after the infinitive.',
        },
      },
      {
        say: 'Let us write one together. The case: you cannot come to a dentist appointment on Tuesday, and you want another. Make a checklist first.',
        board: {
          title: 'A checklist for any email',
          lines: [
            '1  Subject line (Betreff): the topic in a few words',
            '2  Greeting, with a comma and lower case after it',
            '3  Why you write, in one sentence',
            '4  One clear request or question',
            '5  Thanks, close, your full name',
          ],
        },
      },
      {
        say: 'Here is a model. Leider kann ich den Termin am Dienstag nicht wahrnehmen. Könnten wir einen neuen Termin vereinbaren? Short, polite, clear.',
      },
      { phrase: { text: 'Ich würde gern einen Termin vereinbaren.', say: 'ihh VEWR-duh GAIRN INE-en tair-MEEN fair-INE-bah-ren', means: 'I would like to arrange an appointment.' } },
      {
        code: {
          title: 'Cancel an appointment',
          kind: 'write',
          prompt: 'You cannot keep your dentist appointment on Tuesday. Write a short formal email in German to Frau Dr. Roth: say you cannot come, ask for a new appointment, thank her and close politely.',
          starter: 'Betreff: Terminabsage\n\nSehr geehrte Frau Dr. Roth,\n\n',
          tests: [
            { name: 'Formal greeting', uses: 'Sehr geehrte' },
            { name: 'Mentions the appointment (Termin)', uses: 'Termin' },
            { name: 'A polite request (Könnten / Würden / Hätten)', uses: '(Könnten|Könnte|Würden|Würde|Hätten|Hätte) ', flags: 'i' },
            { name: 'Formal close', uses: 'Mit freundlichen Gr(ü|ue)(ß|ss)en', flags: 'i' },
            { name: 'Uses Sie, never du', lacks: '\\b(du|dich|dir|dein\\w*)\\b', flags: 'i' },
            { name: 'Between 35 and 90 words', words: [35, 90] },
          ],
          hints: [
            'Say why you write: Leider kann ich den Termin am Dienstag nicht wahrnehmen.',
            'Ask politely: Könnten wir bitte einen neuen Termin vereinbaren?',
            'Finish with Vielen Dank, then Mit freundlichen Grüßen and your name.',
          ],
          solution: 'Betreff: Terminabsage\n\nSehr geehrte Frau Dr. Roth,\n\nleider kann ich den Termin am Dienstag um 10 Uhr nicht wahrnehmen, weil ich krank bin. Könnten wir bitte einen neuen Termin vereinbaren? Ich hätte nächste Woche am Mittwoch oder Donnerstag Zeit.\n\nVielen Dank für Ihr Verständnis.\n\nMit freundlichen Grüßen\nAnna Weber',
          review: 'Look for the Betreff, a Sehr geehrte greeting, lower case after the comma, polite forms with Sie, one clear request, and the formal close.',
          after: 'Short, polite and clear. A person in an office could answer that in one line.',
        },
      },
      { speak: { text: 'Leider kann ich nicht kommen.', say: 'LY-der kahn ihh nihht KOM-men', means: 'Unfortunately I cannot come.' } },
      { speak: { text: 'Vielen Dank im Voraus.', say: 'FEE-len DAHNK im for-OWS', means: 'Many thanks in advance.' } },
      { speak: { text: 'Mit freundlichen Grüßen', say: 'mit FROYNT-lih-hhen GREW-sen', means: 'Kind regards' } },
      { translate: { ask: 'Write in German: Could you please tell me whether the shop is open?', accept: ['Könnten Sie mir bitte sagen, ob das Geschäft geöffnet ist?', 'Könnten Sie mir bitte sagen, ob der Laden geöffnet ist?', 'Könnten Sie mir bitte sagen, ob das Geschäft offen ist?'], hint: 'ob sends the verb to the end.' } },
      { translate: { ask: 'Write in German: Unfortunately I cannot come on Tuesday.', accept: ['Leider kann ich am Dienstag nicht kommen.', 'Ich kann leider am Dienstag nicht kommen.', 'Leider kann ich Dienstag nicht kommen.'], hint: 'Start with Leider.' } },
      {
        listen: {
          text: 'Wir haben leider keinen Termin mehr frei.',
          ask: 'What does the receptionist say?',
          replies: ['There is one appointment left', 'There is no appointment free', 'The office is closed today'],
          right: 1,
          why: 'Keinen Termin mehr frei is no appointment still free. Leider means unfortunately. It is a no, said politely.',
        },
      },
      {
        explain: {
          ask: 'Explain how you choose between du and Sie, and name two things every formal email needs.',
          look: ['Sie', 'strangers', 'Betreff', 'greeting', 'close'],
          model: 'Use Sie with strangers, officials and people you do not know well, and go one rung more formal when unsure. A formal email needs a subject line, a greeting like Sehr geehrte, a clear request and a close like Mit freundlichen Grüßen.',
        },
      },
      { pause: 'Fragen? Any questions about tone, polite forms or the checklist? Hold V to talk, or type it.' },
      { say: 'Sign with your full name under the close. A first name alone looks too casual for an office, and no name looks odd.' },
      { say: 'Keep each email to one request. Two questions in one message often get one answer. Short messages get replied to, and long ones wait.' },
      { say: 'Before you send any German email, read it once aloud. Your ear catches a missing comma or a verb in the wrong place faster than your eye.' },
    ],
    recap: [
      'Tone is a ladder: du and Hallo for friends, Sie and Guten Tag for colleagues, Sehr geehrte for officials. Unsure? Go one rung up.',
      'Polite forms soften a request: Ich würde gern, Könnten Sie, Hätten Sie, Leider kann ich nicht.',
      'In an ob clause the verb goes last: Ich weiß nicht, ob ich kommen kann.',
      'Check an email: Betreff, greeting, why you write, one request, thanks, close and name.',
    ],
    words: [
      { term: 'der Termin', means: 'appointment', say: 'dair tair-MEEN' },
      { term: 'vereinbaren', means: 'to arrange, agree on', say: 'fair-INE-bah-ren' },
      { term: 'wahrnehmen', means: 'to keep, attend (an appointment)', say: 'VAHR-nay-men' },
      { term: 'leider', means: 'unfortunately', say: 'LY-der' },
      { term: 'ob', means: 'whether, if', say: 'OP' },
      { term: 'könnten Sie', means: 'could you', say: 'KUHN-ten zee' },
      { term: 'das Verständnis', means: 'understanding', say: 'dahs fair-SHTENT-nis' },
      { term: 'die Absage', means: 'cancellation, refusal', say: 'dee AHP-zah-guh' },
      { term: 'vielen Dank im Voraus', means: 'thanks in advance', say: 'FEE-len DAHNK im for-OWS' },
    ],
    homework: {
      deed: 'Write a formal German email for a real situation and check it with the list',
      how: '1. Choose a real situation: asking a hotel about a room, a school about a course or a shop about an opening time. 2. Write a German email of 40 to 80 words with a Betreff, Sehr geehrte, one clear request with a polite form, thanks and Mit freundlichen Grüßen. 3. Tick the five checklist points. 4. Read it aloud once. Keep it as a draft (you do not have to send it).',
      link: 'https://www.dwds.de',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'germ301-9',
    title: 'On the job: the rental contract and a note to the landlord',
    minutes: 14,
    goals: [
      'Read the key lines of a German rental contract: rent, extras, deposit and notice',
      'Work out the Warmmiete and the largest legal deposit from the figures',
      'Write a polite email to the Hausverwaltung that asks one clear question',
    ],
    steps: [
      {
        say: 'Guten Tag! Today is a real case. You have found a flat in Germany, and the landlord has sent four pages. Let us read the lines that matter.',
        board: {
          title: 'GERM 301 · Lesson 9: The rental contract',
          lines: [
            'The key lines of a Mietvertrag',
            'Money: Kaltmiete, Betriebskosten, Kaution',
            'Notice: Kündigung and Frist',
            'An email to the Hausverwaltung',
          ],
        },
      },
      {
        say: 'This is a made-up excerpt, built like a real one. Each line begins with a paragraph sign, §. Read the nouns first: they are the headings.',
        board: {
          title: 'Mietvertrag (Auszug)',
          lines: [
            '§ 1 Mietsache: 2-Zimmer-Wohnung, 54 m², 2. OG',
            '§ 2 Mietzeit: unbefristet, ab dem 1. Mai',
            '§ 3 Miete: Kaltmiete 650 €',
            '   Betriebskostenvorauszahlung 140 €',
            '§ 4 Kaution: drei Monatskaltmieten',
          ],
        },
      },
      { say: 'Mietsache is the rented thing, the flat. Mietzeit is the rental period, and unbefristet means with no end date. That is the normal kind in Germany.' },
      { say: 'The Vermieter lets the flat and the Mieter rents it. Learn them as a pair: the Vermieter lets the flat out, and the Mieter is the one who rents it.' },
      { phrase: { text: 'der Vermieter und der Mieter', say: 'dair fair-MEE-ter oont dair MEE-ter', means: 'the landlord and the tenant' } },
      {
        check: {
          ask: 'The contract says: Der Mieter zahlt die Kaltmiete monatlich. Who pays, and how often?',
          replies: ['The tenant, every month', 'The landlord, every year', 'The tenant, once at the start'],
          right: 0,
          why: 'Der Mieter is the tenant, and monatlich means every month. Zahlt is the verb. The landlord is the Vermieter, who receives the rent.',
        },
      },
      {
        say: 'Now the money. Cold rent is the rent for the flat alone. Betriebskosten, or Nebenkosten, are the running costs. Together they make the Warmmiete.',
        board: {
          title: 'The money words',
          lines: [
            'Kaltmiete + Betriebskosten = Warmmiete',
            'Betriebskosten = Nebenkosten (water, heating, waste …)',
            'Kaution = deposit, at most 3 Kaltmieten',
            'Nebenkostenabrechnung = yearly statement',
          ],
        },
      },
      { say: 'Reading a contract is a skill of its own. Do not rush the numbers: a wrong figure on a contract is paid for every month, so read each one twice.' },
      { say: 'In Germany the law caps the deposit at three months of cold rent. A landlord who asks for more is asking for something not allowed.' },
      {
        solve: {
          title: 'The monthly total',
          prompt: 'The contract says Kaltmiete 650 € and Betriebskostenvorauszahlung 140 €. What is the Warmmiete you pay each month?',
          answer: 790,
          unit: 'euros',
          accept: ['790 €', '790 Euro', '€790'],
          hints: ['Warmmiete is Kaltmiete plus the running costs.', 'Add 650 and 140.'],
          solution: 'Warmmiete = Kaltmiete + Betriebskosten = 650 + 140 = 790 euros a month.',
          after: 'Right. That is the number your bank sends every month.',
        },
      },
      {
        solve: {
          title: 'The largest legal deposit',
          prompt: 'The Kaltmiete is 650 €. The law allows a deposit of at most three Monatskaltmieten. What is the highest deposit the landlord may ask?',
          answer: 1950,
          unit: 'euros',
          accept: ['1.950', '1950 €', '1950 Euro'],
          hints: ['Three times the cold rent, not the warm rent.', 'Multiply 650 by 3.'],
          solution: 'The cap is 3 × Kaltmiete = 3 × 650 = 1,950 euros. The contract’s drei Monatskaltmieten matches it exactly.',
          after: 'Good. The contract is within the cap.',
        },
      },
      { phrase: { text: 'Die Kaution beträgt 1.950 Euro.', say: 'dee kow-TSYOHN buh-TRAYKT INE-tow-zent-NOYN-hoon-dert-FEWNF-tsihh OY-roh', means: 'The deposit is 1,950 euros.' } },
      {
        say: 'Next, leaving. A tenant ends a contract with a Kündigung. It must be written and signed by hand. An e-mail alone does not meet the legal form.',
        board: {
          title: 'Ending a rental: Kündigung',
          lines: [
            'Kündigung = giving notice',
            'schriftlich = in writing, signed',
            'Kündigungsfrist: usually 3 months for a tenant',
            'Übergabeprotokoll = record of the handover',
          ],
        },
      },
      { say: 'The notice period is a Frist, like those you met with the Kündigungsfrist. In Germany a tenant usually gives three months, and the contract says so.' },
      { say: 'At the handover, the Übergabeprotokoll lists every mark and defect. Take photos and sign it with the landlord. It protects you when you move out.' },
      {
        check: {
          ask: 'Which word in a contract tells you the rental has no end date?',
          replies: ['befristet', 'unbefristet', 'schriftlich', 'monatlich'],
          right: 1,
          why: 'Befristet means limited in time, and the un- turns it around: unbefristet is without a time limit. Schriftlich is about the form of a notice.',
        },
      },
      { say: 'One honest warning. I teach reading, not law. For advice on a real contract, ask a Mieterverein, a tenants’ association, or a lawyer.' },
      {
        lab: {
          title: 'The utilities statement',
          at: 0,
          intro: 'Come to the demonstration table. Here is a Nebenkostenabrechnung, the yearly utilities statement. Find what you owe and what you can ask.',
          steps: [
            { do: 'Read the heading “Nebenkostenabrechnung 2025”', see: 'Abrechnung is a settlement, an account, and Neben-kosten are the extra costs. This yearly sheet compares what you paid in advance with what the building really used.' },
            {
              do: 'Read “Vorauszahlungen: 1.680 €, Kosten: 1.800 €”',
              ask: 'You paid 1,680 in advance, and the costs were 1,800. What follows?',
              replies: ['You must pay 120 more', 'You get 120 back', 'Nothing changes'],
              right: 0,
              why: 'The costs were higher than your advance by 120. That gap is a Nachzahlung, an extra payment. If you had paid more, you would get a Guthaben, a credit.',
            },
            { do: 'Read “Nachzahlung: 120 €”', see: 'Nach- means afterwards and Zahlung is a payment, so a back payment. You may ask the landlord to show the receipts, the Belege, behind the numbers.' },
          ],
          record: 'In your own words: what is the difference between Vorauszahlung and Nachzahlung?',
          after: 'Now you can read the statement. Always check the figures against your contract.',
        },
      },
      {
        say: 'Last, tell someone. Here is a short email to the Hausverwaltung, the building manager. It has one subject and one clear question.',
        board: {
          title: 'Email an die Hausverwaltung',
          lines: [
            'Betreff: Frage zum Mietvertrag',
            'Sehr geehrte Damen und Herren,',
            'könnten Sie mir bitte sagen, ob die Kaution in',
            'Raten gezahlt werden kann? Vielen Dank im Voraus.',
            'Mit freundlichen Grüßen, Anna Weber',
          ],
        },
      },
      { speak: { text: 'Die Kaltmiete beträgt 650 Euro.', say: 'dee KAHLT-mee-tuh buh-TRAYKT zeks-hoon-dert-FEWNF-tsihh OY-roh', means: 'The base rent is 650 euros.' } },
      { speak: { text: 'Die Kündigung muss schriftlich erfolgen.', say: 'dee KEWN-dih-goong moos SHRIFT-lihh air-FOL-gen', means: 'Notice must be given in writing.' } },
      { speak: { text: 'Die Wohnung ist unbefristet.', say: 'dee VOH-noong ist OON-buh-FRIS-tet', means: 'The flat has no end date.' } },
      { phrase: { text: 'Ich habe eine Frage zum Mietvertrag.', say: 'ihh HAH-buh INE-uh FRAH-guh tsoom MEET-fair-trahk', means: 'I have a question about the rental contract.' } },
      { phrase: { text: 'Ist die Wohnung unbefristet?', say: 'ist dee VOH-noong OON-buh-FRIS-tet', means: 'Is the flat without an end date?' } },
      { translate: { ask: 'Write in German: The deposit is 1,950 euros.', accept: ['Die Kaution beträgt 1.950 Euro.', 'Die Kaution beträgt 1950 Euro.', 'Die Kaution ist 1.950 Euro.', 'Die Kaution ist 1950 Euro.'], hint: 'Use beträgt, and start with Die Kaution.' } },
      { translate: { ask: 'Write in German: Could you please tell me whether the deposit can be paid in installments?', accept: ['Könnten Sie mir bitte sagen, ob die Kaution in Raten gezahlt werden kann?', 'Könnten Sie mir bitte sagen, ob man die Kaution in Raten zahlen kann?'], hint: 'ob sends the verbs to the end.' } },
      {
        listen: {
          text: 'Die Kaltmiete beträgt sechshundert Euro, dazu kommen hundert Euro Nebenkosten.',
          ask: 'What is the monthly total?',
          replies: ['600 euros', '700 euros', '100 euros'],
          right: 1,
          why: 'Sechshundert plus hundert is siebenhundert: 600 plus 100 makes 700 euros warm. Dazu kommen means in addition come.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between Kaltmiete and Warmmiete, and say what the Kaution is and what limits it.',
          look: ['Nebenkosten', 'Betriebskosten', 'deposit', 'three', 'cold'],
          model: 'Kaltmiete is the rent for the flat alone. Warmmiete adds the running costs, the Betriebskosten. The Kaution is a deposit, and the law caps it at three months of Kaltmiete.',
        },
      },
      { pause: 'Fragen? Any questions about the contract, the money words or the email? Hold V to talk, or type it.' },
    ],
    recap: [
      'A Mietvertrag lists the Mietsache, the Mietzeit (unbefristet is the normal kind), the rent and the Kaution. The Mieter rents and the Vermieter lets.',
      'Kaltmiete plus Betriebskosten (Nebenkosten) is the Warmmiete. The Kaution may not exceed three months of Kaltmiete.',
      'A Kündigung is usually written and signed, with a Frist; the Übergabeprotokoll records the flat’s state at the handover.',
      'Write to the Hausverwaltung with a Betreff, one question using ob, thanks and a formal close. For legal advice, ask a Mieterverein or a lawyer.',
    ],
    words: [
      { term: 'der Mietvertrag', means: 'rental contract', say: 'dair MEET-fair-trahk' },
      { term: 'der Vermieter', means: 'landlord', say: 'dair fair-MEE-ter' },
      { term: 'der Mieter', means: 'tenant', say: 'dair MEE-ter' },
      { term: 'die Kaltmiete', means: 'base rent', say: 'dee KAHLT-mee-tuh' },
      { term: 'die Betriebskosten', means: 'running costs', say: 'dee buh-TREEPS-kos-ten' },
      { term: 'die Warmmiete', means: 'rent including running costs', say: 'dee VARM-mee-tuh' },
      { term: 'die Kaution', means: 'deposit', say: 'dee kow-TSYOHN' },
      { term: 'unbefristet', means: 'with no end date', say: 'OON-buh-FRIS-tet' },
      { term: 'die Hausverwaltung', means: 'building management', say: 'dee HOWS-fair-VAHL-toong' },
      { term: 'das Übergabeprotokoll', means: 'handover record', say: 'dahs EW-ber-gah-buh-proh-toh-KOL' },
    ],
    homework: {
      deed: 'Read a sample German rental contract and build a one-page glossary',
      how: '1. Search for "Mietvertrag Muster" or "Mustermietvertrag Mieterbund" and open a free sample. 2. Pick ten lines. For each, write the key noun, its meaning and what it asks of the tenant. 3. Compute the Warmmiete and the largest deposit for a Kaltmiete of 720 € with Betriebskosten of 150 € (answers: 870 € and 2,160 €). 4. Draft the email asking one question, as in the lesson. Do not send it. Keep the page.',
      link: 'https://www.mieterbund.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'germ301-10',
    title: 'On the job: a job ad, a Lebenslauf and the cover letter',
    minutes: 14,
    goals: [
      'Read a German job ad: tasks, requirements, what is offered, how to apply',
      'Understand the parts of a tabular Lebenslauf and a Bewerbung email',
      'Write the opening of a cover letter in formal German',
    ],
    steps: [
      {
        say: 'Guten Tag! Today the case is a job. You have found an ad in German. Let us read it like a hiring manager would, and answer it properly.',
        board: {
          title: 'GERM 301 · Lesson 10: The job ad',
          lines: [
            'Reading a Stellenanzeige',
            'The Lebenslauf: a table, not a story',
            'The Anschreiben (cover letter)',
            'The email that carries your Bewerbung',
          ],
        },
      },
      {
        say: 'An ad has four blocks. Who they are, what you will do, what they ask of you and what they offer. German ads put these under standard headings.',
        board: {
          title: 'Stellenanzeige (made up)',
          lines: [
            'Wir suchen ab sofort eine Servicekraft (m/w/d)',
            'in Teilzeit, 20 Std. pro Woche.',
            'Ihre Aufgaben: Gäste bedienen, Kasse, Tische decken',
            'Ihr Profil: freundlich, gutes Deutsch, teamfähig',
            'Wir bieten: faire Bezahlung, flexible Zeiten',
          ],
        },
      },
      { say: 'Ads often end with a contact line: Bewerbung bitte per E-Mail an and then an address. Follow it exactly, and use the ad’s title as your subject.' },
      { say: 'The m/w/d stands for männlich, weiblich, divers. It means the job is open to everyone. You will see it after almost every job title.' },
      { say: 'Ab sofort means from now on. Teilzeit is part time, and Vollzeit is full time. Befristet is for a limited time; unbefristet has no end.' },
      { say: 'Read the hours before anything else. A job of ten hours and a job of forty hours are different lives, and an ad always states which it is.' },
      { phrase: { text: 'Wir suchen ab sofort eine Servicekraft.', say: 'veer ZOO-khen ahp zoh-FORT INE-uh zair-VEES-krahft', means: 'We are looking for a service worker immediately.' } },
      {
        check: {
          ask: 'The ad says: Teilzeit, 20 Std. pro Woche. What does that mean?',
          replies: ['A full-time job of 40 hours', 'A part-time job of 20 hours a week', 'A 20-day temporary job'],
          right: 1,
          why: 'Teilzeit is part time, and Std. is Stunden, hours. Pro Woche is per week. So twenty hours a week.',
        },
      },
      {
        solve: {
          title: 'Reading the hours',
          prompt: 'An ad says: Arbeitszeit Montag bis Freitag, 9 bis 17 Uhr, mit 30 Minuten Pause. How many hours of work is that each day?',
          answer: 7.5,
          unit: 'hours',
          accept: ['7,5', '7 1/2', '7.5 hours', '7,5 Stunden'],
          hints: ['From 9 to 17 is eight hours in the building.', 'Take away the 30-minute break.'],
          solution: '9 to 17 is 8 hours. The 30 minute Pause is not working time, so 8 − 0.5 = 7.5 hours a day.',
          after: 'Right. A break is usually unpaid, so always check it.',
        },
      },
      {
        say: 'Now your side. The Lebenslauf is the CV. German ones are tabular: dates on the left, facts on the right, newest first. A photo is optional today.',
        board: {
          title: 'Der tabellarische Lebenslauf',
          lines: [
            'Persönliche Daten: Name, Anschrift, E-Mail',
            'Berufserfahrung: 06/2024 – heute, Café Sonne, Aushilfe',
            'Ausbildung: 2020 – 2023, Realschule',
            'Sprachkenntnisse: Englisch (Muttersprache), Deutsch (B1)',
            'Datum und Unterschrift',
          ],
        },
      },
      { say: 'Headings only, short phrases, no full sentences. Dates run like 06/2024 – heute. Sprachkenntnisse is where you name your languages and honest levels.' },
      { say: 'Be honest in everything. Name only the language levels you really have. Employers test them in a short talk, and an honest B1 beats an invented C1.' },
      { say: 'The cover letter is the Anschreiben. It does not repeat the CV. It says why this job, why you, and when you can start, in one page.' },
      { phrase: { text: 'Hiermit bewerbe ich mich als Servicekraft.', say: 'HEER-mit buh-VAIR-buh ihh mihh ahls zair-VEES-krahft', means: 'I hereby apply as a service worker.' } },
      {
        check: {
          ask: 'Which sentence is a normal opening for a German cover letter?',
          replies: ['Hi, ich suche einen Job.', 'Hiermit bewerbe ich mich auf Ihre Stellenanzeige.', 'Ich bin gut, nehmen Sie mich.'],
          right: 1,
          why: 'Hiermit bewerbe ich mich auf … is the standard opening, in a formal tone with Ihre. The others are too casual or too blunt.',
        },
      },
      {
        say: 'Your application usually travels by email. Put a clear subject, a short text and the CV and letter as attachments, in the Anhang, as PDF files.',
        board: {
          title: 'Die Bewerbung per E-Mail',
          lines: [
            'Betreff: Bewerbung als Servicekraft (m/w/d)',
            'Sehr geehrte Damen und Herren,',
            'anbei sende ich Ihnen meine Bewerbungsunterlagen.',
            'Anhang: Lebenslauf.pdf, Anschreiben.pdf',
            'Mit freundlichen Grüßen',
          ],
        },
      },
      { phrase: { text: 'Anbei finden Sie meinen Lebenslauf.', say: 'AHN-by FIN-den zee MY-nen LAY-bens-lowf', means: 'Attached you will find my CV.' } },
      { phrase: { text: 'Ich habe zwei Jahre Berufserfahrung.', say: 'ihh HAH-buh TSVY YAH-ruh buh-ROOFS-air-FAH-roong', means: 'I have two years of work experience.' } },
      { say: 'Anbei means attached. Bewerbungsunterlagen are the application documents: Bewerbung plus Unterlagen, papers. Cut it from the end, as always.' },
      {
        lab: {
          title: 'Three ads at the newspaper rack',
          at: 1,
          intro: 'Come to the newspaper rack. Frau Seidel has three small ads from the job page. Read each and say whom it wants.',
          steps: [
            {
              do: 'Read “Aushilfe (m/w/d), befristet bis 31.08., 10 Std./Woche”',
              ask: 'What is offered?',
              replies: ['A permanent full-time job', 'A temporary part-time helper job', 'A training place'],
              right: 1,
              why: 'Aushilfe is a temporary helper, befristet bis 31.08. means limited until 31 August, and 10 Std. a week is part time.',
            },
            { do: 'Read “Vorkenntnisse erwünscht, aber nicht Bedingung”', see: 'Vorkenntnisse are earlier skills. Erwünscht is wished for, nicht Bedingung is not required. You may apply without them. Say so honestly in your letter.' },
            {
              do: 'Read “Probezeit: sechs Monate”',
              ask: 'What is the Probezeit?',
              replies: ['A trial period at the start of the job', 'A free training year', 'The notice at the end'],
              right: 0,
              why: 'Probezeit is the trial period, up to six months in Germany. During it, notice is usually shorter for both sides.',
            },
          ],
          record: 'Write the three questions you would ask before applying to one of these ads.',
          after: 'Good. You read an ad as an employer sees it, and you know what to ask.',
        },
      },
      { speak: { text: 'Ich bewerbe mich um die Stelle.', say: 'ihh buh-VAIR-buh mihh oom dee SHTEL-uh', means: 'I am applying for the position.' } },
      { speak: { text: 'Anbei sende ich Ihnen meinen Lebenslauf.', say: 'AHN-by ZEN-duh ihh EE-nen MY-nen LAY-bens-lowf', means: 'Attached I send you my CV.' } },
      { speak: { text: 'Ich kann ab dem ersten Juni anfangen.', say: 'ihh kahn ahp dem AIR-sten YOO-nee AHN-fahng-en', means: 'I can start from the first of June.' } },
      { translate: { ask: 'Write in German: I am applying as a service worker.', accept: ['Ich bewerbe mich als Servicekraft.', 'Hiermit bewerbe ich mich als Servicekraft.'], hint: 'Use bewerben with mich.' } },
      { translate: { ask: 'Write in German: Attached you will find my CV.', accept: ['Anbei finden Sie meinen Lebenslauf.', 'Im Anhang finden Sie meinen Lebenslauf.', 'Anbei sende ich Ihnen meinen Lebenslauf.'], hint: 'Begin with Anbei.' } },
      {
        listen: {
          text: 'Wir bieten flexible Arbeitszeiten und eine faire Bezahlung.',
          ask: 'What does the employer offer?',
          replies: ['Flexible hours and fair pay', 'A free apartment', 'A company car'],
          right: 0,
          why: 'Wir bieten means we offer. Flexible Arbeitszeiten are flexible working hours, and Bezahlung is pay.',
        },
      },
      {
        code: {
          title: 'Open your cover letter',
          kind: 'write',
          prompt: 'Write the opening of a cover letter in German for the Servicekraft job. Greet the company, say you are applying, name where you saw the ad and say when you can start.',
          starter: 'Sehr geehrte Damen und Herren,\n\n',
          tests: [
            { name: 'Formal greeting', uses: 'Sehr geehrte' },
            { name: 'Says you apply (bewerbe ich mich)', uses: 'bewerbe ich mich', flags: 'i' },
            { name: 'Names the ad or the position', uses: '(Stellenanzeige|Anzeige|Stelle)', flags: 'i' },
            { name: 'Says when you can start', uses: '(anfangen|beginnen|starten|verfügbar|ab )', flags: 'i' },
            { name: 'Formal close', uses: 'Mit freundlichen Gr(ü|ue)(ß|ss)en', flags: 'i' },
            { name: 'Between 30 and 90 words', words: [30, 90] },
          ],
          hints: [
            'Start the first sentence with Hiermit bewerbe ich mich …',
            'Say where you found it: auf Ihre Stellenanzeige auf der Internetseite der Arbeitsagentur.',
            'Add: Ich kann ab dem 1. Juni anfangen. Then close with Mit freundlichen Grüßen and your name.',
          ],
          solution: 'Sehr geehrte Damen und Herren,\n\nhiermit bewerbe ich mich auf Ihre Stellenanzeige als Servicekraft (m/w/d), die ich auf der Internetseite der Arbeitsagentur gefunden habe. Ich arbeite gern mit Menschen und lerne seit zwei Jahren Deutsch. Ich kann ab dem 1. Juni anfangen.\n\nMit freundlichen Grüßen\nAnna Weber',
          review: 'Look for a formal greeting, the standard opening Hiermit bewerbe ich mich, the named ad, a start date and the formal close. The tone is Sie throughout.',
          after: 'That is a real opening. An employer would read on.',
        },
      },
      {
        note: {
          prompt: 'List two honest things you would put under Sprachkenntnisse and one under Berufserfahrung, in German.',
          example: 'Englisch: Muttersprache. Deutsch: B1. Aushilfe im Café, 2024.',
        },
      },
      { pause: 'Fragen? Any questions about the ad, the Lebenslauf or the cover letter? Hold V to talk, or type it.' },
    ],
    recap: [
      'A job ad has four blocks: who they are, Ihre Aufgaben, Ihr Profil and Wir bieten. m/w/d means the job is open to everyone.',
      'Teilzeit and Vollzeit, befristet and unbefristet, Probezeit and Std. pro Woche are the facts to read first; a break is usually not paid time.',
      'The Lebenslauf is a table, newest first, with short phrases and honest language levels. The Anschreiben says why this job and why you.',
      'The email: a clear Betreff, Sehr geehrte Damen und Herren, anbei, and the documents as an Anhang (PDF). Never claim a skill you do not have.',
    ],
    words: [
      { term: 'die Stellenanzeige', means: 'job ad', say: 'dee SHTEL-len-AHN-tsy-guh' },
      { term: 'die Bewerbung', means: 'application', say: 'dee buh-VAIR-boong' },
      { term: 'der Lebenslauf', means: 'CV, résumé', say: 'dair LAY-bens-lowf' },
      { term: 'das Anschreiben', means: 'cover letter', say: 'dahs AHN-shry-ben' },
      { term: 'die Aufgaben', means: 'tasks, duties', say: 'dee OWF-gah-ben' },
      { term: 'die Berufserfahrung', means: 'work experience', say: 'dee buh-ROOFS-air-FAH-roong' },
      { term: 'die Teilzeit', means: 'part time', say: 'dee TILE-tsite' },
      { term: 'die Vollzeit', means: 'full time', say: 'dee FOL-tsite' },
      { term: 'die Probezeit', means: 'trial period', say: 'dee PROH-buh-tsite' },
      { term: 'anbei', means: 'attached, enclosed', say: 'AHN-by' },
      { term: 'der Anhang', means: 'attachment', say: 'dair AHN-hahng' },
    ],
    homework: {
      deed: 'Draft a German cover-letter opening and a table Lebenslauf for a real ad',
      how: '1. Find a real German job ad you could picture yourself in (the Arbeitsagentur job board has many). 2. Write down the tasks, the profile and the hours in English. 3. Draft the opening of a cover letter of 40 to 80 words in German and a short tabular Lebenslauf with honest entries only. 4. Check them against the lesson. Do not send anything you could not stand behind. Keep the draft.',
      link: 'https://www.arbeitsagentur.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'germ301-11',
    title: 'On the job: the office letter, the form and the deadline',
    minutes: 13,
    goals: [
      'Read an official invitation: appointment, place, and what to bring',
      'Fill in the standard fields of a German form',
      'Find a deadline in an official letter and count to it',
    ],
    steps: [
      {
        say: 'Guten Tag! Today the case is the Amt, the office. Sooner or later a letter from one arrives in German. We read it calmly, and find the deadline.',
        board: {
          title: 'GERM 301 · Lesson 11: Offices and forms',
          lines: [
            'The letter from the Bürgeramt',
            'A form: the standard fields',
            'Fristen: deadlines you must find',
            'Asking for an appointment',
          ],
        },
      },
      {
        say: 'You have moved house, and in Germany you must register the new address. Here is a made-up invitation. Find the date, the room and the list.',
        board: {
          title: 'Einladung zum Termin',
          lines: [
            'Termin: Mittwoch, 14. Oktober, 9:30 Uhr, Zimmer 214',
            'Bitte bringen Sie mit:',
            '- Personalausweis oder Reisepass',
            '- Wohnungsgeberbestätigung (vom Vermieter)',
            '- die ausgefüllte Anmeldung',
          ],
        },
      },
      { say: 'Bitte bringen Sie mit is a polite instruction: please bring along. The list under it is what you need. Missing one item can cost you the appointment.' },
      { say: 'Personalausweis is the ID card, and Reisepass the passport. Wohnungsgeber is the one who gives the flat, the landlord. Bestätigung is a confirmation.' },
      { say: 'Cut the long one from the end. Wohnungsgeberbestätigung is the landlord’s confirmation: Wohnung, Geber, Bestätigung. Three pieces, one paper.' },
      { phrase: { text: 'Bitte bringen Sie Ihren Ausweis mit.', say: 'BIT-uh BRING-en zee EE-ren OWS-vice mit', means: 'Please bring your ID with you.' } },
      {
        check: {
          ask: 'The letter says: Bitte bringen Sie Ihren Reisepass mit. What must you do?',
          replies: ['Send your passport by post', 'Bring your passport to the appointment', 'Leave your passport at home'],
          right: 1,
          why: 'Mitbringen is to bring along. Bitte bringen Sie … mit is a polite instruction to bring the passport with you to the office.',
        },
      },
      {
        say: 'Now the form. A German form has the same fields everywhere. Learn these words once, and every form becomes easy.',
        board: {
          title: 'Die Felder (the fields)',
          lines: [
            'Familienname = last name · Vorname = first name',
            'Geburtsdatum = date of birth: 14.03.1998',
            'Geburtsort = place of birth · Staatsangehörigkeit',
            'Anschrift = address: Straße, Hausnummer, PLZ, Ort',
            'Datum und Unterschrift = date and signature',
          ],
        },
      },
      { phrase: { text: 'Mein Geburtsdatum ist der 14.03.1998.', say: 'mine guh-BOORTS-dah-toom ist dair FEER-tsayn-tuh DRIT-tuh NOYN-tsayn-HOON-dert-AHKHT-oont-NOYN-tsihh', means: 'My date of birth is 14 March 1998.' } },
      { phrase: { text: 'Wo muss ich unterschreiben?', say: 'voh moos ihh oon-ter-SHRY-ben', means: 'Where must I sign?' } },
      { say: 'Dates run day, month, year, with dots: 14.03.1998 is the fourteenth of March. And PLZ is Postleitzahl, the postcode, which goes before the town.' },
      {
        check: {
          ask: 'A form asks: Familienname. Your name is Anna Weber. What goes in the box?',
          replies: ['Anna', 'Weber', 'Anna Weber, Berlin'],
          right: 1,
          why: 'Familienname is the family name, the last name: Weber. The first name, Anna, is the Vorname, and it goes in another box.',
        },
      },
      {
        say: 'Letters from offices also set a Frist. You must find it and count. A missed Frist is a real problem, so read the numbers twice.',
        board: {
          title: 'Fristen',
          lines: [
            'Anmeldung: within two weeks after moving in',
            'Widerspruch: usually within one month of the letter',
            'Always read the Frist in the letter itself',
            'Innerhalb von = within · bis zum = up to',
          ],
        },
      },
      { say: 'You usually register within two weeks of moving in. A Bescheid, a formal decision, says how long you have to object: often a month.' },
      {
        solve: {
          title: 'Counting the deadline',
          prompt: 'You moved in on 3 March. You must register within two weeks of moving in. On what day of March is the last day?',
          answer: 17,
          unit: 'March',
          accept: ['17.', '17 March', '17. März', '17.03', '17.03.'],
          hints: ['Two weeks is fourteen days.', 'Add 14 to the third.'],
          solution: 'Two weeks are 14 days. 3 March plus 14 days is 17 March. Register by then, and sooner if the office has no free appointment.',
          after: 'Right. In practice, book early, because appointments can be weeks away.',
        },
      },
      { say: 'A calm habit helps. Read a new letter once for the date and the list, put the deadline in your calendar, and only then worry about the rest.' },
      { say: 'Your honest limit again: I teach reading. For a legal question about a Bescheid, ask the office, a counselling service or a lawyer. Do not just wait.' },
      {
        lab: {
          title: 'The registration form',
          at: 0,
          intro: 'Come to the demonstration table. Here is a sample Anmeldung form with made-up data. Fill the right word in the right box.',
          steps: [
            { do: 'Look at “Anschrift”', see: 'The order is Straße, Hausnummer, Postleitzahl, Ort: Lindenweg 4, 04109 Leipzig. In German the house number follows the street and the postcode comes before the town.' },
            {
              do: 'Look at “Geburtsort”',
              ask: 'You were born in Chicago. What goes in Geburtsort?',
              replies: ['Chicago', 'Your first name', 'Your street'],
              right: 0,
              why: 'Geburtsort is Geburt plus Ort: the place of birth. For this person it is Chicago.',
            },
            {
              do: 'Look at “Datum, Unterschrift”',
              ask: 'What do you do at the bottom of the form?',
              replies: ['Write today’s date and sign', 'Write your birthday and your job', 'Leave it blank'],
              right: 0,
              why: 'Datum is the date and Unterschrift is the signature. An unsigned form is usually not accepted.',
            },
          ],
          record: 'Fill every field of the sample form with made-up data, and note the one you were unsure of.',
          after: 'Good. Fields are the same on nearly every form. The words are what you learned today.',
        },
      },
      {
        say: 'Last, a short email to ask for an appointment. Keep it very short: who you are, what you want, which date, and thanks.',
        board: {
          title: 'Terminanfrage per E-Mail',
          lines: [
            'Betreff: Terminanfrage Anmeldung',
            'Sehr geehrte Damen und Herren,',
            'ich bin am 3. März umgezogen und möchte mich',
            'anmelden. Gibt es einen Termin in dieser Woche?',
            'Mit freundlichen Grüßen, Anna Weber',
          ],
        },
      },
      { speak: { text: 'Ich möchte mich anmelden.', say: 'ihh MUHKH-tuh mihh AHN-mel-den', means: 'I would like to register.' } },
      { speak: { text: 'Gibt es einen Termin in dieser Woche?', say: 'gipt ess INE-en tair-MEEN in DEE-zer VOKH-uh', means: 'Is there an appointment this week?' } },
      { speak: { text: 'Das ist meine Anschrift.', say: 'dahs ist MY-nuh AHN-shrift', means: 'That is my address.' } },
      { phrase: { text: 'Bis wann muss ich mich anmelden?', say: 'bis VAHN moos ihh mihh AHN-mel-den', means: 'By when must I register?' } },
      { translate: { ask: 'Write in German: I moved on the third of March.', accept: ['Ich bin am 3. März umgezogen.', 'Ich bin am dritten März umgezogen.', 'Ich bin am 3. Maerz umgezogen.'], hint: 'Use ist and the participle of umziehen.' } },
      { translate: { ask: 'Write in German: Please bring your ID with you.', accept: ['Bitte bringen Sie Ihren Ausweis mit.', 'Bitte bringen Sie Ihren Personalausweis mit.'], hint: 'Use bringen … mit, and Sie.' } },
      {
        listen: {
          text: 'Ihr Termin ist am vierzehnten Oktober um halb zehn.',
          ask: 'When is the appointment?',
          replies: ['14 October at 9:30', '14 October at 10:30', '4 October at 9:00'],
          right: 0,
          why: 'Vierzehnten is fourteenth, and halb zehn is half to ten: 9:30. Halb always points to the next hour.',
        },
      },
      {
        explain: {
          ask: 'Explain how you handle an official German letter: what do you look for first, and what do you do about a deadline?',
          look: ['Frist', 'date', 'bring', 'read', 'count'],
          model: 'First find the date, the place and what to bring. Then find any Frist, count to the last day, and note it. If something is unclear, ask the office or a counselling service.',
        },
      },
      { pause: 'Fragen? Any questions about letters, forms or deadlines? Hold V to talk, or type it.' },
    ],
    recap: [
      'An office invitation gives a Termin, a room and a list under Bitte bringen Sie mit: Personalausweis or Reisepass, Wohnungsgeberbestätigung.',
      'Forms use the same fields: Familienname, Vorname, Geburtsdatum (day.month.year), Geburtsort, Anschrift, Datum und Unterschrift.',
      'Find the Frist first and count to the last day; in Germany you generally register within two weeks of moving in.',
      'A short email asks for one thing: Betreff, who you are, what you want, a date and thanks. For legal questions about a Bescheid, ask a professional.',
    ],
    words: [
      { term: 'das Amt', means: 'office, authority', say: 'dahs AHMT' },
      { term: 'die Anmeldung', means: 'registration', say: 'dee AHN-mel-doong' },
      { term: 'der Personalausweis', means: 'ID card', say: 'dair pair-zoh-NAHL-ows-vice' },
      { term: 'der Reisepass', means: 'passport', say: 'dair RY-zuh-pahs' },
      { term: 'das Formular', means: 'form', say: 'dahs for-moo-LAR' },
      { term: 'die Anschrift', means: 'address', say: 'dee AHN-shrift' },
      { term: 'die Unterschrift', means: 'signature', say: 'dee OON-ter-shrift' },
      { term: 'die Frist', means: 'deadline', say: 'dee FRIST' },
      { term: 'der Bescheid', means: 'formal decision (letter)', say: 'dair buh-SHITE' },
      { term: 'der Widerspruch', means: 'objection, appeal', say: 'dair VEE-der-shprookh' },
      { term: 'innerhalb von', means: 'within', say: 'IN-ner-hahlp fon' },
    ],
    homework: {
      deed: 'Fill a German sample form with made-up data and write the appointment email',
      how: '1. Find a sample or blank German registration form online (search "Anmeldung Wohnsitz Formular Muster"). 2. Fill every field with made-up data, never your real ID numbers. 3. Write the field words and their meanings beside it. 4. Write the short appointment email as in the lesson. 5. Work out the Frist for an imagined move-in date. Keep the page.',
      link: 'https://verwaltung.bund.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'germ301-12',
    title: 'On the job: summarizing a news report for a colleague',
    minutes: 14,
    goals: [
      'Recognize reported speech (Konjunktiv I) in a German news report',
      'Name the source of a claim: laut, nach Angaben, teilte mit',
      'Write a three-sentence German summary in the present tense or the Perfekt',
    ],
    steps: [
      {
        say: 'Guten Tag! The last case of this unit: a colleague asks what a German report says. You will read it, then tell it back in three sentences.',
        board: {
          title: 'GERM 301 · Lesson 12: A summary for a colleague',
          lines: [
            'Who says what: laut, nach Angaben',
            'Reported speech: sei, habe, werde',
            'Three sentences, present or Perfekt',
            'Naming your source',
          ],
        },
      },
      { say: 'News in German tells you who said what, with a special mood. The verb changes a little to mean: this is what they said, not what I say.' },
      {
        say: 'First, the signal words. Laut is according to. Nach Angaben is according to statements by. And a verb like teilte mit says: informed.',
        board: {
          title: 'Naming the source',
          lines: [
            'Laut Polizei … (according to the police)',
            'Nach Angaben der Feuerwehr … (per the fire brigade)',
            'Die Polizei teilte mit, … (the police announced)',
            'Der Bürgermeister sagte, … (the mayor said)',
          ],
        },
      },
      { say: 'The newspaper does this on purpose. It reports a claim and keeps its distance, and your summary should too: say who claims it.' },
      { say: 'In your summary you may use ordinary verbs. You must recognize the special mood, not write it. Sagt, dass with the normal verb is fine.' },
      { say: 'Laut takes the dative or the genitive, usually without an article: laut Polizei, laut Bericht. Nach Angaben takes the genitive: der Feuerwehr.' },
      { phrase: { text: 'Laut Polizei ist niemand verletzt.', say: 'lowt poh-lih-TSY ist NEE-mahnt fair-LETST', means: 'According to the police nobody is injured.' } },
      {
        say: 'Now the special mood, Konjunktiv I. You do not need to write it. You need to recognize it. The verb ends in -e in the er, sie and es form.',
        board: {
          title: 'Reported speech: Konjunktiv I',
          lines: [
            'er ist → er sei · er hat → er habe',
            'er wird → er werde · er kann → er könne',
            'Er sagte, die Brücke sei gesperrt.',
            'Der Fahrer sei verletzt worden.',
          ],
        },
      },
      { say: 'When the form would look the same as a normal one, as in sie haben, a report uses the other form instead: sie hätten, sie würden. Same idea.' },
      {
        check: {
          ask: 'The report says: Der Bürgermeister sagte, die Brücke sei gesperrt. What do we know?',
          replies: ['The mayor said that the bridge is closed', 'The bridge was the mayor’s', 'The mayor closed the bridge himself'],
          right: 0,
          why: 'Sei is Konjunktiv I of sein. It tells you this is reported speech: the mayor said the bridge is closed. The newspaper reports it, it does not vouch for it.',
        },
      },
      {
        say: 'It works with the passive too. Der Fahrer sei leicht verletzt worden is the Perfekt passive in Konjunktiv I: said to have been slightly hurt.',
      },
      { phrase: { text: 'Der Fahrer sei leicht verletzt worden.', say: 'dair FAH-rer zy LYHT fair-LETST VOR-den', means: 'The driver is said to have been slightly injured.' } },
      {
        check: {
          ask: 'Which verb form signals reported speech here: Die Stadt erklärt, die Arbeiten würden im Juni beginnen.',
          replies: ['erklärt', 'würden', 'Juni', 'beginnen'],
          right: 1,
          why: 'Würden is the Konjunktiv II used for reported speech when Konjunktiv I would look the same as the normal form. It marks what the city says.',
        },
      },
      {
        say: 'Now the summary. Use the present tense or Perfekt, not the Präteritum, in three short sentences: what happened, what the source says, what comes next.',
        board: {
          title: 'The three-sentence summary',
          lines: [
            '1  What happened, where (present or Perfekt)',
            '2  What the source says: Laut … / … sagt, dass …',
            '3  What happens next, or what is still unclear',
            'Never copy whole sentences: say it in your words',
          ],
        },
      },
      { phrase: { text: 'Nach Angaben der Polizei', say: 'nahkh AHN-gah-ben dair poh-lih-TSY', means: 'According to the police' } },
      { phrase: { text: 'Der Bürgermeister sagte, die Brücke sei gesperrt.', say: 'dair BEWR-ger-MY-ster ZAHK-tuh dee BREW-kuh zy guh-SHPERT', means: 'The mayor said the bridge is closed.' } },
      { say: 'Your colleague wants the heart of it in thirty seconds. Name the source, keep numbers exact and leave out your own opinion.' },
      { say: 'Open the email with the summary, not the story of how you read it: Kurze Zusammenfassung des Berichts, then your three sentences, then thanks.' },
      {
        lab: {
          title: 'The mayor’s statement',
          at: 1,
          intro: 'Come to the newspaper rack. Frau Seidel has a short statement report. Find who says what, then decide which parts are claims.',
          steps: [
            { do: 'Read “Die Feuerwehr: Die Lage sei unter Kontrolle.”', see: 'The paper names its source, and sei marks the claim as reported: the fire brigade says the situation is under control. The paper reports it and does not promise it.' },
            {
              do: 'Read “Laut Stadt würden 40 Familien zeitweise umziehen.”',
              ask: 'What does the city say?',
              replies: ['40 families would move out for a while', '40 families moved last year', '40 families sold their houses'],
              right: 0,
              why: 'Laut Stadt names the source, and würden is the reported form: according to the city, 40 families would move temporarily. Zeitweise means for a while.',
            },
            {
              do: 'Read “Der Bürgermeister sagte, er habe keine Zeit.”',
              ask: 'Which verb is Konjunktiv I?',
              replies: ['sagte', 'habe', 'Zeit'],
              right: 1,
              why: 'Habe, from haben, is the Konjunktiv I: he said he has no time. Sagte is just the past tense that introduces what he said.',
            },
          ],
          record: 'Write the three sentences you would send a colleague about this report.',
          after: 'Good. You know who said what, and which sentences are claims.',
        },
      },
      { speak: { text: 'Nach Angaben der Feuerwehr sind 40 Keller überflutet.', say: 'nahkh AHN-gah-ben dair FOY-er-vair zint FEER-tsihh KEL-ler EW-ber-FLOO-tet', means: 'According to the fire brigade, 40 cellars are flooded.' } },
      { speak: { text: 'Die Stadt sagt, dass die Straße gesperrt wird.', say: 'dee SHTAHT zahkt dahs dee SHTRAH-suh guh-SHPERT virt', means: 'The city says that the street is being closed.' } },
      { speak: { text: 'Die Polizei teilte mit, niemand sei verletzt.', say: 'dee poh-lih-TSY TILE-tuh mit NEE-mahnt zy fair-LETST', means: 'The police announced nobody is injured.' } },
      { translate: { ask: 'Write in German: According to the police, nobody is injured.', accept: ['Laut Polizei ist niemand verletzt.', 'Nach Angaben der Polizei ist niemand verletzt.', 'Laut der Polizei ist niemand verletzt.'], hint: 'Start with Laut.' } },
      { translate: { ask: 'Write in German: The mayor said that the bridge is closed.', accept: ['Der Bürgermeister sagte, dass die Brücke gesperrt ist.', 'Der Bürgermeister sagte, die Brücke sei gesperrt.', 'Der Bürgermeister sagt, dass die Brücke gesperrt ist.'], hint: 'You may use dass with the verb last.' } },
      {
        listen: {
          text: 'Laut Stadt beginnen die Arbeiten im Juni und sollen im September fertig sein.',
          ask: 'What does the city say about the work?',
          replies: ['It starts in September', 'It starts in June and should finish in September', 'It was finished in June'],
          right: 1,
          why: 'Beginnen im Juni is begin in June, and sollen im September fertig sein is should be finished in September.',
        },
      },
      {
        code: {
          title: 'A three-sentence summary',
          kind: 'write',
          prompt: 'Write a summary of the Lindenfeld flood report for a colleague, in German: three sentences, present tense or Perfekt, naming the fire brigade or a source.',
          starter: 'In Lindenfeld ',
          tests: [
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Names a source (laut, nach Angaben, sagt, teilt mit)', uses: '(laut|nach Angaben|sagt|teilt mit|teilte mit)', flags: 'i' },
            { name: 'Mentions the fire brigade or the river', uses: '(Feuerwehr|Fluss|Keller)', flags: 'i' },
            { name: 'No Präteritum (war, wurde, hatte)', lacks: '\\b(war|waren|wurde|wurden|hatte|hatten)\\b', flags: 'i' },
            { name: 'Between 25 and 80 words', words: [25, 80] },
          ],
          hints: [
            'Sentence one: In Lindenfeld ist der Fluss nach starkem Regen über die Ufer getreten.',
            'Sentence two names the source: Laut Feuerwehr sind mehr als 40 Keller überflutet worden.',
            'Sentence three says what comes next: Die Schule bleibt zu, bis das Wasser abgelaufen ist.',
          ],
          solution: 'In Lindenfeld ist der Fluss nach starkem Regen über die Ufer getreten. Laut Feuerwehr sind mehr als 40 Keller überflutet worden. Die Schule bleibt zu, bis das Wasser abgelaufen ist.',
          review: 'Look for three clear sentences, a named source, exact numbers, no Präteritum and no copied wording.',
          after: 'Short, accurate and sourced. A colleague could act on that.',
        },
      },
      {
        note: {
          prompt: 'Write one claim from a report in two ways: with laut, and with sagte plus a reported-speech verb.',
          example: 'Laut Polizei ist niemand verletzt. Die Polizei sagte, niemand sei verletzt.',
        },
      },
      { pause: 'Fragen? Any questions about sources, reported speech or the summary? Hold V to talk, or type it.' },
    ],
    recap: [
      'Name the source of a claim: laut + noun, nach Angaben + genitive, teilte mit, sagte.',
      'Konjunktiv I (er sei, habe, werde, könne) marks reported speech; würden or hätten stand in when it would look like the normal form.',
      'A summary has three sentences in the present tense or the Perfekt: what happened, what the source says, what comes next.',
      'Keep numbers exact, name your source and leave out your own opinion. Do not copy whole sentences.',
    ],
    words: [
      { term: 'laut', means: 'according to', say: 'LOWT' },
      { term: 'nach Angaben', means: 'according to statements of', say: 'nahkh AHN-gah-ben' },
      { term: 'mitteilen', means: 'to announce, inform', say: 'MIT-ty-len' },
      { term: 'der Bürgermeister', means: 'mayor', say: 'dair BEWR-ger-MY-ster' },
      { term: 'die Polizei', means: 'police', say: 'dee poh-lih-TSY' },
      { term: 'verletzt', means: 'injured', say: 'fair-LETST' },
      { term: 'die Zusammenfassung', means: 'summary', say: 'dee tsoo-ZAH-men-FAH-soong' },
      { term: 'die Quelle', means: 'source', say: 'dee KVEL-uh' },
      { term: 'zeitweise', means: 'for a while, at times', say: 'TSITE-vy-zuh' },
    ],
    homework: {
      deed: 'Summarize one real German news report in three sentences and name the source',
      how: '1. Choose a short real news report in German (tagesschau.de has many, and Nachrichtenleicht uses simple German). 2. Mark who says what and underline any verb in the reported mood (sei, habe, werde, würden). 3. Write your three-sentence German summary in the present tense or the Perfekt, with the source named. 4. Check the numbers against the article. Keep the report link and your summary.',
      link: 'https://www.tagesschau.de',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'germ301-13',
    title: 'Your project, step 1: choose a tale and plan it',
    minutes: 13,
    goals: [
      'Choose a short German text that you can really finish',
      'Plan four sittings and the time each one needs',
      'Decide what a finished dossier contains, and how you will know it is good',
    ],
    steps: [
      {
        say: 'Guten Tag! For this last unit you build one thing and keep it: a reading dossier, a Lesedossier, of one Grimm tale. Today we plan it.',
        board: {
          title: 'GERM 301 · Lesson 13: The project',
          lines: [
            'Your project: a Lesedossier of one tale',
            'Choose the text',
            'Plan four sittings',
            'Decide what finished looks like',
          ],
        },
      },
      {
        say: 'The dossier has four parts: the text with your marks, a thirty-word glossary, a five-sentence German summary and a one-minute recording.',
        board: {
          title: 'The four parts',
          lines: [
            '1  The tale, printed, with your marks on it',
            '2  A glossary: 30 words you chose',
            '3  A summary: 5 sentences, German, present tense',
            '4  A recording: you reading aloud, about one minute',
          ],
        },
      },
      { say: 'This is your project, so choose a tale you like. You will spend a few hours with it, and a story you enjoy makes the hard words easier to bear.' },
      { say: 'Why a Grimm tale? It is short, it is free to read, you may know the story already, and it is full of the Präteritum verbs you learned in GERM 201.' },
      {
        say: 'Choose a text you can finish. I suggest between two hundred and seven hundred words. These tales are good first choices. Check the length yourself.',
        board: {
          title: 'Good first tales',
          lines: [
            'Sterntaler (one of the shortest)',
            'Der süße Brei (short and funny)',
            'Bremer Stadtmusikanten, Froschkönig: usually over 700',
            '  words, so a second project, once this one is done',
            'Paste a tale into a word counter before you commit.',
          ],
        },
      },
      { say: 'Find the text on Wikisource or in the Projekt Gutenberg collection. It is free to use. Editions differ: one may say daß, another dass.' },
      { phrase: { text: 'Ich möchte ein Märchen auf Deutsch lesen.', say: 'ihh MUHKH-tuh ine MAIR-hhen owf DOITSH LAY-zen', means: 'I would like to read a fairy tale in German.' } },
      {
        check: {
          ask: 'You want a first text for this project. Which is the best choice?',
          replies: ['A 5,000-word novel chapter', 'A 400-word tale you already know', 'A legal contract'],
          right: 1,
          why: 'A short tale you know lets you follow the story while you focus on the German. A long or technical text makes the first pass a struggle.',
        },
      },
      { say: 'A good plan names the day, the hour and the place of each sitting. Put them in your calendar now, as you would a dentist appointment.' },
      { say: 'Next, time. Plan before you read. If you know how fast you read German, you can say how long a pass takes, and the plan becomes honest.' },
      {
        solve: {
          title: 'One slow read',
          prompt: 'You read about 40 words a minute in German at first. Your tale has 480 words. How many minutes does one slow read take?',
          answer: 12,
          unit: 'minutes',
          accept: ['12 min', '12 minutes'],
          hints: ['Divide the words by the words per minute.', '480 divided by 40.'],
          solution: '480 words ÷ 40 words a minute = 12 minutes for one slow read.',
          after: 'Good. Twelve minutes fits in one sitting.',
        },
      },
      {
        solve: {
          title: 'The whole reading plan',
          prompt: 'You plan three readings of 12 minutes each and 30 dictionary look-ups at 1 minute each. How many minutes of work is that?',
          answer: 66,
          unit: 'minutes',
          accept: ['66 min', '66 minutes'],
          hints: ['Three readings of 12 minutes is 36.', 'Add 30 minutes for the look-ups.'],
          solution: '3 × 12 = 36 minutes of reading, plus 30 × 1 = 30 minutes of look-ups. 36 + 30 = 66 minutes, spread over two sittings.',
          after: 'Right. Planning on paper takes two minutes and saves you a bad evening.',
        },
      },
      {
        say: 'Now the four sittings. Each lesson that follows is one of them, and its homework is that sitting of your project, done in real life.',
        board: {
          title: 'The four sittings',
          lines: [
            'Sitting 1 (today): choose, plan, set up the page',
            'Sitting 2: read in three passes, mark, glossary',
            'Sitting 3: write the summary, check, improve',
            'Sitting 4: record, finish, show',
          ],
        },
      },
      { say: 'Keep every part small. A small dossier you finish is worth far more than a big one that stays half done in a drawer.' },
      { say: 'Decide now how you will know it is good. Two tests: retell the tale in five German sentences, and read one paragraph aloud without stopping.' },
      {
        check: {
          ask: 'Why decide your success test before you start the project?',
          replies: ['So you know when you are done and can check honestly', 'So the teacher can grade it', 'So you never have to change the plan'],
          right: 0,
          why: 'A test you set first stops you from drifting. When the five-sentence retelling works and the paragraph reads aloud smoothly, you are done.',
        },
      },
      {
        lab: {
          title: 'Choosing at the Stammtisch',
          at: 2,
          intro: 'Come to the stammtisch table. Uwe has read all the tales and will help you choose. Weigh each candidate by length, language and fun.',
          steps: [
            {
              do: 'Ask Uwe about “Sterntaler”',
              ask: 'Uwe says it is about a page long with short sentences. Who is it right for?',
              replies: ['A first-time reader of German tales', 'Only an expert', 'Nobody, it is too short'],
              right: 0,
              why: 'A short text with plain sentences is the best first choice. You can finish it, and finishing is what builds confidence.',
            },
            { do: 'Ask Uwe about “Der Froschkönig”', see: 'Uwe says it is longer, with talk between the princess and the frog, and some old words. Good for a second project, once this one is done.' },
            {
              do: 'Decide your tale',
              ask: 'You choose a tale of 500 words and you have two evenings. What is the sensible plan?',
              replies: ['One long night with no break', 'Read in one sitting, mark and look up in the next', 'Skip the plan and read it all'],
              right: 1,
              why: 'Splitting the work into sittings keeps your attention fresh. Reading first and marking after is exactly the plan in this unit.',
            },
          ],
          record: 'Write the name of your tale, its word count and the dates of your four sittings.',
          after: 'Good. A chosen tale and a plan are half the project.',
        },
      },
      { speak: { text: 'Ich lese heute ein Märchen.', say: 'ihh LAY-zuh HOY-tuh ine MAIR-hhen', means: 'I am reading a fairy tale today.' } },
      { speak: { text: 'Wie viele Wörter hat der Text?', say: 'vee FEE-luh VUR-ter haht dair TEKST', means: 'How many words does the text have?' } },
      { speak: { text: 'Ich schreibe eine Zusammenfassung.', say: 'ihh SHRY-buh INE-uh tsoo-ZAH-men-FAH-soong', means: 'I am writing a summary.' } },
      { phrase: { text: 'Ich lese den Text dreimal.', say: 'ihh LAY-zuh dane TEKST DRY-mahl', means: 'I read the text three times.' } },
      { phrase: { text: 'Das Märchen hat vier Teile.', say: 'dahs MAIR-hhen haht FEER TY-luh', means: 'The tale has four parts.' } },
      { phrase: { text: 'Mein Plan ist klar.', say: 'mine PLAHN ist KLAR', means: 'My plan is clear.' } },
      { translate: { ask: 'Write in German: I read the tale three times.', accept: ['Ich lese das Märchen dreimal.', 'Ich lese das Märchen drei Mal.', 'Ich lese das Märchen dreimal'], hint: 'Use lesen and dreimal.' } },
      { translate: { ask: 'Write in German: I am writing a summary.', accept: ['Ich schreibe eine Zusammenfassung.', 'Ich schreibe eine Zusammenfassung'], hint: 'Zusammenfassung is feminine.' } },
      {
        listen: {
          text: 'Das Märchen hat vierhundertachtzig Wörter.',
          ask: 'How many words does the tale have?',
          replies: ['840', '480', '408'],
          right: 1,
          why: 'Vierhundertachtzig is four hundred and eighty: 480. Only the numbers under a hundred put the ones first, as in vierundachtzig for 84.',
        },
      },
      {
        note: {
          prompt: 'Write the tale you chose, its word count, and the two tests that will tell you the project is finished.',
          example: 'Sterntaler, 350 Wörter. Test 1: fünf Sätze erzählen. Test 2: einen Absatz laut lesen.',
        },
      },
      { pause: 'Fragen? Any questions about the tale, the plan or the four parts? Hold V to talk, or type it.' },
      { say: 'Next sitting, you read. Bring your marked page, a pencil and a dictionary tab open. Until then, enjoy having a plan.' },
    ],
    recap: [
      'Your project is a Lesedossier of one Grimm tale: the marked text, a 30-word glossary, a five-sentence German summary and a one-minute recording.',
      'Choose a text of 200 to 700 words you can finish, and check its length with a word counter before you commit.',
      'Plan on paper: words divided by words per minute gives the time of a pass. Split the project into four sittings.',
      'Set your success tests first: retell the tale in five German sentences, and read a paragraph aloud without stopping.',
    ],
    words: [
      { term: 'das Märchen', means: 'fairy tale', say: 'dahs MAIR-hhen' },
      { term: 'das Lesedossier', means: 'reading dossier', say: 'dahs LAY-zuh-dos-YAY' },
      { term: 'der Text', means: 'text', say: 'dair TEKST' },
      { term: 'das Wort, die Wörter', means: 'word, words', say: 'dahs VORT, dee VUR-ter' },
      { term: 'die Zusammenfassung', means: 'summary', say: 'dee tsoo-ZAH-men-FAH-soong' },
      { term: 'das Glossar', means: 'glossary', say: 'dahs gloh-SAR' },
      { term: 'die Aufnahme', means: 'recording', say: 'dee OWF-nah-muh' },
      { term: 'der Plan', means: 'plan', say: 'dair PLAHN' },
      { term: 'dreimal', means: 'three times', say: 'DRY-mahl' },
      { term: 'der Absatz', means: 'paragraph', say: 'dair AHP-zahts' },
    ],
    homework: {
      deed: 'Project step 1: choose your tale and set up your dossier page',
      how: '1. Choose one Grimm tale of 200 to 700 words and find its German text (Wikisource or the Projekt Gutenberg collection). 2. Paste it into a word counter and write down the count. 3. Print it, or put it in a document with wide line spacing and a wide right margin. 4. Write your four sitting dates and your two success tests at the top. Save the file as Lesedossier.',
      link: 'https://de.wikisource.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'germ301-14',
    title: 'Your project, step 2: read in three passes, build a glossary',
    minutes: 14,
    goals: [
      'Read your tale in three passes: gist, verbs, words',
      'Recognize the old forms Grimm uses: ward, sprach, daß, hub an',
      'Write glossary entries with the article, the forms and the meaning',
    ],
    steps: [
      {
        say: 'Guten Tag! Sitting two. You have your tale and your page. Now you read it properly, in three passes, and each pass has its own job.',
        board: {
          title: 'GERM 301 · Lesson 14: Read and mark',
          lines: [
            'Three passes: gist, verbs, words',
            'Grimm’s old forms',
            'The glossary entry',
            'Thirty words, not three hundred',
          ],
        },
      },
      {
        say: 'Pass one is for the story. Do not stop. Do not look anything up. Mark what you guess in pencil. Twelve minutes later, you know who did what.',
        board: {
          title: 'Three passes',
          lines: [
            'Pass 1: gist. No dictionary. Mark guesses.',
            'Pass 2: verbs. Underline every verb. Find each subject.',
            'Pass 3: words. Cut compounds, then look up.',
            'Limit: 30 words go into the glossary.',
          ],
        },
      },
      { say: 'Pass two is the verbs. A tale gives you the story in its verbs: war, ging, sah, sagte. Underline them, and for each one find who is doing it.' },
      {
        say: 'Grimm’s German is a little old. These forms come back in nearly every tale. Learn them once and the old text relaxes.',
        board: {
          title: 'Grimm’s old forms',
          lines: [
            'ward = wurde (became, was)',
            'sprach = sagte (spoke, said)',
            'daß = dass · hub an = fing an (began)',
            'alsbald = bald, sofort (soon, at once)',
            'Da = then · als = when, as',
          ],
        },
      },
      {
        say: 'Here is a made-up passage in Grimm’s style. Read it once for the gist, and look at the verbs.',
        board: {
          title: 'Practice passage (made up)',
          lines: [
            'Es war einmal ein armer Schneider, der hatte drei',
            'Söhne. Als er alt wurde, rief er sie zu sich und',
            'sprach: „Ich habe nichts als dieses Haus.“ Da gingen',
            'die Söhne hinaus in die Welt und suchten ihr Glück.',
          ],
        },
      },
      { phrase: { text: 'Da gingen die Söhne hinaus.', say: 'dah GING-en dee ZUH-nuh hin-OWS', means: 'Then the sons went out.' } },
      {
        check: {
          ask: 'In the passage, Da gingen die Söhne hinaus. What does Da mean here?',
          replies: ['There, at that place', 'Then, at that moment', 'Because'],
          right: 1,
          why: 'In a tale, Da at the start of a sentence usually means then: something happened next. The verb is right after it, in second place.',
        },
      },
      {
        say: 'Pass three is for words. First cut the compounds from the end. Then spot the little forms: -chen and -lein. Only then reach for the dictionary.',
      },
      { say: 'A glossary entry is useful when it has the article for a noun, the base form for a verb, and a meaning. Not the form you met, but the form you keep.' },
      {
        say: 'Look at the board. A verb goes in under its infinitive with its past forms, and a noun under its article. Then you can find it again.',
        board: {
          title: 'The glossary entry',
          lines: [
            'das Käppchen | Kappe + -chen | little cap | das',
            'gingen → gehen, ging, ist gegangen | to go',
            'der Schneider | tailor | die Schneider',
            'als | when (in the past), as',
          ],
        },
      },
      {
        check: {
          ask: 'You met gingen in the text. Which glossary entry is most useful?',
          replies: ['gingen: went', 'gehen, ging, ist gegangen: to go', 'die Gingen'],
          right: 1,
          why: 'Keep the infinitive and its principal parts. Then you can find the word in a dictionary and spot every other form of it later.',
        },
      },
      { say: 'Do not translate the whole tale. Translating every word is slow and drains you. Reading for meaning, with a short glossary, is what real readers do.' },
      { say: 'Limit yourself to thirty. Choose words that block the story, words that come back several times, and words you want to keep. Guess the rest.' },
      {
        solve: {
          title: 'How much do you guess?',
          prompt: 'Your tale has 90 words you do not know. You look up 30 of them for the glossary. How many do you leave to guess from context?',
          answer: 60,
          unit: 'words',
          accept: ['60 words'],
          hints: ['Subtract the words you look up from the unknown ones.', '90 minus 30.'],
          solution: '90 unknown words − 30 looked up = 60 words left to guess from the story and from the pieces. That is normal for real reading.',
          after: 'Right. You do not need every word to understand a tale.',
        },
      },
      {
        lab: {
          title: 'Marking the passage',
          at: 1,
          intro: 'Come to the newspaper rack. Frau Seidel has the practice passage on a big sheet. Mark it the way you will mark your tale.',
          steps: [
            {
              do: 'Underline the verbs of sentence 2',
              ask: 'Which are the verbs in: Als er alt wurde, rief er sie zu sich und sprach?',
              replies: ['wurde, rief, sprach', 'alt, sie, sich', 'Als, und, zu'],
              right: 0,
              why: 'Wurde, rief and sprach are the three verbs. Wurde belongs to the Als clause, and rief and sprach go with er.',
            },
            { do: 'Look at “nichts als dieses Haus”', see: 'Nichts als means nothing but. He has nothing but this house. Als here is not when. The little word changes meaning with its company.' },
            {
              do: 'Cut “Schneider” and decide its entry',
              ask: 'Which entry fits? A man who cuts cloth into garments.',
              replies: ['der Schneider: tailor', 'das Schneider: tailor', 'die Schneider: tailor'],
              right: 0,
              why: 'A male tradesman in -er is der Schneider. The plural has the same form, die Schneider, so note the article.',
            },
          ],
          record: 'Write the glossary entries for four words from the passage.',
          after: 'That is your procedure: verbs first, then words, then the entries.',
        },
      },
      { say: 'Two good tools are DWDS and Wiktionary. Both show articles and forms, and some entries have audio, which helps your reading aloud later.' },
      { speak: { text: 'Es war einmal ein armer Schneider.', say: 'ess vahr INE-mahl ine AR-mer SHNY-der', means: 'Once there was a poor tailor.' } },
      { speak: { text: 'Er rief seine Söhne zu sich.', say: 'air REEF ZY-nuh ZUH-nuh TSOO zihh', means: 'He called his sons to him.' } },
      { speak: { text: 'Sie suchten ihr Glück.', say: 'zee ZOOKH-ten eer GLEWK', means: 'They looked for their fortune.' } },
      { phrase: { text: 'Was bedeutet dieses Wort?', say: 'vahs buh-DOY-tet DEE-zes VORT', means: 'What does this word mean?' } },
      { phrase: { text: 'Der Schneider sprach zu seinen Söhnen.', say: 'dair SHNY-der SHPRAHKH tsoo ZY-nen ZUH-nen', means: 'The tailor spoke to his sons.' } },
      { phrase: { text: 'Ich schlage das Wort nach.', say: 'ihh SHLAH-guh dahs VORT nahkh', means: 'I look the word up.' } },
      { translate: { ask: 'Write in German: What does this word mean?', accept: ['Was bedeutet dieses Wort?', 'Was heißt dieses Wort?', 'Was bedeutet das Wort?'], hint: 'Use bedeuten.' } },
      { translate: { ask: 'Write in German: He had nothing but this house.', accept: ['Er hatte nichts als dieses Haus.', 'Er hatte nichts außer diesem Haus.'], hint: 'Use hatte, nichts and als.' } },
      {
        listen: {
          text: 'Als er alt wurde, rief er seine Söhne zu sich.',
          ask: 'What did he do when he grew old?',
          replies: ['He called his sons to him', 'He sent his sons away', 'He built a new house'],
          right: 0,
          why: 'Als er alt wurde is when he grew old, and rief seine Söhne zu sich is called his sons to himself.',
        },
      },
      {
        explain: {
          ask: 'Explain what you do in each of the three passes, and why you set a limit of thirty words for the glossary.',
          look: ['gist', 'verbs', 'words', 'thirty', 'guess'],
          model: 'Pass one is for the gist, with no dictionary. Pass two is for underlining the verbs and their subjects. Pass three is for cutting compounds and looking up words. Thirty keeps it doable, and the rest can be guessed from context.',
        },
      },
      { pause: 'Fragen? Any questions about the passes, Grimm’s old forms or the glossary? Hold V to talk, or type it.' },
      { say: 'When you finish, read the tale once more from the top. You will be surprised how much now makes sense without any dictionary at all.' },
    ],
    recap: [
      'Read in three passes: gist with no dictionary, then verbs and their subjects, then words, compounds and look-ups.',
      'Grimm’s old forms recur: ward, sprach, daß, hub an, alsbald, and Da meaning then. Learn them once.',
      'A glossary entry holds the article for a noun, the infinitive with its past forms for a verb, and the meaning.',
      'Limit the glossary to thirty useful words; guess the rest from context and from the pieces.',
    ],
    words: [
      { term: 'der Schneider', means: 'tailor', say: 'dair SHNY-der' },
      { term: 'rufen, rief', means: 'to call, called', say: 'ROO-fen, REEF' },
      { term: 'sprechen, sprach', means: 'to speak, spoke', say: 'SHPREH-hhen, SHPRAHKH' },
      { term: 'das Glück', means: 'luck, fortune', say: 'dahs GLEWK' },
      { term: 'nichts als', means: 'nothing but', say: 'nihhts ahls' },
      { term: 'alsbald', means: 'soon, at once', say: 'ahls-BAHLT' },
      { term: 'bedeuten', means: 'to mean', say: 'buh-DOY-ten' },
      { term: 'nachschlagen', means: 'to look up', say: 'NAHKH-shlah-gen' },
      { term: 'das Wörterbuch', means: 'dictionary', say: 'dahs VUR-ter-bookh' },
      { term: 'unterstreichen', means: 'to underline', say: 'oon-ter-SHTRY-hhen' },
    ],
    homework: {
      deed: 'Project step 2: read your tale in three passes and write 30 glossary entries',
      how: '1. Pass one: read the whole tale once for the gist, no dictionary, about 12 minutes, and write one sentence on what happens. 2. Pass two: underline every verb and note its subject. 3. Pass three: cut the compounds and look up the words that block the story, using DWDS or Wiktionary. 4. Write 30 glossary entries (article for nouns, infinitive and forms for verbs, meaning). Save the marked text and the glossary in your Lesedossier file.',
      link: 'https://www.dwds.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'germ301-15',
    title: 'Your project, step 3: write, check and improve',
    minutes: 14,
    goals: [
      'Write a five-sentence summary in the present tense with correct word order',
      'Check your work three ways: against the text, in grammar, and aloud',
      'Get one real reader to check it, and use what comes back',
    ],
    steps: [
      {
        say: 'Guten Tag! Sitting three. You have read and marked your tale. Now you retell it in German, and then you check your retelling carefully.',
        board: {
          title: 'GERM 301 · Lesson 15: Write, check, improve',
          lines: [
            'The five-sentence summary',
            'Three checks: text, grammar, ears',
            'One real reader',
            'Fix what the checks find',
          ],
        },
      },
      {
        say: 'A summary is told in the present tense, even if the tale is in the Präteritum. Ein Mädchen ist arm. Es gibt sein Brot weg. Short, active, clear.',
        board: {
          title: 'Present tense, verb second',
          lines: [
            'Tale: Es war einmal ein armes Mädchen.',
            'Summary: Ein Mädchen ist arm.',
            'Tale: Es gab sein Brot weg.',
            'Summary: Es gibt sein Brot weg.',
          ],
        },
      },
      { say: 'Read your five sentences slowly and underline each verb. Is it in second place? Is it in the present tense? Two minutes on this saves most errors.' },
      { say: 'Start with a draft you are not proud of. A rough draft is the raw material that the three checks turn into a good summary.' },
      { say: 'Five sentences. One for the start, three for what happens, one for the end. Use your own words and not the tale’s sentences.' },
      {
        say: 'Connectors make a retelling flow: zuerst, dann, danach, am Ende. After them the verb stays second, so the subject follows it.',
        board: {
          title: 'Connectors and word order',
          lines: [
            'Zuerst gibt es sein Brot weg.',
            'Dann bekommt es einen Sterntaler. (not: Dann es …)',
            'weil + verb last: …, weil der Mann Hunger hat.',
            'Am Ende ist es reich.',
          ],
        },
      },
      { phrase: { text: 'Dann gibt das Mädchen sein Brot weg.', say: 'dahn gipt dahs MAYT-hhen zine BROHT VEK', means: 'Then the girl gives her bread away.' } },
      {
        check: {
          ask: 'Which sentence has correct word order in a present-tense summary?',
          replies: ['Dann das Mädchen gibt sein Brot weg.', 'Dann gibt das Mädchen sein Brot weg.', 'Das Mädchen dann gibt sein Brot weg.'],
          right: 1,
          why: 'After Dann, the verb takes second place and the subject comes after it: Dann gibt das Mädchen … This is the same verb-second rule as always.',
        },
      },
      {
        check: {
          ask: 'Complete: Das Mädchen gibt das Brot weg, weil der Mann Hunger …',
          replies: ['hat', 'hat der Mann', 'hat Hunger', 'ist hat'],
          right: 0,
          why: 'After weil the verb goes last: weil der Mann Hunger hat. Weil clauses are the commonest place for a slip in a summary.',
        },
      },
      {
        say: 'Now the three checks. Check one is against the text: does each sentence match the tale? Check two is grammar. Check three is your ear: read it aloud.',
        board: {
          title: 'Three checks',
          lines: [
            '1  Text: facts, names, order of events',
            '2  Grammar: present tense, verb second, weil last',
            '3  Ear: read aloud; where do you stumble?',
            'Leave it one day, then check with fresh eyes.',
          ],
        },
      },
      { say: 'Do not translate your English sentence word for word. Think of the picture in the tale and say what you see, in the German you already own.' },
      { say: 'Leave the summary for a day if you can. In the morning you will see mistakes you could not see the night before. This is true in every language.' },
      {
        solve: {
          title: 'Your reading speed',
          prompt: 'You read the first paragraph aloud: 150 words in 1 minute 30 seconds. How many words a minute is that?',
          answer: 100,
          unit: 'words a minute',
          accept: ['100 wpm', '100 words per minute'],
          hints: ['1 minute 30 seconds is 1.5 minutes.', '150 divided by 1.5.'],
          solution: '1 min 30 s = 1.5 minutes. 150 words ÷ 1.5 = 100 words a minute. Measure again after practice to see progress.',
          after: 'Good. Write the number down. In a week you may be faster.',
        },
      },
      {
        say: 'A real reader is the best check. Ask a teacher or an exchange partner to read your five sentences. Never share personal details with a stranger.',
      },
      { say: 'Ask one clear question: Ist die Zusammenfassung klar? A reader who points to two spots helps more than one who only says it is fine.' },
      { phrase: { text: 'Ist die Zusammenfassung klar?', say: 'ist dee tsoo-ZAH-men-FAH-soong KLAR', means: 'Is the summary clear?' } },
      {
        lab: {
          title: 'Uwe checks a draft',
          at: 2,
          intro: 'Come to the stammtisch table. Uwe has a draft summary from another student with three mistakes. Find them and fix them.',
          steps: [
            {
              do: 'Read “Ein Mädchen war arm.”',
              ask: 'What is wrong with it in a present-tense summary?',
              replies: ['It is in the past, not the present', 'The word order is wrong', 'Mädchen should be der'],
              right: 0,
              why: 'War is the Präteritum. In the summary it should be ist: Ein Mädchen ist arm. Mädchen is neuter, so das or ein is correct.',
            },
            {
              do: 'Read “Dann es bekommt einen Taler.”',
              ask: 'What is the correction?',
              replies: ['Dann bekommt es einen Taler.', 'Dann es einen Taler bekommt.', 'Es dann bekommt einen Taler.'],
              right: 0,
              why: 'After Dann the verb stays second and the subject follows it: Dann bekommt es einen Taler.',
            },
            { do: 'Read “…, weil der Mann hat Hunger.”', see: 'Weil sends the verb to the end: weil der Mann Hunger hat. This is the slip nearly every learner makes first. Practice it aloud until it feels natural.' },
          ],
          record: 'Write the corrected version of Uwe’s three sentences.',
          after: 'Three typical mistakes, three clear fixes. Check your own summary for the same ones.',
        },
      },
      { speak: { text: 'Das Mädchen gibt sein Brot weg.', say: 'dahs MAYT-hhen gipt zine BROHT VEK', means: 'The girl gives her bread away.' } },
      { speak: { text: 'Am Ende ist das Mädchen reich.', say: 'ahm EN-duh ist dahs MAYT-hhen RYHH', means: 'In the end the girl is rich.' } },
      { speak: { text: 'Ich habe den Text noch einmal gelesen.', say: 'ihh HAH-buh dane TEKST nokh INE-mahl guh-LAY-zen', means: 'I read the text once more.' } },
      { phrase: { text: 'Am Ende ist das Mädchen reich.', say: 'ahm EN-duh ist dahs MAYT-hhen RYHH', means: 'In the end the girl is rich.' } },
      { phrase: { text: 'Könnten Sie das bitte korrigieren?', say: 'KUHN-ten zee dahs BIT-uh ko-ri-GEE-ren', means: 'Could you please correct that?' } },
      { translate: { ask: 'Write in German: Then the girl gives her bread away. (summary style)', accept: ['Dann gibt das Mädchen ihr Brot weg.', 'Dann gibt das Mädchen sein Brot weg.', 'Dann gibt das Mädchen das Brot weg.'], hint: 'The verb is second, after Dann.' } },
      { translate: { ask: 'Write in German: The girl gives the bread because the man is hungry.', accept: ['Das Mädchen gibt das Brot, weil der Mann Hunger hat.', 'Das Mädchen gibt das Brot, weil der Mann hungrig ist.', 'Das Mädchen gibt dem Mann das Brot, weil er Hunger hat.'], hint: 'Put the verb last after weil.' } },
      {
        listen: {
          text: 'Zuerst gibt sie ihr Brot weg. Dann gibt sie ihre Mütze weg.',
          ask: 'What does she give away after the bread?',
          replies: ['Her cap', 'Her dress', 'Her shoes'],
          right: 0,
          why: 'Ihre Mütze is her cap. The order is zuerst, then dann: first the bread, then the cap.',
        },
      },
      {
        explain: {
          ask: 'Explain the three checks you use on your summary, and give one common mistake each check finds.',
          look: ['text', 'grammar', 'aloud', 'weil', 'present'],
          model: 'Check against the text for facts, check the grammar for the present tense and verb order (especially weil), and read it aloud to hear stumbles. A common mistake is a verb in the past tense or a verb that is not last after weil.',
        },
      },
      { pause: 'Fragen? Any questions about the summary, the checks or your reader? Hold V to talk, or type it.' },
      { say: 'Keep both versions, the first draft and the improved one. Looking at the two side by side is the best proof that you are getting better.' },
    ],
    recap: [
      'A summary is five sentences in the present tense, in your own words: a start, three events and an end.',
      'After zuerst, dann, danach and am Ende the verb stays second; after weil it goes last. These are the slips to hunt for.',
      'Check three ways: against the text, in grammar, and by reading aloud. Let it rest a day and read again.',
      'Ask one real reader a clear question, never share personal details, and fix what they point to.',
    ],
    words: [
      { term: 'zuerst', means: 'first, at first', say: 'tsoo-AIRST' },
      { term: 'dann', means: 'then', say: 'DAHN' },
      { term: 'danach', means: 'afterwards', say: 'dah-NAHKH' },
      { term: 'am Ende', means: 'in the end', say: 'ahm EN-duh' },
      { term: 'weil', means: 'because', say: 'VILE' },
      { term: 'korrigieren', means: 'to correct', say: 'ko-ri-GEE-ren' },
      { term: 'verbessern', means: 'to improve', say: 'fair-BES-sern' },
      { term: 'der Fehler', means: 'mistake', say: 'dair FAY-ler' },
      { term: 'klar', means: 'clear', say: 'KLAR' },
      { term: 'die Mütze', means: 'cap', say: 'dee MEWT-suh' },
    ],
    homework: {
      deed: 'Project step 3: write your 5-sentence summary and run the three checks',
      how: '1. Write five German sentences retelling your tale in the present tense, in your own words. 2. Check 1: compare each with the text. Check 2: confirm the present tense, verb second after connectors, and the last verb after weil. 3. Check 3: read it aloud and mark where you stumble. 4. Ask one real reader (a teacher or exchange partner) one question and fix what they point to. Save the first and the improved version. Optional: compare your reading with a free German audio reading of a tale on LibriVox.',
      link: 'https://librivox.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'germ301-16',
    title: 'Your project, step 4: finish, show and name it honestly',
    minutes: 14,
    goals: [
      'Assemble the Lesedossier and record your reading aloud',
      'Describe the project honestly on a résumé and in a short German interview answer',
      'Choose your next reading step',
    ],
    steps: [
      {
        say: 'Guten Tag! The last sitting. You have a text with marks, a glossary and a summary. Today you record, assemble, and learn to show it honestly.',
        board: {
          title: 'GERM 301 · Lesson 16: Finish and show',
          lines: [
            'Assemble the dossier',
            'Record your reading aloud',
            'Name it honestly: résumé and interview',
            'What to read next',
          ],
        },
      },
      {
        say: 'Put it on one tidy folder or one PDF. A reader should understand it in thirty seconds. Name the file clearly, such as Lesedossier_Sterntaler.',
        board: {
          title: 'The finished dossier',
          lines: [
            'Title and source: the tale and where you found it',
            'The marked text (one page, with your marks)',
            'The glossary: 30 entries',
            'The summary: five sentences',
            'The recording: one minute of your reading',
          ],
        },
      },
      { say: 'Record yourself with a phone voice memo, in a quiet room. Read one paragraph, slowly, about a minute. Listen once, and make one retake, not ten.' },
      { say: 'Keep a copy of everything, in two places. A project that took four sittings should not vanish with one broken phone or one lost file.' },
      { say: 'Do not chase perfect German. You are showing that you can read a real text and say it aloud. Steady and clear is better than fast and nervous.' },
      { phrase: { text: 'Ich habe ein Glossar geschrieben.', say: 'ihh HAH-buh ine gloh-SAR guh-SHREE-ben', means: 'I wrote a glossary.' } },
      { phrase: { text: 'Das Projekt hat mir Spaß gemacht.', say: 'dahs pro-YEKT haht meer SHPAHSS guh-MAHKHT', means: 'I enjoyed the project.' } },
      { phrase: { text: 'Ich habe das Märchen laut gelesen.', say: 'ihh HAH-buh dahs MAIR-hhen LOWT guh-LAY-zen', means: 'I read the tale aloud.' } },
      {
        check: {
          ask: 'You are recording your reading. What is the best approach?',
          replies: ['Read as fast as you can', 'Read one paragraph slowly and clearly, once or twice', 'Read the whole tale without stopping'],
          right: 1,
          why: 'A single paragraph, read slowly and clearly, shows your reading better than speed does. One retake is plenty.',
        },
      },
      {
        say: 'Now name the project. On a résumé, be honest about your level. The scale runs A1 to C2, and a test such as Goethe, telc or TestDaF can certify it.',
        board: {
          title: 'On the résumé',
          lines: [
            'Sprachkenntnisse: Deutsch, Lesen B1 (Selbsteinschätzung)',
            'Projekt: Lesedossier zu einem Grimm-Märchen',
            '  Text, Glossar, Zusammenfassung, Aufnahme',
            'Selbsteinschätzung = your own estimate of your level',
            'Never write a level you have not shown',
          ],
        },
      },
      { say: 'Look at your page once more and ask: would I trust this? If a line is a stretch, shorten it. Employers value a plain true line over a grand one.' },
      { say: 'Selbsteinschätzung means self-assessment. Writing it is honest, and a project shows what the level really is. An exam certificate would be stronger.' },
      {
        check: {
          ask: 'Which résumé line is honest for someone who has finished this project and has no German exam?',
          replies: ['Deutsch: fließend, zertifiziert C2', 'Deutsch: Lesen B1 (Selbsteinschätzung), Grimm-Projekt', 'Deutsch: Muttersprache'],
          right: 1,
          why: 'It names a level as a self-estimate and points to the project as evidence. Claiming fluency or a certificate you do not hold is risky and easy to expose.',
        },
      },
      {
        say: 'An interviewer may ask what you did in German. Three short sentences answer it. The Perfekt carries the story: ich habe gelesen, geschrieben.',
        board: {
          title: 'Three sentences for an interview',
          lines: [
            'Ich lerne seit zwei Jahren Deutsch.',
            'Zuletzt habe ich ein Grimm-Märchen im Original gelesen.',
            'Dazu habe ich ein Glossar und eine Zusammenfassung',
            'geschrieben und den Text laut aufgenommen.',
          ],
        },
      },
      { phrase: { text: 'Ich habe ein Märchen im Original gelesen.', say: 'ihh HAH-buh ine MAIR-hhen im oh-ri-gi-NAHL guh-LAY-zen', means: 'I read a fairy tale in the original.' } },
      {
        check: {
          ask: 'Which is correct for: I have read a tale and summarized it?',
          replies: ['Ich bin ein Märchen gelesen und zusammengefasst.', 'Ich habe ein Märchen gelesen und zusammengefasst.', 'Ich habe ein Märchen gelest und zusammengefasset.'],
          right: 1,
          why: 'Lesen takes haben in the Perfekt, with the participle gelesen. Zusammenfassen gives zusammengefasst. Sein is for movement and change, not reading.',
        },
      },
      {
        say: 'Show it where it counts. A teacher, a language partner or a folder in your portfolio. Keep the recording private unless you choose to share it.',
      },
      {
        lab: {
          title: 'The final inspection',
          at: 0,
          intro: 'Come to the demonstration table. Lay your dossier out as a checklist. Each item must pass before you call the project done.',
          steps: [
            {
              do: 'Check the summary',
              ask: 'Five sentences, present tense, your own words. What else must be true?',
              replies: ['Verb second after dann and last after weil', 'It copies the tale word for word', 'It is longer than the tale'],
              right: 0,
              why: 'Correct word order is the heart of the grammar check. A summary that copies the tale is not a summary, and a long one is not a summary either.',
            },
            { do: 'Check the glossary', see: 'Thirty entries, each with an article or infinitive, the forms and the meaning. Pick three at random and look them up in DWDS to confirm them.' },
            {
              do: 'Check the recording',
              ask: 'Which sign tells you the recording is ready?',
              replies: ['You can follow it without reading along and it sounds steady', 'It is the longest take you made', 'It has no breaks at all'],
              right: 0,
              why: 'A steady, clear reading you can follow is ready. Length and perfection do not matter.',
            },
          ],
          record: 'Tick every item of the list and write the date you finished.',
          after: 'A finished dossier is a real piece of work, and it is yours to keep.',
        },
      },
      {
        say: 'Next steps, so the work does not stop. Read a news item in Nachrichtenleicht, a short report from tagesschau, then another tale, then GERM 302.',
        board: {
          title: 'What to read next',
          lines: [
            'Nachrichtenleicht: news in simple German',
            'Tagesschau in 100 Sekunden: a short daily news video',
            'A graded reader (Lektüre), level A2 to B1',
            'Another tale, with a longer text',
            'GERM 302: Conversation & Culture',
          ],
        },
      },
      { speak: { text: 'Ich habe das Märchen zusammengefasst.', say: 'ihh HAH-buh dahs MAIR-hhen tsoo-ZAH-men-guh-FAHST', means: 'I summarized the tale.' } },
      { speak: { text: 'Ich lerne seit zwei Jahren Deutsch.', say: 'ihh LAIR-nuh zite TSVY YAH-ren DOITSH', means: 'I have been learning German for two years.' } },
      { speak: { text: 'Lesen ist mein Ziel.', say: 'LAY-zen ist mine TSEEL', means: 'Reading is my goal.' } },
      { translate: { ask: 'Write in German: I read a tale in the original.', accept: ['Ich habe ein Märchen im Original gelesen.', 'Ich habe ein Märchen im Original gelesen'], hint: 'Use habe and the participle of lesen.' } },
      { translate: { ask: 'Write in German: I have been learning German for two years.', accept: ['Ich lerne seit zwei Jahren Deutsch.', 'Seit zwei Jahren lerne ich Deutsch.'], hint: 'Use seit with the dative: zwei Jahren.' } },
      {
        listen: {
          text: 'Ich habe ein Glossar mit dreißig Wörtern geschrieben.',
          ask: 'What did the speaker write?',
          replies: ['A glossary of thirty words', 'A letter of thirty words', 'A tale of thirteen words'],
          right: 0,
          why: 'Glossar is a glossary, and dreißig Wörter is thirty words. Geschrieben is the participle of schreiben.',
        },
      },
      {
        code: {
          title: 'Three sentences about your project',
          kind: 'write',
          prompt: 'Write three German sentences for an interview or portfolio: what you read, what you made, and one thing you learned.',
          starter: 'Ich habe ',
          tests: [
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Mentions the tale (Märchen)', uses: 'Märchen', flags: 'i' },
            { name: 'Uses the Perfekt (habe … gelesen, geschrieben, aufgenommen)', uses: '(habe|hab) .{0,70}(gelesen|zusammengefasst|geschrieben|aufgenommen|gemacht)', flags: 'i' },
            { name: 'Between 20 and 70 words', words: [20, 70] },
          ],
          hints: [
            'Sentence one: Ich habe ein Grimm-Märchen im Original gelesen und zusammengefasst.',
            'Sentence two: Dazu habe ich ein Glossar erstellt und den Text laut aufgenommen.',
            'Sentence three: say what you learned: Ich habe gelernt, dass …',
          ],
          solution: 'Ich habe ein Grimm-Märchen im Original gelesen und zusammengefasst. Dazu habe ich ein Glossar mit dreißig Wörtern geschrieben und den Text laut aufgenommen. Ich habe gelernt, dass ich auch lange Sätze verstehe, wenn ich zuerst die Verben suche.',
          review: 'Look for three clear sentences in the Perfekt, the tale named, and an honest statement of what was learned.',
          after: 'Short, honest and true. You could say that in an interview.',
        },
      },
      {
        explain: {
          ask: 'Explain what your dossier contains, and how you would describe it honestly on a résumé.',
          look: ['text', 'glossary', 'summary', 'recording', 'Selbsteinschätzung'],
          model: 'It contains the marked tale, a 30-word glossary, a five-sentence German summary and a recording of me reading aloud. On a résumé I name my level as a self-assessment and list the project as evidence.',
        },
      },
      { pause: 'Fragen? Any questions about finishing, showing or what to read next? Hold V to talk, or type it.' },
      { say: 'Well done. You started this class reading Ausgang on a door. Now you have read a tale in the original. Keep reading, a little each day.' },
    ],
    recap: [
      'A finished Lesedossier holds the source, the marked text, a 30-word glossary, a five-sentence summary and a recording of your reading.',
      'Record one paragraph, slowly and clearly, with one retake. Steady beats fast.',
      'On a résumé, give your level as a Selbsteinschätzung on the A1 to C2 scale and show the project as evidence; an exam certificate is stronger.',
      'Say it in the Perfekt in three sentences, then keep reading: Nachrichtenleicht, a graded reader, another tale, and GERM 302.',
    ],
    words: [
      { term: 'die Aufnahme', means: 'recording', say: 'dee OWF-nah-muh' },
      { term: 'laut', means: 'aloud, loud', say: 'LOWT' },
      { term: 'das Original', means: 'the original', say: 'dahs oh-ri-gi-NAHL' },
      { term: 'zusammenfassen', means: 'to summarize', say: 'tsoo-ZAH-men-FAH-sen' },
      { term: 'die Sprachkenntnisse', means: 'language skills', say: 'dee SHPRAHKH-kent-nih-suh' },
      { term: 'die Selbsteinschätzung', means: 'self-assessment', say: 'dee ZELPST-ine-SHET-tsoong' },
      { term: 'das Zertifikat', means: 'certificate', say: 'dahs tsair-ti-fi-KAHT' },
      { term: 'seit', means: 'since, for (time)', say: 'ZITE' },
      { term: 'die Lektüre', means: 'reading, a reader', say: 'dee lek-TEW-ruh' },
      { term: 'das Ziel', means: 'goal', say: 'dahs TSEEL' },
    ],
    homework: {
      deed: 'Project step 4: record, assemble the dossier and write your 3 sentences',
      how: '1. Record yourself reading one paragraph of your tale, about a minute, with a phone voice memo, and keep one retake. 2. Assemble the dossier in one folder or PDF: source, marked text, glossary, summary and the recording. 3. Write three German sentences about it for an interview. 4. Write one honest résumé line (level as a self-assessment, plus the project) and choose your next text. Keep the folder: it is yours.',
      link: 'https://www.nachrichtenleicht.de',
    },
  },
];

export const EXAM = [
  {
    ask: 'A sign over a door reads Fahrradabstellraum. You know Fahrrad (bike) and Raum (room). Which piece tells you what it is?',
    replies: ['Fahrrad, the first word', 'Raum, the last word', 'The glue s, in the middle', 'All the pieces count the same'],
    right: 1,
    why: 'A compound is read from the end: the last word, Raum, is the thing, a room. Abstell- and Fahrrad say what kind: a room for putting bikes.',
  },
  {
    ask: 'Which article goes with the compound die Hand + der Schuh: ___ Handschuh?',
    replies: ['die, from Hand', 'das, a neutral default', 'der, from Schuh', 'It can be any of them'],
    right: 2,
    why: 'The last word sets the gender. Schuh is masculine, so it is der Handschuh, a glove.',
  },
  {
    ask: 'The door of a shop has a sign that says Ziehen. What should you do?',
    replies: ['Push the door', 'Ring the bell', 'Wait for staff', 'Pull the door'],
    right: 3,
    why: 'Ziehen is to pull, and Drücken is to push. On a door, one of the two is nearly always written on it.',
  },
  {
    ask: 'The menu line says: Tagesgericht 11,50 € inkl. MwSt. What does the line tell you?',
    replies: ['The dish of the day costs 11.50, tax included', 'A table for the day costs 11.50, tax extra', 'Dinner is 11 euros and 50 minutes', 'The day’s menu is not available'],
    right: 0,
    why: 'Tagesgericht is the dish of the day, and inkl. MwSt. says that the tax is included in the price shown.',
  },
  {
    ask: 'Which headline says that a school was opened?',
    replies: ['Schule schließt', 'Schule wird geschlossen', 'Neue Schule eröffnet', 'Schule öffnet nicht'],
    right: 2,
    why: 'Eröffnet is a participle with no helper, so something was done: the new school was opened. Wird geschlossen means it is being closed.',
  },
  {
    ask: 'Which sentence is the passive form of: Die Polizei sperrt die Straße?',
    replies: ['Die Straße sperrt die Polizei.', 'Die Polizei wird die Straße gesperrt.', 'Die Straße hat die Polizei gesperrt.', 'Die Straße wird von der Polizei gesperrt.'],
    right: 3,
    why: 'The old object, die Straße, becomes the subject. Then wird, the participle at the end, and the doer with von plus the dative.',
  },
  {
    ask: 'Where does the verb go? Er sagt, dass die Brücke morgen … (eröffnet wird)',
    replies: ['Wird eröffnet at the end of the clause', 'After sagt, in second place', 'Right after dass', 'It does not matter'],
    right: 0,
    why: 'After dass the conjugated verb goes last: dass die Brücke morgen eröffnet wird. The participle comes just before it.',
  },
  {
    ask: 'An ad says: Kaltmiete 500 €, Nebenkosten 120 €. What is the Warmmiete?',
    replies: ['620 €', '500 €', '380 €', '120 €'],
    right: 0,
    why: 'Warmmiete is Kaltmiete plus Nebenkosten: 500 + 120 = 620. The deposit, the Kaution, is paid separately.',
  },
  {
    ask: 'You write a formal email to a stranger, Frau Berger. Which opening and close are right?',
    replies: ['Hi Frau Berger, … LG', 'Sehr geehrte Frau Berger, … Mit freundlichen Grüßen', 'Sehr geehrter Frau Berger, … Bis später', 'Liebe Berger, … Viele Grüße'],
    right: 1,
    why: 'For a woman it is Sehr geehrte Frau, and the close is Mit freundlichen Grüßen. Hi and LG are for friends, and a man would be Sehr geehrter Herr.',
  },
  {
    ask: 'In a Grimm tale, Es war einmal ein Müller, dessen Tochter schön war. What does dessen point back to?',
    replies: ['Tochter', 'Müller', 'schön', 'Es'],
    right: 1,
    why: 'Dessen means whose and points back to the Müller, the miller. It is the miller’s daughter who was beautiful.',
  },
  {
    ask: 'You meet a five-piece German word you have never seen. According to the cutting method, what do you do first?',
    replies: ['Look up the first piece in a dictionary', 'Translate it left to right at once', 'Find the last word, which is the thing', 'Guess the gender from the first piece'],
    right: 2,
    why: 'Start with the end: the last word is the thing and sets the gender. Then mark the glue letters, split into halves and translate from the right.',
  },
  {
    ask: 'A package says: Mindesthaltbarkeitsdatum 12.05. What is it telling you?',
    replies: ['The best-before date', 'The date it was made', 'The price per kilo', 'The number of ingredients'],
    right: 0,
    why: 'It is Mindest plus haltbar plus keit plus s plus Datum, and the end word is Datum, a date: the best-before date.',
  },
  {
    ask: 'A report says: Die Brücke ist gebaut worden. What does it say?',
    replies: ['The bridge became wide', 'The bridge builds itself', 'The bridge will be built next year', 'The bridge has been built'],
    right: 3,
    why: 'Ist … gebaut worden is the Perfekt passive: the bridge has been built. Worden after a participle marks the passive.',
  },
  {
    ask: 'Which of these sentences is NOT a passive?',
    replies: ['Die Straße ist gesperrt worden.', 'Es ist kalt geworden.', 'Die Brücke wird gebaut.', 'Der Park wurde eröffnet.'],
    right: 1,
    why: 'Geworden, with an adjective, means became: it got cold. The others use werden and a participle, so they are passives.',
  },
  {
    ask: 'A label says: Kann Spuren von Nüssen enthalten. What does that tell you?',
    replies: ['The product is made mostly of nuts', 'There are no nuts at all', 'It may contain traces of nuts', 'Nuts are the only ingredient'],
    right: 2,
    why: 'Kann Spuren von … enthalten means may contain traces of. For an allergy, never guess: ask, or leave it.',
  },
  {
    ask: 'Complete in German: Ich weiß nicht, ob ich morgen … (kommen / kann).',
    replies: ['kommen kann', 'kann kommen', 'kann ich kommen', 'ich kommen kann'],
    right: 0,
    why: 'After ob the verbs go last, with the modal at the very end: ob ich morgen kommen kann.',
  },
  {
    ask: 'A rental contract says Kaltmiete 700 €. By German law, what is the highest deposit a landlord may ask?',
    replies: ['700 €', '1,400 €', '1,750 €', '2,100 €'],
    right: 3,
    why: 'The deposit may not exceed three months of cold rent: 3 × 700 = 2,100 euros.',
  },
  {
    ask: 'An office letter says: Bitte bringen Sie mit: Personalausweis oder Reisepass. What must you do?',
    replies: ['Bring both documents', 'Bring one of the two: an ID card or a passport', 'Send the documents by post before the date', 'Bring nothing, because the office has them'],
    right: 1,
    why: 'Bitte bringen Sie mit is a polite instruction to bring things along, and oder means or. One of the two documents is enough.',
  },
  {
    ask: 'A news report says: Der Sprecher sagte, die Straße sei gesperrt. What does sei show?',
    replies: ['That the street is certainly closed', 'That the street will be closed tomorrow', 'That this is reported speech, what the speaker said', 'That the speaker closed the street'],
    right: 2,
    why: 'Sei is Konjunktiv I of sein. It marks reported speech: the speaker said the street is closed, and the paper reports it without vouching for it.',
  },
  {
    ask: 'In your project summary the verb must stay in second place, in the present tense. Which sentence fits?',
    replies: ['Dann gibt das Mädchen sein Brot weg.', 'Dann das Mädchen gibt sein Brot weg.', 'Dann gab das Mädchen sein Brot weg.', 'Dann sein Brot weggibt das Mädchen.'],
    right: 0,
    why: 'After Dann the verb comes second, and the subject follows: Dann gibt das Mädchen … The past tense gab is the tale’s tense, not the summary’s.',
  },
];
