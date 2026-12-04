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
];
