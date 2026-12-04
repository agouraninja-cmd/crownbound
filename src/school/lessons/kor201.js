// KOR 201 — Telling Stories in Korean (the past). Professor Taesik Hwangbo, the
// Magpie Room in the Morning Calm Pavilion. The fifth Korean class: the past
// tense (-았어요 / -었어요 / 했어요, 있었어요, 이었어요 / 였어요); linking events
// (-고, -아서/어서, 그래서, 그런데, 그리고); before, after and when (-기 전에,
// -(으)ㄴ 후에, -(으)ㄹ 때, 먼저 / 그다음에); and experience (-아/어 봤어요,
// -아/어 보세요, -(으)ㄴ 적이 있어요 / 없어요). Everything Korean is in hangul;
// the Revised Romanization comes first and a plain-letter respelling after the
// dot (a long line gives only the respelling), as in KOR 101–104, whose polite
// style, particles, numbers and requests are recycled here. Plans, opinions and
// “if” wait for KOR 202. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

const ph = (text, rr, say, means) => ({ phrase: { text, say: rr ? `${rr} · ${say}` : say, means } });
const sp = (text, rr, say, means) => ({ speak: { text, say: rr ? `${rr} · ${say}` : say, means } });
const tr = (ask, accept, hint) => ({
  translate: { ask: `Write in Korean (hangul or romanization): ${ask}`, accept, hint },
});

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kor201-1',
    title: 'The past tense: -았어요, -었어요, 했어요',
    minutes: 14,
    goals: [
      'Make the past tense of any verb with 았어요, 었어요 or 했어요',
      'Ask and answer 어제 뭐 했어요? with a real list of things you did',
      'Say it was or had been with 있었어요, 없었어요 and 이었어요/였어요',
    ],
    steps: [
      {
        say: '안녕하세요! Until now your Korean has lived in the present. Today it learns to look back: one new ending, and you can say what you did.',
        board: {
          title: 'KOR 201 · The past tense',
          lines: [
            '-았어요 / -었어요 / 했어요   past ending',
            '어제   yesterday',
            '갔어요   went',
            '먹었어요   ate',
          ],
        },
      },
      { say: 'You know the polite style: stem plus 아요 or 어요. The past is the same shape with a ㅆ added. 아요 turns into 았어요, and 어요 turns into 었어요.' },
      {
        say: 'Look at the last vowel of the stem. If it is ㅏ or ㅗ, use 았어요. Any other vowel, use 었어요. And 하다 is its own case: it becomes 했어요.',
        board: {
          title: 'Which ending?',
          lines: [
            'last vowel ㅏ or ㅗ → 았어요   좋다 → 좋았어요',
            'any other vowel → 었어요   먹다 → 먹었어요',
            '하다 → 했어요   공부하다 → 공부했어요',
            'Say it with 어제: 어제 먹었어요',
          ],
        },
      },
      {
        say: 'When the stem ends in a vowel, the two vowels melt together, and the ㅆ drops under the last block. 가 + 았어요 is 갔어요.',
        board: {
          title: 'Vowel stems melt',
          lines: [
            '가다 → 갔어요   went',
            '오다 → 왔어요   came',
            '보다 → 봤어요   saw, watched',
            '자다 → 잤어요   slept',
            '사다 → 샀어요   bought',
          ],
        },
      },
      { say: '마시다 becomes 마셨어요, and 만나다 becomes 만났어요. Stems that end in a consonant simply add: 먹었어요, 읽었어요, 앉았어요. Nothing melts.' },
      { say: '갔어요 is said ga-sseo-yo. The ㅆ at the bottom of 갔 hops over to the next block, like the sound-linking of KOR 101. 먹었어요 is meo-geo-sseo-yo.' },
      {
        say: 'Every verb that ends in 하다 ends in 했어요: 공부했어요, 일했어요, 운동했어요. Even plain 해요 becomes 했어요. 어제 뭐 했어요? is the question to know.',
        board: {
          title: '어제 뭐 했어요?',
          lines: [
            '공부했어요   I studied',
            '운동했어요   I exercised',
            '친구를 만났어요   I met a friend',
            '영화를 봤어요   I watched a movie',
          ],
        },
      },
      {
        say: 'Time words say when. 지난주 is last week, 아까 is a little while ago. 어제, 오늘 and 아까 take no 에, but 아침에 and 지난주에 do.',
        board: {
          title: 'When it happened',
          lines: [
            '어제   yesterday',
            '그저께   the day before yesterday',
            '지난주   last week',
            '아까   a while ago, earlier today',
            '아침에   in the morning',
          ],
        },
      },
      ph('어제 뭐 했어요?', 'eoje mwo haesseoyo', 'uh-jeh mwuh heh-ssuh-yoh', 'What did you do yesterday?'),
      ph('학교에 갔어요', 'hakgyoe gasseoyo', 'hahk-kkyoh-eh gah-ssuh-yoh', 'I went to school'),
      ph('영화를 봤어요', 'yeonghwareul bwasseoyo', 'yuhng-hwah-reul bwah-ssuh-yoh', 'I watched a movie'),
      sp('어제 뭐 했어요?', 'eoje mwo haesseoyo', 'uh-jeh mwuh heh-ssuh-yoh', 'What did you do yesterday?'),
      ph('학생이었어요', 'haksaengieosseoyo', 'hahk-ssaeng-ee-uh-ssuh-yoh', 'I was a student'),
      sp('공부했어요', 'gongbuhaesseoyo', 'gohng-boo-heh-ssuh-yoh', 'I studied'),
      { say: 'Yes-or-no questions are the same with a rising voice: 어제 학교에 갔어요? Answer 네, 갔어요. Or 아니요, 안 갔어요. 안 goes before the verb: 공부 안 했어요.' },
      {
        say: 'Two small words change too. 있어요 becomes 있었어요, “there was,” and 없어요 becomes 없었어요. 어제 시간이 없었어요 means “I had no time yesterday.”',
        board: {
          title: 'Was and was not',
          lines: [
            '있어요 → 있었어요   there was, I had',
            '없어요 → 없었어요   there was not',
            '학생이에요 → 학생이었어요   I was a student',
            '의사예요 → 의사였어요   I was a doctor',
          ],
        },
      },
      { say: '이에요/예요 becomes 이었어요 after a consonant and 였어요 after a vowel. Adjectives also take the past: 날씨가 좋았어요, 맛있었어요, 재미있었어요, 피곤했어요.' },
      {
        lab: {
          title: 'Dinner with Grandmother Bok',
          at: 1,
          intro: 'Come over to the dinner table. Grandmother Bok has been waiting for you, and she will ask about your day. Answer in the past.',
          steps: [
            {
              do: 'Bok sets down her spoon and asks you something',
              ask: 'She says 밥 먹었어요? What is she asking?',
              replies: ['Have you eaten?', 'Will you eat?', 'What are you eating?'],
              right: 0,
              why: '먹었어요 is past: “did you eat.” In Korea 밥 먹었어요? is also a way of saying hello and caring about someone.',
            },
            {
              do: 'You ate an hour ago. Answer her',
              ask: 'Which answer says “Yes, I ate”?',
              replies: ['아니요, 안 먹었어요', '네, 먹었어요', '네, 마셨어요'],
              right: 1,
              why: '네 means yes and 먹었어요 means “I ate.” 마셨어요 is “I drank,” and 안 먹었어요 is “I did not eat.”',
            },
            {
              do: 'Tell her you studied Korean this morning',
              ask: 'Which sentence is right?',
              replies: ['오늘 아침에 한국어를 공부해었어요', '오늘 아침에 한국어를 공부하았어요', '오늘 아침에 한국어를 공부했어요'],
              right: 2,
              why: '하다 is always 했어요. Do not add 았 or 었 to it. Both of the others try the vowel rule on a verb that has its own form.',
            },
            { do: 'Taste the soup and the side dishes', see: 'Bok watches you eat and asks 맛있었어요? You answer 네, 맛있었어요, and she smiles and puts more rice in your bowl. 먹었어요, 맛있었어요: two pasts in a minute.' },
          ],
          record: 'Write four sentences about what you did yesterday. Use 갔어요, 먹었어요, 했어요 and one more verb.',
          after: 'Past tense has a shape: stem, 았 or 었, 어요. You will use this shape for the rest of the course.',
        },
      },
      {
        check: {
          ask: 'What is the past tense of 마시다 (to drink)?',
          replies: ['마시았어요', '마셨어요', '마셔 했어요'],
          right: 1,
          why: '마시 ends in the vowel ㅣ, so it takes 었, and the two vowels melt into ㅕ: 마셨어요. 아 does not fit after ㅣ.',
        },
      },
      {
        check: {
          ask: 'Which is the past tense of 좋다 (to be good)?',
          replies: ['좋었어요', '좋했어요', '좋았어요'],
          right: 2,
          why: 'The last vowel of 좋 is ㅗ, so the ending is 았어요: 좋았어요. 었 is for any other vowel, and 했 is only for 하다.',
        },
      },
      {
        check: {
          ask: 'What does 친구를 만났어요 mean?',
          replies: ['I met a friend', 'I will meet a friend', 'I am meeting a friend'],
          right: 0,
          why: '만났어요 is the past of 만나다 (to meet). The ㅆ marks the past, so this already happened.',
        },
      },
      tr('I went to school', ['학교에 갔어요', '저는 학교에 갔어요', '학교 갔어요', 'hakgyoe gasseoyo', 'jeoneun hakgyoe gasseoyo', 'hakkyoe gasseoyo', 'hakgyo gasseoyo'], 'hakgyo + the place tag + gasseoyo'),
      tr('I ate rice (a meal)', ['밥을 먹었어요', '밥 먹었어요', '저는 밥을 먹었어요', 'bapeul meogeosseoyo', 'bap meogeosseoyo', 'jeoneun bapeul meogeosseoyo'], 'bap + the object tag + meogeosseoyo'),
      tr('I did not go yesterday', ['어제 안 갔어요', '안 갔어요', '저는 어제 안 갔어요', '어제 가지 않았어요', 'eoje an gasseoyo', 'an gasseoyo', 'jeoneun eoje an gasseoyo'], 'eoje + an + the past of gada'),
      {
        listen: {
          text: '어제 영화를 봤어요',
          ask: 'What did she say?',
          replies: ['I watched a movie yesterday', 'I will watch a movie tomorrow', 'I am watching a movie now'],
          right: 0,
          why: '어제 is yesterday and 봤어요 is the past of 보다. She watched it already.',
        },
      },
      sp('맛있었어요', 'masisseosseoyo', 'mah-shi-ssuh-ssuh-yoh', 'It was delicious'),
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write what you did yesterday in four short Korean sentences, one verb each: 갔어요, 먹었어요, 봤어요, 했어요.',
          example: '어제 학교에 갔어요. 밥을 먹었어요. 영화를 봤어요. 운동했어요.',
        },
      },
      { say: '잘했어요! Look how much you just said. 지난주, 어제, 아까: you can talk about the whole past now. Next, we tie sentences together into a story.' },
    ],
    recap: [
      'The past is stem + 았어요 (last vowel ㅏ or ㅗ) or 었어요 (any other); 하다 becomes 했어요.',
      'Vowel stems melt together: 가 → 갔, 오 → 왔, 보 → 봤, 마시 → 마셨, 만나 → 만났.',
      '있었어요 and 없었어요 are “was” and “was not”; nouns take 이었어요 or 였어요.',
      '어제 뭐 했어요? asks about yesterday; answer with a past verb, or put 안 before it for no.',
    ],
    words: [
      { term: '-았어요 / -었어요 (-asseoyo / -eosseoyo)', means: 'past tense endings', say: 'ah-ssuh-yoh / uh-ssuh-yoh' },
      { term: '했어요 (haesseoyo)', means: 'did', say: 'heh-ssuh-yoh' },
      { term: '갔어요 (gasseoyo)', means: 'went', say: 'gah-ssuh-yoh' },
      { term: '먹었어요 (meogeosseoyo)', means: 'ate', say: 'muh-guh-ssuh-yoh' },
      { term: '봤어요 (bwasseoyo)', means: 'saw, watched', say: 'bwah-ssuh-yoh' },
      { term: '만났어요 (mannasseoyo)', means: 'met', say: 'mahn-nah-ssuh-yoh' },
      { term: '공부했어요 (gongbuhaesseoyo)', means: 'studied', say: 'gohng-boo-heh-ssuh-yoh' },
      { term: '어제 (eoje)', means: 'yesterday', say: 'uh-jeh' },
      { term: '지난주 (jinanju)', means: 'last week', say: 'jee-nahn-joo' },
      { term: '아까 (akka)', means: 'a while ago, earlier today', say: 'ah-kkah' },
      { term: '날씨 (nalssi)', means: 'weather', say: 'nahl-ssee' },
      { term: '있었어요 / 없었어요 (isseosseoyo / eopseosseoyo)', means: 'there was / there was not', say: 'iss-uh-ssuh-yoh / uhp-ssuh-ssuh-yoh' },
    ],
    homework: {
      deed: 'Write a five-sentence diary of yesterday in Korean',
      how: 'Write five sentences about yesterday, each with a different past verb (갔어요, 먹었어요, 봤어요, 만났어요, 했어요, and so on). Underline each ending and check 았 or 었 against the vowel rule. Then read the five lines aloud twice.',
      link: 'https://krdict.korean.go.kr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kor201-2',
    title: 'Linking events: -고, -아서/어서, 그래서, 그런데',
    minutes: 14,
    goals: [
      'Join two verbs with -고 and with -아서/어서',
      'Give a reason with -아서/어서 and start a sentence with 그래서 or 그런데',
      'Chain three events into one Korean sentence',
    ],
    steps: [
      {
        say: 'A story is more than one sentence. Today you learn the glue: four connectors that turn short sentences into a day, a trip, a story.',
        board: {
          title: 'KOR 201 · Linking events',
          lines: [
            '-고   and, and then',
            '-아서 / -어서   so; and then',
            '그래서   so (new sentence)',
            '그런데   but; by the way',
          ],
        },
      },
      {
        say: '-고 is the easy one. Take the stem and add 고. It never changes: 먹고, 가고, 공부하고. It means “and” or “and then.”',
        board: {
          title: '-고 · and, and then',
          lines: [
            '밥을 먹고 커피를 마셨어요.',
            'I ate, and then had coffee.',
            '이 식당은 싸고 맛있어요.',
            'This restaurant is cheap and tasty.',
          ],
        },
      },
      { say: 'Only the last verb needs the tense. In 밥을 먹고 커피를 마셨어요, the 마셨어요 carries the past for both parts. Leave the first verb plain.' },
      {
        say: '-아서/어서 uses the same vowel rule as the past: ㅏ or ㅗ gives 아서, any other vowel gives 어서, and 하다 gives 해서. 가서, 와서, 먹어서, 만나서, 피곤해서.',
        board: {
          title: '-아서 / -어서',
          lines: [
            '가다 → 가서',
            '오다 → 와서',
            '먹다 → 먹어서',
            '만나다 → 만나서',
            '피곤하다 → 피곤해서',
          ],
        },
      },
      {
        say: 'It does two jobs. First, “because, so.” Second, “and then,” when the first step leads straight into the second.',
        board: {
          title: 'Reason and sequence',
          lines: [
            '비가 와서 집에 있었어요.',
            'It rained, so I stayed home.',
            '시장에 가서 사과를 샀어요.',
            'I went to the market and bought apples.',
          ],
        },
      },
      { say: 'Two rules. No tense inside it: never 피곤했어서. And after a reason, no command or “let’s.” The next class gives you a tool for that.' },
      { say: 'You have been using it all along. 만나서 반가워요 is “Nice to meet you,” literally “meeting, I’m glad.” 늦어서 죄송해요 is “Sorry I’m late.”' },
      { say: '도서관에 가서 공부했어요 means you went to the library and studied there: the first step sets up the second. 공부하고 집에 갔어요 is two separate things.' },
      ph('밥을 먹고 커피를 마셨어요', 'babeul meokgo keopireul masyeosseoyo', 'bah-beul muhk-kkoh kuh-pee-reul mah-shyuh-ssuh-yoh', 'I ate, and then had coffee'),
      ph('비가 와서 집에 있었어요', 'biga waseo jibe isseosseoyo', 'bee-gah wah-suh jee-beh iss-uh-ssuh-yoh', 'It rained, so I stayed home'),
      ph('피곤해서 일찍 잤어요', 'pigonhaeseo iljjik jasseoyo', 'pee-gohn-heh-suh eel-jjeek jah-ssuh-yoh', 'I was tired, so I slept early'),
      ph('만나서 반가워요', 'mannaseo bangawoyo', 'mahn-nah-suh bahn-gah-wuh-yoh', 'Nice to meet you'),
      sp('늦어서 죄송해요', 'neujeoseo joesonghaeyo', 'neu-juh-suh jweh-sohng-heh-yoh', 'Sorry I’m late'),
      sp('샤워하고 학교에 갔어요', 'syawohago hakgyoe gasseoyo', 'shwah-wuh-hah-goh hahk-kkyoh-eh gah-ssuh-yoh', 'I showered and went to school'),
      {
        say: 'Between sentences, use a word. 그래서 is “so”: it joins what happened to its result. 그리고 is “and also.” Each begins a new sentence.',
        board: {
          title: 'Between sentences',
          lines: [
            '비가 왔어요. 그래서 집에 있었어요.',
            '커피를 마셨어요. 그리고 빵을 먹었어요.',
            '그래서   so, therefore',
            '그리고   and, also',
          ],
        },
      },
      { say: '그런데 has two jobs. It means “but,” a soft contrast: 이 식당은 맛있어요. 그런데 비싸요. And it means “by the way”: 그런데 지금 몇 시예요?' },
      {
        say: 'You can chain three events. Only the last verb carries the tense, so 아침에 일어나서 샤워하고 학교에 갔어요 is “I got up, showered and went to school.”',
        board: {
          title: 'A chain',
          lines: [
            '아침에 일어나서',
            '샤워하고',
            '학교에 갔어요.',
            'I got up, showered, and went to school.',
          ],
        },
      },
      {
        lab: {
          title: 'Texts on Minji’s phone',
          at: 2,
          intro: 'Come to the comics shelf. Minji is showing a friend’s text messages on her phone, and the connectors are missing. Help her fill them in.',
          steps: [
            {
              do: 'Read Minji’s first message: 어제 비가 왔어요. ___ 집에 있었어요.',
              ask: 'Which word makes it “It rained, so I stayed home”?',
              replies: ['그런데', '그래서', '아까'],
              right: 1,
              why: '그래서 is “so.” It joins the rain to the result. 그런데 would say “but.”',
            },
            {
              do: 'Minji says the webtoon is fun but long',
              ask: 'Which connector means “but”?',
              replies: ['그래서', '그리고', '그런데'],
              right: 2,
              why: '그런데 is the soft “but,” as in 재미있어요. 그런데 길어요.',
            },
            {
              do: 'She types: 집에 가서 웹툰을 봤어요',
              ask: 'What did she do?',
              replies: ['She went home and read a webtoon', 'She read a webtoon and then went home', 'She will go home and read a webtoon'],
              right: 0,
              why: '가서 is “went and.” The first step sets up the second, so she went home, then read. 봤어요 puts it all in the past.',
            },
            { do: 'Write back to her friend: 늦어서 죄송해요', see: 'Minji laughs: “ㅋㅋ” and shows you the answer: 괜찮아요! The friend was not angry. -아서/어서 gave the reason in two words.' },
          ],
          record: 'Write three sentences with 그래서, 그런데 or 그리고 about something that happened this week.',
          after: 'Short sentences are fine. Connectors make them a story.',
        },
      },
      {
        check: {
          ask: 'Which sentence is correct Korean?',
          replies: ['피곤했어서 일찍 잤어요', '피곤해서 일찍 잤어요', '피곤해서 일찍 자세요'],
          right: 1,
          why: 'The tense goes only at the end, so 피곤했어서 is wrong. And a command like 자세요 cannot follow -아서/어서.',
        },
      },
      {
        check: {
          ask: '이 식당은 맛있어요. ___ 비싸요. Which word makes it “It is tasty, but expensive”?',
          replies: ['그리고', '그래서', '그런데'],
          right: 2,
          why: 'Tasty but expensive: a contrast. 그런데 is the soft “but.” 그리고 only adds a second fact, and 그래서 would make the price a result of the taste.',
        },
      },
      {
        check: {
          ask: 'How do you say “I went to the market and bought apples”?',
          replies: ['시장에 가서 사과를 샀어요', '시장에 갔어서 사과를 샀어요', '시장에 가서 사과를 사요'],
          right: 0,
          why: '가서 is “went and,” the first step setting up the second. The last verb, 샀어요, carries the past.',
        },
      },
      tr('I was tired, so I slept early', ['피곤해서 일찍 잤어요', '저는 피곤해서 일찍 잤어요', '피곤해서 일찍 잠을 잤어요', 'pigonhaeseo iljjik jasseoyo', 'pigonhaeseo iljik jasseoyo', 'jeoneun pigonhaeseo iljjik jasseoyo'], 'pigonhae + seo + iljjik + jasseoyo'),
      tr('I ate and then drank coffee', ['밥을 먹고 커피를 마셨어요', '밥 먹고 커피 마셨어요', '먹고 커피를 마셨어요', 'babeul meokgo keopireul masyeosseoyo', 'bap meokgo keopi masyeosseoyo', 'meokgo keopireul masyeosseoyo'], 'bap + eul + meokgo + keopi + reul + masyeosseoyo'),
      tr('It rained, so I stayed home', ['비가 와서 집에 있었어요', 'biga waseo jibe isseosseoyo'], 'biga + waseo + jibe + isseosseoyo'),
      {
        listen: {
          text: '비가 와서 집에 있었어요',
          ask: 'Why did she stay home?',
          replies: ['She was tired', 'It rained', 'She had no money'],
          right: 1,
          why: '비 is rain, 와서 is “came, so.” It rained, so she stayed home.',
        },
      },
      sp('그런데 비싸요', 'geureonde bissayo', 'geu-ruhn-deh bee-ssah-yoh', 'But it is expensive'),
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one three-step Korean sentence about your morning, with 고 or 아서/어서 between the steps.',
          example: '아침에 일어나서 커피를 마시고 학교에 갔어요.',
        },
      },
      { say: '잘했어요! You are not saying isolated sentences any more. That is the moment a language starts to feel like yours.' },
    ],
    recap: [
      '-고 is “and, and then.” It never changes, and only the last verb takes the tense.',
      '-아서/어서 gives a reason or “and then”; it takes no tense inside, and a reason cannot be followed by a command.',
      '그래서 is “so,” 그리고 is “and also,” and 그런데 is “but” or “by the way,” each starting a new sentence.',
      'You can chain three events with one tense at the end.',
    ],
    words: [
      { term: '-고 (-go)', means: 'and; and then', say: 'goh' },
      { term: '-아서 / -어서 (-aseo / -eoseo)', means: 'so, because; and then', say: 'ah-suh / uh-suh' },
      { term: '그래서 (geuraeseo)', means: 'so, therefore', say: 'geu-reh-suh' },
      { term: '그런데 (geureonde)', means: 'but; by the way', say: 'geu-ruhn-deh' },
      { term: '그리고 (geurigo)', means: 'and, also', say: 'geu-ree-goh' },
      { term: '일찍 (iljjik)', means: 'early', say: 'eel-jjeek' },
      { term: '비 (bi)', means: 'rain', say: 'bee' },
      { term: '일어나다 (ireonada)', means: 'to get up', say: 'ee-ruh-nah-dah' },
      { term: '샤워하다 (syawohada)', means: 'to take a shower', say: 'shwah-wuh-hah-dah' },
      { term: '비싸요 (bissayo)', means: 'is expensive', say: 'bee-ssah-yoh' },
      { term: '늦어서 죄송해요 (neujeoseo joesonghaeyo)', means: 'sorry I’m late', say: 'neu-juh-suh jweh-sohng-heh-yoh' },
    ],
    homework: {
      deed: 'Tell the story of your morning in three linked Korean sentences',
      how: 'Write three sentences about this morning. Use -고 once, -아서/어서 once, and 그래서 or 그런데 once. Check that only the last verb of each sentence has the tense. Say them aloud as one little story.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kor201-3',
    title: 'Before, after, when: -기 전에, -(으)ㄴ 후에, -(으)ㄹ 때',
    minutes: 14,
    goals: [
      'Say before an event with -기 전에 and after it with -(으)ㄴ 후에',
      'Say when something happens with -(으)ㄹ 때, in the present and the past',
      'Put events in order with 먼저, 그다음에 and 마지막에',
    ],
    steps: [
      {
        say: 'Now you can say what happened and chain it. Today you put events in order and pin them to a moment: before, after and when.',
        board: {
          title: 'KOR 201 · Before, after, when',
          lines: [
            '-기 전에   before …ing',
            '-(으)ㄴ 후에   after …ing',
            '-(으)ㄹ 때   when …',
            '전 = before   후 = after   때 = time, when',
          ],
        },
      },
      { say: '-기 전에 is “before.” Add 기 전에 to the stem, and nothing else changes: 먹기 전에, 자기 전에, 가기 전에. 전 means before, and 에 marks the time.' },
      {
        say: 'The tense never goes in the 기 전에 part. The main verb at the end carries it. And with a noun, just add 전에: 수업 전에, “before class.”',
        board: {
          title: '-기 전에 · before',
          lines: [
            '자기 전에 이를 닦아요.   I brush my teeth before bed.',
            '먹기 전에 손을 씻었어요.   I washed my hands before eating.',
            '수업 전에   before class',
            '식사 전에   before the meal',
          ],
        },
      },
      {
        say: '-(으)ㄴ 후에 is “after.” After a vowel, add ㄴ to the last block of the stem: 가 becomes 간. After a consonant, add 은: 먹은 후에.',
        board: {
          title: '-(으)ㄴ 후에 · after',
          lines: [
            '가다 → 간 후에',
            '보다 → 본 후에',
            '하다 → 한 후에',
            '먹다 → 먹은 후에',
            '읽다 → 읽은 후에',
          ],
        },
      },
      { say: 'With a noun, it is just 수업 후에, “after class.” In daily talk you also hear -(으)ㄴ 다음에, which means the same thing. 후에 is the one to learn first.' },
      {
        say: 'Both patterns describe the same order. 밥을 먹은 후에 커피를 마셨어요 and 커피를 마시기 전에 밥을 먹었어요: eating first either way.',
      },
      ph('자기 전에 이를 닦아요', 'jagi jeone ireul dakkayo', 'jah-gee juh-neh ee-reul dah-kkah-yoh', 'I brush my teeth before bed'),
      ph('집에 갈 때 버스를 타요', 'jibe gal ttae beoseureul tayo', 'jee-beh gahl ttae buh-seu-reul tah-yoh', 'When I go home, I take the bus'),
      ph('먹은 후에 커피를 마셨어요', 'meogeun hue keopireul masyeosseoyo', 'muh-geun hoo-eh kuh-pee-reul mah-shyuh-ssuh-yoh', 'After eating, I had coffee'),
      sp('먹기 전에 손을 씻었어요', 'meokgi jeone soneul ssiseosseoyo', 'muhk-kkee juh-neh soh-neul ssi-suh-ssuh-yoh', 'I washed my hands before eating'),
      {
        say: '-(으)ㄹ 때 is “when.” 때 means a time, a moment. After a vowel add ㄹ 때: 갈 때. After a consonant add 을 때: 먹을 때.',
        board: {
          title: '-(으)ㄹ 때 · when',
          lines: [
            '갈 때   when I go',
            '할 때   when I do',
            '먹을 때   when I eat',
            '읽을 때   when I read',
          ],
        },
      },
      {
        say: 'Now the tense matters. 갈 때 is a trip not yet over: when going. 갔을 때 is a trip that is done: when I got there. Only the verb inside changes.',
        board: {
          title: '때 with a tense',
          lines: [
            '집에 갈 때 버스를 타요.',
            'When I go home, I take the bus.',
            '집에 갔을 때 엄마가 있었어요.',
            'When I got home, Mom was there.',
          ],
        },
      },
      { say: '한국에 갔을 때 김치를 많이 먹었어요 is “When I went to Korea, I ate a lot of kimchi.” 갔을 때 is said ga-sseul ttae.' },
      { say: 'With nouns and adjectives, use 일 때 or ㄹ 때: 학생일 때, “when I was a student.” 피곤할 때, “when I am tired.” 어렸을 때, “when I was little.”' },
      {
        say: 'Three little words keep a story in order. 먼저 is “first,” 그다음에 is “then, after that,” and 마지막에 is “at the end, finally.”',
        board: {
          title: 'Order words',
          lines: [
            '먼저   first',
            '그다음에   then, after that',
            '마지막에   finally, at the end',
            '먼저 샤워했어요. 그다음에 저녁을 먹었어요.',
          ],
        },
      },
      ph('먼저 샤워했어요', 'meonjeo syawohaesseoyo', 'muhn-juh shwah-wuh-heh-ssuh-yoh', 'First I showered'),
      sp('수업 후에 친구를 만났어요', 'sueop hue chingureul mannasseoyo', 'soo-uhp hoo-eh chin-goo-reul mahn-nah-ssuh-yoh', 'After class I met a friend'),
      {
        lab: {
          title: 'Before the meal, after the meal',
          at: 1,
          intro: 'Back to the dinner table. In this house the meal has an order, and Grandmother Bok will tell you what comes before and after.',
          steps: [
            {
              do: 'Bok points at the water and says 먹기 전에 손을 씻으세요',
              ask: 'What does she want?',
              replies: ['Wash your hands before eating', 'Wash your hands after eating', 'Eat when you wash your hands'],
              right: 0,
              why: '먹기 전에 is “before eating.” 씻으세요 is the polite request: “please wash.”',
            },
            {
              do: 'Bok says 먹은 후에 설거지해요 (설거지 means washing the dishes)',
              ask: 'When do the dishes get washed?',
              replies: ['Before the meal', 'While eating', 'After you finish eating'],
              right: 2,
              why: '먹은 후에 is “after eating.” 후 is after, and the ㄴ shows the eating is finished.',
            },
            {
              do: 'Bok tells a story: 어렸을 때 매일 김치를 먹었어요 (매일 means every day)',
              ask: 'When did she eat kimchi every day?',
              replies: ['When she is tired', 'When she was little', 'After she was little'],
              right: 1,
              why: '어렸을 때 is “when I was little.” 었을 때 puts 때 in the past: that time is over.',
            },
            { do: 'Wait for the eldest to lift the spoon, then eat', see: 'Bok lifts her spoon first, then nods to you. You eat the rice and soup with the spoon, a side dish with chopsticks. 먹기 전에 she waits; 먹은 후에 she says 많이 먹었어요?' },
          ],
          record: 'Write two sentences about your own table: something you do before you eat, and something you do after.',
          after: 'Before, after, when: three little words that put an order on the world.',
        },
      },
      {
        check: {
          ask: 'How do you say “after reading” with 읽다 (to read)?',
          replies: ['읽ㄴ 후에', '읽기 후에', '읽는 후에', '읽은 후에'],
          right: 3,
          why: '읽 ends in a consonant, so it takes 은 후에: 읽은 후에. Only -기 goes with 전에, and 후에 needs the 은/ㄴ.',
        },
      },
      {
        check: {
          ask: '집에 갔을 때 엄마가 있었어요 means…',
          replies: ['When I go home, Mom is there', 'When I got home, Mom was there', 'Mom was there before I went home'],
          right: 1,
          why: '갔을 때 is the done form: “when I got there.” 있었어요 is “was.” The whole story is in the past.',
        },
      },
      {
        check: {
          ask: 'Which sentence says “I brush my teeth before I sleep”?',
          replies: ['잔 후에 이를 닦아요', '자기 전에 이를 닦아요', '잘 때 이를 닦았어요'],
          right: 1,
          why: '자기 전에 is “before sleeping.” 잔 후에 is “after sleeping,” and 잘 때 is “when sleeping.”',
        },
      },
      tr('I brush my teeth before bed', ['자기 전에 이를 닦아요', '저는 자기 전에 이를 닦아요', 'jagi jeone ireul dakkayo', 'jagi jeone ireul dakayo'], 'jagi + jeone + ireul + dakkayo'),
      tr('After class I met a friend', ['수업 후에 친구를 만났어요', 'sueop hue chingureul mannasseoyo'], 'sueop + hue + chingureul + mannasseoyo'),
      tr('When I go home, I take the bus', ['집에 갈 때 버스를 타요', '집에 갈 때 버스 타요', 'jibe gal ttae beoseureul tayo', 'jibe gal ttae beoseu tayo', 'jibe gal tte beoseureul tayo', 'jibe gal ddae beoseureul tayo'], 'jibe + gal ttae + beoseureul + tayo'),
      {
        listen: {
          text: '밥을 먹은 후에 커피를 마셨어요',
          ask: 'What did she do first?',
          replies: ['She had coffee', 'She ate a meal', 'She went to bed'],
          right: 1,
          why: '먹은 후에 is “after eating.” She ate first, and then she had coffee.',
        },
      },
      sp('집에 갈 때 버스를 타요', 'jibe gal ttae beoseureul tayo', 'jee-beh gahl ttae buh-seu-reul tah-yoh', 'When I go home, I take the bus'),
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your evening in order with 전에, 후에 and 때: something you do before dinner, after dinner, and when you are tired.',
          example: '저녁 먹기 전에 운동해요. 먹은 후에 공부해요. 피곤할 때 일찍 자요.',
        },
      },
      { say: '잘했어요! Next time, you tell about your life itself: have you ever been, have you ever tried. That is how people really get to know each other.' },
    ],
    recap: [
      '-기 전에 is “before”: stem + 기, nothing else changes; the tense goes on the last verb.',
      '-(으)ㄴ 후에 is “after”: ㄴ after a vowel, 은 after a consonant.',
      '-(으)ㄹ 때 is “when.” 갈 때 is while going; 갔을 때 is once I had gone.',
      '먼저, 그다음에 and 마지막에 put a story in order.',
    ],
    words: [
      { term: '전에 (jeone)', means: 'before', say: 'juh-neh' },
      { term: '후에 (hue)', means: 'after', say: 'hoo-eh' },
      { term: '때 (ttae)', means: 'when; a time', say: 'ttae' },
      { term: '먼저 (meonjeo)', means: 'first; ahead', say: 'muhn-juh' },
      { term: '그다음에 (geudaeume)', means: 'then, after that', say: 'geu-dah-eu-meh' },
      { term: '마지막에 (majimage)', means: 'at the end, finally', say: 'mah-jee-mah-geh' },
      { term: '수업 (sueop)', means: 'class, lesson', say: 'soo-uhp' },
      { term: '이를 닦다 (ireul dakda)', means: 'to brush your teeth', say: 'ee-reul dahk-ttah' },
      { term: '손 (son)', means: 'hand', say: 'sohn' },
      { term: '씻다 (ssitda)', means: 'to wash', say: 'ssit-ttah' },
      { term: '매일 (maeil)', means: 'every day', say: 'meh-eel' },
      { term: '어렸을 때 (eoryeosseul ttae)', means: 'when I was little', say: 'uh-ryuh-sseul ttae' },
    ],
    homework: {
      deed: 'Describe your evening routine in Korean with 전에, 후에 and 때',
      how: 'Write six sentences about tonight: two with -기 전에, two with -(으)ㄴ 후에, two with -(으)ㄹ 때. Then do your routine and, at each step, say the matching sentence aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kor201-4',
    title: 'Have you ever? -아/어 봤어요, -(으)ㄴ 적이 있어요',
    minutes: 14,
    goals: [
      'Ask and answer “Have you ever…?” with -아/어 봤어요',
      'Say you have, or have never, done something with -(으)ㄴ 적이 있어요/없어요',
      'Tell a short story of your own with the four patterns of this class',
    ],
    steps: [
      {
        say: 'So far your stories were about yesterday. Now they are about your whole life: what you have tried, where you have been, what you have never done.',
        board: {
          title: 'KOR 201 · Have you ever?',
          lines: [
            '-아/어 봤어요   have tried',
            '-(으)ㄴ 적이 있어요   have (ever) …',
            '-(으)ㄴ 적이 없어요   have never …',
            '한국에 가 봤어요?   Have you been to Korea?',
          ],
        },
      },
      { say: '보다 means “to see,” and after another verb it means “to try.” -아/어 보다 is “try doing.” 먹어 보다 is “try eating it,” and 가 보다 is “try going.”' },
      {
        say: 'In the past, 먹어 봤어요 means “I have tried eating it.” That is how you say you have had an experience. Build it from the polite stem plus 봤어요.',
        board: {
          title: '-아/어 봤어요',
          lines: [
            '먹다 → 먹어 봤어요   I have tried it',
            '가다 → 가 봤어요   I have been there',
            '하다 → 해 봤어요   I have done it',
            '마시다 → 마셔 봤어요   I have tried drinking it',
          ],
        },
      },
      { say: '한국에 가 봤어요? is “Have you been to Korea?” and 김치 먹어 봤어요? is “Have you tried kimchi?” Answer 네, 가 봤어요. Or 아니요, 아직 안 가 봤어요: “not yet.”' },
      {
        say: 'Swap 봤어요 for 보세요 and you get a friendly push: 한번 먹어 보세요, “Just try it.” You will hear it in every restaurant and shop. 입어 보세요 is “try it on.”',
        board: {
          title: '-아/어 보세요 · please try',
          lines: [
            '한번 먹어 보세요.   Try it once.',
            '한번 입어 보세요.   Try it on.',
            '한번 와 보세요.   Come and see.',
          ],
        },
      },
      ph('한국에 가 봤어요?', 'hanguge ga bwasseoyo', 'hahn-goo-geh gah bwah-ssuh-yoh', 'Have you been to Korea?'),
      ph('김치 먹어 봤어요?', 'gimchi meogeo bwasseoyo', 'gim-chee muh-guh bwah-ssuh-yoh', 'Have you tried kimchi?'),
      sp('한번 먹어 보세요', 'hanbeon meogeo boseyo', 'hahn-buhn muh-guh boh-seh-yoh', 'Try it once'),
      {
        say: 'The second pattern is -(으)ㄴ 적이 있어요. 적 means an occasion, a time. It is built like 후에: ㄴ after a vowel, 은 after a consonant.',
        board: {
          title: '-(으)ㄴ 적이 있어요',
          lines: [
            '가다 → 간 적이 있어요',
            '보다 → 본 적이 있어요',
            '하다 → 한 적이 있어요',
            '먹다 → 먹은 적이 있어요',
            '읽다 → 읽은 적이 있어요',
          ],
        },
      },
      { say: 'Never is 없어요: 간 적이 없어요, “I have never been.” Do not use 안 here. And 적이 is said jeo-gi: the ㄱ links to the next block.' },
      { say: 'Both are experience. 먹어 봤어요 says you tried it. 본 적이 있어요 says you have seen it at some point. A bare 봤어요, with no verb before it, just means “I saw.”' },
      ph('한국에 간 적이 있어요', 'hanguge gan jeogi isseoyo', 'hahn-goo-geh gahn juh-gee iss-uh-yoh', 'I have been to Korea'),
      ph('한국에 간 적이 없어요', 'hanguge gan jeogi eopseoyo', 'hahn-goo-geh gahn juh-gee uhp-ssuh-yoh', 'I have never been to Korea'),
      sp('아직 안 가 봤어요', 'ajik an ga bwasseoyo', 'ah-jeek ahn gah bwah-ssuh-yoh', 'I have not been yet'),
      sp('이 영화 본 적이 있어요', 'i yeonghwa bon jeogi isseoyo', 'ee yuhng-hwah bohn juh-gee iss-uh-yoh', 'I have seen this movie'),
      { say: 'You can add when: 작년에 가 봤어요, “I went last year.” 어렸을 때 먹어 봤어요, “I tried it when I was little.” Those are the time words and 때 from before.' },
      {
        say: 'Now all four lessons together make a little story. Read it: when, what, how it went. Notice the past, 전에, 아/어 봤어요 and a feeling at the end.',
        board: {
          title: 'A little story',
          lines: [
            '작년에 한국에 갔어요.',
            '가기 전에 한국어를 공부했어요.',
            '한국에서 김치를 먹어 봤어요.',
            '정말 맛있었어요!',
          ],
        },
      },
      { say: 'Experience questions are how Koreans get to know someone. 한국 음식 먹어 봤어요? 어디 가 봤어요? Use them, and listen to the answer.' },
      {
        lab: {
          title: 'Have you tried this?',
          at: 1,
          intro: 'One last time at the dinner table. Grandmother Bok has a new side dish, and she wants to know what you have tried.',
          steps: [
            {
              do: 'Bok holds out a small dish and asks 이거 먹어 봤어요?',
              ask: 'What is she asking?',
              replies: ['Have you tried this?', 'Do you like this?', 'Will you eat this?'],
              right: 0,
              why: '먹어 봤어요 is “have you tried eating it.” 이거 is “this one.”',
            },
            {
              do: 'You have never had it. Answer her',
              ask: 'Which answer is right?',
              replies: ['네, 먹어 봤어요', '아니요, 아직 안 먹어 봤어요', '네, 먹은 적이 없어요'],
              right: 1,
              why: '아직 안 먹어 봤어요 is “not yet.” The third mixes yes with never. With 먹은 적이 없어요 you would begin with 아니요.',
            },
            {
              do: 'She asks if you have been to Korea, and you have not',
              ask: 'Which sentence says “I have never been to Korea”?',
              replies: ['한국에 간 적이 없어요', '한국에 간 적이 있어요', '한국에 가 봤어요'],
              right: 0,
              why: '없어요 is “have none,” so 간 적이 없어요 is “I have never gone.” 있어요 would say that you have.',
            },
            { do: 'Take the spoon and try it', see: 'Bok says 한번 먹어 보세요 and watches your face. It is salty and good. You say 맛있어요! and she laughs: 그럼 더 줄까요? (Then shall I give you more?) You had an experience in Korean, and told it.' },
          ],
          record: 'Write three things you have tried and one thing you have never done, in Korean.',
          after: 'Now you can talk about your life. Ask the next person you meet in Korean: 어디 가 봤어요?',
        },
      },
      {
        check: {
          ask: 'A friend asks 김치 먹어 봤어요? and you have never had it. Which is the best answer?',
          replies: ['네, 먹었어요', '아니요, 먹어요', '아니요, 안 먹어 봤어요', '아니요, 먹은 적이 있어요'],
          right: 2,
          why: '안 먹어 봤어요 is “I have not tried it.” 네 would say that you have. 먹어요 is present, and 먹은 적이 있어요 says you have.',
        },
      },
      {
        check: {
          ask: 'What does 한번 입어 보세요 mean?',
          replies: ['I wore it once', 'You will wear it once', 'Try it on, please'],
          right: 2,
          why: '-아/어 보세요 is a polite request to try something. 입다 is to wear, so “try it on.” A shop assistant will say it.',
        },
      },
      {
        check: {
          ask: 'Which is the right form of “I have read this book” (읽다)?',
          replies: ['이 책을 읽은 적이 있어요', '이 책을 읽는 적이 있어요', '이 책을 읽 적이 있어요'],
          right: 0,
          why: '읽 ends in a consonant, so it takes 은: 읽은 적이 있어요. 읽는 is a present form, and 읽 alone has nothing to attach 적 to.',
        },
      },
      tr('Have you tried kimchi?', ['김치 먹어 봤어요', '김치를 먹어 봤어요', '김치 먹어 본 적이 있어요', '김치를 먹은 적이 있어요', '김치 먹은 적이 있어요', 'gimchi meogeo bwasseoyo', 'gimchireul meogeo bwasseoyo', 'gimchi meogeo bon jeogi isseoyo', 'gimchi meogeun jeogi isseoyo'], 'gimchi + meogeo + bwasseoyo'),
      tr('I have never been to Korea', ['한국에 간 적이 없어요', 'hanguge gan jeogi eopseoyo', '한국에 가 본 적이 없어요', 'hanguge ga bon jeogi eopseoyo'], 'hanguge + gan jeogi + eopseoyo'),
      tr('I have seen this movie', ['이 영화 본 적이 있어요', '이 영화를 본 적이 있어요', 'i yeonghwa bon jeogi isseoyo', 'i yeonghwareul bon jeogi isseoyo'], 'i yeonghwa + bon jeogi + isseoyo'),
      {
        listen: {
          text: '한국에 간 적이 있어요',
          ask: 'What did she say?',
          replies: ['She will go to Korea', 'She has never been to Korea', 'She has been to Korea'],
          right: 2,
          why: '간 적이 있어요 is “I have gone before.” 있어요 means she has the experience; 없어요 would be never.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Tell a four-line story from your own life using a past tense, 전에 or 후에, and 봤어요 or 적이 있어요.',
          example: '작년에 친구를 만났어요. 만난 후에 영화를 봤어요. 한국 영화를 본 적이 있어요.',
        },
      },
      { say: '정말 잘했어요! You can now tell what happened, how it happened and what you have been through. Next class we look ahead: plans, opinions and ifs.' },
    ],
    recap: [
      '-아/어 봤어요 is “have tried”; -아/어 보세요 is “please try it.”',
      '-(으)ㄴ 적이 있어요 is “have ever done”; -(으)ㄴ 적이 없어요 is “never have,” with no 안.',
      'Both are experience: -아/어 봤어요 is “tried it,” and 적이 있어요 is “at some point in my life.”',
      'Your four patterns (past, linking, order, experience) fit together into a story.',
    ],
    words: [
      { term: '-아/어 봤어요 (-a/eo bwasseoyo)', means: 'have tried doing', say: 'ah/uh bwah-ssuh-yoh' },
      { term: '-아/어 보세요 (-a/eo boseyo)', means: 'please try doing', say: 'ah/uh boh-seh-yoh' },
      { term: '-(으)ㄴ 적이 있어요 (-(eu)n jeogi isseoyo)', means: 'have done before', say: 'n juh-gee iss-uh-yoh' },
      { term: '-(으)ㄴ 적이 없어요 (-(eu)n jeogi eopseoyo)', means: 'have never done', say: 'n juh-gee uhp-ssuh-yoh' },
      { term: '적 (jeok)', means: 'a time, an occasion', say: 'juhk' },
      { term: '아직 (ajik)', means: 'yet; still', say: 'ah-jeek' },
      { term: '한번 (hanbeon)', means: 'once; just try', say: 'hahn-buhn' },
      { term: '작년 (jangnyeon)', means: 'last year', say: 'jahng-nyuhn' },
      { term: '입다 (ipda)', means: 'to wear, to put on', say: 'eep-ttah' },
      { term: '정말 (jeongmal)', means: 'really', say: 'juhng-mahl' },
      { term: '음식 (eumsik)', means: 'food', say: 'eum-sheek' },
    ],
    homework: {
      deed: 'Ask someone “Have you ever…?” in Korean and write down the answers',
      how: 'Write five “Have you ever…?” questions (using 봤어요 and 적이 있어요, for example 김치 먹어 봤어요?). Ask them to a real person, a language partner or a friend, or answer them yourself aloud. Write what you learned in Korean.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Choose the correct past tense: 어제 한국어를 ___.',
    replies: ['공부하었어요', '공부했어요', '공부하았어요', '공부해요 했어요'],
    right: 1,
    why: '하다 verbs always become 했어요. 하었 and 하았 are not forms of 하다.',
  },
  {
    ask: 'The verb 좋다 (to be good) has the last vowel ㅗ. Which past form is right?',
    replies: ['좋었어요', '좋했어요', '좋어요', '좋았어요'],
    right: 3,
    why: 'ㅏ and ㅗ take 았어요, so 좋았어요. Other vowels take 었어요, and 하다 takes 했어요.',
  },
  {
    ask: 'Which sentence is built correctly?',
    replies: ['피곤해서 일찍 잤어요', '피곤했어서 일찍 잤어요', '피곤해서 일찍 자세요', '피곤하서 일찍 잤어요'],
    right: 0,
    why: '-아서/어서 takes no tense inside it, and no command after it. 피곤해서 일찍 잤어요 has neither problem.',
  },
  {
    ask: '비가 왔어요. ___ 집에 있었어요. Which word fits?',
    replies: ['그런데', '그리고', '그래서', '아까'],
    right: 2,
    why: '그래서 means “so.” The rain is the reason for the result.',
  },
  {
    ask: '이 식당은 맛있어요. ___ 비싸요. Which word makes it “It is tasty, but expensive”?',
    replies: ['그래서', '그런데', '그리고', '어제'],
    right: 1,
    why: 'Tasty but expensive is a contrast, so 그런데, the soft “but.” 그리고 only adds a fact.',
  },
  {
    ask: 'Which sentence means “I brush my teeth before I sleep”?',
    replies: ['자기 전에 이를 닦아요', '잔 후에 이를 닦아요', '잘 때 이를 닦았어요', '자서 이를 닦아요'],
    right: 0,
    why: '자기 전에 is “before sleeping.” 잔 후에 is after sleeping and 잘 때 is when you sleep.',
  },
  {
    ask: 'How do you say “after eating” with 먹다?',
    replies: ['먹기 후에', '먹는 후에', '먹ㄴ 후에', '먹은 후에'],
    right: 3,
    why: '먹 ends in a consonant, so -(으)ㄴ takes 은: 먹은 후에.',
  },
  {
    ask: '집에 갔을 때 엄마가 있었어요 means…',
    replies: ['When I go home, Mom is there', 'Mom was there before I went home', 'When I got home, Mom was there', 'Mom will be home when I go'],
    right: 2,
    why: '갔을 때 is “when I got there,” a done trip, and 있었어요 is “was.”',
  },
  {
    ask: 'Which sentence says “I have never been to Korea”?',
    replies: ['한국에 간 적이 없어요', '한국에 안 갔어요', '한국에 갈 때 없어요', '한국에 간 후에 없어요'],
    right: 0,
    why: '-(으)ㄴ 적이 없어요 means “have never done.” 안 갔어요 only says you did not go once.',
  },
  {
    ask: 'In a restaurant the server says 한번 먹어 보세요. What is she doing?',
    replies: ['Asking if you have eaten', 'Inviting you to try it', 'Telling you what you ate', 'Saying you must not eat it'],
    right: 1,
    why: '-아/어 보세요 is a polite “please try it.” 한번 adds “just once.”',
  },
];
