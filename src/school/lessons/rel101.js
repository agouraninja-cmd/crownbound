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
  {
    "id": "rel101-5",
    "title": "Loaded words and borrowed voices",
    "minutes": 11,
    "goals": [
      "Spot loaded words, claims with no owner and one-voice labels in a sentence",
      "Rewrite an unfair sentence in the fair outside voice",
      "Test your own wording by asking whether the group would nod"
    ],
    "steps": [
      {
        "say": "Welcome to Unit 2. Unit 1 gave you a method. Now we practice until it is a habit. Today: catching unfair wording before it leaves your mouth.",
        "board": {
          "title": "REL 101 · Lesson 5: Fair Wording",
          "lines": [
            "Practice, not new theory",
            "Three traps: loaded words, no owner, one voice",
            "A four-step fix",
            "You rewrite a sentence"
          ]
        }
      },
      {
        "say": "Trap one is the loaded word. Words like “cult,” “primitive,” “fanatic” and “weird” hand the listener a verdict before any facts arrive."
      },
      {
        "say": "“Myth” is trickier. Scholars use it for a foundational story, true or not. But most listeners hear “false.” In a mixed room, say “sacred story.”"
      },
      {
        "say": "Trap two is the claim with no owner. “Jesus rose from the dead” states a belief as fact. “Christians believe Jesus rose” says who holds it."
      },
      {
        "say": "Trap three is the one-voice label. “Muslims don’t drink” is close, but “most Muslims avoid alcohol, following Islamic teaching” says how many and why."
      },
      {
        "say": "Here are the traps with their fixes side by side. Copy this table into your notes.",
        "board": {
          "title": "Trap and fix",
          "lines": [
            "Loaded word → say the plain fact underneath",
            "No owner → name who believes or does it",
            "One voice → many, most, some, or a named branch",
            "Scope jump → one person is not a whole faith"
          ]
        }
      },
      {
        "say": "A fourth trap is the scope jump. Your Hindu neighbor loves Diwali. That tells you about her, not about the more than a billion Hindus in the world."
      },
      {
        "check": {
          "ask": "Which sentence states a belief as if it were simply a fact?",
          "replies": [
            "Many Buddhists meditate daily.",
            "Sikhs believe there is one God.",
            "The soul is reborn after death.",
            "Most Jews fast on Yom Kippur."
          ],
          "right": 2,
          "why": "“The soul is reborn” has no owner. Say “Hindus and Buddhists teach that…” and it becomes a fair report. The other three all name who believes or does the thing."
        }
      },
      {
        "say": "Now a worked case. A coworker says, “Those weird cult-like Hare Krishnas chant all day.” Let’s fix it in the steps on the board.",
        "board": {
          "title": "The four-step fix",
          "lines": [
            "1. Find the plain fact under the loaded word",
            "2. Name the group exactly",
            "3. Say why they do it, in their terms",
            "4. Check: would they nod?"
          ]
        }
      },
      {
        "say": "Step one: the fact under “weird” is chanting. Step two: ISKCON, the International Society for Krishna Consciousness, is a Hindu devotional movement."
      },
      {
        "say": "Step three: members chant as worship. Fixed: “Members of ISKCON, a Hindu devotional movement, chant the Hare Krishna mantra as worship.”"
      },
      {
        "check": {
          "ask": "Which rewrite is best for “Orthodox Jews have strange food rules”?",
          "replies": [
            "Jews have a lot of silly rules.",
            "Many observant Jews keep kosher, food rules from the Torah that shape their eating.",
            "Orthodox Jews are just very strict.",
            "All Jews keep kosher."
          ],
          "right": 1,
          "why": "It names the group (many observant Jews), gives the plain fact (kosher rules), and says why (the Torah). The last choice fails the scope test, because many Jews do not keep kosher."
        }
      },
      {
        "say": "Last, the nod test. Read your sentence as if a member of that group stood in the room. If they would nod, or at least not wince, it is fair.",
        "board": {
          "title": "The nod test",
          "lines": [
            "Imagine a member reading over your shoulder",
            "Would they say “yes, that’s us”?",
            "If they would wince, find the loaded word",
            "Fair is not the same as flattering"
          ]
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Rewrite one unfair sentence",
          "prompt": "Rewrite this for a team newsletter: “Those weird Muslims fast all month and starve themselves.” Use two or three sentences. Name the practice, attribute it, give the reason, and keep it neutral.",
          "starter": "Those weird Muslims fast all month and starve themselves.",
          "tests": [
            {
              "name": "Names Ramadan",
              "uses": "ramadan",
              "flags": "i"
            },
            {
              "name": "Attributes the practice",
              "uses": "(many|most) muslims",
              "flags": "i"
            },
            {
              "name": "Gives the reason",
              "uses": "(pillar|worship|revelation|devotion|self-discipline|compassion|empathy|obedience|faith|prayer|spiritual)",
              "flags": "i"
            },
            {
              "name": "No loaded words",
              "lacks": "\\b(weird|starve|strange|cult|primitive|fanatic|crazy)",
              "flags": "i"
            },
            {
              "name": "Two or three sentences",
              "sentences": [
                2,
                3
              ]
            },
            {
              "name": "20 to 70 words",
              "words": [
                20,
                70
              ]
            }
          ],
          "hints": [
            "Start with who: “Many Muslims fast during Ramadan…”. Then say what the fast is: from dawn to sunset, no food or drink.",
            "Add why in their terms: Ramadan is one of the Five Pillars, a month of worship, prayer and self-discipline."
          ],
          "solution": "During Ramadan, many Muslims fast from dawn to sunset, taking no food or drink in daylight hours. Fasting is one of the Five Pillars of Islam, and many see the month as a time of worship, prayer and self-discipline. Families usually eat together after sunset.",
          "review": "A good answer names Ramadan, attributes the fast to many Muslims, gives the reason in their terms (a pillar, worship, discipline), and drops every loaded word. It does not say the fast is good or bad for anyone’s health.",
          "after": "Notice what changed: the facts stayed, the verdict left. Your coworker learns something, and nobody is insulted."
        }
      },
      {
        "explain": {
          "ask": "In your own words, why is “Christians believe…” a better sentence than “It is a fact that…” for a scholar or a coworker?",
          "look": [
            "owner",
            "believe",
            "truth",
            "fair"
          ],
          "model": "Because it says who holds the claim. It reports a belief accurately without ruling on whether it is true, so believers and doubters can both trust the speaker."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Your homework puts this to work on real writing. Next time we compare how traditions answer the same question, one theme at a time."
      }
    ],
    "recap": [
      "Four traps: loaded words, claims with no owner, one-voice labels and jumps from one person to a whole faith.",
      "The fix: find the plain fact, name the group, say why in their terms, and use many, most or some.",
      "The nod test: imagine a member of the group reading over your shoulder. Fair does not mean flattering."
    ],
    "words": [
      {
        "term": "loaded word",
        "means": "a word that carries a verdict, like “cult” or “primitive”, before any facts are given"
      },
      {
        "term": "attribution",
        "means": "naming who holds a belief or does a practice"
      },
      {
        "term": "generalization",
        "means": "a claim about a whole group made from a few cases"
      },
      {
        "term": "nod test",
        "means": "asking whether a member of the group would agree you described them fairly"
      },
      {
        "term": "ISKCON",
        "means": "the International Society for Krishna Consciousness, a Hindu devotional movement"
      }
    ],
    "homework": {
      "deed": "Find and fix three unfair religion sentences from real writing",
      "how": "1. Find three sentences about a religion in a news site, comment thread or social post (do not copy private messages). 2. For each, name the trap: loaded word, no owner, one voice or scope jump. 3. Rewrite each in the fair outside voice using the four-step fix. 4. Save the before and after in a note or document.",
      "link": "https://www.pewresearch.org/religion/"
    }
  },
  {
    "id": "rel101-6",
    "title": "Comparing traditions: giving",
    "minutes": 12,
    "goals": [
      "Compare how several traditions practice giving, using the same questions for each",
      "Work out a zakat and a tithe amount from the stated rules",
      "Tell a rule from a custom when you compare"
    ],
    "steps": [
      {
        "say": "Today we compare. Comparing is where fairness gets hard, so we use one theme and the same questions for every tradition: giving to people in need.",
        "board": {
          "title": "REL 101 · Lesson 6: Comparing Fairly",
          "lines": [
            "One theme: giving",
            "Same questions for every tradition",
            "Rule or custom?",
            "Two calculations"
          ]
        }
      },
      {
        "say": "Four questions keep a comparison honest. What is it called? Is it a rule or a custom? How much, if any amount is set? Who receives it?",
        "board": {
          "title": "The comparison grid",
          "lines": [
            "Name: what is it called in the tradition?",
            "Status: required rule, or encouraged custom?",
            "Amount: set, suggested or left open?",
            "Receiver: who benefits?"
          ]
        }
      },
      {
        "say": "Islam first. Zakat is one of the Five Pillars. Muslims who hold savings above a set minimum, called the nisab, give 2.5 percent of them each year."
      },
      {
        "say": "Zakat goes to people in need and other groups the Qur’an names. Many Muslims use a charity’s zakat calculator, or ask a scholar, to work it out."
      },
      {
        "say": "Judaism next. Tzedakah comes from a Hebrew word for justice. It is a duty, not just kindness. A tenth of income is a traditional guide."
      },
      {
        "say": "The medieval scholar Maimonides listed eight levels of giving. The highest is helping a person become self-supporting, so that they need no more help."
      },
      {
        "say": "Christians differ. Many churches teach the tithe, a tenth of income, drawn from the Hebrew Bible. Others teach generous giving without a fixed share."
      },
      {
        "check": {
          "ask": "Zakat and a tithe are both often described as “giving ten percent.” What is wrong with that?",
          "replies": [
            "Nothing, they are identical",
            "Zakat is a set 2.5 percent of qualifying savings, a tithe is about a tenth of income",
            "Muslims do not give to charity",
            "Only Christians tithe"
          ],
          "right": 1,
          "why": "They differ in the base (savings against income) and the rate (2.5 percent against about ten). A fair comparison keeps those apart, instead of squashing them into one rule."
        }
      },
      {
        "say": "In Hinduism and Buddhism the word is dana, giving. In Theravada Buddhist countries lay people offer food to monks, building merit.",
        "board": {
          "title": "Giving across traditions",
          "lines": [
            "Islam: zakat, a pillar, 2.5% of qualifying savings",
            "Judaism: tzedakah, a duty, a tenth is a common guide",
            "Christianity: tithe or generous giving, varies by church",
            "Hindu, Buddhist: dana, a virtue; merit and compassion"
          ]
        }
      },
      {
        "say": "That is the pattern for every comparison. Same grid, one tradition at a time, and no tradition forced into another’s shape.",
        "board": {
          "title": "Compare fairly",
          "lines": [
            "Same questions for each tradition",
            "Keep base and rate apart: savings, income",
            "Say “not sure” where you are not",
            "Never rank the traditions"
          ]
        }
      },
      {
        "say": "Notice the Status row. Zakat is required of those who qualify. Tzedakah is a duty with a guided amount. Dana is praised, not priced."
      },
      {
        "say": "Two quick calculations. Numbers keep comparisons honest, because they show exactly how zakat and a tithe differ."
      },
      {
        "solve": {
          "title": "Work out a zakat",
          "prompt": "A person has held $8,000 in savings for a full lunar year, which is above the nisab. Zakat is 2.5 percent. How much is the zakat?",
          "answer": 200,
          "unit": "dollars",
          "accept": [
            "$200",
            "200.00"
          ],
          "hints": [
            "Move the decimal: 2.5 percent is 0.025.",
            "Multiply 8,000 by 0.025."
          ],
          "solution": "2.5% = 0.025. 0.025 × 8,000 = $200.",
          "after": "Real zakat has details, such as which assets count, so a person would also consult a trusted source. But that is the core arithmetic."
        }
      },
      {
        "solve": {
          "title": "Work out a tithe",
          "prompt": "A person earns $3,000 in a month and follows the tithe of a tenth of income. How much is the tithe that month?",
          "answer": 300,
          "unit": "dollars",
          "accept": [
            "$300",
            "300.00"
          ],
          "hints": [
            "A tenth is 10 percent, or 0.10.",
            "Divide 3,000 by 10."
          ],
          "solution": "A tenth of $3,000 is 3,000 ÷ 10 = $300."
        }
      },
      {
        "check": {
          "ask": "A friend says, “All Buddhists give 10 percent.” Which reply is best?",
          "replies": [
            "Right, it is a Buddhist law",
            "Not as far as I know. Dana, giving, is praised, but no set amount like zakat",
            "No, Buddhists never give money",
            "Only Hindus give"
          ],
          "right": 1,
          "why": "The honest reply is the careful one. Dana is a core virtue, but traditions differ on amounts. When unsure, say what you know and offer to look it up."
        }
      },
      {
        "say": "Remember, every figure here is a guide taught by a tradition. Real people follow them with advice from their own teachers."
      },
      {
        "note": {
          "prompt": "Pick two traditions. Fill in the four grid rows for each: name, status, amount, receiver.",
          "example": "Judaism — tzedakah — a duty — about a tenth is a common guide — people in need."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Next time we turn to calendars, because comparing holidays is just as easy to get wrong."
      }
    ],
    "recap": [
      "Compare with the same four questions each time: name, rule or custom, amount, and who receives.",
      "Zakat is 2.5 percent of qualifying savings a year. Many Jews and Christians follow a tenth of income. Never squash them together.",
      "Say what you know and where you are unsure. “Not as far as I know” is a scholar’s phrase."
    ],
    "words": [
      {
        "term": "zakat",
        "means": "Islamic charity: 2.5 percent of qualifying savings given each year, one of the Five Pillars"
      },
      {
        "term": "nisab",
        "means": "the minimum wealth a Muslim must hold before zakat is owed"
      },
      {
        "term": "tzedakah",
        "means": "the Jewish duty of charitable giving, from a Hebrew word for justice"
      },
      {
        "term": "tithe",
        "means": "giving a tenth of income, common in many Christian churches"
      },
      {
        "term": "dana",
        "means": "giving, a virtue in Hindu and Buddhist traditions"
      }
    ],
    "homework": {
      "deed": "Make a comparison grid of giving for three traditions",
      "how": "1. Pick three traditions. 2. Read one neutral overview for each (an encyclopedia or the Pluralism Project). 3. Build a grid with columns for name, rule or custom, amount, and who receives. 4. Mark one cell “not sure” if the source was unclear, and look it up. 5. Save the grid as a document or spreadsheet.",
      "link": "https://pluralism.org/"
    }
  },
  {
    "id": "rel101-7",
    "title": "Calendars and holy days",
    "minutes": 12,
    "goals": [
      "Explain why some holidays move across the solar calendar",
      "Work out how far a lunar-calendar holiday shifts each year",
      "Check a holy-day date properly before planning around it"
    ],
    "steps": [
      {
        "say": "Why does Ramadan start earlier every year, while Christmas stays on December 25? Today we practice reading calendars, a skill you will use at work.",
        "board": {
          "title": "REL 101 · Lesson 7: Calendars",
          "lines": [
            "Solar, lunar and lunisolar",
            "Why dates move",
            "Sunset starts the day",
            "Two calculations"
          ]
        }
      },
      {
        "say": "Three kinds of calendar. A solar calendar follows the sun, one year being one trip round it. A lunar calendar follows the moon’s phases."
      },
      {
        "say": "A lunisolar calendar follows the moon for months but adds extra months so the seasons stay put. Think of a moon calendar with a seasonal patch.",
        "board": {
          "title": "Three calendar kinds",
          "lines": [
            "Solar: sun. The usual civil calendar, 365 days",
            "Lunar: moon. Islamic, 354 or 355 days",
            "Lunisolar: moon plus a leap month. Hebrew, many Hindu",
            "Easter: a church rule using the moon and spring"
          ]
        }
      },
      {
        "say": "First, why bother? Because planning a meeting, a shift or a meal on the wrong day is the commonest honest mistake in a mixed workplace."
      },
      {
        "say": "The Islamic calendar is purely lunar. Twelve months of 29 or 30 days make about 354 days. That is about 11 days shorter than our 365-day year."
      },
      {
        "say": "So Ramadan comes about 11 days earlier each year by our calendar, and over about 33 years it circles through every season."
      },
      {
        "solve": {
          "title": "How far does Ramadan shift?",
          "prompt": "A solar year has 365 days. An Islamic year has 354 days. About how many days earlier does Ramadan begin each year on the solar calendar?",
          "answer": 11,
          "unit": "days",
          "accept": [
            "11 days"
          ],
          "hints": [
            "Subtract the shorter year from the longer.",
            "365 minus 354."
          ],
          "solution": "365 − 354 = 11 days earlier each year."
        }
      },
      {
        "solve": {
          "title": "Ramadan in February",
          "prompt": "In 2025 Ramadan began around March 1. In 2026 it begins about 11 days earlier than March 1. About which date in February 2026, a number from 1 to 28?",
          "answer": 18,
          "hints": [
            "March 1 minus 11 days. February 2026 has 28 days.",
            "Go back one day to Feb 28, then ten more."
          ],
          "solution": "March 1 minus 1 day is February 28. Ten more days back is February 18.",
          "after": "That is why a good calendar writes “about” or “begins at sunset on or near”. The moon decides the exact day."
        }
      },
      {
        "say": "Easter works differently again. Western churches set it as the Sunday after the first full moon on or after the spring equinox, by a church rule.",
        "board": {
          "title": "Why dates move",
          "lines": [
            "Islamic: pure moon, so it drifts through seasons",
            "Hebrew: leap months hold Passover in spring",
            "Easter: a Sunday set by moon and equinox",
            "Fixed: Christmas on December 25, in the West"
          ]
        }
      },
      {
        "say": "The Hebrew calendar adds a leap month seven times in every nineteen years. That keeps Passover in spring, so its date shifts by weeks."
      },
      {
        "check": {
          "ask": "Why does Passover always fall in spring, while Ramadan wanders through the seasons?",
          "replies": [
            "Passover is older",
            "The Hebrew calendar adds leap months to hold the seasons; the Islamic one does not",
            "Muslims chose a different moon",
            "Ramadan is not a lunar holiday"
          ],
          "right": 1,
          "why": "A lunisolar calendar corrects for the sun with leap months. A purely lunar one does not, so its months drift through the seasons."
        }
      },
      {
        "say": "Two practical rules. Jewish and Islamic days begin at sunset, so a holiday really starts the evening before. And moon sightings can differ by a day.",
        "board": {
          "title": "Practical date rules",
          "lines": [
            "Day begins at sunset: Jewish and Islamic holidays",
            "Moon sighting: dates can differ by a day by place",
            "Christian dates: Western and Orthodox may differ",
            "Always give the date as “begins at sunset on…”"
          ]
        }
      },
      {
        "say": "Christians differ too. Many Orthodox churches date Easter by older Julian calendar rules, so Orthodox and Western Easter often differ."
      },
      {
        "check": {
          "ask": "Your team lunch is Thursday. A coworker says Eid al-Fitr “might be Thursday.” What is the best planning move?",
          "replies": [
            "Assume it is Wednesday",
            "Pick a different day or ask her",
            "Ignore it, holidays do not matter",
            "Ask her to prove her religion"
          ],
          "right": 1,
          "why": "Dates can be a day off by sighting, and the day may start at sunset. The kind and efficient move is to ask her, or to choose a date clear of the holiday. Never ask for proof."
        }
      },
      {
        "say": "Put it together. Know the calendar, give “begins at sunset” dates, and check two sources. Then ask people, not their holy days, when unsure."
      },
      {
        "note": {
          "prompt": "In your own words: why can’t anyone tell you the exact day Ramadan will begin next year, to the day, years ahead?"
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "You now have what you need to build an interfaith calendar in real life. We will get there at the end of this unit. First, sources and stereotypes."
      }
    ],
    "recap": [
      "Solar calendars follow the sun, lunar ones the moon, and lunisolar ones the moon plus leap months to hold the seasons.",
      "The Islamic year is about 354 days, so Ramadan comes about 11 days earlier yearly. The Hebrew calendar adds a leap month, so Passover stays in spring.",
      "Jewish and Islamic days begin at sunset, and sightings can shift a date. Say “begins at sunset on or about” and check two sources."
    ],
    "words": [
      {
        "term": "solar calendar",
        "means": "a calendar that follows the sun, with a year of about 365 days"
      },
      {
        "term": "lunar calendar",
        "means": "a calendar of moon months; the Islamic year is about 354 days"
      },
      {
        "term": "lunisolar calendar",
        "means": "a moon calendar with leap months added to keep the seasons, as in the Hebrew calendar"
      },
      {
        "term": "leap month",
        "means": "an extra month added to a lunisolar year"
      },
      {
        "term": "Julian calendar",
        "means": "the older solar calendar some Orthodox churches still use to date Easter"
      }
    ],
    "homework": {
      "deed": "Find the next five holy days in your area and when each begins",
      "how": "1. Open a holiday calendar such as timeanddate.com or Hebcal. 2. List the next five religious holidays from at least three traditions. 3. For each write the date and whether it begins at sunset the evening before. 4. Check each date against a second source. 5. Mark any date that differs between sources.",
      "link": "https://www.timeanddate.com/holidays/"
    }
  },
  {
    "id": "rel101-8",
    "title": "Sources, stereotypes and questions",
    "minutes": 11,
    "goals": [
      "Tell a primary, a scholarly and a community source apart, and what each is good for",
      "Check whether a source can be trusted on a faith",
      "Answer a stereotype with a curious question and a fact, not a lecture"
    ],
    "steps": [
      {
        "say": "Last practice lesson. Fair wording needs fair facts, and facts come from sources. Then a harder skill: answering a stereotype near you.",
        "board": {
          "title": "REL 101 · Lesson 8: Sources and Stereotypes",
          "lines": [
            "Three kinds of source",
            "Four trust checks",
            "Answering a stereotype",
            "A kind reply"
          ]
        }
      },
      {
        "say": "A primary source is the thing itself: a sacred text, a prayer, or a believer speaking for themselves. It shows what is said, not how it is read."
      },
      {
        "say": "A scholarly source is an outside historian or sociologist. A community source is a congregation, temple or denomination speaking for itself.",
        "board": {
          "title": "Three kinds of source",
          "lines": [
            "Primary: texts, prayers, believers’ own words",
            "Scholarly: universities, academic presses, encyclopedias",
            "Community: a mosque, temple or church’s own site",
            "Surveys: Pew Research, for how many and where"
          ]
        }
      },
      {
        "say": "Each has a bias. A community site shows its best face. A scholar can miss lived practice. A survey shows numbers, not meaning. Use them together."
      },
      {
        "say": "Four trust checks. Who wrote it? Who do they speak for? When was it written? And does it say “all” where the evidence only supports “many”?",
        "board": {
          "title": "Four trust checks",
          "lines": [
            "Who wrote it, and what are their credentials?",
            "Whom do they speak for: themselves or a group?",
            "When? Religion changes, so old is not always safe",
            "Do they say “all” where “many” is true?"
          ]
        }
      },
      {
        "check": {
          "ask": "A blog post is titled “What Every Muslim Believes.” Which trust check does the title already fail?",
          "replies": [
            "Who wrote it",
            "When it was written",
            "The “all” check: no faith has one voice",
            "It passes every check"
          ],
          "right": 2,
          "why": "“Every” is the red flag. No tradition has one voice, so a source that claims one is suspect from the title."
        }
      },
      {
        "say": "Three kinds of source, then, and the rule that none of them speaks for a whole faith. Hold that rule in mind through the next section."
      },
      {
        "say": "Now stereotypes. You will meet them at work: a joke, a claim about a group. You are not a referee, but you can be the one who asks a good question."
      },
      {
        "say": "The best reply is curious, short and kind. Ask what they mean, offer one fact, and leave the door open. No sermon, no scoring points.",
        "board": {
          "title": "A kind reply",
          "lines": [
            "1. Ask: “What makes you say that?”",
            "2. Offer one fact, attributed",
            "3. Stay curious, not triumphant",
            "4. If it is hateful, step out and tell a manager"
          ]
        }
      },
      {
        "say": "A coworker says, “Muslims all hate Americans.” You might say, “That’s a big group, and many are Americans. What made you think that?”"
      },
      {
        "check": {
          "ask": "A coworker says “Jews are all rich.” What is the best first move?",
          "replies": [
            "Laugh along",
            "Say gently that it is a stereotype, ask what led them to say it, and offer a fact",
            "Report them to the police",
            "Call them a bigot loudly"
          ],
          "right": 1,
          "why": "A calm, curious reply keeps the person listening. If the talk becomes hateful or targets a person at work, that is a matter for a manager or HR, not an argument."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Answer a stereotype kindly",
          "prompt": "A coworker says, “Hindus worship cows.” In two or three sentences, write what you would say: ask a question, give a fair fact, stay kind.",
          "starter": "That’s wrong and you should know better.",
          "tests": [
            {
              "name": "Asks a question",
              "uses": "\\?"
            },
            {
              "name": "Attributes a fact",
              "uses": "(many|most|some) hindus",
              "flags": "i"
            },
            {
              "name": "Names cows as revered",
              "uses": "(revere|respect|sacred|honor|holy|protect|gentle|care)",
              "flags": "i"
            },
            {
              "name": "Not scolding",
              "lacks": "\\b(wrong|stupid|ignorant|bigot|shame on|know better)",
              "flags": "i"
            },
            {
              "name": "Two or three sentences",
              "sentences": [
                2,
                3
              ]
            },
            {
              "name": "20 to 70 words",
              "words": [
                20,
                70
              ]
            }
          ],
          "hints": [
            "Open with a question: “What makes you say that?”",
            "Then give the fact: many Hindus revere cows as sacred and a symbol of gentleness, and many avoid beef. Honoring an animal is not quite the same as treating it as God."
          ],
          "solution": "What makes you say that? Many Hindus revere the cow as sacred, a symbol of gentleness and care, and many avoid eating beef. Honoring an animal is not quite the same as treating it as God, and practice varies a lot from family to family.",
          "review": "A good answer asks a real question, offers one attributed fact (many Hindus revere the cow), notes the difference between revering and worshiping, and does not scold. It keeps the door open.",
          "after": "A person who feels respected stays curious. A person who feels scolded stops listening."
        }
      },
      {
        "say": "One more tool. If a comment turns hateful or targets a person at work, you do not have to argue. Step away, and tell a manager or HR."
      },
      {
        "say": "Practice helps. Imagine the awkward moment first and choose your sentence in advance, so it comes out calm when the moment is real."
      },
      {
        "explain": {
          "ask": "In your own words: why check “who do they speak for?” before trusting a source on a religion?",
          "look": [
            "speak",
            "group",
            "one",
            "voice"
          ],
          "model": "Because no tradition has one voice. A person or site speaks for itself or one branch, and presenting that as all of a faith is how stereotypes start."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Unit 2 ends here. Unit 3 takes all of this to work: scheduling, hospitals, events and writing. We start with a real request from an employee."
      }
    ],
    "recap": [
      "Use primary, scholarly, community and survey sources together. Each has a bias worth knowing.",
      "Check who wrote it, whom they speak for, when, and whether “all” is hiding a “many”.",
      "Answer a stereotype with a question, one attributed fact and kindness. Hate at work goes to a manager."
    ],
    "words": [
      {
        "term": "primary source",
        "means": "the thing itself: a sacred text, a prayer, or a believer’s own words"
      },
      {
        "term": "scholarly source",
        "means": "a university scholar’s or encyclopedia’s outside account of a tradition"
      },
      {
        "term": "community source",
        "means": "a congregation or denomination speaking about itself"
      },
      {
        "term": "stereotype",
        "means": "a fixed picture of a whole group, usually unfair or false"
      },
      {
        "term": "survey",
        "means": "a count of what many people say or do, like a Pew Research study"
      }
    ],
    "homework": {
      "deed": "Check one claim about a religion against three kinds of source",
      "how": "1. Pick a claim you have heard about a religion. 2. Find one primary source (a text or a believer speaking), one scholarly source and one community or survey source. 3. Write two sentences on whether each supports it. 4. Rate the claim: supported, partly, or false. 5. Save your notes.",
      "link": "https://www.pewresearch.org/religion/"
    }
  },
  {
    "id": "rel101-9",
    "title": "At work: a request for religious accommodation",
    "minutes": 13,
    "goals": [
      "Explain what a religious accommodation is and the standard U.S. employers follow",
      "Handle a first request calmly: listen, ask what is needed, look at options",
      "Write a short, respectful reply that a manager or HR would recognize"
    ],
    "steps": [
      {
        "say": "Unit 3 is about the job. Each lesson is one realistic case. Today you are a shift supervisor at a store, and an employee brings you a request.",
        "board": {
          "title": "REL 101 · Lesson 9: Accommodation",
          "lines": [
            "The case: a supervisor’s first request",
            "What the law asks, in the U.S.",
            "Listen, ask, offer options",
            "The reply, written"
          ]
        }
      },
      {
        "say": "Yusuf, a cashier, says: “I’m Muslim. On Fridays I need about an hour at midday for congregational prayer at the mosque. Can we work something out?”"
      },
      {
        "say": "That is a request for a religious accommodation: a change to a schedule, a dress rule or a task so an employee can follow their faith."
      },
      {
        "say": "In the U.S., Title VII of the Civil Rights Act covers employers with fifteen or more staff. They must accommodate sincere religious practice.",
        "board": {
          "title": "The U.S. standard",
          "lines": [
            "Title VII: reasonable accommodation of sincere belief",
            "Exception: undue hardship to the business",
            "2023: the Supreme Court raised the bar for hardship",
            "Some states protect more. Check your state."
          ]
        }
      },
      {
        "say": "One exception: undue hardship. In 2023, in Groff v. DeJoy, the Supreme Court said that means substantial increased costs, a higher bar."
      },
      {
        "say": "You are not the lawyer. Your job is the first step: take it seriously, pass it to HR if there is a process, and never refuse on the spot."
      },
      {
        "check": {
          "ask": "Yusuf asks for Friday prayer time. What is the best first response?",
          "replies": [
            "“Everyone works the same hours.”",
            "“Thanks for telling me. Let me understand what you need, then look at options with HR.”",
            "“Can you prove you’re Muslim?”",
            "“Pray on your own time.”"
          ],
          "right": 1,
          "why": "Listen, ask what is needed, and bring in HR. A flat no can break the law, and asking for proof of faith is almost never appropriate."
        }
      },
      {
        "say": "Next, ask what is needed, not why. How long, which days, how far is the mosque? You are planning a schedule, not testing his beliefs.",
        "board": {
          "title": "Three steps",
          "lines": [
            "1. Listen and thank them for asking",
            "2. Ask what, when and how long, not why",
            "3. Look at options, with HR, and write it down"
          ]
        }
      },
      {
        "say": "Before options, remember what a supervisor is protecting. Fair treatment of every employee, and a store that still runs on Friday afternoon.",
        "board": {
          "title": "Both sides of the case",
          "lines": [
            "The employee: a sincere practice, a real need",
            "The store: coverage, fairness to other staff",
            "Good plans serve both, usually at low cost",
            "HR and the law set the limits, not your guess"
          ]
        }
      },
      {
        "say": "Options are practical: a shift swap, a longer lunch made up later, a different Friday start time, or a flexible break. Many cost the store nothing."
      },
      {
        "say": "Tools you will use: your scheduling software or a shift spreadsheet, a request form if HR has one, and a note recording what was agreed and when."
      },
      {
        "check": {
          "ask": "Which option is the most likely to cost the store almost nothing?",
          "replies": [
            "Closing the store on Fridays",
            "A shift swap with a coworker who agrees",
            "Hiring an extra worker",
            "Paying a replacement overtime every week"
          ],
          "right": 1,
          "why": "A voluntary swap changes who works, not how much work is covered. Always look for the low-cost fix first, because undue hardship is a high bar."
        }
      },
      {
        "solve": {
          "title": "Fit the shift around Shabbat",
          "prompt": "Miriam, a Jewish coworker, must be home 45 minutes before sunset on Friday to begin Shabbat. Sunset is at 4:30 PM and her shift ends at 5:00 PM. How many minutes before the end of her shift must she leave?",
          "answer": 75,
          "unit": "minutes",
          "accept": [
            "75 minutes"
          ],
          "hints": [
            "She must be home at 3:45 PM. How far is 3:45 from 5:00?",
            "From 3:45 to 5:00 is one hour and fifteen minutes."
          ],
          "solution": "Sunset 4:30 minus 45 minutes is 3:45 PM. From 3:45 to 5:00 is 75 minutes.",
          "after": "That is the arithmetic of scheduling around Shabbat. The number changes with the sun, which is why the time she must leave moves through the year."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Reply to Yusuf",
          "prompt": "Write a short reply email to Yusuf in three or four sentences: thank him, ask what he needs, offer to look at options, and say what happens next.",
          "starter": "No. Everyone works the same hours.",
          "tests": [
            {
              "name": "Thanks him",
              "uses": "thank",
              "flags": "i"
            },
            {
              "name": "Asks what he needs",
              "uses": "\\?"
            },
            {
              "name": "Mentions options",
              "uses": "(option|swap|flex|adjust|schedule|work out)",
              "flags": "i"
            },
            {
              "name": "Names a next step",
              "uses": "(hr|human resources|manager|by (monday|tomorrow|friday|the end)|this week)",
              "flags": "i"
            },
            {
              "name": "Does not question his faith",
              "lacks": "(prove|proof|are you really|really muslim|your religion is)",
              "flags": "i"
            },
            {
              "name": "Three or four sentences",
              "sentences": [
                3,
                4
              ]
            },
            {
              "name": "30 to 90 words",
              "words": [
                30,
                90
              ]
            }
          ],
          "hints": [
            "Open with thanks: “Thanks for telling me about Friday prayer.” Then ask: “How long do you need, and which days?”",
            "Close with the plan: you will look at options, such as a shift swap, and check with HR by a date."
          ],
          "solution": "Hi Yusuf, thank you for telling me about Friday prayer. How long do you need on Fridays, and about how far is the mosque? I’ll look at options like a shift swap or a flexible break and check with HR by Wednesday. I’ll get back to you with a plan before the next schedule goes up.",
          "review": "A good reply thanks him, asks practical questions about time (never his beliefs), names options, and says who will do what by when. It should sound like a supervisor an employee would trust.",
          "after": "That email is the whole skill in miniature: respect, practical questions, options, a date."
        }
      },
      {
        "say": "Notice also what you do not do. You do not gossip about the request, and you do not tell coworkers why the schedule changed unless Yusuf says you may."
      },
      {
        "note": {
          "prompt": "Write down what you would say aloud if Yusuf asked you in person, in two sentences.",
          "example": "Thanks for telling me. What time do you need on Fridays? I’ll check options with HR."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Not every request is simple, and you are never alone: HR and the law are there. Next case: a hospital, where the stakes are personal."
      }
    ],
    "recap": [
      "An accommodation changes a schedule, dress rule or task so someone can follow their faith. U.S. law requires it unless it is an undue hardship.",
      "Listen, thank them, ask what is needed (not why), look at low-cost options with HR, and write the plan down.",
      "Never demand proof of faith, never refuse on the spot, and check your own state, since some protect more."
    ],
    "words": [
      {
        "term": "accommodation",
        "means": "a workplace change that lets someone follow their religion, such as a shift swap"
      },
      {
        "term": "Title VII",
        "means": "the U.S. law that bars job discrimination, including on religion, for employers of 15 or more"
      },
      {
        "term": "undue hardship",
        "means": "a cost or burden to the employer so large the accommodation need not be given"
      },
      {
        "term": "sincerely held",
        "means": "a belief the person truly holds, whether or not it is part of a large faith"
      },
      {
        "term": "Jumu’ah",
        "means": "the Muslim congregational prayer at midday on Fridays"
      },
      {
        "term": "Shabbat",
        "means": "the Jewish day of rest, from sunset Friday to nightfall Saturday"
      }
    ],
    "homework": {
      "deed": "Write a one-page respectful accommodation process for a small workplace",
      "how": "1. Read the EEOC’s page on religious discrimination and accommodation. 2. Imagine a workplace you know (a shop, a team, a club). 3. Write five numbered steps for handling a request: listen, ask what is needed, look at options, involve the right person, record it. 4. Add two sample options for a schedule request. 5. Save it as a document. This is practice, not legal advice.",
      "link": "https://www.eeoc.gov/religious-discrimination"
    }
  },
  {
    "id": "rel101-10",
    "title": "In care: meals, privacy and the chaplain",
    "minutes": 13,
    "goals": [
      "Ask a patient about food and faith needs instead of assuming",
      "Use the real tools of a care team: meal orders, chaplaincy referrals, privacy rules",
      "Write a clear handoff note to a charge nurse"
    ],
    "steps": [
      {
        "say": "Today is a hospital. You are a dietary aide delivering meal trays. It is not clinical work, but it is where faith often shows up in care.",
        "board": {
          "title": "REL 101 · Lesson 10: Care and Faith",
          "lines": [
            "The case: a dietary aide on a hospital floor",
            "Ask, don’t assume",
            "Privacy and the chaplain",
            "The handoff note"
          ]
        }
      },
      {
        "say": "Mr. Rahman in room 12 tells you, “I only eat halal.” Halal means permitted under Islamic law. For meat, it covers how the animal is slaughtered."
      },
      {
        "say": "The rule of the day is: ask, don’t assume. A name or a head covering does not tell you what a person eats. Only the patient can.",
        "board": {
          "title": "Ask, don’t assume",
          "lines": [
            "Halal: permitted under Islamic law, esp. meat",
            "Kosher: food by Jewish law, with its own rules",
            "Many Hindus are vegetarian, but not all",
            "Adventists often vegetarian; Latter-day Saints avoid tea, coffee"
          ]
        }
      },
      {
        "say": "Some patterns, as examples only. Many Hindus, Buddhists and Seventh-day Adventists are vegetarian. Latter-day Saints avoid coffee and tea."
      },
      {
        "say": "But “many” is not “all.” The right question is gentle and for everyone: “Do you have any food needs or preferences I should tell the kitchen about?”"
      },
      {
        "check": {
          "ask": "A patient named Ahmed Khan looks at the menu. What should you do?",
          "replies": [
            "Order him the halal tray without asking",
            "Ask the same food-needs question you ask every patient",
            "Assume he is vegetarian",
            "Skip asking, since religion is private"
          ],
          "right": 1,
          "why": "A name is not a menu. Asking every patient the same question treats everyone alike and lets the patient decide."
        }
      },
      {
        "say": "Your tools: the meal ticket, the diet order in the record, the kitchen’s list of what it can offer, and the chaplaincy or spiritual care office."
      },
      {
        "say": "Hospital chaplains are trained to support people of any faith or none. A visit is offered, never pushed, and the patient decides.",
        "board": {
          "title": "Care team tools",
          "lines": [
            "Meal ticket and diet order in the record",
            "Kitchen list: halal, kosher, vegetarian options",
            "Chaplaincy / spiritual care: offered, never pushed",
            "Charge nurse: the person to hand off to"
          ]
        }
      },
      {
        "say": "Dignity matters as much as accuracy. Say “Mr. Rahman asked for halal,” never “the Muslim in 12.” People are patients first, and have a faith second."
      },
      {
        "say": "Privacy matters. A patient’s religion in a health record is private. Share it only with people who need it to give care, never in the hallway."
      },
      {
        "say": "In the U.S., a law called HIPAA protects health privacy. You need only the habit: discuss patients only where needed, and in private."
      },
      {
        "check": {
          "ask": "A patient says he is fasting for Ramadan, but his nurse says he must eat. What do you do?",
          "replies": [
            "Tell him the fast is optional",
            "Quietly tell the charge nurse, who can involve his care team and, if he wishes, a chaplain",
            "Leave the tray and say nothing",
            "Tell his family"
          ],
          "right": 1,
          "why": "Medical and religious judgments belong to the patient, his care team and his own religious guidance, not to a tray aide. Your job is to pass the concern to the right person."
        }
      },
      {
        "solve": {
          "title": "Count the special trays",
          "prompt": "A floor has 24 patients. 5 ordered vegetarian, 3 halal and 2 kosher meals, with no overlap. How many patients are on the regular menu?",
          "answer": 14,
          "unit": "patients",
          "accept": [
            "14 patients"
          ],
          "hints": [
            "Add the special meals first: 5 + 3 + 2.",
            "Subtract that total from 24."
          ],
          "solution": "5 + 3 + 2 = 10 special trays. 24 − 10 = 14 regular."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Write a handoff note",
          "prompt": "Write a three- or four-sentence note to the charge nurse about Mr. Rahman in room 12, who asked for halal meals and said he would like a visit from the chaplain. Be factual and respectful.",
          "starter": "That guy in 12 is a fussy Muslim.",
          "tests": [
            {
              "name": "Names the patient or room",
              "uses": "(rahman|room 12|\\b12\\b)",
              "flags": "i"
            },
            {
              "name": "Says what he asked for",
              "uses": "halal",
              "flags": "i"
            },
            {
              "name": "Attributes it to him",
              "uses": "(asked|requested|said|told me)",
              "flags": "i"
            },
            {
              "name": "Mentions the chaplain",
              "uses": "(chaplain|spiritual care)",
              "flags": "i"
            },
            {
              "name": "No judgment words",
              "lacks": "\\b(fussy|difficult|those people|typical|demanding|probably|seems like)",
              "flags": "i"
            },
            {
              "name": "Three or four sentences",
              "sentences": [
                3,
                4
              ]
            },
            {
              "name": "25 to 80 words",
              "words": [
                25,
                80
              ]
            }
          ],
          "hints": [
            "Say who and what: “Mr. Rahman in room 12 asked for halal meals.” Use “asked,” not guesses.",
            "State what you did and what is needed: you told the kitchen, and he would like a chaplain visit, so could the nurse arrange it?"
          ],
          "solution": "Mr. Rahman in room 12 told me he eats only halal food. I let the kitchen know, and they can send halal trays starting with dinner. He also asked whether the chaplain could visit, so could you arrange that? Please let me know if his diet order needs updating.",
          "review": "A good handoff names the patient, reports what he said in his own terms, says what the aide did, and asks for the next step from the nurse. It has no guesses or labels about him.",
          "after": "Short, factual, kind. Nurses love this kind of note, because it saves them a question."
        }
      },
      {
        "say": "Last, limits. You never advise on medicine or on religious rules. If a patient asks about either, you call the nurse or the chaplain.",
        "board": {
          "title": "Know your lane",
          "lines": [
            "Aide: trays, requests, a kind word",
            "Nurse and doctor: medical decisions",
            "Chaplain: spiritual support, if the patient wants it",
            "Pass concerns on. Never advise."
          ]
        }
      },
      {
        "explain": {
          "ask": "In your own words: why ask every patient the same food-needs question instead of guessing from a name?",
          "look": [
            "assume",
            "ask",
            "patient",
            "same"
          ],
          "model": "Because names and clothes do not reveal what a person eats. Asking everyone the same question is fair, avoids stereotypes, and puts the patient in charge."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Next case: a party. Planning an event for a mixed team is where good intentions and a calendar meet."
      }
    ],
    "recap": [
      "Ask every patient the same gentle question about food and faith needs. Never guess from a name or clothing.",
      "Use the real tools: the diet order, the kitchen list, a chaplaincy referral and the charge nurse. A visit is offered, never pushed.",
      "A patient’s faith in a record is private. Tell only those who need it, and write handoffs factually: who said what, what you did, what is needed."
    ],
    "words": [
      {
        "term": "halal",
        "means": "permitted under Islamic law, especially of meat and how it is prepared"
      },
      {
        "term": "kosher",
        "means": "food that meets Jewish dietary law"
      },
      {
        "term": "chaplain",
        "means": "a trained spiritual care worker who supports people of any faith or none"
      },
      {
        "term": "HIPAA",
        "means": "the U.S. law that protects the privacy of health information"
      },
      {
        "term": "handoff",
        "means": "a short report passing a patient’s needs to the next person responsible"
      }
    ],
    "homework": {
      "deed": "Write a one-page food-needs card for a hospital or care home",
      "how": "1. Pick five traditions from this class. 2. Look up each one’s common food practices on a neutral site such as the Pluralism Project. 3. Write one card with a gentle opening question and a table of five rows: practice, example, “ask first” reminder. 4. Add a line: “Many, not all.” 5. Save it. This is a practice document, not medical advice.",
      "link": "https://pluralism.org/"
    }
  },
  {
    "id": "rel101-11",
    "title": "Planning an event for a mixed team",
    "minutes": 12,
    "goals": [
      "Choose a date that avoids major holy days",
      "Plan food and space with a short spreadsheet",
      "Write an invitation that is welcoming and not pressuring"
    ],
    "steps": [
      {
        "say": "Case three: you are the office coordinator, planning a team lunch for fourteen. You want everyone welcome, and nobody quietly left out.",
        "board": {
          "title": "REL 101 · Lesson 11: Planning an Event",
          "lines": [
            "The case: a team lunch for fourteen",
            "Pick the date",
            "Food and space",
            "The invitation"
          ]
        }
      },
      {
        "say": "Start with the date. Check a multifaith calendar. Some holy days are festivals, but others, like Yom Kippur, are fasts. A lunch lands badly on one."
      },
      {
        "say": "Your tools: a shared calendar, an interfaith calendar site, and a one-page spreadsheet for the guest list with a column for food needs."
      },
      {
        "say": "A date check takes two minutes. Open the calendar, look at your week and the weeks around it, and note any holy day that touches your plan.",
        "board": {
          "title": "Check the date",
          "lines": [
            "Open a multifaith calendar for the week",
            "Look at the days before and after too",
            "Note fasts, festivals and days of rest",
            "Move the date, or ask, if there is a clash"
          ]
        }
      },
      {
        "say": "Which days matter most varies by team. A few are widely observed: Yom Kippur, Rosh Hashanah, the two Eids, Diwali, Easter and Christmas.",
        "board": {
          "title": "Dates worth checking",
          "lines": [
            "Rosh Hashanah, Yom Kippur, Passover (Jewish)",
            "Eid al-Fitr, Eid al-Adha, Ramadan days (Muslim)",
            "Diwali (Hindu and others), Vesak (Buddhist)",
            "Easter, Christmas (Christian; dates differ by church)"
          ]
        }
      },
      {
        "check": {
          "ask": "You want to book a lunch during Ramadan, in daylight, for a team with Muslim members. What is the best move?",
          "replies": [
            "Book it and ignore the month",
            "Choose another week, or make the event an evening after sunset, and ask",
            "Cancel the team lunch forever",
            "Ask Muslim staff to explain their faith publicly"
          ],
          "right": 1,
          "why": "Many Muslims fast from dawn to sunset in Ramadan, so a daytime meal excludes them. Moving the date or time, and asking, is easy and kind."
        }
      },
      {
        "say": "Now the food. Ask an open question in the invitation and collect answers in your sheet. Never guess who needs what."
      },
      {
        "say": "Typical needs: halal or kosher, vegetarian or vegan, no pork, no alcohol, and non-religious ones like allergies. One simple process serves all."
      },
      {
        "say": "Practical details. Label ingredients, since hidden pork gelatin or cooking alcohol surprises people. Offer a good vegetarian dish, not a leftover."
      },
      {
        "solve": {
          "title": "Count the regular meals",
          "prompt": "14 people are coming. 3 need vegetarian meals, 2 need halal meat and 1 needs a sealed kosher meal from a caterer. None overlap. How many ordinary meals do you order?",
          "answer": 8,
          "unit": "meals",
          "accept": [
            "8 meals"
          ],
          "hints": [
            "Add the special meals: 3 + 2 + 1.",
            "Subtract that from 14."
          ],
          "solution": "3 + 2 + 1 = 6 special meals. 14 − 6 = 8 ordinary meals."
        }
      },
      {
        "say": "Tools again. A shared sheet with name, food needs and notes, a calendar hold sent early, and the caterer’s confirmation saved in the same folder."
      },
      {
        "say": "Space matters too. If someone may need to pray, offer a quiet room, and say so in the invitation. Make a spot, not a fuss.",
        "board": {
          "title": "Space and extras",
          "lines": [
            "A quiet room: offered, not announced",
            "Alcohol-free by default; add it only if asked",
            "Label ingredients on every dish",
            "A good vegetarian dish, not an afterthought"
          ]
        }
      },
      {
        "check": {
          "ask": "Which sentence is the best way to ask about food in an invitation?",
          "replies": [
            "Tell me your religion so I can plan.",
            "Any food needs we should plan for, like allergies or dietary practices?",
            "Muslims and Jews, reply by Friday.",
            "Eat whatever we order."
          ],
          "right": 1,
          "why": "The open question is the same for everyone, never asks about religion, and covers allergies too. Religion is the person’s to share, not yours to ask."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Write the invitation",
          "prompt": "Write a three- to four-sentence invitation to a Thursday team lunch. Ask about food needs, say a quiet room is available, and make clear joining is optional.",
          "starter": "Team lunch Thursday. Be there.",
          "tests": [
            {
              "name": "Names the lunch and a day",
              "uses": "thursday",
              "flags": "i"
            },
            {
              "name": "Asks about food needs",
              "uses": "(food|dietary|allerg)",
              "flags": "i"
            },
            {
              "name": "Asks in a question",
              "uses": "\\?"
            },
            {
              "name": "Mentions a quiet room",
              "uses": "(quiet|room|space)",
              "flags": "i"
            },
            {
              "name": "Joining is optional",
              "uses": "(optional|if you can|no pressure|no obligation|any part|only if)",
              "flags": "i"
            },
            {
              "name": "No pressure words",
              "lacks": "\\b(must|required|mandatory|have to|be there)\\b",
              "flags": "i"
            },
            {
              "name": "Three or four sentences",
              "sentences": [
                3,
                4
              ]
            },
            {
              "name": "30 to 90 words",
              "words": [
                30,
                90
              ]
            }
          ],
          "hints": [
            "Start with the invite: “Please join us for a team lunch on Thursday at noon.” Then ask about food needs in a question.",
            "Add a quiet room and an easy out: “It’s optional, and you’re welcome for any part of it.”"
          ],
          "solution": "Please join us for a team lunch this Thursday at noon. Are there any food needs we should plan for, such as allergies or dietary practices? A quiet room will be open for anyone who needs a few minutes. Joining is completely optional, and you’re welcome for any part of it.",
          "review": "A good invitation gives the day, asks the food question to everyone in the same way, offers a quiet space, and makes joining clearly optional. It never asks about religion and uses no pressure words.",
          "after": "Every sentence there lowers the cost of saying yes, and none of them asks anyone to explain themselves."
        }
      },
      {
        "say": "One last point. Do not make anyone represent their faith at the event. A guest is a colleague first, not a spokesperson for a billion people."
      },
      {
        "note": {
          "prompt": "In your own words: name two things in your own workplace or school that you could change so more people feel included."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Last case in this unit: writing about religion for the public, where one careless word can hurt."
      }
    ],
    "recap": [
      "Check a multifaith calendar before setting a date, and avoid fasts and major holy days, or choose another time.",
      "Collect food needs with the same open question for everyone, and label ingredients. Never ask about anyone’s religion.",
      "Offer a quiet room and make joining optional. Welcoming means lowering the cost of saying yes."
    ],
    "words": [
      {
        "term": "multifaith calendar",
        "means": "a calendar listing the holy days of many traditions"
      },
      {
        "term": "dietary practice",
        "means": "a food rule or habit that follows from faith, health or choice"
      },
      {
        "term": "halal",
        "means": "permitted under Islamic law, especially meat"
      },
      {
        "term": "vegan",
        "means": "eating no animal products, for ethics, health or faith"
      },
      {
        "term": "inclusive",
        "means": "planned so that people of different backgrounds can take part"
      }
    ],
    "homework": {
      "deed": "Plan a mixed-group meal: a date check, a guest sheet and an invitation",
      "how": "1. Pick a real or pretend group of ten or more. 2. Check a multifaith calendar for the next two months and choose a date clear of major holy days. 3. Make a sheet with columns for name, food needs and notes. 4. Write the invitation using the open food question. 5. Save the sheet and the invitation. You may send it to a real group if you like.",
      "link": "https://www.timeanddate.com/holidays/"
    }
  },
  {
    "id": "rel101-12",
    "title": "Writing about religion for the public",
    "minutes": 12,
    "goals": [
      "Use the standard names and spellings that communities themselves use",
      "Mention a person’s religion only when it matters to the story",
      "Write a short, accurate public blurb and correct mistakes openly"
    ],
    "steps": [
      {
        "say": "Case four: you write the company newsletter, and Diwali is next week. Hundreds will read your blurb, including people who celebrate it. Get it right.",
        "board": {
          "title": "REL 101 · Lesson 12: Writing for the Public",
          "lines": [
            "The case: a newsletter blurb on Diwali",
            "Names, spellings and style",
            "When to mention religion",
            "Corrections"
          ]
        }
      },
      {
        "say": "Begin with names. Use what a community calls itself: “Muslim,” not the outdated “Moslem”; “Qur’an” in English; “Hindu,” not “Hinduist.”"
      },
      {
        "say": "“Allah” is simply the Arabic word for God, and Arabic-speaking Christians use it too. Avoid “the Muslim God,” as if it were a rival deity.",
        "board": {
          "title": "Names that work",
          "lines": [
            "Muslim (not Moslem); Qur’an; Hindu",
            "Jewish people, or a Jewish person (not “a Jew lawyer”)",
            "Indigenous, Native American: capitalized",
            "Allah: Arabic for God, also used by Arab Christians"
          ]
        }
      },
      {
        "say": "Capitalize the names of religions and their followers: Christian, Buddhist, Sikh. Lowercase general words, like “a religion” or “the faithful.”"
      },
      {
        "say": "Mention a person’s religion only when it matters. “A Muslim man ran the meeting” has no reason to name faith. “He fasted in Ramadan” might."
      },
      {
        "check": {
          "ask": "Which sentence mentions religion only because it matters?",
          "replies": [
            "A Jewish accountant filed the report.",
            "The staff cafeteria added halal options for Muslim employees.",
            "A Hindu intern spilled the coffee.",
            "The Buddhist manager was late."
          ],
          "right": 1,
          "why": "The cafeteria change is about religion. In the others, faith adds nothing and invites a stereotype."
        }
      },
      {
        "say": "Now the content. Diwali, the festival of lights, is celebrated by Hindus, Jains, Sikhs and some Buddhists, usually in October or November."
      },
      {
        "say": "People light small clay lamps called diyas, draw rangoli patterns, share sweets and visit family. Stories behind it vary by region and community."
      },
      {
        "say": "Notice “vary.” Some celebrate Rama’s return to Ayodhya, others honor Lakshmi, goddess of fortune. A good blurb says “many” and picks none.",
        "board": {
          "title": "Diwali, accurately",
          "lines": [
            "Festival of lights, usually October or November",
            "Celebrated by Hindus, Jains, Sikhs, some Buddhists",
            "Diyas (lamps), rangoli, sweets, family visits",
            "Stories vary: say “many,” not “everyone”"
          ]
        }
      },
      {
        "check": {
          "ask": "Which opening is the best for a Diwali blurb?",
          "replies": [
            "Diwali is that exotic Indian festival.",
            "Many Hindus celebrate Diwali, the festival of lights, with lamps, sweets and family.",
            "Hindus all worship Lakshmi on Diwali.",
            "Diwali is just like Christmas."
          ],
          "right": 1,
          "why": "It names the group with “many,” gives the plain facts and avoids the “exotic” label. The third one is false for some families, and the fourth flattens a different tradition into a familiar one."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Write the Diwali blurb",
          "prompt": "Write a three- or four-sentence newsletter blurb about Diwali. Name who celebrates it, say roughly when, and describe one or two things people do. Avoid loaded words.",
          "starter": "This weird Indian holiday is coming up.",
          "tests": [
            {
              "name": "Names Diwali",
              "uses": "diwali",
              "flags": "i"
            },
            {
              "name": "Names who celebrates",
              "uses": "hindus",
              "flags": "i"
            },
            {
              "name": "Says when",
              "uses": "(october|november|autumn|fall)",
              "flags": "i"
            },
            {
              "name": "Describes a practice",
              "uses": "(lamp|diya|light|rangoli|sweets|family)",
              "flags": "i"
            },
            {
              "name": "Uses many or some",
              "uses": "\\b(many|some|most)\\b",
              "flags": "i"
            },
            {
              "name": "No loaded words",
              "lacks": "\\b(weird|exotic|strange|primitive|foreign|their culture)",
              "flags": "i"
            },
            {
              "name": "Three or four sentences",
              "sentences": [
                3,
                4
              ]
            },
            {
              "name": "35 to 90 words",
              "words": [
                35,
                90
              ]
            }
          ],
          "hints": [
            "Begin with the group and the festival: “Many Hindus, along with Jains, Sikhs and some Buddhists, celebrate Diwali…”.",
            "Add when (usually October or November) and a practice such as lighting small lamps called diyas or sharing sweets."
          ],
          "solution": "Many Hindus, along with Jains, Sikhs and some Buddhists, celebrate Diwali, the festival of lights. It usually falls in October or November. Families light small clay lamps called diyas, share sweets and visit one another. If you celebrate, we hope you have a joyful one.",
          "review": "A good blurb names who celebrates it, gives the season, describes a practice or two, and uses “many” where traditions differ. It avoids “exotic” and does not compare it to another holiday.",
          "after": "Short and accurate beats long and clever. And if you got a detail wrong, the next section tells you what to do."
        }
      },
      {
        "say": "A style check before you publish: names right, faith named only if it matters, “many” where practice differs, no comparisons to other holidays.",
        "board": {
          "title": "Before you publish",
          "lines": [
            "Names and spellings the community uses",
            "Faith mentioned only if it matters",
            "“Many” where practice differs",
            "No “exotic”, no “like Christmas”"
          ]
        }
      },
      {
        "say": "Corrections. If you get something wrong, fix it quickly and openly: update the text, and add a short note saying what changed. Do not quietly hide it."
      },
      {
        "say": "Best of all, ask a member of the community to read your draft before you publish. Ask politely, thank them, and take their feedback seriously."
      },
      {
        "explain": {
          "ask": "In your own words: why mention a person’s religion only when it matters, and why ask a community member to read a draft?",
          "look": [
            "matters",
            "stereotype",
            "accurate",
            "community"
          ],
          "model": "Mentioning faith when it is irrelevant invites stereotypes. Asking someone from the community to read a draft catches errors that outsiders miss and shows respect."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "That is Unit 3. In Unit 4 you build something real: a calendar and guide, planned, made, checked and shared. Come ready to choose your audience."
      }
    ],
    "recap": [
      "Use the names communities use: Muslim, Qur’an, Hindu, Jewish people. Capitalize religions and their followers.",
      "Mention someone’s religion only when it matters to the story. Say “many” where traditions differ.",
      "Fix errors openly, and have a member of the community read your draft before you publish when you can."
    ],
    "words": [
      {
        "term": "style guide",
        "means": "a set of rules for spelling, naming and wording in a publication"
      },
      {
        "term": "Diwali",
        "means": "the festival of lights, celebrated by Hindus, Jains, Sikhs and some Buddhists"
      },
      {
        "term": "diya",
        "means": "a small clay lamp lit at Diwali"
      },
      {
        "term": "rangoli",
        "means": "a colorful pattern drawn on the floor at Diwali"
      },
      {
        "term": "correction",
        "means": "an open, dated fix for a published error"
      }
    ],
    "homework": {
      "deed": "Write and check a 100-word blurb about a holiday that is not yours",
      "how": "1. Pick a holy day from a tradition you do not follow. 2. Read two neutral sources about it. 3. Write about 100 words: who celebrates it, when, what people do, and one “many” where practice varies. 4. Check names and spellings with the rules from this lesson. 5. If you can, ask someone who celebrates it to read it, and note what they changed.",
      "link": "https://www.pewresearch.org/religion/"
    }
  },
  {
    "id": "rel101-13",
    "title": "Your project: plan a neighbor’s calendar",
    "minutes": 12,
    "goals": [
      "Choose an audience, a time span and the traditions your calendar will cover",
      "Design the calendar’s columns and list the sources you will use",
      "Write a short project brief and a realistic time plan"
    ],
    "steps": [
      {
        "say": "Welcome to Unit 4. In four lessons you will build one real thing and keep it: an interfaith calendar and guide for a group of yours. Today, the plan.",
        "board": {
          "title": "REL 101 · Lesson 13: Plan the Project",
          "lines": [
            "The project: a neighbor’s calendar",
            "Pick an audience and a span",
            "Design the columns",
            "Plan the time"
          ]
        }
      },
      {
        "say": "Before you start, a promise to yourself. You are making a tool for neighbors, so choose kindness over cleverness, and accuracy over speed."
      },
      {
        "say": "First, why this project? Calendars are what workplaces and schools really use. A good one prevents missed days and awkward moments, and it shows care."
      },
      {
        "say": "Pick your audience: your workplace, a club, a team, a dorm floor, a family group, a class. Choose one you can actually hand the finished page to."
      },
      {
        "say": "Pick a span. Six months works well: long enough to be useful, short enough to check carefully. Count the holy days that fall inside it."
      },
      {
        "say": "Pick your traditions. Include at least five, and any you know are in your group. Ask the organizer, not individuals, who is there.",
        "board": {
          "title": "The brief",
          "lines": [
            "Audience: who will use it?",
            "Span: six months from a start date",
            "Traditions: at least five, including your group’s",
            "Purpose: what should it prevent or help?"
          ]
        }
      },
      {
        "check": {
          "ask": "You want to know which traditions are in your group. What is the best way?",
          "replies": [
            "Ask each person their religion",
            "Cover a broad range of traditions and ask the organizer, or let people add their own",
            "Guess from names",
            "Cover only the biggest religion"
          ],
          "right": 1,
          "why": "Asking people to disclose can feel invasive, and guessing is unreliable. A broad calendar that invites additions respects everyone’s privacy."
        }
      },
      {
        "say": "Now the columns. Each row is one holy day. Five columns do the job, and a sixth, “checked,” comes in the next lesson.",
        "board": {
          "title": "Calendar columns",
          "lines": [
            "Date (and “begins at sunset” if it does)",
            "Holy day and tradition",
            "What people do, with attribution",
            "What it may mean for us: work, food, schedule",
            "Source"
          ]
        }
      },
      {
        "say": "The fifth column is the useful one. “Many Muslims fast from dawn to sunset” turns into “avoid daytime meetings with food during this month.”"
      },
      {
        "say": "Sources go in the last column from the start. If you cannot name where a date came from, it does not go in. Use two sources for every date."
      },
      {
        "say": "Tools: a spreadsheet, such as Google Sheets or Excel, for the table, and a document for the one-page guide. Both are free in a browser.",
        "board": {
          "title": "Tools and sources",
          "lines": [
            "Google Sheets or Excel for the table",
            "A one-page document for the guide",
            "Dates: a calendar site plus a second source",
            "Meaning: Pew Research, the Pluralism Project"
          ]
        }
      },
      {
        "say": "Plan your time. Twelve entries at about six minutes each is 72 minutes, and checking takes more. Plan short sittings, not one night."
      },
      {
        "solve": {
          "title": "How many sittings?",
          "prompt": "You plan 12 entries at about 6 minutes each. Each sitting is 30 minutes. How many sittings, rounded up, do you need just to fill in the entries?",
          "answer": 3,
          "unit": "sittings",
          "accept": [
            "3 sittings"
          ],
          "hints": [
            "Multiply: 12 entries times 6 minutes.",
            "72 minutes divided by 30 is 2.4. Round up."
          ],
          "solution": "12 × 6 = 72 minutes. 72 ÷ 30 = 2.4, so you need 3 sittings.",
          "after": "Three sittings for the entries, one more for checking and sharing. That is the shape of the next four lessons."
        }
      },
      {
        "check": {
          "ask": "Which is a good tradition list for a first calendar?",
          "replies": [
            "Only Christianity",
            "Five or more traditions, with holy days across six months, including your group’s",
            "Only holidays you already know",
            "Every holy day of every religion"
          ],
          "right": 1,
          "why": "Breadth with focus: enough traditions to be fair, a time span you can check, and your own group’s days included. Trying to cover everything makes errors."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Write the project brief",
          "prompt": "Write a three- or four-sentence brief for your calendar: who it is for, the six months it covers, the five or more traditions, and what it should help prevent or do.",
          "starter": "A calendar of holidays.",
          "tests": [
            {
              "name": "Names an audience",
              "uses": "(team|office|class|club|dorm|family|workplace|group|school|staff|friends)",
              "flags": "i"
            },
            {
              "name": "Names the span",
              "uses": "(six|6) months",
              "flags": "i"
            },
            {
              "name": "Names the traditions count",
              "uses": "(five|six|seven|eight|\\b[5-9]\\b) (religions|traditions|faiths)",
              "flags": "i"
            },
            {
              "name": "States a purpose",
              "uses": "(help|so that|prevent|avoid|plan|include)",
              "flags": "i"
            },
            {
              "name": "Three or four sentences",
              "sentences": [
                3,
                4
              ]
            },
            {
              "name": "30 to 90 words",
              "words": [
                30,
                90
              ]
            }
          ],
          "hints": [
            "Start with who and when: “This calendar is for my office team and covers six months from September.”",
            "Add the traditions (five or more) and the purpose: it will help us plan meetings and meals without clashing with holy days."
          ],
          "solution": "This calendar is for my office team and covers six months, from September to February. It lists twelve holy days from five traditions: Jewish, Christian, Muslim, Hindu and Buddhist. It will help us plan meetings and meals so they do not clash with holy days. Each entry names its sources.",
          "review": "A good brief names the audience, the six-month span, at least five traditions and the purpose. It is short and concrete, so a reader knows what the finished calendar will do.",
          "after": "That brief is your compass. When you are unsure what to include later, reread it."
        }
      },
      {
        "note": {
          "prompt": "Write the one sentence that says what your calendar will help your group avoid or do.",
          "example": "It will help us avoid scheduling meetings on holy days people observe."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Next lesson you build the entries. Bring your brief, a spreadsheet, and two reliable sources open in your browser."
      }
    ],
    "recap": [
      "A project needs an audience, a span, at least five traditions and a purpose. Write them as a short brief.",
      "Columns: date, holy day, what people do (attributed), what it may mean for us, and source. Two sources for every date.",
      "Respect privacy: cover broadly, ask the organizer and invite additions. Plan realistic sittings, not one night."
    ],
    "words": [
      {
        "term": "project brief",
        "means": "a short statement of what you will make, for whom, and why"
      },
      {
        "term": "audience",
        "means": "the people who will use what you make"
      },
      {
        "term": "scope",
        "means": "how much a project covers, in time and in content"
      },
      {
        "term": "source column",
        "means": "the part of a table that records where each fact came from"
      },
      {
        "term": "spreadsheet",
        "means": "a grid of rows and columns for lists and tables, like Google Sheets or Excel"
      }
    ],
    "homework": {
      "deed": "Plan your calendar: brief, columns and a list of 12 holy days to include",
      "how": "1. Choose an audience you can really share it with. 2. Write your three-to-four-sentence brief. 3. Make a new Google Sheet or Excel file with the six columns: date, holy day and tradition, what people do, what it may mean for us, source, and a “checked” column. 4. List 12 holy days from at least five traditions in the first column. 5. Save the sheet.",
      "link": "https://www.timeanddate.com/holidays/"
    }
  },
  {
    "id": "rel101-14",
    "title": "Your project: build the entries",
    "minutes": 12,
    "goals": [
      "Write a calendar entry in your own words, with attribution and a useful “what it means for us”",
      "Handle sunset starts and multi-day holy days correctly",
      "Record two sources for every date"
    ],
    "steps": [
      {
        "say": "Today you build. Open your sheet and your brief. We will write one entry together, then you do the rest as homework, one row at a time.",
        "board": {
          "title": "REL 101 · Lesson 14: Build the Entries",
          "lines": [
            "One entry, line by line",
            "Sunset starts and multi-day days",
            "Own words, with attribution",
            "Two sources per date"
          ]
        }
      },
      {
        "say": "Rule one: write in your own words. Copying a website’s sentence is plagiarism, and it can copy mistakes. Read, close the tab, then write."
      },
      {
        "say": "Rule two: attribute. “Many Jews avoid leavened bread during Passover.” Every “what people do” starts with who."
      },
      {
        "say": "Rule three: finish with a practical line. What does this mean for the group: a meeting, a meal, a deadline? That line is the reason for the calendar."
      },
      {
        "say": "Here is the pattern for a row. Copy it as your template.",
        "board": {
          "title": "One row, one pattern",
          "lines": [
            "Date: when it begins, with sunset noted",
            "Holy day: name and tradition",
            "Many [group] [practice], because [reason]",
            "For us: the practical effect"
          ]
        }
      },
      {
        "say": "Dates need care. Jewish and Islamic holy days begin at sunset the evening before, and some last several days. Write when it begins and ends."
      },
      {
        "say": "Before the example, a quick habit. Keep a “checked” column, and tick it only when two sources agree. It shows what is still to do at a glance.",
        "board": {
          "title": "Habits that save errors",
          "lines": [
            "A “checked” column ticked only after two sources",
            "Write dates the way sources do: sunset to nightfall",
            "Own words first, then compare to the source",
            "Note anything you could not verify"
          ]
        }
      },
      {
        "say": "Take Rosh Hashanah, the Jewish new year. It lasts two days. If it begins at sunset on a given evening, the first full day is the next day."
      },
      {
        "solve": {
          "title": "When does it end?",
          "prompt": "A two-day holy day begins at sunset on October 1. The first full day is October 2. On what date in October does it end at nightfall?",
          "answer": 3,
          "accept": [
            "October 3",
            "Oct 3"
          ],
          "hints": [
            "Day one is October 2. What is day two?",
            "It runs through the evening of the second full day."
          ],
          "solution": "Day one is October 2 and day two is October 3, so it ends at nightfall on October 3.",
          "after": "That is why the date column often reads “sunset Oct 1 to nightfall Oct 3.” Planning around the first day alone would clash with the second."
        }
      },
      {
        "check": {
          "ask": "A holy day begins at sunset on Tuesday. Which day is the best to avoid scheduling a big meeting?",
          "replies": [
            "Monday only",
            "Tuesday evening through the next day",
            "Thursday",
            "Any day, it does not matter"
          ],
          "right": 1,
          "why": "The holy day runs from Tuesday sunset into the next day, so both are affected. Writing “begins at sunset” in the date column is what prevents this mistake."
        }
      },
      {
        "say": "Read your finished row aloud once. If any phrase makes you wince, or you cannot say where it came from, change it before moving on."
      },
      {
        "say": "Two sources per date. Start with a calendar site, such as timeanddate, or Hebcal for Jewish dates. Confirm with a second site or the community’s page."
      },
      {
        "say": "If two sources disagree, write both dates and a note. Islamic dates can differ by place and moon sighting, so “on or about” is honest.",
        "board": {
          "title": "Sources and dates",
          "lines": [
            "Source 1: a calendar site",
            "Source 2: a second site or the community’s page",
            "Disagree? Write both and note it",
            "Islamic dates: “on or about”, by sighting"
          ]
        }
      },
      {
        "check": {
          "ask": "Which “what people do” line follows the rules?",
          "replies": [
            "Jews don’t eat bread at Passover.",
            "Many Jews avoid leavened bread during Passover, and share a meal called a seder.",
            "It is a strange holiday with weird bread.",
            "Everyone knows what they do."
          ],
          "right": 1,
          "why": "It attributes with “many,” states plain facts and keeps a respectful tone. The first has no owner and implies all Jews, and the third is loaded."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Write the Passover entry",
          "prompt": "Write a three- to five-sentence entry for Passover for your calendar: when it begins, who observes it and what many do, and a practical line for your group. Use your own words.",
          "starter": "Passover is some Jewish thing in spring.",
          "tests": [
            {
              "name": "Names Passover",
              "uses": "passover",
              "flags": "i"
            },
            {
              "name": "Notes the sunset start",
              "uses": "sunset",
              "flags": "i"
            },
            {
              "name": "Attributes with many or Jewish people",
              "uses": "(many|most) (jews|jewish)|jewish (people|families)",
              "flags": "i"
            },
            {
              "name": "Names a practice",
              "uses": "(seder|matzah|chametz|leavened|bread)",
              "flags": "i"
            },
            {
              "name": "Gives a practical line for the group",
              "uses": "(meeting|lunch|meal|schedule|work|food|event|plan)",
              "flags": "i"
            },
            {
              "name": "No loaded words",
              "lacks": "\\b(weird|strange|some jewish thing|exotic)",
              "flags": "i"
            },
            {
              "name": "Three to five sentences",
              "sentences": [
                3,
                5
              ]
            },
            {
              "name": "35 to 100 words",
              "words": [
                35,
                100
              ]
            }
          ],
          "hints": [
            "Start with when: “Passover begins at sunset on the evening of 15 Nisan,” in spring, and lasts several days.",
            "Say what many Jewish families do, such as hold a seder meal and avoid leavened bread, then add what it means for lunches and meetings."
          ],
          "solution": "Passover, a spring holy day, begins at sunset the evening before its first day and lasts about a week. Many Jewish families hold a ritual meal called a seder and avoid leavened bread during the holiday. For us, this means checking with colleagues who observe it before planning team lunches that week, and avoiding events on the first evening.",
          "review": "A good entry notes the sunset start, attributes with many, names a practice (the seder or avoiding leavened bread), and ends with a practical line for the group. It is in the writer’s own words and has no loaded terms.",
          "after": "Do eleven more like it, and you have a real, useful calendar."
        }
      },
      {
        "explain": {
          "ask": "In your own words: why does each entry end with a “what it means for us” line, and why write dates with “begins at sunset”?",
          "look": [
            "practical",
            "sunset",
            "plan",
            "clash"
          ],
          "model": "The practical line turns facts into action for the group, and the sunset note prevents scheduling a clash on the evening or day it actually begins."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Finish your twelve entries over the week. Next time we check your work like a careful editor."
      }
    ],
    "recap": [
      "Write each entry in your own words, attribute with “many,” and end with what it means for your group.",
      "Write when a day begins at sunset, and when a multi-day holy day ends. Two sources per date, and note any disagreement.",
      "The calendar is useful because of its practical column. It turns knowing into planning."
    ],
    "words": [
      {
        "term": "Passover",
        "means": "the Jewish spring holiday remembering the exodus from Egypt, with a ritual meal called a seder"
      },
      {
        "term": "seder",
        "means": "the ritual Passover meal, with stories, songs and symbolic foods"
      },
      {
        "term": "leavened bread",
        "means": "bread made with yeast or other raising agents, avoided by many Jews at Passover"
      },
      {
        "term": "plagiarism",
        "means": "presenting someone else’s words as your own"
      },
      {
        "term": "multi-day holy day",
        "means": "a holy day that lasts more than a day, so its start and end dates differ"
      }
    ],
    "homework": {
      "deed": "Fill in your calendar: all twelve entries, with two sources each",
      "how": "1. Open your sheet. 2. For each holy day, write the date (noting sunset), a one-sentence “what many do” in your own words, and a “what it means for us” line. 3. Record two sources per date in the source column. 4. Where sources differ, note both dates. 5. Save the sheet. Aim for 15 to 45 minutes, in two or three sittings if you like.",
      "link": "https://www.hebcal.com/"
    }
  },
  {
    "id": "rel101-15",
    "title": "Your project: check and improve",
    "minutes": 12,
    "goals": [
      "Run a fairness and accuracy checklist over your own calendar",
      "Find and fix errors, and work out how much of the calendar is verified",
      "Take feedback from a community reader and answer it well"
    ],
    "steps": [
      {
        "say": "Your calendar is drafted. Now you edit it like a professional: not to praise it, but to find what is wrong. Good editors expect to find something.",
        "board": {
          "title": "REL 101 · Lesson 15: Check and Improve",
          "lines": [
            "A five-point checklist",
            "How much is verified?",
            "A community reader",
            "Replying to feedback"
          ]
        }
      },
      {
        "say": "Checking is not a sign of failure. Newsrooms, hospitals and labs all build checking into the work, because everyone makes errors."
      },
      {
        "say": "Fresh eyes help. If you can, wait a day, then reread. Read it aloud, once as yourself and once as a member of each tradition on the list."
      },
      {
        "say": "Here is a five-point checklist. Run it over every row, one point at a time.",
        "board": {
          "title": "Five-point check",
          "lines": [
            "1. Dates: two sources, sunset noted",
            "2. Voice: “many,” attributed, no loaded words",
            "3. Facts: spellings and names match the community’s",
            "4. Practical line: useful and not stereotyping",
            "5. Sources: every row has them"
          ]
        }
      },
      {
        "say": "Point one catches the commonest error. Check every date against a second source now. A date wrong by a day can put a meeting on a holy day."
      },
      {
        "say": "Point three is names and facts. Look each name up once more. Match spellings the community uses, such as Qur’an, Hanukkah or Diwali, on every row."
      },
      {
        "say": "Point two is the nod test from Lesson 5. Read each “what people do” and ask whether a member would nod. Cut any sentence you cannot source."
      },
      {
        "say": "Point five is sources. Open the source column and look for blanks. A row with no source is a row you cannot defend, so find one or cut it.",
        "board": {
          "title": "Common errors to hunt",
          "lines": [
            "A date off by one day, from sunset",
            "“All” or “every” where “many” is true",
            "A spelling the community would not use",
            "A row with no source"
          ]
        }
      },
      {
        "say": "Point four is subtle. “Many Muslims fast, so avoid lunches” is useful. “Muslims can’t eat at lunch” is a generalization. Keep it about the event."
      },
      {
        "check": {
          "ask": "Which practical line is better for a row on Ramadan?",
          "replies": [
            "Muslims can’t join lunches this month.",
            "Avoid lunch meetings that month where we can, since many Muslims fast in daylight.",
            "Ask the Muslims in our team to skip work.",
            "Nothing needed."
          ],
          "right": 1,
          "why": "The second is about the event, uses “many” and makes a useful suggestion. The first is a blanket claim about people, and the third imposes something nobody asked for."
        }
      },
      {
        "solve": {
          "title": "How much is verified?",
          "prompt": "You check 12 entries against a second source. Dates matched in 9 and differed in 3. What percent of your entries are now verified?",
          "answer": 75,
          "unit": "percent",
          "accept": [
            "75%",
            "75 percent"
          ],
          "hints": [
            "Verified means matched. Divide 9 by 12.",
            "9 ÷ 12 is 0.75."
          ],
          "solution": "9 ÷ 12 = 0.75, which is 75 percent.",
          "after": "Now the three that differed. Look them up again, find which is right, and note the other. A calendar that shows its doubts is more trustworthy."
        }
      },
      {
        "say": "Next, a community reader. Ask one person who observes a tradition on your list to read just their row. Ask politely, and say it is optional.",
        "board": {
          "title": "Asking a reader",
          "lines": [
            "Ask someone who offers, not one you pick by name",
            "Show only their row, or the whole thing if they like",
            "Say it is optional and thank them",
            "Never ask them to speak for everyone"
          ]
        }
      },
      {
        "say": "A reader is a volunteer, not an authority on a billion people. Their word is one voice. It is still gold: it catches errors you cannot see."
      },
      {
        "check": {
          "ask": "A reader says your row on Eid is “mostly right, but we say it differently.” What now?",
          "replies": [
            "Ignore it",
            "Ask what they would change and why, then decide using your sources too",
            "Delete the row",
            "Argue that your source is right"
          ],
          "right": 1,
          "why": "Listen, learn and weigh it with your sources. A kind question gets you the best fix, and one person’s way of saying it may differ from another’s."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Reply to a reader’s feedback",
          "prompt": "A reader told you your Diwali row should say that many families also light lamps for Lakshmi, not only for Rama. In three or four sentences, thank them, say what you will change, and say you will keep the word “many.”",
          "starter": "I disagree with you.",
          "tests": [
            {
              "name": "Thanks them",
              "uses": "thank",
              "flags": "i"
            },
            {
              "name": "Says what changes",
              "uses": "(add|change|update|revise|include|edit)",
              "flags": "i"
            },
            {
              "name": "Names Lakshmi",
              "uses": "lakshmi",
              "flags": "i"
            },
            {
              "name": "Keeps “many”",
              "uses": "\\bmany\\b",
              "flags": "i"
            },
            {
              "name": "Not defensive",
              "lacks": "\\b(disagree|wrong|but my source|you’re mistaken|actually)",
              "flags": "i"
            },
            {
              "name": "Three or four sentences",
              "sentences": [
                3,
                4
              ]
            },
            {
              "name": "25 to 80 words",
              "words": [
                25,
                80
              ]
            }
          ],
          "hints": [
            "Open with thanks: “Thank you for reading it so carefully.” Then say what you will add.",
            "Say you will update the row to mention Lakshmi, and keep “many” because stories differ across families and regions."
          ],
          "solution": "Thank you for reading my Diwali row so carefully. I will update it to mention that many families light lamps to welcome Lakshmi, as well as for Rama’s return. I’ll keep the word “many,” since stories differ across families and regions. Please tell me if anything else should change.",
          "review": "A good reply thanks the reader, says concretely what will change (adding Lakshmi), keeps the careful “many” and invites more feedback. It is never defensive.",
          "after": "That tone is what makes people willing to help you again."
        }
      },
      {
        "note": {
          "prompt": "Write down one thing in your own draft you suspect is weak, and how you will check it."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "Make your fixes this week. Next time we finish, share and learn how to talk about this project at work and in a résumé."
      }
    ],
    "recap": [
      "Check every row on five points: dates, voice, facts, practical line, sources. A date wrong by one day can cause a clash.",
      "Verify against a second source, work out how much is checked, and show your doubts in the sheet.",
      "Ask a volunteer community reader, thank them, and weigh feedback with your sources. Never treat one person as all of a faith."
    ],
    "words": [
      {
        "term": "fact-check",
        "means": "to verify each claim against another reliable source"
      },
      {
        "term": "verified",
        "means": "confirmed by a second independent source"
      },
      {
        "term": "community reader",
        "means": "a member of a tradition who volunteers to read your work"
      },
      {
        "term": "feedback",
        "means": "comments from a reader that help you improve your work"
      },
      {
        "term": "revision",
        "means": "a changed version of your work after checking"
      }
    ],
    "homework": {
      "deed": "Check and fix your calendar: all dates verified, a checklist run, a reader asked",
      "how": "1. Run the five-point check over every row. 2. Check each date against a second source and fix any that differ. 3. Ask one willing person who observes a tradition on your list to read their row, or ask a friend to read for tone. 4. Note what you changed and why in a “Changes” tab. 5. Save a new copy of the sheet.",
      "link": "https://pluralism.org/"
    }
  },
  {
    "id": "rel101-16",
    "title": "Your project: finish, share and show",
    "minutes": 12,
    "goals": [
      "Turn the sheet into a one-page calendar and guide, and share it with its audience",
      "Describe the project on a résumé and in an interview",
      "Name what to learn next in religious studies and related work"
    ],
    "steps": [
      {
        "say": "Last lesson of the class. Your calendar is checked. Today you finish it, share it, and learn to say what you did so an employer recognizes it.",
        "board": {
          "title": "REL 101 · Lesson 16: Finish and Show",
          "lines": [
            "Finish: one page, dated",
            "Share with the audience",
            "The résumé line and the interview story",
            "What to learn next"
          ]
        }
      },
      {
        "say": "Finishing means a single page someone can use without you. Sort by date, make the text readable, and put a one-line intro and the sources at the foot."
      },
      {
        "say": "Add “Last updated” with a date, and a line inviting corrections: “Tell me if anything is wrong or missing.” Dated and open means trustworthy."
      },
      {
        "say": "Add a short “how to use this” box: ask people, don’t guess; avoid scheduling on holy days where you can; many, not all.",
        "board": {
          "title": "The finished page",
          "lines": [
            "Calendar sorted by date",
            "One-line purpose and a “last updated” date",
            "“How to use this”: ask, don’t guess; many, not all",
            "Sources listed, and a way to send corrections"
          ]
        }
      },
      {
        "say": "Export it as a PDF so it looks the same everywhere. In Google Docs or Sheets that is File, then Download, then PDF. Keep your editable copy too."
      },
      {
        "say": "Share it with whoever fits: your manager, a club leader, a teacher, a student group, a human resources office. Offer it, don’t impose it."
      },
      {
        "check": {
          "ask": "You finish the calendar. Which is the best way to share it?",
          "replies": [
            "Post it with each person’s religion listed",
            "Send the PDF to the organizer with a short note offering it and inviting corrections",
            "Keep it secret",
            "Publish it with no sources"
          ],
          "right": 1,
          "why": "Offering it to the right person with an invitation to correct it is respectful. Never list individuals’ faiths, and always keep sources."
        }
      },
      {
        "say": "Choose how to share it. A PDF in an email, a printed page on a notice board, or a shared drive link all work. Pick what your group already uses.",
        "board": {
          "title": "Ways to share",
          "lines": [
            "A PDF attached to an email",
            "A printed page on a notice board",
            "A shared drive link the group already uses",
            "Always with a note and a corrections line"
          ]
        }
      },
      {
        "say": "Now say what you did. A résumé line has a strong verb, what you made, who it was for, a number, and how you checked it."
      },
      {
        "say": "For example: “Researched and designed a six-month interfaith calendar covering six traditions for a 40-person office; verified every date.”",
        "board": {
          "title": "A résumé line",
          "lines": [
            "Start with a verb: researched, designed, compiled",
            "What: a six-month interfaith calendar",
            "For whom and how many: a 40-person office",
            "How you checked: two sources, a community reader"
          ]
        }
      },
      {
        "say": "Only claim what is true. If you shared it with a club of twelve, say twelve. If one person reviewed it, say “reviewed by a community member.”"
      },
      {
        "check": {
          "ask": "Which is the best résumé bullet?",
          "replies": [
            "Did a religion project.",
            "Compiled a six-month calendar of 12 holy days for a 20-person club; sourced twice.",
            "Know everything about world religions.",
            "Made a cool calendar that everyone loved."
          ],
          "right": 1,
          "why": "It has a strong verb, what, numbers and a check. The others are vague or boast with nothing to back it up."
        }
      },
      {
        "code": {
          "kind": "write",
          "title": "Write your résumé line",
          "prompt": "Write one or two sentences for your résumé about your calendar. Start with a strong verb, include a number, and say how you checked it.",
          "starter": "Did a religion thing.",
          "tests": [
            {
              "name": "Starts with a strong verb",
              "uses": "^\\s*(researched|created|designed|built|compiled|wrote|developed|produced|prepared|organized)",
              "flags": "i"
            },
            {
              "name": "Includes a number",
              "uses": "\\d"
            },
            {
              "name": "Says how it was checked",
              "uses": "(verified|checked|reviewed|confirmed|fact-checked)",
              "flags": "i"
            },
            {
              "name": "Names a calendar or guide",
              "uses": "(calendar|guide)",
              "flags": "i"
            },
            {
              "name": "One or two sentences",
              "sentences": [
                1,
                2
              ]
            },
            {
              "name": "15 to 50 words",
              "words": [
                15,
                50
              ]
            }
          ],
          "hints": [
            "Open with a verb such as “Researched and designed…” then say what you made and for whom.",
            "Add numbers (months, traditions, people) and how you checked: dates verified against two sources, reviewed by a community reader."
          ],
          "solution": "Researched and designed a six-month interfaith calendar and guide covering 6 traditions for a 30-person team. Verified every date against two sources and revised it after review by a community member.",
          "review": "A good line starts with a strong verb, says what you made, includes honest numbers and says how you checked it. It is one or two sentences and claims only what is true.",
          "after": "That line works for a résumé, a portfolio caption or a short answer in an interview."
        }
      },
      {
        "say": "In an interview, tell it as a short story. The problem: people missed holy days. You researched, built, checked. The result: a group used it."
      },
      {
        "say": "Where might this matter? Human resources, teaching, healthcare, social work, journalism and event planning all value careful, respectful knowledge."
      },
      {
        "say": "What to learn next: REL 201 on the Bible, REL 202 on Islam, REL 203 on Asia’s religions. PHIL 102, on ethics, adds the questions behind it."
      },
      {
        "note": {
          "prompt": "Write a three-sentence interview answer: the problem you saw, what you did, and what happened.",
          "example": "People kept missing holy days. I built a checked calendar. Our team now uses it."
        }
      },
      {
        "pause": "Any questions so far? Ask me anything — hold V to talk, or type it."
      },
      {
        "say": "You finished the class and made something real. Keep the calendar updated, keep asking and keep listening. That is the whole course."
      }
    ],
    "recap": [
      "Finish the calendar as one dated, sourced page, with a “how to use this” box and a way to send corrections. Export a PDF.",
      "Share it by offering it to the organizer. Never list individuals’ faiths, and only claim what is true about it.",
      "Name it with a verb, a number and a check. Next: REL 201, REL 202, REL 203, PHIL 102."
    ],
    "words": [
      {
        "term": "portfolio",
        "means": "a collection of work you can show an employer or school"
      },
      {
        "term": "résumé bullet",
        "means": "one short line that names what you did, for whom, and how well"
      },
      {
        "term": "PDF",
        "means": "a document file that looks the same on every device"
      },
      {
        "term": "corrections line",
        "means": "a note inviting readers to report mistakes"
      },
      {
        "term": "interview story",
        "means": "a short account of a problem, your action and the result"
      }
    ],
    "homework": {
      "deed": "Finish your calendar: a PDF, shared with its audience, and a résumé line",
      "how": "1. Make a one-page version sorted by date, with a purpose line, “last updated” date, how-to-use box, sources and a corrections line. 2. Export it as a PDF. 3. Send it, with a short note, to the organizer or a friend who fits the audience. 4. Write your résumé line and a three-sentence interview answer. 5. Save the PDF and both writings together in one folder.",
      "link": "https://pluralism.org/"
    }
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
  {
    "ask": "Which rewrite fixes “Sikhs wear those strange turbans”?",
    "replies": [
      "Sikhs wear turbans for no real reason.",
      "Turbans are odd but harmless.",
      "Many Sikhs wear a turban, called a dastar, as an expression of their faith.",
      "All Sikhs must wear turbans."
    ],
    "right": 2,
    "why": "It removes the loaded word, attributes with “many,” names the practice and gives the reason. The last overstates, since not all Sikhs wear one."
  },
  {
    "ask": "A person has held $6,000 in savings above the nisab for a lunar year. Zakat is 2.5 percent. How much is the zakat?",
    "replies": [
      "$150",
      "$60",
      "$600",
      "$15"
    ],
    "right": 0,
    "why": "2.5 percent is 0.025. 0.025 × 6,000 = $150. A tenth, $600, is a tithe on income, not zakat."
  },
  {
    "ask": "Which calendar adds a leap month to keep its holidays in the same season?",
    "replies": [
      "The Islamic calendar",
      "The Hebrew calendar",
      "No calendar does",
      "The Gregorian calendar"
    ],
    "right": 1,
    "why": "The Hebrew calendar is lunisolar and adds a leap month seven times in nineteen years. The Islamic calendar is purely lunar, so its months drift through the seasons."
  },
  {
    "ask": "A website is titled “What Every Hindu Believes.” Which trust check fails first?",
    "replies": [
      "Who wrote it",
      "When it was written",
      "Whether it lists sources",
      "“Every” — no tradition speaks with one voice"
    ],
    "right": 3,
    "why": "“Every” claims one voice for a whole faith. Traditions differ, so a careful source says “many” or names a branch."
  },
  {
    "ask": "An employee asks to wear a hijab at work, which the dress policy does not mention. What is the supervisor’s best first step?",
    "replies": [
      "Refuse until she proves her faith",
      "Thank her, ask what she needs, and check the policy and options with HR",
      "Ignore the request",
      "Ask coworkers to vote"
    ],
    "right": 1,
    "why": "Listen, ask practical questions, and involve HR. In the U.S., employers must accommodate sincere religious practice unless it causes undue hardship."
  },
  {
    "ask": "A new patient named Priya Patel looks at the menu. What should the dietary aide do?",
    "replies": [
      "Order her a vegetarian tray, since she is probably Hindu",
      "Skip the question, since religion is private",
      "Assign her the kosher menu",
      "Ask her the same food-needs question asked of every patient"
    ],
    "right": 3,
    "why": "A name does not tell you what someone eats. The same gentle question for everyone is fair and puts the patient in charge."
  },
  {
    "ask": "Which choice is the best date for a team lunch for a mixed team?",
    "replies": [
      "A weekday clear of major holy days, after checking a multifaith calendar",
      "Yom Kippur, since everyone is off",
      "The first day of Ramadan, at noon",
      "Any date, without checking"
    ],
    "right": 0,
    "why": "Yom Kippur and Ramadan days are fasts, so a lunch excludes people. A two-minute calendar check avoids it."
  },
  {
    "ask": "Why does a good calendar write “begins at sunset on…” for a Jewish or Islamic holy day?",
    "replies": [
      "Because the sun sets at six everywhere",
      "Because those holidays are only observed at night",
      "Because those days begin at sunset the evening before, which can clash with plans",
      "Because it looks more formal"
    ],
    "right": 2,
    "why": "Jewish and Islamic days begin at sunset, so a holy day really starts the evening before. Planning around only the daytime date can cause a clash."
  },
  {
    "ask": "Your two sources give different dates for Eid al-Fitr, one day apart. What do you write?",
    "replies": [
      "Pick one at random",
      "Write only the earlier date",
      "Both dates, noting that it is on or about, since the date depends on moon sighting",
      "Leave the row out"
    ],
    "right": 2,
    "why": "Islamic month starts depend on moon sighting or calculation, so sources can differ by a day. Showing both dates is honest and useful."
  },
  {
    "ask": "Which résumé line best describes the calendar project?",
    "replies": [
      "Did a religion project.",
      "Expert in all world religions.",
      "Made a calendar that everyone loved.",
      "Compiled a six-month calendar of 12 holy days for a 20-person club; sourced twice."
    ],
    "right": 3,
    "why": "It has a strong verb, an honest number, an audience and a check. The others are vague or boast without evidence."
  },
];
