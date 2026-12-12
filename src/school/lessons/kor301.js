// KOR 301 — Reading Real Korean. Professor Taesik Hwangbo, the Magpie Room in
// the Morning Calm Pavilion. The seventh Korean class: clauses that describe a
// noun (-는, -(으)ㄴ, -(으)ㄹ, with adjectives and the 있다 / ㅂ-irregular
// exceptions), the Chinese-based roots behind formal vocabulary (학, 생, 국, 인,
// with 어, 외, 대, 입, 출 and how to guess and where guessing fails), the plain
// written -다 style of news, diaries and books, and real menus, signs, text
// messages and a webtoon page. Everything Korean is in hangul; the Revised
// Romanization comes first and a plain-letter respelling after the dot, as in
// KOR 101–104 and 201–202, whose past tense, -(으)ㄹ forms, prices and
// directions are recycled here. The speech levels and honorifics wait for
// KOR 302 (only a note that friends drop the -요). Sample news lines are
// invented for practice. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

const ph = (text, rr, say, means) => ({ phrase: { text, say: rr ? `${rr} · ${say}` : say, means } });
const sp = (text, rr, say, means) => ({ speak: { text, say: rr ? `${rr} · ${say}` : say, means } });
const tr = (ask, accept, hint) => ({
  translate: { ask: `Write in Korean (hangul or romanization): ${ask}`, accept, hint },
});

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kor301-1',
    title: 'Clauses that describe a noun: -는, -(으)ㄴ, -(으)ㄹ',
    minutes: 14,
    goals: [
      'Find the noun at the end and read the clause before it',
      'Choose -는, -(으)ㄴ or -(으)ㄹ by when the action happens',
      'Describe things with adjectives that take -(으)ㄴ',
    ],
    steps: [
      {
        say: '안녕하세요! Until now each of your sentences ended in a verb. Real Korean often piles a whole clause in front of a noun. Today you learn to read those.',
        board: {
          title: 'KOR 301 · Clauses before a noun',
          lines: [
            '-는   now: 먹는 사람 (a person who eats)',
            '-(으)ㄴ   past: 먹은 음식 (the food I ate)',
            '-(으)ㄹ   to come: 먹을 음식 (food to eat)',
            'The noun is always LAST',
          ],
        },
      },
      { say: 'English puts the clause after the noun: “the movie that I saw.” Korean puts it before: 제가 본 영화. Find the noun at the end first, then read back.' },
      {
        say: 'For a verb in the present, add 는 to the stem. 먹다 becomes 먹는, and 가다 becomes 가는. So 먹는 사람 is “a person who eats.”',
        board: {
          title: '-는 · what happens now',
          lines: [
            '먹다 → 먹는 사람   a person who eats',
            '읽다 → 읽는 책   the book I am reading',
            '공부하다 → 공부하는 학생   a student who studies',
            '가다 → 집에 가는 길   the way home',
          ],
        },
      },
      { say: 'Verbs whose stem ends in ㄹ lose it before 는. 살다 becomes 사는, 알다 becomes 아는, and 만들다 becomes 만드는. 제가 사는 곳 is “the place where I live.”' },
      ph('제가 읽는 책', 'jega ingneun chaek', 'jeh-gah ing-neun chehk', 'The book I am reading'),
      ph('제가 사는 곳', 'jega saneun got', 'jeh-gah sah-neun goht', 'The place where I live'),
      sp('집에 가는 길', 'jibe ganeun gil', 'jee-beh gah-neun gil', 'The way home'),
      {
        say: 'For something that already happened, use -(으)ㄴ: ㄴ after a vowel, 은 after a consonant. 본 영화 is “the movie I saw,” and 먹은 음식 is “the food I ate.”',
        board: {
          title: '-(으)ㄴ · what already happened',
          lines: [
            '보다 → 본 영화   the movie I saw',
            '가다 → 간 곳   the place I went',
            '먹다 → 먹은 음식   the food I ate',
            '받다 → 받은 선물   the present I got',
            '만들다 → 만든 김치   the kimchi someone made',
          ],
        },
      },
      { say: 'The noun can be the doer or the thing done to. 어제 온 사람 is “the person who came yesterday.” 어제 본 사람 is “the person I saw yesterday.”' },
      ph('어제 본 영화', 'eoje bon yeonghwa', 'uh-jeh bohn yuhng-hwah', 'The movie I saw yesterday'),
      sp('어제 본 영화', 'eoje bon yeonghwa', 'uh-jeh bohn yuhng-hwah', 'The movie I saw yesterday'),
      sp('제가 먹은 음식', 'jega meogeun eumsik', 'jeh-gah muh-geun eum-sheek', 'The food I ate'),
      {
        say: 'For something still to come, use -(으)ㄹ: ㄹ after a vowel, 을 after a consonant. 먹을 음식 is “food to eat,” and 할 일 is “things to do.”',
        board: {
          title: '-(으)ㄹ · what is still to come',
          lines: [
            '먹다 → 먹을 음식   food to eat',
            '마시다 → 마실 물   water to drink',
            '하다 → 할 일   things to do',
            '가다 → 갈 곳   a place to go',
            '읽다 → 읽을 책   a book to read',
          ],
        },
      },
      { say: 'You already know this idea. In KOR 201 and 202 you met -(으)ㄹ 때, -(으)ㄹ 거예요 and -(으)ㄴ 적이 있어요. The words 때, 거 and 적 are nouns.' },
      {
        say: 'Adjectives work differently. In the present they take -(으)ㄴ. 크다 becomes 큰, and 좋다 becomes 좋은. 큰 집 is “a big house,” and 좋은 사람 is “a good person.”',
        board: {
          title: '-(으)ㄴ · adjectives, now',
          lines: [
            '크다 → 큰 집   a big house',
            '작다 → 작은 방   a small room',
            '좋다 → 좋은 사람   a good person',
            '비싸다 → 비싼 옷   expensive clothes',
            '많다 → 많은 사람   many people',
          ],
        },
      },
      { say: 'Two special groups. Adjectives ending in 있다 or 없다 take 는: 맛있는, 재미없는. And ㅂ-adjectives change: 맵다 becomes 매운, 춥다 becomes 추운, 쉽다 becomes 쉬운.' },
      ph('맛있는 음식이 많아요', 'masinneun eumsigi manayo', 'mah-sin-neun eum-shee-gee mah-nah-yoh', 'There is a lot of delicious food'),
      {
        check: {
          ask: 'Which means “the book I am reading now”?',
          replies: ['지금 읽은 책', '지금 읽을 책', '지금 읽는 책'],
          right: 2,
          why: 'The reading is happening now, so the verb takes 는: 읽는 책. 읽은 would be a book I already read, and 읽을 a book to read.',
        },
      },
      {
        check: {
          ask: 'Which means “the work I finished yesterday”? (일 is work, 하다 is to do.)',
          replies: ['어제 한 일', '어제 할 일', '어제 하는 일'],
          right: 0,
          why: 'It is finished, so the past -(으)ㄴ: 하다 becomes 한. 할 일 is work still to do, and 하는 일 is work happening now.',
        },
      },
      {
        check: {
          ask: 'Which is right for “cold weather”? (춥다 is to be cold, a ㅂ-adjective.)',
          replies: ['춥은 날씨', '추운 날씨', '춥는 날씨'],
          right: 1,
          why: 'ㅂ-adjectives drop the ㅂ and add 운: 춥다 becomes 추운. 춥은 and 춥는 do not exist.',
        },
      },
      { say: 'Here is the trick for reading. Find the noun at the end first, then read back. 어제 친구가 추천한 영화: movie ← recommended ← friend ← yesterday.' },
      {
        explain: {
          ask: 'Explain to a classmate how to read 제가 어제 본 영화: where do you start, and why?',
          look: ['noun', 'end', 'clause', 'before'],
          model: 'Start with the noun at the end, 영화, a movie. Everything before it describes it: 본 is past “saw,” 제가 is who, 어제 is when. The movie I saw yesterday.',
        },
      },
      {
        lab: {
          title: 'What is on the table? Clauses at dinner',
          at: 1,
          intro: 'Come to the dinner table. Grandmother Bok is pointing at every dish, and every dish gets a clause.',
          steps: [
            {
              do: 'Bok points at the kimchi: 제가 만든 김치예요',
              ask: 'What does 제가 만든 김치 mean?',
              replies: ['The kimchi I made', 'The kimchi I will make', 'The person who makes kimchi'],
              right: 0,
              why: '만들다 loses its ㄹ, and the past 만든 describes the noun 김치: the kimchi I made.',
            },
            {
              do: 'She lifts the lid of a red stew: 매운 찌개예요',
              ask: 'What kind of stew is it?',
              replies: ['A cold stew', 'A spicy stew', 'A stew I cooked'],
              right: 1,
              why: '맵다 is a ㅂ-adjective. It becomes 매운 before a noun: a spicy stew.',
            },
            {
              do: 'She points at the leftovers: 더 먹을 음식이 많아요',
              ask: 'What is 먹을 음식?',
              replies: ['Food I already ate', 'Food I am eating now', 'Food to eat'],
              right: 2,
              why: 'The ㄹ form looks ahead: 먹을 음식 is food to eat, still to come.',
            },
            {
              do: 'Tell her about last night’s dinner',
              ask: 'Which says “the food Grandmother made yesterday”?',
              replies: ['할머니가 어제 만들 음식', '할머니가 어제 만든 음식', '할머니가 어제 만드는 음식'],
              right: 1,
              why: 'Yesterday is past, so -(으)ㄴ: 만든. 만들 would be food she will make, and 만드는 food she makes now.',
            },
            { do: 'Take a second helping', see: 'Bok nods and fills your bowl. 많이 먹어요! The clauses at this table are all small ones, but you read each by finding its noun first.' },
          ],
          record: 'Write three clauses before a noun about food you know: one now, one past, one to come.',
          after: 'Every dish at a Korean table is a noun with a clause in front of it. You read them all.',
        },
      },
      tr('the movie I saw yesterday', ['어제 본 영화', '제가 어제 본 영화', '내가 어제 본 영화', '어제 내가 본 영화', '제가 본 영화', '내가 본 영화', 'eoje bon yeonghwa', 'jega eoje bon yeonghwa', 'naega eoje bon yeonghwa', 'eoje naega bon yeonghwa', 'jega bon yeonghwa', 'naega bon yeonghwa'], 'eoje + bon + the noun “movie”'),
      tr('food to eat', ['먹을 음식', '먹을 것', 'meogeul eumsik', 'meogeul geot'], 'meogeul + the noun “food”'),
      tr('spicy food', ['매운 음식', 'maeun eumsik'], '맵다 becomes maeun'),
      {
        listen: {
          text: '제가 사는 곳',
          ask: 'What does she describe?',
          replies: ['The place I buy things', 'The place where I live', 'The person who lives here'],
          right: 1,
          why: '사는 is 살다, to live, with 는. 곳 is “place.” The place where I live.',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! Clauses before nouns are everywhere in real Korean. Next class we dig into the roots behind most of its formal words.' },
    ],
    recap: [
      'The noun comes last, and the whole clause before it describes the noun. Find the noun first.',
      'For verbs: -는 is now, -(으)ㄴ is past, and -(으)ㄹ is still to come.',
      'Adjectives take -(으)ㄴ in the present: 큰 집. 있다 and 없다 words take 는, and ㅂ-adjectives change: 매운, 추운.',
      '때, 거 and 적 are nouns, so -(으)ㄹ 때 and -(으)ㄴ 적이 are clauses before a noun too.',
    ],
    words: [
      { term: '-는 (-neun)', means: 'clause before a noun: now (verbs)', say: 'neun' },
      { term: '-(으)ㄴ (-(eu)n)', means: 'past (verbs), now (adjectives)', say: 'eun / n' },
      { term: '-(으)ㄹ (-(eu)l)', means: 'clause before a noun: still to come', say: 'eul / l' },
      { term: '사람 (saram)', means: 'person', say: 'sah-rahm' },
      { term: '곳 (got)', means: 'place', say: 'goht' },
      { term: '일 (il)', means: 'work; a thing to do', say: 'eel' },
      { term: '길 (gil)', means: 'road; way', say: 'gil' },
      { term: '책 (chaek)', means: 'book', say: 'chehk' },
      { term: '음식 (eumsik)', means: 'food', say: 'eum-sheek' },
      { term: '선물 (seonmul)', means: 'present, gift', say: 'suhn-mool' },
      { term: '추천하다 (chucheonhada)', means: 'to recommend', say: 'choo-chuhn-hah-dah' },
      { term: '매운 (maeun)', means: 'spicy (before a noun)', say: 'meh-oon' },
    ],
    homework: {
      deed: 'Find and decode ten noun clauses in real Korean',
      how: 'Open any real Korean text: a song’s lyrics, a news headline page, a menu, a webtoon. Find ten clauses before a noun. For each, circle the noun, underline the clause, and write the English. Check any word you do not know in a dictionary.',
      link: 'https://en.dict.naver.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kor301-2',
    title: 'Word roots from Chinese: 학, 생, 국, 인 and guessing words',
    minutes: 13,
    goals: [
      'Know four common roots: 학, 생, 국 and 인',
      'Split a new word into roots and guess its meaning',
      'Spot where a guess can go wrong',
    ],
    steps: [
      {
        say: 'Reading Korean gets much easier once you see that many words are built like blocks from roots borrowed from Chinese. Each syllable carries a meaning.',
        board: {
          title: 'KOR 301 · Word roots',
          lines: [
            'More than half of Korean words are built from roots',
            'The roots came from Chinese long ago',
            'One syllable = one meaning, like a block',
            '학 study · 생 life · 국 country · 인 person',
          ],
        },
      },
      { say: 'Think of English words built from Latin and Greek, like “biology” or “telephone.” You read the pieces. Korean does this with its Chinese roots.' },
      {
        say: '학 means study or learning. 학생 is a student, 학교 is a school, and 대학 is a university, where 대 means “big.”',
        board: {
          title: '학 (學) · study',
          lines: [
            '학생   student   (학 + 생)',
            '학교   school   (학 + 교 school)',
            '대학   university   (대 big + 학)',
            '입학   entering school   (입 enter + 학)',
            '수학   math   (수 number + 학)',
          ],
        },
      },
      {
        say: '생 means life or being born. 생일 is “birth-day,” a birthday. 선생님 is a teacher: 선 means “before,” so a person born before you, with the respectful 님.',
        board: {
          title: '생 (生) · life, born',
          lines: [
            '생일   birthday   (생 + 일 day)',
            '선생님   teacher   (선 before + 생 + 님)',
            '인생   a life   (인 person + 생)',
            '대학생   university student',
            '생활   daily life',
          ],
        },
      },
      { say: 'At the end of a word, 생 also means a person who studies: 학생, 대학생. That is the 생 you will see most. Read it as “student.”' },
      {
        say: '국 means country. 한국 is Korea, 미국 is America, and 외국 is “outside country”: a foreign country. 외 means outside.',
        board: {
          title: '국 (國) · country',
          lines: [
            '한국   Korea',
            '미국   the U.S.A.',
            '영국   Britain',
            '외국   a foreign country   (외 outside + 국)',
            '국가   a nation',
          ],
        },
      },
      {
        say: '인 means person. 한국인 is a Korean person, and 외국인 is a foreigner: outside-country-person. Add 어, “language,” and you get 한국어 and 외국어.',
        board: {
          title: '인 (人) · person, 어 (語) · language',
          lines: [
            '한국인   a Korean person',
            '외국인   a foreigner   (외 + 국 + 인)',
            '미국인   an American',
            '한국어   the Korean language',
            '외국어   a foreign language',
          ],
        },
      },
      { say: 'There are two words for person. 사람 stands alone in everyday speech. 인 is a root: it only shows up inside words, like 한국인.' },
      ph('저는 대학생이에요', 'jeoneun daehaksaengieyo', 'juh-neun deh-hahk-ssaeng-ee-eh-yoh', 'I am a university student'),
      ph('외국인이에요', 'oegugin-ieyo', 'weh-goo-gin-ee-eh-yoh', 'I am a foreigner'),
      ph('생일 축하해요', 'saengil chukahaeyo', 'saeng-eel choo-kah-heh-yoh', 'Happy birthday'),
      ph('학교에 가요', 'hakgyoe gayo', 'hahk-kkyoh-eh gah-yoh', 'I go to school'),
      sp('저는 학생이에요', 'jeoneun haksaengieyo', 'juh-neun hahk-ssaeng-ee-eh-yoh', 'I am a student'),
      sp('생일 축하해요', 'saengil chukahaeyo', 'saeng-eel choo-kah-heh-yoh', 'Happy birthday'),
      sp('외국인이에요', 'oegugin-ieyo', 'weh-goo-gin-ee-eh-yoh', 'I am a foreigner'),
      { say: 'Names of people from a place work the same way: 미국인 is an American, 중국인 is a Chinese person, and 영국인 is a British person. Place + 인.' },
      { say: 'When Korean has a native word and a root word for one idea, the root word often sounds more formal. 나라 and 국가 both mean nation; news prefers 국가.' },
      {
        say: 'To guess a new word, split it into syllables, give each a meaning, and put them together. 대학생 is big + study + student: a university student.',
        board: {
          title: 'Guessing a word',
          lines: [
            '1. Split it into syllables',
            '2. Give each syllable a meaning',
            '3. Put the meanings together',
            '4. Check the guess against the setting',
            '대학생 = 대 big + 학 study + 생 student',
          ],
        },
      },
      { say: 'But roots can mislead you. 사과 means “apple” and it also means “apology.” Two different roots, one sound. Guess first, then let the setting decide.' },
      {
        check: {
          ask: '입 means “enter” and 학 means “school.” What is the likeliest meaning of 입학?',
          replies: ['Leaving school', 'Entering school', 'A school vacation'],
          right: 1,
          why: 'Enter + school: entering school. Roots usually add up the way they read. 입학 is the first day of school.',
        },
      },
      {
        check: {
          ask: 'A ticket booth sign says 외국인 할인. (할인 means discount.) Who gets the discount?',
          replies: ['Foreigners', 'University students', 'People from the neighborhood'],
          right: 0,
          why: '외국인 is outside + country + person: a foreigner. The sign offers foreigners a discount.',
        },
      },
      {
        check: {
          ask: 'Which of these can stand alone as an everyday word for “person”?',
          replies: ['생', '인', '사람'],
          right: 2,
          why: '사람 is the native word that stands alone. 인 and 생 are roots that only appear inside other words, like 한국인 and 학생.',
        },
      },
      {
        explain: {
          ask: 'Explain why 대학생 and 외국인 can be read in pieces, and give one risk of guessing that way.',
          look: ['root', 'syllable', 'meaning', 'guess', 'context'],
          model: 'Each syllable is a root with its own meaning, so 대학생 is big + study + student. The risk is that one sound can stand for several roots, like 사과, apple or apology, so the setting has to decide.',
        },
      },
      {
        lab: {
          title: 'Building words from root cards',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out root cards, and we are going to build words with them.',
          steps: [
            { do: 'Put the cards 학 and 생 side by side', see: 'Together they read 학생. Study plus 생, the student root: a student. You can reach every word on the table from just a few cards like these.' },
            {
              do: 'Add the card 대 in front',
              ask: 'What does 대학생 mean? (대 means big.)',
              replies: ['A university student', 'A big person', 'A school teacher'],
              right: 0,
              why: 'Big + study + student: a student at the “big school,” a university student.',
            },
            {
              do: 'Lay out 외, 국 and 인',
              ask: 'What is 외국인?',
              replies: ['A president', 'A foreigner', 'A neighbor'],
              right: 1,
              why: 'Outside + country + person: a person from outside the country, a foreigner.',
            },
            {
              do: 'Swap 인 for 어, “language”',
              ask: 'What is 외국어?',
              replies: ['A foreign country', 'A foreign food', 'A foreign language'],
              right: 2,
              why: 'Outside + country + language: a foreign language. 한국어 is the Korean language, built the same way.',
            },
            { do: 'Turn over the last card: 사과', see: 'Two meanings are written under it: apple, and apology. They sound the same but come from different roots. In a fruit shop it is an apple, and in a text message it is a sorry.' },
          ],
          record: 'Write three Korean words you can now take apart, with each root and its meaning.',
          after: 'Four roots open dozens of words. When you meet a new word, ask what its pieces say first.',
        },
      },
      tr('I am a foreigner', ['저는 외국인이에요', '외국인이에요', '저는 외국인입니다', '외국인입니다', 'jeoneun oegugin-ieyo', 'oegugin-ieyo', 'jeoneun oeguginieyo', 'oeguginieyo'], 'jeoneun + oegug + in + ieyo'),
      tr('Happy birthday', ['생일 축하해요', '생일 축하합니다', '생일 축하해', 'saengil chukahaeyo', 'saengil chukahamnida', 'saengil chukahae'], 'saengil + chukahaeyo'),
      tr('university student', ['대학생', 'daehaksaeng'], 'dae + hak + saeng'),
      {
        listen: {
          text: '외국어를 공부해요',
          ask: 'What does she do?',
          replies: ['Visits a foreign country', 'Studies a foreign language', 'Celebrates a birthday'],
          right: 1,
          why: '외국어 is a foreign language, and 공부해요 is “study.” She studies a foreign language.',
        },
      },
      { pause: PAUSE },
      { say: 'Four roots, hundreds of words. Next you will meet these words in the news and in books, written in the plain style.' },
    ],
    recap: [
      'Many Korean words are built from Chinese-based roots, one meaning a syllable: 학 study, 생 life, 국 country, 인 person.',
      'Split an unknown word into syllables, give each a meaning, and put them together: 대학생, 외국인, 외국어.',
      '사람 stands alone for “person,” while 인 only appears inside words. Root words often sound more formal than native ones.',
      'Roots can mislead: 사과 is “apple” and “apology.” Guess, then check the setting.',
    ],
    words: [
      { term: '학 (hak)', means: 'study, learning (root)', say: 'hahk' },
      { term: '생 (saeng)', means: 'life, born; student (root)', say: 'saeng' },
      { term: '국 (guk)', means: 'country (root)', say: 'gook' },
      { term: '인 (in)', means: 'person (root)', say: 'in' },
      { term: '어 (eo)', means: 'language (root)', say: 'uh' },
      { term: '학교 (hakgyo)', means: 'school', say: 'hahk-kkyoh' },
      { term: '대학생 (daehaksaeng)', means: 'university student', say: 'deh-hahk-ssaeng' },
      { term: '외국인 (oegugin)', means: 'foreigner', say: 'weh-goo-gin' },
      { term: '외국어 (oegugeo)', means: 'foreign language', say: 'weh-goo-guh' },
      { term: '생일 (saengil)', means: 'birthday', say: 'saeng-eel' },
      { term: '선생님 (seonsaengnim)', means: 'teacher', say: 'suhn-saeng-neem' },
      { term: '입학 (iphak)', means: 'entering school', say: 'ee-pahk' },
      { term: '사과 (sagwa)', means: 'apple; also an apology', say: 'sah-gwah' },
    ],
    homework: {
      deed: 'Take apart ten Korean words into their roots',
      how: 'Look at a subway map, a menu, an app or a news page in Korean. Write down ten words with 학, 생, 국, 인 or others. Guess each from its pieces first, then check in a dictionary and mark where you were right.',
      link: 'https://en.dict.naver.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kor301-3',
    title: 'The written style: -다 endings in news and books',
    minutes: 14,
    goals: [
      'Turn spoken -아요/어요 sentences into the written -다 style',
      'Read news sentences, reported speech and a simple diary or story line',
      'Spot where a sentence ends by finding its -다',
    ],
    steps: [
      {
        say: '안녕하세요! Spoken Korean to you ends in -요. Books and newspapers end in -다 and talk to no one in particular. Today you read that plain written style.',
        board: {
          title: 'KOR 301 · The written style',
          lines: [
            'Spoken to you:   먹어요 · 갔어요',
            'In print:   먹는다 · 갔다',
            'News, books, essays and diaries use it',
            'The writer is not speaking to anyone',
          ],
        },
      },
      {
        say: 'For verbs in the present, add ㄴ다 after a vowel and 는다 after a consonant. 가다 becomes 간다, 먹다 becomes 먹는다, and 하다 becomes 한다.',
        board: {
          title: '-ㄴ다 / -는다 · verbs, now',
          lines: [
            '가다 → 간다   goes',
            '보다 → 본다   sees',
            '하다 → 한다   does',
            '먹다 → 먹는다   eats',
            '읽다 → 읽는다   reads',
          ],
        },
      },
      { say: 'Stems with ㄹ lose it: 살다 becomes 산다, and 만들다 becomes 만든다. And 있다 and 없다 stay as they are: 시간이 있다, 돈이 없다.' },
      {
        say: 'Adjectives stay in the dictionary form: 날씨가 좋다. And 이다, “to be,” stays 이다. To say “is not,” use 아니다.',
        board: {
          title: 'Adjectives and 이다',
          lines: [
            '날씨가 좋다   The weather is good.',
            '방이 작다   The room is small.',
            '오늘은 월요일이다   Today is Monday.',
            '그는 학생이 아니다   He is not a student.',
          ],
        },
      },
      {
        say: 'For the past, take the -았어요/-었어요 you know and swap 어요 for 다: 갔다, 먹었다, 했다, 좋았다. Print usually tells stories in the past.',
        board: {
          title: '-았다 / -었다 / 했다',
          lines: [
            '가다 → 갔다   went',
            '먹다 → 먹었다   ate',
            '하다 → 했다   did',
            '좋다 → 좋았다   was good',
            '학생이다 → 학생이었다   was a student',
          ],
        },
      },
      { say: 'For the future or a guess, use -(으)ㄹ 것이다: 비가 올 것이다, “It will rain.” You know 거예요; 것이다 is its written form. For no, add 않다: 가지 않는다.' },
      ph('오늘은 친구를 만났다', 'oneureun chingureul mannatda', 'oh-neu-reun chin-goo-reul mahn-naht-ttah', 'Today I met a friend'),
      ph('비가 왔다', 'biga watda', 'bee-gah waht-ttah', 'It rained'),
      ph('나는 매일 책을 읽는다', 'naneun maeil chaegeul ingneunda', 'nah-neun meh-eel cheh-geul ing-neun-dah', 'I read every day'),
      sp('비가 왔다', 'biga watda', 'bee-gah waht-ttah', 'It rained'),
      sp('나는 매일 책을 읽는다', 'naneun maeil chaegeul ingneunda', 'nah-neun meh-eel cheh-geul ing-neun-dah', 'I read every day'),
      sp('날씨가 좋았다', 'nalssiga joatda', 'nahl-ssee-gah joh-aht-ttah', 'The weather was good'),
      {
        say: 'In the plain -다 style, “I” is 나는, not 저는. You see it in diaries, essays and stories. In books, “he” is 그는 and “she” is 그녀는.',
        board: {
          title: 'Who is speaking?',
          lines: [
            '나는   I (diary, essay, story)',
            '우리는   we',
            '그는   he',
            '그녀는   she',
            '저는 goes with -요 and -ㅂ니다',
          ],
        },
      },
      { say: 'Compare the two voices. Spoken: 어제 영화를 봤어요. Written: 어제 영화를 봤다. Same meaning and same tense; only the ending and the audience change.' },
      ph('그는 문을 열고 들어갔다', 'geuneun muneul yeolgo deureogatda', 'geu-neun moo-neul yuhl-goh deu-ruh-gaht-ttah', 'He opened the door and went in'),
      {
        say: 'News has one more pattern, for reporting what someone said: -다고 말했다 or -다고 밝혔다. 밝히다 is to state, and it sounds official.',
        board: {
          title: 'Reporting words',
          lines: [
            '~다고 말했다   said that …',
            '~다고 밝혔다   stated that … (official)',
            '~다고 전했다   reported that …',
            '서울시는 도서관을 연다고 밝혔다.',
            '(Seoul said it will open a library.)',
          ],
        },
      },
      { say: 'Headlines are shorter still: nouns, no ending. 물가 3% 상승 is “Prices up 3%.” 상승 is built from roots: 상 means up, and 승 means rise.' },
      { say: 'A reading tip: the last word of a sentence in a book or paper almost always ends in -다. Find the -다, and you have found where the sentence stops.' },
      {
        check: {
          ask: 'A diary writer wants to write “I met a friend yesterday” in the written style. Which is right?',
          replies: ['어제 친구를 만난다', '어제 친구를 만났는다', '어제 친구를 만났다'],
          right: 2,
          why: 'Past in the written style is -았다/-었다: 만나다 becomes 만났다. 만난다 is the present, and 만났는다 mixes the two.',
        },
      },
      {
        check: {
          ask: 'A news article says the people “eat” something now. Which is the written present of 먹다?',
          replies: ['먹은다', '먹는다', '먹다'],
          right: 1,
          why: 'Verbs with a final consonant take 는다: 먹는다. The bare 먹다 is only the dictionary form.',
        },
      },
      {
        check: {
          ask: 'Which is right for “The weather is cold” in a book? (춥다 is an adjective.)',
          replies: ['날씨가 춥다', '날씨가 춥는다', '날씨가 춥은다'],
          right: 0,
          why: 'Adjectives stay in the dictionary form in the written style: 춥다. Only verbs add ㄴ다 or 는다.',
        },
      },
      {
        lab: {
          title: 'Reading a newspaper from the shelf',
          at: 2,
          intro: 'Come to the comics shelf. There is a newspaper on it. Read a few lines with me and find each sentence’s -다.',
          steps: [
            { do: 'Read the first line', see: '서울시는 다음 달 새 도서관을 연다. “The city of Seoul opens a new library next month.” 연다 is 열다, to open, in the plain present, with its ㄹ gone.' },
            {
              do: 'Read the second line',
              ask: '시민들은 환영했다. (시민 means citizens.) Past or present?',
              replies: ['Past: they welcomed it', 'Present: they welcome it', 'Future: they will welcome it'],
              right: 0,
              why: '했다 is the past of 하다. 환영하다 is to welcome, so the citizens welcomed it.',
            },
            {
              do: 'Turn a spoken line into print',
              ask: 'The reporter hears 학생들이 책을 읽어요. How does it read in the paper?',
              replies: ['학생들이 책을 읽은다', '학생들이 책을 읽다', '학생들이 책을 읽는다'],
              right: 2,
              why: '읽다 ends in a consonant and is a verb, so it takes 는다. 읽다 is only the dictionary form.',
            },
            {
              do: 'Read the last line',
              ask: '시장은 올해 안에 공사가 끝난다고 밝혔다. (시장 is the mayor here.) Who made the statement?',
              replies: ['The reporter', 'The citizens', 'The mayor'],
              right: 2,
              why: '시장 is the mayor, and 은 marks the topic. 밝혔다 means stated. The mayor stated that the construction will end this year.',
            },
          ],
          record: 'Write one real sentence from your day in the written style: first spoken, then in print.',
          after: 'You can now find where any sentence in print stops, and it is always the -다.',
        },
      },
      tr('He opened the door and went in', ['그는 문을 열고 들어갔다', '문을 열고 들어갔다', '그가 문을 열고 들어갔다', 'geuneun muneul yeolgo deureogatda', 'muneul yeolgo deureogatda', 'geuga muneul yeolgo deureogatda'], 'geuneun + muneul + yeolgo + deureogatda'),
      tr('Today I met a friend (diary style)', ['오늘 친구를 만났다', '오늘은 친구를 만났다', '나는 오늘 친구를 만났다', '오늘 나는 친구를 만났다', 'oneul chingureul mannatda', 'oneureun chingureul mannatda', 'naneun oneul chingureul mannatda', 'oneul naneun chingureul mannatda'], 'oneul + chingureul + mannatda'),
      tr('It rained (written style)', ['비가 왔다', '비가 내렸다', 'biga watda', 'biga naeryeotda'], 'biga + wa + tda'),
      {
        listen: {
          text: '비가 내렸다',
          ask: 'What does it say?',
          replies: ['It will rain', 'It rained', 'It does not rain'],
          right: 1,
          why: '내렸다 is the past of 내리다, to fall (rain falls). 비가 내렸다 is “It rained.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Take a sentence from your own day and write it three ways: spoken (-아요/어요), written (-다), and the news way (-다고 말했다).',
          example: '친구를 만나요. / 친구를 만난다. / 그는 친구를 만난다고 말했다.',
        },
      },
      { say: '잘했어요! Now you can open a newspaper without flinching. Next up: menus, signs, text messages and a webtoon page.' },
    ],
    recap: [
      'The written style ends in -다: verbs take -ㄴ다 or -는다 in the present, and adjectives and 이다 stay as they are.',
      'The past is -았다/-었다/했다, and the future or a guess is -(으)ㄹ 것이다. “Not” is 않다 or 아니다.',
      'In the -다 style, writers use 나는, 그는 and 그녀는, not 저는. News reports speech with -다고 말했다 or -다고 밝혔다.',
      'In print, each sentence stops at its -다. Headlines drop endings and use nouns.',
    ],
    words: [
      { term: '-ㄴ다 / -는다 (-nda / -neunda)', means: 'written present (verbs)', say: 'n-dah / neun-dah' },
      { term: '-았다 / -었다 (-atda / -eotda)', means: 'written past', say: 'aht-ttah / uht-ttah' },
      { term: '-(으)ㄹ 것이다 (-(eu)l geosida)', means: 'will; a guess (written)', say: 'l guh-shee-dah' },
      { term: '-다고 밝혔다 (-dago balkyeotda)', means: 'stated that', say: 'dah-goh bahl-kyuht-ttah' },
      { term: '나는 (naneun)', means: 'I (diary, story, essay)', say: 'nah-neun' },
      { term: '그는 (geuneun)', means: 'he', say: 'geu-neun' },
      { term: '그녀 (geunyeo)', means: 'she', say: 'geu-nyuh' },
      { term: '신문 (sinmun)', means: 'newspaper', say: 'sheen-moon' },
      { term: '기사 (gisa)', means: 'news article', say: 'gee-sah' },
      { term: '일기 (ilgi)', means: 'diary', say: 'eel-gee' },
      { term: '시민 (simin)', means: 'citizen', say: 'shee-min' },
      { term: '공사 (gongsa)', means: 'construction work', say: 'gohng-sah' },
    ],
    homework: {
      deed: 'Rewrite five spoken sentences in the written style',
      how: 'Write five things you said or did today in spoken Korean, then rewrite each ending in -다. Then find one paragraph of a real Korean news article and underline every -다 and the word before it. Read the paragraph aloud once.',
      link: 'https://en.dict.naver.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kor301-4',
    title: 'Menus, signs, text messages (ㅋㅋ, ㅠㅠ) and a webtoon page',
    minutes: 14,
    goals: [
      'Read a menu: dishes, servings, takeout and extras',
      'Read common signs and decode ㅋㅋ, ㅠㅠ and letter shortcuts',
      'Read a webtoon page, sound words included',
    ],
    steps: [
      {
        say: '안녕하세요! Now the Korean you meet outside class: menus, signs, text messages and comics. It looks messy, but you already have the tools.',
        board: {
          title: 'KOR 301 · Real Korean in the wild',
          lines: [
            'Menus: dishes, servings, prices',
            'Signs: short words, mostly roots',
            'Messages: ㅋㅋ, ㅠㅠ and letter shortcuts',
            'Webtoons: bubbles, captions and sounds',
          ],
        },
      },
      {
        say: 'Menus first. 김치찌개 is kimchi stew, 비빔밥 is mixed rice, 냉면 is cold noodles, and 불고기 is marinated beef. Prices are in won, like 9,000원.',
        board: {
          title: 'A menu (sample prices)',
          lines: [
            '김치찌개   9,000   kimchi stew',
            '비빔밥   10,000   mixed rice bowl',
            '냉면   8,000   cold noodles',
            '불고기   15,000   marinated beef',
            '2인분부터 주문 가능   orders from 2 servings',
          ],
        },
      },
      { say: 'Menu words use roots you know. 인분 is “servings”: 인 is person, 분 is portion. 2인분 is two servings, and many grill places say 2인분부터, “from two servings.”' },
      { say: 'More menu words. 주문 is an order, 추가 is an extra, and 포장 is takeout. 공기밥 추가 is an extra bowl of rice, and 포장 가능 means takeout is possible.' },
      {
        say: 'Signs are short and made of roots. 출 means out and 입 means in, so 출구 is an exit and 입구 is an entrance. 구 means opening.',
        board: {
          title: 'Signs',
          lines: [
            '출구   exit   (출 out + 구 opening)',
            '입구   entrance   (입 in + 구)',
            '비상구   emergency exit',
            '영업 중   open for business',
            '준비 중   getting ready (not open yet)',
          ],
        },
      },
      { say: 'More signs. 정기 휴무 is a regular closing day, 금연 is no smoking, 주차 금지 is no parking, and 당기세요 and 미세요 are “pull” and “push.” 중 means “in the middle of.”' },
      ph('김치찌개 2인분 주세요', 'gimchijjigae i-inbun juseyo', 'gim-chee-jji-geh ee-in-boon joo-seh-yoh', 'Two servings of kimchi stew, please'),
      ph('출구는 어디예요?', 'chulguneun eodiyeyo', 'chool-goo-neun uh-dee-eh-yoh', 'Where is the exit?'),
      ph('포장 가능해요?', 'pojang ganeunghaeyo', 'poh-jahng gah-neung-heh-yoh', 'Can I get it to go?'),
      ph('준비 중이에요', 'junbi jung-ieyo', 'joon-bee joong-ee-eh-yoh', 'We are getting ready (not open yet)'),
      sp('김치찌개 2인분 주세요', 'gimchijjigae i-inbun juseyo', 'gim-chee-jji-geh ee-in-boon joo-seh-yoh', 'Two servings of kimchi stew, please'),
      sp('출구는 어디예요?', 'chulguneun eodiyeyo', 'chool-goo-neun uh-dee-eh-yoh', 'Where is the exit?'),
      sp('대박! 진짜예요?', 'daebak! jinjjayeyo?', 'deh-bahk! jin-jjah-yeh-yoh', 'Wow! Really?'),
      { say: 'Now text messages. ㅋㅋ is laughing: it is the first letter of 크크, the sound of a chuckle. More ㅋ is a bigger laugh. ㅎㅎ is a softer, friendlier heh-heh.' },
      { say: 'ㅠㅠ and ㅜㅜ are tears: they look like eyes crying. People type them when they are sad or touched, as in 고마워요 ㅠㅠ, “thank you so much.”' },
      {
        say: 'Friends also type just the first letters: ㅇㅋ is 오케이, “OK.” ㄱㅅ is 감사, “thanks.” ㅇㅇ is 응응, “yeah.” ㅂㅂ is “bye-bye.”',
        board: {
          title: 'Letters in messages',
          lines: [
            'ㅋㅋ  ㅎㅎ   laughing',
            'ㅠㅠ  ㅜㅜ   tears: sad or touched',
            'ㅇㅋ   오케이, OK',
            'ㄱㅅ   감사, thanks',
            'ㅇㅇ   응응, yeah   ·   ㅂㅂ   bye-bye',
          ],
        },
      },
      { say: 'Friends also drop -요, so 고마워 instead of 고마워요. That is casual speech, and KOR 302 teaches when it is polite to use it.' },
      {
        say: 'Last, webtoons. They scroll down a phone screen, so read panel by panel. Speech sits in bubbles, a caption sets the scene, and big letters are sounds.',
        board: {
          title: 'Sounds in a webtoon',
          lines: [
            '쾅!   bang   ·   쿵!   thud',
            '똑똑   knock knock',
            '두근두근   heart pounding',
            '헉헉   panting',
            '반짝반짝   sparkling',
          ],
        },
      },
      {
        say: 'Sound words often come doubled, like 두근두근. Some copy a noise, like 똑똑. Others describe how something looks or feels, like 반짝반짝, twinkling.',
        board: {
          title: 'A webtoon page (practice)',
          lines: [
            '1 쾅!   caption: 늦잠 잔 날',
            '2 두근두근   “시험에 늦을 것 같아요!”',
            '3 헉헉   “어제 공부한 내용이 생각 안 나요 ㅠㅠ”',
            '4 반짝!   “어? 시험은 내일이에요!” ㅋㅋ',
          ],
        },
      },
      {
        check: {
          ask: 'A door sign says 정기 휴무: 매주 월요일. (정기 is regular, 매주 is every week.) What does it tell you?',
          replies: ['Closed every Monday', 'Open only on Monday', 'Closed this Monday only'],
          right: 0,
          why: '휴무 is a day off, and 정기 makes it regular. 매주 월요일 is every Monday: the shop is closed every Monday.',
        },
      },
      {
        check: {
          ask: 'You are alone at a grill place. The menu says 2인분부터 주문 가능. What does that mean for you?',
          replies: ['You can order one serving', 'You must order at least two servings', 'The dish costs two won'],
          right: 1,
          why: '부터 means “from.” Orders start at two servings, so one person has to order two or look for another dish.',
        },
      },
      {
        check: {
          ask: 'A friend answers your joke with ㅋㅋㅋ. What does that mean?',
          replies: ['They are angry', 'They are crying', 'They are laughing'],
          right: 2,
          why: 'ㅋ is the first letter of 크크, a chuckle. Three of them is a good laugh.',
        },
      },
      {
        lab: {
          title: 'Minji’s webtoon and phone',
          at: 2,
          intro: 'Come to the comics shelf. Minji has a webtoon open and her phone beside it. Read along with her.',
          steps: [
            { do: 'Take down the webtoon Minji recommends', see: 'It scrolls top to bottom. In the first panel a door slams: 쾅! There is no verb and no ending, only the sound. A caption reads 늦잠 잔 날.' },
            {
              do: 'Read the caption',
              ask: 'What does 늦잠 잔 날 mean? (늦잠 is sleeping in.)',
              replies: ['The day I overslept', 'A day to sleep in', 'The person who overslept'],
              right: 0,
              why: '잔 is 자다 with the past -(으)ㄴ, and 날 is “day.” The clause describes the noun: the day I overslept.',
            },
            {
              do: 'Look at panel 2',
              ask: '두근두근 floats by her face. What does it show?',
              replies: ['A knock at the door', 'Her heart pounding', 'Rain falling'],
              right: 1,
              why: '두근두근 is the sound of a pounding heart: nervous or excited. Knocking would be 똑똑.',
            },
            {
              do: 'Read her words',
              ask: '“시험에 늦을 것 같아요!” What does she think?',
              replies: ['She was late yesterday', 'She loves the test', 'She will probably be late for the test'],
              right: 2,
              why: '-(으)ㄹ 것 같아요 is “it seems it will,” a guess. 늦다 is to be late. She thinks she will be late.',
            },
            {
              do: 'Open Minji’s phone: 고마워요 ㅠㅠ',
              ask: 'What does ㅠㅠ add?',
              replies: ['Tears: touched, so thankful', 'A big laugh', 'A question'],
              right: 0,
              why: 'ㅠㅠ looks like crying eyes. After 고마워요 it means she is so thankful she is almost teary.',
            },
            {
              do: 'Read a friend’s answer: ㅇㅋ',
              ask: 'What is ㅇㅋ short for?',
              replies: ['감사, thanks', '오케이, OK', '안녕, hello'],
              right: 1,
              why: 'ㅇㅋ is the first letters of 오케이, “OK.” Thanks would be ㄱㅅ, short for 감사.',
            },
          ],
          record: 'Write two things you have seen in real Korean (a sign, a message) and what you now think they say.',
          after: 'Menus, signs, messages and comics follow rules too. The more you read them, the fewer you have to look up.',
        },
      },
      tr('exit', ['출구', 'chulgu'], '출 means out; chul + gu'),
      tr('entrance', ['입구', 'ipgu'], '입 means in; ip + gu'),
      tr('Two servings, please', ['2인분 주세요', '이인분 주세요', 'iinbun juseyo', 'i-inbun juseyo', '2 inbun juseyo'], 'i + inbun + juseyo'),
      {
        listen: {
          text: '준비 중이에요',
          ask: 'A shop owner says this at the door. What does it mean?',
          replies: ['Not open yet: getting ready', 'Come in, we are open', 'Closed for good'],
          right: 0,
          why: '준비 is preparation, and 중 is “in the middle of.” They are getting ready, so come back a little later.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List three signs or menu words you have seen, and decode each into roots you know.',
          example: '입구 = 입 in + 구 opening, so entrance; 포장 = takeout; 준비 중 = getting ready.',
        },
      },
      { say: '잘했어요! You now read menus, signs, messages and comics. Reading is the way this language opens up: keep doing it every day.' },
    ],
    recap: [
      'On menus: 인분 is servings, 주문 an order, 추가 an extra, 포장 takeout. 2인분부터 means “from two servings.”',
      'Signs are mostly roots: 출구 exit, 입구 entrance, 준비 중 getting ready, 정기 휴무 a regular day off.',
      'Messages: ㅋㅋ laughing, ㅠㅠ tears, and letters like ㅇㅋ, ㄱㅅ and ㅇㅇ stand for whole words.',
      'Webtoons put sounds in big letters: 쾅 bang, 똑똑 knock, 두근두근 a pounding heart.',
    ],
    words: [
      { term: '인분 (inbun)', means: 'serving, portion', say: 'in-boon' },
      { term: '주문 (jumun)', means: 'an order', say: 'joo-moon' },
      { term: '추가 (chuga)', means: 'an extra, an add-on', say: 'choo-gah' },
      { term: '포장 (pojang)', means: 'takeout, wrapping', say: 'poh-jahng' },
      { term: '출구 (chulgu)', means: 'exit', say: 'chool-goo' },
      { term: '입구 (ipgu)', means: 'entrance', say: 'eep-goo' },
      { term: '영업 중 (yeongeop jung)', means: 'open for business', say: 'yuhng-uhp joong' },
      { term: '준비 중 (junbi jung)', means: 'getting ready; not open yet', say: 'joon-bee joong' },
      { term: '정기 휴무 (jeonggi hyumu)', means: 'regular closing day', say: 'juhng-gee hyoo-moo' },
      { term: 'ㅋㅋ (keukeu)', means: 'laughing, in text', say: 'keu-keu' },
      { term: 'ㅠㅠ', means: 'tears: sad or touched, in text', say: 'yoo-yoo' },
      { term: 'ㅇㅋ', means: 'OK, in text', say: 'oh-keh-ee' },
      { term: '두근두근 (dugeundugeun)', means: 'a pounding heart (sound word)', say: 'doo-geun-doo-geun' },
      { term: '대박 (daebak)', means: 'wow; awesome', say: 'deh-bahk' },
    ],
    homework: {
      deed: 'Read one webtoon episode and a real menu in Korean',
      how: 'Open one free episode of a Korean webtoon and read it panel by panel. Write down ten things you noticed: three sound words, three texting shortcuts, and four words you could take apart into roots. Then look up a Korean restaurant’s menu online and read three dishes.',
      link: 'https://comic.naver.com/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'kor301-5',
    title: 'Stacked clauses: two clauses before one noun',
    minutes: 13,
    goals: [
      'Untangle a noun with two clauses stacked in front of it',
      'Use 이다, 있다, 없다, -고 있다 and 안 inside a clause',
      'Read -던 and -았던 for “used to” and “was”',
    ],
    steps: [
      {
        say: '안녕하세요! Unit 1 gave you three clauses. Now you will stack them. Long phrases are like knots: you pull them loose from the noun at the end.',
        board: {
          title: 'KOR 301 · Practice: stacked clauses',
          lines: [
            'One noun at the end, two clauses in front',
            '제가 어제 본 영화   the movie I saw yesterday',
            '친구가 추천한 영화   a movie my friend recommended',
            'Stacked: 제가 어제 본 영화를 추천한 친구',
          ],
        },
      },
      { say: 'Look at the stacked one: 제가 어제 본 영화를 추천한 친구. The last word is the noun, 친구, a friend. Everything before it describes that friend.' },
      {
        say: 'Read it back to front. The friend recommended the movie, and I saw that movie yesterday. “The friend who recommended the movie I saw yesterday.”',
        board: {
          title: 'Read from the noun, back to front',
          lines: [
            '제가 어제 본 영화를 추천한 친구',
            '친구   the noun, last: a friend',
            '추천한   who recommended',
            '영화를   the movie (what was recommended)',
            '제가 어제 본   that I saw yesterday',
          ],
        },
      },
      { say: 'Inside a clause the subject usually takes 이 or 가, not 은 or 는. And the noun is not repeated, so test by putting it back: 제가 영화를 봤다.' },
      {
        say: 'You can use 이다, 있다 and 없다 inside a clause too. With a noun, 이다 becomes 인: 학생인 친구 is “a friend who is a student.” 있다 and 없다 take 는.',
        board: {
          title: '이다, 있다, 없다 inside a clause',
          lines: [
            '학생인 친구   a friend who is a student',
            '시간이 있는 날   a day when I have time',
            '돈이 없는 사람   a person who has no money',
            '시간이 있을 때   when you have time (still ahead)',
          ],
        },
      },
      ph('시간이 있는 날', 'sigani inneun nal', 'shee-gah-nee in-neun nahl', 'A day when I have time'),
      ph('친구가 보낸 사진', 'chinguga bonaen sajin', 'chin-goo-gah boh-nehn sah-jin', 'The photo my friend sent'),
      { say: 'Notice 시간이 있을 때 uses the same 있다, with -(으)ㄹ for “still ahead.” You met 때 in KOR 202. It is a noun, so any clause can sit before it.' },
      sp('시간이 있을 때 와요', 'sigani isseul ttae wayo', 'shee-gah-nee ees-seul tteh wah-yoh', 'Come when you have time'),
      sp('돈이 없는 사람', 'doni eomneun saram', 'doh-nee uhm-neun sah-rahm', 'A person who has no money'),
      {
        say: 'Two more patterns. For “is …ing,” use -고 있는: 읽고 있는 책 is “the book I am reading.” For “not,” put 안 first or use -지 않는: 안 먹는 음식.',
        board: {
          title: 'Is …ing, and not',
          lines: [
            '읽고 있는 책   the book I am reading',
            '먹고 있는 사람   the person who is eating',
            '안 먹는 음식   food I do not eat',
            '먹지 않는 음식   the same, more formal',
            '비싸지 않은 옷   clothes that are not expensive',
          ],
        },
      },
      ph('읽고 있는 책', 'ilgo inneun chaek', 'il-goh in-neun chehk', 'The book I am reading'),
      sp('안 먹는 음식', 'an meongneun eumsik', 'ahn muhng-neun eum-sheek', 'Food I do not eat'),
      {
        say: 'Now looking back. -던 is for what you used to do: 살던 집 is “the house I used to live in.” For adjectives, -았던 and -었던 say “that was”: 작았던 방.',
        board: {
          title: '-던, -았던 · looking back',
          lines: [
            '살던 집   the house where I used to live',
            '다니던 학교   the school I used to attend',
            '작았던 방   the room that was small',
            '어릴 때 살던 집   the house I lived in as a child',
          ],
        },
      },
      ph('제가 어릴 때 살던 집', 'jega eoril ttae saldeon jip', 'jeh-gah uh-ril tteh sahl-duhn jeep', 'The house I lived in as a child'),
      { say: 'A particle after the whole phrase belongs to the noun, not to the clause. 친구가 어제 보낸 사진을 봤어요: the photo is what I looked at, so 을 sits after 사진.' },
      {
        check: {
          ask: 'What does 친구가 어제 보낸 사진 mean?',
          replies: ['The photo my friend sent yesterday', 'The friend who sent a photo yesterday', 'The photo I will send my friend'],
          right: 0,
          why: 'The last word, 사진, is the noun: a photo. 친구가 보낸 describes it: my friend sent it. A friend who sent a photo would end in 친구.',
        },
      },
      { say: 'The first mistake: taking a verb inside a clause for the main verb. The main verb stays at the very end, after all the clauses.' },
      {
        check: {
          ask: 'Which means “food I do not eat”?',
          replies: ['안 먹은 음식', '안 먹을 음식', '안 먹는 음식'],
          right: 2,
          why: 'It is a habit that holds now, so -는: 안 먹는 음식. 안 먹은 is food I did not eat, in the past, and 안 먹을 is food I will not eat.',
        },
      },
      { say: 'The second mistake: adding 는 to an adjective, as in 크는 집. Adjectives take -(으)ㄴ: 큰 집. Only 있다 and 없다 words take 는, like 맛있는 음식.' },
      {
        check: {
          ask: 'Which is right for “the room that was small”? (작다 is to be small.)',
          replies: ['작는 방', '작은 방', '작았던 방'],
          right: 2,
          why: 'It is about the past, so an adjective takes -았던: 작았던 방. 작은 방 is a room that is small now, and 작는 does not exist.',
        },
      },
      {
        note: {
          prompt: 'Write a stacked phrase about your own week: a friend, a thing and a day. Then write it back to front in English.',
          example: '제가 지난주에 산 책을 빌린 친구: the friend who borrowed the book I bought last week.',
        },
      },
      {
        lab: {
          title: 'Untangling Grandmother’s long sentences',
          at: 1,
          intro: 'Come to the dinner table. Grandmother Bok never says anything short. Let us untie her sentences from the noun back.',
          steps: [
            {
              do: 'Hear her about the stew: 어제 시장에서 산 생선으로 만든 찌개예요',
              ask: 'What is the noun at the end?',
              replies: ['시장, the market', '생선, the fish', '찌개, the stew'],
              right: 2,
              why: 'Read to the end of the noun phrase: 찌개, stew. 예요 is only “it is.” The rest describes the stew.',
            },
            {
              do: 'Ask what was bought at the market',
              ask: 'In 어제 시장에서 산 생선, what was bought?',
              replies: ['The fish', 'The stew', 'The market'],
              right: 0,
              why: '산 is 사다, to buy, in the past. 생선 is the noun it describes: the fish bought yesterday at the market.',
            },
            {
              do: 'Hear her about the photo: 제가 어릴 때 살던 집 사진이에요',
              ask: 'What is the photo of?',
              replies: ['A house I lived in as a child', 'A child who lives in a house', 'A house I will live in'],
              right: 0,
              why: '살던 is -던, what I used to do. 집 is the house, and 사진 at the end is the photo. A photo of the house I lived in as a child.',
            },
            {
              do: 'Hear her about the guest: 시간이 있는 사람은 더 먹어요',
              ask: 'Who should eat more?',
              replies: ['A person who has no time', 'A person who has time', 'A person who already ate'],
              right: 1,
              why: '시간이 있는 is “who has time,” with 는 after 있다. 사람은 is the person she talks about.',
            },
            { do: 'Thank her', see: 'Bok laughs and passes the rice. 어른들 말은 길지만 끝에 명사가 있어요. Long sentences, but there is always a noun at the end to hold.' },
          ],
          record: 'Write one of Grandmother’s sentences in your own words: the noun first, then each clause.',
          after: 'You took three long phrases apart without losing your place. That is the whole skill.',
        },
      },
      tr('a day when I have time', ['시간이 있는 날', '시간 있는 날', 'sigani inneun nal', 'sigan inneun nal'], 'sigani + inneun + the noun “day”'),
      tr('the book my friend is reading', ['친구가 읽고 있는 책', '친구가 읽는 책', 'chinguga ilgo inneun chaek', 'chinguga ingneun chaek'], 'chinguga + the “is reading” clause + chaek'),
      {
        listen: {
          text: '친구가 어제 보낸 사진',
          ask: 'What did she describe?',
          replies: ['A friend I met yesterday', 'A photo I will send', 'A photo a friend sent yesterday'],
          right: 2,
          why: '보낸 is the past of 보내다, to send. 사진 is the noun at the end. The photo a friend sent yesterday.',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! You can now pull apart a long phrase. Next we practice guessing words from their roots, and learn where those guesses go wrong.' },
    ],
    recap: [
      'A long phrase can stack clauses before one noun. Find the noun last, then read back to front.',
      'Inside a clause: 이다 becomes 인, 있다 and 없다 take 는, -고 있는 means “is …ing,” and 안 or -지 않는 means “not.”',
      '-던 is “used to” and -았던 or -었던 is “that was.” Adjectives take -(으)ㄴ, never 는.',
      'The main verb stays at the end. A particle after the noun belongs to the noun, not the clause.',
    ],
    words: [
      { term: '-인 (-in)', means: 'who is, that is (a noun + 이다)', say: 'in' },
      { term: '-고 있는 (-go inneun)', means: 'who is …ing', say: 'goh in-neun' },
      { term: '-던 (-deon)', means: 'used to; what went on back then', say: 'duhn' },
      { term: '-았던 / -었던 (-atdeon)', means: 'that was (past)', say: 'aht-duhn' },
      { term: '안 -는 (an -neun)', means: 'that I do not …', say: 'ahn neun' },
      { term: '어릴 때 (eoril ttae)', means: 'when I was little', say: 'uh-ril tteh' },
      { term: '보내다 (bonaeda)', means: 'to send', say: 'boh-neh-dah' },
      { term: '사진 (sajin)', means: 'photo', say: 'sah-jin' },
      { term: '시장 (sijang)', means: 'market', say: 'shee-jahng' },
      { term: '생선 (saengseon)', means: 'fish (as food)', say: 'saeng-suhn' },
      { term: '다니다 (danida)', means: 'to attend; to go regularly', say: 'dah-nee-dah' },
    ],
    homework: {
      deed: 'Untangle five long Korean phrases and write five of your own',
      how: '1. Open a Korean Wikipedia article on a food or a place you like. 2. Find five phrases with two clauses before a noun (look for two -는, -(으)ㄴ or -(으)ㄹ words in a row). 3. For each, write the noun, then each clause back to front, then the English. 4. Write five stacked phrases about your own week. 5. Keep all ten on one page.',
      link: 'https://ko.wikipedia.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'kor301-6',
    title: 'Roots at work: 회, 실, 원, 전 and where guesses fail',
    minutes: 14,
    goals: [
      'Guess office and town words from the roots 회, 실, 원 and 전',
      'Tell apart roots that sound the same, like 원 and 국',
      'Catch a wrong guess and fix it with the setting',
    ],
    steps: [
      {
        say: '안녕하세요! In lesson 2 you learned to split a word into roots. Today you practice on words from offices and towns, and on the traps that trip everyone.',
        board: {
          title: 'KOR 301 · Practice: roots at work',
          lines: [
            'Split → give each root a meaning → combine → check',
            '회 gathering · 실 room · 원 member / institution',
            '전 before · 후 after (and 전 = electric)',
            'Silly meaning? Wrong root. Try another.',
          ],
        },
      },
      {
        say: '회 means a gathering. 회사 is a company, 회의 is a meeting, and 회원 is a member of a group. 대회 is a big gathering, such as a contest.',
        board: {
          title: '회 (會) · gathering',
          lines: [
            '회사   company   (회 + 사)',
            '회의   meeting',
            '회원   member   (회 + 원)',
            '대회   a contest, a convention   (대 big + 회)',
          ],
        },
      },
      { say: '실 means room. 사무실 is an office, 교실 is a classroom, and 회의실 is a meeting room. Notice 회의실 is just two roots you know, 회의 and 실, stacked.' },
      {
        say: 'Now a trap. 원 is really two roots that sound alike. After a person word it means a member or staff. After a place word it means an institution.',
        board: {
          title: '원 · two roots, one sound',
          lines: [
            '직원   employee   (직 job + 원 member)',
            '공무원   civil servant',
            '병원   hospital   (병 illness + 원 institution)',
            '학원   private academy   (학 + 원)',
            '9,000원   9,000 won: money!',
          ],
        },
      },
      { say: 'The setting decides. A number before 원 means money, the won. A person word before it means a member, and a place word means an institution.' },
      {
        say: '전 means before and 후 means after. 오전 is “before noon,” the morning, and 오후 is “after noon.” You will see them on every clock.',
        board: {
          title: '전 (前) before · 후 (後) after',
          lines: [
            '오전   AM   (오 midday + 전 before)',
            '오후   PM   (오 + 후 after)',
            '식전   before a meal',
            '식후   after a meal',
          ],
        },
      },
      { say: 'But 전 is also the root for electricity, as in 전화, a telephone, and 전기, electric power. Same sound, different root. Only the setting tells you which.' },
      ph('오전 아홉 시 회의', 'ojeon ahop si hoeui', 'oh-juhn ah-hohp shee hweh-ee', 'A nine AM meeting'),
      ph('직원 전용이에요', 'jigwon jeonyongieyo', 'jig-wuhn juh-nyohng-ee-eh-yoh', 'It is for staff only'),
      ph('회의실이 어디예요?', 'hoeuisiri eodiyeyo', 'hweh-ee-shee-ree uh-dee-eh-yoh', 'Where is the meeting room?'),
      ph('병원은 어디예요?', 'byeongwoneun eodiyeyo', 'byuhng-wuh-neun uh-dee-eh-yoh', 'Where is the hospital?'),
      sp('저는 회사원이에요', 'jeoneun hoesawonieyo', 'juh-neun hweh-sah-wuh-nee-eh-yoh', 'I am an office worker'),
      sp('오후 세 시에 만나요', 'ohu se sie mannayo', 'oh-hoo seh shee-eh mahn-nah-yoh', 'Let us meet at three PM'),
      sp('약국은 병원 앞에 있어요', 'yakgugeun byeongwon ape isseoyo', 'yahk-goo-geun byuhng-wuhn ah-peh ees-suh-yoh', 'The pharmacy is in front of the hospital'),
      { say: 'Another trap in plain sight: 약국 is a pharmacy. 약 is medicine, but 국 here is not “country.” It is another root meaning an office or bureau.' },
      { say: 'Medicine labels use these roots too: 식후 30분 is thirty minutes after a meal. Follow your pharmacist and your doctor, not a guess.' },
      {
        say: 'How do you catch a wrong guess? Ask if the meaning makes sense in the setting. “Medicine country” does not. Then try another meaning of that sound.',
        board: {
          title: 'Catching a wrong root',
          lines: [
            '1. Guess from the roots you know',
            '2. Does it make sense in the setting?',
            '3. Silly? Try another meaning of the sound',
            '4. Look it up: the dictionary shows the root',
          ],
        },
      },
      { say: 'Naver’s dictionaries show the Chinese character behind each root, so you can see which one a word uses. A guess is a first draft; look it up.' },
      {
        check: {
          ask: 'A door sign says 직원 전용. (전용 means for the exclusive use of.) Who may go in?',
          replies: ['Customers only', 'Staff only', 'Club members only'],
          right: 1,
          why: '직 is job and 원 after a person word is a member: 직원, an employee. 전용 means for their use only. Staff only.',
        },
      },
      {
        check: {
          ask: 'A menu lists 비빔밥 10,000원. What is 원 here?',
          replies: ['A member', 'A hospital', 'Won, the money'],
          right: 2,
          why: 'A number comes before it, so 원 is the Korean won. After a person word it would mean member, and after a place word an institution.',
        },
      },
      {
        check: {
          ask: 'A medicine label says 식후 30분. When is it meant to be taken?',
          replies: ['Thirty minutes after a meal', 'Thirty minutes before a meal', 'At 30 past noon'],
          right: 0,
          why: '식 is meal and 후 is after: 식후, after a meal. Before a meal would be 식전. Always follow the pharmacist’s own instructions too.',
        },
      },
      {
        explain: {
          ask: 'Explain how to catch a wrong root guess. Use 약국 or 원 as your example.',
          look: ['setting', 'silly', 'dictionary', 'root'],
          model: 'Guess first, then ask if it makes sense in the setting. 약국 as “medicine country” is silly, so 국 must be a different root, office. Then check a dictionary.',
        },
      },
      {
        lab: {
          title: 'Detective at the newspaper shelf',
          at: 2,
          intro: 'Come to the comics shelf. Minji keeps old ads and notices here. Guess each one from its roots, then check yourself.',
          steps: [
            {
              do: 'Read a shop ad: 회원 할인 10%',
              ask: 'Who gets 10% off? (할인 means discount.)',
              replies: ['Members', 'Staff', 'Nobody'],
              right: 0,
              why: '회 is gathering and 원 after a person word is a member: 회원. The ad offers members a discount.',
            },
            {
              do: 'Read a flyer: 영어 학원 등록',
              ask: 'What is it for? (등록 means signing up.)',
              replies: ['Joining a hospital', 'Registering a company', 'Signing up at an English academy'],
              right: 2,
              why: '학 is study and 원 after a place word is an institution: 학원, an academy. 영어 is English.',
            },
            {
              do: 'Read a map caption: 병원 앞 약국',
              ask: 'Where is the pharmacy?',
              replies: ['In front of the hospital', 'Inside the hospital', 'Behind the hospital'],
              right: 0,
              why: '병원 is the hospital, 앞 is in front, and 약국 is a pharmacy. 국 here is “office,” not country.',
            },
            {
              do: 'Read a notice: 오전 9시 회의',
              ask: 'When is the meeting?',
              replies: ['Nine PM', 'Nine in the morning', 'On the ninth floor'],
              right: 1,
              why: '오전 is before noon, so the morning. 9시 is nine o’clock. 회의 is a meeting.',
            },
            { do: 'Tally your guesses', see: 'Four guesses, and every wrong turn had a silly meaning that gave it away. That is how translators check themselves, too.' },
          ],
          record: 'Write two words where a root could mislead you, and how you would check each one.',
          after: 'Good detective work. When a guess feels silly, trust that feeling and look it up.',
        },
      },
      tr('Where is the meeting room?', ['회의실이 어디예요?', '회의실은 어디예요?', '회의실 어디예요?', 'hoeuisiri eodiyeyo', 'hoeuisireun eodiyeyo', 'hoeuisil eodiyeyo'], 'hoeuisil + the “where is it” ending'),
      tr('I am an office worker.', ['저는 회사원이에요', '저는 회사원입니다', '회사원이에요', '제가 회사원이에요', 'jeoneun hoesawonieyo', 'hoesawonieyo', 'jega hoesawonieyo'], 'hoesawon + the “I am” ending'),
      {
        listen: {
          text: '병원 앞에 약국이 있어요',
          ask: 'Where is the pharmacy?',
          replies: ['Behind the hospital', 'Inside the hospital', 'In front of the hospital'],
          right: 2,
          why: '앞 is “in front.” 병원 앞에 약국이 있어요: there is a pharmacy in front of the hospital.',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! Roots give you a first guess, and setting and a dictionary check it. Next we read a whole news story, line by line.' },
    ],
    recap: [
      '회 is a gathering, 실 is a room, 전 is before, and 후 is after. They build 회사, 회의실, 오전 and 오후.',
      '원 after a person word means a member (직원), after a place word an institution (병원), and after a number it is the won.',
      'Roots that sound alike can mislead: 전 is also electric (전화), and 국 in 약국 means office, not country.',
      'Check a guess against the setting. If it is silly, try another root, then look the word up. Follow the label or professional for medicine.',
    ],
    words: [
      { term: '회사 (hoesa)', means: 'company', say: 'hweh-sah' },
      { term: '회의 (hoeui)', means: 'meeting', say: 'hweh-ee' },
      { term: '회원 (hoewon)', means: 'member', say: 'hweh-won' },
      { term: '사무실 (samusil)', means: 'office (the room)', say: 'sah-moo-shil' },
      { term: '직원 (jigwon)', means: 'employee, staff', say: 'jig-won' },
      { term: '병원 (byeongwon)', means: 'hospital', say: 'byuhng-won' },
      { term: '학원 (hagwon)', means: 'private academy', say: 'hah-gwon' },
      { term: '약국 (yakguk)', means: 'pharmacy', say: 'yahk-gook' },
      { term: '오전 (ojeon)', means: 'morning, AM', say: 'oh-juhn' },
      { term: '오후 (ohu)', means: 'afternoon, PM', say: 'oh-hoo' },
      { term: '전화 (jeonhwa)', means: 'telephone', say: 'juhn-hwah' },
      { term: '식후 (sikhu)', means: 'after a meal', say: 'shee-koo' },
    ],
    homework: {
      deed: 'Decode twelve root words from real Korean signs and ads',
      how: '1. Look at Korean signs, ads or shop pages online (a map app’s place names work well). 2. Pick twelve words that use roots from lessons 2 and 6. 3. Make a table: word, roots and meanings, your guess, the dictionary’s answer, right or wrong. 4. Count your hits, and write what misled you on the misses.',
      link: 'https://hanja.dict.naver.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'kor301-7',
    title: 'Reading a news story line by line',
    minutes: 14,
    goals: [
      'Name the parts of a short news story',
      'Read who said what, how much changed, and what is planned',
      'Use roots to read headline words like 증가 and 감소',
    ],
    steps: [
      {
        say: '안녕하세요! In lesson 3 you met the plain -다 style. Today you read a whole short news story with it, the way a reporter or a reader at a company would.',
        board: {
          title: 'KOR 301 · Reading a news story',
          lines: [
            'Headline: nouns, no ending',
            'First sentence: who did what',
            'Source: 에 따르면 · -다고 밝혔다',
            'Details: numbers, time words, plans',
            'Quote: “…”고 말했다',
          ],
        },
      },
      { say: 'The sample story today is invented, about a made-up city called 한빛시. The grammar and the words are real, and the figures are for practice only.' },
      {
        say: 'Headlines drop the verb ending and use roots. 시립도서관 이용자 20% 증가. 이용자 is use plus person, a user. 증가 is “increase.” Users up twenty percent.',
        board: {
          title: 'Headline roots: up and down',
          lines: [
            '증가   increase   (증 grow + 가 add)',
            '감소   decrease   (감 reduce + 소 less)',
            '이용자   user   (이용 use + 자 person)',
            '늘다 / 줄다   to grow / to shrink (everyday words)',
          ],
        },
      },
      { say: 'Reporters love numbers and time words. 지난해 is last year, 올해 is this year, and 내년 is next year. 지난달, 이번 달 and 다음 달 are last month, this month and next.' },
      { say: 'To compare, use 보다, “than,” which you met in KOR 202. 지난해보다 20% 늘었다 means “it grew twenty percent compared with last year.”' },
      {
        say: 'To name a source, a story uses 에 따르면, “according to,” or ends with -다고 밝혔다, “stated that.” Find the source first, and you know who to credit.',
        board: {
          title: 'Source and claim',
          lines: [
            '연구소에 따르면   according to the institute',
            '시는 …다고 밝혔다   the city stated that …',
            '시장은 …다고 말했다   the mayor said that …',
            '“…”고 말했다   said “…”',
          ],
        },
      },
      { say: 'Now ongoing things and plans. -고 있다 in print is “is …ing”: 늘고 있다 is “is growing.” And -기로 했다 is “decided to,” while -(으)ㄹ 예정이다 is “is scheduled to.”' },
      {
        say: 'Here is the sample story, sentence by sentence. Watch where each sentence stops: at its -다. Then ask who, what, how much, and when.',
        board: {
          title: 'The sample story (invented)',
          lines: [
            '한빛시는 올해 시립도서관 이용자가 지난해보다',
            '20% 늘었다고 밝혔다.',
            '도서관은 다음 달부터 밤 아홉 시까지 문을 열기로 했다.',
            '새 도서관은 내년 봄에 문을 열 예정이다.',
          ],
        },
      },
      { say: 'Sentence one: Hanbit City stated that this year’s library users grew 20 percent over last year. The source is the city; the claim is the growth.' },
      { say: 'Sentence two: the library decided to stay open until nine at night from next month. Sentence three: a new library is due to open next spring.' },
      ph('이용자가 늘고 있다', 'iyongjaga neulgo itda', 'ee-yohng-jah-gah neul-goh it-ttah', 'The number of users is growing'),
      ph('지난해보다 늘었다', 'jinanhaeboda neureotda', 'jee-nahn-heh-boh-dah neu-ruht-ttah', 'It grew compared with last year'),
      ph('내년 봄에 문을 열 예정이다', 'naenyeon bome muneul yeol yejeongida', 'neh-nyuhn boh-meh moo-neul yuhl yeh-juhng-ee-dah', 'It is scheduled to open next spring'),
      ph('다음 달부터 문을 열기로 했다', 'daeum dalbuteo muneul yeolgiro haetda', 'dah-eum dahl-boo-tuh moo-neul yuhl-gee-roh hehtt-dah', 'It decided to open from next month'),
      sp('시는 늘었다고 밝혔다', 'sineun neureotdago balkyeotda', 'shee-neun neu-ruht-dah-goh bahl-kyuht-ttah', 'The city stated that it grew'),
      sp('저녁에 갈 곳이 생겼다', 'jeonyeoge gal gosi saenggyeotda', 'juh-nyuh-geh gahl goh-shee saeng-gyuht-ttah', 'A place to go in the evening has appeared'),
      sp('집 근처에 새 도서관이 열린다', 'jip geuncheoe sae doseogwani yeollinda', 'jeep geun-chuh-eh seh doh-suh-gwah-nee yuhl-lin-dah', 'A new library opens near home'),
      { say: 'A quote keeps its own -다, then adds 고 and a speaking verb: “갈 곳이 생겨서 좋다”고 말했다. “I am glad to have a place to go,” he said.' },
      { say: 'Build a habit: after each sentence ask who, what, how much, when, and who said it. A news sentence nearly always answers at least three.' },
      {
        check: {
          ask: 'A headline says 이용자 감소. What happened?',
          replies: ['The number of users went up', 'The number of users stayed the same', 'The number of users went down'],
          right: 2,
          why: '감 means reduce and 소 means less, so 감소 is a decrease. The opposite is 증가, an increase.',
        },
      },
      {
        check: {
          ask: 'What does 새 도서관은 내년 봄에 문을 열 예정이다 say?',
          replies: ['The new library opened last spring', 'The new library is scheduled to open next spring', 'The new library will never open'],
          right: 1,
          why: '내년 is next year, and -(으)ㄹ 예정이다 is “is scheduled to.” So it opens next spring, and has not opened yet.',
        },
      },
      {
        check: {
          ask: 'The story says 연구소에 따르면 … Who is the source of the claim?',
          replies: ['The research institute', 'The reporter', 'A neighbor'],
          right: 0,
          why: '에 따르면 means “according to.” 연구소 is a research institute, so it is the one making the claim.',
        },
      },
      {
        explain: {
          ask: 'Explain how you find the source and the claim in a sentence ending with -다고 밝혔다.',
          look: ['source', '밝혔다', 'before', 'claim'],
          model: 'The source comes first, marked with 는 or 은, such as 시는. The claim sits before -다고 밝혔다. So the city is the one who stated it, and what comes before is what it stated.',
        },
      },
      {
        lab: {
          title: 'The article on the newspaper shelf',
          at: 2,
          intro: 'Come to the shelf. Minji pinned the sample story to the board. Let us read it like a reporter checking facts.',
          steps: [
            {
              do: 'Read the headline: 시립도서관 이용자 20% 증가',
              ask: 'What changed?',
              replies: ['Library users went up 20 percent', 'Library users went down 20 percent', 'The library opened for 20 days'],
              right: 0,
              why: '증가 is an increase and 20% is the size of it. 이용자 is users, so users went up twenty percent.',
            },
            {
              do: 'Read the lead: 한빛시는 올해 이용자가 지난해보다 늘었다고 밝혔다',
              ask: 'Who made the statement?',
              replies: ['The library users', 'The city, 한빛시', 'The reporter'],
              right: 1,
              why: 'The sentence begins 한빛시는 and ends 밝혔다. The city stated it.',
            },
            {
              do: 'Read the second line: 밤 아홉 시까지 문을 열기로 했다',
              ask: 'What did the library decide?',
              replies: ['To close at nine in the morning', 'To open its doors until nine at night', 'To open at nine at night'],
              right: 1,
              why: '밤 is night, 까지 is until, 문을 열다 is to open the doors, and -기로 했다 is “decided to.”',
            },
            {
              do: 'Read the plan: 내년 봄에 문을 열 예정이다',
              ask: 'Has the new library opened?',
              replies: ['Yes, last spring', 'Not yet: it is planned for next spring', 'It opened this morning'],
              right: 1,
              why: '-(으)ㄹ 예정이다 describes a plan, so it has not opened yet.',
            },
            { do: 'Pin your summary', see: 'In one line: users up 20 percent, longer hours from next month, a new library next spring. You just did what a media monitor does all day.' },
          ],
          record: 'Write the story in two sentences of English, with the source named.',
          after: 'You read three sentences of real news grammar and kept every fact in order.',
        },
      },
      tr('The library opens next spring (written style).', ['도서관은 내년 봄에 문을 연다', '도서관이 내년 봄에 문을 연다', '도서관은 내년 봄에 문을 열 예정이다', '도서관이 내년 봄에 문을 열 예정이다', 'doseogwaneun naenyeon bome muneul yeonda', 'doseogwani naenyeon bome muneul yeonda', 'doseogwaneun naenyeon bome muneul yeol yejeongida'], 'doseogwan + naenyeon bom + “opens the door”'),
      tr('The number of users grew 20 percent.', ['이용자가 20% 늘었다', '이용자가 20퍼센트 늘었다', '이용자가 20퍼센트 증가했다', '이용자가 이십 퍼센트 늘었다', '이용자가 20% 증가했다', 'iyongjaga isip peosenteu neureotda', 'iyongjaga isip peosenteu jeunggahaetda'], 'iyongjaga + the number + a verb for “grew”'),
      {
        listen: {
          text: '이용자가 감소했다',
          ask: 'What happened to the number of users?',
          replies: ['It went up', 'It stayed the same', 'It went down'],
          right: 2,
          why: '감소했다 is the past of 감소하다, to decrease. The number went down.',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! A news story is just a few sentences with the same questions behind each. Next we practice the messiest Korean of all: chats, menus and comics.' },
    ],
    recap: [
      'A news story has a headline of nouns and roots, a first sentence of who did what, a source, details, and often a quote.',
      '증가 is an increase and 감소 is a decrease. Time words: 지난해, 올해, 내년, and 지난달, 이번 달, 다음 달.',
      'Sources: 에 따르면 and -다고 밝혔다. Plans: -기로 했다 is “decided to,” and -(으)ㄹ 예정이다 is “is scheduled to.”',
      'After each sentence ask who, what, how much, when, and who said it. Then write a one-line summary.',
    ],
    words: [
      { term: '증가 (jeungga)', means: 'increase', say: 'jeung-gah' },
      { term: '감소 (gamso)', means: 'decrease', say: 'gahm-soh' },
      { term: '이용자 (iyongja)', means: 'user', say: 'ee-yohng-jah' },
      { term: '지난해 (jinanhae)', means: 'last year', say: 'jee-nahn-heh' },
      { term: '올해 (orae)', means: 'this year', say: 'ohl-heh' },
      { term: '내년 (naenyeon)', means: 'next year', say: 'neh-nyuhn' },
      { term: '에 따르면 (e ttareumyeon)', means: 'according to', say: 'eh ttah-reu-myuhn' },
      { term: '-기로 했다 (-giro haetda)', means: 'decided to', say: 'gee-roh hehtt-dah' },
      { term: '-(으)ㄹ 예정이다 (yejeongida)', means: 'is scheduled to', say: 'yeh-juhng-ee-dah' },
      { term: '도서관 (doseogwan)', means: 'library', say: 'doh-suh-gwahn' },
      { term: '연구소 (yeonguso)', means: 'research institute', say: 'yuhn-goo-soh' },
    ],
    homework: {
      deed: 'Read one real Korean news story and write a one-page summary',
      how: '1. On a Korean news site, pick a short story (under ten sentences) about something you care about. 2. Circle the roots in the headline and guess them. 3. Mark the source phrase, every number and every time word. 4. Write three sentences of English that name the source and keep the numbers right. 5. List ten new words with their roots.',
      link: 'https://news.naver.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'kor301-8',
    title: 'Messy real text: group chats, delivery apps and comics',
    minutes: 14,
    goals: [
      'Read a group chat with friends’ casual endings and letter codes',
      'Read a delivery app’s fees, minimums and options',
      'Follow a webtoon panel by panel, sounds included',
    ],
    steps: [
      {
        say: '안녕하세요! The Korean people actually use all day is messy: short, casual and full of codes. Today you practice on a chat, a delivery app and a webtoon.',
        board: {
          title: 'KOR 301 · Practice: messy text',
          lines: [
            'Chats: casual endings, dropped words, letter codes',
            'Apps: fees, minimums, options, ratings',
            'Webtoons: bubbles, captions, sound words',
            'Read for the message first, grammar second',
          ],
        },
      },
      { say: 'In a chat, friends drop -요. 뭐 먹을래? is “What do you want to eat?” 치킨 먹자 is “Let’s eat chicken.” -자 is the friends’ version of “let’s.”' },
      {
        say: 'Letter codes are initials of words. ㄱㄱ is 고고, “let’s go.” ㅊㅋ is 축하, “congratulations.” ㅈㅅ is 죄송, “sorry.” ㅅㄱ is 수고, “thanks for your effort.”',
        board: {
          title: 'More letter codes',
          lines: [
            'ㄱㄱ   고고, let’s go',
            'ㅊㅋ   축하, congratulations',
            'ㅈㅅ   죄송, sorry',
            'ㅅㄱ   수고, thanks for your effort',
            '^^  friendly smile   ·   ㅡㅡ  annoyed or flat',
          ],
        },
      },
      { say: 'Be careful: ㅋㅋ does not always mean something is funny. After an awkward line it can be a nervous laugh. Read the whole message, not just the code.' },
      {
        say: 'Friends use a few endings again and again. You know most of them already: they are the polite endings with the -요 taken off.',
        board: {
          title: 'Casual endings (friends)',
          lines: [
            '먹어?   Are you eating?   (먹어요 without 요)',
            '먹자   let’s eat',
            '먹을래?   do you want to eat?',
            '갈게   I’ll go (a promise)',
          ],
        },
      },
      { say: 'Chats also skip spaces and shorten words. When a line looks like a jam of letters, read it aloud. The sounds often give you the words.' },
      ph('오늘 저녁 뭐 먹을래?', 'oneul jeonyeok mwo meogeullae', 'oh-neul juh-nyuhk mwuh muh-geul-leh', 'What do you want to eat tonight?'),
      ph('치킨 먹자', 'chikin meokja', 'chee-kin muhk-jjah', 'Let us eat chicken'),
      ph('일곱 시에 우리 집에서 보자', 'ilgop sie uri jibeseo boja', 'il-gohp shee-eh oo-ree jee-beh-suh boh-jah', 'See you at my place at seven'),
      ph('나 조금 늦을 것 같아', 'na jogeum neujeul geot gata', 'nah joh-geum neu-jeul guht gah-tah', 'I think I will be a little late'),
      sp('오늘 저녁 뭐 먹을래?', 'oneul jeonyeok mwo meogeullae', 'oh-neul juh-nyuhk mwuh muh-geul-leh', 'What do you want to eat tonight?'),
      sp('괜찮아, 천천히 와', 'gwaenchana, cheoncheonhi wa', 'gwen-chah-nah, chuhn-chuhn-hee wah', 'It is fine, take your time'),
      { say: 'Delivery apps like 배달의민족 and 쿠팡이츠 are built from words you can now read. 배달 is delivery, 최소 주문 금액 is the minimum order, and 배달비 is the delivery fee.' },
      {
        say: 'Look at a sample order screen. Read each line for money. The restaurant needs a 15,000원 minimum, and the delivery fee is 3,000원, added on top.',
        board: {
          title: 'A delivery screen (sample)',
          lines: [
            '치킨   18,000원',
            '최소 주문 금액   15,000원',
            '배달비   3,000원',
            '맵기 선택: 순한 맛 · 보통 맛 · 매운 맛',
            '리뷰 이벤트: 음료 서비스',
          ],
        },
      },
      { say: '맵기 is how spicy, from 맵다. 순한 맛 is mild, 보통 맛 is regular and 매운 맛 is spicy. And 서비스 on Korean menus means a free extra, not service.' },
      ph('최소 주문 금액이 얼마예요?', 'choeso jumun geumaegi eolmayeyo', 'cheh-soh joo-moon geu-meh-gee uhl-mah-yeh-yoh', 'What is the minimum order amount?'),
      sp('배달비는 삼천 원이에요', 'baedalbineun samcheon wonieyo', 'beh-dahl-bee-neun sahm-chuhn wuh-nee-eh-yoh', 'The delivery fee is three thousand won'),
      { say: 'A webtoon scrolls down, so read panel by panel from the top. Plain narration boxes use the -다 style, bubbles are speech, big letters are sounds.' },
      { say: 'New sounds: 휙 is a whoosh, 꿀꺽 is a gulp, 쿵쿵 is heavy stomping, and 짠! is “ta-da!” A line that is only … is a silence, which can say a lot.' },
      {
        check: {
          ask: 'A chat says 다음 주에 보자 ㅎㅎ. What is the friend saying?',
          replies: ['I saw you last week', 'See you next week', 'I will watch it next week'],
          right: 1,
          why: '다음 주 is next week, and 보자 is the friends’ “let’s see each other.” ㅎㅎ is a light laugh. See you next week.',
        },
      },
      {
        check: {
          ask: 'The minimum order is 15,000원 and your food costs 13,000원. What does the app need from you?',
          replies: ['Nothing: you can order now', 'Another 2,000원 of food, at least', 'To pay the delivery fee twice'],
          right: 1,
          why: '15,000 minus 13,000 is 2,000. You must add at least 2,000원 of food, and the delivery fee then goes on top.',
        },
      },
      {
        check: {
          ask: 'A friend replies 괜찮아 ^^ after your apology. How does the friend feel?',
          replies: ['Angry', 'Fine and friendly', 'Confused'],
          right: 1,
          why: '괜찮아 is “it is fine,” and ^^ is a friendly smile. Compare ㅡㅡ, which looks annoyed or flat.',
        },
      },
      {
        note: {
          prompt: 'Write a three-line chat with a friend about dinner plans. Use one casual -자 or -(으)ㄹ래 line and two letter codes.',
          example: '오늘 저녁 뭐 먹을래? / 치킨 ㄱㄱ / ㅇㅋ 일곱 시에 보자',
        },
      },
      {
        lab: {
          title: 'Minji’s phone: a group chat',
          at: 2,
          intro: 'Come to the comics shelf. Minji is holding her phone, with a group chat open. Read it with her, line by line.',
          steps: [
            {
              do: 'Read Jimin: 오늘 저녁 뭐 먹을래?',
              ask: 'What is Jimin asking?',
              replies: ['What time is it?', 'What do you want to eat tonight?', 'Where do you live?'],
              right: 1,
              why: '저녁 is evening or dinner, 뭐 is what, and -을래 asks what you feel like. The -요 is dropped between friends.',
            },
            {
              do: 'Read Suah: 치킨 ㄱㄱ ㅋㅋ',
              ask: 'What is Suah saying?',
              replies: ['I do not like chicken', 'Chicken is sold out', 'Let us go for chicken, ha ha'],
              right: 2,
              why: 'ㄱㄱ is 고고, “let’s go.” ㅋㅋ is a laugh. Suah agrees, happily.',
            },
            {
              do: 'Read Jimin: ㅇㅋ 일곱 시에 우리 집에서 보자',
              ask: 'Where and when do they meet?',
              replies: ['At seven, at Jimin’s place', 'At seven, at the restaurant', 'At eight, at Suah’s place'],
              right: 0,
              why: 'ㅇㅋ is OK. 일곱 시 is seven o’clock and 우리 집 is “our house,” here Jimin’s home.',
            },
            {
              do: 'Read Suah: 나 조금 늦을 것 같아 ㅠㅠ',
              ask: 'What is Suah saying?',
              replies: ['I am going to be a little late, sorry', 'I am already there', 'I am a little hungry'],
              right: 0,
              why: '늦다 is to be late and -(으)ㄹ 것 같아 is “I think.” ㅠㅠ shows she feels bad about it.',
            },
            { do: 'Read Jimin: 괜찮아 ^^ 천천히 와', see: 'It is fine, take your time, with a friendly smile. A whole chat read in a minute, and not one word of it was formal.' },
          ],
          record: 'Write the chat in English as one short story: who, where, when, and how everyone feels.',
          after: 'That is a real chat, read for its message first. Grammar can come second.',
        },
      },
      tr('See you next week.', ['다음 주에 보자', '다음주에 보자', 'daeum jue boja', 'daeum ju-e boja'], 'daeum ju + e + a word for “let’s see each other”'),
      tr('Do you want to eat chicken?', ['치킨 먹을래?', '치킨 먹을래', '치킨 먹을래요?', 'chikin meogeullae', 'chikin meogeullaeyo'], 'chikin + the casual “do you want to eat”'),
      {
        listen: {
          text: '치킨 고고!',
          ask: 'What does she say?',
          replies: ['Let us get chicken!', 'I do not like chicken', 'The chicken is gone'],
          right: 0,
          why: '고고 is the spoken form of ㄱㄱ, “let’s go.” She wants to go for chicken.',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! You have practiced all four kinds of real Korean. Unit 3 takes you to work: translating, subtitling, paperwork and customers.' },
    ],
    recap: [
      'Friends drop -요: 먹을래? asks “do you want to eat?” and 먹자 means “let’s eat.”',
      'Letter codes are initials: ㄱㄱ, ㅊㅋ, ㅈㅅ, ㅅㄱ, ㅇㅋ. ㅋㅋ is not always funny, so read the whole message.',
      'A delivery screen gives a minimum order, a fee and options. Do the sums: minimum order, then fee on top.',
      'Read webtoons panel by panel: narration in -다, bubbles spoken, big letters as sounds. Message first, grammar second.',
    ],
    words: [
      { term: '-자 (-ja)', means: 'let’s (friends)', say: 'jah' },
      { term: '-(으)ㄹ래? (-llae)', means: 'do you want to? (casual)', say: 'leh' },
      { term: '배달 (baedal)', means: 'delivery (of food)', say: 'beh-dahl' },
      { term: '배달비 (baedalbi)', means: 'delivery fee', say: 'beh-dahl-bee' },
      { term: '최소 (choeso)', means: 'minimum', say: 'cheh-soh' },
      { term: '금액 (geumaek)', means: 'amount of money', say: 'geu-mehk' },
      { term: '맵기 (maepgi)', means: 'how spicy', say: 'mehp-gee' },
      { term: '서비스 (seobiseu)', means: 'a free extra', say: 'suh-bee-seu' },
      { term: '꿀꺽 (kkulkkeok)', means: 'gulp', say: 'kkul-kkuhk' },
      { term: '휙 (hwik)', means: 'whoosh', say: 'hwik' },
      { term: '천천히 (cheoncheonhi)', means: 'slowly', say: 'chuhn-chuhn-hee' },
    ],
    homework: {
      deed: 'Decode ten lines of real Korean chat or comments and reply',
      how: '1. On a public page, read comments under a Korean webtoon or a restaurant’s reviews. Do not reply to strangers. 2. Pick ten lines. Write each in English, with what any code or ending adds. 3. Make a table of every letter code and casual ending you found. 4. Write five replies of your own for a friend. Send one to a real friend if you like.',
      link: 'https://comic.naver.com/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'kor301-9',
    title: 'The client’s notice: translating a short Korean text',
    minutes: 14,
    goals: [
      'Read a short notice for who, what, when and how much',
      'Use a dictionary and a machine draft without trusting either blindly',
      'Write a short email that tells a client what a notice says',
    ],
    steps: [
      {
        say: '안녕하세요! Unit 3 is the working world. Today, a client hands you a Korean notice and asks, “What does this say, and what do I have to do?”',
        board: {
          title: 'KOR 301 · On the Job: a translation request',
          lines: [
            'The case: a shop owner gets a Korean notice',
            'Your job: say what it means and what to do',
            'Tools: dictionary, machine draft, your own eyes',
            'The result: a short, clear email',
          ],
        },
      },
      { say: 'Your client, Ms. Rivera, runs a small import shop in the U.S. Her Korean supplier sent a notice, and she must act on it this week.' },
      {
        say: 'Here is the notice, invented for practice. It is short, as real notices are. It ends in -ㅂ니다, the formal polite style that KOR 302 explains.',
        board: {
          title: 'The supplier’s notice (invented)',
          lines: [
            '안내',
            '다음 달 1일부터 배송비가 500원 오릅니다.',
            '주문은 오후 3시 전에 해 주세요.',
            '휴무일: 매주 일요일',
            '문의는 전화로 해 주세요.',
          ],
        },
      },
      { say: 'First pass: read it for facts yourself. 오릅니다 is from 오르다, “to rise.” 안내 is “notice.” A reader needs four facts: who, what, when and how much.' },
      {
        say: 'Numbers and dates trip people up. 1일 here is the first day of a month, not “one day.” And 500원 is five hundred won, money, not people.',
        board: {
          title: 'Numbers and dates: read twice',
          lines: [
            '1일   the 1st (a date)   ·   하루   one day',
            '500원   500 won   (원 after a number is money)',
            '오후 3시 전에   before 3 PM',
            '매주 일요일   every Sunday',
          ],
        },
      },
      { say: 'Roots help even in a short notice. 휴무일 is rest plus work plus day: a day off from work. 문의 is an inquiry, a question put to someone.' },
      { say: 'Second pass: look up any word you are unsure of. Naver’s dictionary is free and shows roots. Write your own English draft first.' },
      { say: 'Third pass: a machine translator like Papago or Google Translate, to compare. Ask the client before pasting her private papers into a free tool.' },
      {
        say: 'Machine drafts are fast but they guess. Korean often leaves out the subject, and the machine adds “he,” “she” or “it.” Check every line.',
        board: {
          title: 'What machine drafts often get wrong',
          lines: [
            'A missing subject: it guesses who',
            'Numbers, dates and units',
            'Names, which it may translate by sound or meaning',
            'Tone: formal or casual, polite or blunt',
          ],
        },
      },
      { say: 'Professionals on big jobs use tools that remember earlier work, such as Trados or memoQ. The skill underneath is yours: read, check, tell the truth.' },
      { say: 'If a line is unclear, flag it; do not guess. Give both likely readings and suggest asking the sender. A flagged doubt costs a minute.' },
      {
        say: 'Last, the result. A client wants a short email: facts first, then what to do, then any doubt. She should not need Korean or your notes.',
        board: {
          title: 'The reply email',
          lines: [
            'Subject: What your supplier’s notice says',
            '1. Here is what it says (three or four bullets)',
            '2. What you need to do, and by when',
            '3. One point to confirm with the supplier',
          ],
        },
      },
      { say: 'Ethics: keep the client’s papers private, add nothing, hide nothing. Legal, medical or immigration papers may need a certified translator.' },
      ph('다음 달 1일부터', 'daeum dal iril buteo', 'dah-eum dahl ee-ril boo-tuh', 'From the 1st of next month'),
      ph('오후 세 시 전에 주문해 주세요', 'ohu se si jeone jumunhae juseyo', 'oh-hoo seh shee juh-neh joo-moon-heh joo-seh-yoh', 'Please order before three PM'),
      ph('문의는 전화로 해 주세요', 'munuineun jeonhwaro hae juseyo', 'moo-nwee-neun juhn-hwah-roh heh joo-seh-yoh', 'Please make inquiries by phone'),
      ph('일요일은 쉬는 날이에요', 'iryoireun swineun narieyo', 'ee-ryoh-ee-reun shwee-neun nah-ree-eh-yoh', 'Sunday is a day off'),
      sp('무슨 뜻이에요?', 'museun tteusieyo', 'moo-seun tteu-shee-eh-yoh', 'What does it mean?'),
      sp('다시 한번 말해 주세요', 'dasi hanbeon malhae juseyo', 'dah-shee hahn-buhn mahl-heh joo-seh-yoh', 'Please say it once more'),
      sp('이 문장을 번역해 주세요', 'i munjangeul beonyeokhae juseyo', 'ee moon-jahng-eul buhn-yuh-keh joo-seh-yoh', 'Please translate this sentence'),
      {
        check: {
          ask: 'What does 다음 달 1일부터 mean in the notice?',
          replies: ['For one day next month', 'From the 1st of next month', 'From next month, for one person'],
          right: 1,
          why: '다음 달 is next month, and 1일 here is the date, the 1st. 부터 means “from.” One day would be 하루.',
        },
      },
      {
        check: {
          ask: 'You have a machine draft of a client’s notice. What is the best next step?',
          replies: ['Send it to the client as it is', 'Delete the Korean so nobody argues', 'Compare it with the Korean clause by clause, and flag doubts'],
          right: 2,
          why: 'A draft is only a draft. It can guess a missing subject or slip on a number, so you check each clause and flag what you cannot settle.',
        },
      },
      {
        check: {
          ask: 'A client wants her visa papers translated for an immigration office. What do you tell her?',
          replies: ['Official papers may need a certified translator: check what the office requires', 'Any friend’s translation is always accepted', 'A machine draft is always accepted'],
          right: 0,
          why: 'Offices set their own rules, and many ask for a certified translation. Tell her to check first rather than guess.',
        },
      },
      {
        explain: {
          ask: 'Explain why a translator flags a doubtful line instead of guessing.',
          look: ['flag', 'guess', 'client', 'sender'],
          model: 'A guess can look certain and still be wrong, and the client may act on it. Flagging shows both readings and lets the client or the sender settle it.',
        },
      },
      {
        lab: {
          title: 'Triage the supplier’s notice',
          at: 0,
          intro: 'Come to the demonstration table. Ms. Rivera’s notice is laid out here. Let us read it as a working translator would, line by line.',
          steps: [
            {
              do: 'Read line one: 다음 달 1일부터 배송비가 500원 오릅니다',
              ask: 'What changes, and when?',
              replies: ['Delivery costs rise 500 won from the 1st of next month', 'Delivery gets 500 won cheaper next month', 'Delivery takes one more day from next month'],
              right: 0,
              why: '배송비 is the delivery fee, 오릅니다 means it rises, and 500원 is money. 1일 is the date, the 1st.',
            },
            {
              do: 'Read line two: 주문은 오후 3시 전에 해 주세요',
              ask: 'What is asked of the customer?',
              replies: ['To order after 3 PM', 'To order before 3 PM', 'To pay at 3 PM'],
              right: 1,
              why: '주문 is an order, 오후 3시 is 3 PM, and 전에 is “before.” 해 주세요 is “please do it.”',
            },
            {
              do: 'Read line three: 휴무일: 매주 일요일',
              ask: 'What does it say?',
              replies: ['Delivery day is Sunday', 'Day off every Sunday', 'A sale every Sunday'],
              right: 1,
              why: '휴무일 is rest plus work plus day, a day off. 매주 is every week and 일요일 is Sunday.',
            },
            {
              do: 'Notice the gap',
              ask: 'The notice does not say if the 500 won is per order or per box. What do you do?',
              replies: ['Pick the likelier one and state it as fact', 'Flag it and suggest asking the supplier', 'Leave that line out'],
              right: 1,
              why: 'The notice does not settle it. Flag the doubt, give both readings, and let Ms. Rivera ask the supplier.',
            },
            { do: 'Write the email’s first two lines', see: 'Your supplier says delivery costs rise by 500 won from the 1st of next month. Please order before 3 PM, and note they are closed every Sunday. One point to confirm: is the 500 won per order or per box?' },
          ],
          record: 'Write the email’s three parts in your own words: what it says, what to do, and what to confirm.',
          after: 'That is a real translator’s job in miniature: facts first, one doubt flagged, nothing invented.',
        },
      },
      tr('Please order before 3 PM.', ['오후 세 시 전에 주문해 주세요', '오후 3시 전에 주문해 주세요', '세 시 전에 주문해 주세요', '3시 전에 주문해 주세요', 'ohu se si jeone jumunhae juseyo', 'se si jeone jumunhae juseyo'], 'ohu + the time + jeone + “please order”'),
      tr('What does it mean?', ['무슨 뜻이에요?', '무슨 뜻이에요', '뜻이 뭐예요?', '뜻이 뭐예요', 'museun tteusieyo', 'tteusi mwoyeyo'], 'museun + “meaning” + “it is”'),
      {
        listen: {
          text: '일요일은 쉬는 날이에요',
          ask: 'Which day is the day off?',
          replies: ['Saturday', 'Sunday', 'Monday'],
          right: 1,
          why: '일요일 is Sunday. 쉬는 날 is “a day for resting,” a clause before the noun 날.',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! You turned a notice into an email a client can act on. Next you sit at a subtitler’s desk, where every line must fit on a screen.' },
    ],
    recap: [
      'Read a notice for four facts: who, what, when and how much. Watch dates and numbers: 1일 is a date, 하루 is one day.',
      'Do your own read first, then a dictionary, then a machine draft to compare. A draft guesses missing subjects, so check each line.',
      'If a line is unclear, flag it with both readings. Never guess and state it as fact.',
      'Tell the client facts first, then what to do, then one point to confirm. Keep her papers private; official papers may need a certified translator.',
    ],
    words: [
      { term: '안내 (annae)', means: 'notice, guide', say: 'ahn-neh' },
      { term: '배송 (baesong)', means: 'delivery, shipping', say: 'beh-sohng' },
      { term: '배송비 (baesongbi)', means: 'delivery fee', say: 'beh-sohng-bee' },
      { term: '휴무일 (hyumuil)', means: 'day off from work', say: 'hyoo-moo-il' },
      { term: '문의 (munui)', means: 'inquiry', say: 'moo-nwee' },
      { term: '번역 (beonyeok)', means: 'translation', say: 'buhn-yuhk' },
      { term: '뜻 (tteut)', means: 'meaning', say: 'tteut' },
      { term: '문장 (munjang)', means: 'sentence', say: 'moon-jahng' },
      { term: '매주 (maeju)', means: 'every week', say: 'meh-joo' },
      { term: '오르다 (oreuda)', means: 'to rise, go up', say: 'oh-reu-dah' },
      { term: '쉬다 (swida)', means: 'to rest', say: 'shwee-dah' },
    ],
    homework: {
      deed: 'Turn a real Korean notice into a short email for a made-up client',
      how: '1. Find a real Korean notice of three to five lines: a library’s hours, a shop’s closing day, a transit notice. 2. Write who, what, when and how much in English before using any tool. 3. Run a machine translation and mark every difference from your draft. 4. Write a five-line email to an imaginary client: what it says, what to do, one doubt flagged. 5. Never paste private or other people’s papers into online tools.',
      link: 'https://papago.naver.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'kor301-10',
    title: 'The subtitler’s desk: a 20-second scene',
    minutes: 14,
    goals: [
      'Turn Korean lines into short English subtitles that fit a screen',
      'Write a subtitle file in the .srt format with times',
      'Check line length and reading speed with simple arithmetic',
    ],
    steps: [
      {
        say: '안녕하세요! I wrote subtitles for dramas for years, so this one is close to my heart. Today you sit at a subtitler’s desk with a 20-second office scene.',
        board: {
          title: 'KOR 301 · On the Job: subtitles',
          lines: [
            'The case: a 20-second office scene',
            'Your job: Korean lines → short English subtitles',
            'The file: plain text, saved as .srt',
            'The result: a file any video player can show',
          ],
        },
      },
      { say: 'Viewers read your line while watching the picture, so a subtitle is shorter than the speech. Keep the meaning and cut the rest.' },
      {
        say: 'Here is the scene, invented for practice. Two coworkers. One asks for a file, the other promises to send it, and the first says thanks.',
        board: {
          title: 'The scene (invented)',
          lines: [
            'A   어제 부탁한 자료 다 됐어요?',
            'B   네, 지금 보낼게요.',
            'A   고마워요. 수고했어요.',
          ],
        },
      },
      { say: 'Line one has a clause before a noun, from unit 1: 어제 부탁한 자료, “the material I asked for yesterday.” 됐어요 is from 되다, “it is done.”' },
      { say: 'Korean drops subjects. B says no “I,” but -(으)ㄹ게요 is the speaker’s promise, so the subtitle can say “I’ll send it now.” The ending says so.' },
      {
        say: 'Now the file. A subtitle file in the common .srt format is plain text: a number, the time it appears and goes, then the words, then a blank line.',
        board: {
          title: 'Two subtitles in an .srt file',
          code: '1\n00:00:01,000 --> 00:00:03,500\nIs the file I asked for yesterday done?\n\n2\n00:00:04,000 --> 00:00:05,500\nYes. I’ll send it now.',
        },
      },
      { say: 'Mind the details: hours, minutes, seconds, then a comma and milliseconds. The arrow has two hyphens. A blank line ends each subtitle.' },
      {
        say: 'Every client has a style guide, so follow theirs. Many streaming guides allow two lines, about 42 characters a line, and 17 to 20 characters a second.',
        board: {
          title: 'Common subtitle rules (check your guide)',
          lines: [
            'Two lines at most on screen',
            'About 42 characters a line, spaces counted',
            'About 17–20 characters a second to read',
            'One idea per subtitle: break at a phrase',
            'Sounds in brackets: [phone rings]',
          ],
        },
      },
      { say: 'Cut, do not squash. Drop what the picture already shows and keep the idea. “I’ll send it now” beats “I will now proceed to send it to you.”' },
      {
        solve: {
          title: 'Reading speed',
          prompt: 'A subtitle has 34 characters, spaces counted, and stays on screen for 2 seconds. How many characters per second is that?',
          answer: 17,
          unit: 'characters per second',
          hints: ['Reading speed is characters divided by seconds.', '34 divided by 2.'],
          solution: '34 characters ÷ 2 seconds = 17 characters a second, at the low end of the common limits (17 to 20).',
          after: 'Right at a common limit. Much faster and viewers cannot finish reading.',
        },
      },
      { say: 'Tone is hard. The -요 here shows polite coworkers. English shows that in word choice: “Thanks,” not slang. KOR 302 teaches the levels.' },
      { say: 'For ㅋㅋ and on-screen texts, translate the effect: (laughs). If the picture already shows it, leave it out. Never add jokes.' },
      { say: 'Work in passes: watch once, translate, time the lines, then check length, speed and spelling. Subtitle Edit is a free tool for this.' },
      { say: 'Hand over the .srt file with a short note of two choices you made, such as adding “I” in line two. Clients like that.' },
      ph('어제 부탁한 자료', 'eoje butakhan jaryo', 'uh-jeh boo-tah-kahn jah-ryoh', 'The material I asked for yesterday'),
      ph('다 됐어요?', 'da dwaesseoyo', 'dah dwehs-suh-yoh', 'Is it all done?'),
      ph('지금 보낼게요', 'jigeum bonaelgeyo', 'jee-geum boh-nehl-geh-yoh', 'I will send it now'),
      ph('수고했어요', 'sugohaesseoyo', 'soo-goh-hes-suh-yoh', 'Good work, thank you for your effort'),
      sp('네, 지금 보낼게요', 'ne, jigeum bonaelgeyo', 'neh, jee-geum boh-nehl-geh-yoh', 'Yes, I will send it now'),
      sp('고마워요, 수고했어요', 'gomawoyo, sugohaesseoyo', 'goh-mah-wuh-yoh, soo-goh-hes-suh-yoh', 'Thanks, good work'),
      sp('자막을 만들어요', 'jamageul mandeureoyo', 'jah-mah-geul mahn-deu-ruh-yoh', 'I make subtitles'),
      {
        check: {
          ask: 'B says 지금 보낼게요 with no subject. How do you subtitle it?',
          replies: ['Yes. It is sent.', 'Yes. I’ll send it now.', 'Yes. You will send it now.'],
          right: 1,
          why: '-(으)ㄹ게요 is a promise by the speaker. So the missing subject is “I,” and the subtitle can say so.',
        },
      },
      {
        check: {
          ask: 'A subtitle line is 58 characters on a single line. What is the best fix?',
          replies: ['Make the type smaller', 'Split it into two shorter lines or trim the words', 'Leave it: viewers read fast'],
          right: 1,
          why: 'Common guides allow about 42 characters a line. Break at a phrase into two lines, or trim words the picture already shows.',
        },
      },
      {
        check: {
          ask: 'A character laughs 하하 in the scene. What does a careful subtitler do?',
          replies: ['Write (laughs) if viewers need it, and leave it out if the picture shows it', 'Always write “ha ha ha” three times', 'Add a joke to match the mood'],
          right: 0,
          why: 'Subtitles carry meaning, not every sound. Mark a laugh when it is needed, and do not invent jokes.',
        },
      },
      {
        note: {
          prompt: 'Write the subtitle for 네, 지금 보낼게요 two ways: a long one, then a short one under 25 characters.',
          example: 'Long: Yes, I will send it to you right now. Short: Yes. I’ll send it now.',
        },
      },
      {
        lab: {
          title: 'Subtitle the scene',
          at: 0,
          intro: 'Come to the demonstration table. The scene is laid out line by line. Choose the subtitle a client would approve.',
          steps: [
            {
              do: 'Subtitle line one: 어제 부탁한 자료 다 됐어요?',
              ask: 'Which fits on one line, about 42 characters?',
              replies: ['Is the file I asked for yesterday done?', 'Is the material that I requested yesterday now fully finished for me?', 'Yesterday asked file all done?'],
              right: 0,
              why: 'The first is 39 characters and says it all. The second is far too long, and the third is not English.',
            },
            {
              do: 'Subtitle line two: 네, 지금 보낼게요',
              ask: 'Which shows who will send it?',
              replies: ['Yes, now sending.', 'Yes. I’ll send it now.', 'Yes, now it is sent.'],
              right: 1,
              why: 'The ending -(으)ㄹ게요 is the speaker’s promise, so “I’ll” is right. The others lose or change the doer.',
            },
            {
              do: 'Check the timing: 00:00:04,000 --> 00:00:05,500',
              ask: 'How long is that subtitle on screen?',
              replies: ['1.5 seconds', '15 seconds', '5.5 seconds'],
              right: 0,
              why: '5.5 seconds minus 4.0 seconds is 1.5. The second figure is the time it goes, not how long it stays.',
            },
            {
              do: 'Read the last line: 고마워요. 수고했어요',
              ask: 'What does 수고했어요 do in the scene?',
              replies: ['Says goodbye', 'Thanks the worker: “Good work”', 'Asks a question'],
              right: 1,
              why: '수고했어요 acknowledges effort after a task. “Good work” or “Thanks for your effort” fits.',
            },
            { do: 'Save the file', see: 'You save the lines as scene1.srt and play the video with it. Three subtitles, each one short enough to read at a glance.' },
          ],
          record: 'Write all three subtitles in .srt format, with times that last long enough to read.',
          after: 'You just did a subtitler’s first draft: meaning kept, words cut, timing checked.',
        },
      },
      tr('Is it all done?', ['다 됐어요?', '다 됐어요', 'da dwaesseoyo'], 'da + the “was done” ending'),
      tr('I will send it now.', ['지금 보낼게요', '제가 지금 보낼게요', '지금 보낼게', 'jigeum bonaelgeyo', 'jega jigeum bonaelgeyo'], 'jigeum + the “I will send” ending'),
      {
        listen: {
          text: '수고했어요',
          ask: 'What does she say?',
          replies: ['Good work', 'See you later', 'Welcome'],
          right: 0,
          why: '수고했어요 thanks someone for their effort on a task. “Good work” is the natural English subtitle.',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! You have written real subtitles. Next: forms and paperwork, where one wrong word can mean the wrong box.' },
    ],
    recap: [
      'A subtitle is shorter than speech: keep the meaning and cut the rest. Check each against your client’s style guide.',
      'An .srt file is plain text: a number, the time in and out with a comma before milliseconds, the words, then a blank line.',
      'Many guides allow two lines of about 42 characters and 17 to 20 characters a second. Characters ÷ seconds gives the speed.',
      'Let the Korean ending tell you the subject: -(으)ㄹ게요 is “I’ll.” Translate the effect of ㅋㅋ and sounds, and never invent jokes.',
    ],
    words: [
      { term: '자막 (jamak)', means: 'subtitles', say: 'jah-mahk' },
      { term: '대사 (daesa)', means: 'spoken lines in a script', say: 'deh-sah' },
      { term: '장면 (jangmyeon)', means: 'scene', say: 'jahng-myuhn' },
      { term: '글자 (geulja)', means: 'character, letter', say: 'geul-jah' },
      { term: '줄 (jul)', means: 'line, row', say: 'jool' },
      { term: '초 (cho)', means: 'second (of time)', say: 'choh' },
      { term: '자료 (jaryo)', means: 'material, data, file', say: 'jah-ryoh' },
      { term: '부탁하다 (butakhada)', means: 'to ask a favor', say: 'boo-tah-kah-dah' },
      { term: '수고하다 (sugohada)', means: 'to put in effort', say: 'soo-goh-hah-dah' },
      { term: '만들다 (mandeulda)', means: 'to make', say: 'mahn-deul-dah' },
    ],
    homework: {
      deed: 'Write subtitles for a 20–30 second Korean clip as an .srt file',
      how: '1. Pick a short Korean clip you may use for private study: your own recording, or a language-learning video. Do not post your file. 2. In a plain text editor, write six to eight subtitles in .srt format: number, time in --> time out, text, blank line. 3. Keep each line near 42 characters or fewer, two lines at most. 4. Work out characters per second for three subtitles. 5. Save as clip.srt and play it with the video in VLC.',
      link: 'https://www.videolan.org/vlc/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'kor301-11',
    title: 'Forms and paperwork: reading a Korean sign-up form',
    minutes: 14,
    goals: [
      'Read the fields of a Korean sign-up form from their roots',
      'Write dates, addresses and phone numbers in Korean order',
      'Explain a consent box without signing for anyone',
    ],
    steps: [
      {
        say: '안녕하세요! Forms are where roots earn their keep: every label is two or three roots you know. Today you read a sign-up form at a front desk.',
        board: {
          title: 'KOR 301 · On the Job: forms',
          lines: [
            'The case: a gym desk, a visitor, a Korean form',
            'Your job: explain the fields, never fill in for them',
            'Tools: root-reading, a dictionary, a cheat sheet',
            'The result: a one-page form guide',
          ],
        },
      },
      { say: 'You work at a gym’s front desk. A visitor from Korea wants to join, and the form is in Korean. You explain words; they decide.' },
      {
        say: 'Here is the form, invented for practice. Read the title first: 신청서 is an application, and 회원 is a member, from lesson 6.',
        board: {
          title: 'The form (invented)',
          lines: [
            '회원 가입 신청서',
            '성명:   생년월일:    년   월   일',
            '연락처:   주소:',
            '개인정보 수집·이용 동의합니다 ☐',
            '서명:',
          ],
        },
      },
      {
        say: 'Now take each label apart. 성명 is family name plus name: a full name. 생년월일 is born, year, month, day. 서명 is write plus name: a signature.',
        board: {
          title: 'Field labels from roots',
          lines: [
            '성명   full name   (성 family name + 명 name)',
            '생년월일   date of birth   (생 + 년 + 월 + 일)',
            '연락처   contact   (연락 contact + 처 place)',
            '신청서   application   (신청 apply + 서 document)',
            '서명   signature   (서 write + 명 name)',
          ],
        },
      },
      { say: 'Dates run biggest first: year, month, day. 2026년 12월 5일 is “2026, December, the 5th.” Korean addresses run biggest first, too, the reverse of English.' },
      {
        say: 'An invented address. 시 is a city, 구 a district, 로 a road, then the number. You read from the largest area down to the door.',
        board: {
          title: 'An address, big to small (invented)',
          lines: [
            '서울특별시   the city',
            '가나구   a district',
            '별빛로 12   Starlight Road, number 12',
            '시 city · 구 district · 로 road · 동 neighborhood',
          ],
        },
      },
      { say: 'Watch the trap. 구 here means a district, but in 출구 and 입구 it meant an opening. Same sound, different root. The setting decides: an address or a door.' },
      { say: 'Korean mobile numbers start with 010, and people often say 0 as 공: 010 is “공일공.” The other digits use the numbers from KOR 102.' },
      {
        say: 'Now the consent line. 개인정보 is personal information. 수집 is collecting and 이용 is using. 동의합니다 is “I agree.” A box beside it needs a tick.',
        board: {
          title: 'Consent box',
          lines: [
            '개인정보   personal information',
            '수집   collecting   ·   이용   using',
            '동의합니다   I agree',
            '동의하지 않습니다   I do not agree',
          ],
        },
      },
      { say: 'Consent is the visitor’s decision. You explain the box; they tick it and sign. You never sign or tick for a person.' },
      { say: 'Keep forms private, never photograph someone’s ID, and use only what they give you. Legal or immigration forms need a licensed helper.' },
      { say: 'For official forms, use the source. Korea’s immigration service runs Hi Korea, with an English version. You help read; the person answers.' },
      { say: 'The result: a one-page form guide with three columns, the Korean label, the English meaning, and what to write. Keep it neat.' },
      ph('이름이 뭐예요?', 'ireumi mwoyeyo', 'ee-reu-mee mwuh-yeh-yoh', 'What is your name?'),
      ph('생년월일을 써 주세요', 'saengnyeonworireul sseo juseyo', 'saeng-nyuhn-wuh-ree-reul ssuh joo-seh-yoh', 'Please write your date of birth'),
      ph('여기에 서명해 주세요', 'yeogie seomyeonghae juseyo', 'yuh-gee-eh suh-myuhng-heh joo-seh-yoh', 'Please sign here'),
      ph('전화번호가 뭐예요?', 'jeonhwabeonhoga mwoyeyo', 'juhn-hwah-buhn-hoh-gah mwuh-yeh-yoh', 'What is your phone number?'),
      sp('주소를 써 주세요', 'jusoreul sseo juseyo', 'joo-soh-reul ssuh joo-seh-yoh', 'Please write your address'),
      sp('이 칸에 날짜를 써요', 'i kane naljjareul sseoyo', 'ee kah-neh nahl-jjah-reul ssuh-yoh', 'I write the date in this box'),
      sp('동의해요', 'donguihaeyo', 'dohng-ee-heh-yoh', 'I agree'),
      {
        check: {
          ask: 'A box on the form says 생년월일. What do you write there?',
          replies: ['Your phone number', 'Your date of birth', 'Your address'],
          right: 1,
          why: '생 is born, 년 year, 월 month and 일 day. Together they ask for the date you were born.',
        },
      },
      {
        check: {
          ask: 'The last line says 서명:. What goes there?',
          replies: ['A signature, by the visitor', 'An address', 'The date of the visit'],
          right: 0,
          why: '서 is write and 명 is name: a signature. The visitor signs. You never sign for a person.',
        },
      },
      {
        check: {
          ask: 'How are Korean addresses and dates ordered?',
          replies: ['Smallest first, like English', 'Alphabetically by city', 'Biggest first: city, district, road, number'],
          right: 2,
          why: 'Korean addresses and dates run big to small: year, month, day, and city, district, road, number.',
        },
      },
      {
        note: {
          prompt: 'Write three form labels in Korean (name, phone, signature) and split each into its roots.',
          example: '성명 = 성 + 명 · 연락처 = 연락 + 처 · 서명 = 서 + 명',
        },
      },
      {
        lab: {
          title: 'The practice form',
          at: 0,
          intro: 'Come to the demonstration table. A practice form lies here with made-up details. Read each field with me and say what it wants.',
          steps: [
            {
              do: 'Read the first label: 성명',
              ask: 'What does it want?',
              replies: ['Your full name', 'Your phone number', 'Today’s date'],
              right: 0,
              why: '성 is the family name and 명 is the name. Together: the full name.',
            },
            {
              do: 'Read the date: 생년월일   __년 __월 __일',
              ask: 'How do you write 5 December 2001?',
              replies: ['2001년 12월 5일', '5일 12월 2001년', '12월 5일 2001년'],
              right: 0,
              why: 'Korean dates run biggest first: year, then month, then day.',
            },
            {
              do: 'Read the address: 서울특별시 가나구 별빛로 12',
              ask: 'Which part is the road?',
              replies: ['가나구', '별빛로', '서울특별시'],
              right: 1,
              why: '로 means road. 구 is the district and 서울특별시 is the big city.',
            },
            {
              do: 'Read the consent line: 개인정보 수집·이용 동의합니다 ☐',
              ask: 'What does the box do?',
              replies: ['It chooses a class time', 'It asks the visitor to agree to the use of personal information', 'It asks for a phone number'],
              right: 1,
              why: '개인정보 is personal information, 수집 collecting, 이용 using, and 동의합니다 “I agree.” The visitor decides.',
            },
            { do: 'Write the form guide', see: 'One page: 성명 full name, 생년월일 date of birth (year, month, day), 연락처 contact, 주소 address (big to small), 서명 signature by the visitor.' },
          ],
          record: 'Write the form guide’s five rows: the label, the English, and what to write.',
          after: 'You explained a whole form with roots and left every decision to the visitor. That is the job.',
        },
      },
      tr('Please sign here.', ['여기에 서명해 주세요', '여기 서명해 주세요', '여기에 사인해 주세요', 'yeogie seomyeonghae juseyo', 'yeogi seomyeonghae juseyo'], 'yeogie + “signature” + “please do”'),
      tr('What is your phone number?', ['전화번호가 뭐예요?', '전화번호가 뭐예요', '전화번호 뭐예요?', '전화번호가 어떻게 돼요?', 'jeonhwabeonhoga mwoyeyo', 'jeonhwabeonho mwoyeyo'], 'jeonhwabeonho + “what is it”'),
      {
        listen: {
          text: '생년월일을 써 주세요',
          ask: 'What does she want you to write?',
          replies: ['Your signature', 'Your date of birth', 'Your address'],
          right: 1,
          why: '생년월일 is date of birth, and 써 주세요 is “please write.”',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! Next, the last case of this unit: a stack of customer messages for a small shop.' },
    ],
    recap: [
      'Form labels are roots stacked: 성명 (name), 생년월일 (date of birth), 연락처 (contact), 서명 (signature).',
      'Dates and addresses run biggest first: year, month, day; city, district, road, number. 구 can be a district or an opening, so use the setting.',
      'A consent box such as 개인정보 수집·이용 동의 is the person’s decision. Explain it. Never tick, sign or answer for them.',
      'Keep forms private, and send legal or immigration questions to a licensed helper. Finish with a one-page form guide.',
    ],
    words: [
      { term: '성명 (seongmyeong)', means: 'full name', say: 'suhng-myuhng' },
      { term: '생년월일 (saengnyeonworil)', means: 'date of birth', say: 'saeng-nyuhn-wuh-ril' },
      { term: '연락처 (yeollakcheo)', means: 'contact details', say: 'yuhl-lahk-chuh' },
      { term: '주소 (juso)', means: 'address', say: 'joo-soh' },
      { term: '서명 (seomyeong)', means: 'signature', say: 'suh-myuhng' },
      { term: '신청서 (sincheongseo)', means: 'application form', say: 'shin-chuhng-suh' },
      { term: '개인정보 (gaeinjeongbo)', means: 'personal information', say: 'geh-in-juhng-boh' },
      { term: '동의 (dongui)', means: 'agreement, consent', say: 'dohng-ee' },
      { term: '날짜 (nalja)', means: 'date (day)', say: 'nahl-jjah' },
      { term: '전화번호 (jeonhwabeonho)', means: 'phone number', say: 'juhn-hwah-buhn-hoh' },
    ],
    homework: {
      deed: 'Make a one-page bilingual guide to a real Korean sign-up form',
      how: '1. Find a real Korean sign-up or application form online (a library card, a gym, an online shop). Use a blank one. 2. List every field label. 3. Split each label into roots and guess its meaning, then check a dictionary. 4. Make a three-column table: Korean label, English, what to write. 5. Do not enter real personal details, yours or anyone’s. Use made-up ones for practice.',
      link: 'https://www.hikorea.go.kr/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'kor301-12',
    title: 'Customer messages: sorting a small shop’s inbox',
    minutes: 14,
    goals: [
      'Sort Korean customer messages by topic, mood and request',
      'Read order words like 배송, 환불, 교환 and 파손 from their roots',
      'Draft a calm reply with stock phrases and a next step',
    ],
    steps: [
      {
        say: '안녕하세요! The last case of this unit is the most common job of all. A shop has Korean customers, and someone has to read what they write.',
        board: {
          title: 'KOR 301 · On the Job: customer messages',
          lines: [
            'The case: five messages in a small shop’s inbox',
            'Your job: sort them and draft replies',
            'Tools: a spreadsheet, stock phrases, a checker',
            'The result: a table the owner can use',
          ],
        },
      },
      { say: 'You help an online shop that sells to Korea. Five messages came in overnight, and the owner reads no Korean. Sort them for her.' },
      {
        say: 'Here are the five messages, invented for practice. You have read almost everything in them already: roots, casual codes and plain clauses.',
        board: {
          title: 'The inbox (invented)',
          lines: [
            '1  상품이 아직 안 왔어요 ㅠㅠ',
            '2  상품이 파손됐어요. 환불해 주세요.',
            '3  사이즈가 작아서 교환하고 싶어요.',
            '4  배송이 빨라서 좋았어요! 별 다섯 개 ^^',
            '5  주문을 취소하고 싶어요.',
          ],
        },
      },
      {
        say: 'Learn the shop words from their roots. 파손 is break plus harm, damage. 불량 is not plus good, a defect. 환불 is a refund and 교환 is an exchange.',
        board: {
          title: 'Shop words',
          lines: [
            '배송 delivery · 주문 order · 상품 product',
            '환불 refund · 교환 exchange · 취소 cancel',
            '파손 damage · 불량 defect · 지연 delay',
            '후기 review · 별 star (rating)',
          ],
        },
      },
      { say: 'For each message ask three things: the topic, the mood, and what the customer wants. That is triage, a real job skill.' },
      { say: 'Moods come from codes you know: ㅠㅠ upset, ^^ happy, ㅡㅡ annoyed, 별 다섯 개 delighted. Read the words too, not only the code.' },
      {
        say: 'Put it in a spreadsheet, in Google Sheets or Excel. One row a message. The owner can sort it, share it and see at a glance what needs her first.',
        board: {
          title: 'The triage table',
          lines: [
            '#  |  Topic  |  Mood  |  Wants  |  Reply  |  Urgent?',
            '1  |  late delivery  |  worried  |  an update',
            '2  |  damaged item  |  upset  |  refund',
            '4  |  praise  |  happy  |  a thank-you',
          ],
        },
      },
      { say: 'Shops keep stock replies, called macros in a help desk tool. They save time and keep the tone calm. You add the order number and next step.' },
      {
        say: 'Customer service Korean uses the formal polite style that KOR 302 explains. For now learn these phrases as whole blocks. They are safe.',
        board: {
          title: 'Two stock phrases',
          lines: [
            '확인해 보겠습니다.   I will check on it.',
            '불편을 끼쳐 드려 죄송합니다.   Sorry for the trouble.',
            '감사합니다.   Thank you.',
          ],
        },
      },
      { say: 'Good replies say sorry for the trouble, give a next step, and ask for what you need, like a photo. They promise nothing the policy forbids.' },
      { say: 'Ethics: be honest about policy and timing, keep customer details private, and pass angry or legal messages to a fluent Korean reader.' },
      { say: 'A machine translation is fine for the gist of a message. For a reply about money or a complaint, have a Korean speaker check it before it goes out.' },
      { say: 'And answer the happy ones. Message four deserves a thank-you. A kind short reply to praise is part of a shop’s name, and it takes ten seconds.' },
      ph('상품이 아직 안 왔어요', 'sangpumi ajik an wasseoyo', 'sahng-poo-mee ah-jik ahn wahs-suh-yoh', 'The product has not come yet'),
      ph('환불해 주세요', 'hwanbulhae juseyo', 'hwahn-bool-heh joo-seh-yoh', 'Please give a refund'),
      ph('교환하고 싶어요', 'gyohwanhago sipeoyo', 'kyoh-hwahn-hah-goh shi-puh-yoh', 'I want to exchange it'),
      ph('사진을 보내 주세요', 'sajineul bonae juseyo', 'sah-jin-eul boh-neh joo-seh-yoh', 'Please send a photo'),
      sp('확인해 보겠습니다', 'hwaginhae bogetseumnida', 'hwah-gin-heh boh-gess-seum-nee-dah', 'I will check on it'),
      sp('불편을 끼쳐 드려 죄송합니다', 'bulpyeoneul kkichyeo deuryeo joesonghamnida', 'bool-pyun-eul kkee-chuh deu-ryuh jweh-song-ham-nee-da', 'We are sorry for the trouble'),
      sp('배송이 빨라요', 'baesongi ppallayo', 'beh-sohng-ee ppahl-lah-yoh', 'The delivery is fast'),
      {
        check: {
          ask: 'Message two says 상품이 파손됐어요. 환불해 주세요. How do you file it?',
          replies: ['Praise for fast delivery', 'A damaged item: the customer wants a refund', 'A late delivery: the customer wants tracking'],
          right: 1,
          why: '파손 is damage and 환불 is a refund. The customer is saying the product arrived damaged and asking for money back.',
        },
      },
      {
        check: {
          ask: 'Message four says 별 다섯 개. How happy is this customer?',
          replies: ['Unhappy: one star', 'Neutral: three stars', 'Very happy: five stars'],
          right: 2,
          why: '별 다섯 개 is five stars. With 좋았어요 and ^^, the customer is delighted.',
        },
      },
      {
        check: {
          ask: 'Which reply plan is best for the damaged-item message?',
          replies: ['Say sorry for the trouble, ask for a photo and order number, say you will check', 'Say the damage is the customer’s fault', 'Wait a week, then reply'],
          right: 0,
          why: 'A calm apology, a request for what you need, and a next step. Blaming or waiting makes an upset customer more upset.',
        },
      },
      {
        note: {
          prompt: 'Write the triage row for message three: topic, mood, what the customer wants, and your reply in one line.',
          example: 'Exchange for size · polite, a little disappointed · a bigger size · “Sorry for the trouble. Which size would you like?”',
        },
      },
      {
        lab: {
          title: 'Minji’s phone: the shop inbox',
          at: 2,
          intro: 'Come to the comics shelf. Minji is helping a friend’s shop, and her phone holds the inbox. Let us triage it together.',
          steps: [
            {
              do: 'Open message one: 상품이 아직 안 왔어요 ㅠㅠ',
              ask: 'What is the problem?',
              replies: ['The product has not arrived yet', 'The product is broken', 'The product is the wrong size'],
              right: 0,
              why: '아직 안 왔어요 is “has not come yet,” and ㅠㅠ shows the customer is worried or upset.',
            },
            {
              do: 'Open message three: 사이즈가 작아서 교환하고 싶어요',
              ask: 'What does the customer want?',
              replies: ['A refund', 'To exchange it for another size', 'To cancel the order'],
              right: 1,
              why: '사이즈가 작아서 is “because the size is small,” and 교환하고 싶어요 is “I want to exchange it.”',
            },
            {
              do: 'Open message five: 주문을 취소하고 싶어요',
              ask: 'Which word means “cancel”?',
              replies: ['주문', '취소', '교환'],
              right: 1,
              why: '취소 is cancel. 주문 is the order and 교환 is an exchange.',
            },
            {
              do: 'Pick the reply for message one',
              ask: 'Which stock phrase fits?',
              replies: ['확인해 보겠습니다 (I will check on it)', '안녕히 가세요 (goodbye to someone leaving)', '맛있게 드세요 (enjoy your meal)'],
              right: 0,
              why: 'The first one promises a next step in the right tone. The others are for farewells and meals.',
            },
            { do: 'Hand the table to the owner', see: 'Five rows: late, damaged, exchange, praise, cancel. The owner sees at once that message two needs her first, and message four needs only a thank-you.' },
          ],
          record: 'Write which message you would answer first, and your one-line reason.',
          after: 'You turned a pile of Korean into a table anyone can act on. That is real customer work.',
        },
      },
      tr('I want a refund.', ['환불하고 싶어요', '환불받고 싶어요', '환불해 주세요', 'hwanbulhago sipeoyo', 'hwanbulbatgo sipeoyo', 'hwanbulhae juseyo'], 'hwanbul + the “I want to” ending'),
      tr('Please send a photo.', ['사진을 보내 주세요', '사진 보내 주세요', 'sajineul bonae juseyo', 'sajin bonae juseyo'], 'sajin + “send” + “please”'),
      {
        listen: {
          text: '상품이 파손됐어요',
          ask: 'What is the problem?',
          replies: ['The product is late', 'The product is damaged', 'The size is wrong'],
          right: 1,
          why: '파손됐어요 is “got damaged.” 파 is break and 손 is harm.',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! Unit 3 is done. You translated, subtitled, explained a form and sorted an inbox. In unit 4 you will make one project of your own.' },
    ],
    recap: [
      'Triage each message with three questions: topic, mood, and what the customer wants. Put it in a spreadsheet.',
      'Shop words come from roots: 환불 refund, 교환 exchange, 취소 cancel, 파손 damage, 불량 defect, 배송 delivery.',
      'A good reply says sorry for the trouble, gives a next step, and asks for what you need, like a photo. It promises nothing the policy does not allow.',
      'Keep customers’ details private, thank the happy ones, and have a Korean speaker check replies about money or complaints.',
    ],
    words: [
      { term: '주문 (jumun)', means: 'order', say: 'joo-moon' },
      { term: '상품 (sangpum)', means: 'product, goods', say: 'sahng-poom' },
      { term: '환불 (hwanbul)', means: 'refund', say: 'hwahn-bool' },
      { term: '교환 (gyohwan)', means: 'exchange', say: 'kyoh-hwahn' },
      { term: '취소 (chwiso)', means: 'cancel', say: 'chwee-soh' },
      { term: '파손 (pason)', means: 'damage, breakage', say: 'pah-sohn' },
      { term: '불량 (bullyang)', means: 'defect', say: 'bool-lyahng' },
      { term: '후기 (hugi)', means: 'review', say: 'hoo-gee' },
      { term: '확인 (hwagin)', means: 'check, confirmation', say: 'hwah-gin' },
      { term: '사이즈 (saijeu)', means: 'size', say: 'sah-ee-jeu' },
    ],
    homework: {
      deed: 'Sort ten real Korean product reviews into a triage table',
      how: '1. On a public Korean shopping page, read ten customer reviews of one product. Do not contact reviewers. 2. In a spreadsheet make columns: review, topic, mood, what the customer wants, a one-line reply. 3. Mark the roots you used for words like 배송 or 불량. 4. Write three stock replies, for praise, damage and delay, using the two phrases from the lesson. 5. Mark which replies a Korean speaker should check.',
      link: 'https://shopping.naver.com/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'kor301-13',
    title: 'Plan it: choose your page of Korean and your reader',
    minutes: 13,
    goals: [
      'Choose a page of real Korean that you may use and can manage',
      'Say who the guide is for and what it must do',
      'Write a one-page plan for four sittings',
    ],
    steps: [
      {
        say: '안녕하세요! This is the last unit. You will carry one project through four lessons, in your own life, and keep it. Today you plan it.',
        board: {
          title: 'KOR 301 · Your Project: plan it',
          lines: [
            'One project, four lessons, yours to keep',
            'The Reader’s Guide: one page of real Korean',
            '13 plan · 14 do · 15 check · 16 show',
            'Each lesson’s homework is that step, in real life',
          ],
        },
      },
      { say: 'The project: pick one page of real Korean, read it with all you have learned, translate it, explain it. You end with a page showing what you can do.' },
      {
        say: 'Your Reader’s Guide has five parts. It is one page, so every part is small. Together they show that you can read, not only that you looked words up.',
        board: {
          title: 'The Reader’s Guide: five parts',
          lines: [
            '1. The Korean text, six to eight sentences',
            '2. Your English translation',
            '3. A glossary of 15 words, roots marked',
            '4. Notes on five hard clauses, noun first',
            '5. A translator’s note: three lines of limits',
          ],
        },
      },
      { say: 'Why this project? It uses every unit: clauses from unit 1, roots, the written style, real messy text, and the habits of a translator from unit 3.' },
      { say: 'Choosing the text is the main decision. Aim for six to eight sentences you mostly know. If over one word in ten needs a dictionary, pick easier.' },
      {
        solve: {
          title: 'How hard is the text?',
          prompt: 'A text has 80 words and you need the dictionary for 12 of them. What percent of the words is that?',
          answer: 15,
          unit: '%',
          accept: ['15%', '15 percent'],
          hints: ['Percent unknown is unknown words divided by all words, times 100.', '12 divided by 80 is 0.15.'],
          solution: '12 ÷ 80 = 0.15, so 15%. That is above about one in ten, so a shorter or easier text would be a better first pick.',
          after: 'Fifteen percent is over the line. Shorten the text or pick an easier one.',
        },
      },
      {
        say: 'Now rights. You may read anything for private study. If you will show your guide to others, use text you are allowed to share, and name the source.',
        board: {
          title: 'Where to find text you may use',
          lines: [
            'Very old works, such as on Wikisource (check each)',
            'Your own photos: a menu, a sign, a notice',
            'Public notices made for the public to read',
            'Songs, novels, recent news: private study only',
          ],
        },
      },
      { say: 'Unsure whether you may share a text? Keep the guide private, or use your own photo of a sign or menu. Your own photo is always yours.' },
      { say: 'Name your reader and purpose in one sentence: “For a friend who reads no Korean, so she can see what the page says.” Choices follow from it.' },
      {
        say: 'Put the plan on one page. It should say what the text is, who the guide is for, when you will work, and what could go wrong. Plans are short here.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Text: title, source, length, may I share it?',
            'Reader and purpose: one sentence',
            'Four sittings: plan · draft · check · finish',
            'Risks: hard words, unclear lines, running out of time',
          ],
        },
      },
      { say: 'Time: four sittings of thirty to forty-five minutes. The second holds most of the work: plan about twenty-five minutes a paragraph.' },
      { say: 'Keep one folder with a file for each part. Save the original text untouched, and keep a log of your choices. It is your interview story.' },
      { say: 'Be honest about being a learner, and say so in one line on the page. That honesty is a strength. A careful learner’s guide beats a bold, wrong one.' },
      ph('어떤 글을 읽을까요?', 'eotteon geureul ilgeulkkayo', 'uh-ttuhn geu-reul il-geul-kkah-yoh', 'Which text shall we read?'),
      ph('이 글은 여덟 문장이에요', 'i geureun yeodeol munjang-ieyo', 'ee geu-reun yuh-duhl moon-jahng-ee-eh-yoh', 'This text is eight sentences'),
      ph('모르는 단어가 많아요', 'moreuneun daneoga manayo', 'moh-reu-neun dah-nuh-gah mah-nah-yoh', 'There are many words I do not know'),
      ph('한국어를 읽는 연습을 해요', 'hangugeoreul ingneun yeonseubeul haeyo', 'hahn-goo-guh-reul ing-neun yuhn-seu-beul heh-yoh', 'I practice reading Korean'),
      sp('이 글을 번역하고 싶어요', 'i geureul beonyeokhago sipeoyo', 'ee geu-reul buhn-yuh-kah-goh shi-puh-yoh', 'I want to translate this text'),
      sp('쉬운 글을 골라요', 'swiun geureul gollayo', 'shwee-oon geu-reul gohl-lah-yoh', 'I pick an easy text'),
      sp('저는 한국어를 배우고 있어요', 'jeoneun hangugeoreul baeugo isseoyo', 'juh-neun hahn-goo-guh-reul beh-oo-goh ees-suh-yoh', 'I am learning Korean'),
      {
        check: {
          ask: 'Which text is a good pick for a first Reader’s Guide?',
          replies: ['A three-page news analysis with many unknown words', 'A six-to-eight-sentence notice or story where you know most words', 'A pop song you cannot read yet'],
          right: 1,
          why: 'It must be small enough to finish and easy enough to read. The guide needs a few clauses and roots to explain, but not a wall of unknown words.',
        },
      },
      {
        check: {
          ask: 'You want to show your guide in a portfolio. Which text is safest to use?',
          replies: ['The first page of a recent novel', 'The lyrics of a current hit song', 'A photo you took yourself of a menu or sign'],
          right: 2,
          why: 'Your own photo is yours to share. Recent novels and songs belong to someone else, so keep those for private study.',
        },
      },
      {
        check: {
          ask: 'You count that 15 percent of a text is unknown. What is the best move?',
          replies: ['Pick a shorter or easier text', 'Keep going and guess the rest', 'Let a machine do all of it'],
          right: 0,
          why: 'More than about one unknown word in ten makes the work slow and the guide shaky. Shorten the text or choose an easier one now.',
        },
      },
      {
        note: {
          prompt: 'Write the title of your text, where it comes from, and your one sentence: who the guide is for and what it should do.',
          example: 'A photo of a bakery notice. For a friend who reads no Korean, so she can see what it says and why.',
        },
      },
      {
        lab: {
          title: 'Weighing three candidate texts',
          at: 0,
          intro: 'Come to the demonstration table. Three candidate texts are laid out. Let us weigh each one before you choose.',
          steps: [
            {
              do: 'Candidate A: an old story, 50 words, you know 45',
              ask: 'About what share of A is unknown?',
              replies: ['About 10%', 'About 45%', 'About 90%'],
              right: 0,
              why: '5 unknown out of 50 is 10%. That is right at the line, so A is workable.',
            },
            {
              do: 'Candidate B: 400 words of news, you know half',
              ask: 'Is B a good first pick?',
              replies: ['Yes, longer is always better', 'No: it is too long, and half of it is unknown', 'Yes, half is enough'],
              right: 1,
              why: 'Four hundred words with half unknown is too much for four sittings. A good guide covers a page you can finish.',
            },
            {
              do: 'Weigh candidate C: a two-line sign',
              ask: 'Why is C too small for this project?',
              replies: ['It has no clauses or roots to explain, so there is no guide to build', 'It is too hard', 'Signs are not real Korean'],
              right: 0,
              why: 'A guide needs fifteen glossary words and five clause notes. Two lines cannot hold them.',
            },
            {
              do: 'Check sharing for A',
              ask: 'You want to show A in your portfolio. What do you check first?',
              replies: ['That you may share it, and name the source', 'Nothing: anything online is free to use', 'That it is famous'],
              right: 0,
              why: 'Showing a text to others needs permission or a work whose copyright is over. Always credit the source.',
            },
            { do: 'Write the plan', see: 'Text: candidate A, an old story, 50 words, public domain. Reader: a friend who reads no Korean. Four sittings booked, with the risk of three hard words noted.' },
          ],
          record: 'Write your own plan in five lines: text, source, reader, purpose, and four sitting dates.',
          after: 'You weighed three texts with numbers, not hope. That is how a project starts well.',
        },
      },
      tr('I want to translate this text.', ['이 글을 번역하고 싶어요', '이 글을 번역하고 싶습니다', '저는 이 글을 번역하고 싶어요', 'i geureul beonyeokhago sipeoyo', 'jeoneun i geureul beonyeokhago sipeoyo'], 'i geul + “translate” + the “I want to” ending'),
      tr('There are many words I do not know.', ['모르는 단어가 많아요', '제가 모르는 단어가 많아요', '모르는 단어가 많이 있어요', 'moreuneun daneoga manayo', 'jega moreuneun daneoga manayo'], 'moreuneun + “word” + “there are many”'),
      {
        listen: {
          text: '쉬운 글을 골라요',
          ask: 'What does she do?',
          replies: ['She picks an easy text', 'She writes a long text', 'She throws away the text'],
          right: 0,
          why: '쉬운 is “easy” and 골라요 is “I pick.” She picks an easy text.',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! A plan on one page is a promise to yourself. Next sitting, you do the work: read, draft and build the glossary.' },
    ],
    recap: [
      'The Reader’s Guide has five parts: the text, your translation, a 15-word glossary with roots, notes on five clauses, and a translator’s note.',
      'Choose six to eight sentences you mostly know. If more than about one word in ten is unknown, pick shorter or easier.',
      'Use text you may share, such as your own photo or a very old work, and name the source. Songs, novels and recent news are for private study.',
      'Write who the guide is for and what it does in one sentence. Then plan four sittings and keep a log of your choices.',
    ],
    words: [
      { term: '계획 (gyehoek)', means: 'plan', say: 'gyeh-hwehk' },
      { term: '목적 (mokjeok)', means: 'purpose', say: 'mohk-juhk' },
      { term: '독자 (dokja)', means: 'reader', say: 'dohk-jjah' },
      { term: '글 (geul)', means: 'writing, a text', say: 'geul' },
      { term: '단어 (daneo)', means: 'word (vocabulary)', say: 'dah-nuh' },
      { term: '문장 (munjang)', means: 'sentence', say: 'moon-jahng' },
      { term: '연습 (yeonseup)', means: 'practice', say: 'yuhn-seup' },
      { term: '출처 (chulcheo)', means: 'source, origin', say: 'chool-chuh' },
      { term: '저작권 (jeojakgwon)', means: 'copyright', say: 'juh-jahk-gwon' },
      { term: '고르다 (goreuda)', means: 'to choose', say: 'goh-reu-dah' },
    ],
    homework: {
      deed: 'Choose your text and write the one-page plan for your Reader’s Guide',
      how: '1. Choose a text of six to eight sentences that you may use (an old work, or your own photo of a sign or menu). 2. Count the words you must look up. Aim for no more than about one in ten. 3. Write one sentence: who the guide is for, and what it should do. 4. Fill the plan: title, source, length, may you share it, risks, and four sitting dates. 5. Make a folder called reader-guide and save the original text in it untouched.',
      link: 'https://ko.wikisource.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'kor301-14',
    title: 'Do it: read, draft and build your glossary',
    minutes: 14,
    goals: [
      'Work a text through five passes, from gist to smooth English',
      'Take a hard sentence apart noun first',
      'Build glossary rows and clause notes for your guide',
    ],
    steps: [
      {
        say: '안녕하세요! Today is the working sitting. You will meet five passes, watch me run them on a short invented passage, and then you run them on your own text.',
        board: {
          title: 'KOR 301 · Your Project: do it',
          lines: [
            '1. Read for the gist: no dictionary yet',
            '2. Mark nouns and clauses (unit 1)',
            '3. Split hard words into roots (unit 2)',
            '4. A literal draft, close to the Korean',
            '5. A smooth draft in natural English',
          ],
        },
      },
      {
        say: 'Here is the passage, invented for practice: three sentences in the written style. I will run the passes on it, and then you do the same.',
        board: {
          title: 'The practice passage',
          lines: [
            '어제 시장에서 산 사과가 정말 맛있었다.',
            '사과를 먹으면서 오래전에 살던 집을 생각했다.',
            '그 집 앞에는 큰 사과나무가 있었다.',
          ],
        },
      },
      { say: 'Pass one, the gist. With no dictionary I see apples, a market, an old house and a tree. Food, a memory, a place. That shape already helps.' },
      {
        say: 'Pass two: nouns and clauses. In sentence one the clause 어제 시장에서 산 describes the noun 사과. So: the apples I bought at the market yesterday.',
        board: {
          title: 'Sentence one, noun first',
          lines: [
            '사과   the noun: apples',
            '산   bought (the past -(으)ㄴ)',
            '시장에서   at the market',
            '어제   yesterday',
            '정말 맛있었다   were really delicious',
          ],
        },
      },
      { say: 'Sentence two: 살던 집 is “the house I used to live in,” with -던. 오래전에 is “long ago.” 먹으면서 is new: a dictionary says it is -(으)면서, “while eating.”' },
      { say: 'Pass three, roots. Not every word has them: 사과나무 is just 사과, apple, plus 나무, tree. Roots fit formal words; here the clauses did the work.' },
      { say: 'Pass four, a literal draft: “Yesterday at the market bought apples really delicious were.” Ugly, but every piece stays.' },
      {
        say: 'Pass five, smooth English. Fix the order, add the little words English needs, and keep every idea. Keep a note of each choice you made.',
        board: {
          title: 'The smooth draft',
          lines: [
            'The apples I bought at the market yesterday were',
            'really delicious. Eating them, I thought of the house',
            'I lived in long ago. In front of that house stood',
            'a big apple tree.',
          ],
        },
      },
      { say: 'Choices to note: “Eating them” spells out the object English cannot drop, and “stood” renders 있었다. Put each choice in your translator’s note.' },
      {
        say: 'Glossary rows have five bits: the word, how it is said, its parts or roots, its meaning, and where you met it. Keep each row to one line.',
        board: {
          title: 'A glossary row',
          lines: [
            '사과나무 · sagwanamu · 사과 apple + 나무 tree',
            '= apple tree · line 3',
            '오래전에 · oraejeone · long ago · line 2',
          ],
        },
      },
      { say: 'Fifteen words. Choose the ones that taught you something, not the easiest. Include root words, and mark any where a root guess misled you.' },
      { say: 'Clause notes make the guide yours. Copy the clause, underline its noun, list the pieces back to front, then write the English. Do five.' },
      { say: 'Time-box it: about twenty-five minutes a paragraph. Stuck on a word for five minutes? Mark it with a question mark and move on.' },
      ph('어제 시장에서 산 사과', 'eoje sijangeseo san sagwa', 'uh-jeh shee-jahng-eh-suh sahn sah-gwah', 'The apples I bought at the market yesterday'),
      ph('오래전에 살던 집', 'oraejeone saldeon jip', 'oh-reh-juh-neh sahl-duhn jeep', 'The house I lived in long ago'),
      ph('그 집 앞에 큰 나무가 있어요', 'geu jip ape keun namuga isseoyo', 'geu jeep ah-peh keun nah-moo-gah ees-suh-yoh', 'There is a big tree in front of that house'),
      ph('단어를 찾아봐요', 'daneoreul chajabwayo', 'dah-nuh-reul chah-jah-bwah-yoh', 'I look up the word'),
      sp('먼저 전체를 읽어요', 'meonjeo jeoncheoreul ilgeoyo', 'muhn-juh juhn-cheh-reul il-guh-yoh', 'First I read the whole thing'),
      sp('명사를 먼저 찾아요', 'myeongsareul meonjeo chajayo', 'myuhng-sah-reul muhn-juh chah-jah-yoh', 'I find the noun first'),
      sp('초안을 써요', 'choaneul sseoyo', 'choh-ah-neul ssuh-yoh', 'I write a draft'),
      {
        check: {
          ask: 'In 어제 시장에서 산 사과, which word is the noun that the clause describes?',
          replies: ['시장', '사과', '어제'],
          right: 1,
          why: 'The noun is last: 사과, apples. Everything before it describes them: bought, at the market, yesterday.',
        },
      },
      {
        check: {
          ask: 'Pass four gives the ugly literal draft “Yesterday at the market bought apples…”. What is that pass for?',
          replies: ['To keep every piece close to the Korean and see its structure', 'To publish as the final text', 'To avoid using a dictionary'],
          right: 0,
          why: 'A literal draft keeps all the pieces so nothing is lost. The smooth draft comes after, with your choices noted.',
        },
      },
      {
        check: {
          ask: 'A word like 사과나무 will not split into roots. What do you do?',
          replies: ['Make up roots so it fits', 'Delete the sentence', 'Look it up and note what it is: apple + tree'],
          right: 2,
          why: 'Not every word is built from Chinese-based roots. 사과나무 is apple plus tree. Note what it is and move on, without inventing.',
        },
      },
      {
        explain: {
          ask: 'Explain the five passes in your own words, and why the order matters.',
          look: ['gist', 'noun', 'roots', 'literal', 'smooth'],
          model: 'First read for the gist, then find nouns and clauses, then try roots, then make a literal draft, then a smooth one. The order keeps you from polishing before you understand.',
        },
      },
      {
        lab: {
          title: 'Draft sentence two together',
          at: 0,
          intro: 'Come to the demonstration table. We will run the passes on the hardest sentence of the passage, one move at a time.',
          steps: [
            {
              do: 'Find the noun in 오래전에 살던 집을',
              ask: 'Which word is the noun that 살던 describes?',
              replies: ['오래전에', '집', '먹으면서'],
              right: 1,
              why: '집, house, is the noun. 살던 describes it, and 오래전에 tells when. 을 marks the house as the thing thought of.',
            },
            {
              do: 'Translate the clause',
              ask: 'What does 살던 집 mean?',
              replies: ['The house I used to live in', 'The house I will live in', 'The house I am buying'],
              right: 0,
              why: '-던 looks back at what used to go on. 살던 집 is the house where I lived.',
            },
            {
              do: 'Handle the time word',
              ask: 'What does 오래전에 mean?',
              replies: ['Long ago', 'Tomorrow', 'Soon'],
              right: 0,
              why: '오래 is a long time and 전 is before. 오래전에 is long ago.',
            },
            {
              do: 'Handle the new ending: 먹으면서',
              ask: 'The dictionary says 먹으면서 is “while eating.” Where does it go in your guide?',
              replies: ['In the glossary, as a grammar ending, with the line it came from', 'Nowhere: skip it', 'In the translation only, never explained'],
              right: 0,
              why: 'A new ending is exactly what a glossary is for. Note it, with the line, so a reader can follow.',
            },
            { do: 'Write the smooth line', see: 'Eating them, I thought of the house I lived in long ago. Choice noted: “them” spells out the object English cannot drop.' },
          ],
          record: 'Write the literal draft and the smooth draft of one sentence from your own text.',
          after: 'One hard sentence took apart in five moves. Your own text is just more sentences like it.',
        },
      },
      tr('The apples I bought yesterday.', ['어제 산 사과', '제가 어제 산 사과', '어제 제가 산 사과', 'eoje san sagwa', 'jega eoje san sagwa'], 'eoje + san + the noun “apple”'),
      tr('I look up the word.', ['단어를 찾아봐요', '단어를 찾아요', '그 단어를 찾아봐요', 'daneoreul chajabwayo', 'daneoreul chajayo'], 'daneo + the particle + “look up”'),
      {
        listen: {
          text: '오래전에 살던 집',
          ask: 'What did she describe?',
          replies: ['A house she lived in long ago', 'A house she will buy', 'A friend she met today'],
          right: 0,
          why: '오래전에 is long ago, and 살던 집 is the house where she used to live.',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! Next sitting you check your draft the way a professional does: against the Korean, and with a real reader.' },
    ],
    recap: [
      'Five passes: gist, nouns and clauses, roots, a literal draft, then a smooth draft. A literal draft keeps every piece; the smooth one makes it natural.',
      'For a hard sentence, find the noun last, then read each clause back to front. Not every word has roots: 사과나무 is just apple plus tree.',
      'A glossary row holds the word, how it is said, its parts, its meaning and where you met it. Choose words that taught you something.',
      'Write five clause notes, note every choice you made, time-box each paragraph, and mark a stuck word with a question mark.',
    ],
    words: [
      { term: '초안 (choan)', means: 'rough draft', say: 'choh-ahn' },
      { term: '단어 (daneo)', means: 'word', say: 'dah-nuh' },
      { term: '명사 (myeongsa)', means: 'noun', say: 'myuhng-sah' },
      { term: '전체 (jeonche)', means: 'the whole', say: 'juhn-cheh' },
      { term: '찾다 (chatda)', means: 'to look for, find', say: 'chaht-tah' },
      { term: '용어집 (yongeojip)', means: 'glossary', say: 'yohng-uh-jip' },
      { term: '사과 (sagwa)', means: 'apple', say: 'sah-gwah' },
      { term: '사과나무 (sagwanamu)', means: 'apple tree', say: 'sah-gwah-nah-moo' },
      { term: '오래전 (oraejeon)', means: 'long ago', say: 'oh-reh-juhn' },
      { term: '생각하다 (saenggakhada)', means: 'to think', say: 'saeng-gah-kah-dah' },
    ],
    homework: {
      deed: 'Draft your Reader’s Guide: translation, glossary and five clause notes',
      how: '1. Read your text once for the gist, with no dictionary. Write one line on what it is about. 2. On paper or in a document, mark every noun and clause. 3. Make a literal draft, then a smooth one. 4. Build a glossary of 15 words, with parts or roots and the line each came from. 5. Write notes on five hard clauses. 6. Log every word you marked with a question mark.',
      link: 'https://en.dict.naver.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'kor301-15',
    title: 'Check and improve: catch mistakes and ask a real reader',
    minutes: 13,
    goals: [
      'Check your draft against the Korean with a short checklist',
      'Use back-translation to find where the meaning drifted',
      'Ask a reader specific questions and log what changes',
    ],
    steps: [
      {
        say: '안녕하세요! A first draft is never finished. Today you change hats from writer to checker, and look for what is on the page, not what you meant to write.',
        board: {
          title: 'KOR 301 · Your Project: check it',
          lines: [
            'A first draft is never done',
            'Check against the Korean, clause by clause',
            'Test with a back-translation',
            'Ask a reader specific questions',
          ],
        },
      },
      { say: 'Writers see what they meant; checkers see what is there. Check at a different time from writing, and read your English aloud. Ears catch more.' },
      {
        say: 'Use a short checklist and go through the Korean one clause at a time. Tick each point for each sentence. Ten minutes finds most mistakes.',
        board: {
          title: 'The checklist',
          lines: [
            '1. Every clause matched to its noun',
            '2. The same “who” all the way through',
            '3. Tenses: -는, -(으)ㄴ, -(으)ㄹ, and the -다 ending',
            '4. Numbers, dates, names, units',
            '5. Nothing added, nothing dropped',
          ],
        },
      },
      { say: 'Typical errors: a past clause turned into the present, as in 산 사과 read as “apples I buy.” Or a missed 안, “not,” which turns a sentence upside down.' },
      { say: 'Three small word pairs are dangerous. 안, 못 and 아니다, the “nots.” 전 and 후, before and after. 있다 and 없다, there is and there is not. Re-read every one.' },
      {
        say: 'Back-translation is a real checking trick. Cover the Korean, turn your English back into plain Korean, and compare. Differences show drift.',
        board: {
          title: 'Back-translation test',
          lines: [
            '1. Cover the Korean text',
            '2. Turn your English back into plain Korean',
            '3. Compare with the original, clause by clause',
            '4. Every difference is a place to look again',
          ],
        },
      },
      { say: 'Compare with a machine translation only after yours is done. Where they differ, decide with the Korean in front of you. Do not just copy the machine.' },
      { say: 'Aim between two faults. Over-literal: “Yesterday at the market bought apples.” Over-free: “A fruity gift.” Keep every idea, in natural English.' },
      {
        say: 'Ask a real reader, and ask well. “Is it good?” gets “yes.” Specific questions find mistakes. A tutor or Korean-speaking friend can help.',
        board: {
          title: 'Three good questions for a reader',
          lines: [
            '“Does line 2 mean the apples were bought yesterday?”',
            '“Is this word too formal here?”',
            '“What did I miss or get wrong?”',
            'Say thanks. Never ask them to do your work.',
          ],
        },
      },
      { say: 'Take feedback calmly and keep a change log: what changed, why, and who suggested it. If two readers disagree, check a dictionary or ask a third.' },
      { say: 'A native reader may differ with you on taste. Fix errors of meaning first. Style choices are yours to keep or change, as long as you can say why.' },
      { say: 'Write a limits note: list the lines you are still unsure of. Three honest lines make your guide look more professional, not less.' },
      { say: 'And a reminder from unit 3: share your work only with a person who has agreed to read it. Do not post it on a stranger’s site for checking.' },
      ph('다시 한번 확인해요', 'dasi hanbeon hwaginhaeyo', 'dah-shee hahn-buhn hwah-gin-heh-yoh', 'I check once more'),
      ph('이 문장이 맞아요?', 'i munjangi majayo', 'ee moon-jahng-ee mah-jah-yoh', 'Is this sentence right?'),
      ph('여기가 틀렸어요', 'yeogiga teullyeosseoyo', 'yuh-gee-gah teul-lyuhs-suh-yoh', 'This part is wrong'),
      ph('고쳐 주세요', 'gochyeo juseyo', 'goh-chyuh joo-seh-yoh', 'Please correct it'),
      sp('도와줘서 고마워요', 'dowajwoseo gomawoyo', 'doh-wah-jwuh-suh goh-mah-wuh-yoh', 'Thanks for helping'),
      sp('제 번역이 맞아요?', 'je beonyeogi majayo', 'jeh buhn-yuh-gee mah-jah-yoh', 'Is my translation right?'),
      sp('이 부분이 이상해요', 'i bubuni isanghaeyo', 'ee boo-boo-nee ee-sahng-heh-yoh', 'This part feels odd'),
      {
        check: {
          ask: 'Your translation says “apples I buy” for 산 사과. What kind of error is that?',
          replies: ['A tense error: 산 is past, “bought”', 'A noun error', 'No error'],
          right: 0,
          why: '산 is the past -(으)ㄴ of 사다. So 산 사과 is “apples I bought,” not “apples I buy.” The checklist’s tense point catches it.',
        },
      },
      {
        check: {
          ask: 'A reader answers “yes, it is good” when you ask “Is it good?” What went wrong?',
          replies: ['Nothing went wrong', 'The question was too vague to find errors: ask specific ones', 'You should ask a machine instead'],
          right: 1,
          why: 'A vague question gets a polite answer. Ask whether one line means one thing, or whether one word is too formal.',
        },
      },
      {
        check: {
          ask: 'Back-translating, you get 먹지 않는 음식 where the original said 먹는 음식. What does it show?',
          replies: ['Both versions say the same thing', 'The word 음식 is wrong', 'A “not” crept in: your English changed the meaning'],
          right: 2,
          why: '먹지 않는 is “does not eat.” Your English must have said “not,” which the original did not. Go back and fix it.',
        },
      },
      {
        note: {
          prompt: 'Write your three specific questions for a reader of your guide, about lines you are not sure of.',
          example: 'Does line 2 mean the apples were bought yesterday? Is “Eating them” natural? What did I miss?',
        },
      },
      {
        lab: {
          title: 'Minji reads your draft',
          at: 2,
          intro: 'Come to the comics shelf. Minji has agreed to read your draft. Let us see what a sharp reader catches.',
          steps: [
            {
              do: 'Minji reads your line: “the food I ate,” for 먹을 음식',
              ask: 'What is wrong?',
              replies: ['The clause is -(으)ㄹ: food to eat, not food I ate', 'Nothing is wrong', '음식 means a drink'],
              right: 0,
              why: '-(으)ㄹ looks ahead, so 먹을 음식 is food to eat. Food I ate would be 먹은 음식.',
            },
            {
              do: 'Minji reads: “after noon,” for 오전',
              ask: 'Which pair did you swap?',
              replies: ['전 and 후', '국 and 인', '생 and 학'],
              right: 0,
              why: '오전 is before noon, the morning. 오후 is after noon. 전 and 후 are easy to swap.',
            },
            {
              do: 'Minji reads: “I am a student,” for 학생이 아니에요',
              ask: 'What went wrong?',
              replies: ['The “not” in 아니에요 was lost', 'The word student is wrong', 'The tense is wrong'],
              right: 0,
              why: '아니에요 means “is not.” The sentence says “I am not a student.” A lost “not” flips the meaning.',
            },
            {
              do: 'Minji suggests how to ask a reader',
              ask: 'Which is the better question?',
              replies: ['Is it good?', 'Does line 2 mean the apples were bought yesterday?', 'Do you like it?'],
              right: 1,
              why: 'A specific question can be answered yes or no and points at one place. A vague one gets a polite reply.',
            },
            { do: 'Update the change log', see: 'Three changes noted: a tense fixed, a “not” restored, one word made less formal. Each has a reason and a name beside it.' },
          ],
          record: 'Write one change you made to your draft and why, the way your log should say it.',
          after: 'A good reader and a short checklist found three mistakes in a minute. Yours will, too.',
        },
      },
      tr('This part is wrong.', ['여기가 틀렸어요', '이 부분이 틀렸어요', '여기가 틀렸다', 'yeogiga teullyeosseoyo', 'i bubuni teullyeosseoyo'], 'yeogi + ga + “was wrong”'),
      tr('Thanks for helping me.', ['도와줘서 고마워요', '도와줘서 고맙습니다', '도와 줘서 고마워요', 'dowajwoseo gomawoyo', 'dowajwoseo gomapseumnida'], 'dowajwoseo + “thanks”'),
      {
        listen: {
          text: '여기가 틀렸어요',
          ask: 'What does she say?',
          replies: ['This part is wrong', 'This part is great', 'This part is missing'],
          right: 0,
          why: '틀렸어요 is the past of 틀리다, “to be wrong.” She points at one place and says it is wrong.',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! A checked draft is ready to finish. Next sitting: layout, a résumé line, an interview story and what to learn next.' },
    ],
    recap: [
      'Check at a different time from writing, and aloud. Use the checklist: nouns, “who,” tenses, numbers and names, nothing added or dropped.',
      'Watch the small dangerous words: 안, 못, 아니다; 전 and 후; 있다 and 없다. A lost “not” or a swapped before and after changes everything.',
      'Back-translation: cover the Korean, turn your English back, compare. Every difference is a place to look again.',
      'Ask readers specific questions, say thanks, log each change with its reason, and note the lines you are still unsure of.',
    ],
    words: [
      { term: '확인 (hwagin)', means: 'check, confirm', say: 'hwah-gin' },
      { term: '오류 (oryu)', means: 'error', say: 'oh-ryoo' },
      { term: '수정 (sujeong)', means: 'correction', say: 'soo-juhng' },
      { term: '검토 (geomto)', means: 'review, examination', say: 'guhm-toh' },
      { term: '틀리다 (teullida)', means: 'to be wrong', say: 'teul-lee-dah' },
      { term: '맞다 (matda)', means: 'to be right', say: 'maht-tah' },
      { term: '부분 (bubun)', means: 'part, section', say: 'boo-boon' },
      { term: '이상하다 (isanghada)', means: 'to be odd, strange', say: 'ee-sahng-hah-dah' },
      { term: '고치다 (gochida)', means: 'to fix, correct', say: 'goh-chee-dah' },
      { term: '도와주다 (dowajuda)', means: 'to help', say: 'doh-wah-joo-dah' },
    ],
    homework: {
      deed: 'Check your draft and write an improved second version',
      how: '1. Go through your draft sentence by sentence with the five-point checklist. Fix what you find. 2. Back-translate three sentences without looking, and compare them with the original. 3. Compare your draft with a machine translation after yours is done, and note each difference. 4. Ask one real person, a tutor, a friend or an exchange partner who has agreed, three specific questions. 5. Keep a change log: what changed, why, who suggested it. Save the result as version 2.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'kor301-16',
    title: 'Finish and show it: layout, résumé line and next steps',
    minutes: 13,
    goals: [
      'Lay out your Reader’s Guide as one clean page',
      'Write a true résumé line and a 30-second story about it',
      'Choose what to learn next and keep the habit going',
    ],
    steps: [
      {
        say: '안녕하세요! The last sitting. Your guide is checked. Today you finish it, learn to say what it shows without overclaiming, and plan what comes next.',
        board: {
          title: 'KOR 301 · Your Project: show it',
          lines: [
            'One clean page',
            'A résumé line that is true',
            'A 30-second story for interviews',
            'What to learn next',
          ],
        },
      },
      {
        say: 'Layout first. One page, five parts, in an order a stranger can follow. Korean and English side by side, or Korean above English for each paragraph.',
        board: {
          title: 'The page, top to bottom',
          lines: [
            '1. Title and source, in one line',
            '2. Korean text with your English beside it',
            '3. Glossary: 15 words, roots marked',
            '4. Five clause notes, noun first',
            '5. Translator’s note: three lines of limits',
          ],
        },
      },
      { say: 'Export a PDF with a clear name, like reader-guide-bakery-notice.pdf. Open it on another device and check that the Korean characters show.' },
      { say: 'Credit the source, and say if the text is public domain. Add “learner’s translation” and thanks to your reader, but only if true.' },
      {
        say: 'A résumé line says what you did, how big it was, and what it shows. It must be true. A specific, modest line is stronger than a big vague one.',
        board: {
          title: 'A true résumé line',
          lines: [
            'Project: annotated translation of a one-page Korean text,',
            'with a 15-word root glossary and five clause notes.',
            'Languages: Korean, reading (intermediate, self-assessed).',
          ],
        },
      },
      { say: 'Do not claim to be fluent, certified or a professional translator, or to have a test score you have not taken. Interviewers test claims.' },
      { say: 'Where it goes: a projects section on a résumé, a portfolio page, or a shared link to the PDF. Keep it to a line or two and let the page speak.' },
      {
        say: 'For interviews, use a 30-second story: the situation, the task, what you did and the result. It is short on purpose. You can add detail if they ask.',
        board: {
          title: 'The 30-second story',
          lines: [
            'Situation: I wanted to read real Korean, not textbook lines',
            'Task: translate one page and explain it',
            'Action: clause method, roots, checked with a reader',
            'Result: a one-page guide. Here it is.',
          ],
        },
      },
      { say: 'If an interviewer is curious, you can say one line in Korean: 한국어 읽기를 연습하고 있어요. Then be ready for follow-up questions in English.' },
      { say: 'An interviewer may point at a clause and ask how you read it. Find the noun at the end, then read back to front. That is a skill, not a trick.' },
      { say: 'What next? KOR 302 teaches speech levels and honoring people, which sharpens your reading of dialogue. Keep reading webtoons, notices and news.' },
      { say: 'TOPIK is the official Korean proficiency test: TOPIK I is levels 1 and 2, TOPIK II is levels 3 to 6. Check dates and fees on its official site.' },
      { say: 'Keep the habit: ten minutes of real Korean a day and a word log. In three months, redo this project with a harder text and compare.' },
      ph('한국어 읽기를 연습하고 있어요', 'hangugeo ilgireul yeonseuphago isseoyo', 'hahn-goo-guh il-gee-reul yuhn-seu-pah-goh ees-suh-yoh', 'I am practicing reading Korean'),
      ph('이 글을 번역했어요', 'i geureul beonyeokhaesseoyo', 'ee geu-reul buhn-yuh-keh-ssuh-yoh', 'I translated this text'),
      ph('용어집도 만들었어요', 'yongeojipdo mandeureosseoyo', 'yohng-uh-jip-doh mahn-deu-ruh-ssuh-yoh', 'I also made a glossary'),
      ph('다음엔 더 어려운 글을 읽을 거예요', 'daeumen deo eoryeoun geureul ilgeul geoyeyo', 'dah-eu-men duh uh-ryuh-oon geu-rul il-gul guh-yeh-yoh', 'Next time I will read a harder text'),
      sp('이 글은 제가 번역한 거예요', 'i geureun jega beonyeokhan geoyeyo', 'ee geu-reun jeh-gah buhn-yuh-kahn guh-yeh-yoh', 'I translated this text myself'),
      sp('한국어를 더 공부하고 싶어요', 'hangugeoreul deo gongbuhago sipeoyo', 'hahn-goo-guh-reul duh gohng-boo-hah-goh shi-puh-yoh', 'I want to study Korean more'),
      sp('읽는 연습을 매일 해요', 'ingneun yeonseubeul maeil haeyo', 'ing-neun yuhn-seu-beul meh-il heh-yoh', 'I practice reading every day'),
      {
        check: {
          ask: 'Which résumé line is honest and specific?',
          replies: ['Fluent Korean translator', 'Project: annotated translation of a one-page Korean text, with a 15-word glossary', 'Certified Korean interpreter'],
          right: 1,
          why: 'It says what you did and how big it was. The other two claim a level or a certificate you do not have.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks about your project. What is the best way to begin your answer?',
          replies: ['“It was nothing.”', 'List every Korean word you know', 'Say the goal and result: you translated a page and explained it'],
          right: 2,
          why: 'Start with the situation and the result, in one or two sentences. Then add detail if they ask.',
        },
      },
      {
        check: {
          ask: 'What is TOPIK?',
          replies: ['The official Korean proficiency test', 'A Korean cooking show', 'A subtitle file format'],
          right: 0,
          why: 'TOPIK is the official test of Korean. TOPIK I covers levels 1 and 2, and TOPIK II covers levels 3 to 6.',
        },
      },
      {
        note: {
          prompt: 'Write your résumé line and your 30-second story in about three sentences each. Keep both true.',
          example: 'Project: annotated translation of a one-page Korean notice. Story: I wanted real Korean, so I translated one page, checked it with a reader, and made a guide.',
        },
      },
      {
        lab: {
          title: 'Show it: the portfolio check',
          at: 0,
          intro: 'Come to the demonstration table. Your finished guide is laid out. Let us check it the way an employer would look at it.',
          steps: [
            {
              do: 'Check the layout',
              ask: 'Which of these does not belong in the guide?',
              replies: ['A glossary of 15 words', 'A page of unrelated photos', 'A translator’s note'],
              right: 1,
              why: 'The five parts are the text, the translation, the glossary, the clause notes and the limits note. Unrelated photos only get in the way.',
            },
            {
              do: 'Weigh a résumé line',
              ask: 'Which line is true for a learner who finished this project?',
              replies: ['Wrote an annotated English translation of a one-page Korean text', 'Became a certified translator', 'Passed TOPIK level 6'],
              right: 0,
              why: 'Only the first describes what you actually did. Never claim a certificate or a score you do not have.',
            },
            {
              do: 'Prepare for a follow-up',
              ask: 'An interviewer points at a clause and asks how you read it. What do you do?',
              replies: ['Say the noun first, then read back to front', 'Say a machine translated it', 'Change the subject'],
              right: 0,
              why: 'That is the method from unit 1, and you can show it. It proves the work is yours.',
            },
            {
              do: 'Plan the next step',
              ask: 'Which is a sensible next step after KOR 301?',
              replies: ['KOR 302 for speech levels, plus daily reading', 'Stop studying', 'Skip ahead to translating legal contracts'],
              right: 0,
              why: 'Speech levels sharpen your reading of dialogue, and daily practice keeps the skills alive. Legal work needs far more training.',
            },
            { do: 'Close the folder', see: 'Your Reader’s Guide, version 2, as a PDF, with a log and a plan for next time. It will still be yours in a year.' },
          ],
          record: 'Write three things you will do in the next month to keep your Korean going.',
          after: 'You can show your work, say it honestly, and plan the next step. That is a finished project.',
        },
      },
      tr('I translated this text.', ['이 글을 번역했어요', '제가 이 글을 번역했어요', '이 글을 번역했습니다', 'i geureul beonyeokhaesseoyo', 'jega i geureul beonyeokhaesseoyo'], 'i geul + “translated” in the past'),
      tr('I want to study Korean more.', ['한국어를 더 공부하고 싶어요', '한국어를 더 공부하고 싶습니다', '저는 한국어를 더 공부하고 싶어요', 'hangugeoreul deo gongbuhago sipeoyo', 'jeoneun hangugeoreul deo gongbuhago sipeoyo'], 'hangugeo + deo + “study” + “I want to”'),
      {
        listen: {
          text: '이 글은 제가 번역한 거예요',
          ask: 'What does she say?',
          replies: ['I translated this text myself', 'I will translate this later', 'Someone else translated this'],
          right: 0,
          why: '번역한 거예요 is “it is what I translated,” a clause before the noun 거. She did the work herself.',
        },
      },
      { pause: PAUSE },
      { say: '정말 잘했어요! You can now read what Koreans write, and you have a project to prove it. Take the final test when you are ready.' },
    ],
    recap: [
      'Lay the guide out as one page: title and source, text and English, glossary, five clause notes, limits note. Export a PDF and test it elsewhere.',
      'A résumé line says what you did, how big it was and what it shows. Never claim fluency, a certificate or a score you do not have.',
      'Tell it as a 30-second story: situation, task, action, result. Be ready to show your clause method if asked.',
      'Next: KOR 302 for speech levels, daily reading, and perhaps TOPIK. Redo the project in three months with a harder text.',
    ],
    words: [
      { term: '포트폴리오 (poteupollio)', means: 'portfolio', say: 'poh-teu-pohl-lee-oh' },
      { term: '이력서 (iryeokseo)', means: 'résumé', say: 'ee-ryuhk-ssuh' },
      { term: '면접 (myeonjeop)', means: 'interview', say: 'myuhn-juhp' },
      { term: '목표 (mokpyo)', means: 'goal', say: 'mohk-pyoh' },
      { term: '결과 (gyeolgwa)', means: 'result', say: 'kyuhl-gwah' },
      { term: '용어집 (yongeojip)', means: 'glossary', say: 'yohng-uh-jip' },
      { term: '번역 (beonyeok)', means: 'translation', say: 'buhn-yuhk' },
      { term: '연습 (yeonseup)', means: 'practice', say: 'yuhn-seup' },
      { term: '매일 (maeil)', means: 'every day', say: 'meh-il' },
      { term: '어려운 (eoryeoun)', means: 'difficult (before a noun)', say: 'uh-ryuh-oon' },
    ],
    homework: {
      deed: 'Finish your Reader’s Guide as a PDF, with a résumé line and a 30-second story',
      how: '1. Lay out your guide on one page: title and source, text and English, glossary, five clause notes, limits note. 2. Export a PDF and open it on a second device to check the Korean shows. 3. Write one honest résumé line, and a 30-second story with situation, task, action and result. 4. Say the story aloud twice with a timer. 5. Share the PDF with one real person and ask what stood out.',
      link: 'https://www.topik.go.kr/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which means “the food I ate yesterday”?',
    replies: ['어제 먹는 음식', '어제 먹은 음식', '어제 먹을 음식', '어제 먹어요 음식'],
    right: 1,
    why: 'Yesterday is past, so the clause takes -(으)ㄴ: 먹은. 먹는 is now, 먹을 is still to come.',
  },
  {
    ask: 'Which phrase means “a place to go” (somewhere still ahead)?',
    replies: ['간 곳', '가는 곳', '갈 곳', '가고 곳'],
    right: 2,
    why: 'Something still to come uses -(으)ㄹ: 가다 becomes 갈, so 갈 곳 is a place to go. 간 곳 is a place I went.',
  },
  {
    ask: 'Which is right for “cold weather”? (춥다 is a ㅂ-adjective.)',
    replies: ['춥은 날씨', '춥는 날씨', '춥을 날씨', '추운 날씨'],
    right: 3,
    why: 'ㅂ-adjectives drop ㅂ and add 운 before a noun: 춥다 becomes 추운. The other three forms do not exist.',
  },
  {
    ask: 'In 제가 어제 만난 사람, which word is the noun that everything else describes?',
    replies: ['제가', '어제', '만난', '사람'],
    right: 3,
    why: 'The noun is always last: 사람, a person. 제가 어제 만난 is the clause before it: the person I met yesterday.',
  },
  {
    ask: '대 means big, 학 means study, and 생 means person. What is likeliest for 대학생?',
    replies: ['A university student', 'A big birthday', 'A school bell', 'A foreign guest'],
    right: 0,
    why: 'Big + study + person: a person at the big school, a university student.',
  },
  {
    ask: 'A sign at a museum says 외국인 무료. (무료 means free.) Who gets in free?',
    replies: ['Students', 'Foreigners', 'Children', 'Everyone'],
    right: 1,
    why: '외국인 is outside + country + person: foreigners. The sign makes it free for them.',
  },
  {
    ask: 'Which is the plain written style for “He went”?',
    replies: ['갔어요', '갔습니다', '갔다', '갈 거예요'],
    right: 2,
    why: 'The written past takes -았다/-었다: 가다 becomes 갔다. 갔어요 is spoken, and 갈 거예요 is the future.',
  },
  {
    ask: 'In a news article you read 비가 올 것이다. What does it say?',
    replies: ['It will rain', 'It rained', 'It does not rain', 'Rain came down hard'],
    right: 0,
    why: '-(으)ㄹ 것이다 is the written future or guess. 올 is the ㄹ form of 오다, so it will rain.',
  },
  {
    ask: 'A friend texts 고마워 ㅠㅠ. What mood does that show?',
    replies: ['Angry', 'Laughing hard', 'Thankful, almost teary', 'Bored'],
    right: 2,
    why: 'ㅠㅠ looks like crying eyes. After 고마워 it shows the writer is touched and very thankful.',
  },
  {
    ask: 'A shop sign says 준비 중. What should you do?',
    replies: ['Come back later: it is not open yet', 'Walk in and order', 'Pay at the door', 'Never come back'],
    right: 0,
    why: '준비 is preparing, and 중 is “in the middle of.” The shop is getting ready, so try again later.',
  },
  {
    ask: 'In 친구가 어제 추천한 영화를 본 사람, which word is the noun that all the clauses describe?',
    replies: ['영화', '친구', '사람', '어제'],
    right: 2,
    why: 'The noun is always last: 사람, a person. 본 describes him, 영화를 is what he saw, and 친구가 어제 추천한 describes the movie.',
  },
  {
    ask: 'What does 원 mean in 학원, a private academy?',
    replies: ['An institution, like an academy', 'A member of a group', 'Korean money, the won', 'A country'],
    right: 0,
    why: '원 after a place word is an institution. After a person word it means a member, and after a number it is the won.',
  },
  {
    ask: 'A report says 새 공원은 내년에 문을 열 예정이다. What does it say?',
    replies: ['The new park opened last year', 'The new park never opens', 'The park will be closed next year', 'The new park is scheduled to open next year'],
    right: 3,
    why: '내년 is next year, and -(으)ㄹ 예정이다 is “is scheduled to.” The plan is for next year, so it has not opened yet.',
  },
  {
    ask: 'An app lists 최소 주문 금액 15,000원 and 배달비 3,000원. Your food costs 12,000원. What do you need to do?',
    replies: ['Pay only the 3,000원 fee', 'Add at least 3,000원 of food; the fee comes on top', 'Nothing: 12,000원 is enough', 'Add at least 15,000원 of food'],
    right: 1,
    why: '15,000 minus 12,000 leaves 3,000 more of food to reach the minimum. The delivery fee is then added on top.',
  },
  {
    ask: 'A machine draft says “He will send the file” for 지금 보낼게요, which has no subject. What is the better reading?',
    replies: ['Please send the file', 'They sent the file yesterday', 'I’ll send the file now: -(으)ㄹ게요 is the speaker’s promise', 'Nobody will send it'],
    right: 2,
    why: '-(으)ㄹ게요 is a promise by the speaker, so the missing subject is “I.” Machine drafts often guess a “he” or “she.”',
  },
  {
    ask: 'A subtitle has 50 characters and stays on screen for 2 seconds. How fast must viewers read it?',
    replies: ['25 characters a second: well over the usual 17 to 20, so trim it', '5 characters a second: easy', '48 characters a second', '100 characters a second'],
    right: 0,
    why: '50 ÷ 2 = 25 characters a second. Many style guides stop between 17 and 20, so shorten the line or keep it on screen longer.',
  },
  {
    ask: 'On a Korean form, how do you write 3 March 2000?',
    replies: ['3일 3월 2000년', '3월 3일 2000년', '2000년 3일 3월', '2000년 3월 3일'],
    right: 3,
    why: 'Korean dates run from biggest to smallest: year, month, day. Addresses run the same way.',
  },
  {
    ask: 'A customer writes 상품이 파손됐어요 and sounds upset. What is the best first reply plan?',
    replies: ['Say the damage is probably the customer’s fault', 'Say sorry for the trouble, ask for a photo and order number, and promise to check', 'Ask the customer to write in English only', 'Wait until the customer writes again'],
    right: 1,
    why: '파손 is damage. A calm apology, a request for what you need and a next step helps an upset customer. Blame or silence makes it worse.',
  },
  {
    ask: 'For your Reader’s Guide you find 24 unknown words in an 80-word text. What is the best move?',
    replies: ['Choose a shorter or easier text', 'Keep going and guess the rest', 'Let a machine write the whole guide', 'Add some harder words to match'],
    right: 0,
    why: '24 of 80 is 30%, far above about one unknown word in ten. A shorter or easier text will let you finish a careful guide.',
  },
  {
    ask: 'You translate your English back into Korean, unseen, and get 먹지 않는 음식 where the original said 먹는 음식. What does it show?',
    replies: ['Both say the same thing', 'The word 음식 is wrong', 'The tense changed', 'A “not” crept into your English and changed the meaning'],
    right: 3,
    why: '먹지 않는 means “does not eat.” The original had no “not,” so your English drifted. Back-translation exists to catch exactly this.',
  },
];
