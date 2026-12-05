// REL 201 — The Bible: Scriptures & Their World. Professor Anand Kolhatkar, the
// Room of Many Doors (the Atheneum). The Hebrew Bible's stories, law and
// prophets; how the books were written and collected; the Gospels and the early
// Christian movement; and how scripture is read — as history, as literature and
// as tradition. Taught as a scholar of religion teaches it: no side taken. Its
// stations: 0 the demonstration table (two creation stories, Psalm 137), 1 the
// sacred shelf (a Torah scroll and its pointer, the four Gospels' last words),
// 2 the prayer case (unused here). Imani, the curator's assistant, keeps the
// shelf. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'rel201-1',
    title: 'The Hebrew Bible: stories, law and prophets',
    minutes: 12,
    goals: [
      'Name the three parts of the Hebrew Bible and what each holds',
      'Tell narrative, law, prophecy and poetry apart',
      'Say what a biblical prophet actually did',
    ],
    steps: [
      {
        say: 'Welcome back to the Room of Many Doors. This class reads the Bible the way a historian reads any ancient library: carefully, and with no side taken.',
        board: {
          title: 'REL 201 · Lesson 1: The Hebrew Bible',
          lines: [
            'Three parts: Torah, Prophets, Writings',
            'Four kinds of writing: story, law, prophecy, poetry',
            'Today: what is in it, and what a prophet was',
          ],
        },
      },
      {
        say: 'Jews call this collection the Tanakh. It is an acronym: T for Torah (teaching), N for Nevi’im (prophets), K for Ketuvim (writings).',
        board: {
          title: 'The Tanakh',
          lines: [
            'T · Torah (“teaching”): Genesis to Deuteronomy, 5 books',
            'N · Nevi’im (“prophets”): Joshua to Malachi',
            'K · Ketuvim (“writings”): Psalms, Proverbs, Job, Ruth…',
            'Christians call the same books the Old Testament',
          ],
        },
      },
      { say: 'The Torah is five books: Genesis, Exodus, Leviticus, Numbers and Deuteronomy. It is also called the Five Books of Moses.' },
      { say: 'It opens with stories: creation, the flood, Abraham and Sarah, Joseph. Then Exodus: slavery, Moses, the escape, and the Passover Jews still keep.' },
      {
        say: 'Under the stories runs one idea: a covenant, a binding agreement between God and a people. The Torah tells its history and its terms.',
        board: {
          title: 'Covenant',
          lines: [
            'A covenant is a solemn agreement, like a treaty',
            'Abraham: a promise of land and descendants',
            'Sinai (Exodus): a people agrees to keep the law',
            'Law and story belong together',
          ],
        },
      },
      {
        say: 'Then the law. The Ten Commandments sit in Exodus 20, with a second version in Deuteronomy 5. Leviticus adds rules on worship, food and daily fairness.',
        board: {
          title: 'Law: how to live inside the covenant',
          lines: [
            'Ten Commandments: Exodus 20, Deuteronomy 5',
            'Leviticus 19:18: “love your neighbor as yourself”',
            'Jewish tradition counts 613 commands in the Torah',
            'Ritual rules and everyday fairness side by side',
          ],
        },
      },
      {
        check: {
          ask: 'Leviticus 19:18 says, “Love your neighbor as yourself.” What kind of writing is that line?',
          replies: ['A law, a command inside the covenant', 'A prophecy about the future', 'A story about an ancestor', 'A poem of praise'],
          right: 0,
          why: 'It is phrased as a command and sits in a block of rules. Law in the Hebrew Bible is not only ritual: this one is about everyday ethics.',
        },
      },
      { say: 'A famous law: “an eye for an eye,” in Exodus 21. It limits revenge to a fair measure. Later Jewish tradition read it as payment for damages.' },
      {
        say: 'Now the Prophets. The Former Prophets tell history: Joshua, Judges, Samuel, Kings. The Latter: Isaiah, Jeremiah, Ezekiel and the Twelve.',
        board: {
          title: 'Prophets (Nevi’im)',
          lines: [
            'Former: Joshua, Judges, Samuel, Kings (history as story)',
            'Latter: Isaiah, Jeremiah, Ezekiel, the Twelve',
            'The Twelve: Hosea, Amos, Micah… (short books)',
          ],
        },
      },
      { say: 'A prophet was not mainly a fortune-teller. He spoke for God to his own day, often to kings, about justice, worship and the poor.' },
      { say: 'Amos 5:24: “Let justice roll down like waters.” Isaiah 2:4: “beat their swords into plowshares.” Both still appear in speeches.' },
      {
        check: {
          ask: 'Amos stands in a marketplace and denounces merchants who cheat the poor. What is he doing?',
          replies: ['Predicting the date of the end of the world', 'Speaking for God against injustice in his own day', 'Writing a law code for the kingdom', 'Telling a story of the first ancestors'],
          right: 1,
          why: 'Prophets mostly confronted their own society. Any prediction was usually a warning that depended on how people behaved, not a timetable.',
        },
      },
      { say: 'The Writings are everything else: Psalms, Proverbs, Job, Ruth, Esther, Daniel. Songs, wise sayings, short novels, and a book that argues with God.' },
      { say: 'Psalms are poems, and Hebrew poetry rhymes ideas, not sounds. One line says something and the next says it again in new words: parallelism.' },
      {
        lab: {
          title: 'A Torah scroll and its pointer',
          at: 1,
          intro: 'Come to the sacred shelf. Imani has a study replica of a Torah scroll out for us. Notice how it is treated.',
          steps: [
            {
              do: 'Look at the scroll',
              see: 'It is handwritten on parchment in Hebrew, in tall columns, wound on two wooden rollers. There are no vowel marks and no punctuation, only spaces between the words.',
            },
            {
              do: 'Notice the pointer',
              ask: 'Readers follow the words with a silver pointer called a yad. Why not a finger?',
              replies: ['Touching the parchment is avoided, out of respect and to protect it', 'The words are too small to see without a pointer', 'The pointer is part of the spelling'],
              right: 0,
              why: 'A hand-written scroll is precious and treated as holy, so readers keep skin off the page. Yad is the Hebrew word for hand.',
            },
            {
              do: 'Ask how it is read',
              see: 'Imani explains: it is read aloud in a yearly cycle, one portion each week. On the holiday of Simchat Torah the last lines are read and the first lines begin again.',
            },
            {
              do: 'File a book on the shelf',
              ask: 'The shelf has three trays: Torah, Prophets, Writings. Where does the book of Psalms go?',
              replies: ['Torah', 'Prophets', 'Writings'],
              right: 2,
              why: 'Psalms is the first great book of the Writings. A Christian Bible shelves it differently, between Job and Proverbs, in a section of poetry.',
            },
          ],
          record: 'In your own words: what does the pointer tell you about how Jews treat the Torah?',
          after: 'The scroll is a book and also an object of reverence. A scholar notices both.',
        },
      },
      {
        say: 'A Christian Old Testament holds these books in a different order, ending with the prophets, so the story points toward what comes next.',
      },
      {
        note: {
          prompt: 'Write the three parts of the Tanakh and one example book of each, in your own words.',
          example: 'Torah: Exodus. Prophets: Isaiah. Writings: Psalms.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The Hebrew Bible, the Tanakh, has three parts: Torah (five books), Nevi’im (Prophets) and Ketuvim (Writings).',
      'It mixes story, law, prophecy and poetry, and a covenant between God and a people runs through all of it.',
      'Prophets spoke for God to their own time, mostly about justice and worship, and were not mainly fortune-tellers.',
      'Christians read the same books as the Old Testament, in a different order.',
    ],
    words: [
      { term: 'Tanakh', means: 'the Hebrew Bible: Torah, Nevi’im and Ketuvim' },
      { term: 'Torah', means: 'teaching; the first five books of the Bible' },
      { term: 'covenant', means: 'a binding agreement between God and a people' },
      { term: 'prophet', means: 'one who speaks for God to the people of his own day' },
      { term: 'parallelism', means: 'Hebrew poetry that says one idea twice in different words' },
    ],
    homework: {
      deed: 'Read Amos 5 and Isaiah 2:1–5 and note what each asks of society',
      how: 'Open any Bible or the free Jewish text library Sefaria. Read Amos 5:21–24 and Isaiah 2:1–5. Write two sentences on each: what is the complaint or the hope, and who is it aimed at? About fifteen minutes.',
      link: 'https://www.sefaria.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'rel201-2',
    title: 'How the Bible was written and collected',
    minutes: 13,
    goals: [
      'Explain why many scholars think the Torah was woven from several sources',
      'Say what a canon is and why Bibles differ in size',
      'Tell how ancient manuscripts and translations reach us',
    ],
    steps: [
      {
        say: 'Nobody sat down and wrote “the Bible.” It is a library, written by many hands over about a thousand years, then collected. Today: how.',
        board: {
          title: 'REL 201 · Lesson 2: Writing and collecting',
          lines: [
            'Who wrote it, and when?',
            'Who decided which books count?',
            'How do old copies reach us?',
          ],
        },
      },
      { say: 'Many stories were told aloud for generations before anyone wrote them down. Writing then fixed them, and scribes kept copying and editing.' },
      { say: 'Many scholars think the library took shape around a disaster. In 586 BCE Babylon destroyed Jerusalem and its Temple, and took many leaders into exile.' },
      { say: 'In exile, scribes gathered and arranged the people’s old traditions. When some returned under the Persians, those writings became their center.' },
      {
        say: 'Readers have long noticed doublets: the same event told twice, differently. The first two chapters of Genesis give two creation accounts.',
        board: {
          title: 'Two creation accounts',
          lines: [
            'Genesis 1:1–2:3: six days; humans made last',
            'Genesis 2:4 on: a man first, then plants, animals, a woman',
            'Different style, different name for God',
          ],
        },
      },
      { say: 'The flood is also told with two sets of details. Genesis 6:19 says two of every animal. Genesis 7:2 says seven pairs of the clean animals.' },
      {
        say: 'In the late 1800s Julius Wellhausen gave a famous account of this: the Torah is woven from several sources, which later editors joined.',
        board: {
          title: 'The documentary hypothesis',
          lines: [
            'J: calls God YHWH, vivid stories',
            'E: calls God Elohim',
            'D: Deuteronomy, a speech by Moses',
            'P: priestly: ritual, genealogies, Genesis 1',
          ],
        },
      },
      { say: 'Careful: this is a theory, and scholars still debate it. Traditional Jews and Christians hold that Moses wrote the Torah. A class can teach both.' },
      {
        check: {
          ask: 'Why do many scholars think the Torah combines several sources?',
          replies: ['No ancient writer could write that much', 'It contains repeated stories told in different ways and styles', 'It was written in two languages', 'Its books are all the same length'],
          right: 1,
          why: 'Doublets, shifts in vocabulary and in the name of God are the main clues. It is evidence in the text itself, not a claim about faith.',
        },
      },
      {
        say: 'Now the word canon. A canon is the official list of books a community accepts as scripture. It is a Greek word that began as a carpenter’s rule.',
        board: {
          title: 'Canon: the list of books',
          lines: [
            'Jewish Tanakh: 24 books',
            'Protestant Bible: 39 + 27 = 66',
            'Catholic Bible: 46 + 27 = 73',
            'Orthodox Bibles: a few more still',
          ],
        },
      },
      { say: 'Why different lists? From the 200s BCE, Jews in Egypt put their scriptures into Greek, the Septuagint, with extra books. Early Christians used it.' },
      { say: 'Protestant reformers in the 1500s went back to the shorter Hebrew list. The Catholic Church affirmed the longer one at the Council of Trent in 1546.' },
      {
        check: {
          ask: 'A Protestant and a Catholic compare Bibles. The Catholic Old Testament is longer. What explains it?',
          replies: ['Catholics added books after 1900', 'Protestants wrote their own shorter Bible', 'Catholics follow the longer Greek list; Protestants the shorter Hebrew one', 'The books were lost in translation'],
          right: 2,
          why: 'Two old lists existed: the Hebrew one and the longer Greek Septuagint. Each tradition chose one. Neither is a modern addition.',
        },
      },
      { say: 'The New Testament list grew gradually. Churches used books they trusted. In 367 the bishop Athanasius wrote a letter naming the same 27 we have today.' },
      {
        lab: {
          title: 'Two creation stories, side by side',
          at: 0,
          intro: 'Come to the demonstration table. I have laid Genesis 1 and Genesis 2 next to each other. Read them as an editor would.',
          steps: [
            {
              do: 'Read Genesis 1',
              see: 'God speaks and things appear, over six days. The order: light, sky, land and plants, sun and moon, sea and sky creatures, land animals, and last of all humans, male and female together.',
            },
            {
              do: 'Read Genesis 2:4 and following',
              see: 'Here God forms a man from the dust and plants a garden. Animals come next, as companions for him. Only then is a woman made. God is called “the LORD God.”',
            },
            {
              do: 'Compare the order of creation',
              ask: 'In which account are humans created BEFORE the animals?',
              replies: ['Genesis 1', 'Genesis 2', 'Neither: both put animals first'],
              right: 1,
              why: 'In Genesis 1 humans come last. In Genesis 2 the man is made first. The two accounts disagree on the order.',
            },
            {
              do: 'Ask what the editor did',
              ask: 'Both accounts stand in the book, one after the other. What does that suggest?',
              replies: ['A later editor kept both traditions rather than choosing one', 'The author forgot the first account', 'One of them was added last week'],
              right: 0,
              why: 'The editors seem to have respected what they inherited. That tells scholars the book is gathered, not written in one sitting.',
            },
          ],
          record: 'In your own words: what is one way readers of faith might explain the two accounts, other than two sources?',
          after: 'Some readers see two complementary views of one creation. Scholars note the seam; many believers find meaning in it. Both start with the text.',
        },
      },
      { say: 'We have no original of any biblical book. Everything is a copy of a copy, made by hand, and scholars compare copies to catch slips.' },
      { say: 'Translation came too. Jerome made the Latin Vulgate about 400. The King James Version of 1611 shaped English, and many versions have followed.' },
      { say: 'In 1947 shepherds found the Dead Sea Scrolls in caves near Qumran. About 2,000 years old, they hold parts of nearly every book.' },
      {
        check: {
          ask: 'Scholars compared a 2,000-year-old Isaiah scroll with copies made about 1,000 years later. What did they find?',
          replies: ['Nearly the same text, with small differences in spelling and wording', 'A completely different book', 'Exactly the same, letter for letter', 'Only the first chapter survived'],
          right: 0,
          why: 'The match is close, not perfect. Small differences show hand copying; the close match shows how carefully scribes worked.',
        },
      },
      {
        solve: {
          title: 'Count the Catholic Old Testament',
          prompt: 'The Catholic Bible has 73 books in all. Its New Testament has 27 books. How many books are in the Catholic Old Testament?',
          answer: 46,
          unit: 'books',
          hints: ['The whole Bible is the Old Testament plus the New Testament.', 'Subtract the New Testament’s 27 from 73.'],
          solution: 'Total 73 = Old Testament + New Testament (27). So Old Testament = 73 − 27 = 46. The Protestant Old Testament has 39. The seven extra Catholic books are the difference.',
          after: 'Forty-six against 39: the gap is the books from the Greek list, the ones the Reformers set aside.',
        },
      },
      {
        explain: {
          ask: 'A friend asks why her Catholic Bible has more books than his Protestant one. Explain in a few sentences.',
          look: ['Septuagint', 'Hebrew', 'canon', 'Reformation'],
          model: 'Different communities have different canons. The Catholic Old Testament follows the longer Greek list, the Septuagint. Protestant reformers returned to the shorter Hebrew list, so their Old Testament has 39 books to the Catholic 46.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The Bible is a library written by many people over about a thousand years, and many scholars see the Torah as woven from several sources.',
      'A canon is a community’s official list of scripture; Jewish, Protestant, Catholic and Orthodox canons differ.',
      'No original manuscripts survive; the Dead Sea Scrolls show that copying over 2,000 years was careful.',
    ],
    words: [
      { term: 'canon', means: 'the official list of books a community accepts as scripture' },
      { term: 'Septuagint', means: 'the Greek translation of the Hebrew scriptures, from the 200s BCE' },
      { term: 'doublet', means: 'the same event told twice, in different ways' },
      { term: 'exile', means: 'the removal of many of Judah’s people to Babylon, 597 and 586 BCE' },
      { term: 'Dead Sea Scrolls', means: 'ancient manuscripts found near Qumran, from 1947' },
    ],
    homework: {
      deed: 'Read Genesis 1 and Genesis 2 side by side and list three differences',
      how: 'Open Genesis 1:1–2:3 and Genesis 2:4–25 in the same translation. Write down three differences you can see (the order, the way God acts, the name of God). Then write one sentence on what you think the editor intended. About twenty minutes.',
      link: 'https://www.sefaria.org/Genesis.1',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'rel201-3',
    title: 'The Gospels and the early Christian movement',
    minutes: 13,
    goals: [
      'Say what the four Gospels are and how Matthew, Mark and Luke relate',
      'Place Paul’s letters, the Gospels and Acts in time',
      'Describe how a Jewish movement became a separate religion',
    ],
    steps: [
      {
        say: 'Today we move to the New Testament, the second part of the Christian Bible. I will describe how scholars read it, whatever anyone believes.',
        board: {
          title: 'REL 201 · Lesson 3: The Gospels',
          lines: [
            'Four Gospels, one man, four portraits',
            'Earliest writings: Paul’s letters',
            'A Jewish movement spreads across the empire',
          ],
        },
      },
      { say: 'Jesus of Nazareth was a Jewish teacher from Galilee, under Roman rule. He was crucified in Jerusalem under Pontius Pilate, about the year 30.' },
      { say: 'He wrote nothing down. What we have are accounts written by followers decades later, in Greek. The word gospel means “good news.”' },
      {
        say: 'The Gospels do not name their authors in the text. The names Matthew, Mark, Luke and John came with tradition, by about the second century.',
        board: {
          title: 'The four Gospels (scholars’ usual dates)',
          lines: [
            'Mark: about 70, the shortest and likely first',
            'Matthew and Luke: about 80–90',
            'John: about 90–100',
            'All anonymous in the text',
          ],
        },
      },
      {
        say: 'Matthew, Mark and Luke tell much the same story in much the same words. They are called the Synoptic Gospels: synoptic means “seen together.”',
        board: {
          title: 'The Synoptic question',
          lines: [
            'Mark: the shortest, probably first',
            'Matthew and Luke: reuse much of Mark, often word for word',
            'Q: sayings Matthew and Luke share that Mark lacks',
            'John: its own style and its own scenes',
          ],
        },
      },
      { say: 'Most scholars think Mark came first and Matthew and Luke used it. They also share sayings not in Mark, called Q, from German Quelle, “source.”' },
      {
        check: {
          ask: 'Matthew and Luke both repeat many passages from Mark. What do most scholars conclude?',
          replies: ['Mark copied from both of them', 'They used Mark as one of their sources', 'All three were written the same day', 'They were translated from John'],
          right: 1,
          why: 'Mark is shorter and simpler, and its wording shows up inside the longer books. Most scholars reason that the later writers built on the earlier one.',
        },
      },
      { say: 'John is different: long speeches, no parables, and “I am the light of the world.” It reads more like reflection.' },
      {
        say: 'Here is a surprise: the earliest Christian writings are not Gospels. They are letters by Paul, written around the years 50 to 60, before any Gospel.',
        board: {
          title: 'The order they were written',
          lines: [
            'About 50–60: Paul’s letters (1 Thessalonians is early)',
            'About 70: Mark',
            'About 80–90: Matthew, Luke and Acts',
            'About 90–100: John',
          ],
        },
      },
      { say: 'Paul was a Jew and a Pharisee who joined the movement and traveled the empire. Seven letters, such as Romans and Galatians, are undisputed.' },
      { say: 'Acts, Luke’s sequel, tells how the movement spread from Jerusalem. It says the believers were first called “Christians” in Antioch.' },
      {
        lab: {
          title: 'Four accounts of one moment',
          at: 1,
          intro: 'Come to the sacred shelf. Imani has the four Gospels open to the same scene, the death of Jesus. Compare what each reports him saying.',
          steps: [
            {
              do: 'Read Mark 15:34',
              see: 'Mark has Jesus cry out in Aramaic, “My God, my God, why have you forsaken me?” It is a line from Psalm 22. It is the only saying Mark gives from the cross; Jesus then cries out again and dies.',
            },
            {
              do: 'Read Matthew 27:46',
              see: 'Matthew gives nearly the same cry, in nearly the same words, as Mark.',
            },
            {
              do: 'Read Luke 23:46 and John 19:30',
              see: 'In Luke, Jesus says, “Father, into your hands I commit my spirit.” In John, he says, “It is finished.” Each of these is quite different from Mark’s.',
            },
            {
              do: 'Explain the pattern',
              ask: 'Matthew nearly repeats Mark; Luke and John differ. What is the best reading?',
              replies: ['Matthew used Mark, while Luke and John shaped the scene differently', 'Three of them made it up', 'Mark copied Matthew', 'Only one of them was at the cross'],
              right: 0,
              why: 'It fits the relationships we just learned. Each writer tells the death the way his community understood it, which is what scholars call each Gospel’s own emphasis.',
            },
          ],
          record: 'In your own words: why might four careful writers tell one scene differently?',
          after: 'Differences like these are why scholars read the Gospels side by side. Believers read them as four portraits that complete one another.',
        },
      },
      { say: 'At first this was a movement within Judaism. The big question was whether non-Jews could join without keeping the whole Jewish law. Paul said yes.' },
      {
        say: 'Acts 15 describes a meeting in Jerusalem, about the year 49, that settled it for non-Jews. Over centuries the two communities slowly drew apart.',
        board: {
          title: 'From a Jewish movement to a new religion',
          lines: [
            'About 30: Jesus teaches in Galilee and Jerusalem',
            'About 49: Jerusalem meeting on non-Jewish believers',
            '313: Constantine grants toleration',
            '325: bishops meet at Nicaea',
          ],
        },
      },
      { say: 'The movement was small and sometimes persecuted. The emperor Constantine granted toleration in 313 and called the bishops to Nicaea in 325.' },
      {
        check: {
          ask: 'Which of these was written EARLIEST?',
          replies: ['The Gospel of John', 'The Acts of the Apostles', 'Paul’s letter to the Galatians', 'The Gospel of Luke'],
          right: 2,
          why: 'Paul’s letters date to about the 50s. All four Gospels came after, and Acts after Luke.',
        },
      },
      {
        note: {
          prompt: 'Write the Gospels in the order they were written, and one fact about each in your own words.',
          example: 'Mark: shortest, probably first. Matthew and Luke built on Mark. John: different style.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Matthew, Mark and Luke are the Synoptic Gospels; most scholars think Mark was first and the other two used it.',
      'Paul’s letters, from about 50 to 60, are the earliest Christian writings, earlier than every Gospel.',
      'Christianity began as a Jewish movement; the question of non-Jewish members, and slow separation, made it a new religion.',
    ],
    words: [
      { term: 'gospel', means: 'good news; an account of the life and teaching of Jesus' },
      { term: 'Synoptic', means: 'Matthew, Mark and Luke, which are seen together because they are alike' },
      { term: 'Q', means: 'the name for sayings shared by Matthew and Luke but not in Mark' },
      { term: 'epistle', means: 'a letter in the New Testament, such as Paul’s' },
      { term: 'Acts', means: 'the New Testament book telling the movement’s early spread' },
    ],
    homework: {
      deed: 'Compare Mark 15 and Luke 23 in your own words',
      how: 'Read Mark 15:33–39 and Luke 23:44–49. Write down the words each says Jesus spoke, what the bystanders do, and one difference you did not expect. Ten to fifteen minutes.',
      link: 'https://www.biblegateway.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'rel201-4',
    title: 'Reading scripture: history, literature and tradition',
    minutes: 13,
    goals: [
      'Read a passage by asking who, when, what kind and for whom',
      'Explain how Jewish and Christian traditions read one story differently',
      'Explain a familiar biblical phrase from its original setting',
    ],
    steps: [
      {
        say: 'So far we have read the Bible as a historian would. Today we set three ways of reading side by side, each asking a different question.',
        board: {
          title: 'REL 201 · Lesson 4: Three ways to read',
          lines: [
            'History: who, when, for whom?',
            'Literature: what kind of writing is this?',
            'Tradition: how has a community read it?',
          ],
        },
      },
      { say: 'Reading well is a habit, not a talent. Run the same four questions on every passage, and a strange page quickly becomes a readable one.' },
      { say: 'First, history. Ask who wrote it, when, to whom, and why. A psalm written by exiles reads very differently from one written for a king.' },
      {
        say: 'Second, literature. Is it a story, a law, a poem, a letter? Reading a parable as a news report, or a poem as a rule, is a mistake of kind.',
        board: {
          title: 'Four questions before you interpret',
          lines: [
            '1. Who is speaking, and to whom?',
            '2. When, and in what world?',
            '3. What kind of writing is it?',
            '4. What do readers since then do with it?',
          ],
        },
      },
      { say: 'Third, tradition. Communities do not only read a text; they live with it. Their sermons, commentaries and holidays are part of what the text means.' },
      {
        say: 'Judaism has a tradition of commentary called midrash, and the Talmud records rabbis arguing over a verse. Argument is part of the method.',
        board: {
          title: 'Tradition at work',
          lines: [
            'Jewish: midrash and the Talmud, argument as method',
            'Medieval Christian: four layers of meaning',
            'Protestant: “scripture alone” (Luther, 1500s)',
            'Catholic and Orthodox: scripture with tradition',
          ],
        },
      },
      { say: 'Christians differ too. Medieval writers sought four layers of meaning. Luther urged “scripture alone.” Catholics and Orthodox weigh tradition too.' },
      {
        say: 'Take Genesis 22, where Abraham is told to offer up his son Isaac and is stopped at the last moment. Jews call it the Akedah, the “binding.”',
        board: {
          title: 'Genesis 22 across traditions',
          lines: [
            'Judaism: the Akedah, read on Rosh Hashanah',
            'Christianity: often read as foreshadowing Jesus’ death',
            'Islam: the story is in the Qur’an; the son is unnamed',
            'Same text, three communities, three emphases',
          ],
        },
      },
      {
        check: {
          ask: 'Why might Jews and Christians read Genesis 22 differently, using the same words?',
          replies: ['One group misreads the words', 'Each reads it inside its own tradition and holy days', 'The text changed between them', 'Only one has the full version'],
          right: 1,
          why: 'The words are the same; what differs is the frame. Judaism reads it at the new year, as a test of trust. Christianity often reads it as a pattern of sacrifice.',
        },
      },
      {
        say: 'The same book has served opposite sides. In 1865 Abraham Lincoln noted that both North and South read the same Bible and prayed to the same God.',
        board: {
          title: 'One book, opposite uses',
          lines: [
            'Exodus: freedom, in “Go Down, Moses”',
            'Other verses: quoted to defend slavery',
            'Ask what each reader did with the text',
          ],
        },
      },
      { say: 'The Exodus story gave enslaved Americans the song “Go Down, Moses.” Slaveholders quoted other verses. Ask what each side did with the text.' },
      {
        check: {
          ask: 'Someone reads Proverbs’ wise sayings as an iron promise that good people never suffer. What is the mistake?',
          replies: ['Reading history as if it were poetry', 'Taking a book of general sayings as a law with no exceptions', 'Reading it in English', 'Ignoring that it was written by exiles'],
          right: 1,
          why: 'Proverbs gives rules of thumb, not guarantees; the book of Job pushes back on exactly that idea. Knowing the genre prevents the mistake.',
        },
      },
      {
        lab: {
          title: 'Psalm 137 in its setting',
          at: 0,
          intro: 'Come to the demonstration table. I have Psalm 137 here. It opens gently and ends with a harsh line. Let us place it in its world before judging it.',
          steps: [
            {
              do: 'Read the opening',
              see: '“By the rivers of Babylon, there we sat down and wept when we remembered Zion.” The speakers are exiles, far from Jerusalem, asked by their captors to sing.',
            },
            {
              do: 'Date the poem',
              see: 'Babylon destroyed Jerusalem in 586 BCE. This psalm was written in exile or soon after, by people who had just watched their city burn and their neighbors killed or taken away.',
            },
            {
              do: 'Read the last verse',
              see: 'The psalm ends by wishing violence on Babylon’s children. Readers have always found it hard. Some communities leave these lines out of public worship.',
            },
            {
              do: 'Choose a reading',
              ask: 'Which reading takes the historical setting seriously?',
              replies: ['A cry of grief and rage from traumatized exiles, set down in a song', 'A command for believers to follow today', 'A pleasant poem about rivers', 'A prediction about a future war'],
              right: 0,
              why: 'The setting explains the poem: it voices raw trauma. Reading it as a divine command today ignores who wrote it and when.',
            },
          ],
          record: 'In your own words: how does knowing the date and the speaker change how the last verse feels?',
          after: 'Context does not make a hard text easy, but it tells you what kind of text it is. That is the first job of a careful reader.',
        },
      },
      { say: 'A last example of tradition at work: phrases we still use. “The writing on the wall” comes from Daniel 5. “By the skin of my teeth” is from Job 19:20.' },
      { say: '“A good Samaritan” comes from a story in Luke 10. Its setting matters: Jews and Samaritans were neighbors who had been enemies for generations.' },
      {
        code: {
          title: 'Explain a familiar phrase from its setting',
          kind: 'write',
          prompt: 'In three to five sentences, explain what a “good Samaritan” meant to the first listeners of Jesus’ story in Luke 10, and what the phrase means today.',
          starter: 'A good Samaritan is a nice person.',
          tests: [
            { name: 'Names the Samaritan and the story', uses: 'samaritan', flags: 'i' },
            { name: 'Gives the setting (Luke, or Jesus, or the parable)', uses: 'luke|jesus|parable', flags: 'i' },
            { name: 'Notes the hostility between the groups', uses: 'enem|hostil|despis|outsider|hated|tension|rival|dislik', flags: 'i' },
            { name: 'Says what it means today', uses: 'today|now|modern|nowadays|still', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'Begin with the story: a traveler is robbed on the road; a priest and a Levite pass by, and a Samaritan stops to help. Mention Luke or Jesus.',
            'Then say why it stung: Jews and Samaritans were enemies, so the helper was the outsider. End with how the phrase is used today for anyone who helps a stranger.',
          ],
          solution: 'In Luke 10, Jesus tells a parable in which a Samaritan helps a wounded traveler after a priest and a Levite pass by. Jews and Samaritans were rivals who looked down on each other, so the hero was an unexpected outsider. Today, we call anyone who helps a stranger a good Samaritan, and many U.S. states have laws that protect people who do.',
          review: 'A good answer gives the parable’s setting, says that Jews and Samaritans were hostile so the helper was a surprising outsider, and ends with the phrase’s modern meaning.',
          after: 'Notice how much the phrase gains once you know who the Samaritans were. That is what context is for.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it useful to read a biblical passage three ways, as history, as literature and as tradition?',
          look: ['history', 'literature', 'tradition', 'context'],
          model: 'History tells you who wrote it, when and for whom. Literature tells you what kind of writing it is. Tradition shows how communities have lived with it. Together they keep you from misreading a text or taking it out of its setting.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Ask four questions of any passage: who is speaking, when, what kind of writing, and how has it been read since.',
      'Jewish and Christian traditions read the same story, such as Genesis 22, inside their own holy days and commentaries.',
      'Context changes the meaning: Psalm 137 voices exiles’ trauma and the Good Samaritan startles because of an old enmity.',
    ],
    words: [
      { term: 'midrash', means: 'Jewish commentary that explores what a verse might mean' },
      { term: 'Akedah', means: 'the “binding” of Isaac in Genesis 22' },
      { term: 'tradition', means: 'what a community has handed down about how to read and live a text' },
      { term: 'genre', means: 'the kind of writing a passage is: story, law, poem, letter' },
      { term: 'parable', means: 'a short story that teaches by comparison' },
    ],
    homework: {
      deed: 'Find three phrases from the Bible in everyday English and trace each',
      how: 'Over a day or two, notice phrases from the Bible in songs, news or conversation (“the writing on the wall,” “a good Samaritan,” “the powers that be”). For three, look up the verse and write one sentence on its first setting. About twenty minutes.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'rel201-5',
    title: 'Finding your way: citations, verses and genres',
    minutes: 12,
    goals: [
      'Read a citation like Mark 15:33–39 and count its verses correctly',
      'Explain where chapters and verses came from and what they do not mean',
      'Name the kind of writing in a short passage before reading it closely',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the map. This unit is practice. Today is the first skill every careful reader needs: finding a passage and knowing what kind it is.',
        board: {
          title: 'REL 201 · Lesson 5: Finding your way',
          lines: [
            'A citation is an address: book, chapter, verse',
            'Count a range with both ends included',
            'Name the genre before you interpret',
          ],
        },
      },
      { say: 'A citation is an address. John 3:16 is the book of John, chapter 3, verse 16. A dash shows a range: Mark 15:33–39 runs from verse 33 through 39.' },
      {
        say: 'Here is the worked case. To count a range, subtract the first verse from the last and add one, because both ends count.',
        board: {
          title: 'Counting a range',
          lines: [
            'Mark 15:33–39: last − first + 1',
            '39 − 33 + 1 = 7 verses',
            'Forgetting the + 1 is the classic slip',
            'Across chapters: add the verses of each part',
          ],
        },
      },
      { say: 'The classic slip is to subtract and stop. Thirty-nine minus thirty-three is six, but verses 33 and 34 are two verses, not one. Count both ends.' },
      {
        check: {
          ask: 'How many verses are in Luke 23:44–49?',
          replies: ['5', '6', '7', '4'],
          right: 1,
          why: 'Last minus first is 49 − 44 = 5, and adding one for both ends gives 6: verses 44, 45, 46, 47, 48 and 49.',
        },
      },
      {
        say: 'Chapters and verses were added long after the books were written: chapters in the 1200s, verse numbers in the 1500s, to help readers find places.',
        board: {
          title: 'Chapter and verse',
          lines: [
            'The original books had neither',
            'Chapters: added in the 1200s',
            'Verses: added in the 1500s',
            'Breaks sometimes fall in awkward places',
          ],
        },
      },
      { say: 'So a chapter break is not an author’s pause. A story or an argument can run right across one. If you stop at the break, you can miss the point.' },
      { say: 'One more trap: numbering can differ. A Hebrew Bible often counts a psalm’s heading as verse 1, so the same line can sit a verse or two off in English.' },
      {
        check: {
          ask: 'A friend says, “Chapter 4 ends here, so the story must end here.” What do you tell her?',
          replies: ['Chapter breaks were added later and can cut a story in two', 'Chapter breaks mark where each author stopped', 'Chapter breaks are in the original Hebrew and Greek', 'Chapter breaks always match the genre'],
          right: 0,
          why: 'Chapters came more than a thousand years after these books were written. Read on past a break to see whether the thought continues.',
        },
      },
      { say: 'Now genre, the kind of writing. Before reading closely, name it: story, law, prophecy, poetry or letter. That tells you what to expect.' },
      {
        say: 'Look for clue words, not for the topic. A prophet can tell a story, and a psalm can mention a law. Ask what the passage is doing.',
        board: {
          title: 'Clues to genre',
          lines: [
            'Story: characters, scenes, “and then”',
            'Law: “you shall,” “if … then,” penalties',
            'Prophecy: “thus says the LORD,” warning, hope',
            'Poetry: images and parallel lines',
            'Letter: sender, recipient, greeting',
          ],
        },
      },
      { say: 'Come to the sacred shelf. Imani has put out four paper slips, each with a few words from a different book. Sort them by genre, one at a time.' },
      {
        lab: {
          title: 'Sort four slips by genre',
          at: 1,
          intro: 'Imani has four slips, each a few words from a different book. Read the clue words and name the genre of each.',
          steps: [
            {
              do: 'Read slip A',
              ask: 'Slip A: “Whoever strikes another and kills him shall be put to death.” What genre?',
              replies: ['Law', 'Poetry', 'Story'],
              right: 0,
              why: 'It states a rule with a penalty, the pattern of law. This is close to Exodus 21:12, in the covenant’s case laws.',
            },
            {
              do: 'Read slip B',
              ask: 'Slip B: “The LORD is my shepherd; I shall not want.” What genre?',
              replies: ['Law', 'Poetry', 'Story'],
              right: 1,
              why: 'A metaphor, a short line, a song. It opens Psalm 23. Poetry speaks in images and is not a rule or a report.',
            },
            {
              do: 'Read slip C',
              ask: 'Slip C: “In the days when the judges ruled, there was a famine in the land.” What genre?',
              replies: ['Law', 'Prophecy', 'Story', 'Letter'],
              right: 2,
              why: 'It sets a time and a trouble, the way a story begins. This is the first line of the book of Ruth.',
            },
            {
              do: 'Read slip D',
              ask: 'Slip D: “Paul, a prisoner for Christ Jesus … to Philemon our dear friend.” What genre?',
              replies: ['Law', 'Prophecy', 'Poetry', 'Letter'],
              right: 3,
              why: 'Sender, then recipient, then a greeting: the shape of an ancient letter. This opens Philemon.',
            },
          ],
          record: 'In your own words: which clue word settled each slip for you?',
          after: 'Four slips, four clues. Naming the genre first keeps you from reading a poem as a rule.',
        },
      },
      { say: 'Notice what you just did: you let the clue words decide, not the topic. The habit takes ten seconds and saves a lot of confusion.' },
      { say: 'Now count across a chapter break. Genesis 1 has 31 verses. Try the range from Genesis 1:1 through Genesis 2:3, the first creation account in full.' },
      {
        solve: {
          title: 'Count a range across two chapters',
          prompt: 'The first creation account runs from Genesis 1:1 through Genesis 2:3. Genesis chapter 1 has 31 verses. How many verses are in the whole range?',
          answer: 34,
          unit: 'verses',
          hints: [
            'All of chapter 1 is in the range. Then count the verses of chapter 2 that are included.',
            'Chapter 2 contributes verses 1, 2 and 3.',
          ],
          solution: 'Chapter 1 contributes all 31 verses. Chapter 2 contributes verses 1 through 3: 3 − 1 + 1 = 3 verses. In all, 31 + 3 = 34 verses.',
          after: 'Break the range at the chapter line, count each part, then add. That never fails.',
        },
      },
      {
        solve: {
          title: 'One on your own: Mark 15:33–39',
          prompt: 'The Gospel of Mark describes the moment of Jesus’ death in Mark 15:33–39. How many verses is that?',
          answer: 7,
          unit: 'verses',
          hints: ['Use last − first + 1.', '39 − 33 = 6, and both ends count.'],
          solution: '39 − 33 + 1 = 7 verses: 33, 34, 35, 36, 37, 38 and 39.',
        },
      },
      {
        note: {
          prompt: 'Write your own three-step method for reading a citation: find it, count it, name the genre.',
          example: 'Find the book and chapter. Count last minus first plus one. Look for clue words to name the genre.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A citation is an address, and a range counts both ends: last minus first plus one.',
      'Chapters (1200s) and verses (1500s) were added later, so a break is not always where a thought ends.',
      'Name the genre first, using clue words: “you shall” for law, images for poetry, a sender and recipient for a letter.',
    ],
    words: [
      { term: 'citation', means: 'a written address for a passage: book, chapter and verse' },
      { term: 'verse', means: 'the smallest numbered unit of a chapter, added in the 1500s' },
      { term: 'range', means: 'a run of verses written with a dash, both ends counted' },
      { term: 'genre', means: 'the kind of writing a passage is: story, law, poem, letter' },
    ],
    homework: {
      deed: 'Look up five citations, count each range and name each passage’s genre',
      how: '1. Find each passage on Bible Gateway or Sefaria: Genesis 12:1–3, Leviticus 19:9–10, Psalm 121, Amos 5:24, Philemon 1–7. 2. For each, count the verses in the range. 3. Name its genre and write the one clue word that told you. 4. Save the list as a note or page. About twenty minutes.',
      link: 'https://www.biblegateway.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'rel201-6',
    title: 'Dating the texts: timelines and evidence',
    minutes: 13,
    goals: [
      'Count years across the BCE and CE line without the usual error',
      'Name four kinds of evidence scholars use to date a text',
      'Answer a claim about the Bible’s age using evidence, not opinion',
    ],
    steps: [
      {
        say: 'Dates are the first test of any big claim about the Bible. Today you practice the arithmetic and the evidence, so a date means something.',
        board: {
          title: 'REL 201 · Lesson 6: Dating the texts',
          lines: [
            'BCE and CE: there is no year 0',
            'Four kinds of evidence for a date',
            'A copy’s age is not the book’s age',
          ],
        },
      },
      { say: 'Why bother with dates at all? Because a date decides what a text could know. A poem about the burning of Jerusalem must come after it.' },
      { say: 'Years BCE count down toward 1 BCE, and the next year is 1 CE. There is no year zero. That one fact trips up almost everyone the first time.' },
      {
        say: 'To cross the line, add the two numbers and subtract one. On the same side, just subtract. Test your method on a tiny case: 1 BCE to 1 CE is one year.',
        board: {
          title: 'Counting years across the line',
          lines: [
            'Same side: 586 BCE to 539 BCE = 586 − 539 = 47',
            'Across: add, then subtract 1',
            '586 BCE to 70 CE: 586 + 70 − 1 = 655',
            'Check: 1 BCE to 1 CE = 1 + 1 − 1 = 1',
          ],
        },
      },
      {
        check: {
          ask: 'How many years are there from 200 BCE to 100 CE?',
          replies: ['300', '299', '301', '100'],
          right: 1,
          why: 'Across the line you add and subtract one: 200 + 100 − 1 = 299. Using 300 forgets that there is no year zero.',
        },
      },
      {
        say: 'Now evidence. Scholars date a text by four kinds of clue, and the best dates rest on several at once.',
        board: {
          title: 'Four kinds of evidence',
          lines: [
            'Events it mentions: a siege, a temple, a king',
            'Language and style: older or younger Hebrew or Greek',
            'Manuscripts: when a physical copy was made',
            'Who quotes it, and when',
          ],
        },
      },
      { say: 'A caution: a manuscript’s age is when a copy was made, not when the book was written. The Dead Sea Isaiah scroll is 2,000 years old; Isaiah is older.' },
      {
        say: 'Worked case: when was Mark written? In Mark 13 Jesus warns the Temple will fall. Rome destroyed it in 70 CE. Many scholars date Mark near then.',
        board: {
          title: 'Worked case: dating Mark',
          lines: [
            'Clue: Mark 13 expects the Temple’s fall',
            'The Temple fell in 70 CE (Rome)',
            'Most scholars think Matthew and Luke used Mark',
            'So: about 70 CE, a range, not one year',
          ],
        },
      },
      { say: 'Check your own sums two ways: subtract, then count on from the earlier year in steps of a century. If the two disagree, look for the missing year.' },
      { say: 'Notice the careful word “about.” Scholars give ranges because the evidence gives ranges. Never turn “around 70” into “exactly 70.”' },
      { say: 'Now you do one. Count the years from the first fall of Jerusalem to the Temple’s second. Mind the BCE/CE line, and check your answer.' },
      {
        solve: {
          title: 'From the exile to the second fall',
          prompt: 'Babylon destroyed Jerusalem in 586 BCE. Rome destroyed the Temple in 70 CE. How many years lie between the two?',
          answer: 655,
          unit: 'years',
          hints: ['The two dates are on opposite sides of the BCE/CE line.', 'Add 586 and 70, then subtract 1 for the missing year zero.'],
          solution: '586 + 70 = 656, and subtracting 1 because there is no year 0 gives 655 years.',
          after: 'Run the tiny test every time: 1 BCE to 1 CE is one year.',
        },
      },
      {
        check: {
          ask: 'A site says, “The oldest Isaiah scroll is 2,100 years old, so the book was written 2,100 years ago.” What is the flaw?',
          replies: ['The scroll proves the book is younger than 2,100 years', 'Scrolls cannot be dated', 'A copy’s age only gives the latest the book can be; it may be older', 'Isaiah was written after the scroll'],
          right: 2,
          why: 'A copy shows the text existed by then. The book itself can be much older, and other clues, such as the events it names, place it earlier.',
        },
      },
      { say: 'One on your own now. A translation and a later translation: the Septuagint began about 250 BCE, and Jerome’s Vulgate was finished about 400 CE.' },
      {
        solve: {
          title: 'One on your own: the two translations',
          prompt: 'The Septuagint began about 250 BCE and Jerome finished the Latin Vulgate about 400 CE. Using those dates, how many years apart are they?',
          answer: 649,
          unit: 'years',
          hints: ['Opposite sides of the line again: add the numbers.', '250 + 400 = 650, then subtract the missing year.'],
          solution: '250 + 400 − 1 = 649 years. The “about” in each date means the real gap is a little uncertain.',
        },
      },
      { say: 'Last, use evidence in words. A friend says the Bible “has never changed since Moses wrote it.” You will answer with what you learned in unit 1.' },
      {
        code: {
          title: 'Answer “it has never changed”',
          kind: 'write',
          prompt: 'A friend says, “The Bible has never changed since Moses wrote it.” In three to five sentences, answer with evidence: copies, translations or the list of books.',
          starter: 'You are wrong, the Bible is changed all the time.',
          tests: [
            { name: 'Mentions copies, manuscripts or scrolls', uses: 'copy|copies|copied|manuscript|scroll', flags: 'i' },
            { name: 'Uses a specific example (Dead Sea, Septuagint, canon or Vulgate)', uses: 'dead sea|septuagint|canon|vulgate|king james|translat', flags: 'i' },
            { name: 'Says what evidence shows rather than only disagreeing', uses: 'evidence|show|found|compar|suggest', flags: 'i' },
            { name: 'Stays polite and fair (no “you are wrong”)', lacks: 'you are wrong|you’re wrong|you\'re wrong|stupid|ridiculous', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'Start with the careful part of your friend’s claim: the copies were made by hand, and none of the originals survive.',
            'Then give one example: the Dead Sea Scrolls show careful copying, and translations and different lists of books show real variety.',
          ],
          solution: 'There is a careful part to that, because ancient scribes copied the texts with great care. The Dead Sea Scrolls, found in 1947, show that an Isaiah scroll from over 2,000 years ago is very close to much later copies. But no original survives, and the Bible has been translated many times, and Jews, Catholics and Protestants use different lists of books. So the evidence suggests careful handing down with real differences along the way.',
          review: 'A good answer grants what is true in the claim, then uses evidence: no originals, careful copying shown by the Dead Sea Scrolls, translations and different canons. It stays friendly.',
          after: 'Notice that you did not need to say she was wrong. Evidence did the work.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does the age of a manuscript not tell you when a book was written?',
          look: ['copy', 'older', 'copied', 'latest'],
          model: 'A manuscript is a copy made at some point. It shows that the book existed by then, so the book can be older, perhaps much older. Dating the writing takes other clues too, such as events mentioned and the style of the language.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'There is no year 0: across BCE and CE, add the two numbers and subtract one (586 BCE to 70 CE is 655 years).',
      'Scholars use four kinds of evidence: events named, language, manuscripts and who quotes a text, and they give ranges.',
      'A manuscript’s age is only the latest date a text can have; the book may be much older.',
    ],
    words: [
      { term: 'BCE', means: 'before the Common Era, the years counted down to 1 BCE' },
      { term: 'CE', means: 'Common Era, the years from 1 CE onward' },
      { term: 'manuscript', means: 'a handwritten copy of a text' },
      { term: 'evidence', means: 'a clue you can point to that supports a date or a claim' },
    ],
    homework: {
      deed: 'Make a one-page timeline of ten Bible dates and check the gaps',
      how: '1. List these ten with dates: Jerusalem destroyed 586 BCE; Persia takes Babylon 539 BCE; Septuagint begun about 250 BCE; Paul’s letters 50s CE; Mark about 70 CE; Constantine’s toleration 313; Nicaea 325; Athanasius’s list 367; Vulgate about 400. Add Jesus’ death, about 30 CE. 2. Put them in order. 3. Work out three gaps by the add-then-subtract rule. 4. Check each with the 1 BCE to 1 CE test. About twenty minutes on paper.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'rel201-7',
    title: 'Comparing two accounts of one event',
    minutes: 13,
    goals: [
      'Compare two parallel passages by sorting what is the same and what differs',
      'Give two honest reasons parallel accounts can differ',
      'Write a comparison that treats neither account as simply wrong',
    ],
    steps: [
      {
        say: 'The Bible often tells the same event twice. Comparing the two accounts is one of a historian’s best tools. Today you practice it, step by step.',
        board: {
          title: 'REL 201 · Lesson 7: Two accounts, one event',
          lines: [
            'Step 1: what is the same?',
            'Step 2: what differs?',
            'Step 3: why might it differ?',
          ],
        },
      },
      { say: 'In Hebrew scripture, the books of Samuel and Kings tell one history, and Chronicles tells much of it again, written later, after the exile.' },
      {
        say: 'Worked case: David’s census. Compare 2 Samuel 24 with 1 Chronicles 21. Put the differences in a table before you try to explain anything.',
        board: {
          title: 'David’s census: 2 Samuel 24 and 1 Chronicles 21',
          lines: [
            'Same: David orders a census, then a plague follows',
            'Who incites David: the LORD’s anger / an adversary (“Satan”)',
            'The soldiers counted differ (Israel: 800,000 / 1,100,000)',
            'Chronicles was written later, from Samuel as a source',
          ],
        },
      },
      { say: 'Fair reasons for a difference are few. Writers used different sources, wrote for different audiences, had different purposes, or copyists slipped.' },
      { say: 'Only after the table do we ask why. Chronicles was written for a community after the exile, and its writer shapes the older story for that audience.' },
      {
        check: {
          ask: 'Which step comes FIRST when comparing two accounts?',
          replies: ['Decide which account is correct', 'List what is the same and what differs', 'Explain every difference by theology', 'Blend them into one smooth story'],
          right: 1,
          why: 'Describe before you explain. If you decide in advance which is right, you stop seeing what each account actually says.',
        },
      },
      {
        say: 'The mistake to avoid has a name: harmonizing, blending two accounts into one story. The result matches neither text and hides the differences.',
        board: {
          title: 'Harmonizing: the mistake',
          lines: [
            'Blending two accounts into one imagined story',
            'It matches neither text',
            'Keep each account in its own words',
          ],
        },
      },
      { say: 'Keep your own opinion of which account is “true” out of the table. Report what each page says; the reasons come after, as reasons.' },
      { say: 'Cite exactly when you compare: write 2 Samuel 24:1, not “the census story.” A reader should be able to check you in ten seconds.' },
      {
        say: 'Now a New Testament case. Matthew and Mark both tell of a storm on the lake, Mark 4:35–41 and Matthew 8:23–27. Let us compare them at the table.',
        board: {
          title: 'The storm: Mark 4 and Matthew 8',
          lines: [
            'Same: a boat, a storm, Jesus asleep, a calmed sea',
            'Mark: “Teacher, do you not care that we perish?”',
            'Matthew: “Lord, save us! We are perishing!”',
            'Mark: calms the sea, then asks about faith',
            'Matthew: asks about faith first, then calms the sea',
          ],
        },
      },
      {
        lab: {
          title: 'The storm, side by side',
          at: 0,
          intro: 'Come to the demonstration table. I have laid Mark 4:35–41 and Matthew 8:23–27 in two columns. Work down them with me.',
          steps: [
            {
              do: 'Mark the common ground',
              see: 'Both have a boat crossing the lake, a sudden storm, Jesus asleep, the disciples waking him, a calm, and the disciples amazed. Matthew follows Mark’s order closely.',
            },
            {
              do: 'Compare the cry',
              ask: 'Mark has “Teacher, do you not care that we are perishing?” Matthew has “Lord, save us!” What is the careful statement?',
              replies: ['The wording differs: Mark’s is a complaint, Matthew’s a plea to “Lord”', 'Mark’s version is wrong', 'Matthew copied Mark word for word', 'Both are eyewitness reports that disagree'],
              right: 0,
              why: 'Describe first: one is a complaint and one a plea. Matthew often reshapes what he took from Mark, which fits the idea that Mark came first.',
            },
            {
              do: 'Compare the order',
              ask: 'In Mark, when does Jesus ask about faith?',
              replies: ['Before he calms the sea', 'After he calms the sea', 'He never asks'],
              right: 1,
              why: 'In Mark the calm comes first, then the question about faith. In Matthew the question comes first. Small shifts change the emphasis.',
            },
            {
              do: 'Offer a reason',
              ask: 'Which is a fair reason for the difference?',
              replies: ['Each writer shaped the story for his own readers', 'One writer lied', 'The disciples forgot everything', 'Scribes mixed up the pages'],
              right: 0,
              why: 'A fair reason fits the evidence we have: Matthew had Mark’s story in front of him and told it for his own community.',
            },
          ],
          record: 'In your own words: what changes when the question about faith comes first?',
          after: 'Same, different, why. In that order. That is the whole method.',
        },
      },
      { say: 'The Gospels are full of such pairs, which is why scholars lay Mark, Matthew and Luke in columns. You are using their method.' },
      { say: 'Back at your desk, let us put numbers to the census table. You should be able to check what Chronicles counts against what Samuel counts.' },
      {
        solve: {
          title: 'The two census totals',
          prompt: '2 Samuel 24:9 counts 800,000 in Israel and 500,000 in Judah. 1 Chronicles 21:5 counts 1,100,000 in Israel and 470,000 in Judah. How many MORE men does Chronicles count in all?',
          answer: 270000,
          tolerance: 0,
          unit: 'men',
          accept: ['270,000'],
          hints: ['Add the two numbers in each account first.', 'Samuel’s total is 1,300,000. Chronicles’ total is 1,570,000.'],
          solution: 'Samuel: 800,000 + 500,000 = 1,300,000. Chronicles: 1,100,000 + 470,000 = 1,570,000. The difference is 1,570,000 − 1,300,000 = 270,000.',
          after: 'Scholars have many explanations for the numbers. The first step was just to get them right.',
        },
      },
      {
        check: {
          ask: 'Samuel says the LORD’s anger incited David; Chronicles says an adversary did. What does a careful reader say?',
          replies: ['Chronicles contradicts the Bible and is false', 'The two retellings differ, perhaps reflecting a later writer’s view of God', 'Samuel was written after Chronicles', 'The difference is only a spelling error'],
          right: 1,
          why: 'Chronicles is later and reworks Samuel. Many scholars think its writer was uneasy with God inciting a sin, but that is a reasoned guess, stated as a possibility.',
        },
      },
      { say: 'Your turn to write the comparison. Notice one thing: a fair comparison never needs the word “wrong.” It reports differences and offers reasons.' },
      {
        code: {
          title: 'Compare the two census accounts',
          kind: 'write',
          prompt: 'In three to five sentences, compare 2 Samuel 24 and 1 Chronicles 21. Say what is the same, one difference, and a fair reason for it, without calling either account wrong.',
          starter: 'Chronicles is wrong because it changes the story.',
          tests: [
            { name: 'Names both books', uses: 'samuel', flags: 'i' },
            { name: 'Names Chronicles', uses: 'chronicles', flags: 'i' },
            { name: 'Names a difference (the LORD, Satan, adversary or the numbers)', uses: 'satan|adversary|anger|number|800|1,100|1100', flags: 'i' },
            { name: 'Gives a reason (later, exile, audience or retold)', uses: 'later|exile|audience|retold|retell|reader', flags: 'i' },
            { name: 'Does not call either account wrong or false', lacks: '\\bwrong\\b|\\bfalse\\b|\\blie[sd]?\\b|\\bmistake', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '40 to 100 words', words: [40, 100] },
          ],
          hints: [
            'Begin with what is the same: in both, David orders a census and a plague follows.',
            'Then name one difference and give a reason, such as Chronicles being written later, after the exile, for a new audience.',
          ],
          solution: 'In both 2 Samuel 24 and 1 Chronicles 21, David orders a census and a plague follows. They differ on who incited him: Samuel says the LORD’s anger did, while Chronicles names an adversary, often translated Satan. The Chronicles writer worked later, after the exile, retelling the older story for a new audience. The differences may reflect those later concerns.',
          review: 'A good answer states the shared story, one difference, and a reason such as Chronicles being written later for a new audience, and it never calls either account wrong.',
          after: 'That is a fair comparison: the same, the different, and a reason offered as a reason, not a verdict.',
        },
      },
      {
        note: {
          prompt: 'Write the three steps of comparing two accounts, and the one mistake to avoid.',
          example: 'Same, different, why. Avoid harmonizing the accounts into one story.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Compare in order: what is the same, what differs, and only then why it might differ.',
      'Differences can be facts, emphasis, wording or purpose; Chronicles retells Samuel for a later audience.',
      'Do not harmonize two accounts into one invented story, and do not call either one simply wrong.',
    ],
    words: [
      { term: 'parallel accounts', means: 'two passages that tell the same event or story' },
      { term: 'harmonizing', means: 'blending two accounts into one story that matches neither' },
      { term: 'Chronicles', means: 'a later Hebrew Bible book that retells much of Samuel and Kings' },
      { term: 'emphasis', means: 'what a writer stresses by wording, order or detail' },
    ],
    homework: {
      deed: 'Compare two accounts of the feeding of the crowd in a table',
      how: '1. Read Mark 6:30–44 and John 6:1–14. 2. Make a table with three columns: same, different, a possible reason. 3. Find at least three differences, such as who speaks and who supplies the loaves. 4. Write two sentences of fair comparison without the word “wrong.” About thirty minutes.',
      link: 'https://www.biblegateway.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'rel201-8',
    title: 'Reading a verse in its setting: a full workup',
    minutes: 13,
    goals: [
      'Run a five-question workup on a famous verse',
      'Explain Jeremiah 29:11 from the letter it belongs to',
      'Write a short setting note for a verse you choose',
    ],
    steps: [
      {
        say: 'Verses travel alone on mugs and cards and in speeches. Today you practice the skill that gets a verse home: the five-question workup.',
        board: {
          title: 'REL 201 · Lesson 8: A verse in its setting',
          lines: [
            'Pull a verse back into its page',
            'Five questions, in order',
            'Then write a short setting note',
          ],
        },
      },
      {
        say: 'You know four questions from lesson 4. Add a fifth, which is the cheapest: read the verses on either side of it. Most misreadings vanish there.',
        board: {
          title: 'The five-question workup',
          lines: [
            '1. Who is speaking, and to whom?',
            '2. When, and in what world?',
            '3. What kind of writing is it?',
            '4. What do the verses around it say?',
            '5. What have readers done with it since?',
          ],
        },
      },
      { say: 'Worked case: Jeremiah 29:11, “plans for your welfare and not for harm, to give you a future with hope.” It is on cards and mugs everywhere.' },
      { say: 'Questions 1 and 2: a letter from the prophet Jeremiah to Judeans taken to Babylon about 597 BCE. The “you” is a whole community in captivity.' },
      {
        say: 'Questions 3 and 4: it is a letter, and the neighbors matter. Verses 5 to 7 tell the exiles to build houses, plant gardens and seek the city’s welfare.',
        board: {
          title: 'Jeremiah 29 in its setting',
          lines: [
            'A letter to exiles in Babylon, about 597 BCE',
            '29:5–7: build houses, plant gardens, pray for the city',
            '29:10: after seventy years, a return',
            '29:11: the famous promise, spoken to them',
          ],
        },
      },
      { say: 'Notice verse 10: the hope comes after seventy years. The first readers were told to settle in and wait, a different mood from a quick promise.' },
      {
        check: {
          ask: 'Which sentence best states Jeremiah 29:11’s first meaning?',
          replies: ['A promise that every person’s plans will succeed', 'Hope for exiles in Babylon, told to settle in and wait for a return', 'A warning to the king of Babylon', 'A law about planting gardens'],
          right: 1,
          why: 'The letter addresses exiles and promises a return after a long time. Readers since have found comfort in it, but that is Question 5, not Question 1.',
        },
      },
      { say: 'Question 5 matters too. Many people quote the verse for personal goals. That use is real. A scholar labels it: a later use, not the first setting.' },
      {
        lab: {
          title: 'A letter to exiles',
          at: 0,
          intro: 'Come to the demonstration table. I have Jeremiah 29 set out in order, as a letter. Let us read it the way its first readers did.',
          steps: [
            {
              do: 'Read the opening',
              see: 'The letter is addressed to all the exiles Jeremiah says were sent from Jerusalem to Babylon. Its first readers have been taken from their homes and their land.',
            },
            {
              do: 'Read verses 5 to 7',
              ask: 'The letter tells exiles to build houses and plant gardens. What does that suggest?',
              replies: ['Settle in and work for the good of the place you live', 'Plan an escape this week', 'Ignore your neighbors', 'Stop working until it ends'],
              right: 0,
              why: 'These are instructions to live ordinary life well in a foreign land, even to pray for the city. It is surprising advice for captives.',
            },
            {
              do: 'Read verse 10',
              see: 'The promise of return comes with a delay: when seventy years are completed, God will bring them back. The famous verse 11 follows directly.',
            },
            {
              do: 'Read verse 11',
              ask: 'To whom is the famous line first spoken?',
              replies: ['Exiles, told a return will come though not soon', 'Any modern reader about a personal goal', 'The king of Babylon', 'Soldiers going into battle'],
              right: 0,
              why: 'The first listeners are a community in captivity. A modern reader may find meaning there too, but should know the starting point.',
            },
          ],
          record: 'In your own words: how does the seventy years change how verse 11 sounds?',
          after: 'Same words, new weight. A verse read in its letter is a different verse.',
        },
      },
      { say: 'Now you do one on your own: Philippians 4:13, “I can do all things through him who strengthens me,” often printed for athletes and exam week.' },
      { say: 'Why a short note? It forces you to commit. A good setting note has three sentences: who and when, what the neighbors say, how it is used.' },
      {
        say: 'Hints from the neighbors: Paul writes to a church from prison, and in 4:11 to 12 he says he has learned to be content with plenty or with hunger.',
        board: {
          title: 'Philippians 4:13: what you need',
          lines: [
            'Writer and place: Paul, in prison',
            'Neighbors: content with plenty or with hunger (4:11–12)',
            'Use today: success, sport, exams',
          ],
        },
      },
      {
        check: {
          ask: 'You see “Do not worry about tomorrow” on a poster. What is the cheapest first step in reading it well?',
          replies: ['Read the verses just before and after it', 'Look up the poster’s artist', 'Check its Hebrew spelling', 'Ask which translation is oldest'],
          right: 0,
          why: 'The neighbors show what the speaker was talking about. This line is Matthew 6:34, from a longer teaching about trust and daily needs.',
        },
      },
      { say: 'The most common error in notes like this is a confident guess. Say “probably” and “many scholars think” when the evidence is a range.' },
      { say: 'Check yourself when you write: could your note be printed under the verse and a scholar nod? If so, it is done. If not, add the missing question.' },
      {
        code: {
          title: 'Philippians 4:13 in its setting',
          kind: 'write',
          prompt: 'In three to five sentences, set Philippians 4:13 in its setting: who writes, from where, what the nearby verses say, and how people often use the line today.',
          starter: 'Philippians 4:13 means you can do anything you want.',
          tests: [
            { name: 'Names Philippians or Paul', uses: 'philippians|paul', flags: 'i' },
            { name: 'Says he writes from prison', uses: 'prison|chains|imprison|jail', flags: 'i' },
            { name: 'Gives the nearby theme (being content in plenty or want)', uses: 'content|want|plenty|hungry|hunger|need', flags: 'i' },
            { name: 'Says how it is used today', uses: 'today|often|many people|modern|quote', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'Start with who writes and where: Paul, to a church in Philippi, while he is in prison.',
            'Then quote the neighbors’ theme: content with plenty or with hunger. Finish with how people use the line today for success.',
          ],
          solution: 'In Philippians, Paul writes to a church while he is in prison. Just before the line, in 4:11 to 12, he says he has learned to be content whether he has plenty or goes hungry, so “I can do all things” is about enduring hard times. It is not a promise of winning every contest. Today many people quote it for success, which is a long way from its first setting.',
          review: 'A good answer places the line in a letter written from prison, ties it to the nearby lesson of contentment in plenty and want, and notes that today it is often used for success.',
          after: 'Five questions, a short note, and the verse is back in its page.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is reading the verses on either side of a verse the cheapest fix for misreading it?',
          look: ['context', 'neighbors', 'nearby', 'meaning'],
          model: 'The verses around a line show what the writer was talking about, so the line’s meaning is limited by them. Many famous verses read quite differently once you see the sentences before and after.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The five questions: who and to whom, when, what kind of writing, what the verses around it say, how it has been read since.',
      'Jeremiah 29:11 is part of a letter to exiles in Babylon, with a return promised after seventy years.',
      'Philippians 4:13 is about being content in plenty or want, written from prison, not a promise of winning.',
    ],
    words: [
      { term: 'workup', means: 'a step-by-step set of questions you run on a passage' },
      { term: 'exile', means: 'forced life away from home, such as the Judeans’ in Babylon' },
      { term: 'setting note', means: 'a short written account of who, when, what kind and for whom' },
      { term: 'epistle', means: 'a letter in the New Testament' },
    ],
    homework: {
      deed: 'Run the five-question workup on one famous verse and write a setting note',
      how: '1. Pick one verse: Romans 8:28, Matthew 7:1 or Joshua 1:9. 2. Read ten verses on either side of it. 3. Answer the five questions in a line each. 4. Write a three-sentence setting note and one sentence on how people use the verse today. About thirty minutes.',
      link: 'https://www.biblegateway.com/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'rel201-9',
    title: 'On the job: fact-checking a scripture quotation',
    minutes: 13,
    goals: [
      'Run a five-step fact-check on a quotation said to be from the Bible',
      'Label a quote confirmed, altered or not in the Bible, with evidence',
      'Write a short, fair note to an editor with a fix she can paste in',
    ],
    steps: [
      {
        say: 'Editors, speechwriters, teachers and reporters are handed Bible quotations all the time and asked, is this right? Today you work as the fact-checker.',
        board: {
          title: 'REL 201 · Lesson 9: The fact-checker',
          lines: [
            'Case: an editor’s draft quotes “the Bible”',
            'Tools: phrase search and parallel translations',
            'Result: a short note with the fix',
          ],
        },
      },
      { say: 'The case: a local columnist writes, “As the Bible says, God helps those who help themselves.” Her editor asks you to check it before the paper prints.' },
      {
        say: 'You will not argue. You will follow a method, the same one a newsroom uses for any quotation, and write down what you find.',
        board: {
          title: 'The fact-check method',
          lines: [
            '1. Search the exact phrase in two translations',
            '2. No hit? Search two key words',
            '3. Read the verse in its context',
            '4. Label it: confirmed, altered or not in the Bible',
            '5. Write the note, with the citation',
          ],
        },
      },
      { say: 'The tools are free. Bible Gateway searches many English translations by phrase; Sefaria, the Hebrew Bible. Use two, since one can miss a wording.' },
      { say: 'Run the search. That phrase is in no book of the Bible. It circulated in English before Benjamin Franklin printed it in Poor Richard’s Almanack, 1736.' },
      {
        check: {
          ask: 'A phrase search finds no match in any translation, and the saying has a known later source. What label does it get?',
          replies: ['Confirmed, since it sounds biblical', 'Altered, from the book of Proverbs', 'Not in the Bible; it is a saying with another source', 'Cannot be checked at all'],
          right: 2,
          why: 'Searches of several translations are evidence. With no match and a known later source, the honest label is “not in the Bible.”',
        },
      },
      { say: 'A second kind of error is the altered quote. “Money is the root of all evil” is common. The real line, 1 Timothy 6:10, differs a little.' },
      {
        say: 'Look at how small the change is. One missing phrase turns a warning about craving into a claim about money itself.',
        board: {
          title: 'Common mix-ups',
          lines: [
            '“God helps those who help themselves”: not in the Bible',
            '“Money is the root of all evil”: it is the love of money',
            '“The lion lies down with the lamb”: Isaiah 11:6 has the wolf',
            'Check every one yourself before you say so',
          ],
        },
      },
      {
        say: 'The standard of the trade: name the translation when you quote, because wording differs, and never say “the Bible says” of what is only a saying.',
        board: {
          title: 'Standards of the fact-checker',
          lines: [
            'Cite book, chapter, verse and translation: 1 Timothy 6:10, NRSV',
            'Quote from the text, not from memory',
            'Say “altered” when a real line was changed',
            'Be kind: the goal is a correct piece',
          ],
        },
      },
      { say: 'Two checks every time: is the quote word for word what the translation says, and does the sentence around it still mean what the verse means?' },
      { say: 'And be kind. Your note is not a chance to mock the writer. Your job is an accurate piece, in a tone she can accept and a fix she can paste in.' },
      { say: 'Come to the demonstration table. I have set up a fact-check desk with the money line, three translations, and the verses around it.' },
      {
        lab: {
          title: 'The fact-check desk',
          at: 0,
          intro: 'This desk holds the money quotation and 1 Timothy 6 in several translations. Work the method on it, step by step.',
          steps: [
            {
              do: 'Search the exact phrase',
              see: 'The King James Version reads, “the love of money is the root of all evil.” Newer translations read, “the love of money is a root of all kinds of evil.” The popular saying has no “love of.”',
            },
            {
              do: 'Compare the translations',
              ask: 'Which change matters most in the popular saying?',
              replies: ['It drops “the love of,” so money rather than craving is blamed', 'It adds the word “money”', 'It changes the book', 'It makes the verse longer'],
              right: 0,
              why: 'The verse is about eagerness to be rich, not about money as such. The newer translations also soften “the root” to “a root.”',
            },
            {
              do: 'Read the neighbors',
              see: 'Verses 6 to 10 praise contentment and warn about the desire to be rich. 1 Timothy is traditionally credited to Paul, though many scholars think a later follower wrote it.',
            },
            {
              do: 'Choose the label',
              ask: 'What label does the popular saying get?',
              replies: ['Altered: it drops “the love of”', 'Confirmed word for word', 'Not in the Bible at all', 'Invented in the Gospels'],
              right: 0,
              why: 'The verse exists, so it is not “not in the Bible,” but the saying changes its meaning. “Altered” is the exact label.',
            },
          ],
          record: 'In your own words: which dropped phrase changes the meaning, and why does it matter?',
          after: 'Search, compare, read around, label. Four moves, and the note nearly writes itself.',
        },
      },
      {
        check: {
          ask: 'A draft says the Bible promises God “won’t give you more than you can handle.” You find 1 Corinthians 10:13, about being tested. What do you report?',
          replies: ['Confirmed word for word', 'The verse speaks of temptation, so the paraphrase stretches it', 'Not in the Bible at all', 'It is from Proverbs'],
          right: 1,
          why: 'The verse says God will not let you be tested beyond your strength, in a passage about temptation. “Altered or stretched” is fairer than “false.”',
        },
      },
      { say: 'A good note is short. It names the problem, gives the evidence with a citation, and offers a replacement line the editor can paste in.' },
      {
        code: {
          title: 'Write the note to the editor',
          kind: 'write',
          prompt: 'The draft says, “As the Bible says, money is the root of all evil.” In three to five sentences, write your note to the editor: the problem, the citation, and a fix.',
          starter: 'This is wrong. Please fix it.',
          tests: [
            { name: 'Cites 1 Timothy 6:10', uses: '1 timothy 6:10|1 tim\\.? 6:10', flags: 'i' },
            { name: 'Names the love of money', uses: 'love of money', flags: 'i' },
            { name: 'Names a translation', uses: 'kjv|king james|nrsv|niv|esv|translation', flags: 'i' },
            { name: 'Offers a fix', uses: 'suggest|replace|change|instead|could read|propose', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'Open with the problem in a friendly way: the verse is 1 Timothy 6:10 and it says something a little different.',
            'Say what it says in a named translation, then offer a line to paste in, such as “the love of money is a root of all kinds of evil.”',
          ],
          solution: 'Thanks for sending this. The line comes from 1 Timothy 6:10, which reads, in the NRSV, “the love of money is a root of all kinds of evil,” so the popular version drops “the love of.” I suggest changing the sentence to quote the verse itself. A fix you could paste in: As 1 Timothy 6:10 puts it, “the love of money is a root of all kinds of evil.”',
          review: 'A good note is friendly and short, cites 1 Timothy 6:10, names a translation, says the saying drops “the love of,” and gives a line the editor can paste in.',
          after: 'That is a note an editor would thank you for: kind, exact and ready to use.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps of the fact-check method in your own words.',
          example: 'Search two translations, search key words, read the context, label it, write the note with a citation.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Fact-check a quotation in five steps: search two translations, search key words, read the context, label it, write the note.',
      'The labels are confirmed, altered or not in the Bible; “God helps those who help themselves” is not in it.',
      'A good note is kind, short and exact: the citation, the translation named, and a line the editor can paste in.',
    ],
    words: [
      { term: 'fact-check', means: 'to verify a claim or quotation against a reliable source before it is published' },
      { term: 'altered quote', means: 'a real line whose wording or meaning has been changed in repeating' },
      { term: 'translation', means: 'a version of the text in another language, with its own wording' },
      { term: 'context', means: 'the verses and setting around a line that show what it means' },
    ],
    homework: {
      deed: 'Fact-check three popular “Bible quotes” and label each',
      how: '1. Pick three sayings: “God works in mysterious ways,” “This too shall pass,” “Pride goes before a fall.” 2. Search each in two translations on Bible Gateway. 3. Label each confirmed, altered or not in the Bible, and write the verse or the search you ran. 4. For one, write a three-sentence note to an imaginary editor. About thirty minutes.',
      link: 'https://www.biblegateway.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'rel201-10',
    title: 'On the job: teaching about the Bible fairly',
    minutes: 13,
    goals: [
      'Tell teaching about the Bible apart from teaching it as belief',
      'Choose fair wording and a named translation for a classroom',
      'Write a lesson objective and framing a public school would accept',
    ],
    steps: [
      {
        say: 'Teachers, student teachers, librarians and tutors are often asked to bring the Bible into a lesson. Today you plan one fairly, as a school expects.',
        board: {
          title: 'REL 201 · Lesson 10: Teaching about the Bible',
          lines: [
            'Case: a 10th-grade unit on the Exodus story',
            'Rule: teach about it, not as belief',
            'Result: a short lesson plan',
          ],
        },
      },
      { say: 'The case: Ms. Ortiz teaches tenth-grade English. Her unit pairs the Exodus story with the spiritual “Go Down, Moses.” Her principal asks for a plan.' },
      { say: 'In the U.S., courts have held that a public school may not lead devotional Bible reading, but may teach about the Bible as history and literature.' },
      {
        say: 'That line comes from a 1963 Supreme Court case, Abington v. Schempp. Ask your district for its own policy too, because it may be stricter.',
        board: {
          title: 'Teaching about, not teaching to believe',
          lines: [
            'Fine: the Bible’s history, literature and influence',
            'Fine: how different traditions read a passage',
            'Not fine: leading prayer or asking for belief',
            'Always check your district’s own policy',
          ],
        },
      },
      { say: 'Verbs matter in a plan. “Students will compare” is a teaching verb; “students will accept” is not. The wording tells parents what the room will do.' },
      {
        say: 'Fair language does the same work in the room. Report what the text says and who holds what view, and avoid speaking as if one view were simply true.',
        board: {
          title: 'Fair language',
          lines: [
            '“According to Jewish tradition…”',
            '“Christians believe…” or “many Christians read it as…”',
            '“The text says,” not “this proves”',
            'Name the translation you hand out',
          ],
        },
      },
      {
        check: {
          ask: 'Which objective fits a public school unit on Exodus?',
          replies: ['Students will compare how Exodus and “Go Down, Moses” speak of freedom', 'Students will accept the Exodus as history', 'Students will pray for liberty', 'Students will pick a religion'],
          right: 0,
          why: 'It uses a teaching verb and asks students to analyze two texts. The other three ask for belief, prayer or a choice of faith.',
        },
      },
      { say: 'Keep your own faith or doubt out of the room. A teacher’s job here is to help students read well, whatever they believe at home.' },
      { say: 'Translations matter too. Choose one, print its name on the handout, and give a second for comparison, so students see how wording shapes meaning.' },
      { say: 'Students come from many families: devout, of other faiths, or with none. No one should have to speak as a believer, and no one is singled out.' },
      {
        say: 'You will get “Is it true?” A fair answer: “Historians and believers answer that differently. Today we ask what the text says and how it is read.”',
        board: {
          title: 'When a student asks “Is it true?”',
          lines: [
            'Do not argue for or against',
            'Name the question: believers and historians differ',
            'Return to the task: what does the text say?',
          ],
        },
      },
      {
        check: {
          ask: 'A student says, “My family says the Bible is just a myth.” What is the fair response?',
          replies: ['Agree with her family', 'Tell her the family is mistaken', 'Say that people hold many views and today’s task is reading the text carefully', 'Send her to the principal'],
          right: 2,
          why: 'A teacher names that views differ and returns to the task. Taking a side, either way, leaves students feeling their families are judged.',
        },
      },
      {
        say: 'A plan is short: one observable objective, named texts and translation, activities, a check for learning, and the fair-language rules.',
        board: {
          title: 'A short lesson plan',
          lines: [
            'Objective: one observable verb',
            'Texts: passages, with the translation named',
            'Activity: compare, discuss, write',
            'Check: a short written response',
          ],
        },
      },
      { say: 'Planning includes the clock. A 50-minute class has to add up, or the writing at the end disappears. Try the arithmetic on Ms. Ortiz’s plan.' },
      {
        solve: {
          title: 'The 50-minute plan',
          prompt: 'Ms. Ortiz plans 10 minutes to introduce the texts, 15 minutes to read Exodus 3 and the spiritual, 15 minutes to discuss, and then a short written response. How many minutes are left for the writing in a 50-minute class?',
          answer: 10,
          unit: 'minutes',
          hints: ['Add the three activities first.', '10 + 15 + 15 = 40 minutes used.'],
          solution: '10 + 15 + 15 = 40 minutes used, and 50 − 40 = 10 minutes remain for the written response.',
          after: 'Ten minutes is enough for a good paragraph. Leave a little more for the bell.',
        },
      },
      {
        code: {
          title: 'Write the objective and the framing',
          kind: 'write',
          prompt: 'In three to five sentences, write the top of Ms. Ortiz’s plan: one objective that starts “Students will,” and two sentences telling the class how the text will be discussed fairly.',
          starter: 'Students will accept the Exodus story as true.',
          tests: [
            { name: 'Starts an objective with “Students will”', uses: 'students will', flags: 'i' },
            { name: 'Uses a teaching verb (compare, analyze, identify, explain, describe)', uses: 'compar|analy[sz]e|identify|explain|describe|examine', flags: 'i' },
            { name: 'Uses fair attribution (according to, tradition, the text says)', uses: 'according to|tradition|the text says|readers', flags: 'i' },
            { name: 'Asks for no belief, prayer or conversion', lacks: 'students will (believe|accept|pray|convert|agree)', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '35 to 100 words', words: [35, 100] },
          ],
          hints: [
            'Write the objective with a teaching verb, such as “Students will compare two texts about freedom.”',
            'Then say in plain words that the class reads the text as literature and history, and that traditions read it in different ways.',
          ],
          solution: 'Students will compare how the Exodus story and the spiritual “Go Down, Moses” describe freedom. We will read Exodus 3 in the NRSV as a text, noting what it says and not whether any one view of it is true. When we mention how traditions read it, we will say “according to Jewish tradition” or “many Christians read it as,” and everyone is welcome to listen and ask questions.',
          review: 'A good answer has one objective with a teaching verb and fair-language framing: reading the text, attributing views to traditions, and asking no one to believe.',
          after: 'That plan would pass a principal’s desk, and it respects every student in the room.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between teaching about the Bible and teaching the Bible as belief?',
          look: ['history', 'literature', 'belief', 'tradition'],
          model: 'Teaching about the Bible treats it as history and literature: what it says, when it was written and how traditions read it. Teaching it as belief asks students to accept it or to pray. A public school may do the first and not the second.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'In the U.S., public schools may teach about the Bible as history and literature, not lead devotion; check the district’s own policy.',
      'Fair language attributes views (“according to Jewish tradition”) and names the translation used.',
      'A plan has one observable objective with a teaching verb, named texts, activities that fit the clock, and a check.',
    ],
    words: [
      { term: 'objective', means: 'one thing students will be able to do, stated with an observable verb' },
      { term: 'attribution', means: 'saying whose view or reading it is' },
      { term: 'devotional', means: 'aimed at worship or belief rather than study' },
      { term: 'lesson plan', means: 'a short written plan of texts, activities, time and a check for learning' },
    ],
    homework: {
      deed: 'Write a one-page lesson plan on one passage for a pretend class',
      how: '1. Pick one passage: Ruth 1, Exodus 3 or Micah 6:1–8. 2. Write one objective that starts “Students will,” with a teaching verb. 3. Name the translation and one second translation to compare. 4. Plan a 50-minute class that adds up, with a short written check. 5. Add three fair-language lines. If you know a teacher, ask for one comment. About thirty-five minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'rel201-11',
    title: 'On the job: describing a manuscript for a library',
    minutes: 13,
    goals: [
      'List the parts of a catalog record for an old text',
      'Write a short, plain object label without hype',
      'Explain how libraries treat original texts and sacred objects',
    ],
    steps: [
      {
        say: 'Curators, librarians and archivists describe old texts for a living. Today you write what they write: a catalog record and a label.',
        board: {
          title: 'REL 201 · Lesson 11: Describing a manuscript',
          lines: [
            'Case: a library puts a famous Bible online',
            'Tools: a catalog record and an object label',
            'Rule: describe it, don’t hype it',
          ],
        },
      },
      { say: 'The case: a library is putting Codex Sinaiticus on its website with a short label. You are given the facts and a word limit.' },
      {
        say: 'A catalog record is a list of facts in a fixed order, so anyone can find and compare objects. Libraries and museums follow a pattern like this one.',
        board: {
          title: 'A catalog record',
          lines: [
            'Title and language',
            'Date and material',
            'Place and provenance',
            'Condition and where it is held',
            'A link to the digital copy',
          ],
        },
      },
      { say: 'Why does the record matter? Researchers around the world search catalogs to find texts, so a vague record can hide an object for decades.' },
      { say: 'Provenance means the history of who has owned or held an object. When there are gaps, the record says so. Trust comes from stating what is unknown.' },
      { say: 'Sinaiticus is a Greek Bible written on parchment in the 300s CE. Its pages are held today in four places, in England, Germany, Egypt and Russia.' },
      { say: 'It is among the oldest surviving Bibles, with the whole New Testament. Every surviving page is online, so anyone can study it free.' },
      {
        check: {
          ask: 'A record says, “Date: probably the 300s CE.” Why is the word “probably” good practice?',
          replies: ['It makes the record look unsure', 'It is honest: dates rest on evidence and come as ranges', 'It means the date is a guess by the visitor', 'It means the object is a fake'],
          right: 1,
          why: 'Dates of old manuscripts come from handwriting, materials and testing, which give ranges. Saying “probably” tells the reader how firm the date is.',
        },
      },
      {
        say: 'Now the label, the short card by the case. Many museums aim for about fifty to seventy-five words, in plain language a visitor can follow.',
        board: {
          title: 'A good label',
          lines: [
            'About 50–75 words',
            'Name it, date it, say what it is',
            'One interesting fact, plainly told',
            'No hype: “priceless,” “amazing,” “incredible”',
          ],
        },
      },
      {
        say: 'Handling is part of the work. Originals are touched only by trained staff. A student works from the digital copy, so the original can rest.',
        board: {
          title: 'Care of original texts',
          lines: [
            'Trained staff handle originals, by the library’s rules',
            'Students and visitors use digital copies',
            'Sacred objects follow their tradition’s custom',
            'A replica is labeled a replica',
          ],
        },
      },
      { say: 'Respect matters too. A Torah scroll is read with a pointer, not touched, and a Qur’an is kept raised. Displays follow each tradition’s custom.' },
      {
        check: {
          ask: 'Why does a library send students to the digital copy of a fragile manuscript?',
          replies: ['The digital copy is more accurate than the original', 'Every touch wears the original, so the copy lets it rest', 'The original is no longer real', 'Students cannot read old writing'],
          right: 1,
          why: 'Handling wears parchment and paper. A good digital copy lets many people study while the original stays safe.',
        },
      },
      { say: 'Come to the sacred shelf. Imani has a study replica of a Torah scroll on its stand. Let us write its record the way a library would.' },
      {
        lab: {
          title: 'Catalog the replica scroll',
          at: 1,
          intro: 'Imani has a study replica of a Torah scroll out. We will describe it for the record, step by step, exactly and plainly.',
          steps: [
            {
              do: 'Describe the object',
              ask: 'Which description belongs in the record?',
              replies: ['Hebrew text, handwritten on parchment, wound on two rollers', 'A beautiful, priceless treasure', 'A scroll that proves the Bible is true', 'It looks very old'],
              right: 0,
              why: 'A record states observable facts: language, material, form. Hype and claims about proof belong nowhere in it.',
            },
            {
              do: 'Check the provenance',
              see: 'Imani shows the paper tag: this is a modern study replica, made for teaching, with no ancient history. The record must say so plainly, so no one mistakes it for an original.',
            },
            {
              do: 'Write the handling note',
              ask: 'Which handling note is right for this object?',
              replies: ['Treated with respect, read with a pointer, not touched', 'Visitors may unroll it', 'Visitors may borrow it overnight', 'Anyone may write notes in the margin'],
              right: 0,
              why: 'Even a replica is shown the way the tradition treats the original, and it teaches visitors to do the same.',
            },
          ],
          record: 'In your own words: what would a visitor believe if the record left out the word “replica”?',
          after: 'Facts, gaps and care, in that order. That is the discipline of a record.',
        },
      },
      { say: 'A label is a small piece of writing with a big job. You have the facts and a limit, so the skill is choosing which facts and using plain words.' },
      {
        code: {
          title: 'Write the label for Codex Sinaiticus',
          kind: 'write',
          prompt: 'Facts: Greek Bible, 300s CE, parchment, among the oldest surviving Bibles (the whole New Testament and much of the Old), held in four places, all surviving pages online. Write a label of 40 to 75 words, with no hype words.',
          starter: 'This amazing, priceless Bible is incredible.',
          tests: [
            { name: 'Names the Greek language', uses: 'greek', flags: 'i' },
            { name: 'Gives the date (the 300s or fourth century)', uses: '300s|fourth century|4th century|fourth-century', flags: 'i' },
            { name: 'Says it is online or digital', uses: 'online|digital|website|photograph', flags: 'i' },
            { name: 'Uses no hype words', lacks: 'amazing|priceless|incredible|unbelievable|stunning|breathtaking', flags: 'i' },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: '40 to 75 words', words: [40, 75] },
          ],
          hints: [
            'Open with what it is: a Greek Bible, written on parchment in the 300s CE.',
            'Then say where it is today and that every page can be read online. Skip every word that tells the visitor how to feel.',
          ],
          solution: 'Codex Sinaiticus is a Greek Bible written by hand on parchment in the 300s CE. It is among the oldest surviving Bibles, with the whole New Testament and much of the Old. Its pages are now held in four places: the British Library, Leipzig University Library, St Catherine’s Monastery in Sinai and the National Library of Russia. Every surviving page has been photographed, and anyone can read it online.',
          review: 'A good label names the language, date and material, says where the pieces are held and that it is online, stays within about 75 words, and avoids hype.',
          after: 'Every word earns its place. A visitor leaves knowing what it is and where to look next.',
        },
      },
      {
        note: {
          prompt: 'List the five parts of a catalog record, in your own words.',
          example: 'Title and language; date and material; provenance; condition and location; link to the digital copy.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A catalog record lists title and language, date and material, provenance, condition and location, and a link to the digital copy.',
      'Dates come as ranges; “probably” and “unknown” are honest words, and a replica must be called a replica.',
      'A label runs about 50 to 75 words, in plain language without hype, and original texts are handled only by trained staff.',
    ],
    words: [
      { term: 'catalog record', means: 'a standard list of facts that describes an object so it can be found' },
      { term: 'provenance', means: 'the recorded history of who has owned or held an object' },
      { term: 'object label', means: 'a short card that tells visitors what an item is' },
      { term: 'replica', means: 'a modern copy made for study or display, not an original' },
    ],
    homework: {
      deed: 'Write a catalog record and a 60-word label for one digitized manuscript',
      how: '1. Open a digital copy of an ancient manuscript, such as a page of Codex Sinaiticus or the Great Isaiah Scroll at the Israel Museum’s site. 2. Write the five-part catalog record from what the site states, marking anything it does not say as “unknown.” 3. Write a label of 50 to 70 words with no hype. 4. Save both. About thirty-five minutes.',
      link: 'https://www.codexsinaiticus.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'rel201-12',
    title: 'On the job: choosing a reading for a public event',
    minutes: 13,
    goals: [
      'Choose a reading by its setting and its audience',
      'Handle translation and permission questions for a printed program',
      'Write a short recommendation email a committee can act on',
    ],
    steps: [
      {
        say: 'Event planners, clerks, chaplains’ assistants and volunteer coordinators are asked to find a reading for a ceremony. Today you do that work carefully.',
        board: {
          title: 'REL 201 · Lesson 12: Choosing a reading',
          lines: [
            'Case: two readings for a community evening',
            'Tools: your questions, a translation, permissions',
            'Result: a short recommendation email',
          ],
        },
      },
      { say: 'The case: a town’s parks department plans an evening of remembrance for people of many faiths. The chair asks you for two short Bible readings.' },
      { say: 'Start with a habit you have: the setting. Ruth 1:16, “where you go, I will go,” is a widow speaking to her mother-in-law, not a wedding vow.' },
      {
        say: 'Many favorite readings were first said somewhere else. Know the first setting before you choose, so you choose with your eyes open.',
        board: {
          title: 'Famous readings and their settings',
          lines: [
            '1 Corinthians 13: Paul to a divided church, on love in community',
            'Ecclesiastes 3: a wise teacher on the seasons of life',
            'Micah 6:8: a prophet on what is asked of people',
            'Psalm 23: a song of trust in hard times',
          ],
        },
      },
      { say: 'A reading may still be used where its first setting differed. Know the setting, choose deliberately, and say so if someone asks.' },
      {
        say: 'Choose for the audience. For listeners of many faiths and none, shared Hebrew scriptures such as Psalms and Ecclesiastes are common choices.',
        board: {
          title: 'Choosing for the audience',
          lines: [
            'Short enough to hear in two minutes or less',
            'Widely known, or easy to follow by ear',
            'Fits the mood: comfort, thanks, hope',
            'Does not condemn or exclude anyone',
          ],
        },
      },
      {
        check: {
          ask: 'Which choice best fits an evening of remembrance for a community of many faiths?',
          replies: ['Psalm 23, a song of trust that many traditions know', 'A passage condemning other religions', 'A long legal passage from Leviticus', 'Whatever the organizer likes best'],
          right: 0,
          why: 'Psalm 23 is short, widely known and speaks of comfort in grief. The best reading serves the listeners, not the organizer’s preference.',
        },
      },
      { say: 'Now the translation. Pick a clear one and print its name on the program. Jewish, Catholic and Protestant editions word things differently.' },
      {
        say: 'Printing a reading raises a permission question. Old translations are free to use; modern ones usually belong to a publisher.',
        board: {
          title: 'Translation and permission',
          lines: [
            'King James (1611): public domain in the U.S.',
            'NRSV, NIV, ESV and others: copyrighted',
            'Publishers post rules for quoting in programs',
            'Print the translation’s name and credit line',
          ],
        },
      },
      { say: 'If you are unsure, read the publisher’s permissions page, and ask by email if it is not clear. A short question now avoids an awkward problem later.' },
      { say: 'Read the passage aloud once before you recommend it. Some lines look gentle on paper and land hard in a room, like the end of Psalm 137.' },
      {
        check: {
          ask: 'Your program will print Ecclesiastes 3:1–8 in a modern translation. What must you do first?',
          replies: ['Nothing; scripture is always free to print', 'Change the wording to avoid copyright', 'Check the publisher’s permission rules and print the credit line', 'Print it without naming the translation'],
          right: 2,
          why: 'Modern translations are copyrighted, though most publishers allow short quotations under stated conditions. Check the rule and credit the translation.',
        },
      },
      { say: 'Offer choices, not a verdict: two or three readings, a line about each. The decision is theirs, and you never decide what a family believes.' },
      { say: 'An email to a committee is short. Put the recommendation first, give one reason each, name the translation, and say what you need from them.' },
      {
        code: {
          title: 'Write the recommendation email',
          kind: 'write',
          prompt: 'In four to seven sentences, write your email to the chair: recommend two readings from the Bible for the evening, give one reason each, name a translation, and ask for a decision.',
          starter: 'Please use whatever readings you like.',
          tests: [
            { name: 'Names at least two readings', count: 'ecclesiastes|psalm|micah|ruth|proverbs|isaiah', min: 2, flags: 'i' },
            { name: 'Gives a reason from the setting or the audience', uses: 'setting|written|originally|audience|listeners|comfort|many faiths', flags: 'i' },
            { name: 'Names a translation or version', uses: 'translation|version|kjv|king james|nrsv|niv|esv', flags: 'i' },
            { name: 'Asks the chair to decide', uses: 'let me know|please confirm|your choice|which|decide|your decision', flags: 'i' },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: '60 to 130 words', words: [60, 130] },
          ],
          hints: [
            'Lead with the recommendation: name the two readings in the first sentence.',
            'Give each one a short reason, name the translation and its permission status, and end by asking which one the chair prefers.',
          ],
          solution: 'I recommend two readings for the evening: Psalm 23 and Ecclesiastes 3:1–8. Psalm 23 is a short song of trust that listeners of many faiths know, and Ecclesiastes 3 speaks of the seasons of life, including loss, in plain words. I suggest the King James Version, which is in the public domain in the U.S., so we need no permission. Please let me know which one you prefer, or if you would like a modern translation, and I will check the publisher’s terms.',
          review: 'A good email names two readings first, gives a reason from the audience or setting, names the translation, mentions permission, and asks the chair to decide.',
          after: 'Recommendation, reasons, translation, decision. A committee can act on that in one reading.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should you know a reading’s first setting even when you choose it for a different occasion?',
          look: ['setting', 'context', 'first', 'deliberately'],
          model: 'Knowing the first setting lets you choose a reading deliberately and answer honestly if someone asks. It also protects you from presenting a line as saying something it was never about, such as Ruth’s words to Naomi as a wedding vow.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Choose a reading by its first setting and by its audience: short, widely known and fitting the mood of the event.',
      'Name the translation on the program; the King James is public domain in the U.S., and modern translations follow the publisher’s rules.',
      'A recommendation email puts the choice first, gives a reason each, names the translation and asks for a decision.',
    ],
    words: [
      { term: 'public domain', means: 'no longer under copyright, free for anyone to print or quote' },
      { term: 'permission', means: 'the publisher’s stated rules for quoting a copyrighted text' },
      { term: 'credit line', means: 'a short note naming the translation and its publisher' },
      { term: 'recommendation', means: 'a suggested choice with reasons, left to others to decide' },
    ],
    homework: {
      deed: 'Choose two readings for an imaginary event and email a recommendation',
      how: '1. Imagine an evening of remembrance, a graduation or a community dinner. 2. Pick two short readings and read each aloud once, with its neighbors. 3. Write a setting line for each. 4. Check the public-domain status of the translation you would print. 5. Write a five-sentence email to an imaginary chair. About thirty minutes.',
      link: 'https://www.biblegateway.com/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'rel201-13',
    title: 'Your project, step 1: plan a reader’s guide',
    minutes: 13,
    goals: [
      'Choose one short book and one real reader for your guide',
      'Name the five parts of the guide and two reliable sources',
      'Plan four sittings and a word budget that adds up',
    ],
    steps: [
      {
        say: 'Four lessons, one project: a reader’s guide to one short book of the Bible, for a friend who has never read it. Today you plan it.',
        board: {
          title: 'REL 201 · Lesson 13: Plan the guide',
          lines: [
            'The project: a two-to-three page reader’s guide',
            'Lessons 13 plan, 14 draft, 15 check, 16 show',
            'You keep it: a real writing sample',
          ],
        },
      },
      { say: 'Why this project? It uses genre, dating, setting, comparing readings and plain writing. Librarians, teachers and editors write such guides.' },
      {
        say: 'A guide has five parts. Knowing them now means you read the book with the right questions in mind.',
        board: {
          title: 'The five parts of the guide',
          lines: [
            '1. At a glance: who, when, what kind of writing',
            '2. The book in brief',
            '3. Three passages in their setting',
            '4. How traditions have read it',
            '5. Three questions for discussion',
          ],
        },
      },
      { say: 'Pick one: Ruth, Jonah or Philemon. Ruth is a story of loyalty, Jonah a story with a sting, Philemon a short letter from Paul about a slave, Onesimus.' },
      { say: 'Each can be read in one sitting. Ruth has four chapters and 85 verses, Jonah four chapters and 48, and Philemon one chapter and 25.' },
      { say: 'Read your whole book once, straight through, before you plan anything. Read in pieces, it loses its shape, and the shape is what your reader needs.' },
      {
        check: {
          ask: 'Why read the whole book in one sitting before you plan the guide?',
          replies: ['To memorize it', 'A book read in pieces loses its shape, and the guide must show the shape', 'Because the chapters are short', 'So you can skip the sources'],
          right: 1,
          why: 'Stories and letters build as they go. Reading straight through shows the shape of the whole, which is what a guide has to convey.',
        },
      },
      { say: 'Now choose your reader. A guide for “anyone” serves no one. Name one real person, a friend or cousin or classmate, and what she already knows.' },
      {
        say: 'Sources come in an order. Always begin with the text itself, then add helpers. Write down where each one came from.',
        board: {
          title: 'Sources, in order',
          lines: [
            '1. The book itself, in a named translation',
            '2. A second translation to compare',
            '3. A scholar’s note or article',
            '4. A reference on how traditions read it',
          ],
        },
      },
      { say: 'Two free helpers: Sefaria, with linked commentary, and Bible Odyssey, short articles by scholars of the Society of Biblical Literature.' },
      {
        check: {
          ask: 'Which source comes FIRST for a guide to Ruth?',
          replies: ['A video summary', 'A poster with a famous line', 'A friend’s memory of the story', 'The book of Ruth itself, in a named translation'],
          right: 3,
          why: 'Everything else is a helper. The guide’s claims must rest on what the text says, so the text comes first and is named.',
        },
      },
      {
        say: 'Plan the time. Four sittings of about thirty minutes each, with a rough word budget for the five parts of the guide.',
        board: {
          title: 'The schedule',
          lines: [
            'Sitting 1: plan (today)',
            'Sitting 2: draft Parts 1–3, about 500 words',
            'Sitting 3: check, then Parts 4–5',
            'Sitting 4: finish, share, name it',
          ],
        },
      },
      { say: 'A guide of about a thousand words makes two pages. That is long enough to teach something and short enough that a friend will really read it.' },
      {
        solve: {
          title: 'The drafting sitting',
          prompt: 'You plan to draft 500 words in one sitting and you write about 25 words a minute. How many minutes of writing is that?',
          answer: 20,
          unit: 'minutes',
          hints: ['Divide the words by the words per minute.', '500 ÷ 25.'],
          solution: '500 words ÷ 25 words per minute = 20 minutes of writing.',
          after: 'Twenty minutes of writing plus time to think and look things up fills a thirty-minute sitting. Your own pace may differ, so time yourself once.',
        },
      },
      {
        solve: {
          title: 'One on your own: the word budget',
          prompt: 'Your guide has five parts of about 200 words each. How many words is that in all?',
          answer: 1000,
          tolerance: 0,
          unit: 'words',
          accept: ['1,000'],
          hints: ['Multiply the parts by the words each.', '5 × 200.'],
          solution: '5 × 200 = 1,000 words, about two pages in a normal font.',
        },
      },
      { say: 'Come to the sacred shelf. Imani has put out the first pages of all three books so you can choose with your eyes and not only your ears.' },
      {
        lab: {
          title: 'Meet your three books',
          at: 1,
          intro: 'Imani has the openings of Ruth, Jonah and Philemon laid out. Look at each, then choose the one you will still like in a month.',
          steps: [
            {
              do: 'Open Ruth',
              see: 'Ruth begins, “In the days when the judges ruled, there was a famine in the land.” A family leaves Bethlehem for Moab, and the story follows two widows who come back.',
            },
            {
              do: 'Open Jonah',
              ask: 'Where does Jonah first try to go when he is told to go to Nineveh?',
              replies: ['Nineveh at once', 'Tarshish, away from where he was sent', 'Jerusalem', 'Babylon'],
              right: 1,
              why: 'Jonah 1:3 says he set out for Tarshish to flee. Nineveh was a great city of Assyria, and the story is about his reluctance and what follows.',
            },
            {
              do: 'Open Philemon',
              ask: 'What kind of writing is Philemon?',
              replies: ['A psalm of praise', 'A letter from Paul to Philemon about Onesimus', 'A law code', 'A prophecy about Babylon'],
              right: 1,
              why: 'It opens with a sender, a recipient and a greeting, and asks Philemon to receive Onesimus, a slave, in a new way. It is a letter.',
            },
            {
              do: 'Choose',
              see: 'Imani smiles: pick the one you can see yourself explaining to a friend in a minute. You can always write a second guide later.',
            },
          ],
          record: 'In your own words: which book did you choose, and what drew you to it?',
          after: 'A choice you like is a project you finish. Now write the plan down.',
        },
      },
      {
        code: {
          title: 'Write your plan card',
          kind: 'write',
          prompt: 'In three to six sentences, write your plan card: which book, who your reader is, the translation you will use, and three questions your guide will answer.',
          starter: 'I will write a guide.',
          tests: [
            { name: 'Names the book (Ruth, Jonah or Philemon)', uses: 'ruth|jonah|philemon', flags: 'i' },
            { name: 'Names a reader (friend, cousin, classmate, reader, audience)', uses: 'friend|cousin|classmate|sister|brother|roommate|reader|audience', flags: 'i' },
            { name: 'Names a translation or version', uses: 'translation|version|nrsv|niv|esv|kjv|jps|csb|nab', flags: 'i' },
            { name: 'Lists questions the guide will answer', count: '\\b(who|what|when|why|how|where)\\b', min: 3, flags: 'i' },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: '35 to 110 words', words: [35, 110] },
          ],
          hints: [
            'Say the book first, then who it is for, for example “my cousin, who has never read it.”',
            'Name a translation. Then write three questions beginning with who, when, what or why, which your guide will answer.',
          ],
          solution: 'I will write a reader’s guide to the book of Ruth for my cousin, who has never read any of the Bible. I will read it in the NRSV and compare it with a second translation. My guide will answer three questions: Who was Ruth and what is the story? When was it written and what kind of writing is it? How have Jewish and Christian readers understood it?',
          review: 'A good plan card names the book, a real reader and a translation, and lists three questions that the five parts of the guide can answer.',
          after: 'That card is your compass. When you wander in lesson 14, come back to it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is it better to name one real reader before you start writing?',
          look: ['reader', 'audience', 'clear', 'specific'],
          model: 'A real reader tells you what to explain and what to leave out. A guide written for everyone has no focus, while one written for a particular friend can be clear and specific.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The project is a two-to-three page reader’s guide to Ruth, Jonah or Philemon, for one real reader.',
      'The five parts: at a glance, the book in brief, three passages in setting, how traditions have read it, and three discussion questions.',
      'Read the whole book in one sitting, begin with the text in a named translation, and budget words and time before drafting.',
    ],
    words: [
      { term: 'reader’s guide', means: 'a short written aid that helps a newcomer read a book well' },
      { term: 'plan card', means: 'a brief note of your book, reader, translation and questions' },
      { term: 'source', means: 'a text or reference your claims rest on' },
      { term: 'word budget', means: 'a plan for how many words each part will take' },
    ],
    homework: {
      deed: 'Choose your book, read it in one sitting, and write your plan card',
      how: '1. Choose Ruth, Jonah or Philemon and read it straight through in one sitting. 2. Name one real reader and what she already knows. 3. Pick a translation and a second one to compare. 4. Find two sources, such as Sefaria and Bible Odyssey, and note one useful page from each. 5. Write the plan card: book, reader, translation, three questions, and a word budget for the five parts. About forty minutes.',
      link: 'https://www.sefaria.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'rel201-14',
    title: 'Your project, step 2: draft the guide',
    minutes: 13,
    goals: [
      'Draft the at-a-glance box and a short summary of the book',
      'Quote briefly and credit sources instead of copying',
      'Write three passages in their setting, two or three sentences each',
    ],
    steps: [
      {
        say: 'Today you draft parts one, two and three of your guide, about five hundred words. Draft fast. Polishing is for the next lesson.',
        board: {
          title: 'REL 201 · Lesson 14: Draft the guide',
          lines: [
            'Part 1: at a glance',
            'Part 2: the book in brief',
            'Part 3: three passages in their setting',
          ],
        },
      },
      { say: 'Nobody writes the second sentence perfectly while hunting for the first. Put words on the page and fix them after. A rough draft beats a perfect idea.' },
      {
        say: 'Part one is a small box of facts. It orients your reader in ten seconds.',
        board: {
          title: 'Part 1: at a glance',
          lines: [
            'Book, translation, length',
            'Who wrote it and when, as a range',
            'What kind of writing it is',
            'Where it sits in Jewish and Christian Bibles',
          ],
        },
      },
      { say: 'Give dates as ranges, and say “scholars debate” when they do. Philemon is an undisputed Paul letter, the 50s CE. Ruth and Jonah are debated.' },
      {
        say: 'Part two is the book in brief: a hundred or so words, in plain present tense, naming the main figures and ending with the question the book raises.',
        board: {
          title: 'Part 2: the book in brief',
          lines: [
            '100–150 words, present tense, plain words',
            'Name the main figures',
            'Keep to what the text says',
            'End on the question the book raises',
          ],
        },
      },
      { say: 'A worked example for Ruth: famine drives Naomi’s family to Moab. The men die. Naomi returns to Bethlehem with Ruth, a Moabite, who gleans for Boaz.' },
      { say: 'Boaz marries Ruth, and her son Obed is the grandfather of David. Notice what the summary left out: opinions. It says what happens, and nothing else.' },
      { say: 'Now sources. Quote rarely, in fifteen words or fewer, with citation and translation. Put other ideas in your own words and name the source.' },
      {
        check: {
          ask: 'You want to use an idea from a scholar’s article. What is the right way?',
          replies: ['Copy the paragraph so it is accurate', 'Copy it and change a few words', 'Skip naming it, since it is on the web', 'Put the idea in your own words and name the source'],
          right: 3,
          why: 'Copying a source’s sentences without credit is plagiarism, even with a few words changed. Your own words plus a named source is honest and shows you understood.',
        },
      },
      {
        say: 'Part three is three short passages, two to five verses each, that carry the book. For each give the citation, what happens, and the setting.',
        board: {
          title: 'Part 3: three passages in their setting',
          lines: [
            'Choose three short passages, 2–5 verses',
            'Cite each, and say what happens in it',
            'Setting in two sentences: who, when, what kind',
            'Say why it matters to the whole book',
          ],
        },
      },
      { say: 'You know how to do the setting: the five-question workup from lesson 8. Write only what a newcomer needs, two or three sentences.' },
      {
        check: {
          ask: 'Which sentence belongs in a brief summary of Ruth?',
          replies: ['Ruth is the most beautiful story in the Bible.', 'Naomi returns to Bethlehem with her daughter-in-law Ruth, a Moabite.', 'Everyone should read Ruth.', 'Ruth proves that God rewards the faithful.'],
          right: 1,
          why: 'A summary says what happens. The others are opinions or claims about meaning, which belong elsewhere, if anywhere, and with attribution.',
        },
      },
      { say: 'Write the summary for Ruth now, as practice, with a citation. Your own book’s summary will follow the same pattern.' },
      {
        code: {
          title: 'Write a summary of Ruth',
          kind: 'write',
          prompt: 'In four to six sentences, summarize the book of Ruth in plain present tense: Naomi, Ruth, Moab, Boaz, and one citation such as Ruth 1:16.',
          starter: 'Ruth is a nice story about a woman.',
          tests: [
            { name: 'Names Naomi and Ruth', uses: 'naomi', flags: 'i' },
            { name: 'Mentions Moab or Moabite', uses: 'moab', flags: 'i' },
            { name: 'Names Boaz', uses: 'boaz', flags: 'i' },
            { name: 'Gives a citation such as Ruth 1:16', uses: 'ruth \\d+:\\d+', flags: 'i' },
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: '50 to 110 words', words: [50, 110] },
          ],
          hints: [
            'Begin with the trouble: a famine sends Naomi’s family to Moab, and the men of the family die.',
            'Then Ruth’s loyalty (cite Ruth 1:16), the return to Bethlehem, the field of Boaz, and where the story ends.',
          ],
          solution: 'A famine drives Naomi and her family from Bethlehem to Moab, where her husband and sons die. Naomi decides to return home, and her daughter-in-law Ruth, a Moabite, refuses to leave her, saying, “Where you go, I will go” (Ruth 1:16). In Bethlehem, Ruth gathers leftover grain in the field of Boaz, a relative of Naomi’s husband. Boaz marries Ruth, and their son Obed is the grandfather of King David.',
          review: 'A good summary uses plain present tense, names Naomi, Ruth, Moab and Boaz, includes a citation, quotes briefly, and says only what the text says.',
          after: 'Short, accurate and plain. That is what Part 2 of any guide should be.',
        },
      },
      { say: 'Next, a quick budget check. A draft needs to fit the plan, or the second page never gets finished. Try the sums on a typical draft.' },
      {
        solve: {
          title: 'The draft’s word count',
          prompt: 'A draft has Part 1 at 80 words, Part 2 at 120 words, and Part 3 with three passages of 70 words each. How many words is it in all?',
          answer: 410,
          unit: 'words',
          hints: ['Multiply the passages first.', '3 × 70 = 210, then add the other two parts.'],
          solution: '3 × 70 = 210 words for Part 3. Then 80 + 120 + 210 = 410 words.',
          after: 'Parts 4 and 5 will add the rest. You are on track.',
        },
      },
      {
        note: {
          prompt: 'Write the three passages you will use in your own guide, each with its citation and one phrase on why it matters.',
          example: 'Ruth 1:16–17, her promise to Naomi: shows the book’s theme of loyalty.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Draft fast and polish later: Part 1 is a small box of facts, with dates as ranges and “scholars debate” where they do.',
      'Part 2 summarizes in plain present tense and says only what the text says; Part 3 sets three short passages in their setting.',
      'Quote briefly with citation and translation, and put everything else in your own words with the source named.',
    ],
    words: [
      { term: 'at a glance', means: 'a small box of key facts that orients a new reader quickly' },
      { term: 'summary', means: 'a short account of what happens, without opinions' },
      { term: 'plagiarism', means: 'using another writer’s words or ideas without credit' },
      { term: 'gleaning', means: 'gathering leftover grain after the harvest, as Ruth does' },
    ],
    homework: {
      deed: 'Draft Parts 1 to 3 of your reader’s guide, about 500 words',
      how: '1. Write the at-a-glance box for your book. 2. Write a 100 to 150 word summary in plain present tense. 3. Choose three short passages and write two or three sentences of setting for each, using the five-question workup. 4. Quote only briefly, with citation, and note every source you used. 5. Do not polish yet. About forty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'rel201-15',
    title: 'Your project, step 3: check and improve it',
    minutes: 13,
    goals: [
      'Fact-check a draft in three separate passes',
      'Replace one-sided phrases with fair attribution',
      'Use a real reader’s reactions to improve the guide',
    ],
    steps: [
      {
        say: 'Today you check your draft the way a fact-checker and an editor would, in three passes with one job each. Do not try to do all three at once.',
        board: {
          title: 'REL 201 · Lesson 15: Check and improve',
          lines: [
            'Pass 1: facts, citations and dates',
            'Pass 2: fairness and tone',
            'Pass 3: a real reader tries it',
          ],
        },
      },
      { say: 'A draft finds out what you think. A check makes it trustworthy. Finishing quickly is fine; handing a wrong date to a friend you respect is not.' },
      {
        say: 'In pass one, check every fact against the source. Look the verse up again, rather than trusting your notes.',
        board: {
          title: 'Pass 1: facts',
          lines: [
            'Every verse cited: look it up again',
            'Every date: a range, or “scholars debate”',
            'Every claim about a tradition: has a source',
            'Names and places spelled as in the text',
          ],
        },
      },
      { say: 'Check the claims you are surest of first. The errors people miss are the confident ones, like calling Ruth an Israelite or Jonah’s fish a whale.' },
      {
        say: 'In pass two, read for fairness. Hunt for words that take a side, like “obviously” and “the real meaning,” and replace them with attribution.',
        board: {
          title: 'Pass 2: fairness',
          lines: [
            'Replace “obviously” and “the real meaning”',
            'Attribute each view to a tradition or scholar',
            'Describe differences; do not rank them',
            'Same tone for every tradition',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the fairer one for a guide?',
          replies: ['Obviously, the real meaning of Jonah is mercy.', 'Many readers, Jewish and Christian, take Jonah’s lesson to be God’s mercy.', 'Everyone knows what Jonah means.', 'Jonah is only a children’s story.'],
          right: 1,
          why: 'It attributes the reading to readers and does not claim it as the only one. The others state a view as fact or dismiss the book.',
        },
      },
      { say: 'In pass three, a real reader tries it. Give the guide to your friend and ask: what was clear, what confused you, and what is missing?' },
      {
        say: 'Do not explain while she reads, and do not defend afterward. Write down where she slowed down. That spot is the problem, whatever the cause.',
        board: {
          title: 'The reader test',
          lines: [
            'Ask: what was clear, what confused, what is missing?',
            'Do not explain while she reads',
            'Mark where she slowed down or frowned',
            'Fix the three biggest; skip the rest',
          ],
        },
      },
      { say: 'Keep a change list as you go, one line for each fix. It shows what kinds of mistakes you make, and you will catch them faster next time.' },
      { say: 'Fair does not mean you have no views. It means that when you describe a tradition, a member of it would say, yes, that is how we read it.' },
      { say: 'When you find an error, fix it in the draft and in your notes, or the same slip comes back in the next version and you wonder how.' },
      { say: 'Come to the demonstration table. I have a paragraph from a draft guide to Ruth with errors in it. Check it the way you will check yours.' },
      {
        lab: {
          title: 'Check a draft paragraph on Ruth',
          at: 0,
          intro: 'The paragraph reads: “Ruth is an Israelite woman in the time of King David. The book is in the Torah.” Let us check it, claim by claim.',
          steps: [
            {
              do: 'Check who Ruth was',
              ask: 'What do Ruth 1:4 and 4:10 call her?',
              replies: ['A Moabite woman who married into a family from Bethlehem', 'An Israelite born in Bethlehem', 'An Egyptian servant', 'A Philistine'],
              right: 0,
              why: 'The text names her as “Ruth the Moabite.” Her foreignness is part of the book’s point.',
            },
            {
              do: 'Check the setting',
              ask: 'In what period does Ruth 1:1 set the story?',
              replies: ['The reign of King David', 'The exile in Babylon', 'The time of Jesus', 'The days when the judges ruled'],
              right: 3,
              why: 'The opening line says “in the days when the judges ruled,” before the kings. David appears only at the end, as Ruth’s descendant.',
            },
            {
              do: 'Check the shelf',
              ask: 'Where does Ruth sit in the Hebrew Bible?',
              replies: ['Torah', 'Prophets', 'Writings'],
              right: 2,
              why: 'Ruth is in Ketuvim, the Writings, and is read at the festival of Shavuot. Christian Bibles place it after Judges.',
            },
          ],
          record: 'In your own words: which of the three errors would you most likely have made yourself?',
          after: 'Three claims, three checks, three fixes. That is pass one in miniature.',
        },
      },
      { say: 'Now rewrite it. A rewrite fixes the three biggest problems first, then reads the whole again. It is not a polish. Try it on this flawed paragraph.' },
      {
        code: {
          title: 'Rewrite the flawed paragraph',
          kind: 'write',
          prompt: 'Rewrite this in three to five sentences, correcting the facts and removing the one-sided phrases: “Obviously, Ruth is an Israelite in the days of King David, and everyone knows the real meaning is about marriage.”',
          starter: 'Obviously, Ruth is an Israelite in the days of King David, and everyone knows the real meaning is about marriage.',
          tests: [
            { name: 'Says Ruth was a Moabite', uses: 'moabite', flags: 'i' },
            { name: 'Gives the setting as the days of the judges', uses: 'judges', flags: 'i' },
            { name: 'Gives a citation such as Ruth 1:1', uses: 'ruth \\d+:\\d+', flags: 'i' },
            { name: 'Removes the one-sided phrases', lacks: 'obviously|everyone knows|the real meaning', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '35 to 100 words', words: [35, 100] },
          ],
          hints: [
            'Fix the facts: Ruth is a Moabite, and the story is set in the days when the judges ruled (Ruth 1:1).',
            'Then replace the confident claim about “the real meaning” with “readers have taken it to be about loyalty,” which is attributed.',
          ],
          solution: 'The book of Ruth is set “in the days when the judges ruled” (Ruth 1:1), long before King David. Ruth is a Moabite, not an Israelite, who stays with her mother-in-law Naomi and later marries Boaz. Readers, Jewish and Christian, have found many meanings in it, most often loyalty and kindness toward a foreigner.',
          review: 'A good rewrite corrects Ruth’s nationality and the period, cites Ruth 1:1, and replaces certainty with attribution, such as “readers have found.”',
          after: 'Facts fixed, tone fair. Do the same to your own guide.',
        },
      },
      {
        check: {
          ask: 'Your draft says “Jonah was swallowed by a whale.” What is the best check?',
          replies: ['Leave it, since everyone says whale', 'Look up Jonah 1:17: most say “a large fish,” so fix it or name the translation', 'Delete the sentence', 'Add “obviously”'],
          right: 1,
          why: 'Jonah 1:17 in most English translations says “a large fish.” Matthew’s Gospel uses a word some translations render as whale. Check the text, then quote it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why check in separate passes rather than all at once?',
          look: ['pass', 'one job', 'facts', 'fairness'],
          model: 'Each pass has one job, so you can focus. Looking for facts, fairness and clarity at once means each gets less attention, and the errors that slip through are usually the ones you were not looking for.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check in three passes with one job each: facts and citations, fairness and tone, then a real reader.',
      'Replace one-sided words such as “obviously” with attribution, and describe differences without ranking them.',
      'Watch for confident errors, such as calling Ruth an Israelite, and let the reader’s slow spots guide the rewrite.',
    ],
    words: [
      { term: 'fact-check', means: 'to verify each claim against a reliable source' },
      { term: 'attribution', means: 'saying whose view or reading something is' },
      { term: 'reader test', means: 'handing a draft to a real reader and noting where she slows down' },
      { term: 'revision', means: 'rewriting to fix the biggest problems first' },
    ],
    homework: {
      deed: 'Fact-check, fairness-check and reader-test your guide, then revise it',
      how: '1. Look up every verse you cited and correct any slip. 2. Mark every date and make it a range or “scholars debate.” 3. Circle words like “obviously” and replace them with attribution. 4. Give the draft to your reader with the three questions and write down where she slowed. 5. Fix the three biggest problems and write Parts 4 and 5. About forty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'rel201-16',
    title: 'Your project, step 4: finish it and show it',
    minutes: 13,
    goals: [
      'Finish the guide with a title, credits and a source list',
      'Share it with your reader and use her reply',
      'Name the project honestly on a résumé and in an interview',
    ],
    steps: [
      {
        say: 'Finishing is a skill of its own. Today you finish the guide, send it to your reader, and learn how to name the project for others.',
        board: {
          title: 'REL 201 · Lesson 16: Finish and show',
          lines: [
            'Finish: read aloud, cut, title, credit',
            'Share: send it and get a reply',
            'Name it: résumé, portfolio, interview',
          ],
        },
      },
      { say: 'Read the whole guide aloud, slowly. Your ear catches missing words and long sentences your eye skips. Cut what does not help your reader.' },
      {
        say: 'Then run the finishing checklist. It takes five minutes and is the difference between a draft and a piece you can hand to someone.',
        board: {
          title: 'Finishing checklist',
          lines: [
            'Title, your name and the date',
            'Translation named once, near the top',
            'Sources listed at the end',
            'Every quote short, cited and in quotation marks',
            'Two to three pages, saved as a PDF',
          ],
        },
      },
      { say: 'List your sources at the end: author or site, title, and the date you looked. This is honest, and it lets your reader check you or read further.' },
      {
        check: {
          ask: 'What is the main purpose of the source list at the end of a guide?',
          replies: ['To make the guide longer', 'To give credit and let readers check or read further', 'To prove you are an expert', 'To avoid writing a summary'],
          right: 1,
          why: 'A source list is both honesty, crediting the ideas you used, and service, giving readers a way to check you or to go on reading.',
        },
      },
      { say: 'Share it. Send it to your reader with one question: “What is one thing you now know that you did not?” Her answer is the best proof that it works.' },
      { say: 'Keep the PDF and your notes in two places, such as your computer and an email to yourself. A finished piece you cannot find is not much use.' },
      { say: 'Now name it for other people. A résumé line says what you did, how big it was and what skill it shows, in one line, honestly.' },
      {
        say: 'Start with a strong verb, say what the project was, and name the skills. Do not call yourself an expert, and do not inflate the numbers.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb first: Wrote, Researched, Compiled',
            'What: a 1,000-word reader’s guide to the book of Ruth',
            'Skills: research, plain-language writing, sourcing',
            'Honest: no “expert,” no invented numbers',
          ],
        },
      },
      { say: 'A portfolio holds the work itself: the PDF and a short note on who it was for, what you did and what you learned. Keep it where you can send a link.' },
      {
        say: 'In an interview, tell it as a short story: the situation, what you did, and the result. Two or three sentences is enough.',
        board: {
          title: 'Telling it in an interview',
          lines: [
            'Situation: who it was for',
            'Task: what you set out to do',
            'Action: how, in two steps',
            'Result: what the reader said or learned',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest and specific?',
          replies: ['Biblical expert who wrote a famous guide', 'Wrote a 1,000-word guide to Ruth for general readers, citing two traditions’ readings', 'Did a project on the Bible', 'Wrote the definitive guide to Ruth'],
          right: 1,
          why: 'It starts with a verb, states the size and subject, and names the skills without inflating anything. “Expert” and “definitive” are claims you cannot support.',
        },
      },
      { say: 'Write your own line now, and one sentence you would say in an interview. Keep both true: you can be asked about any word.' },
      {
        code: {
          title: 'Write your résumé line and interview sentence',
          kind: 'write',
          prompt: 'In two to four sentences, write one résumé line for your guide (starting with a verb), then one or two sentences you would say about it in an interview.',
          starter: 'Biblical expert.',
          tests: [
            { name: 'Starts a line with a strong verb (Wrote, Researched, Compiled, Created)', uses: '(^|\\n)\\s*(wrote|researched|compiled|created|produced|prepared|designed)', flags: 'i' },
            { name: 'Says what the project was (a guide)', uses: 'guide', flags: 'i' },
            { name: 'Names a skill (research, writing, sources, fact-check, editing)', uses: 'research|writing|sourc|fact|edit|plain', flags: 'i' },
            { name: 'Has a number such as pages or words', uses: '\\d', flags: 'i' },
            { name: 'Does not call himself an expert', lacks: 'expert|definitive|master of|authority on', flags: 'i' },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: '30 to 90 words', words: [30, 90] },
          ],
          hints: [
            'Begin the first line with a verb, such as “Wrote a 1,000-word reader’s guide to the book of Ruth…”',
            'Add one skill or two, and then one or two sentences about what you did and what your reader said or learned.',
          ],
          solution: 'Wrote a 1,000-word reader’s guide to the book of Ruth for general readers, using historical context, two translations and Jewish and Christian readings. In an interview I would say: I wanted a friend to read Ruth without any background, so I researched it, fact-checked every citation and tested the draft on her. She told me the setting section changed how she read it.',
          review: 'A good answer starts the line with a verb, names the project, size and skills, avoids “expert,” and tells the interview version as a short story with a result. Say only what is true of your own project, including what your reader really said.',
          after: 'Honest, specific and short. That is how work gets noticed.',
        },
      },
      { say: 'What next? REL 202 covers Islam, and REL 302 teaches how scholars write about religion. For a book, try James Kugel’s “How to Read the Bible.”' },
      {
        note: {
          prompt: 'Write one thing you would like to learn next about the Bible or its readers, and one way you could start.',
          example: 'I want to learn how the Qur’an retells Ruth’s world; I could start with REL 202.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Finish by reading aloud, then run the checklist: title and name, translation named, sources listed, short cited quotes, a PDF of two to three pages.',
      'Share it with your reader and ask what she now knows that she did not; her answer is your proof.',
      'On a résumé start with a verb and stay honest, and in an interview tell it as situation, task, action and result.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your finished work, shown with a short note' },
      { term: 'résumé line', means: 'one honest sentence that says what you did and what skill it shows' },
      { term: 'source list', means: 'the credits at the end of a piece, with author, title and date' },
      { term: 'interview story', means: 'a short account of situation, task, action and result' },
    ],
    homework: {
      deed: 'Finish your guide, send it to your reader, and write your résumé line',
      how: '1. Read the guide aloud and cut anything unclear. 2. Add the title, your name, the translation and a source list. 3. Save it as a PDF of two to three pages. 4. Send it to your reader with the question “What is one thing you now know that you did not?” 5. Write one honest résumé line and one interview story, and save the PDF where you can find it. About forty minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A Jewish friend says she is reading from the Ketuvim this week. Which of these is she most likely reading?',
    replies: ['Genesis', 'Isaiah', 'Psalms and Proverbs', 'Deuteronomy'],
    right: 2,
    why: 'Ketuvim means Writings: Psalms, Proverbs, Job and the rest. Genesis and Deuteronomy are Torah, and Isaiah is among the Prophets.',
  },
  {
    ask: 'What was the main work of a biblical prophet such as Amos?',
    replies: ['Predicting dates far in the future', 'Speaking for God to his own people, often against injustice', 'Copying the Torah by hand', 'Leading armies into battle'],
    right: 1,
    why: 'Prophets mostly addressed their own society: kings, merchants, priests. They were closer to moral critics than to fortune-tellers.',
  },
  {
    ask: 'Genesis 1 and Genesis 2 describe creation in a different order. What do many scholars infer?',
    replies: ['The Torah combines more than one older tradition', 'One author wrote it in a single sitting', 'The text was damaged and copied wrongly', 'The two chapters were written in two languages'],
    right: 0,
    why: 'Doublets and changes of style are the main evidence for a gathered text. Scholars note that it is a theory, and traditional readers hold other views.',
  },
  {
    ask: 'Why does a Catholic Old Testament have more books than a Protestant one?',
    replies: ['Protestants removed books after reading Greek', 'Catholics wrote extra books in the 1500s', 'The Catholic Church follows the Greek Septuagint list; Protestants followed the Hebrew one', 'The pope chose them in 367'],
    right: 2,
    why: 'Early Christians used the Greek list. Reformers in the 1500s returned to the shorter Hebrew list, and the Council of Trent confirmed the longer one in 1546.',
  },
  {
    ask: 'What did the Dead Sea Scrolls most help scholars show?',
    replies: ['That the Bible was invented in the 1900s', 'That nothing was copied accurately', 'That the Torah was written in Greek', 'That biblical books were copied with great care for centuries'],
    right: 3,
    why: 'The scrolls are about 2,000 years old, a thousand years older than the oldest copies known before them, and they match those closely, with small differences.',
  },
  {
    ask: 'Most scholars think the first three Gospels share material because…',
    replies: ['Matthew and Luke used Mark and another source', 'John wrote them all', 'They were copied from the book of Acts', 'They were written by the same man'],
    right: 0,
    why: 'Mark came first and Matthew and Luke built on it, plus the sayings source called Q. The term for the three is Synoptic, “seen together.”',
  },
  {
    ask: 'Which statement about the order of New Testament writings is correct?',
    replies: ['Matthew was the first thing written', 'Paul’s letters were written before the Gospels', 'Acts was written before Mark', 'The four Gospels all date from the year 30'],
    right: 1,
    why: 'Paul wrote in the 50s. Mark came about 70, Matthew and Luke later, John last. Jesus died around 30, so every text is a later account.',
  },
  {
    ask: 'How did the 27-book New Testament take shape?',
    replies: ['One council in 325 voted on every book', 'Jesus wrote a list before his death', 'Roman officials chose the books', 'Gradually, as churches came to trust certain books; Athanasius’s letter of 367 lists the 27'],
    right: 3,
    why: 'There was no single vote. Communities used books over generations, and by 367 Athanasius named the same 27 we have now.',
  },
  {
    ask: 'A reader quotes the last verse of Psalm 137 as God’s command to harm enemies today. What does the historical setting suggest?',
    replies: ['The reader is right: it is a command', 'It is a cry of trauma by exiles in Babylon, not a command', 'It was written by Persian kings', 'It was written to be read at weddings'],
    right: 1,
    why: 'The psalm opens “By the rivers of Babylon” and speaks as exiles who had watched Jerusalem burn. Knowing that changes what kind of text it is.',
  },
  {
    ask: 'Why do Jews and Christians often read Genesis 22 differently?',
    replies: ['Each reads it within its own tradition, holy days and commentary', 'They have different texts of Genesis 22', 'Only Christians accept Genesis as scripture', 'Jewish tradition ignores the story'],
    right: 0,
    why: 'The words are shared, but the frame differs: the Akedah is read on Rosh Hashanah, while Christians often see a pattern pointing to Jesus. Tradition shapes interpretation.',
  },
  {
    ask: 'How many verses are in Psalm 23:2–6, counting both ends of the range?',
    replies: ['4', '5', '6', '3'],
    right: 1,
    why: 'Last minus first is 6 − 2 = 4, and adding one because both ends count gives 5: verses 2, 3, 4, 5 and 6.',
  },
  {
    ask: 'How many years are there from 63 BCE to 14 CE? (There is no year zero.)',
    replies: ['77', '78', '49', '76'],
    right: 3,
    why: 'Across the BCE/CE line you add the two numbers and subtract one: 63 + 14 − 1 = 76. Forgetting the missing year gives 77.',
  },
  {
    ask: 'A reader says 2 Samuel 24 and 1 Chronicles 21 differ about the census, so one must have lied. What is the careful approach?',
    replies: ['List what is the same and different, then offer reasons such as a later writer and a new audience', 'Pick the older book and ignore the other', 'Blend them into one smooth story', 'Say the difference is a typo'],
    right: 0,
    why: 'Describe first, then explain. Chronicles was written later and retells Samuel for its own audience. Blending the accounts or calling one a lie skips the evidence.',
  },
  {
    ask: 'A column says, “As the Bible says, God helps those who help themselves.” What does a phrase search of several translations show?',
    replies: ['It is in Proverbs, slightly misquoted', 'It is in the Gospel of John', 'It is in no book of the Bible; it is a later saying', 'It appears only in Catholic Bibles'],
    right: 2,
    why: 'The saying circulated in English before Franklin printed it in 1736. A search of two or more translations finding no match is good evidence for “not in the Bible.”',
  },
  {
    ask: 'Which objective fits a lesson in a U.S. public school that teaches about the Bible?',
    replies: ['Students will accept Exodus as history', 'Students will pray for freedom together', 'Students will compare how two translations word the burning bush passage', 'Students will decide which tradition is correct'],
    right: 2,
    why: 'It uses a teaching verb and treats the Bible as a text to study. The others ask for belief, prayer or a verdict on religion.',
  },
  {
    ask: 'A community program will print 1 Corinthians 13 in the King James Version. What is true in the U.S.?',
    replies: ['The KJV is public domain, so no permission is needed, but credit the translation', 'Every translation needs the publisher’s permission', 'The KJV is owned by a modern publisher', 'Scripture may not be printed in programs'],
    right: 0,
    why: 'The 1611 King James Version is in the public domain in the U.S. Modern translations such as the NRSV and NIV are copyrighted and have posted permission rules.',
  },
  {
    ask: 'Which sentence breaks the rules of good museum label writing for an old Bible manuscript?',
    replies: ['Written by hand on parchment in Greek, in the 300s CE.', 'Its pages are held today in four libraries.', 'Every page can be read online.', 'An incredible, priceless treasure that will amaze you.'],
    right: 3,
    why: 'A label states facts in plain words. Hype words tell the visitor how to feel and add nothing to what the object is.',
  },
  {
    ask: 'Jeremiah 29:11 is printed on a graduation card. What does reading its setting add?',
    replies: ['It was first written to students', 'It is part of a letter to exiles in Babylon, told to settle in and wait for a return', 'It is a law about gardens', 'It was spoken by the king of Babylon'],
    right: 1,
    why: 'The verse belongs to a letter to Judean exiles, with a return promised after seventy years. People today may draw other meanings, but the first setting is exile.',
  },
  {
    ask: 'In your reader’s guide you want to use two sentences from a scholar’s article. What is the right way?',
    replies: ['Copy them, since the web is free', 'Copy them and swap a few words', 'Put the idea in your own words, quote only briefly with a citation, and list the source', 'Leave out the source to keep the page clean'],
    right: 2,
    why: 'Your own words plus credit is honest and shows you understood. Copying, even with a few words changed, is plagiarism.',
  },
  {
    ask: 'A friend reading your guide slowed down and frowned in Part 3. What is the best next step?',
    replies: ['Note where she slowed, fix the biggest trouble spots, and thank her without arguing', 'Explain what you meant and leave the text alone', 'Delete Part 3', 'Ignore her, since she is not a scholar'],
    right: 0,
    why: 'A slow spot shows where the page is unclear, whatever the cause. Listening without defending is how a draft improves.',
  },
];
