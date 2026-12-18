// Manytongues, the Language Campus — the College of World Languages: Japanese,
// Chinese (Mandarin), Korean, Hindi, Arabic and Russian. (languages-a.js holds
// Spanish, French, Italian, Portuguese and German.)
//
// The aim is real: to READ each language and to SPEAK it. Each is a major of
// eight classes — 101, 102, 103, 104 (basic), 201, 202 (intermediate), 301, 302
// (advanced) — every one needing the one before it, taught in two rooms (the
// first four classes in one, the last four in the other) of a pavilion built in
// the manner of the language's homelands. A hall's id is its major's id.
//
// The same true path in every language — first words, everyday life, getting
// things done, getting around, telling stories (the past), opinions and plans,
// reading real things, conversation and culture — with the SCRIPT taught
// properly and early:
//   Japanese   hiragana in 101, katakana in 102, the first kanji from 103
//   Chinese    pinyin and the four tones in 101, characters and radicals from 102 (simplified)
//   Korean     hangul in 101
//   Hindi      Devanagari across 101 and 102
//   Arabic     the letters in 101; their joined forms and the short vowels in 102 (Modern Standard Arabic)
//   Russian    Cyrillic in 101
// and the last class of each is where its levels of politeness are taught
// (keigo; 您 and titles; the speech levels and honorifics; तू / तुम / आप; the
// formal language beside the dialects; ты / вы and the patronymic).
//
// Beyond the shape written at the top of ../catalogue.js, this file gives
//   a class    outline: the titles of its four lessons, in teaching order (each ≤ 60 letters)
//   a room     exhibits: [{ name, text }] — things displayed there that he can walk up to and read
//              people: [{ name, title, woman, at, lines }] — who else is in the room, `at` a station
//                (an index into the room's stations): his partners for role-play
// Every room is a language lab (lab: 'language') and says the language it
// speaks (`lang`, BCP 47): its lessons' speaking and listening follow it.
//
// A partner's `lines` are said IN THE LANGUAGE: the words as they are written,
// then a romanization, then the English in parentheses. The first room's
// partners speak as a beginner can follow (Japanese in hiragana with spaces,
// Arabic with every vowel mark); the second room's speak as people do.
// Romanizations: Hepburn (ō, ū); pinyin with tone marks, the changes of bù and yī
// written as they are said (bú, yì) and the third-tone change left unmarked; Revised Romanization, as pronounced; Hindi with
// long vowels marked (ā ī ū), ṭ ḍ ṛ for the tongue-curled sounds and ṅ after a
// nasal vowel; Arabic with ḥ ṣ ḍ ṭ ẓ, ʿ for ʿayn and ’ for hamza; Russian in
// plain letters (zh, kh, shch, ’ for the soft sign).
//
// ARABIC RUNS RIGHT TO LEFT. Where an Arabic sentence ends in "." or "!" and
// English follows it, a right-to-left mark (\u200f) is written after the
// punctuation so that it is drawn at the sentence's end and not at its start;
// one left-to-right mark (\u200e) keeps an arrow between two Arabic words
// pointing the way it is meant. Both are written as escapes, never as
// invisible characters. A row of Arabic words between commas reads from the
// right, as Arabic does.
//
// SHARED CLASSES: none on this peak. PATHS: `proficiency` — the official
// exams of these six languages, and what each level is good for.
//
// `node scripts/catalogue-check.mjs languages-b` checks this file.

export const CAMPUS = 'languages';

// `look` follows the peak's art direction (a ring of pavilions round a plaza,
// each planted to match): what the builders raise is each language's own house.
export const HALLS = {
  japanese: {
    name: 'the Sakura Pavilion', short: 'the Sakura Pavilion', subject: 'Japanese', also: 'the Japanese Pavilion',
    look: 'A low hall of dark timber under a sweeping gray tile roof with deep eaves, paper screens along a veranda, a timber garden gate on the path, a raked stone garden and cherry trees.',
  },
  chinese: {
    name: 'the Moon Gate Pavilion', short: 'the Moon Gate Pavilion', subject: 'Chinese (Mandarin)', also: 'the Chinese Pavilion',
    look: 'Red columns and green-tiled roofs with upturned eaves around a courtyard entered through a round moon gate: red lanterns, stone lions at the door, a pond with a zigzag bridge.',
  },
  korean: {
    name: 'the Morning Calm Pavilion', short: 'the Morning Calm Pavilion', subject: 'Korean', also: 'the Korean Pavilion',
    look: 'A hanok on a stone platform: wooden posts, white paper doors and a heavy gray tile roof whose corners curve upward, around a yard of brown clay sauce jars and a twisted pine.',
  },
  hindi: {
    name: 'the Marigold Pavilion', short: 'the Marigold Pavilion', subject: 'Hindi', also: 'the Hindi Pavilion',
    look: 'Red sandstone trimmed with white marble: scalloped arches, pierced stone screens and small domed kiosks on the roof, around a courtyard hung with marigold garlands by a stepped pool.',
  },
  arabic: {
    name: 'the Jasmine Court', short: 'the Jasmine Court', subject: 'Arabic', also: 'the Arabic Pavilion',
    look: 'White walls around a tiled courtyard with a long still pool: horseshoe arches on slim columns, carved wooden lattice windows, jasmine on the walls and a band of calligraphy over the door.',
  },
  russian: {
    name: 'the Birchwood Pavilion', short: 'the Birchwood Pavilion', subject: 'Russian', also: 'the Russian Pavilion',
    look: 'A tall log house with carved, brightly painted window frames, a steep shingled roof crowned with small onion domes and a porch on turned posts, set in a stand of white birches.',
  },
};

