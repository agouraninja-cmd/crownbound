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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'rel203-5',
    title: 'Reading a sacred text with its context',
    minutes: 13,
    goals: [
      'Cite a line of the Analects or Daodejing so a stranger can find it',
      'Read a line for who speaks, to whom, and what surrounds it',
      'Spot where a popular quotation has been smoothed or shortened',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. In lesson 3 you met the Analects and the Daodejing. Now you read lines from them the way a scholar does.',
        board: {
          title: 'REL 203 · Lesson 5: Reading with context',
          lines: [
            'Find the line in a full translation',
            'Who speaks, and to whom?',
            'What comes just before and after?',
            'Name the translation you used',
          ],
        },
      },
      { say: 'Here is a real situation. A friend shares a poster: “A journey of a thousand miles begins with a single step. — Laozi.” Is it right?' },
      { say: 'It is close. The Daodejing, chapter 64, says a journey of a thousand li begins beneath one’s feet. A li is a distance, so “miles” is a loose swap.' },
      { say: 'The Daodejing has 81 short chapters, credited by tradition to Laozi. Scholars still debate who he was. A citation is simply “Daodejing 64.”' },
      {
        say: 'The Analects is cited by book and passage. “Analects 15:24” means book 15, passage 24. Numbering can differ by a line between translations.',
        board: {
          title: 'How to cite these texts',
          lines: [
            'Daodejing 64 = chapter 64 of 81',
            'Analects 15:24 = book 15, passage 24 (of 20 books)',
            'Gita 2:47 = chapter 2, verse 47',
            'Add the translation: “trans. ___”',
          ],
        },
      },
      { say: 'Practice line one: Analects 15:24. A student, Zigong, asks if there is one word to guide a whole life. Confucius answers: reciprocity.' },
      { say: 'Then he explains: what you do not want done to yourself, do not do to others. Notice the setting: a teacher answering a student’s question.' },
      {
        say: 'Put your reading into notes. Four short observations keep a line from floating free of its setting.',
        board: {
          title: 'Reading note: Analects 15:24',
          lines: [
            'Voice: Confucius answers his student Zigong',
            'Key word: shu, reciprocity or consideration',
            'Idea: judge your treatment of others by your own wishes',
            'Kind of text: a saying, recorded by followers',
          ],
        },
      },
      {
        check: {
          ask: 'A poster credits a line to “Laozi.” What is the best first step?',
          replies: ['Share it, since it sounds wise', 'Find it in a full translation by chapter number', 'Ask a friend what they think it means', 'Replace it with a Confucius quote'],
          right: 1,
          why: 'A real citation can be checked in a minute. Many posters smooth or shorten a line, so find the chapter and read what surrounds it.',
        },
      },
      { say: 'Line two: Daodejing 11. Thirty spokes meet in one hub, but the empty center makes the wheel useful. A clay pot is useful for its hollow.' },
      {
        say: 'Same method. Chapter 11 is not a rule of conduct like 15:24. It is a way of seeing: what seems like nothing does the work.',
        board: {
          title: 'Reading note: Daodejing 11',
          lines: [
            'Images: wheel hub, clay pot, a room with windows',
            'Idea: usefulness comes from the empty space',
            'Echoes the Daoist trust in what is quiet and unforced',
            'Kind of text: short verse, open to many readings',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the fairest one-line summary of Daodejing 11?',
          replies: ['Wheels are more important than pots', 'A useful thing depends on the empty space within it', 'Everyone should own thirty spokes', 'Emptiness means a life is wasted'],
          right: 1,
          why: 'The chapter’s images all point to the hollow center that makes a thing work. The other replies read in ideas the text does not say.',
        },
      },
      {
        lab: {
          title: 'Two cards, one line',
          at: 1,
          intro: 'Come to the sacred shelf. Imani has put out two study cards of Analects 15:24 from different English translations. We compare them.',
          steps: [
            {
              do: 'Read card A',
              see: 'Card A reads: “What you do not want done to yourself, do not do to others.”',
            },
            {
              do: 'Read card B',
              see: 'Card B reads: “Do not impose on others what you yourself do not desire.” Same line, different English.',
            },
            {
              do: 'Decide what to write in a report',
              ask: 'Which is the fairest way to quote it?',
              replies: ['Use the nicer English and say nothing', 'Quote one, name the translation, and note that another differs', 'Leave the line out, since translations differ'],
              right: 1,
              why: 'One sentence of care tells the reader the English is a reading of the original, not the original itself.',
            },
            {
              do: 'Look at the setting',
              ask: 'What does the setting tell you about the line?',
              replies: ['It answers a student’s question about one guiding word', 'It is a law Confucius wrote for rulers', 'It was added in modern times'],
              right: 0,
              why: 'In the Analects, Confucius often answers a student. Knowing who asked and why keeps a line from becoming a slogan.',
            },
          ],
          record: 'In your own words: what did a second translation add to your reading?',
          after: 'Good. A citation, a named translation, a setting: that is the whole method.',
        },
      },
      { say: 'Common mistakes: quoting a meme as if it were scripture, reading one line as the whole tradition, and treating a text as if it explains practice.' },
      { say: 'Texts tell what people read. For how people live, you also look at what they do: temples, festivals, family life. We practice that next.' },
      {
        solve: {
          title: 'Which half of the Daodejing?',
          prompt: 'The Daodejing has 81 chapters. Tradition puts chapters 1–37 in the first part, the Dao, and the rest in the second part, the De. How many chapters are in the second part?',
          answer: 44,
          unit: 'chapters',
          hints: ['The whole book is 81 chapters.', 'Subtract the 37 chapters of the first part: 81 − 37.'],
          solution: '81 − 37 = 44. Chapters 1–37 are the first part and chapters 38–81 the second, so 64 and 11 fall on different sides of the line.',
          after: 'Chapter 11 is in the first part and chapter 64 in the second. Now you can say where each lives.',
        },
      },
      { note: { prompt: 'Write a three-line reading note on one line from today: the citation, who speaks, and what it says.', example: 'Analects 15:24 (trans. noted). Confucius answers Zigong. Judge your treatment of others by your own wishes.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Cite by chapter or book and passage, name the translation, and find the line in a full text.',
      'Read who speaks, to whom, and what surrounds the line before you decide what it means.',
      'Popular quotations are often smoothed; check them against the text.',
    ],
    words: [
      { term: 'citation', means: 'a reference that lets a reader find the exact passage' },
      { term: 'translation', means: 'a version in another language; always one reading of the original' },
      { term: 'shu', means: 'reciprocity or consideration, in the Analects' },
      { term: 'li (distance)', means: 'a traditional Chinese unit of distance, about half a kilometer' },
      { term: 'context', means: 'the words and setting around a line' },
    ],
    homework: {
      deed: 'Find one quote credited to Laozi or Confucius and check it in a full text',
      how: '1. Pick a quote from a poster or social media credited to Laozi or Confucius. 2. Search for the chapter or book in a full translation online. 3. Write a note of four lines: the quote as posted, the real citation or “not found”, the nearest wording in the text, and the translation you used. Keep the note.',
      link: 'https://ctext.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'rel203-6',
    title: 'Reading a religious calendar',
    minutes: 12,
    goals: [
      'Tell solar, lunar and lunisolar calendars apart',
      'Say which festivals move from year to year and which hold a date',
      'Work out how far a lunar year falls behind a solar one',
    ],
    steps: [
      {
        say: 'Practice today is a skill you will use at work: reading a religious calendar. A teammate says, “I need Diwali off.” When is that?',
        board: {
          title: 'REL 203 · Lesson 6: The calendar',
          lines: [
            'Solar: follows the sun, about 365 days',
            'Lunar: follows the moon, about 354 days',
            'Lunisolar: moon months plus a leap month',
          ],
        },
      },
      { say: 'The answer is, it depends on the year. Diwali is not on a fixed date. It follows a lunisolar calendar, so you have to look it up.' },
      { say: 'A moon cycle lasts about 29.5 days. Twelve of them make 354 days, about 11 days short of the sun’s year of 365.' },
      { say: 'A purely lunar calendar, like the Islamic one, just lets the months drift. A lunisolar one adds an extra month every few years to catch up.' },
      {
        say: 'Hindu, Buddhist, Jain and traditional Chinese calendars are lunisolar. Here are festivals you will meet, with how each is set.',
        board: {
          title: 'Festivals and how they are set',
          lines: [
            'Diwali: new moon, usually October or November',
            'Vesak: full moon of about May (Buddha’s birth and awakening)',
            'Lunar New Year: a new moon, Jan 21 to Feb 20',
            'Vaisakhi: usually April 13 or 14, a fixed solar date',
            'Obon: mid-July or mid-August, by region in Japan',
          ],
        },
      },
      { say: 'Diwali lasts five days. Its main night is the new moon, with lamps, sweets and a prayer to Lakshmi. Jains and Sikhs keep it for their own reasons.' },
      { say: 'Vesak remembers the Buddha’s birth, awakening and passing for many Buddhists. Japan marks his birth separately, on April 8, as Hanamatsuri.' },
      {
        say: 'Lunar New Year falls between January 21 and February 20. Many Chinese, Korean and Vietnamese families mark it, with different names and customs.',
        board: {
          title: 'One festival, many names',
          lines: [
            'Chinese: Spring Festival, Chunjie',
            'Korean: Seollal',
            'Vietnamese: Tet',
            'Common: family meals, cleaning, ancestor offerings',
          ],
        },
      },
      { say: 'Vaisakhi remembers the founding of the Khalsa in 1699. Because it follows the solar year, it stays at about the same date.' },
      {
        check: {
          ask: 'Which festival is tied to a fixed solar date, usually April 13 or 14?',
          replies: ['Diwali', 'Vesak', 'Vaisakhi', 'Lunar New Year'],
          right: 2,
          why: 'Vaisakhi follows the solar calendar. Diwali, Vesak and Lunar New Year follow the moon, so their dates change every year.',
        },
      },
      {
        solve: {
          title: 'The lunar year',
          prompt: 'Take a lunar month as 29.5 days. How many days are in twelve of them?',
          answer: 354,
          unit: 'days',
          hints: ['Multiply 12 by 29.5.', '12 × 29 = 348, and 12 × 0.5 = 6.'],
          solution: '12 × 29.5 = 354 days. A solar year is about 365, so the lunar year runs about 11 days short.',
          after: 'That 11 days is why Ramadan travels through the seasons and why other calendars need leap months.',
        },
      },
      {
        lab: {
          title: 'Sorting three festival cards',
          at: 0,
          intro: 'Come to the demonstration table. Imani has laid out three festival cards. Sort each by how its date is set.',
          steps: [
            {
              do: 'Read the Diwali card',
              ask: 'Diwali falls on a new moon around October or November. Will it be the same date next year?',
              replies: ['Yes, always the same date', 'No, it moves, so look up this year’s date', 'Only in leap years'],
              right: 1,
              why: 'A moon-based date shifts against the solar calendar. A manager planning around it checks the community’s own calendar each year.',
            },
            {
              do: 'Read the Vaisakhi card',
              ask: 'Vaisakhi is usually April 13 or 14. Why does it hold its date?',
              replies: ['It follows the solar year', 'It follows the moon', 'It has no date'],
              right: 0,
              why: 'It follows the solar calendar, so it lands within a day of the same date each year.',
            },
            {
              do: 'Read the Lunar New Year card',
              see: 'The card says: second new moon after the winter solstice, between January 21 and February 20. Imani adds that Korea and Vietnam keep it too, under other names.',
            },
          ],
          record: 'In your own words: what would you do if a coworker asked for a festival day off?',
          after: 'Good. The skill is not memorizing dates. It is knowing how a date is set and where to check.',
        },
      },
      {
        say: 'A lunisolar calendar fits 235 lunar months into 19 solar years. That is how the leap months are scheduled.',
        board: {
          title: 'The 19-year pattern',
          lines: [
            '19 solar years = 235 lunar months',
            '19 ordinary years = 19 × 12 months',
            'The difference is the number of leap months',
          ],
        },
      },
      {
        solve: {
          title: 'Counting leap months',
          prompt: '19 solar years hold 235 lunar months. 19 ordinary years of 12 months make how many months, and so how many leap months must be added? Type the number of leap months.',
          answer: 7,
          unit: 'leap months',
          hints: ['19 × 12 = 228.', 'Subtract 228 from 235.'],
          solution: '19 × 12 = 228 months. 235 − 228 = 7 leap months in 19 years, which is why some years have thirteen months.',
        },
      },
      { say: 'Mistakes to avoid: assuming one date for every community, calling Lunar New Year “Chinese” only, and trusting a calendar that gives no source.' },
      {
        check: {
          ask: 'A coworker asks for Vesak off. What is the best step?',
          replies: ['Pick the first Sunday in May', 'Ask which tradition, then check the community’s calendar for this year', 'Refuse, since the date moves', 'Assume it is the same as Easter'],
          right: 1,
          why: 'Vesak is kept on different days in different countries and traditions. Ask, then check a calendar the community itself publishes.',
        },
      },
      { say: 'A work habit: put a festival in your calendar as “check date,” and set a reminder a month ahead so the real date is confirmed in time.' },
      { note: { prompt: 'Write one festival, how its date is set, and where you would check this year’s date.', example: 'Diwali: a new moon in autumn. I would check a local temple’s calendar.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A lunar year is about 354 days; a solar year about 365; a lunisolar calendar adds a leap month to keep pace.',
      'Diwali, Vesak and Lunar New Year move each year; Vaisakhi holds its date.',
      'At work, ask which tradition and check the community’s own calendar for this year.',
    ],
    words: [
      { term: 'lunar', means: 'following the moon’s cycle of about 29.5 days' },
      { term: 'solar', means: 'following the sun’s year of about 365 days' },
      { term: 'lunisolar', means: 'moon months with a leap month added to match the sun' },
      { term: 'Diwali', means: 'festival of lights, kept by Hindus, Jains and Sikhs' },
      { term: 'Vesak', means: 'a May full moon, marking the Buddha’s birth, awakening and passing for many' },
      { term: 'Vaisakhi', means: 'Sikh festival of the Khalsa’s founding' },
    ],
    homework: {
      deed: 'Make a one-page calendar of five Asian festivals for the coming year',
      how: '1. Choose five festivals from lessons 1–6. 2. For each, look up the dates for the coming year on a temple, gurdwara or cultural center calendar. 3. Write the date, the community, and one sentence on how its date is set. 4. Note your source for each date. Keep the page.',
      link: 'https://pluralism.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'rel203-7',
    title: 'Comparing traditions fairly',
    minutes: 13,
    goals: [
      'Compare Hindu, Buddhist and Jain ideas of karma on the same questions',
      'Avoid the usual traps: ranking, mixing traditions and false equals',
      'Write a short fair comparison',
    ],
    steps: [
      {
        say: 'Today’s skill is comparing traditions fairly. People do it all the time: in class, at work, over dinner. Done badly, it shortchanges everyone.',
        board: {
          title: 'REL 203 · Lesson 7: Fair comparison',
          lines: [
            'Ask the same questions of each tradition',
            'Use each one’s own words',
            'Compare, do not rank',
          ],
        },
      },
      { say: 'Take one word that sounds the same in three traditions: karma. The word is shared, but the meaning is not.' },
      { say: 'In many Hindu traditions, karma is action and its results. A self, atman, is reborn until liberation, moksha, and dharma guides how to act.' },
      { say: 'In Buddhism there is no permanent self, anatta. Karma is intentional action. Rebirth continues without a soul traveling. The goal is nirvana.' },
      { say: 'In Jainism, karma is a subtle kind of matter that clings to the soul, the jiva. Nonviolence and discipline help shed it, toward liberation.' },
      {
        say: 'To compare fairly, use one grid. Same questions for each tradition.',
        board: {
          title: 'A comparison grid',
          lines: [
            'Hindu: self is atman; goal moksha; many paths',
            'Buddhist: no permanent self; goal nirvana; Eightfold Path',
            'Jain: self is jiva; karma is matter; goal liberation; ahimsa',
            'Same question each time: self, karma, goal, path',
          ],
        },
      },
      {
        check: {
          ask: 'Which statement about karma is fair to all three traditions?',
          replies: ['Karma means the same in each', 'The word is shared, but each tradition explains it differently', 'Only Hindus believe in karma', 'Karma is just another word for fate'],
          right: 1,
          why: 'Hindus, Buddhists and Jains all use the word, with different ideas of self and of how karma works. Karma is also not fate: it is about action and its results.',
        },
      },
      {
        say: 'Now the traps. First, ranking: saying one tradition is higher or more advanced. A scholar describes, she does not grade.',
        board: {
          title: 'Four traps',
          lines: [
            'Ranking: higher, purer, more advanced',
            'Merging: treating three traditions as one',
            'False equals: “it is all the same underneath”',
            'Loaded words: idol worship, pagan, cult',
          ],
        },
      },
      { say: 'Second, treating them as one. Buddhism and Jainism both arose in the same world as Hindu traditions, but they are distinct religions.' },
      { say: 'Third, false equals. “Everyone worships the same God” is a kind thought, but it erases what each tradition really says.' },
      { say: 'Fourth, loaded words. “Idol worship” and “pagan” offend many people they describe. “Honoring an image” or “devotion to a deity” is accurate.' },
      {
        say: 'Put it together in a short comparison. Each sentence should name a tradition, use its own words, and show one difference.',
        board: {
          title: 'A fair comparison, in a pattern',
          lines: [
            'Sentence 1: what the traditions share',
            'Sentence 2: how the first explains it',
            'Sentence 3: how the second explains it',
            'Avoid: better, worse, truer, primitive',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence is the most fair?',
          replies: ['Buddhism is a purer form of Hinduism', 'Hindus have many gods, while Buddhists are more rational', 'Both speak of karma; Hindus tie it to atman, Buddhists teach no permanent self', 'All religions teach exactly the same thing'],
          right: 2,
          why: 'It names a shared word, gives each tradition its own view, and ranks nothing. The others rank, or erase differences.',
        },
      },
      {
        code: {
          title: 'Write a fair comparison',
          kind: 'write',
          prompt: 'In three or four sentences, compare how Hindu and Buddhist traditions understand the self. Name atman and say Buddhists teach no permanent self. Do not rank them.',
          starter: 'Buddhists are wiser about the self than Hindus.',
          tests: [
            { name: 'Between 35 and 90 words', words: [35, 90] },
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Names atman', uses: 'atman', flags: 'i' },
            { name: 'Says Buddhists teach no permanent self', uses: 'no (permanent )?self|anatta|not a permanent self', flags: 'i' },
            { name: 'Shows a contrast with a word like while or whereas', uses: '\\b(while|whereas|but|however)\\b', flags: 'i' },
            { name: 'Does not rank them', lacks: 'wiser|better|truer|primitive|superior|purer', flags: 'i' },
          ],
          hints: [
            'First sentence: both traditions ask what the self is.',
            'Use “while” or “whereas” to show the difference between atman and no permanent self.',
          ],
          solution: 'Hindu and Buddhist traditions both ask what a person really is. Many Hindu traditions teach that the self, atman, is real and one with ultimate reality, Brahman. Buddhist traditions, by contrast, teach anatta, no permanent self, while still speaking of karma and rebirth. The two views differ, and each shapes its own path to liberation.',
          review: 'Look for the two views in each tradition’s own terms, a clear contrast, and no ranking.',
          after: 'That is a fair comparison: shared question, two views, no grading.',
        },
      },
      { say: 'A last habit: when you can, check how a community describes itself, on its own website, and quote that, not a stranger’s summary.' },
      { explain: { ask: 'Explain in your own words why “karma” cannot be compared by one definition.', look: ['same word', 'different', 'self', 'atman', 'anatta', 'jiva'], model: 'The word karma appears in Hindu, Buddhist and Jain traditions, but each ties it to a different idea of the self and of how liberation works, so you compare on the same questions, not by one definition.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Compare on the same questions for each tradition: self, karma, goal, path.',
      'Karma is shared as a word but differs: atman in Hindu thought, no permanent self in Buddhism, karma as matter in Jainism.',
      'Avoid ranking, merging traditions, false equals and loaded words like “idol worship.”',
    ],
    words: [
      { term: 'anatta', means: 'no permanent self, a core Buddhist teaching' },
      { term: 'jiva', means: 'the soul in Jainism' },
      { term: 'moksha', means: 'liberation from the cycle of rebirth' },
      { term: 'nirvana', means: 'the end of craving and suffering in Buddhism' },
      { term: 'comparison grid', means: 'one set of questions asked of every tradition' },
    ],
    homework: {
      deed: 'Fill in a comparison grid for two traditions and write a four-sentence summary',
      how: '1. Draw a grid with rows: the self, karma, the goal, the main practice. 2. Fill in two traditions from this unit, using the lessons and one outside source. 3. Write a four-sentence summary that names a shared question and a difference, with no ranking. 4. Note your sources. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'rel203-8',
    title: 'Checking a claim about a tradition',
    minutes: 12,
    goals: [
      'Sort sources into primary, scholarly and advocacy',
      'Test a claim against two reliable sources',
      'Correct a mistaken claim politely',
    ],
    steps: [
      {
        say: 'Your skill today is fact-checking. Claims about religion fly around online, and many are wrong. Here is how to test one.',
        board: {
          title: 'REL 203 · Lesson 8: Checking a claim',
          lines: [
            'Find the claim’s exact words',
            'Check two reliable sources',
            'Ask what the community says of itself',
            'Correct kindly, with a source',
          ],
        },
      },
      { say: 'Start with the kinds of sources. A primary source is the tradition’s own text or voice: a scripture, a temple’s page, a teacher’s talk.' },
      { say: 'A scholarly source is a reference work or a university author who studied it. An advocacy source argues for or against, so read it with care.' },
      {
        say: 'Use two reliable sources, ideally one of each kind, before you trust a claim. If they disagree, say so.',
        board: {
          title: 'Kinds of sources',
          lines: [
            'Primary: scripture, a community’s own website or leaders',
            'Scholarly: encyclopedia, university press, a named expert',
            'Advocacy: a group arguing for or against; handle with care',
            'Social post or meme: a lead to check, never proof',
          ],
        },
      },
      {
        check: {
          ask: 'A temple’s own web page explains its festival. What kind of source is it?',
          replies: ['Primary, for how that community describes itself', 'Scholarly, for the whole tradition', 'Advocacy against the religion', 'A meme'],
          right: 0,
          why: 'It is the community speaking for itself, which is a primary source about that community. It does not speak for every temple in the tradition.',
        },
      },
      { say: 'Watch the small words. “Some Buddhists” and “Buddhists” are different claims. All, always and never are warning signs.' },
      { say: 'Check who wrote a page and when. A page with no author, no date and no sources gives you nothing to stand on.' },
      { say: 'If you cannot confirm a claim, say so: “I could not confirm that.” That is an honest answer, and better than a confident guess.' },
      {
        say: 'Now practice with four common claims. Each sounds plausible. Imani has them on cards at the sacred shelf.',
        board: {
          title: 'Four claims to test',
          lines: [
            'Sikhism is a branch of Hinduism or Islam',
            'Buddhists worship the Buddha as a creator god',
            'Daoism is just a philosophy',
            'Shinto has a founder and one scripture',
          ],
        },
      },
      {
        lab: {
          title: 'Four claims on cards',
          at: 1,
          intro: 'Come to the sacred shelf. Imani has four claim cards. For each, you will say what is wrong or what is fair.',
          steps: [
            {
              do: 'Read card one',
              ask: '“Sikhism is a branch of Hinduism or Islam.” What is fair to say?',
              replies: ['It is true, since it began in India', 'Sikhism is its own religion, begun by Guru Nanak', 'It is a Buddhist school'],
              right: 1,
              why: 'Sikhs follow Guru Nanak and nine later Gurus, and now the Guru Granth Sahib. Sikhism is a distinct religion with its own scripture and community.',
            },
            {
              do: 'Read card two',
              ask: '“Buddhists worship the Buddha as a creator god.” What is the better statement?',
              replies: ['It is true for all Buddhists', 'Most Buddhists honor the Buddha as a teacher, not as a creator', 'Buddhists have no images at all'],
              right: 1,
              why: 'Buddhists bow to and honor the Buddha, but he is generally taught as an awakened teacher, not a creator of the world.',
            },
            {
              do: 'Read card three',
              ask: '“Daoism is just a philosophy, not a religion.” What does the tradition show?',
              replies: ['There are Daoist temples, priests and rituals as well as the texts', 'It has no texts', 'It is only a martial art'],
              right: 0,
              why: 'Philosophical Daoism and religious Daoism both exist. Temples, priests, ritual and festivals are living Daoist practice.',
            },
            {
              do: 'Read card four',
              see: '“Shinto has a founder and a single scripture.” Imani turns the card over: it has neither. Its old chronicles, the Kojiki and Nihon Shoki, record myths and history, but they are not a creed.',
            },
          ],
          record: 'In your own words: which claim sounded most believable, and what made it wrong?',
          after: 'Plausible and true are not the same. The habit is to check before you pass a claim on.',
        },
      },
      { say: 'Ask what a community says about itself. Remember that communities differ: two temples of one tradition may keep a festival differently.' },
      { say: 'When you correct someone, aim to help. Open with what is right in their claim, give the fuller fact, and add one source.' },
      { say: 'Do not shame. People repeat mistakes they were taught. A friendly correction keeps the conversation open and the next fact welcome.' },
      {
        say: 'Here is a pattern for a short correction, three sentences.',
        board: {
          title: 'A kind correction',
          lines: [
            '1. Thanks, and what is true in the claim',
            '2. The fuller fact, in the tradition’s own terms',
            '3. A source they can open',
          ],
        },
      },
      {
        code: {
          title: 'Correct a claim kindly',
          kind: 'write',
          prompt: 'A coworker says, “Sikhs are basically Hindus who wear turbans.” Write a short, kind reply of three or four sentences. Say Sikhism is its own religion, begun by Guru Nanak, and offer a source to look at.',
          starter: 'That is wrong.',
          tests: [
            { name: 'Between 30 and 90 words', words: [30, 90] },
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Says Sikhism is its own or a separate religion', uses: 'own religion|separate religion|distinct religion|different religion|independent religion', flags: 'i' },
            { name: 'Names Guru Nanak', uses: 'guru nanak', flags: 'i' },
            { name: 'Offers a source', uses: 'source|website|gurdwara|encyclopedia|article|page', flags: 'i' },
            { name: 'Does not sneer', lacks: 'stupid|ignorant|idiot|dumb|wrong\\.', flags: 'i' },
          ],
          hints: [
            'Begin with something friendly: thanks, or that it is a common mix-up.',
            'Say what Sikhs follow: Guru Nanak and the Gurus after him, and the Guru Granth Sahib. Close with where to read more.',
          ],
          solution: 'Thanks for raising it. Many people mix this up, since Sikhism began in the same region as Hindu traditions. Sikhism is its own religion, begun by Guru Nanak, and Sikhs follow ten human Gurus and now the Guru Granth Sahib. A local gurdwara’s visitor page explains it well, and I can send you the link.',
          review: 'Look for a friendly tone, the correct fact in the tradition’s own terms, and a source to open.',
          after: 'Short, kind and sourced. That correction keeps a door open.',
        },
      },
      {
        check: {
          ask: 'Two reliable sources disagree on a date. What do you do?',
          replies: ['Choose the one you like', 'Say that sources differ and give both', 'Drop the date and the claim', 'Trust the newer one'],
          right: 1,
          why: 'Honest reports show the disagreement. Many early dates in religious history are estimates, and saying so is accurate, not weak.',
        },
      },
      { note: { prompt: 'Write one claim you have heard about an Asian tradition, then how you would check it with two sources.', example: 'Claim: Shinto has one holy book. Check: a shrine association page and an encyclopedia.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Test a claim with two reliable sources, and say what kind each is: primary, scholarly or advocacy.',
      'Plausible is not the same as true. Sikhism, Buddhism, Daoism and Shinto are each often misdescribed.',
      'Correct kindly: thanks, the fuller fact in the tradition’s own terms, and a source.',
    ],
    words: [
      { term: 'primary source', means: 'a tradition’s own text or voice' },
      { term: 'scholarly source', means: 'a reference or university work by a named expert' },
      { term: 'advocacy', means: 'writing that argues for or against something' },
      { term: 'Kojiki', means: 'Japan’s oldest chronicle, recording myths and early history' },
      { term: 'claim', means: 'a statement that can be checked' },
    ],
    homework: {
      deed: 'Fact-check one claim about an Asian religion and send a kind correction or note',
      how: '1. Find a claim about an Asian religion from a post, article or conversation. 2. Check it against two reliable sources, one a primary source from a community’s own page. 3. Write a three-sentence note: the claim, the fuller fact, the sources. 4. If it is safe and kind, send it to the person; otherwise keep it in a file.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'rel203-9',
    title: 'At the museum: cataloging and labeling an object',
    minutes: 14,
    goals: [
      'Fill in a catalog record for a religious object',
      'Write a short, respectful label of 50 to 75 words',
      'Raise provenance and respect questions with a curator',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Today you work like a museum volunteer. A family has donated a string of prayer beads, and you must record it and label it.',
        board: {
          title: 'REL 203 · Lesson 9: At the museum',
          lines: [
            'The case: a donated mala, a gift from a family',
            'Job 1: the catalog record',
            'Job 2: the label for visitors',
            'Job 3: questions for the curator',
          ],
        },
      },
      { say: 'Museums keep a record for every object, in a spreadsheet such as Excel or Google Sheets or in collections software. The fields are standard.' },
      {
        say: 'Here are the fields you will fill. Record only what you can see or what a source tells you, and mark anything unsure.',
        board: {
          title: 'A catalog record',
          lines: [
            'Object number and name: “mala,” prayer beads',
            'Culture or place; date (or “unknown”)',
            'Materials and size: count the beads',
            'Credit line: who gave it, and when',
            'Provenance: the object’s history of owners',
          ],
        },
      },
      { say: 'A good record lets someone who has never seen the object find it and understand it years from now.' },
      { say: 'Provenance is the object’s history of ownership. Museums ask because looted antiquities are a real problem, and a clean history protects everyone.' },
      { say: 'A donor’s story is a lead, not proof. Write it down as “donor’s account,” not as fact. If you cannot confirm a date, write “unknown.”' },
      {
        check: {
          ask: 'The donor says the beads were bought in a market in the 1970s. How do you record that?',
          replies: ['As verified fact', 'As the donor’s account, not yet verified', 'Leave provenance blank', 'Change the date to the 1970s'],
          right: 1,
          why: 'A museum record separates what is known from what someone says. Writing “donor’s account” keeps the record honest and lets the curator check it.',
        },
      },
      { say: 'Now the label. A visitor reads it standing up, in a few seconds. Many museums aim for 50 to 75 words.' },
      {
        say: 'Use a simple recipe: say what it is, what it does, and one detail to notice. Plain words, short sentences.',
        board: {
          title: 'A label in three moves',
          lines: [
            '1. What it is: “Mala, prayer beads”',
            '2. What it is used for, and by whom',
            '3. One thing to notice: 108 beads, a guru bead, a tassel',
            'Target: 50 to 75 words',
          ],
        },
      },
      { say: 'Choose words with care. Avoid exotic, strange, primitive and idol. A mala is a tool of prayer for real, living people.' },
      { say: 'Use the tradition’s own terms and explain them: “mantra, a sacred phrase,” “japa, repeating it.” Do not claim more than you know.' },
      {
        say: 'Ethics. Professional codes, such as the one from the American Alliance of Museums, ask museums to treat sacred objects with respect.',
        board: {
          title: 'Respect rules',
          lines: [
            'Ask the community when you are unsure',
            'Do not set sacred objects on the floor',
            'Do not use sacred objects as decoration',
            'Say if an object is a replica',
          ],
        },
      },
      {
        lab: {
          title: 'Cataloging the mala',
          at: 2,
          intro: 'Come to the prayer case. Imani has a replica mala to record, with the donor’s note beside it. Fill the record step by step.',
          steps: [
            {
              do: 'Count and measure',
              see: 'You count 108 beads and one larger bead with a tassel. The beads are wood. You write “108 + 1 guru bead; wood; tassel.”',
            },
            {
              do: 'Choose the culture field',
              ask: 'Which entry for culture is best?',
              replies: ['Eastern, exotic', 'South Asia; used in Hindu and Buddhist practice', 'Pagan'],
              right: 1,
              why: 'Name a region and the traditions that use it. Words like “exotic” judge instead of describe.',
            },
            {
              do: 'Read the donor’s note',
              ask: 'The note says “blessed by a teacher.” What do you record?',
              replies: ['Blessed by a teacher, as the donor’s account', 'Sacred relic of a saint', 'Nothing at all'],
              right: 0,
              why: 'Record it as the donor’s account. You cannot confirm the blessing, and you should not claim more than the note says.',
            },
            {
              do: 'Write the handling note',
              see: 'You add: “Handle with clean hands. Do not place on the floor. Display with a card saying it is used for prayer.” Imani nods.',
            },
          ],
          record: 'In your own words: what is one thing in the record you could not confirm?',
          after: 'A clear record is the base of a good label. Next: the label itself.',
        },
      },
      {
        code: {
          title: 'Write the label',
          kind: 'write',
          prompt: 'Write a museum label for the mala in 50 to 75 words. Say what it is, how it is used, and one detail to notice (108 beads). Do not use exotic, strange, primitive or idol.',
          starter: 'A strange string of beads from the East.',
          tests: [
            { name: 'Between 45 and 85 words', words: [45, 85] },
            { name: 'Three to six sentences', sentences: [3, 6] },
            { name: 'Names the mala', uses: 'mala', flags: 'i' },
            { name: 'Mentions 108 beads', uses: '108' },
            { name: 'Says how it is used', uses: 'count|repeat|mantra|prayer', flags: 'i' },
            { name: 'Avoids loaded words', lacks: 'exotic|strange|primitive|idol|weird|pagan', flags: 'i' },
          ],
          hints: [
            'Begin with the name and what it is: “Mala, prayer beads.”',
            'Say how a person uses it: one bead for each repetition of a mantra, then turning back at the larger guru bead.',
          ],
          solution: 'Mala, prayer beads. This string of 108 beads, with one larger guru bead and a tassel, is used by many Hindus and Buddhists to count a repeated prayer, or mantra. The person moves one bead for each repetition and turns back at the guru bead. Other traditions use beads, too. This is a replica made for study.',
          review: 'Look for plain words, the use told fairly, 108 noted, and no loaded words.',
          after: 'That is a label a visitor can read in ten seconds and learn from.',
        },
      },
      { say: 'Finally, tell the curator. A short email with two or three questions is a normal handoff. Sort the facts from the questions.' },
      {
        check: {
          ask: 'Which belongs in your email to the curator as a question?',
          replies: ['The count of 108 beads', 'The wood the beads are made of', 'Whether the donor’s account of the object’s history can be verified', 'The size of the tassel'],
          right: 2,
          why: 'Counts, materials and measurements are facts you recorded. The history of ownership is what the curator may need to confirm.',
        },
      },
      { note: { prompt: 'Write two questions you would ask the curator about this object before it goes on display.', example: 'Can we confirm where the donor bought it? Should a Buddhist teacher review the label?' } },
      { pause: PAUSE },
    ],
    recap: [
      'A catalog record separates what you can see from what a donor says, and marks anything unverified.',
      'A label of 50 to 75 words says what it is, how it is used, and one detail, in plain respectful words.',
      'Raise provenance and respect questions with the curator before display.',
    ],
    words: [
      { term: 'catalog record', means: 'a museum’s standard entry describing one object' },
      { term: 'provenance', means: 'the history of an object’s ownership' },
      { term: 'credit line', means: 'the line saying who gave an object to the museum' },
      { term: 'label', means: 'the short text visitors read beside an object' },
      { term: 'replica', means: 'a copy made for study or display' },
    ],
    homework: {
      deed: 'Catalog and label one ceremonial object from a museum site or your home',
      how: '1. Choose an object: prayer beads, a lamp, a figure, or a piece on a museum’s website. 2. In a spreadsheet, fill the fields: name, culture or place, date or “unknown,” materials, size, source. 3. Write a 50 to 75 word label in plain words. 4. Write two questions you would ask a curator. Keep the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'rel203-10',
    title: 'At work: requests for religious accommodation',
    minutes: 14,
    goals: [
      'Handle a request tied to a festival, dress or food with care',
      'Say what an employer in the U.S. is asked to do and where HR comes in',
      'Write a clear, respectful reply to an employee',
    ],
    steps: [
      {
        say: 'Today you are a team lead at a company with forty employees. Three requests arrive in a week. Handling them well is a real workplace skill.',
        board: {
          title: 'REL 203 · Lesson 10: At work',
          lines: [
            'Priya asks for the day of Diwali off',
            'Harpreet wears a turban and uncut hair at work',
            'Meera, a Jain, is coming to the team lunch',
          ],
        },
      },
      { say: 'First, the frame. In the U.S., the Civil Rights Act of 1964 requires employers with 15 or more workers to reasonably accommodate sincere belief.' },
      { say: 'An employer may decline only for undue hardship. In 2023 the Supreme Court said that means substantial increased costs, a higher bar than before.' },
      {
        say: 'You are not a lawyer, and this is not legal advice. As a lead you listen, record and bring in HR early. Some states add protections: check yours.',
        board: {
          title: 'The frame, in plain words',
          lines: [
            'U.S. law: reasonable accommodation of sincere belief',
            'Limit: undue hardship, a high bar since 2023',
            'Your role: listen, record, bring in HR',
            'Check your state and your company policy',
          ],
        },
      },
      { say: 'The first rule is to ask, not assume. A name or a look tells you nothing about a person’s practice. Ask, “What would help?”' },
      { say: 'Do not quiz anyone about their beliefs. HR may ask for details when needed to arrange something. A manager’s curiosity is not a reason.' },
      {
        say: 'Tools: a shared team calendar, a simple request log in a spreadsheet, a multifaith calendar for dates, and your company’s HR form.',
        board: {
          title: 'The lead’s toolkit',
          lines: [
            'Shared calendar: see coverage at a glance',
            'Request log: date, request, answer, who decided',
            'Multifaith calendar: check dates each year',
            'HR form: record the request and the plan',
          ],
        },
      },
      { say: 'Priya’s request. Diwali moves each year, so ask her the date. Offer options: a shift swap, a floating holiday or paid time off.' },
      { say: 'Harpreet’s turban and uncut hair, kesh, are part of Sikh practice. Dress and grooming are a common accommodation; a safety concern goes to HR.' },
      { say: 'Keep what you learn private. Share a request only with the people who need it to arrange coverage, such as HR.' },
      { say: 'Meera is a Jain. Many observant Jains avoid meat, eggs, and root vegetables such as onions, garlic and potatoes. Ask her, and offer options for all.' },
      {
        check: {
          ask: 'Priya asks for Diwali off. What is your best first reply?',
          replies: ['Ask her to prove she is Hindu', 'Thank her, ask for the date, and check coverage and the policy', 'Say no, because the date is not fixed', 'Pick the date yourself'],
          right: 1,
          why: 'Diwali’s date moves, so the date comes from her and a calendar. Asking for proof of belief is not a manager’s job. Thank her, plan coverage, and involve HR.',
        },
      },
      {
        lab: {
          title: 'Three requests, three replies',
          at: 0,
          intro: 'Come to the demonstration table. Imani has laid out three request cards. Choose how a good lead would answer each.',
          steps: [
            {
              do: 'Read Priya’s card',
              ask: 'Priya wants Diwali off. Which step belongs in your plan?',
              replies: ['Tell her to use a different holiday', 'Confirm the date, look at coverage, offer a swap or time off', 'Ignore the request until she asks twice'],
              right: 1,
              why: 'The date is the first fact, coverage is the second, and offering options shows good faith.',
            },
            {
              do: 'Read Harpreet’s card',
              ask: 'A coworker jokes about Harpreet’s turban. What should you do?',
              replies: ['Laugh, it is harmless', 'Say nothing', 'Step in privately, remind the coworker of the harassment policy, and tell HR'],
              right: 2,
              why: 'A lead who hears harassment acts and reports. Silence tells everyone the joke is allowed.',
            },
            {
              do: 'Read Meera’s card',
              ask: 'You are ordering lunch for the team. What is best?',
              replies: ['Order what most people like', 'Ask Meera what she can eat, and include options for everyone', 'Skip the lunch'],
              right: 1,
              why: 'Asking takes a minute. A lunch with a vegetarian option and no onion or garlic dishes works for many diets.',
            },
          ],
          record: 'In your own words: what do all three replies have in common?',
          after: 'Each one asks, offers options and records the plan. That is the pattern.',
        },
      },
      {
        say: 'Now the reply. Write it as an email. Thank the person, say what you will do, name the next step and give a date.',
        board: {
          title: 'A reply email',
          lines: [
            '1. Thank them for telling you early',
            '2. Ask for what you need: the date',
            '3. Say what you will do: calendar, coverage, HR',
            '4. Give a day when you will reply',
          ],
        },
      },
      {
        code: {
          title: 'Reply to Priya',
          kind: 'write',
          prompt: 'Write an email reply to Priya, who asked for Diwali off. Thank her, ask her to confirm the date, say you will check coverage and tell HR, and say when you will reply. Do not ask her to prove anything.',
          starter: 'No.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Thanks her', uses: 'thank', flags: 'i' },
            { name: 'Names Diwali and asks for the date', uses: 'diwali[\\s\\S]*date|date[\\s\\S]*diwali', flags: 'i' },
            { name: 'Mentions HR', uses: '\\bHR\\b|human resources', flags: 'i' },
            { name: 'Gives a day for the reply', uses: 'monday|tuesday|wednesday|thursday|friday|tomorrow|by the end of|this week|next week', flags: 'i' },
            { name: 'Does not ask for proof', lacks: 'prove|proof', flags: 'i' },
          ],
          hints: [
            'Start with “Hi Priya, thank you for telling me early.”',
            'Ask which date she needs, say you will check the team calendar and let HR know, and give a day you will reply.',
          ],
          solution: 'Hi Priya, thank you for telling me early. I want to make sure you can celebrate Diwali. Could you confirm the date you need, since it changes each year? I will check the team calendar and see how we can cover your shifts. I will also let HR know so the request is recorded. I will reply by Friday. Thanks again, Sam',
          review: 'Look for warmth, the date asked for, a plan, HR named, a day to reply, and no demand for proof.',
          after: 'A clear, kind reply like that settles most requests before they become problems.',
        },
      },
      {
        check: {
          ask: 'Why keep a simple request log?',
          replies: ['To collect gossip', 'To show what was asked, what was answered and who decided, for fairness', 'To grade employees', 'To avoid talking to HR'],
          right: 1,
          why: 'A log makes sure similar requests get similar answers and gives HR a clear record if a question comes up.',
        },
      },
      { note: { prompt: 'Write the three steps you would take if an employee asked you for a religious day off.', example: 'Thank them, ask the date, check coverage and tell HR.' } },
      { pause: PAUSE },
    ],
    recap: [
      'U.S. employers must reasonably accommodate sincere belief unless it causes undue hardship; check your state and policy.',
      'Ask, do not assume. Listen, offer options, record the plan and bring in HR early.',
      'A good reply thanks, asks for the facts, says what you will do and gives a day.',
    ],
    words: [
      { term: 'accommodation', means: 'a change made so someone can practice their religion at work' },
      { term: 'undue hardship', means: 'the legal limit: substantial increased costs to the employer' },
      { term: 'HR', means: 'human resources, the team that handles policies and requests' },
      { term: 'kesh', means: 'uncut hair, a part of Sikh practice' },
      { term: 'multifaith calendar', means: 'a calendar of many traditions’ holidays' },
    ],
    homework: {
      deed: 'Draft a reply to a religious-day request and add one date to a shared calendar',
      how: '1. Pick a festival from this class. 2. Imagine an employee asking for it off. Write a four to six sentence email reply using today’s pattern. 3. Look up the date for this year on a community’s calendar. 4. Add it to your own calendar with a note. Keep the email.',
      link: 'https://www.eeoc.gov/religious-discrimination',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'rel203-11',
    title: 'In care settings: respecting a patient’s faith',
    minutes: 14,
    goals: [
      'Ask open questions about faith and care without assuming',
      'Name the supports a hospital offers, such as chaplains and dietary staff',
      'Write a clear note that hands off what matters to a patient',
    ],
    steps: [
      {
        say: 'Today the case is a hospital. You are a care technician helping a nurse. Mr. Patel, 78, is admitted for a hip repair. His daughter has some requests.',
        board: {
          title: 'REL 203 · Lesson 11: In care settings',
          lines: [
            'Mr. Patel, 78, is Hindu and in for a hip repair',
            'He eats no meat or eggs',
            'He likes quiet at dawn and wears a sacred thread',
          ],
        },
      },
      {
        say: 'Be clear about your role. You do not diagnose or treat. You notice what matters to his comfort and dignity, and you pass it on.',
        board: {
          title: 'Your role',
          lines: [
            'Notice what matters to him',
            'Ask open questions, gently, once',
            'Pass it to the nurse or the chaplain',
            'Never diagnose, treat or judge',
          ],
        },
      },
      { say: 'Respect includes privacy. Share what a patient told you only with the care team that needs it, never in a hallway or on social media.' },
      { say: 'Hospitals have supports. The intake form may have an optional religion line. A spiritual care team of chaplains serves every faith or none.' },
      { say: 'Dietary staff can enter a meal order, and interpreters can help families. A care plan is the nurse’s written plan for the patient.' },
      {
        say: 'One tool is FICA, a short spiritual history that clinicians use. You can use its spirit: ask open questions, listen, and write down what he says.',
        board: {
          title: 'FICA, in plain words',
          lines: [
            'F: Faith or beliefs. “Do you have beliefs that matter to you?”',
            'I: Importance. “How do they shape your care?”',
            'C: Community. “Is there a group or person to call?”',
            'A: Address. “What should we do about it here?”',
          ],
        },
      },
      { say: 'The patient decides what to share and whether to share it at all. “Nothing, thank you” is a complete and respected answer.' },
      { say: 'Never assume from a name or a look. Many Hindus are vegetarian, but not all. Ask Mr. Patel, not his name.' },
      { say: 'Some Sikh patients wear the five Ks: uncut hair, a comb, a steel bracelet, a cotton garment and a small blade. Never remove one without asking.' },
      { say: 'If a procedure needs one removed, tell the nurse, who will talk with the patient and the care team. The chaplain can help explain.' },
      {
        say: 'A few more examples. Remember each is a possibility to ask about, not a rule for everyone.',
        board: {
          title: 'Ask first: possibilities',
          lines: [
            'Hindu: vegetarian meals; quiet for prayer; a sacred thread',
            'Buddhist: a calm room; chanting; quiet at the end of life',
            'Sikh: kara, kesh and other articles kept on the person',
            'Jain: meat, eggs, root vegetables; eating after dark',
          ],
        },
      },
      {
        check: {
          ask: 'A Sikh patient is about to have a bracelet cut off for a scan. What do you do?',
          replies: ['Remove it, since it is just jewelry', 'Stop and tell the nurse, so the patient can be asked and the team can plan', 'Hide it in a drawer', 'Ask a visitor to decide'],
          right: 1,
          why: 'The kara is a religious article. You pause, tell the nurse, and let the patient and care team decide. Often there is a way to leave it on or put it back at once.',
        },
      },
      {
        lab: {
          title: 'The patient’s room',
          at: 0,
          intro: 'Come to the demonstration table. Imani has three cards from Mr. Patel’s room. Decide what a good care technician does with each.',
          steps: [
            {
              do: 'Read the meal tray card',
              ask: 'The tray has an egg dish. His daughter says he eats no eggs. What now?',
              replies: ['Tell him to pick around it', 'Tell the nurse and dietary so the order is fixed', 'Eat it yourself and say nothing'],
              right: 1,
              why: 'Meal orders belong to the dietary team, and the nurse can have it changed fast. Fix the order, not just the tray.',
            },
            {
              do: 'Read the dawn card',
              ask: 'He asks for quiet at dawn. What can you do?',
              replies: ['Tell him the hospital is always loud', 'Tell the nurse and post a quiet note, where the unit allows it', 'Move him to another room yourself'],
              right: 1,
              why: 'A small request often fits the routine. Pass it to the nurse, who can plan rounds and the care plan around it.',
            },
            {
              do: 'Read the question card',
              see: 'It reads: “Is there anything about your faith or culture we should know to care for you well?” Imani says to ask it gently, once, and accept any answer.',
            },
          ],
          record: 'In your own words: how does asking differ from assuming?',
          after: 'You noticed, asked, and passed it on. That is the whole of your role.',
        },
      },
      { say: 'Nurses hand off with SBAR: Situation, Background, Assessment, Recommendation. For your note, keep to facts and what he asked.' },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'Write a short handoff note to the nurse about Mr. Patel in two or three short paragraphs: the situation, what matters to him, and your request. Mention that he is vegetarian and wants quiet at dawn, and ask about the chaplain. Do not diagnose.',
          starter: 'Patient is Hindu so no meat.',
          tests: [
            { name: 'Between 45 and 110 words', words: [45, 110] },
            { name: 'Two to three paragraphs', paragraphs: [2, 3] },
            { name: 'Says he eats no meat or is vegetarian', uses: 'vegetarian|no meat|no eggs', flags: 'i' },
            { name: 'Mentions quiet at dawn', uses: 'quiet|dawn|morning', flags: 'i' },
            { name: 'Asks about the chaplain or spiritual care', uses: 'chaplain|spiritual care', flags: 'i' },
            { name: 'Does not diagnose or prescribe', lacks: 'diagnos|prescrib|should take|medication dose', flags: 'i' },
          ],
          hints: [
            'First paragraph: who and why he is here, in one sentence.',
            'Second paragraph: what he told you, in his words. Close with a request: the diet order and a chaplain visit if he wants one.',
          ],
          solution: 'Nurse Kim, Mr. Patel in room 12 is here for a hip repair. His daughter is with him.\n\nHe told me he is vegetarian and eats no eggs. He asked for quiet at dawn for prayer, and he wears a sacred thread that he wants kept on.\n\nCould dietary change his meal order? May I ask him whether he would like a visit from the chaplain?',
          review: 'Look for facts in his words, no assumptions, a clear request, and no medical judgments.',
          after: 'A nurse can act on a note like that in a minute.',
        },
      },
      {
        check: {
          ask: 'Which sentence belongs in a respectful handoff note?',
          replies: ['He is Hindu, so he must be vegetarian', 'He told me he eats no meat or eggs', 'He seems to have a lot of superstitions', 'His family is difficult about food'],
          right: 1,
          why: 'Report what he said, not a guess based on his religion. Labels like “superstitions” or “difficult” judge him instead of helping.',
        },
      },
      { note: { prompt: 'Write the open question you would ask a patient about faith or culture, in your own words.', example: 'Is there anything about your faith or culture that would help us care for you?' } },
      { pause: PAUSE },
    ],
    recap: [
      'Your role is to notice, ask and hand off, not to diagnose or treat.',
      'FICA gives open questions about faith, importance, community and what to do; the patient decides what to share.',
      'Never assume from a name or a look; report what a patient says, and ask before touching a religious article.',
    ],
    words: [
      { term: 'chaplain', means: 'a trained spiritual care provider who serves people of any faith or none' },
      { term: 'FICA', means: 'a short spiritual history: faith, importance, community, address' },
      { term: 'care plan', means: 'the nurse’s written plan for a patient’s care' },
      { term: 'SBAR', means: 'a handoff pattern: situation, background, assessment, recommendation' },
      { term: 'kara', means: 'the steel bracelet worn by many Sikhs' },
    ],
    homework: {
      deed: 'Write a card of five respectful questions and role-play it with a friend',
      how: '1. Write five open questions you could ask someone about faith or culture and care, in plain words. 2. Add one line telling the person they may say “no thanks.” 3. Role-play it with a friend or family member for five minutes, with them playing a patient. 4. Write three lines on what you would change. Do not practice on a real patient. Keep the card.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'rel203-12',
    title: 'In the community: planning a festival event',
    minutes: 14,
    goals: [
      'Plan a community event with a tradition’s own people, not for them',
      'Cover food, shoes, photos and displays with care',
      'Write an invitation to a temple or cultural center',
    ],
    steps: [
      {
        say: 'Last case. A public library asks you to help run a Lunar New Year afternoon for sixty guests, with a local community center as partner.',
        board: {
          title: 'REL 203 · Lesson 12: Community event',
          lines: [
            'Sixty guests, a library, a community center partner',
            'Plan with the community, not for it',
            'Food, photos, displays, a thank-you',
          ],
        },
      },
      { say: 'The first rule: invite, do not assign. Ask the community what it wants to share, and let its people decide what is shown and how.' },
      { say: 'Do not ask people to perform for free. Offer an honorarium if the budget allows, and always give credit in the program and the signs.' },
      {
        say: 'The tools are ordinary: a planning checklist in a spreadsheet, a budget, an invitation email, a sign-up form and signs.',
        board: {
          title: 'Event checklist',
          lines: [
            'Date and time confirmed with the partner',
            'Space, seating, access for wheelchairs',
            'Program, set by the community',
            'Food plan and budget',
            'Photo policy, signs, thank-you notes',
          ],
        },
      },
      { say: 'Food. Ask the partner about diet rules. Many guests will be vegetarian. Offer clearly labeled options so no one has to guess.' },
      { say: 'Label common allergens, such as peanuts and tree nuts, on every dish. Follow your local health department’s rules for serving food.' },
      { say: 'Shoes and space. If a sacred space is used, follow the house rules. Provide chairs for people who cannot sit on a floor or remove shoes easily.' },
      {
        say: 'Photos. Ask before photographing people, and ask the partner which moments should not be photographed. Post the policy where guests can see it.',
        board: {
          title: 'A photo policy',
          lines: [
            'Ask before photographing a person',
            'The partner names moments not to photograph',
            'Ask parents before photographing children',
            'Post the policy at the door',
          ],
        },
      },
      { say: 'Access. Plan for wheelchairs and strollers, clear aisles, quiet seats and large-print programs. A welcome that is hard to enter is not a welcome.' },
      { say: 'Language. Ask the partner whether signs or greetings in their language would be welcome, and have a native speaker check the spelling.' },
      {
        say: 'Displays. A borrowed sacred object is not a decoration. Ask first, and follow the community’s rules for how it is placed and handled.',
        board: {
          title: 'Do and do not',
          lines: [
            'Do: co-plan, credit, thank, and ask first',
            'Do: label food and keep options for all',
            'Do not: use sacred objects as decoration',
            'Do not: ask people to perform unpaid or dress up',
          ],
        },
      },
      {
        check: {
          ask: 'The partner offers to lend a sacred text for a table display. What is the best plan?',
          replies: ['Set it on a table with the other decorations', 'Ask how the community wants it handled and displayed, and follow it', 'Decline, because texts cannot be shown', 'Put it on the floor so children can see it'],
          right: 1,
          why: 'Communities have rules for their texts, such as keeping them raised and clean. Ask, follow, and give a card that explains.',
        },
      },
      {
        solve: {
          title: 'The food and thank-you budget',
          prompt: 'The library budgets $6 of food per guest for 60 guests, plus a $150 honorarium for the community center. What is the total?',
          answer: 510,
          unit: 'dollars',
          hints: ['Food: 60 guests × $6.', 'Add the honorarium of $150 to the food cost.'],
          solution: '60 × $6 = $360 for food. $360 + $150 = $510. Adding a small cushion, say 10 percent, is common practice.',
          after: 'Put the budget in a spreadsheet so you can change it as the plan changes.',
        },
      },
      {
        lab: {
          title: 'Setting up the display table',
          at: 1,
          intro: 'Come to the sacred shelf. Imani has set a practice table for the event. Decide how each item is handled.',
          steps: [
            {
              do: 'Look at the sacred text',
              ask: 'Where does a text from the community go?',
              replies: ['On the floor so everyone can see', 'Raised on a stand or clean surface, with a short card', 'In a bag under the table'],
              right: 1,
              why: 'Traditions treat their texts with respect, often raised and clean. A card explains why to visitors.',
            },
            {
              do: 'Look at the food signs',
              ask: 'Which sign is the most helpful?',
              replies: ['Dumplings', 'Vegetable dumplings, contains soy and wheat; no meat', 'Try everything!'],
              right: 1,
              why: 'A sign that names ingredients and common allergens lets guests choose safely and without asking.',
            },
            {
              do: 'Look at the shoe area',
              see: 'Imani sets a row of benches by the door and a basket of shoe covers, so shoes-off is easy and no one is turned away.',
            },
          ],
          record: 'In your own words: what small step would make a guest feel welcome and safe?',
          after: 'Details like these tell guests and the community that you planned with care.',
        },
      },
      { say: 'Now the invitation. Ask, do not tell. Say who you are, what you plan, what you hope the community might share and what you can offer.' },
      {
        code: {
          title: 'Invite the community center',
          kind: 'write',
          prompt: 'Write an email inviting the community center to co-plan a Lunar New Year afternoon at the library. Thank them, ask what they would like to share, mention an honorarium, and propose a short call this week.',
          starter: 'Please send us a dance group.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Thanks them', uses: 'thank', flags: 'i' },
            { name: 'Asks what they would like to share', uses: 'would you|what you would like|what you.d like|would like to share|like to share', flags: 'i' },
            { name: 'Mentions an honorarium', uses: 'honorarium', flags: 'i' },
            { name: 'Proposes a call', uses: '\\bcall\\b|phone|meet', flags: 'i' },
            { name: 'Does not tell them what to perform', lacks: 'you must|you will perform|send us a', flags: 'i' },
          ],
          hints: [
            'Introduce yourself and the library in one sentence, then thank them for being a partner.',
            'Ask what they would like to share, say there is an honorarium, and offer a short call this week.',
          ],
          solution: 'Dear Ms. Lin, thank you for partnering with the library on a Lunar New Year afternoon. We would love to co-plan it with the center, so the day reflects what your community wants to share. What would you like to share with our guests, and how can we help? We have an honorarium for the center and will credit your team in the program. Could we have a short call this week? Sincerely, Jordan',
          review: 'Look for thanks, an open invitation, an honorarium, a call and no instructions about what to perform.',
          after: 'An invitation like that makes a partner, not a performer.',
        },
      },
      {
        check: {
          ask: 'The event is over. What is the best last step?',
          replies: ['Delete the files', 'Send a thank-you note, share photos only as agreed, and ask what to improve', 'Post every photo online', 'Wait a year and plan again'],
          right: 1,
          why: 'A thank-you and a request for feedback keep the partnership alive. Share photos only as the policy and partner agreed.',
        },
      },
      { note: { prompt: 'Write one thing you would ask a community partner before an event, and one thing you would offer.', example: 'Ask: what would you like to share? Offer: an honorarium and credit.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Plan with a community, not for it: invite, credit, thank and offer an honorarium.',
      'Cover food, shoes, photos and displays with clear signs and the community’s own rules.',
      'An invitation asks what they would like to share and proposes a short call.',
    ],
    words: [
      { term: 'honorarium', means: 'a payment offered to thank a guest or partner' },
      { term: 'co-plan', means: 'to plan together with a partner' },
      { term: 'allergen label', means: 'a sign naming ingredients that cause common allergies' },
      { term: 'partner', means: 'a group that shares in planning, not only in performing' },
      { term: 'photo policy', means: 'posted rules about when photos may be taken' },
    ],
    homework: {
      deed: 'Write a one-page plan and an invitation email for a community festival event',
      how: '1. Choose a festival and a local community or a real organization’s public page to read. 2. Make a one-page checklist: date, space, program, food, photos, thank-you. 3. Estimate a budget in a spreadsheet. 4. Write an invitation email in today’s pattern. Do not send it unless you really plan the event. Keep the files.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'rel203-13',
    title: 'Your project: plan a visitor’s guide',
    minutes: 13,
    goals: [
      'Choose a reader and a scope small enough to finish',
      'Pick three communities and six festivals to cover',
      'Write a project plan with sources and four sittings',
    ],
    steps: [
      {
        say: 'Unit 4 is one project, in four sittings, that you keep. You will make a visitor’s guide to Asian religious life near you, for someone real.',
        board: {
          title: 'REL 203 · Lesson 13: Plan the guide',
          lines: [
            'Lesson 13: plan it',
            'Lesson 14: draft it',
            'Lesson 15: check and improve it',
            'Lesson 16: finish it and show it',
          ],
        },
      },
      {
        say: 'Here is what the finished guide holds. Small enough to finish, real enough to use.',
        board: {
          title: 'The guide, in four parts',
          lines: [
            'Three communities: a short page each, with visitor etiquette',
            'A calendar of six festivals, with this year’s dates',
            'A fair “what to know” for each tradition',
            'A sources page, and a line saying a student made it',
          ],
        },
      },
      { say: 'Start with your reader. Pick one real person: a coworker, a neighbor, a classmate. Everything is written so that person could use it.' },
      { say: 'Next, scope. Three communities and six festivals. Resist adding more. A finished small guide beats an unfinished large one.' },
      { say: 'To find communities, use their own websites. The Pluralism Project at Harvard is a good start, as is searching your town plus “temple” or “gurdwara.”' },
      { say: 'If nothing is near you, choose a nearby city, or use communities that welcome visitors online. Pick at least two different traditions.' },
      { say: 'Plan your sources now. A primary source for each community, its own website, and a scholarly source for each tradition, such as an encyclopedia.' },
      {
        say: 'Ethics. Visiting is optional. Never turn up at a private ritual. If you visit, email first, follow the visitor page, and do not photograph people.',
        board: {
          title: 'Project ethics',
          lines: [
            'A visit is optional, never required',
            'Email first; follow the visitor page',
            'No photos of people; no private rituals',
            'Say the guide is a student’s, not the community’s',
          ],
        },
      },
      { say: 'Give the guide a plain title, such as “Visiting Asian Religious Communities in Springfield: A Student’s Guide.” Use your own town.' },
      { say: 'Decide the format now: a word-processor document with a table for the calendar. You will save it as a PDF at the end.' },
      { say: 'Put the four sittings in your calendar today, each with a time and place. A plan with a time attached is far more likely to get done.' },
      {
        say: 'Put it on one page. If you cannot fit the plan on a page, the project is too big.',
        board: {
          title: 'The plan page',
          lines: [
            'My reader: one real person',
            'Three communities, with their web addresses',
            'Six festivals and where I will find dates',
            'Sources for each claim; two sources per claim',
            'Four sittings, 30 to 40 minutes each',
          ],
        },
      },
      {
        check: {
          ask: 'Your plan covers five traditions, ten festivals and twelve communities. What should you do?',
          replies: ['Keep going and hope', 'Cut it to three communities and six festivals', 'Skip the sources', 'Add more traditions'],
          right: 1,
          why: 'A small guide you finish and check beats a large one you abandon. Scope is the first and most useful decision of a project.',
        },
      },
      {
        check: {
          ask: 'Which is a primary source for what a community does and asks of visitors?',
          replies: ['A stranger’s blog post about it', 'A travel video about the city', 'The community’s own visitor page', 'A social media rumor'],
          right: 2,
          why: 'The community’s own page is it speaking for itself. A blog or a video may be a good lead, but it is a second voice.',
        },
      },
      {
        solve: {
          title: 'Estimating the research time',
          prompt: 'You will spend 20 minutes researching each of 3 communities, and 5 minutes finding the date of each of 6 festivals. How many minutes of research is that in all?',
          answer: 90,
          unit: 'minutes',
          hints: ['Communities: 3 × 20.', 'Festivals: 6 × 5. Add the two.'],
          solution: '3 × 20 = 60 minutes for communities. 6 × 5 = 30 minutes for festivals. 60 + 30 = 90 minutes, so about two sittings.',
          after: 'Add a little extra for surprises. Real projects always take a bit longer.',
        },
      },
      {
        lab: {
          title: 'Choosing the scope',
          at: 0,
          intro: 'Come to the demonstration table. Imani has three plan cards from three students. Decide which one can be finished.',
          steps: [
            {
              do: 'Read the first plan',
              ask: 'A student wants every Asian tradition in a 40-page book. What do you advise?',
              replies: ['Go ahead', 'Narrow to three communities and six festivals', 'Add more'],
              right: 1,
              why: 'Four short sittings cannot make a book. A narrow, finished guide shows more skill than a huge unfinished one.',
            },
            {
              do: 'Read the second plan',
              ask: 'A student plans only to read one blog. What is missing?',
              replies: ['Nothing', 'Two sources per claim, one from the community itself', 'More photos'],
              right: 1,
              why: 'One blog is a lead, not a source. Each claim should rest on two reliable sources, including the community’s own voice.',
            },
            {
              do: 'Read the third plan',
              see: 'This one names a reader, three real communities with web addresses, six festivals, a source list and four sittings. Imani nods: that is a plan you can start today.',
            },
          ],
          record: 'In your own words: which part of a good plan matters most to you?',
          after: 'A plan this clear makes the rest of the work calm.',
        },
      },
      {
        code: {
          title: 'Write your project statement',
          kind: 'write',
          prompt: 'In three or four sentences, state your project. Name your reader, say you will cover three communities and six festivals, and say how you will check your claims (two sources).',
          starter: 'I will write about religions.',
          tests: [
            { name: 'Between 40 and 100 words', words: [40, 100] },
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: 'Names a reader', uses: 'for my|reader|coworker|neighbor|classmate|friend|family', flags: 'i' },
            { name: 'Says three communities', uses: 'three communities|3 communities', flags: 'i' },
            { name: 'Says six festivals', uses: 'six festivals|6 festivals', flags: 'i' },
            { name: 'Says two sources', uses: 'two (reliable )?sources|2 sources', flags: 'i' },
          ],
          hints: [
            'First sentence: what the guide is and who it is for.',
            'Second: three communities and six festivals. Third: how you will check, with two sources.',
          ],
          solution: 'I am making a visitor’s guide to Asian religious life near me, for my coworker Dana, who wants to visit a temple. The guide will cover three communities and six festivals, with this year’s dates. I will check each claim against two sources, one from the community itself. I will finish it in four sittings of about 40 minutes.',
          review: 'Look for a named reader, the scope in numbers, and a clear way to check claims.',
          after: 'Tape that statement above your desk. It will keep you from drifting.',
        },
      },
      { explain: { ask: 'Explain in your own words why you chose a small scope and a single real reader.', look: ['finish', 'reader', 'small', 'scope', 'real'], model: 'A single real reader tells me what to include, and a small scope means I can finish and check the guide in four sittings instead of leaving it half done.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Pick one real reader and a scope you can finish: three communities, six festivals.',
      'Use each community’s own site as a primary source, plus a scholarly source, and two sources per claim.',
      'Put the plan on one page with a schedule of four sittings; visits are optional and always invited.',
    ],
    words: [
      { term: 'scope', means: 'what a project will and will not cover' },
      { term: 'primary source', means: 'a community’s own words, such as its website' },
      { term: 'plan page', means: 'a one-page summary of the project’s reader, scope, sources and schedule' },
      { term: 'sitting', means: 'one block of work time' },
      { term: 'project statement', means: 'a few sentences saying what you will make and for whom' },
    ],
    homework: {
      deed: 'Write your one-page plan for the visitor’s guide',
      how: '1. Choose your reader. 2. Find three communities with their own websites (the Pluralism Project and a local search can point you to some) and list their addresses. 3. Choose six festivals. 4. List your sources and a four-sitting schedule. 5. Write the project statement from today. Keep the page: it is step one of the project.',
      link: 'https://pluralism.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'rel203-14',
    title: 'Your project: draft the guide',
    minutes: 14,
    goals: [
      'Take notes from sources in your own words, with citations',
      'Turn a community’s visitor note into clear etiquette points',
      'Draft your calendar and your three community pages',
    ],
    steps: [
      {
        say: 'Today you do it: research and draft. The skill is turning what you read into clear writing of your own, with every claim traceable.',
        board: {
          title: 'REL 203 · Lesson 14: Draft the guide',
          lines: [
            'Read, then write in your own words',
            'Keep a note sheet: claim, source, date',
            'Draft the calendar and the three pages',
          ],
        },
      },
      { say: 'A working method: read a section, close the tab, write what you remember, then check it against the source. This keeps you from copying.' },
      { say: 'When you do quote, use quotation marks and name the source. Copying without credit is plagiarism, and it is also less useful to your reader.' },
      {
        say: 'Keep a note sheet in a spreadsheet. Every fact in your guide should have a row.',
        board: {
          title: 'The note sheet',
          lines: [
            'Claim, in your own words',
            'Source and web address',
            'Date you visited the page',
            'Confidence: confirmed, one source, unsure',
          ],
        },
      },
      { say: 'The etiquette sheet is a visitor’s most useful page. Read the community’s page for dress, shoes, head covering, seating, photos, food and giving.' },
      { say: 'Write it as short commands in plain words: “Take off your shoes.” Put the reason beside the rule where you can: “as a sign of respect.”' },
      {
        say: 'Here is a sample, from an invented visitor page for a gurdwara. Notice how each phrase becomes a plain line.',
        board: {
          title: 'From a visitor page to etiquette points',
          lines: [
            'Source: “Please remove your shoes and cover your head.”',
            'Point: Take off your shoes; cover your head.',
            'Source: “A free meal follows the service.”',
            'Point: Stay for the free meal, the langar, if you wish.',
          ],
        },
      },
      { say: 'Save a new version each sitting, and put the date in the file name. If you break something, you can go back.' },
      { say: 'The calendar page has five columns: date, festival, tradition, what it marks, and how its date is set, with a source for each date.' },
      { say: 'If a community’s page is thin, say what is missing in your note sheet, and ask the office. Never fill gaps with a guess.' },
      { say: 'For each community, write three or four sentences of “what to know.” Use its own terms, and say “many” or “some” when people differ.' },
      {
        say: 'Mistakes to avoid: copying, dating a festival from memory, speaking for a whole tradition from one temple, and loaded words like “exotic.”',
        board: {
          title: 'Four drafting mistakes',
          lines: [
            'Copying without quotation marks or credit',
            'Dating a festival from memory, not a calendar',
            'Speaking for a tradition from one temple',
            'Loaded words: exotic, strange, primitive',
          ],
        },
      },
      {
        check: {
          ask: 'A temple’s page says “Visitors should dress modestly.” What goes in your guide?',
          replies: ['“Visitors should dress modestly.” in your own plain words, with the source', 'Nothing, since it is vague', 'A guess about what modest means for every tradition', 'A joke about dress'],
          right: 0,
          why: 'Restate it in your own plain words, and say it is this temple’s request. If it is vague, you can ask the temple what it means.',
        },
      },
      {
        lab: {
          title: 'From page to notes',
          at: 0,
          intro: 'Come to the demonstration table. Imani has a sample visitor page for a Buddhist temple. Turn it into good note-sheet rows.',
          steps: [
            {
              do: 'Read the sample',
              see: 'The sample says: “Shoes are left outside the hall. Please speak softly. Do not point your feet toward the Buddha image. Donations are welcome but never required.”',
            },
            {
              do: 'Write the first row',
              ask: 'Which row for the first line is best?',
              replies: ['Claim: rules about shoes. Source: none', 'Claim: leave shoes outside the hall. Source: temple’s visitor page, with the date', 'Claim: all Buddhists remove shoes'],
              right: 1,
              why: 'A good row states one claim in your words, with the source and the date. “All Buddhists” says more than one temple’s page can support.',
            },
            {
              do: 'Write the feet row',
              ask: 'How do you word the line about feet?',
              replies: ['Do not point your feet toward the Buddha image.', 'Feet are bad.', 'Buddhists hate feet.'],
              right: 0,
              why: 'State the request plainly, as the temple does. Judging or exaggerating it makes it less true and less useful.',
            },
            {
              do: 'Mark your confidence',
              see: 'You mark each row “one source” because it is only this temple’s page. Imani says that is honest: you will confirm it in lesson 15.',
            },
          ],
          record: 'In your own words: what is the benefit of the note sheet?',
          after: 'Rows like these make your guide traceable and your drafting fast.',
        },
      },
      {
        code: {
          title: 'Write etiquette points',
          kind: 'write',
          prompt: 'This invented visitor note is the source: “Welcome. Please remove your shoes and cover your head before entering the prayer hall. We sit on the floor; chairs are available. A free meal is served after the service. No photos during prayer.” Rewrite it as four or more short lines, each starting with “- ”.',
          starter: 'Be polite.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'At least four lines starting with “- ”', count: '(?:^|\\n)- ', min: 4 },
            { name: 'Mentions shoes', uses: 'shoes', flags: 'i' },
            { name: 'Mentions covering the head', uses: 'head|cover', flags: 'i' },
            { name: 'Mentions photos', uses: 'photo', flags: 'i' },
            { name: 'Mentions the meal or food', uses: 'meal|langar|food', flags: 'i' },
          ],
          hints: [
            'Each line is one short instruction, such as “- Take off your shoes.”',
            'Cover shoes, head covering, seating, photos and the free meal.',
          ],
          solution: '- Take off your shoes before you enter the prayer hall.\n- Cover your head with a scarf or cloth.\n- Sit on the floor, or ask for a chair.\n- Do not take photos during prayer.\n- Stay for the free meal if you wish.',
          review: 'Look for short plain commands, each from the source, with nothing added that the source did not say.',
          after: 'That is a page a visitor can read at the door.',
        },
      },
      {
        check: {
          ask: 'Your calendar row for Lunar New Year gives “February 1” with no source. What is the fix?',
          replies: ['Leave it', 'Look up this year’s date on a community or cultural calendar, and cite it', 'Round it to January', 'Delete the festival'],
          right: 1,
          why: 'The date moves between January 21 and February 20. A row needs a checked date for this year and the source.',
        },
      },
      { note: { prompt: 'Write the three drafting rules you will follow this week.', example: 'Own words, a row in the note sheet for every claim, check dates on a calendar.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Read, close the tab, write in your own words, then check; quote only in quotation marks with credit.',
      'A note sheet with claim, source, date and confidence makes every fact traceable.',
      'Etiquette points are short plain lines from the community’s own page; the calendar needs this year’s date and a source.',
    ],
    words: [
      { term: 'note sheet', means: 'a table recording each claim, its source and your confidence' },
      { term: 'plagiarism', means: 'using someone’s words as your own without credit' },
      { term: 'etiquette', means: 'the customs a visitor follows in a place' },
      { term: 'confidence', means: 'how sure you are of a claim, by sources found' },
      { term: 'langar', means: 'the free community meal at a gurdwara' },
    ],
    homework: {
      deed: 'Draft the calendar and the pages for two of your three communities',
      how: '1. Set up a note sheet in a spreadsheet with the four columns. 2. Read each community’s visitor page and write etiquette points as short lines in your own words. 3. Draft the calendar with this year’s dates and a source for each. 4. Write three or four sentences of “what to know” for two communities. Keep the draft.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'rel203-15',
    title: 'Your project: check and improve the guide',
    minutes: 13,
    goals: [
      'Check each claim against two sources and mark your confidence',
      'Ask a community to review a few points, politely',
      'Fix the draft for fairness and clarity, errors first',
    ],
    steps: [
      {
        say: 'Today is the step that separates a good guide from an ordinary one: checking and improving. You are the editor now.',
        board: {
          title: 'REL 203 · Lesson 15: Check and improve',
          lines: [
            'Highlight every claim; check each',
            'Ask a community to review a few points',
            'Fairness check, reader test, fix list',
          ],
        },
      },
      { say: 'Step one: list every claim in your draft. A date, a name, a number or a rule is a claim. Highlight them all.' },
      { say: 'Step two: for each, find a second source. Mark it confirmed, one source, or unsure. Cut or soften every “unsure.”' },
      { say: 'Step three: ask the community. A short email with two or three specific questions often gets an answer from an office or a volunteer.' },
      {
        say: 'Be polite and brief. Say you are a student making a visitor’s guide, ask specific questions, thank them and do not claim their approval.',
        board: {
          title: 'An email to a community',
          lines: [
            '1. Who you are: a student making a visitor’s guide',
            '2. Two or three specific questions',
            '3. Thanks, and no pressure to reply',
            '4. Never say they approved the guide',
          ],
        },
      },
      { say: 'They may not answer, and that is fine. A volunteer’s time is a gift. If they reply, note it and thank them.' },
      {
        say: 'Step four: a fairness check. Read as the people described would, asking whether each line is how they would say it.',
        board: {
          title: 'The fairness check',
          lines: [
            'Is it in the tradition’s own terms?',
            'Does it say “many” where people differ?',
            'Any ranking, jokes or loaded words?',
            'Does it ask a visitor to respect, not gawk?',
          ],
        },
      },
      {
        say: 'Step five: the reader test. Give the guide to your reader and watch quietly. Where do they pause or frown? That is where it needs work.',
        board: {
          title: 'The reader test',
          lines: [
            'Hand it over and stay quiet for five minutes',
            'Note where they pause or frown',
            'Ask: what is unclear? what would you do first?',
            'Fix what they stumbled on, not what you like',
          ],
        },
      },
      { say: 'Save your first draft before you edit. If an edit makes things worse, you can go back and try another way.' },
      { say: 'When a community corrects you, thank them and change it. They know their own tradition better than you or your sources do.' },
      { say: 'Where two good sources disagree, say so in the guide and give both. Do not quietly choose one.' },
      { say: 'Then make a fix list. Fix errors first, then confusing lines, then the look. Cross each one off as you go.' },
      {
        check: {
          ask: 'A claim in your guide has only one source, a blog. What is the best step?',
          replies: ['Keep it, since it sounds right', 'Find a second source, preferably the community’s own page, or cut or soften the claim', 'Quote the blog and say nothing', 'Ask your friend if it feels right'],
          right: 1,
          why: 'One blog is a lead. A second, better source confirms it; without one, soften the claim or take it out.',
        },
      },
      {
        solve: {
          title: 'How long will the checking take?',
          prompt: 'Your draft has 36 claims. You can check 8 claims in 20 minutes. At that pace, how many minutes will it take to check all 36?',
          answer: 90,
          unit: 'minutes',
          hints: ['8 claims take 20 minutes, so one claim takes 20 ÷ 8 minutes.', '20 ÷ 8 = 2.5 minutes a claim. Multiply by 36.'],
          solution: '20 ÷ 8 = 2.5 minutes a claim. 36 × 2.5 = 90 minutes. Split it across two sittings.',
          after: 'Checking is real work. Plan the time for it and the guide improves.',
        },
      },
      {
        lab: {
          title: 'Check a draft paragraph',
          at: 1,
          intro: 'Come to the sacred shelf. Imani has a short draft paragraph from another student, with three lines to check. Mark each.',
          steps: [
            {
              do: 'Read line one',
              ask: '“Diwali is always on November 1.” What do you do?',
              replies: ['Keep it', 'Fix it: Diwali follows the moon, so give this year’s date and a source', 'Move it to the calendar page unchanged'],
              right: 1,
              why: 'Diwali’s date moves from year to year. A fixed date is a factual error that your calendar page would repeat.',
            },
            {
              do: 'Read line two',
              ask: '“Buddhists worship a creator god.” What do you do?',
              replies: ['Fix it: Buddhists generally honor the Buddha as a teacher, not a creator', 'Keep it', 'Add “everyone knows”'],
              right: 0,
              why: 'The line misstates a core Buddhist teaching. Replace it with a fair statement and a source.',
            },
            {
              do: 'Read line three',
              ask: '“Everyone is welcome to eat at a gurdwara’s langar.” What do you do?',
              replies: ['Delete it', 'Keep it, and cite the gurdwara’s own page', 'Say it only applies to Sikhs'],
              right: 1,
              why: 'Langar is open to everyone, and many gurdwaras say so on their pages. Cite one of them.',
            },
          ],
          record: 'In your own words: which kind of error was easiest to miss?',
          after: 'Two of three needed fixing, and you caught them. That is the value of a check.',
        },
      },
      {
        code: {
          title: 'Write to a community',
          kind: 'write',
          prompt: 'Write a short email to a temple, gurdwara or cultural center office. Say you are a student making a visitor’s guide, ask two specific questions, ask them to correct anything wrong, and thank them. Do not say they approved it.',
          starter: 'Tell me everything about your religion.',
          tests: [
            { name: 'Between 50 and 120 words', words: [50, 120] },
            { name: 'Four to eight sentences', sentences: [4, 8] },
            { name: 'Says you are a student', uses: 'student', flags: 'i' },
            { name: 'Asks at least two questions', count: '\\?', min: 2 },
            { name: 'Invites corrections', uses: 'correct|review|check|mistake', flags: 'i' },
            { name: 'Thanks them', uses: 'thank', flags: 'i' },
            { name: 'Does not claim approval', lacks: 'approved|endorsed|sponsored', flags: 'i' },
          ],
          hints: [
            'Begin: “Hello, I am a student making a visitor’s guide.”',
            'Ask two specific questions, such as dress and photos, then invite corrections and thank them.',
          ],
          solution: 'Hello, I am a student making a short visitor’s guide to religious communities in our area. May I ask two quick questions? Do visitors need to cover their heads when they enter? Are photos allowed during services? If you see anything in my notes that is wrong, I would be glad to correct it. Thank you for your time, and please feel free not to reply. Sincerely, Alex',
          review: 'Look for a clear introduction, two specific questions, an invitation to correct, thanks and no false claim of approval.',
          after: 'Short, specific and grateful. That email is easy to answer.',
        },
      },
      {
        check: {
          ask: 'Your reader pauses at the word “kirpan” and asks what it is. What is the best fix?',
          replies: ['Tell them to look it up', 'Add a gloss at first use: “kirpan, a small ceremonial blade”', 'Delete the word', 'Use a longer word'],
          right: 1,
          why: 'A reader’s pause shows where to explain. A short gloss at first use keeps the tradition’s own word and makes it clear.',
        },
      },
      { note: { prompt: 'Write the first three items of your own fix list, errors first.', example: '1. Check Diwali’s date. 2. Cite the second source for langar. 3. Gloss “kirpan.”' } },
      { pause: PAUSE },
    ],
    recap: [
      'Highlight every claim, check it against two sources, mark confidence, and cut or soften what is unsure.',
      'Email a community with specific questions; thank them and never claim their approval.',
      'Do a fairness check and a reader test, then fix errors first, confusing lines next and the look last.',
    ],
    words: [
      { term: 'fact check', means: 'testing each claim against reliable sources' },
      { term: 'gloss', means: 'a short explanation of a word at its first use' },
      { term: 'reader test', means: 'watching someone use your work to see where it fails' },
      { term: 'fix list', means: 'a ranked list of changes to make' },
      { term: 'kirpan', means: 'a small ceremonial blade carried by some Sikhs' },
    ],
    homework: {
      deed: 'Check every claim in your draft and send one email to a community',
      how: '1. Highlight every claim in your draft. 2. Find a second source for each and mark it confirmed, one source or unsure; cut or soften the unsure ones. 3. Write and send a short email to one community with two specific questions. 4. Give the draft to your reader and note where they paused. 5. Write a fix list. Keep all of it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'rel203-16',
    title: 'Your project: finish, share and use it',
    minutes: 13,
    goals: [
      'Assemble and share the finished guide with credit and care',
      'Describe the project on a résumé and in a portfolio',
      'Tell the story in a 60-second interview answer',
    ],
    steps: [
      {
        say: 'Last lesson of the project. Today you finish the guide, share it, and learn how to talk about it, because it is real work you can show.',
        board: {
          title: 'REL 203 · Lesson 16: Finish and show',
          lines: [
            'Assemble the guide and give it a clean look',
            'Share it with credit and care',
            'Résumé line, portfolio, interview answer',
          ],
        },
      },
      { say: 'Assembling. A title, a short note to your reader, the three community pages, the calendar, the etiquette sheets and the sources page.' },
      { say: 'Add one line: “A student’s guide, made on this date. Check each community’s own page before you visit.” It is honest and useful.' },
      {
        say: 'Layout is for the reader. Clear headings, short paragraphs, a readable font size, the calendar as a table, and a PDF so it opens anywhere.',
        board: {
          title: 'The final checklist',
          lines: [
            'Title, date and your name',
            'Headings and short paragraphs; calendar as a table',
            'Every fact has a source on the sources page',
            'Saved as a PDF and re-read once from the top',
          ],
        },
      },
      { say: 'Use only images you made or may use. Do not use a community’s photos without permission, and do not post photos of people.' },
      { say: 'Sharing. Give it to your reader and ask for one sentence of feedback. If you thank a community for help, send them a copy.' },
      {
        say: 'Now the résumé. One line, built from a strong verb, what you made, its scale, and how you checked it. Skip empty words like “passionate.”',
        board: {
          title: 'A résumé bullet',
          lines: [
            'Verb: researched, wrote, built',
            'What: a visitor’s guide to three communities',
            'Scale: a six-festival calendar, sourced etiquette notes',
            'Result: checked claims against two sources; revised',
          ],
        },
      },
      { say: 'A portfolio is a place to show finished work, such as a shared folder or a page on a free site, with a two-line description and the PDF.' },
      { say: 'In an interview, tell the story in sixty seconds: the situation, the task, what you did, and the result. People call this the STAR method.' },
      {
        say: 'Here is a sample answer in four beats. Practice yours aloud once or twice and time it.',
        board: {
          title: 'The STAR answer',
          lines: [
            'Situation: my coworker wanted to visit a temple',
            'Task: make a guide to three nearby communities',
            'Action: used two sources a claim, asked a community',
            'Result: a six-page guide, used on a real visit',
          ],
        },
      },
      { say: 'This work shows research, fairness and clear writing. Teaching, health care, human resources, museums, libraries and travel all value it.' },
      { say: 'What next? REL 301 looks at religion in America, and REL 302 teaches fieldwork, interviews and writing fairly about religion.' },
      {
        check: {
          ask: 'Which résumé line is the strongest?',
          replies: ['Passionate about world religions', 'Researched and wrote a guide to three communities with a sourced calendar', 'Did a project for a class', 'Expert in all Asian religions'],
          right: 1,
          why: 'It has a verb, a clear product, scale and a result. “Passionate” is a feeling, and “expert in all” is a claim no one can back.',
        },
      },
      {
        lab: {
          title: 'Packing the portfolio',
          at: 2,
          intro: 'Come to the prayer case. Imani has a mock portfolio shelf. Decide what goes in and how it is described.',
          steps: [
            {
              do: 'Choose the cover line',
              ask: 'Which two-line description is best?',
              replies: ['My religion project', 'A six-page student guide to three communities, with sources; checked and revised', 'Everything about Asian religions'],
              right: 1,
              why: 'The best description says what it is, how big, and how it was checked, so a stranger knows what they will read.',
            },
            {
              do: 'Check the permissions',
              ask: 'One page uses a community’s photo with no permission. What do you do?',
              replies: ['Keep it', 'Remove it or ask permission first', 'Make it smaller'],
              right: 1,
              why: 'Use only what you may use. Asking takes a short email, and the guide is fine without the photo.',
            },
            {
              do: 'Add the sources page',
              see: 'You place the sources page last. Imani says a visible source list is what tells a reader that your claims can be trusted.',
            },
          ],
          record: 'In your own words: how will you describe your guide to a stranger in one sentence?',
          after: 'A tidy shelf makes the work easy to understand in a minute.',
        },
      },
      {
        code: {
          title: 'Write the résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet about the guide in one or two sentences. Use a strong verb, say it covers three communities and a festival calendar, and show how you checked it. Avoid “passionate” and “expert.”',
          starter: 'Did a religion project.',
          tests: [
            { name: 'Between 20 and 55 words', words: [20, 55] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with a strong verb', uses: '^(researched|wrote|created|built|designed|compiled|produced|developed)', flags: 'i' },
            { name: 'Names the guide', uses: 'guide', flags: 'i' },
            { name: 'Mentions the three communities', uses: 'three [a-z ]*communities|3 [a-z ]*communities', flags: 'i' },
            { name: 'Shows how it was checked', uses: 'sources|checked|reviewed|verified', flags: 'i' },
            { name: 'Avoids empty words', lacks: 'passionate|expert|master|guru', flags: 'i' },
          ],
          hints: [
            'Begin with “Researched and wrote…” or “Compiled…”.',
            'Say what it is, how big it is, and how you checked it, all in one sentence.',
          ],
          solution: 'Researched and wrote a six-page visitor’s guide to three Asian religious communities, with a six-festival calendar with this year’s dates and sourced etiquette notes; checked each claim against two sources and revised after reader feedback.',
          review: 'Look for a strong verb, a clear product and scale, and the checking named plainly.',
          after: 'Put that line on your résumé and keep the PDF beside it.',
        },
      },
      {
        check: {
          ask: 'In an interview, the question is “Tell me about a project.” What is the best opening?',
          replies: ['I am a hard worker', 'My coworker wanted to visit a temple, so I made a guide to three communities', 'It was easy', 'I do not remember'],
          right: 1,
          why: 'Start with the situation, a real person and a real need. Then the task, the action and the result keep the answer short and clear.',
        },
      },
      { explain: { ask: 'Say in your own words what skills this project shows to an employer and one way you could use it.', look: ['research', 'sources', 'writing', 'fair', 'checked', 'résumé'], model: 'It shows research, checking claims against sources, fair and clear writing, and working with a community. I could add it to a résumé or portfolio and tell it as a short story.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Assemble the guide with a title, pages, calendar, etiquette sheets and sources, and save it as a PDF.',
      'Share it with credit and care, and use only what you may use.',
      'Name it on a résumé with a verb, product, scale and checking, and tell it in a 60-second STAR answer.',
    ],
    words: [
      { term: 'portfolio', means: 'a place to show finished work' },
      { term: 'STAR method', means: 'an interview pattern: situation, task, action, result' },
      { term: 'résumé bullet', means: 'one line describing something you did, with its scale and result' },
      { term: 'PDF', means: 'a file that looks the same on every device' },
      { term: 'permission', means: 'a person’s or group’s agreement to your use of their work' },
    ],
    homework: {
      deed: 'Finish the guide as a PDF, share it, and write your résumé line and story',
      how: '1. Fix your list from lesson 15 and assemble the guide with a title, pages, calendar, etiquette sheets and sources. 2. Save it as a PDF. 3. Share it with your reader and ask for one sentence of feedback. 4. Write one résumé bullet and a four-beat STAR answer, and say it aloud once. Keep the PDF in a folder with both.',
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
  {
    ask: 'A poster cites “Analects 15:24.” What does that citation mean?',
    replies: ['Chapter 15, verse 24 of the Daodejing', 'Book 15, passage 24 of the Analects', 'Page 15, line 24 of any translation', 'Surah 15, verse 24'],
    right: 1,
    why: 'The Analects is cited by book and passage. The Daodejing is cited by chapter, and surahs belong to the Qur’an.',
  },
  {
    ask: 'Twelve lunar months of 29.5 days each make 354 days. About how far does that fall short of a 365-day solar year?',
    replies: ['3 days', '29 days', '7 days', '11 days'],
    right: 3,
    why: '365 − 354 = 11, so a purely lunar year falls about 11 days short each year. That is why lunisolar calendars add a leap month.',
  },
  {
    ask: 'A lunisolar calendar fits 235 lunar months into 19 solar years. How many leap months does that add beyond 12 a year?',
    replies: ['7', '5', '11', '19'],
    right: 0,
    why: '19 × 12 = 228 months. 235 − 228 = 7, so seven years in every nineteen have a thirteenth month.',
  },
  {
    ask: 'A coworker asks for Diwali off. What is the best first step?',
    replies: ['Pick the first Sunday in November', 'Ask her to prove she is Hindu', 'Ask the date she needs, check a community calendar and plan coverage', 'Say no, since the date moves'],
    right: 2,
    why: 'Diwali follows the moon, so the date changes yearly. Asking and checking is respectful, and proof of belief is not a manager’s job.',
  },
  {
    ask: 'Which statement compares karma fairly across Hindu, Buddhist and Jain traditions?',
    replies: ['Karma means exactly the same in all three', 'The word is shared, but each tradition explains the self and karma in its own way', 'Only Hindus use the word', 'Karma is another word for fate'],
    right: 1,
    why: 'Each tradition links karma to its own idea of the self: atman, no permanent self, or the soul with karma as subtle matter. Karma is also not fate.',
  },
  {
    ask: 'A post says “Sikhism is a branch of Hinduism.” What is the best reply?',
    replies: ['Agree, since both began in India', 'Call the poster ignorant', 'Say all religions are the same', 'Kindly say Sikhism is its own religion begun by Guru Nanak, and give a source'],
    right: 3,
    why: 'A kind correction gives the fuller fact in the tradition’s own terms with a source. Sneering shuts the conversation, and agreeing spreads the error.',
  },
  {
    ask: 'A donor says prayer beads came from a market in the 1970s. How does the museum record it?',
    replies: ['As the donor’s account, not yet verified', 'As a proven date', 'Not at all', 'As a sacred relic'],
    right: 0,
    why: 'A record separates what is known from what someone says. Marking it as the donor’s account lets the curator check the history of ownership.',
  },
  {
    ask: 'A Sikh patient is about to have a steel bracelet removed for a scan. What does a good care technician do?',
    replies: ['Remove it quickly', 'Leave it in a drawer', 'Pause, tell the nurse, and let the patient and care team decide', 'Ask a visitor'],
    right: 2,
    why: 'The kara is a religious article. The nurse can ask the patient and plan, often finding a way to keep it on or return it at once.',
  },
  {
    ask: 'A library plans a festival event with a community center. Which is the best way to plan?',
    replies: ['Assign the center a dance to perform for free', 'Borrow a sacred text as a table decoration', 'Plan the program without asking', 'Co-plan it, credit the center, offer an honorarium and follow its rules for sacred things'],
    right: 3,
    why: 'Planning with a community, with credit and payment, respects its people. Sacred objects are not decorations, and a program set without them is not theirs.',
  },
  {
    ask: 'You finish a project guide about three communities. Which step best shows you checked it?',
    replies: ['A second source for each claim and a reader or community reviewing it', 'A longer title', 'More photos', 'A promise that it is accurate'],
    right: 0,
    why: 'Checking means evidence: two sources a claim and another person’s read. The other choices change how it looks, not whether it is right.',
  },
];
