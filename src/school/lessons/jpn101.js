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
];
