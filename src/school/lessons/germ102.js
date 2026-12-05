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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'germ102-5',
    title: 'Practice: whose family? Plurals and possessives',
    minutes: 13,
    goals: [
      'Choose mein, dein, sein or ihr, and give it the right ending',
      'Form and say the common plurals, learning each one with its noun',
      'Describe a family with ages in a short, correct paragraph',
    ],
    steps: [
      {
        say: 'Guten Tag! In unit one you learned the pieces. In this unit you use them on harder material until you are sure. Today: other people’s families.',
        board: {
          title: 'GERM 102 · Lesson 5: Practice',
          lines: [
            'Whose is it? mein, dein, sein, ihr',
            'Plurals: learn them with the noun',
            'Ages: Er ist neunzehn Jahre alt',
            'Two decisions: the owner, the noun',
          ],
        },
      },
      {
        say: 'Possessives take the endings of ein. Dein is “your,” sein is “his,” ihr is “her.” You already know mein: mein Bruder, meine Schwester, meine Eltern.',
        board: {
          title: 'Whose?',
          lines: [
            'ich → mein · du → dein · er → sein · sie → ihr',
            'der Bruder: mein · dein · sein · ihr Bruder',
            'die Schwester: meine · deine · seine · ihre',
            'das Kind: mein · dein · sein · ihr Kind',
            'plural: meine · deine · seine · ihre Eltern',
          ],
        },
      },
      { say: 'Two decisions, every time. The owner picks the stem: Lena owns, so ihr. The thing owned picks the ending.' },
      { say: 'Bruder is masculine, so it is ihr Bruder. Schwester is feminine, so it is ihre Schwester. Say both decisions aloud while you build it.' },
      { say: 'Anna has a sister: ihre Schwester. Tom has a sister: seine Schwester. Same noun, same ending. Only the owner changes. Never mix the two decisions.' },
      { phrase: { text: 'Das ist meine Schwester. Sie heißt Lena.', say: 'dahs ist MY-nuh SHVES-tuh. zee HYST LAY-nah', means: 'This is my sister. She is called Lena.' } },
      { phrase: { text: 'Wie alt ist dein Bruder?', say: 'vee AHLT ist dine BROO-duh', means: 'How old is your brother?' } },
      { phrase: { text: 'Er ist neunzehn Jahre alt.', say: 'air ist NOYN-tsayn YAH-ruh AHLT', means: 'He is nineteen years old.' } },
      { say: 'Mind the verb. English says “he is nineteen,” and German does too: er ist neunzehn Jahre alt. Never er hat. Haben is for owning, and sein is for age.' },
      { say: 'Numbers help here. Thirteen to nineteen end in -zehn: dreizehn, vierzehn, fünfzehn. Twenty is zwanzig, and 21 is einundzwanzig.' },
      {
        say: 'Now plurals. There is no single rule, but there are patterns. Learn each plural together with its noun, the way you learned the article.',
        board: {
          title: 'Plural patterns',
          lines: [
            '-e or ¨e: der Hund → die Hunde · der Sohn → die Söhne',
            '¨ only: der Bruder → die Brüder · der Vater → die Väter',
            '-n or -en: die Schwester → -n · die Frau → die Frauen',
            '-er or ¨er: das Kind → die Kinder · der Mann → die Männer',
            '-s: die Oma → die Omas · das Auto → die Autos',
          ],
        },
      },
      { say: 'Most feminine nouns add -n or -en, but not all. Die Mutter becomes die Mütter and die Tochter becomes die Töchter. Learn the plural with the noun.' },
      {
        check: {
          ask: 'What is the plural of “die Tochter” (the daughter)?',
          replies: ['die Tochtern', 'die Töchter', 'die Tochters'],
          right: 1,
          why: 'Tochter takes an umlaut and nothing else: die Töchter. Like Mutter, it is one of the feminine nouns that does not add -n.',
        },
      },
      { say: 'Worked case. Read: “Das ist Lena. Sie hat einen Bruder und zwei Schwestern. Ihr Bruder ist neunzehn.” Why ihr, and why no ending?' },
      { say: 'Ihr, because Lena is a woman. No ending, because der Bruder is masculine and it is the subject. Her sisters would be ihre Schwestern, with the -e.' },
      {
        check: {
          ask: 'Tom has a mother. Fill the gap: “___ Mutter heißt Eva.”',
          replies: ['Sein', 'Seine', 'Ihre'],
          right: 1,
          why: 'Tom is a man, so the stem is sein. Mutter is feminine, so it takes the -e: seine Mutter. Ihre would mean her mother.',
        },
      },
      {
        say: 'After haben, a masculine possessive takes -en, the accusative you know. Feminine, neuter and plural do not change. Check the gender first.',
        board: {
          title: 'Possessive and accusative',
          lines: [
            'Ich habe meinen Schlüssel. (der Schlüssel: m)',
            'Hast du deinen Ausweis? (der Ausweis: m)',
            'Ich habe meine Tasche. (die Tasche: f)',
            'Er hat sein Handy. (das Handy: n)',
            'Sie hat ihren Bruder und ihre Schwester.',
          ],
        },
      },
      { phrase: { text: 'Das sind meine Eltern.', say: 'dahs ZINT MY-nuh EL-tuhn', means: 'These are my parents.' } },
      { speak: { text: 'Ich habe meinen Schlüssel.', say: 'ihh HAH-buh MY-nen SHLEW-sel', means: 'I have my key.' } },
      { speak: { text: 'Meine Schwester ist zwölf Jahre alt.', say: 'MY-nuh SHVES-tuh ist TSVUHLF YAH-ruh AHLT', means: 'My sister is twelve years old.' } },
      { speak: { text: 'Seine Eltern heißen Anna und Paul.', say: 'ZY-nuh EL-tuhn HY-sen AH-nah oont POWL', means: 'His parents are called Anna and Paul.' } },
      {
        check: {
          ask: 'Complete the sentence: “Mein Bruder ___ zwanzig Jahre alt.”',
          replies: ['hat', 'habe', 'ist'],
          right: 2,
          why: 'Age uses sein, not haben: er ist zwanzig Jahre alt. “Er hat zwanzig Jahre” is an English habit carried into German.',
        },
      },
      {
        lab: {
          title: 'Family cards: whose and how many',
          at: 0,
          intro: 'Come over to the demonstration table. The photo cards are back. This time every card needs a possessive. Take them one at a time.',
          steps: [
            { do: 'Pick up the card of Lena and her brother', see: 'It reads: Das sind Lena und ihr Bruder Jan. Lena owns, Bruder is masculine: ihr Bruder, no ending.' },
            {
              do: 'Jan points at his mother on the card',
              ask: 'What does Jan say?',
              replies: ['Das ist ihre Mutter.', 'Das ist seine Mutter.', 'Das ist sein Mutter.'],
              right: 1,
              why: 'Jan is a man, so sein. Mutter is feminine, so seine Mutter. Sein Mutter has the wrong ending, and ihre would be a woman’s.',
            },
            {
              do: 'Count the brothers on the card of Jan’s cousin',
              ask: 'There are three of them. Which plural fits: “Er hat drei ___.”?',
              replies: ['Bruders', 'Brüder', 'Brudern'],
              right: 1,
              why: 'Bruder takes an umlaut and no ending: die Brüder. Bruders and Brudern are not German plurals.',
            },
            {
              do: 'Read the label: “Ich habe ___ Ausweis.”',
              ask: 'Which word fits?',
              replies: ['mein', 'meinen', 'meine'],
              right: 1,
              why: 'Der Ausweis is masculine and it is the thing I have: accusative. Mein becomes meinen.',
            },
            {
              do: 'Read the label: “Ich habe ___ Tasche.”',
              ask: 'Which word fits?',
              replies: ['meinen', 'mein', 'meine'],
              right: 2,
              why: 'Die Tasche is feminine, and feminine does not change in the accusative: meine Tasche.',
            },
          ],
          record: 'Write four sentences about people in your own family. Use sein or ihr in two of them.',
          after: 'Sehr gut. You made two decisions for every card, owner and gender, and kept them apart. That is the whole skill.',
        },
      },
      { translate: { ask: 'Write in German: his sister', accept: ['seine Schwester', 'seine schwester'], hint: 'The owner is a man. The noun is feminine.' } },
      { translate: { ask: 'Write in German: I have my key.', accept: ['Ich habe meinen Schlüssel.', 'ich habe meinen schlüssel', 'ich habe meinen schluessel'], hint: 'Der Schlüssel is masculine, and it is what you have.' } },
      { translate: { ask: 'Write in German: She is nineteen years old.', accept: ['Sie ist neunzehn Jahre alt.', 'sie ist neunzehn jahre alt', 'sie ist neunzehn'], hint: 'Sie ist … Not haben.' } },
      {
        listen: {
          text: 'Das ist mein Bruder Jan. Er ist neunzehn, und seine Schwester ist zwölf.',
          ask: 'How old is his sister?',
          replies: ['Nineteen', 'Twelve', 'Two'],
          right: 1,
          why: 'Seine Schwester ist zwölf: twelve. Neunzehn is nineteen, and that is Jan’s age.',
        },
      },
      {
        explain: {
          ask: 'Explain how you decide between sein and ihr, and then between sein and seine.',
          look: ['owner', 'noun', 'gender'],
          model: 'The owner decides the stem: a man owns, so sein; a woman owns, so ihr. The thing owned decides the ending: a feminine or plural noun takes -e, as in seine Schwester.',
        },
      },
      { pause: 'Fragen? Any questions about possessives or plurals? Ask me now. They show up in every sentence you will speak.' },
    ],
    recap: [
      'Mein, dein, sein, ihr: the owner picks the stem, the noun picks the ending (seine Schwester, ihr Bruder, meine Eltern).',
      'After haben a masculine possessive takes -en: ich habe meinen Schlüssel. Feminine, neuter and plural do not change.',
      'Learn each plural with its noun: die Söhne, die Brüder, die Schwestern, die Kinder, die Omas.',
      'Age uses sein: er ist neunzehn Jahre alt. Never er hat.',
    ],
    words: [
      { term: 'dein, deine', means: 'your', say: 'DINE, DY-nuh' },
      { term: 'sein, seine', means: 'his', say: 'ZINE, ZY-nuh' },
      { term: 'ihr, ihre', means: 'her', say: 'EER, EE-ruh' },
      { term: 'wie alt', means: 'how old', say: 'vee AHLT' },
      { term: 'das Jahr', means: 'the year', say: 'dahs YAHR' },
      { term: 'der Schlüssel', means: 'the key', say: 'dair SHLEW-sel' },
      { term: 'der Ausweis', means: 'the ID card', say: 'dair OWS-vice' },
      { term: 'die Tasche', means: 'the bag', say: 'dee TAH-shuh' },
      { term: 'das Handy', means: 'the cell phone', say: 'dahs HEN-dee' },
      { term: 'der Mann, die Frau', means: 'the man, the woman', say: 'dair MAHN, dee FROW' },
    ],
    homework: {
      deed: 'Write a short German paragraph about a friend’s family, with ages',
      how: '1. Pick a friend, a neighbor or a family from a TV show. 2. Write six to eight sentences in German: who is in the family, how old each person is, and one sentence with a masculine noun after haben. 3. Underline every sein, ihr and ending. 4. Look up each plural in DWDS. 5. Read the paragraph aloud once and keep it.',
      link: 'https://www.dwds.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'germ102-6',
    title: 'Practice: amounts, prices and ordering for a group',
    minutes: 14,
    goals: [
      'Order amounts: eine Tasse Kaffee, zwei Stück Kuchen, zweihundert Gramm Käse',
      'Read prices aloud and add up an order',
      'Order for a group with wir möchten, ich nehme and the right accusative',
    ],
    steps: [
      {
        say: 'Guten Morgen! In unit one you ordered one thing for yourself. Real counters are busier: amounts, prices, a friend or two, and a bill to check.',
        board: {
          title: 'GERM 102 · Lesson 6: Practice',
          lines: [
            'Amounts: eine Tasse, ein Stück, zweihundert Gramm',
            'Ich nehme… and wir möchten…',
            'Prices: ein Euro zwanzig',
            'Hier oder zum Mitnehmen?',
          ],
        },
      },
      {
        say: 'After an amount, the thing follows with no article: eine Tasse Kaffee, ein Glas Milch, zweihundert Gramm Käse. The amount carries the count.',
        board: {
          title: 'Amounts',
          lines: [
            'eine Tasse Kaffee · zwei Tassen Tee',
            'ein Glas Wasser · eine Flasche Wasser',
            'ein Stück Kuchen · zwei Stück Kuchen',
            'zweihundert Gramm Käse · drei Scheiben Brot',
            'The thing itself has no article: Kaffee, not den Kaffee',
          ],
        },
      },
      { say: 'A pattern to copy. After a number, feminine measures take -n: zwei Tassen, drei Flaschen, vier Scheiben.' },
      { say: 'Masculine and neuter measures usually stay as they are: zwei Stück, zwei Glas, zweihundert Gramm. Only the feminine ones take -n.' },
      { phrase: { text: 'Eine Tasse Tee und zwei Stück Kuchen, bitte.', say: 'EYE-nuh TAH-suh TAY oont tsvy SHTEWK KOO-khen, BIT-tuh', means: 'A cup of tea and two pieces of cake, please.' } },
      { phrase: { text: 'Zweihundert Gramm Käse, bitte.', say: 'TSVY-hoon-dert GRAHM KAY-zuh, BIT-tuh', means: 'Two hundred grams of cheese, please.' } },
      { say: 'Now a second way to order. Ich nehme means “I will take it,” and it is accusative like möchte: ich nehme einen Kaffee, ich nehme das Brot.' },
      { say: 'Nehmen changes its vowel. It is ich nehme, du nimmst, er nimmt, wir nehmen. Compare it with essen: du isst. Both are the irregular type you know.' },
      { phrase: { text: 'Ich nehme einen Kaffee.', say: 'ihh NAY-muh EYE-nen KAH-fay', means: 'I will take a coffee.' } },
      {
        say: 'With friends, switch to wir. Wir möchten two coffees and a cake. The verb is wir möchten, and the object is still accusative.',
        board: {
          title: 'Ordering for a group',
          lines: [
            'Wir möchten zwei Tassen Kaffee und einen Kuchen.',
            'Er nimmt den Tee. Sie nimmt die Milch.',
            'Hier oder zum Mitnehmen?',
            'Zum Mitnehmen, bitte. · Hier, bitte.',
            'Mit Karte oder bar? · Bar, bitte.',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence orders two cups of coffee correctly?',
          replies: ['Ich möchte zwei Tasse Kaffee.', 'Ich möchte zwei Tassen Kaffee.', 'Ich möchte zwei Tassen Kaffees.'],
          right: 1,
          why: 'Tasse is feminine, so after a number it takes -n: zwei Tassen. The drink after the amount does not change: Kaffee.',
        },
      },
      { speak: { text: 'Wir möchten zwei Tassen Kaffee, bitte.', say: 'veer MUHH-ten tsvy TAH-sen KAH-fay, BIT-tuh', means: 'We would like two cups of coffee, please.' } },
      { speak: { text: 'Ich nehme eine Brezel und ein Brot.', say: 'ihh NAY-muh EYE-nuh BRAY-tsel oont ine BROHT', means: 'I will take a pretzel and a loaf.' } },
      { say: 'Check one thing before you speak: which words are feminine, which are masculine? Say only the ones you are sure of, and ask for help on the rest.' },
      {
        say: 'Prices are spoken like this: 1,20 is ein Euro zwanzig, and 2,80 is zwei Euro achtzig. 0,60 is sechzig Cent. German writes a comma, not a dot.',
        board: {
          title: 'Prices',
          lines: [
            '0,60 € = sechzig Cent',
            '1,20 € = ein Euro zwanzig',
            '2,80 € = zwei Euro achtzig',
            '12,90 € = zwölf Euro neunzig',
            'The comma is the decimal point; the € can come last.',
          ],
        },
      },
      { say: 'Say the euros, then the word Euro, then the cents as a plain number. You do not say the word Cent in between. Zwei Euro achtzig is clear to everyone.' },
      { say: 'To pay, you hear Das macht zusammen sieben Euro achtzig. You can hand over a ten and say Stimmt so, “keep the change.” Be sure it is what you mean.' },
      {
        solve: {
          title: 'The bill, in cents',
          prompt: 'A price list reads: Brötchen 0,60 €, Brezel 1,20 €, Kaffee 2,80 €. You order three Brötchen, eine Brezel and zwei Kaffee. What does it come to? Give the total in cents.',
          answer: 860,
          unit: 'cents',
          accept: ['8,60', '8,60 €'],
          hints: [
            'Work item by item: three Brötchen at 60 cents each, one Brezel, two coffees.',
            'Three Brötchen are 180 cents, the Brezel is 120 cents, and two coffees are 560 cents.',
            '180 + 120 + 560 is the total in cents.',
          ],
          solution: 'Three Brötchen: 3 × 60 = 180. One Brezel: 120. Two Kaffee: 2 × 280 = 560. Total 180 + 120 + 560 = 860 cents, which is 8,60 € or acht Euro sechzig.',
          after: 'Richtig: acht Euro sechzig. Check the bill before you pay, in any language.',
        },
      },
      { speak: { text: 'Das macht zusammen acht Euro sechzig.', say: 'dahs MAHKHT tsoo-ZAH-men AHKHT OY-roh ZEHHKH-tsihh', means: 'That comes to 8.60 euros altogether.' } },
      { say: 'Small bakeries in Germany often take cash only. Mit Karte oder bar? is a normal question, so keep a few coins and notes in your pocket.' },
      { phrase: { text: 'Zum Mitnehmen, bitte. Bar, bitte.', say: 'tsoom MIT-nay-men, BIT-tuh. BAHR, BIT-tuh', means: 'To take away, please. Cash, please.' } },
      {
        check: {
          ask: 'The clerk says “Das macht drei Euro fünfzig.” You hand over a five-euro note. What do you get back if you say nothing?',
          replies: ['Three euros fifty', 'One euro fifty', 'Nothing, it is a gift'],
          right: 1,
          why: 'Five minus 3.50 is 1.50. Only “Stimmt so” tells the clerk to keep the change, so say it only when you mean it.',
        },
      },
      {
        lab: {
          title: 'A table of three at the counter',
          at: 1,
          intro: 'Come to the bakery counter. Frau Meinert has three customers waiting, and you speak for all of them.',
          steps: [
            { do: 'Greet her for your group', see: 'Frau Meinert smiles: “Guten Morgen! Was darf es sein?” Three friends stand behind you, each with an order.' },
            {
              do: 'Order: two coffees and a piece of cake',
              ask: 'What do you say?',
              replies: ['Wir möchten zwei Tassen Kaffee und ein Stück Kuchen.', 'Wir möchten zwei Tasse Kaffee und einen Stück Kuchen.', 'Ich möchten zwei Tassen Kaffee und ein Stück Kuchen.'],
              right: 0,
              why: 'Wir takes möchten. Tassen is the plural of die Tasse. Stück is neuter, so ein Stück.',
            },
            {
              do: 'Your friend wants the tea, der Tee',
              ask: 'How does he say it?',
              replies: ['Ich nehme der Tee.', 'Ich nehme einen Tee.', 'Ich nimmt einen Tee.'],
              right: 1,
              why: 'Nehmen takes the accusative and ich takes nehme. Der Tee is masculine, so einen Tee. Ich nimmt mixes two forms.',
            },
            {
              do: 'She asks: “Hier oder zum Mitnehmen?”',
              ask: 'You want to take it away. What do you say?',
              replies: ['Hier, bitte.', 'Zum Mitnehmen, bitte.', 'Bar, bitte.'],
              right: 1,
              why: 'Zum Mitnehmen means to take away. Hier means here, and bar is about paying with cash.',
            },
            { do: 'Pay', see: 'She says: “Das macht zusammen elf Euro vierzig.” You answer “Mit Karte, bitte,” and the machine beeps. Everyone gets their order.' },
          ],
          record: 'Write the order for a group of three at a café, with amounts and prices.',
          after: 'Wunderbar. A group order is just single orders with wir and amounts. Next time you can do it without notes.',
        },
      },
      { translate: { ask: 'Write in German: a glass of milk', accept: ['ein Glas Milch', 'ein glas milch'], hint: 'Ein Glas … The drink has no article.' } },
      { translate: { ask: 'Write in German: We would like two cups of tea.', accept: ['Wir möchten zwei Tassen Tee.', 'wir möchten zwei tassen tee', 'wir möchten zwei tassen tee bitte', 'wir möchten zwei tassen tee, bitte'], hint: 'Wir möchten … Tasse is feminine, so it takes -n after a number.' } },
      { translate: { ask: 'Write in German: I will take the cheese.', accept: ['Ich nehme den Käse.', 'ich nehme den käse', 'ich nehme den kaese'], hint: 'Der Käse is masculine and it is what you take.' } },
      {
        listen: {
          text: 'Das macht zusammen zwölf Euro neunzig.',
          ask: 'What is the total?',
          replies: ['2.90 euros', '12.90 euros', '12.19 euros'],
          right: 1,
          why: 'Zwölf Euro neunzig is 12.90. Zwei would be two, and neunzehn would be nineteen.',
        },
      },
      {
        note: {
          prompt: 'Write your own café order for two people, with amounts, then add up its price in German words.',
          example: 'Wir möchten zwei Tassen Kaffee und ein Stück Kuchen. Das macht sieben Euro.',
        },
      },
      { pause: 'Fragen? Any questions about amounts or prices? Ask me now. Numbers are best practiced out loud.' },
    ],
    recap: [
      'After an amount the thing has no article: eine Tasse Kaffee, ein Stück Kuchen, zweihundert Gramm Käse.',
      'Feminine measures add -n after a number (zwei Tassen); Stück and Glas usually stay (zwei Stück).',
      'Ich nehme and wir möchten take the accusative: ich nehme einen Kaffee, wir möchten einen Kuchen.',
      'Prices: ein Euro zwanzig, zwei Euro achtzig. Check the bill, and say Stimmt so only to keep the change.',
    ],
    words: [
      { term: 'die Tasse', means: 'the cup', say: 'dee TAH-suh' },
      { term: 'das Glas', means: 'the glass', say: 'dahs GLAHS' },
      { term: 'die Flasche', means: 'the bottle', say: 'dee FLAH-shuh' },
      { term: 'das Stück', means: 'the piece', say: 'dahs SHTEWK' },
      { term: 'das Gramm', means: 'the gram', say: 'dahs GRAHM' },
      { term: 'die Scheibe', means: 'the slice', say: 'dee SHY-buh' },
      { term: 'nehmen', means: 'to take', say: 'NAY-men' },
      { term: 'zum Mitnehmen', means: 'to take away', say: 'tsoom MIT-nay-men' },
      { term: 'bar', means: 'in cash', say: 'BAHR' },
      { term: 'die Karte', means: 'the card', say: 'dee KAR-tuh' },
      { term: 'der Cent', means: 'the cent', say: 'dair SENT' },
      { term: 'Stimmt so.', means: 'keep the change', say: 'SHTIMT zoh' },
    ],
    homework: {
      deed: 'Plan and say a group order from a real German menu, with the total',
      how: '1. Find the menu of a real German bakery or café online. 2. Choose an order for three people: at least one drink with an amount, one food with an amount, and one item with ich nehme. 3. Write the full German sentences. 4. Add up the prices and write the total in German words. 5. Say the whole order aloud, once as if at the counter, and keep your page.',
      link: 'https://www.dwds.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'germ102-7',
    title: 'Practice: opening hours, appointments and timetables',
    minutes: 14,
    goals: [
      'Read opening hours and say them with von…bis, am and um',
      'Say the minutes near the half hour, like fünf vor halb sechs',
      'Make, accept and refuse an appointment on a given day',
    ],
    steps: [
      {
        say: 'Guten Tag! You know halb and the days. Now you use them on what Germans actually read: opening hours, appointments and train times.',
        board: {
          title: 'GERM 102 · Lesson 7: Practice',
          lines: [
            'Öffnungszeiten: von … bis',
            'Five minutes either side of halb',
            'Hast du am Dienstag Zeit?',
            'Reading a timetable: 24-hour clock',
          ],
        },
      },
      {
        say: 'Shops put their hours on the door. The word is Öffnungszeiten. You read them as days and times: Montag bis Freitag, von acht bis achtzehn Uhr.',
        board: {
          title: 'Öffnungszeiten',
          lines: [
            'Montag – Freitag: 8.00 – 18.00 Uhr',
            'Samstag: 8.00 – 13.00 Uhr',
            'Sonntag: geschlossen (Ruhetag)',
            'von acht bis achtzehn Uhr = from eight until six',
            'geöffnet = open · geschlossen = closed',
          ],
        },
      },
      { say: 'Say a range with von and bis. Montag bis Freitag, von acht bis achtzehn Uhr. On a door 18 Uhr is six in the evening, said achtzehn Uhr.' },
      { phrase: { text: 'Von Montag bis Freitag von acht bis achtzehn Uhr.', say: 'fon MOHN-tahk bis FRY-tahk fon AHKHT bis AHKH-tsayn OOR', means: 'Monday to Friday, from eight until six.' } },
      { phrase: { text: 'Am Sonntag ist die Bäckerei geschlossen.', say: 'ahm ZON-tahk ist dee beck-uh-RY guh-SHLOS-sen', means: 'On Sunday the bakery is closed.' } },
      { say: 'Ruhetag means rest day. Many small shops and restaurants close one weekday. Check before a long walk: Montag Ruhetag is very common in Germany.' },
      { say: 'Next, the minutes near half. 5:25 is five minutes before half six: fünf vor halb sechs. 5:35 is five minutes after it: fünf nach halb sechs.' },
      {
        say: 'Find the half first. Halb sechs is 5:30. Then count five before it, or five after it. Do not try the number straight away.',
        board: {
          title: 'Near the half hour',
          lines: [
            '5:25 = fünf vor halb sechs',
            '5:30 = halb sechs',
            '5:35 = fünf nach halb sechs',
            'Find halb first, then count five either way',
          ],
        },
      },
      { say: 'You will also hear the plain way: fünfundzwanzig nach fünf for 5:25. Both are right. Radio and trains use plain numbers, and friends use halb.' },
      {
        check: {
          ask: 'How do you say 7:25?',
          replies: ['fünf nach halb sieben', 'fünf vor halb sieben', 'fünf vor halb acht'],
          right: 2,
          why: 'Halb acht is 7:30. Five minutes before that is 7:25: fünf vor halb acht. Halb sieben is 6:30, so the first two are around 6:30.',
        },
      },
      { say: 'Practice it as a pair. Five before is vor halb, five after is nach halb. Say the two halves of the hour in order: fünf vor halb, halb, fünf nach halb.' },
      { speak: { text: 'Es ist fünf vor halb sechs.', say: 'ess ist FEWNF for HAHLP ZEHHKS', means: 'It is 5:25.' } },
      {
        say: 'Now appointments. A friend asks Hast du am Dienstag Zeit? You can accept with Ja, das passt, or refuse politely with Nein, leider nicht.',
        board: {
          title: 'Verabredungen',
          lines: [
            'Hast du am Dienstag Zeit?',
            'Ja, das passt. Um halb vier?',
            'Nein, leider nicht. Am Mittwoch?',
            'Gut, dann bis Mittwoch! · Bis dann!',
            'Sie: Haben Sie am Dienstag Zeit?',
          ],
        },
      },
      { say: 'A refusal needs a reason or an offer. Nein, leider nicht is polite, and Am Mittwoch? keeps the conversation going. Never just say Nein.' },
      { say: 'With a stranger or a business, use Sie: Haben Sie am Dienstag Zeit? Passt es Ihnen um halb vier? The capital S and I mark the polite forms in writing.' },
      { say: 'And remember um and am. Um halb vier is at 3:30. Am Dienstag is on Tuesday. Together: Am Dienstag um halb vier. The day usually comes first.' },
      { phrase: { text: 'Hast du am Dienstag Zeit?', say: 'HAHST doo ahm DEENS-tahk TSITE', means: 'Do you have time on Tuesday?' } },
      { phrase: { text: 'Ja, das passt. Um halb vier?', say: 'YAH, dahs PAHST. oom HAHLP FEER', means: 'Yes, that suits me. At 3:30?' } },
      { phrase: { text: 'Nein, leider nicht. Am Mittwoch?', say: 'NINE, LY-duh nihht. ahm MIT-vokh', means: 'No, unfortunately not. On Wednesday?' } },
      { speak: { text: 'Haben Sie am Dienstag Zeit?', say: 'HAH-ben zee ahm DEENS-tahk TSITE', means: 'Do you have time on Tuesday?' } },
      { speak: { text: 'Bis dann! Bis Mittwoch!', say: 'bis DAHN! bis MIT-vokh', means: 'See you then! See you Wednesday!' } },
      {
        check: {
          ask: 'Your friend asks about Friday, but you are busy. Which reply is polite and useful?',
          replies: ['Nein.', 'Nein, leider nicht. Am Samstag?', 'Ich habe keine Zeit, tschüss.'],
          right: 1,
          why: 'Nein, leider nicht keeps it friendly, and Am Samstag? offers another day. A bare Nein or an abrupt goodbye sounds cold.',
        },
      },
      {
        solve: {
          title: 'How long is the train ride?',
          prompt: 'The board says: Abfahrt 14.42 Uhr, Ankunft 16.05 Uhr. How many minutes does the trip take? Count from the departure to the arrival.',
          answer: 83,
          unit: 'minutes',
          hints: [
            'First go from 14:42 up to the full hour, 15:00. How many minutes is that?',
            'Add the whole hour from 15:00 to 16:00, then the five minutes after.',
            '18 + 60 + 5 is the number of minutes.',
          ],
          solution: '14:42 to 15:00 is 18 minutes. 15:00 to 16:00 is 60 minutes. 16:00 to 16:05 is 5 minutes. Total: 18 + 60 + 5 = 83 minutes.',
          after: 'Genau, dreiundachtzig Minuten. Timetable arithmetic is the same in every language.',
        },
      },
      {
        lab: {
          title: 'The opening-hours sign and the board',
          at: 2,
          intro: 'Come to the ticket window. Herr Petersen has the station’s opening hours and the board. Read both with him.',
          steps: [
            { do: 'Read the sign by the window', see: 'It says: Montag – Freitag 6.00 – 20.00 Uhr, Samstag 8.00 – 16.00 Uhr, Sonntag geschlossen. Herr Petersen reads it out in plain numbers.' },
            {
              do: 'Ask: “Ist das Büro am Samstag geöffnet?”',
              ask: 'What is the answer?',
              replies: ['Ja, von acht bis sechzehn Uhr.', 'Nein, geschlossen.', 'Ja, von sechs bis zwanzig Uhr.'],
              right: 0,
              why: 'The sign says Samstag 8.00 – 16.00. Von acht bis sechzehn Uhr is eight until four in the afternoon. Sunday is the closed day.',
            },
            {
              do: 'He says: “Es ist fünf nach halb vier.”',
              ask: 'What time is it?',
              replies: ['3:25', '3:35', '4:35'],
              right: 1,
              why: 'Halb vier is 3:30, and five after that is 3:35. Fünf vor halb vier would be 3:25.',
            },
            {
              do: 'Make an appointment for your visit',
              ask: 'Which sentence asks politely?',
              replies: ['Haben Sie am Dienstag Zeit?', 'Hast du am Dienstag Zeit?', 'Haben du am Dienstag Zeit?'],
              right: 0,
              why: 'Herr Petersen is a stranger, so Sie. Haben Sie is the polite form. Hast du is for a friend.',
            },
            { do: 'Confirm the time', see: 'You say: “Dann bis Dienstag um halb elf!” Herr Petersen nods and writes it down. He says “Bis dann!”' },
          ],
          record: 'Write the opening hours of a shop near you in German, with von…bis and the closed day.',
          after: 'Pünktlich und höflich. Those two words are the whole job of a timetable reader.',
        },
      },
      { translate: { ask: 'Write in German: from Monday until Friday', accept: ['von Montag bis Freitag', 'von montag bis freitag'], hint: 'Von … bis …' } },
      { translate: { ask: 'Write in German: It is 4:35.', accept: ['Es ist fünf nach halb fünf.', 'es ist fünf nach halb fünf', 'es ist fuenf nach halb fuenf'], hint: 'Halb fünf is 4:30. Then five after it.' } },
      { translate: { ask: 'Write in German: Do you (Sie) have time on Monday?', accept: ['Haben Sie am Montag Zeit?', 'haben sie am montag zeit'], hint: 'Haben Sie … Am plus the day.' } },
      {
        listen: {
          text: 'Der Zug fährt um vierzehn Uhr zweiundvierzig ab.',
          ask: 'When does the train leave?',
          replies: ['2:42 p.m.', '4:42 p.m.', '2:24 p.m.'],
          right: 0,
          why: 'Vierzehn Uhr zweiundvierzig is 14:42, which is 2:42 p.m. Zweiundvierzig is 42, not 24.',
        },
      },
      {
        explain: {
          ask: 'Explain how you work out a time like fünf vor halb sechs, step by step.',
          look: ['halb', 'five', 'before'],
          model: 'Find the half hour first: halb sechs is 5:30. Then count five minutes before it, 5:25. Fünf nach halb sechs would be five minutes after it, 5:35.',
        },
      },
      { pause: 'Fragen? Any questions about hours or appointments? Ask me now. Then take this skill to a real door, a real sign or a real timetable.' },
    ],
    recap: [
      'Opening hours: von Montag bis Freitag, von acht bis achtzehn Uhr. Geöffnet is open, geschlossen is closed, Ruhetag a rest day.',
      'Near the half, find halb first: fünf vor halb sechs is 5:25, fünf nach halb sechs is 5:35.',
      'An appointment: Hast du am Dienstag Zeit? Ja, das passt, or Nein, leider nicht, and offer another day.',
      'Timetables use 24-hour time: vierzehn Uhr zweiundvierzig is 14:42, and the trip time is the difference.',
    ],
    words: [
      { term: 'die Öffnungszeiten', means: 'opening hours', say: 'dee UHF-noongs-tsy-ten' },
      { term: 'geöffnet', means: 'open', say: 'guh-UHF-net' },
      { term: 'geschlossen', means: 'closed', say: 'guh-SHLOS-sen' },
      { term: 'der Ruhetag', means: 'the rest day', say: 'dair ROO-uh-tahk' },
      { term: 'von … bis', means: 'from … until', say: 'FON … BIS' },
      { term: 'die Zeit', means: 'the time', say: 'dee TSITE' },
      { term: 'der Termin', means: 'the appointment', say: 'dair ter-MEEN' },
      { term: 'leider nicht', means: 'unfortunately not', say: 'LY-duh NIHHT' },
      { term: 'das passt', means: 'that suits me', say: 'dahs PAHST' },
      { term: 'Bis dann!', means: 'see you then', say: 'bis DAHN' },
      { term: 'die Abfahrt', means: 'the departure', say: 'dee AHP-fahrt' },
      { term: 'die Ankunft', means: 'the arrival', say: 'dee AHN-koonft' },
    ],
    homework: {
      deed: 'Collect the opening hours of three places in German and make a plan',
      how: '1. Find the German-language website of three places in a German-speaking country: a bakery, a museum and a train station, for example. 2. Copy their opening hours onto a page in German, with von…bis and the closed days. 3. Pick one of them and write the dialogue of an appointment to visit: Hast du / Haben Sie am … Zeit? Ja, das passt. 4. Say it aloud and keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'germ102-8',
    title: 'Practice: catching your own mistakes',
    minutes: 13,
    goals: [
      'Name the seven mistakes beginners make most in unit-one German',
      'Correct a flawed sentence one check at a time',
      'Use a short checklist to proofread your own German',
    ],
    steps: [
      {
        say: 'Guten Tag! Everyone makes mistakes in German, and good learners catch them. Today you learn the common ones and how to find them yourself.',
        board: {
          title: 'GERM 102 · Lesson 8: Practice',
          lines: [
            'The seven usual mistakes',
            'A four-pass checklist',
            'Fixing a sentence step by step',
            'Gern: saying what you like',
          ],
        },
      },
      {
        say: 'Here are the seven. Each is one you have already met. If you see one in your own writing, you know exactly which lesson to open.',
        board: {
          title: 'Seven usual mistakes',
          lines: [
            '1 Wrong gender: ein Brötchen, not einen Brötchen',
            '2 Masculine accusative: einen Kaffee, not ein Kaffee',
            '3 Verb not second: Heute arbeite ich',
            '4 Splitting verb: Ich stehe um sieben auf',
            '5 Age with haben: Ich bin zwanzig, not ich habe',
          ],
        },
      },
      {
        say: 'And two more. The sixth is halb: halb drei is 2:30, not 3:30. The seventh is spelling: every noun gets a capital, and du isst takes two s.',
        board: {
          title: 'The last two',
          lines: [
            '6 Halb counts toward the next hour: halb drei = 2:30',
            '7 Capitals and spelling: ein Bruder, du isst',
            'Fix them in order, one pass at a time',
          ],
        },
      },
      { say: 'Why one pass at a time? Because your eye can only watch for one kind of error at once. Read for verbs, then again for nouns, then again for spelling.' },
      { say: 'A trick for pass one: put your finger on the second idea of each sentence. If a verb is not under your finger, you have found a mistake to fix.' },
      {
        say: 'Here is the checklist. Four passes, each with one question. Do them in this order, and you will catch most of what a teacher would circle.',
        board: {
          title: 'Four-pass checklist',
          lines: [
            '1 VERB: is it second? Does a splitting piece go last?',
            '2 NOUN: is the article right? Accusative for a masculine?',
            '3 ENDING: ich -e, du -st, er -t? A vowel change?',
            '4 SPELLING: capitals on nouns, ß and umlauts, numbers',
          ],
        },
      },
      { say: 'Try it: “heute ich esse einen brötchen.” Verb: heute esse ich. Noun: ein Brötchen. Spelling: capitals. Heute esse ich ein Brötchen.' },
      {
        check: {
          ask: 'Which sentence has the verb in the wrong place?',
          replies: ['Am Montag arbeite ich.', 'Heute lerne ich Deutsch.', 'Morgen ich lerne Deutsch.'],
          right: 2,
          why: 'The verb must be second. “Morgen ich lerne” puts it third. Morgen lerne ich Deutsch is right.',
        },
      },
      { say: 'The best proofreaders read slowly and aloud. Your ears catch a missing -e or a wrong article before your eyes do. Try it on your next page.' },
      { phrase: { text: 'Ich esse gern Brötchen.', say: 'ihh ES-suh GERN BRUHT-hhen', means: 'I like eating rolls.' } },
      { say: 'A useful word for what you like: gern. Ich esse gern Brötchen, Ich lese gern. It goes after the verb. It is a little adverb, not a verb.' },
      { say: 'Gern adds a feeling to a verb. Ich esse gern Brot is I like eating bread. Ich esse Brot is only a fact. The word adds the feeling.' },
      { speak: { text: 'Ich lese gern am Abend.', say: 'ihh LAY-zuh GERN ahm AH-bent', means: 'I like reading in the evening.' } },
      { phrase: { text: 'Ich stehe um sieben Uhr auf.', say: 'ihh SHTAY-uh oom ZEE-ben OOR owf', means: 'I get up at seven o’clock.' } },
      { phrase: { text: 'Er ist zwanzig Jahre alt.', say: 'air ist TSVAHN-tsihh YAH-ruh AHLT', means: 'He is twenty years old.' } },
      { phrase: { text: 'Ich möchte einen Kaffee, bitte.', say: 'ihh MUHH-tuh EYE-nen KAH-fay, BIT-tuh', means: 'I would like a coffee, please.' } },
      { speak: { text: 'Heute arbeite ich nicht.', say: 'HOY-tuh AR-by-tuh ihh NIHHT', means: 'Today I am not working.' } },
      { speak: { text: 'Es ist halb drei.', say: 'ess ist HAHLP DRY', means: 'It is 2:30.' } },
      { say: 'Do not only fix a sentence, also test it. Read the fix aloud once. If it sounds like a German sentence you have heard at the counter, keep it.' },
      { say: 'A correction shows its reasons. Say “I changed einen to ein because Brötchen is neuter,” and the lesson sticks. A silent fix is a fix you will repeat.' },
      {
        check: {
          ask: 'Which sentence is entirely correct?',
          replies: ['Ich habe zwanzig Jahre alt.', 'Ich bin zwanzig Jahre alt.', 'Ich bin zwanzig Jahre haben.'],
          right: 1,
          why: 'Age uses sein: ich bin zwanzig Jahre alt. The other two use haben or mix the two verbs.',
        },
      },
      {
        lab: {
          title: 'Find the mistake, fix the card',
          at: 0,
          intro: 'Come over to the demonstration table. Each card holds a sentence with a mistake. Find the pass that catches it, then fix it.',
          steps: [
            {
              do: 'Turn over: “Ich möchte ein Kaffee, bitte.”',
              ask: 'Which fix is right?',
              replies: ['Ich möchte einen Kaffee, bitte.', 'Ich möchte eine Kaffee, bitte.', 'Ich möchte ein Kaffees, bitte.'],
              right: 0,
              why: 'Der Kaffee is masculine, and it is the thing wanted: einen Kaffee. This is mistake two, the accusative.',
            },
            {
              do: 'Turn over: “Um sieben Uhr ich stehe auf.”',
              ask: 'Which fix is right?',
              replies: ['Um sieben Uhr ich auf stehe.', 'Um sieben Uhr stehe ich auf.', 'Um sieben Uhr aufstehe ich.'],
              right: 1,
              why: 'The verb goes second, after Um sieben Uhr, and the front piece auf goes last. Mistakes three and four at once.',
            },
            {
              do: 'Turn over: “Er hat zwanzig Jahre alt.”',
              ask: 'Which fix is right?',
              replies: ['Er ist zwanzig Jahre alt.', 'Er hat zwanzig Jahre.', 'Er habe zwanzig Jahre alt.'],
              right: 0,
              why: 'Age takes sein: er ist zwanzig Jahre alt. This is mistake five.',
            },
            {
              do: 'Turn over: “du ißt ein brot.”',
              ask: 'Which fix is right?',
              replies: ['Du esst ein Brot.', 'Du isst ein Brot.', 'Du isst einen Brot.'],
              right: 1,
              why: 'Capitals on Du and Brot, and the vowel change: du isst, with ss since the 1996 reform (ißt is old spelling). Du esst has no change, and Brot is neuter.',
            },
            {
              do: 'Turn over: “Es ist halb drei.” (the card says 3:30)',
              ask: 'What is wrong?',
              replies: ['Nothing is wrong.', 'Halb drei is 2:30, so the card should say halb vier.', 'Es ist should be Wir sind.'],
              right: 1,
              why: 'Halb counts toward the next hour. 3:30 is halb vier. Mistake six.',
            },
          ],
          record: 'Write three sentences with a mistake on purpose, then the corrected sentences and the number of the mistake.',
          after: 'Sehr gut. A mistake you can name is a mistake you will stop making.',
        },
      },
      { translate: { ask: 'Correct and write in German: ich bin 20 jahre alt', accept: ['Ich bin 20 Jahre alt.', 'ich bin 20 jahre alt', 'ich bin zwanzig jahre alt'], hint: 'Capital I, capital J. The verb is fine.' } },
      { translate: { ask: 'Write in German: I like reading.', accept: ['Ich lese gern.', 'ich lese gern'], hint: 'Ich lese … Gern goes after the verb.' } },
      { translate: { ask: 'Write in German: Tomorrow I am working.', accept: ['Morgen arbeite ich.', 'morgen arbeite ich'], hint: 'Verb second: Morgen arbeite …' } },
      {
        listen: {
          text: 'Am Samstag stehe ich um halb acht auf.',
          ask: 'When does the speaker get up?',
          replies: ['At 8:30', 'At 7:30', 'At 7:45'],
          right: 1,
          why: 'Halb acht is 7:30. The speaker gets up on Saturday at 7:30, and auf waits at the end.',
        },
      },
      {
        note: {
          prompt: 'Which of the seven mistakes do you make most? Write it down with one correct example sentence.',
          example: 'My mistake: I forget einen. Correct: Ich möchte einen Tee.',
        },
      },
      { pause: 'Fragen? Any questions about the mistakes or the checklist? Ask me now. A good proofreader asks a lot of questions.' },
    ],
    recap: [
      'The usual seven: gender, masculine accusative, verb second, splitting verbs, age with sein, halb, capitals and spelling.',
      'Check in four passes: verb, noun, ending, spelling. One pass catches one kind of mistake.',
      'Say why you made a fix, and the lesson sticks: einen, because Kaffee is masculine.',
      'Gern says what you like, after the verb: ich lese gern, ich esse gern Brötchen.',
    ],
    words: [
      { term: 'gern', means: 'gladly, like to', say: 'GERN' },
      { term: 'der Fehler', means: 'the mistake', say: 'dair FAY-luh' },
      { term: 'richtig', means: 'correct', say: 'RIHH-tihh' },
      { term: 'falsch', means: 'wrong', say: 'FAHLSH' },
      { term: 'die Regel', means: 'the rule', say: 'dee RAY-gel' },
      { term: 'der Satz', means: 'the sentence', say: 'dair ZAHTS' },
      { term: 'das Wort', means: 'the word', say: 'dahs VORT' },
      { term: 'die Endung', means: 'the ending', say: 'dee EN-doong' },
      { term: 'verbessern', means: 'to correct', say: 'fer-BES-sern' },
      { term: 'noch einmal', means: 'once more', say: 'nokh INE-mahl' },
    ],
    homework: {
      deed: 'Proofread a page of your own German with the four-pass checklist',
      how: '1. Take the German you wrote for homework in lessons 5, 6 or 7. 2. Read it four times: verbs, nouns, endings, spelling. Use a different colored pen for each pass. 3. List every mistake you found and name which of the seven it was. 4. Write the corrected page. 5. Keep both pages, marked and clean, as proof of what you caught.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'germ102-9',
    title: 'On the job: serving at a bakery counter',
    minutes: 14,
    goals: [
      'Take a customer’s order in polite Sie German and read it back',
      'Answer a question about allergens, or know when to ask the boss',
      'Write a short advance-order note for the next shift',
    ],
    steps: [
      {
        say: 'Guten Morgen! Until now you stood on the customer’s side of the counter. Today you stand behind it, like Frau Meinert, and you do her job in German.',
        board: {
          title: 'GERM 102 · Lesson 9: On the job',
          lines: [
            'Behind the counter: you speak Sie',
            'Read the order back',
            'Allergens: ask, never guess',
            'The order note for the next shift',
          ],
        },
      },
      {
        say: 'A customer is a stranger, so you use Sie, the polite form. The verb is the same as for wir: Möchten Sie noch etwas? Haben Sie einen Wunsch?',
        board: {
          title: 'Serving: the polite forms',
          lines: [
            'Guten Morgen! Was darf es sein?',
            'Möchten Sie noch etwas?',
            'Sonst noch einen Wunsch? = Anything else you wish?',
            'Hier oder zum Mitnehmen?',
            'Das macht zusammen sieben Euro achtzig.',
          ],
        },
      },
      { say: 'The yes-or-no question starts with the verb: Möchten Sie noch etwas? Never say du to a customer, and never Hey. Smile and speak clearly.' },
      { say: 'Tone matters as much as grammar. Frau Meinert says Guten Morgen to everyone, looks at the customer, and says Bitte or Danke at every step.' },
      { phrase: { text: 'Möchten Sie noch etwas?', say: 'MUHH-ten zee nokh ET-vahs', means: 'Would you like anything else?' } },
      { say: 'Reading the order back is the habit of every good clerk. It catches errors before the customer leaves: Also, zwei Brötchen und ein Brot. Stimmt das?' },
      { phrase: { text: 'Also, zwei Brötchen und ein Brot. Stimmt das?', say: 'AHL-zoh, tsvy BRUHT-hhen oont ine BROHT. SHTIMT dahs', means: 'So, two rolls and a loaf. Is that right?' } },
      { say: 'Now the part where a wrong answer can hurt someone: allergies. In the EU a shop must be able to say which of 14 listed allergens a food contains.' },
      {
        say: 'Learn the four you will hear most. The question may be short: Ist da Milch drin? Is there milk in it? Say what you know, and only what you know.',
        board: {
          title: 'Allergens: Allergene',
          lines: [
            'Gluten (Weizen) · Milch · Eier · Nüsse',
            'Ich bin allergisch gegen Nüsse.',
            'Das enthält Nüsse. = It contains nuts.',
            'Ich bin nicht sicher. = I am not sure.',
            'Einen Moment, ich frage die Chefin.',
          ],
        },
      },
      { say: 'If you are not sure, never guess. Say Einen Moment, ich frage die Chefin, and ask the baker or the boss. Wrong is dangerous, and slow is only slow.' },
      { say: 'You can also say what you do know. Das ist ein Brötchen mit Körnern. It is a roll with seeds. State it plainly, and do not add a guess.' },
      {
        check: {
          ask: 'A customer asks if the cake has nuts. You do not know. What do you say?',
          replies: ['Nein, ich glaube nicht.', 'Einen Moment, ich frage die Chefin.', 'Ja, bestimmt.'],
          right: 1,
          why: 'With an allergy a guess can hurt someone. Ask the person who knows. Einen Moment, ich frage die Chefin is correct and polite.',
        },
      },
      { phrase: { text: 'Das enthält Nüsse. Ich bin nicht sicher.', say: 'dahs ent-HELT NEW-suh. ihh bin nihht ZIHH-uh', means: 'It contains nuts. I am not sure.' } },
      { phrase: { text: 'Einen Moment, ich frage die Chefin.', say: 'EYE-nen moh-MENT, ihh FRAH-guh dee SHEF-in', means: 'One moment, I will ask the boss.' } },
      { speak: { text: 'Ich bin allergisch gegen Nüsse.', say: 'ihh bin ah-LER-gish GAY-gen NEW-suh', means: 'I am allergic to nuts.' } },
      {
        say: 'Now a job that needs writing: an advance order, a Vorbestellung. A customer wants twelve rolls on Friday. You write a note for the next shift.',
        board: {
          title: 'The order note',
          lines: [
            'Vorbestellung',
            'Name: Frau Keller',
            'Bestellung: 12 Brötchen, 1 Brot',
            'Abholung: Freitag, 8 Uhr',
            'Bezahlt: nein',
          ],
        },
      },
      { say: 'Abholung comes from abholen, a splitting verb. Frau Keller holt die Bestellung am Freitag um acht Uhr ab. The verb is second, and ab goes to the end.' },
      { say: 'Write the note in short pieces, not full sentences. Name, Bestellung, Abholung, Bezahlt. The next person reads it in three seconds and knows the job.' },
      { speak: { text: 'Sie holen die Bestellung um acht Uhr ab.', say: 'zee HOH-len dee buh-SHTEL-oong oom AHKHT OOR AHP', means: 'You pick up the order at eight o’clock.' } },
      { speak: { text: 'Die Bestellung ist für Freitag.', say: 'dee buh-SHTEL-oong ist fewr FRY-tahk', means: 'The order is for Friday.' } },
      {
        check: {
          ask: 'Frau Keller picks up the order. Choose the correct sentence.',
          replies: ['Frau Keller abholt die Bestellung um acht Uhr.', 'Frau Keller holt die Bestellung um acht Uhr ab.', 'Frau Keller holt ab die Bestellung um acht Uhr.'],
          right: 1,
          why: 'Holt is the second idea, and the front piece ab goes to the end: Frau Keller holt die Bestellung um acht Uhr ab.',
        },
      },
      {
        lab: {
          title: 'Behind the bakery counter',
          at: 1,
          intro: 'Come to the bakery counter. Frau Meinert steps aside and says: now you serve. A customer is waiting, and so is an order note.',
          steps: [
            { do: 'Greet the customer', see: 'A woman in a coat stands at the case. You say: “Guten Morgen! Was darf es sein?” She smiles and points at the rolls.' },
            {
              do: 'She orders: three Brötchen and a Brot',
              ask: 'You read the order back. What do you say?',
              replies: ['Also, drei Brötchen und ein Brot. Stimmt das?', 'Also, drei Brötchen und einen Brot. Stimmt das?', 'Also, drei Brötchen und ein Brot. Stimmst du?'],
              right: 0,
              why: 'Das Brot is neuter, so ein Brot. Stimmt das? asks if it is right. Stimmst du? would be to a friend, and it asks something else.',
            },
            {
              do: 'She asks: “Ist da Milch im Kuchen?”',
              ask: 'You do not know the recipe. What is the best answer?',
              replies: ['Nein, bestimmt nicht.', 'Einen Moment, ich frage die Chefin.', 'Das weiß ich nicht.'],
              right: 1,
              why: 'Never guess about allergens. Ask the boss and tell the customer you are doing it. A bare “I don’t know” leaves her stuck.',
            },
            {
              do: 'She orders twelve rolls for Friday at eight o’clock',
              ask: 'What goes on the note as the pickup?',
              replies: ['Abholung: Freitag, 8 Uhr', 'Abholung: Montag, 8 Uhr', 'Bezahlt: Freitag'],
              right: 0,
              why: 'Abholung is the pickup, and it carries the day and the hour she named. Bezahlt would say whether it is paid.',
            },
            { do: 'Hand over the order', see: 'You say: “Das macht zusammen vier Euro zwanzig. Hier oder zum Mitnehmen?” “Zum Mitnehmen.” She pays with coins, you say “Danke, schönen Tag!”' },
          ],
          record: 'Write an advance order for yourself and a friend, in the note format.',
          after: 'Sehr gut. You served, you checked, and you left a note someone else can use. That is a real shift.',
        },
      },
      { translate: { ask: 'Write in German: Would you (Sie) like anything else?', accept: ['Möchten Sie noch etwas?', 'möchten sie noch etwas', 'moechten sie noch etwas'], hint: 'Möchten Sie … The yes-or-no question starts with the verb.' } },
      { translate: { ask: 'Write in German: The order is for Friday.', accept: ['Die Bestellung ist für Freitag.', 'die bestellung ist für freitag', 'die bestellung ist fuer freitag'], hint: 'Die Bestellung is feminine. Für plus the day.' } },
      {
        listen: {
          text: 'Ich bin allergisch gegen Nüsse. Ist da etwas drin?',
          ask: 'What does the customer need to know?',
          replies: ['If the cake is fresh', 'If there are nuts in it', 'How much it costs'],
          right: 1,
          why: 'Allergisch gegen Nüsse is allergic to nuts, and Ist da etwas drin? asks what is inside. A clerk takes it seriously.',
        },
      },
      {
        note: {
          prompt: 'Write your own order note: a name, what is ordered, and a pickup day and hour.',
          example: 'Name: Herr Braun. Bestellung: 6 Brezeln. Abholung: Samstag, 9 Uhr. Bezahlt: ja.',
        },
      },
      { pause: 'Fragen? Any questions about serving or about allergies? Ask me now. It is one of the first things that makes German useful at work.' },
    ],
    recap: [
      'To a customer, use Sie: Was darf es sein? Möchten Sie noch etwas? Then read the order back: Stimmt das?',
      'Allergies are serious. Say what you know and nothing else. Einen Moment, ich frage die Chefin is always right when you are unsure.',
      'An advance order note holds a name, the order, the pickup and whether it is paid: Abholung: Freitag, 8 Uhr.',
      'Abholen splits: Frau Keller holt die Bestellung am Freitag ab. The verb stays second.',
    ],
    words: [
      { term: 'der Kunde, die Kundin', means: 'the customer', say: 'dair KOON-duh, dee KOON-din' },
      { term: 'die Bestellung', means: 'the order', say: 'dee buh-SHTEL-oong' },
      { term: 'bestellen', means: 'to order', say: 'buh-SHTEL-en' },
      { term: 'abholen', means: 'to pick up', say: 'AHP-hoh-len' },
      { term: 'die Abholung', means: 'the pickup', say: 'dee AHP-hoh-loong' },
      { term: 'die Vorbestellung', means: 'the advance order', say: 'dee FOR-buh-shtel-oong' },
      { term: 'enthalten', means: 'to contain', say: 'ent-HAHL-ten' },
      { term: 'allergisch', means: 'allergic', say: 'ah-LER-gish' },
      { term: 'die Nuss', means: 'the nut', say: 'dee NOOS' },
      { term: 'die Chefin', means: 'the boss (woman)', say: 'dee SHEF-in' },
      { term: 'Stimmt das?', means: 'is that right?', say: 'SHTIMT dahs' },
      { term: 'Einen Moment', means: 'one moment', say: 'EYE-nen moh-MENT' },
    ],
    homework: {
      deed: 'Write a German serving script and an order note, and say them aloud',
      how: '1. Write a dialogue of eight lines between a clerk and a customer at a bakery. The clerk uses Sie. 2. Include a read-back (Stimmt das?) and one allergy question with Einen Moment, ich frage die Chefin. 3. Write the order note for an advance order, in the format from today. 4. Check your articles in DWDS. 5. Say both parts aloud, once each, and keep the page.',
      link: 'https://www.dwds.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'germ102-10',
    title: 'On the job: the ticket window and the timetable',
    minutes: 14,
    goals: [
      'Sell and ask for a ticket: einfach, hin und zurück, and the platform',
      'Read a departure board and say a delay',
      'Write a short travel message with departure, change and arrival',
    ],
    steps: [
      {
        say: 'Guten Tag! My father spent his life on German trains, and now you work the ticket window. Today is the vocabulary of a railway day.',
        board: {
          title: 'GERM 102 · Lesson 10: On the job',
          lines: [
            'The ticket window: Fahrkarte, einfach',
            'The board: Abfahrt, Gleis, Verspätung',
            'Changing trains: umsteigen',
            'A travel message that gives all the times',
          ],
        },
      },
      {
        say: 'A ticket is a Fahrkarte. The clerk asks Wohin fahren Sie? and then Einfach oder hin und zurück? One way or round trip?',
        board: {
          title: 'At the window',
          lines: [
            'Wohin fahren Sie? · Nach Hamburg.',
            'Eine Fahrkarte nach Hamburg, bitte.',
            'Einfach oder hin und zurück?',
            'Welches Gleis? · Gleis drei.',
            'Der Zug fährt um 14.30 Uhr ab.',
          ],
        },
      },
      { say: 'Fahren, to travel, is another vowel-changer: ich fahre, du fährst, er fährt. And abfahren splits: Der Zug fährt um vierzehn Uhr dreißig ab.' },
      { phrase: { text: 'Eine Fahrkarte nach Hamburg, bitte.', say: 'EYE-nuh FAR-kar-tuh nahkh HAHM-boork, BIT-tuh', means: 'A ticket to Hamburg, please.' } },
      { phrase: { text: 'Einfach oder hin und zurück?', say: 'INE-fahkh OH-der HIN oont tsoo-REWK', means: 'One way or round trip?' } },
      { phrase: { text: 'Welches Gleis? Gleis drei.', say: 'VEL-hhes GLICE? GLICE DRY', means: 'Which platform? Platform three.' } },
      {
        say: 'The board gives you the facts. Abfahrt is when it leaves, Ankunft when it arrives, Gleis the platform. A delay is Verspätung: Zehn Minuten Verspätung.',
        board: {
          title: 'Die Abfahrtstafel',
          lines: [
            'Abfahrt · Ankunft · Gleis · Zug',
            '14.30 Hamburg · Gleis 3',
            '+10 = zehn Minuten Verspätung',
            'Der Zug hat zehn Minuten Verspätung.',
            'ausgefallen = cancelled',
          ],
        },
      },
      { say: 'Say the time as a timetable does: vierzehn Uhr dreißig. Do not say halb drei at the window. Plain numbers cannot be mixed up, and trains run on them.' },
      { say: 'Listen for numbers more than words. A clerk says vierzehn Uhr dreißig fast. Catch the two numbers and you have the time, even when you miss the rest.' },
      { speak: { text: 'Der Zug hat zehn Minuten Verspätung.', say: 'dair TSOOK haht TSAYN mee-NOO-ten fer-SHPAY-toong', means: 'The train is ten minutes late.' } },
      {
        check: {
          ask: 'The board shows “14.30, +10.” When does the train really leave?',
          replies: ['14.20', '14.40', '14.30'],
          right: 1,
          why: 'Plus ten means ten minutes late, so the train leaves at 14.40. Zehn Minuten Verspätung is the spoken form.',
        },
      },
      { say: 'To go further you may change trains. Umsteigen splits: Sie steigen in Hannover um. A change is risky when the first train is late. Check the minutes.' },
      { say: 'Do the sum before you promise anything. A late train and a tight change is the clerk’s daily worry. Subtract the minutes first, then answer.' },
      {
        solve: {
          title: 'Will you make the change?',
          prompt: 'Your first train arrives in Hannover at 10.20 Uhr but has zehn Minuten Verspätung. The next train leaves at 10.38 Uhr. How many minutes will you have to change?',
          answer: 8,
          unit: 'minutes',
          hints: [
            'The first train is ten minutes late. When does it really arrive?',
            'It arrives at 10.30 Uhr. The connection leaves at 10.38.',
            '10.38 minus 10.30 is the number of minutes.',
          ],
          solution: 'Arrival 10.20 + 10 minutes late = 10.30. The next train leaves at 10.38. 10.38 − 10.30 = 8 minutes to change.',
          after: 'Acht Minuten: tight but possible. A clerk would tell you which platform to run to.',
        },
      },
      { phrase: { text: 'Sie steigen in Hannover um.', say: 'zee SHTY-gen in hah-NOH-fer oom', means: 'You change trains in Hanover.' } },
      { say: 'Real tools: travelers use the DB Navigator app and the site bahn.de. They show the same facts as the board: Abfahrt, Gleis, Verspätung.' },
      { say: 'Politeness at a window is short. Bitte, danke, and Gute Fahrt! at the end. Herr Petersen says it to every traveler, even in a hurry.' },
      { say: 'Practice the whole window as a loop: greet, ask where to, ask one way or return, say the platform and the time, wish a good trip.' },
      { speak: { text: 'Wann fährt der nächste Zug ab?', say: 'vahn FAIRT dair NAYHH-stuh TSOOK ahp', means: 'When does the next train leave?' } },
      { speak: { text: 'Der Zug kommt um zehn Uhr zwölf an.', say: 'dair TSOOK komt oom TSAYN OOR TSVULF ahn', means: 'The train arrives at 10:12.' } },
      {
        say: 'Here is a travel message. It gives the departure, the change and the arrival, so the person waiting knows when to be there.',
        board: {
          title: 'A travel message',
          lines: [
            'Hallo Anna,',
            'ich fahre am Samstag um 9.12 Uhr in Hamburg ab.',
            'In Hannover steige ich um.',
            'Um 11.40 Uhr komme ich in Berlin an. Bis dann!',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is correct for “I arrive in Berlin at 11.40”?',
          replies: ['Ich ankomme um 11.40 Uhr in Berlin.', 'Ich komme um 11.40 Uhr in Berlin an.', 'Ich komme an um 11.40 Uhr in Berlin.'],
          right: 1,
          why: 'Ankommen splits. The verb stays second, and the front piece an goes last: Ich komme um 11.40 Uhr in Berlin an.',
        },
      },
      {
        lab: {
          title: 'Working the ticket window',
          at: 2,
          intro: 'Come to the ticket window. Herr Petersen lets you take the next customer. The board is behind you, and the printer is warm.',
          steps: [
            { do: 'Greet the traveler', see: 'A man with a backpack steps up. You say “Guten Tag! Wohin fahren Sie?” He says: “Nach Hamburg, bitte.”' },
            {
              do: 'Ask the one thing you need before you print',
              ask: 'Which question?',
              replies: ['Einfach oder hin und zurück?', 'Hin und zurück oder Zug?', 'Wann sind Sie geboren?'],
              right: 0,
              why: 'The price depends on one way or round trip. Einfach oder hin und zurück? is the standard question at every German window.',
            },
            {
              do: 'Read the board for him: “14.30, Gleis 3, +10”',
              ask: 'What do you tell him?',
              replies: ['Der Zug fährt um vierzehn Uhr dreißig ab.', 'Der Zug fährt um vierzehn Uhr vierzig ab, Gleis drei.', 'Der Zug fährt um dreißig Uhr vierzehn ab.'],
              right: 1,
              why: 'Plus ten means 14.40, and the platform is Gleis drei. The second reply gives the real time and the platform.',
            },
            {
              do: 'He asks: “Muss ich umsteigen?”',
              ask: 'The ride is direct. What do you say?',
              replies: ['Ja, in Hannover.', 'Nein, Sie fahren direkt.', 'Ich weiß nicht.'],
              right: 1,
              why: 'Nein, Sie fahren direkt means no, you travel direct. Never say Ja when it is not true; a wrong answer costs him his train.',
            },
            { do: 'Hand over the ticket', see: 'You say: “Gleis drei, in zehn Minuten. Gute Fahrt!” He nods and walks off toward the stairs.' },
          ],
          record: 'Write a short dialogue at a ticket window: where to, one way or return, the time, the platform.',
          after: 'Pünktlich, höflich, richtig. The three virtues of a railway clerk.',
        },
      },
      { translate: { ask: 'Write in German: A ticket to Berlin, please.', accept: ['Eine Fahrkarte nach Berlin, bitte.', 'eine fahrkarte nach berlin bitte', 'eine fahrkarte nach berlin'], hint: 'Eine Fahrkarte nach … Die Fahrkarte is feminine.' } },
      { translate: { ask: 'Write in German: The train has ten minutes of delay.', accept: ['Der Zug hat zehn Minuten Verspätung.', 'der zug hat zehn minuten verspätung', 'der zug hat zehn minuten verspaetung'], hint: 'Der Zug hat … Minuten Verspätung.' } },
      { translate: { ask: 'Write in German: I change trains in Hannover.', accept: ['Ich steige in Hannover um.', 'ich steige in hannover um'], hint: 'Umsteigen splits: ich steige … um.' } },
      {
        listen: {
          text: 'Der Zug nach Berlin fährt von Gleis vier ab.',
          ask: 'Where does the train to Berlin leave from?',
          replies: ['Platform four', 'Platform five', 'Platform fourteen'],
          right: 0,
          why: 'Gleis vier is platform four. Fünf is five, and vierzehn would be fourteen.',
        },
      },
      {
        explain: {
          ask: 'Explain how you say when a train really leaves if the board shows a delay, and how a splitting verb works in that sentence.',
          look: ['Verspätung', 'abfahren', 'second'],
          model: 'You add the delay to the time on the board: 14.30 plus ten minutes is 14.40. Abfahren splits, so the verb stays second and ab goes last: Der Zug fährt um vierzehn Uhr vierzig ab.',
        },
      },
      { pause: 'Fragen? Any questions about the ticket window or the board? Ask me now. The railway is the best place to practice real, quick German.' },
    ],
    recap: [
      'At the window: Wohin fahren Sie? Eine Fahrkarte nach Hamburg, bitte. Einfach oder hin und zurück? Welches Gleis?',
      'The board: Abfahrt, Ankunft, Gleis, Verspätung. Add the delay to the time to find the real departure.',
      'Abfahren, ankommen and umsteigen split: the verb stays second and the front piece goes last.',
      'Use plain 24-hour numbers at the window, and check the minutes when a change is tight.',
    ],
    words: [
      { term: 'die Fahrkarte', means: 'the ticket', say: 'dee FAR-kar-tuh' },
      { term: 'einfach', means: 'one way', say: 'INE-fahkh' },
      { term: 'hin und zurück', means: 'round trip', say: 'HIN oont tsoo-REWK' },
      { term: 'das Gleis', means: 'the platform, track', say: 'dahs GLICE' },
      { term: 'der Zug', means: 'the train', say: 'dair TSOOK' },
      { term: 'die Verspätung', means: 'the delay', say: 'dee fer-SHPAY-toong' },
      { term: 'abfahren', means: 'to depart', say: 'AHP-fah-ren' },
      { term: 'ankommen', means: 'to arrive', say: 'AHN-ko-men' },
      { term: 'umsteigen', means: 'to change trains', say: 'OOM-shty-gen' },
      { term: 'nächste', means: 'next', say: 'NAYHH-stuh' },
      { term: 'direkt', means: 'direct', say: 'dee-REKT' },
      { term: 'Gute Fahrt!', means: 'have a good trip', say: 'GOO-tuh FAHRT' },
    ],
    homework: {
      deed: 'Plan an imaginary train trip in German from real timetable data',
      how: '1. Open bahn.de, or the DB Navigator app, and look up a trip between two German cities for next Saturday. Do not buy anything. 2. Write the departure time, the platform, any change and the arrival time. 3. Write a message to a friend in German with all three, using ab, um and an verbs. 4. Add one sentence about a delay. 5. Say it aloud and keep the page.',
      link: 'https://www.bahn.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'germ102-11',
    title: 'On the job: a short German email',
    minutes: 14,
    goals: [
      'Write a clear email with a subject line, a greeting and a closing',
      'Choose du or Sie, and the right greeting for each',
      'Ask for an appointment and offer a day and an hour',
    ],
    steps: [
      {
        say: 'Guten Tag! A lot of real German at work is written. Today you write a short email that an employer would be glad to receive.',
        board: {
          title: 'GERM 102 · Lesson 11: On the job',
          lines: [
            'The parts of a German email',
            'Sehr geehrte … or Liebe …',
            'Sie: capital S, capital I',
            'Asking for an appointment',
          ],
        },
      },
      {
        say: 'An email has five parts: Betreff, Anrede, the message, Gruß, and your name. Each one is short, and the Betreff says the whole point in a few words.',
        board: {
          title: 'The five parts',
          lines: [
            'Betreff: Abholung am Freitag',
            'Anrede: Sehr geehrte Frau Meinert,',
            'Text: two or three short sentences',
            'Gruß: Mit freundlichen Grüßen',
            'Name: Alex Keller',
          ],
        },
      },
      { say: 'The greeting depends on the person. For a stranger or someone above you, use Sehr geehrte Frau Meinert or Sehr geehrter Herr Petersen.' },
      { say: 'Note the endings. Frau is feminine, so geehrte. Herr is masculine, so geehrter. If you do not know a name, write Sehr geehrte Damen und Herren.' },
      { say: 'Keep the Betreff to three or four words. Abholung am Freitag beats a whole sentence, and it helps the reader find your email again later.' },
      {
        say: 'For a friend it is Liebe Anna, or Lieber Jan, and the closing is Viele Grüße. In an email du is lowercase, but Sie is always capital.',
        board: {
          title: 'Formal and informal',
          lines: [
            'Formal: Sehr geehrte Frau Meinert,',
            'Closing: Mit freundlichen Grüßen',
            'Informal: Liebe Anna, … Viele Grüße',
            'Sie, Ihnen, Ihr: always capital in a formal email',
            'du, dir, dein: lowercase in an email',
          ],
        },
      },
      { say: 'After the greeting comes a comma, and the first word of the message is lowercase unless it is a noun or Sie: Sehr geehrte Frau Meinert, ich möchte …' },
      { say: 'Read your email aloud before you send it. Your ear catches a missing Sie, a wrong ending on geehrte, or a sentence that has no verb in second place.' },
      { say: 'One more habit: keep a folder of emails that worked. Next time you need an appointment, copy the shape and change the day, the hour and the name.' },
      { phrase: { text: 'Sehr geehrte Frau Meinert,', say: 'ZAIR guh-AIR-tuh FROW MY-nert', means: 'Dear Mrs. Meinert,' } },
      { phrase: { text: 'Mit freundlichen Grüßen', say: 'mit FROYNT-lih-hhen GREW-sen', means: 'Kind regards (formal)' } },
      { phrase: { text: 'Ich habe am Dienstag um vierzehn Uhr Zeit.', say: 'ihh HAH-buh ahm DEENS-tahk oom FEER-tsayn OOR TSITE', means: 'I have time on Tuesday at 2 p.m.' } },
      { phrase: { text: 'Liebe Anna, viele Grüße', say: 'LEE-buh AH-nah, FEE-luh GREW-suh', means: 'Dear Anna, best wishes' } },
      {
        check: {
          ask: 'You write to Herr Petersen, a stranger. Which greeting is right?',
          replies: ['Lieber Petersen,', 'Hallo Herr Petersen,', 'Sehr geehrter Herr Petersen,'],
          right: 2,
          why: 'A stranger gets Sehr geehrter Herr Petersen, with -er for Herr. Hallo Herr Petersen only suits a relaxed workplace, and Lieber is for people you know.',
        },
      },
      {
        say: 'Now the message itself. Say what you want, give a day and an hour, and ask a question the reader can answer in one word.',
        board: {
          title: 'Asking for an appointment',
          lines: [
            'ich möchte einen Termin vereinbaren.',
            'Ich habe am Dienstag um 14 Uhr Zeit.',
            'Passt Ihnen das? / Ist das möglich?',
            'Vielen Dank im Voraus.',
          ],
        },
      },
      { say: 'Verb second still rules. Am Dienstag habe ich Zeit is fine, and so is Ich habe am Dienstag Zeit. Keep sentences short for a fast answer.' },
      { speak: { text: 'Ich möchte einen Termin vereinbaren.', say: 'ihh MUHH-tuh EYE-nen ter-MEEN fer-INE-bah-ren', means: 'I would like to arrange an appointment.' } },
      { speak: { text: 'Passt Ihnen das?', say: 'PAHST EE-nen dahs', means: 'Does that suit you?' } },
      { speak: { text: 'Vielen Dank im Voraus.', say: 'FEE-len DAHNK im for-OWS', means: 'Many thanks in advance.' } },
      {
        check: {
          ask: 'Which closing fits an email to your landlord, a stranger?',
          replies: ['Viele Grüße', 'Tschüss', 'Mit freundlichen Grüßen'],
          right: 2,
          why: 'Mit freundlichen Grüßen is the standard formal closing. Viele Grüße is friendly but less formal, and Tschüss is for friends.',
        },
      },
      {
        say: 'Before you send, run three checks. Is the Betreff clear? Is every Sie and Ihnen a capital? Did you give a day and an hour? Then you are done.',
        board: {
          title: 'Before you press Send',
          lines: [
            '1 Betreff says the point',
            '2 Sie, Ihnen, Ihr: capital letters',
            '3 A day and an hour are in the text',
          ],
        },
      },
      {
        lab: {
          title: 'Building the email from cards',
          at: 0,
          intro: 'Come to the demonstration table. The parts of an email lie in a pile, out of order. Put them together and check each one.',
          steps: [
            {
              do: 'Choose the subject line',
              ask: 'Which Betreff is best for an email asking to pick up an order on Friday?',
              replies: ['Hallo!', 'Abholung am Freitag', 'Frage'],
              right: 1,
              why: 'A good Betreff says the point: Abholung am Freitag. Hallo! and Frage tell the reader nothing.',
            },
            {
              do: 'Choose the greeting for Frau Meinert, the baker',
              ask: 'Which one?',
              replies: ['Sehr geehrte Frau Meinert,', 'Sehr geehrter Frau Meinert,', 'Liebe Frau Meinert,'],
              right: 0,
              why: 'Frau is feminine, so geehrte. Sehr geehrter is for Herr. A business contact gets Sehr geehrte.',
            },
            {
              do: 'Write the ask',
              ask: 'Which sentence is correct and polite?',
              replies: ['Ich will Brötchen am Freitag.', 'Wir möchten am Freitag um acht Uhr zwölf Brötchen abholen.', 'Zwölf Brötchen ich möchte am Freitag.'],
              right: 1,
              why: 'Möchten keeps it polite, and abholen goes to the end because möchten is the verb that stays second.',
            },
            {
              do: 'Choose the question at the end',
              ask: 'Which one is correct for Frau Meinert?',
              replies: ['Ist das möglich?', 'Bist du bereit?', 'Passt dir das?'],
              right: 0,
              why: 'Ist das möglich? works with anyone. The other two use du, but you are writing to Frau Meinert, so you need Sie: Passt Ihnen das?',
            },
            { do: 'Close and sign', see: 'You write: Mit freundlichen Grüßen, and then your name on the next line. The email is ready to send.' },
          ],
          record: 'Write your own email subject line and greeting for a real person you would write to in German.',
          after: 'Sehr gut. Five parts, five short checks. Now you write the whole email yourself.',
        },
      },
      {
        code: {
          title: 'Write the email',
          kind: 'write',
          prompt: 'You work at a café. Write a short formal email to Frau Meinert, the baker, asking to pick up twelve Brötchen on Friday at eight o’clock. Include a greeting, a closing and a question.',
          starter: 'Hallo, ich will Brötchen am Freitag.',
          tests: [
            { name: 'A formal greeting: Sehr geehrte Frau Meinert', uses: 'Sehr geehrte Frau Meinert' },
            { name: 'The day: Freitag', uses: 'Freitag' },
            { name: 'The formal Sie form: Ihnen or Sie', uses: 'Ihnen|Sie' },
            { name: 'A formal closing', uses: 'Mit freundlichen Gr(ü|ue)(ß|ss)en' },
            { name: 'Between 25 and 80 words', words: [25, 80] },
          ],
          hints: [
            'Start with the greeting: Sehr geehrte Frau Meinert, then a lowercase first word.',
            'Say what you want with möchten and abholen, with the day and the hour.',
            'End with a question that uses Ihnen, then Mit freundlichen Grüßen and your name.',
          ],
          solution: 'Betreff: Abholung am Freitag\n\nSehr geehrte Frau Meinert,\n\nwir möchten am Freitag um acht Uhr zwölf Brötchen und ein Brot abholen. Ist das möglich? Passt Ihnen die Uhrzeit?\n\nVielen Dank im Voraus.\n\nMit freundlichen Grüßen\nAlex Keller',
          review: 'Look for a clear subject line, the right formal greeting with geehrte, a polite ask with möchten and the splitting verb abholen, a capital Ihnen or Sie, a question, a formal closing and a name.',
          after: 'Genau so schreibt man das. Short, polite, with a day and an hour: any employer would answer it.',
        },
      },
      { translate: { ask: 'Write in German: Dear Mr. Petersen,', accept: ['Sehr geehrter Herr Petersen,', 'sehr geehrter herr petersen'], hint: 'Sehr geehrter … Herr is masculine.' } },
      { translate: { ask: 'Write in German: Does that suit you? (formal)', accept: ['Passt Ihnen das?', 'passt ihnen das'], hint: 'Passt … das? The formal word starts with a capital I.' } },
      { translate: { ask: 'Write in German: I have time on Tuesday.', accept: ['Ich habe am Dienstag Zeit.', 'ich habe am dienstag zeit', 'am dienstag habe ich zeit'], hint: 'Haben, with am plus the day.' } },
      {
        listen: {
          text: 'Ich habe am Mittwoch um vierzehn Uhr Zeit. Passt Ihnen das?',
          ask: 'When is the person free?',
          replies: ['Wednesday at 2 p.m.', 'Tuesday at 2 p.m.', 'Wednesday at 4 p.m.'],
          right: 0,
          why: 'Am Mittwoch um vierzehn Uhr is Wednesday at 14:00, which is 2 p.m. Dienstag would be Tuesday.',
        },
      },
      {
        explain: {
          ask: 'Explain when you use Sehr geehrte… and when you use Liebe…, and what happens to Sie in writing.',
          look: ['formal', 'friend', 'capital'],
          model: 'Sehr geehrte, with the right ending, is for strangers and business: Frau gets geehrte, Herr gets geehrter. Liebe is for friends. In a formal email Sie, Ihnen and Ihr are always capital.',
        },
      },
      { pause: 'Fragen? Any questions about writing the email? Ask me now. Email German is useful from the first day of a job.' },
    ],
    recap: [
      'An email has five parts: Betreff, Anrede, text, Gruß and your name. The Betreff says the point.',
      'Strangers get Sehr geehrte Frau … or Sehr geehrter Herr …, and Mit freundlichen Grüßen. Friends get Liebe … and Viele Grüße.',
      'Sie, Ihnen and Ihr are always capital in a formal email; du is lowercase.',
      'Ask for an appointment with a day, an hour and a question: Ich habe am Dienstag um 14 Uhr Zeit. Passt Ihnen das?',
    ],
    words: [
      { term: 'der Betreff', means: 'the subject line', say: 'dair buh-TREF' },
      { term: 'die Anrede', means: 'the greeting', say: 'dee AHN-ray-duh' },
      { term: 'Sehr geehrte', means: 'dear (formal, feminine)', say: 'ZAIR guh-AIR-tuh' },
      { term: 'Sehr geehrter', means: 'dear (formal, masculine)', say: 'ZAIR guh-AIR-ter' },
      { term: 'Liebe, Lieber', means: 'dear (informal)', say: 'LEE-buh, LEE-ber' },
      { term: 'Mit freundlichen Grüßen', means: 'kind regards', say: 'mit FROYNT-lih-hhen GREW-sen' },
      { term: 'Viele Grüße', means: 'best wishes', say: 'FEE-luh GREW-suh' },
      { term: 'vereinbaren', means: 'to arrange', say: 'fer-INE-bah-ren' },
      { term: 'möglich', means: 'possible', say: 'MUHK-lihh' },
      { term: 'Vielen Dank', means: 'many thanks', say: 'FEE-len DAHNK' },
      { term: 'im Voraus', means: 'in advance', say: 'im for-OWS' },
      { term: 'die E-Mail', means: 'the email', say: 'dee EE-mayl' },
    ],
    homework: {
      deed: 'Write two short German emails, one formal and one informal',
      how: '1. Write a formal email of about 40 words: ask a real or imaginary business (a bakery, a hostel, a language school) for an appointment on a day and hour. Use Betreff, Sehr geehrte…, a question with Ihnen, and Mit freundlichen Grüßen. 2. Write an informal email of about 30 words to a friend with Liebe… and Viele Grüße. 3. Run the three pre-send checks on each. 4. Send each to yourself, not to the business, and keep them in a folder.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'germ102-12',
    title: 'On the job: a check-in form and a shift plan',
    minutes: 14,
    goals: [
      'Fill in a German form: name, birth date, address and the dates of a stay',
      'Say a date with the ordinal: am fünfzehnten Mai',
      'Read a shift plan and write a short handoff note',
    ],
    steps: [
      {
        say: 'Guten Tag! Paperwork is where beginners meet German first. Today you work the desk at a small hostel: forms, dates, and a shift plan.',
        board: {
          title: 'GERM 102 · Lesson 12: On the job',
          lines: [
            'The check-in form: Formular',
            'Dates: am fünfzehnten Mai',
            'The shift plan: Frühschicht, Spätschicht',
            'A handoff note for the next shift',
          ],
        },
      },
      {
        say: 'A German form names its boxes. Vorname is first name, Nachname is last name, and Geburtsdatum is the date of birth. You will see them everywhere.',
        board: {
          title: 'Das Anmeldeformular',
          lines: [
            'Vorname: Alex · Nachname: Keller',
            'Geburtsdatum: 15.05.2000',
            'Straße und Hausnummer: Musterstraße 12',
            'PLZ und Wohnort: 12345 Musterstadt',
            'Ankunft: 06.06. · Abreise: 08.06. · Unterschrift',
          ],
        },
      },
      { say: 'Two things differ from English. The house number follows the street: Musterstraße 12. The five-digit Postleitzahl comes before the city.' },
      { phrase: { text: 'Wie ist Ihr Vorname und Nachname?', say: 'vee ist EER FOR-nah-muh oont NAHKH-nah-muh', means: 'What is your first name and last name?' } },
      { say: 'Dates are written day, month, year with dots: 15.05.2000 is the 15th of May. The month is said by name, and every month is masculine.' },
      {
        say: 'The months are close to English. March has an umlaut, März, and the year starts in Januar. Say them in order a few times.',
        board: {
          title: 'Die Monate',
          lines: [
            'Januar · Februar · März · April',
            'Mai · Juni · Juli · August',
            'September · Oktober · November · Dezember',
            'im Mai = in May · im Juli = in July',
          ],
        },
      },
      { phrase: { text: 'Mein Geburtsdatum ist der fünfzehnte Mai.', say: 'mine guh-BOORTS-dah-toom ist dair FEWNF-tsayn-tuh MY', means: 'My date of birth is the fifteenth of May.' } },
      { say: 'To say a date, use an ordinal. Most add -te up to nineteen: vierte, fünfte. From twenty add -ste. Exceptions: erste, dritte, siebte.' },
      { say: 'After am the ordinal ends in -n: am ersten Mai, am dritten Mai, am fünfzehnten Mai. Treat am plus the date as one chunk and copy it.' },
      { phrase: { text: 'Die Gäste reisen am dritten Juni an.', say: 'dee GES-tuh RY-zen ahm DRIT-ten YOO-nee ahn', means: 'The guests arrive on the third of June.' } },
      {
        check: {
          ask: 'What does “am zwanzigsten Mai” mean?',
          replies: ['On the 12th of May', 'On the 20th of May', 'On the second of May'],
          right: 1,
          why: 'Zwanzigsten is twentieth, from zwanzig with -sten. Zwölften would be 12th, and zweiten would be second.',
        },
      },
      { speak: { text: 'Wann ist Ihr Geburtsdatum?', say: 'vahn ist EER guh-BOORTS-dah-toom', means: 'When is your date of birth?' } },
      { speak: { text: 'Die Abreise ist am achten Juni.', say: 'dee AHP-ry-zuh ist ahm AHKH-ten YOO-nee', means: 'The departure is on the eighth of June.' } },
      { say: 'A word of care. A form holds personal data, and the DSGVO (GDPR in English) protects it in the EU. Do not leave it on the counter or photograph it.' },
      { say: 'The shift plan has a quiet rule too. If a shift does not suit you, say so early and plainly, as in Am Montag arbeite ich leider nicht.' },
      {
        say: 'Now the shift plan, the Dienstplan. A shift is a Schicht: the early one is Frühschicht, the late one Spätschicht. The plan says who works when.',
        board: {
          title: 'Der Dienstplan',
          lines: [
            'Montag: Frühschicht 6–14 Uhr: Alex',
            'Montag: Spätschicht 14–22 Uhr: Jana',
            'Dienstag: frei: Alex · Frühschicht: Jana',
            'Ich arbeite am Montag in der Frühschicht.',
            'frei = off, free',
          ],
        },
      },
      { say: 'Read it as sentences: Ich arbeite am Montag von sechs bis vierzehn Uhr. Jana hat Spätschicht. Alex hat am Dienstag frei. Haben again.' },
      { speak: { text: 'Ich arbeite am Montag in der Frühschicht.', say: 'ihh AR-by-tuh ahm MOHN-tahk in dair FREW-shihht', means: 'On Monday I work the early shift.' } },
      { phrase: { text: 'Alex hat am Dienstag frei.', say: 'AH-leks haht ahm DEENS-tahk FRY', means: 'Alex has Tuesday off.' } },
      {
        check: {
          ask: 'Complete the sentence: “Jana ___ am Montag Spätschicht.”',
          replies: ['habe', 'hat', 'haben'],
          right: 1,
          why: 'Jana is “she,” so hat. Habe goes with ich and haben with wir, sie and Sie.',
        },
      },
      {
        lab: {
          title: 'The hostel desk',
          at: 0,
          intro: 'Come to the demonstration table. A blank check-in form and the week’s shift plan lie side by side. Fill the form for a guest, then read the plan.',
          steps: [
            {
              do: 'Read the box “PLZ und Wohnort”',
              ask: 'Where does the five-digit number go?',
              replies: ['After the city', 'Before the city', 'Before the street'],
              right: 1,
              why: 'The Postleitzahl goes before the city: 12345 Musterstadt. The house number goes after the street name.',
            },
            {
              do: 'Write the birth date 03.07.1998 in words',
              ask: 'How is “am dritten Juli” said for the third of July?',
              replies: ['am dritten Juli', 'am drei Juli', 'am dritte Juli'],
              right: 0,
              why: 'Third is dritte, an exception, and after am it ends in -n: am dritten Juli. Drei Juli is not German.',
            },
            {
              do: 'The guest stays from 06.06. to 08.06.',
              ask: 'Which sentence fits for the end of the stay?',
              replies: ['Er reist am achten Juni ab.', 'Er abreist am achten Juni.', 'Er reist ab am acht Juni.'],
              right: 0,
              why: 'Abreisen splits: the verb stays second and ab goes last. Am achten is the date, with the -n ending.',
            },
            {
              do: 'Read the shift plan for Tuesday',
              ask: 'It says “Dienstag: frei: Alex.” What does that mean?',
              replies: ['Alex works early on Tuesday.', 'Alex has Tuesday off.', 'Alex works late on Tuesday.'],
              right: 1,
              why: 'Frei means off, or free. Alex hat am Dienstag frei.',
            },
            { do: 'Sign off the form', see: 'You write the guest’s name in block letters, the date and a line for the signature. The form is ready to file in the drawer, face down.' },
          ],
          record: 'Fill in a made-up check-in form: name, birth date, address, arrival and departure.',
          after: 'Ordentlich. Neat forms and a clear plan are what keep a small hostel running.',
        },
      },
      { say: 'Last, the handoff note. When your shift ends, you tell the next person what they need to know, in a few short lines.' },
      { translate: { ask: 'Write in German: My date of birth is the third of July.', accept: ['Mein Geburtsdatum ist der dritte Juli.', 'mein geburtsdatum ist der dritte juli'], hint: 'Mein Geburtsdatum ist der … Third is an exception: dritte.' } },
      { translate: { ask: 'Write in German: The guests leave on Saturday.', accept: ['Die Gäste reisen am Samstag ab.', 'die gäste reisen am samstag ab', 'die gaeste reisen am samstag ab'], hint: 'Abreisen splits: reisen … ab.' } },
      { translate: { ask: 'Write in German: Alex has the early shift.', accept: ['Alex hat Frühschicht.', 'alex hat frühschicht', 'alex hat fruehschicht'], hint: 'Haben: er hat …' } },
      {
        listen: {
          text: 'Zimmer vier ist frei. Die Gäste reisen am Samstag an.',
          ask: 'What does the note say?',
          replies: ['Room four is taken, the guests leave on Saturday', 'Room four is free, the guests arrive on Saturday', 'Room four is free, the guests leave on Sunday'],
          right: 1,
          why: 'Frei is free. Anreisen is to arrive, and am Samstag is on Saturday.',
        },
      },
      {
        note: {
          prompt: 'Write a three-line handoff note in German for a made-up shift: who is here, who arrives, who leaves.',
          example: 'Zimmer vier ist frei. Zwei Gäste reisen am Samstag an. Herr Braun reist am Sonntag ab.',
        },
      },
      { pause: 'Fragen? Any questions about forms, dates or the shift plan? Ask me now. Forms and dates are where beginners stumble, so it is good to ask.' },
    ],
    recap: [
      'On a form: Vorname, Nachname, Geburtsdatum, Straße und Hausnummer, PLZ und Wohnort, Unterschrift. The number follows the street; the PLZ comes first.',
      'Dates are day.month.year. Say them with an ordinal: am dritten Mai, am fünfzehnten Mai, am zwanzigsten Mai. The months are masculine.',
      'Read a shift plan as sentences: Jana hat Spätschicht. Alex hat am Dienstag frei. Ich arbeite am Montag in der Frühschicht.',
      'A handoff note is short, plain and uses splitting verbs: Die Gäste reisen am Samstag an. Treat personal data with care.',
    ],
    words: [
      { term: 'das Formular', means: 'the form', say: 'dahs for-moo-LAHR' },
      { term: 'der Vorname', means: 'the first name', say: 'dair FOR-nah-muh' },
      { term: 'der Nachname', means: 'the last name', say: 'dair NAHKH-nah-muh' },
      { term: 'das Geburtsdatum', means: 'the date of birth', say: 'dahs guh-BOORTS-dah-toom' },
      { term: 'die Postleitzahl', means: 'the postal code', say: 'dee POST-lyt-tsahl' },
      { term: 'der Wohnort', means: 'the town of residence', say: 'dair VOHN-ort' },
      { term: 'die Unterschrift', means: 'the signature', say: 'dee OON-ter-shrift' },
      { term: 'der Dienstplan', means: 'the shift plan', say: 'dair DEENST-plahn' },
      { term: 'die Frühschicht', means: 'the early shift', say: 'dee FREW-shihht' },
      { term: 'die Spätschicht', means: 'the late shift', say: 'dee SHPAYT-shihht' },
      { term: 'frei', means: 'off, free', say: 'FRY' },
      { term: 'anreisen, abreisen', means: 'to arrive, to leave', say: 'AHN-ry-zen, AHP-ry-zen' },
    ],
    homework: {
      deed: 'Fill in a made-up German form and read a made-up shift plan aloud',
      how: '1. Write a made-up check-in form with Vorname, Nachname, Geburtsdatum, Straße und Hausnummer, PLZ und Wohnort and two dates. Use made-up details only, never your real address. 2. Write the dates in words with am plus an ordinal. 3. Invent a shift plan for three people and write five sentences about it. 4. Add a three-line handoff note. 5. Read everything aloud and keep the page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'germ102-13',
    title: 'Your project: plan “Mein Alltag”',
    minutes: 13,
    goals: [
      'Choose a project you can finish: a two-minute German recording about your life',
      'Divide it into four parts and pick a sentence model for each',
      'Plan four sittings and keep private details out',
    ],
    steps: [
      {
        say: 'Guten Tag! For the last four lessons you make one real thing and keep it. Today you plan it. A good plan makes the rest feel easy.',
        board: {
          title: 'GERM 102 · Lesson 13: Plan it',
          lines: [
            'The project: Mein Alltag',
            'Four parts, about two minutes',
            'Sentence models from units one and two',
            'Four sittings, kept private',
          ],
        },
      },
      {
        say: 'The project is called Mein Alltag, “my everyday life.” It is a recording of about two minutes, in German, with a script you write yourself.',
        board: {
          title: 'Mein Alltag: four parts',
          lines: [
            '1 Meine Familie: three or four sentences',
            '2 Beim Bäcker: a short order, both sides',
            '3 Meine Woche: three days, each with a time',
            '4 Mein Tag: five sentences in order',
            'Total: about 120 words, two minutes',
          ],
        },
      },
      { say: 'Why this project? It uses all of GERM 102: family and haben, the accusative, time and days, and verb second. And it is about you.' },
      { say: 'Set your limit first. Write only what you can already say. A short correct recording is better than a long shaky one. About 120 words is plenty.' },
      { say: 'You can always add a sentence later. You cannot easily take back a sentence you recorded and shared with a mistake in it. Small and right comes first.' },
      { say: 'Use real facts: your own family, your usual coffee order, your real week. Real facts are easy to say, and they make the recording yours.' },
      { say: 'Keep private details out: no home address, no phone number, no last names of others. Use first names. A recording can travel far.' },
      { phrase: { text: 'Mein Projekt heißt „Mein Alltag“.', say: 'mine pro-YEKT HYST MINE AHL-tahk', means: 'My project is called “My Everyday Life.”' } },
      { phrase: { text: 'Zuerst stelle ich meine Familie vor.', say: 'tsoo-AIRST SHTEL-luh ihh MY-nuh fah-MEEL-yuh FOR', means: 'First I introduce my family.' } },
      { phrase: { text: 'Dann bestelle ich beim Bäcker.', say: 'DAHN buh-SHTEL-luh ihh bime BEK-er', means: 'Then I order at the baker’s.' } },
      { phrase: { text: 'Zum Schluss beschreibe ich meinen Tag.', say: 'tsoom SHLOOS buh-SHRY-buh ihh MY-nen TAHK', means: 'Finally I describe my day.' } },
      {
        say: 'Pick a sentence model for each part. A model is a sentence you know that you can reuse with new facts. You already own most of them.',
        board: {
          title: 'Sentence models',
          lines: [
            'Ich habe einen Bruder. Er ist zwanzig Jahre alt.',
            'Ich möchte einen Kaffee, bitte.',
            'Am Montag um halb neun lerne ich Deutsch.',
            'Um sieben Uhr stehe ich auf.',
            'Zuerst … dann … danach …',
          ],
        },
      },
      {
        check: {
          ask: 'Which goal makes the best first project for a beginner?',
          replies: ['A twenty-minute talk with perfect grammar', 'A two-minute recording of sentences you can already say', 'A recording with a lot of new words from a dictionary'],
          right: 1,
          why: 'A small project you can finish beats a big one you cannot. Sentences you already know can be made correct and clear.',
        },
      },
      {
        say: 'Make a word list too. Pick fifteen to twenty words you will need, each with its article. Look up every noun before you write.',
        board: {
          title: 'My word list',
          lines: [
            'der Bruder · die Schwester · die Eltern',
            'der Kaffee · das Brötchen · die Brezel',
            'der Montag · der Abend · die Woche',
            'aufstehen · frühstücken · lernen · arbeiten',
            'Every noun: article first, plural too',
          ],
        },
      },
      { say: 'Do not collect words you have never said. A list of fifteen words you can pronounce is better than fifty you only recognize on the page.' },
      { say: 'Last, schedule four sittings in your calendar, as real appointments: plan, write and rehearse, check, finish. A day and an hour, for each of the four.' },
      { say: 'And decide what finished means. Mine is: a script, a clean recording of two minutes, and one person who has heard it. Write yours.' },
      { speak: { text: 'Zuerst stelle ich meine Familie vor.', say: 'tsoo-AIRST SHTEL-luh ihh MY-nuh fah-MEEL-yuh FOR', means: 'First I introduce my family.' } },
      { speak: { text: 'Dann bestelle ich beim Bäcker.', say: 'DAHN buh-SHTEL-luh ihh bime BEK-er', means: 'Then I order at the baker’s.' } },
      { speak: { text: 'Mein Projekt heißt „Mein Alltag“.', say: 'mine pro-YEKT HYST MINE AHL-tahk', means: 'My project is called “My Everyday Life.”' } },
      {
        check: {
          ask: 'Which detail should NOT go into a recording you might share?',
          replies: ['Your first name', 'Your usual coffee order', 'Your home address'],
          right: 2,
          why: 'A home address lets strangers find you. First names and a coffee order are harmless. Keep addresses and phone numbers out, or invent them.',
        },
      },
      { translate: { ask: 'Write in German: First I introduce my family.', accept: ['Zuerst stelle ich meine Familie vor.', 'zuerst stelle ich meine familie vor'], hint: 'Vorstellen splits: stelle … vor. Familie is feminine.' } },
      { translate: { ask: 'Write in German: Then I order at the baker’s.', accept: ['Dann bestelle ich beim Bäcker.', 'dann bestelle ich beim bäcker', 'dann bestelle ich beim baecker'], hint: 'Verb second: Dann bestelle …' } },
      { translate: { ask: 'Write in German: Finally I describe my day.', accept: ['Zum Schluss beschreibe ich meinen Tag.', 'zum schluss beschreibe ich meinen tag'], hint: 'Der Tag is masculine and is the thing described: meinen Tag.' } },
      {
        listen: {
          text: 'Zuerst die Familie, dann der Bäcker, dann meine Woche, zum Schluss mein Tag.',
          ask: 'What is the third part of the project?',
          replies: ['The baker', 'My week', 'My day'],
          right: 1,
          why: 'Dann meine Woche is the third part. The family is first, the baker second, and my day comes last.',
        },
      },
      {
        note: {
          prompt: 'Write your plan: the four parts, and two real facts you will say in each.',
          example: '1 Familie: Bruder Jan, 19. 2 Bäcker: ein Kaffee, ein Brötchen. 3 Woche: Montag Kurs, Freitag Training. 4 Tag: um sieben auf.',
        },
      },
      { pause: 'Fragen? Any questions about the project? Ask me now. A clear plan is half of the work, so it is the right time to ask.' },
    ],
    recap: [
      'The project is Mein Alltag: a two-minute German recording with four parts, family, the bakery, your week and your day.',
      'Write only what you can already say, with real facts about your life. A short correct recording beats a long shaky one.',
      'Choose sentence models from units one and two, and make a word list with an article for each noun.',
      'Keep private details out, and schedule four sittings in your calendar: plan, write, check, finish.',
    ],
    words: [
      { term: 'das Projekt', means: 'the project', say: 'dahs pro-YEKT' },
      { term: 'der Alltag', means: 'everyday life', say: 'dair AHL-tahk' },
      { term: 'der Plan', means: 'the plan', say: 'dair PLAHN' },
      { term: 'zuerst', means: 'first', say: 'tsoo-AIRST' },
      { term: 'zum Schluss', means: 'finally', say: 'tsoom SHLOOS' },
      { term: 'vorstellen', means: 'to introduce', say: 'FOR-shtel-len' },
      { term: 'beschreiben', means: 'to describe', say: 'buh-SHRY-ben' },
      { term: 'die Familie', means: 'the family', say: 'dee fah-MEEL-yuh' },
      { term: 'die Aufnahme', means: 'the recording', say: 'dee OWF-nah-muh' },
      { term: 'das Wort', means: 'the word', say: 'dahs VORT' },
    ],
    homework: {
      deed: 'Write your Mein Alltag plan: four parts, facts and four sittings',
      how: '1. On one page write the four parts: Familie, Bäcker, Woche, Tag. 2. Under each, list two to four real facts you will say, in English or German. 3. Choose a sentence model for each part from today’s board. 4. Write a word list of 15 to 20 words, each noun with its article, and check each in DWDS. 5. Put four sittings in your calendar, with a day and an hour each. 6. Photograph or save the page.',
      link: 'https://www.dwds.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'germ102-14',
    title: 'Your project: write the script and record it',
    minutes: 14,
    goals: [
      'Write a script of about 120 words from sentence models, not word for word',
      'Look up and fix every article before you record',
      'Rehearse and make a first recording, part by part',
    ],
    steps: [
      {
        say: 'Guten Tag! Today you build the project. You write the script, you rehearse it, and by the end you make a first recording on your phone.',
        board: {
          title: 'GERM 102 · Lesson 14: Do it',
          lines: [
            'Write from models, not word for word',
            'The four parts, one at a time',
            'Look up every article',
            'Rehearse, then record in short takes',
          ],
        },
      },
      { say: 'Write like a builder. Take a sentence model, change the facts, and move on. Do not translate word for word, or you reach for words you lack.' },
      { say: 'Part one, family. Name two or three people with relation and age: Das ist mein Bruder Jan. Er ist neunzehn Jahre alt. Use sein and ihr.' },
      { say: 'Part two, the bakery. Write both sides: Frau Meinert says Was darf es sein? and you answer with ich möchte or ich nehme, an amount and bitte.' },
      { say: 'Part three, your week. Three days, each with a time, using am and um: Am Dienstag um halb drei habe ich Training. Check the halb.' },
      { say: 'Say each sentence aloud as you write it. If you stumble, it is too hard. Make it shorter or pick a simpler word, and write the stumble on a list.' },
      {
        say: 'Part four, your day. Five sentences in order with zuerst, dann and danach. Include two splitting verbs, and start two sentences with a time.',
        board: {
          title: 'Part four: Mein Tag',
          lines: [
            'Zuerst stehe ich um sieben Uhr auf.',
            'Dann frühstücke ich. Um acht lerne ich Deutsch.',
            'Danach kaufe ich ein.',
            'Am Abend lese ich ein Buch.',
            'Verb second, and the front piece goes last.',
          ],
        },
      },
      {
        say: 'Look up every noun you are unsure of in DWDS and write its article beside it. A wrong article is easier to fix now than in a recording.',
        board: {
          title: 'Look it up first',
          lines: [
            'der Käse · der Tee · der Saft (masculine)',
            'die Milch · die Butter · die Brezel (feminine)',
            'das Brot · das Wasser · das Brötchen (neuter)',
            'dwds.de shows der, die or das at the top',
          ],
        },
      },
      { say: 'Number the sentences. Twelve to fifteen sentences make about two minutes. You will use the numbers when you record, to know which take is which.' },
      { phrase: { text: 'Das ist mein Bruder Jan. Er ist neunzehn.', say: 'dahs ist mine BROO-duh YAHN. air ist NOYN-tsayn', means: 'This is my brother Jan. He is nineteen.' } },
      { phrase: { text: 'Am Dienstag um halb drei habe ich Training.', say: 'ahm DEENS-tahk oom HAHLP DRY HAH-buh ihh TRAY-ning', means: 'On Tuesday at 2:30 I have training.' } },
      { phrase: { text: 'Ich nehme ein Brötchen und einen Kaffee.', say: 'ihh NAY-muh ine BRUHT-hhen oont EYE-nen KAH-fay', means: 'I will take a roll and a coffee.' } },
      { phrase: { text: 'Danach lese ich ein Buch.', say: 'dah-NAHKH LAY-zuh ihh ine BOOKH', means: 'After that I read a book.' } },
      {
        check: {
          ask: 'Which version of the first sentence of part four is best?',
          replies: ['Ich um sieben Uhr stehe auf.', 'Zuerst stehe ich um sieben Uhr auf.', 'Ich aufstehe zuerst um sieben.'],
          right: 1,
          why: 'The verb is second, after Zuerst, and the front piece auf goes to the end. The other two put the verb in the wrong place.',
        },
      },
      { say: 'Number the takes. Eins, zwei, drei, vier: one for each part. When a take is bad, you redo only that number and the rest stay as they were.' },
      { say: 'Rehearse before you record. Read each part three times: slowly, at normal speed, and once without looking at the page. Stop at every full stop.' },
      {
        say: 'Then record, part by part. Hold your phone at arm’s length in a quiet room. Four short takes are easier than one long one, and you can redo a part.',
        board: {
          title: 'Recording tips',
          lines: [
            'A quiet room, the phone at arm’s length',
            'One part at a time, not all at once',
            'Slow down: stop at every full stop',
            'Say ch and ß carefully',
            'Keep every take, even a bad one',
          ],
        },
      },
      { speak: { text: 'Zuerst stehe ich um sieben Uhr auf.', say: 'tsoo-AIRST SHTAY-uh ihh oom ZEE-ben OOR owf', means: 'First I get up at seven o’clock.' } },
      { speak: { text: 'Ich möchte einen Kaffee und ein Brötchen.', say: 'ihh MUHH-tuh EYE-nen KAH-fay oont ine BRUHT-hhen', means: 'I would like a coffee and a roll.' } },
      { speak: { text: 'Am Abend lese ich ein Buch.', say: 'ahm AH-bent LAY-zuh ihh ine BOOKH', means: 'In the evening I read a book.' } },
      {
        check: {
          ask: 'You are unsure whether “Käse” is der, die or das. What do you do?',
          replies: ['Guess der and keep going', 'Look it up in DWDS before you write it', 'Leave out the article'],
          right: 1,
          why: 'Look it up now. A wrong article in a recording is a mistake you will repeat. Der Käse is masculine, so it is ich möchte den Käse or einen Käse.',
        },
      },
      {
        lab: {
          title: 'Rehearsal at the bakery counter',
          at: 1,
          intro: 'Come to the bakery counter. Frau Meinert has time before the rush. Use her as your listener while you rehearse part two.',
          steps: [
            { do: 'Say your greeting to her', see: 'Frau Meinert nods and says: “Guten Morgen! Was darf es sein?” You answer with your own order, out loud, in full sentences.' },
            {
              do: 'Order one drink and one food with amounts',
              ask: 'Which version is right?',
              replies: ['Ich möchte eine Tasse Tee und einen Kuchen.', 'Ich möchte ein Tasse Tee und ein Kuchen.', 'Ich möchte eine Tasse Tee und eine Kuchen.'],
              right: 0,
              why: 'Die Tasse is feminine, so eine Tasse. Der Kuchen is masculine and the thing wanted, so einen Kuchen.',
            },
            {
              do: 'She asks: “Sonst noch etwas?”',
              ask: 'You are finished. What do you say?',
              replies: ['Nein, danke, das ist alles.', 'Ja, Sie.', 'Wie spät ist es?'],
              right: 0,
              why: 'Nein, danke, das ist alles is the natural way to finish. The others do not answer the question.',
            },
            {
              do: 'Say the price back to her',
              ask: 'She says “Drei Euro zwanzig.” Which is it?',
              replies: ['3.20 euros', '13.20 euros', '3.12 euros'],
              right: 0,
              why: 'Drei Euro zwanzig is 3.20. Dreizehn would be 13, and zwölf would be 12.',
            },
            { do: 'Say it all once more without notes', see: 'This time you speak from memory. Frau Meinert says “Sehr gut.” You mark the two words you stumbled on, to check them in DWDS.' },
          ],
          record: 'Write the words you stumbled on, with their article and meaning, and say each five times.',
          after: 'Sehr gut. A rehearsal with a listener is worth three alone. Now your phone is the listener.',
        },
      },
      { translate: { ask: 'Write in German: This is my brother. He is nineteen.', accept: ['Das ist mein Bruder. Er ist neunzehn.', 'das ist mein bruder er ist neunzehn', 'das ist mein bruder. er ist neunzehn jahre alt.', 'das ist mein bruder. er ist neunzehn jahre alt'], hint: 'Das ist … Age takes sein.' } },
      { translate: { ask: 'Write in German: At eight o’clock I learn German.', accept: ['Um acht Uhr lerne ich Deutsch.', 'um acht uhr lerne ich deutsch'], hint: 'Verb second: Um acht Uhr lerne …' } },
      {
        listen: {
          text: 'Zuerst stehe ich um sieben Uhr auf. Dann frühstücke ich.',
          ask: 'What does she do after getting up?',
          replies: ['She learns German', 'She has breakfast', 'She reads a book'],
          right: 1,
          why: 'Dann frühstücke ich: then I have breakfast. Aufstehen came first, with auf at the end.',
        },
      },
      {
        explain: {
          ask: 'Explain how you write a script from sentence models instead of translating word for word.',
          look: ['model', 'facts', 'article'],
          model: 'You take a sentence you already know, like Ich habe einen Bruder, and change the facts. You look up every article before you write it. That way you only say what you can really say.',
        },
      },
      { pause: 'Fragen? Any questions about writing or recording? Ask me now. Then go and make your first take.' },
    ],
    recap: [
      'Write from sentence models, changing the facts, and look up every article before you write it.',
      'Four parts: family with sein and ihr, the bakery with ich möchte, your week with am and um, your day with verb second.',
      'Rehearse each part three times, then record part by part in a quiet room, at arm’s length, keeping every take.',
      'Mark the words you stumble on and check them in DWDS: that list is the start of your next lesson.',
    ],
    words: [
      { term: 'das Skript', means: 'the script', say: 'dahs SKRIPT' },
      { term: 'schreiben', means: 'to write', say: 'SHRY-ben' },
      { term: 'üben', means: 'to practice', say: 'EW-ben' },
      { term: 'laut', means: 'loud, aloud', say: 'LOWT' },
      { term: 'langsam', means: 'slowly', say: 'LAHNG-zahm' },
      { term: 'aufnehmen', means: 'to record', say: 'OWF-nay-men' },
      { term: 'der Satz', means: 'the sentence', say: 'dair ZAHTS' },
      { term: 'das Beispiel', means: 'the example', say: 'dahs BY-shpeel' },
      { term: 'danach', means: 'after that', say: 'dah-NAHKH' },
      { term: 'das Training', means: 'the training session', say: 'dahs TRAY-ning' },
    ],
    homework: {
      deed: 'Write your Mein Alltag script and record a first take of each part',
      how: '1. Write the script: about 120 words in four parts, from your plan. 2. Look up the article of every noun in DWDS and write it in. 3. Read each part aloud three times: slowly, normally, and without the page. 4. Record each part on your phone as its own short take. 5. Keep the script and the four takes together in one folder.',
      link: 'https://www.dwds.de',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'germ102-15',
    title: 'Your project: check it and make it better',
    minutes: 13,
    goals: [
      'Check your script with the four-pass checklist and a grammar checker',
      'Listen to your recording and find three words to fix',
      'Ask a real person for one piece of feedback and use it',
    ],
    steps: [
      {
        say: 'Guten Tag! A first draft is only a start. Today you check your project like a proofreader and a listener, and make it better.',
        board: {
          title: 'GERM 102 · Lesson 15: Improve it',
          lines: [
            'Check one: the page',
            'Check two: your voice',
            'Check three: a real person',
            'Fix one thing at a time',
          ],
        },
      },
      { say: 'Two checks matter, because a text can be correct and still sound wrong. The page needs grammar, and the recording needs a clear voice.' },
      {
        say: 'Check one is the page. Use the four-pass checklist from lesson eight on your script, with one colored pen for each pass.',
        board: {
          title: 'Check one: the page',
          lines: [
            '1 VERB: second? Splitting piece last?',
            '2 NOUN: article right? Masculine accusative?',
            '3 ENDING: ich -e, du -st, er -t? sein for age?',
            '4 SPELLING: capitals, ß, umlauts, numbers',
          ],
        },
      },
      { say: 'Count your mistakes and name each type. If most are articles, review the genders. If most are verbs, read the verb-second rule aloud.' },
      { say: 'Tools help, but not as a boss. LanguageTool is a free grammar and spelling checker for German. It can flag a wrong article or a capital.' },
      { say: 'A checker is sometimes wrong. When it flags something, ask why. If you cannot say why, look it up in DWDS before you accept the change.' },
      { say: 'Do not paste your whole script into a translator to fix it. You learn nothing, and the translator may change your meaning without telling you.' },
      {
        say: 'Here are the tools, each with one job. They are free and they work in a browser. Use the right one for the question you have.',
        board: {
          title: 'Free tools, each with a job',
          lines: [
            'DWDS: the article, the plural, the meaning',
            'dict.cc: translations with example phrases',
            'LanguageTool: grammar and spelling check',
            'Forvo: hear a word said by native speakers',
          ],
        },
      },
      { phrase: { text: 'Ich lese den Text noch einmal.', say: 'ihh LAY-zuh dayn TEKST nokh INE-mahl', means: 'I read the text once more.' } },
      { phrase: { text: 'Der Artikel ist falsch.', say: 'dair ar-TEE-kel ist FAHLSH', means: 'The article is wrong.' } },
      { phrase: { text: 'Jetzt ist der Satz richtig.', say: 'YETST ist dair ZAHTS RIHH-tihh', means: 'Now the sentence is correct.' } },
      { phrase: { text: 'Ich korrigiere den Fehler.', say: 'ihh ko-ri-GEE-ruh dayn FAY-luh', means: 'I correct the mistake.' } },
      {
        say: 'Check two is your voice. Listen once with the script and once without. Is it slow enough? Are the stresses right? Do you pause at every full stop?',
        board: {
          title: 'Check two: your voice',
          lines: [
            'Slow enough? Stop at every full stop',
            'The stress on the right syllable',
            'ch: ich (soft) and Bach (hard)',
            'Numbers: zwölf, zwanzig, dreißig',
          ],
        },
      },
      { say: 'Mark the three words you said worst. Look each one up on Forvo, listen to a native speaker, and say it five times. Then record the sentence again.' },
      {
        check: {
          ask: 'A grammar checker changes “einen Brötchen” to “ein Brötchen.” What should you do?',
          replies: ['Accept it only if you can say why', 'Reject every change a checker makes', 'Accept every change without thinking'],
          right: 0,
          why: 'Here it is right, because das Brötchen is neuter. A checker is a helper. Ask why before you accept it, so you learn the rule.',
        },
      },
      { say: 'Check three is a real person. Ask a teacher, a classmate or a German speaker you trust to read it. Ask: what is one thing I should fix?' },
      { say: 'Take one fix at a time. Change the script, then re-record only the part that changed. You do not need to start over, and a small fix is quick.' },
      { speak: { text: 'Ich lese den Text noch einmal.', say: 'ihh LAY-zuh dayn TEKST nokh INE-mahl', means: 'I read the text once more.' } },
      { speak: { text: 'Der Artikel ist falsch.', say: 'dair ar-TEE-kel ist FAHLSH', means: 'The article is wrong.' } },
      { speak: { text: 'Jetzt ist der Satz richtig.', say: 'YETST ist dair ZAHTS RIHH-tihh', means: 'Now the sentence is correct.' } },
      {
        check: {
          ask: 'You listened and said “ich” with a hard sound, like the end of “Bach.” What is the fix?',
          replies: ['Say it from the back of the throat', 'Say it with a soft hhh sound, as in ich', 'Leave the word out'],
          right: 1,
          why: 'After i, e, ä, ö, ü, and after a consonant as in Milch, the ch is soft, made with the tongue near the front of the mouth, as in ich. After a, o, u, au it is hard, as in Bach.',
        },
      },
      { translate: { ask: 'Write in German: I correct the sentence.', accept: ['Ich korrigiere den Satz.', 'ich korrigiere den satz'], hint: 'Der Satz is masculine and is what you correct.' } },
      { translate: { ask: 'Write in German: The article is wrong.', accept: ['Der Artikel ist falsch.', 'der artikel ist falsch'], hint: 'Start with der Artikel, then ist.' } },
      {
        listen: {
          text: 'Es heißt der Kaffee, nicht das Kaffee.',
          ask: 'Which article does the speaker say is right?',
          replies: ['die', 'der', 'das'],
          right: 1,
          why: 'Es heißt der Kaffee: it is called der Kaffee. Das Kaffee is the mistake the speaker warns about.',
        },
      },
      {
        explain: {
          ask: 'Explain why you check the page and your voice separately, and name one tool you would use for each.',
          look: ['grammar', 'voice', 'Forvo'],
          model: 'The page can be correct and the voice unclear, or the other way round. For the page I use the four-pass checklist and LanguageTool or DWDS. For the voice I use Forvo to hear a word and say it again.',
        },
      },
      { pause: 'Fragen? Any questions about checking? Ask me now. Then take your script and your recording and make them better.' },
    ],
    recap: [
      'Check the page with the four passes: verb, noun, ending, spelling. Count the mistakes and name their types.',
      'Use tools as helpers: DWDS for articles, LanguageTool for grammar, Forvo for sound. Ask why before you accept a change.',
      'Check your voice: slow, the right stress, a soft ich and a hard Bach. Re-record the three worst words.',
      'Ask a real person for one fix, and change one thing at a time. Re-record only the part you changed.',
    ],
    words: [
      { term: 'korrigieren', means: 'to correct', say: 'ko-ri-GEE-ren' },
      { term: 'der Text', means: 'the text', say: 'dair TEKST' },
      { term: 'der Artikel', means: 'the article', say: 'dair ar-TEE-kel' },
      { term: 'falsch', means: 'wrong', say: 'FAHLSH' },
      { term: 'richtig', means: 'correct', say: 'RIHH-tihh' },
      { term: 'jetzt', means: 'now', say: 'YETST' },
      { term: 'der Fehler', means: 'the mistake', say: 'dair FAY-luh' },
      { term: 'noch einmal', means: 'once more', say: 'nokh INE-mahl' },
      { term: 'hören', means: 'to hear', say: 'HUH-ren' },
      { term: 'die Aussprache', means: 'the pronunciation', say: 'dee OWS-shprah-khuh' },
    ],
    homework: {
      deed: 'Check and improve your script and recording, then re-record the fixes',
      how: '1. Run the four-pass checklist on your script and write a list of your mistakes, with their types. 2. Paste one or two sentences into LanguageTool at languagetool.org and ask yourself why for each suggestion. 3. Listen to your recording and mark three words you said badly. 4. Look each up on forvo.com, say it five times, and record the sentences again. 5. Ask one trusted person for one thing to fix. 6. Keep the marked page and the new takes.',
      link: 'https://languagetool.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'germ102-16',
    title: 'Your project: finish it, show it, name it',
    minutes: 14,
    goals: [
      'Finish the recording with an opening and a closing, and save it safely',
      'Show it to a person, with privacy in mind',
      'Name the work honestly on a résumé, in a portfolio and in an interview',
    ],
    steps: [
      {
        say: 'Guten Tag! Finishing is its own skill. Today you finish Mein Alltag, show it to someone, and learn how to describe it so it helps you in real life.',
        board: {
          title: 'GERM 102 · Lesson 16: Finish it',
          lines: [
            'The final recording',
            'Save it and show it',
            'Résumé, portfolio, interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Make the final recording: all four parts in a row, with an opening and a closing line. About two minutes in all. It need not be perfect.',
        board: {
          title: 'Opening and closing',
          lines: [
            'Hallo, ich heiße Alex. Das ist mein Alltag.',
            '… the four parts …',
            'Das war mein Alltag. Danke fürs Zuhören!',
            'Tschüss!',
          ],
        },
      },
      { say: 'Name the file so you can find it later: Mein-Alltag-GERM102 and the date. Keep the script and the recording together in one folder.' },
      { say: 'Back it up. Copy the folder to a second place, like a cloud drive or a USB stick. A project that exists once is lost the day your phone breaks.' },
      { say: 'Show it to one person. A friend, a family member, a teacher or your study group. Ask them to say one thing they understood and one thing they liked.' },
      { say: 'Before you share it online, think about what it shows: your face, voice, school, daily times. If in doubt, share it with one person only.' },
      { phrase: { text: 'Hallo, ich heiße Alex. Das ist mein Alltag.', say: 'HAH-loh, ihh HY-suh AH-leks. dahs ist mine AHL-tahk', means: 'Hello, my name is Alex. This is my everyday life.' } },
      { phrase: { text: 'Das war mein Alltag. Danke fürs Zuhören!', say: 'dahs VAHR mine AHL-tahk. DAHN-kuh fewrs TSOO-huh-ren', means: 'That was my everyday life. Thanks for listening!' } },
      { phrase: { text: 'Ich lerne gern Deutsch.', say: 'ihh LAIR-nuh GERN DOYTCH', means: 'I like learning German.' } },
      { phrase: { text: 'Tschüss und bis bald!', say: 'CHEWS oont bis BAHLT', means: 'Bye, and see you soon!' } },
      {
        say: 'Now put the work into words an employer can read. Be honest about the level. A1 is the first level of the European scale, which runs from A1 to C2.',
        board: {
          title: 'On a résumé',
          lines: [
            'Languages: German, beginner (A1), self-assessed',
            'Project: wrote and recorded a two-minute German',
            'self-introduction (family, ordering, time, my day)',
            'Can: introduce myself, order food, tell the time',
          ],
        },
      },
      { say: 'Honesty is the strategy. “Beginner, A1” with a recording as proof is believed. “Fluent” falls apart at the first German sentence they ask for.' },
      { say: 'In a portfolio, put the recording and the script side by side with one sentence about what you learned. A single page with a title is enough.' },
      { say: 'And keep going. Twenty minutes three times a week beats one long weekend. Re-record this project in a month to hear your growth.' },
      {
        check: {
          ask: 'How should a beginner list German on a résumé?',
          replies: ['German: fluent', 'German: beginner (A1), self-assessed, with the recording as a sample', 'German: advanced (C2)'],
          right: 1,
          why: 'Be honest about the level and show a sample. A1 is the first step of the European scale, and a recording is proof you can do real things at that level.',
        },
      },
      {
        say: 'In an interview, say it in twenty seconds. First in English: I am learning German, and I recorded an introduction. Then add a German sentence.',
        board: {
          title: 'The twenty-second answer',
          lines: [
            '“I am learning German at beginner level.”',
            '“I wrote and recorded a short introduction.”',
            '“It includes family, ordering and my day.”',
            'Then say: Ich lerne gern Deutsch.',
          ],
        },
      },
      {
        say: 'What next? GERM 103 and 104 are your next classes here. A real exam exists too: the Goethe-Zertifikat A1, or Start Deutsch 1. Read its pages first.',
        board: {
          title: 'Next steps',
          lines: [
            'GERM 103: Getting Things Done',
            'GERM 104: Getting Around',
            'Goethe-Zertifikat A1: Start Deutsch 1',
            'Free practice: Nicos Weg, Deutsche Welle',
            'A short habit: twenty minutes, three times a week',
          ],
        },
      },
      { speak: { text: 'Hallo, ich heiße Alex. Das ist mein Alltag.', say: 'HAH-loh, ihh HY-suh AH-leks. dahs ist mine AHL-tahk', means: 'Hello, my name is Alex. This is my everyday life.' } },
      { speak: { text: 'Danke fürs Zuhören! Tschüss!', say: 'DAHN-kuh fewrs TSOO-huh-ren! CHEWS', means: 'Thanks for listening! Bye!' } },
      { speak: { text: 'Ich lerne gern Deutsch.', say: 'ihh LAIR-nuh GERN DOYTCH', means: 'I like learning German.' } },
      {
        check: {
          ask: 'Your recording shows your street name in the background. You want to post it publicly. What do you do?',
          replies: ['Post it anyway', 'Re-record it or share it privately instead', 'Blur your voice only'],
          right: 1,
          why: 'A street name tells strangers where you live. Re-record somewhere else, or share the video privately with one trusted person.',
        },
      },
      {
        lab: {
          title: 'The interview table',
          at: 0,
          intro: 'Come to the demonstration table. I will play an interviewer who asks about your German. You answer, and we check each reply.',
          steps: [
            {
              do: 'She asks: “How good is your German?”',
              ask: 'What is the best honest answer?',
              replies: ['It is fluent, I just need practice.', 'I am a beginner at level A1, and I can show you a recording.', 'I do not speak it at all.'],
              right: 1,
              why: 'It is honest, specific, and it offers proof. A beginner who says so clearly is believed.',
            },
            {
              do: 'She says: “Say something in German.”',
              ask: 'Which sentence do you say?',
              replies: ['Ich lerne gern Deutsch.', 'Ich lernen gern Deutsch.', 'Ich Deutsch lerne gern.'],
              right: 0,
              why: 'The verb is second and matches ich: ich lerne. Gern follows the verb. The others break the verb rules.',
            },
            {
              do: 'She asks: “What did you learn from the project?”',
              ask: 'Which answer is most useful?',
              replies: ['A lot.', 'I learned to check my articles, and my speaking improved.', 'Nothing really.'],
              right: 1,
              why: 'A specific answer shows you reflected on the work. “A lot” says nothing, and “nothing” undersells you.',
            },
            { do: 'She asks: “What is next?”', see: 'You say: “I will continue with GERM 103 and practice for twenty minutes, three times a week.” She writes it down and nods.' },
          ],
          record: 'Write a twenty-second answer about your project, in English, with one German sentence at the end.',
          after: 'Sehr gut. You have finished the project, and you can say what it is worth.',
        },
      },
      { translate: { ask: 'Write in German: I am learning German.', accept: ['Ich lerne Deutsch.', 'ich lerne deutsch'], hint: 'Ich lerne … Deutsch has a capital.' } },
      { translate: { ask: 'Write in German: Thanks for listening!', accept: ['Danke fürs Zuhören!', 'Danke für das Zuhören!', 'danke fürs zuhören', 'danke fuers zuhoeren'], hint: 'Danke fürs … Zuhören is a noun here.' } },
      {
        listen: {
          text: 'Ich bin Anfängerin, Niveau A eins.',
          ask: 'What does the speaker say about her German?',
          replies: ['She is a beginner, level A1', 'She is fluent', 'She is advanced, level C1'],
          right: 0,
          why: 'Anfängerin is a woman who is a beginner, and Niveau A eins is level A1.',
        },
      },
      {
        note: {
          prompt: 'Write your résumé line and your twenty-second interview answer about the project.',
          example: 'German: beginner (A1). Project: wrote and recorded a two-minute German introduction.',
        },
      },
      { pause: 'Fragen? Any last questions about the project or what comes next? Ask me now. Then finish it and show it to someone.' },
    ],
    recap: [
      'Finish with an opening and a closing, name the file, and keep the script and recording together in two places.',
      'Show it to one person and ask what they understood. Keep personal details out when you share online.',
      'Be honest on a résumé: German, beginner (A1), self-assessed, with the project and the recording as proof.',
      'Next: GERM 103, the Goethe-Zertifikat A1 if you want an exam, and a short weekly habit of practice.',
    ],
    words: [
      { term: 'fertig', means: 'finished, ready', say: 'FER-tihh' },
      { term: 'die Aufnahme', means: 'the recording', say: 'dee OWF-nah-muh' },
      { term: 'zeigen', means: 'to show', say: 'TSY-gen' },
      { term: 'der Anfänger', means: 'the beginner', say: 'dair AHN-fen-ger' },
      { term: 'das Niveau', means: 'the level', say: 'dahs nee-VOH' },
      { term: 'der Lebenslauf', means: 'the résumé', say: 'dair LAY-bens-lowf' },
      { term: 'ehrlich', means: 'honest', say: 'AIR-lihh' },
      { term: 'Danke fürs Zuhören!', means: 'thanks for listening', say: 'DAHN-kuh fewrs TSOO-huh-ren' },
      { term: 'bis bald', means: 'see you soon', say: 'bis BAHLT' },
      { term: 'weiterlernen', means: 'to keep learning', say: 'VY-ter-lair-nen' },
    ],
    homework: {
      deed: 'Finish Mein Alltag, show it to one person, and write your résumé line',
      how: '1. Make the final recording: an opening line, the four parts, a closing line. Aim for about two minutes. 2. Name the file Mein-Alltag-GERM102 with the date and save the script and recording in one folder, copied to a second place. 3. Show it to one person you trust and write down one thing they understood and one thing to improve. 4. Write your résumé line and your twenty-second interview answer. 5. Keep all of it as your portfolio page.',
      link: 'https://learngerman.dw.com',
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
  {
    ask: 'Anna has a brother. Which completes the sentence: “___ Bruder heißt Paul.”?',
    replies: ['Ihr', 'Sein', 'Ihre', 'Seine'],
    right: 0,
    why: 'Anna is a woman, so the stem is ihr. Bruder is masculine and the subject, so there is no ending: ihr Bruder.',
  },
  {
    ask: 'What is the plural of “der Sohn” (the son)?',
    replies: ['die Sohns', 'die Söhne', 'die Sohnen', 'die Söhner'],
    right: 1,
    why: 'Sohn takes an umlaut and -e: die Söhne. Learn each plural with its noun, because there is no single rule.',
  },
  {
    ask: 'You want two cups of tea at a café. Which order is correct?',
    replies: ['Zwei Tasse Tee, bitte.', 'Zwei Tassen Tees, bitte.', 'Zwei Tassen Tee, bitte.', 'Zwei Tasse Tees, bitte.'],
    right: 2,
    why: 'Tasse is feminine, so after a number it takes -n: zwei Tassen. The drink after the amount does not change: Tee.',
  },
  {
    ask: 'The clock shows 5:25. How do you say it in everyday German?',
    replies: ['Fünf vor halb fünf', 'Fünf nach halb fünf', 'Fünf nach halb sechs', 'Fünf vor halb sechs'],
    right: 3,
    why: 'Halb sechs is 5:30, and five minutes before it is 5:25: fünf vor halb sechs.',
  },
  {
    ask: 'Which sentence correctly says that someone is twenty years old?',
    replies: ['Ich habe zwanzig Jahre.', 'Ich habe zwanzig Jahre alt.', 'Ich bin zwanzig alt.', 'Ich bin zwanzig Jahre alt.'],
    right: 3,
    why: 'Age uses sein, and “Jahre alt” completes it: ich bin zwanzig Jahre alt. German does not say “I have twenty years.”',
  },
  {
    ask: 'Behind a bakery counter, a customer asks if a cake has nuts and you are not sure. What do you say?',
    replies: ['Nein, bestimmt nicht.', 'Ja, bestimmt.', 'Einen Moment, ich frage die Chefin.', 'Das weiß ich nicht, tschüss.'],
    right: 2,
    why: 'With allergies a guess can hurt someone. Ask the person who knows, and tell the customer that you are doing it.',
  },
  {
    ask: 'At the station you hear: “Der Zug hat zehn Minuten Verspätung.” What does it mean?',
    replies: ['The train is ten minutes late.', 'The train leaves in ten minutes.', 'The train was cancelled.', 'The train is ten minutes early.'],
    right: 0,
    why: 'Verspätung is a delay. Zehn Minuten Verspätung means ten minutes late.',
  },
  {
    ask: 'Which greeting is right for a formal email to Frau Meinert, whom you do not know well?',
    replies: ['Hallo Frau Meinert!', 'Liebe Meinert,', 'Tschüss Frau Meinert,', 'Sehr geehrte Frau Meinert,'],
    right: 3,
    why: 'Sehr geehrte, with -e because Frau is feminine, is the formal greeting. Hallo and Liebe are for people you know well.',
  },
  {
    ask: 'Which is the usual order in a German address line?',
    replies: ['12345 Musterstadt, Musterstraße 12', 'Musterstraße 12, 12345 Musterstadt', 'Musterstadt 12345, 12 Musterstraße', '12 Musterstraße, Musterstadt 12345'],
    right: 1,
    why: 'The street comes first, then the house number. In the place line the five-digit Postleitzahl comes before the city.',
  },
  {
    ask: 'How should a beginner honestly list German on a résumé?',
    replies: ['German: beginner (A1), self-assessed', 'German: fluent', 'German: native level', 'German: advanced (C2)'],
    right: 0,
    why: 'Be honest about the level. A1 is the first step of the European scale, and a recording of real German is proof at that level.',
  },
];