// Two rooms a pavilion, both on the ground floor: the first teaches 101–104,
// the second 201–302. Each professor grew up in the language. Every room's
// first station is the demonstration table; the other two are where the
// role-play happens, and each has its partner (people[].at).
export const ROOMS = {
  // ---- Japanese ----
  mizushima: {
    name: 'the Kana Room',
    hall: 'japanese',
    floor: 0,
    lab: 'language',
    labNote: 'Low desks on straw mats: a calligraphy desk with brushes, ink and practice grids beside an assistant, and a short noodle counter under a cloth curtain where a cook takes orders.',
    stations: ['the demonstration table', 'the calligraphy desk', 'the noodle counter'],
    teacher: { name: 'Professor Ayumi Mizushima', short: 'Professor Mizushima', woman: true, subject: 'Japanese',
      about: 'Teaches the first four Japanese classes, from the first hiragana to finding the right train. Grew up above her family’s noodle shop, taking orders before she could see over the counter.',
      hello: 'I teach your first Japanese: the letters, the greetings, how to order noodles. I grew up in a noodle shop, so we will practice that last one a lot.' },
    lang: 'ja-JP',
    exhibits: [
      { name: 'the kana chart', text: 'Hiragana and katakana are two sets of 46 basic letters for the very same sounds. Both grew out of Chinese characters more than a thousand years ago: hiragana from whole characters written fast, katakana from single pieces of them.' },
      { name: 'the stroke order scroll', text: 'Every letter is written in a fixed order of strokes, mostly top to bottom and left to right. It is not fussiness: the order makes handwriting quick and even, and lets people read a letter even when it is scribbled.' },
      { name: 'the food models', text: 'Many restaurants in Japan show a lifelike model of every dish in the window. The models were first made of wax about a century ago, and are still made by hand. To order, you can simply point and say “Kore o kudasai” — “This one, please.”' },
    ],
    people: [
      { name: 'Haruka', title: 'the calligraphy assistant', woman: true, at: 1, lines: [
        'こんにちは！ひらがなを かきましょう。 Konnichiwa! Hiragana o kakimashō. (Hello! Let’s write hiragana.)',
        'ゆっくり、うえから したへ。 Yukkuri, ue kara shita e. (Slowly, from top to bottom.)',
        'じょうずですね！ Jōzu desu ne! (You are good at this!)',
      ] },
      { name: 'Daigo', title: 'the noodle cook', woman: false, at: 2, lines: [
        'いらっしゃいませ！なにに しますか。 Irasshaimase! Nani ni shimasu ka? (Welcome! What will you have?)',
        'ラーメンを ひとつですね。 Rāmen o hitotsu desu ne. (One ramen, right?)',
        'はい、どうぞ。あついですよ。 Hai, dōzo. Atsui desu yo. (Here you are. Careful, it is hot.)',
      ] },
    ],
  },
  tsukamoto: {
    name: 'the Moon Window Room',
    hall: 'japanese',
    floor: 0,
    lab: 'language',
    labNote: 'A round moon window over a low tea table with cushions where a host in a kimono pours tea, and a bookstall of comics, newspapers and train timetables kept by a young bookseller.',
    stations: ['the demonstration table', 'the tea table', 'the bookstall'],
    teacher: { name: 'Professor Noboru Tsukamoto', short: 'Professor Tsukamoto', woman: false, subject: 'Japanese',
      about: 'Teaches the upper Japanese classes: telling stories, giving opinions, reading real texts and polite speech. Worked for years as an interpreter, where one wrong level of politeness could sink a meeting.',
      hello: 'I teach stories, opinions, real reading and polite speech. I was an interpreter for years, so I know which mistakes matter. Most of them do not.' },
    lang: 'ja-JP',
    exhibits: [
      { name: 'the kanji wall', text: 'Japan’s official list of everyday kanji holds 2,136 characters, and children learn the first 1,026 of them in six years of elementary school. Most kanji have at least two readings: one borrowed long ago from Chinese, and one native Japanese word.' },
      { name: 'the season words', text: 'A haiku is three short phrases of 5, 7 and 5 beats, and by tradition it holds one season word: frogs for spring, cicadas for summer, the moon for autumn. Formal Japanese letters still open with a remark on the season.' },
      { name: 'the business cards', text: 'In Japan a business card is offered with both hands, turned so the other person can read it, and received the same way. You study it before putting it away, and never in a back pocket: the card stands for the person.' },
    ],
    people: [
      { name: 'Mrs. Shirakawa', title: 'the tea host', woman: true, at: 1, lines: [
        'いらっしゃいませ。どうぞ、おかけください。 Irasshaimase. Dōzo, okake kudasai. (Welcome. Please, have a seat.)',
        'お茶をお持ちしました。 Ocha o omochi shimashita. (I have brought your tea.)',
        'ごゆっくりどうぞ。 Goyukkuri dōzo. (Please take your time.)',
      ] },
      { name: 'Ren', title: 'the bookseller', woman: false, at: 2, lines: [
        'この漫画、読んだことがありますか。 Kono manga, yonda koto ga arimasu ka? (Have you ever read this comic?)',
        '漢字が多いですが、ふりがながありますよ。 Kanji ga ōi desu ga, furigana ga arimasu yo. (It has many kanji, but they come with reading marks.)',
        '私は、これが一番面白いと思います。 Watashi wa, kore ga ichiban omoshiroi to omoimasu. (I think this one is the most interesting.)',
      ] },
    ],
  },

  // ---- Chinese (Mandarin) ----
  ouyang: {
    name: 'the Four Tones Room',
    hall: 'chinese',
    floor: 0,
    lab: 'language',
    labNote: 'Four swooping colored tone lines painted over the board; a brush desk with ink, paper and water-writing cloths beside a student, and a fruit stall with price cards and a seller.',
    stations: ['the demonstration table', 'the brush desk', 'the market stall'],
    teacher: { name: 'Professor Meilin Ouyang', short: 'Professor Ouyang', woman: true, subject: 'Mandarin Chinese',
      about: 'Teaches the first four Chinese classes, from the four tones to reading subway signs. Trained as a singer, and hears a wrong tone the way a choir director hears a flat note.',
      hello: 'I teach your first Chinese: tones, pinyin, first characters. I trained as a singer, so I hear every tone. Don’t worry. Soon you will too.' },
    lang: 'zh-CN',
    exhibits: [
      { name: 'the tone chart', text: 'Mandarin has four tones and a light neutral one, and the tone is part of the word. Said high and level, “mā” is mother; rising, “má” is hemp; dipping, “mǎ” is horse; falling, “mà” is to scold.' },
      { name: 'the oracle bone', text: 'The oldest Chinese writing we have was cut into ox bones and turtle shells more than 3,000 years ago, to put questions to the ancestors. Some of those signs, like 人 (person), 山 (mountain) and 日 (sun), can still be recognized today.' },
      { name: 'the number hands', text: 'In China you can show any number from one to ten on one hand. Six is a thumb and little finger held out, and ten is often a fist or two crossed fingers. The signs differ a little by region, and they settle prices in noisy markets.' },
    ],
    people: [
      { name: 'Xiaoyu', title: 'the brush-writing student', woman: true, at: 1, lines: [
        '你好！我们写字吧。 Nǐ hǎo! Wǒmen xiě zì ba. (Hello! Let’s write characters.)',
        '先写横，再写竖。 Xiān xiě héng, zài xiě shù. (First the stroke across, then the stroke down.)',
        '很好！这是“人”字。 Hěn hǎo! Zhè shì “rén” zì. (Very good! This is the character for “person.”)',
      ] },
      { name: 'Uncle Bao', title: 'the fruit seller', woman: false, at: 2, lines: [
        '你要什么？苹果很甜！ Nǐ yào shénme? Píngguǒ hěn tián! (What would you like? The apples are very sweet!)',
        '一斤五块。 Yì jīn wǔ kuài. (Five yuan for half a kilo.)',
        '太贵了？好，四块！ Tài guì le? Hǎo, sì kuài! (Too expensive? All right, four!)',
      ] },
    ],
  },
  shangguan: {
    name: 'the Teahouse Room',
    hall: 'chinese',
    floor: 0,
    lab: 'language',
    labNote: 'A round teahouse table with a clay pot and tiny cups where a host pours for guests, and a street newspaper board hung with papers, menus and tickets, an old reader standing at it.',
    stations: ['the demonstration table', 'the teahouse table', 'the newspaper board'],
    teacher: { name: 'Professor Jianhong Shangguan', short: 'Professor Shangguan', woman: false, subject: 'Mandarin Chinese',
      about: 'Teaches the upper Chinese classes: telling stories, arguing a point, reading real texts and the manners of conversation. A former newspaper editor who still reads three papers before breakfast.',
      hello: 'I teach stories, opinions, real reading and good manners in Chinese. I was a newspaper editor: bring me any headline and we will take it apart.' },
    lang: 'zh-CN',
    exhibits: [
      { name: 'the two scripts', text: 'Chinese is printed in two forms. Simplified characters, with fewer strokes, became standard in mainland China in the 1950s and are used in Singapore too; traditional ones are used in Taiwan, Hong Kong and Macau. “Horse” is 马 in one, 馬 in the other.' },
      { name: 'the red couplets', text: 'At the Lunar New Year, families paste matching lines of verse on red paper down both sides of the door. The character 福, “good fortune,” is often hung upside down, because “upside down” (dào) sounds just like “arrives” (dào).' },
      { name: 'the tea set', text: 'When someone fills your cup, tap two bent fingers on the table: it says “thank you” without stopping the talk. The custom is strongest in southern China. And a careful host never leaves the teapot’s spout pointing at a guest.' },
    ],
    people: [
      { name: 'Mrs. Qiu', title: 'the teahouse host', woman: true, at: 1, lines: [
        '请坐，请喝茶。 Qǐng zuò, qǐng hē chá. (Please sit. Please have some tea.)',
        '您去过中国吗？ Nín qùguo Zhōngguó ma? (Have you ever been to China?)',
        '您的中文说得真好！ Nín de Zhōngwén shuō de zhēn hǎo! (Your Chinese is really good!)',
      ] },
      { name: 'Old Zhang', title: 'the newspaper reader', woman: false, at: 2, lines: [
        '今天的报纸，你看了吗？ Jīntiān de bàozhǐ, nǐ kàn le ma? (Have you read today’s paper?)',
        '我觉得这条新闻很有意思。 Wǒ juéde zhè tiáo xīnwén hěn yǒu yìsi. (I think this news story is very interesting.)',
        '不认识的字，可以查字典。 Bú rènshi de zì, kěyǐ chá zìdiǎn. (You can look up characters you don’t know in a dictionary.)',
      ] },
    ],
  },

  // ---- Korean ----
  namgung: {
    name: 'the Hangul Room',
    hall: 'korean',
    floor: 0,
    lab: 'language',
    labNote: 'A tray of big wooden hangul letter blocks to stack into syllables beside a reading buddy, and a street snack cart under an orange awning with steaming rice cakes and a price board.',
    stations: ['the demonstration table', 'the letter blocks', 'the snack cart'],
    teacher: { name: 'Professor Soyeon Namgung', short: 'Professor Namgung', woman: true, subject: 'Korean',
      about: 'Teaches the first four Korean classes, from hangul to getting across town. Taught first graders to read before she taught adults, and still hands out a sticker for a perfect syllable block.',
      hello: 'I teach your first Korean, starting with hangul. You will read your first word today. I used to teach first graders, and yes, I still give stickers.' },
    lang: 'ko-KR',
    exhibits: [
      { name: 'the king’s alphabet', text: 'Hangul was designed on purpose. King Sejong introduced it in 1446 so that ordinary people could learn to read, and the book that explains it says a wise person can learn it in a single morning. South Korea keeps Hangul Day every October 9.' },
      { name: 'the mouth shapes', text: 'The consonant letters are drawings of the mouth that makes them. ㄱ is the tongue raised at the back for “g,” ㄴ is the tongue tip touching behind the teeth for “n,” ㅁ is the closed lips for “m,” and ㅅ is a tooth for “s.”' },
      { name: 'the two number lines', text: 'Korean counts with two sets of numbers. The native set (hana, dul, set) counts things, people, hours and years of age; the Chinese-based set (il, i, sam) handles money, dates, minutes and phone numbers. Three o’clock is “se si”; three minutes is “sam bun.”' },
    ],
    people: [
      { name: 'Jihoon', title: 'the reading buddy', woman: false, at: 1, lines: [
        '안녕하세요! 같이 읽어요. Annyeonghaseyo! Gachi ilgeoyo. (Hello! Let’s read together.)',
        'ㅎ, ㅏ, ㄴ — 한! 잘했어요! Hieut, a, nieun — han! Jalhaesseoyo! (H, a, n: “han”! Well done!)',
        '천천히 하세요. 괜찮아요. Cheoncheonhi haseyo. Gwaenchanayo. (Take it slowly. It is all right.)',
      ] },
      { name: 'Auntie Okja', title: 'the snack seller', woman: true, at: 2, lines: [
        '어서 오세요! 뭐 드릴까요? Eoseo oseyo! Mwo deurilkkayo? (Welcome! What can I get you?)',
        '떡볶이 하나에 삼천 원이에요. Tteokbokki hana-e samcheon won-ieyo. (One serving of spicy rice cakes is 3,000 won.)',
        '맛있게 드세요! Masitge deuseyo! (Enjoy your food!)',
      ] },
    ],
  },
  hwangbo: {
    name: 'the Magpie Room',
    hall: 'korean',
    floor: 0,
    lab: 'language',
    labNote: 'A low dinner table set with rice, soup and many small side dishes where a grandmother presides, and a shelf of comics and newspapers with a phone showing text messages, a fan browsing.',
    stations: ['the demonstration table', 'the dinner table', 'the comics shelf'],
    teacher: { name: 'Professor Taesik Hwangbo', short: 'Professor Hwangbo', woman: false, subject: 'Korean',
      about: 'Teaches the upper Korean classes: telling stories, opinions and plans, reading real texts, and the speech levels. Wrote subtitles for television dramas, and can name the exact line where two characters stop being formal.',
      hello: 'I teach stories, opinions, real reading and the speech levels. I used to write subtitles for dramas, so yes, we will study a few good scenes.' },
    lang: 'ko-KR',
    exhibits: [
      { name: 'the magpie and the tiger', text: 'In Korean folk paintings a magpie chatters down at a tiger from a pine tree. The magpie is the bird of good news: people say that when one calls in the morning, a welcome guest is on the way.' },
      { name: 'the age question', text: 'Korean verb endings change with the listener’s age and rank, so people often ask how old you are soon after meeting. By tradition a baby is one year old at birth and everyone gains a year on New Year’s Day; since 2023 the law counts age the international way.' },
      { name: 'the spoon and chopsticks', text: 'At a Korean table the oldest person lifts the spoon first, and everyone else waits. Rice and soup are eaten with the spoon and side dishes with the chopsticks, and the rice bowl stays on the table instead of being lifted to the mouth.' },
    ],
    people: [
      { name: 'Grandmother Bok', title: 'the grandmother at dinner', woman: true, at: 1, lines: [
        '어서 와요. 많이 먹어요. Eoseo wayo. Mani meogeoyo. (Come in. Eat plenty.)',
        '밥 먹었어요? 더 줄까요? Bap meogeosseoyo? Deo julkkayo? (Have you eaten? Shall I give you more?)',
        '어른이 먼저 수저를 드는 거예요. Eoreuni meonjeo sujeoreul deuneun geoyeyo. (The eldest lifts the spoon first, you see.)',
      ] },
      { name: 'Minji', title: 'the comics fan', woman: true, at: 2, lines: [
        '이 웹툰 봤어요? 진짜 재미있어요! I weptun bwasseoyo? Jinjja jaemiisseoyo! (Have you seen this webtoon? It is really fun!)',
        '“ㅋㅋ”는 웃음소리예요. “Keukeu”-neun useumsoriyeyo. (“ㅋㅋ” is the sound of laughing.)',
        '우리 말 놓을까요? Uri mal noeulkkayo? (Shall we drop the formal speech?)',
      ] },
    ],
  },

  // ---- Hindi ----
  bhatnagar: {
    name: 'the Garland Room',
    hall: 'hindi',
    floor: 0,
    lab: 'language',
    labNote: 'Letters strung like a garland over the board; a bench of writing slates and a tray of rice flour for tracing letters beside a helper, and a chai stall with a kettle, clay cups and a seller.',
    stations: ['the demonstration table', 'the writing slates', 'the chai stall'],
    teacher: { name: 'Professor Kavita Bhatnagar', short: 'Professor Bhatnagar', woman: true, subject: 'Hindi',
      about: 'Teaches the first four Hindi classes, from the first letter of Devanagari to bargaining for a ride. Learned her letters from a grandmother who drew them in a tray of rice flour, and teaches them the same way.',
      hello: 'I teach your first Hindi, letter by letter. My grandmother taught me to write in a tray of rice flour. There is a tray by the slates. Try it.' },
    lang: 'hi-IN',
    exhibits: [
      { name: 'the garland of letters', text: 'The Hindi alphabet is called the varnamala, the “garland of letters,” and it is strung in a logical order: the consonants run from sounds made at the back of the mouth to sounds made at the lips. Grammarians set that order more than 2,000 years ago.' },
      { name: 'the hanging line', text: 'Devanagari letters hang from a line along the top, like washing on a rope. You write the letters of a word first and draw the line across them last. There are no capital letters at all.' },
      { name: 'the clay cups', text: 'Tea at Indian stalls and railway platforms was long served in a kulhar, a small cup of unglazed clay that is used once and then returned to the earth. Many people say the clay gives the chai its taste.' },
    ],
    people: [
      { name: 'Meenu', title: 'the letter helper', woman: true, at: 1, lines: [
        'नमस्ते! आइए, लिखते हैं। Namaste! Āiye, likhte haiṅ. (Hello! Come, let’s write.)',
        'यह “क” है। क से कमल। Yah “ka” hai. Ka se kamal. (This is “ka.” Ka is for “kamal,” the lotus.)',
        'बहुत अच्छा! शाबाश! Bahut acchā! Shābāsh! (Very good! Well done!)',
      ] },
      { name: 'Raju', title: 'the chai seller', woman: false, at: 2, lines: [
        'चाय! गरम चाय! Chāy! Garam chāy! (Tea! Hot tea!)',
        'आपको कितनी चाय चाहिए? Āpko kitnī chāy chāhiye? (How many teas do you need?)',
        'दस रुपये। धन्यवाद, फिर आइए! Das rupaye. Dhanyavād, phir āiye! (Ten rupees. Thank you, come again!)',
      ] },
    ],
  },
  awasthi: {
    name: 'the Peacock Room',
    hall: 'hindi',
    floor: 0,
    lab: 'language',
    labNote: 'A wide wooden swing seat on chains where an aunt sits with a tray of tea and sweets, and a wall of hand-painted film posters and newspapers with a poster painter at work.',
    stations: ['the demonstration table', 'the courtyard swing', 'the film posters'],
    teacher: { name: 'Professor Raghav Awasthi', short: 'Professor Awasthi', woman: false, subject: 'Hindi',
      about: 'Teaches the upper Hindi classes: telling stories, opinions and plans, reading real texts, and the levels of respect. Grew up on film songs and radio plays, and can sing the grammar point of almost any lesson.',
      hello: 'I teach stories, opinions, real reading and respect in Hindi. I grew up on film songs, and I warn you: there is a song for every grammar rule.' },
    lang: 'hi-IN',
    exhibits: [
      { name: 'the twin languages', text: 'In everyday speech, Hindi and Urdu are very close: the grammar and the common words are the same. They part in writing — Devanagari for Hindi, an Arabic-based script for Urdu — and in formal words, from Sanskrit or from Persian and Arabic.' },
      { name: 'the peacock', text: 'The peacock is India’s national bird, and it dances when the monsoon clouds gather. In Hindi poems and film songs the rainy month of sāvan is the season of swings, of singing, and of missing someone far away.' },
      { name: 'the hand-painted poster', text: 'For decades, Hindi film posters were painted by hand on huge canvases. The films are famous for their songs: a film usually stops for several, and many were radio hits before it opened. Learners often pick up first phrases by singing along.' },
    ],
    people: [
      { name: 'Sarla Aunty', title: 'the aunt on the swing', woman: true, at: 1, lines: [
        'आओ बेटा, बैठो। चाय पियोगे? Āo beṭā, baiṭho. Chāy piyoge? (Come, dear, sit. Will you have some tea?)',
        'तुम्हारे माता-पिता कैसे हैं? Tumhāre mātā-pitā kaise haiṅ? (How are your mother and father?)',
        'एक और लो, शरमाओ मत! Ek aur lo, sharmāo mat! (Take one more, don’t be shy!)',
      ] },
      { name: 'Imran', title: 'the poster painter', woman: false, at: 2, lines: [
        'यह फ़िल्म मैंने दस बार देखी है। Yah film maiṅne das bār dekhī hai. (I have seen this film ten times.)',
        'मुझे लगता है कि पुराने गाने सबसे अच्छे हैं। Mujhe lagtā hai ki purāne gāne sabse acche haiṅ. (I think the old songs are the best.)',
        'पोस्टर पढ़िए: नाम ऊपर, तारीख़ नीचे। Posṭar paṛhiye: nām ūpar, tārīkh nīche. (Read the poster: the name on top, the date below.)',
      ] },
    ],
  },

  // ---- Arabic (Modern Standard Arabic) ----
  sabbagh: {
    name: 'the Alif Room',
    hall: 'arabic',
    floor: 0,
    lab: 'language',
    labNote: 'A desk of reed pens, ink and lined practice sheets beside a young calligrapher, and a market stall of spices, dates and coffee beans with brass scales and a merchant.',
    stations: ['the demonstration table', 'the reed pen desk', 'the spice stall'],
    teacher: { name: 'Professor Rania Sabbagh', short: 'Professor Sabbagh', woman: true, subject: 'Arabic',
      about: 'Teaches the first four Arabic classes, from the first letter to asking the way. The daughter of a sign painter, she learned her letters from shop fronts and still corrects her own handwriting.',
      hello: 'I teach your first Arabic: the letters, the greetings, the market. My father painted shop signs, so I care about a well-made letter. So will you.' },
    lang: 'ar-SA',
    exhibits: [
      { name: 'the reed pen', text: 'Arabic calligraphy is written with a qalam, a dried reed cut to a slanted tip. In the classic system the first letter, alif, is a set number of pen-dots tall, and every other letter is sized from it. That is why a good page looks so even.' },
      { name: 'the alphabet wheel', text: 'Arabic has 28 letters, written right to left, with no capitals. Most letters join their neighbors and change shape at the start, middle and end of a word, but six of them never join the letter that follows.' },
      { name: 'the borrowed words', text: 'English took hundreds of words from Arabic, many by way of Spanish and Italian: sugar, coffee, cotton, lemon, algebra, zero, magazine, alcohol. “Algorithm” is the worn-down name of al-Khwarizmi, a mathematician who wrote in Arabic.' },
    ],
    people: [
      { name: 'Yasmin', title: 'the young calligrapher', woman: true, at: 1, lines: [
        'مَرْحَبًا! هَيَّا نَكْتُب.\u200f Marḥaban! Hayyā naktub. (Hello! Let’s write.)',
        'مِنَ اليَمِينِ إِلَى اليَسَار.\u200f Mina l-yamīni ilā l-yasār. (From the right to the left.)',
        'مُمْتَاز! خَطُّكَ جَمِيل.\u200f Mumtāz! Khaṭṭuka jamīl. (Excellent! Your handwriting is beautiful.)',
      ] },
      { name: 'Abu Karim', title: 'the spice merchant', woman: false, at: 2, lines: [
        'أَهْلًا وَسَهْلًا! تَفَضَّلْ.\u200f Ahlan wa-sahlan! Tafaḍḍal. (Welcome! Please, come in.)',
        'هَذَا زَعْفَرَان، وَهَذِهِ قَهْوَة.\u200f Hādhā zaʿfarān, wa-hādhihi qahwa. (This is saffron, and this is coffee.)',
        'بِكَمْ؟ بِخَمْسَةِ دَنَانِير فَقَط!\u200f Bikam? Bi-khamsati danānīr faqaṭ! (How much? Only five dinars!)',
      ] },
    ],
  },
  zaytoun: {
    name: 'the Majlis Room',
    hall: 'arabic',
    floor: 0,
    lab: 'language',
    labNote: 'Cushioned benches along three walls around a brass tray with a long-spouted coffee pot, tiny cups and dates, tended by a host; and a newsstand of papers and magazines with its seller.',
    stations: ['the demonstration table', 'the coffee corner', 'the newsstand'],
    teacher: { name: 'Professor Idris Zaytoun', short: 'Professor Zaytoun', woman: false, subject: 'Arabic',
      about: 'Teaches the upper Arabic classes: telling stories, opinions and plans, reading real texts, and the spoken dialects beside the written language. Read the evening news on the radio for years, in a voice shopkeepers still recognize.',
      hello: 'I teach stories, opinions, real reading and how people really talk. I read the radio news for years. Now I get to hear you read it. Much better.' },
    lang: 'ar-SA',
    exhibits: [
      { name: 'the coffee pot', text: 'A majlis is the sitting room where guests are received, and it runs on coffee. The host pours a little cardamom coffee from the long-spouted dallah into a tiny cup, and keeps refilling it until you tilt the cup from side to side to say “enough.”' },
      { name: 'the map of dialects', text: 'Formal Arabic is nearly the same in every Arab country: it is the language of news, books and speeches. At home people speak their own dialect — Egyptian, Levantine, Gulf, Moroccan and more — and “How are you?” comes out differently in each.' },
      { name: 'the root tree', text: 'Most Arabic words grow from a root of three consonants. From k-t-b, the idea of writing, come kitāb (book), kātib (writer), maktab (office) and maktaba (library). Learn one root and you can guess a whole family of words.' },
    ],
    people: [
      { name: 'Umm Khalil', title: 'the coffee host', woman: true, at: 1, lines: [
        'تفضّل، اشرب قهوة. البيت بيتك.\u200f Tafaḍḍal, ishrab qahwa. Al-bayt baytak. (Please, have some coffee. Our home is your home.)',
        'من أين أنت؟ وكيف وجدت مدينتنا؟ Min ayna anta? Wa-kayfa wajadta madīnatanā? (Where are you from? And how do you find our city?)',
        'ما شاء الله! لغتك العربية ممتازة.\u200f Mā shā’a llāh! Lughatuka l-ʿarabiyya mumtāza. (How wonderful! Your Arabic is excellent.)',
      ] },
      { name: 'Samir', title: 'the news seller', woman: false, at: 2, lines: [
        'هل قرأت جريدة اليوم؟ Hal qara’ta jarīdat al-yawm? (Have you read today’s paper?)',
        'في رأيي، هذا المقال هو الأفضل.\u200f Fī ra’yī, hādhā l-maqāl huwa l-afḍal. (In my opinion, this article is the best one.)',
        'سأحفظ لك نسخة غدًا، إن شاء الله.\u200f Sa-aḥfaẓu laka nuskha ghadan, in shā’a llāh. (I will keep you a copy tomorrow, God willing.)',
      ] },
    ],
  },

  // ---- Russian ----
  ryabinina: {
    name: 'the Azbuka Room',
    hall: 'russian',
    floor: 0,
    lab: 'language',
    labNote: 'A table of painted wooden alphabet blocks with a girl sorting them into words, and a market kiosk with bread, jars of pickles and honey and price tags behind its little window.',
    stations: ['the demonstration table', 'the alphabet blocks', 'the market kiosk'],
    teacher: { name: 'Professor Vera Ryabinina', short: 'Professor Ryabinina', woman: true, subject: 'Russian',
      about: 'Teaches the first four Russian classes, from the alphabet to finding the right platform. Worked as a conductor on long-distance trains before she taught, and learned patience from passengers and timetables alike.',
      hello: 'I teach your first Russian, from the alphabet up. I was a train conductor once, so I will get you to the right platform, in both senses.' },
    lang: 'ru-RU',
    exhibits: [
      { name: 'the alphabet poster', text: 'Russian has 33 letters. A few look and sound like English ones (А, К, М, О, Т); others look familiar but fool you (В is “v,” Н is “n,” Р is “r,” С is “s”). Russians call the alphabet the azbuka, after the old names of its first two letters, az and buki.' },
      { name: 'the nesting dolls', text: 'The matryoshka, a set of wooden dolls nested one inside another, feels ancient but is not: the first was carved and painted near Moscow in 1890. Its name is a pet form of Matryona, a common village name of the time.' },
      { name: 'the metro map', text: 'The Moscow Metro opened in 1935, and many of its stations were built like palaces, with marble, mosaics and chandeliers. On most lines a man’s voice announces the stops on trains heading into the center, and a woman’s voice on trains heading out.' },
    ],
    people: [
      { name: 'Dasha', title: 'the alphabet helper', woman: true, at: 1, lines: [
        'Привет! Давай почитаем вместе. Privet! Davay pochitayem vmeste. (Hi! Let’s read together.)',
        'Это буква «Ж», как в слове «жук». Eto bukva “Zh,” kak v slove “zhuk.” (This is the letter “Zh,” as in “zhuk,” a beetle.)',
        'Молодец! Очень хорошо. Molodets! Ochen’ khorosho. (Well done! Very good.)',
      ] },
      { name: 'Aunt Zina', title: 'the kiosk keeper', woman: true, at: 2, lines: [
        'Здравствуйте! Что вы хотите? Zdravstvuyte! Chto vy khotite? (Hello! What would you like?)',
        'Хлеб стоит пятьдесят рублей. Khleb stoit pyat’desyat rubley. (The bread costs fifty rubles.)',
        'Вот, пожалуйста. Приходите ещё! Vot, pozhaluysta. Prikhodite yeshchyo! (Here you are. Come again!)',
      ] },
    ],
  },
  skvortsov: {
    name: 'the Samovar Room',
    hall: 'russian',
    floor: 0,
    lab: 'language',
    labNote: 'A table with a steaming brass samovar, tea glasses in metal holders and jam, kept by a hostess; and a mock sleeper-train compartment with two bunks, a window and a talkative passenger.',
    stations: ['the demonstration table', 'the samovar table', 'the train compartment'],
    teacher: { name: 'Professor Arkady Skvortsov', short: 'Professor Skvortsov', woman: false, subject: 'Russian',
      about: 'Teaches the upper Russian classes: telling stories, opinions and plans, reading real texts, and the manners of conversation. A translator of poetry who holds that any grammar rule goes down easier with a line of verse and a glass of tea.',
      hello: 'I teach stories, opinions, real reading and conversation. I translate poetry, so expect a poem now and then, and tea. There is always tea.' },
    lang: 'ru-RU',
    exhibits: [
      { name: 'the samovar', text: 'A samovar, or “self-boiler,” is a metal urn that heats water with a pipe of hot coals through its middle. A small pot of very strong tea sits on top: you pour a little into your glass and thin it with hot water from the samovar’s tap.' },
      { name: 'the name card', text: 'A full Russian name has three parts: a given name, a patronymic made from the father’s name, and a family name. Anna, daughter of Sergei, is Anna Sergeyevna — and that pair of names, not “Mrs.,” is the polite way to address her.' },
      { name: 'the tea glass holder', text: 'On Russian long-distance trains, tea comes in a glass set in a metal holder with a handle: a podstakannik, literally an “under-the-glass.” It has ridden the rails for well over a hundred years, and conductors still bring tea in it today.' },
    ],
    people: [
      { name: 'Lyudmila Petrovna', title: 'the hostess at the samovar', woman: true, at: 1, lines: [
        'Проходите, садитесь! Чай будете? Prokhodite, sadites’! Chay budete? (Come in, sit down! Will you have tea?)',
        'Берите варенье, не стесняйтесь. Berite varen’ye, ne stesnyaytes’. (Take some jam, don’t be shy.)',
        'Расскажите, откуда вы приехали? Rasskazhite, otkuda vy priyekhali? (Tell me, where have you come from?)',
      ] },
      { name: 'Kostya', title: 'the fellow passenger', woman: false, at: 2, lines: [
        'Далеко едете? Я — до самого конца. Daleko yedete? Ya — do samogo kontsa. (Going far? I am riding to the very end.)',
        'Давайте перейдём на «ты»? Davayte pereydyom na “ty”? (Shall we switch to the friendly “you”?)',
        'По-моему, в поезде чай вкуснее. Po-moyemu, v poyezde chay vkusneye. (If you ask me, tea tastes better on a train.)',
      ] },
    ],
  },
};

