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
    ask: 'A worker saves $4,000 above the minimum and follows the simple 2.5 percent rule for zakat. What does she give?',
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
];
