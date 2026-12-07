// JPN 101 — First Words & Hiragana. Professor Ayumi Mizushima, the Kana Room
// in the Sakura Pavilion. The first Japanese class: the five vowels and the
// even beat of the language, the greetings of the day, all 46 hiragana row by
// row, the marks, small letters and long sounds that finish the script, the
// set phrases for thanking and apologizing, and a first self-introduction with
// "… desu" and "… desu ka". Everything Japanese is written in hiragana only
// (kanji wait for JPN 103, katakana for JPN 102). A `say` line gives the
// Hepburn romanization first, then an English-friendly respelling with no
// capitals — Japanese has pitch, not stress, and capitals would teach a stress
// that is not there. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'jpn101-1',
    title: 'Greetings by time of day, and the five vowel sounds',
    minutes: 12,
    goals: [
      'Say the five Japanese vowels cleanly and evenly',
      'Count the beats in a Japanese word',
      'Greet someone correctly in the morning, the day and the evening',
    ],
    steps: [
      {
        say: 'Welcome to the Kana Room, and to Japanese. I’m Professor Mizushima. Take off your shoes at the mat — yes, really. Sit anywhere.',
        board: {
          title: 'JPN 101 · Greetings and the Five Vowels',
          lines: [
            'Five vowel sounds: a i u e o',
            'Every beat the same length',
            'Five greetings, by the clock',
          ],
        },
      },
      { say: 'Good news first. Japanese has only five vowel sounds, and they never change. Learn them once and you can say any word you read.' },
      {
        say: 'Here they are, in the order every Japanese child learns them: a, i, u, e, o.',
        board: {
          title: 'The five vowels',
          lines: [
            'あ  a — "ah", as in father',
            'い  i — "ee", as in machine',
            'う  u — "oo", as in food, but lips relaxed',
            'え  e — "eh", as in get',
            'お  o — "oh", as in go, but pure: no slide into w',
          ],
        },
      },
      { phrase: { text: 'あ い う え お', say: 'a i u e o · ah, ee, oo, eh, oh', means: 'the five vowels, in their order' } },
      { say: 'Keep each one short and pure. English likes to slide: “go” ends in a little w. Japanese お stops clean, like a drum hit.' },
      { speak: { text: 'あ い う え お', say: 'a i u e o · ah, ee, oo, eh, oh', means: 'the five vowels' } },
      {
        say: 'Next, rhythm. Japanese is built of beats, and every beat takes the same time. Clap them with me.',
        board: {
          title: 'Beats, not stresses',
          lines: [
            'こんにちは  ko-n-ni-chi-wa  = 5 beats',
            'おやすみなさい  o-ya-su-mi-na-sa-i  = 7 beats',
            'ん (n) is a beat of its own',
            'Keep the beats even; don’t punch one of them',
          ],
        },
      },
      { say: 'English stresses one syllable: baNAna. Japanese gives each beat equal time, with a gentle rise and fall in pitch instead.' },
      {
        check: {
          ask: 'Clap it out: how many beats are in こんばんは, “konbanwa”?',
          replies: ['Three', 'Four', 'Five'],
          right: 2,
          why: 'Ko-n-ba-n-wa: five. Each ん is a beat of its own, so you hold it as long as any other beat.',
        },
      },
      {
        say: 'Now the greetings. Japanese greetings follow the clock, so choose by the time of day.',
        board: {
          title: 'Greetings by the clock',
          lines: [
            'おはよう ございます  ohayō gozaimasu — good morning',
            'こんにちは  konnichiwa — hello (in the daytime)',
            'こんばんは  konbanwa — good evening',
            'おやすみなさい  oyasuminasai — good night (off to bed)',
            'さようなら  sayōnara — goodbye',
          ],
        },
      },
      { phrase: { text: 'おはよう ございます', say: 'ohayō gozaimasu · oh-hah-yoh go-zigh-mahss', means: 'Good morning (polite)' } },
      { say: 'Hear the end? The last u of gozaimasu is nearly silent, so it sounds like “mahss”. That happens all over Japanese.' },
      { speak: { text: 'おはよう ございます', say: 'ohayō gozaimasu · oh-hah-yoh go-zigh-mahss', means: 'Good morning (polite)' } },
      { phrase: { text: 'こんにちは', say: 'konnichiwa · kohn-nee-chee-wah', means: 'Hello; good afternoon (daytime)' } },
      { phrase: { text: 'こんばんは', say: 'konbanwa · kohm-bahn-wah', means: 'Good evening' } },
      { say: 'Hold the double n in konnichiwa: kon, then ni. Say “konichiwa” with one n and you have dropped a whole beat.' },
      { speak: { text: 'こんにちは', say: 'konnichiwa · kohn-nee-chee-wah', means: 'Hello (daytime)' } },
      { phrase: { text: 'おやすみなさい', say: 'oyasuminasai · oh-yah-soo-mee-nah-sigh', means: 'Good night (when someone goes to bed)' } },
      { say: 'Oyasuminasai is for bedtime, never for hello. Arriving at nine at night, you still say konbanwa.' },
      // the first lab: Daigo plays the clock at the noodle counter
      {
        lab: {
          title: 'Greetings by the clock at the counter',
          at: 2,
          intro: 'Come over to the noodle counter. Daigo will turn the little clock on his counter, and you greet him for each hour.',
          steps: [
            { do: 'Duck under the curtain', see: 'Daigo calls out “いらっしゃいませ！” — welcome! Every shop says it. You don’t say it back; a small nod is the whole answer.' },
            {
              do: 'He turns the clock to 7:30 a.m.',
              ask: 'What do you say to him?',
              replies: ['おはよう ございます (ohayō gozaimasu)', 'こんばんは (konbanwa)', 'おやすみなさい (oyasuminasai)'],
              right: 0,
              why: 'Morning is ohayō gozaimasu. It is the polite form, right for a shopkeeper you don’t know well.',
            },
            {
              do: 'He turns it to 1:00 p.m.',
              ask: 'And now?',
              replies: ['おはよう ございます (ohayō gozaimasu)', 'こんにちは (konnichiwa)', 'さようなら (sayōnara)'],
              right: 1,
              why: 'From late morning until dark, konnichiwa is the greeting.',
            },
            {
              do: 'He turns it to 8:00 p.m.',
              ask: 'You are arriving for dinner. Which greeting?',
              replies: ['おやすみなさい (oyasuminasai)', 'こんにちは (konnichiwa)', 'こんばんは (konbanwa)'],
              right: 2,
              why: 'After dark you arrive with konbanwa. Oyasuminasai is only for parting at bedtime.',
            },
            { do: 'Greet him once more, and bow', see: 'Daigo grins, bows and answers in kind: “こんばんは！” In a shop, a greeting returned with a bow is the warmest welcome there is.' },
          ],
          record: 'Write the hours you would use each greeting, as you would really meet people in your own day.',
          after: 'My father greeted every customer that way for forty years. The clock decides the words — you just have to look at it.',
        },
      },
      { phrase: { text: 'さようなら', say: 'sayōnara · sah-yoh-nah-rah', means: 'Goodbye' } },
      {
        say: 'Japanese also has a polite way and a friendly way to say these. Use the polite one until someone invites you to relax.',
        board: {
          title: 'Polite and casual',
          lines: [
            'おはよう ございます — teachers, bosses, strangers',
            'おはよう ohayō — friends and family',
            'おやすみなさい → おやすみ oyasumi, to friends',
            'さようなら can sound like a long parting',
            'じゃあ、また jā, mata — see you (friends)',
          ],
        },
      },
      { say: 'Children say sayōnara to their teachers every afternoon. Between friends it can sound final, so friends say jā, mata — see you.' },
      { translate: { ask: 'Write in Japanese (romaji is fine): Good evening', accept: ['こんばんは', 'konbanwa', 'kombanwa'], hint: 'kon… — and the evening part is “ban”' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Good morning, the polite way', accept: ['おはようございます', 'ohayō gozaimasu', 'ohayou gozaimasu', 'ohayoo gozaimasu'], hint: 'ohayō …' } },
      {
        listen: {
          text: 'おやすみなさい',
          ask: 'When would someone say this to you?',
          replies: ['When you arrive in the morning', 'When one of you is going to bed', 'When you walk into a shop'],
          right: 1,
          why: 'Oyasuminasai is good night — said when someone heads to bed, or as you part late at night.',
        },
      },
      {
        check: {
          ask: 'You walk into a bakery at two in the afternoon. What do you say?',
          replies: ['Ohayō gozaimasu', 'Konnichiwa', 'Konbanwa', 'Oyasuminasai'],
          right: 1,
          why: 'Two in the afternoon is daytime: konnichiwa. Ohayō is for the morning, konbanwa for after dark.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the five greetings in romaji, and next to each one the time of day you would use it.',
          example: 'ohayō gozaimasu — morning; konnichiwa — daytime; konbanwa — evening; oyasuminasai — bedtime; sayōnara — goodbye',
        },
      },
      { say: 'Next time you get the letters themselves. Today you have the sounds, and the sounds are the hard part. Well done.' },
    ],
    recap: [
      'Japanese has five pure vowels — a, i, u, e, o — and each one always sounds the same.',
      'Words are built of even beats. ん is a beat of its own: ko-n-ni-chi-wa is five.',
      'Ohayō gozaimasu in the morning, konnichiwa by day, konbanwa after dark, oyasuminasai at bedtime.',
      'Use the polite forms with strangers and teachers; ohayō, oyasumi and jā, mata are for friends.',
    ],
    words: [
      { term: 'あいうえお (a i u e o)', means: 'the five vowels, in their order', say: 'ah, ee, oo, eh, oh' },
      { term: 'おはよう ございます (ohayō gozaimasu)', means: 'good morning (polite)', say: 'oh-hah-yoh go-zigh-mahss' },
      { term: 'おはよう (ohayō)', means: 'morning! (to friends and family)', say: 'oh-hah-yoh' },
      { term: 'こんにちは (konnichiwa)', means: 'hello; good afternoon (daytime)', say: 'kohn-nee-chee-wah' },
      { term: 'こんばんは (konbanwa)', means: 'good evening', say: 'kohm-bahn-wah' },
      { term: 'おやすみなさい (oyasuminasai)', means: 'good night (going to bed)', say: 'oh-yah-soo-mee-nah-sigh' },
      { term: 'おやすみ (oyasumi)', means: 'night! (to friends and family)', say: 'oh-yah-soo-mee' },
      { term: 'さようなら (sayōnara)', means: 'goodbye', say: 'sah-yoh-nah-rah' },
      { term: 'じゃあ、また (jā, mata)', means: 'see you (to friends)', say: 'jah, mah-tah' },
      { term: 'いらっしゃいませ (irasshaimase)', means: 'welcome (said by shops to customers)', say: 'ee-rahs-shy-mah-seh' },
    ],
    homework: {
      deed: 'Greet your day in Japanese: morning, noon and night',
      how: 'Say ohayō gozaimasu when you get up, konnichiwa at lunch, konbanwa at dinner and oyasuminasai at bed — to a person, a pet or the mirror. Then say a, i, u, e, o slowly ten times, clapping one beat each.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'jpn101-2',
    title: 'Hiragana: the first 46 letters, row by row',
    minutes: 14,
    goals: [
      'Read all 46 basic hiragana, row by row',
      'Say the letters that break the pattern: shi, chi, tsu, fu, n',
      'Tell the look-alike letters apart',
    ],
    steps: [
      {
        say: 'Today, the letters. Hiragana is not an alphabet: each letter is a whole beat — a vowel, or a consonant with its vowel.',
        board: {
          title: 'Hiragana: 46 letters',
          lines: [
            'One letter = one beat',
            'A vowel, or a consonant + a vowel, or n',
            'Learn them in rows: a, ka, sa, ta, na…',
            'Rows run a, i, u, e, o (a few are shorter)',
          ],
        },
      },
      { say: 'Look at the kana chart on the wall. Hiragana grew from Chinese characters written fast, over a thousand years ago. あ began as 安.' },
      { say: 'You know the first row already. Add a consonant to the five vowels and you have the next row. The pattern carries you.' },
      {
        say: 'Here are the first four rows. Watch for the three letters that bend the pattern.',
        board: {
          title: 'Rows 1–4',
          lines: [
            'あ い う え お   a  i  u  e  o',
            'か き く け こ   ka ki ku ke ko',
            'さ し す せ そ   sa shi su se so',
            'た ち つ て と   ta chi tsu te to',
          ],
        },
      },
      { say: 'The rebels: し is shi, not si. ち is chi, not ti. つ is tsu, like the end of “cats”. Native Japanese words have no si, ti or tu.' },
      {
        say: 'Now four more rows. One more rebel: ふ.',
        board: {
          title: 'Rows 5–8',
          lines: [
            'な に ぬ ね の   na ni nu ne no',
            'は ひ ふ へ ほ   ha hi fu he ho',
            'ま み む め も   ma mi mu me mo',
            'や ゆ よ   ya yu yo   (only three)',
          ],
        },
      },
      { say: 'ふ is fu, but softer than English f. Don’t touch your teeth to your lip; just blow gently through your lips, as if cooling soup.' },
      {
        say: 'And the last three. The r row is the one English speakers fight with.',
        board: {
          title: 'The last of the 46',
          lines: [
            'ら り る れ ろ   ra ri ru re ro',
            'わ を   wa  o   (を is only ever a particle)',
            'ん   n — a beat of its own, never at the start',
          ],
        },
      },
      { say: 'Japanese r is one light tap of the tongue behind your teeth — the sound in the middle of the American word “butter”.' },
      { phrase: { text: 'さくら', say: 'sakura · sah-koo-rah', means: 'cherry blossom' } },
      { phrase: { text: 'すし', say: 'sushi · soo-shee', means: 'sushi' } },
      { phrase: { text: 'ねこ', say: 'neko · neh-koh', means: 'cat' } },
      { speak: { text: 'さくら', say: 'sakura · sah-koo-rah', means: 'cherry blossom' } },
      {
        check: {
          ask: 'Which letter is “shi”?',
          replies: ['さ', 'す', 'し', 'せ'],
          right: 2,
          why: 'The s row runs sa, shi, su, se, so. し is the second, the i spot — and it is said shi, never si.',
        },
      },
      // the second lab: the brush, with Haruka
      {
        lab: {
          title: 'Writing the vowels with a brush',
          at: 1,
          intro: 'Over to the calligraphy desk. Haruka has a brush and a practice grid ready. Stroke order matters — she will show you why.',
          steps: [
            { do: 'Watch Haruka write あ', see: 'Three strokes: a short line across, a line down through it, then one long curved stroke that starts at the upper left, sweeps down and loops round to the right.' },
            { do: 'Write い yourself', see: 'Two strokes, left one first. The left is longer and flicks up a little at its foot; the right is short. Haruka nods: “ゆっくり” — slowly.' },
            {
              do: 'Count the strokes of お',
              ask: 'Haruka writes お slowly. How many strokes does it take?',
              replies: ['Two', 'Three', 'Four'],
              right: 1,
              why: 'Three: a line across, a line down that curls into a loop at the bottom, then the little dot at top right.',
            },
            {
              do: 'Compare ぬ and め',
              ask: 'She writes ぬ and め side by side. Which one is nu?',
              replies: ['The one that ends in a little loop', 'The one with an open tail and no loop'],
              right: 0,
              why: 'ぬ (nu) finishes with a small loop at the bottom right. め (me) sweeps round and stops open.',
            },
            { do: 'Show her your grid', see: 'Haruka smiles. “じょうず ですね！” — you’re good at this. The fourth あ is much rounder than the first.' },
          ],
          record: 'Which two hiragana do you mix up most? Write a trick that tells them apart.',
          after: 'Stroke order is not fussiness. It makes your hand quick and your scribble readable. Keep the order and speed comes on its own.',
        },
      },
      {
        say: 'Some letters are cousins. Learn them side by side, and look for the one feature that differs.',
        board: {
          title: 'Look-alikes',
          lines: [
            'さ sa · ち chi — mirror images',
            'ぬ nu · め me — nu has the loop',
            'ね ne · れ re · わ wa — watch the right side',
            'る ru · ろ ro — ru has the loop',
            'は ha · ほ ho — ho has a bar on top',
          ],
        },
      },
      { phrase: { text: 'すみません', say: 'sumimasen · soo-mee-mah-sen', means: 'Excuse me; I’m sorry' } },
      { say: 'Sumimasen is five plain letters and one of the most useful words in Japan: to call a waiter, pass in a crowd, or say sorry.' },
      { speak: { text: 'すみません', say: 'sumimasen · soo-mee-mah-sen', means: 'Excuse me; I’m sorry' } },
      { phrase: { text: 'はい、いいえ', say: 'hai, iie · high, ee-eh', means: 'Yes, no' } },
      { speak: { text: 'はい', say: 'hai · high', means: 'Yes' } },
      { say: 'いいえ is three beats: i-i-e. Hold the first sound for two beats. And in real talk people soften a no; a flat いいえ can sound blunt.' },
      { translate: { ask: 'Read it and type the romaji: やま (it means mountain)', accept: ['yama'], hint: 'The ya row, then the ma row.' } },
      { translate: { ask: 'What does ねこ mean? Type it in English.', accept: ['cat', 'a cat', 'the cat'], hint: 'It purrs.' } },
      {
        listen: {
          text: 'さかな',
          ask: 'Which word did you hear?',
          replies: ['さくら (sakura)', 'さかな (sakana)', 'すし (sushi)'],
          right: 1,
          why: 'Sa-ka-na: three beats, all a vowels. さかな means fish. さくら, sakura, has ku in the middle.',
        },
      },
      {
        check: {
          ask: 'A boat is ふね. How do you read it?',
          replies: ['hune', 'fune', 'pune', 'bune'],
          right: 1,
          why: 'ふ is fu — the one rebel in the h row — and ね is ne. Fune, boat.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the row you find hardest five times, saying each letter aloud as you write it.',
          example: 'た ち つ て と — ta chi tsu te to (×5)',
        },
      },
    ],
    recap: [
      'Hiragana has 46 basic letters; each is one beat, and most rows run a, i, u, e, o.',
      'Five break the pattern: し shi, ち chi, つ tsu, ふ fu, and を, which is said o.',
      'ん is a beat of its own; the r row is a light tap, like the tt in “butter”.',
      'Write in stroke order, and learn look-alikes side by side: さ/ち, ぬ/め, る/ろ, は/ほ.',
    ],
    words: [
      { term: 'ひらがな (hiragana)', means: 'the rounded Japanese letters', say: 'hee-rah-gah-nah' },
      { term: 'さくら (sakura)', means: 'cherry blossom', say: 'sah-koo-rah' },
      { term: 'すし (sushi)', means: 'sushi', say: 'soo-shee' },
      { term: 'さかな (sakana)', means: 'fish', say: 'sah-kah-nah' },
      { term: 'ねこ (neko)', means: 'cat', say: 'neh-koh' },
      { term: 'いぬ (inu)', means: 'dog', say: 'ee-noo' },
      { term: 'やま (yama)', means: 'mountain', say: 'yah-mah' },
      { term: 'ふね (fune)', means: 'boat', say: 'foo-neh' },
      { term: 'はい (hai)', means: 'yes', say: 'high' },
      { term: 'いいえ (iie)', means: 'no', say: 'ee-eh' },
      { term: 'すみません (sumimasen)', means: 'excuse me; I’m sorry', say: 'soo-mee-mah-sen' },
    ],
    homework: {
      deed: 'Write all 46 hiragana from memory, once',
      how: 'On a blank page, write the chart row by row — a, ka, sa, ta, na, ha, ma, ya, ra, wa, n — saying each letter aloud. Check it against a chart, circle every miss, and write each missed letter five more times.',
      link: 'https://www.tofugu.com/japanese/learn-hiragana/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'jpn101-3',
    title: 'Hiragana marks, small letters and long sounds',
    minutes: 14,
    goals: [
      'Read the voiced letters (が, ざ, だ, ば) and the p sounds (ぱ)',
      'Read blends like きゃ and doubled consonants like さっか',
      'Hear and write long vowels, and say thank you and sorry',
    ],
    steps: [
      {
        say: 'Today we finish hiragana. No new shapes — just small marks and small letters that change the sound of the ones you know.',
        board: {
          title: 'Small marks, big changes',
          lines: [
            'Two dots ゛ voice a sound: か ka → が ga',
            'A circle ゜ turns h into p: は ha → ぱ pa',
            'Small ゃ ゅ ょ blend: き + ゃ → きゃ kya',
            'Small っ doubles a consonant: さか → さっか',
            'A vowel letter makes a sound long: おばさん → おばあさん',
          ],
        },
      },
      {
        say: 'First the two dots. Japanese calls them dakuten. Put them on four rows and the sound gets a buzz in the throat.',
        board: {
          title: 'Two dots (dakuten) and the circle',
          lines: [
            'か → が   ga gi gu ge go',
            'さ → ざ   za ji zu ze zo',
            'た → だ   da (ji) (zu) de do',
            'は → ば   ba bi bu be bo',
            'は → ぱ   pa pi pu pe po  (the circle)',
          ],
        },
      },
      { say: 'Put a hand on your throat and say k, then g. The g buzzes. That buzz is all the two dots add: k to g, s to z, t to d, h to b.' },
      { say: 'Two odd ones: ぢ and づ sound just like じ and ず, and turn up in only a few words. For ji and zu, write じ and ず.' },
      {
        check: {
          ask: 'Which letter is “ba”?',
          replies: ['は', 'ぱ', 'ば', 'ほ'],
          right: 2,
          why: 'Two dots on は make ば, ba. The little circle makes ぱ, pa. Plain は is ha.',
        },
      },
      {
        say: 'Next, blends. Write a small ゃ, ゅ or ょ after an i-letter, and the two melt into ONE beat.',
        board: {
          title: 'Blends: one beat each',
          lines: [
            'きゃ kya   きゅ kyu   きょ kyo',
            'しゃ sha   しゅ shu   しょ sho',
            'ちゃ cha   ちゅ chu   ちょ cho',
            'じゃ ja    じゅ ju    じょ jo',
            'びょういん byōin hospital · びよういん biyōin hair salon',
          ],
        },
      },
      { say: 'Look at the last line. Small ょ: hospital. Big よ: hair salon. Learners really do mix these up, so size matters.' },
      { say: 'Say each blend fast, as one sound. しゃ is sha, never shi-ya. きょ is kyo, one beat, like the end of “Tokyo”.' },
      {
        say: 'Now the small っ. It adds no sound of its own. It is a beat of silence: you hold the next consonant, then let it go.',
        board: {
          title: 'Small っ: a held beat',
          lines: [
            'さか  saka — slope (2 beats)',
            'さっか  sakka — writer (3 beats)',
            'おと  oto — sound · おっと  otto — husband',
            'Romaji doubles the consonant: kk, tt, ss, pp',
          ],
        },
      },
      { say: 'English has this too. Say “bookcase” slowly: there’s a held k in the middle. That held k is exactly what a small っ writes.' },
      { phrase: { text: 'さっか', say: 'sakka · sahk(pause)kah', means: 'writer' } },
      { speak: { text: 'さっか', say: 'sakka · sahk(pause)kah', means: 'writer' } },
      {
        say: 'Last, long vowels. Hiragana writes a long sound by adding a vowel letter, and you hold it for two beats.',
        board: {
          title: 'Long vowels: two beats',
          lines: [
            'おばさん obasan — aunt · おばあさん obāsan — grandmother',
            'おじさん ojisan — uncle · おじいさん ojīsan — grandfather',
            'Long o is usually written おう: ありがとう arigatō',
            'Long e is usually えい: せんせい sensei (said “sensē”)',
            'Romaji marks them ō, ū — or writes ou, oo, uu',
          ],
        },
      },
      {
        listen: {
          text: 'おばあさん',
          ask: 'Who is she talking about?',
          replies: ['An aunt', 'A grandmother', 'A big sister'],
          right: 1,
          why: 'You heard a long a: o-ba-a-san, obāsan, grandmother. With a short a, obasan, it would be an aunt.',
        },
      },
      { say: 'So length changes meaning, the way one letter does in English. Give a long vowel its full two beats, every time.' },
      {
        check: {
          ask: 'How many beats are in きょう (kyō, today)?',
          replies: ['One', 'Two', 'Three'],
          right: 1,
          why: 'Small ょ melts into き: kyo is one beat. Then う makes the o long, one more beat. Two in all.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Now some phrases that use all of this. Look for the marks and long sounds in each one.',
        board: {
          title: 'Thank you and sorry',
          lines: [
            'ありがとう ございます — thank you (polite)',
            'どうも — thanks (short and easy)',
            'ごめんなさい — I’m sorry (to friends and family)',
            'すみません — excuse me; sorry (to anyone)',
            'いただきます / ごちそうさまでした — at meals',
          ],
        },
      },
      { phrase: { text: 'ありがとう ございます', say: 'arigatō gozaimasu · ah-ree-gah-toh go-zigh-mahss', means: 'Thank you (polite)' } },
      { speak: { text: 'ありがとう ございます', say: 'arigatō gozaimasu · ah-ree-gah-toh go-zigh-mahss', means: 'Thank you (polite)' } },
      { phrase: { text: 'ごめんなさい', say: 'gomen nasai · go-men nah-sigh', means: 'I’m sorry' } },
      { say: 'Gomen nasai is a personal apology — to your friend, your mom. To a stranger, or a boss, sumimasen is the safer sorry.' },
      { speak: { text: 'ごめんなさい', say: 'gomen nasai · go-men nah-sigh', means: 'I’m sorry' } },
      // the third lab: the noodle shop's menu, in hiragana
      {
        lab: {
          title: 'Reading the noodle shop’s menu',
          at: 2,
          intro: 'Come back to the counter. Daigo’s menu cards hang above it in hiragana. Read them, and then we eat.',
          steps: [
            {
              do: 'Read the first card: うどん',
              ask: 'How is うどん read?',
              replies: ['uton', 'udon', 'utan'],
              right: 1,
              why: 'ど is と with two dots: to becomes do. U-do-n — udon, thick wheat noodles.',
            },
            {
              do: 'Read the second card: ぎょうざ',
              ask: 'How is ぎょうざ read?',
              replies: ['giyouza', 'kyōsa', 'gyōza'],
              right: 2,
              why: 'ぎ with a small ょ is gyo, one beat; う makes it long; ざ is za. Gyōza — dumplings.',
            },
            { do: 'Listen to Daigo welcome a customer', see: 'He calls “いらっしゃいませ！” Listen to the small っ: i-ra-s-sha-i-ma-se. The sh is held for one extra beat before “sha”.' },
            { do: 'Your bowl arrives', see: 'You say “いただきます” — itadakimasu — before the first bite, many people with their hands together. It thanks everyone who brought you the food.' },
            {
              do: 'Finish, and stand to go',
              ask: 'What do you say to Daigo as you leave?',
              replies: ['いただきます (itadakimasu)', 'ごちそうさまでした (gochisōsama deshita)', 'おやすみなさい (oyasuminasai)'],
              right: 1,
              why: 'Gochisōsama deshita thanks the cook for the meal, after you eat. Itadakimasu is said before.',
            },
          ],
          after: 'Gochisōsama deshita is the nicest thing a cook hears. My father heard it all day long, and it never got old.',
        },
      },
      { phrase: { text: 'ごちそうさまでした', say: 'gochisōsama deshita · go-chee-soh-sah-mah desh-tah', means: 'Thank you for the meal (after eating)' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Thank you (polite)', accept: ['ありがとうございます', 'arigatō gozaimasu', 'arigatou gozaimasu', 'arigatoo gozaimasu'], hint: 'ari… and then the polite gozaimasu' } },
      { translate: { ask: 'Read it and type the romaji: がっこう (school)', accept: ['gakkō', 'gakkou', 'gakkoo'], hint: 'ga, then a held k, then a long ko' } },
      {
        explain: {
          ask: 'Explain the difference between おばさん and おばあさん: how each is said, what each means, and how hiragana shows it.',
          look: ['long', 'beat', 'あ', 'grandmother', 'aunt'],
          model: 'おばさん, obasan, has a short a and means aunt. おばあさん adds an あ, so the a is held for two beats: obāsan, grandmother.',
        },
      },
    ],
    recap: [
      'Two dots voice a row (か→が, さ→ざ, た→だ, は→ば); the small circle turns は into ぱ.',
      'Small ゃ ゅ ょ blend with an i-letter into one beat: きゃ kya, しょ sho, ちゅ chu.',
      'Small っ is a silent held beat that doubles the next consonant: さっか sakka.',
      'Long vowels are written with an extra vowel letter and held two beats: おばあさん, ありがとう.',
    ],
    words: [
      { term: 'ありがとう ございます (arigatō gozaimasu)', means: 'thank you (polite)', say: 'ah-ree-gah-toh go-zigh-mahss' },
      { term: 'ありがとう (arigatō)', means: 'thanks (to friends)', say: 'ah-ree-gah-toh' },
      { term: 'どうも (dōmo)', means: 'thanks (short)', say: 'doh-moh' },
      { term: 'ごめんなさい (gomen nasai)', means: 'I’m sorry (to friends and family)', say: 'go-men nah-sigh' },
      { term: 'いただきます (itadakimasu)', means: 'said before eating: I humbly receive', say: 'ee-tah-dah-kee-mahss' },
      { term: 'ごちそうさまでした (gochisōsama deshita)', means: 'thank you for the meal (after eating)', say: 'go-chee-soh-sah-mah desh-tah' },
      { term: 'おばあさん (obāsan)', means: 'grandmother; an old woman', say: 'oh-bah-ah-sahn' },
      { term: 'おばさん (obasan)', means: 'aunt; a middle-aged woman', say: 'oh-bah-sahn' },
      { term: 'さっか (sakka)', means: 'writer', say: 'sahk-kah' },
      { term: 'がっこう (gakkō)', means: 'school', say: 'gahk-koh' },
      { term: 'きょう (kyō)', means: 'today', say: 'kyoh' },
      { term: 'うどん (udon)', means: 'thick wheat noodles', say: 'oo-dohn' },
    ],
    homework: {
      deed: 'Write and read aloud ten hiragana words with marks or long sounds',
      how: 'Copy ten words from today’s boards in hiragana — some with two dots, a blend, a small っ or a long vowel. Read each aloud, clapping its beats. Before your next meal say itadakimasu; after it, gochisōsama deshita.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'jpn101-4',
    title: 'Introducing yourself: “Watashi wa … desu”',
    minutes: 13,
    goals: [
      'Introduce yourself with hajimemashite, “… desu” and yoroshiku onegaishimasu',
      'Ask a yes-or-no question with “… desu ka?” and answer it',
      'Use さん and せんせい for other people, never for yourself',
    ],
    steps: [
      {
        say: 'Today you put it all together and introduce yourself. In Japan this is almost a ritual, and it goes the same way every time.',
        board: {
          title: 'Introducing yourself',
          lines: [
            'はじめまして。 Hajimemashite. — Nice to meet you.',
            'わたしは ___ です。 Watashi wa ___ desu. — I am ___.',
            'よろしく おねがいします。 Yoroshiku onegaishimasu.',
            '(— Please treat me kindly. Said with a small bow.)',
          ],
        },
      },
      { phrase: { text: 'はじめまして', say: 'hajimemashite · hah-jee-meh-mahsh-teh', means: 'Nice to meet you (only on first meeting)' } },
      { say: 'Hajimemashite means roughly “for the first time.” You say it once, when you first meet someone, never again to the same person.' },
      { speak: { text: 'はじめまして', say: 'hajimemashite · hah-jee-meh-mahsh-teh', means: 'Nice to meet you' } },
      {
        say: 'Now the core sentence. Read the letters carefully: one of them is not said the way you learned it.',
        board: {
          title: 'は is read wa',
          lines: [
            'わたし は がくせい です。',
            'watashi wa gakusei desu.',
            'I am a student. (As for me: student.)',
            'は as a particle is said wa — as in こんにちは',
            'です desu = am / is / are, said “dess”',
          ],
        },
      },
      { say: 'When は marks the topic, it is said wa. That’s why こんにちは ends in wa: it began as “konnichi wa” — “as for today…”.' },
      { phrase: { text: 'わたしは がくせい です。', say: 'watashi wa gakusei desu · wah-tah-shee wah gah-koo-seh dess', means: 'I am a student' } },
      { speak: { text: 'わたしは がくせい です。', say: 'watashi wa gakusei desu · wah-tah-shee wah gah-koo-seh dess', means: 'I am a student' } },
      { say: 'Once it’s clear who is talking, Japanese speakers usually drop watashi wa. “Hajimemashite. Mizushima desu.” sounds more natural.' },
      { phrase: { text: 'よろしく おねがいします', say: 'yoroshiku onegaishimasu · yoh-rohsh-koo oh-neh-guy-shee-mahss', means: 'Please treat me kindly; I look forward to working with you' } },
      { speak: { text: 'よろしく おねがいします', say: 'yoroshiku onegaishimasu · yoh-rohsh-koo oh-neh-guy-shee-mahss', means: 'Please treat me kindly' } },
      {
        say: 'To ask a question, add か to the end. That’s it: no change of word order, and か does the job of a question mark.',
        board: {
          title: 'Questions with か',
          lines: [
            'がくせい です。 — (I) am a student.',
            'がくせい です か。 — Are (you) a student?',
            'はい、がくせい です。 — Yes, I am a student.',
            'いいえ、ちがいます。 — No, that’s not right.',
            'おなまえは なんですか。 — What is your name?',
          ],
        },
      },
      { phrase: { text: 'がくせい ですか。', say: 'gakusei desu ka · gah-koo-seh dess kah', means: 'Are you a student?' } },
      { say: 'Your voice rises a little on ka, much like an English question. In careful writing, the 。 at the end is enough; no ？ needed.' },
      { say: 'Iie, chigaimasu means “no, that’s different.” It’s the polite way to correct a wrong guess about you.' },
      {
        listen: {
          text: 'おなまえは なんですか。',
          ask: 'What did she ask?',
          replies: ['Are you a student?', 'What is your name?', 'How are you?'],
          right: 1,
          why: 'Onamae is name (the お makes it polite), nan is what, and ka makes it a question: what is your name?',
        },
      },
      {
        check: {
          ask: 'How do you turn “Sensei desu” (She is a teacher) into a question?',
          replies: ['Ka sensei desu', 'Sensei desu ka', 'Sensei ka desu', 'Desu sensei ka'],
          right: 1,
          why: 'Leave the sentence just as it is and put ka at the very end: sensei desu ka?',
        },
      },
      {
        say: 'Last, names. In Japan the family name comes first, and you add a title to other people’s names — never to your own.',
        board: {
          title: 'さん and せんせい',
          lines: [
            'はるかさん — Haruka (Ms. Haruka)',
            'みずしま せんせい — Professor Mizushima',
            'Never さん on your own name',
            'Family name first: たなか はるか, Tanaka Haruka',
          ],
        },
      },
      { say: 'San works for Mr., Ms., Mrs. — anyone. Sensei is for teachers and doctors. Say “Mizushima-sensei”: sensei takes the place of san, it never joins it.' },
      { say: 'And go easy on anata, “you.” Japanese speakers use the person’s name instead. Saying anata to a teacher sounds a little rude.' },
      // the fourth lab: a first meeting, with Haruka
      {
        lab: {
          title: 'Meeting Haruka',
          at: 1,
          intro: 'Go and meet Haruka at the calligraphy desk properly. Bow, introduce yourself, and see where the talk goes.',
          steps: [
            { do: 'Bow and say はじめまして', see: 'She bows back. “はじめまして。はるか です。” — Nice to meet you, I’m Haruka. No watashi wa: it’s clear who is talking.' },
            {
              do: 'She asks you a question',
              ask: 'Haruka asks, “がくせい ですか。” What do you answer?',
              replies: ['はい、がくせい です。', 'がくせい ですか。', 'はじめまして。'],
              right: 0,
              why: 'She asked “Are you a student?” Hai, gakusei desu — yes, I am a student.',
            },
            {
              do: 'She asks your name',
              ask: 'Say your name is Sam. How do you give it?',
              replies: ['Watashi wa Sam-san desu.', 'Watashi wa Sam desu.', 'Sam-sensei desu.'],
              right: 1,
              why: 'Watashi wa Sam desu. You never put san or sensei on your own name — those are for others.',
            },
            { do: 'Watch her write your name', see: 'She writes it in katakana — the letters for foreign names, which you meet in JPN 102. Your name, in a new script.' },
            { do: 'Close with よろしく おねがいします', see: 'You bow slightly. Haruka bows too: “こちらこそ、よろしく おねがいします” — kochira koso, the same to you.' },
          ],
          record: 'Write the whole introduction you gave Haruka, line by line, in romaji or hiragana.',
          after: 'That was a complete, polite Japanese introduction. People will be delighted to hear it — I promise you that.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Nice to meet you', accept: ['はじめまして', 'hajimemashite'], hint: 'haji…' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Are you a student?', accept: ['がくせい ですか。', 'がくせいですか', 'gakusei desu ka'], hint: 'gakusei …' } },
      {
        check: {
          ask: 'Which introduction has a mistake in it?',
          replies: ['Hajimemashite. Sumisu desu.', 'Sumisu desu. Yoroshiku onegaishimasu.', 'Watashi wa Sumisu-san desu.'],
          right: 2,
          why: 'San is a courtesy for other people. On your own name it sounds like you are honoring yourself.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own self-introduction, four lines, in hiragana or romaji (your name in romaji for now).',
          example: 'はじめまして。 わたしは Sam です。 がくせい です。 よろしく おねがいします。',
        },
      },
      { say: 'You can now read every hiragana, greet anyone at any hour, thank, apologize and introduce yourself. That’s a real first day in Japan.' },
    ],
    recap: [
      'Hajimemashite, then “(watashi wa) name desu”, then yoroshiku onegaishimasu, with a small bow.',
      'は as the topic particle is said wa; です, desu, is said “dess”.',
      'Add か to the end to ask: “gakusei desu ka?” Answer はい or いいえ, ちがいます.',
      'Put さん or せんせい after other people’s names — never your own.',
    ],
    words: [
      { term: 'はじめまして (hajimemashite)', means: 'nice to meet you (first meeting)', say: 'hah-jee-meh-mahsh-teh' },
      { term: 'わたし (watashi)', means: 'I; me', say: 'wah-tah-shee' },
      { term: 'は (wa)', means: 'topic particle: as for …', say: 'wah' },
      { term: 'です (desu)', means: 'am; is; are', say: 'dess' },
      { term: 'か (ka)', means: 'question particle, at the end', say: 'kah' },
      { term: 'よろしく おねがいします (yoroshiku onegaishimasu)', means: 'please treat me kindly', say: 'yoh-rohsh-koo oh-neh-guy-shee-mahss' },
      { term: 'がくせい (gakusei)', means: 'student', say: 'gah-koo-seh' },
      { term: 'せんせい (sensei)', means: 'teacher; professor; doctor', say: 'sen-seh' },
      { term: 'さん (san)', means: 'Mr., Ms., Mrs. — after another’s name', say: 'sahn' },
      { term: 'おなまえ (onamae)', means: 'your name (polite)', say: 'oh-nah-mah-eh' },
      { term: 'なん (nan)', means: 'what', say: 'nahn' },
      { term: 'ちがいます (chigaimasu)', means: 'that’s not right; no', say: 'chee-guy-mahss' },
      { term: 'こちらこそ (kochira koso)', means: 'likewise; the same to you', say: 'koh-chee-rah koh-soh' },
    ],
    homework: {
      deed: 'Give your self-introduction in Japanese, aloud, three times',
      how: 'Write your four-line introduction in hiragana (your name in romaji for now). Say it aloud three times with a small bow, then record it once on your phone and listen: even beats, and “dess”, not “deh-soo”.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'jpn101-5',
    title: 'Reading whole words, fast and without romaji',
    minutes: 12,
    goals: [
      'Read a hiragana word beat by beat, with no romaji to lean on',
      'Spot marks, small letters and long vowels before you read',
      'Count a word’s beats and catch the usual misreadings',
    ],
    steps: [
      {
        say: 'Welcome back. You know every letter. Today you stop reading letters and start reading words: out loud, at a steady pace, with no romaji to lean on.',
        board: {
          title: 'JPN 101 · Reading Whole Words',
          lines: [
            'Read in beats, not in single letters',
            'Look for the marks first: ゛ ゜ っ ゃ ゅ ょ',
            'Three passes: spot · chop · say',
            'Check against the chart, then speed up',
          ],
        },
      },
      { say: 'Beginners sound out each letter as a separate thing. That is slow. A Japanese word is a string of beats, and your eye can learn to take it in chunks.' },
      {
        say: 'Here is the method. Use it on every new word until it feels automatic. After a week of short practice, you will stop noticing the steps.',
        board: {
          title: 'The three passes',
          lines: [
            '1  Spot: marks, small letters, long vowels',
            '2  Chop: draw a line between beats in your head',
            '3  Say: even beats, no stress, no gaps',
            'たまご → ta · ma · go → tamago (egg)',
          ],
        },
      },
      { phrase: { text: 'たまご', say: 'tamago · tah-mah-go', means: 'egg' } },
      { say: 'See how it goes: ta, ma, go. Three beats, all the same length. Say it as flat and even as a row of beads on a string.' },
      { phrase: { text: 'おちゃ', say: 'ocha · oh-chah', means: 'tea' } },
      { say: 'Now one with a trap. Spot: a small ゃ after ち. Chop: o · cha. That is two beats, not three. ちゃ is one beat. Say it: ocha.' },
      { speak: { text: 'おちゃ', say: 'ocha · oh-chah', means: 'tea' } },
      { say: 'Marks change the sound. Two dots on か make が. So when a letter looks half familiar, look for dots or a circle before you guess.' },
      {
        say: 'Now a hard one, the kind that trips people. Take it slowly and use all three passes.',
        board: {
          title: 'A hard one',
          lines: [
            'ぎゅうにゅう',
            'Spot: ゛ on ぎ · small ゅ twice · う twice',
            'Chop: ぎゅ · う · にゅ · う = 4 beats',
            'Say: gyū-nyū — milk',
          ],
        },
      },
      { phrase: { text: 'ぎゅうにゅう', say: 'gyūnyū · gyoo-nyoo', means: 'milk' } },
      { speak: { text: 'ぎゅうにゅう', say: 'gyūnyū · gyoo-nyoo', means: 'milk' } },
      {
        check: {
          ask: 'How do you read きって?',
          replies: ['kite', 'kitte', 'kiite', 'kichi'],
          right: 1,
          why: 'Small っ holds the t for one silent beat: ki-(hold)-te, kitte, a postage stamp. Without the っ, きて would be kite, “come”.',
        },
      },
      {
        solve: {
          title: 'Count the beats',
          prompt: 'How many beats are in ちょっと (chotto, “a little”)? Remember: a blend like ちょ is one beat, and a small っ is a beat of silence.',
          answer: 3,
          accept: ['three'],
          hints: ['Split it first: ちょ · っ · と.', 'ちょ is one beat, っ is one beat, と is one beat.'],
          solution: 'ちょ is a blend, so one beat. Small っ is a held silent beat, so one. と is one. 1 + 1 + 1 = 3 beats.',
          after: 'Three. Counting beats is how you catch a swallowed っ.',
        },
      },
      {
        say: 'Here are the misses I see most from students. Read the list now and you will recognize each one when it happens to you.',
        board: {
          title: 'The usual misses',
          lines: [
            'Reading small ゃ ゅ ょ as a whole extra beat',
            'Skipping the っ: きって read as kite',
            'Cutting a long vowel short: おばあさん → obasan',
            'Mixing ぬ/め, ね/れ/わ, る/ろ',
            'Saying ha for the topic は, which is wa',
          ],
        },
      },
      { say: 'To catch these, always read aloud. Your ear notices a missing beat that your eye slides right past.' },
      { say: 'Aim for right first. Speed follows on its own after about a week of short daily rounds, because the shapes become familiar.' },
      { say: 'Another habit: say what each word means as you read it. Meaning is what locks a word into your memory, more than the letters do.' },
      { phrase: { text: 'きって', say: 'kitte · keet-teh', means: 'postage stamp' } },
      { speak: { text: 'きって', say: 'kitte · keet-teh', means: 'postage stamp' } },
      {
        lab: {
          title: 'Flash-reading with Haruka',
          at: 1,
          intro: 'Come to the calligraphy desk. Haruka has a stack of word cards, and she flips them faster each time. Use your three passes.',
          steps: [
            {
              do: 'Haruka holds up くるま',
              ask: 'How do you read it?',
              replies: ['kuruma', 'kurama', 'kulumu'],
              right: 0,
              why: 'ku · ru · ma, three even beats. Japanese r is the light tongue tap. Kuruma means car.',
            },
            {
              do: 'She flips to でんわ',
              ask: 'And this one?',
              replies: ['dewan', 'denwa', 'tenwa'],
              right: 1,
              why: 'で is て with two dots, de. ん is its own beat, and わ is wa. De-n-wa, telephone.',
            },
            {
              do: 'She flips to ほんや',
              ask: 'And this one?',
              replies: ['hona', 'honya', 'hoya'],
              right: 1,
              why: 'ほ · ん · や: hon-ya, three beats. ほん is “book” and や is “shop”: a bookstore.',
            },
            { do: 'She shuffles and goes faster', see: 'The cards fly by: たまご, おちゃ, みず, うみ. At first you read each letter; by the third round you are reading chunks. Haruka grins: “はやい！” — fast!' },
          ],
          record: 'Which card slowed you down the most, and which of the three passes would have caught it?',
          after: 'Speed is not rushing. It is knowing the shapes so well that you do not have to stop and think.',
        },
      },
      { translate: { ask: 'Read it and type the romaji: くるま (it means car)', accept: ['kuruma'], hint: 'Three even beats; the middle one is the tongue tap.' } },
      { translate: { ask: 'What does たまご mean? Type it in English.', accept: ['egg', 'an egg', 'eggs', 'the egg'], hint: 'You might have it for breakfast.' } },
      {
        listen: {
          text: 'でんわ',
          ask: 'Which word did you hear?',
          replies: ['みず (mizu)', 'でんわ (denwa)', 'たまご (tamago)'],
          right: 1,
          why: 'De-n-wa: you hear the ん as a beat of its own before わ. Mizu is water, and tamago is egg.',
        },
      },
      {
        check: {
          ask: 'You meet a word you cannot read at once. What do you do first?',
          replies: ['Guess from its shape', 'Spot the marks, then chop it into beats', 'Skip it', 'Read it silently twice'],
          right: 1,
          why: 'Spot, chop, say. Marks and small letters change the sound, so find them first, then split the word into beats.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the three passes in your own words, then one word you misread today and what caught you.',
          example: 'Spot the marks, chop into beats, say it evenly. I read きって as kite: I missed the small っ.',
        },
      },
      { say: 'Good work. Next time we go the other way, from the sounds you hear to the letters you write. That is dictation, and it is harder.' },
    ],
    recap: [
      'Read in beats, not letters: spot the marks, chop into beats, say it evenly.',
      'A blend like ちゃ is one beat. Small っ and ん are each a beat of their own.',
      'The usual misses: a swallowed っ, a shortened long vowel, look-alike letters, and ha for the topic は.',
      'Always read aloud. Your ear hears a missing beat that your eye slides past.',
    ],
    words: [
      { term: 'たまご (tamago)', means: 'egg', say: 'tah-mah-go' },
      { term: 'おちゃ (ocha)', means: 'tea', say: 'oh-chah' },
      { term: 'ぎゅうにゅう (gyūnyū)', means: 'milk', say: 'gyoo-nyoo' },
      { term: 'きって (kitte)', means: 'postage stamp', say: 'keet-teh' },
      { term: 'でんわ (denwa)', means: 'telephone', say: 'den-wah' },
      { term: 'ほんや (honya)', means: 'bookstore', say: 'hon-yah' },
      { term: 'くるま (kuruma)', means: 'car', say: 'koo-roo-mah' },
      { term: 'みず (mizu)', means: 'water', say: 'mee-zoo' },
      { term: 'うみ (umi)', means: 'sea', say: 'oo-mee' },
      { term: 'ちょっと (chotto)', means: 'a little; a moment', say: 'chot-toh' },
    ],
    homework: {
      deed: 'Make 20 hiragana word cards and read them aloud, fast',
      how: '1. Cut or fold paper into 20 slips. 2. On one side of each, write a word from lessons 1–5 in hiragana; on the back, its meaning and romaji. 3. Shuffle and read each aloud in beats, flipping to check. 4. Put misses in a pile and re-read that pile until it is empty. Time the whole round, and keep the cards for next time.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'jpn101-6',
    title: 'Writing what you hear: dictation and long sounds',
    minutes: 13,
    goals: [
      'Write a word from sound alone, with the right marks and beats',
      'Choose the right spelling of a long vowel',
      'Say wa, o and e for the particles は, を and へ',
    ],
    steps: [
      {
        say: 'Last time you went from letters to sound. Today the other way: you hear a word and write it. Dictation is how Japanese children learn spelling.',
        board: {
          title: 'JPN 101 · Dictation',
          lines: [
            'Hear a word, write it in hiragana',
            'Long vowels: two letters for one long sound',
            'Particles: は is wa · を is o · へ is e',
            'Check yourself: sound, marks, beats',
          ],
        },
      },
      { say: 'The trap is long vowels. You hear one long sound, but hiragana spells it with two letters, and the second one is not always the same.' },
      { say: 'Say each word aloud before you write it. Your hand tends to write what your mouth says, so a clear sound makes a clear spelling.' },
      {
        say: 'Here are the five long sounds. These are polite words for other people’s family. For your own family, Japanese uses plainer words, which come later.',
        board: {
          title: 'Spelling a long sound',
          lines: [
            'long a: おかあさん okāsan — mother',
            'long i: おにいさん onīsan — older brother',
            'long u: くうき kūki — air',
            'long e: せんせい sensei · おねえさん onēsan',
            'long o: おとうさん otōsan · おおきい ōkii',
          ],
        },
      },
      { say: 'Rule of thumb: long ō is almost always お plus う, and long ē almost always え plus い. The exceptions are a short list, learned one word at a time.' },
      { phrase: { text: 'おとうさん', say: 'otōsan · oh-toh-sahn', means: 'father (someone’s)' } },
      { phrase: { text: 'おねえさん', say: 'onēsan · oh-neh-sahn', means: 'older sister (someone’s)' } },
      { speak: { text: 'おとうさん', say: 'otōsan · oh-toh-sahn', means: 'father (someone’s)' } },
      {
        check: {
          ask: 'Which is the correct spelling of otōsan, “father”?',
          replies: ['おとさん', 'おとうさん', 'おとおさん', 'おとーさん'],
          right: 1,
          why: 'Long ō is usually お plus う: おとうさん. The dash ー is for katakana, not for hiragana words.',
        },
      },
      { say: 'A short list spells long o with お twice instead: おおきい is big, とおい is far, おおい is many. Learn those as whole words.' },
      { phrase: { text: 'おおきい', say: 'ōkii · oh-kee', means: 'big' } },
      { speak: { text: 'おおきい', say: 'ōkii · oh-kee', means: 'big' } },
      {
        say: 'Three letters have a second job. As particles, little words that mark a role in a sentence, they are said differently from how they are normally read.',
        board: {
          title: 'Particles: three special letters',
          lines: [
            'は is ha, but wa as the topic marker: わたしは',
            'を is o, and only ever a particle: ほんを',
            'へ is he, but e as the direction marker: がっこうへ',
            'Everywhere else は is ha and へ is he: はな, へや',
          ],
        },
      },
      {
        check: {
          ask: 'In ほんを (“the book”, as an object), how is the を said?',
          replies: ['wo, with a w', 'o', 'u', 'wa'],
          right: 1,
          why: 'を is said o, the same sound as お. Romaji sometimes writes it wo, but you never pronounce a w.',
        },
      },
      {
        say: 'When you take dictation, count the beats first. The count tells you how many letters you will write. Here is the routine.',
        board: {
          title: 'Count, then write',
          lines: [
            'Hear it · clap the beats · count them',
            'A blend, a small っ and ん are one beat each',
            'A long vowel is one more beat',
            'One letter per beat; a blend takes two letters',
          ],
        },
      },
      {
        solve: {
          title: 'Beats in a dictation word',
          prompt: 'You hear otōsan, father, and write it in hiragana. How many beats is it? Remember that the long ō adds a beat.',
          answer: 5,
          accept: ['five'],
          hints: ['Write it out: お · と · う · さ · ん.', 'Every one of those letters is one beat, and none is a blend.'],
          solution: 'おとうさん is お, と, う, さ, ん. Each letter is one beat: 5 beats. The う is the second half of the long ō.',
          after: 'Five beats, five letters. When the count matches the letters, you are probably right.',
        },
      },
      { say: 'Two more spelling traps. ず and じ are normal; づ and ぢ are rare. Write じ and ず unless you have seen a word spelled the other way.' },
      { say: 'After you write a word, read it back aloud. If your voice says a different word than the one you heard, you have misspelled it.' },
      {
        lab: {
          title: 'Taking dictation from Haruka',
          at: 1,
          intro: 'Back to the calligraphy desk. Haruka reads a word aloud, and you choose the spelling she would mark correct.',
          steps: [
            {
              do: 'Haruka says “tokē” (clock)',
              ask: 'Which spelling is right?',
              replies: ['とけい', 'とけえ', 'ときい'],
              right: 0,
              why: 'The long ē is spelled け plus い: とけい. It is said tokē, but written tokei.',
            },
            {
              do: 'She says “ōkii” (big)',
              ask: 'Which spelling?',
              replies: ['おうきい', 'おおきい', 'おきい'],
              right: 1,
              why: 'Big is one of the short list of words that spell long o with お twice: おおきい.',
            },
            {
              do: 'She says “kyō” (today)',
              ask: 'Which spelling?',
              replies: ['きよう', 'きゆう', 'きょう'],
              right: 2,
              why: 'A small ょ blends into き: きょ is one beat. Then う makes the o long. Big よ would be a separate beat.',
            },
            { do: 'Hand her your sheet', see: 'Haruka goes over it with a red pencil, circling a missing dot on ど and a big ゆ that should be small. “だいじょうぶ、また あした！” — it’s okay, again tomorrow!' },
          ],
          record: 'Which mark do you forget most often: the dots, the small letters, or the long-vowel second letter?',
          after: 'Everyone drops marks at first. The cure is the same every time: read your own writing aloud and listen for the missing beat.',
        },
      },
      { phrase: { text: 'おにいさん', say: 'onīsan · oh-nee-sahn', means: 'older brother (someone’s)' } },
      { speak: { text: 'おねえさん', say: 'onēsan · oh-neh-sahn', means: 'older sister (someone’s)' } },
      { translate: { ask: 'Read it and type the romaji: おかあさん (mother)', accept: ['okāsan', 'okaasan', 'okasan'], hint: 'The long a is spelled with two あ.' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): grandfather', accept: ['おじいさん', 'ojīsan', 'ojiisan', 'ojisan'], hint: 'ojī… and the long i takes two い.' } },
      {
        listen: {
          text: 'おおきい',
          ask: 'What did she say?',
          replies: ['Big', 'Many', 'Far'],
          right: 0,
          why: 'おおきい ōkii is big. おおい ōi is many, and とおい tōi is far. They all spell the long o with おお.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'How do you decide how many letters to write for a word you hear? Explain what beats, blends and long vowels have to do with it.',
          look: ['beat', 'blend', 'long', 'letters'],
          model: 'Count the beats. Each plain letter, small っ and ん is one beat; a blend is two letters but one beat; a long vowel adds a beat, written with a second letter.',
        },
      },
      { say: 'You can now write what you hear. That is the skill behind notes, messages and forms, and you will use it in every unit that follows.' },
      { say: 'In the next lesson we use these letters to talk, with は, も and の.' },
    ],
    recap: [
      'A long vowel is spelled with a second letter: あ for a, い for i, う for u, え or い for e, お or う for o.',
      'Long ō is usually お + う and long ē usually え + い; おおきい, とおい and おおい are the known exceptions.',
      'As particles は is wa, を is o, and へ is e. Everywhere else they keep their usual sounds.',
      'In dictation, clap the beats, count them, then write one letter per beat and read it back aloud.',
    ],
    words: [
      { term: 'おかあさん (okāsan)', means: 'mother (someone’s)', say: 'oh-kah-sahn' },
      { term: 'おとうさん (otōsan)', means: 'father (someone’s)', say: 'oh-toh-sahn' },
      { term: 'おにいさん (onīsan)', means: 'older brother (someone’s)', say: 'oh-nee-sahn' },
      { term: 'おねえさん (onēsan)', means: 'older sister (someone’s)', say: 'oh-neh-sahn' },
      { term: 'おおきい (ōkii)', means: 'big', say: 'oh-kee' },
      { term: 'とおい (tōi)', means: 'far', say: 'toh-ee' },
      { term: 'とけい (tokei)', means: 'clock; watch', say: 'toh-keh' },
      { term: 'くうき (kūki)', means: 'air', say: 'koo-kee' },
      { term: 'へや (heya)', means: 'room', say: 'heh-yah' },
    ],
    homework: {
      deed: 'Take a dictation: have someone read you 10 words to write down',
      how: '1. Choose 10 words from lessons 1–6, at least five with long vowels or marks. 2. Ask a friend or family member to read them aloud in random order, or record yourself reading and play it back a day later. 3. Write each in hiragana before checking. 4. Mark every error and write its correct form three times. Keep the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'jpn101-7',
    title: 'Short talks with は, も, の and そうです',
    minutes: 13,
    goals: [
      'Say who you and other people are with は … です',
      'Add も (also) and の (of) to build longer sentences',
      'Answer yes-or-no questions with そうです and ちがいます',
    ],
    steps: [
      {
        say: 'You can introduce yourself. Now we make a conversation. Three little words, は, も and の, will carry you through most of your first chats.',
        board: {
          title: 'JPN 101 · Short Talks',
          lines: [
            'は marks the topic: わたしは がくせい です。',
            'も means also: わたしも がくせい です。',
            'の links nouns, like “of” or ’s: わたしの ともだち',
            'そうです = that’s right · ちがいます = that’s not right',
          ],
        },
      },
      { say: 'Remember: は is wa when it marks the topic. Think of it as “as for …”. “As for me: a student.” Now we add the next two.' },
      {
        say: 'も takes the place of は and means “too” or “also”. If the first person is a student and so are you, you say it with も.',
        board: {
          title: 'は → も',
          lines: [
            'たなかさんは がくせい です。 Tanaka is a student.',
            'わたしも がくせい です。 I am a student too.',
            'Never both: not わたしは も',
            'も replaces は; it does not join it',
          ],
        },
      },
      { phrase: { text: 'わたしも がくせい です。', say: 'watashi mo gakusei desu · wah-tah-shee moh gah-koo-seh dess', means: 'I am a student too' } },
      { speak: { text: 'わたしも がくせい です。', say: 'watashi mo gakusei desu · wah-tah-shee moh gah-koo-seh dess', means: 'I am a student too' } },
      {
        say: 'の links two nouns. わたしの ともだち is “my friend”. Say it in reverse in your head: friend of me.',
        board: {
          title: 'の: two nouns joined',
          lines: [
            'わたしの ともだち — my friend',
            'みずしま せんせいの がっこう — Professor Mizushima’s school',
            'ともだちは いしゃ です。 My friend is a doctor.',
            'The owner comes first, the thing second',
          ],
        },
      },
      { phrase: { text: 'ともだちは いしゃ です。', say: 'tomodachi wa isha desu · toh-moh-dah-chee wah ee-shah dess', means: 'My friend is a doctor' } },
      {
        check: {
          ask: 'How do you say “I am a student too”?',
          replies: ['Watashi wa gakusei desu.', 'Watashi mo gakusei desu.', 'Watashi no gakusei desu.', 'Watashi ka gakusei desu.'],
          right: 1,
          why: 'も replaces は and means “also”. の joins two nouns, and か turns a sentence into a question.',
        },
      },
      {
        say: 'Now answering. When someone asks if a guess is right, そうです says “that’s right”. If it is wrong, say ちがいます and then give the right answer.',
        board: {
          title: 'Yes, no and I see',
          lines: [
            'はい、そうです。 Yes, that’s right.',
            'いいえ、ちがいます。 No, that’s not right.',
            'いいえ、ちがいます。いしゃ です。 No — a doctor.',
            'そうですか。 I see. (Is that so?)',
          ],
        },
      },
      { phrase: { text: 'はい、そうです。', say: 'hai, sō desu · high, soh dess', means: 'Yes, that’s right' } },
      { phrase: { text: 'いいえ、ちがいます。', say: 'iie, chigaimasu · ee-eh, chee-guy-mahss', means: 'No, that’s not right' } },
      { say: 'そうですか, with a falling voice, means “I see”. It shows you understood the news, not necessarily that you agree. You will hear it all day in Japan.' },
      { speak: { text: 'そうですか。', say: 'sō desu ka · soh dess kah', means: 'I see; is that so?' } },
      {
        say: 'One more tool for chats: だれ, “who”. And あの ひと, “that person”, is how you point at someone politely, with a gentle gesture, not a finger.',
      },
      {
        check: {
          ask: 'Tanaka-san asks, “Sensei desu ka?” You are not a teacher. Which answer is best?',
          replies: ['Hai, sō desu.', 'Iie, chigaimasu. Gakusei desu.', 'Sō desu ka.', 'Sensei desu ka.'],
          right: 1,
          why: 'Say no with chigaimasu and then give the right fact. Hai, sō desu would say yes, and sō desu ka is “I see”.',
        },
      },
      { phrase: { text: 'あの ひとは だれ ですか。', say: 'ano hito wa dare desu ka · ah-noh hee-toh wah dah-reh dess kah', means: 'Who is that person?' } },
      { speak: { text: 'たなかさん です。', say: 'Tanaka-san desu · tah-nah-kah-sahn dess', means: 'That’s Mr./Ms. Tanaka' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I am a student too', accept: ['わたしも がくせい です', 'わたしもがくせいです', 'watashi mo gakusei desu'], hint: 'watashi … and the word for “also”.' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): My friend', accept: ['わたしの ともだち', 'わたしのともだち', 'watashi no tomodachi'], hint: 'watashi, then the “of” word.' } },
      {
        listen: {
          text: 'わたしも せんせい です。',
          ask: 'What did she say?',
          replies: ['I am a teacher too.', 'Are you a teacher?', 'My teacher is here.'],
          right: 0,
          why: 'わたしも is “I too” and せんせい です is “am a teacher”. No か, so it is a statement, not a question.',
        },
      },
      {
        code: {
          title: 'A four-line chat',
          kind: 'write',
          prompt: 'Finish this chat in hiragana, with spaces between words. B answers A’s question with そうです, then A says “me too” with も, and B reacts with そうですか. Never put さん on your own name.',
          starter: 'A: たなかさんは がくせい ですか。\nB: ',
          tests: [
            { name: 'At least 14 words', words: [14, null] },
            { name: 'B answers with そうです', uses: 'そうです' },
            { name: 'A says “me too” with も', uses: 'わたしも' },
            { name: 'B reacts with そうですか', uses: 'そうですか' },
            { name: 'No さん on your own name', lacks: 'わたしは\\s*\\S*さん' },
          ],
          hints: [
            'B’s first line: はい、そうです。 Then add who B is: わたしは … です。',
            'Line three is A’s: わたしも がくせい です。',
            'Line four is B’s: そうですか。 You can add よろしく おねがいします。',
          ],
          solution: 'A: たなかさんは がくせい ですか。\nB: はい、そうです。わたしは がくせい です。\nA: わたしも がくせい です。\nB: そうですか。よろしく おねがいします。',
          after: 'That is a real first conversation. Say it aloud with a friend and swap roles.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write three sentences about you and a friend, using は, も and の once each. In hiragana or romaji.',
          example: 'わたしは がくせい です。ともだちも がくせい です。わたしの ともだちは いしゃ です。',
        },
      },
      { say: 'Practice tip: say a sentence with は, then swap in も, then の. Changing one small word at a time is how a pattern sticks in your head.' },
      { say: 'Notice how short these sentences are. You can say a lot with a topic, a noun and です. Do not hurry to make them longer.' },
      { say: 'Japanese speakers often drop words that are obvious. If everyone knows you are talking about yourself, you can leave out わたしは.' },
      { say: 'So わたしは がくせい です can shrink to がくせい です. Keep も when you mean “too”: nothing else carries it. Start with the full sentence first.' },
      { say: 'Next time: what to do when you do not understand. That is the skill that will keep you talking.' },
    ],
    recap: [
      'は marks the topic, も replaces it to mean “also”, and の joins two nouns: わたしの ともだち.',
      'Answer a guess with はい、そうです or いいえ、ちがいます, and then give the right fact.',
      'そうですか means “I see”. It shows you understood, not that you agree.',
      'Ask “who” with だれ: あの ひとは だれ ですか. Point politely, not with a finger.',
    ],
    words: [
      { term: 'も (mo)', means: 'also; too', say: 'moh' },
      { term: 'の (no)', means: 'of; ’s (links two nouns)', say: 'noh' },
      { term: 'そうです (sō desu)', means: 'that’s right', say: 'soh dess' },
      { term: 'そうですか (sō desu ka)', means: 'I see; is that so?', say: 'soh dess kah' },
      { term: 'ともだち (tomodachi)', means: 'friend', say: 'toh-moh-dah-chee' },
      { term: 'いしゃ (isha)', means: 'doctor', say: 'ee-shah' },
      { term: 'だれ (dare)', means: 'who', say: 'dah-reh' },
      { term: 'あの ひと (ano hito)', means: 'that person', say: 'ah-noh hee-toh' },
      { term: 'にほんじん (nihonjin)', means: 'a Japanese person', say: 'nee-hon-jeen' },
      { term: 'かいしゃいん (kaishain)', means: 'company employee', say: 'kigh-shah-een' },
    ],
    homework: {
      deed: 'Write and say a 6-line chat in Japanese with a friend or partner',
      how: '1. Write a six-line conversation in hiragana: a greeting, a question with ですか, an answer with そうです or ちがいます, one line with も and one with の. 2. Say both parts aloud, then again with a friend or by recording both voices. 3. Circle any word whose beats were uneven and say it again. Keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'jpn101-8',
    title: 'Getting unstuck: asking again, and checking your own work',
    minutes: 12,
    goals: [
      'Ask someone to repeat or slow down, in Japanese',
      'Say politely that you understand, or do not',
      'Run a self-check on your kana and score it',
    ],
    steps: [
      {
        say: 'Sooner or later someone will say something you cannot follow. That is normal. What matters is what you do next, so today is about getting unstuck.',
        board: {
          title: 'JPN 101 · Getting Unstuck',
          lines: [
            'すみません、もういちど おねがいします。',
            'ゆっくり おねがいします。',
            'わかりません。 · わかりました。',
            'Then: check your own work and score it',
          ],
        },
      },
      { say: 'Being stuck is part of the job of learning, and it is also part of the job of working with other people. Everyone has to do it.' },
      { say: 'The first tool: ask again. Start with すみません, because it opens any request. Then say もういちど おねがいします, “once more, please”.' },
      { phrase: { text: 'もういちど おねがいします', say: 'mō ichido onegaishimasu · moh ee-chee-doh oh-neh-guy-shee-mahss', means: 'One more time, please' } },
      { speak: { text: 'もういちど おねがいします', say: 'mō ichido onegaishimasu · moh ee-chee-doh oh-neh-guy-shee-mahss', means: 'One more time, please' } },
      { phrase: { text: 'ゆっくり おねがいします', say: 'yukkuri onegaishimasu · yook-koo-ree oh-neh-guy-shee-mahss', means: 'Slowly, please' } },
      { say: 'Slow is kind to both of you. If you only nod, the speaker will keep going and you will be further behind, so ask early, before you are lost.' },
      {
        say: 'Next: say clearly whether you have understood. Japanese has a pair that sounds almost the same, so listen to the ending.',
        board: {
          title: 'わかる: to understand',
          lines: [
            'わかりました — I understand; got it; will do',
            'わかりません — I don’t understand',
            'ひらがなで おねがいします — in hiragana, please',
            'にほんごが すこし わかります — a little Japanese',
          ],
        },
      },
      { phrase: { text: 'わかりません', say: 'wakarimasen · wah-kah-ree-mah-sen', means: 'I don’t understand' } },
      { say: 'The ending -masen means “not”. So wakarimashita is yes, wakarimasen is no. They look alike on the page, so check the ending before you answer.' },
      { speak: { text: 'わかりました', say: 'wakarimashita · wah-kah-ree-mah-shtah', means: 'I understand; got it' } },
      {
        check: {
          ask: 'Which one means “I don’t understand”?',
          replies: ['Wakarimashita', 'Wakarimasen', 'Onegaishimasu', 'Chigaimasu'],
          right: 1,
          why: 'The ending -masen means “not”. Wakarimashita is “I understand”, and chigaimasu means “that’s not right”.',
        },
      },
      { say: 'A useful trick: after someone explains, say it back in your own words. If you got it right, they nod; if not, you find out at once.' },
      { say: 'In real work, wakarimashita also means “I will do it”. If you are not sure, never say it just to be polite. Ask again. A wrong guess costs more.' },
      {
        check: {
          ask: 'A cook speaks quickly and you caught half. What is best?',
          replies: ['Say wakarimashita and guess', 'Say sumimasen, mō ichido onegaishimasu', 'Stay silent', 'Say sayōnara'],
          right: 1,
          why: 'Ask for it again. Saying wakarimashita when you did not understand can lead to a real mistake, such as a wrong order.',
        },
      },
      { phrase: { text: 'にほんごが すこし わかります', say: 'nihongo ga sukoshi wakarimasu · nee-hon-go gah skoh-shee wah-kah-ree-mahss', means: 'I understand a little Japanese' } },
      { speak: { text: 'すみません、わかりません', say: 'sumimasen, wakarimasen · soo-mee-mah-sen, wah-kah-ree-mah-sen', means: 'Sorry, I don’t understand' } },
      {
        say: 'The second skill is checking your own work. No teacher is always beside you, so you need a routine. This one works for letters, words and phrases.',
        board: {
          title: 'The self-check cycle',
          lines: [
            '1  Write from memory, no peeking',
            '2  Check against the chart; circle every miss',
            '3  Say each miss five times as you write it',
            '4  Rest; redo only the misses another day',
            '5  Score it and keep the score',
          ],
        },
      },
      {
        say: 'Keep a simple log. A page with the date, your score and the letters you missed shows your progress better than any feeling does.',
        board: {
          title: 'A simple log',
          lines: [
            'Date · what you tested · score',
            'Letters missed this time',
            'What you will do about them',
            'Compare this week to last week',
          ],
        },
      },
      { say: 'Short sessions on different days beat one long cram. Your memory strengthens when you have to pull a letter back after some time away.' },
      {
        solve: {
          title: 'Score your chart',
          prompt: 'You write all 46 hiragana from memory and get 39 right. What percent is that? Round to one decimal place.',
          answer: 84.8,
          tolerance: 0.3,
          unit: '%',
          accept: ['85%'],
          hints: ['Divide the right ones by the total: 39 ÷ 46.', '39 ÷ 46 is about 0.848. Multiply by 100.'],
          solution: '39 ÷ 46 = 0.8478…, and × 100 = 84.8%. That leaves seven letters to practice, which is a short list.',
          after: 'Under 85% with seven letters left. That is a small, doable pile.',
        },
      },
      {
        lab: {
          title: 'Marking a student’s sheet',
          at: 1,
          intro: 'Come to the calligraphy desk. Haruka has a beginner’s practice sheet with mistakes, and you are the marker today.',
          steps: [
            {
              do: 'Read the first line: は ひ ふ へ ぼ',
              ask: 'The line should be the ha row. Which letter is wrong?',
              replies: ['ぼ: it has two dots, so it is bo', 'ふ: it should be fu', 'へ: it should be he'],
              right: 0,
              why: 'The ha row is は ひ ふ へ ほ. The last letter has two dots, which makes it bo, from the b row.',
            },
            {
              do: 'Read the second line: き ち さ し',
              ask: 'The student meant “ki, shi, sa, chi”. Which two are swapped?',
              replies: ['き and ち', 'さ and し', 'ち and し'],
              right: 2,
              why: 'The line should read き し さ ち. The student wrote ち (chi) in the shi spot and し (shi) in the chi spot. They are easy to mix up.',
            },
            { do: 'Circle the mistakes in red', see: 'Haruka nods. “Good. Now the student writes each missed letter five times and tries the whole row tomorrow.” Marking someone else’s work teaches your own eye.' },
          ],
          record: 'Which kind of mistake would you be most likely to miss when marking your own work?',
          after: 'Seeing mistakes in other people’s work sharpens your eye for your own. That is the whole trick.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I don’t understand', accept: ['わかりません', 'wakarimasen'], hint: 'wakari… and then the “not” ending.' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): One more time, please', accept: ['もういちど おねがいします', 'もういちどおねがいします', 'mō ichido onegaishimasu', 'mou ichido onegaishimasu', 'moo ichido onegaishimasu'], hint: 'mō ichido …' } },
      {
        listen: {
          text: 'ゆっくり おねがいします',
          ask: 'What is being asked?',
          replies: ['To say it slowly', 'To say it again', 'To write it in hiragana'],
          right: 0,
          why: 'Yukkuri means slowly, and onegaishimasu makes it a polite request. Mō ichido is “once more”.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your own plan for the week: which letters you will practice, on which days, and for how long.',
          example: 'Mon, Wed, Fri, ten minutes: write the ten letters I missed five times each, then redo them from memory.',
        },
      },
      { say: 'You now have the tools to keep going when you are lost, and a way to check your own progress. That is what lets a language grow.' },
    ],
    recap: [
      'Ask again with すみません、もういちど おねがいします, or ゆっくり おねがいします to slow someone down.',
      'わかりました means “I understand”; -masen makes it わかりません, “I don’t understand”.',
      'Never say わかりました just to be polite. At work it means you will act on it.',
      'Self-check: write from memory, mark the misses, say each five times, redo them another day, and score it.',
    ],
    words: [
      { term: 'もういちど (mō ichido)', means: 'one more time', say: 'moh ee-chee-doh' },
      { term: 'ゆっくり (yukkuri)', means: 'slowly', say: 'yook-koo-ree' },
      { term: 'わかりました (wakarimashita)', means: 'I understand; got it', say: 'wah-kah-ree-mah-shtah' },
      { term: 'わかりません (wakarimasen)', means: 'I don’t understand', say: 'wah-kah-ree-mah-sen' },
      { term: 'にほんご (nihongo)', means: 'the Japanese language', say: 'nee-hon-go' },
      { term: 'えいご (eigo)', means: 'English', say: 'eh-go' },
      { term: 'すこし (sukoshi)', means: 'a little', say: 'skoh-shee' },
      { term: 'ひらがなで (hiragana de)', means: 'in hiragana', say: 'hee-rah-gah-nah deh' },
    ],
    homework: {
      deed: 'Do a scored kana self-check and set up a 3-day redo plan',
      how: '1. On blank paper, write all 46 hiragana from memory, then the voiced letters (が, ざ, だ, ば, ぱ). 2. Check against a chart, circle each miss, and score it as a percent. 3. Write each missed letter five times, saying it aloud. 4. Write the score and a plan for the next three days. 5. Redo only the misses on day 3 and score again.',
      link: 'https://www.tofugu.com/japanese/learn-hiragana/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'jpn101-9',
    title: 'At the counter: serving a customer politely',
    minutes: 13,
    goals: [
      'Greet, take and confirm an order in polite shop Japanese',
      'Use the polite お and ご in front of a customer’s things',
      'Repeat an order back so mistakes are caught before the kitchen',
    ],
    steps: [
      {
        say: 'Welcome to Unit 3. From here the lessons are about work: how people really use Japanese on the job. First stop is the counter, where I started.',
        board: {
          title: 'JPN 101 · On the Job: The Counter',
          lines: [
            'The case: your first Saturday at a noodle shop',
            'Greet → ask → repeat back → wait → thank',
            'Shop Japanese is polite, short and bright',
            'Never guess an order or an allergy',
          ],
        },
      },
      { say: 'Picture a small noodle shop on a Saturday. Guests come in, and a good counter worker follows the same five steps every single time.' },
      {
        say: 'Here are the five steps. You will use real phrases from every unit so far, plus a few set phrases that every shop worker in Japan knows.',
        board: {
          title: 'The five steps',
          lines: [
            '1  いらっしゃいませ — greet with a nod',
            '2  ごちゅうもんは おきまりですか — ready to order?',
            '3  うどん ひとつ ですね — repeat it back',
            '4  かしこまりました。しょうしょう おまちください。',
            '5  おまたせしました … ありがとうございました',
          ],
        },
      },
      { phrase: { text: 'いらっしゃいませ', say: 'irasshaimase · ee-rahs-shy-mah-seh', means: 'Welcome (said to every guest)' } },
      { say: 'You say irasshaimase to everyone who walks in. Guests do not answer; they nod. Keep your voice bright, and bow a little as you say it.' },
      { phrase: { text: 'ごちゅうもんは おきまりですか', say: 'go-chūmon wa okimari desu ka · go-choo-mon wah oh-kee-mah-ree dess kah', means: 'Have you decided on your order?' } },
      { say: 'Hear the ご and お? ごちゅうもん is “your order” and おきまり is “decided”. These polite prefixes go on the guest’s things, not on yours.' },
      {
        say: 'You have already met this お in おちゃ and in おねがいします. At work they are everywhere, so learn to notice whose thing it is.',
        board: {
          title: 'Polite prefixes: the guest’s things',
          lines: [
            'おちゃ — tea · おみず — water',
            'ごちゅうもん — your order',
            'おきゃくさま — the guest (sama is more polite than san)',
            'Your own things take no prefix: わたしの なまえ',
          ],
        },
      },
      { speak: { text: 'ごちゅうもんは おきまりですか', say: 'go-chūmon wa okimari desu ka · go-choo-mon wah oh-kee-mah-ree dess kah', means: 'Have you decided on your order?' } },
      {
        check: {
          ask: 'A guest says “Udon, onegaishimasu.” What do you say next?',
          replies: ['Udon hitotsu desu ne.', 'Gochisōsama deshita.', 'Hajimemashite.', 'Oyasuminasai.'],
          right: 0,
          why: 'Repeat the order back with ne: udon hitotsu desu ne, “one udon, right?” It confirms before anything is made.',
        },
      },
      { say: 'Hitotsu means “one” for things like a bowl. Counting is JPN 103’s job, so for now just learn hitotsu as a word. Now say the confirmation.' },
      { phrase: { text: 'うどん ひとつ ですね', say: 'udon hitotsu desu ne · oo-don hee-toh-tsoo dess neh', means: 'One udon, correct?' } },
      { speak: { text: 'うどん ひとつ ですね', say: 'udon hitotsu desu ne · oo-don hee-toh-tsoo dess neh', means: 'One udon, correct?' } },
      { say: 'The ね at the end asks “right?” and invites a nod. If the guest says no, you have caught the mistake before the cook has started.' },
      { phrase: { text: 'かしこまりました', say: 'kashikomarimashita · kah-shee-koh-mah-ree-mah-shtah', means: 'Certainly; understood (to a guest)' } },
      { speak: { text: 'しょうしょう おまちください', say: 'shōshō omachi kudasai · shoh-shoh oh-mah-chee koo-dah-sigh', means: 'Please wait a moment' } },
      {
        say: 'Two more phrases finish the visit. Notice that both end the way a polite past ends, because the waiting, or the visit, is over.',
        board: {
          title: 'Waiting and thanks',
          lines: [
            'かしこまりました — certainly (staff to guests)',
            'しょうしょう おまちください — please wait a moment',
            'おまたせしました — sorry to keep you waiting',
            'ありがとうございました — thank you (for coming)',
          ],
        },
      },
      { say: 'Kashikomarimashita is more formal than wakarimashita. Staff say it to guests, and wakarimashita is for coworkers.' },
      { phrase: { text: 'おまたせしました', say: 'omatase shimashita · oh-mah-tah-seh shee-mah-shtah', means: 'Sorry to keep you waiting' } },
      { phrase: { text: 'ありがとうございました', say: 'arigatō gozaimashita · ah-ree-gah-toh go-zigh-mah-shtah', means: 'Thank you (for coming)' } },
      {
        check: {
          ask: 'Why do you repeat the order back to the guest?',
          replies: ['It is just a ritual', 'To catch a misheard order before cooking starts', 'To make the guest wait', 'To practice Japanese'],
          right: 1,
          why: 'Repeating the order is a check. It costs two seconds, and it saves a wasted bowl and an unhappy guest.',
        },
      },
      {
        lab: {
          title: 'Working the counter with Daigo',
          at: 2,
          intro: 'Come to the noodle counter. Daigo will play the cook, and I will play a guest. You take the order.',
          steps: [
            {
              do: 'A guest sits at the counter',
              ask: 'What do you say first?',
              replies: ['いらっしゃいませ (irasshaimase)', 'ごちそうさまでした (gochisōsama deshita)', 'おやすみなさい (oyasuminasai)'],
              right: 0,
              why: 'Irasshaimase welcomes every guest who comes in. Gochisōsama deshita is for the end of a meal, and oyasuminasai is for bedtime.',
            },
            {
              do: 'She says “おちゃ、ひとつ、おねがいします”',
              ask: 'How do you confirm the order?',
              replies: ['いただきます (itadakimasu)', 'おちゃ ひとつ ですね (ocha hitotsu desu ne)', 'ごめんなさい (gomen nasai)'],
              right: 1,
              why: 'Repeat it back with ne: ocha hitotsu desu ne. The guest nods, and you are sure.',
            },
            { do: 'Write the slip for Daigo', see: 'On the order slip you write: うどん ひとつ、おちゃ ひとつ. Hiragana is fine on a slip. Daigo reads it at a glance and the pot is already on.' },
            { do: 'Carry the bowl out with both hands', see: 'You say “おまたせしました” as you set it down. Daigo calls over, “あついですよ” — careful, it’s hot. Good cooks always say so.' },
            {
              do: 'The guest stands to leave',
              ask: 'What do you say as she goes?',
              replies: ['おやすみなさい (oyasuminasai)', 'はじめまして (hajimemashite)', 'ありがとうございました (arigatō gozaimashita)'],
              right: 2,
              why: 'Arigatō gozaimashita thanks the guest for coming. Say it with a small bow as she leaves.',
            },
          ],
          record: 'Write the five steps of the counter in order, in your own words.',
          after: 'That is the whole counter. My father taught me those five steps before I could see over it.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Welcome (said to a guest)', accept: ['いらっしゃいませ', 'irasshaimase'], hint: 'irassha… and the polite ending -imase.' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): One udon, correct?', accept: ['うどん ひとつ ですね', 'うどんひとつですね', 'udon hitotsu desu ne'], hint: 'udon, hitotsu, desu — and the confirming ne.' } },
      {
        listen: {
          text: 'しょうしょう おまちください',
          ask: 'What is she asking you to do?',
          replies: ['Wait a moment', 'Come back tomorrow', 'Order again'],
          right: 0,
          why: 'Shōshō means “a little” and omachi kudasai is “please wait”. It is what a worker says to a guest who must wait.',
        },
      },
      { say: 'One serious rule: allergies. If a guest asks what is in a dish, never guess, even if you think you know. Ask the cook or the manager, every time.' },
      {
        check: {
          ask: 'A guest asks, in English, whether the soup has eggs. You are not sure. What do you do?',
          replies: ['Say no, to be safe', 'Guess from the menu', 'Ask the cook or manager before you answer', 'Say yes, to be safe'],
          right: 2,
          why: 'A wrong answer about food can harm someone. “I will check” is always the right answer when you do not know.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the five steps of the counter in your own words, with the Japanese phrase beside each step.',
          example: '1 greet: irasshaimase. 2 ask: gochūmon wa okimari desu ka. 3 repeat: udon hitotsu desu ne. 4 wait: shōshō omachi kudasai. 5 thank: arigatō gozaimashita.',
        },
      },
      { say: 'Next, a different room of work: a meeting, with business cards. It is a very Japanese ritual, and you can learn it in one lesson.' },
    ],
    recap: [
      'The counter has five steps: greet, ask, repeat back, wait, thank. Each has its own set phrase.',
      'The polite お and ご go on the guest’s things (おちゃ, ごちゅうもん), not on your own.',
      'Repeat every order back with ですね. It catches mistakes before the kitchen starts.',
      'Never guess an allergy. Say you will check, then ask the cook or the manager.',
    ],
    words: [
      { term: 'いらっしゃいませ (irasshaimase)', means: 'welcome (shop to guest)', say: 'ee-rahs-shy-mah-seh' },
      { term: 'ごちゅうもん (go-chūmon)', means: 'your order', say: 'go-choo-mon' },
      { term: 'おきまり (okimari)', means: 'decided', say: 'oh-kee-mah-ree' },
      { term: 'ひとつ (hitotsu)', means: 'one (of something)', say: 'hee-toh-tsoo' },
      { term: 'ですね (desu ne)', means: 'right? (asks for a nod)', say: 'dess neh' },
      { term: 'かしこまりました (kashikomarimashita)', means: 'certainly; understood', say: 'kah-shee-koh-mah-ree-mah-shtah' },
      { term: 'しょうしょう (shōshō)', means: 'a moment; a little', say: 'shoh-shoh' },
      { term: 'おまたせしました (omatase shimashita)', means: 'sorry to keep you waiting', say: 'oh-mah-tah-seh shee-mah-shtah' },
      { term: 'ありがとうございました (arigatō gozaimashita)', means: 'thank you (for coming)', say: 'ah-ree-gah-toh go-zigh-mah-shtah' },
      { term: 'おきゃくさま (okyakusama)', means: 'a guest; a customer', say: 'oh-kyahk-sah-mah' },
      { term: 'そば (soba)', means: 'buckwheat noodles', say: 'soh-bah' },
    ],
    homework: {
      deed: 'Role-play three counter orders in Japanese and write the order slips',
      how: '1. Copy the five steps and their phrases onto a card. 2. Pick three orders from うどん, そば and おちゃ. 3. With a friend, or alone with two cups, role-play each order: greet, ask, repeat back, serve, thank. 4. Write each order as a slip in hiragana, like うどん ひとつ、おちゃ ひとつ. 5. Record yourself saying かしこまりました once and listen for even beats. Keep the slips and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'jpn101-10',
    title: 'Business cards and a first day: introductions at work',
    minutes: 13,
    goals: [
      'Exchange business cards with the standard care, saying the set phrases',
      'Introduce yourself formally with “… to mōshimasu”',
      'Name your group before your name, joined with の',
    ],
    steps: [
      {
        say: 'Your next workplace is an office. Imagine an internship at the U.S. branch of a Japanese company, and a visitor from Tokyo comes through your door.',
        board: {
          title: 'JPN 101 · On the Job: The Meeting',
          lines: [
            'The case: a visitor from Tokyo, a business card',
            'Meishi (business cards) open nearly every meeting',
            'A formal self-introduction: group + の + name',
            'A few set phrases, learned whole',
          ],
        },
      },
      { say: 'In Japanese business, the first thing you do is exchange meishi, business cards. It tells each person who the other is and where they stand.' },
      {
        say: 'There is a standard way to do it. Customs differ a little by company, but this is what almost everyone expects, so learn it as it is.',
        board: {
          title: 'The card, step by step',
          lines: [
            '1  Stand, bow slightly, card in both hands',
            '2  Say your group and name; the card faces them',
            '3  Take theirs in both hands: ちょうだい いたします',
            '4  Read it; set it on the table in front of you',
            '5  Never write on it or push it in a back pocket',
          ],
        },
      },
      { say: 'A Japanese card is small, about nine centimeters by five and a half. Carry yours in a card case, so that you never hand over a bent one.' },
      { phrase: { text: 'めいしを ちょうだい いたします', say: 'meishi o chōdai itashimasu · may-shee oh choh-digh ee-tah-shee-mahss', means: 'I will gratefully receive your card' } },
      { say: 'Chōdai itashimasu is humble, formal language. It is what you say as you take the card with both hands, with a small bow.' },
      { speak: { text: 'めいしを ちょうだい いたします', say: 'meishi o chōdai itashimasu · may-shee oh choh-digh ee-tah-shee-mahss', means: 'I will gratefully receive your card' } },
      {
        say: 'Now what you say as you give yours. The order is always the same: the group first, then の, then your name, then the humble word もうします.',
        board: {
          title: 'Introducing yourself: group + の + name',
          lines: [
            'さくら ぎんこうの たなかと もうします。',
            '— I am Tanaka, of Sakura Bank. (humble)',
            'わたしは だいがくの がくせい です。',
            'もうします is for yourself only, never for others',
          ],
        },
      },
      { phrase: { text: 'さくら ぎんこうの たなかと もうします', say: 'Sakura ginkō no Tanaka to mōshimasu · sah-koo-rah geen-koh noh tah-nah-kah toh moh-shee-mahss', means: 'I am Tanaka, of Sakura Bank' } },
      { say: 'To mōshimasu means “I am called”. It is humble language: you lower yourself to honor the listener. Never use it about the other person.' },
      { speak: { text: 'さくら ぎんこうの たなかと もうします', say: 'Sakura ginkō no Tanaka to mōshimasu · sah-koo-rah geen-koh noh tah-nah-kah toh moh-shee-mahss', means: 'I am Tanaka, of Sakura Bank' } },
      {
        check: {
          ask: 'You are handing over your card. How do you hold it?',
          replies: ['One hand, straight from your pocket', 'Both hands, name facing the other person', 'Slid across the table', 'Held up for them to take'],
          right: 1,
          why: 'Both hands show respect, and the name faces them so they can read it without turning the card.',
        },
      },
      { say: 'This is keigo, respectful language, which JPN 302 teaches properly. Today you learn a few set phrases whole, and that is enough for a first meeting.' },
      { phrase: { text: 'どうぞ よろしく おねがい いたします', say: 'dōzo yoroshiku onegai itashimasu · doh-zoh yoh-rohsh-koo oh-neh-guy ee-tah-shee-mahss', means: 'Pleased to work with you (formal)' } },
      { phrase: { text: 'おせわに なります', say: 'osewa ni narimasu · oh-seh-wah nee nah-ree-mahss', means: 'Thank you for your help; I’ll be in your care (a standard business greeting)' } },
      {
        check: {
          ask: 'You have a card in your hands. What is the best thing to do with it in the meeting?',
          replies: ['Fold it into a note', 'Scribble the visitor’s hobbies on it', 'Put it in your back pocket', 'Read it, then set it on the table in front of you'],
          right: 3,
          why: 'Reading it shows interest, and setting it in front of you keeps the person’s name and title in sight. Writing on it or pocketing it is rude.',
        },
      },
      {
        lab: {
          title: 'A card exchange at the table',
          at: 0,
          intro: 'Come to the demonstration table. I will play the visitor from Tokyo, and you will do everything in order.',
          steps: [
            { do: 'Stand and bow slightly', see: 'You stand when a visitor arrives. A light bow, fifteen to thirty degrees, is plenty. I bow slightly deeper. Rank is read in small things.' },
            {
              do: 'Offer your card',
              ask: 'Which way does the name face?',
              replies: ['Toward you', 'Toward the visitor, so it reads upright to them', 'Down, against your palm'],
              right: 1,
              why: 'The card is turned so the visitor reads it right side up the moment it reaches them.',
            },
            {
              do: 'She offers hers',
              ask: 'What do you say as you take it?',
              replies: ['いただきます (itadakimasu)', 'さようなら (sayōnara)', 'ちょうだい いたします (chōdai itashimasu)'],
              right: 2,
              why: 'Chōdai itashimasu is the set phrase for receiving a card. Itadakimasu is for before eating.',
            },
            { do: 'Set the card on the table', see: 'You place it in front of you, squarely, above your notebook. If you meet several people, you line the cards up in the order they sit.' },
            {
              do: 'The meeting ends',
              ask: 'What do you do with the cards now?',
              replies: ['Leave them on the table', 'Put them away carefully in a card case or notebook', 'Throw them away'],
              right: 1,
              why: 'You put them away with care, not forgotten on the table and not shoved loose in a pocket. The card stands in for the person.',
            },
          ],
          record: 'Write the card steps in order, in your own words.',
          after: 'That is a complete, respectful exchange. Do it slowly. Nobody ever minds slow.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I will receive your card', accept: ['めいしを ちょうだい いたします', 'めいしをちょうだいいたします', 'meishi o chōdai itashimasu', 'meishi o choudai itashimasu', 'meishi wo choudai itashimasu'], hint: 'meishi, the object marker o, then chōdai itashimasu.' } },
      { translate: { ask: 'Read it and type the romaji: ぎんこう (bank)', accept: ['ginkō', 'ginkou', 'ginkoo'], hint: 'The long o is spelled with う.' } },
      {
        listen: {
          text: 'さくら ぎんこうの たなかと もうします',
          ask: 'Who is she, and where is she from?',
          replies: ['Tanaka, from Sakura Bank', 'Sakura, from Tanaka Bank', 'A student named Tanaka'],
          right: 0,
          why: 'The group comes first: Sakura Bank’s Tanaka. The no joins the group to the name, and to mōshimasu says “I am called”.',
        },
      },
      {
        check: {
          ask: 'Which is true of もうします, as in 「たなかと もうします」?',
          replies: ['Use it about anyone, to be polite', 'It is humble: only about yourself', 'It is for children only', 'It means “thank you”'],
          right: 1,
          why: 'Mōshimasu is humble language. You use it for your own name and actions. For other people’s names you use san or sama.',
        },
      },
      {
        say: 'Here is the whole meeting from the visitor’s door to your farewell. Keep this sequence in mind, and the phrases will fall into place.',
        board: {
          title: 'A first meeting, start to finish',
          lines: [
            'Door: stand, bow slightly, はじめまして',
            'Cards: group + の + name + もうします',
            'Receive: ちょうだい いたします; read it',
            'Close: どうぞ よろしく おねがい いたします',
            'Leave: しつれい いたします',
          ],
        },
      },
      { say: 'Do not try to be fast. A calm, even voice and a careful bow say more about you than perfect grammar can. Slow, polite and clear is exactly right.' },
      { say: 'Last, leaving. When you leave a room or end a talk, you say しつれい いたします, “excuse my departure”. It is the polite “goodbye” of the office.' },
      { speak: { text: 'しつれい いたします', say: 'shitsurei itashimasu · shee-tsoo-ray ee-tah-shee-mahss', means: 'Excuse me; I will take my leave' } },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your own formal introduction: your group (school or club), の, then your name in romaji, then to mōshimasu.',
          example: 'さくら だいがくの Sam と もうします。どうぞ よろしく おねがい いたします。',
        },
      },
      { say: 'Now you can walk into a Japanese meeting and not be lost. Next you will learn to write the message that comes after it.' },
      { say: 'One more thing. If you ever meet a visitor and have no cards yet, say so politely and give your name aloud. Honesty beats a bent card.' },
    ],
    recap: [
      'Give and receive a meishi with both hands and a small bow; read it and set it in front of you.',
      'Introduce yourself group first: さくら ぎんこうの たなかと もうします. The group, の, then your name.',
      'もうします is humble, only for yourself. Set phrases: ちょうだい いたします, おせわに なります, しつれい いたします.',
      'Never write on a card, bend it or push it in a back pocket. It stands for the person.',
    ],
    words: [
      { term: 'めいし (meishi)', means: 'business card', say: 'may-shee' },
      { term: 'かいしゃ (kaisha)', means: 'company', say: 'kigh-shah' },
      { term: 'しごと (shigoto)', means: 'work; job', say: 'shee-goh-toh' },
      { term: 'ぎんこう (ginkō)', means: 'bank', say: 'geen-koh' },
      { term: 'しゃちょう (shachō)', means: 'company president', say: 'shah-choh' },
      { term: 'ぶちょう (buchō)', means: 'department head', say: 'boo-choh' },
      { term: 'もうします (mōshimasu)', means: 'I am called (humble)', say: 'moh-shee-mahss' },
      { term: 'ちょうだい いたします (chōdai itashimasu)', means: 'I gratefully receive (a card)', say: 'choh-digh ee-tah-shee-mahss' },
      { term: 'おせわに なります (osewa ni narimasu)', means: 'I will be in your care', say: 'oh-seh-wah nee nah-ree-mahss' },
      { term: 'しつれい いたします (shitsurei itashimasu)', means: 'excuse me; I take my leave', say: 'shee-tsoo-ray ee-tah-shee-mahss' },
    ],
    homework: {
      deed: 'Make five practice cards and rehearse a card exchange, recorded',
      how: '1. Cut five paper cards about 9 cm by 5.5 cm. On each write a group (your school or club) and your name in romaji. Leave off your phone, address and email. 2. Practice the exchange three times with a friend, or with a stuffed animal or a mirror, saying the phrases. 3. Record one run on your phone and check: both hands, a small bow, even beats. Keep the cards and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'jpn101-11',
    title: 'Writing a short message: a thank-you note or email',
    minutes: 13,
    goals: [
      'Write a four-part message: name, opening, point, closing',
      'Type hiragana on a phone or computer with a Japanese keyboard',
      'Know when a machine translation needs a person’s check',
    ],
    steps: [
      {
        say: 'After the meeting comes the message. In most workplaces that means an email, a chat or a note, and a short, polite one is a skill worth having.',
        board: {
          title: 'JPN 101 · On the Job: The Message',
          lines: [
            'The case: thank a visitor who toured your office',
            'Four parts: name · opening · point · closing',
            'Typing hiragana with a Japanese keyboard',
            'A person checks what a machine translates',
          ],
        },
      },
      { say: 'Tone matters as much as words. Aim for ていねい (teinei), polite and careful. Too casual to a visitor sounds careless, so be a little formal.' },
      { say: 'Our case: Yamada-san, an engineer from Japan, toured your workplace yesterday. You are going to write a short thank-you.' },
      {
        say: 'Japanese messages follow a fixed shape. This is the student’s short version of what real workplace emails look like.',
        board: {
          title: 'The four parts',
          lines: [
            '1  Name: やまだ さま (さま is more formal than さん)',
            '2  Opening: おせわに なって おります。',
            '3  Your point: きょうは ありがとう ございました。',
            '4  Closing: よろしく おねがい いたします。',
          ],
        },
      },
      { phrase: { text: 'やまだ さま', say: 'Yamada sama · yah-mah-dah sah-mah', means: 'Dear Mr./Ms. Yamada' } },
      { say: 'さま is a higher courtesy than さん. In writing to someone you do not know well, or to a customer, さま is the safer choice.' },
      { phrase: { text: 'おせわに なって おります', say: 'osewa ni natte orimasu · oh-seh-wah nee naht-teh oh-ree-mahss', means: 'Thank you for your continued support (a standard opening)' } },
      { say: 'Osewa ni natte orimasu opens most business emails in Japan. It means roughly “I am in your care”, and people use it even after one meeting.' },
      { speak: { text: 'おせわに なって おります', say: 'osewa ni natte orimasu · oh-seh-wah nee naht-teh oh-ree-mahss', means: 'Thank you for your continued support' } },
      { phrase: { text: 'きょうは ありがとう ございました', say: 'kyō wa arigatō gozaimashita · kyoh wah ah-ree-gah-toh go-zigh-mah-shtah', means: 'Thank you for today' } },
      { speak: { text: 'きょうは ありがとう ございました', say: 'kyō wa arigatō gozaimashita · kyoh wah ah-ree-gah-toh go-zigh-mah-shtah', means: 'Thank you for today' } },
      { speak: { text: 'よろしく おねがい いたします', say: 'yoroshiku onegai itashimasu · yoh-rohsh-koo oh-neh-guy ee-tah-shee-mahss', means: 'I look forward to working with you (formal)' } },
      {
        check: {
          ask: 'Which line is the usual opening of a Japanese business email?',
          replies: ['Hajimemashite', 'Osewa ni natte orimasu', 'Oyasuminasai', 'Itadakimasu'],
          right: 1,
          why: 'Osewa ni natte orimasu is the standard opener. Hajimemashite is for a first meeting in person, and the other two are for bed and meals.',
        },
      },
      { say: 'A real mistake needs a real apology. For a serious one at work, the phrase is もうしわけ ありません, “I am very sorry”. It is stronger than すみません.' },
      { phrase: { text: 'もうしわけ ありません', say: 'mōshiwake arimasen · moh-shee-wah-keh ah-ree-mah-sen', means: 'I am very sorry (formal)' } },
      {
        say: 'Now typing. To write hiragana on a device you add a Japanese keyboard in its settings, then type romaji. The device turns it into hiragana.',
        board: {
          title: 'Typing hiragana',
          lines: [
            'Add a Japanese keyboard in your device’s settings',
            'Type romaji: arigatou → ありがとう',
            'Double the consonant for っ: kitte → きって',
            'Type nn for ん; Enter keeps the hiragana',
            'Space offers kanji; pick hiragana for now',
          ],
        },
      },
      {
        check: {
          ask: 'What do you type to get ありがとう on a Japanese keyboard?',
          replies: ['arigato', 'arigatou', 'arigatoo', 'aregatou'],
          right: 1,
          why: 'The long ō is spelled with う, so you type o then u. Typing arigato gives ありがと, and arigatoo gives ありがとお.',
        },
      },
      {
        say: 'Before you send anything, run a short checklist. It takes a minute and it catches the mistakes people make most often in a second language.',
        board: {
          title: 'Check before you send',
          lines: [
            'Is the name right, with さま or さん?',
            'Does it open and close with the standard phrases?',
            'Read it aloud: are there missing dots or small letters?',
            'Would a stranger understand it in one reading?',
          ],
        },
      },
      { say: 'Machine translation gives a quick idea, but it can get the politeness wrong, or the whole meaning. For anything important, have a person check it.' },
      { say: 'Important means a contract, a medical form, a legal notice. In those cases, a qualified human translator is the right tool, not an app.' },
      {
        check: {
          ask: 'You used a translation app on a medical form. What should happen next?',
          replies: ['Send it as it is', 'A qualified person checks it before it is used', 'Add more kanji', 'Use it only if it looks short'],
          right: 1,
          why: 'A small error on a medical form can matter a lot. Apps are good for a quick idea; people check anything that carries risk.',
        },
      },
      {
        code: {
          title: 'A four-part thank-you',
          kind: 'write',
          prompt: 'Write the thank-you to Yamada-san in hiragana, with spaces between words: the name with さま, the opening, your point, the closing, then your name in romaji.',
          starter: 'やまだ さま\n',
          tests: [
            { name: 'At least 10 words', words: [10, null] },
            { name: 'Name with さま', uses: 'さま' },
            { name: 'The standard opening', uses: 'おせわに なって おります' },
            { name: 'A thank-you', uses: 'ありがとう ございました' },
            { name: 'The formal closing', uses: 'よろしく おねがい いたします' },
          ],
          hints: [
            'Line two is the opening: おせわに なって おります。',
            'Line three is your point: きょうは ありがとう ございました。',
            'Then the closing, and your name in romaji at the very end.',
          ],
          solution: 'やまだ さま\n\nおせわに なって おります。\nきょうは ありがとう ございました。\nよろしく おねがい いたします。\n\nSam',
          after: 'Short, polite and complete. A real reader would be pleased to get that.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Thank you for today', accept: ['きょうは ありがとう ございました', 'きょうはありがとうございました', 'kyō wa arigatō gozaimashita', 'kyou wa arigatou gozaimashita'], hint: 'kyō wa … and the thanks that ends in -mashita.' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I am very sorry (formal)', accept: ['もうしわけ ありません', 'もうしわけありません', 'mōshiwake arimasen', 'moushiwake arimasen'], hint: 'mōshiwake … then a word for “there is not”.' } },
      {
        listen: {
          text: 'もうしわけ ありません',
          ask: 'What is the speaker doing?',
          replies: ['Apologizing seriously', 'Saying good night', 'Asking for the check'],
          right: 0,
          why: 'Mōshiwake arimasen is a formal, heavy apology, the kind a worker gives for a real mistake. Sumimasen is lighter.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the four parts of a Japanese message, and in each part one phrase you could actually use.',
          example: '1 name: Yamada sama. 2 opening: osewa ni natte orimasu. 3 point: kyō wa arigatō gozaimashita. 4 closing: yoroshiku onegai itashimasu.',
        },
      },
      { say: 'You can now write and type a short polite message. Next, you will welcome a guest in person, and offer them tea.' },
    ],
    recap: [
      'A short message has four parts: name with さま, the opening, your point, and the closing.',
      'おせわに なって おります opens most business emails; よろしく おねがい いたします closes them.',
      'Type romaji on a Japanese keyboard: arigatou gives ありがとう, a doubled consonant like tt gives っ, and nn gives ん.',
      'For anything important, a person checks a machine translation. Use もうしわけ ありません for a serious apology.',
    ],
    words: [
      { term: 'さま (sama)', means: 'Mr./Ms. (more formal than san)', say: 'sah-mah' },
      { term: 'おせわに なって おります (osewa ni natte orimasu)', means: 'thank you for your continued support', say: 'oh-seh-wah nee naht-teh oh-ree-mahss' },
      { term: 'きょうは (kyō wa)', means: 'as for today', say: 'kyoh wah' },
      { term: 'ありがとう ございました (arigatō gozaimashita)', means: 'thank you (for what was done)', say: 'ah-ree-gah-toh go-zigh-mah-shtah' },
      { term: 'よろしく おねがい いたします (yoroshiku onegai itashimasu)', means: 'I look forward to working with you', say: 'yoh-rohsh-koo oh-neh-guy ee-tah-shee-mahss' },
      { term: 'もうしわけ ありません (mōshiwake arimasen)', means: 'I am very sorry', say: 'moh-shee-wah-keh ah-ree-mah-sen' },
      { term: 'ていねい (teinei)', means: 'polite; careful', say: 'teh-ee-neh' },
      { term: 'てがみ (tegami)', means: 'a letter', say: 'teh-gah-mee' },
    ],
    homework: {
      deed: 'Set up a Japanese keyboard, then write and send a short thank-you note',
      how: '1. In your phone or computer settings, add a Japanese keyboard (look under Language or Keyboards). 2. Type these in hiragana: ありがとう ございました, おせわに なって おります, よろしく おねがい いたします. 3. Write the four-part thank-you note to a real person, to a friend, or to yourself. 4. Send it, and screenshot it with no private details. Keep the screenshot.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'jpn101-12',
    title: 'Hosting a visitor: welcome, offering and politely declining',
    minutes: 13,
    goals: [
      'Welcome a visitor and invite them to sit',
      'Offer tea or sweets, and accept or decline politely',
      'Give a short welcome speech to a group',
    ],
    steps: [
      {
        say: 'Our last job is hosting. School staff, volunteers and hotel workers all do it: welcome people, make them comfortable and send them off well.',
        board: {
          title: 'JPN 101 · On the Job: The Host',
          lines: [
            'The case: a visiting group at your school’s open day',
            'Welcome → seat → offer → farewell',
            'Offering, accepting and declining politely',
            'A 30-second welcome speech',
          ],
        },
      },
      { say: 'Good hosts think ahead. Before the visit, they know the schedule, who is coming, and where the guests will sit and wash their hands.' },
      { say: 'Our case is your school’s open day. A group of students from Japan comes in the door, and you are the volunteer who greets them.' },
      {
        say: 'Hosting uses a small set of phrases. Learn them whole, and use them in this order as the visit unfolds.',
        board: {
          title: 'A host’s phrases',
          lines: [
            'ようこそ — welcome (you are glad they came)',
            'どうぞ おかけください — please have a seat',
            'おちゃは いかがですか — would you like some tea?',
            'どうぞ ごゆっくり — please take your time',
            'おつかれさまでした — thanks for your effort (to coworkers)',
          ],
        },
      },
      { phrase: { text: 'ようこそ', say: 'yōkoso · yoh-koh-soh', means: 'Welcome (to a place, a visit)' } },
      { say: 'Yōkoso is warm and a little more personal than irasshaimase. Shops say irasshaimase; you say yōkoso to a guest who is visiting you.' },
      { speak: { text: 'ようこそ', say: 'yōkoso · yoh-koh-soh', means: 'Welcome' } },
      { phrase: { text: 'どうぞ おかけください', say: 'dōzo okake kudasai · doh-zoh oh-kah-keh koo-dah-sigh', means: 'Please have a seat' } },
      { phrase: { text: 'おちゃは いかがですか', say: 'ocha wa ikaga desu ka · oh-chah wah ee-kah-gah dess kah', means: 'Would you like some tea?' } },
      { say: 'いかがですか is the polite way to ask “how about …?” It is softer than a plain question, and it leaves the guest free to say no.' },
      { speak: { text: 'おちゃは いかがですか', say: 'ocha wa ikaga desu ka · oh-chah wah ee-kah-gah dess kah', means: 'Would you like some tea?' } },
      {
        check: {
          ask: 'You want to offer a guest some sweets politely. Which is best?',
          replies: ['Okashi wa ikaga desu ka?', 'Okashi o kudasai.', 'Okashi desu.', 'Okashi o sayōnara.'],
          right: 0,
          why: 'Ikaga desu ka is the polite “how about …?”. Kudasai means “give me”, so it would flip the request round.',
        },
      },
      { say: 'Now the guest’s side. To accept, say はい、いただきます. To decline, say いいえ、けっこうです, “no, thank you”.' },
      {
        say: 'Careful with けっこうです. It can mean “that’s fine” or “no thank you”, depending on tone and gesture. Say it with a small raised hand to be clear.',
        board: {
          title: 'Accepting and declining',
          lines: [
            'はい、いただきます。 — Yes, I’ll have some.',
            'いいえ、けっこうです。 — No, thank you.',
            'けっこうです alone can be unclear: add いいえ or はい',
            'A guest may decline once out of modesty; one more offer is fine',
          ],
        },
      },
      { phrase: { text: 'いいえ、けっこうです', say: 'iie, kekkō desu · ee-eh, kehk-koh dess', means: 'No, thank you' } },
      { speak: { text: 'はい、いただきます', say: 'hai, itadakimasu · high, ee-tah-dah-kee-mahss', means: 'Yes, I’ll have some' } },
      {
        check: {
          ask: 'A guest says “Iie, kekkō desu” and raises a palm. Most likely meaning?',
          replies: ['No, thank you', 'Yes, please', 'I am very hungry', 'Goodbye'],
          right: 0,
          why: 'Iie plus kekkō desu with a raised hand is a polite refusal. Without the iie or hai, kekkō desu on its own can mean either, so watch the gesture.',
        },
      },
      { say: 'One rule of care: ask about food in advance. Allergies, religion and diet are real. If unsure, ask in plain English, and never press food on a guest.' },
      {
        lab: {
          title: 'Hosting at the counter',
          at: 2,
          intro: 'Come to the noodle counter. Daigo has made us a pot of tea, and today you are the host. I am the visitor.',
          steps: [
            {
              do: 'I walk in the door',
              ask: 'What do you say?',
              replies: ['さようなら (sayōnara)', 'ようこそ (yōkoso)', 'おやすみなさい (oyasuminasai)'],
              right: 1,
              why: 'Yōkoso welcomes a visitor. Sayōnara is goodbye, and oyasuminasai is for bedtime.',
            },
            {
              do: 'You show her to a stool',
              ask: 'What do you say as you point to it?',
              replies: ['どうぞ おかけください', 'いただきます', 'かしこまりました'],
              right: 0,
              why: 'Dōzo okake kudasai is “please have a seat”, said with an open hand toward the seat.',
            },
            { do: 'Offer the tea', see: 'You say “おちゃは いかがですか”. I smile and say “はい、いただきます.” Daigo pours, and you set the cup in front of me with both hands.' },
            {
              do: 'She asks for sweets, then declines a second cup',
              ask: 'How does she decline politely?',
              replies: ['はい、いただきます', 'いいえ、けっこうです', 'おまたせしました'],
              right: 1,
              why: 'Iie, kekkō desu is the polite no. With a hand raised a little, it is perfectly clear.',
            },
            { do: 'Send her off', see: 'You bow and say “どうぞ ごゆっくり” as she turns to look at the shop, and “ありがとうございました” as the group leaves. Later you tell your fellow volunteers “おつかれさまでした”. A good host sends guests off as warmly as they came.' },
          ],
          record: 'Write the host’s phrases in order, from welcome to farewell.',
          after: 'A visitor remembers how it felt to be welcomed. You just gave her that.',
        },
      },
      {
        say: 'A host often speaks to a whole group. Here is a thirty-second welcome you can say after a deep breath, and then adapt to any visit.',
        board: {
          title: 'A short welcome speech',
          lines: [
            'みなさん、ようこそ。',
            'わたしは ___ です。',
            'どうぞ よろしく おねがいします。',
            'どうぞ ごゆっくり。',
          ],
        },
      },
      { phrase: { text: 'みなさん、ようこそ', say: 'minasan, yōkoso · mee-nah-sahn, yoh-koh-soh', means: 'Welcome, everyone' } },
      { say: 'Minasan means “everyone”. Look around the room as you say it, and slow down. A calm speaker sounds confident even in a second language.' },
      { speak: { text: 'どうぞ ごゆっくり', say: 'dōzo goyukkuri · doh-zoh go-yook-koo-ree', means: 'Please take your time; make yourself at home' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Welcome, everyone', accept: ['みなさん、ようこそ', 'みなさん ようこそ', 'minasan, yōkoso', 'minasan yokoso', 'minasan youkoso'], hint: 'minasan … then the host’s welcome.' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please have a seat', accept: ['どうぞ おかけください', 'どうぞおかけください', 'dōzo okake kudasai', 'douzo okake kudasai'], hint: 'dōzo, then okake and the polite request.' } },
      {
        listen: {
          text: 'おちゃは いかがですか',
          ask: 'What is the host asking?',
          replies: ['Whether you would like tea', 'Whether you have paid', 'What your name is'],
          right: 0,
          why: 'Ocha is tea, and ikaga desu ka is the polite “how about …?” So: “Would you like some tea?”',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain how a host offers something, and how a guest accepts or politely declines. Give the Japanese phrases.',
          look: ['ikaga', 'itadakimasu', 'kekkō', 'iie'],
          model: 'The host asks, “Ocha wa ikaga desu ka?” The guest accepts with “Hai, itadakimasu” or declines with “Iie, kekkō desu”, ideally with a small gesture so the meaning is clear.',
        },
      },
      { say: 'Unit 3 is done: a counter, a meeting, a message and a guest. Next you take what you know and make something of your own.' },
    ],
    recap: [
      'A host welcomes with ようこそ, seats with どうぞ おかけください, and offers with ...は いかがですか.',
      'A guest accepts with はい、いただきます and declines with いいえ、けっこうです, with a gesture to be clear.',
      'けっこうです alone can be ambiguous. Add はい or いいえ, and ask about food and allergies ahead of time.',
      'A welcome speech has four lines: welcome everyone, your name, よろしく おねがいします, and ごゆっくり.',
    ],
    words: [
      { term: 'ようこそ (yōkoso)', means: 'welcome', say: 'yoh-koh-soh' },
      { term: 'どうぞ (dōzo)', means: 'please (go ahead); here you are', say: 'doh-zoh' },
      { term: 'おかけください (okake kudasai)', means: 'please sit', say: 'oh-kah-keh koo-dah-sigh' },
      { term: 'いかがですか (ikaga desu ka)', means: 'how about …? would you like …?', say: 'ee-kah-gah dess kah' },
      { term: 'けっこうです (kekkō desu)', means: 'no thank you; that’s fine', say: 'kehk-koh dess' },
      { term: 'ごゆっくり (goyukkuri)', means: 'take your time', say: 'go-yook-koo-ree' },
      { term: 'おつかれさまでした (otsukaresama deshita)', means: 'thank you for your hard work', say: 'oh-tsoo-kah-reh-sah-mah desh-tah' },
      { term: 'みなさん (minasan)', means: 'everyone', say: 'mee-nah-sahn' },
      { term: 'おかし (okashi)', means: 'sweets; snacks', say: 'oh-kah-shee' },
    ],
    homework: {
      deed: 'Write and record a 30-second welcome speech, then plan a tea offer',
      how: '1. Write the four-line welcome speech in hiragana, with your own name in romaji. 2. Practice it standing up, looking around the room, three times. 3. Record it once on your phone and listen: even beats, no rushing. 4. At home, offer a family member or friend a drink using おちゃは いかがですか (or the drink they like) and respond to their answer. Keep the recording.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'jpn101-13',
    title: 'Your project, step 1: plan a hiragana home',
    minutes: 13,
    goals: [
      'Describe the project: 20 labels, a one-minute tour and a checked word list',
      'Choose 20 household words that practice every part of hiragana',
      'Plan four short sittings, who will check your work, and keep it safe',
    ],
    steps: [
      {
        say: 'Welcome to Unit 4. Here you stop practicing and make something that is yours to keep. We will spend four lessons on one project: a hiragana home.',
        board: {
          title: 'JPN 101 · Your Project: A Hiragana Home',
          lines: [
            'Make: 20 labels on real things in your home',
            'Record: a one-minute tour in Japanese',
            'Keep: a one-page checked word list',
            'Four sittings: plan · do · check · show',
          ],
        },
      },
      { say: 'Why labels? Because you read the word every time you see the thing. A chair labeled いす teaches you far more than a page of flash cards.' },
      { say: 'Each lesson’s homework is one step of the project, done in real life. By the end of the unit, you will have something you can show to anyone.' },
      {
        say: 'Step one is the plan. A good plan has three things: the words, the people, and the schedule. We start with the words.',
        board: {
          title: 'The planning table',
          lines: [
            'Thing | hiragana | romaji | beats | trouble spot',
            'つくえ | つくえ | tsukue | 3 | く and え',
            'ちゃわん | ちゃわん | chawan | 3 | small ゃ, ん',
            'れいぞうこ | れいぞうこ | reizōko | 5 | long ō (ぞう)',
          ],
        },
      },
      { say: 'Pick twenty things you see every day. Mix them on purpose: some plain words, some with dots, some with a blend, one or two with a long vowel.' },
      { phrase: { text: 'これは つくえ です', say: 'kore wa tsukue desu · koh-reh wah tsoo-keh dess', means: 'This is a desk' } },
      { say: 'Kore means “this”. JPN 103 teaches it properly. For now, learn これは ___ です whole: say it aloud each time you touch something you have labeled.' },
      { speak: { text: 'これは つくえ です', say: 'kore wa tsukue desu · koh-reh wah tsoo-keh dess', means: 'This is a desk' } },
      {
        say: 'Here are some good candidates. All are written in hiragana in everyday use, and between them they cover almost every skill from this class.',
        board: {
          title: 'Candidates for your 20',
          lines: [
            'つくえ いす まど とけい ほん かばん くつ かさ かぎ',
            'でんわ かがみ まくら ふとん さら なべ たな かべ ゆか',
            'ちゃわん はし えんぴつ ごみばこ れいぞうこ',
            'Pick 20 you really have; swap in your own',
          ],
        },
      },
      { phrase: { text: 'れいぞうこ', say: 'reizōko · reh-zoh-koh', means: 'refrigerator' } },
      { phrase: { text: 'とけい', say: 'tokei · toh-keh', means: 'clock' } },
      { speak: { text: 'れいぞうこ', say: 'reizōko · reh-zoh-koh', means: 'refrigerator' } },
      { say: 'Check each word in a dictionary before you write it. The site Jisho shows its reading in hiragana. Trust the hiragana line and ignore the kanji.' },
      {
        solve: {
          title: 'A balanced plan',
          prompt: 'Your 20-word plan has 6 words with dots or a circle, 4 with a blend or small っ, and 3 with a long vowel. No word is counted twice. How many plain words are left?',
          answer: 7,
          accept: ['seven'],
          hints: ['Add up the special words: 6 + 4 + 3.', '6 + 4 + 3 is 13 special words. Subtract that from 20.'],
          solution: '6 + 4 + 3 = 13 special words, so 20 − 13 = 7 plain words. A mix like that practices everything.',
          after: 'Seven plain, thirteen tricky. That is a good balance.',
        },
      },
      {
        check: {
          ask: 'Which of these labels needs a blend (a small ゃ, ゅ or ょ)?',
          replies: ['つくえ', 'ちゃわん', 'かがみ', 'まくら'],
          right: 1,
          why: 'ちゃわん (chawan, a rice bowl) has ちゃ, a blend and one beat. The other three are plain letters only.',
        },
      },
      {
        check: {
          ask: 'Why check a word in a dictionary before writing it on a label?',
          replies: ['Labels must be in kanji', 'A wrong label would teach you the wrong word every day', 'Dictionaries are required', 'It makes the label bigger'],
          right: 1,
          why: 'A label is read every day. If it is wrong, you practice the mistake daily, so one minute of checking saves a month of unlearning.',
        },
      },
      {
        say: 'Now the people. A project is better with someone to check it. That might be a teacher, a friend in a Japanese class or a Japanese-speaking neighbor.',
      },
      { say: 'Share only your first name and the project, never your address, school or schedule. If you meet anyone online for practice, keep it that way.' },
      {
        lab: {
          title: 'Testing a label at the calligraphy desk',
          at: 1,
          intro: 'Come to the calligraphy desk. Haruka will help you try three label sizes and two tricky words before you commit to the plan.',
          steps: [
            {
              do: 'Write a label at three sizes',
              ask: 'Which can you read comfortably from two steps away?',
              replies: ['Big: letters as tall as your thumb', 'Tiny, to save paper', 'Light pencil in small print'],
              right: 0,
              why: 'A label is read from a distance and at a glance. Big, dark letters win: about a thumb tall is a good size.',
            },
            {
              do: 'Count the beats in ちゃわん',
              ask: 'How many beats does ちゃわん have?',
              replies: ['Two', 'Three', 'Four'],
              right: 1,
              why: 'ちゃ is one beat, わ is one, and ん is one: cha-wa-n. Three beats.',
            },
            {
              do: 'Write えんぴつ (pencil)',
              ask: 'Which spelling is right?',
              replies: ['えんひつ', 'えんびつ', 'えんぴつ'],
              right: 2,
              why: 'Pencil is enpitsu, with a p sound: ぴ is ひ with a little circle. The circle matters.',
            },
          ],
          record: 'Which two words in your plan will be the hardest to write, and why?',
          after: 'Now you know which words to practice first, and how big to write them. That is what a plan is for.',
        },
      },
      { phrase: { text: 'ここは わたしの へや です', say: 'koko wa watashi no heya desu · koh-koh wah wah-tah-shee noh heh-yah dess', means: 'This is my room' } },
      { speak: { text: 'ここは わたしの へや です', say: 'koko wa watashi no heya desu · koh-koh wah wah-tah-shee noh heh-yah dess', means: 'This is my room' } },
      {
        say: 'Last, the schedule and safety. Four sittings of fifteen to forty-five minutes is plenty. Ask housemates first, and use notes that come off cleanly.',
        board: {
          title: 'The plan in one glance',
          lines: [
            'Sitting 1: choose 20 words, check them, make the table',
            'Sitting 2: write and place the labels; record the tour',
            'Sitting 3: audit, fix, redo the recording',
            'Sitting 4: finish, show someone, write it up',
          ],
        },
      },
      { say: 'Keep paper away from stoves, heaters and anything hot. Do not label anything that is not yours, and take notes off when someone asks.' },
      { translate: { ask: 'Read it and type the romaji: ちゃわん (rice bowl)', accept: ['chawan'], hint: 'A blend, then wa, then ん.' } },
      { translate: { ask: 'What does かぎ mean? Type it in English.', accept: ['key', 'a key', 'the key', 'lock'], hint: 'You use it to open a door.' } },
      {
        listen: {
          text: 'とけい',
          ask: 'Which word did you hear?',
          replies: ['とけい (tokei), clock', 'つくえ (tsukue), desk', 'かぎ (kagi), key'],
          right: 0,
          why: 'To-ke-i, said tokē. The け and い make the long ē, as in せんせい. A clock is a common first label.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your plan: the 20 things you will label, who will check your work, and the four days you will work on it.',
          example: 'Things: つくえ, いす, まど … Checker: my friend Jo. Days: Mon, Wed, Fri, Sun.',
        },
      },
      { say: 'Good. Your homework is the plan itself: the table, the checker and the schedule. Next time, you make the labels.' },
    ],
    recap: [
      'The project: label 20 real things in hiragana, record a one-minute tour, and keep a checked word list.',
      'Choose a mix: plain words, dots and circles, blends and small っ, and long vowels. Check each in a dictionary.',
      'Plan four short sittings and one person who will check your work. Share only your first name.',
      'Use removable notes, keep them away from heat, and do not label what is not yours.',
    ],
    words: [
      { term: 'つくえ (tsukue)', means: 'desk', say: 'tsoo-keh' },
      { term: 'いす (isu)', means: 'chair', say: 'ee-soo' },
      { term: 'まど (mado)', means: 'window', say: 'mah-doh' },
      { term: 'ほん (hon)', means: 'book', say: 'hon' },
      { term: 'かぎ (kagi)', means: 'key', say: 'kah-gee' },
      { term: 'かさ (kasa)', means: 'umbrella', say: 'kah-sah' },
      { term: 'ちゃわん (chawan)', means: 'rice bowl', say: 'chah-wahn' },
      { term: 'えんぴつ (enpitsu)', means: 'pencil', say: 'en-pee-tsoo' },
      { term: 'れいぞうこ (reizōko)', means: 'refrigerator', say: 'reh-zoh-koh' },
      { term: 'ここ (koko)', means: 'here; this place', say: 'koh-koh' },
    ],
    homework: {
      deed: 'Make your project plan: 20 words, a checker and four sittings',
      how: '1. Walk around your home and pick 20 things you have, mixing plain words, dots or circles, blends or small っ, and long vowels. 2. Look each up on Jisho and copy its hiragana reading. 3. Make the planning table: thing, hiragana, romaji, beats, trouble spot. 4. Choose one person to check your work. 5. Write four dates for the four sittings. Keep the table: it is the first page of your project.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'jpn101-14',
    title: 'Your project, step 2: make the labels and record the tour',
    minutes: 13,
    goals: [
      'Write clear labels and place them where they will be read',
      'Plan and record a one-minute tour in Japanese',
      'Use the habit of saying each word aloud as you touch it',
    ],
    steps: [
      {
        say: 'This is the sitting where your project becomes real. You write the labels, put them up and record your one-minute tour in Japanese.',
        board: {
          title: 'JPN 101 · Your Project: Do It',
          lines: [
            'Write: hiragana big and dark on one note each',
            'Place: where you will see it every day',
            'Say it aloud as you touch each thing',
            'Record: a one-minute tour in Japanese',
          ],
        },
      },
      {
        say: 'First the labels. Write one word per note, large and dark. Put the romaji small on the back, so you can check yourself but not lean on it.',
        board: {
          title: 'Writing a good label',
          lines: [
            'Hiragana large on the front, one word per note',
            'Romaji small on the back',
            'Check dots, circles and small letters before you stick it',
            'Stroke order slowly; speed comes later',
          ],
        },
      },
      { say: 'You made a plan last time, so you know your words. Today is about hands, not planning. Give yourself time, and do not rush the writing.' },
      { say: 'Do the hardest words first, while you are fresh. Do the plain ones last, when you are tired. It is the same advice for any hard job.' },
      { say: 'Stroke order helps even on a sticky note: top to bottom, left to right. It keeps the letters balanced and easy to read.' },
      { say: 'Put each label where your eye will fall on it during a normal day: the desk top, the door of the fridge, the edge of the window.' },
      {
        say: 'Here is where a few of the labels go. Give each one a home on the thing itself, or right beside it, where nothing will cover it.',
        board: {
          title: 'Where each label goes',
          lines: [
            'つくえ: on the desk top, near the edge',
            'れいぞうこ: on the fridge door, at eye height',
            'まど: on the window frame, not on the glass pane',
            'かがみ: on the edge of the mirror, not the middle',
          ],
        },
      },
      { phrase: { text: 'これは かがみ です', say: 'kore wa kagami desu · koh-reh wah kah-gah-mee dess', means: 'This is a mirror' } },
      { say: 'Here is the habit that makes it stick. Whenever you pass a label, touch the thing and say これは ___ です out loud. Once a day is enough.' },
      { speak: { text: 'これは かがみ です', say: 'kore wa kagami desu · koh-reh wah kah-gah-mee dess', means: 'This is a mirror' } },
      { phrase: { text: 'これは まくら です', say: 'kore wa makura desu · koh-reh wah mah-koo-rah dess', means: 'This is a pillow' } },
      { speak: { text: 'これは まくら です', say: 'kore wa makura desu · koh-reh wah mah-koo-rah dess', means: 'This is a pillow' } },
      {
        check: {
          ask: 'Where is the best place for a label?',
          replies: ['In a drawer, so it stays neat', 'Where your eyes fall during a normal day', 'Only on the walls', 'On the back of the object'],
          right: 1,
          why: 'A label teaches you only when you see it. Put it where you look anyway: the fridge door, the desk, the window.',
        },
      },
      {
        say: 'Now the tour. A one-minute video in Japanese has a simple shape: a greeting, who you are, a few things, and a thank-you.',
        board: {
          title: 'The one-minute tour',
          lines: [
            'はじめまして。わたしは ___ です。  (about 8 s)',
            'ここは わたしの へや です。  (about 4 s)',
            'これは ___ です。 × several things  (2–3 s each)',
            'ありがとう ございました。  (about 4 s)',
          ],
        },
      },
      { say: 'Write your script first, in hiragana, and read it aloud once. Then film in one take or a few short clips. Do not worry about perfect.' },
      { phrase: { text: 'これは れいぞうこ です', say: 'kore wa reizōko desu · koh-reh wah reh-zoh-koh dess', means: 'This is a refrigerator' } },
      { phrase: { text: 'これは まど です', say: 'kore wa mado desu · koh-reh wah mah-doh dess', means: 'This is a window' } },
      { speak: { text: 'これは れいぞうこ です', say: 'kore wa reizōko desu · koh-reh wah reh-zoh-koh dess', means: 'This is a refrigerator' } },
      {
        solve: {
          title: 'How many things fit?',
          prompt: 'Your tour is 60 seconds. The greeting, name and room line take 12 seconds in all, and the thank-you takes 4. Each thing you name takes 2.5 seconds. How many things can you name?',
          answer: 17,
          accept: ['seventeen'],
          hints: ['Subtract the fixed parts: 12 + 4 seconds.', '60 − 16 = 44 seconds left; divide by 2.5.'],
          solution: '12 + 4 = 16 seconds are fixed. 60 − 16 = 44 seconds left. 44 ÷ 2.5 = 17.6, so 17 whole things fit.',
          after: 'Seventeen fits. You will be naming more than that in your plan, so you can choose your favorites.',
        },
      },
      { say: 'Privacy matters. Film only your own space, keep faces, addresses and mail out of the shot, and never post it publicly unless you are happy to.' },
      {
        lab: {
          title: 'Practicing labels with Haruka',
          at: 1,
          intro: 'Come to the calligraphy desk. Haruka will check three of your labels before you stick them on anything.',
          steps: [
            {
              do: 'Haruka looks at ごみばこ (trash can)',
              ask: 'Which letter has two dots?',
              replies: ['ご and ば', 'み and こ', 'ば only'],
              right: 0,
              why: 'ご is こ with dots (go) and ば is は with dots (ba). Both dots matter: ごみばこ is gomibako.',
            },
            {
              do: 'She points to ふとん (futon)',
              ask: 'How is it read?',
              replies: ['futon', 'hutan', 'butan'],
              right: 0,
              why: 'ふ is the fu rebel in the h row, and とん is to and n. Futon: three beats.',
            },
            { do: 'Haruka shows how to hold the note', see: 'She presses the note down with a thumb and says “たいせつ”: important, handle with care. “Straight, and in a row. The eye likes order.”' },
            {
              do: 'She asks about かさ and かぎ',
              ask: 'The two words differ in one letter. Which is “umbrella”?',
              replies: ['かぎ (kagi)', 'かさ (kasa)', 'かみ (kami)'],
              right: 1,
              why: 'かさ is kasa, an umbrella. かぎ is kagi, a key, with dots on き. One letter can change the whole word.',
            },
          ],
          record: 'Which of your 20 words has the most places for a mistake, and how will you check it?',
          after: 'A label written once, carefully, is worth ten written fast. Slow now saves fixing later.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): This is my room', accept: ['ここは わたしの へや です', 'ここはわたしのへやです', 'koko wa watashi no heya desu'], hint: 'koko wa … and the word for “my” and room.' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): This is a pillow', accept: ['これは まくら です', 'これはまくらです', 'kore wa makura desu'], hint: 'kore wa …, then the thing, then desu.' } },
      {
        listen: {
          text: 'これは ごみばこ です',
          ask: 'What did she say?',
          replies: ['This is a trash can', 'This is a pillow', 'This is a mirror'],
          right: 0,
          why: 'Kore wa gomibako desu: this is a trash can. Gomibako has two dots on ご and on ば.',
        },
      },
      {
        check: {
          ask: 'Why put the romaji small on the back of a label?',
          replies: ['To make labels pretty', 'So you can check yourself without leaning on it', 'Because hiragana is optional', 'To hide the hiragana'],
          right: 1,
          why: 'The back is for checking. If you see the romaji all day, you stop reading the hiragana and lose the point of the label.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write your one-minute tour script, in hiragana or romaji: greeting, name, room, a few things, thank-you.',
          example: 'はじめまして。わたしは Sam です。ここは わたしの へや です。これは つくえ です。ありがとう ございました。',
        },
      },
      { say: 'Your homework is to make all twenty labels, place them and record the tour. Do not worry about being perfect. Next time, we check.' },
    ],
    recap: [
      'One word per label, large and dark, hiragana in front and romaji small on the back.',
      'Put labels where your eye falls every day, and say これは ___ です as you touch each thing.',
      'A one-minute tour: greeting, name, your room, several things, and a thank-you.',
      'Film only your own space, with no faces, addresses or mail in the shot.',
    ],
    words: [
      { term: 'かがみ (kagami)', means: 'mirror', say: 'kah-gah-mee' },
      { term: 'まくら (makura)', means: 'pillow', say: 'mah-koo-rah' },
      { term: 'ふとん (futon)', means: 'bedding; futon', say: 'foo-ton' },
      { term: 'ごみばこ (gomibako)', means: 'trash can', say: 'go-mee-bah-koh' },
      { term: 'さら (sara)', means: 'plate', say: 'sah-rah' },
      { term: 'なべ (nabe)', means: 'pot', say: 'nah-beh' },
      { term: 'たな (tana)', means: 'shelf', say: 'tah-nah' },
      { term: 'かべ (kabe)', means: 'wall', say: 'kah-beh' },
      { term: 'ゆか (yuka)', means: 'floor', say: 'yoo-kah' },
      { term: 'へや (heya)', means: 'room', say: 'heh-yah' },
    ],
    homework: {
      deed: 'Make 20 hiragana labels, place them, and record a one-minute tour',
      how: '1. Write each of your 20 words on a removable note, hiragana large on the front and romaji small on the back. 2. Check dots, circles and small letters, then stick each label where you will see it. 3. Write your tour script in hiragana: greeting, name, room, several things, thank-you. 4. Record the tour in one or a few takes on your phone, filming only your own space. 5. Take a photo of the room. Keep the video and photo.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'jpn101-15',
    title: 'Your project, step 3: check, fix and improve it',
    minutes: 13,
    goals: [
      'Audit your labels for shape, marks, spelling and beats',
      'Keep an error log and fix mistakes at the source',
      'Ask another person to check your work in Japanese',
    ],
    steps: [
      {
        say: 'Now the part that makes a project good: checking. You made the labels. Today you hunt for what is wrong with them, and fix it.',
        board: {
          title: 'JPN 101 · Your Project: Check It',
          lines: [
            'Audit: shape, marks, spelling, beats',
            'Log each error and its kind',
            'Fix at the source and redo the label',
            'Ask a second reader to check you',
          ],
        },
      },
      { say: 'Take a short break between making and checking. Fresh eyes catch what tired eyes skip, and even ten minutes helps.' },
      { say: 'Mistakes are not a problem. Unfound mistakes are. A wrong label that stays up for a month teaches you the wrong word every day.' },
      {
        say: 'Here is the audit. Go through each label four times, each time looking for one kind of error. One kind at a time works better than all at once.',
        board: {
          title: 'The four-pass audit',
          lines: [
            '1  Shape: is each letter the right letter?',
            '2  Marks: dots, circles, small ゃ ゅ ょ っ',
            '3  Spelling: long vowels, ん, particles',
            '4  Beats: read it aloud and count them',
          ],
        },
      },
      { say: 'Read each label aloud as if you were meeting the word for the first time. Your ear catches what your eye skipped.' },
      { say: 'If you are unsure about a word, look it up on Jisho instead of guessing. A quick check beats a wrong label that stays up for a month.' },
      {
        say: 'Before you start, know what to look for. These four errors account for most of what beginners find in their own writing.',
        board: {
          title: 'The usual beginner errors',
          lines: [
            'Missing dots: かぎ written as かき',
            'Big や ゆ よ where small ゃ ゅ ょ belong',
            'Long vowels shortened: おおきい → おきい',
            'Look-alikes: ぬ/め, ね/れ, る/ろ, は/ほ',
          ],
        },
      },
      { phrase: { text: 'ただしい です', say: 'tadashii desu · tah-dah-shee dess', means: 'It is correct' } },
      { phrase: { text: 'まちがい です', say: 'machigai desu · mah-chee-guy dess', means: 'It is a mistake' } },
      { say: 'Those two words are useful for any checking, in Japanese or not. Ask a friend about each label: “ただしい ですか”, is it correct?' },
      { speak: { text: 'ただしい ですか', say: 'tadashii desu ka · tah-dah-shee dess kah', means: 'Is it correct?' } },
      {
        check: {
          ask: 'Your label for “key” reads かき (kaki). What is the fix?',
          replies: ['Nothing, it is right', 'Add two dots to き: かぎ (kagi)', 'Add a small っ', 'Change it to かさ'],
          right: 1,
          why: 'The word is kagi, with a g, so き needs two dots: ぎ. Kaki is a different word altogether, persimmon.',
        },
      },
      { say: 'Now the log. For every error, write the label, the kind of error, and the fix. After twenty labels you will see which kind you make most.' },
      { phrase: { text: 'ありがとう ございます', say: 'arigatō gozaimasu · ah-ree-gah-toh go-zigh-mahss', means: 'Thank you (polite)' } },
      { speak: { text: 'まちがい です', say: 'machigai desu · mah-chee-guy dess', means: 'It is a mistake' } },
      { phrase: { text: 'ちょっと みて ください', say: 'chotto mite kudasai · choht-toh mee-teh koo-dah-sigh', means: 'Please take a look' } },
      { speak: { text: 'ちょっと みて ください', say: 'chotto mite kudasai · choht-toh mee-teh koo-dah-sigh', means: 'Please take a look' } },
      { say: 'That is how you ask your second reader for help. Say it, hand over your list, and then say ありがとう ございます when they give feedback.' },
      {
        solve: {
          title: 'First-check score',
          prompt: 'In your audit, 5 of your 20 labels had one mistake each, and no label had two. What percent were right on the first check?',
          answer: 75,
          unit: '%',
          accept: ['75%', '75 percent'],
          hints: ['If 5 had a mistake, then 20 − 5 labels were right.', '15 ÷ 20 is 0.75. Multiply by 100.'],
          solution: '20 − 5 = 15 labels were right. 15 ÷ 20 = 0.75, which is 75%. Fixing the five brings you to 100%.',
          after: 'Seventy-five percent on a first check is good. The fixing is where you learn.',
        },
      },
      {
        say: 'Fix at the source. If you find a wrong letter, do not just correct the label: say the right word five times and write it five times.',
        board: {
          title: 'The error log',
          lines: [
            'Label | error kind | fix',
            'かぎ | missing dots | add ゛, write ×5',
            'ちゃわん | big や | small ゃ, say ×5',
            'Count which kind appears most often',
          ],
        },
      },
      {
        lab: {
          title: 'An audit at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I have set out a student’s labels, and you are the checker today.',
          steps: [
            {
              do: 'Read the label ちやわん',
              ask: 'What is wrong with it?',
              replies: ['Nothing', 'The や should be a small ゃ: ちゃわん', 'The わ should be を'],
              right: 1,
              why: 'The blend needs a small ゃ so that ちゃ is one beat. Big や would be two beats: chi-ya.',
            },
            {
              do: 'Read the label おおきい on a big bag',
              ask: 'Is it spelled right for “big”?',
              replies: ['No, it needs う: おうきい', 'Yes, big is おおきい', 'No, it needs ー'],
              right: 1,
              why: 'Big is one of the words that spells long o with お twice: おおきい. It is correct.',
            },
            { do: 'Write the fixes in the log', see: 'You write two lines in the log with the label, the error and the fix. “Good,” I say. “A log makes a mistake into a lesson.”' },
            {
              do: 'Count the error kinds',
              ask: 'Three missing dots, one big ゃ and one wrong letter. Which kind is most common?',
              replies: ['Missing dots', 'Big ゃ', 'Wrong letter'],
              right: 0,
              why: 'Three of the five errors are missing dots, so that is the thing to watch for in your next piece of writing.',
            },
          ],
          record: 'What is the most common kind of mistake in your own labels?',
          after: 'Now you know where to put your care. That knowledge is worth more than a perfect first try.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Is it correct?', accept: ['ただしい ですか', 'ただしいですか', 'tadashii desu ka'], hint: 'tadashii … then the polite question ending.' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please take a look', accept: ['ちょっと みて ください', 'ちょっとみてください', 'chotto mite kudasai'], hint: 'chotto … then “look” and the polite request.' } },
      {
        listen: {
          text: 'これは まちがい です',
          ask: 'What did she say?',
          replies: ['This is a mistake', 'This is correct', 'This is my room'],
          right: 0,
          why: 'Machigai means mistake. Ask for it with ただしい ですか and you will hear the answer either way.',
        },
      },
      {
        check: {
          ask: 'When your second reader finds a mistake in your labels, what is the best reply?',
          replies: ['Argue that it is right', 'Say thanks and fix the label', 'Throw the label away', 'Ignore it'],
          right: 1,
          why: 'Feedback is a gift. Thank the person, fix the label, and write the mistake in your log so you do not repeat it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        explain: {
          ask: 'Explain how you checked your labels and which kind of mistake was most common. What will you do about it?',
          look: ['audit', 'marks', 'log', 'fix'],
          model: 'I checked each label four times for shape, marks, spelling and beats. Missing dots were the most common error, so I will check marks first next time and write the missed words five times.',
        },
      },
      { say: 'Your homework is the audit: check every label, keep the log, fix them and re-record. Next time, you finish and show it.' },
    ],
    recap: [
      'Audit in four passes: shape, marks, spelling and beats. One kind of error at a time works best.',
      'Keep an error log: the label, the kind of mistake and the fix. Count which kind is most common.',
      'Fix at the source: say the right word five times and write it five times.',
      'Ask a second reader with ちょっと みて ください, then thank them. Feedback is a gift.',
    ],
    words: [
      { term: 'ただしい (tadashii)', means: 'correct; right', say: 'tah-dah-shee' },
      { term: 'まちがい (machigai)', means: 'a mistake', say: 'mah-chee-guy' },
      { term: 'みて ください (mite kudasai)', means: 'please look', say: 'mee-teh koo-dah-sigh' },
      { term: 'ちょっと (chotto)', means: 'a little; a moment', say: 'choht-toh' },
      { term: 'ありがとう ございます (arigatō gozaimasu)', means: 'thank you (polite)', say: 'ah-ree-gah-toh go-zigh-mahss' },
      { term: 'ひらがな (hiragana)', means: 'the rounded Japanese letters', say: 'hee-rah-gah-nah' },
      { term: 'かぎ (kagi)', means: 'key', say: 'kah-gee' },
      { term: 'ちゃわん (chawan)', means: 'rice bowl', say: 'chah-wahn' },
    ],
    homework: {
      deed: 'Audit all 20 labels, keep an error log, fix them, and re-record',
      how: '1. Check each label four times: shape, marks, spelling, then beats. 2. Write an error log: label, kind of mistake and fix. 3. Say each wrong word five times and write it five times, then redo the label. 4. Ask your checker to look with ちょっと みて ください and note what they find. 5. Re-record your tour with the fixes. Count your first-check score as a percent and keep the log.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'jpn101-16',
    title: 'Your project, step 4: finish it and show it',
    minutes: 13,
    goals: [
      'Finish the project and show it to someone in Japanese',
      'Describe your Japanese honestly on a résumé or in an interview',
      'Choose your next steps after JPN 101',
    ],
    steps: [
      {
        say: 'This is the last sitting. You finish the project, show it to someone, and learn how to describe what you did, honestly, to people who matter.',
        board: {
          title: 'JPN 101 · Your Project: Show It',
          lines: [
            'Finish: fix the last errors, tidy, final recording',
            'Show: tell one person in Japanese, then in English',
            'Name it: résumé, portfolio and interview lines',
            'Next: what to study and how to keep going',
          ],
        },
      },
      { say: 'Practice your line twice out loud before you show anyone, so that the first real try is not really the first at all.' },
      { say: 'Finishing matters. A project you finish and show is worth far more than one that is nearly perfect and hidden in a drawer.' },
      {
        say: 'To finish: fix any labels from your log, take a clean photo of the room, and make your final recording. Then gather everything in one folder.',
        board: {
          title: 'What goes in the folder',
          lines: [
            'A photo of your labeled room',
            'Your final one-minute tour',
            'Your word list with the checked hiragana',
            'Your error log and your first-check score',
          ],
        },
      },
      { phrase: { text: 'にほんごを べんきょう して います', say: 'nihongo o benkyō shite imasu · nee-hon-go oh ben-kyoh sh-teh ee-mahss', means: 'I am studying Japanese' } },
      { say: 'This is the line you will say most often about your Japanese. Benkyō means study, and shite imasu means “am doing”. Say it whole, like a name.' },
      { speak: { text: 'にほんごを べんきょう して います', say: 'nihongo o benkyō shite imasu · nee-hon-go oh ben-kyoh sh-teh ee-mahss', means: 'I am studying Japanese' } },
      { phrase: { text: 'わたしの へやを みて ください', say: 'watashi no heya o mite kudasai · wah-tah-shee noh heh-yah oh mee-teh koo-dah-sigh', means: 'Please look at my room' } },
      { say: 'When you show someone, say that, play the tour, and then thank them. In English, tell them one thing you learned and one thing you found hard.' },
      { speak: { text: 'ありがとう ございました', say: 'arigatō gozaimashita · ah-ree-gah-toh go-zigh-mah-shtah', means: 'Thank you (for what you did)' } },
      { phrase: { text: 'はじめまして', say: 'hajimemashite · hah-jee-meh-mahsh-teh', means: 'Nice to meet you' } },
      { phrase: { text: 'また どうぞ', say: 'mata dōzo · mah-tah doh-zoh', means: 'Please come again' } },
      { speak: { text: 'わたしの へやを みて ください', say: 'watashi no heya o mite kudasai · wah-tah-shee noh heh-yah oh mee-teh koo-dah-sigh', means: 'Please look at my room' } },
      {
        say: 'Now the written part. If you list Japanese on a résumé, be exact. Employers prefer a small honest claim to a big one that falls apart in an interview.',
        board: {
          title: 'Japanese on a résumé',
          lines: [
            'Japanese — beginner (hiragana; greetings, introductions)',
            'Project: labeled 20 household items; recorded a tour',
            'Never claim a test level you have not passed',
            'Be ready to say one line in Japanese on the spot',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest for someone who just finished this class?',
          replies: ['Fluent in Japanese', 'Japanese: JLPT N3', 'Japanese: reads and writes hiragana; greets and introduces', 'Japanese: native-level business'],
          right: 2,
          why: 'Claim what you can show: hiragana and a few set phrases. A test level you have not passed, or “fluent”, is easy to test and costly to lose.',
        },
      },
      { say: 'In an interview, tell it as a short story: what you built, what went wrong, what you fixed. The error log you kept is a ready-made example.' },
      { say: 'A portfolio can be one page: the photo, a link to the tour, your word list and two lines on what you learned. Share it only where you are comfortable.' },
      {
        lab: {
          title: 'Showing your project to Daigo',
          at: 2,
          intro: 'Come to the noodle counter. Daigo has agreed to be your first audience, and I will watch.',
          steps: [
            {
              do: 'Greet him and say what you made',
              ask: 'Which line tells him you are studying Japanese?',
              replies: ['にほんごを べんきょう して います', 'ごちそうさまでした', 'おやすみなさい'],
              right: 0,
              why: 'Nihongo o benkyō shite imasu is the plain, honest way: I am studying Japanese.',
            },
            { do: 'Hold up your list and say “ちょっと みて ください”', see: 'Daigo wipes his hands, takes it and reads. “ほう… ちゃわん, よく かけて います.” — hmm, the rice bowl is well written.' },
            {
              do: 'He points at one word and tilts his head',
              ask: 'He asks if it is correct. How do you answer, if you are not sure?',
              replies: ['Claim it is right', 'Say you will check it and thank him', 'Walk away'],
              right: 1,
              why: 'Say you will check, and thank him. Honesty about what you do not know is part of the skill.',
            },
            { do: 'Bow and say ありがとう ございました', see: 'He grins and answers with a bow. “また どうぞ！” — come again! You have just shown your work, in Japanese, to a real listener.' },
          ],
          record: 'What would you say to a stranger about your Japanese, in one sentence, in English?',
          after: 'A first audience is the hardest. Your second will be easier, and the one after that will be fun.',
        },
      },
      { say: 'What next? JPN 102 teaches katakana, the second set of 46 letters, and daily verbs. With it you can read most menus and signs you will meet.' },
      {
        say: 'If you want a goal with a date, the JLPT is the official Japanese test. N5 is its easiest level. Check the current exam dates and requirements.',
        board: {
          title: 'After JPN 101',
          lines: [
            'JPN 102: katakana and your day in verbs',
            'Keep the labels up and add five new words',
            'Practice on different days, ten minutes each',
            'Optional: the JLPT N5 exam, a first official level',
          ],
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I am studying Japanese', accept: ['にほんごを べんきょう して います', 'にほんごをべんきょうしています', 'nihongo o benkyō shite imasu', 'nihongo o benkyou shite imasu', 'nihongo wo benkyou shite imasu'], hint: 'nihongo, the object marker o, then benkyō and “am doing”.' } },
      { translate: { ask: 'Read it and type the romaji: べんきょう (study)', accept: ['benkyō', 'benkyou', 'benkyoo'], hint: 'ben, then a blend, then a long vowel.' } },
      {
        listen: {
          text: 'わたしの へやを みて ください',
          ask: 'What is being asked?',
          replies: ['To look at the room', 'To open the door', 'To say goodbye'],
          right: 0,
          why: 'Heya is room, mite kudasai means “please look”. It is the polite way to show someone your work.',
        },
      },
      {
        check: {
          ask: 'Someone asks a question about your Japanese that you cannot answer. What is best?',
          replies: ['Make up an answer', 'Say you are not sure and will find out', 'Change the subject', 'Say you are fluent'],
          right: 1,
          why: 'Being clear about what you do not know builds trust. Then do find out, and tell them.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      {
        note: {
          prompt: 'Write the three sentences you would say about this project in an interview: what you made, what went wrong, what you fixed.',
          example: 'I labeled 20 things at home and recorded a tour. My first check had five mistakes, mostly missing dots. I fixed them and now check marks first.',
        },
      },
      { say: 'You started this class not knowing the letters. Now you read, write and speak, and you have something to show for it. Well done.' },
    ],
    recap: [
      'Finish with a clean photo, the final tour, your checked word list and your error log in one folder.',
      'Show it with わたしの へやを みて ください, and then thank your audience: ありがとう ございました.',
      'On a résumé, claim only what you can show: beginner Japanese, hiragana, greetings and introductions.',
      'Next steps: JPN 102 for katakana and verbs, ten minutes on different days, and maybe JLPT N5.',
    ],
    words: [
      { term: 'べんきょう (benkyō)', means: 'study', say: 'ben-kyoh' },
      { term: 'にほんご (nihongo)', means: 'the Japanese language', say: 'nee-hon-go' },
      { term: 'して います (shite imasu)', means: 'am doing', say: 'sh-teh ee-mahss' },
      { term: 'わたしの へや (watashi no heya)', means: 'my room', say: 'wah-tah-shee noh heh-yah' },
      { term: 'みて ください (mite kudasai)', means: 'please look', say: 'mee-teh koo-dah-sigh' },
      { term: 'ありがとう ございました (arigatō gozaimashita)', means: 'thank you (for what you did)', say: 'ah-ree-gah-toh go-zigh-mah-shtah' },
      { term: 'また どうぞ (mata dōzo)', means: 'please come again', say: 'mah-tah doh-zoh' },
      { term: 'ひらがな (hiragana)', means: 'the rounded Japanese letters', say: 'hee-rah-gah-nah' },
    ],
    homework: {
      deed: 'Finish the project, show it to one person, and write your résumé line',
      how: '1. Fix any remaining labels and make a clean photo of the room. 2. Gather the photo, final tour, word list and error log in one folder. 3. Show it to one person: say わたしの へやを みて ください, play the tour, thank them with ありがとう ございました, and ask for one piece of feedback. 4. Write your honest résumé line and two interview sentences. Keep the folder: it is your portfolio.',
      link: 'https://www.jlpt.jp/e/',
    },
  },
];

export const EXAM = [
  {
    ask: 'You meet your neighbor on the street at 7:30 in the morning. What do you say?',
    replies: ['Konbanwa', 'Oyasuminasai', 'Ohayō gozaimasu', 'Sayōnara'],
    right: 2,
    why: 'Morning is ohayō gozaimasu. Konbanwa is for the evening, oyasuminasai for bedtime, sayōnara for parting.',
  },
  {
    ask: 'How is the hiragana ち read?',
    replies: ['ti', 'shi', 'tsu', 'chi'],
    right: 3,
    why: 'The t row runs ta, chi, tsu, te, to. Japanese has no ti, so the i spot is chi.',
  },
  {
    ask: 'How do you read さかな (fish)?',
    replies: ['sakana', 'sakuna', 'kasana', 'sakama'],
    right: 0,
    why: 'さ sa, か ka, な na: sakana. Three beats, all with the a vowel.',
  },
  {
    ask: 'What does the small っ do in きって (kitte, a postage stamp)?',
    replies: ['It makes the vowel long', 'It holds the k for one extra silent beat', 'It turns the k into a g', 'It makes the word a question'],
    right: 1,
    why: 'Small っ is a held beat with no sound of its own: ki-(hold)-te. Romaji shows it by doubling the consonant: kitte.',
  },
  {
    ask: 'おじさん (ojisan) means uncle. Which of these is ojīsan, grandfather?',
    replies: ['おじさん', 'おじっさん', 'おじいさん', 'おじゃさん'],
    right: 2,
    why: 'A long i is written with an extra い and held for two beats: お-じ-い-さ-ん, ojīsan.',
  },
  {
    ask: 'Which of these is read gyō?',
    replies: ['きよう', 'きょう', 'ぎよう', 'ぎょう'],
    right: 3,
    why: 'ぎ (two dots on き) plus a small ょ is gyo, one beat, and う makes it long: ぎょう, gyō. Small ょ, not big よ.',
  },
  {
    ask: 'A stranger holds a door open for you. Which is the natural, polite thanks?',
    replies: ['Arigatō gozaimasu', 'Itadakimasu', 'Gochisōsama deshita', 'Oyasuminasai'],
    right: 0,
    why: 'Arigatō gozaimasu is the polite thank you. Itadakimasu and gochisōsama deshita belong to meals.',
  },
  {
    ask: 'You bump into someone on a crowded train. What do you say?',
    replies: ['Hajimemashite', 'Sumimasen', 'Itadakimasu', 'Konnichiwa'],
    right: 1,
    why: 'Sumimasen is excuse me and sorry to anyone, strangers included. Gomen nasai is warmer, for friends and family.',
  },
  {
    ask: 'Your name is Alex — in Japanese, Arekkusu. Which is a correct way to introduce yourself?',
    replies: ['Watashi wa Arekkusu-san desu.', 'Arekkusu desu ka. Hajimemashite.', 'Arekkusu desu. Yoroshiku onegaishimasu.', 'Arekkusu-sensei desu.'],
    right: 2,
    why: 'Name plus desu, then yoroshiku onegaishimasu. Never san or sensei on your own name, and desu ka would make it a question.',
  },
  {
    ask: 'In わたしは がくせい です, how is the は said?',
    replies: ['ha', 'ba', 'pa', 'wa'],
    right: 3,
    why: 'As the topic particle, は is said wa — the same は that ends こんにちは. Everywhere else it is ha.',
  },
  {
    ask: 'How many beats are in きって (kitte, a postage stamp)?',
    replies: ['Two', 'Three', 'Four', 'Five'],
    right: 1,
    why: 'Ki is one beat, the small っ is a silent beat, and te is one beat: three in all. The っ counts even though it makes no sound of its own.',
  },
  {
    ask: 'You hear the word tokē (clock) in a dictation. Which spelling is right?',
    replies: ['とけえ', 'ときい', 'とけー', 'とけい'],
    right: 3,
    why: 'The long ē is usually spelled え plus い, so けい here: とけい. The dash ー is for katakana, not for hiragana words.',
  },
  {
    ask: 'Your friend is a student and so are you. Which sentence says “I am a student too”?',
    replies: ['わたしは も がくせい です。', 'わたしは がくせい ですか。', 'わたしも がくせい です。', 'わたしの がくせい です。'],
    right: 2,
    why: 'も replaces は and means “also”: わたしも がくせい です. も never joins は, の links two nouns, and か makes a question.',
  },
  {
    ask: 'Someone speaks too fast for you to follow. Which is the best thing to say?',
    replies: ['Yukkuri onegaishimasu', 'Wakarimashita', 'Sayōnara', 'Oyasuminasai'],
    right: 0,
    why: 'Yukkuri onegaishimasu asks them to slow down. Saying wakarimashita would claim you understood, which can lead to a real mistake.',
  },
  {
    ask: 'At the counter, a guest orders one udon. What is the next step, before the cook starts?',
    replies: ['Say Sayōnara', 'Repeat it back: Udon hitotsu desu ne', 'Ask for payment first', 'Walk to the kitchen without speaking'],
    right: 1,
    why: 'Repeating the order back with ne catches a mistake before any food is made. Then you say kashikomarimashita and shōshō omachi kudasai.',
  },
  {
    ask: 'You are handed a business card at a meeting. What is the correct way to take it?',
    replies: ['One hand, then straight into a back pocket', 'One hand, and write notes on it', 'Pass it to someone else', 'Both hands, saying chōdai itashimasu, then read it'],
    right: 3,
    why: 'Take it with both hands and a small bow, say chōdai itashimasu, read it and set it in front of you. Writing on it or pocketing it is rude.',
  },
  {
    ask: 'Which line is the usual opening of a business email in Japanese?',
    replies: ['Osewa ni natte orimasu', 'Itadakimasu', 'Gochisōsama deshita', 'Oyasuminasai'],
    right: 0,
    why: 'Osewa ni natte orimasu is the standard opener. Itadakimasu and gochisōsama deshita are for meals, and oyasuminasai is for bedtime.',
  },
  {
    ask: 'You offer a visitor tea, and she says “Iie, kekkō desu” with a raised palm. What does she mean?',
    replies: ['Yes, please', 'I am very hungry', 'No, thank you', 'Goodbye'],
    right: 2,
    why: 'Iie plus kekkō desu with a raised palm is a polite “no, thank you”. Without the iie or hai, kekkō desu alone could mean either.',
  },
  {
    ask: 'In your project audit, 3 of 20 labels had one mistake each. What percent were right on the first check?',
    replies: ['75%', '85%', '90%', '95%'],
    right: 1,
    why: '20 − 3 = 17 labels were right, and 17 ÷ 20 = 0.85, so 85%. Fixing the three brings it to 100%.',
  },
  {
    ask: 'Which résumé line is honest for someone who has just finished JPN 101?',
    replies: ['Fluent in Japanese', 'Japanese: JLPT N3', 'Japanese: native-level business', 'Japanese: beginner; reads and writes hiragana, greets and introduces'],
    right: 3,
    why: 'Claim only what you can show. “Fluent” or a test level you have not passed is easy to check, and costly to lose.',
  },
];