// Eight classes a language, each needing the one before. `outline` is a
// class's four lessons, by title: no two classes cover the same ground.
export const CLASSES = [
  // ---- Japanese: hiragana (101), katakana (102), the first kanji (103) ----
  {
    id: 'jpn101', code: 'JPN 101', title: 'First Words & Hiragana', level: 'basic', room: 'mizushima', needs: [],
    blurb: 'Your first Japanese class. You learn hiragana, the 46 letters every Japanese sentence leans on, and the set phrases for greeting, thanking, apologizing and saying who you are.',
    learn: ['Read and write all 46 hiragana, with their marks and blends', 'Greet people by time of day, thank them and apologize', 'Introduce yourself with “… desu” and ask with “… desu ka?”', 'Hear and say long vowels and doubled consonants'],
    world: 'Hiragana unlocks every textbook, sign and menu that follows, and a dozen polite phrases carry you through a first day in Japan.',
    outline: ['Greetings by time of day, and the five vowel sounds', 'Hiragana: the first 46 letters, row by row', 'Hiragana marks, small letters and long sounds', 'Introducing yourself: “Watashi wa … desu”'],
  },
  {
    id: 'jpn102', code: 'JPN 102', title: 'Everyday Life & Katakana', level: 'basic', room: 'mizushima', needs: ['jpn101'],
    blurb: 'Katakana, the second alphabet, used for borrowed words like “kōhī” (coffee) and for foreign names, yours included. Then the verbs of an ordinary day, clock times, and saying what you like.',
    learn: ['Read and write katakana, and spell your own name in it', 'Describe your day with -masu verbs and the particles o, ni and de', 'Tell time and name the days of the week', 'Say what you like, and describe things with adjectives'],
    world: 'Menus, shop signs and product names are full of katakana. With daily verbs and clock times you can make plans and talk about your life.',
    outline: ['Katakana: the letters for borrowed words and names', 'Your day in verbs: -masu, -masen and the particle “o”', 'Clock times and days: “nanji”, “ni”, “kara … made”', 'Describing and liking: “oishii”, “kirei”, “suki desu”'],
  },
  {
    id: 'jpn103', code: 'JPN 103', title: 'Getting Things Done & First Kanji', level: 'basic', room: 'mizushima', needs: ['jpn102'],
    blurb: 'Shopping, ordering and asking for things: numbers and prices in yen, “this one, please,” and counting objects. You also meet your first kanji: the numbers, the days of the week, and the signs on every price tag.',
    learn: ['Count to 10,000, and ask and understand prices', 'Point things out with kore, sore, are and ask for them with “… o kudasai”', 'Order a meal and count items with hitotsu, futatsu …', 'Read and write about 30 basic kanji in the right stroke order'],
    world: 'You can walk into a shop or a restaurant in Japan, ask what something costs, order, and pay, reading the prices as you go.',
    outline: ['Numbers, yen and “Ikura desu ka?” (How much is it?)', 'This and that: kore, sore, are and “… o kudasai”', 'Ordering a meal and counting: hitotsu, futatsu, mittsu', 'First kanji: 一 二 三, 円, 日 月 火 水 木 金 土, 人 大 小'],
  },
  {
    id: 'jpn104', code: 'JPN 104', title: 'Getting Around in Japanese', level: 'basic', room: 'mizushima', needs: ['jpn103'],
    blurb: 'Finding your way: saying where things are, asking for and following directions, and riding trains and buses. You learn the te-form for polite requests, and the kanji on station signs.',
    learn: ['Say where things and people are with arimasu, imasu and position words', 'Ask the way and follow directions', 'Buy a ticket and talk through a train trip with a transfer', 'Read station kanji such as 駅, 入口, 出口, 北, 南, 東 and 西'],
    world: 'Japan runs on trains. With these phrases and a few dozen sign kanji you can cross a city on your own, and ask for help politely when you are lost.',
    outline: ['Where things are: “arimasu”, “imasu” and position words', 'Asking the way: “massugu”, “migi”, “hidari”, “-te kudasai”', 'Trains and buses: tickets, platforms and transfers', 'Station kanji: 駅, 入口, 出口, 北 南 東 西'],
  },
  {
    id: 'jpn201', code: 'JPN 201', title: 'Telling Stories in Japanese (the past)', level: 'intermediate', room: 'tsukamoto', needs: ['jpn104'],
    blurb: 'Talk about what happened: the past tense of verbs and adjectives, linking events with the te-form, giving reasons, and the casual “plain” forms friends use, which all later grammar is built on.',
    learn: ['Tell what you did with -mashita, and how it was with -katta desu', 'Link actions in order with the te-form and “sorekara”', 'Give reasons with “kara” and “node”', 'Use the plain past to say “I have done …” (… ta koto ga arimasu)'],
    world: 'Most real conversation is small stories: your weekend, your trip, your day. This is the class that lets you tell them.',
    outline: ['What you did: “-mashita”, “-masen deshita”, “deshita”', 'How it was: past adjectives (“tanoshikatta desu”)', 'Linking events: the te-form, “sorekara” and “kara”', 'Plain forms, and “… ta koto ga arimasu” (I have done …)'],
  },
  {
    id: 'jpn202', code: 'JPN 202', title: 'Opinions & Plans in Japanese', level: 'intermediate', room: 'tsukamoto', needs: ['jpn201'],
    blurb: 'Say what you want, think and intend: “-tai” for wishes, polite invitations, “to omoimasu” for opinions, comparisons, and “tsumori” and “-tara” for plans and ifs.',
    learn: ['Say what you want to do, and invite someone politely', 'Give an opinion with “… to omoimasu” and back it with a reason', 'Compare two things, and name the best of three', 'Talk about plans and conditions with “tsumori” and “-tara”'],
    world: 'Making plans with friends, choosing between two options at work, saying what you think without sounding blunt: everyday adult conversation.',
    outline: ['Wishes and invitations: “-tai desu”, “-masen ka”, “-mashō”', 'What you think: plain form + “to omoimasu”', 'Comparing: “yori”, “no hō ga” and “ichiban”', 'Plans and ifs: “tsumori desu”, “yotei” and “-tara”'],
  },
  {
    id: 'jpn301', code: 'JPN 301', title: 'Reading Real Japanese', level: 'advanced', room: 'tsukamoto', needs: ['jpn202'],
    blurb: 'Read Japanese as it is really printed: how kanji are built and why each has several readings, the long noun-describing clauses of written style, and real menus, notices, messages and a short news story.',
    learn: ['Break an unknown kanji into its parts and guess at its meaning', 'Untangle a long sentence by finding the clause that describes a noun', 'Read real menus, signs and notices', 'Work through a short news story with a dictionary'],
    world: 'Reading is how your Japanese keeps growing after class ends: news, comics, messages from friends, and the notices taped to a station wall.',
    outline: ['How kanji work: radicals, two readings and okurigana', 'Long sentences: clauses that describe a noun', 'Menus, signs and notices as they are really printed', 'A short news story, with a dictionary at your side'],
  },
  {
    id: 'jpn302', code: 'JPN 302', title: 'Japanese Conversation & Culture', level: 'advanced', room: 'tsukamoto', needs: ['jpn301'],
    blurb: 'The three levels of Japanese politeness — casual, polite, and the honorific keigo of shops and offices — and the habits that make a conversation flow: giving and receiving, soft refusals, and showing that you are listening.',
    learn: ['Switch among casual, polite and honorific speech to fit the person', 'Understand the keigo you hear in shops, on the phone and at work', 'Talk about favors with ageru, kureru and morau', 'Refuse softly, and keep a conversation going with aizuchi'],
    world: 'In Japanese, how you say it is half of what you say. It is the difference between being understood and being welcome, in a home, an interview or an office.',
    outline: ['Three levels of politeness: casual, polite and keigo', 'Keigo you will hear in shops, on the phone and at work', 'Giving and receiving: “ageru”, “kureru”, “morau”', 'Keeping it smooth: aizuchi, soft refusals and “ne”'],
  },

  // ---- Chinese (Mandarin): pinyin and the four tones (101), characters and radicals from 102 ----
  {
    id: 'chin101', code: 'CHIN 101', title: 'First Words, Pinyin & the Four Tones', level: 'basic', room: 'ouyang', needs: [],
    blurb: 'Your first Mandarin class. You train your ear and voice on the four tones, learn pinyin — the official way to spell Chinese sounds in Latin letters — and say your first greetings and sentences.',
    learn: ['Hear and say the four tones and the neutral tone', 'Read any syllable written in pinyin, including q, x, zh and ü', 'Greet, thank and introduce yourself', 'Ask yes-or-no questions with “ma”, and answer “shì” or “bú shì”'],
    world: 'Tones are the part of Chinese that learners most often skip and most regret. Pinyin is also how you will type Chinese on any phone or computer.',
    outline: ['The four tones and the neutral tone: mā, má, mǎ, mà, ma', 'Pinyin: every sound of Mandarin, and the tricky ones', 'Greetings and tone changes: “nǐ hǎo”, “bú kèqi”', 'First sentences: “Wǒ shì …”, “Wǒ jiào …”, “… ma?”'],
  },
  {
    id: 'chin102', code: 'CHIN 102', title: 'Everyday Life & First Characters', level: 'basic', room: 'ouyang', needs: ['chin101'],
    blurb: 'Your first Chinese characters, and how they are built from strokes, meaning parts called radicals, and sound parts. With them: family, having and not having, numbers, dates, and your daily routine.',
    learn: ['Write about 40 basic characters in the right stroke order', 'Spot a radical and say what kind of meaning it hints at', 'Talk about your family with 有 and 没有 and the measure word 个', 'Say numbers, dates and times, and describe your day in the right word order'],
    world: 'Characters stop being pictures to memorize once you see their parts. From here on, every new one you meet is made of pieces you already know.',
    outline: ['First characters: 一 二 三, 人, 口, 日, 月 and stroke order', 'How characters are built: 女 + 子 = 好, and what 氵 means', 'Family and having: 有, 没有 and the measure word 个', 'Numbers, dates and your day: time comes before the verb'],
  },
  {
    id: 'chin103', code: 'CHIN 103', title: 'Getting Things Done in Chinese', level: 'basic', room: 'ouyang', needs: ['chin102'],
    blurb: 'Ordering, shopping and asking for help: saying what you want, the measure words Chinese needs for counting anything, prices and friendly bargaining, and questions that get a clear yes or no.',
    learn: ['Order food and drinks with 我要 and 请', 'Count things with the right measure word: 个, 杯, 瓶, 碗, 本, 张', 'Ask a price, understand the answer and bargain politely', 'Ask for help with 请问, 可以 … 吗? and A-not-A questions'],
    world: 'Restaurants, markets, shops and ticket windows: this is the Chinese that gets you fed, supplied and helped.',
    outline: ['Wanting and ordering: 我要, 我想 and 请 at a restaurant', 'Measure words: 个, 杯, 瓶, 碗, 本, 张', 'Money and bargaining: 多少钱?, 块 and 太贵了', 'Asking for help: 请问, 可以吗? and A-not-A questions'],
  },
  {
    id: 'chin104', code: 'CHIN 104', title: 'Getting Around in Chinese', level: 'basic', room: 'ouyang', needs: ['chin103'],
    blurb: 'Places and directions: saying where things are with 在, asking the way, taking the subway, a bus, a taxi or a high-speed train, and reading the characters on the signs you will depend on.',
    learn: ['Say where something is with 在 and location words', 'Ask the way and follow directions', 'Talk about a trip: how you go, from where to where, and how long it takes', 'Read key signs: 出口, 入口, 地铁站, 东, 南, 西, 北'],
    world: 'In a Chinese city you can ride the subway, direct a taxi driver and find the right exit without pointing at a phone.',
    outline: ['Where is it? 在, 哪儿 and 上, 下, 里, 旁边', 'Asking the way: 怎么走?, 往前走, 左拐, 右拐', 'Subway, bus, taxi and train: 坐, 从 … 到 …, 多长时间', 'Signs you must read: 出口, 入口, 地铁站, 东 南 西 北'],
  },
  {
    id: 'chin201', code: 'CHIN 201', title: 'Telling Stories in Chinese (the past)', level: 'intermediate', room: 'shangguan', needs: ['chin104'],
    blurb: 'Chinese verbs never change for tense. You learn how the language shows time instead: time words, 了 for a finished action, 过 for experience, the 是 … 的 pattern for details, and words that put events in order.',
    learn: ['Tell what happened using time words and 了', 'Talk about experience with 过, and say what you did not do with 没', 'Give the when, where and how of a past event with 是 … 的', 'Tell a story in order with 先, 然后, 以后 and … 的时候'],
    world: 'Your weekend, your trip, how you met someone: stories are how people get to know you, and 了 is one of the most-used words in the language.',
    outline: ['No past tense: time words, and 了 for a finished action', 'Have you ever? 过 for experience, 没 for “did not”', 'When, where and how it happened: the 是 … 的 pattern', 'Telling it in order: 先, 然后, 以后, … 的时候'],
  },
  {
    id: 'chin202', code: 'CHIN 202', title: 'Opinions & Plans in Chinese', level: 'intermediate', room: 'shangguan', needs: ['chin201'],
    blurb: 'Say what you think and what you mean to do: 我觉得 for opinions, “because … so …” and “although … but …”, comparing with 比, the future with 要, 会 and 打算, and “if … then …”.',
    learn: ['Give an opinion and a reason with 我觉得 and 因为 … 所以 …', 'Compare two things with 比 and 跟 … 一样', 'Talk about plans and predictions with 要, 会 and 打算', 'Set a condition with 如果 … 就 …, and fix plans with a friend'],
    world: 'Agreeing, disagreeing, weighing two options and fixing a time to meet: the working conversation of friendships, classes and offices.',
    outline: ['I think: 我觉得, 因为 … 所以 …, 虽然 … 但是 …', 'Comparing: A 比 B, 跟 … 一样, 最', 'Plans and the future: 要, 会, 打算', 'If … then …: 如果 … 就 …, and fixing plans with a friend'],
  },
  {
    id: 'chin301', code: 'CHIN 301', title: 'Reading Real Chinese', level: 'advanced', room: 'shangguan', needs: ['chin202'],
    blurb: 'Read Chinese as it is printed, with no pinyin and no spaces: how to attack a character you have never seen, how to find where words begin and end, and real menus, tickets, messages and a short news story.',
    learn: ['Guess at an unknown character from its meaning part and sound part', 'Split a line of characters into words', 'Read real menus, tickets and signs', 'Work through text messages and a short news story with a dictionary'],
    world: 'Most characters are built from a meaning hint and a sound hint. Once you read by parts and by words, real Chinese opens up and keeps teaching you.',
    outline: ['How to read a character you have never seen', 'Words, not characters: finding where each word ends', 'Menus, tickets and signs as they are really printed', 'Text messages and a short news story, with a dictionary'],
  },
  {
    id: 'chin302', code: 'CHIN 302', title: 'Chinese Conversation & Culture', level: 'advanced', room: 'shangguan', needs: ['chin301'],
    blurb: 'How to be polite, warm and tactful in Chinese: 您 and the right titles, softening particles, the manners of a shared meal, and the ideas — face, modesty, lucky and unlucky words — behind what people say.',
    learn: ['Address people properly with 您 and titles like 老师 and 师傅', 'Soften requests and refusals with 吧, 呢 and 不好意思', 'Host or be a guest at a meal: toasts, serving others and who pays', 'Avoid gift and number taboos, and answer a compliment gracefully'],
    world: 'Business in China is done over meals and built on trust. Knowing the manners makes you a welcome guest, a better colleague and a friend.',
    outline: ['Polite Chinese: 您, titles, 请, 麻烦你, 不好意思', 'Softening what you say: 吧, 呢, 啊 and a kind “no”', 'At the table: hosting, toasting and 我请客 (my treat)', 'Face, gifts and lucky numbers: what goes unsaid'],
  },

  // ---- Korean: hangul (101) ----
  {
    id: 'kor101', code: 'KOR 101', title: 'First Words & Hangul', level: 'basic', room: 'namgung', needs: [],
    blurb: 'Your first Korean class. You learn hangul, one of the most logical alphabets in the world — 24 basic letters stacked into syllable blocks — and the polite phrases for meeting people.',
    learn: ['Read and write any hangul syllable block', 'Tell plain, aspirated and tense consonants apart', 'Pronounce final consonants, and link sounds between syllables', 'Greet, thank, apologize and introduce yourself politely'],
    world: 'With hangul you can sound out every sign, menu and song lyric in Korea within days, long before you understand them all.',
    outline: ['Hangul vowels and first consonants: building a block', 'More hangul: strong, tense and combined letters', 'Final consonants (batchim) and how sounds link', 'Greetings, and “저는 … 이에요/예요” (I am …)'],
  },
  {
    id: 'kor102', code: 'KOR 102', title: 'Everyday Life in Korean', level: 'basic', room: 'namgung', needs: ['kor101'],
    blurb: 'The polite everyday style of Korean: present-tense verbs ending in -아요/-어요, the little markers that show each word’s job in the sentence, Korea’s two sets of numbers, and talk about family, time and what you like.',
    learn: ['Use everyday verbs in the polite -아요/-어요 style', 'Mark topic, subject, object and place with 은/는, 이/가, 을/를, 에, 에서', 'Count and tell time with both number systems', 'Talk about family and likes, and say “not” with 안'],
    world: 'This polite style is what you will hear and use most with coworkers, shopkeepers and people you have just met. It is safe almost anywhere.',
    outline: ['Everyday verbs in the polite style: -아요 / -어요', 'Little markers with big jobs: 은/는, 이/가, 을/를, 에, 에서', 'Two sets of numbers, and telling time with both', 'Family, likes and “not”: 있어요, 없어요, 좋아해요, 안'],
  },
  {
    id: 'kor103', code: 'KOR 103', title: 'Getting Things Done in Korean', level: 'basic', room: 'namgung', needs: ['kor102'],
    blurb: 'Buying, ordering and asking: “this, please,” counters for things, people and cups, prices in won — where the numbers get big fast — and the polite request forms that get things done.',
    learn: ['Order and buy with 이거, 그거, 저거 and 주세요', 'Count things with counters such as 개, 명, 잔 and 병', 'Understand and say prices in thousands and ten-thousands of won', 'Ask politely with -(으)세요 and -아/어 주세요, and say what you want to do'],
    world: 'Cafés, convenience stores, markets and restaurants: where a visitor or a new resident uses Korean first and most often.',
    outline: ['This, that and “주세요”: ordering and buying', 'Counting things: 개, 명, 잔, 병 with native numbers', 'Prices in won: 천, 만 and “얼마예요?”', 'Asking politely: -(으)세요, -아/어 주세요, -고 싶어요'],
  },
  {
    id: 'kor104', code: 'KOR 104', title: 'Getting Around in Korean', level: 'basic', room: 'namgung', needs: ['kor103'],
    blurb: 'Where things are and how to get there: location words, giving and following directions, riding the subway, bus and taxi, saying how long a trip takes, and reading the signs in a station.',
    learn: ['Say where something is with 에 있어요 and position words', 'Give and follow directions with -(으)로 가세요', 'Ride the subway, bus and taxi: board, get off and transfer', 'Say from where to where and how long, and read 출구 and 입구'],
    world: 'Korea’s subways and buses are fast, cheap and well signed. This class lets you use them, and tell a taxi driver exactly where to stop.',
    outline: ['Where is it? 어디, 여기, 저기; 위, 아래, 앞, 뒤, 옆', 'Directions: 쭉 가세요, 오른쪽, 왼쪽, -(으)로', 'Subway, bus and taxi: 타요, 내려요, 갈아타요', 'From here to there: 에서 … 까지, 얼마나 걸려요?, signs'],
  },
  {
    id: 'kor201', code: 'KOR 201', title: 'Telling Stories in Korean (the past)', level: 'intermediate', room: 'hwangbo', needs: ['kor104'],
    blurb: 'Talk about what happened: the past tense, the connecting endings that string Korean sentences together, before-after-when, and saying what you have tried or experienced.',
    learn: ['Tell what you did with -았어요/-었어요', 'Join sentences with -고, -아서/어서, 그래서 and 그런데', 'Order events with -기 전에, -(으)ㄴ 후에 and -(으)ㄹ 때', 'Talk about experience with -아/어 봤어요 and -(으)ㄴ 적이 있어요'],
    world: 'Korean storytelling lives in its connectors. Once you can chain events together, you can talk about your day, your trip and your life.',
    outline: ['The past tense: -았어요, -었어요, 했어요', 'Linking events: -고, -아서/어서, 그래서, 그런데', 'Before, after, when: -기 전에, -(으)ㄴ 후에, -(으)ㄹ 때', 'Have you ever? -아/어 봤어요, -(으)ㄴ 적이 있어요'],
  },
  {
    id: 'kor202', code: 'KOR 202', title: 'Opinions & Plans in Korean', level: 'intermediate', room: 'hwangbo', needs: ['kor201'],
    blurb: 'Say what you will do, what you suggest and what you think: the future and promise endings, “shall we?”, giving reasons, the soft “it seems” that Koreans use for opinions, comparing, and “if.”',
    learn: ['Talk about plans and make promises with -(으)ㄹ 거예요 and -(으)ㄹ게요', 'Suggest something with -(으)ㄹ까요? and give a reason with -(으)니까', 'Give an opinion gently with -(으)ㄴ/는 것 같아요, and compare with 보다', 'Set a condition with -(으)면'],
    world: 'Planning a weekend, choosing a restaurant, disagreeing without offense: this is where your Korean starts to sound like you.',
    outline: ['Plans and promises: -(으)ㄹ 거예요, -(으)ㄹ게요, -(으)려고 해요', 'Shall we? -(으)ㄹ까요?, and reasons with -(으)니까', 'I think, it seems: -(으)ㄴ/는 것 같아요; comparing with 보다', 'If and when: -(으)면, and weighing two choices'],
  },
  {
    id: 'kor301', code: 'KOR 301', title: 'Reading Real Korean', level: 'advanced', room: 'hwangbo', needs: ['kor202'],
    blurb: 'Read Korean as Koreans write it: the clauses that pile up before a noun, the Chinese-based word roots behind most formal vocabulary, the plain written style of news and books, and real menus, messages and comics.',
    learn: ['Read long noun-describing clauses with -는, -(으)ㄴ and -(으)ㄹ', 'Guess at new words from common Chinese-based roots', 'Read the plain -다 style used in news and books', 'Read real menus, signs, text messages and a page of a webtoon'],
    world: 'More than half of the Korean dictionary is built from Chinese-based roots. Learn the common ones and news, signs and work documents start to make sense.',
    outline: ['Clauses that describe a noun: -는, -(으)ㄴ, -(으)ㄹ', 'Word roots from Chinese: 학, 생, 국, 인 and guessing words', 'The written style: -다 endings in news and books', 'Menus, signs, text messages (ㅋㅋ, ㅠㅠ) and a webtoon page'],
  },
  {
    id: 'kor302', code: 'KOR 302', title: 'Korean Conversation & Culture', level: 'advanced', room: 'hwangbo', needs: ['kor301'],
    blurb: 'Korean builds respect into its grammar. You learn the three speech levels you will really use, the honorific forms for elders and customers, what to call people, and the manners of age and the table.',
    learn: ['Switch among formal, polite and casual speech levels', 'Honor the person you speak of with -(으)시- and words like 드시다 and 계시다', 'Call people the right thing: 씨, 님, 선배, 언니, 오빠, 형, 누나', 'Follow the customs of age, shared meals and pouring drinks'],
    world: 'Using the wrong level with a boss or an elder is the mistake Koreans notice most. Getting it right earns real warmth, at work and at a family table.',
    outline: ['Three speech levels: -ㅂ니다, -아요/어요 and 반말', 'Honoring people: -(으)시-, 드세요, 계세요, 주무세요', 'What to call people: 씨, 님, 선배, 언니, 오빠, 형, 누나', 'Age and the table: who eats first, pouring drinks, 눈치'],
  },

  // ---- Hindi: Devanagari across 101 and 102 ----
  {
    id: 'hind101', code: 'HIND 101', title: 'First Words & Devanagari', level: 'basic', room: 'bhatnagar', needs: [],
    blurb: 'Your first Hindi class. You learn the Devanagari script — the vowels, the orderly grid of consonants, and the vowel signs that attach to them — along with greetings and saying your name.',
    learn: ['Read and write the Devanagari vowels and consonants', 'Hear and say breathy (aspirated) and tongue-curled (retroflex) sounds', 'Attach vowel signs to any consonant: का, कि, की, कु, के, को', 'Greet people politely and say your name'],
    world: 'Devanagari is written almost exactly as it sounds, so once you know it you can pronounce any Hindi word you see. It is also the script of Marathi, Nepali and Sanskrit.',
    outline: ['Namaste: greetings, “जी” and “मेरा नाम … है”', 'Devanagari vowels, and the line every word hangs from', 'The consonant grid: क ख ग घ and the two kinds of t and d', 'Vowel signs: turning क into का, कि, की, कु, के, को'],
  },
  {
    id: 'hind102', code: 'HIND 102', title: 'Everyday Life & Reading Devanagari', level: 'basic', room: 'bhatnagar', needs: ['hind101'],
    blurb: 'Finish the script — joined letters, nasal marks, and the dotted letters for borrowed sounds — and start making sentences: nouns with gender, “to be,” family and “my,” and the verbs of your daily routine.',
    learn: ['Read whole words with joined letters, nasal marks and the dot below', 'Tell masculine from feminine nouns, and make “to be” agree', 'Talk about your family with मेरा, मेरी, मेरे', 'Describe your daily routine in the habitual present'],
    world: 'You can now read real Hindi signs and labels aloud, and say who you are, who your people are and what you do every day.',
    outline: ['Reading it all: joined letters, nasal marks, the dot below', 'Nouns have gender: लड़का, लड़की, and है / हैं', 'Family and “my”: मेरा, मेरी, मेरे', 'Your day: “मैं चाय पीता हूँ” and verbs that match you'],
  },
  {
    id: 'hind103', code: 'HIND 103', title: 'Getting Things Done in Hindi', level: 'basic', room: 'bhatnagar', needs: ['hind102'],
    blurb: 'Shopping, ordering and asking: “I need …” with मुझे … चाहिए, the polite request forms, Hindi numbers and prices in rupees, and good-humored bargaining at a market.',
    learn: ['Say what you want or need with मुझे … चाहिए', 'Make polite requests: दीजिए, कीजिए, बैठिए', 'Use numbers and understand prices in rupees', 'Order tea and food, and bargain politely'],
    world: 'Markets, tea stalls, shops and rickshaws are where a visitor speaks Hindi first. A polite request in Hindi often earns a smile and a better price.',
    outline: ['I want, I need: “मुझे … चाहिए” and the word को', 'Polite requests: दीजिए, कीजिए, बैठिए', 'Numbers and rupees: “यह कितने का है?”', 'Bargaining and ordering: महँगा, सस्ता, थोड़ा कम कीजिए'],
  },
  {
    id: 'hind104', code: 'HIND 104', title: 'Getting Around in Hindi', level: 'basic', room: 'bhatnagar', needs: ['hind103'],
    blurb: 'Where things are and how to get there: place words, the way Hindi nouns change before words like “in” and “to,” directions, auto-rickshaws and trains, and saying what you are doing right now.',
    learn: ['Say where things are with के पास, के सामने, के ऊपर and others', 'Put nouns in the oblique form before postpositions: कमरे में', 'Give directions, and take an auto-rickshaw, a metro or a train', 'Say what is happening now (“मैं जा रहा हूँ”) and tell time'],
    world: 'You can direct a driver, find a platform and ask the way in any Hindi-speaking city, and read the signs when you get there.',
    outline: ['Where is it? कहाँ, यहाँ, वहाँ, के पास, के सामने', 'Nouns bend before postpositions: कमरा → कमरे में', 'Directions and rides: सीधे जाइए, दाएँ, बाएँ, ऑटो, मेट्रो', 'On the way: “मैं जा रहा हूँ”, clock times, station signs'],
  },
  {
    id: 'hind201', code: 'HIND 201', title: 'Telling Stories in Hindi (the past)', level: 'intermediate', room: 'awasthi', needs: ['hind104'],
    blurb: 'Talk about what happened: “was” and “used to,” verbs of coming and going, and the famous ने rule, where the verb stops agreeing with the doer and agrees with the thing done.',
    learn: ['Describe the past with था, थी, थे, and habits with “used to” forms', 'Tell where you went and came with गया, गई, आया, आई', 'Use ने with verbs like eat, drink, see and do', 'Tell a story in order with फिर, उसके बाद, जब … तब and क्योंकि'],
    world: 'The ने rule is the hardest corner of Hindi grammar and the one that marks a real speaker. After it, you can tell any story you have.',
    outline: ['Was and used to: था, थी, थे, and “खेलता था”', 'I went, she came: गया, गई, आया, आई', 'The ने rule: “मैंने चाय पी” (the verb matches the thing)', 'Telling it in order: फिर, उसके बाद, जब … तब, क्योंकि'],
  },
  {
    id: 'hind202', code: 'HIND 202', title: 'Opinions & Plans in Hindi', level: 'intermediate', room: 'awasthi', needs: ['hind201'],
    blurb: 'Say what you will do, what you want, like and must do, and what you think: the future tense, the “to me” pattern Hindi uses for likes and needs, comparing, and “if” and “maybe.”',
    learn: ['Talk about the future: जाऊँगा, जाएगी, जाएँगे', 'Say what you like, want and have to do: पसंद है, चाहता हूँ, जाना है', 'Give an opinion with मुझे लगता है कि, and compare with से', 'Use अगर … तो, शायद and “shall we?” forms'],
    world: 'Making plans, stating a preference and saying what you think are the daily business of friendship and work, in Hindi as in any language.',
    outline: ['The future: जाऊँगा, जाएगी, जाएँगे', 'Likes, wants and musts: पसंद है, चाहता हूँ, जाना है', 'I think that …: “मुझे लगता है कि”, comparing with से', 'If, maybe and “shall we?”: अगर … तो, शायद, चलें?'],
  },
  {
    id: 'hind301', code: 'HIND 301', title: 'Reading Real Hindi', level: 'advanced', room: 'awasthi', needs: ['hind202'],
    blurb: 'Read Hindi as it appears in the world: its three stocks of vocabulary, the “the one who …” sentence pattern of written style, verbs that come in pairs, and real headlines, posters, menus and messages.',
    learn: ['Recognize Sanskrit-based, Persian-Arabic and English words in a text', 'Read long sentences built on जो … वह …', 'Understand paired verbs like कर लेना, कर देना and आ जाना', 'Read headlines, film posters, menus and Hindi typed in Roman letters'],
    world: 'Newspapers, film credits, shop signs and the messages friends send you — some in Devanagari, many in Roman letters — become things you can read.',
    outline: ['Three word-stocks: Sanskrit, Persian-Arabic and English', 'Long sentences: “जो … वह …” (the one who …)', 'Verbs in pairs: कर लेना, कर देना, आ जाना', 'Headlines, film posters, menus and Roman-letter messages'],
  },
  {
    id: 'hind302', code: 'HIND 302', title: 'Hindi Conversation & Culture', level: 'advanced', room: 'awasthi', needs: ['hind301'],
    blurb: 'Hindi has three words for “you,” and choosing among them is the heart of its manners. You learn respect in grammar and in titles, the customs of hosting and visiting, and how Hindi, Urdu and English mix in daily talk.',
    learn: ['Choose among तू, तुम and आप for the person in front of you', 'Show respect with जी, plural verbs and family titles like भैया and दीदी', 'Be a good guest and host: offering, refusing and insisting', 'Follow speech that mixes Hindi, Urdu and English'],
    world: 'With family elders, coworkers and new friends, the right “you” and the right title matter more than perfect grammar.',
    outline: ['Three words for “you”: तू, तुम, आप, and when each fits', 'Respect in grammar: जी, plural verbs, भैया, दीदी, आंटी', 'Guests, chai and festivals: offering, refusing, insisting', 'Hindi, Urdu and “Hinglish”: how people really mix them'],
  },

  // ---- Arabic (Modern Standard): the letters (101), their joined forms and the short vowels (102) ----
  {
    id: 'arab101', code: 'ARAB 101', title: 'First Words & the Arabic Alphabet', level: 'basic', room: 'sabbagh', needs: [],
    blurb: 'Your first Arabic class. You learn the 28 letters and their sounds, written right to left, the three long vowels, and the greetings and replies that open every conversation in the Arab world.',
    learn: ['Recognize and write all 28 letters in their stand-alone shapes', 'Say the sounds English lacks, such as ح, خ, ع, غ and ق', 'Read simple words using the long vowels ا, و and ي', 'Greet people, answer greetings and say your name'],
    world: 'The same greetings work from Morocco to Iraq, and the same alphabet, with a few added letters, also writes Persian and Urdu.',
    outline: ['Greetings and replies: السلام عليكم, مرحبًا, شكرًا', 'Right to left: the letter families ب ت ث, ج ح خ, د ذ, ر ز', 'The rest of the 28, and sounds from deep in the throat', 'Long vowels ا و ي, and “اسمي …\u200f” (My name is …)'],
  },
  {
    id: 'arab102', code: 'ARAB 102', title: 'Everyday Life & Reading Arabic Script', level: 'basic', room: 'sabbagh', needs: ['arab101'],
    blurb: 'Read real, joined-up Arabic: how each letter changes shape inside a word, the short-vowel marks, and “the.” Then your first sentences — Arabic needs no word for “is” — about yourself, your family and your home.',
    learn: ['Read and write letters in their joined shapes: start, middle and end', 'Use the short-vowel marks, the doubling mark and ال', 'Make sentences with no “is”: أنا طالب, هذا بيت', 'Talk about family with “my” and “your”, masculine and feminine'],
    world: 'Street signs, shop names and labels turn from decoration into words you can sound out. And you can say who you are and who your family is.',
    outline: ['One letter, four shapes: how Arabic letters join', 'Short vowels and marks: fatha, kasra, damma, shadda, ال', 'Sentences with no “is”: أنا طالب, هذا بيت, هذه مدينة', 'Family and “my”: أبي, أمي, أخي, أختي'],
  },
  {
    id: 'arab103', code: 'ARAB 103', title: 'Getting Things Done in Arabic', level: 'basic', room: 'sabbagh', needs: ['arab102'],
    blurb: 'Ordering, buying and asking: the present tense of everyday verbs, numbers and the digits used in much of the Arab world, prices, and the polite formulas for requests.',
    learn: ['Use present-tense verbs: I want, I drink, I eat, I study', 'Read and say numbers, including the digits ٠ to ٩', 'Order at a café and ask “How much is this?”', 'Say what you have with عندي, and ask with هل and ممكن'],
    world: 'In a café, a market or a hotel, a request in Arabic with “min faḍlak” (please) is met with real warmth, however simple your sentence.',
    outline: ['I want, I drink, I eat: the present tense', 'Numbers and the digits ٠١٢٣٤٥٦٧٨٩', 'At the café and the market: بكم هذا؟ and من فضلك', 'Having and asking: عندي, هل …؟, ممكن …؟'],
  },
  {
    id: 'arab104', code: 'ARAB 104', title: 'Getting Around in Arabic', level: 'basic', room: 'sabbagh', needs: ['arab103'],
    blurb: 'Places and directions: “where,” the common prepositions, the two-noun phrase Arabic uses for “the X of the Y,” ways to travel, the days of the week, clock times, and the signs of a city.',
    learn: ['Say where things are with في, على, أمام, بجانب and others', 'Build phrases like محطة القطار (the train station)', 'Ask the way, follow directions and name ways to travel', 'Tell the day and the time, and read signs like مخرج and مدخل'],
    world: 'You can take a taxi, find a station, read the exit sign and agree on a day and a time to meet.',
    outline: ['Where is it? أين, هنا, هناك; في, على, أمام, بجانب', 'Two nouns in a row: محطة القطار (the idafa)', 'Directions and rides: يمين, يسار, قطار, حافلة, سيارة أجرة', 'Days, clock times and signs: مخرج, مدخل, شارع, ممنوع'],
  },
  {
    id: 'arab201', code: 'ARAB 201', title: 'Telling Stories in Arabic (the past)', level: 'intermediate', room: 'zaytoun', needs: ['arab104'],
    blurb: 'The past tense, and the secret of Arabic vocabulary: three-letter roots that grow whole families of words. You learn to say what happened, what did not, how things were, and in what order.',
    learn: ['See the three-letter root inside a word and guess at its meaning', 'Use the past tense for I, you, he, she and we', 'Say “was” with كان and “did not” with لم', 'Tell a story in order with ثم, بعد ذلك, عندما and لأنّ'],
    world: 'Roots are the key to the whole language: after this class, every new word you meet is a cousin of one you already know.',
    outline: ['Three-letter roots: ك ت ب gives كتب, كتاب, كاتب, مكتبة', 'The past tense: كتبتُ, كتبتَ, كتبَ, كتبتْ, كتبنا', 'Was and did not: كان, and لم with the present verb', 'Telling it in order: ثم, بعد ذلك, عندما, لأنّ'],
  },
  {
    id: 'arab202', code: 'ARAB 202', title: 'Opinions & Plans in Arabic', level: 'intermediate', room: 'zaytoun', needs: ['arab201'],
    blurb: 'Say what will happen, what you want and must do, and what you think: the future with سـ and سوف, the little word أن that follows wanting and needing, phrases for opinions, comparing, and “if.”',
    learn: ['Talk about the future with سـ / سوف, and deny it with لن', 'Say want to, like to and must with أريد أن, أحب أن, يجب أن', 'Give an opinion with في رأيي and أظن أنّ, and a reason with لأنّ', 'Compare with أكبر من, name the best, and set a condition with إذا'],
    world: 'Arabic is a language of discussion. Being able to say “in my opinion … because …” lets you join in, at a dinner table, in a class or at work.',
    outline: ['The future: سـ and سوف, and لن for “will not”', 'Want to, like to, must: أريد أن, أحب أن, يجب أن', 'In my opinion: في رأيي, أظن أنّ, لأنّ, لكن', 'Bigger, better, best: أكبر من, الأفضل; “if” with إذا'],
  },
  {
    id: 'arab301', code: 'ARAB 301', title: 'Reading Real Arabic', level: 'advanced', room: 'zaytoun', needs: ['arab202'],
    blurb: 'Real Arabic is printed without its short vowels. You learn to read it anyway — by roots, patterns and context — and to handle “broken” plurals, the verb patterns, and a dictionary organized by root.',
    learn: ['Read unvoweled text by recognizing roots and word patterns', 'Recognize broken plurals and the dual', 'Tell related verb patterns apart: درس / درّس, علم / تعلّم', 'Read headlines, signs and menus, and look a word up by its root'],
    world: 'News sites, street signs, menus and official forms in more than twenty countries are written in this one formal Arabic.',
    outline: ['Reading without vowel marks: roots, patterns, context', 'Plurals that break: كتاب\u200e → كتب, and the dual ـان', 'Verb patterns: درس / درّس, علم / تعلّم / استعلم', 'Headlines, signs, menus, and a dictionary sorted by root'],
  },
  {
    id: 'arab302', code: 'ARAB 302', title: 'Arabic Conversation & Culture', level: 'advanced', room: 'zaytoun', needs: ['arab301'],
    blurb: 'Arabs write one Arabic and speak many. You learn how the formal language and the dialects divide the day, the courtesy formulas that come in call-and-answer pairs, names and titles, and the art of being a guest.',
    learn: ['Tell formal Arabic from dialect, and know when each is used', 'Recognize “How are you?” and “I want” in Egyptian, Levantine and Gulf speech', 'Answer courtesy formulas with the right reply', 'Address people properly, and be a gracious guest or host'],
    world: 'No one speaks formal Arabic at the dinner table. Knowing how the two fit together, and the phrases everyone shares, is what makes your Arabic usable.',
    outline: ['One written Arabic, many spoken ones: فصحى and عامية', 'Courtesy in pairs: تفضّل, إن شاء الله, الحمد لله, مبروك', 'Names and titles: يا أستاذ, حضرتك, أبو and أم', 'Coffee, guests and generous refusals: the art of hosting'],
  },

  // ---- Russian: Cyrillic (101) ----
  {
    id: 'russ101', code: 'RUSS 101', title: 'First Words & Cyrillic', level: 'basic', room: 'ryabinina', needs: [],
    blurb: 'Your first Russian class. You learn the 33 letters of the Cyrillic alphabet — the friendly ones, the false friends and the new shapes — how stress changes a vowel’s sound, and how to greet people and say your name.',
    learn: ['Read any Russian word aloud from its Cyrillic letters', 'Avoid the false friends: В, Н, Р, С, У and Х', 'Put the stress in the right place, and read unstressed “о” as “a”', 'Greet people formally and casually, and introduce yourself'],
    world: 'Cyrillic takes days, not months. It also opens the door to Ukrainian, Bulgarian, Serbian, Mongolian and other languages written in it.',
    outline: ['Friends and false friends: А К М О Т Е, then В Н Р С У Х', 'New shapes: Б Г Д Ж З И Й Л П Ф Ц Ч Ш Щ Э Ю Я Ё ы ь ъ', 'Stress, and how unstressed “о” turns to “a”: молоко', 'Greetings and names: Здравствуйте, Привет, Меня зовут …'],
  },
  {
    id: 'russ102', code: 'RUSS 102', title: 'Everyday Life in Russian', level: 'basic', room: 'ryabinina', needs: ['russ101'],
    blurb: 'Your first real sentences. Russian has no “a,” no “the” and no present-tense “is,” but every noun has a gender. You learn family and “I have,” the present tense of everyday verbs, and describing things.',
    learn: ['Tell a noun’s gender from its ending, and match мой, моя, моё to it', 'Talk about family and belongings with “у меня есть”', 'Use present-tense verbs for I, you, he, she, we and they', 'Describe things with adjectives that agree, and say what you love to do'],
    world: 'You can say who you are, who is in your family, what you do all day and what you like: the first conversation with any new Russian-speaking friend.',
    outline: ['He, she, it: noun gender and мой, моя, моё', 'Family and “I have”: у меня есть брат, сестра', 'Verbs of your day: читаю, читаешь; говорю, говоришь', 'Describing and liking: новый, новая, новое; я люблю'],
  },
  {
    id: 'russ103', code: 'RUSS 103', title: 'Getting Things Done in Russian', level: 'basic', room: 'ryabinina', needs: ['russ102'],
    blurb: 'Ordering, buying and asking politely — and your first case: the accusative, the ending a noun takes when it is the thing you want. Plus numbers, prices in rubles, and saying that there is none.',
    learn: ['Say what you want with хочу and the accusative: воду, книгу', 'Ask politely with Можно …? and Дайте, пожалуйста', 'Count, and understand prices: рубль, рубля, рублей', 'Ask “Do you have …?” and say “there is no …” with the genitive'],
    world: 'Cafés, shops, ticket windows and markets. Cases stop being a grammar table and become the way you ask for a coffee.',
    outline: ['I want this: хочу and the accusative (воду, книгу)', 'Asking nicely: Можно …?, Дайте, Скажите, пожалуйста', 'Numbers and prices: Сколько стоит? рубль, рубля, рублей', 'Is there any? У вас есть …? and нет + genitive (нет воды)'],
  },
  {
    id: 'russ104', code: 'RUSS 104', title: 'Getting Around in Russian', level: 'basic', room: 'ryabinina', needs: ['russ103'],
    blurb: 'Russian asks two different questions: “where?” and “where to?” You learn the case for each, the difference between going on foot and going by vehicle, directions, and the signs in a station.',
    learn: ['Say where you are with the prepositional case: в Москве, на работе', 'Say where you are going with the accusative: в магазин, на работу', 'Choose идти (on foot) or ехать (by vehicle)', 'Ask the way, follow directions and read ВХОД, ВЫХОД, КАССА'],
    world: 'You can ride a metro, buy a train ticket, ask for a street and understand the answer, in any city where Russian is spoken.',
    outline: ['Where? Где and the prepositional: в Москве, на работе', 'Where to? Куда and the accusative: в магазин, на работу', 'On foot or by wheels: идти and ехать', 'Directions and signs: прямо, направо, налево; ВХОД, ВЫХОД'],
  },
  {
    id: 'russ201', code: 'RUSS 201', title: 'Telling Stories in Russian (the past)', level: 'intermediate', room: 'skvortsov', needs: ['russ104'],
    blurb: 'The past tense is easy to form. The art is in choosing between Russian’s two kinds of verb — one for doing, one for getting done — which is what gives a Russian story its shape.',
    learn: ['Form the past tense and make it agree: был, была, было, были', 'Choose the “doing” verb or the “done” verb: читал or прочитал', 'Tell about trips with ходил, пошёл, пришёл and приехал, and say who with: с другом', 'Tell a story in order with сначала, потом, когда and потому что'],
    world: 'Aspect, the doing-or-done choice, runs through every Russian sentence about the past or the future. Master it here and the rest of the grammar gets lighter.',
    outline: ['The past tense: был, была, было, были; читал, читала', 'Doing or done? Verb pairs: читал / прочитал', 'Went, came, arrived: пошёл, пришёл, приехал; с другом', 'Telling it in order: сначала, потом, когда, потому что'],
  },
  {
    id: 'russ202', code: 'RUSS 202', title: 'Opinions & Plans in Russian', level: 'intermediate', room: 'skvortsov', needs: ['russ201'],
    blurb: 'Say what you will do, what you like and need, and what you think: the two futures, the “to me” pattern (мне нравится, мне надо), phrases for opinions, comparing, and “if.”',
    learn: ['Talk about the future two ways: буду читать and прочитаю', 'Say what you like and need with мне нравится and мне надо', 'Give an opinion with Я думаю, что …, по-моему and мне кажется', 'Compare with лучше … чем, name the best with самый, and use если'],
    world: 'Russians enjoy a real discussion. Being able to say what you think and why, kindly and clearly, is how acquaintances turn into friends.',
    outline: ['The future, two ways: буду читать and прочитаю', 'Likes and needs with мне: мне нравится, мне надо', 'I think that …: Я думаю, что; по-моему; мне кажется', 'Better and best: лучше, дешевле, чем; самый; если'],
  },
  {
    id: 'russ301', code: 'RUSS 301', title: 'Reading Real Russian', level: 'advanced', room: 'skvortsov', needs: ['russ202'],
    blurb: 'Read Russian as it is written: all six cases working together, so you can tell who did what to whom in any word order; how words are built from roots and prefixes; handwriting; and real menus, messages, headlines and a poem.',
    learn: ['Use case endings to find who did what to whom', 'Take a long word apart into prefix, root and ending', 'Read Russian cursive handwriting and common text-message shortcuts', 'Read a menu, a headline and a short poem by Pushkin'],
    world: 'Russian word order is free, so the endings carry the meaning. Read them fluently and news, novels and handwritten notes open up.',
    outline: ['Six cases at a glance: who did what to whom', 'Word-building: roots and prefixes (писать, подпись, описать)', 'Handwriting and messages: cursive т, д, и; спс, пжл', 'A menu, a headline and eight lines of Pushkin'],
  },
  {
    id: 'russ302', code: 'RUSS 302', title: 'Russian Conversation & Culture', level: 'advanced', room: 'skvortsov', needs: ['russ301'],
    blurb: 'Two words for “you,” three-part names, and a dozen pet forms of each name: you learn how Russians show respect and closeness, how to ask for things gracefully, and how to be a guest at a Russian table.',
    learn: ['Choose ты or вы, and move from one to the other politely', 'Address people by name and patronymic, and follow pet names', 'Make soft, polite requests: Не могли бы вы …?, Будьте добры', 'Be a good guest: gifts, tea, and toasts such as За встречу!'],
    world: 'Russians can seem reserved with strangers and are famously warm with friends. Knowing the forms lets you cross from one to the other.',
    outline: ['“Ты” or “вы”? Two words for “you”, and switching', 'Names three ways: Анна Сергеевна, Аня, Анечка', 'Soft requests: Не могли бы вы …?, Будьте добры', 'Guests, tea and toasts: За встречу!, flowers in odd numbers'],
  },
];

