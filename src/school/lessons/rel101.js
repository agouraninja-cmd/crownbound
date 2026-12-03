// REL 101 — World Religions. Professor Soraya Vandekamp, the Seminar Room in
// the Atheneum (stations: the demonstration table, the round table; Jun the
// graduate assistant). An even-handed tour: how scholars study religion without
// taking sides, Judaism, Christianity and Islam, Hinduism and Buddhism, and
// Indigenous traditions, new religious movements and the nonreligious. The
// voice is the outsider’s: “Muslims believe…”, never “it is true that…”.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'rel101-1',
    title: 'How scholars study religion',
    minutes: 12,
    goals: [
      'Explain how a scholar studies a faith without ruling on whether it is true',
      'Report a belief fairly, in the outsider’s voice',
      'Read a short sacred text in its context',
    ],
    steps: [
      {
        say: 'Welcome to the Seminar Room, and to REL 101. I’m Professor Vandekamp. This class has one rule: understand first, argue later.',
        board: {
          title: 'REL 101 · Lesson 1: Studying Religion',
          lines: [
            'Insider and outsider: two ways of speaking',
            'The scholar’s method: describe, don’t rule on truth',
            'Four questions to ask of any tradition',
            'Reading a sacred text in context',
          ],
        },
      },
      { say: 'Start with a dorm room. A classmate asks, “Did Muhammad really get the Qur’an from an angel?” Three people could answer. Listen to how.' },
      { say: 'A Muslim friend says, “Yes. The angel Gabriel brought it, and it is God’s word.” That is a believer speaking from the inside.' },
      { say: 'A skeptic says, “No. He made it up.” That is also a claim about truth, from someone who does not share the faith.' },
      { say: 'The scholar says, “Muslims believe that, and here is what that belief means to them and what it has done in history.” That is a third way.' },
      {
        say: 'Scholars call the third way studying religion from the outside. Here is how it works.',
        board: {
          title: 'The scholar’s method',
          lines: [
            'Describe what people believe, do and why',
            'Set aside, for now, the question: is it true?',
            'Attribute claims: “Hindus believe…”, “Jews teach…”',
            'Listen to insiders, then compare fairly',
            'This is not atheism, and it is not preaching',
          ],
        },
      },
      { say: 'Setting truth aside is not saying all religions are true or all are false. It is a rule of the game, like a referee who does not cheer for a team.' },
      { say: 'You may still hold your own beliefs. The skill is being able to describe another person’s faith so well that they would say, “Yes, that’s me.”' },
      {
        check: {
          ask: 'A professor says, “Many Buddhists meditate to calm the mind.” Which kind of statement is that?',
          replies: ['A claim that meditation works', 'A description, attributed to Buddhists', 'An attack on Buddhism', 'A prayer'],
          right: 1,
          why: 'It reports what a group does and why, without ruling on whether it works. That is the scholar’s voice. Note “many” too: it does not claim all Buddhists do it.',
        },
      },
      {
        say: 'Two terms. Theology works inside one tradition, explaining and defending it. Religious studies asks questions from outside, of any tradition.',
        board: {
          title: 'Two kinds of study',
          lines: [
            'Theology: from inside one faith, to explain and defend it',
            'Religious studies: from outside, any faith, compared fairly',
            'Tools: history, sociology, anthropology, psychology, texts',
            'Both are real scholarship. This class is the second.',
          ],
        },
      },
      {
        say: 'Now, what is a religion? Scholars have argued for a century with no perfect answer. A practical way is four questions.',
        board: {
          title: 'Four questions for any tradition',
          lines: [
            'BELIEVE: what do they hold to be true and sacred?',
            'DO: what rituals, prayers and habits mark the year and life?',
            'BELONG: who is in the community, and who leads it?',
            'READ: what stories and texts do they treasure?',
            'And always: how many ways do its own people differ?',
          ],
        },
      },
      { say: 'Notice the last line. No tradition is one voice: Catholics and Quakers are both Christians. Treat “the Muslims” as one block and you’ll be wrong.' },
      { say: 'Even the label “world religions” is a choice. It grew out of nineteenth-century Europe and fits traditions with a founder, a creed and a book best.' },
      { say: 'Many traditions do not fit that mold. We will use the label because it is useful, and keep its limits in mind.' },
      {
        check: {
          ask: 'A guide says, “Jews believe X.” A Jewish friend says, “Not me, and not my synagogue.” What does that show?',
          replies: ['The friend is not really Jewish', 'Traditions have many voices, so claims should say who holds them', 'The guide must be lying', 'Scholars should ask only one person'],
          right: 1,
          why: 'No tradition speaks with one voice. A fair statement says who holds a view: many, some, most, or a particular branch. That is why scholars write “many Jews” and not “the Jews.”',
        },
      },
      {
        lab: {
          title: 'Reading a psalm in context',
          at: 0,
          intro: 'Come to the demonstration table. I’ve set out one line of scripture. We’ll read it the way a scholar would: what kind, who uses it, when.',
          steps: [
            {
              do: 'Read the line',
              see: '“The Lord is my shepherd; I shall not want.” It is the first line of Psalm 23, here in the old King James translation of 1611.',
            },
            {
              do: 'Find its kind of writing',
              ask: 'The Book of Psalms is a collection of 150 pieces meant to be sung or prayed. What kind of text is this line?',
              replies: ['A law code', 'A poem or song', 'A list of kings'],
              right: 1,
              why: 'Genre matters. A poem is read for its images and feeling, not as a literal report. Reading a song as a law code is the first way to misread it.',
            },
            {
              do: 'Ask who uses it today',
              ask: 'The Psalms sit in the Hebrew Bible and in the Christian Old Testament. Who reads Psalm 23?',
              replies: ['Only Jews', 'Only Christians', 'Both Jews and Christians'],
              right: 2,
              why: 'Two traditions share the text and read it in their own ways. Jews and Christians both pray psalms in worship, and many sing or recite this one at funerals.',
            },
            {
              do: 'Ask about the image',
              ask: 'Shepherding was an ordinary job in the ancient Near East. Which reading is a scholar’s?',
              replies: ['It proves God is literally a shepherd', 'It uses a familiar job as an image of trust and care'],
              right: 1,
              why: 'The scholar reads the image in its world. Tradition links many psalms to King David, while scholars date psalms across several centuries. Those are good questions to hold open.',
            },
          ],
          record: 'In your own words: what did you ask about the line before deciding what it means?',
          after: 'What kind of text, who uses it now, when and in what world it was written, who wrote it. Those checks work on any sacred text.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Report a belief the scholar’s way',
          kind: 'write',
          prompt: 'In two or three sentences, tell a coworker what Muslims believe about the Qur’an. Attribute the belief (“Muslims believe…”) and do not rule on whether it is true.',
          starter: 'The Qur’an is the true word of God.',
          tests: [
            { name: 'Attributes the belief to Muslims', uses: '(many )?muslims (believe|hold|teach|understand|consider|revere|memorize|recite|read)', flags: 'i' },
            { name: 'Names the Qur’an', uses: 'qur.?an', flags: 'i' },
            { name: 'No loaded words', lacks: '\\b(myth|cult|primitive|fairy tale|superstition|brainwash)', flags: 'i' },
            { name: 'Does not rule on truth', lacks: '\\b(is|are) (really |actually |just )?(true|false|a lie)\\b', flags: 'i' },
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: '15 to 70 words', words: [15, 70] },
          ],
          hints: [
            'Begin with who holds the belief: “Muslims believe that…”. Then say what: the Qur’an is the word of God, revealed to the Prophet Muhammad.',
            'Add one more fact that is simply true: it is recited in Arabic, many Muslims memorize it, or it was revealed over about 23 years.',
          ],
          solution: 'Muslims believe the Qur’an is the word of God, revealed to the Prophet Muhammad over about 23 years. Many Muslims memorize parts of it and recite it in Arabic. Historians study when and how it was collected.',
          review: 'A good answer attributes the belief to Muslims, gives it in terms they would accept (“the word of God”, “revealed”), adds a plain fact, and never says whether the claim is true or false.',
          after: 'Notice how little it costs to be fair: two words, “Muslims believe”, and the sentence is accurate and respectful at once.',
        },
      },
      {
        explain: {
          ask: 'A friend says, “A class on religion at a university must be trying to convert you, or the reverse.” What would you tell them?',
          look: ['describe', 'outside', 'truth', 'fair'],
          model: 'Religious studies describes what people believe and do, from the outside, and sets aside whether any of it is true. It aims to be fair to every tradition, not to convert anyone or argue anyone out of a faith.',
        },
      },
      { say: 'Next time we meet three faiths that share a family tree: Judaism, Christianity and Islam. Bring the four questions with you.' },
    ],
    recap: [
      'Scholars study religion from the outside: they describe what people believe and do, attribute claims, and set aside whether the claims are true.',
      'Ask of any tradition: what do they believe, do, belong to and read? And remember that every tradition has many voices.',
      'Read a text in context: what kind of writing it is, who uses it today, and when, where and by whom it was written.',
    ],
    words: [
      { term: 'insider', means: 'a believer or member, speaking from within a tradition' },
      { term: 'outsider', means: 'someone who describes a tradition without claiming it as their own' },
      { term: 'theology', means: 'study from inside a faith to explain and defend its teachings' },
      { term: 'religious studies', means: 'the academic study of religions from outside, fairly and without taking sides' },
      { term: 'attribute', means: 'to name who holds a belief: “Buddhists teach…”, rather than stating it as fact' },
      { term: 'genre', means: 'the kind of writing a text is: poem, law, story, letter' },
      { term: 'sacred', means: 'set apart as holy by a community' },
    ],
    homework: {
      deed: 'Describe one tradition fairly: three sentences in the scholar’s voice',
      how: 'Pick a religion that is not yours. Read one neutral overview of it (an encyclopedia or the Pew Research Center’s fact sheets). Write three sentences about one holiday or practice, each attributed (“Many Sikhs…”). Reread: did you rule on truth anywhere?',
      link: 'https://www.pewresearch.org/religion/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'rel101-2',
    title: 'Judaism, Christianity and Islam',
    minutes: 13,
    goals: [
      'Name the core beliefs, texts and practices of Judaism, Christianity and Islam',
      'Say what the three share and where they differ, fairly',
      'Explain the practices a coworker might observe, such as Shabbat or Ramadan',
    ],
    steps: [
      {
        say: 'Three coworkers walk into your office. Dana can’t work Friday night, Omar needs a break at midday Friday, and Grace wants Sunday morning off.',
        board: {
          title: 'Lesson 2: Three Faiths, One Family Tree',
          lines: [
            'Dana: Jewish. Omar: Muslim. Grace: Christian.',
            'Each has a different rhythm to the week',
            'What they share, and what they hold apart',
          ],
        },
      },
      { say: 'Judaism, Christianity and Islam are called the Abrahamic religions. All three trace their story to Abraham, and all three worship one God.' },
      {
        say: 'First, what they share. This is why the three are so often studied together.',
        board: {
          title: 'The shared inheritance',
          lines: [
            'One God, who made the world and cares about justice',
            'Abraham as an ancestor in faith',
            'Prophets, and a scripture held to come from God',
            'Prayer, charity and care for the poor',
            'A story with a beginning and an end: history matters',
          ],
        },
      },
      { say: 'Judaism is the oldest of the three, about three thousand years old. Its heart is a covenant: a bond between God and the Jewish people.' },
      {
        say: 'Here is Judaism at a glance. Dana’s Friday evening makes sense once you see Shabbat.',
        board: {
          title: 'Judaism',
          lines: [
            'Scripture: the Tanakh (Torah, Prophets, Writings)',
            'Torah = Genesis to Deuteronomy. Talmud = rabbis’ discussion',
            'Shabbat: Friday sunset to Saturday nightfall, a day of rest',
            'Synagogue, led by a rabbi (“teacher”); the Shema prayer',
            'Branches: Orthodox, Conservative, Reform and others',
          ],
        },
      },
      { say: 'Shabbat starts at sunset, so in winter Dana leaves early. Many Jews also keep kosher, which is a set of food rules, and mark Passover and Yom Kippur.' },
      {
        check: {
          ask: 'Dana asks to leave at 3:45 on a December Friday. Which explanation fits what you learned?',
          replies: ['Shabbat begins at sunset, which comes early in winter', 'Jewish law sets a fixed 3:45 shutdown', 'She is fasting for the day', 'Friday is a work-free day for all religions'],
          right: 0,
          why: 'Shabbat begins at sunset on Friday, so the clock time moves through the year. It is a rest day, not a fast. The point is to check the actual time for her town.',
        },
      },
      {
        say: 'Christianity began among Jews in first-century Roman Judea, around Jesus of Nazareth. “Christ” is Greek for Messiah, “anointed one.”',
        board: {
          title: 'Christianity',
          lines: [
            'Jesus: Christians believe he is the Messiah and the Son of God',
            'Scripture: the Bible, Old Testament and New Testament',
            'Easter: the resurrection. Christmas: the birth of Jesus',
            'Worship: usually Sunday. Baptism and Communion for most',
            'Branches: Catholic, Eastern Orthodox, Protestant',
          ],
        },
      },
      { say: 'Most Christians believe in one God in three persons, the Trinity: Father, Son and Holy Spirit. The branches differ on authority and worship.' },
      {
        say: 'Islam is the youngest of the three. Muslims follow the teachings revealed to Muhammad in Arabia, in the 600s CE. “Islam” means submission to God.',
        board: {
          title: 'Islam: the Five Pillars',
          lines: [
            '1. Shahada: the statement of faith',
            '2. Salat: prayer five times a day',
            '3. Zakat: giving a share of savings to the poor',
            '4. Sawm: fasting from dawn to sunset in Ramadan',
            '5. Hajj: pilgrimage to Mecca, once if able',
          ],
        },
      },
      { say: 'Omar’s Friday break is the community prayer at the mosque. Muslims are mainly Sunni or Shia, a split that began over who should lead after Muhammad.' },
      { say: 'Arabic “Allah” just means “God.” Arabic-speaking Christians use the same word for the God they worship.' },
      {
        lab: {
          title: 'Three books on the round table',
          at: 1,
          intro: 'Come to the round table. Jun has set out three books. Let’s see what each one is, and how each community uses it.',
          steps: [
            {
              do: 'Open the Torah scroll',
              see: 'It is hand-written in Hebrew on parchment. The reader follows the text with a pointer, since many communities avoid touching the parchment by hand. It holds the first five books of the Tanakh.',
            },
            {
              do: 'Open the Bible',
              ask: 'Its first part is called the Old Testament. How does it relate to the Tanakh?',
              replies: ['Not at all', 'It overlaps it: many of the same books', 'It is a copy with different laws'],
              right: 1,
              why: 'The Christian Old Testament holds the Tanakh’s writings in a somewhat different order (Catholic and Orthodox Bibles add a few more). The New Testament adds the Gospels and letters.',
            },
            {
              do: 'Open the Qur’an',
              ask: 'Muslims treat the Arabic text as the Qur’an itself. How do many Muslims regard an English edition?',
              replies: ['As the Qur’an itself, word for word', 'As a translation of its meaning, not the Qur’an itself', 'As a commentary by scholars only'],
              right: 1,
              why: 'Many Muslims consider the Arabic words themselves to be the revelation, so a translation conveys the meaning rather than being the Qur’an. That is why many learn some Arabic for prayer.',
            },
            {
              do: 'Compare the three',
              see: 'Each community reads aloud, studies and prays with its book, and each has a long tradition of commentary. The books are not read the same way inside any one faith, either.',
            },
          ],
          record: 'In your own words: one way the three books are alike and one way they differ.',
          after: 'Alike: all are central, studied and recited. Different: their language, their form and what each community believes about where the book came from.',
        },
      },
      {
        say: 'Where do they differ most? Largely about Jesus and Muhammad. These are differences, not insults. A fair scholar states them without flinching.',
        board: {
          title: 'Where they differ',
          lines: [
            'Jesus. Christians: Messiah, Son of God. Most Jews: a teacher,',
            '   not the Messiah. Muslims: a great prophet, not divine.',
            'Muhammad. Muslims: God’s final prophet. Others do not say so.',
            'Scripture: each sees its own as authoritative',
          ],
        },
      },
      {
        solve: {
          title: 'Why Ramadan moves',
          prompt: 'The Islamic calendar follows the moon: its year is about 354 days. A solar year is about 365 days. About how many days earlier, on the solar calendar, does Ramadan begin each year?',
          answer: 11,
          unit: 'days',
          tolerance: 0.5,
          hints: [
            'Compare the two year lengths: one is longer, the other shorter.',
            'Subtract the lunar year from the solar year: 365 − 354.',
          ],
          solution: '365 − 354 = 11. Ramadan starts about 11 days earlier each year, so over roughly 33 years it moves through every season. The Jewish calendar adds a leap month so holidays stay in season.',
          after: 'That is why a Muslim coworker may fast through short winter days one decade and long summer ones another.',
        },
      },
      {
        check: {
          ask: 'A classmate says, “Muslims worship a different God from Jews and Christians.” What is the best scholarly reply?',
          replies: ['She is right', 'All three claim to worship the one God of Abraham, but they describe God differently', 'Muslims worship Muhammad', 'Allah is a pagan god'],
          right: 1,
          why: 'All three say they worship the one God of Abraham. They disagree about how God is known, such as the Trinity. Fair reporting states both the claim and the disagreement.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one coworker scenario for each faith: what they might ask for, and the belief or practice behind it.',
          example: 'Omar: a break at midday Friday for community prayer at the mosque.',
        },
      },
      { say: 'That is a big family. Next, two traditions that grew in India: Hinduism and Buddhism. They share some ideas and part ways on others.' },
    ],
    recap: [
      'Judaism, Christianity and Islam trace themselves to Abraham and worship one God. Each has a scripture, a weekly rhythm and a way of life.',
      'Judaism: Torah and Tanakh, covenant, Shabbat. Christianity: Jesus as Messiah, the Bible, Easter. Islam: the Qur’an and the Five Pillars.',
      'They differ most about Jesus and Muhammad. A fair account states what each community believes, and that insiders differ too.',
    ],
    words: [
      { term: 'Abrahamic', means: 'the religions that trace their story back to Abraham: Judaism, Christianity, Islam' },
      { term: 'covenant', means: 'a binding promise between God and a people' },
      { term: 'Torah', means: 'the first five books of the Bible, central to Judaism' },
      { term: 'Shabbat', means: 'the Jewish day of rest, from Friday sunset to Saturday nightfall' },
      { term: 'Trinity', means: 'the Christian teaching of one God in three persons: Father, Son and Holy Spirit' },
      { term: 'Qur’an', means: 'the scripture of Islam, believed by Muslims to be God’s word revealed to Muhammad' },
      { term: 'Five Pillars', means: 'the basic practices of Islam: faith statement, prayer, charity, fasting, pilgrimage' },
      { term: 'Sunni and Shia', means: 'the two main branches of Islam, divided over early leadership' },
    ],
    homework: {
      deed: 'Check the next holy days of three faiths against a work calendar',
      how: 'Open an interfaith calendar. Pick the next holy day of Judaism, Christianity and Islam. For each, write: its name, one sentence on what it marks, and whether it falls on a weekday you might work or study. Ask yourself how you would plan around a friend observing it.',
      link: 'https://www.interfaith-calendar.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'rel101-3',
    title: 'Hinduism and Buddhism',
    minutes: 13,
    goals: [
      'Describe karma, rebirth and liberation as Hindus and Buddhists understand them',
      'State the Four Noble Truths and the shape of the Eightfold Path',
      'Say how Hinduism and Buddhism are related and how they differ',
    ],
    steps: [
      {
        say: 'Most Americans meet these two traditions in a yoga studio or a meditation app. Those are slivers. Today we meet the whole traditions.',
        board: {
          title: 'Lesson 3: Hinduism and Buddhism',
          lines: [
            'Both grew in India, thousands of years ago',
            'Shared: karma, rebirth, liberation, meditation',
            'Different: gods, the self, and authority',
          ],
        },
      },
      { say: 'Start with Hinduism. It has no single founder, no single creed and no single book. Hindus call it Sanatana Dharma, the eternal way.' },
      {
        say: 'Hinduism is a family of traditions that grew over thousands of years. Most Hindus live in India.',
        board: {
          title: 'Hinduism',
          lines: [
            'Texts: Vedas (oldest), Upanishads, the Bhagavad Gita',
            'Brahman: the ultimate reality. Atman: the self within',
            'Many deities: Vishnu, Shiva, Devi, Ganesha, and more',
            'Worship: puja at a home shrine or temple (mandir)',
            'Festivals: Diwali (lights), Holi (colors)',
          ],
        },
      },
      { say: 'Hindus differ. Some focus on one deity, some see many gods as forms of one reality, and some stress the formless Brahman. All are Hindu paths.' },
      {
        say: 'Four ideas shape Hindu thought, and Buddhism borrows and reworks them.',
        board: {
          title: 'Four big ideas',
          lines: [
            'Dharma: duty, right way of living for your place in life',
            'Karma: actions, especially intentions, have consequences',
            'Samsara: the cycle of birth, death and rebirth',
            'Moksha: liberation from that cycle',
            'Paths: devotion, knowledge, action, meditation (yoga)',
          ],
        },
      },
      { say: 'Karma is not luck or fate. It is moral cause and effect: what you intend and do shapes what you become, now and in future lives.' },
      { say: 'Caste has long been tied to Hindu society, though it reaches other Indian communities too. India’s 1950 constitution bars caste discrimination.' },
      {
        check: {
          ask: 'A coworker says, “It’s just karma” when someone gets a parking ticket. How does the traditional idea differ?',
          replies: ['It means bad luck', 'It links one’s intentional actions to their moral results, across lives', 'It means a god punishes you', 'It means the day’s horoscope'],
          right: 1,
          why: 'In the traditions karma is about intentional action and its consequences, a moral law more than luck or punishment by a god. A parking ticket is just a parking ticket.',
        },
      },
      {
        say: 'Now Buddhism. It began about 2,500 years ago with Siddhartha Gautama, born in what is now Nepal. Dates are debated.',
        board: {
          title: 'The Buddha’s story, as tradition tells it',
          lines: [
            'A prince, sheltered from suffering',
            'He sees age, sickness, death, and a wandering seeker',
            'He leaves home and seeks for years',
            'He awakens under the bodhi tree: “Buddha” = “awakened one”',
            'He teaches for decades. His followers form the sangha.',
          ],
        },
      },
      {
        say: 'His first teaching was the Four Noble Truths. Think of a doctor: the illness, the cause, the cure, the treatment.',
        board: {
          title: 'The Four Noble Truths',
          lines: [
            '1. Dukkha: life includes suffering and dissatisfaction',
            '2. Its cause: craving and clinging',
            '3. It can end: this is nirvana',
            '4. The way: the Eightfold Path',
          ],
        },
      },
      {
        say: 'The path is eight parts, which fall into three groups: wisdom, ethics and meditation.',
        board: {
          title: 'The Eightfold Path',
          lines: [
            'Wisdom: right view, right intention',
            'Ethics: right speech, right action, right livelihood',
            'Meditation: right effort, mindfulness, concentration',
            '“Right” means skillful, wholesome, well directed',
          ],
        },
      },
      { say: 'Buddhism does not center on a creator god. It teaches impermanence and no permanent self (anatta); many Hindu schools teach an eternal self (atman).' },
      {
        check: {
          ask: 'A friend says, “Hindus and Buddhists believe exactly the same things.” Which fact best shows otherwise?',
          replies: ['Only Hindus believe in karma', 'Many Hindu schools teach an eternal self, while Buddhism teaches no permanent self', 'Only Buddhists meditate', 'Buddhism began in Japan'],
          right: 1,
          why: 'Both speak of karma, rebirth and meditation, and Buddhism grew out of the same Indian world. But the self is a real dividing line: atman versus anatta.',
        },
      },
      {
        lab: {
          title: 'Walking the Eightfold Path',
          at: 0,
          intro: 'Come to the demonstration table. I’ve laid out eight stones in a row, one for each part of the path. Let’s place three real situations.',
          steps: [
            {
              do: 'Place the first case',
              ask: 'A shop owner tells a customer the used phone is new. Which group of the path does that break?',
              replies: ['Wisdom', 'Ethics, through right speech', 'Meditation'],
              right: 1,
              why: 'Speaking truthfully is right speech, in the ethics group. The path treats honesty with customers as part of the spiritual life, not a separate matter.',
            },
            {
              do: 'Place the second case',
              ask: 'Someone sits each morning for ten minutes and notices their breath and thoughts without judging. Which group is that?',
              replies: ['Meditation', 'Wisdom', 'Ethics'],
              right: 0,
              why: 'Practicing mindfulness and concentration is meditation, the third group. Buddhists treat it as one part of a whole path, alongside ethics and wisdom.',
            },
            {
              do: 'Place the third case',
              ask: 'A student chooses a career that does no harm to others. Which factor is that?',
              replies: ['Right livelihood', 'Right effort', 'Right view'],
              right: 0,
              why: 'Right livelihood means earning a living in ways that avoid harming others. It sits in the ethics group with right speech and right action.',
            },
            {
              do: 'Step back',
              see: 'The eight stones are not climbed one after another. Buddhists describe them as practiced together, each supporting the others, like the eight spokes of a wheel.',
            },
          ],
          record: 'In your own words: how is the Eightfold Path a whole life, not just meditation?',
          after: 'That is why scholars say Buddhism is a way of living more than a set of beliefs. Mindfulness apps use only one slice.',
        },
      },
      {
        solve: {
          title: 'Which truth says suffering can end?',
          prompt: 'The Four Noble Truths are numbered 1 to 4 in the order a doctor works: illness, cause, cure, treatment. A friend says, “Buddhism is gloomy: it only says life is suffering.” Which number is the hopeful truth that says suffering can end?',
          answer: 3,
          accept: ['three', 'truth 3', 'the third'],
          hints: [
            'Think of a doctor: illness, cause, then what?',
            'The hopeful truth says the illness can be cured. It is neither the cause nor the treatment.',
          ],
          solution: 'Truth 3: suffering can end, which Buddhists call nirvana. Truth 4, the Eightfold Path, is the way there. So the teaching starts with a hard fact but moves to hope and a plan.',
          after: 'Diagnosis, cause, cure, treatment. The Buddha is often compared to a physician.',
        },
      },
      {
        explain: {
          ask: 'A friend says, “Hindus worship many gods, and Buddhists worship the Buddha.” Correct it gently, in your own words.',
          look: ['many', 'one', 'teacher', 'creator'],
          model: 'Many Hindus honor several deities, some as forms of one ultimate reality and some focusing on one deity. Buddhists honor the Buddha as an awakened teacher rather than a creator, and many bow to him in respect and gratitude.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time, the oldest and the newest: Indigenous traditions, new religious movements, and people who say they have no religion.' },
    ],
    recap: [
      'Hinduism has no single founder or creed. Its big ideas: dharma, karma, rebirth (samsara) and liberation (moksha), reached by many paths.',
      'Buddhism began with Siddhartha Gautama, the Buddha, “the awakened one,” and teaches the Four Noble Truths and the Eightfold Path.',
      'Both speak of karma and rebirth. Buddhism has no central creator god and teaches no permanent self.',
    ],
    words: [
      { term: 'dharma', means: 'in Hinduism, duty or the right way of living; in Buddhism, the Buddha’s teaching' },
      { term: 'karma', means: 'intentional action and its moral consequences' },
      { term: 'samsara', means: 'the cycle of birth, death and rebirth' },
      { term: 'moksha', means: 'in Hinduism, liberation from the cycle of rebirth' },
      { term: 'nirvana', means: 'in Buddhism, the ending of craving and suffering' },
      { term: 'Brahman', means: 'in Hindu thought, the ultimate reality behind everything' },
      { term: 'sangha', means: 'the Buddhist community, especially monks and nuns' },
      { term: 'anatta', means: 'the Buddhist teaching that there is no permanent, unchanging self' },
    ],
    homework: {
      deed: 'Ten minutes of mindfulness, then name the tradition behind it',
      how: 'Sit quietly for ten minutes and just notice your breath, returning gently when your mind wanders. Then write: one thing you noticed, which part of the Eightfold Path this practice belongs to, and one thing about Buddhism a meditation app would not tell you.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'rel101-4',
    title: 'Indigenous traditions and new religious movements',
    minutes: 13,
    goals: [
      'Describe common themes of Indigenous traditions without treating them as one religion',
      'Explain what a new religious movement is, and why scholars avoid the word cult',
      'Talk with and about people of any belief, or none, with respect',
    ],
    steps: [
      {
        say: 'Devils Tower in Wyoming is a famous climbing site. Each June, the Park Service asks climbers to stay off it voluntarily. Why?',
        board: {
          title: 'Lesson 4: The Oldest and the Newest',
          lines: [
            'Indigenous traditions: land, story, ceremony',
            'New religious movements',
            'The nonreligious',
            'How to talk across difference',
          ],
        },
      },
      { say: 'Because many Plains nations, including the Lakota and Cheyenne, hold ceremonies there and call the tower sacred. June is when many take place.' },
      { say: 'The Park Service’s request is a reminder that these traditions are alive. They are not museum pieces.' },
      {
        say: 'First, a caution. “Indigenous religions” covers many peoples. In the U.S. alone, more than 570 tribes are federally recognized, each its own.',
        board: {
          title: 'Many peoples, not one religion',
          lines: [
            'Hundreds of nations, languages and traditions',
            'Themes that often recur, not universal rules:',
            'Land and place are sacred; stories belong to places',
            'Knowledge passed on by speech: oral tradition',
            'Ceremony belongs to a community; not all is public',
          ],
        },
      },
      { say: 'In many Indigenous languages there is no separate word for “religion.” Faith is woven into farming, family, healing and the seasons.' },
      {
        say: 'Here are four examples. Each is one tradition among many, and a few lines can only sketch it, never sum it up.',
        board: {
          title: 'Four examples',
          lines: [
            'Diné (Navajo): hózhó, living in harmony, balance, beauty',
            'Lakota: “Mitákuye Oyás’iŋ”, all my relations',
            'Aboriginal Australians: the Dreaming, stories of Country',
            'Yoruba (West Africa): Orisha; also carried to the Americas',
          ],
        },
      },
      { say: 'History matters. In the late 1800s U.S. policy banned many Native ceremonies and sent children to boarding schools.' },
      { say: 'A 1978 law declared it national policy to protect Native religious freedom, though the law had little force on its own.' },
      { say: 'In 1990 the Native American Graves Protection and Repatriation Act required museums to return certain remains and sacred objects to tribes.' },
      {
        check: {
          ask: 'A tourist says, “All Native American religions teach the same thing.” What is the best response?',
          replies: ['Yes, they all share one creed', 'No: hundreds of nations have different traditions, with some common themes', 'They have no religion', 'Only the Navajo count'],
          right: 1,
          why: 'There are many peoples with distinct languages and practices. Scholars name common themes, such as land and ceremony, only as patterns, never as one belief system.',
        },
      },
      {
        say: 'Now the newest. A new religious movement, or NRM, is a faith that arose in the last couple of centuries and is not yet part of the mainstream.',
        board: {
          title: 'A few new religious movements',
          lines: [
            'Latter-day Saints: began in the U.S., 1830',
            'Bahá’í Faith: began in Persia, 1800s',
            'Rastafari: began in Jamaica, 1930s',
            'Wicca: began in England, 1950s',
            'Scientology: began in the U.S., 1950s',
          ],
        },
      },
      { say: 'Two lessons here. First, every big religion was once new: Christianity and Islam each began as a small movement.' },
      { say: 'Second, many scholars avoid the word “cult.” It is an insult, and it has no sharp edge. We describe a group by what it teaches and does.' },
      { say: 'That does not mean anything goes. Scholars study abuse where it happens, and judge a group by its conduct, not by how new or odd it looks.' },
      {
        say: 'One more group: people with no religion. In recent Pew surveys roughly three in ten U.S. adults say they have none. They are called “nones.”',
        board: {
          title: 'The nonreligious',
          lines: [
            'Atheists: no belief in any god',
            'Agnostics: unsure whether it can be known',
            'Nothing in particular: no label at all',
            'Many “nones” still believe in a higher power',
          ],
        },
      },
      {
        check: {
          ask: 'A news story calls a small new faith “a cult” because it is unusual. What would a scholar say?',
          replies: ['Newness proves a group is harmful', 'Describe what it teaches and does, and judge it by conduct, not by label', 'Only large faiths deserve study', 'Unusual means false'],
          right: 1,
          why: 'Scholars use a neutral term and look at conduct: how members are treated and whether anyone is harmed. Being new or unusual proves nothing, as Christianity and Islam were once new too.',
        },
      },
      {
        lab: {
          title: 'The round table: a respectful conversation',
          at: 1,
          intro: 'Come to the round table. Jun runs our discussion groups and will play a coworker. Pick the reply that keeps the conversation open.',
          steps: [
            {
              do: 'Hear Jun’s first line',
              ask: 'Jun says, “I’ll be out Thursday for a religious holiday.” You are curious. Which reply is best?',
              replies: ['“Which religion is that? Never heard of it.”', '“Thanks for telling me. Is there anything I should cover while you’re out?”', '“Don’t you people always take days off?”'],
              right: 1,
              why: 'Start with what you need to know and offer help. Curiosity can come later, if the person is happy to share. Never lump someone into “you people.”',
            },
            {
              do: 'Hear his second line',
              see: 'Jun adds, “It’s a family holiday, and we cook together.” This is an invitation to ask, not a test.',
            },
            {
              do: 'Choose your question',
              ask: 'Which question shows respect for him and his tradition?',
              replies: ['“What do all of your people believe?”', '“What’s your family’s favorite dish for it?”', '“Is that really a religion?”'],
              right: 1,
              why: 'A question about him and his family is easy to answer and friendly. Asking him to speak for “all of your people” makes one person a spokesman for millions.',
            },
            {
              do: 'Note the law',
              see: 'In the U.S., employers must reasonably accommodate a sincerely held religious practice unless it causes undue hardship, a substantial cost. That covers any belief, large or small.',
            },
          ],
          record: 'In your own words: three habits that keep a conversation about religion respectful.',
          after: 'Listen first, ask personal questions, never ask one person to represent a whole faith. You’ll use these every year of your working life.',
        },
      },
      {
        code: {
          title: 'Write a respectful note to a coworker',
          kind: 'write',
          prompt: 'A coworker is out for a holiday you don’t know well. Write a short, friendly note of two to four sentences that says thanks, asks one open question, and avoids stereotypes.',
          starter: 'Why do you people take that day off?',
          tests: [
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Says thanks or shows appreciation', uses: 'thank|appreciate|glad', flags: 'i' },
            { name: 'No “you people” or loaded words', lacks: 'you people|your people|your kind|weird|strange|crazy|silly', flags: 'i' },
            { name: 'No sweeping claims about a whole group', lacks: '\\ball (muslims|jews|christians|hindus|buddhists|catholics)', flags: 'i' },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: '25 to 80 words', words: [25, 80] },
          ],
          hints: [
            'Start by thanking them or saying you saw they’d be out. Then ask about them and their family, not “your people.”',
            'Try: “Hi Maya, I saw you’ll be out for Eid. I’d love to hear how your family celebrates, if you’re happy to share. Thank you for letting me know.”',
          ],
          solution: 'Hi Maya, I saw that you will be out on Thursday for Eid. I’d like to learn a little about it if you’re happy to share. What does your family do to celebrate? Thank you, and I hope the day is a good one.',
          review: 'A good note thanks the person, makes the question about them rather than a whole group, is warm and short, and avoids stereotypes and “you people”.',
          after: 'Short, warm and about the person. That is respectful speech about religion in one small note.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: why is it a mistake to speak of “Native American religion” as one thing?',
          look: ['many', 'nations', 'languages', 'themes'],
          model: 'There are hundreds of Native nations, each with its own languages, stories and ceremonies. Scholars can name common themes, such as sacred land and oral tradition, but not one shared creed.',
        },
      },
      { say: 'That is World Religions: a map, not the whole territory. Keep the four questions, the outsider’s voice and the habit of listening first. Well done.' },
    ],
    recap: [
      'Indigenous traditions are many, not one. Themes that often recur: sacred land, oral tradition and community ceremony.',
      'A new religious movement is a recent faith. Scholars avoid “cult,” an insult, and judge a group by what it teaches and does.',
      'Nones are about three in ten U.S. adults. Talk about religion by listening first and never asking one person to speak for a whole group.',
    ],
    words: [
      { term: 'Indigenous', means: 'the first peoples of a land, and their descendants' },
      { term: 'oral tradition', means: 'knowledge and stories handed down by speaking, not writing' },
      { term: 'ceremony', means: 'a community’s ritual, often seasonal and not always open to outsiders' },
      { term: 'new religious movement', means: 'a recent faith, not yet mainstream; the scholar’s word instead of “cult”' },
      { term: 'nones', means: 'people who say they have no religion; atheists, agnostics and the unaffiliated' },
      { term: 'accommodation', means: 'a change at work or school that allows someone to observe their faith' },
    ],
    homework: {
      deed: 'Learn whose homeland you live on, from that nation’s own words',
      how: 'Use the Native Land map to see which Indigenous nations’ homelands you live on. Then visit one nation’s own website and write down three facts, one about its language or history and one about how it describes itself today. Use its name for itself.',
      link: 'https://native-land.ca/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which sentence reports a belief the way a scholar would?',
    replies: [
      'Jews are mistaken about who Jesus was.',
      'Everyone knows Jesus rose, so Christians are right.',
      'Christians believe Jesus rose from the dead, and they celebrate it at Easter.',
      'Easter is only a myth.',
    ],
    right: 2,
    why: 'The scholar attributes the belief to the group who holds it and describes the practice, without ruling that it is true or false.',
  },
  {
    ask: 'A coworker leaves work at 3:45 on a December Friday for Shabbat. What explains the early time?',
    replies: [
      'Shabbat begins at sunset on Friday, and sunset comes early in winter',
      'Jewish law fixes 3:45 as the start of the weekend',
      'She is fasting that evening',
      'All religions stop work early on Fridays',
    ],
    right: 0,
    why: 'Shabbat runs from sunset Friday to nightfall Saturday, so its starting time follows the sun through the year.',
  },
  {
    ask: 'Which of these is NOT one of the Five Pillars of Islam?',
    replies: [
      'Fasting during the month of Ramadan',
      'Giving charity, called zakat',
      'Making a pilgrimage to Mecca if able',
      'Being baptized in water',
    ],
    right: 3,
    why: 'Baptism is a Christian rite. The pillars are the statement of faith, prayer five times a day, zakat, fasting in Ramadan and the hajj.',
  },
  {
    ask: 'A friend says, “My craving for the newest phone keeps me restless and never satisfied.” Which Noble Truth names that link?',
    replies: ['Truth 1: suffering exists', 'Truth 2: craving is the cause of suffering', 'Truth 3: suffering can end', 'Truth 4: the Eightfold Path'],
    right: 1,
    why: 'The second truth names craving and clinging as the cause of suffering. The first names the suffering itself, the third its end and the fourth the way.',
  },
  {
    ask: 'A Hindu grandmother says she cares for her family because it is her duty at this stage of life. Which Hindu idea names that duty?',
    replies: ['Moksha', 'Karma', 'Dharma', 'Atman'],
    right: 2,
    why: 'Dharma is duty or the right way of living for one’s place in life. Moksha is liberation, karma is action and its consequences, and atman is the self within.',
  },
  {
    ask: 'A professor says, “I’ll set aside whether the claim is true and ask what it means to those who hold it.” What is she doing?',
    replies: [
      'Studying a tradition from the outside, fairly, without ruling on its truth',
      'Arguing that the claim is false',
      'Preaching her own faith',
      'Doing theology for one tradition',
    ],
    right: 0,
    why: 'That is the scholar’s method in religious studies. It is neither atheism nor advocacy: it describes and explains.',
  },
  {
    ask: 'Why does the Park Service ask climbers to stay off Devils Tower in June?',
    replies: [
      'Because the rock is too hot in summer',
      'Because the tower is not open to the public',
      'Because climbing is illegal there',
      'Because several Plains nations hold ceremonies there and consider it sacred',
    ],
    right: 3,
    why: 'The request is voluntary. It respects ceremonies held at a site sacred to the Lakota, Cheyenne and other nations.',
  },
  {
    ask: 'Why do many scholars use “new religious movement” instead of “cult”?',
    replies: [
      'Because new religious movements are always harmless',
      'Because “cult” is a loaded insult, while NRM simply describes a recent faith',
      'Because “cult” means a group over a thousand members',
      'Because no group has ever caused harm',
    ],
    right: 1,
    why: 'Scholars want a neutral word. Abuse is studied and judged by conduct, not by how new or unusual a group is.',
  },
  {
    ask: 'The Sunni–Shia split in Islam began after Muhammad’s death over what question?',
    replies: [
      'Who should lead the Muslim community',
      'Whether to pray five times a day',
      'Whether Jesus was divine',
      'Whether to translate the Qur’an',
    ],
    right: 0,
    why: 'The first division was about leadership of the community after the Prophet. Later it grew to include differences of law and practice.',
  },
  {
    ask: 'In the U.S., a coworker asks for an unpaid day for a holiday of a small faith. What does the law generally ask of an employer?',
    replies: [
      'Refuse, because only major religions count',
      'Always grant any religious request, whatever the cost',
      'Reasonably accommodate a sincere religious practice unless it causes substantial hardship',
      'Ask the coworker to prove which religion is true',
    ],
    right: 2,
    why: 'Federal law protects sincerely held religious practice at work, large or small, and requires reasonable accommodation unless the cost is substantial. Check your state for more.',
  },
];
