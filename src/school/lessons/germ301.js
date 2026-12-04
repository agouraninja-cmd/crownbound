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
];