// A degree is the language's eight classes in order; its minor is the first
// five — the four basic classes and the first of telling stories, the point
// at which a learner can hold a real conversation.
export const MAJORS = [
  { id: 'japanese', name: 'Japanese', hallId: 'japanese', open: true,
    about: 'Read and speak Japanese: hiragana, katakana and kanji, everyday conversation, real texts, and the levels of politeness.',
    likes: ['words', 'people', 'design'],
    degree: ['jpn101', 'jpn102', 'jpn103', 'jpn104', 'jpn201', 'jpn202', 'jpn301', 'jpn302'],
    minor: ['jpn101', 'jpn102', 'jpn103', 'jpn104', 'jpn201'],
    careers: ['Translator', 'Interpreter', 'Game and media localization specialist', 'English teacher in Japan (JET Program)', 'International sales coordinator'] },
  { id: 'chinese', name: 'Chinese (Mandarin)', hallId: 'chinese', open: true,
    about: 'Read and speak Mandarin Chinese: the tones, pinyin and characters, everyday conversation, real texts, and the manners behind the words.',
    likes: ['words', 'people', 'money'],
    degree: ['chin101', 'chin102', 'chin103', 'chin104', 'chin201', 'chin202', 'chin301', 'chin302'],
    minor: ['chin101', 'chin102', 'chin103', 'chin104', 'chin201'],
    careers: ['Translator', 'Interpreter', 'Import-export coordinator', 'Global sourcing specialist', 'Foreign Service officer'] },
  { id: 'korean', name: 'Korean', hallId: 'korean', open: true,
    about: 'Read and speak Korean: hangul, everyday conversation, real texts, and the speech levels that carry respect.',
    likes: ['words', 'people', 'perform'],
    degree: ['kor101', 'kor102', 'kor103', 'kor104', 'kor201', 'kor202', 'kor301', 'kor302'],
    minor: ['kor101', 'kor102', 'kor103', 'kor104', 'kor201'],
    careers: ['Translator', 'Interpreter', 'Subtitle translator', 'English teacher in Korea (EPIK)', 'International marketing coordinator'] },
  { id: 'hindi', name: 'Hindi', hallId: 'hindi', open: true,
    about: 'Read and speak Hindi: the Devanagari script, everyday conversation, real texts, and the three levels of “you.”',
    likes: ['words', 'people', 'care'],
    degree: ['hind101', 'hind102', 'hind103', 'hind104', 'hind201', 'hind202', 'hind301', 'hind302'],
    minor: ['hind101', 'hind102', 'hind103', 'hind104', 'hind201'],
    careers: ['Translator', 'Medical or court interpreter', 'Foreign Service officer', 'International aid program officer', 'Localization specialist'] },
  { id: 'arabic', name: 'Arabic', hallId: 'arabic', open: true,
    about: 'Read and speak Modern Standard Arabic: the alphabet, the root system, real texts, and how the formal language meets the spoken dialects.',
    likes: ['words', 'people', 'justice'],
    degree: ['arab101', 'arab102', 'arab103', 'arab104', 'arab201', 'arab202', 'arab301', 'arab302'],
    minor: ['arab101', 'arab102', 'arab103', 'arab104', 'arab201'],
    careers: ['Translator', 'Interpreter', 'Foreign Service officer', 'Intelligence analyst', 'Refugee resettlement caseworker'] },
  { id: 'russian', name: 'Russian', hallId: 'russian', open: true,
    about: 'Read and speak Russian: Cyrillic, the six cases, verbs of doing and done, real texts, and the manners of conversation.',
    likes: ['words', 'puzzle', 'why'],
    degree: ['russ101', 'russ102', 'russ103', 'russ104', 'russ201', 'russ202', 'russ301', 'russ302'],
    minor: ['russ101', 'russ102', 'russ103', 'russ104', 'russ201'],
    careers: ['Translator', 'Interpreter', 'Foreign Service officer', 'Intelligence analyst', 'High school Russian teacher'] },
];

