// GERM 102 — Everyday Life. Professor Henrike Tiedemann, the Linden Room, the
// German House (Manytongues, the Language Campus). The room speaks de-DE.
// The second German class: your family with haben and the three genders,
// ordering food with ich möchte and your first accusative, the time (halb drei
// included) and the days of the week, and present-tense sentences with the verb
// in second place. The stations: the demonstration table (0), the bakery counter
// with Frau Meinert (1), the ticket window with Herr Petersen (2).
//
// Pronunciation lines follow GERM 101: the stressed syllable in capitals, "uh"
// for the weak final -e and -er, kh for the hard ch of "Bach" and hh for the
// soft ch of "ich". It recycles 101's greetings, sein, numbers and du / Sie.
// The shape of all of it is in ./index.js.

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'germ102-1',
    title: 'Meine Familie: haben, and der, die, das',
    minutes: 13,
    goals: [
      'Name the people in a family and say how many you have with haben',
      'Give a noun its article: der, die or das, and ein, eine, ein',
      'Use mein and meine, and say a few clues that show a noun’s gender',
    ],
    steps: [
      {
        say: 'Guten Tag! Last class you introduced yourself. Today you introduce your family, and you meet der, die and das, the heart of German nouns.',
        board: {
          title: 'GERM 102 · Lesson 1: Meine Familie',
          lines: [
            'Family words, learned with their article',
            'der, die, das: the three genders',
            'haben: to have',
            'mein, meine: my',
          ],
        },
      },
      {
        say: 'Every German noun has a gender: masculine, feminine or neuter. You see it in the word for “the.” Learn each noun with its article, as one piece.',
        board: {
          title: 'The three genders',
          lines: [
            'der Vater (m) · die Mutter (f) · das Kind (n)',
            'In the plural, all three become die: die Kinder',
            'a, an: ein Vater · eine Mutter · ein Kind',
            'my: mein Vater · meine Mutter · mein Kind',
            'my (plural): meine Eltern',
          ],
        },
      },
      { say: 'Do not memorize “Vater.” Memorize “der Vater.” A trick some people use is colors: blue for der, red for die, green for das.' },
      { say: 'German writes every noun with a capital letter, as the wall shows. A capital in the middle of a sentence tells you: here is a thing.' },
      { phrase: { text: 'der Vater, die Mutter, die Eltern', say: 'dair FAH-tuh, dee MOO-tuh, dee EL-tuhn', means: 'the father, the mother, the parents' } },
      { phrase: { text: 'der Bruder, die Schwester, die Geschwister', say: 'dair BROO-duh, dee SHVES-tuh, dee guh-SHVIS-tuh', means: 'the brother, the sister, the siblings' } },
      { say: 'Some more: das Kind is child, der Sohn is son, die Tochter is daughter. Grandma is die Oma and grandpa is der Opa.' },
      { say: 'Plurals vary, so learn them too: die Brüder with an umlaut, die Schwestern, die Kinder. Eltern, parents, only exists in the plural.' },
      { speak: { text: 'der Sohn, die Tochter, das Kind', say: 'dair ZOHN, dee TOKH-tuh, dahs KINT', means: 'the son, the daughter, the child' } },
      {
        check: {
          ask: 'Choose the right possessive: “___ Mutter heißt Anna.”',
          replies: ['Mein', 'Meine', 'Meinen'],
          right: 1,
          why: 'Mutter is feminine, die Mutter, so the possessive takes the -e: meine Mutter. Mein goes with der and das nouns.',
        },
      },
      {
        say: 'Gender mostly has to be learned, but a few clues help. Endings -ung, -heit, -keit and -schaft are always die. Endings -chen and -lein are always das.',
        board: {
          title: 'Clues to gender',
          lines: [
            '-ung, -heit, -keit, -schaft → die: die Wohnung',
            '-chen, -lein → das: das Mädchen (the girl)',
            'Days, months, seasons → der: der Montag',
            'Male people are usually der: der Bruder, der Sohn',
            'Beware: das Mädchen is neuter, even though she is a girl',
          ],
        },
      },
      {
        say: 'Now haben, “to have.” It is irregular in two places, du hast and er hat. Everything else matches the pattern you know.',
        board: {
          title: 'haben: to have',
          lines: [
            'ich habe · wir haben',
            'du hast · ihr habt',
            'er / sie / es hat',
            'sie / Sie haben',
            'Ich habe eine Schwester. · Hast du Geschwister?',
          ],
        },
      },
      { say: 'Haben also says how many you have: ich habe zwei Kinder. Answer a question with Ja, ich habe eine Schwester, or Nein, ich habe keine Geschwister.' },
      { phrase: { text: 'Ich habe eine Schwester.', say: 'ihh HAH-buh EYE-nuh SHVES-tuh', means: 'I have a sister.' } },
      { phrase: { text: 'Hast du Geschwister?', say: 'HAHST doo guh-SHVIS-tuh', means: 'Do you have siblings?' } },
      { say: 'A small preview. For a masculine noun, “a” and “my” change after haben: ich habe einen Bruder. The next lesson explains why. For now, copy it.' },
      { say: 'You can ask politely too: Haben Sie Kinder? Sie takes haben, just like wir. So it is du hast, but Sie haben.' },
      { speak: { text: 'Ich habe keine Geschwister.', say: 'ihh HAH-buh KY-nuh guh-SHVIS-tuh', means: 'I have no siblings.' } },
      { speak: { text: 'Ich habe einen Bruder.', say: 'ihh HAH-buh EYE-nen BROO-duh', means: 'I have a brother.' } },
      { say: 'To say “none,” use kein: ich habe keine Geschwister, I have no siblings. Masculine again takes keinen: ich habe keinen Bruder.' },
      {
        check: {
          ask: 'You ask a friend if she has siblings. Which sentence is right?',
          replies: ['Habe du Geschwister?', 'Haben du Geschwister?', 'Hast du Geschwister?'],
          right: 2,
          why: 'Du takes hast. Habe goes with ich, and haben goes with wir, sie and Sie.',
        },
      },
      {
        lab: {
          title: 'The family photo cards',
          at: 0,
          intro: 'Come over to the demonstration table. I have a family photo laid out in cards. Pick each one up and read its label.',
          steps: [
            { do: 'Pick up the card of the father', see: 'It reads der Vater. Masculine: der, ein, mein. So you say: mein Vater, ein Vater. Neither has an -e.' },
            {
              do: 'Pick up the card of the girl',
              ask: 'Which article goes with “Mädchen”?',
              replies: ['der', 'die', 'das'],
              right: 2,
              why: 'Words ending in -chen are always das, even for a girl. Das Mädchen is neuter.',
            },
            {
              do: 'Pick up the card of the apartment',
              ask: 'Which article goes with “Wohnung”?',
              replies: ['der', 'die', 'das'],
              right: 1,
              why: 'The ending -ung is always die. Die Wohnung is feminine.',
            },
            {
              do: 'Read the family tree label: “Ich ___ zwei Brüder.”',
              ask: 'Which form of haben fits?',
              replies: ['habe', 'hast', 'hat'],
              right: 0,
              why: 'Ich takes habe. Hast goes with du, and hat goes with er, sie and es.',
            },
            {
              do: 'Read another label: “Frau Meinert ___ eine Tochter.”',
              ask: 'Which form of haben fits?',
              replies: ['habe', 'hat', 'haben'],
              right: 1,
              why: 'Frau Meinert is “she,” so hat. Er, sie and es all take hat.',
            },
          ],
          record: 'Write the family tree you would put on this table, each person with der, die or das.',
          after: 'Sehr gut. You just sorted real German nouns into genders. That habit will make everything later easier.',
        },
      },
      { translate: { ask: 'Write in German: I have a sister.', accept: ['Ich habe eine Schwester.', 'ich habe eine schwester'], hint: 'Ich habe … Schwester. Which word for “a” fits a feminine noun?' } },
      { translate: { ask: 'Write in German: my father', accept: ['mein Vater', 'mein vater'], hint: 'Mein or meine? The word is der Vater.' } },
      { translate: { ask: 'Write in German: the girl (with its article)', accept: ['das Mädchen', 'das mädchen', 'das maedchen'], hint: 'The ending -chen decides the article.' } },
      {
        listen: {
          text: 'Ich habe zwei Brüder und eine Schwester.',
          ask: 'How many brothers and sisters does she have in all?',
          replies: ['Two', 'Three', 'One'],
          right: 1,
          why: 'Zwei Brüder, two brothers, and eine Schwester, one sister: three siblings in all.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write three sentences about your family using haben, mein or meine.',
          example: 'Ich habe einen Bruder. Meine Mutter heißt Anna. Mein Vater hat eine Schwester.',
        },
      },
      { pause: 'Fragen? Any questions about der, die and das? It is the part of German everyone finds odd at first. Ask me.' },
    ],
    recap: [
      'Every noun is der, die or das. Learn it together with its article. The plural of all three is die.',
      'Ein, eine, ein and mein, meine, mein follow the gender; before a plural noun use meine.',
      'Ich habe, du hast, er hat, wir haben, ihr habt, sie and Sie haben.',
      'Clues: -ung and -keit are die; -chen is das; days are der. Das Mädchen is neuter.',
    ],
    words: [
      { term: 'der Vater', means: 'the father', say: 'dair FAH-tuh' },
      { term: 'die Mutter', means: 'the mother', say: 'dee MOO-tuh' },
      { term: 'die Eltern', means: 'the parents', say: 'dee EL-tuhn' },
      { term: 'der Bruder', means: 'the brother', say: 'dair BROO-duh' },
      { term: 'die Schwester', means: 'the sister', say: 'dee SHVES-tuh' },
      { term: 'die Geschwister', means: 'siblings', say: 'dee guh-SHVIS-tuh' },
      { term: 'das Kind', means: 'the child', say: 'dahs KINT' },
      { term: 'der Sohn', means: 'the son', say: 'dair ZOHN' },
      { term: 'die Tochter', means: 'the daughter', say: 'dee TOKH-tuh' },
      { term: 'die Oma, der Opa', means: 'grandma, grandpa', say: 'dee OH-mah, dair OH-pah' },
      { term: 'das Mädchen', means: 'the girl', say: 'dahs MAYT-hhen' },
      { term: 'haben', means: 'to have', say: 'HAH-ben' },
      { term: 'mein, meine', means: 'my', say: 'MINE, MY-nuh' },
    ],
    homework: {
      deed: 'Draw your family tree in German, with der, die or das for each person',
      how: 'Draw your family on a page: you, parents, siblings, grandparents, and a few more. Label everyone with the article and the German word. Then write five sentences with haben, mein or meine. Check each noun’s article in a dictionary such as DWDS.',
      link: 'https://www.dwds.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'germ102-2',
    title: 'Beim Bäcker: ich möchte… and the accusative',
    minutes: 14,
    goals: [
      'Order food and drink politely with ich möchte',
      'Use den, einen, meinen and keinen: the accusative for masculine nouns',
      'Handle a counter conversation: what you want, “that is all,” and the price',
    ],
    steps: [
      {
        say: 'Guten Morgen! Today we go to the bakery. It is a great place to practice, and you will learn your first grammar case on the way.',
        board: {
          title: 'GERM 102 · Lesson 2: Beim Bäcker',
          lines: [
            'Ich möchte… : I would like…',
            'The accusative: the thing you want',
            'Food and drink, with their articles',
            'At the counter: sonst noch etwas?',
          ],
        },
      },
      {
        say: 'To order, say Ich möchte, “I would like,” and then the thing. It is polite on its own. A bitte on the end makes it friendlier still.',
        board: {
          title: 'Ich möchte… ',
          lines: [
            'ich möchte · du möchtest · er / sie möchte',
            'wir möchten · ihr möchtet · sie / Sie möchten',
            'Ich möchte ein Brötchen, bitte.',
            'Was darf es sein? = What will it be?',
            'Sonst noch etwas? = Anything else?',
          ],
        },
      },
      { phrase: { text: 'Ich möchte ein Brötchen, bitte.', say: 'ihh MUHH-tuh ine BRUHT-hhen, BIT-tuh', means: 'I would like a roll, please.' } },
      { phrase: { text: 'Sonst noch etwas? Das ist alles.', say: 'zonst nokh ET-vahs? dahs ist AH-less', means: 'Anything else? That is all.' } },
      { phrase: { text: 'Das macht vier Euro zehn.', say: 'dahs MAHKHT feer OY-roh TSAYN', means: 'That comes to 4.10 euros.' } },
      { say: 'Möchte comes from the verb mögen, “to like.” For now treat ich möchte as one chunk. You will meet its whole family in GERM 103.' },
      { phrase: { text: 'Was darf es sein?', say: 'vahs DAHRF es ZINE', means: 'What will it be?' } },
      { say: 'Here are the goods. Das Brot is a loaf, and das Brötchen is a roll. Die Brezel is a pretzel. In parts of Bavaria a roll is a Semmel.' },
      { say: 'Ordering by number is easy: zwei Brötchen, drei Brezeln. A number needs no article. Plurals vary, so check them when you learn a noun.' },
      {
        say: 'And the drinks and extras. Notice the genders, since they matter in a second.',
        board: {
          title: 'At the bakery',
          lines: [
            'der Kaffee · der Tee · der Saft (juice) · der Kuchen',
            'die Milch · die Butter · die Brezel',
            'das Brot · das Brötchen · das Wasser',
            'der Käse (cheese)',
            'zwei Brötchen (plural of das Brötchen)',
          ],
        },
      },
      {
        say: 'Now your first case. A noun can change with its job in the sentence. Who does the action is the subject, and it keeps the form you know.',
        board: {
          title: 'Subject and object',
          lines: [
            'Der Mann kauft den Kuchen.',
            'Subject (who does it): der Mann = nominative',
            'Object (what is bought): den Kuchen = accusative',
            'The thing you want or have is accusative',
          ],
        },
      },
      {
        say: 'Here is the good news. Only masculine nouns change in the accusative. Feminine, neuter and plural stay exactly as you know them.',
        board: {
          title: 'The accusative',
          lines: [
            'm: der → den · ein → einen · mein → meinen · kein → keinen',
            'f: die · eine · meine · keine (no change)',
            'n: das · ein · mein · kein (no change)',
            'pl: die · meine · keine (no change)',
            'Ich möchte einen Kaffee. Ich habe einen Bruder.',
          ],
        },
      },
      { say: 'Subject or object is about the job, not the position. Der Mann is the one who acts. Den Kuchen is the thing it happens to.' },
      { say: 'That is what the einen Bruder was about last time. Haben takes an accusative object, and so does möchte. Anything you have or want is accusative.' },
      {
        check: {
          ask: 'It is der Tisch (the table). Fill the gap: “Ich habe ___ Tisch.”',
          replies: ['ein', 'einen', 'eine'],
          right: 1,
          why: 'Tisch is masculine, and it is the thing I have: accusative. So ein becomes einen.',
        },
      },
      { speak: { text: 'Ich möchte einen Kaffee, bitte.', say: 'ihh MUHH-tuh EYE-nen KAH-fay, BIT-tuh', means: 'I would like a coffee, please.' } },
      { say: 'Say them in a row: ein Brot, eine Brezel, einen Kaffee. Three genders, three different endings. Your ear will learn it faster than your eye.' },
      { speak: { text: 'Eine Brezel und ein Brötchen.', say: 'EYE-nuh BRAY-tsel oont ine BRUHT-hhen', means: 'A pretzel and a roll.' } },
      {
        check: {
          ask: 'Which noun phrase does NOT change when it is the thing wanted?',
          replies: ['mein Kaffee', 'ein Tee', 'der Käse', 'die Butter'],
          right: 3,
          why: 'Only masculine phrases change. Die Butter is feminine, so it stays. Mein Kaffee, ein Tee and der Käse are masculine: meinen, einen, den.',
        },
      },
      {
        lab: {
          title: 'Ordering at the bakery',
          at: 1,
          intro: 'Come over to the bakery counter. Frau Meinert is waiting. Order breakfast in German, and watch the genders.',
          steps: [
            { do: 'Greet her and look at the case', see: 'Dark loaves, rolls and pretzels lie on the shelves. Frau Meinert says: “Guten Morgen! Was darf es sein?”' },
            {
              do: 'Order a roll',
              ask: 'What do you say?',
              replies: ['Ich möchte ein Brötchen, bitte.', 'Ich möchte einen Brötchen, bitte.', 'Ich möchten ein Brötchen.'],
              right: 0,
              why: 'Das Brötchen is neuter, so ein stays ein. Möchte goes with ich.',
            },
            {
              do: 'Order a coffee',
              ask: 'What do you say?',
              replies: ['Ich möchte ein Kaffee, bitte.', 'Ich möchte einen Kaffee, bitte.', 'Ich möchte eine Kaffee, bitte.'],
              right: 1,
              why: 'Der Kaffee is masculine and it is what you want, so the accusative: einen Kaffee.',
            },
            {
              do: 'Order a pretzel and a loaf',
              ask: 'What do you say?',
              replies: ['… einen Brezel und ein Brot', '… eine Brezel und einen Brot', '… eine Brezel und ein Brot'],
              right: 2,
              why: 'Die Brezel is feminine: eine Brezel. Das Brot is neuter: ein Brot. Neither one changes in the accusative.',
            },
            { do: 'Finish up', see: 'She asks “Sonst noch etwas?” You say “Nein, danke, das ist alles.” She rings it up: “Das macht vier Euro zehn.” That is 4.10 euros.' },
          ],
          record: 'Write your own order for breakfast for two people, with ein, eine or einen.',
          after: 'Wunderbar. That is a real order, and Frau Meinert would be pleased.',
        },
      },
      { say: 'Counter manners: say Guten Morgen when you walk in, Bitte and Danke as you ask and receive, and Tschüss or Auf Wiedersehen as you leave.' },
      { translate: { ask: 'Write in German: I would like a coffee.', accept: ['Ich möchte einen Kaffee.', 'ich möchte einen kaffee', 'ich möchte einen kaffee bitte', 'ich möchte einen kaffee, bitte'], hint: 'Ich möchte … Kaffee. It is der Kaffee, masculine.' } },
      { translate: { ask: 'Write in German: a pretzel and a roll', accept: ['eine Brezel und ein Brötchen', 'eine brezel und ein brötchen'], hint: 'Brezel is feminine and Brötchen is neuter.' } },
      { speak: { text: 'Das ist alles, danke.', say: 'dahs ist AH-less, DAHN-kuh', means: 'That is all, thanks.' } },
      {
        listen: {
          text: 'Das macht drei Euro fünfzig.',
          ask: 'How much is it?',
          replies: ['3.15 euros', '13.50 euros', '3.50 euros'],
          right: 2,
          why: 'Drei Euro fünfzig is three euros fifty: 3.50. Dreizehn would be thirteen, and fünfzehn would be fifteen.',
        },
      },
      {
        explain: {
          ask: 'Explain which nouns change in the accusative and which stay the same. Give an example of each.',
          look: ['masculine', 'den', 'einen', 'feminine'],
          model: 'Only masculine nouns change: der becomes den and ein becomes einen, as in ich möchte einen Kaffee. Feminine, neuter and plural stay the same: ich möchte eine Brezel.',
        },
      },
      { pause: 'Fragen? Any questions about the accusative? It is a big idea, and it comes back in every class. Ask me.' },
    ],
    recap: [
      'Ich möchte… plus the thing is a polite order. Add bitte. Was darf es sein? is the clerk’s question.',
      'The thing you want or have is the accusative. Only masculine changes: der → den, ein → einen, mein → meinen, kein → keinen.',
      'Feminine, neuter and plural look the same in both cases: eine Brezel, ein Brötchen.',
      'At the counter: Sonst noch etwas? Das ist alles. Das macht vier Euro zehn.',
    ],
    words: [
      { term: 'ich möchte', means: 'I would like', say: 'ihh MUHH-tuh' },
      { term: 'das Brot', means: 'the loaf, bread', say: 'dahs BROHT' },
      { term: 'das Brötchen', means: 'the roll', say: 'dahs BRUHT-hhen' },
      { term: 'die Brezel', means: 'the pretzel', say: 'dee BRAY-tsel' },
      { term: 'der Kuchen', means: 'the cake', say: 'dair KOO-khen' },
      { term: 'der Kaffee', means: 'the coffee', say: 'dair KAH-fay' },
      { term: 'der Tee', means: 'the tea', say: 'dair TAY' },
      { term: 'die Milch', means: 'the milk', say: 'dee MILHH' },
      { term: 'der Käse', means: 'the cheese', say: 'dair KAY-zuh' },
      { term: 'Was darf es sein?', means: 'what will it be?', say: 'vahs DAHRF es ZINE' },
      { term: 'Sonst noch etwas?', means: 'anything else?', say: 'zonst nokh ET-vahs' },
      { term: 'Das ist alles.', means: 'that is all', say: 'dahs ist AH-less' },
      { term: 'Das macht…', means: 'that comes to…', say: 'dahs MAHKHT' },
    ],
    homework: {
      deed: 'Write five German orders with the right article for each item',
      how: 'Find a German bakery or café menu online, or use the list from today. Pick five items. For each, write a full order, Ich möchte …, with the right ein, eine or einen. Look up each noun’s gender in DWDS if unsure. Then say all five aloud as if at the counter.',
      link: 'https://www.dwds.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'germ102-3',
    title: 'Wie spät ist es? Halb drei, days and the week',
    minutes: 14,
    goals: [
      'Tell the time on the hour, the quarter hour and the half hour',
      'Say halb drei correctly: 2:30, not 3:30',
      'Name the days of the week, and say “on Monday” and “at three”',
    ],
    steps: [
      {
        say: 'Guten Tag! A train conductor’s daughter has to teach the time. Today you read a clock in German, and I promise only one thing is tricky.',
        board: {
          title: 'GERM 102 · Lesson 3: Wie spät ist es?',
          lines: [
            'The time on the hour and the quarter',
            'The tricky one: halb drei',
            'The 24-hour clock of timetables',
            'Days of the week, am Montag',
          ],
        },
      },
      {
        say: 'To ask the time, say Wie spät ist es? or Wie viel Uhr ist es? Uhr is “o’clock” and also “clock.” On the hour, it is Es ist drei Uhr.',
        board: {
          title: 'On the hour and the quarter',
          lines: [
            'Wie spät ist es? · Wie viel Uhr ist es?',
            '3:00 Es ist drei Uhr. (1:00 is ein Uhr)',
            '3:10 zehn nach drei · 3:15 Viertel nach drei',
            '3:45 Viertel vor vier · 3:50 zehn vor vier',
            'nach = past, vor = to, before',
          ],
        },
      },
      { phrase: { text: 'Wie spät ist es?', say: 'vee SHPAYT ist ess', means: 'What time is it?' } },
      { phrase: { text: 'Es ist Viertel nach vier.', say: 'ess ist FEER-tel nahkh FEER', means: 'It is a quarter past four.' } },
      { say: 'Note it is ein Uhr, not eins Uhr, for one o’clock. And Viertel is “quarter.” In some regions Viertel vier means 3:15, but nach is always safe.' },
      {
        say: 'Now the tricky one. Halb means “half,” but German counts toward the NEXT hour. Halb drei is half an hour on the way to three, which is 2:30.',
        board: {
          title: 'Halb: toward the next hour',
          lines: [
            'halb drei = 2:30 (half of the way to three)',
            'halb vier = 3:30 · halb acht = 7:30',
            'Rule: halb + the NEXT hour',
            'Es ist halb drei. Es ist halb neun.',
            'Never halb nach: just halb',
          ],
        },
      },
      { say: 'Do it in two steps. First find the next hour, then put halb in front of it. For 2:30 the next hour is three, so halb drei.' },
      { speak: { text: 'Es ist halb drei.', say: 'ess ist HAHLP DRY', means: 'It is 2:30.' } },
      {
        check: {
          ask: 'What time is “halb acht”?',
          replies: ['8:30', '7:30', '7:45'],
          right: 1,
          why: 'Halb acht is half toward eight, so 7:30. Say “half of the eighth hour” and it clicks.',
        },
      },
      { say: 'Trains do not do this. At stations, in schedules and on the radio, Germans use the 24-hour clock: vierzehn Uhr dreißig is 14:30, 2:30 p.m.' },
      { say: 'Other minutes work with nach and vor: zwanzig nach drei is 3:20, zwanzig vor vier is 3:40. Near the half, Germans say fünf vor halb vier for 3:25.' },
      { phrase: { text: 'Um wie viel Uhr? Um acht Uhr.', say: 'oom vee FEEL OOR? oom AHKHT OOR', means: 'At what time? At eight o’clock.' } },
      { say: 'Um is for the clock and am is for the day. Um halb neun is at 8:30, and am Montag is on Monday. Um plus a time, am plus a day.' },
      {
        lab: {
          title: 'Reading the departures board',
          at: 2,
          intro: 'Come over to the ticket window. Herr Petersen has the departures board and the station clock. Read the times with him.',
          steps: [
            { do: 'Read the station clock', see: 'The hands stand at half past two. Herr Petersen says: “Es ist halb drei.” Half of the way to three: 2:30.' },
            {
              do: 'He says: “Es ist Viertel vor fünf.”',
              ask: 'What time is it?',
              replies: ['4:45', '4:15', '5:15'],
              right: 0,
              why: 'Viertel vor fünf is a quarter to five: 4:45. Viertel nach vier would be 4:15.',
            },
            {
              do: 'Read the board: “Hamburg, 14:30, Gleis 3”',
              ask: 'How does he say 14:30 for the timetable?',
              replies: ['dreißig vor vierzehn', 'vierzig Uhr drei', 'vierzehn Uhr dreißig'],
              right: 2,
              why: 'Official times are said as plain numbers: vierzehn Uhr dreißig. Spoken time would also work, halb drei, but a timetable uses the 24-hour form.',
            },
            {
              do: 'Your class starts at halb neun',
              ask: 'When is that?',
              replies: ['9:30', '8:30', '8:15'],
              right: 1,
              why: 'Halb neun is half toward nine: 8:30.',
            },
            {
              do: 'He says: “Am Samstag um zehn Uhr zwanzig.”',
              ask: 'What does “am Samstag” mean?',
              replies: ['on Saturday', 'every Saturday', 'last Saturday'],
              right: 0,
              why: 'Am plus a day means “on” that day: on Saturday. Every Saturday is samstags.',
            },
          ],
          record: 'Write the times of three things you do today in German, in both spoken and 24-hour form.',
          after: 'Pünktlich! That is the kind of precision a railway runs on.',
        },
      },
      {
        say: 'Now the days. All seven are masculine, so der Montag. And “on Monday” is am Montag. The week starts on Monday in German calendars.',
        board: {
          title: 'Die Wochentage',
          lines: [
            'Montag · Dienstag · Mittwoch · Donnerstag',
            'Freitag · Samstag · Sonntag',
            'am Montag = on Monday · montags = every Monday',
            'heute = today · morgen = tomorrow · gestern = yesterday',
            'Samstag is also called Sonnabend in the north and east',
          ],
        },
      },
      { phrase: { text: 'Heute ist Montag.', say: 'HOY-tuh ist MOHN-tahk', means: 'Today is Monday.' } },
      { phrase: { text: 'am Wochenende', say: 'ahm VOKH-en-en-duh', means: 'on the weekend' } },
      { speak: { text: 'Welcher Tag ist heute?', say: 'VEL-hhuh TAHK ist HOY-tuh', means: 'What day is it today?' } },
      { speak: { text: 'Es ist Viertel vor acht.', say: 'ess ist FEER-tel for AHKHT', means: 'It is a quarter to eight.' } },
      { say: 'Names help you remember. Mittwoch literally means “mid-week,” and Donnerstag is named for Donar, the German form of Thor, the thunder god.' },
      { say: 'Parts of the day are nouns too: der Morgen, der Mittag (noon), der Nachmittag, der Abend, die Nacht. Mitternacht is midnight.' },
      { say: 'The days of the week are capitalized, because they are nouns. Words like heute and morgen are not nouns here, so they are lowercase.' },
      {
        check: {
          ask: 'How do you say 5:45?',
          replies: ['Viertel vor sechs', 'Viertel nach fünf', 'halb fünf'],
          right: 0,
          why: 'It is a quarter before six: Viertel vor sechs. Viertel nach fünf is 5:15, and halb fünf is 4:30.',
        },
      },
      {
        check: {
          ask: 'Heute ist Montag. Morgen ist …',
          replies: ['Sonntag', 'Mittwoch', 'Dienstag'],
          right: 2,
          why: 'The day after Monday is Dienstag, Tuesday. Mittwoch is Wednesday, the middle of the week, and Sonntag is Sunday.',
        },
      },
      { translate: { ask: 'Write in German: It is half past six.', accept: ['Es ist halb sieben.', 'es ist halb sieben'], hint: 'Halb plus the NEXT hour.' } },
      { translate: { ask: 'Write in German: It is a quarter to three.', accept: ['Es ist Viertel vor drei.', 'es ist viertel vor drei'], hint: 'Es ist Viertel … drei.' } },
      { translate: { ask: 'Write in German: on Friday', accept: ['am Freitag', 'am freitag'], hint: 'Am plus the day.' } },
      {
        listen: {
          text: 'Es ist halb neun.',
          ask: 'What time was it?',
          replies: ['9:30', '8:30', '8:45'],
          right: 1,
          why: 'Halb neun is half toward nine: 8:30. If you heard 9:30, you counted from nine instead of toward it.',
        },
      },
      {
        note: {
          prompt: 'Write your week in German: three things you do on three different days, with the time.',
          example: 'Am Montag um halb neun: Unterricht. Am Freitag um 18 Uhr: Training.',
        },
      },
      { pause: 'Fragen? Any questions about the time? Halb is the one that surprises everyone. Ask me.' },
    ],
    recap: [
      'Wie spät ist es? Es ist drei Uhr, zehn nach drei, Viertel nach drei, Viertel vor vier.',
      'Halb counts toward the next hour: halb drei is 2:30, halb acht is 7:30.',
      'Timetables use the 24-hour clock: vierzehn Uhr dreißig is 14:30.',
      'The days are masculine: der Montag, and am Montag means on Monday. Heute, morgen, gestern are today, tomorrow, yesterday.',
    ],
    words: [
      { term: 'Wie spät ist es?', means: 'what time is it?', say: 'vee SHPAYT ist ess' },
      { term: 'die Uhr', means: 'the clock; o’clock', say: 'dee OOR' },
      { term: 'halb', means: 'half (toward the next hour)', say: 'HAHLP' },
      { term: 'das Viertel', means: 'the quarter', say: 'dahs FEER-tel' },
      { term: 'nach, vor', means: 'past, to (before)', say: 'NAHKH, FOR' },
      { term: 'Um wie viel Uhr?', means: 'at what time?', say: 'oom vee FEEL OOR' },
      { term: 'der Montag', means: 'Monday', say: 'dair MOHN-tahk' },
      { term: 'der Mittwoch', means: 'Wednesday', say: 'dair MIT-vokh' },
      { term: 'der Freitag', means: 'Friday', say: 'dair FRY-tahk' },
      { term: 'der Samstag', means: 'Saturday', say: 'dair ZAHMS-tahk' },
      { term: 'der Sonntag', means: 'Sunday', say: 'dair ZON-tahk' },
      { term: 'heute, morgen', means: 'today, tomorrow', say: 'HOY-tuh, MOR-gen' },
      { term: 'das Wochenende', means: 'the weekend', say: 'dahs VOKH-en-en-duh' },
    ],
    homework: {
      deed: 'Say the time in German five times today and write your week in German',
      how: 'Five times today, look at a clock and say the time aloud in German, both spoken and 24-hour. Then write your week, one thing for each day, with the day and the time: Am Dienstag um halb drei … Check your halb times by asking whether you counted toward the next hour.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'germ102-4',
    title: 'Mein Tag: verb second, and aufstehen',
    minutes: 14,
    goals: [
      'Build a statement with the verb in second place, whatever comes first',
      'Use a verb that splits in two, like aufstehen: ich stehe auf',
      'Ask yes-or-no questions and questions with wann, wo and was',
    ],
    steps: [
      {
        say: 'Guten Tag! Today you put it all together and describe your day. And you learn the single most important rule of German word order.',
        board: {
          title: 'GERM 102 · Lesson 4: Mein Tag',
          lines: [
            'Verb second: the rule for statements',
            'Verbs that split: ich stehe auf',
            'Questions: verb first, or wann, wo, was',
            'Your day, from morning to night',
          ],
        },
      },
      {
        say: 'Here is the rule. In a German statement, the conjugated verb is always the second idea. The first idea can be almost anything.',
        board: {
          title: 'The verb comes second',
          lines: [
            'Ich lerne heute Deutsch.',
            'Heute lerne ich Deutsch.',
            'Deutsch lerne ich heute.',
            'Same meaning, the verb stays in place two.',
            'Position one can be a word, or a whole phrase.',
          ],
        },
      },
      { say: 'Say it three ways: Ich lerne heute Deutsch. Heute lerne ich Deutsch. Deutsch lerne ich heute. Same facts, and the verb is second in all three.' },
      { say: 'Notice what moves and what does not. The subject can follow the verb, but the verb stays second. Heute lerne ich, not heute ich lerne.' },
      {
        say: 'First you need the verb endings, which you already know. Regular verbs: ich -e, du -st, er -t. Stems ending in t or d add an extra e: du arbeitest.',
        board: {
          title: 'Present tense, regular',
          lines: [
            'lernen: ich lerne · du lernst · er lernt',
            'wir lernen · ihr lernt · sie / Sie lernen',
            'arbeiten: du arbeitest · er arbeitet',
            'A few change their vowel: essen → du isst, er isst',
            'schlafen → du schläfst · lesen → du liest',
          ],
        },
      },
      { phrase: { text: 'Heute lerne ich Deutsch.', say: 'HOY-tuh LAIR-nuh ihh DOYTCH', means: 'Today I am learning German.' } },
      { say: 'Why move something to the front? For flow and emphasis. Putting the time first, as in Um sieben Uhr lerne ich Deutsch, sounds very natural.' },
      { phrase: { text: 'Am Abend lese ich ein Buch.', say: 'ahm AH-bent LAY-zuh ihh ine BOOKH', means: 'In the evening I read a book.' } },
      {
        check: {
          ask: 'Which sentence puts the verb in the right place?',
          replies: ['Heute ich lerne Deutsch.', 'Heute lerne Deutsch ich.', 'Heute lerne ich Deutsch.'],
          right: 2,
          why: 'The verb must be the second idea. Heute is the first, so lerne comes next, and then ich.',
        },
      },
      {
        say: 'Now a verb that splits in two. Aufstehen, “to get up,” has a front piece, auf, that jumps to the very end of the sentence.',
        board: {
          title: 'Splitting verbs: aufstehen',
          lines: [
            'aufstehen: ich stehe … auf',
            'Ich stehe um sieben Uhr auf.',
            'Um sieben Uhr stehe ich auf.',
            'einkaufen: ich kaufe ein · anrufen: ich rufe meine Mutter an',
            'The verb is second, and the front piece goes last.',
          ],
        },
      },
      { say: 'Not every verb splits. Frühstücken, to eat breakfast, does not: ich frühstücke um acht. In the dictionary a splitting verb is marked “trennbar.”' },
      { say: 'A tip: look for a little front piece such as auf-, ein- or an-. Those usually split. The prefixes be-, ver-, ent- and er- never do.' },
      { speak: { text: 'Ich stehe um sieben Uhr auf.', say: 'ihh SHTAY-uh oom ZEE-ben OOR owf', means: 'I get up at seven o’clock.' } },
      { speak: { text: 'Um acht Uhr frühstücke ich.', say: 'oom AHKHT OOR FREW-shtew-kuh ihh', means: 'At eight o’clock I have breakfast.' } },
      {
        check: {
          ask: 'Fill the gap: “Er ___ um acht Uhr auf.”',
          replies: ['aufsteht', 'steht', 'stehst', 'stehen'],
          right: 1,
          why: 'Er takes steht, and the front piece auf goes to the end: er steht um acht Uhr auf.',
        },
      },
      { say: 'A good habit when you write: find the verb, put it second, then fill in the rest around it. Do it for every sentence until it is automatic.' },
      {
        lab: {
          title: 'Building the sentence with cards',
          at: 0,
          intro: 'Come over to the demonstration table. I have word cards for a morning. Let us build and rebuild the sentence.',
          steps: [
            { do: 'Lay out: ich / stehe / um sieben Uhr / auf', see: 'The sentence reads: Ich stehe um sieben Uhr auf. The verb is in slot two, and the front piece, auf, sits at the very end.' },
            {
              do: 'Move “um sieben Uhr” to the front',
              ask: 'Where does “ich” go now?',
              replies: ['Before the verb: Um sieben Uhr ich stehe auf', 'After the verb: Um sieben Uhr stehe ich auf', 'At the end: Um sieben Uhr stehe auf ich'],
              right: 1,
              why: 'The verb must stay second. Um sieben Uhr is the first idea, stehe is next, then ich, and auf stays last.',
            },
            {
              do: 'Make a question: “Wann …?”',
              ask: 'Which is right?',
              replies: ['Wann stehst du auf?', 'Wann du stehst auf?', 'Wann stehe du auf?'],
              right: 0,
              why: 'A question word takes position one, and the verb is still second. Du goes with stehst, and auf waits at the end.',
            },
            {
              do: 'Make a yes-or-no question',
              ask: 'Which one starts with the verb?',
              replies: ['Wann stehst du auf?', 'Stehst du früh auf?', 'Du stehst früh auf.'],
              right: 1,
              why: 'A yes-or-no question puts the verb first: Stehst du früh auf? Wann starts a question with a question word.',
            },
          ],
          record: 'Write your morning in five German sentences. Start two of them with something other than ich.',
          after: 'Ausgezeichnet. You can now move the pieces of a German sentence around and keep the verb in place.',
        },
      },
      {
        say: 'Questions have two shapes. A yes-or-no question puts the verb first. A question with wann, wo, was or wie puts that word first and the verb second.',
        board: {
          title: 'Questions',
          lines: [
            'Yes or no: verb first. Stehst du früh auf?',
            'wann = when · wo = where · was = what · wie = how',
            'Wann stehst du auf? · Was machst du heute?',
            'Wo wohnst du? · Wie heißt du?',
            'und, aber, oder take no slot: Ich lerne, und ich arbeite.',
          ],
        },
      },
      { say: 'Use zuerst, dann and danach for “first, then, after that.” And immer, oft, manchmal, nie: always, often, sometimes, never.' },
      { phrase: { text: 'Zuerst stehe ich auf. Dann frühstücke ich.', say: 'tsoo-AIRST SHTAY-uh ihh OWF. dahn FREW-shtew-kuh ihh', means: 'First I get up. Then I have breakfast.' } },
      { phrase: { text: 'Wann stehst du auf?', say: 'vahn SHTAYST doo OWF', means: 'When do you get up?' } },
      { speak: { text: 'Ich stehe früh auf.', say: 'ihh SHTAY-uh FREW owf', means: 'I get up early.' } },
      {
        check: {
          ask: 'Which is the correct “du” form of schlafen (to sleep)?',
          replies: ['schläfst', 'schlafst', 'schlafen', 'schläfen'],
          right: 0,
          why: 'Schlafen is one of the verbs that takes an umlaut with du and er: du schläfst, er schläft.',
        },
      },
      { translate: { ask: 'Write in German: I get up at seven.', accept: ['Ich stehe um sieben auf.', 'ich stehe um sieben auf', 'ich stehe um sieben uhr auf', 'um sieben stehe ich auf', 'um sieben uhr stehe ich auf', 'ich stehe um 7 uhr auf'], hint: 'The verb is stehe, and auf goes at the very end.' } },
      { translate: { ask: 'Write in German, starting with “Heute”: Today I am learning German.', accept: ['Heute lerne ich Deutsch.', 'heute lerne ich deutsch'], hint: 'Verb second: Heute lerne …' } },
      {
        listen: {
          text: 'Am Abend esse ich Brot und Käse.',
          ask: 'What does the speaker eat in the evening?',
          replies: ['Bread and cheese', 'Cake and coffee', 'Rolls and milk'],
          right: 0,
          why: 'Esse ich Brot und Käse: I eat bread and cheese. You heard words from the bakery lesson.',
        },
      },
      {
        explain: {
          ask: 'Explain the verb-second rule, and what happens to the front piece of a splitting verb like aufstehen.',
          look: ['second', 'auf', 'end'],
          model: 'In a German statement the verb is always the second idea, whatever comes first. With aufstehen the verb stays second and the front piece, auf, goes to the end: ich stehe um sieben auf.',
        },
      },
      { pause: 'Fragen? Any questions about word order? If verb second feels natural now, the rest of German gets easier. Ask me.' },
    ],
    recap: [
      'In a statement the verb is the second idea. If something else comes first, the subject moves behind the verb.',
      'A splitting verb sends its front piece to the end: ich stehe um sieben Uhr auf.',
      'Yes-or-no questions start with the verb; wann, wo, was and wie questions put that word first and the verb second.',
      'Some verbs change their vowel with du and er: du isst, du schläfst, du liest.',
    ],
    words: [
      { term: 'aufstehen', means: 'to get up', say: 'OWF-shtay-en' },
      { term: 'frühstücken', means: 'to eat breakfast', say: 'FREW-shtew-ken' },
      { term: 'lernen', means: 'to learn, to study', say: 'LAIR-nen' },
      { term: 'arbeiten', means: 'to work', say: 'AR-by-ten' },
      { term: 'essen', means: 'to eat', say: 'ES-sen' },
      { term: 'schlafen', means: 'to sleep', say: 'SHLAH-fen' },
      { term: 'wann', means: 'when', say: 'VAHN' },
      { term: 'zuerst, dann', means: 'first, then', say: 'tsoo-AIRST, DAHN' },
      { term: 'immer, oft', means: 'always, often', say: 'IM-muh, OFT' },
      { term: 'manchmal, nie', means: 'sometimes, never', say: 'MAHNHH-mahl, NEE' },
      { term: 'früh, spät', means: 'early, late', say: 'FREW, SHPAYT' },
      { term: 'der Morgen, der Abend', means: 'the morning, the evening', say: 'dair MOR-gen, dair AH-bent' },
      { term: 'der Tag', means: 'the day', say: 'dair TAHK' },
    ],
    homework: {
      deed: 'Write and say your day in ten German sentences',
      how: 'Write ten sentences about a normal day: when you get up, eat, work or study, and go to bed. Use at least two splitting verbs and begin at least three sentences with a time instead of ich. Check that every verb is second, then say all ten aloud. Add two questions you would ask a friend.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which article goes with “das Mädchen” (the girl), and why?',
    replies: ['die, because she is female', 'der, because it is a person', 'das, because -chen words are neuter', 'das, because all nouns for children are neuter'],
    right: 2,
    why: 'Words ending in -chen are always das, whatever they name. That is why a girl is neuter: das Mädchen.',
  },
  {
    ask: 'Choose the correct sentence: “___ Bruder heißt Max.”',
    replies: ['Mein', 'Meine', 'Meinen', 'Meins'],
    right: 0,
    why: 'Bruder is masculine, and here it is the subject, so mein Bruder. Meinen would be the accusative, as in ich habe meinen Bruder.',
  },
  {
    ask: 'Your friend asks if you have siblings. Which is a correct answer?',
    replies: ['Ja, ich hast zwei Brüder.', 'Ja, ich habe zwei Brüder.', 'Ja, ich habt zwei Brüder.', 'Ja, ich haben zwei Brüder.'],
    right: 1,
    why: 'Ich takes habe. Hast goes with du, habt with ihr, and haben with wir, sie and Sie.',
  },
  {
    ask: 'You order at the bakery. Which sentence is correct?',
    replies: ['Ich möchte eine Brötchen.', 'Ich möchte ein Kaffee.', 'Ich möchte einen Brezel.', 'Ich möchte einen Kaffee.'],
    right: 3,
    why: 'Der Kaffee is masculine, so the accusative is einen. Das Brötchen takes ein, and die Brezel takes eine.',
  },
  {
    ask: 'Which noun phrase looks exactly the same as the object (accusative) as it does as the subject?',
    replies: ['der Saft', 'ein Kuchen', 'die Milch', 'mein Tee'],
    right: 2,
    why: 'Only masculine phrases change: der Saft, ein Kuchen and mein Tee become den, einen and meinen. Die Milch is feminine and stays.',
  },
  {
    ask: 'What time is “halb sieben”?',
    replies: ['6:30', '7:30', '6:45', '7:15'],
    right: 0,
    why: 'Halb counts toward the next hour, so halb sieben is half of the way to seven: 6:30.',
  },
  {
    ask: 'The schedule says “fünfzehn Uhr zehn.” What time is that?',
    replies: ['5:10 a.m.', '3:10 a.m.', '5:10 p.m.', '3:10 p.m.'],
    right: 3,
    why: 'Fünfzehn is 15, and on the 24-hour clock 15:10 is 3:10 p.m.',
  },
  {
    ask: 'Today is Wednesday. You say, “Der Zug fährt ___ Freitag.” Which word means “on”?',
    replies: ['im', 'am', 'um', 'an der'],
    right: 1,
    why: 'Am plus a day means “on” that day: am Freitag. Um is for the time of day, as in um acht Uhr.',
  },
  {
    ask: 'Which statement has the verb in the right place?',
    replies: ['Am Abend lese ich ein Buch.', 'Am Abend ich lese ein Buch.', 'Am Abend ein Buch lese ich.', 'Ich ein Buch am Abend lese.'],
    right: 0,
    why: 'The verb must be the second idea. “Am Abend” is the first idea, so lese comes next and then ich.',
  },
  {
    ask: 'How do you say “I get up at six” with the verb aufstehen?',
    replies: ['Ich aufstehe um sechs.', 'Ich auf stehe um sechs.', 'Ich stehe um sechs auf.', 'Ich stehe auf um sechs Uhr auf.'],
    right: 2,
    why: 'The verb stehe stays second and the front piece auf goes to the end: Ich stehe um sechs auf.',
  },
];
