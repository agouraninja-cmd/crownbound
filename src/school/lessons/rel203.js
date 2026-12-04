// REL 203 — Religions of Asia. Professor Anand Kolhatkar, the Room of Many Doors
// (the Atheneum). Hindu traditions (texts, gods, paths, devotion), the Buddha and
// how Buddhism spread across Asia, Confucianism, Daoism and Shinto, and Sikhism,
// Jainism and Asian religions in America. Taught as a scholar of religion
// teaches it: what people believe and do, described fairly. REL 101 has already
// given the first sketch of karma, the Four Noble Truths and the Eightfold Path,
// so this class goes further. Its stations: 0 the demonstration table (the paths
// of yoga, the Buddhist schools, a Shinto shrine), 1 the sacred shelf (the
// Analects and the Daodejing, the Guru Granth Sahib), 2 the prayer case (a mala).
// Imani, the curator’s assistant, tends them. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'rel203-1',
    title: 'Hindu traditions: gods, texts, yoga and devotion',
    minutes: 14,
    goals: [
      'Name the main Hindu texts and what each is',
      'Explain how one reality can be worshiped in many forms',
      'Match the paths of yoga to a way of living',
    ],
    steps: [
      {
        say: 'Welcome back. In REL 101 we sketched Hinduism. Now we go deeper: its great texts, its gods, its paths of yoga, and how people worship day to day.',
        board: {
          title: 'REL 203 · Lesson 1: Hindu traditions',
          lines: [
            'Texts: the Vedas, Upanishads, epics and the Gita',
            'One reality, many forms of the divine',
            'Paths of yoga, and devotion in daily life',
          ],
        },
      },
      { say: '“Hinduism” is an outsider’s word for a family of traditions. Its 1.2 billion followers often say Sanatana Dharma, “the eternal way.”' },
      {
        say: 'The oldest texts are the Vedas, hymns and rituals more than 3,000 years old. For centuries they were passed on by memory and recited exactly.',
        board: {
          title: 'The great texts',
          lines: [
            'Vedas (about 1500 BCE): hymns, rituals; the Rig Veda first',
            'Upanishads (about 800–200 BCE): the self and ultimate reality',
            'Epics: the Ramayana and the Mahabharata',
            'Bhagavad Gita: a 700-verse poem inside the Mahabharata',
          ],
        },
      },
      { say: 'The Upanishads turn inward: what is the true self? A central answer: the self, atman, is one with the ultimate reality, Brahman.' },
      {
        say: 'Hindus worship that one reality in many forms. A devotee usually honors one deity most, and respects the others.',
        board: {
          title: 'Many forms of the divine',
          lines: [
            'Brahman: the ultimate reality, beyond all forms',
            'Vishnu (with avatars Rama, Krishna): preserves the world',
            'Shiva: destroys and renews; the ascetic and the dancer',
            'Devi, the Goddess: Durga, Lakshmi, Kali',
            'Ganesha: remover of obstacles, lord of beginnings',
          ],
        },
      },
      { say: 'Three great streams follow from this: Vaishnavas center on Vishnu, Shaivas on Shiva, and Shaktas on the Goddess. All are fully Hindu.' },
      { say: 'The Ramayana tells of Prince Rama and his wife Sita. The Mahabharata, perhaps the longest poem in the world, tells of two families at war.' },
      { say: 'In the Gita, the warrior Arjuna freezes on the battlefield. His charioteer, Krishna, answers with a teaching on duty, action and devotion.' },
      {
        check: {
          ask: 'Where does the Bhagavad Gita come from?',
          replies: ['A battlefield dialogue inside the Mahabharata epic', 'A hymn collection in the Rig Veda', 'A set of laws for priests', 'A modern essay on yoga'],
          right: 0,
          why: 'The Gita is a short poem set in the Mahabharata, where Krishna advises Arjuna before a battle. It is a favorite across many Hindu traditions.',
        },
      },
      { say: 'Quick recall from REL 101: dharma is duty and right order. Karma is moral cause and effect. Samsara is rebirth. Moksha is liberation from the cycle.' },
      {
        say: 'The Gita offers several ways to live toward that goal. Hindus call such a way a path, or a yoga, from a word meaning “union.”',
        board: {
          title: 'Paths of yoga',
          lines: [
            'Karma yoga: selfless action, without clinging to results',
            'Jnana yoga: knowledge, studying who you truly are',
            'Bhakti yoga: love and devotion to God',
            'Raja yoga: meditation, in Patanjali’s eight steps',
          ],
        },
      },
      {
        lab: {
          title: 'Three ways to live a path',
          at: 0,
          intro: 'Come to the demonstration table. I have three cards: three people, each following a path. Imani asks you to match them.',
          steps: [
            {
              do: 'Read the first card',
              ask: 'A nurse works hard for her patients and tries not to chase praise. Which path?',
              replies: ['Karma yoga, selfless action', 'Jnana yoga', 'Bhakti yoga'],
              right: 0,
              why: 'Gita 2:47 is the model: you have a right to your work but not to its rewards. That is action offered without clinging to the result.',
            },
            {
              do: 'Read the second card',
              ask: 'A student reads the Upanishads daily to understand who she really is. Which path?',
              replies: ['Karma yoga', 'Bhakti yoga', 'Jnana yoga, the path of knowledge'],
              right: 2,
              why: 'Jnana means knowledge. This path studies and reflects until the true self, atman, is understood.',
            },
            {
              do: 'Read the third card',
              ask: 'A grandmother sings hymns to Krishna each morning at her shrine. Which path?',
              replies: ['Raja yoga', 'Bhakti yoga, the path of devotion', 'Jnana yoga'],
              right: 1,
              why: 'Bhakti is love and devotion directed to God. Singing, offerings and worship are its everyday forms.',
            },
            {
              do: 'Ask whether you must pick one',
              see: 'Imani smiles: no. Many Hindus blend them. A person may work selflessly, study in the evenings and sing at the temple on holidays.',
            },
          ],
          record: 'In your own words: which of the three paths looks most like something in your own life?',
          after: 'The paths are ways of living. Most people mix them, as most people mix kinds of work.',
        },
      },
      {
        say: 'Now daily worship. Many homes have a small shrine with images of deities. Puja is worship with offerings, such as flowers, water, food and light.',
      },
      { say: 'At a temple, a devotee seeks darshan, which means “seeing” the deity and being seen. In aarti, a lamp is waved before the image, then to the crowd.' },
      {
        lab: {
          title: 'The mala: counting a mantra',
          at: 2,
          intro: 'Come to the prayer case. Imani has a mala, a string of prayer beads. Hindus use them to count a repeated mantra, a practice called japa.',
          steps: [
            {
              do: 'Count the beads',
              see: 'The mala has 108 beads, plus one larger bead with a tassel, the guru bead, where the string closes. The reasons given for 108 vary; no single explanation is agreed.',
            },
            {
              do: 'Learn how it is used',
              ask: 'A devotee says a mantra once per bead. What does the guru bead do?',
              replies: ['Marks the start and end of a round, so you turn back instead of crossing it', 'Counts 108 by itself', 'Is only decoration'],
              right: 0,
              why: 'The guru bead marks the round. A devotee reaching it reverses the beads and begins a new round, never passing over it.',
            },
            {
              do: 'Compare with other traditions',
              see: 'Imani points back to the other beads in the case. The Buddhist mala has 108 too; the misbaha you saw in REL 202 has 99. Different traditions use beads for the same human reason.',
            },
          ],
          record: 'In your own words: why might a repeated sound help a person focus?',
          after: 'Repetition keeps the hands busy and lets the mind settle. It is one of the oldest meditation tools.',
        },
      },
      {
        solve: {
          title: 'Counting the rounds',
          prompt: 'A mala has 108 beads, not counting the guru bead. A devotee says one mantra per bead and completes 3 full rounds. How many repetitions is that?',
          answer: 324,
          unit: 'repetitions',
          hints: ['One round is 108 repetitions.', '3 × 108 = 324.'],
          solution: 'One round = 108 repetitions. Three rounds = 3 × 108 = 324. The guru bead is never counted: the devotee turns back at it.',
          after: 'That is a real daily practice for many Hindus and Buddhists.',
        },
      },
      {
        check: {
          ask: 'A yoga studio teaches only poses. How would the Hindu tradition describe poses?',
          replies: ['As the whole of yoga', 'As forbidden to laypeople', 'As one limb of a longer path, asana', 'As a form of food offering'],
          right: 2,
          why: 'In Patanjali’s eight-step yoga, posture (asana) is just one step, beside ethics, breath and meditation. Today’s posture-centered yoga grew mostly in the 1900s.',
        },
      },
      { note: { prompt: 'Write the four texts or text groups, and one sentence on how Hindus use one of them.', example: 'The Gita is read for guidance on duty and devotion.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Hindu texts run from the Vedas through the Upanishads and the epics to the Gita; atman is one with Brahman.',
      'One reality is worshiped in many forms, and Vaishnava, Shaiva and Shakta traditions center on Vishnu, Shiva or the Goddess.',
      'The paths of yoga are karma, jnana, bhakti and raja; posture is one small part of raja yoga.',
    ],
    words: [
      { term: 'Brahman', means: 'the ultimate reality in many Hindu traditions' },
      { term: 'atman', means: 'the self; in many schools, one with Brahman' },
      { term: 'puja', means: 'worship with offerings such as flowers, water and light' },
      { term: 'darshan', means: '“seeing” a deity or holy person' },
      { term: 'bhakti', means: 'loving devotion to God' },
      { term: 'mala', means: 'a string of 108 prayer beads' },
    ],
    homework: {
      deed: 'Read Bhagavad Gita 2:47 and write how it applies to one task of yours',
      how: 'Find Gita 2:47 in any translation (“You have a right to your actions, not to their fruits” is a common rendering). Pick one task from this week and write five sentences: what would it mean to do it well without clinging to the result? About fifteen minutes.',
      link: 'https://www.sacred-texts.com/hin/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'rel203-2',
    title: 'The Buddha and the spread of Buddhism',
    minutes: 13,
    goals: [
      'Tell how Buddhism spread from India across Asia',
      'Tell Theravada, Mahayana and Vajrayana apart',
      'Say what a bodhisattva is',
    ],
    steps: [
      {
        say: 'Last time we met Hindu traditions. Today: Buddhism, a tradition that began in India and then mostly lived elsewhere. We follow how it traveled.',
        board: {
          title: 'REL 203 · Lesson 2: The spread of Buddhism',
          lines: [
            'The Buddha and his teaching, briefly',
            'Ashoka, the Silk Road, the sea routes',
            'Three great branches',
          ],
        },
      },
      { say: 'Quick recall from REL 101: Siddhartha Gautama, born in what is now Nepal about 2,500 years ago, taught the Four Noble Truths and the Eightfold Path.' },
      { say: 'He called his path the Middle Way, between luxury and harsh self-denial. His followers formed the sangha, the community of monks and nuns.' },
      { say: 'For a few centuries it stayed a regional movement. Then, about 260 BCE, a king changed that: Ashoka, emperor of most of India.' },
      {
        say: 'Ashoka, after a bloody war, turned to Buddhist nonviolence. He carved advice on stone pillars and sent missions abroad, including to Sri Lanka.',
        board: {
          title: 'How the Dharma traveled',
          lines: [
            'About 260 BCE: Ashoka’s missions; Sri Lanka',
            'About 1st century CE: China, along the Silk Road',
            '4th–6th centuries: Korea, then Japan',
            '7th–8th centuries: Tibet',
          ],
        },
      },
      { say: 'Traders carried Buddhism along the Silk Road, the caravan route linking India, Central Asia and China. Monasteries gave travelers rest.' },
      {
        say: 'In China it met Confucian and Daoist ideas and changed in the meeting. In Japan it lived beside Shinto. Everywhere it took on local color.',
        board: {
          title: 'Meeting local traditions',
          lines: [
            'China: alongside Confucian and Daoist ideas',
            'Japan: beside Shinto, with shared festivals',
            'Tibet: blended with older local practices',
          ],
        },
      },
      { say: 'In India itself, Buddhism faded by about the 1200s, while it thrived abroad. Today most Buddhists, hundreds of millions, live in Asia.' },
      {
        check: {
          ask: 'Which best explains how Buddhism came to China?',
          replies: ['An army carried it', 'Missionaries, monks and merchants along the Silk Road', 'The Chinese emperor invented it', 'It came only by sea from Japan'],
          right: 1,
          why: 'Buddhism spread mostly by teachers, traders and travelers, not conquest. Monks also traveled to India to bring texts home, and translators spent centuries rendering them into Chinese.',
        },
      },
      {
        say: 'Over time three great branches grew, each with its own emphasis. Think of them as three styles of one tradition, not as rival religions.',
        board: {
          title: 'Three branches',
          lines: [
            'Theravada, “way of the elders”: Sri Lanka, Thailand, Myanmar',
            'Mahayana, “great vehicle”: China, Korea, Japan, Vietnam',
            'Vajrayana, “diamond vehicle”: Tibet, Mongolia',
          ],
        },
      },
      { say: 'Theravada holds to the oldest collection, the Pali Canon. Its ideal is the arhat, who reaches liberation by his or her own effort.' },
      {
        say: 'Mahayana adds a new ideal, the bodhisattva: someone who delays final liberation to help all beings. Its texts include the Lotus Sutra.',
        board: {
          title: 'Two ideals',
          lines: [
            'Arhat (Theravada): liberation through one’s own effort',
            'Bodhisattva (Mahayana): delays liberation to help all',
          ],
        },
      },
      {
        check: {
          ask: 'A monk vows to stay in the cycle of rebirth until every being is free. Which ideal is that?',
          replies: ['Arhat', 'Sangha', 'Bodhisattva', 'Guru'],
          right: 2,
          why: 'The bodhisattva vow puts others first and is the heart of Mahayana. An arhat seeks liberation through his own effort.',
        },
      },
      { say: 'Pure Land Buddhists chant the name of Amitabha Buddha. Zen, from the Chinese Chan, stresses seated meditation. Both are Mahayana.' },
      { say: 'Vajrayana, the Tibetan style, uses ritual, chant, images and teachers called lamas. The Dalai Lama is Tibetan Buddhism’s best-known leader.' },
      {
        check: {
          ask: 'A friend says Buddhists in Thailand and Japan practice completely different religions. What is the best response?',
          replies: ['Correct: they share nothing', 'Correct: Thai Buddhists are really Hindus', 'They are branches of one tradition, with a shared teacher and shared core ideas', 'Japanese Buddhism is only Shinto'],
          right: 2,
          why: 'Branches differ in texts, ideals and customs, but share the Buddha, the Four Noble Truths and the Eightfold Path. Differences in form follow the local culture.',
        },
      },
      {
        lab: {
          title: 'Three objects, three branches',
          at: 0,
          intro: 'Come to the demonstration table. Imani has set out three objects. Each belongs to a different branch. Let us match them.',
          steps: [
            {
              do: 'Pick up the alms bowl',
              ask: 'A monk in Thailand carries a bowl for the morning alms round. Which branch is this?',
              replies: ['Theravada', 'Vajrayana', 'Zen'],
              right: 0,
              why: 'Theravada monks in Thailand, Myanmar and Sri Lanka keep a strict monastic code, including the alms round. Lay people earn merit by giving food.',
            },
            {
              do: 'Look at the bodhisattva statue',
              ask: 'This calm figure, shown with many hands to help the suffering, is Guanyin, loved in China. Which branch?',
              replies: ['Theravada', 'Vajrayana', 'Mahayana'],
              right: 2,
              why: 'Guanyin, the bodhisattva of compassion, is a Mahayana figure. The ideal is helping all beings first.',
            },
            {
              do: 'Spin the prayer wheel',
              ask: 'A hand-held wheel holds written mantras that are “sent out” with each turn. Which branch?',
              replies: ['Mahayana', 'Vajrayana, the Tibetan tradition', 'Theravada'],
              right: 1,
              why: 'Prayer wheels are a classic sight in Tibetan Buddhism. Turning one is a form of practice.',
            },
          ],
          record: 'In your own words: how does the bodhisattva ideal differ from the arhat’s?',
          after: 'Three styles, one root. Notice how each fits the country where it grew.',
        },
      },
      {
        code: {
          title: 'Two branches in a few sentences',
          kind: 'write',
          prompt: 'In two to four sentences, explain to a friend the difference between Theravada and Mahayana Buddhism. Name one place where each is found.',
          starter: 'Buddhism is all the same.',
          tests: [
            { name: 'Names Theravada', uses: 'theravada', flags: 'i' },
            { name: 'Names Mahayana', uses: 'mahayana', flags: 'i' },
            { name: 'Names the ideal (arhat or bodhisattva)', uses: 'bodhisattva|arhat', flags: 'i' },
            { name: 'Names a place', uses: 'thailand|sri lanka|myanmar|burma|china|japan|korea|vietnam|cambodia|laos', flags: 'i' },
            { name: 'Two to four sentences', sentences: [2, 4] },
            { name: '25 to 85 words', words: [25, 85] },
          ],
          hints: [
            'Say that Theravada is the “way of the elders,” strong in places like Thailand and Sri Lanka, and Mahayana is the “great vehicle,” strong in China, Japan and Korea.',
            'Add the ideal: Theravada’s is the arhat, Mahayana’s the bodhisattva who helps all beings.',
          ],
          solution: 'Theravada, the “way of the elders,” is found in Sri Lanka, Thailand and Myanmar, and its ideal is the arhat, who reaches liberation through their own effort. Mahayana, the “great vehicle,” is found in China, Japan and Korea, and it stresses the bodhisattva, who delays liberation to help all beings.',
          review: 'A good answer names both branches, a place for each, and the ideals: arhat and bodhisattva. It does not rank them.',
          after: 'You can describe a difference without ranking. That is the scholar’s habit.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why did Buddhism change as it moved into new countries?',
          look: ['culture', 'local', 'translated', 'China'],
          model: 'Buddhism traveled with teachers and traders and met local beliefs, so it took on local forms: Confucian and Daoist ideas in China, Shinto in Japan, older Tibetan practices in Tibet. Texts were translated, and each place emphasized what spoke to it.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Buddhism spread from India by Ashoka’s missions, the Silk Road and the sea, reaching Sri Lanka, China, Korea, Japan and Tibet.',
      'Theravada, Mahayana and Vajrayana differ in emphasis: the arhat, the bodhisattva, and Tibetan ritual and teachers.',
      'In each country Buddhism met local traditions and changed, so it looks different in Thailand, Japan and Tibet.',
    ],
    words: [
      { term: 'sangha', means: 'the community of Buddhist monks and nuns' },
      { term: 'Theravada', means: '“way of the elders”; Buddhism of Sri Lanka and Southeast Asia' },
      { term: 'Mahayana', means: '“great vehicle”; Buddhism of China, Korea, Japan and Vietnam' },
      { term: 'Vajrayana', means: '“diamond vehicle”; the Tibetan style of Buddhism' },
      { term: 'bodhisattva', means: 'one who delays final liberation to help all beings' },
      { term: 'arhat', means: 'one who has reached liberation by his or her own effort' },
    ],
    homework: {
      deed: 'Sit and count ten breaths, then write what you noticed',
      how: 'Sit comfortably for ten minutes. Count each breath from 1 to 10, then start over; if you lose count, begin at 1 again. Afterward, write five sentences on what your mind did. This is a simple form of Buddhist breath meditation. About fifteen minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'rel203-3',
    title: 'Confucianism, Daoism and Shinto in East Asia',
    minutes: 14,
    goals: [
      'Explain the Confucian ideas of ren, li and filial piety',
      'Describe the Daoist ideas of dao and wu wei',
      'Describe how people visit a Shinto shrine',
    ],
    steps: [
      {
        say: 'Now East Asia. In China, Korea and Japan, many people draw on several traditions at once. Today: Confucianism, Daoism and Shinto.',
        board: {
          title: 'REL 203 · Lesson 3: East Asia',
          lines: [
            'Confucius: duty, learning and the family',
            'Laozi and Zhuangzi: the Way and going with it',
            'Shinto: the kami and the shrine',
          ],
        },
      },
      { say: 'Confucius lived in China from 551 to 479 BCE, in a time of war. He asked: how do we make a decent society? His answer: start with people.' },
      { say: 'His sayings were gathered by students in a book called the Analects. He wrote nothing himself, much as Socrates did not.' },
      {
        say: 'Three ideas shape the Confucian outlook: ren, humaneness; li, proper conduct; and at home, respect for parents.',
        board: {
          title: 'Confucian ideas',
          lines: [
            'ren: humaneness, caring for others',
            'li: ritual and good manners; doing things properly',
            'xiao: filial piety, respect for parents and elders',
            'junzi: the exemplary person, made by learning',
          ],
        },
      },
      { say: 'The Confucian golden rule is stated in the negative: “Do not impose on others what you yourself do not desire” (Analects 15.24).' },
      { say: 'Education was central. For over a thousand years, until 1905, China chose officials by exams on the Confucian classics.' },
      {
        check: {
          ask: 'A young man visits his elderly parents every Sunday, though he is busy. Which Confucian idea is that?',
          replies: ['Karma', 'Bodhisattva', 'Filial piety, xiao', 'Moksha'],
          right: 2,
          why: 'Xiao is respect and care for one’s parents, expressed in daily duties. Karma is moral cause and effect, a bodhisattva helps all beings, and moksha is Hindu liberation.',
        },
      },
      {
        say: 'Daoism offers a different mood. The Dao, “the Way,” is the source and pattern of all things. Two books speak for it: the Daodejing and the Zhuangzi.',
        board: {
          title: 'Daoist ideas',
          lines: [
            'Dao: the Way, the source and flow of all things',
            'wu wei: acting without forcing, going with the flow',
            'yin and yang: opposites that complete each other',
            'Daodejing, Zhuangzi: the two classic books',
          ],
        },
      },
      { say: 'Tradition says the Daodejing was written by Laozi, but scholars doubt that he was a single person. It is short, about 5,000 characters, and poetic.' },
      { say: 'Wu wei is not laziness. It means acting in harmony with how things are, like a boatman using the current instead of fighting it.' },
      {
        check: {
          ask: 'Which action is closest to wu wei?',
          replies: ['Forcing a deadline by working all night', 'Doing nothing at all', 'Memorizing every rule of etiquette', 'A gardener who waters when it is dry and lets the plants grow'],
          right: 3,
          why: 'Wu wei is acting in step with how things naturally unfold, doing what the moment needs and no more. Forcing is the opposite, and doing nothing is not the point.',
        },
      },
      {
        lab: {
          title: 'Two opening lines',
          at: 1,
          intro: 'Come to the sacred shelf. Imani has two books open to their first words. Listen for how different the voices are.',
          steps: [
            {
              do: 'Read the Analects, 1.1',
              see: 'It begins: “To learn, and to practice what you have learned at the proper times, is that not a pleasure?” It is practical and social: learning, friends, and good conduct.',
            },
            {
              do: 'Read the Daodejing, chapter 1',
              see: 'It begins: “The way that can be spoken is not the constant Way.” It is paradoxical and quiet: the deepest truth escapes words.',
            },
            {
              do: 'Compare the moods',
              ask: 'Which pairing of mood and book is right?',
              replies: ['Analects: ordered duty; Daodejing: spontaneous harmony', 'Analects: spontaneous harmony; Daodejing: ordered duty', 'Both stress strict ritual', 'Neither is concerned with how to live'],
              right: 0,
              why: 'Confucians build a good life through learning, family and ritual. Daoists distrust over-planning and aim to go with the natural way of things.',
            },
          ],
          record: 'In your own words: when would you want a Confucian approach, and when a Daoist one?',
          after: 'Many Chinese people use both, like a coat for winter and a shirt for summer. They are not rival churches.',
        },
      },
      {
        say: 'Now Japan. Shinto, “the way of the kami,” is the native tradition. Kami are sacred powers found in mountains, trees, waterfalls and ancestors.',
        board: {
          title: 'Shinto',
          lines: [
            'kami: sacred powers in nature, places, ancestors',
            'shrine (jinja) with a torii gate at its entrance',
            'purity matters: wash, then approach',
            'matsuri: festivals; New Year visits to a shrine',
          ],
        },
      },
      { say: 'Shinto has no founder and little doctrine. It is practiced rather than studied: visits, festivals and blessings for births, new cars and the new year.' },
      { say: 'It lives easily beside Buddhism. Many Japanese families visit a shrine for a birth and a temple for a funeral, and see nothing odd in it.' },
      {
        lab: {
          title: 'Visiting a shrine',
          at: 0,
          intro: 'Come to the demonstration table. Imani has laid out a model shrine. We will walk it step by step, the way a visitor would.',
          steps: [
            {
              do: 'Pass under the torii',
              see: 'The torii gate marks the border between ordinary space and sacred space. Many visitors bow slightly before they enter.',
            },
            {
              do: 'Wash at the fountain',
              see: 'A water basin stands near the entrance. Visitors rinse their hands and mouth with a ladle, a symbolic purification, before they approach the shrine.',
            },
            {
              do: 'Make an offering',
              ask: 'At the main hall, a visitor tosses a coin and rings a bell. What comes next, in the usual form?',
              replies: ['Bow twice, clap twice, pray, bow once', 'Light incense and leave without speaking', 'Chant the Daodejing aloud'],
              right: 0,
              why: 'The usual form is two bows, two claps, a silent prayer, and a final bow. Shrines post instructions, and visitors from outside are welcome to follow.',
            },
          ],
          record: 'In your own words: what does washing before praying suggest about how Shinto thinks of the sacred?',
          after: 'Purity and place: the sacred is close, in a mountain or a tree, and visitors approach it respectfully.',
        },
      },
      { say: 'Between 1868 and 1945 the Japanese state tied Shinto to the nation. After World War II that link was ended, and Shinto is again a private religion.' },
      { note: { prompt: 'Write one idea from each of the three traditions, in your own words.', example: 'Confucian: ren. Daoist: wu wei. Shinto: kami.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Confucianism stresses ren, li and filial piety, and teaches that a good society begins with good people and learning.',
      'Daoism teaches the Dao and wu wei, going with the natural way rather than forcing things.',
      'Shinto honors the kami at shrines, with purification, festivals and visits, and lives easily beside Buddhism.',
    ],
    words: [
      { term: 'ren', means: 'humaneness; caring for others (Confucian)' },
      { term: 'li', means: 'ritual and proper conduct (Confucian)' },
      { term: 'Dao', means: '“the Way,” the source and pattern of things (Daoist)' },
      { term: 'wu wei', means: 'acting without forcing; going with the natural flow' },
      { term: 'kami', means: 'the sacred powers honored in Shinto' },
      { term: 'torii', means: 'the gate that marks a Shinto shrine’s entrance' },
    ],
    homework: {
      deed: 'Read three chapters of the Daodejing and three Analects sayings',
      how: 'Find a free translation of the Daodejing (chapters 1, 8 and 11) and of Analects Book 1. For each, write one sentence: is its advice more Confucian (duty, learning) or Daoist (flow, simplicity)? About twenty minutes.',
      link: 'https://ctext.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'rel203-4',
    title: 'Sikhism, Jainism and Asian religions in America',
    minutes: 14,
    goals: [
      'Describe Sikh beliefs and practices, including langar',
      'Explain Jain nonviolence and many-sidedness',
      'Tell how Asian religions came to the United States',
    ],
    steps: [
      {
        say: 'Last lesson. Two Indian traditions you may not know well, Sikhism and Jainism, and then how Asian religions came to America.',
        board: {
          title: 'REL 203 · Lesson 4: Sikhs, Jains, and America',
          lines: [
            'Sikhism: Guru Nanak, the Gurus and the Khalsa',
            'Jainism: nonviolence and many viewpoints',
            'Asian religions in the United States',
          ],
        },
      },
      { say: 'Sikhism began in Punjab with Guru Nanak, born in 1469. He taught one God, Ik Onkar, and that all people are equal before God. He rejected caste.' },
      {
        say: 'Nanak’s rule of life had three parts: remember God, earn an honest living, and share with others. Ten human Gurus followed him.',
        board: {
          title: 'Sikh basics',
          lines: [
            'Guru Nanak (born 1469); ten human Gurus',
            'Ik Onkar: one God · naam japna, kirat karni, vand chakna',
            '1699: Guru Gobind Singh founds the Khalsa',
            'After him, the Guru Granth Sahib is the eternal Guru',
          ],
        },
      },
      { say: 'In 1699 the tenth Guru founded the Khalsa, a community of committed Sikhs. Its members wear five Ks, including uncut hair and a small sword.' },
      { say: 'The tenth Guru declared that after him the scripture, the Guru Granth Sahib, would be the living Guru, honored as a teacher is.' },
      {
        lab: {
          title: 'The Guru Granth Sahib and the langar',
          at: 1,
          intro: 'Come to the sacred shelf. Imani has a study replica of the Guru Granth Sahib, resting on a seat of honor. Notice how it is treated.',
          steps: [
            {
              do: 'Look at the seat',
              see: 'The book rests on a raised platform under a canopy, on cushions. Visitors cover their heads, remove shoes and bow. An attendant waves a whisk, a chaur, over the book, as was done for a king.',
            },
            {
              do: 'Ask why the honors',
              ask: 'Why is the book treated like a royal teacher?',
              replies: ['It is the oldest book in India', 'Sikhs regard it as their living Guru', 'Only priests may read it'],
              right: 1,
              why: 'The tenth Guru named the scripture as the eternal Guru, so it receives the respect owed to a teacher. Anyone, not only priests, may read it.',
            },
            {
              do: 'Visit the langar',
              see: 'Imani describes the gurdwara’s kitchen, open to everyone. Volunteers cook and serve free vegetarian meals, and all sit on the floor together, whatever their religion, wealth or caste.',
            },
            {
              do: 'Ask what langar teaches',
              ask: 'What idea does the langar put into practice?',
              replies: ['Fasting', 'Profit from donations', 'Equality: all people eat together as equals'],
              right: 2,
              why: 'Sitting in a row on the floor puts Nanak’s teaching into practice. Langar is also the Sikh idea of service, sharing what one has.',
            },
          ],
          record: 'In your own words: how does eating together say something that words alone cannot?',
          after: 'The Golden Temple at Amritsar serves tens of thousands a day. Visitors of any faith are welcome in a gurdwara.',
        },
      },
      { say: 'About 25 million Sikhs live in the world, most in Punjab, India. Sikh men often wear a turban, a sign of faith and honor. Women may wear one as well.' },
      {
        say: 'Jainism is also from India. Mahavira, its great teacher, lived about when the Buddha did. Its central rule is ahimsa: no harm to any living being.',
        board: {
          title: 'Jainism',
          lines: [
            'Mahavira: 24th tirthankara, “ford-maker”',
            'ahimsa: no harm to any living being',
            'Five vows: nonviolence, truth, no stealing, chastity…',
            'anekantavada: truth has many sides',
          ],
        },
      },
      { say: 'Jains are strict vegetarians. Many avoid root vegetables, which kill the whole plant. Some monks sweep the path so they do not step on an insect.' },
      { say: 'Anekantavada: truth has many sides. In the famous story, blind men each touch part of an elephant and describe it as different things.' },
      {
        check: {
          ask: 'A Jain friend gently moves a spider outside rather than killing it. Which idea is that?',
          replies: ['Langar', 'Filial piety', 'Ahimsa, nonviolence', 'Wu wei'],
          right: 2,
          why: 'Ahimsa, not harming any living being, is central to Jainism. Jains hold that the same kind of soul lives in animals and people.',
        },
      },
      { say: 'Now America. Chinese immigrants came to California from the 1850s and built temples. Japanese immigrants built Buddhist temples in Hawaii.' },
      { say: 'In 1893 the World’s Parliament of Religions in Chicago brought Asian speakers, such as the Hindu teacher Swami Vivekananda, to a large audience.' },
      { say: 'Sikh farmers and workers were in California by about 1900. They built a gurdwara in Stockton in 1912. Laws then limited Asian immigration.' },
      {
        say: 'The big change came in 1965, when a new immigration law ended the old national quotas. Hindu, Sikh, Buddhist and Jain communities grew fast.',
        board: {
          title: 'Asian religions in the U.S.',
          lines: [
            '1850s: Chinese temples in California',
            '1893: Parliament of Religions, Chicago',
            '1912: a gurdwara built in Stockton, California',
            '1965: new immigration law; communities grow',
          ],
        },
      },
      { say: 'Hindus and Buddhists are each about one percent of U.S. adults. Mindfulness, from Buddhist meditation, is taught in hospitals and schools.' },
      {
        check: {
          ask: 'Why do many visitors say a Sikh gurdwara feels welcoming to people of any faith?',
          replies: ['Anyone may enter, cover the head, and eat in the langar as an equal', 'Only Sikhs may enter', 'Visitors must convert first', 'It charges no fee but admits only locals'],
          right: 0,
          why: 'Gurdwaras welcome all visitors. The courtesies are simple: remove shoes, cover the head, and sit with everyone for the meal.',
        },
      },
      {
        code: {
          title: 'Explain langar to a friend',
          kind: 'write',
          prompt: 'In three or four sentences, explain to a friend what a Sikh langar is and what it teaches. Attribute the beliefs to Sikhs.',
          starter: 'Langar is free food.',
          tests: [
            { name: 'Names the langar', uses: 'langar', flags: 'i' },
            { name: 'Names Sikhs, attributing the belief', uses: 'sikh', flags: 'i' },
            { name: 'Says it is free and open to all', uses: 'free|everyone|anyone|all people|any(one)?|every visitor', flags: 'i' },
            { name: 'Names the idea it teaches', uses: 'equal|equality|service|sharing|share|caste', flags: 'i' },
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: '30 to 85 words', words: [30, 85] },
          ],
          hints: [
            'Say what it is: a community kitchen at a gurdwara that serves a free vegetarian meal. Then who may come: everyone.',
            'Then what Sikhs say it teaches: equality, because everyone sits together on the floor, and service, sharing what one has.',
          ],
          solution: 'A langar is the free community kitchen of a Sikh gurdwara, where volunteers serve a vegetarian meal to everyone who comes. Sikhs believe all people are equal before God, so visitors of every religion and background sit and eat together on the floor. It is also a way of putting the Sikh teaching of service and sharing into practice.',
          review: 'A good answer describes langar as a free meal open to all, attributes the beliefs to Sikhs, and names equality and service as what it expresses.',
          after: 'A plain description and a plain attribution. That is the tone to use with every faith.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why did Asian religions grow in the U.S. after 1965?',
          look: ['immigration', 'law', 'quotas', 'communities'],
          model: 'A new immigration law in 1965 ended national-origin quotas, so many more people came from India, East Asia and Southeast Asia. They built temples, gurdwaras and centers, and their traditions became a visible part of American life.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Sikhism began with Guru Nanak: one God, equality and honest work; the Guru Granth Sahib is the eternal Guru, and the langar feeds everyone.',
      'Jainism centers on ahimsa, nonviolence to every living being, and on anekantavada, the idea that truth has many sides.',
      'Asian religions came to the U.S. with 1800s immigrants and grew sharply after the 1965 law; their practices are now part of U.S. life.',
    ],
    words: [
      { term: 'Ik Onkar', means: '“one God,” the opening of Sikh scripture' },
      { term: 'langar', means: 'the free community kitchen of a gurdwara' },
      { term: 'gurdwara', means: 'a Sikh house of worship, “door of the Guru”' },
      { term: 'ahimsa', means: 'nonviolence, the first rule of Jainism' },
      { term: 'anekantavada', means: 'the Jain idea that truth has many sides' },
      { term: 'Khalsa', means: 'the community of committed Sikhs founded in 1699' },
    ],
    homework: {
      deed: 'Look up a gurdwara, temple or Buddhist center near you and read its visitor page',
      how: 'Search for a gurdwara, Hindu temple, Jain center or Buddhist center within an hour of you. Read its visitor etiquette page. Write what you would wear, how you would behave, and one thing you would hope to learn. Visit if you wish, with the community’s welcome. About fifteen minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which text is a poem within the Mahabharata, in which Krishna advises Arjuna before a battle?',
    replies: ['The Rig Veda', 'The Ramayana', 'The Daodejing', 'The Bhagavad Gita'],
    right: 3,
    why: 'The Gita is a 700-verse poem set in the epic. The Rig Veda is the oldest collection of hymns, and the Ramayana is a separate epic about Rama.',
  },
  {
    ask: 'A man gives his time to a clinic every week and does not care whether anyone thanks him. Which Hindu path is closest?',
    replies: ['Bhakti yoga', 'Karma yoga', 'Jnana yoga', 'Raja yoga'],
    right: 1,
    why: 'Karma yoga is selfless action, work done well without clinging to rewards. Bhakti is devotion, jnana is knowledge, and raja yoga is meditation.',
  },
  {
    ask: 'A devotee counts a mantra on a mala of 108 beads and completes 2 rounds. How many repetitions is that?',
    replies: ['108', '324', '216', '54'],
    right: 2,
    why: 'One round is 108, so two rounds are 2 × 108 = 216.',
  },
  {
    ask: 'Which pair correctly matches a Buddhist branch with a place where it is strong?',
    replies: ['Theravada in Tibet', 'Mahayana in Sri Lanka', 'Theravada in Thailand', 'Vajrayana in Japan'],
    right: 2,
    why: 'Theravada is strong in Sri Lanka, Thailand and Myanmar. Mahayana is the main style in China, Korea, Japan and Vietnam, and Vajrayana is the Tibetan style.',
  },
  {
    ask: 'Which ideal belongs most clearly to Mahayana Buddhism?',
    replies: ['The bodhisattva, who delays liberation to help all beings', 'The arhat as the only goal', 'The Khalsa soldier', 'The junzi scholar'],
    right: 0,
    why: 'The bodhisattva is Mahayana’s ideal. The arhat is Theravada’s, the Khalsa is Sikh, and the junzi is Confucian.',
  },
  {
    ask: 'In a Confucian view, what does filial piety ask of a grown child?',
    replies: ['Respect and care for parents and elders', 'Leave the family to seek enlightenment', 'Replace ritual with spontaneity', 'Wash at a shrine before entering'],
    right: 0,
    why: 'Xiao, filial piety, is respect and care for parents, one of the root virtues of Confucian ethics.',
  },
  {
    ask: 'A manager lets a team find its own pace rather than forcing a schedule, “like steering with the current.” Which idea does this echo?',
    replies: ['Li, ritual propriety', 'Ahimsa', 'Langar', 'Wu wei, acting in harmony with the flow'],
    right: 3,
    why: 'Wu wei is acting without forcing, in harmony with how things naturally unfold. It is not laziness.',
  },
  {
    ask: 'At a Shinto shrine, a visitor rinses their hands at a basin before approaching the main hall. What is this for?',
    replies: ['Symbolic purification before approaching the sacred', 'Paying an entry fee', 'Reading a sutra', 'Marking Diwali'],
    right: 0,
    why: 'Purity matters in Shinto, so visitors rinse hands and mouth before they approach. Shrines usually post instructions for visitors.',
  },
  {
    ask: 'Which two features of Sikh practice put the belief in equality into action?',
    replies: ['Fasting and silence', 'Pilgrimage and idols', 'Monasteries and vegetarian oaths', 'Langar, and rejecting caste'],
    right: 3,
    why: 'The langar feeds everyone as equals, and Guru Nanak rejected caste distinctions. Together they put equality into daily practice.',
  },
  {
    ask: 'Why did Asian religious communities in the U.S. grow so much after 1965?',
    replies: ['Missionaries from Asia arrived in the 1960s', 'A new immigration law ended national-origin quotas', 'The Constitution was amended', 'The 1893 Parliament of Religions was repeated'],
    right: 1,
    why: 'The 1965 immigration law opened the door to people from India, East Asia and Southeast Asia. Many founded temples, gurdwaras and centers.',
  },
];