// No license is needed to speak a language — but there are official exams that
// prove how well you do, and schools, employers and visa offices ask for them
// by name. (Exam details change: the JLPT is offered in the United States
// mostly in December; the HSK is moving from six levels to nine, with the
// speaking test, HSKK, kept apart; TOPIK scores count for two years. The steps
// say "check" where a rule differs by state or year.)
export const PATHS = [
  { id: 'proficiency', title: 'How to become certified in a language',
    steps: [
      'Know the clock: the U.S. Foreign Service Institute plans about 1,100 class hours for Russian or Hindi, and about 2,200 for Japanese, Chinese, Korean or Arabic.',
      'Japanese: the JLPT has five levels, N5 (easiest) to N1, and tests reading and listening. Employers in Japan often ask for N2. It is held in July and December.',
      'Chinese: the HSK is moving from six levels to nine, and a separate test, the HSKK, covers speaking. Universities in China often ask for level 4 or 5.',
      'Korean: TOPIK I covers levels 1 and 2, TOPIK II levels 3 to 6, set by your score. Korean universities usually ask for level 3 or more. Scores last two years.',
      'Russian: the TORFL has six levels and tests speaking and writing too. Its First Level (B1) is the usual bar for entering a Russian university.',
      'Arabic and Hindi have no one exam that everyone accepts. In the U.S. the standard proof is an ACTFL rating, earned in a live speaking interview called the OPI.',
      'ACTFL ratings climb Novice, Intermediate, Advanced, Superior. Many states ask new teachers for Intermediate High or Advanced Low: check your state.',
      'Register months ahead on the exam’s official site, since seats fill, and use its free sample tests. Federal employers use their own 0-to-5 ILR scale.',
    ] },
];
