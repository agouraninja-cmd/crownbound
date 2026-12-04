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
];
