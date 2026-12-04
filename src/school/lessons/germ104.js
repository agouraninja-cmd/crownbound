// GERM 104 — Getting Around. Professor Henrike Tiedemann, the Linden Room, the
// German House (Manytongues, the Language Campus). The room speaks de-DE.
// The fourth German class: the railway station and a hotel room (tickets,
// platforms, the 24-hour clock, booking), the body and what hurts (the pharmacy
// and the doctor), describing and comparing (groß, größer, am größten) with the
// weather, and the choice between wo and wohin: dative or accusative. The
// stations: the demonstration table (0, laid out as a pharmacy counter in
// lesson 2 and as the wall map in lesson 4), the bakery counter with Frau
// Meinert (1), the ticket window with Herr Petersen (2).
//
// Pronunciation lines ("say") follow GERM 101: stressed syllable in capitals,
// ah eh ee oh oo for the vowels, "uh" for the weak final -e and -er, hh for the
// soft ch of "ich", kh for the hard ch of "Bach", EW for ü and UH for ö. The
// shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'germ104-1',
    title: 'Am Bahnhof: tickets, platforms and a hotel room',
    minutes: 14,
    goals: [
      'Buy a train ticket, one way or round trip, and ask about the platform',
      'Read and say a departure time on the 24-hour clock',
      'Ask for a hotel room, for how many nights, and say you have a booking',
    ],
    steps: [
      {
        say: 'Guten Tag! My father was a conductor, so this is my favorite lesson. Today you get a ticket, the right platform and a room for the night.',
        board: {
          title: 'GERM 104 · Lesson 1: Am Bahnhof',
          lines: [
            'The words of the railway',
            'Buying a ticket: einfach oder hin und zurück?',
            'The platform and the 24-hour clock',
            'A hotel room: ein Zimmer für zwei Nächte',
          ],
        },
      },
      { say: 'Trains carry people across Germany, Austria and Switzerland. The railways are the Deutsche Bahn, the ÖBB in Austria and the SBB in Switzerland.' },
      {
        say: 'First the vocabulary. Learn the article with each noun, as always. A few of these words will be on every sign you read.',
        board: {
          title: 'Bahn words',
          lines: [
            'der Zug — train · der Bahnhof — station · das Gleis — platform',
            'die Fahrkarte — ticket · die Abfahrt — departure',
            'die Ankunft — arrival · die Verspätung — delay',
            'einfach — one way · hin und zurück — round trip',
            'erste / zweite Klasse · umsteigen — to change trains',
          ],
        },
      },
      {
        say: 'At the window you say what you want, then where. The question you hear back is almost always the same: one way or round trip?',
        board: {
          title: 'At the ticket window',
          lines: [
            'Eine Fahrkarte nach Hamburg, bitte.',
            'Einfach oder hin und zurück?',
            'Hin und zurück, zweite Klasse, bitte.',
            'Wann fährt der nächste Zug nach München?',
            'Muss ich umsteigen? — Do I have to change?',
          ],
        },
      },
      { phrase: { text: 'Eine Fahrkarte nach Hamburg, bitte.', say: 'INE-uh FAR-kar-tuh nahkh HAHM-boorg, BIT-tuh', means: 'A ticket to Hamburg, please.' } },
      { phrase: { text: 'Hin und zurück, bitte.', say: 'HIN oont tsoo-REWK, BIT-tuh', means: 'Round trip, please.' } },
      { speak: { text: 'Eine Fahrkarte nach Hamburg, bitte.', say: 'INE-uh FAR-kar-tuh nahkh HAHM-boorg, BIT-tuh', means: 'A ticket to Hamburg, please.' } },
      { speak: { text: 'Einfach, bitte.', say: 'INE-fahkh, BIT-tuh', means: 'One way, please.' } },
      {
        check: {
          ask: 'You will come back by the same route tomorrow. What do you answer to “Einfach oder hin und zurück?”',
          replies: ['Einfach, bitte.', 'Hin und zurück, bitte.', 'Erste Klasse, bitte.'],
          right: 1,
          why: 'Hin und zurück means there and back: a round trip. Einfach is one way only, and erste Klasse names the class, not the trip.',
        },
      },
      { say: 'Notice nach Hamburg. For a city you use nach, with no article. Nach is one of the always-dative words from GERM 103.' },
      {
        say: 'Next the platform, das Gleis. You ask from which platform the train leaves, and von takes the dative, so welchem, not welches.',
        board: {
          title: 'The platform and the time',
          lines: [
            'Von welchem Gleis fährt der Zug? — From which platform?',
            'Von Gleis drei. · Auf Gleis drei.',
            'Wie lange dauert die Fahrt? — How long is the trip?',
            '14:30 = vierzehn Uhr dreißig · 08:15 = acht Uhr fünfzehn',
            '18:45 = achtzehn Uhr fünfundvierzig · ab = from · an = arrive',
          ],
        },
      },
      { say: 'Timetables use the 24-hour clock, as in GERM 102. Say the hour, Uhr, then the minutes: 14:30 is vierzehn Uhr dreißig. In talk you can say halb drei.' },
      { phrase: { text: 'Von welchem Gleis fährt der Zug?', say: 'fon VEL-hhem GLICE fairt dair TSOOK', means: 'From which platform does the train leave?' } },
      { phrase: { text: 'Der Zug fährt um vierzehn Uhr dreißig ab.', say: 'dair TSOOK fairt oom FEER-tsayn OOR DRY-tsikh AHP', means: 'The train leaves at 2:30 p.m.' } },
      { say: 'Abfahren is a separable verb, like aufstehen. It splits: fährt … ab. The little ab goes to the end of the sentence, so listen for it.' },
      {
        check: {
          ask: 'The departure board shows 17:20. How do you say it?',
          replies: ['sieben Uhr zwanzig', 'siebzehn Uhr zwanzig', 'fünf Uhr siebzehn'],
          right: 1,
          why: 'On the 24-hour clock 17 is siebzehn, so it is siebzehn Uhr zwanzig, 5:20 p.m. Sieben Uhr zwanzig would be 7:20.',
        },
      },
      {
        say: 'Now a bed for the night. The key words are Zimmer, room, and Nacht, night. One night is eine Nacht, but two nights is zwei Nächte, with an umlaut.',
        board: {
          title: 'A hotel room',
          lines: [
            'Haben Sie ein Zimmer frei? — Do you have a room free?',
            'ein Einzelzimmer · ein Doppelzimmer — single · double',
            'für zwei Nächte · mit Frühstück — with breakfast',
            'Ich habe ein Zimmer reserviert. — I have a booking.',
            'Wie viel kostet das Zimmer pro Nacht?',
          ],
        },
      },
      { say: 'To give dates you use the dative from last class: vom dritten bis zum fünften Mai. From the third until the fifth of May. Every word there you know.' },
      { phrase: { text: 'Haben Sie ein Zimmer frei?', say: 'HAH-ben zee ine TSIM-muh FRY', means: 'Do you have a room free?' } },
      { phrase: { text: 'Für zwei Nächte, mit Frühstück.', say: 'fewr TSVY NEHHK-tuh, mit FREW-shtewk', means: 'For two nights, with breakfast.' } },
      { speak: { text: 'Haben Sie ein Zimmer frei?', say: 'HAH-ben zee ine TSIM-muh FRY', means: 'Do you have a room free?' } },
      { speak: { text: 'Ich habe ein Zimmer reserviert.', say: 'ihh HAH-buh ine TSIM-muh ray-zer-VEERT', means: 'I have a booking.' } },
      {
        check: {
          ask: 'You booked a room online. What do you say at the desk?',
          replies: ['Ich habe ein Zimmer reserviert.', 'Haben Sie ein Zimmer frei?', 'Ich möchte einen Zug.'],
          right: 0,
          why: 'Reserviert means booked, so Ich habe ein Zimmer reserviert tells them you already have one. Haben Sie ein Zimmer frei? asks if a room is available.',
        },
      },
      {
        lab: {
          title: 'At the ticket window',
          at: 2,
          intro: 'Come over to the ticket window. Herr Petersen has the departures board behind him. Buy a ticket to Hamburg and ask for the platform.',
          steps: [
            { do: 'Read the departures board', see: 'Hamburg 14:30, Gleis 3. München 15:12, Gleis 7. Berlin 15:45, Gleis 1. A delay is marked in red: +10 means ten minutes late.' },
            {
              do: 'Ask for a ticket to Hamburg',
              ask: 'Which sentence is right?',
              replies: ['Eine Fahrkarte nach Hamburg, bitte.', 'Eine Fahrkarte zu Hamburg, bitte.', 'Ein Fahrkarte nach Hamburg, bitte.'],
              right: 0,
              why: 'A city takes nach, and Fahrkarte is feminine, so eine. Zu is for a person or a building, not for a city.',
            },
            {
              do: 'He asks: “Einfach oder hin und zurück?”',
              ask: 'You are going home tomorrow. What do you say?',
              replies: ['Einfach, bitte.', 'Hin und zurück, bitte.'],
              right: 1,
              why: 'You need a ticket for both directions, so hin und zurück. Einfach would be a ticket one way only.',
            },
            {
              do: 'He says: “Um fünfzehn Uhr zwölf von Gleis sieben.”',
              ask: 'Which train is he talking about?',
              replies: ['Hamburg', 'München', 'Berlin'],
              right: 1,
              why: 'Fünfzehn Uhr zwölf is 15:12, and on the board that is München, Gleis 7.',
            },
            { do: 'Ask: “Muss ich umsteigen?”', see: 'He shakes his head. “Nein, der Zug fährt direkt.” Direkt means there is no change. You say “Danke!” and he says “Gute Reise!”, have a good trip.' },
          ],
          record: 'Write in German: your ticket, the departure time on the 24-hour clock, and the platform.',
          after: 'Gute Reise! You bought a ticket, found the platform and read the time. Trains are the best place to practice numbers.',
        },
      },
      { translate: { ask: 'Write in German: A ticket to Berlin, please.', accept: ['Eine Fahrkarte nach Berlin, bitte.', 'eine fahrkarte nach berlin', 'eine fahrkarte nach berlin bitte', 'einmal nach berlin', 'einmal nach berlin bitte', 'ein ticket nach berlin', 'ein ticket nach berlin bitte'], hint: 'Eine Fahrkarte nach …' } },
      { translate: { ask: 'Write in German: Do you have a room free?', accept: ['Haben Sie ein Zimmer frei?', 'haben sie ein zimmer frei', 'haben sie ein zimmer frei?'], hint: 'Haben Sie … frei? Zimmer is neuter.' } },
      {
        listen: {
          text: 'Der Zug nach Wien fährt um sechzehn Uhr zehn von Gleis vier ab.',
          ask: 'Which platform does the train to Vienna leave from?',
          replies: ['Platform 14', 'Platform 4', 'Platform 6'],
          right: 1,
          why: 'Vier is four: Gleis vier. Vierzehn would be fourteen. The time is sechzehn Uhr zehn, 4:10 p.m.',
        },
      },
      { note: { prompt: 'Write the departure time 19:40 in German words, and say how you would ask for a round trip to Vienna.', example: 'neunzehn Uhr vierzig · Hin und zurück nach Wien, bitte.' } },
      { pause: 'Fragen? Any questions about tickets, the clock or the hotel? Ask me. Hold V to talk, or type it.' },
      { say: 'A habit for travelers: trains are often late, so listen for Verspätung on the announcements, and check the Gleis number twice before you board.' },
      { say: 'Next time you may need help of another kind: what hurts, and what to say at the pharmacy. Leave the timetable in your head, and I will see you then.' },
    ],
    recap: [
      'Eine Fahrkarte nach Hamburg, bitte. Einfach oder hin und zurück? Cities take nach with no article.',
      'Von welchem Gleis fährt der Zug? Von takes the dative. The train fährt … ab: the ab goes to the end.',
      'Timetables use the 24-hour clock: 14:30 is vierzehn Uhr dreißig; 17:20 is siebzehn Uhr zwanzig.',
      'Haben Sie ein Zimmer frei? Ein Einzelzimmer, für zwei Nächte, mit Frühstück. Ich habe ein Zimmer reserviert.',
    ],
    words: [
      { term: 'der Zug', means: 'train', say: 'dair TSOOK' },
      { term: 'der Bahnhof', means: 'train station', say: 'dair BAHN-hohf' },
      { term: 'das Gleis', means: 'platform, track', say: 'dahs GLICE' },
      { term: 'die Fahrkarte', means: 'ticket', say: 'dee FAR-kar-tuh' },
      { term: 'einfach', means: 'one way; simple', say: 'INE-fahkh' },
      { term: 'hin und zurück', means: 'round trip', say: 'HIN oont tsoo-REWK' },
      { term: 'die Abfahrt', means: 'departure', say: 'dee AHP-fart' },
      { term: 'die Verspätung', means: 'delay', say: 'dee fer-SHPAY-toong' },
      { term: 'umsteigen', means: 'to change trains', say: 'OOM-shty-gen' },
      { term: 'das Zimmer', means: 'room', say: 'dahs TSIM-muh' },
      { term: 'die Nacht, die Nächte', means: 'night, nights', say: 'dee NAHKHT, dee NEHHK-tuh' },
      { term: 'das Frühstück', means: 'breakfast', say: 'dahs FREW-shtewk' },
      { term: 'reserviert', means: 'booked, reserved', say: 'ray-zer-VEERT' },
    ],
    homework: {
      deed: 'Plan a German train trip online and write it down',
      how: 'Open the Deutsche Bahn timetable (bahn.de) and look up a trip, for example Berlin to Munich on a date next month. Write in German: your ticket request, the departure time on the 24-hour clock, the platform if it is shown and how many changes there are. Say your request aloud once.',
      link: 'https://www.bahn.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'germ104-2',
    title: 'Mein Kopf tut weh: the body, the pharmacy, the doctor',
    minutes: 14,
    goals: [
      'Name the main parts of the body, with their articles',
      'Say what hurts and ask for something at a pharmacy',
      'Explain how long you have been ill and make a doctor’s appointment',
    ],
    steps: [
      {
        say: 'Guten Tag! Nobody plans to get sick abroad. But a few sentences in German can turn a bad day into a small one. That is today’s lesson.',
        board: {
          title: 'GERM 104 · Lesson 2: Mein Kopf tut weh',
          lines: [
            'The body: der Kopf, die Hand, das Bein',
            'What hurts: tut weh, and -schmerzen',
            'The pharmacy: etwas gegen …',
            'The doctor: seit wann?',
          ],
        },
      },
      { say: 'I hope you never need this class. But if you do, it is good to have the words ready. We begin with the body.' },
      {
        say: 'Learn each part with its article. Many of the common ones are masculine, and the plurals often take an umlaut.',
        board: {
          title: 'Der Körper: the body',
          lines: [
            'der Kopf · der Hals · der Bauch · der Rücken',
            'der Arm · die Hand · der Finger · das Bein',
            'der Fuß · das Knie · das Herz',
            'das Auge · das Ohr · der Mund · die Nase · der Zahn',
            'Plurals: die Augen, die Ohren, die Hände, die Füße',
          ],
        },
      },
      { say: 'Say the plurals aloud: Hand becomes Hände, and Fuß becomes Füße. You will need them, because feet and eyes come in pairs.' },
      {
        say: 'To say that something hurts, use weh tun: it does woe. The verb agrees with the thing that hurts, not with you.',
        board: {
          title: 'What hurts',
          lines: [
            'Mein Kopf tut weh. — My head hurts. (one thing)',
            'Meine Füße tun weh. — My feet hurt. (more than one)',
            'Mir tut der Rücken weh. — My back hurts (mir = to me)',
            'Ich habe Kopfschmerzen · Halsschmerzen · Bauchschmerzen',
            'Ich habe Fieber · Husten · Schnupfen',
          ],
        },
      },
      { say: 'Fieber is fever, Husten a cough and Schnupfen a head cold. Notice no article: Ich habe Husten. And Wo tut es weh? asks where it hurts.' },
      { phrase: { text: 'Mein Kopf tut weh.', say: 'mine KOPF toot VAY', means: 'My head hurts.' } },
      { phrase: { text: 'Meine Füße tun weh.', say: 'MINE-uh FEW-suh toon VAY', means: 'My feet hurt.' } },
      { speak: { text: 'Ich habe Kopfschmerzen.', say: 'ihh HAH-buh KOPF-shmer-tsen', means: 'I have a headache.' } },
      {
        check: {
          ask: 'Which sentence says “My feet hurt”?',
          replies: ['Mein Füße tut weh.', 'Meine Füße tun weh.', 'Meine Füße tut weh.'],
          right: 1,
          why: 'Füße is plural, so the verb is tun and the word is meine. Tut would go with one thing, as in Mein Fuß tut weh.',
        },
      },
      { say: 'Now Mir tut der Rücken weh. Mir is a dative word, to me. The thing that hurts, der Rücken, is the subject. It is a very natural way to say it.' },
      { speak: { text: 'Mir tut der Rücken weh.', say: 'meer toot dair REW-ken VAY', means: 'My back hurts.' } },
      {
        say: 'At the pharmacy, the Apotheke, you say what you need against something. Gegen takes the accusative, and the symptom needs no article.',
        board: {
          title: 'At the pharmacy',
          lines: [
            'Haben Sie etwas gegen Kopfschmerzen?',
            'Ich brauche etwas gegen Husten.',
            'die Tablette · der Hustensaft · die Salbe · das Pflaster',
            'rezeptfrei — no prescription needed',
            'Nehmen Sie dreimal täglich eine Tablette.',
          ],
        },
      },
      { say: 'A German pharmacy shows a red letter A outside. Dreimal täglich means three times a day, and nach dem Essen means after meals. Read the box.' },
      { phrase: { text: 'Haben Sie etwas gegen Husten?', say: 'HAH-ben zee ET-vahs GAY-gen HOO-sten', means: 'Do you have something for a cough?' } },
      { phrase: { text: 'Nehmen Sie dreimal täglich eine Tablette.', say: 'NAY-men zee DRY-mahl TAYG-lihh INE-uh tah-BLET-tuh', means: 'Take one tablet three times a day.' } },
      {
        say: 'For a doctor you may want an appointment, ein Termin, and you will be asked how long you have been ill. Seit takes the dative.',
        board: {
          title: 'At the doctor',
          lines: [
            'Ich brauche einen Arzt. — I need a doctor.',
            'Ich möchte einen Termin. — I would like an appointment.',
            'Seit wann haben Sie das? — Since when have you had it?',
            'Seit drei Tagen · seit einer Woche · seit zwei Wochen',
            'Gute Besserung! — Get well soon.',
          ],
        },
      },
      { say: 'Seit is on the always-dative list: seit einer Woche. In an emergency, call 112. That number works in Germany, Austria and Switzerland.' },
      { phrase: { text: 'Ich brauche einen Arzt.', say: 'ihh BROW-khuh INE-en AHRTST', means: 'I need a doctor.' } },
      { speak: { text: 'Seit drei Tagen.', say: 'zite DRY TAH-gen', means: 'For three days.' } },
      {
        check: {
          ask: 'You have been ill for a week. How do you answer “Seit wann haben Sie das?”',
          replies: ['Seit einer Woche.', 'Seit eine Woche.', 'Seit einem Woche.'],
          right: 0,
          why: 'Seit takes the dative. Woche is feminine, and the dative of eine is einer: seit einer Woche.',
        },
      },
      {
        check: {
          ask: 'The pharmacist writes “dreimal täglich nach dem Essen.” What do you do?',
          replies: ['Take it once, before eating', 'Take it three times a day, after meals', 'Take it every third day'],
          right: 1,
          why: 'Dreimal täglich is three times a day, and nach dem Essen is after eating. Vor dem Essen would be before.',
        },
      },
      {
        lab: {
          title: 'The pharmacy counter',
          at: 0,
          intro: 'Come over to the demonstration table. I have set it up as a pharmacy counter. You are the customer and I am the pharmacist.',
          steps: [
            { do: 'Read the labels on the shelf', see: 'Kopfschmerztabletten, Hustensaft, Halsbonbons, Pflaster, Fieberthermometer. A red A hangs over the shelf, the sign every German pharmacy has.' },
            {
              do: 'Say you have a headache',
              ask: 'Which sentence is right?',
              replies: ['Ich habe Kopfschmerzen.', 'Ich habe Kopf wehtun.', 'Ich bin Kopfschmerzen.'],
              right: 0,
              why: 'Ich habe Kopfschmerzen, with haben and no article. Ich bin would mean I am the headache.',
            },
            { do: 'Ask for something for a cough', see: 'You say: “Haben Sie etwas gegen Husten?” She hands you a bottle of Hustensaft: “Dreimal täglich einen Esslöffel.” An Esslöffel is a tablespoon.' },
            {
              do: 'She says: “Dreimal täglich.”',
              ask: 'How often do you take it?',
              replies: ['Once a day', 'Three times a day', 'Every third day'],
              right: 1,
              why: 'Dreimal is three times and täglich is daily: three times a day. Einmal täglich would be once a day.',
            },
            {
              do: 'Read the box: “nach dem Essen”',
              ask: 'When do you take it?',
              replies: ['Before eating', 'After eating', 'Instead of eating'],
              right: 1,
              why: 'Nach is after, so nach dem Essen is after eating. Nach takes the dative: dem Essen.',
            },
            { do: 'Say how long you have been ill', see: 'You say: “Seit drei Tagen.” She nods and wraps the bottle: “Gute Besserung!” Get well soon.' },
          ],
          record: 'Write three sentences in German about something that hurts, how long, and what you ask for.',
          after: 'Gute Besserung! A little German at the pharmacy goes a long way. Pharmacists are usually patient and helpful.',
        },
      },
      { translate: { ask: 'Write in German: My head hurts.', accept: ['Mein Kopf tut weh.', 'mein kopf tut weh', 'mir tut der kopf weh', 'der kopf tut mir weh'], hint: 'Mein Kopf … weh. One thing, so which verb form?' } },
      { translate: { ask: 'Write in German: I need a doctor.', accept: ['Ich brauche einen Arzt.', 'ich brauche einen arzt', 'ich brauche einen doktor'], hint: 'Ich brauche … Arzt is masculine, and brauchen takes the accusative.' } },
      {
        listen: {
          text: 'Mein Hals tut weh, und ich habe Fieber.',
          ask: 'What are the two problems?',
          replies: ['A sore throat and a fever', 'A headache and a cough', 'A sore back and a cold'],
          right: 0,
          why: 'Der Hals is the throat, so Mein Hals tut weh is a sore throat, and Fieber is fever.',
        },
      },
      { note: { prompt: 'Write the German for three body parts with their articles, and one sentence saying that one of them hurts.', example: 'der Kopf, die Hand, das Bein · Meine Hand tut weh.' } },
      { pause: 'Fragen? Any questions about the body, the pharmacy or the doctor? Ask me. Hold V to talk, or type it.' },
      { say: 'Good. You can now say what is wrong in German. Next we leave the clinic for a happier topic: describing, comparing and the weather.' },
    ],
    recap: [
      'Mein Kopf tut weh; Meine Füße tun weh. The verb agrees with what hurts. Ich habe Kopfschmerzen, Fieber, Husten.',
      'Know the body with its articles: der Kopf, der Hals, die Hand, das Bein; plurals Hände, Füße, Augen, Ohren.',
      'At the pharmacy: Haben Sie etwas gegen Husten? Dreimal täglich; nach dem Essen. Gegen takes the accusative.',
      'At the doctor: Ich brauche einen Arzt. Seit wann? Seit drei Tagen, seit einer Woche (seit takes the dative). Emergency: 112.',
    ],
    words: [
      { term: 'der Kopf', means: 'head', say: 'dair KOPF' },
      { term: 'der Hals', means: 'throat, neck', say: 'dair HAHLS' },
      { term: 'der Bauch', means: 'stomach, belly', say: 'dair BOWKH' },
      { term: 'der Rücken', means: 'back', say: 'dair REW-ken' },
      { term: 'die Hand, die Hände', means: 'hand, hands', say: 'dee HAHNT, dee HEN-duh' },
      { term: 'der Fuß, die Füße', means: 'foot, feet', say: 'dair FOOS, dee FEW-suh' },
      { term: 'weh tun', means: 'to hurt', say: 'VAY toon' },
      { term: 'die Schmerzen', means: 'pain, aches', say: 'dee SHMER-tsen' },
      { term: 'das Fieber', means: 'fever', say: 'dahs FEE-buh' },
      { term: 'der Husten', means: 'cough', say: 'dair HOO-sten' },
      { term: 'die Apotheke', means: 'pharmacy', say: 'dee ah-poh-TAY-kuh' },
      { term: 'die Tablette', means: 'tablet, pill', say: 'dee tah-BLET-tuh' },
      { term: 'der Arzt, die Ärztin', means: 'doctor (man, woman)', say: 'dair AHRTST, dee EHRTS-tin' },
      { term: 'der Termin', means: 'appointment', say: 'dair ter-MEEN' },
    ],
    homework: {
      deed: 'Label your body in German and write a pharmacy dialogue',
      how: 'Draw a simple figure and label ten body parts in German with their articles, including two plurals. Then write a short dialogue of six lines at the pharmacy: what hurts, how long, and what you ask for. Read it aloud, playing both parts.',
      link: 'https://learngerman.dw.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'germ104-3',
    title: 'Groß, größer: describing, comparing and the weather',
    minutes: 14,
    goals: [
      'Describe people, places and things with common adjectives',
      'Compare with -er … als, and say the best with am … -sten',
      'Talk about the weather, the seasons and the temperature',
    ],
    steps: [
      {
        say: 'Guten Tag! Now we talk about how things are, and how they compare. We finish with the weather, the first thing every German tells you about.',
        board: {
          title: 'GERM 104 · Lesson 3: Groß, größer',
          lines: [
            'Adjectives: groß, klein, alt, jung, neu',
            'Comparing: größer als, so groß wie',
            'The best: am größten, am besten',
            'The weather: es regnet, es sind zehn Grad',
          ],
        },
      },
      { say: 'After the verb sein, an adjective takes no ending at all. Das Haus ist groß. Die Stadt ist klein. That makes this part very easy.' },
      {
        say: 'Here are the pairs of opposites to learn first. Say each pair together, and the second word comes free.',
        board: {
          title: 'Opposites',
          lines: [
            'groß — klein · alt — jung · neu — alt',
            'schnell — langsam · lang — kurz',
            'teuer — billig (or günstig) · gut — schlecht',
            'kalt — warm — heiß · kühl — warm',
            'Berlin ist groß. · Das Brot ist neu. · Er ist jung.',
          ],
        },
      },
      { phrase: { text: 'Das Haus ist groß.', say: 'dahs HOWS ist GROHS', means: 'The house is big.' } },
      { speak: { text: 'Die Stadt ist klein.', say: 'dee SHTAHT ist KLINE', means: 'The town is small.' } },
      {
        say: 'To compare, add -er to the adjective and use als for “than.” A few short adjectives also add an umlaut, so groß becomes größer.',
        board: {
          title: 'Comparing: -er … als',
          lines: [
            'klein → kleiner · schnell → schneller',
            'groß → größer · alt → älter · jung → jünger',
            'warm → wärmer · kalt → kälter · lang → länger',
            'teuer → teurer · hoch → höher',
            'Berlin ist größer als Wien. — than',
          ],
        },
      },
      { say: 'Not every short word takes the umlaut: klein is kleiner. Learn the common ones: älter, jünger, größer, kälter, wärmer. Teuer and hoch lose a letter.' },
      { phrase: { text: 'Berlin ist größer als Wien.', say: 'ber-LEEN ist GRUH-suh ahls VEEN', means: 'Berlin is bigger than Vienna.' } },
      { speak: { text: 'Wien ist größer als Zürich.', say: 'VEEN ist GRUH-suh ahls TSEW-rihh', means: 'Vienna is bigger than Zurich.' } },
      {
        check: {
          ask: 'What is the comparative of “alt” (old)?',
          replies: ['älter', 'alter', 'altter'],
          right: 0,
          why: 'Alt takes the umlaut and -er: älter, older. Alter exists as a noun, age, but it is not the comparative.',
        },
      },
      {
        say: 'To say “the most” or “the best,” use am and the ending -sten. And three of them are irregular, so learn them as pairs.',
        board: {
          title: 'The best: am … -sten',
          lines: [
            'groß → am größten · alt → am ältesten',
            'schnell → am schnellsten · billig → am billigsten',
            'gut → besser → am besten',
            'gern → lieber → am liebsten',
            'viel → mehr → am meisten',
          ],
        },
      },
      { say: 'Notice that gut becomes besser, and gern becomes lieber. Ich trinke gern Tee, aber ich trinke lieber Kaffee. And am liebsten means “most of all.”' },
      {
        check: {
          ask: 'Complete: “Berlin ist größer ___ Wien.”',
          replies: ['wie', 'als', 'denn'],
          right: 1,
          why: 'After a comparative, German uses als for than. Wie is for sameness: so groß wie, as big as.',
        },
      },
      { say: 'For two things that are equal, use so … wie around the plain adjective: Er ist so groß wie ich. As big as I am.' },
      {
        check: {
          ask: 'Which means “the best”?',
          replies: ['am gutesten', 'am bessersten', 'am besten'],
          right: 2,
          why: 'Gut is irregular: gut, besser, am besten. Forms like gutesten and bessersten do not exist.',
        },
      },
      {
        say: 'Now the weather. Wie ist das Wetter? asks about it. Most of it begins with es, like English “it.” No subject to find.',
        board: {
          title: 'Das Wetter',
          lines: [
            'Wie ist das Wetter? — What is the weather like?',
            'Es ist sonnig · bewölkt · windig · kalt · warm · heiß',
            'Es regnet. · Es schneit. · Die Sonne scheint.',
            'Wie viel Grad sind es? — Es sind zwanzig Grad.',
            'minus zehn Grad = −10 °C',
          ],
        },
      },
      { say: 'German temperatures are in Celsius. Zero is freezing, twenty is a nice day, and thirty is hot. Later we will convert, so you can feel what you hear.' },
      {
        say: 'And the seasons, with the dative from GERM 103: im Sommer means in summer, because im is in plus dem. Every season is masculine.',
        board: {
          title: 'The seasons',
          lines: [
            'der Frühling · der Sommer · der Herbst · der Winter',
            'im Frühling · im Sommer · im Herbst · im Winter',
            'Im Sommer ist es wärmer als im Winter.',
            'Heute ist es kälter als gestern.',
            'Es regnet, und es ist kalt.',
          ],
        },
      },
      { phrase: { text: 'Wie ist das Wetter?', say: 'vee ist dahs VET-tuh', means: 'What is the weather like?' } },
      { phrase: { text: 'Heute ist es kälter als gestern.', say: 'HOY-tuh ist es KEL-tuh ahls GES-tern', means: 'It is colder today than yesterday.' } },
      { speak: { text: 'Im Sommer ist es wärmer als im Winter.', say: 'im ZOM-muh ist es VER-muh ahls im VIN-tuh', means: 'It is warmer in summer than in winter.' } },
      { speak: { text: 'Es regnet.', say: 'es RAYG-net', means: 'It is raining.' } },
      {
        lab: {
          title: 'Comparing the loaves',
          at: 1,
          intro: 'Come over to the bakery counter. Frau Meinert has a row of loaves and a price for each. Let us compare them.',
          steps: [
            { do: 'Read the price board', see: 'Roggenbrot 3,40 €. Weißbrot 2,90 €. Laugenbrezel 1,20 €. Brötchen 0,60 €. The Roggenbrot is the biggest and the darkest.' },
            {
              do: 'Compare the rye and the white loaf',
              ask: 'Which sentence is right?',
              replies: ['Das Roggenbrot ist teurer als das Weißbrot.', 'Das Roggenbrot ist teuer als das Weißbrot.', 'Das Weißbrot ist teurer als das Roggenbrot.'],
              right: 0,
              why: 'The rye costs 3,40 € and the white 2,90 €, so the rye is teurer als the white. Teuer loses its e before -er. Without -er it is not a comparison.',
            },
            {
              do: 'Find the cheapest item',
              ask: 'Das Brötchen ist ___.',
              replies: ['am billiger', 'billigsten', 'am billigsten'],
              right: 2,
              why: 'The best of all is am + -sten: am billigsten. Billiger would compare two things, and billigsten alone needs am.',
            },
            { do: 'Frau Meinert holds up the biggest pretzel', see: 'She laughs: “Die Brezel ist so groß wie ein Teller!” So … wie says two things are equal: as big as a plate.' },
            { do: 'Talk about the weather', see: 'A customer comes in shaking off the rain. Frau Meinert says: “Heute regnet es, und es ist kälter als gestern.” You say the same back, and she nods.' },
          ],
          record: 'Write three comparisons from your own kitchen or desk, using größer als, teurer als and so … wie.',
          after: 'Sehr gut! Bakers compare everything: size, price, weather. You just did the same in German.',
        },
      },
      { say: 'Now numbers on the thermometer. To turn Celsius into Fahrenheit: multiply by 9, divide by 5 and add 32. So 20 °C is 20 × 9 ÷ 5 + 32, which is 68 °F.' },
      {
        solve: {
          title: 'The weather in Fahrenheit',
          prompt: 'The Berlin forecast says: “Morgen sind es fünfundzwanzig Grad.” How many degrees Fahrenheit is that? Use F = C × 9 ÷ 5 + 32.',
          answer: 77,
          unit: '°F',
          hints: [
            'Read the number first: fünfundzwanzig is 25, so C = 25.',
            'Multiply 25 by 9, then divide by 5. That gives 45.',
            'Add 32 to 45. The answer is 77.',
          ],
          solution: '25 × 9 = 225, and 225 ÷ 5 = 45. Then 45 + 32 = 77. So 25 °C is 77 °F, a warm summer day in Berlin.',
          after: 'Siebenundsiebzig Grad Fahrenheit. Warm, but not hot. Pack a light jacket.',
        },
      },
      { translate: { ask: 'Write in German: Berlin is bigger than Vienna.', accept: ['Berlin ist größer als Wien.', 'berlin ist größer als wien', 'berlin ist groesser als wien'], hint: 'Groß needs an umlaut and -er. Then als.' } },
      { translate: { ask: 'Write in German: It is raining.', accept: ['Es regnet.', 'es regnet', 'es regnet.'], hint: 'Es + the verb regnen.' } },
      {
        listen: {
          text: 'Morgen ist es kälter als heute. Es sind nur fünf Grad.',
          ask: 'What does the forecast say?',
          replies: ['Tomorrow is colder, only five degrees', 'Tomorrow is warmer, fifteen degrees', 'Today is colder than tomorrow'],
          right: 0,
          why: 'Kälter als heute means colder than today, and fünf Grad is five degrees. Kälter is the comparative of kalt.',
        },
      },
      { note: { prompt: 'Describe the weather where you are today in two German sentences, with one comparison to yesterday.', example: 'Heute ist es kalt. Es ist kälter als gestern.' } },
      { pause: 'Fragen? Any questions about comparing or the weather? Ask me. Hold V to talk, or type it.' },
      { say: 'You can now describe and compare. Next, the last piece of the class: wo and wohin, and the choice between two cases.' },
    ],
    recap: [
      'After sein an adjective takes no ending: Das Haus ist groß. Opposites: groß/klein, alt/jung, teuer/billig.',
      'Compare with -er … als: größer als. Some add an umlaut (älter, kälter). Equal: so groß wie.',
      'The most: am größten, am schnellsten. Irregular: gut, besser, am besten; gern, lieber, am liebsten.',
      'Weather: Es regnet. Es schneit. Es sind zwanzig Grad. Seasons with im: im Sommer, im Winter.',
    ],
    words: [
      { term: 'groß, klein', means: 'big, small', say: 'GROHS, KLINE' },
      { term: 'alt, jung', means: 'old, young', say: 'AHLT, YOONG' },
      { term: 'schnell, langsam', means: 'fast, slow', say: 'SHNEL, LAHNG-zahm' },
      { term: 'teuer, billig', means: 'expensive, cheap', say: 'TOY-uh, BIL-lihh' },
      { term: 'größer als', means: 'bigger than', say: 'GRUH-suh AHLS' },
      { term: 'so … wie', means: 'as … as', say: 'ZOH … VEE' },
      { term: 'am besten', means: 'the best', say: 'ahm BES-ten' },
      { term: 'das Wetter', means: 'weather', say: 'dahs VET-tuh' },
      { term: 'es regnet', means: 'it is raining', say: 'es RAYG-net' },
      { term: 'es schneit', means: 'it is snowing', say: 'es SHNITE' },
      { term: 'die Sonne scheint', means: 'the sun is shining', say: 'dee ZON-nuh SHINT' },
      { term: 'das Grad', means: 'degree', say: 'dahs GRAHT' },
      { term: 'der Sommer, der Winter', means: 'summer, winter', say: 'dair ZOM-muh, dair VIN-tuh' },
    ],
    homework: {
      deed: 'Compare three German cities and read a forecast',
      how: 'Look up the populations of Berlin, Vienna and Zurich, and write three sentences with größer als and am größten. Then open a German weather forecast (wetter.de or the DWD site) and write what the weather is in Berlin tomorrow, in German, including the temperature in degrees.',
      link: 'https://www.dwd.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'germ104-4',
    title: 'Wohin? Wo? In die Stadt, in der Stadt',
    minutes: 14,
    goals: [
      'Tell wo (where something is) from wohin (where it is going)',
      'Choose the dative for position and the accusative for movement',
      'Use ins, im, in die and in der correctly, with countries and with home',
    ],
    steps: [
      {
        say: 'Guten Tag! This is the last lesson of the class, and it ties up a loose end from GERM 103. The same little word can take two different cases.',
        board: {
          title: 'GERM 104 · Lesson 4: Wohin? Wo?',
          lines: [
            'Wo? — where something is: the dative',
            'Wohin? — where it is going: the accusative',
            'In die Stadt, in der Stadt',
            'Countries, home, and the people you visit',
          ],
        },
      },
      { say: 'Quick reminder of last time: the dative articles are dem for der and das, der for die, and den plus n for the plural. Keep them in your head.' },
      { say: 'Last time you learned neben, hinter, in and the others with wo. They are called two-way prepositions, because they work in two ways.' },
      {
        say: 'The rule is short. Ask yourself one question: is it staying put, or going somewhere? The question decides the case.',
        board: {
          title: 'Wo? or wohin?',
          lines: [
            'Wo? — where? — a place, no movement → DATIVE',
            'Wohin? — where to? — movement toward → ACCUSATIVE',
            'Woher? — where from? → aus + dative, or von + dative',
            'Ich bin in der Stadt. (wo?)',
            'Ich fahre in die Stadt. (wohin?)',
          ],
        },
      },
      { phrase: { text: 'Ich bin in der Stadt.', say: 'ihh bin in dair SHTAHT', means: 'I am in the city.' } },
      { phrase: { text: 'Ich fahre in die Stadt.', say: 'ihh FAH-ruh in dee SHTAHT', means: 'I am driving into the city.' } },
      { say: 'Hear the difference? With a feminine noun like Stadt, der says “staying” and die says “going.” In die Stadt, you arrive; in der Stadt, you are there.' },
      {
        say: 'Here the articles in action. The masculine and neuter forms change in the accusative, and the feminine stays die. Keep the dative table close.',
        board: {
          title: 'The two cases side by side',
          lines: [
            'der Park:  im Park (wo)  · in den Park (wohin)',
            'die Stadt: in der Stadt  · in die Stadt',
            'das Kino:  im Kino       · ins Kino',
            'die Geschäfte: in den Geschäften · in die Geschäfte',
            'ins = in das · aufs = auf das · ans = an das',
          ],
        },
      },
      { say: 'The masculine is the clearest: dem Park for staying, den Park for going. Neuter das stays das in the accusative, so in das shrinks to ins.' },
      { speak: { text: 'Ich bin im Park.', say: 'ihh bin im PARK', means: 'I am in the park.' } },
      { speak: { text: 'Ich gehe in den Park.', say: 'ihh GAY-uh in dayn PARK', means: 'I am going into the park.' } },
      {
        check: {
          ask: 'Complete: “Ich gehe in ___ Park.” (der Park)',
          replies: ['dem', 'den', 'der'],
          right: 1,
          why: 'Gehen is movement toward, so the accusative. The accusative of der Park is den Park. Dem would say where he already is.',
        },
      },
      {
        say: 'Some verbs make the choice clear. Liegen is to lie, to be somewhere. Legen is to lay, to put. Liegen takes the dative, legen the accusative.',
        board: {
          title: 'Staying or putting',
          lines: [
            'liegen — to lie (a position)  ·  legen — to lay (a movement)',
            'Das Buch liegt auf dem Tisch. — on the table (wo)',
            'Ich lege das Buch auf den Tisch. — onto the table (wohin)',
            'stehen — stand  ·  stellen — put upright',
            'sitzen — sit  ·  sich setzen — sit down',
          ],
        },
      },
      { say: 'The pair in English is lie and lay, which even natives mix up. In German the case settles it. Dative for the state, accusative for the act.' },
      { phrase: { text: 'Das Buch liegt auf dem Tisch.', say: 'dahs BOOKH leekt owf daym TISH', means: 'The book lies on the table.' } },
      {
        check: {
          ask: 'Complete: “Wir sind in ___ Schweiz.” (die Schweiz, where we are)',
          replies: ['die', 'den', 'der'],
          right: 2,
          why: 'Wo asks for position, so the dative. The dative of die is der: in der Schweiz. In die Schweiz would be going there.',
        },
      },
      {
        say: 'Cities and most countries take no article: nach for going, in for being. A country with an article, like die Schweiz, follows the rule you learned.',
        board: {
          title: 'Countries, home and people',
          lines: [
            'Ich fahre nach Deutschland. · Ich bin in Deutschland.',
            'Wir fahren in die Schweiz. · Wir sind in der Schweiz.',
            'Ich fahre nach Hause. · Ich bin zu Hause.',
            'Ich gehe zum Arzt. · Ich bin beim Arzt.',
            'Ich gehe zu meiner Oma. · Ich bin bei meiner Oma.',
          ],
        },
      },
      { say: 'Home and people have their own pairs. Nach Hause is going home, and zu Hause is being at home. For a person it is zu to go and bei to be, both dative.' },
      { phrase: { text: 'Wir fahren in die Schweiz.', say: 'veer FAH-ren in dee SHVITES', means: 'We are traveling to Switzerland.' } },
      { phrase: { text: 'Ich fahre nach Hause.', say: 'ihh FAH-ruh nahkh HOW-zuh', means: 'I am going home.' } },
      { speak: { text: 'Wohin gehst du?', say: 'voh-HIN gayst DOO', means: 'Where are you going?' } },
      { speak: { text: 'Ich bin zu Hause.', say: 'ihh bin tsoo HOW-zuh', means: 'I am at home.' } },
      {
        check: {
          ask: 'Which question asks about movement?',
          replies: ['Wohin gehst du?', 'Wo bist du?', 'Woher kommst du?'],
          right: 0,
          why: 'Wohin means where to, so it asks about movement; after a two-way word the answer is accusative. Wo is where you are, and woher is where you come from.',
        },
      },
      {
        lab: {
          title: 'Pins and arrows on the map',
          at: 0,
          intro: 'Come over to the demonstration table. The wall map has a red pin and a green arrow. Say where they are and where they point.',
          steps: [
            { do: 'Look at the red pin', see: 'It sits in the middle of the park. “Wo ist die Stecknadel?” (the pin) “Im Park.” In dem Park, the dative, because the pin only sits there.' },
            { do: 'Follow the green arrow', see: 'It points from the station into the café. “Wohin zeigt der Pfeil?” “Ins Café.” In das Café, the accusative, because the arrow is moving in.' },
            {
              do: 'The arrow now points into the church',
              ask: 'Complete: Der Pfeil zeigt in ___ Kirche.',
              replies: ['dem', 'der', 'die'],
              right: 2,
              why: 'The arrow moves in, so the accusative. Die Kirche is feminine and stays die: in die Kirche. In der Kirche would be where it already is.',
            },
            {
              do: 'The pin now sits behind the church',
              ask: 'Complete: Die Stecknadel ist hinter ___ Kirche.',
              replies: ['der', 'die', 'den'],
              right: 0,
              why: 'The pin is not moving, so the dative. Feminine dative is der: hinter der Kirche. Die would suggest it is going behind it.',
            },
            {
              do: 'Read the label: “In die Schweiz”',
              ask: 'Which question does it answer?',
              replies: ['Wo?', 'Wohin?', 'Woher?'],
              right: 1,
              why: 'In die Schweiz, with die, is movement toward: wohin. In der Schweiz would answer wo.',
            },
          ],
          record: 'Write two sentences about where something is, and two about where it is going, using in, auf or neben.',
          after: 'Sehr gut! Wo or wohin: ask the question first, and the case will follow. That is the whole trick.',
        },
      },
      { translate: { ask: 'Write in German: I am going into the city.', accept: ['Ich gehe in die Stadt.', 'ich gehe in die stadt', 'ich fahre in die stadt'], hint: 'Movement toward, so the accusative: die Stadt.' } },
      { translate: { ask: 'Write in German: I am in the park.', accept: ['Ich bin im Park.', 'ich bin im park', 'ich bin in dem park'], hint: 'Position, so the dative: in dem becomes im.' } },
      {
        listen: {
          text: 'Wir fahren morgen in die Schweiz. Dort sind wir im Hotel am See.',
          ask: 'Where are they going, and where will they stay?',
          replies: ['To Switzerland, at a hotel by a lake', 'To Austria, at a hotel in the mountains', 'To Switzerland, at a friend’s house'],
          right: 0,
          why: 'In die Schweiz is going to Switzerland, and im Hotel am See is at a hotel by the lake, with the dative for where they will be.',
        },
      },
      {
        explain: {
          ask: 'Explain how you choose between “in der Stadt” and “in die Stadt.”',
          look: ['wo', 'wohin', 'dative', 'accusative'],
          model: 'Ask the question. If it is wo, where something is, use the dative: in der Stadt. If it is wohin, where it is going, use the accusative: in die Stadt.',
        },
      },
      { pause: 'Fragen? Any questions about wo and wohin? Ask me. Hold V to talk, or type it.' },
      { say: 'That is GERM 104, and your first German classes. Your German now gets you through a day of errands and a trip. Auf Wiedersehen, und viel Erfolg!' },
    ],
    recap: [
      'Ask wo (where something is) or wohin (where it is going): wo takes the dative, wohin the accusative.',
      'Im Park, in den Park; in der Stadt, in die Stadt; im Kino, ins Kino. Ins, aufs and ans are in das, auf das, an das.',
      'Countries without an article: nach Deutschland, in Deutschland. With one: in die Schweiz (going), in der Schweiz (being).',
      'Nach Hause (going home), zu Hause (at home). To a person zu, at a person bei: zum Arzt, beim Arzt.',
    ],
    words: [
      { term: 'wo?', means: 'where?', say: 'VOH' },
      { term: 'wohin?', means: 'where to?', say: 'voh-HIN' },
      { term: 'woher?', means: 'where from?', say: 'voh-HAIR' },
      { term: 'die Stadt', means: 'city, town', say: 'dee SHTAHT' },
      { term: 'der Park', means: 'park', say: 'dair PARK' },
      { term: 'das Kino', means: 'cinema', say: 'dahs KEE-noh' },
      { term: 'die Schweiz', means: 'Switzerland', say: 'dee SHVITES' },
      { term: 'nach Hause', means: 'home (going)', say: 'nahkh HOW-zuh' },
      { term: 'zu Hause', means: 'at home', say: 'tsoo HOW-zuh' },
      { term: 'liegen', means: 'to lie, be lying', say: 'LEE-gen' },
      { term: 'legen', means: 'to lay, to put down', say: 'LAY-gen' },
      { term: 'der Tisch', means: 'table', say: 'dair TISH' },
      { term: 'das Buch', means: 'book', say: 'dahs BOOKH' },
    ],
    homework: {
      deed: 'Describe a day out in German, with where and where to',
      how: 'Write eight sentences about a real or imagined day: where you are (in der Stadt, im Café) and where you go (in die Bibliothek, ins Kino, nach Hause). Underline each noun’s article and say whether it is wo or wohin. Check that the case matches. Read the eight sentences aloud once.',
      link: 'https://learngerman.dw.com',
    },
  },
];

export const EXAM = [
  {
    ask: 'You want a ticket for there and back. What do you say at the window?',
    replies: ['Einfach, bitte.', 'Hin und zurück, bitte.', 'Erste Klasse, bitte.', 'Nur zurück, bitte.'],
    right: 1,
    why: 'Hin und zurück means a round trip. Einfach is one way, and erste Klasse names the class of the seat.',
  },
  {
    ask: 'The timetable says 18:45. How do you say the time?',
    replies: ['achtzehn Uhr fünfundvierzig', 'achtundvierzig Uhr fünf', 'sechzehn Uhr fünfundvierzig', 'halb sieben'],
    right: 0,
    why: 'On the 24-hour clock 18 is achtzehn, so it is achtzehn Uhr fünfundvierzig. Halb sieben would be 6:30.',
  },
  {
    ask: 'You booked a hotel room online. What do you say at the desk?',
    replies: ['Haben Sie ein Zimmer frei?', 'Ich möchte ein Zimmer kaufen.', 'Ich habe ein Zimmer reserviert.', 'Ich brauche einen Zug.'],
    right: 2,
    why: 'Reserviert means booked, so Ich habe ein Zimmer reserviert says you already have a room. The first reply asks whether one is available.',
  },
  {
    ask: 'Which sentence says “My ears hurt”?',
    replies: ['Mein Ohren tut weh.', 'Meine Ohren tut weh.', 'Meinen Ohren tun weh.', 'Meine Ohren tun weh.'],
    right: 3,
    why: 'Ohren is plural, so the word is meine and the verb is tun. Tut goes with one thing, as in Mein Ohr tut weh.',
  },
  {
    ask: 'The label says “dreimal täglich nach dem Essen.” What do you do?',
    replies: ['Take it three times a day, after meals', 'Take it once a day, before eating', 'Take it every third day, with food', 'Take it three days, then stop'],
    right: 0,
    why: 'Dreimal täglich is three times a day, and nach dem Essen is after eating. Vor dem Essen would be before.',
  },
  {
    ask: 'You have been ill for three days. How do you answer “Seit wann haben Sie Fieber?”',
    replies: ['Seit drei Tage.', 'Seit drei Tagen.', 'Nach drei Tagen.', 'Für drei Tagen.'],
    right: 1,
    why: 'Seit takes the dative, and the dative plural adds -n: Seit drei Tagen. Nach drei Tagen would mean after three days, and für is not used this way.',
  },
  {
    ask: 'Which sentence is correct?',
    replies: ['Wien ist größer wie Zürich.', 'Wien ist großer als Zürich.', 'Wien ist größer als Zürich.', 'Wien ist am größten als Zürich.'],
    right: 2,
    why: 'Groß needs the umlaut and -er in the comparative: größer. Than is als; wie is for equal things.',
  },
  {
    ask: 'Which sentence says “It is raining, and it is colder than yesterday”?',
    replies: ['Es regnet, und es ist kalter als gestern.', 'Es regnet, und es ist so kalt als gestern.', 'Es regnet, und es ist am kältesten gestern.', 'Es regnet, und es ist kälter als gestern.'],
    right: 3,
    why: 'Kalt takes an umlaut in the comparative: kälter. Than is als. Am kältesten is the superlative, the coldest.',
  },
  {
    ask: 'Complete: “Er geht in ___ Park.” (he is going into the park)',
    replies: ['dem', 'der', 'das', 'den'],
    right: 3,
    why: 'Going into the park is movement, so the accusative. The accusative of der Park is den Park.',
  },
  {
    ask: 'Which sentence says “We are in Switzerland”?',
    replies: ['Wir sind in die Schweiz.', 'Wir sind in den Schweiz.', 'Wir sind in der Schweiz.', 'Wir sind ins Schweiz.'],
    right: 2,
    why: 'Wo asks for position, so the dative: die Schweiz becomes der Schweiz. In die Schweiz would be going there.',
  },
];
