// REL 202 — Islam: History & Practice. Professor Anand Kolhatkar, the Room of
// Many Doors (the Atheneum). Muhammad and the early community; the Qur’an and
// the hadith; the five pillars, law, theology and Sufism; and Muslim life across
// the world today. Taught as a scholar of religion teaches it: what Muslims
// believe and do, described fairly, with no side taken. Its stations: 0 the
// demonstration table (the calendar, the map of the Muslim world), 1 the sacred
// shelf (the Qur’an on its stand, a hadith and its chain), 2 the prayer case
// (the misbaha). Imani, the curator’s assistant, tends them. The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'rel202-1',
    title: 'Muhammad and the early community',
    minutes: 13,
    goals: [
      'Tell the main events of Muhammad’s life in order',
      'Explain why year 1 of the Islamic calendar is 622',
      'Say how the Sunni and Shia communities began',
    ],
    steps: [
      {
        say: 'Welcome back. For four lessons we study Islam: its beginnings, its book, its practice and its life today. Described fairly, as always.',
        board: {
          title: 'REL 202 · Lesson 1: Muhammad and the early community',
          lines: [
            'Mecca, the revelation, the Hijra to Medina',
            'The first successors and a split',
            'The calendar that begins in 622',
          ],
        },
      },
      { say: 'Mecca, around 600, was a trading town in western Arabia. At its center stood the Kaaba, a stone shrine that many tribes filled with idols.' },
      { say: 'Muhammad was born there about 570, in the Quraysh tribe. Orphaned young, he became a respected caravan trader and married Khadija, a merchant.' },
      {
        say: 'Around 610, when he was about forty, he went to pray in a cave on Mount Hira. Muslims believe the angel Gabriel appeared and told him, “Recite!”',
        board: {
          title: 'The first revelation',
          lines: [
            'About 610: a cave on Mount Hira, near Mecca',
            'The angel Gabriel; the first word: “Recite!” (Qur’an 96)',
            'Revelations continue for about 23 years',
            'Khadija is the first to believe',
          ],
        },
      },
      { say: 'He began to preach one God, care for orphans and the poor, and a day of judgment. His followers were called Muslims, “those who submit” to God.' },
      {
        check: {
          ask: 'What did Muhammad’s early preaching in Mecca stress?',
          replies: ['Conquest of nearby kingdoms', 'One God, justice for the poor, and a day of judgment', 'A return to the old idols', 'Rebuilding the Kaaba as a palace'],
          right: 1,
          why: 'The earliest message was religious and social: worship one God, and treat orphans, the poor and the weak with justice. That upset Mecca’s leading traders.',
        },
      },
      { say: 'Mecca’s leaders opposed him. In 622 the small community moved north to the town of Yathrib, soon called Medina. That journey is the Hijra.' },
      {
        say: 'In Medina he became a leader as well as a teacher. An early agreement, the Constitution of Medina, bound Muslims, Jews and others into one community.',
        board: {
          title: 'The Medina years',
          lines: [
            '622: the Hijra, the move to Medina',
            'The ummah: the community of believers',
            '630: Muhammad returns to Mecca and clears the Kaaba',
            '632: Muhammad dies in Medina',
          ],
        },
      },
      { say: 'In 630 he entered Mecca with a large following and cleared the Kaaba of idols. He died in Medina in 632, and most of Arabia was by then Muslim.' },
      { say: 'A scholar’s caution: our knowledge of his life comes from the Qur’an, hadith, and biographies written a century or more after he lived.' },
      { say: 'Historians therefore disagree about details. Muslims, in turn, treat this early account as sacred history. We describe both and rule on neither.' },
      {
        say: 'Who should lead now? Abu Bakr, his close friend and father-in-law, was chosen as the first caliph, meaning “successor.”',
        board: {
          title: 'Who leads after 632?',
          lines: [
            'Sunni: the community chose Abu Bakr, then Umar, Uthman, Ali',
            'Shia: leadership belonged to Ali, cousin and son-in-law',
            'Names come from “Shi’at Ali,” the party of Ali',
          ],
        },
      },
      { say: 'Most Muslims became Sunni. A minority, the Shia, held that Muhammad had designated Ali and that leadership should stay in his family.' },
      { say: 'The split hardened in 680 at Karbala, in what is now Iraq, where Ali’s son Husayn was killed. Shia Muslims mourn him each year on Ashura.' },
      {
        check: {
          ask: 'Sunni and Shia Muslims share the Qur’an and the pillars. What began their split?',
          replies: ['A different Qur’an', 'A different calendar', 'A dispute over who should lead after Muhammad', 'A different language of prayer'],
          right: 2,
          why: 'Both groups share scripture and practice. The split began over leadership, and Karbala in 680 made it a lasting division.',
        },
      },
      {
        lab: {
          title: 'Why the year is 1, not 570',
          at: 0,
          intro: 'Come to the demonstration table. The calendar wheel is out. Let us see how Muslims count years, and why.',
          steps: [
            {
              do: 'Look at the months',
              see: 'The wheel shows twelve months. Each begins with the sighting of the new crescent moon and lasts 29 or 30 days. The ninth month is Ramadan.',
            },
            {
              do: 'Find year 1',
              ask: 'The Islamic calendar counts years “AH,” after the Hijra. What does year 1 mark?',
              replies: ['The move to Medina in 622', 'Muhammad’s birth', 'The first revelation', 'His death'],
              right: 0,
              why: 'The caliph Umar chose the Hijra, about seventeen years later. It marks the founding of the community, not a birthday.',
            },
            {
              do: 'Compare with the sun',
              see: 'Twelve moon months fall short of a solar year, so the Islamic calendar drifts through the seasons. Ramadan gets a little earlier every year in the solar calendar.',
            },
            {
              do: 'Predict the drift',
              ask: 'If Ramadan begins on March 1 one year, when will it begin the next year, roughly?',
              replies: ['About March 12', 'About Feb 18', 'March 1 again'],
              right: 1,
              why: 'The lunar year is about eleven days shorter than the solar year, so each month moves about eleven days earlier. It goes all the way around the seasons in about 33 years.',
            },
          ],
          record: 'In your own words: why would a community count years from a move rather than from a birth?',
          after: 'That one choice tells you a lot: for early Muslims, the community came first.',
        },
      },
      {
        solve: {
          title: 'How short is a lunar year?',
          prompt: 'A lunar month averages 29.5 days. A lunar year has 12 months. By how many whole days is a 365-day solar year longer?',
          answer: 11,
          unit: 'days',
          hints: ['First find the length of the lunar year: 12 × 29.5.', '12 × 29.5 = 354 days. Subtract that from 365.'],
          solution: '12 × 29.5 = 354 days in a lunar year. 365 − 354 = 11 days. That is why Ramadan moves about eleven days earlier each year.',
          after: 'Eleven days a year, so about 33 years for Ramadan to go all the way around.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how did the Sunni and Shia communities begin?',
          look: ['Ali', 'caliph', 'successor', 'Karbala'],
          model: 'After Muhammad died in 632 the community had to choose a leader. Most chose Abu Bakr as caliph and became Sunni. Some believed Muhammad had named Ali, his cousin and son-in-law, and became the Shia. The split deepened after Husayn was killed at Karbala in 680.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Muhammad was born in Mecca about 570, received revelations from about 610, and moved to Medina in 622, the Hijra.',
      'The Islamic calendar is lunar and counts from the Hijra, so Ramadan moves about eleven days earlier each year.',
      'After 632 a dispute over leadership produced the Sunni majority and the Shia minority, and Karbala in 680 hardened it.',
    ],
    words: [
      { term: 'Hijra', means: 'Muhammad’s move from Mecca to Medina in 622; year 1 of the calendar' },
      { term: 'ummah', means: 'the worldwide community of Muslims' },
      { term: 'caliph', means: 'successor to Muhammad as leader of the community' },
      { term: 'Sunni', means: 'the majority branch, which accepted the first caliphs' },
      { term: 'Shia', means: 'the branch that holds leadership belonged to Ali and his family' },
    ],
    homework: {
      deed: 'Find today’s Islamic date and the start of the next Ramadan',
      how: 'Search “Hijri date today” and write down today’s Islamic day, month and year. Then look up when the next Ramadan begins, and work out what date it began last year. Is the gap about eleven days? About ten minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'rel202-2',
    title: 'The Qur’an and the hadith',
    minutes: 13,
    goals: [
      'Describe the Qur’an’s structure and how Muslims treat it',
      'Tell the Qur’an from the hadith, and say what a chain of narrators is',
      'Explain how scholars study both',
    ],
    steps: [
      {
        say: 'Two kinds of text shape Muslim life. One is the Qur’an. The other is the hadith. They are different, and mixing them up is a common mistake.',
        board: {
          title: 'REL 202 · Lesson 2: Qur’an and hadith',
          lines: [
            'Qur’an: God’s words, revealed to Muhammad',
            'Hadith: reports of what Muhammad said and did',
            'Both are studied with great care',
          ],
        },
      },
      { say: 'Muslims believe the Qur’an is the word of God, revealed to Muhammad through the angel Gabriel over about 23 years, from 610 to 632.' },
      {
        say: 'It has 114 chapters, called surahs, made of verses. Apart from the short opening, the surahs run roughly from longest to shortest, not by date.',
        board: {
          title: 'The Qur’an at a glance',
          lines: [
            '114 surahs, each with a name',
            'Surah 1: al-Fatiha, “The Opening”',
            'Then roughly longest to shortest',
            'Meccan surahs: shorter; Medinan: longer, with laws',
          ],
        },
      },
      { say: 'It is in Arabic. Many Muslims call a translation an “interpretation of the meanings.” Millions memorize the text; a memorizer is a hafiz.' },
      { say: 'It is recited aloud in prayer, and recitation is an art with rules for sound and rhythm. Many Muslims hear it more often than they read it.' },
      {
        say: 'It speaks of figures familiar from the Bible: Abraham, Moses, Mary and Jesus. Mary has a chapter named for her, and Jesus is honored as a prophet.',
        board: {
          title: 'Shared figures, Arabic names',
          lines: [
            'Ibrahim (Abraham) · Musa (Moses)',
            'Maryam (Mary): Surah 19 is named for her',
            'Isa (Jesus): a prophet and the Messiah in Islam',
          ],
        },
      },
      {
        check: {
          ask: 'A visitor says the Qur’an is arranged in the order it was revealed. What is the best reply?',
          replies: ['Correct: it runs from first to last revelation', 'Not quite: after the opening, the surahs run roughly longest to shortest', 'It runs alphabetically by title', 'It is arranged by subject: law, then prayer, then history'],
          right: 1,
          why: 'The order is not chronological. Scholars and Muslims alike use other tools, such as commentary, to place verses in time.',
        },
      },
      { say: 'Who put it in book form? In the traditional account, the caliph Uthman had a standard copy made around 650. Scholars debate the details.' },
      { say: 'Muslims study meaning through tafsir, or commentary. Al-Tabari, who died in 923, wrote a classic one, explaining verse by verse.' },
      {
        lab: {
          title: 'The Qur’an and a hadith, at the shelf',
          at: 1,
          intro: 'Come to the sacred shelf. Imani has a study copy of the Qur’an on its stand, and a card showing one famous hadith. Notice both.',
          steps: [
            {
              do: 'Look at the stand',
              see: 'The Qur’an rests on a carved wooden stand, raised above the floor. Imani explains that many Muslims wash before touching the Arabic text, and never set anything on top of it.',
            },
            {
              do: 'Open to the first page',
              ask: 'Which surah opens the book?',
              replies: ['Al-Baqara, the longest', 'Al-Kawthar, the shortest', 'Al-Fatiha, “The Opening”'],
              right: 2,
              why: 'Al-Fatiha has seven verses and is recited in every cycle of the daily prayer. The longest surah, al-Baqara, comes second.',
            },
            {
              do: 'Read the hadith card',
              see: 'The card shows a famous report: “Actions are judged by intentions.” It is traced from the collector back through a chain of named narrators to Umar, a companion, and to the Prophet.',
            },
            {
              do: 'Find the chain',
              ask: 'In a hadith, the “isnad” is which part?',
              replies: ['The saying itself', 'The title of the book', 'The chain of narrators who passed it on'],
              right: 2,
              why: 'The isnad is the chain. The saying itself is the matn, the text. Scholars check who each narrator was, whether they met, and whether they were reliable.',
            },
          ],
          record: 'In your own words: why does it matter to know who passed a saying along?',
          after: 'A hadith is only as strong as its chain. That habit of checking sources is one of Islam’s great scholarly traditions.',
        },
      },
      {
        say: 'Now the hadith. A hadith is a report of what Muhammad said, did or approved. His example as a whole is called the sunnah, “the trodden path.”',
        board: {
          title: 'Hadith',
          lines: [
            'isnad: the chain of narrators',
            'matn: the text of the report',
            'sahih: sound · hasan: good · da’if: weak',
            'Sunni collections: Bukhari, Muslim (800s)',
          ],
        },
      },
      {
        say: 'Why collect them? The Qur’an gives general commands, such as to pray. The hadith show how: the details of prayer, fasting and daily manners.',
        board: {
          title: 'Two sources, working together',
          lines: [
            'Qur’an: “establish the prayer”',
            'Hadith: how Muhammad prayed, step by step',
            'Scholars use both, weighing each hadith’s grade',
          ],
        },
      },
      { say: 'After Muhammad died, many sayings circulated and some were invented. So scholars graded each report. Al-Bukhari and Muslim made famous collections.' },
      { say: 'Shia Muslims have their own collections, with sayings of Ali and the imams. Historians ask how early the reports are. The debate goes on.' },
      {
        check: {
          ask: 'A friend says, “The hadith are part of the Qur’an.” What is the best answer?',
          replies: ['Yes, they are chapters of it', 'No: the Qur’an is revelation; hadith are reports about Muhammad', 'Yes, but only the Sunni ones', 'No: they are the same, only translated'],
          right: 1,
          why: 'The Qur’an is believed to be God’s word. The hadith record what Muhammad said and did, and they are graded for reliability. Both guide practice, but they are different things.',
        },
      },
      {
        code: {
          title: 'Explain the difference to a classmate',
          kind: 'write',
          prompt: 'In two or three sentences, explain to a classmate the difference between the Qur’an and the hadith. Say what Muslims believe about each.',
          starter: 'The Qur’an and the hadith are the same.',
          tests: [
            { name: 'Names the Qur’an', uses: 'qur.?an', flags: 'i' },
            { name: 'Names the hadith', uses: 'hadith', flags: 'i' },
            { name: 'Says the Qur’an is revelation or God’s word, attributed to belief', uses: '(muslims|believers|tradition)[^.]*(word of god|revealed|revelation)|(word of god|revealed|revelation)[^.]*(muslims|believe)', flags: 'i' },
            { name: 'Says what hadith are', uses: 'sayings|reports|actions|example|deeds', flags: 'i' },
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: '25 to 80 words', words: [25, 80] },
          ],
          hints: [
            'Begin with the Qur’an: Muslims believe it is the word of God, revealed to Muhammad. Then turn to the hadith.',
            'The hadith are reports of the sayings and actions of Muhammad, passed down by chains of narrators and graded for reliability.',
          ],
          solution: 'Muslims believe the Qur’an is the word of God, revealed to Muhammad through the angel Gabriel. The hadith are reports of the sayings and actions of Muhammad, passed down by chains of narrators. Both guide Muslim life, but only the Qur’an is believed to be revelation itself.',
          review: 'A good answer attributes the belief about revelation to Muslims, names the hadith as reports of Muhammad’s sayings and actions, and keeps the two distinct.',
          after: 'Simple and fair: “Muslims believe,” then the plain fact. That is the whole habit.',
        },
      },
      {
        note: {
          prompt: 'In your own words, write one line on what the Qur’an is and one on what the hadith are.',
          example: 'Qur’an: Muslims believe it is God’s word. Hadith: reports of what Muhammad said and did.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The Qur’an has 114 surahs, runs roughly longest to shortest after al-Fatiha, and is recited and memorized in Arabic.',
      'Hadith are graded reports of what Muhammad said and did, each with a chain of narrators (isnad) and a text (matn).',
      'Muslims have long studied both with great care: tafsir for the Qur’an, and a science of grading for the hadith.',
    ],
    words: [
      { term: 'surah', means: 'a chapter of the Qur’an' },
      { term: 'hafiz', means: 'one who has memorized the whole Qur’an' },
      { term: 'tafsir', means: 'commentary that explains the Qur’an verse by verse' },
      { term: 'hadith', means: 'a report of what Muhammad said, did or approved' },
      { term: 'isnad', means: 'the chain of narrators behind a hadith' },
      { term: 'sunnah', means: 'the example of Muhammad, as recorded in hadith' },
    ],
    homework: {
      deed: 'Read Surah 1 and Surah 112 in two translations and write what they say',
      how: 'Open the Qur’an site Quran.com and read Surah 1 (al-Fatiha) and Surah 112 (al-Ikhlas) in two English translations. Write two sentences on what each says about God. Treat it as you would any sacred text. About fifteen minutes.',
      link: 'https://quran.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'rel202-3',
    title: 'Law, theology and Sufism',
    minutes: 14,
    goals: [
      'Name the five pillars and what each asks',
      'Explain what sharia and fiqh are and why there are several schools',
      'Describe what Sufism is and give one example',
    ],
    steps: [
      {
        say: 'Today: how Muslims live their faith day to day, how scholars reason about it, and the mystical path inside it. We start with the five pillars.',
        board: {
          title: 'REL 202 · Lesson 3: Pillars, law, mysticism',
          lines: [
            'The five pillars: the core practices',
            'Law: sharia and fiqh, and four schools',
            'Theology and Sufism',
          ],
        },
      },
      {
        say: 'The five pillars are the core practices nearly all Muslims share. A famous hadith says Islam is built on them, like a house on five posts.',
        board: {
          title: 'The five pillars',
          lines: [
            '1 Shahada: the declaration of faith',
            '2 Salat: prayer five times a day, facing Mecca',
            '3 Zakat: giving a share of savings to the needy',
            '4 Sawm: fasting in Ramadan, dawn to sunset',
            '5 Hajj: pilgrimage to Mecca, once if able',
          ],
        },
      },
      { say: 'The shahada is one sentence: “There is no god but God, and Muhammad is the messenger of God.” Saying it sincerely is how a person becomes Muslim.' },
      { say: 'Salat is the five daily prayers: dawn, midday, afternoon, sunset and night, with set movements of standing, bowing and prostrating, facing Mecca.' },
      { say: 'Zakat is a yearly gift to the needy, about 2.5 percent of savings above a minimum. Sawm is fasting from food and drink in Ramadan, dawn to sunset.' },
      { say: 'Hajj is a pilgrimage to Mecca in the twelfth month, required once in a lifetime for those who are healthy and can afford it. Millions go each year.' },
      {
        check: {
          ask: 'Which pillar asks a Muslim to give part of their savings each year to people in need?',
          replies: ['Hajj', 'Sawm', 'Shahada', 'Zakat'],
          right: 3,
          why: 'Zakat means “purification” and is a set share, about 2.5 percent of qualifying savings. Sawm is fasting, Hajj is the pilgrimage, and the shahada is the declaration of faith.',
        },
      },
      {
        lab: {
          title: 'The misbaha, and prayer by counting',
          at: 2,
          intro: 'Come to the prayer case. Imani is holding a misbaha, a string of prayer beads. Muslims use them to count remembrances after prayer.',
          steps: [
            {
              do: 'Look at the beads',
              see: 'The misbaha has 99 beads, in three groups of 33, with a marker after each group. Shorter strings of 33 are common too. Imani says it is not required: many people just count on their fingers.',
            },
            {
              do: 'Learn the pattern',
              ask: 'After prayer, many say “glory to God” 33 times, “praise be to God” 33 times and “God is greatest” 34 times. What is the total?',
              replies: ['99', '100', '66'],
              right: 1,
              why: '33 + 33 + 34 = 100. Some people say each 33 times and so reach 99, matching the traditional ninety-nine names of God.',
            },
            {
              do: 'Ask what the counting is for',
              see: 'Imani says the beads let the hands stay busy while the mind rests on the words. This practice is called dhikr, “remembrance.” Other traditions use beads in a similar way.',
            },
            {
              do: 'Place it among the pillars',
              ask: 'These remembrances follow which pillar?',
              replies: ['Zakat', 'Salat, the daily prayer', 'Hajj'],
              right: 1,
              why: 'They are said after the daily prayer, the second pillar. The beads are an aid, not a pillar.',
            },
          ],
          record: 'In your own words: what might counting beads do for a person that silent thought does not?',
          after: 'Repetition steadies the mind. You will see beads again in Hindu and Buddhist practice, in REL 203.',
        },
      },
      {
        solve: {
          title: 'Working out zakat',
          prompt: 'Using the simple rule of 2.5 percent, and assuming her savings are above the minimum, how much zakat is due on $8,000 held for a full lunar year?',
          answer: 200,
          unit: 'dollars',
          hints: ['2.5 percent is 0.025.', '0.025 × 8,000 = 200.'],
          solution: '2.5% = 0.025. 0.025 × $8,000 = $200. In real life, people check the minimum amount and what counts as savings with a local scholar or a zakat calculator.',
          after: 'The rule is simple; the details are for a scholar. That is what fiqh is for.',
        },
      },
      {
        say: 'Now law. Sharia means “the way,” the path to water in desert Arabic. Fiqh is the human work of scholars figuring out what that path asks in each case.',
        board: {
          title: 'Sharia and fiqh',
          lines: [
            'Sharia: God’s way, in principle',
            'Fiqh: scholars’ rulings on how to follow it',
            'Classic Sunni sources: Qur’an, sunnah, consensus, analogy',
          ],
        },
      },
      { say: 'Four Sunni schools of law took shape in the 700s and 800s: Hanafi, Maliki, Shafi’i and Hanbali. Shia Muslims follow Ja’fari law. Each is respected.' },
      { say: 'The schools agree on the pillars and differ on details, as scholars weighed sources differently. For most Muslims, “sharia” means personal practice.' },
      { say: 'Theology, called kalam, asks how God’s power fits human free will, and how far reason goes. Ash’ari and Maturidi schools shaped Sunni belief.' },
      {
        say: 'Sufism is the mystical side of Islam. Sufis seek closeness to God through remembrance, music, poetry and a teacher, in groups called orders.',
        board: {
          title: 'Sufism',
          lines: [
            'Goal: closeness to God, by love and remembrance',
            'Dhikr: repeating God’s names, sometimes with music',
            'Rumi (1207–1273): poet; the Mevlevi “whirling” order',
            'Some Muslims object to some Sufi practices',
          ],
        },
      },
      { say: 'The poet Rumi lived in Konya, in what is now Turkey. His verse is widely read in English today, and his followers formed the whirling order.' },
      {
        check: {
          ask: 'A scholar rules on how zakat applies to a new kind of investment. Which part of Islamic law is that?',
          replies: ['Fiqh, scholarly reasoning applied to a case', 'The shahada', 'Sufi dhikr', 'A hadith grade'],
          right: 0,
          why: 'Fiqh is the work of applying the sources to cases, new ones included. The shahada is a declaration of faith, and dhikr is remembrance.',
        },
      },
      {
        note: {
          prompt: 'List the five pillars in your own words, with one phrase each.',
          example: 'Shahada: declaring faith. Salat: daily prayer. Zakat: charity. Sawm: fasting. Hajj: pilgrimage.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The five pillars are the shahada, daily prayer, zakat, fasting in Ramadan, and the hajj once in a lifetime for those able.',
      'Sharia is God’s way in principle; fiqh is scholars’ reasoning, and the four Sunni schools and Ja’fari law differ on details, not on the pillars.',
      'Sufism is Islam’s mystical path of remembrance and love, with figures such as Rumi.',
    ],
    words: [
      { term: 'shahada', means: 'the declaration of faith, the first pillar' },
      { term: 'salat', means: 'the five daily prayers' },
      { term: 'zakat', means: 'yearly charity, about 2.5 percent of qualifying savings' },
      { term: 'hajj', means: 'the pilgrimage to Mecca' },
      { term: 'fiqh', means: 'Islamic jurisprudence: scholars’ reasoning about the law' },
      { term: 'dhikr', means: 'remembrance of God, by repeated words' },
      { term: 'Sufism', means: 'the mystical tradition within Islam' },
    ],
    homework: {
      deed: 'Look up today’s five prayer times in your town and note how they shift',
      how: 'Search “prayer times” plus your city and write down the five times today. Check again in a week: which times moved, and why would a sun-based schedule change? Then read one short poem attributed to Rumi in translation. About fifteen minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'rel202-4',
    title: 'Islam today: diversity across the world',
    minutes: 13,
    goals: [
      'Give the size and spread of the Muslim world, and where most Muslims live',
      'Describe Muslim life in at least three regions',
      'Avoid the common stereotypes in how you speak of Muslims',
    ],
    steps: [
      {
        say: 'One more lesson, and it may surprise you. Islam is not one culture. It is a faith of about two billion people, and they live very differently.',
        board: {
          title: 'REL 202 · Lesson 4: Islam today',
          lines: [
            'About 1.9–2 billion Muslims, roughly a quarter of people',
            'Most are in Asia and Africa, not the Arab world',
            'Many ways of living one faith',
          ],
        },
      },
      { say: 'Roughly one in four people on Earth is Muslim. By the numbers, Islam is the second-largest religion in the world, after Christianity.' },
      { say: 'Where do they live? Indonesia has long had the most, over two hundred million. Pakistan, India and Bangladesh each have well over a hundred million.' },
      { say: 'A common mistake is to think Muslim means Arab. Arabs are only about a fifth of the world’s Muslims, and not all Arabs are Muslim.' },
      {
        say: 'About nine in ten Muslims are Sunni and about one in ten Shia. The Shia are a majority in Iran, Iraq, Azerbaijan and Bahrain.',
        board: {
          title: 'The Muslim world, in numbers',
          lines: [
            'Sunni: about 85–90%',
            'Shia: about 10–13%',
            'Indonesia: long the largest Muslim population',
            'Arabs: about one in five',
            'U.S.: roughly 1% of adults',
          ],
        },
      },
      {
        check: {
          ask: 'A coworker says, “Muslims are mostly Arabs.” What is the best response?',
          replies: ['That is right: most live in Arab countries', 'Only about a fifth are Arab; most live in South and Southeast Asia and Africa', 'Almost none are Arab', 'Muslims are found only in the Middle East'],
          right: 1,
          why: 'Language and ethnicity are different from religion. Most Muslims are in Asia and Africa, and Indonesia has long had the largest Muslim population.',
        },
      },
      {
        lab: {
          title: 'A map of the Muslim world',
          at: 0,
          intro: 'Come to the demonstration table. Imani has laid out a map with a dot for each country’s Muslim population. Let us read it.',
          steps: [
            {
              do: 'Find the biggest dot',
              ask: 'Of these countries, which has the most Muslims?',
              replies: ['Saudi Arabia', 'Egypt', 'Indonesia', 'Turkey'],
              right: 2,
              why: 'Of these, Indonesia has far the most. Saudi Arabia has Mecca and Medina, but a much smaller population.',
            },
            {
              do: 'Look at West Africa',
              see: 'In Senegal, Sufi orders are strong. The Mouride order holds a great pilgrimage each year to the city of Touba, drawing huge crowds. Many Muslims there are farmers or traders.',
            },
            {
              do: 'Look at the United States',
              see: 'About one percent of U.S. adults are Muslim: immigrants from South Asia and the Middle East, Black American Muslims whose roots go back generations, and converts of every background.',
            },
            {
              do: 'Check what the map shows',
              ask: 'What is the lesson of this map?',
              replies: ['Muslim life is the same everywhere', 'Islam is the one faith that never varies by place', 'One faith, many cultures: practice varies with place, language and community'],
              right: 2,
              why: 'The pillars are shared, but food, dress, music, holidays and customs vary, as in any world religion.',
            },
          ],
          record: 'In your own words: name two places and one way Muslim life there differs from the other.',
          after: 'The map teaches caution: never describe “Muslims” by one place, one country, or one custom.',
        },
      },
      {
        say: 'In Indonesia, Nahdlatul Ulama, founded in 1926, has tens of millions of members. It follows Sunni law and honors local custom.',
        board: {
          title: 'Four places, four stories',
          lines: [
            'Indonesia: Nahdlatul Ulama; Sunni law, local custom',
            'Senegal: Sufi orders, the Mouride pilgrimage to Touba',
            'Turkey: founded a secular republic in 1923; most are Muslim',
            'U.S.: immigrants, converts, Black Muslim communities',
          ],
        },
      },
      { say: 'Turkey was founded as a secular republic in 1923, though most people are Muslim. In Bosnia and Albania, Muslims have lived in Europe for centuries.' },
      { say: 'In China, Muslims number in the tens of millions, mostly Hui and Uyghur. About half of Nigerians are Muslim. Each place has its own story.' },
      {
        say: 'Another stereotype is that Muslims all dress, eat and sound alike. Dress, food and music change with place; the pillars do not.',
      },
      {
        say: 'The big festivals are Eid al-Fitr, ending Ramadan, and Eid al-Adha, in hajj season. Both bring prayer, family and food, in Jakarta or Detroit.',
        board: {
          title: 'The two Eids',
          lines: [
            'Eid al-Fitr: the end of the Ramadan fast',
            'Eid al-Adha: in hajj season; sharing and charity',
            'Prayer, family, food, new clothes, gifts to the poor',
          ],
        },
      },
      { say: 'In any place Muslims differ: some are strictly observant, some less so. Reformers, Sufis and traditionalists argue among themselves.' },
      { say: 'In the U.S., Muslim history goes back to enslaved Africans. Malcolm X’s 1964 hajj made the pilgrimage known to many Americans.' },
      {
        check: {
          ask: 'You read an article that says, “Muslims believe X.” You know several Muslims who do not. What should you do?',
          replies: ['Believe the article: it is a generalization', 'Ask who it means: a scholar, a group, a country, a movement', 'Assume your friends are not real Muslims', 'Decide Islam has no rules'],
          right: 1,
          why: 'Generalizing about a huge faith usually hides who is meant. Naming the group or place is more accurate and more fair.',
        },
      },
      {
        code: {
          title: 'Three regions, three sentences',
          kind: 'write',
          prompt: 'In three or four sentences, describe Muslim life in at least three different places. Name the places and avoid claims about “all Muslims.”',
          starter: 'All Muslims live in the Middle East.',
          tests: [
            { name: 'Names at least three places', count: '(indonesia|pakistan|india|bangladesh|nigeria|egypt|turkey|senegal|iran|iraq|saudi|morocco|bosnia|united states|america|china|malaysia|syria)', min: 3, flags: 'i' },
            { name: 'No “all Muslims”', lacks: '\\ball (the )?muslims', flags: 'i' },
            { name: 'Gives at least one real detail (a group, festival, or custom)', uses: 'sufi|order|eid|ramadan|mosque|hajj|pilgrim|festival|prayer|farm|trad', flags: 'i' },
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: '30 to 90 words', words: [30, 90] },
          ],
          hints: [
            'Pick three places from today: Indonesia, Senegal, the United States, Turkey, Bosnia, Nigeria. One sentence on each.',
            'Give each place one detail: Nahdlatul Ulama in Indonesia, the Mouride pilgrimage to Touba in Senegal, Black American Muslim communities in the U.S.',
          ],
          solution: 'In Indonesia, home to more Muslims than any Arab country, the group Nahdlatul Ulama joins Islamic law with local custom. In Senegal, many Muslims belong to Sufi orders such as the Mourides, whose members make a great pilgrimage to Touba each year. In the United States, Muslims include immigrants, converts and Black American communities with roots going back generations.',
          review: 'A good answer names three real places, gives one real detail for each, and does not generalize about all Muslims.',
          after: 'Three places, three details, no generalizing. That is how to speak accurately about a faith of two billion people.',
        },
      },
      {
        note: {
          prompt: 'Write two ways Muslim life varies between places, and one stereotype you will avoid.',
          example: 'Indonesia and Senegal differ in language and in which groups are strong. I will not say “Muslims” means Arabs.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'About a quarter of humanity is Muslim; most live in Asia and Africa, Indonesia has the most, and Arabs are about a fifth.',
      'About nine in ten Muslims are Sunni and about one in ten Shia, with many movements and customs inside each.',
      'Speak of Muslims by place and group, not as one people: Indonesia, Senegal, Turkey and the U.S. each tell a different story.',
    ],
    words: [
      { term: 'Eid al-Fitr', means: 'the festival ending Ramadan' },
      { term: 'Eid al-Adha', means: 'the festival of sacrifice, during the hajj' },
      { term: 'Nahdlatul Ulama', means: 'Indonesia’s huge Muslim organization, founded in 1926' },
      { term: 'secular', means: 'not run by or tied to a religion' },
      { term: 'stereotype', means: 'a fixed, oversimplified idea about a whole group' },
    ],
    homework: {
      deed: 'Read one Pew report on Muslims and note three facts',
      how: 'On the Pew Research Center’s religion pages, find a report on the world’s Muslims. Write down three facts you did not know and one stereotype they correct. About twenty minutes.',
      link: 'https://www.pewresearch.org/religion/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'rel202-5',
    title: 'Reading a passage with its context',
    minutes: 12,
    goals: [
      'Cite a Qur’an passage by surah and verse and find it again',
      'Read a short surah for voice, setting and theme',
      'Compare translations and say why they differ',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. In lesson 2 you learned what the Qur’an is. Now you use that: read one short passage the way a careful scholar does.',
        board: {
          title: 'REL 202 · Lesson 5: Reading with context',
          lines: [
            'Who is speaking, and to whom?',
            'Meccan or Medinan: when was it revealed?',
            'Where do translators differ?',
            'What have commentators said?',
          ],
        },
      },
      { say: 'Start with a real situation. A coworker says, “The Qur’an says…” and quotes one line from social media.' },
      { say: 'Your first move is not to agree or argue. It is to find the line, in a full text, with its neighbors.' },
      { say: 'Qur’an citations use two numbers. “Qur’an 112:1” means surah 112, verse 1. Nearly all translations number the verses the same way.' },
      {
        say: 'A good citation lets a stranger find the words in a minute. Always name the translation you used, because English wording changes.',
        board: {
          title: 'Checking a citation',
          lines: [
            '“Qur’an 112:1” = surah 112, verse 1',
            'Find it in a full translation, not a screenshot',
            'Read the verses just before and after',
            'Write down which translation you used',
          ],
        },
      },
      { say: 'Our practice text is Surah 112, al-Ikhlas, “Sincerity.” It has four short verses.' },
      { say: 'It says that God is One, the eternal refuge, who has no child and no parent, and has no equal.' },
      { say: 'Who is speaking? The surah opens with “Say,” so God is addressing Muhammad, and through him the listener. Notice the voice first.' },
      { say: 'When was it revealed? The traditional order and most scholars count it Meccan, from the years of preaching one God among many idols.' },
      {
        say: 'Put it together as reading notes. Four short observations keep you from lifting a line out of its setting.',
        board: {
          title: 'Surah 112: reading notes',
          lines: [
            'Voice: God commands Muhammad, “Say…”',
            'Setting: usually counted Meccan',
            'Theme: God is One and has no equal',
            'Form: four verses, easy to memorize and recite',
          ],
        },
      },
      { say: 'Now translation. Arabic words can carry several shades, and translators must choose among them.' },
      { say: 'The word as-samad in verse 2 is rendered “the eternal refuge,” “the Absolute” and other ways. Neither is a mistake.' },
      {
        check: {
          ask: 'Two translations of 112:2 give different English for as-samad. What does this most likely show?',
          replies: ['One translator made an error', 'Arabic words carry several shades, so translators choose', 'The verse changed between printings', 'Only the Arabic matters, so translations are useless'],
          right: 1,
          why: 'Translation is interpretation. Comparing two or three translations shows where meaning is open, and commentary explains why a word was chosen.',
        },
      },
      { say: 'Then commentary. Tafsir shows how readers over the centuries understood a verse, so you are not guessing from English alone.' },
      {
        lab: {
          title: 'Two translations side by side',
          at: 1,
          intro: 'Come to the sacred shelf. Imani has put out two study cards of Surah 112 in different English translations. Let us compare them like scholars.',
          steps: [
            {
              do: 'Find the surah',
              see: 'Surah 112 is near the end of the book, one of the shortest chapters. Imani sets the two cards beside the stand, never on it.',
            },
            {
              do: 'Compare verse 2',
              see: 'Card A reads “the eternal refuge.” Card B reads “the Absolute.” Both translate as-samad, a word that can mean the one all depend on.',
            },
            {
              do: 'Decide what to write',
              ask: 'For a short report, what is the fairest way to give verse 2?',
              replies: ['Pick the nicer English and say nothing', 'Quote one, name the translation, and note the other wording', 'Leave verse 2 out'],
              right: 1,
              why: 'Naming the translation and noting the alternative takes one sentence. It tells the reader the English is one reading of the Arabic.',
            },
            {
              do: 'Read the verses around it',
              see: 'Verses 1 to 4 make a single short declaration. Read alone, verse 2 loses its setting; read together, the surah is one clear statement.',
            },
          ],
          record: 'In your own words: what did the two cards teach you about reading a translation?',
          after: 'Good. A citation, a translation named, a context noted: that is the whole method.',
        },
      },
      {
        check: {
          ask: 'A post cites “Qur’an 112:7.” You find that Surah 112 has only four verses. What is the best step?',
          replies: ['Assume it is in another surah and move on', 'Share it, since it sounds right', 'Pick whichever translation fits the quote', 'Treat the citation as wrong and ask the poster for the source'],
          right: 3,
          why: 'A citation that does not exist cannot be checked. Asking politely for the source is fair; sharing the line spreads a possible error.',
        },
      },
      {
        say: 'Here is why one surah matters so much in practice. Al-Fatiha, the opening surah, has seven verses and is recited in each unit of the prayer.',
        board: {
          title: 'Al-Fatiha in the daily prayer',
          lines: [
            'Surah 1, seven verses, “The Opening”',
            'Recited in each unit (rak‘a) of the prayer',
            'The five daily prayers have 2, 4, 4, 3 and 4 units',
            'Count the units, then multiply',
          ],
        },
      },
      {
        solve: {
          title: 'Verses of al-Fatiha in a day',
          prompt: 'The five obligatory daily prayers have 2, 4, 4, 3 and 4 units. Assume al-Fatiha, 7 verses, is recited once in every unit. How many verses of it are recited in a day?',
          answer: 119,
          unit: 'verses',
          hints: ['First add the units: 2 + 4 + 4 + 3 + 4.', 'That is 17 units. Multiply 17 by 7.'],
          solution: '2 + 4 + 4 + 3 + 4 = 17 units. 17 × 7 = 119 verses a day. Many Muslims say this one surah more than any other text.',
          after: 'Some schools allow a short alternative in the last units of longer prayers, but 119 is the usual count.',
        },
      },
      {
        code: {
          title: 'Write your reading note',
          kind: 'write',
          prompt: 'In three or four sentences, write reading notes on Surah 112 for a classmate. Cite the surah by number, say who speaks, say what it is about, and mention translation.',
          starter: 'Surah 112 is about God.',
          tests: [
            { name: 'Cites surah 112', uses: '112' },
            { name: 'Says who is speaking or that it begins with “Say”', uses: 'say|speaks|speaker|addresses|voice', flags: 'i' },
            { name: 'Says what it is about', uses: 'one god|god is one|no equal|oneness|unity', flags: 'i' },
            { name: 'Mentions a translation', uses: 'translat', flags: 'i' },
            { name: 'Three or four sentences', sentences: [3, 4] },
            { name: '30 to 90 words', words: [30, 90] },
          ],
          hints: [
            'Open with the citation: Surah 112 is four verses long. Then say who speaks: it begins with “Say.”',
            'Say its theme in your own words, then add a sentence naming the translation you read and noting that others differ.',
          ],
          solution: 'Surah 112 is four verses long and begins with “Say,” so God addresses Muhammad. Its theme is that God is One and has no equal. It is usually counted a Meccan surah. I would name my translation in a report, since other translations word verse 2 differently.',
          review: 'A good note cites the surah, notes the voice and theme, treats the setting with “usually,” and shows awareness that translations differ.',
          after: 'Short, cited and careful. You could hand that to a professor.',
        },
      },
      {
        note: {
          prompt: 'Write the four questions you will ask of any passage before you quote it.',
          example: 'Who speaks? When? How do translations differ? What do commentators say?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A citation like “Qur’an 112:1” is surah and verse; name the translation so a stranger can find the words.',
      'Read a passage for voice, setting and theme before quoting it, and read the verses around it.',
      'Translations are interpretations: compare two, and note where an Arabic word allows more than one English choice.',
    ],
    words: [
      { term: 'citation', means: 'a reference exact enough for a stranger to find the passage' },
      { term: 'al-Ikhlas', means: 'Surah 112, “Sincerity,” a short surah on God’s oneness' },
      { term: 'as-samad', means: 'a word in 112:2 often rendered “the eternal refuge”' },
      { term: 'Meccan', means: 'a surah usually placed before the move to Medina' },
      { term: 'rak‘a', means: 'one unit of the prayer: standing, bowing and prostrating' },
    ],
    homework: {
      deed: 'Compare two translations of Surah 112 and write a four-line reading note',
      how: '1) Open a free Qur’an site and read Surah 112 in two different English translations. 2) Copy verse 2 from each and note the difference. 3) Write four lines: who speaks, the setting, the theme, and which translation you used. 4) Save it as your note. About twenty minutes.',
      link: 'https://quran.com/112',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'rel202-6',
    title: 'Weighing a hadith and a viral quote',
    minutes: 12,
    goals: [
      'Trace a hadith to its collection and read its grade',
      'Check whether a chain of narrators could be unbroken',
      'Answer an unsourced “the Prophet said” post fairly',
    ],
    steps: [
      {
        say: 'You know a hadith has a chain and a text. Today you use that to weigh real claims, the kind that arrive in a group chat with no source.',
        board: {
          title: 'REL 202 · Lesson 6: Weighing a hadith',
          lines: [
            'Find the collection and the number',
            'Read the chain: who, and could they have met?',
            'Read the grade: sahih, hasan, da’if',
            'Ask what the text meant in its setting',
          ],
        },
      },
      { say: 'The case: a friend posts, “The Prophet said something shocking,” with a quote and nothing more.' },
      { say: 'Muslims and non-Muslims alike share lines like this, and many are misquoted, shortened or invented.' },
      { say: 'Step one is to find it. Real hadith sit in named collections with numbers, such as Sahih al-Bukhari and Sahih Muslim.' },
      {
        say: 'Al-Bukhari died in 870 and Muslim in 875. Free online libraries let you search their books by words or by number.',
        board: {
          title: 'Step one: find it',
          lines: [
            'Search the words in a hadith library',
            'Note the collection and the number',
            'No match? A warning sign, not yet proof',
            'Sahih al-Bukhari (d. 870) · Sahih Muslim (d. 875)',
          ],
        },
      },
      { say: 'Step two is the chain. Each narrator must have lived at the right time and place to have heard from the one before him.' },
      { say: 'Scholars wrote whole biographical dictionaries to check this: who each narrator was, when he lived, and whether he was honest and accurate.' },
      {
        say: 'A gap in the chain weakens a report. Here are the questions scholars ask of every link.',
        board: {
          title: 'How a chain is tested',
          lines: [
            'Did the narrators live at the same time?',
            'Could they have met in the same place?',
            'Were they known to be honest and accurate?',
            'Does another chain report the same thing?',
          ],
        },
      },
      {
        solve: {
          title: 'Can the chain hold?',
          prompt: 'A report says narrator A (born 700) heard directly from B, who died in 680. B’s death came how many years before A was born?',
          answer: 20,
          unit: 'years',
          hints: ['Subtract the earlier year from the later one: 700 − 680.', 'It is a gap of twenty years, so A and B cannot have met.'],
          solution: '700 − 680 = 20 years. B died twenty years before A was born, so A cannot have heard B directly. Someone is missing from the chain.',
          after: 'That is the arithmetic hadith scholars do all day: dates, places, and who could meet whom.',
        },
      },
      {
        check: {
          ask: 'A narrator born in 700 says he heard a saying directly from a man who died in 680. What does this suggest?',
          replies: ['The chain is probably sound', 'The chain probably has a gap, since they could not have met', 'The saying must be a Qur’an verse', 'The grade is automatically sahih'],
          right: 1,
          why: 'He was born twenty years after the man died, so someone is missing between them. Scholars count a break like this as a weakness in the chain.',
        },
      },
      { say: 'Step three is the grade. Sunni scholars commonly use sahih for sound, hasan for good and da’if for weak.' },
      { say: 'The grade is a judgment about the chain and the text. It is not an opinion about whether you like the topic.' },
      { say: 'Step four is the setting. A saying may answer a question or an event, so commentators ask whether it is a general rule or a word for a moment.' },
      {
        say: 'One well-known example: “Actions are judged by intentions.” It opens Sahih al-Bukhari and also appears in Muslim.',
        board: {
          title: 'A worked example',
          lines: [
            'Text: “Actions are judged by intentions”',
            'Found in: Bukhari (no. 1) and in Muslim',
            'Grade: sahih, by the collectors’ standards',
            'Use: what you mean to do matters as much as the act',
          ],
        },
      },
      {
        check: {
          ask: 'You search the major collections and cannot find a quote your friend posted. What is the fairest conclusion?',
          replies: ['It is a weak hadith', 'You cannot confirm it, so say so and ask for the source', 'Your friend invented it', 'It is from the Shia collections'],
          right: 1,
          why: 'Not finding a line proves little: it may be worded differently or sit in a book you did not search. “I cannot confirm this” is accurate and kind.',
        },
      },
      {
        check: {
          ask: 'A report has a weak chain, but its teaching also appears in the Qur’an. What is the accurate way to put it?',
          replies: ['The report is still weak, though its teaching has other support', 'The chain is now sahih', 'The Qur’an becomes weak too', 'The report is no longer a hadith'],
          right: 0,
          why: 'A grade belongs to one report. A teaching can be supported by the Qur’an or by sounder reports, while this report keeps its own grade.',
        },
      },
      { say: 'Respond kindly. Many people share a quote in good faith. “Where is this from? I would like to read it” works better than “that is fake.”' },
      {
        code: {
          title: 'Reply to an unsourced quote',
          kind: 'write',
          prompt: 'A friend posts a “the Prophet said” quote with no source. In three to five sentences, write a polite reply that asks for the source and names what you would check.',
          starter: 'That quote is fake.',
          tests: [
            { name: 'Asks for the source or collection', uses: 'source|collection|where', flags: 'i' },
            { name: 'Names the chain, narrators or isnad', uses: 'chain|isnad|narrator', flags: 'i' },
            { name: 'Mentions the grade or reliability', uses: 'grade|sahih|reliab', flags: 'i' },
            { name: 'Is polite and does not just call it fake', lacks: '\\b(fake|liar|stupid)\\b', flags: 'i' },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: '35 to 90 words', words: [35, 90] },
          ],
          hints: [
            'Start friendly: say you would like to read it, and ask where it comes from.',
            'Then say what you would check: the collection and number, the chain of narrators, and the grade.',
          ],
          solution: 'Thanks for sharing this. I would like to read more: do you know which collection it comes from, and the number? I would check the chain of narrators and how scholars grade it for reliability. Once I find the source I can tell you what I think.',
          review: 'A good reply stays warm, asks for the source, and names the chain and grade as what a careful reader checks.',
          after: 'That reply could go in any group chat and keep the friendship.',
        },
      },
      {
        note: {
          prompt: 'In your own words, list the four things you would check before repeating a hadith.',
          example: 'Where it is found, the chain, the grade, and the setting of the saying.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'To weigh a hadith, find its collection and number, read its chain, read its grade and ask about its setting.',
      'A chain is only as good as its links: narrators must have lived at the same time and been able to meet.',
      'A grade belongs to a report; when you cannot confirm a quote, say so kindly and ask for its source.',
    ],
    words: [
      { term: 'Sahih al-Bukhari', means: 'a major collection of hadith gathered by al-Bukhari, who died in 870' },
      { term: 'Sahih Muslim', means: 'a major collection gathered by Muslim, who died in 875' },
      { term: 'sahih', means: 'a hadith grade meaning sound' },
      { term: 'da‘if', means: 'a hadith grade meaning weak' },
      { term: 'narrator', means: 'a person in a hadith’s chain who passed it on' },
    ],
    homework: {
      deed: 'Look up one hadith in a free library and write its source card',
      how: '1) Open a free hadith library. 2) Search for “actions are judged by intentions” and open it. 3) Write a source card: the collection, the number, the first narrator named, and the grade if shown. 4) Add one sentence on what the saying means. About fifteen minutes.',
      link: 'https://sunnah.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'rel202-7',
    title: 'Dates, times and amounts: the practical math',
    minutes: 13,
    goals: [
      'Work out how the Islamic calendar drifts against the solar year',
      'Find the length of a fast from dawn and sunset times',
      'Apply the zakat rule to a stated threshold',
    ],
    steps: [
      {
        say: 'Much of lived Islam is arithmetic: which day, which hour, how much. Today you practice the numbers anyone planning around Muslim life needs.',
        board: {
          title: 'REL 202 · Lesson 7: Practical math',
          lines: [
            'The lunar calendar and its drift',
            'The length of a fast, dawn to sunset',
            'Zakat: 2.5 percent once above the threshold',
            'Say “around”: the moon decides the day',
          ],
        },
      },
      { say: 'Calendar first. Twelve lunar months of about 29.5 days make a year of 354 days. A solar year has 365.' },
      { say: 'So each Islamic month falls about eleven days earlier in the solar calendar every year.' },
      { say: 'Months begin with the new crescent. Some communities sight the moon, some calculate it, and some follow Mecca, so a start can differ by a day.' },
      {
        say: 'That is why an event notice should say “around” a date, and why you confirm with the local community close to the day.',
        board: {
          title: 'Planning around a moving date',
          lines: [
            'Ramadan is the 9th month; Eid al-Fitr is 1 Shawwal',
            'Dates drift about 11 days earlier each year',
            'Say “around March 1”, not “on March 1”',
            'Confirm with the local mosque close to the day',
          ],
        },
      },
      {
        lab: {
          title: 'Turn the calendar wheel',
          at: 0,
          intro: 'Come to the demonstration table. The great calendar wheel can be turned a year at a time. Let us watch Ramadan travel through the seasons.',
          steps: [
            {
              do: 'Set Ramadan on a date',
              see: 'Imani sets the wheel so Ramadan starts near March 10. The crescent marker sits at the ninth month.',
            },
            {
              do: 'Turn the wheel forward one year',
              see: 'The ninth month slides back to around February 27. Imani points out that the marker moved about eleven days earlier.',
            },
            {
              do: 'Turn it forward three years',
              ask: 'About how many days earlier is Ramadan after three years, compared with the start?',
              replies: ['About 11 days', 'About 33 days', 'About 3 days', 'About 90 days'],
              right: 1,
              why: 'Three years at about eleven days a year is thirty-three days. In about 33 years Ramadan travels all the way around the seasons.',
            },
            {
              do: 'Read the season',
              see: 'At thirty-three days earlier, Ramadan has moved from March to early February. A fast that began in winter cold will one day fall in summer heat.',
            },
          ],
          record: 'In your own words: what should a planner remember about Ramadan dates from year to year?',
          after: 'Exactly. Last year’s date is a starting point, never the answer.',
        },
      },
      {
        solve: {
          title: 'Three years of drift',
          prompt: 'Ramadan starts on March 10 one year and moves about 11 days earlier each year. How many days earlier does it start after three years?',
          answer: 33,
          unit: 'days',
          hints: ['Multiply the yearly shift by the number of years.', '11 × 3 is the answer.'],
          solution: '11 × 3 = 33 days earlier. Thirty-three days before March 10 is early February, so the month has moved from late winter into the middle of it.',
          after: 'Good. About 33 years brings it all the way around.',
        },
      },
      {
        say: 'Next, the fast. In Ramadan Muslims who are able fast from dawn to sunset, with no food or drink.',
        board: {
          title: 'Working out a fast',
          lines: [
            'Start: dawn (the first light)',
            'End: sunset, when the fast is broken',
            'Length = sunset time minus dawn time',
            'Exempt: the sick, travelers, and others',
          ],
        },
      },
      { say: 'Dawn and sunset change with the season and the place, so the fast is longer in some places than in others.' },
      { say: 'Count the hours the way you would for a work shift: from the start time to the end time, no more and no less.' },
      {
        solve: {
          title: 'How long is the fast?',
          prompt: 'In one town the fast begins at 5:10 AM and ends at sunset, 6:40 PM. How many hours long is the fast?',
          answer: 13.5,
          unit: 'hours',
          accept: ['13.5 hours', '13 1/2'],
          hints: ['From 5:10 AM to 5:10 PM is twelve hours. Then add the time to 6:40 PM.', 'From 5:10 PM to 6:40 PM is 1 hour 30 minutes, so 12 + 1.5.'],
          solution: '5:10 AM to 5:10 PM is 12 hours; 5:10 PM to 6:40 PM is 1 hour 30 minutes. 12 + 1.5 = 13.5 hours.',
          after: 'In a northern summer it can be much longer. The sick, travelers and others are exempt from fasting.',
        },
      },
      {
        check: {
          ask: 'You plan a team lunch during Ramadan for a mixed group. Which is the considerate choice?',
          replies: ['Schedule it at noon and say everyone must come', 'Offer a late-afternoon or after-sunset option and let people choose', 'Leave out every Muslim member without asking', 'Serve food and watch who declines'],
          right: 1,
          why: 'An option lets people take part on their own terms and costs little. Assuming nothing about any one person is the habit that works.',
        },
      },
      { say: 'Last, money. Zakat is about 2.5 percent of qualifying savings held a full lunar year, once they reach a threshold called the nisab.' },
      {
        say: 'The nisab is tied to the value of gold or silver, so it changes. Real people check it with a scholar or a zakat calculator.',
        board: {
          title: 'The zakat rule in three lines',
          lines: [
            'Savings held a full lunar year',
            'At or above the nisab: 2.5 percent of all of it',
            'Below the nisab: no zakat on that amount',
            'The nisab follows gold or silver prices',
          ],
        },
      },
      { say: 'Zakat is a duty on wealth held a year, such as savings, not a tax on each paycheck. It is meant for people in need, like the poor and those in debt.' },
      {
        solve: {
          title: 'A zakat example',
          prompt: 'Suppose the threshold is $5,000. A person has held $6,400 in savings for a full lunar year. Using 2.5 percent of all of it, how much zakat is due?',
          answer: 160,
          unit: 'dollars',
          hints: ['Savings are above the threshold, so zakat is due on the whole amount.', '2.5% is 0.025. Multiply 0.025 by $6,400.'],
          solution: '$6,400 is above the $5,000 threshold, so 2.5 percent of all of it: 0.025 × 6,400 = $160. The real nisab follows gold or silver prices.',
          after: 'The threshold here is an example only. Check the real one before you ever rely on it.',
        },
      },
      {
        check: {
          ask: 'A worker’s savings are below the nisab for the whole year. What does the rule say?',
          replies: ['She owes 2.5 percent anyway', 'She owes about half of 2.5 percent', 'She owes 5 percent', 'No zakat is due on that amount, though other giving is welcome'],
          right: 3,
          why: 'Zakat is owed only once savings reach the nisab. Below it, no zakat is due, though voluntary charity is always encouraged.',
        },
      },
      { say: 'Put the numbers together: the calendar drifts, the fast follows the sun, and zakat follows a threshold. Each asks you to check, not assume.' },
      {
        explain: {
          ask: 'In your own words: why should you say “around” a date for Ramadan or Eid, and who confirms it?',
          look: ['moon', 'lunar', 'eleven', 'confirm'],
          model: 'The Islamic calendar is lunar and follows the sighting or calculation of the new moon, so dates drift about eleven days earlier each year and can differ by a day between communities. So a planner says “around” a date and confirms with the local mosque close to the day.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The lunar year is about 354 days, so Ramadan moves about eleven days earlier each year and shifts 33 days in three.',
      'The fast runs from dawn to sunset, so its length depends on season and place; work it out from the two times.',
      'Zakat is 2.5 percent of qualifying savings once they reach the nisab; say “around” a date and confirm it locally.',
    ],
    words: [
      { term: 'nisab', means: 'the minimum savings, tied to gold or silver, at which zakat is due' },
      { term: 'lunar month', means: 'a month beginning with the new crescent moon, 29 or 30 days' },
      { term: 'moon sighting', means: 'the practice of looking for the new crescent to begin a month' },
      { term: 'iftar', means: 'the meal that breaks the fast at sunset' },
      { term: 'Eid', means: 'a festival day: Eid al-Fitr ends Ramadan, Eid al-Adha falls in hajj season' },
    ],
    homework: {
      deed: 'Make a one-page Ramadan planner: dates, fast length and a team lunch plan',
      how: '1) Look up the expected start of next Ramadan and write it as “around” a date. 2) Find your town’s dawn and sunset times for that week and work out the fast’s length in hours. 3) Write two ideas for a group event that works for people who are fasting. 4) Save the page. About thirty minutes.',
      link: 'https://www.timeanddate.com/moon/phases/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'rel202-8',
    title: 'Describing a community without stereotypes',
    minutes: 12,
    goals: [
      'Spot an over-generalization about Muslims and repair it',
      'Choose the right word for a group, a school or a tradition',
      'Write a fair description with a source and a fitting quantity word',
    ],
    steps: [
      {
        say: 'In lesson 4 you met the diversity of Muslim life. Today you practice the skill that turns that knowledge into good writing: describing people fairly.',
        board: {
          title: 'REL 202 · Lesson 8: Fair description',
          lines: [
            'Who exactly do you mean?',
            'Which word is accurate: Muslim, Arab, Sunni…?',
            'How many: some, many, most, all?',
            'What is your source?',
          ],
        },
      },
      { say: 'A common mistake is the word “the,” as in “the Muslims believe.” It treats nearly two billion people as one voice.' },
      { say: 'A fair writer asks three things: which Muslims, where, and how do we know?' },
      {
        say: 'The first fix is precision about who. “Muslims in Indonesia” or “members of one mosque” are far more accurate than “Muslims.”',
        board: {
          title: 'Three fixes for a vague sentence',
          lines: [
            'Narrow the group: who, where, when',
            'Use a quantity word that fits the evidence',
            'Name the source: a survey, a text, a person',
          ],
        },
      },
      { say: 'The second fix is the right word. Muslim means a follower of Islam. Arab is an ethnic and language group.' },
      { say: 'Sunni, Shia and Sufi mean different things. Sufism is a mystical tradition; many Sufis are Sunni and some are Shia.' },
      {
        check: {
          ask: 'Which sentence is the fairest description?',
          replies: ['Muslims believe women must stay home.', 'Views on women’s roles vary; many in some places are traditional, others not.', 'All Muslim women wear the same dress.', 'Islam is a religion of Arabs, so Arab customs are Islamic.'],
          right: 1,
          why: 'It narrows the group, uses “many” and “some,” and notes the range inside the community. It does not speak for everyone.',
        },
      },
      { say: 'The third fix is the quantity word. “All” and “never” are almost always false about a group this large.' },
      {
        say: '“Most” and “many” need a source. “Some” is safe, but it must not be used to smuggle in an insult.',
        board: {
          title: 'Quantity words',
          lines: [
            'all, never: almost always false',
            'most, many: need a source',
            'some, a few: safe, but never a sneer',
            'a number beats any of them',
          ],
        },
      },
      {
        solve: {
          title: 'What share is it?',
          prompt: 'In a survey of 1,000 people in one country, 960 said they fast in Ramadan. What percent said they fast?',
          answer: 96,
          unit: 'percent',
          hints: ['Divide 960 by 1,000.', '960 ÷ 1,000 = 0.96. Write it as a percent.'],
          solution: '960 ÷ 1,000 = 0.96, or 96 percent. “Nearly all of those surveyed” fits; “all Muslims” would claim far more than the survey measured.',
          after: 'A number lets your reader judge for themselves.',
        },
      },
      {
        check: {
          ask: 'In that survey 960 of 1,000 people in one country said they fast. Which wording is safest?',
          replies: ['All Muslims fast', 'Nearly all of those surveyed in that country said they fast in Ramadan', 'Muslims fast only when forced', 'Most Muslims fast, and no source is needed'],
          right: 1,
          why: 'The wording matches the evidence: a sample, a country and “nearly all.” It does not claim more than the survey showed.',
        },
      },
      { say: 'A stereotype often hides a half-truth. Something true of one place gets stretched over everyone.' },
      { say: 'For example, a custom common in one village gets described as “Islamic,” though Muslims elsewhere never practiced it.' },
      { say: 'Your job is to keep the true part and drop the stretch. That is not softening the truth. It is making it exact.' },
      {
        say: 'Respect matters too. Use the name a group uses for itself, ask rather than assume, and never ask one Muslim to speak for all.',
        board: {
          title: 'A short fairness checklist',
          lines: [
            'Did I say who, where and when?',
            'Does each “most” or “many” have a source?',
            'Did I use the group’s own name for itself?',
            'Would a member of this group call it fair?',
          ],
        },
      },
      {
        code: {
          title: 'Repair the sentence',
          kind: 'write',
          prompt: 'Rewrite this sentence fairly in two or three sentences: “Muslims all think alike and hate other religions.” Narrow the group, use a quantity word, and say what the evidence shows.',
          starter: 'Muslims all think alike and hate other religions.',
          tests: [
            { name: 'Uses a quantity word', uses: 'some|many|most|few|nearly', flags: 'i' },
            { name: 'Names a place, a group or a source', uses: 'survey|poll|country|countries|community|communities|scholars|mosque|Indonesia|Turkey|Senegal|Nigeria|Pakistan', flags: 'i' },
            { name: 'Says Muslims differ among themselves', uses: 'differ|diverse|vary|range|disagree', flags: 'i' },
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: '25 to 80 words', words: [25, 80] },
          ],
          hints: [
            'Drop the word “all.” Say that Muslims in different places hold a range of views, and name where the range is seen.',
            'End with the fair method: look at a survey or a community, and say what its evidence shows about relations with people of other faiths.',
          ],
          solution: 'Muslims differ widely in their views, and many in different countries and communities hold varied attitudes toward other religions. Surveys and local studies show a range, from close cooperation with neighbors of other faiths to disagreement. A fair writer names the community and the evidence rather than one view for everyone.',
          review: 'A fair rewrite replaces “all” with accurate quantity words, notes the range of views, and points to a community or a source.',
          after: 'That is the revision that turns a slur into a claim a reader can check.',
        },
      },
      {
        note: {
          prompt: 'Write one stereotype you have heard, and a fair sentence you could say in its place.',
          example: 'Stereotype: “Muslims are all Arab.” Fair: “Most Muslims live outside the Arab world.”',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Replace “the Muslims” with who, where and when; precision is the first fix.',
      'Use the right word: Muslim, Arab, Sunni, Shia and Sufi mean different things.',
      'Match your quantity words to the evidence, name the source, and respect the group’s own name for itself.',
    ],
    words: [
      { term: 'over-generalization', means: 'a claim about a whole group stretched from a few cases' },
      { term: 'quantity word', means: 'a word like some, many, most or nearly all that says how many' },
      { term: 'source', means: 'where a claim comes from: a survey, a text or a person' },
      { term: 'survey', means: 'a set of questions asked of a sample of people' },
      { term: 'half-truth', means: 'a claim that is true of some cases and false when stretched' },
    ],
    homework: {
      deed: 'Fix three over-generalized sentences from the news and write fair versions',
      how: '1) Find three sentences about Muslims or another faith in articles, comments or posts. 2) For each, write what is wrong: group too wide, quantity word, or no source. 3) Rewrite each fairly in one sentence. 4) Save the page. Do not post anything or name the writers. About twenty minutes.',
      link: 'https://www.pewresearch.org/religion/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'rel202-9',
    title: 'At the hospital: caring for a Muslim patient’s needs',
    minutes: 13,
    goals: [
      'Ask a patient about faith-related needs without assuming',
      'Name what you pass to the care team and what you leave to them',
      'Write a short SBAR handoff for the next shift',
    ],
    steps: [
      {
        say: 'Unit 3 is the job: how people paid to do this work do it today. Our first case is a hospital unit.',
        board: {
          title: 'REL 202 · Lesson 9: At the hospital',
          lines: [
            'The case: Mr. Rahman, 68, a hip replacement',
            'Ask, do not assume',
            'Tools: intake, chaplaincy, interpreter, handoff',
            'Result: a short handoff note',
          ],
        },
      },
      { say: 'Mr. Rahman, 68, is admitted for a planned hip replacement. Ramadan begins in a week, and his daughter has questions.' },
      { say: 'You work on the unit as a patient-care assistant. You do not diagnose or treat. Your job is to notice needs and pass them to the right person.' },
      {
        say: 'The first tool is the intake conversation. Many hospitals ask about faith or culture, as an option. A patient may leave it blank.',
        board: {
          title: 'The intake conversation',
          lines: [
            'Ask: “Anything about your faith we should know?”',
            'It is optional: respect a blank',
            'Never guess from a name or appearance',
            'Write his words, not your assumptions',
          ],
        },
      },
      { say: 'He tells you three things. He prays five times a day, he would like a caregiver of his own gender if possible, and he eats halal food.' },
      { say: 'Prayer first. Islamic teaching allows praying seated or lying down if one cannot stand. A clean space and the qibla, the direction of Mecca, help.' },
      { say: 'Modesty second. Many Muslim patients prefer same-gender caregivers and careful covering. You cannot always arrange it, but you can pass it on.' },
      {
        say: 'These are the needs you can notice. Each one is a request to pass on, not a decision for you to make.',
        board: {
          title: 'Needs you can notice',
          lines: [
            'Prayer: a clean space, direction, quiet, timing',
            'Modesty: covering, same-gender caregiver if possible',
            'Food: halal diet; ask the kitchen to check',
            'Fasting: his decision, with his doctor',
          ],
        },
      },
      {
        check: {
          ask: 'Mr. Rahman asks whether he can keep his Ramadan fast after surgery. What is your role?',
          replies: ['Tell him he must fast', 'Tell him he should not fast', 'Ask if he has told his doctor and pass the question to his nurse', 'Quote a scholar to settle it'],
          right: 2,
          why: 'Fasting after surgery is a medical and a religious question. It belongs to him, his clinician and, if he wishes, his imam. You pass it on.',
        },
      },
      { say: 'Islamic teaching allows the sick to skip fasting and make up the days later. So the choice is his, and it should be made with his doctor.' },
      {
        lab: {
          title: 'A bedside prayer check',
          at: 2,
          intro: 'Come to the prayer case. Imani has laid out replicas of what a bedside might need. Let us see what is useful and what is only offered.',
          steps: [
            {
              do: 'Look at what is in the case',
              see: 'A folded prayer mat, a small compass and a misbaha. Imani notes that none is required: a clean cloth or towel works as well.',
            },
            {
              do: 'Find the direction',
              ask: 'What is the qibla?',
              replies: ['The direction of Mecca', 'The direction of east', 'The direction of the door'],
              right: 0,
              why: 'Muslims face the Kaaba in Mecca for prayer. From any place the qibla is the direction toward it, which a compass app can show.',
            },
            {
              do: 'Think before you set anything up',
              ask: 'What should you do before placing a mat at a bedside?',
              replies: ['Place it, since every Muslim needs one', 'Ask him whether and how he wants it', 'Skip it, to avoid the question'],
              right: 1,
              why: 'Practice varies from person to person. Asking respects him and costs nothing.',
            },
            {
              do: 'Plan the quiet',
              see: 'Imani says the best help is often quiet: a short pause in routine care at prayer time, if the nurse agrees.',
            },
          ],
          record: 'In your own words: what is the difference between offering something and assuming it?',
          after: 'That difference is most of what good care is.',
        },
      },
      { say: 'Tool two is the chaplaincy or spiritual care department. Many hospitals have staff or visiting imams. You can offer a visit, but never insist.' },
      { say: 'Tool three is interpreter services. If he prefers another language, use a qualified interpreter for medical talk, not a family member.' },
      { say: 'Privacy matters. In the U.S., HIPAA limits who may be told about a patient’s care. Share his faith only with the care team.' },
      {
        check: {
          ask: 'Which is the best way to learn a patient’s food needs?',
          replies: ['“You’re Muslim, so you want halal, right?”', '“Are there any food needs we should tell the kitchen about?”', '“What is your name?”', 'Order halal for every Muslim-sounding name'],
          right: 1,
          why: 'An open question lets each patient say what he needs and does not assume from a name. Not every Muslim eats exactly the same way.',
        },
      },
      {
        say: 'Now the result. At shift change you hand off what you noticed. Hospitals often use SBAR: Situation, Background, Assessment and Recommendation.',
        board: {
          title: 'A handoff in SBAR form',
          lines: [
            'Situation: who, where, why you are writing',
            'Background: what he told you',
            'Assessment: what you noticed (not a diagnosis)',
            'Recommendation: what you ask the nurse to do',
          ],
        },
      },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'Write a short SBAR note for the next shift about Mr. Rahman. Label the four parts. Include his prayer, same-gender caregiver and fasting questions, and ask the nurse to follow up.',
          starter: 'Mr. Rahman is fine.',
          tests: [
            { name: 'Has a Situation part', uses: 'situation', flags: 'i' },
            { name: 'Has a Background part', uses: 'background', flags: 'i' },
            { name: 'Has an Assessment part', uses: 'assessment', flags: 'i' },
            { name: 'Has a Recommendation part', uses: 'recommend', flags: 'i' },
            { name: 'Mentions prayer', uses: 'prayer|pray', flags: 'i' },
            { name: 'Mentions fasting or Ramadan', uses: 'fast|ramadan', flags: 'i' },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Label four lines: Situation, Background, Assessment, Recommendation, each followed by a sentence.',
            'Under Recommendation, ask the nurse to talk with him about his fasting plan and offer the chaplain.',
          ],
          solution: 'Situation: Mr. Rahman, bed 12, is admitted for a hip replacement and begins Ramadan next week. Background: He told me he prays five times a day, prefers a caregiver of his own gender if possible, and eats halal. Assessment: He asked whether he can fast after surgery; I did not advise him. Recommendation: Please talk with him about fasting, check the halal diet order, and offer a chaplain visit.',
          review: 'A good note labels all four parts, reports his words, avoids advice or diagnosis, and asks the nurse for specific follow-up.',
          after: 'That note is what a charge nurse hopes to find at the start of a shift.',
        },
      },
      {
        note: {
          prompt: 'Write the one question you would ask any new patient about faith or culture, in your own words.',
          example: 'Is there anything about your faith or culture we should know to care for you well?',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Ask every patient an open question about faith or culture and respect a blank; never guess from a name.',
      'Prayer space, modesty, halal food and fasting are needs to notice and pass on; the fasting decision is his, with his doctor.',
      'Use chaplaincy and qualified interpreters, protect privacy, and hand off what you noticed in SBAR form.',
    ],
    words: [
      { term: 'qibla', means: 'the direction of the Kaaba in Mecca, faced in prayer' },
      { term: 'halal', means: 'permitted under Islamic law, as of food' },
      { term: 'SBAR', means: 'a handoff format: Situation, Background, Assessment, Recommendation' },
      { term: 'HIPAA', means: 'the U.S. law that protects the privacy of patient health information' },
      { term: 'chaplain', means: 'a spiritual care worker who serves people of any faith in an institution' },
    ],
    homework: {
      deed: 'Write a one-page SBAR handoff and an intake script for a practice patient case',
      how: '1) Invent a practice patient who is Muslim and has two needs (for example prayer and diet). Do not use a real person. 2) Write the intake question you would ask and what you would say if he leaves it blank. 3) Write an SBAR note for the next shift. 4) Read it aloud to someone and ask if anything sounds like an assumption. About thirty minutes.',
      link: 'https://www.hhs.gov/hipaa/index.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'rel202-10',
    title: 'In the workplace: prayer breaks and Ramadan schedules',
    minutes: 13,
    goals: [
      'State what U.S. law asks of an employer about religious practice',
      'Handle an accommodation request fairly and privately',
      'Write a clear reply that sets the arrangement down',
    ],
    steps: [
      {
        say: 'Our second case is a workplace. Religion at work is mostly scheduling, and a good supervisor handles it like any other scheduling problem.',
        board: {
          title: 'REL 202 · Lesson 10: In the workplace',
          lines: [
            'The case: Salma, a warehouse associate',
            'The law: reasonable religious accommodation',
            'Tools: request, schedule, break policy',
            'Result: a clear reply email',
          ],
        },
      },
      { say: 'You are a shift supervisor at a distribution center with about 120 workers. Salma asks for two short prayer breaks a day and Friday midday off.' },
      { say: 'Daily prayers fall in time windows. Midday and afternoon prayers often land inside a workday, each taking about ten minutes plus washing up.' },
      { say: 'Friday midday is the congregational prayer with a short sermon. It often takes about an hour with the trip to the mosque.' },
      {
        say: 'Now the law, in the U.S. Elsewhere the rules differ, so check yours. Here one federal law covers most workplaces.',
        board: {
          title: 'What the law says (U.S.)',
          lines: [
            'Title VII of the Civil Rights Act of 1964',
            'Employers with 15 or more workers',
            'Must accommodate a sincerely held religious practice',
            'Unless it causes undue hardship',
            'Enforced by the EEOC',
          ],
        },
      },
      { say: 'In 2023, in Groff v. DeJoy, the Supreme Court said “undue hardship” means substantial added cost, not a small cost or coworkers’ dislike.' },
      { say: 'Your first job is to talk. Ask what she needs, for how long, and what would work. Do not quiz her about her beliefs.' },
      { say: 'Tool one is the accommodation request: a short form or an email. Keep a copy, note the date, and keep it confidential.' },
      {
        say: 'Tool two is the schedule. Staggered break times, a quiet room, a shift swap or an earlier Friday shift often meet the need at little cost.',
        board: {
          title: 'Ways to make it work',
          lines: [
            'Stagger breaks so the line stays covered',
            'A quiet room or corner, if one exists',
            'A shift swap, or Friday moved earlier',
            'Make up the time at the end of the shift',
          ],
        },
      },
      {
        check: {
          ask: 'Salma asks for two ten-minute prayer breaks. What is the best first step?',
          replies: ['Say no because others do not get them', 'Ask her to prove she is religious', 'Tell the whole team why she gets breaks', 'Talk with her about timing and check what the schedule can do'],
          right: 3,
          why: 'The law starts with a conversation. You look for a workable arrangement and ask only what scheduling needs.',
        },
      },
      {
        solve: {
          title: 'What does it cost?',
          prompt: 'Salma takes 2 prayer breaks a day, 10 minutes each, 5 days a week, for 50 weeks. How many hours is that in a year?',
          answer: 83.3,
          tolerance: 0.5,
          unit: 'hours',
          hints: ['Minutes a week: 2 × 10 × 5.', 'That is 100 minutes a week. Times 50 weeks is 5,000 minutes; divide by 60.'],
          solution: '2 × 10 × 5 = 100 minutes a week. 100 × 50 = 5,000 minutes. 5,000 ÷ 60 = about 83.3 hours.',
          after: 'Against about 2,000 working hours, that is roughly four percent, and the time can often be made up.',
        },
      },
      { say: 'That number matters because “undue hardship” is about real cost. A common fix is to make up the time at the end of the shift.' },
      { say: 'In Ramadan a fasting worker may ask to start earlier, to leave before sunset, or to skip the lunch break and leave sooner.' },
      {
        say: 'Do not assume she needs it. Some Muslim workers fast and ask for nothing, and some do not fast. Ask, do not guess.',
        board: {
          title: 'A good accommodation conversation',
          lines: [
            'Listen: what, when and how long',
            'Offer options, not only yes or no',
            'Write down what was agreed',
            'Keep it private; no retaliation',
          ],
        },
      },
      { say: 'Her request is private. Tell her manager only what scheduling needs, not her reasons. Retaliating against someone who asks is itself unlawful.' },
      {
        check: {
          ask: 'A coworker complains that Salma “gets special treatment.” What is the right response?',
          replies: ['Explain her religion to the coworker', 'Say schedules are arranged for many reasons and you cannot discuss anyone’s', 'Take away her breaks', 'Ask Salma to explain it to the team'],
          right: 1,
          why: 'You protect her privacy and treat the complaint as a scheduling question. Her faith is not yours to explain.',
        },
      },
      { say: 'Now the result: a reply email. State what you can do, the exact times, how it will be tracked, and who to contact if something changes.' },
      {
        code: {
          title: 'Write the reply email',
          kind: 'write',
          prompt: 'Write a short email from the supervisor to Salma. Say you can arrange two ten-minute prayer breaks, that the details are private, and invite her to contact you if the schedule needs to change.',
          starter: 'No.',
          tests: [
            { name: 'Mentions the prayer breaks', uses: 'prayer|break', flags: 'i' },
            { name: 'Gives a time', uses: '\\d\\s?(a\\.?m|p\\.?m)|\\d:\\d\\d|noon|midday|morning|afternoon|lunch', flags: 'i' },
            { name: 'Says it is private', uses: 'private|confidential', flags: 'i' },
            { name: 'Invites her to get in touch', uses: 'contact|let me know|reach me|tell me', flags: 'i' },
            { name: 'Does not demand proof of faith', lacks: '\\b(prove|proof)\\b', flags: 'i' },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Open with thanks and a clear yes: you can arrange two ten-minute prayer breaks.',
            'Give the times (for example 12:30 and 3:30 PM), say the arrangement is confidential, and tell her how to reach you.',
          ],
          solution: 'Hi Salma, thank you for telling me what you need. I can arrange two ten-minute prayer breaks a day, at 12:30 PM and 3:30 PM, and I will adjust the schedule so the line is covered. I will note the time to make up at the end of your shift. This stays private between us and HR. Please contact me if the times need to change.',
          review: 'A good reply says yes plainly, gives the times, states privacy, and keeps the door open, without asking her to prove anything.',
          after: 'Clear, private and specific. That is how this should be done.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you would put in any accommodation request reply.',
          example: 'What I can do, the exact times, and who to contact if something changes.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'In the U.S., employers must accommodate sincerely held religious practice unless it causes undue hardship, meaning substantial cost.',
      'Start with a conversation, offer options, write down what was agreed, and keep the request confidential.',
      'Check the numbers: ten-minute breaks add up to about eighty hours a year and can often be made up.',
    ],
    words: [
      { term: 'accommodation', means: 'an adjustment to a rule or schedule so a person can follow a practice' },
      { term: 'undue hardship', means: 'under the law, substantial added cost to the business' },
      { term: 'Title VII', means: 'the U.S. civil rights law that bars job discrimination, including by religion' },
      { term: 'EEOC', means: 'the U.S. agency that enforces job discrimination law' },
      { term: 'Jumu‘ah', means: 'the Friday midday congregational prayer' },
    ],
    homework: {
      deed: 'Draft a reply to an accommodation request and a one-page break schedule',
      how: '1) Imagine a coworker asks for two short prayer breaks and a Ramadan shift change. Do not use a real person. 2) Write a one-page schedule that covers the work. 3) Write a reply email like the one in class. 4) Read the EEOC’s page on religious discrimination and note two facts. About thirty-five minutes.',
      link: 'https://www.eeoc.gov/religious-discrimination',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'rel202-11',
    title: 'In the market: halal food and a community iftar',
    minutes: 13,
    goals: [
      'Read a food label for halal questions and say what to verify',
      'Plan an iftar menu that is honest about sources and allergens',
      'Write a menu note customers can trust',
    ],
    steps: [
      {
        say: 'Our third case is a business. Food, money and customers are where Islam meets everyday trade.',
        board: {
          title: 'REL 202 · Lesson 11: In the market',
          lines: [
            'The case: a café’s community iftar',
            'Halal: what is permitted and how to say so',
            'Tools: supplier papers, labels, menu card',
            'Result: a menu note guests can trust',
          ],
        },
      },
      { say: 'Dina owns a small café. She wants to host a community iftar for sixty guests, Muslim and not, at sunset during Ramadan.' },
      { say: 'Halal means permitted. For food, the main rules are no pork, no alcohol, and meat from animals slaughtered by the prescribed method.' },
      { say: 'Halal is also a trade. Customers rely on a label, so a careless or false “halal” claim is a real wrong, and often a legal one too.' },
      { say: 'So Dina’s question is not “is this food halal?” in the abstract. It is “what can I verify, and what can I honestly say?”' },
      {
        say: 'Here are the checks a kitchen makes. Each is a question for a supplier, not a guess.',
        board: {
          title: 'Halal checks for a kitchen',
          lines: [
            'Meat: from a halal supplier with a certificate',
            'Hidden pork: gelatin, lard, some marshmallows',
            'Hidden alcohol: wine in sauces, some extracts',
            'Cross-contact: separate tools and surfaces',
          ],
        },
      },
      { say: 'There is no single worldwide halal authority. Certifiers differ, so ask the supplier who certified the product and keep the certificate on file.' },
      {
        lab: {
          title: 'Reading an ingredient label',
          at: 0,
          intro: 'Come to the demonstration table. Imani has a replica snack label for us to read the way a kitchen reads it.',
          steps: [
            {
              do: 'Read the list',
              see: 'The label reads: sugar, gelatin, natural flavor, mono- and diglycerides, vanilla extract. Imani asks which items need a second look.',
            },
            {
              do: 'Pick the clearest question',
              ask: 'Which ingredient most clearly needs a source check?',
              replies: ['Sugar', 'Gelatin, which can come from pork or beef', 'Water'],
              right: 1,
              why: 'Gelatin is often made from pork skin or from beef, and a label rarely says which. A kitchen has to ask the maker.',
            },
            {
              do: 'Read the quieter items',
              see: 'Mono- and diglycerides can come from plants or animals, and vanilla extract usually contains alcohol. Scholars differ on trace alcohol in flavorings, so many cooks simply use alcohol-free ones.',
            },
            {
              do: 'Decide what to do',
              ask: 'What is the safest move for a label you cannot settle?',
              replies: ['Assume it is fine', 'Ask the maker, or choose a certified product', 'Guess from the brand'],
              right: 1,
              why: 'A question to the maker or a certified product settles it. Guessing leaves a guest to eat something he would have refused.',
            },
          ],
          record: 'In your own words: why is “ask the maker” better than guessing?',
          after: 'That habit works for halal, for allergies and for any ingredient question.',
        },
      },
      {
        say: 'Tool two is the ingredient sheet. Collect labels or supplier sheets for every dish, and write down the source of any doubtful item before the event.',
        board: {
          title: 'The ingredient sheet',
          lines: [
            'One row a dish; one line an ingredient',
            'Source: supplier, certificate or label',
            'Doubtful? Ask the maker and write the answer',
            'Keep it where the staff can find it',
          ],
        },
      },
      { say: 'A fast is traditionally broken with dates and water, then prayer, then the meal. So plan a short pause before the main course.' },
      {
        check: {
          ask: 'Dina’s dessert uses gelatin. What should she do?',
          replies: ['Serve it and label it halal', 'Check the gelatin’s source, switch to a plant-based setting agent, or label it honestly', 'Remove all desserts', 'Ask guests to guess'],
          right: 1,
          why: 'She either verifies the source or changes the ingredient. Labeling an unchecked item “halal” would be a false claim.',
        },
      },
      {
        solve: {
          title: 'Buying the dates',
          prompt: 'Each of 60 guests gets 3 dates. Dates come in boxes of 24 at $9 a box. How much will the dates cost?',
          answer: 72,
          unit: 'dollars',
          accept: ['$72', '72 dollars'],
          hints: ['Total dates: 60 × 3. Then divide by 24 and round up to whole boxes.', '180 ÷ 24 = 7.5, so 8 boxes. Multiply by $9.'],
          solution: '60 × 3 = 180 dates. 180 ÷ 24 = 7.5, so buy 8 whole boxes. 8 × $9 = $72.',
          after: 'Rounding up is the part people forget: you cannot buy half a box.',
        },
      },
      {
        say: 'Allergens are a separate duty from halal, but they belong on the same card. A guest’s safety comes first.',
        board: {
          title: 'The nine major U.S. allergens',
          lines: [
            'Milk, eggs, fish, shellfish, tree nuts,',
            'peanuts, wheat, soybeans and sesame',
            'Name them on the menu card too',
            'Ask about allergies when guests sign up',
          ],
        },
      },
      { say: 'A customer may ask about Islamic finance. It avoids interest, using sales, leases or profit-sharing. Refer financing questions to a professional.' },
      {
        check: {
          ask: 'Why should Dina keep supplier certificates on file?',
          replies: ['They make dishes taste better', 'They show where a halal claim comes from if a guest asks', 'They are required for every café by law', 'They replace labeling'],
          right: 1,
          why: 'A certificate is the evidence behind a claim. It lets her answer a guest honestly. Rules vary by place, and it does not replace labels.',
        },
      },
      { say: 'Now the result: a menu card. For each dish list the main ingredients, the halal source, and any allergens, with a name to ask.' },
      {
        code: {
          title: 'Write the menu note',
          kind: 'write',
          prompt: 'Write a note for the top of the iftar menu card. Say the meat is halal from a certified supplier, name the allergens to ask about, and tell guests whom to ask with questions.',
          starter: 'Everything is fine.',
          tests: [
            { name: 'Says halal', uses: 'halal', flags: 'i' },
            { name: 'Names the supplier or certificate', uses: 'certif|supplier', flags: 'i' },
            { name: 'Mentions allergens', uses: 'allerg', flags: 'i' },
            { name: 'Says whom to ask', uses: 'ask|question|contact', flags: 'i' },
            { name: '3 to 7 sentences', sentences: [3, 7] },
            { name: '40 to 110 words', words: [40, 110] },
          ],
          hints: [
            'Start with the claim and its evidence: halal chicken and lamb from a certified supplier.',
            'Then name the allergens on the menu and say who at the counter can answer questions.',
          ],
          solution: 'Welcome to our community iftar. All meat tonight is halal and comes from a certified supplier; certificates are at the counter. Several dishes contain common allergens such as wheat, milk, tree nuts and sesame, and each is marked on the card. Please ask Dina or any server if you have a question about ingredients.',
          review: 'A good note states the halal claim with its evidence, names allergens plainly, and makes it easy to ask.',
          after: 'Honest, specific and easy to act on. Guests will trust that card.',
        },
      },
      {
        note: {
          prompt: 'Write the three things a menu card for a mixed group should always tell guests.',
          example: 'What is in it, where the meat comes from, and who to ask.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Halal food means no pork, no alcohol and meat from a proper slaughter; verify hidden sources like gelatin and flavorings.',
      'No single authority certifies halal everywhere, so ask suppliers, keep certificates and never claim what you have not checked.',
      'A good menu card names the sources and the allergens and says whom to ask; plan a pause for dates and prayer at sunset.',
    ],
    words: [
      { term: 'halal', means: 'permitted under Islamic law' },
      { term: 'haram', means: 'forbidden under Islamic law' },
      { term: 'gelatin', means: 'a setting agent often made from pork or beef' },
      { term: 'certificate', means: 'a document from a certifier that a product meets a standard' },
      { term: 'cross-contact', means: 'the transfer of an ingredient from one food or tool to another' },
      { term: 'allergen', means: 'a food that can cause an allergic reaction' },
    ],
    homework: {
      deed: 'Check two food labels at home and write a one-page iftar menu card',
      how: '1) At home, read the ingredient lists on two packaged foods. Note any item whose source you would have to ask about. 2) Plan a simple iftar menu for ten, with dates and water first. 3) Write a menu card with sources and the allergens in each dish. 4) Do not buy or cook anything you would not normally. About thirty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'rel202-12',
    title: 'In the newsroom: covering Eid fairly',
    minutes: 13,
    goals: [
      'Verify the facts of a community event before reporting them',
      'Use consent, a style guide and an ethics code in the field',
      'Write a pitch an editor can say yes to',
    ],
    steps: [
      {
        say: 'Our last case is a newsroom. Reporters are paid to describe communities to people who are not in them, which is exactly the skill of this unit.',
        board: {
          title: 'REL 202 · Lesson 12: In the newsroom',
          lines: [
            'The case: Eid prayers at a city park',
            'Verify the date, the place and the names',
            'Tools: pitch, consent, style guide, ethics code',
            'Result: a pitch an editor can approve',
          ],
        },
      },
      { say: 'You are Ben, a reporter at a local news site. Your editor wants a story on the Eid al-Fitr prayers at the city park on Saturday.' },
      { say: 'The first job is facts. Eid follows the moon, so the date can differ between mosques by a day. Confirm the date and time with the organizers.' },
      { say: 'Second, the names. Ask who the speaker is and how names are spelled, and ask how the group wants to be described. Then use that.' },
      {
        say: 'Here is your checklist before you go. It is short on purpose.',
        board: {
          title: 'Before you go',
          lines: [
            'Confirm date, time and place with organizers',
            'Learn the day: prayer, sermon, greetings, food',
            'Ask about photo and filming rules',
            'Check your style guide for spellings',
          ],
        },
      },
      { say: 'At the prayer, people stand in rows behind an imam and bow together. Do not walk in front of them, and ask before photographing anyone at prayer.' },
      { say: '“Eid Mubarak” means blessed Eid and is the usual greeting. Offer a nod or a smile. If you offer a hand, wait to see whether it is returned.' },
      {
        say: 'Tool one is the pitch email to your editor: the news hook, the voices you will seek, the pictures, and the deadline.',
        board: {
          title: 'A pitch in five parts',
          lines: [
            'Hook: what is happening, when and where',
            'Voices: who you will seek, and why them',
            'Facts to verify before filing',
            'Pictures, with permission',
            'Deadline: when you will file',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the strongest source plan for the story?',
          replies: ['Quote one spokesperson as if she speaks for all Muslims', 'Rely on an old article', 'Quote an online comment', 'Speak with several worshippers of different ages and backgrounds, plus the organizers'],
          right: 3,
          why: 'Several voices show the community as it is. One spokesperson, an old article or a comment each makes a narrow or weak base.',
        },
      },
      { say: 'Tool two is consent. Say who you are and what the story is for, and ask permission to use a name. People may decline, especially for children.' },
      { say: 'Tool three is the style guide: your outlet’s rules for spellings and terms such as Quran or Qur’an, Eid al-Fitr and imam. Use it consistently.' },
      {
        say: 'Your ethics anchor is a code. The Society of Professional Journalists’ code has four principles, and they answer most field questions.',
        board: {
          title: 'The SPJ Code of Ethics',
          lines: [
            'Seek truth and report it',
            'Minimize harm',
            'Act independently',
            'Be accountable and transparent',
          ],
        },
      },
      {
        solve: {
          title: 'Estimating the crowd',
          prompt: 'From a rooftop you count 30 rows of about 40 worshippers each. About how many people are praying?',
          answer: 1200,
          unit: 'people',
          accept: ['1,200', 'about 1200'],
          hints: ['Multiply rows by people per row.', '30 × 40 is the answer.'],
          solution: '30 rows × 40 people = 1,200. A reporter writes “about 1,200” and says it is an estimate.',
          after: 'Label an estimate as one. Better still, give the organizers’ count beside yours.',
        },
      },
      {
        check: {
          ask: 'Your story says 2,000 attended, but organizers say 1,200 and your count agrees. What should you do?',
          replies: ['Say nothing', 'Delete the line quietly', 'Correct the story, note the correction and thank them', 'Blame the organizers'],
          right: 2,
          why: 'Accountability means fixing the error openly. A visible correction keeps trust with readers and with the community.',
        },
      },
      { say: 'Watch the frame. Describe the event on its terms: the end of a month of fasting, with families, food and charity. It is not a curiosity or a threat.' },
      { say: 'Never tie a person’s faith to a crime or controversy it has nothing to do with. Report what happened and who did it, not their religion.' },
      {
        code: {
          title: 'Write the pitch',
          kind: 'write',
          prompt: 'Write a short pitch email to your editor for the Eid story. Say you will confirm the details, seek several voices with permission, ask about photos, and name a deadline.',
          starter: 'Pitch: Muslims pray in a park.',
          tests: [
            { name: 'Names Eid', uses: 'eid', flags: 'i' },
            { name: 'Says you will confirm or verify', uses: 'confirm|verify', flags: 'i' },
            { name: 'Mentions consent or permission', uses: 'consent|permission', flags: 'i' },
            { name: 'Mentions photos', uses: 'photo|picture', flags: 'i' },
            { name: 'Gives a deadline', uses: 'deadline|noon|tonight|tomorrow|sunday|monday|friday|morning|evening|\\d\\s?(am|pm)', flags: 'i' },
            { name: '4 to 8 sentences', sentences: [4, 8] },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Open with the hook: Eid al-Fitr prayers at the park on Saturday, and why it matters locally.',
            'Then say what you will verify, who you will talk to with consent, what photos you want and ask about, and when you will file.',
          ],
          solution: 'Hi, I would like to cover the Eid al-Fitr prayers at the park on Saturday, which several hundred local families attend. I will confirm the date and time with the organizers, since Eid follows the moon. I plan to speak with several worshippers, with their permission, plus a spokesperson. I will ask the organizers about photos before I shoot. I can file by noon Sunday.',
          review: 'A good pitch gives the hook, the verification, several voices with consent, photo etiquette and a deadline.',
          after: 'An editor could approve that in one reading.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you will do before you quote or photograph anyone at a religious event.',
          example: 'Introduce myself, explain the story, and ask permission.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Confirm the date, place and names with organizers; Eid depends on the moon and can differ by a day.',
      'Seek several voices, ask consent, follow the style guide and keep to an ethics code such as the SPJ’s.',
      'Label estimates, correct errors openly, describe events on their own terms and never tie faith to unrelated news.',
    ],
    words: [
      { term: 'pitch', means: 'a short proposal to an editor for a story' },
      { term: 'consent', means: 'a person’s clear permission to be quoted or photographed' },
      { term: 'style guide', means: 'an outlet’s rules for spelling, terms and punctuation' },
      { term: 'Eid Mubarak', means: 'a greeting meaning blessed Eid' },
      { term: 'correction', means: 'a published fix of an error' },
    ],
    homework: {
      deed: 'Write a pitch for a community story and a source plan with consent notes',
      how: '1) Pick a public event in your town (any community or faith) you could cover. 2) Write a pitch like the one in class. 3) List five voices you would seek and how you would ask permission. 4) Read the SPJ Code of Ethics and underline one line you would follow. Do not contact anyone yet. About thirty minutes.',
      link: 'https://www.spj.org/ethicscode.asp',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'rel202-13',
    title: 'Plan your project: a guide for a group you know',
    minutes: 12,
    goals: [
      'Choose a real reader and a job for your guide',
      'Pick six sections and a source for each',
      'Set your four sittings and your rules for writing about a community',
    ],
    steps: [
      {
        say: 'Unit 4 is one project, carried through four lessons and kept at the end. You will write a two-page guide for a real group you belong to.',
        board: {
          title: 'REL 202 · Lesson 13: Plan your project',
          lines: [
            'The project: a two-page guide to Muslim observances',
            'For a group you belong to',
            'Helps it plan and welcome members',
            'Today: reader, scope, sources, plan',
          ],
        },
      },
      { say: 'The group can be a team, a club, a class, an office or a volunteer crew.' },
      { say: 'The guide helps it plan around Muslim observances and welcome members, whether or not it has Muslim members yet.' },
      { say: 'Why this project? It uses everything: the calendar, the pillars, fair description, accommodation, food and sources. And any leader would value it.' },
      { say: 'Step one is the reader. Who will use it: a coach, a manager, a club president? Write their role, and what they must do after two pages.' },
      {
        say: 'A guide that tries to serve everyone serves no one. Name one reader and one job.',
        board: {
          title: 'The reader and the job',
          lines: [
            'Reader: a named person or role',
            'Their question: “What do I need to know and do?”',
            'The job: plan an event, a schedule or a welcome',
            'Length: two pages, plain words',
          ],
        },
      },
      { say: 'Step two is scope. Choose six sections at most. Two pages hold about six short sections, each with one action for the reader.' },
      {
        say: 'Here are the sections that most groups need. You may swap one for something your reader asked about.',
        board: {
          title: 'Six sections to choose from',
          lines: [
            'Calendar: Ramadan, the two Eids, other dates',
            'Daily prayer and Friday prayer',
            'Fasting: how to plan events in Ramadan',
            'Food: halal basics, labels, dates and water',
            'Greetings, courtesy and how to ask',
          ],
        },
      },
      { say: 'Step three is sources. For each section, name where you will check facts before you write a word.' },
      { say: 'Good places: a mosque or Islamic center’s own page, a university religious studies page, Pew, the EEOC, and your notes.' },
      { say: 'Prefer sources that say who wrote them and when. Be wary of pages that only argue. For dates, use two calendars and note both.' },
      {
        check: {
          ask: 'Which is the best scope for a two-page guide?',
          replies: ['Everything about Islam from 570 to now', 'Six practical sections matched to the group’s real needs', 'A debate on which branch is right', 'Only the history of the Qur’an'],
          right: 1,
          why: 'A guide is a tool for one reader. Six practical sections fit two pages and let you check each fact.',
        },
      },
      { say: 'One rule about people: you write about Muslims, not for them. A Muslim friend may read it if they choose, but never as the voice of all.' },
      {
        check: {
          ask: 'What is the strongest source plan for the calendar section?',
          replies: ['The date a friend posted', 'Last year’s dates', 'One blog that looks neat', 'Two independent calendars, plus a note to confirm locally'],
          right: 3,
          why: 'Dates move with the moon, so two sources and a local confirmation catch a one-day difference.',
        },
      },
      {
        say: 'Step four is the plan itself: one sitting for each step. Put them on your calendar, because a project without dates is a wish.',
        board: {
          title: 'Four sittings',
          lines: [
            'Sitting 1 (today): reader, scope, sources',
            'Sitting 2: draft all six sections',
            'Sitting 3: check facts and tone; test a reader',
            'Sitting 4: finish, show and name it',
          ],
        },
      },
      {
        code: {
          title: 'Write your project brief',
          kind: 'write',
          prompt: 'In four to six sentences, write your project brief: which group, who the reader is, the six sections, and where you will check facts.',
          starter: 'My project is a guide.',
          tests: [
            { name: 'Names the reader or audience', uses: 'reader|audience|president|manager|coach|captain|leader', flags: 'i' },
            { name: 'Mentions sections', uses: 'section', flags: 'i' },
            { name: 'Mentions sources', uses: 'source', flags: 'i' },
            { name: 'Mentions a calendar or dates', uses: 'calendar|dates|ramadan', flags: 'i' },
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: '50 to 120 words', words: [50, 120] },
          ],
          hints: [
            'Say which group it is for and who will read it, in one sentence.',
            'Then name the six sections and say where you will check the facts for each.',
          ],
          solution: 'I am writing a two-page guide for my intramural soccer club, and the reader is our captain. It has six sections: calendar, daily and Friday prayer, fasting, food, greetings, and who to ask. I will check each fact in two sources, such as a local mosque’s calendar and a university religious studies page. The captain should be able to schedule games and meals around Ramadan.',
          review: 'A good brief names one reader and their job, lists the sections, and names where facts will be checked.',
          after: 'That is a plan someone else could follow. Keep it; you will use it three more times.',
        },
      },
      {
        note: {
          prompt: 'List your six sections, one line each, in the order your reader will need them.',
          example: 'Calendar, prayer, fasting, food, greetings, who to ask.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Name one reader and one job for the guide; two pages and six practical sections is enough.',
      'Plan a source for each section, prefer two independent ones, and note where to confirm locally.',
      'Write about Muslims, not for them; set four sittings now, one for each step of the project.',
    ],
    words: [
      { term: 'audience', means: 'the people a piece of writing is for' },
      { term: 'scope', means: 'what a project includes, and what it leaves out' },
      { term: 'primary source', means: 'a text or record from the people or time being studied' },
      { term: 'secondary source', means: 'a work that explains or interprets other sources' },
      { term: 'brief', means: 'a short written plan for a piece of work' },
    ],
    homework: {
      deed: 'Write your one-page plan: group, reader, six sections, sources and four dates',
      how: '1) Choose a real group you belong to and write down who will read the guide. 2) List your six sections. 3) Under each, name two places you will check facts. 4) Put your four sittings on a calendar with dates. 5) Save the page as your project folder’s first file. About thirty minutes.',
      link: 'https://pluralism.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'rel202-14',
    title: 'Do it: draft the guide from real sources',
    minutes: 13,
    goals: [
      'Draft all six sections, rough but complete',
      'Write the calendar section with dates stated as approximate',
      'Mark every fact you could not yet verify',
    ],
    steps: [
      {
        say: 'Today you draft. Rough and complete beats polished and unfinished. Get all six sections on the page, then improve them.',
        board: {
          title: 'REL 202 · Lesson 14: Draft the guide',
          lines: [
            'Draft all six sections, rough but complete',
            'Plain words: no glossary needed',
            'Each fact traced to a source in your notes',
            'Say “around” for every date',
          ],
        },
      },
      { say: 'Start with the calendar, because it is the most useful. List the dates a planner needs for the coming year, all written as “around.”' },
      {
        say: 'These are the dates most groups need. You will fill in the days for your year from two calendars.',
        board: {
          title: 'The dates a planner needs',
          lines: [
            'Ramadan: the 9th month, 29 or 30 days',
            'Eid al-Fitr: 1 Shawwal, ending Ramadan',
            'Eid al-Adha: 10 Dhu al-Hijjah, in hajj season',
            'Islamic New Year: 1 Muharram',
            'Ashura: 10 Muharram',
          ],
        },
      },
      { say: 'Find each date for your year in published Islamic calendars from a mosque, an Islamic center or a university.' },
      { say: 'Write “around,” add the weekday, and add a note to confirm. If two calendars differ by a day, say so.' },
      { say: 'A check you can do yourself: Eid al-Adha should follow Eid al-Fitr by about two months and nine days.' },
      {
        solve: {
          title: 'Eid to Eid',
          prompt: 'Eid al-Fitr is 1 Shawwal. Eid al-Adha is 10 Dhu al-Hijjah: Shawwal and Dhu al-Qa‘dah first, then 9 more days. With months of 29.5 days, how many days from one Eid to the other?',
          answer: 68,
          unit: 'days',
          hints: ['Add the two full months: 29.5 + 29.5.', 'That is 59 days to the 1st of Dhu al-Hijjah. Add 9 more.'],
          solution: '29.5 + 29.5 = 59 days to 1 Dhu al-Hijjah. 59 + 9 = 68 days to the 10th. If your two calendars are far from 68, check them.',
          after: 'Real years run 67 to 69 days, depending on the moon. A quick check like this catches a typo.',
        },
      },
      {
        say: 'Next, daily prayer. Say there are five prayers in time windows, each about ten minutes, plus Friday midday prayer.',
        board: {
          title: 'Prayer section: what to say',
          lines: [
            'Five prayers, each in a window of time',
            'About ten minutes each, with washing up',
            'Friday midday: the congregational prayer',
            'Action: a quiet corner and a short pause',
          ],
        },
      },
      { say: 'Then fasting. Say what Ramadan is, and that fasting runs from dawn to sunset.' },
      { say: 'Say events can be planned before dawn, after sunset or earlier in the day, and add one fast-length example from your town.' },
      { say: 'Food next: no pork, no alcohol, halal meat; ask rather than assume; label allergens; dates and water at sunset.' },
      { say: 'Greetings last: “Assalamu alaykum” means peace be upon you, and “Eid Mubarak” means blessed Eid.' },
      {
        check: {
          ask: 'A reader asks, “Is Ramadan on March 1?” What should your calendar section say?',
          replies: ['Yes, always March 1', 'Around that date this year; confirm with a local mosque close to the day', 'Ramadan is always in winter', 'Ramadan has fixed dates'],
          right: 1,
          why: 'The date follows the moon and moves about eleven days earlier each year, so “around” and “confirm” are the honest words.',
        },
      },
      {
        say: 'Write each section the same way, so your reader can scan it. A section is short and ends with something the reader can do.',
        board: {
          title: 'A section, written well',
          lines: [
            'A plain heading',
            'Two to four short sentences',
            'One concrete action for the reader',
            'A source note in brackets',
          ],
        },
      },
      { say: 'A rule for drafting: if you are unsure of a fact, mark it “to check” or leave it out. A gap beats a guess; lesson 15 fills gaps.' },
      {
        check: {
          ask: 'You are unsure of a detail while drafting. What should you do?',
          replies: ['Put it in anyway', 'Hide it in small print', 'Ask the first stranger you meet', 'Mark it “to check” or leave it out until you verify it'],
          right: 3,
          why: 'An unverified detail in a guide spreads. Marking it keeps your draft moving and keeps errors out of the final.',
        },
      },
      {
        code: {
          title: 'Draft the calendar section',
          kind: 'write',
          prompt: 'Write your calendar section in four to seven sentences. Name Ramadan, Eid al-Fitr and Eid al-Adha, say the dates are around, and say to confirm locally.',
          starter: 'Ramadan is in March.',
          tests: [
            { name: 'Names Ramadan', uses: 'ramadan', flags: 'i' },
            { name: 'Names Eid al-Fitr', uses: 'eid al-fitr', flags: 'i' },
            { name: 'Names Eid al-Adha', uses: 'eid al-adha', flags: 'i' },
            { name: 'Says the dates are approximate', uses: 'around|about|approximate', flags: 'i' },
            { name: 'Says to confirm locally', uses: 'confirm|check with|mosque', flags: 'i' },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: '50 to 130 words', words: [50, 130] },
          ],
          hints: [
            'Give the three dates with “around,” using your own year, and the weekday for each.',
            'End with the action: ask a local mosque or Islamic center to confirm the day close to the date.',
          ],
          solution: 'Ramadan, the ninth month, begins around February 18 and lasts 29 or 30 days. Eid al-Fitr, the festival that ends it, falls about a month later, around March 20. Eid al-Adha comes about two months and nine days after that, around May 27. These dates follow the moon and move about eleven days earlier each year. Please confirm each one with the local mosque close to the day. [Sources: two published calendars, noted in the project folder.]',
          review: 'A good section names the three dates with “around,” gives the drift, ends with an action, and cites its sources.',
          after: 'Clear and honest. Now write the other five sections the same way.',
        },
      },
      {
        note: {
          prompt: 'List every fact in your draft that you still need to check, so you can find them in lesson 15.',
          example: 'Friday prayer length; the usual greeting reply; halal certifier names.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Draft all six sections, rough but complete, each with a plain heading, a few short sentences and one action.',
      'The calendar section states every date as “around,” notes the eleven-day drift and says to confirm locally.',
      'Mark anything unverified “to check” or leave it out; a gap is better than a guess.',
    ],
    words: [
      { term: 'draft', means: 'a first full version of a piece of writing, meant to be improved' },
      { term: 'Dhu al-Hijjah', means: 'the twelfth Islamic month, the month of the hajj' },
      { term: 'Shawwal', means: 'the tenth month, which begins with Eid al-Fitr' },
      { term: 'Muharram', means: 'the first month, which begins the Islamic year' },
      { term: 'Ashura', means: 'the tenth of Muharram, a fast day for many and a day of mourning for Shia' },
    ],
    homework: {
      deed: 'Draft all six sections of your guide, with “to check” marks on doubtful facts',
      how: '1) Open your plan from lesson 13. 2) Write each section in two to four short sentences with one action for the reader. 3) Fill in your calendar from two published calendars and write dates as “around.” 4) Mark each doubtful fact “to check.” 5) Save the draft. About forty-five minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'rel202-15',
    title: 'Check and improve it: facts, tone and a reader',
    minutes: 13,
    goals: [
      'Check each fact against a second source and log the changes',
      'Fix overgeneralized wording in your draft',
      'Test the guide with a reader and revise from what you see',
    ],
    steps: [
      {
        say: 'Now you become the critic of your own draft. A good guide is mostly the work of checking, and this is where yours becomes trustworthy.',
        board: {
          title: 'REL 202 · Lesson 15: Check and improve',
          lines: [
            'Pass 1: each fact against a second source',
            'Pass 2: tone, quantity words, the group’s own names',
            'Pass 3: a reader who can act in two minutes',
            'Keep a revision log',
          ],
        },
      },
      {
        say: 'Pass one is facts. For each fact, find a second source.',
        board: {
          title: 'Pass 1: facts',
          lines: [
            'Two sources for every fact',
            'The text itself where you can: verses, the law',
            'If they disagree: say practice varies',
            'Mark each fact “checked” in your notes',
          ],
        },
      },
      { say: 'If the two sources disagree, say that practice varies or leave the detail out. Never choose the one you like.' },
      {
        lab: {
          title: 'Check a quote against its source',
          at: 1,
          intro: 'Come to the sacred shelf. Imani has put one sentence from a draft guide on a card, with the study Qur’an beside it. Let us check it.',
          steps: [
            {
              do: 'Read the card',
              see: 'The draft says: “The Qur’an says Muslims fast for a month.” Imani asks what a reader would need to find it.',
            },
            {
              do: 'Choose what to add',
              ask: 'What should the draft cite?',
              replies: ['Nothing, it is common knowledge', 'The surah and verses, 2:183–185, in a named translation', 'A friend’s message'],
              right: 1,
              why: 'Surah 2, verses 183 to 185, set the fast of Ramadan. A named translation and citation let any reader find it.',
            },
            {
              do: 'Read the verses',
              see: 'The verses prescribe fasting in the month, and allow the sick and travelers to make up the days later. The card’s sentence leaves that out.',
            },
            {
              do: 'Choose the rewrite',
              ask: 'Which rewrite is the most accurate?',
              replies: ['Muslims must always fast', 'The Qur’an (2:183–185) sets a fast in Ramadan, with exemptions such as illness and travel', 'Fasting is optional for everyone'],
              right: 1,
              why: 'It cites the passage, names the month and includes the exemptions. The first overstates and the third misses the rule.',
            },
          ],
          record: 'In your own words: what changed when you checked the sentence against its source?',
          after: 'Cited, complete and fair. Do that to every sentence in your draft.',
        },
      },
      { say: 'Notice what the check did: it added a citation, it added the exemptions, and it dropped the absolute. Those are the three moves of a fact-check.' },
      { say: 'Pass two is tone. Search your draft for “all,” “never,” “always,” “every” and “the Muslims.” Replace each with who, where and how many.' },
      {
        say: 'Also look for “they.” If it points at a whole community, name the group. And replace “should” with what a reader can do.',
        board: {
          title: 'Tone pass: search and fix',
          lines: [
            'Search: all, never, always, every, the Muslims',
            'Fix: narrow the group, count, or source it',
            'Search: “they” and ask whom it points to',
            'Replace “should” with an action the reader can take',
          ],
        },
      },
      {
        solve: {
          title: 'Will they read it?',
          prompt: 'Your guide is 900 words. A typical adult reads about 225 words a minute. How many minutes does it take to read it through?',
          answer: 4,
          unit: 'minutes',
          hints: ['Divide the words by the reading speed.', '900 ÷ 225 is the answer.'],
          solution: '900 ÷ 225 = 4 minutes. Four minutes is fair for a busy reader; a guide twice as long may not be read at all.',
          after: 'Short guides get used. Cut before you add.',
        },
      },
      { say: 'Pass three is the reader test. Hand the guide to someone who has not seen it and ask: where is Ramadan this year, and what would you do at an iftar?' },
      { say: 'Cut first. A guide that is too long is not read, so remove anything your reader cannot use to act.' },
      { say: 'A busy person who does not know Islam shows you where it is unclear. A Muslim reader helps accuracy, but only if they volunteer.' },
      { say: 'Listen without defending. If a reader stumbles, the guide is the problem, not the reader. Write down every place they paused.' },
      { say: 'Then fix what they showed you, and if you can, ask them to read the changed parts. A second look catches what the first one hid.' },
      {
        say: 'Keep a revision log. It shows what you changed and why, and it is evidence of care if anyone asks how you made the guide.',
        board: {
          title: 'A revision log',
          lines: [
            'Date · Section · What was wrong · What I changed',
            'One line for each change',
            'Note the source that settled it',
            'List what you could not verify',
          ],
        },
      },
      {
        check: {
          ask: 'A reader says, “I do not know what to do with your fasting section.” What does that tell you?',
          replies: ['The reader is careless', 'Delete the section', 'The section lacks a clear action, so rewrite it around one thing to do', 'Add more history'],
          right: 2,
          why: 'Readers use a guide to act. A section with no action is incomplete even if its facts are right.',
        },
      },
      {
        check: {
          ask: 'Two good sources disagree on a detail of practice. What is the best way to handle it?',
          replies: ['Pick the first one', 'Say practice varies, and name both if it matters', 'Pick the longer one', 'Ignore the detail without a note'],
          right: 1,
          why: 'Muslim communities do vary on many details. Saying so is accurate and avoids declaring one way “the” Muslim way.',
        },
      },
      {
        code: {
          title: 'Repair a sentence from a draft',
          kind: 'write',
          prompt: 'Rewrite this sentence from a draft in two or three sentences: “Muslims always fast for the whole month and never eat in the daytime.” Add the exemptions and fitting quantity words.',
          starter: 'Muslims always fast for the whole month and never eat in the daytime.',
          tests: [
            { name: 'Names Ramadan', uses: 'ramadan', flags: 'i' },
            { name: 'Drops “always” and “never”', lacks: 'always|never|all muslims', flags: 'i' },
            { name: 'Names at least one exemption', uses: 'sick|ill|travel|elderly|pregnan|exempt', flags: 'i' },
            { name: 'Uses a fitting quantity word', uses: 'many|most|some|nearly', flags: 'i' },
            { name: 'Two or three sentences', sentences: [2, 3] },
            { name: '25 to 80 words', words: [25, 80] },
          ],
          hints: [
            'Say “many Muslims fast during Ramadan” and name who is exempt, such as the sick and travelers.',
            'Add that practice varies, and that those who miss days often make them up later.',
          ],
          solution: 'Many Muslims fast from dawn to sunset during Ramadan. Those who are sick or traveling are exempt and may make up the days later, and others, such as the very young or elderly, are not required to fast. How closely people keep the fast varies from person to person.',
          review: 'A good repair drops the absolutes, names the exemptions, and uses “many” or “most” with a hint of variation.',
          after: 'That is accurate and respectful. Run that pass over your whole draft.',
        },
      },
      {
        note: {
          prompt: 'Write the three changes you most want to make to your draft after today’s checks.',
          example: 'Cite 2:183 in the fasting section; replace “all”; add an action to the food section.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Check every fact against a second source and fix the sentence to say only what the sources say, with the exemptions.',
      'Search for “all,” “never,” “always” and “the Muslims,” and replace them with who, where and how many.',
      'Test with a reader, listen without defending, revise from what you see and keep a revision log.',
    ],
    words: [
      { term: 'revision', means: 'a change to a draft made after checking it' },
      { term: 'fact-check', means: 'confirming a claim in a second reliable source' },
      { term: 'exemption', means: 'a case where a rule does not apply to a person' },
      { term: 'revision log', means: 'a record of what you changed and why' },
      { term: 'reader test', means: 'giving a draft to a fresh reader and watching where they get stuck' },
    ],
    homework: {
      deed: 'Check every fact in your draft, run the tone pass and test it with one reader',
      how: '1) For each fact, find a second source and mark it “checked” or fix it. 2) Search your draft for all, never, always, every and “the Muslims” and rewrite them. 3) Ask one willing person to read it and time how long it takes. Note where they paused. 4) Start your revision log and save the revised draft. About forty minutes.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'rel202-16',
    title: 'Finish and show it: résumé, portfolio and what is next',
    minutes: 13,
    goals: [
      'Finish the guide to a clear standard and share it respectfully',
      'Write a résumé line and a short STAR story about it',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'This is the last lesson of the unit and of the class. You finish the guide, show it, and learn to talk about it as the real work it is.',
        board: {
          title: 'REL 202 · Lesson 16: Finish and show it',
          lines: [
            'Finish: format, sources, a date, a note',
            'Show: your group’s leader, with permission',
            'Name it: résumé line and interview story',
            'Learn next: where to go from here',
          ],
        },
      },
      { say: 'Finishing is a checklist, not a feeling: title, name, date, headings, sources, and a line saying dates are approximate.' },
      {
        say: 'Here is the checklist. Go down it with your draft open and tick each line.',
        board: {
          title: 'Finishing checklist',
          lines: [
            'Title, your name and the date',
            'Six headings, no more than two pages',
            'Sources listed at the end',
            'A note: dates approximate; confirm locally',
          ],
        },
      },
      { say: 'Save it as a PDF and as an editable file. Keep your notes, your plan and your revision log in the same folder. That folder is your portfolio piece.' },
      { say: 'Showing is an offer, not a push. Ask the group’s leader whether they would like it. If they use it, ask what worked and what they changed.' },
      { say: 'If a Muslim member or community leader sends corrections, thank them and fix it. They owe you nothing, and it makes the guide better.' },
      {
        say: 'Now name it. A résumé project line says what you made, for whom, how and with what result, and it starts with a verb.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + for whom + how + result',
            '“Wrote a 2-page guide to Muslim observances for a club”',
            '“Checked every fact against two sources”',
            '“The club used it to plan its spring events”',
          ],
        },
      },
      { say: 'The third line is only an example. State only what is true. If nobody has used your guide yet, leave the result off, and say what you learned instead.' },
      {
        check: {
          ask: 'Which résumé line is the best?',
          replies: ['Responsible for Islam project', 'Did a project about religion', 'Wrote a two-page guide to Muslim observances for a club; checked each fact twice', 'Expert in Islam'],
          right: 2,
          why: 'It starts with a verb, says what, for whom and how, and claims nothing it cannot back. “Expert” overclaims.',
        },
      },
      {
        say: 'In an interview, tell it as a story: Situation, Task, Action, Result. It is called STAR, and thirty seconds is enough.',
        board: {
          title: 'The STAR story',
          lines: [
            'Situation: my club had no guide for Ramadan',
            'Task: help it plan and welcome members',
            'Action: researched, drafted, checked two sources',
            'Result: what happened, told honestly',
          ],
        },
      },
      { say: 'Be honest in the result. If it is not yet used, say what you learned and what you would change. Never claim an adoption that did not happen.' },
      {
        check: {
          ask: 'An interviewer asks what you learned from the project. Which is the best answer?',
          replies: ['How to check a source, describe a community fairly, and plan around a calendar that moves', 'That Muslims all think alike', 'That religion is easy', 'Nothing'],
          right: 0,
          why: 'It names real skills you can apply in any job: sourcing, fair description and careful planning.',
        },
      },
      { say: 'What to learn next? In this department, REL 203 covers the religions of Asia, REL 301 religion in America, and REL 302 how scholars study religion.' },
      { say: 'In life, attend a public lecture or open house with respect: ask first, dress modestly, remove shoes if asked. Keep checking what you read.' },
      {
        code: {
          title: 'Name the project',
          kind: 'write',
          prompt: 'Write one résumé line and a short STAR answer (label Situation, Task, Action and Result) for your guide. Tell only what is true.',
          starter: 'I did a project.',
          tests: [
            { name: 'Has a Situation', uses: 'situation', flags: 'i' },
            { name: 'Has a Task', uses: 'task', flags: 'i' },
            { name: 'Has an Action', uses: 'action', flags: 'i' },
            { name: 'Has a Result', uses: 'result', flags: 'i' },
            { name: 'Mentions the guide', uses: 'guide', flags: 'i' },
            { name: 'Does not claim expertise', lacks: 'expert', flags: 'i' },
            { name: '60 to 150 words', words: [60, 150] },
          ],
          hints: [
            'Begin with the résumé line, a verb first. Then four short labeled lines for the STAR answer.',
            'In Result, say what happened, or what you learned if the guide is not yet in use.',
          ],
          solution: 'Résumé: Wrote a two-page guide to Muslim observances for my club. Situation: My club had no guide for planning around Ramadan. Task: Help the club plan events and welcome members. Action: I researched six topics, drafted a guide, checked each fact against two sources and tested it with a reader. Result: The captain used it to plan our spring schedule, and I learned to check sources and describe a community fairly.',
          review: 'A good answer has a verb-led résumé line and all four STAR parts, in an honest voice without claims it cannot back.',
          after: 'That is a story an interviewer remembers. It is also true, and that matters most.',
        },
      },
      {
        note: {
          prompt: 'Write one thing you will keep doing from this class, and one thing you would like to learn next.',
          example: 'Keep: check a second source. Next: visit a public open house.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Finish with a checklist: title, headings, two pages, sources and a note that dates are approximate; save a PDF and an editable file.',
      'Show the guide as an offer, take corrections gratefully, and name it with a verb-led résumé line and a STAR story that claims only what is true.',
      'Keep learning: other courses, public lectures and open houses, and the habit of checking sources.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'STAR', means: 'a way to tell a work story: Situation, Task, Action, Result' },
      { term: 'résumé', means: 'a one-page summary of your work, education and skills' },
      { term: 'open house', means: 'a public event where visitors are welcomed to see a place' },
      { term: 'overclaim', means: 'to state more than you can truly back up' },
    ],
    homework: {
      deed: 'Finish your guide, save it as a PDF, and write your résumé line and STAR story',
      how: '1) Run the finishing checklist on your guide. 2) Save a PDF and an editable file, with your plan, notes and log in one folder. 3) Offer the guide to your group’s leader, if you wish, and note their answer. 4) Write a résumé line and a thirty-second STAR story. 5) Keep both in your portfolio folder. About forty minutes.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Why does year 1 of the Islamic calendar match 622?',
    replies: ['It marks Muhammad’s birth', 'It marks the Hijra, the move to Medina', 'It marks his death', 'It marks the first revelation'],
    right: 1,
    why: 'The caliph Umar chose the Hijra as the starting point because it marked the founding of the community, not a personal milestone.',
  },
  {
    ask: 'Ramadan begins on April 1 one year. About when will it begin the next year?',
    replies: ['About April 1 again', 'About April 12', 'About March 21', 'About January 1'],
    right: 2,
    why: 'The Islamic year is about eleven days shorter than the solar year, so Ramadan moves about eleven days earlier each year.',
  },
  {
    ask: 'Which best describes the split between Sunni and Shia Islam?',
    replies: ['A dispute over who should lead after Muhammad', 'A disagreement over the number of daily prayers', 'A split over which language the Qur’an is in', 'A split caused by the Crusades'],
    right: 0,
    why: 'Sunnis accepted the community’s choice of Abu Bakr and the early caliphs. The Shia believed leadership belonged to Ali and his family.',
  },
  {
    ask: 'After the opening surah, how are the Qur’an’s surahs arranged?',
    replies: ['In the order they were revealed', 'Alphabetically', 'Roughly from longest to shortest', 'By topic, beginning with law'],
    right: 2,
    why: 'The order is by rough length, not date. Commentary helps readers place verses in time.',
  },
  {
    ask: 'A hadith report begins “A told me, from B, from C, from the Prophet.” What is “A told me, from B, from C”?',
    replies: ['The matn', 'The sunnah', 'The surah', 'The isnad'],
    right: 3,
    why: 'The isnad is the chain of narrators. Scholars grade a hadith in part by how reliable each person in the chain was.',
  },
  {
    ask: 'A friend says, “The hadith are chapters of the Qur’an.” What is the accurate reply?',
    replies: ['No: the Qur’an is believed to be revelation; hadith are reports of Muhammad’s words and actions', 'Yes, but only the strong ones', 'Yes: the Qur’an includes every hadith', 'No: hadith are older than the Qur’an'],
    right: 0,
    why: 'The two are separate. Muslims believe the Qur’an is the word of God; hadith are reports about Muhammad, graded for reliability.',
  },
  {
    ask: 'A worker holds $4,000 in savings, over the minimum, for a full year and follows the simple 2.5 percent rule for zakat. What does she give?',
    replies: ['$40', '$400', '$1,000', '$100'],
    right: 3,
    why: '2.5 percent is 0.025, and 0.025 × 4,000 = 100. Real cases have details, which scholars (fiqh) help with.',
  },
  {
    ask: 'Which statement about the Sunni schools of law is accurate?',
    replies: ['There is only one, the Hanafi', 'They disagree about whether to pray', 'There are four, and they agree on the pillars and differ on details', 'They were founded by Sufi poets'],
    right: 2,
    why: 'The Hanafi, Maliki, Shafi’i and Hanbali schools each follow a recognized method. The pillars are common ground.',
  },
  {
    ask: 'Which statement is most accurate?',
    replies: ['Most Muslims are Arab', 'Indonesia has far more Muslims than any Arab country', 'Saudi Arabia has the most Muslims of any country', 'Muslims live only in the Middle East'],
    right: 1,
    why: 'Indonesia, in Southeast Asia, has more than twice as many Muslims as Egypt, the largest Arab country. Arabs are about a fifth of all Muslims.',
  },
  {
    ask: 'You are asked to write about “what Muslims think” about a topic. What is the best first step?',
    replies: ['Ask who is meant: a group, country or movement', 'Quote one famous scholar', 'Choose the most extreme view you can find', 'Say all Muslims think alike'],
    right: 0,
    why: 'About two billion people hold many views. Naming the group or place keeps the writing accurate and fair.',
  },
  {
    ask: 'A post cites “Qur’an 112:9.” You look it up and find that Surah 112 has only four verses. What is the best first step?',
    replies: ['Assume the verse is in another surah and share it', 'Share it, since it sounds right', 'Ask the poster for the source, since the citation cannot be found', 'Pick whichever translation fits the quote'],
    right: 2,
    why: 'A citation that does not exist cannot be checked. Asking politely for the source is fair and avoids spreading a possible error.',
  },
  {
    ask: 'A narrator born in 760 says he heard a saying directly from a man who died in 740. What does that suggest about the chain?',
    replies: ['The chain is sound', 'The saying is a Qur’an verse', 'The grade is automatically sahih', 'There is probably a gap, since the two could not have met'],
    right: 3,
    why: 'The man died twenty years before the narrator was born, so someone is missing between them. Scholars count such a break as a weakness.',
  },
  {
    ask: 'Ramadan begins around March 1 in one year. About how many days earlier will it begin two years later?',
    replies: ['About 11 days', 'About 22 days', 'About 5 days', 'About 60 days'],
    right: 1,
    why: 'The lunar year is about eleven days shorter than the solar year, so the start moves about eleven days earlier each year: 22 days in two years.',
  },
  {
    ask: 'The zakat threshold in a worked example is $5,000. A person has held $12,000 in savings for a full lunar year. Using 2.5 percent of all of it, what is due?',
    replies: ['$175', '$300', '$125', '$600'],
    right: 1,
    why: 'The savings are above the threshold, so zakat is 2.5 percent of the whole: 0.025 × 12,000 = $300. The real threshold follows gold or silver prices.',
  },
  {
    ask: 'In a survey of 600 people in one city, 480 said they attend a mosque monthly. Which wording is the safest?',
    replies: ['All Muslims attend a mosque monthly', 'Most Muslims never go', 'Muslims go only on holidays', 'Four in five of those surveyed in that city said they attend monthly'],
    right: 3,
    why: '480 of 600 is 80 percent. The wording names the sample and the place and claims no more than the survey showed.',
  },
  {
    ask: 'A patient asks you, a patient-care assistant, whether he should keep his fast after surgery. What is the right response?',
    replies: ['Ask whether he has told his doctor, and pass the question to his nurse', 'Tell him he must fast', 'Tell him fasting is forbidden', 'Say what your own religion advises'],
    right: 0,
    why: 'Fasting after surgery is a medical and personal question. It belongs to him and his clinician, and an imam if he wishes. You pass it on.',
  },
  {
    ask: 'A coworker complains that a colleague “gets special treatment” for a religious scheduling arrangement. What should the supervisor do?',
    replies: ['Explain the colleague’s religion to the coworker', 'Take away the arrangement', 'Treat it as a scheduling question and not discuss anyone’s private arrangements', 'Ask the colleague to explain to the team'],
    right: 2,
    why: 'The arrangement is confidential. The supervisor answers as a scheduling matter and does not disclose anyone’s reasons or faith.',
  },
  {
    ask: 'A café’s dessert lists gelatin. A guest asks whether it is halal. What should the cook do?',
    replies: ['Say yes, since most are', 'Say no, since many are not', 'Offer a guess from the brand', 'Check the gelatin’s source with the maker, then answer honestly or change the ingredient'],
    right: 3,
    why: 'Gelatin can come from pork or beef, and a label rarely says. An honest answer needs the maker’s information.',
  },
  {
    ask: 'A reporter’s story says 2,000 people attended an Eid prayer. Organizers say 1,200, and the reporter’s own row count agrees with them. What should happen?',
    replies: ['Correct the story openly and note the correction', 'Leave the error', 'Delete the sentence without a note', 'Ask the organizers to change their count'],
    right: 0,
    why: 'Accountability means fixing the error in the open. A visible correction keeps readers’ trust.',
  },
  {
    ask: 'While drafting your guide, you are unsure of a detail about Friday prayer. What is the best handling?',
    replies: ['Include it anyway', 'Hide it in small print', 'Ask the first person you meet', 'Mark it “to check” or leave it out until a second source confirms it'],
    right: 3,
    why: 'A guide should hold only what you can back. Marking the detail keeps the draft moving and keeps errors out of the final copy.',
  },
];
