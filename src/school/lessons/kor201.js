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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'kor201-5',
    title: 'Tricky Pasts: ㅡ, ㅂ, ㄷ and 르 Verbs',
    minutes: 14,
    goals: [
      'Spot which of four families a verb belongs to before you build its past',
      'Make the past of verbs like 바쁘다, 춥다, 듣다 and 모르다 without the usual mistakes',
      'Check a past form that looks odd by naming its family',
    ],
    steps: [
      {
        say: 'Unit one gave you the rule. Now real verbs push back, because some bend it. They bend in four families, so learn families, not single words.',
        board: {
          title: 'KOR 201 · Practice · Four families',
          lines: [
            'ㅡ stems   바쁘다 → 바빴어요',
            'ㅂ stems   춥다 → 추웠어요',
            'ㄷ stems   듣다 → 들었어요',
            '르 stems   모르다 → 몰랐어요',
          ],
        },
      },
      {
        say: 'First family: stems that end in ㅡ. Drop the ㅡ and look at the vowel before it. ㅏ or ㅗ takes 았, anything else takes 었. So 바쁘다 becomes 바빴어요.',
        board: {
          title: 'ㅡ stems',
          lines: [
            '바쁘다 → 바빴어요   was busy',
            '아프다 → 아팠어요   hurt, was sick',
            '크다 → 컸어요   was big, grew',
            '쓰다 → 썼어요   wrote, used',
            '예쁘다 → 예뻤어요   was pretty',
          ],
        },
      },
      { say: 'When nothing stands before the ㅡ, as in 크다 and 쓰다, use 었. That is why you get 컸어요 and 썼어요. The ㅆ lands on the last block, just like 갔어요.' },
      {
        say: 'Second family: ㅂ stems. The ㅂ turns into 우, and the ending is 었. 춥다 becomes 추웠어요. Weather and difficulty live in this family.',
        board: {
          title: 'ㅂ stems',
          lines: [
            '춥다 → 추웠어요   was cold',
            '덥다 → 더웠어요   was hot',
            '쉽다 → 쉬웠어요   was easy',
            '어렵다 → 어려웠어요   was hard',
            '가깝다 → 가까웠어요   was near',
          ],
        },
      },
      { say: 'Not every ㅂ verb bends. 입다 stays 입었어요, and 좁다 stays 좁았어요. You met 입다 in unit one, so you already know one that behaves.' },
      {
        say: 'Third family: ㄷ stems. The ㄷ turns into ㄹ before the ending. 듣다 becomes 들었어요. Again, some ㄷ verbs are regular: 받다 stays 받았어요.',
        board: {
          title: 'ㄷ stems',
          lines: [
            '듣다 → 들었어요   heard, listened',
            '걷다 → 걸었어요   walked',
            '묻다 → 물었어요   asked',
            '받다 → 받았어요   received (regular)',
          ],
        },
      },
      {
        say: 'Fourth family: 르 stems. Drop the ㅡ and double the ㄹ, then pick 았 or 었 by the vowel before 르. 모르다 becomes 몰랐어요, and 부르다 becomes 불렀어요.',
        board: {
          title: '르 stems',
          lines: [
            '모르다 → 몰랐어요   did not know',
            '부르다 → 불렀어요   called, sang',
            '다르다 → 달랐어요   was different',
            '고르다 → 골랐어요   chose',
          ],
        },
      },
      { say: 'Hear the sound. 몰랐어요 is mol-la-sseo-yo, with a clear double l. 들었어요 is deu-reo-sseo-yo, with a soft tap of the tongue on the ㄹ.' },
      {
        say: 'The most common mistake is using the plain rule anyway. These forms look right and are wrong. If a form looks odd, name its family and rebuild it.',
        board: {
          title: 'Catch the mistake',
          lines: [
            '춥었어요 ✗ → 추웠어요',
            '듣었어요 ✗ → 들었어요',
            '몰르았어요 ✗ → 몰랐어요',
            '아프았어요 ✗ → 아팠어요',
          ],
        },
      },
      { say: 'A quick self-test for any verb: say its dictionary form, look at its last sound, and name the family: ㅡ, ㅂ, ㄷ, 르, or none. None means unit one’s rule.' },
      { say: 'Now use them. 어제 추웠어요. 어제 머리가 아팠어요. 친구가 몰랐어요. These are real sentences about weather, health and what people knew.' },
      ph('어제 정말 추웠어요', 'eoje jeongmal chuwosseoyo', 'uh-jeh juhng-mahl choo-wuh-ssuh-yoh', 'It was really cold yesterday'),
      ph('머리가 아팠어요', 'meoriga apasseoyo', 'muh-ree-gah ah-pah-ssuh-yoh', 'I had a headache'),
      ph('노래를 들었어요', 'noraereul deureosseoyo', 'noh-reh-reul deu-ruh-ssuh-yoh', 'I listened to a song'),
      ph('시험이 어려웠어요', 'siheomi eoryeowosseoyo', 'shee-huh-mee uh-ryuh-wuh-ssuh-yoh', 'The test was hard'),
      sp('정말 바빴어요', 'jeongmal bappasseoyo', 'juhng-mahl bah-ppah-ssuh-yoh', 'I was really busy'),
      sp('한 시간 걸었어요', 'han sigan georeosseoyo', 'hahn shee-gahn guh-ruh-ssuh-yoh', 'I walked for an hour'),
      sp('저는 몰랐어요', 'jeoneun mollasseoyo', 'juh-neun mohl-lah-ssuh-yoh', 'I did not know'),
      {
        lab: {
          title: 'Sorting the verb cards',
          at: 0,
          intro: 'Come to the demonstration table. Professor Hwangbo has laid out verb cards, and your job is to name each one’s family and build its past.',
          steps: [
            {
              do: 'Turn over the card 덥다',
              ask: 'What is its past tense?',
              replies: ['덥었어요', '덥았어요', '더웠어요'],
              right: 2,
              why: '덥다 is a ㅂ verb: the ㅂ becomes 우 and the ending is 었, giving 더웠어요. The other two ignore the family.',
            },
            {
              do: 'Turn over the card 듣다 and say you listened to a song',
              ask: 'Which sentence is right?',
              replies: ['노래를 들었어요', '노래를 듣었어요', '노래를 듣았어요'],
              right: 0,
              why: '듣다 is a ㄷ verb, so the ㄷ turns into ㄹ: 들었어요. 듣었어요 and 듣았어요 keep the ㄷ, which is the mistake.',
            },
            {
              do: 'Turn over the card 크다 and describe the room',
              ask: 'Which sentence says “The room was big”?',
              replies: ['방이 클었어요', '방이 크았어요', '방이 컸어요'],
              right: 2,
              why: '크다 is a ㅡ verb with nothing before the ㅡ, so it takes 었: 컸어요.',
            },
            { do: 'Turn over the last card, 입다', see: 'It does not bend: 입었어요. The professor taps the table. “A family tells you what to expect. A dictionary tells you the truth. Check when you are unsure.”' },
          ],
          record: 'Write one verb for each family and its past form, from memory.',
          after: 'Four families cover most of the verbs you will meet. The rest are regular.',
        },
      },
      {
        check: {
          ask: 'Which is the past tense of 쓰다 (to write)?',
          replies: ['쓰었어요', '써었어요', '썼어요'],
          right: 2,
          why: '쓰다 is a ㅡ verb. Drop the ㅡ, add 었 (nothing stands before it), and the blocks merge: 썼어요.',
        },
      },
      {
        check: {
          ask: 'Which sentence means “I walked for an hour”?',
          replies: ['한 시간 걷었어요', '한 시간 걸었어요', '한 시간 걸았어요'],
          right: 1,
          why: '걷다 is a ㄷ verb: the ㄷ turns into ㄹ, and the vowel before it, ㅓ, takes 었: 걸었어요.',
        },
      },
      {
        check: {
          ask: 'Which verb does NOT bend and stays regular in the past?',
          replies: ['춥다', '입다', '쉽다'],
          right: 1,
          why: '입다 becomes 입었어요. 춥다 and 쉽다 are ㅂ verbs that become 추웠어요 and 쉬웠어요.',
        },
      },
      tr('It was hot yesterday', ['어제 더웠어요', '날씨가 더웠어요', '어제 날씨가 더웠어요', 'eoje deowosseoyo', 'nalssiga deowosseoyo', 'eoje nalssiga deowosseoyo'], 'eoje + the past of deopda'),
      tr('I did not know', ['몰랐어요', '저는 몰랐어요', '저는 몰랐어요', 'mollasseoyo', 'jeoneun mollasseoyo'], 'the past of moreuda: mol- + the ending'),
      {
        listen: {
          text: '어제 머리가 아팠어요',
          ask: 'What did he say?',
          replies: ['He will rest tomorrow', 'He had a headache yesterday', 'He is tired today'],
          right: 1,
          why: '아팠어요 is the past of 아프다 (to hurt), and 어제 is yesterday. He had a headache.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words, name the four families of tricky verbs and give one example of each with its past.',
          example: 'ㅡ: 바쁘다 → 바빴어요. ㅂ: 춥다 → 추웠어요. ㄷ: 듣다 → 들었어요. 르: 모르다 → 몰랐어요.',
        },
      },
      { say: '잘했어요! You can now say how the weather was and how you felt, and common verbs no longer trip you up. Next we chain whole stories together.' },
    ],
    recap: [
      'ㅡ stems drop the ㅡ and pick 았 or 었 by the vowel before it; with none, use 었: 바빴어요, 컸어요, 썼어요.',
      'ㅂ stems turn ㅂ into 우 plus 었: 추웠어요, 더웠어요, 어려웠어요; 입다 and 좁다 stay regular.',
      'ㄷ stems turn ㄷ into ㄹ (들었어요, 걸었어요), and 르 stems double the ㄹ (몰랐어요, 불렀어요).',
      'When a past form looks odd, name the family and rebuild it instead of guessing.',
    ],
    words: [
      { term: '바빴어요 (bappasseoyo)', means: 'was busy', say: 'bah-ppah-ssuh-yoh' },
      { term: '아팠어요 (apasseoyo)', means: 'hurt, was sick', say: 'ah-pah-ssuh-yoh' },
      { term: '추웠어요 (chuwosseoyo)', means: 'was cold', say: 'choo-wuh-ssuh-yoh' },
      { term: '더웠어요 (deowosseoyo)', means: 'was hot', say: 'duh-wuh-ssuh-yoh' },
      { term: '어려웠어요 (eoryeowosseoyo)', means: 'was difficult', say: 'uh-ryuh-wuh-ssuh-yoh' },
      { term: '쉬웠어요 (swiwosseoyo)', means: 'was easy', say: 'shwee-wuh-ssuh-yoh' },
      { term: '들었어요 (deureosseoyo)', means: 'heard, listened', say: 'deu-ruh-ssuh-yoh' },
      { term: '걸었어요 (georeosseoyo)', means: 'walked', say: 'guh-ruh-ssuh-yoh' },
      { term: '몰랐어요 (mollasseoyo)', means: 'did not know', say: 'mohl-lah-ssuh-yoh' },
      { term: '불렀어요 (bulleosseoyo)', means: 'called, sang', say: 'bool-luh-ssuh-yoh' },
    ],
    homework: {
      deed: 'Write four days of weather and mood diary lines in Korean',
      how: '1. For each of the last four days, write one sentence about the weather (추웠어요, 더웠어요) and one about how you felt (피곤했어요, 아팠어요, 바빴어요). 2. Next to each verb, write its family (ㅡ, ㅂ, ㄷ, 르 or none). 3. Look up three verbs in the dictionary to check your forms. 4. Read all eight sentences aloud once.',
      link: 'https://krdict.korean.go.kr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'kor201-6',
    title: 'Chaining a Day: Linking Events on Purpose',
    minutes: 14,
    goals: [
      'Choose between -고, -아서/어서, 그래서 and 그런데 by asking how two events relate',
      'Keep the tense on the last verb and spot chains that break',
      'Tell a six-event story of a real day',
    ],
    steps: [
      {
        say: 'A good story is a chain, and a chain is only as strong as its links. Today you pick links on purpose, place the tense well and fix broken chains.',
        board: {
          title: 'KOR 201 · Practice · Chains',
          lines: [
            '-고   and then (just in order)',
            '-아서/어서   so, or and then (one leads to the next)',
            '그래서   so (starts a new sentence)',
            '그런데   but, by the way',
          ],
        },
      },
      {
        say: 'Rule one: the tense sits on the last verb. 아침을 먹고 학교에 갔어요 is past once, at the end. The safe habit is a bare verb before -고 and -아서.',
        board: {
          title: 'Tense at the end',
          lines: [
            '아침을 먹고 학교에 갔어요.',
            '친구를 만나서 영화를 봤어요.',
            '피곤해서 일찍 잤어요.',
            '먹었고 ✗   먹고 ✓ (the safe habit)',
          ],
        },
      },
      { say: '-고 just lines events up, first this, then that. -아서/어서 ties them closer: the first event leads to the second, either as the cause or as the way there.' },
      { say: 'Compare. 학교에 가고 공부했어요 is two events in order. 학교에 가서 공부했어요 is “I went to school and studied there,” where the first took you.' },
      {
        say: 'Three things -아서/어서 cannot take: a tense of its own, a command, and “let’s”. So 피곤해서 쉬세요 is wrong. For now, make two sentences: 피곤해요. 쉬세요.',
        board: {
          title: 'Fix the chain',
          lines: [
            '피곤했어서 잤어요 ✗ → 피곤해서 잤어요',
            '비가 와서 쉬세요 ✗ → 비가 와요. 쉬세요.',
            '배가 아파서 갈까요 ✗ → 배가 아파요. 가요.',
          ],
        },
      },
      { say: 'KOR 202 will give you a better tool for “because” before commands and suggestions. Until then, two short sentences are clean and correct.' },
      { say: 'Sentence-level links start a new sentence. 그래서 is “so.” 그런데 is “but” or “by the way.” Each sentence keeps its own tense, and the link sits in front.' },
      { say: '그리고 is a plain “and also.” 저는 학생이에요. 그리고 친구는 의사예요. Use 그래서 only when the first sentence is the reason for the second.' },
      { say: '못 before a verb means “could not.” 못 먹었어요 is “I could not eat,” while 안 먹었어요 is “I did not eat.” 못 says something stopped you.' },
      {
        say: 'Here is a day told in four events. Read the links. Each one answers a question: after, because, or against.',
        board: {
          title: 'A day in four events',
          lines: [
            '아침에 일어나서 세수했어요.',
            '학교에 가서 공부했어요.',
            '그런데 점심을 못 먹었어요.',
            '그래서 배가 고팠어요.',
          ],
        },
      },
      { say: 'Use the chain test. At each join, ask: is the second part after the first, because of it, or against it? After: -고. Because: -아서, 그래서. Against: 그런데.' },
      { say: 'Let us try it at the comics shelf. Minji has a webtoon whose panels are out of order, and she needs your help with the links.' },
      ph('아침을 먹고 학교에 갔어요', 'achimeul meokgo hakgyoe gasseoyo', 'ah-chee-meul muhk-goh hahk-kkyoh-eh gah-ssuh-yoh', 'I ate breakfast and went to school'),
      ph('친구를 만나서 영화를 봤어요', 'chingureul mannaseo yeonghwareul bwasseoyo', 'chin-goo-reul mahn-nah-suh yuhng-hwah-reul bwah-sseo-yo', 'I met a friend and watched a movie'),
      ph('피곤해서 일찍 잤어요', 'pigonhaeseo iljjik jasseoyo', 'pee-gohn-heh-suh eel-jjeek jah-ssuh-yoh', 'I was tired, so I slept early'),
      ph('그런데 점심을 못 먹었어요', 'geureonde jeomsimeul mot meogeosseoyo', 'geu-ruhn-deh juhm-shee-meul moht muh-guh-ssuh-yoh', 'But I could not eat lunch'),
      sp('비가 와서 집에 있었어요', 'biga waseo jibe isseosseoyo', 'bee-gah wah-suh jee-beh iss-uh-ssuh-yoh', 'It rained, so I stayed home'),
      sp('그래서 배가 고팠어요', 'geuraeseo baega gopasseoyo', 'geu-reh-suh beh-gah goh-pah-ssuh-yoh', 'So I was hungry'),
      sp('학교에 가서 공부했어요', 'hakgyoe gaseo gongbuhaesseoyo', 'hahk-kkyoh-eh gah-suh gohng-boo-heh-ssuh-yoh', 'I went to school and studied'),
      {
        lab: {
          title: 'Minji’s scrambled webtoon',
          at: 2,
          intro: 'Minji spread four panels of a webtoon on the shelf and the links have fallen off. Pick the right link for each gap.',
          steps: [
            {
              do: 'Panel 1: a girl wakes up. Panel 2: she brushes her teeth',
              ask: 'Which link joins “got up” and “brushed her teeth”?',
              replies: ['일어나서', '일어났어서', '일어나요서'],
              right: 0,
              why: '일어나서 is the bare verb plus 서. A tense never goes inside -아서/어서, so the other two are wrong.',
            },
            {
              do: 'Panel 3: she runs for the bus. Panel 4: the bus has left',
              ask: 'She ran. But the bus left anyway. Which word starts panel 4?',
              replies: ['그래서', '그리고', '그런데'],
              right: 2,
              why: 'The bus left despite her running, so the second event goes against the first. That is 그런데.',
            },
            {
              do: 'Panel 5: she is late for school',
              ask: 'The bus left, so she was late. Which word starts this panel?',
              replies: ['그런데', '그래서', '못'],
              right: 1,
              why: 'The lateness is the result of the missed bus, so 그래서, “so,” is the link.',
            },
            { do: 'Read the whole strip aloud', see: 'Minji laughs and points at the last panel. “One mistake in a chain and the whole story wobbles. But yours does not.”' },
          ],
          record: 'Write the strip in Korean in five sentences with at least three different links.',
          after: 'The chain test works on any story. Ask how the second event relates to the first.',
        },
      },
      {
        check: {
          ask: 'Which sentence is built correctly?',
          replies: ['어제 아파서 학교에 안 갔어요', '어제 아팠아서 학교에 안 갔어요', '어제 아파서 학교에 가세요'],
          right: 0,
          why: 'The tense belongs on the last verb only, and -아서 cannot be followed by a command. The first sentence has neither problem.',
        },
      },
      {
        check: {
          ask: 'You went to the library and studied there. Which is best?',
          replies: ['도서관에 가고 공부했어요', '도서관에 갔서 공부했어요', '도서관에 가서 공부했어요'],
          right: 2,
          why: '가서 says you studied where you went. 가고 just orders the events, and 갔서 puts a tense inside the link.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the chain test in your own words: what question do you ask at each join, and which link answers it?',
          example: 'After → -고. Because or on the way → -아서 or 그래서. Against → 그런데.',
        },
      },
      tr('I met a friend and watched a movie', ['친구를 만나서 영화를 봤어요', '친구를 만나고 영화를 봤어요', 'chingureul mannaseo yeonghwareul bwasseoyo', 'chingureul mannago yeonghwareul bwasseoyo'], 'chingu + mannaseo + yeonghwa + bwasseoyo'),
      tr('I was tired, so I slept early', ['피곤해서 일찍 잤어요', '피곤했어요. 그래서 일찍 잤어요', '피곤해요. 그래서 일찍 잤어요', 'pigonhaeseo iljjik jasseoyo', 'pigonhaesseoyo geuraeseo iljjik jasseoyo'], 'pigonhaeseo + iljjik + jasseoyo'),
      {
        listen: {
          text: '비가 와서 집에 있었어요',
          ask: 'Why did she stay home?',
          replies: ['She was tired', 'It rained', 'She had no time'],
          right: 1,
          why: '비가 와서 is “because it rained.” The first part is the reason for the second.',
        },
      },
      { say: '잘했어요! You can now see the joints in a story and choose the right link for each. In your homework you will tell a real day.' },
    ],
    recap: [
      'The tense sits on the last verb; before -고 and -아서/어서 keep the verb bare.',
      '-고 lines events up; -아서/어서 ties them so the second grows from the first.',
      '-아서/어서 cannot take a tense, a command or “let’s”; make two sentences instead.',
      '그래서 is “so,” 그런데 is “but,” 그리고 is “and also,” and 못 says something stopped you.',
    ],
    words: [
      { term: '일어나다 (ireonada)', means: 'to get up, to wake up', say: 'ee-ruh-nah-dah' },
      { term: '세수하다 (sesuhada)', means: 'to wash your face', say: 'seh-soo-hah-dah' },
      { term: '일찍 (iljjik)', means: 'early', say: 'eel-jjeek' },
      { term: '점심 (jeomsim)', means: 'lunch', say: 'juhm-sheem' },
      { term: '못 (mot)', means: 'cannot, could not', say: 'moht' },
      { term: '그리고 (geurigo)', means: 'and, also', say: 'geu-ree-goh' },
      { term: '배가 고프다 (baega gopeuda)', means: 'to be hungry', say: 'beh-gah goh-peu-dah' },
      { term: '비가 오다 (biga oda)', means: 'to rain', say: 'bee-gah oh-dah' },
      { term: '피곤하다 (pigonhada)', means: 'to be tired', say: 'pee-gohn-hah-dah' },
    ],
    homework: {
      deed: 'Write a real six-event day in Korean with three kinds of links',
      how: '1. Think of a real day last week and list six things that happened. 2. Write them as a chain of Korean sentences using at least -고, -아서/어서 and one of 그래서 or 그런데. 3. Underline each link and write after / because / against beside it. 4. Read the story aloud and check the tense is only at the end of each chain.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'kor201-7',
    title: 'Routines in Order: 전에, 후에 and 때 Drills',
    minutes: 14,
    goals: [
      'Build -기 전에, -(으)ㄴ 후에 and -(으)ㄹ 때 correctly, including ㄹ stems',
      'Choose the tense of 때 by what you mean',
      'Tell a daily routine in order with 먼저, 그다음에 and 마지막으로',
    ],
    steps: [
      {
        say: 'Today you tell a whole routine in order: first, next, last. You have three tools from unit one, and we will drill the parts people get wrong.',
        board: {
          title: 'KOR 201 · Practice · Order',
          lines: [
            '-기 전에   before (stem + 기)',
            '-(으)ㄴ 후에   after (stem + ㄴ or 은)',
            '-(으)ㄹ 때   when (stem + ㄹ or 을)',
            '먼저 · 그다음에 · 마지막으로   first, next, last',
          ],
        },
      },
      { say: '-기 전에 never carries a tense. The verb before 전에 stays plain, and the last verb of the sentence tells when: 자기 전에 이를 닦았어요.' },
      { say: '-(으)ㄴ 후에 already means “after it was done,” so the last verb tells the rest: 먹은 후에 갔어요, “I went after I ate.” Vowel stem: ㄴ. Consonant stem: 은.' },
      {
        say: 'Stems that end in ㄹ need care. The ㄹ drops before ㄴ, stays before ㄱ, and merges in ㄹ 때. Check these two groups and you will not miss.',
        board: {
          title: 'ㄹ stems',
          lines: [
            '만들다 → 만들기 전에 · 만든 후에 · 만들 때',
            '살다 → 살기 전에 · 산 후에 · 살 때',
            '놀다 → 놀기 전에 · 논 후에 · 놀 때',
          ],
        },
      },
      {
        say: '-(으)ㄹ 때 is “when,” and the tense shows what you mean. Habit or present: 학교에 갈 때. Something that happened: 학교에 갔을 때.',
        board: {
          title: '때 and its tense',
          lines: [
            '학교에 갈 때 버스를 타요.   When I go, I take the bus.',
            '학교에 갔을 때 친구가 있었어요.   When I got there, a friend was there.',
            '바쁠 때 커피를 마셔요.   When I am busy, I drink coffee.',
          ],
        },
      },
      { say: '어릴 때 and 어렸을 때 both mean “when I was little.” The first is a general stage of life, and the second looks back at it. Both are common.' },
      { say: 'With a noun you skip the verb tool: 점심 전에, 수업 후에, 방학 때. “Before lunch,” “after class,” “during vacation.” Do not add 에 to 때.' },
      {
        say: 'Order words give a routine its backbone. 먼저 is “first,” 그다음에 is “next,” 그리고 나서 is “and after that,” and 마지막으로 is “finally.”',
        board: {
          title: 'Order words',
          lines: [
            '먼저   first',
            '그다음에   next, then',
            '그리고 나서   and after that',
            '마지막으로   finally',
          ],
        },
      },
      { say: '아침에 일어난 후에 먼저 물을 마셔요. 그다음에 샤워하고 학교에 가요. You can use present tense for habits and past for one particular day.' },
      {
        say: 'Mix-ups to avoid. Do not put a past tense in 전에, do not use 기 with 후에, and do not forget to drop the ㄹ before ㄴ. These four are all wrong.',
        board: {
          title: 'Mix-ups',
          lines: [
            '먹었기 전에 ✗ → 먹기 전에',
            '먹기 후에 ✗ → 먹은 후에',
            '먹을 후에 ✗ → 먹은 후에',
            '살은 후에 ✗ → 산 후에',
          ],
        },
      },
      { say: 'Let us practice at the dinner table. Grandmother Bok is cooking, and she wants the steps in order with the right time word.' },
      ph('자기 전에 이를 닦아요', 'jagi jeone ireul dakkayo', 'jah-gee juh-neh ee-reul dah-kkah-yoh', 'I brush my teeth before I sleep'),
      ph('밥을 먹은 후에 산책했어요', 'babeul meogeun hue sanchaekhaesseoyo', 'bah-beul muh-geun hoo-eh sahn-chehk-heh-ssuh-yoh', 'I took a walk after I ate'),
      ph('학교에 갈 때 버스를 타요', 'hakgyoe gal ttae beoseureul tayo', 'hahk-kkyoh-eh gahl ttheh buh-seu-reul tah-yoh', 'When I go to school, I take the bus'),
      ph('어렸을 때 서울에 살았어요', 'eoryeosseul ttae seoure sarasseoyo', 'uh-ryuh-sseul ttheh suh-oo-reh sah-rah-ssuh-yoh', 'When I was little, I lived in Seoul'),
      sp('먼저 일어났어요', 'meonjeo ireonasseoyo', 'muhn-juh ee-ruh-nah-ssuh-yoh', 'First I got up'),
      sp('그다음에 샤워했어요', 'geudaeume syawohaesseoyo', 'geu-dah-eu-meh shah-wuh-heh-ssuh-yoh', 'Next I took a shower'),
      sp('마지막으로 학교에 갔어요', 'majimageuro hakgyoe gasseoyo', 'mah-jee-mah-geu-roh hahk-kkyoh-eh gah-ssuh-yoh', 'Finally I went to school'),
      {
        lab: {
          title: 'Grandmother Bok cooks rice',
          at: 1,
          intro: 'Come to the dinner table. Grandmother Bok is making rice and soup, and she tells you each step with a time word. Choose what she means.',
          steps: [
            {
              do: 'Bok says 쌀을 씻은 후에 물을 넣어요',
              ask: 'What is the order?',
              replies: ['Add water before washing the rice', 'Wash the rice, then add water', 'Wash the rice while adding water'],
              right: 1,
              why: '씻은 후에 is “after washing,” so the washing comes first and the water second.',
            },
            {
              do: 'She says 밥을 먹기 전에 손을 씻어요',
              ask: 'What does she mean?',
              replies: ['Wash your hands after you eat', 'Wash your hands before you eat', 'Wash your hands as you eat'],
              right: 1,
              why: '먹기 전에 is “before eating.” The hands are washed first.',
            },
            {
              do: 'She asks what you do when you cook rice at home',
              ask: 'Which sentence says “When I cook, I listen to music”?',
              replies: ['요리했을 때 음악을 들어요', '요리하기 때 음악을 들어요', '요리할 때 음악을 들어요'],
              right: 2,
              why: '요리할 때 is the habit form of “when I cook.” 때 takes -(으)ㄹ, not 기, and the past 했을 때 would be one particular time.',
            },
            { do: 'Taste the soup', see: 'Bok nods. “먼저 쌀을 씻고, 그다음에 물을 넣고, 마지막으로 불을 켜요.” First wash, next water, finally the heat. Three steps, three order words.' },
          ],
          record: 'Write the steps of a meal you cook in Korean, with 먼저, 그다음에 and 마지막으로.',
          after: 'Order words plus time words: you can describe any routine now.',
        },
      },
      {
        check: {
          ask: 'Which means “after I made it” with 만들다?',
          replies: ['만드은 후에', '만든 후에', '만들은 후에'],
          right: 1,
          why: '만들다 ends in ㄹ, which drops before ㄴ: 만든 후에. Both of the others keep the ㄹ or add 은 wrongly.',
        },
      },
      {
        check: {
          ask: 'Which sentence is correct?',
          replies: ['자기 전에 샤워했어요', '잤기 전에 샤워했어요', '자는 전에 샤워했어요'],
          right: 0,
          why: '-기 전에 takes the bare stem. The tense stays on 샤워했어요, the last verb.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words how you choose between 갈 때 and 갔을 때.',
          look: ['habit', 'present', 'happened', 'past', 'when'],
          model: '갈 때 is for habits and the present or future (“when I go”). 갔을 때 is for something that already happened (“when I went” or “when I got there”).',
        },
      },
      tr('After I ate, I took a walk', ['밥을 먹은 후에 산책했어요', '먹은 후에 산책했어요', 'babeul meogeun hue sanchaekhaesseoyo', 'meogeun hue sanchaekhaesseoyo'], 'meogeun hue + sanchaekhaesseoyo'),
      tr('When I was little, I lived in Seoul', ['어렸을 때 서울에 살았어요', '어릴 때 서울에 살았어요', 'eoryeosseul ttae seoure sarasseoyo', 'eoril ttae seoure sarasseoyo'], 'eoryeosseul ttae + seoure + sarasseoyo'),
      {
        listen: {
          text: '수업 후에 도서관에 갔어요',
          ask: 'When did she go to the library?',
          replies: ['Before class', 'After class', 'During class'],
          right: 1,
          why: '후에 means “after,” so 수업 후에 is “after class.”',
        },
      },
      { say: '정말 잘했어요! Time words are the skeleton of a story, and you can now build them without a stumble. Next time we use them to interview someone.' },
    ],
    recap: [
      '-기 전에 takes the bare stem, and the tense is on the last verb: 자기 전에 닦았어요.',
      '-(으)ㄴ 후에 takes ㄴ after a vowel and 은 after a consonant; ㄹ stems drop the ㄹ: 만든 후에, 산 후에.',
      '-(으)ㄹ 때 is habit or present; -았/었을 때 looks back at one time.',
      '먼저, 그다음에, 그리고 나서 and 마지막으로 put a routine in order.',
    ],
    words: [
      { term: '샤워하다 (syawohada)', means: 'to take a shower', say: 'shah-wuh-hah-dah' },
      { term: '산책하다 (sanchaekhada)', means: 'to take a walk', say: 'sahn-chehk-hah-dah' },
      { term: '만들다 (mandeulda)', means: 'to make', say: 'mahn-deul-dah' },
      { term: '살다 (salda)', means: 'to live', say: 'sahl-dah' },
      { term: '수업 (sueop)', means: 'class, lesson', say: 'soo-uhp' },
      { term: '방학 (banghak)', means: 'school vacation', say: 'bahng-hahk' },
      { term: '어리다 (orida)', means: 'to be young', say: 'uh-ree-dah' },
      { term: '먼저 (meonjeo)', means: 'first', say: 'muhn-juh' },
      { term: '그다음에 (geudaeume)', means: 'next, then', say: 'geu-dah-eu-meh' },
      { term: '마지막으로 (majimageuro)', means: 'finally', say: 'mah-jee-mah-geu-roh' },
    ],
    homework: {
      deed: 'Write your real morning routine in Korean with order words',
      how: '1. List what you do from waking to leaving the house. 2. Write a Korean paragraph of six lines using 먼저, 그다음에 and 마지막으로, plus at least one -기 전에, one -(으)ㄴ 후에 and one -(으)ㄹ 때. 3. Circle every verb ending and check each against the rules. 4. Record yourself reading it once on your phone.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'kor201-8',
    title: 'Interviewing: Experience and Follow-Up Questions',
    minutes: 14,
    goals: [
      'Ask a wide experience question and follow it with detail questions',
      'Answer with the experience first and then one real detail in plain past',
      'Use 처음, 아직 and 또 to say first time, not yet and again',
    ],
    steps: [
      {
        say: 'A real conversation has a shape: a wide question about experience, then small questions about the details. Today you practice both halves.',
        board: {
          title: 'KOR 201 · Practice · Interview',
          lines: [
            '어디 가 봤어요?   Where have you been?',
            '언제 갔어요?   When did you go?',
            '누구랑 갔어요?   Who did you go with?',
            '어땠어요?   How was it?',
          ],
        },
      },
      { say: 'Start wide with -아/어 봤어요: 비빔밥 먹어 봤어요? Then the details change shape. When you give one real time, you use the plain past: 지난주에 먹었어요.' },
      {
        say: '-(으)ㄴ 적이 있어요 is for “at some point in my life.” For one particular time, people simply say the plain past: a specific day is not general.',
        board: {
          title: 'General, then specific',
          lines: [
            '비빔밥 먹어 봤어요?',
            '네, 먹어 봤어요.',
            '언제 먹었어요?',
            '지난주에 먹었어요.',
          ],
        },
      },
      {
        say: 'Each detail question asks for one thing: 언제 is “when,” 누구랑 is “with whom,” 어디에서 is “where,” 어땠어요 is “how was it?” Answers are plain past.',
        board: {
          title: 'Detail questions',
          lines: [
            '언제 갔어요?   when',
            '누구랑 갔어요?   with whom',
            '어디에서 먹었어요?   where',
            '뭐 했어요?   what',
          ],
        },
      },
      { say: '어땠어요 asks for a feeling, and the answer is a past adjective: 맛있었어요, 재미있었어요, 피곤했어요, 추웠어요. Lesson five’s families show up here.' },
      {
        say: 'Three small words add a lot. 처음 is “the first time.” 아직 is “not yet.” 또 is “again.” 처음 먹어 봤어요 says it was your first time.',
        board: {
          title: '처음 · 아직 · 또',
          lines: [
            '처음 먹어 봤어요.   I tried it for the first time.',
            '아직 못 가 봤어요.   I have not managed to go yet.',
            '또 가고 싶어요.   I want to go again.',
          ],
        },
      },
      { say: 'Do not answer with one word. A good answer gives the experience and one detail.' },
      { say: 'For example: 네, 가 봤어요. 작년에 친구랑 갔어요. 정말 좋았어요. Three short sentences, and the other person has plenty to ask about.' },
      { say: 'Keep these apart. “Never” is 적이 없어요, never “안 적이 있어요.” And “not yet” is 아직 안 -아/어 봤어요. A conversation partner will notice the mix-up.' },
      { say: 'Ask the question back. 저는 가 봤어요. 친구는요? The little 는요 means “and you?” after a person or a topic, and it keeps a conversation going.' },
      { say: 'Let us try an interview. Minji has places and foods on her phone and will ask the questions. You answer with an experience and a detail.' },
      ph('한국 음식 먹어 봤어요?', 'hanguk eumsik meogeo bwasseoyo', 'hahn-gook eum-sheek muh-guh bwah-ssuh-yoh', 'Have you tried Korean food?'),
      ph('언제 갔어요?', 'eonje gasseoyo', 'uhn-jeh gah-ssuh-yoh', 'When did you go?'),
      ph('누구랑 갔어요?', 'nugurang gasseoyo', 'noo-goo-rahng gah-ssuh-yoh', 'Who did you go with?'),
      ph('어땠어요?', 'eottaesseoyo', 'uh-ttae-ssuh-yoh', 'How was it?'),
      sp('처음 먹어 봤어요', 'cheoeum meogeo bwasseoyo', 'chuh-eum muh-guh bwah-ssuh-yoh', 'I tried it for the first time'),
      sp('친구랑 갔어요', 'chingurang gasseoyo', 'chin-goo-rahng gah-ssuh-yoh', 'I went with a friend'),
      sp('정말 재미있었어요', 'jeongmal jaemiisseosseoyo', 'juhng-mahl jeh-mee-iss-uh-ssuh-yoh', 'It was really fun'),
      {
        lab: {
          title: 'Minji’s interview',
          at: 2,
          intro: 'Minji holds up her phone and says she is making a short video about trips. Walk over to the shelf and answer her questions.',
          steps: [
            {
              do: 'Minji asks 제주도에 가 봤어요?',
              ask: 'You went there once, last summer. What do you say first?',
              replies: ['아직 안 가 봤어요', '네, 가 봤어요', '네, 가요'],
              right: 1,
              why: '네, 가 봤어요 answers the wide question: “Yes, I have been.” 아직 안 means not yet, and 가요 is present tense, not experience.',
            },
            {
              do: 'She follows up: 언제 갔어요?',
              ask: 'Which answer gives the time in plain past?',
              replies: ['작년 여름에 갔어요', '작년 여름에 가요', '작년 여름에 가 봐요'],
              right: 0,
              why: 'A specific time takes the plain past, 갔어요. 가요 is present, and 가 봐요 is “try going.”',
            },
            {
              do: 'She asks 어땠어요?',
              ask: 'Which answer says “It was beautiful”?',
              replies: ['아름다워요', '아름다웠어요', '아름답았어요'],
              right: 1,
              why: '아름답다 is a ㅂ verb, so its past is 아름다웠어요. The first is present, and the third ignores the family.',
            },
            { do: 'Ask her back', see: 'You say 민지는요? and she grins. 는요 turned your answer into a conversation, and she tells you about her own trip to Busan.' },
          ],
          record: 'Write a four-line interview about a trip: one wide question, then when, with whom and how it was.',
          after: 'Wide question, detail question, answer, ask back: that is how conversations keep moving.',
        },
      },
      {
        check: {
          ask: 'Your friend asks 언제 갔어요? about one trip. Which answer is most natural?',
          replies: ['지난주에 간 적이 없어요', '지난주에 갔어요', '지난주에 가요'],
          right: 1,
          why: 'A particular past time takes the plain past, 갔어요. 가요 is present tense, and the first answer says you never went.',
        },
      },
      {
        check: {
          ask: 'How do you say “I have not been there yet”?',
          replies: ['아직 안 가 봤어요', '아직 간 적이 있어요', '아직 갔어요'],
          right: 0,
          why: '아직 안 가 봤어요 says “not yet.” 간 적이 있어요 says you have, and 아직 갔어요 mixes the two.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write a mini interview of three questions you could ask a new friend about trips or food, and your own answer to each.',
          example: '한국 음식 먹어 봤어요? 언제 먹었어요? 어땠어요? → 네, 먹어 봤어요. 지난주에 먹었어요. 정말 맛있었어요.',
        },
      },
      tr('Have you been to Korea?', ['한국에 가 봤어요', '한국에 간 적이 있어요', 'hanguge ga bwasseoyo', 'hanguge gan jeogi isseoyo'], 'hanguge + ga bwasseoyo'),
      tr('I tried it for the first time', ['처음 먹어 봤어요', '처음 먹어 봤어요', 'cheoeum meogeo bwasseoyo'], 'cheoeum + meogeo bwasseoyo'),
      {
        listen: {
          text: '친구랑 갔어요. 정말 좋았어요',
          ask: 'What did she say?',
          replies: ['She went alone and it was boring', 'She went with a friend and it was really good', 'She will go with a friend'],
          right: 1,
          why: '친구랑 is “with a friend,” 갔어요 is past, and 정말 좋았어요 is “it was really good.”',
        },
      },
      { say: '정말 잘했어요! Wide question, detail, feeling, ask back: that is a real interview. Next unit, you use all of it on real jobs and errands.' },
    ],
    recap: [
      'Start wide with -아/어 봤어요, then ask details with 언제, 누구랑, 어디에서 and 어땠어요.',
      'For one specific time use the plain past; 적이 있어요 is for “at some point.”',
      '처음 is the first time, 아직 안 is not yet, 또 is again.',
      'A good answer gives the experience, one detail and, if you can, a question back with 는요.',
    ],
    words: [
      { term: '언제 (eonje)', means: 'when', say: 'uhn-jeh' },
      { term: '누구랑 (nugurang)', means: 'with whom', say: 'noo-goo-rahng' },
      { term: '어땠어요 (eottaesseoyo)', means: 'how was it?', say: 'uh-ttae-ssuh-yoh' },
      { term: '처음 (cheoeum)', means: 'the first time', say: 'chuh-eum' },
      { term: '또 (tto)', means: 'again', say: 'ttoh' },
      { term: '여행 (yeohaeng)', means: 'trip, travel', say: 'yuh-heng' },
      { term: '비빔밥 (bibimbap)', means: 'rice mixed with vegetables and egg', say: 'bee-bim-bahp' },
      { term: '아름답다 (areumdapda)', means: 'to be beautiful', say: 'ah-reum-dahp-ttah' },
      { term: '는요? (neunyo)', means: 'and you? / what about…?', say: 'neun-yoh' },
    ],
    homework: {
      deed: 'Interview someone, or yourself, about three experiences in Korean',
      how: '1. Write six questions: three wide ones (먹어 봤어요? 가 봤어요?) and three detail ones (언제? 누구랑? 어땠어요?). 2. Ask them to a Korean-speaking friend, a language partner or a tutor; if you have none, record yourself asking and answering. 3. Write down, in Korean, one answer you got. 4. Mark each 봤어요 or 적이 있어요 in green and each plain past in blue.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'kor201-9',
    title: 'On the Job: The Daily Report to Your Team Leader',
    minutes: 14,
    goals: [
      'Write a three-part work report in Korean: what you did, what is not done, what you need',
      'Say that something is not done yet, or could not be done, and give the reason',
      'Ask a manager politely for what you need with -아/어 주세요',
    ],
    steps: [
      {
        say: 'Your case: it is your second week as an intern in a small Seoul office. The team leader wants a short report in the team chat each evening.',
        board: {
          title: 'KOR 201 · On the Job · The daily report',
          lines: [
            '오늘 한 일   what I did today',
            '아직 못 한 일   what is not done yet',
            '확인해 주세요   please check it',
            '감사합니다   thank you',
          ],
        },
      },
      { say: 'A good report has three parts: what you did, what is not done and why, and what you need. It is the story skills you know, only shorter and flatter.' },
      {
        say: 'Part one is what you did. Plain past, one task a line, the time first. Managers scan a report, so every line should make sense on its own.',
        board: {
          title: 'Part 1 · What I did',
          lines: [
            '오전에 회의에 참석했어요.   I attended a meeting this morning.',
            '자료를 정리했어요.   I organized the materials.',
            '고객에게 전화했어요.   I called a customer.',
            '보고서를 보냈어요.   I sent the report.',
          ],
        },
      },
      { say: 'Use time words to order the day: 오전에, 오후에, 점심 전에, 회의 후에. They are your unit-two tools doing office work.' },
      {
        say: 'Part two is what is not done. 아직 못 끝냈어요 is “I have not been able to finish yet.” Give the reason with -아서/어서, with the tense on the last verb only.',
        board: {
          title: 'Part 2 · What is not done',
          lines: [
            '아직 못 끝냈어요.   I have not finished yet.',
            '자료가 없어서 못 했어요.   The materials were missing, so I could not.',
            '아직 안 했어요.   I have not done it yet.',
          ],
        },
      },
      { say: 'Be honest and early. Say what is stuck on the day it is stuck. A manager can help with a problem you named today, and no one can help on deadline day.' },
      { say: 'Part three is what you need. 확인해 주세요 is “please check.” 보내 주세요 is “please send.” That is KOR 103’s asking pattern, now in a work message.' },
      { say: 'A word about style. Many offices use the formal -ㅂ니다 style, taught in KOR 302. The polite 요 style is clear and safe in a friendly team chat.' },
      {
        say: 'Put the three parts together. Open with the greeting, then the three parts in order, then thanks. Short lines, one idea each, no long chains.',
        board: {
          title: 'A three-part report',
          lines: [
            '팀장님, 안녕하세요.',
            '[한 일] 회의에 갔어요. 자료를 정리했어요.',
            '[못 한 일] 보고서를 못 끝냈어요. 자료가 없었어요.',
            '[부탁] 자료를 보내 주세요. 감사합니다.',
          ],
        },
      },
      { say: 'Your tools are simple: a team chat like KakaoTalk, email, a shared task sheet. Keep notes on your phone all day, and the report takes five minutes.' },
      { say: '팀장님 means “team leader,” with the respectful 님 attached to a title. Use titles with 님 for people above you. You will learn more about this in KOR 302.' },
      { say: 'Check before you send. Is every line past? Are tricky verbs right, like 바빴어요? Does each “not done” have a reason, and is there one clear request?' },
      { say: 'Let us practice at the demonstration table. Professor Hwangbo printed a draft report with mistakes, and you will repair it before it goes out.' },
      ph('오전에 회의에 참석했어요', 'ojeone hoeuie chamseokhaesseoyo', 'oh-juh-neh hweh-ee-eh chahm-suh-keh-ssuh-yoh', 'I attended a meeting this morning'),
      ph('보고서를 보냈어요', 'bogoseoreul bonaesseoyo', 'boh-goh-suh-reul boh-neh-ssuh-yoh', 'I sent the report'),
      ph('아직 못 끝냈어요', 'ajik mot kkeutnaesseoyo', 'ah-jeek moht kkeut-neh-ssuh-yoh', 'I have not finished yet'),
      ph('확인해 주세요', 'hwaginhae juseyo', 'hwah-geen-heh joo-seh-yoh', 'Please check it'),
      sp('자료를 정리했어요', 'jaryoreul jeongnihaesseoyo', 'jah-ryoh-reul juhng-nee-heh-ssuh-yoh', 'I organized the materials'),
      sp('자료가 없어서 못 했어요', 'jaryoga eopseoseo mot haesseoyo', 'jah-ryoh-gah uhp-ssuh-suh moht heh-ssuh-yoh', 'There were no materials, so I could not'),
      sp('감사합니다', 'gamsahamnida', 'gahm-sah-hahm-nee-dah', 'Thank you'),
      {
        lab: {
          title: 'Repairing a draft report',
          at: 0,
          intro: 'Come to the demonstration table. A draft report lies here with three lines that need fixing before it goes to the team leader.',
          steps: [
            {
              do: 'Read line one: 회의에 갔어서 자료를 정리했어요',
              ask: 'Which fix is right?',
              replies: ['회의에 가서 자료를 정리했어요', '회의에 갔고서 자료를 정리했어요', '회의에 가요서 자료를 정리했어요'],
              right: 0,
              why: 'A tense never goes inside -아서/어서. The bare verb 가 plus 서 is 가서, and the tense stays on the last verb.',
            },
            {
              do: 'Line two: 보고서를 안 끝냈어요, but you were stuck',
              ask: 'Which line fits what happened?',
              replies: ['보고서를 끝냈어요', '보고서를 안 끝났어요', '보고서를 못 끝냈어요'],
              right: 2,
              why: '못 says something stopped you, which is the truth here. 안 끝냈어요 sounds like you chose not to finish.',
            },
            {
              do: 'Read line three: 자료를 보내세요',
              ask: 'Which line politely asks your team leader to send it?',
              replies: ['자료를 보냈어요', '자료를 보내 주세요', '자료를 보내고 싶어요'],
              right: 1,
              why: '-아/어 주세요 is the polite “please do it for me.” 보내세요 reads like an instruction to a boss.',
            },
            { do: 'Send the repaired report', see: 'The professor reads it over your shoulder. “Three parts, short lines, honest reasons. A real team leader would be glad to get this.”' },
          ],
          record: 'Write your own three-part report for a real day in Korean, with at least one 못 and one -아/어 주세요.',
          after: 'That is a real work report: what you did, what is stuck, what you need.',
        },
      },
      {
        check: {
          ask: 'You could not finish because you had no time. Which sentence is best?',
          replies: ['시간이 없었어서 못 끝냈어요', '시간이 없어서 못 끝냈어요', '시간이 없어서 끝내세요'],
          right: 1,
          why: 'No tense inside -아서/어서 and no command after it. 없어서 못 끝냈어요 gives the reason and the result.',
        },
      },
      {
        check: {
          ask: 'What is the difference between 안 했어요 and 못 했어요?',
          replies: ['안 means you chose not to; 못 means you could not', '안 is polite; 못 is rude', 'They mean exactly the same thing'],
          right: 0,
          why: '안 is a simple “did not,” which can sound like a choice. 못 says that something stopped you, which is the honest word for a task that got stuck.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three parts of a daily report in your own words, with one Korean sentence as an example for each.',
          example: '한 일: 회의에 갔어요. 못 한 일: 보고서를 못 끝냈어요. 부탁: 자료를 보내 주세요.',
        },
      },
      tr('I sent the report', ['보고서를 보냈어요', '저는 보고서를 보냈어요', 'bogoseoreul bonaesseoyo', 'jeoneun bogoseoreul bonaesseoyo'], 'bogoseo + the object tag + bonaesseoyo'),
      tr('I could not finish because the materials were missing', ['자료가 없어서 못 끝냈어요', '자료가 없어서 끝내지 못했어요', 'jaryoga eopseoseo mot kkeutnaesseoyo'], 'jaryoga eopseoseo + mot + kkeutnaesseoyo'),
      {
        listen: {
          text: '보고서를 아직 못 끝냈어요',
          ask: 'What is the status of the report?',
          replies: ['It is sent', 'It is not finished yet', 'It is perfect'],
          right: 1,
          why: '아직 못 끝냈어요 is “I have not been able to finish yet.” The report is still in progress.',
        },
      },
      { say: '정말 잘했어요! A report like this is something you can really send. Next we take a trip to a place where telling what happened matters: the pharmacy.' },
    ],
    recap: [
      'A work report has three parts: what you did (past), what is not done and why (못, 아직, -아서/어서), and what you need (-아/어 주세요).',
      '안 is “did not,” and 못 is “could not”; use 못 when something stopped you.',
      'Be honest and early about what is stuck, and keep each line to one idea.',
      'In a friendly team chat the polite 요 style is clear; the formal -ㅂ니다 style is for KOR 302.',
    ],
    words: [
      { term: '보고서 (bogoseo)', means: 'report', say: 'boh-goh-suh' },
      { term: '회의 (hoeui)', means: 'meeting', say: 'hweh-ee' },
      { term: '자료 (jaryo)', means: 'materials, data', say: 'jah-ryoh' },
      { term: '정리하다 (jeongnihada)', means: 'to organize, to tidy up', say: 'juhng-nee-hah-dah' },
      { term: '끝내다 (kkeutnaeda)', means: 'to finish', say: 'kkeut-neh-dah' },
      { term: '보내다 (bonaeda)', means: 'to send', say: 'boh-neh-dah' },
      { term: '확인하다 (hwaginhada)', means: 'to check, to confirm', say: 'hwah-geen-hah-dah' },
      { term: '팀장님 (timjangnim)', means: 'team leader (respectful)', say: 'teem-jahng-neem' },
      { term: '오전 / 오후 (ojeon / ohu)', means: 'morning / afternoon', say: 'oh-juhn / oh-hoo' },
      { term: '감사합니다 (gamsahamnida)', means: 'thank you', say: 'gahm-sah-hahm-nee-dah' },
    ],
    homework: {
      deed: 'Write and send a three-part daily report in Korean for a real day',
      how: '1. Think of your real day (study, work, chores). 2. Write a Korean report with a greeting, a 한 일 part (three lines), a 못 한 일 part (one line with a reason) and a 부탁 part with 주세요. 3. Send it to a Korean-speaking friend, tutor or language partner, or to yourself in a chat or email. 4. Keep it as your first workplace Korean sample.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'kor201-10',
    title: 'On the Job: Telling the Pharmacist What Happened',
    minutes: 14,
    goals: [
      'Tell the story of a mild illness in order: what started, since when, what came before',
      'Say what hurts, what you took and what you are allergic to',
      'Know when to stop describing and get real help',
    ],
    steps: [
      {
        say: 'Your case: after a spicy dinner you have a stomachache, and you stop at a pharmacy in Seoul. The pharmacist asks what happened.',
        board: {
          title: 'KOR 201 · On the Job · At the pharmacy',
          lines: [
            '약국   pharmacy',
            '어제부터 배가 아팠어요.   My stomach started hurting yesterday.',
            '알레르기가 있어요.   I have an allergy.',
            '병원   hospital',
          ],
        },
      },
      { say: 'The pharmacist decides what to give you. You describe clearly. This lesson never teaches you to treat anyone, and nothing replaces a professional.' },
      {
        say: 'A pharmacist usually asks four things: since when, what you ate, any fever, and any medicine taken. You answer in the past.',
        board: {
          title: 'The pharmacist asks',
          lines: [
            '언제부터 아팠어요?   Since when did it hurt?',
            '뭘 먹었어요?   What did you eat?',
            '열이 있어요?   Do you have a fever?',
            '약을 먹었어요?   Did you take medicine?',
          ],
        },
      },
      { say: '-부터 means “from” or “since.” 어제부터 is “since yesterday,” 아침부터 is “since morning,” and 세 시부터 is “since three o’clock.”' },
      { say: 'If it still hurts, 어제부터 배가 아파요 is clearest. 아팠어요 can sound finished, so add 지금도 아파요, “it still hurts now,” or 지금은 괜찮아요, “I am fine now.”' },
      {
        say: 'Tell the story in order, with the tools from unit one. What you ate comes first, with -(으)ㄴ 후에, then what happened, then what you did about it.',
        board: {
          title: 'The story, in order',
          lines: [
            '매운 음식을 먹은 후에 배가 아팠어요.',
            '열이 났어요.   I had a fever.',
            '기침을 했어요.   I coughed.',
            '약은 아직 안 먹었어요.',
          ],
        },
      },
      { say: 'The sore place takes 이 or 가: 머리가 아파요, 목이 아파요, 배가 아파요. The verb is 아프다, a ㅡ verb you know, so its past is 아팠어요.' },
      { say: 'In Korean you “eat” medicine: 약을 먹다. And your experience pattern fits here: 이 약을 먹은 적이 있어요 says “I have taken this medicine before.”' },
      {
        say: 'Safety comes first. Always tell the pharmacist your allergies and other medicines. 다른 약을 먹고 있어요 is a chunk to learn whole.',
        board: {
          title: 'Safety sentences',
          lines: [
            '알레르기가 있어요.   I have an allergy.',
            '알레르기가 없어요.   I have no allergies.',
            '다른 약을 먹고 있어요.   I am taking other medicine.',
            '이 약을 먹은 적이 있어요.   I have taken this before.',
          ],
        },
      },
      { say: 'A pharmacy is for mild problems. For strong pain, high fever, trouble breathing or anything frightening, go to a 병원, hospital, or call 119 in Korea.' },
      { say: 'In every country the emergency number is different. Before you travel, look up the local number and write it somewhere you can find it fast.' },
      { say: '약사님 is “pharmacist,” with the respectful 님. Greet with 안녕하세요, say what happened in a few clear sentences, and finish with 감사합니다.' },
      { say: 'Your result is one clear story of about four sentences. A pharmacist can then answer quickly, and you get what you came for.' },
      { say: 'Let us practice at the demonstration table, where Professor Hwangbo has set up a pharmacy counter, with a pharmacist who asks and you who tell.' },
      ph('언제부터 아팠어요?', 'eonjebuteo apasseoyo', 'uhn-jeh-boo-tuh ah-pah-ssuh-yoh', 'Since when did it hurt?'),
      ph('어제부터 배가 아팠어요', 'eojebuteo baega apasseoyo', 'uh-jeh-boo-tuh beh-gah ah-pah-ssuh-yoh', 'My stomach started hurting yesterday'),
      ph('매운 음식을 먹은 후에 열이 났어요', '', 'meh-oon eum-shee-geul muh-geun hoo-eh yuh-ree nah-sseo-yo', 'After eating spicy food I had a fever'),
      ph('알레르기가 있어요', 'allereugiga isseoyo', 'ahl-leh-reu-gee-gah iss-uh-yoh', 'I have an allergy'),
      sp('기침을 했어요', 'gichimeul haesseoyo', 'gee-chee-meul heh-ssuh-yoh', 'I coughed'),
      sp('이 약을 먹은 적이 있어요', 'i yageul meogeun jeogi isseoyo', 'ee yah-geul muh-geun juh-gee iss-uh-yoh', 'I have taken this medicine before'),
      sp('약은 아직 안 먹었어요', 'yageun ajik an meogeosseoyo', 'yah-geun ah-jeek ahn muh-guh-ssuh-yoh', 'I have not taken medicine yet'),
      {
        lab: {
          title: 'At the pharmacy counter',
          at: 0,
          intro: 'Come to the demonstration table. A pharmacy counter is set up here. The pharmacist will ask, and you will tell what happened, in order.',
          steps: [
            {
              do: '언제부터 아팠어요? It hurts since yesterday, still',
              ask: 'Which answer is right?',
              replies: ['어제부터 배가 아파요', '어제부터 배가 아플 때', '어제 배가 아프세요'],
              right: 0,
              why: 'It still hurts, so use the present: 아파요. -부터 gives “since.” The other two are not sentences you can say: 때 needs a main verb, and 아프세요 honors someone else.',
            },
            {
              do: 'She asks 뭘 먹었어요? You had spicy noodles',
              ask: 'Which sentence tells the order correctly?',
              replies: ['배가 아픈 후에 매운 면을 먹었어요', '매운 면을 먹기 후에 배가 아팠어요', '매운 면을 먹은 후에 배가 아팠어요'],
              right: 2,
              why: '-(으)ㄴ 후에 takes ㄴ or 은: 먹은 후에, so the eating comes first. 먹기 후에 is a mix-up from unit two.',
            },
            {
              do: 'She asks whether you have allergies. You have none',
              ask: 'Which answer is right?',
              replies: ['알레르기가 있어요', '알레르기가 없어요', '알레르기가 아팠어요'],
              right: 1,
              why: '없어요 means you have none. 있어요 would say that you do have an allergy, which is a dangerous mistake here.',
            },
            { do: 'Thank her and take the medicine', see: 'The pharmacist explains how to take it, slowly and with her fingers. You say 감사합니다. If it does not get better, she says, see a doctor at the 병원.' },
          ],
          record: 'Write a four-sentence story of a mild illness you really had, in order, with -부터 or -(으)ㄴ 후에.',
          after: 'Since when, what came before, what you took, what you are allergic to: that is the whole story.',
        },
      },
      {
        check: {
          ask: 'Your head still hurts and it started this morning. What do you say?',
          replies: ['아침부터 머리가 안 아파요', '아침에 머리가 아프세요', '아침부터 머리가 아파요'],
          right: 2,
          why: 'It is still happening, so the present 아파요 with 아침부터 (“since morning”) is right. 안 아파요 says it does not hurt, and 아프세요 honors someone else.',
        },
      },
      {
        check: {
          ask: 'What does 이 약을 먹은 적이 있어요 tell the pharmacist?',
          replies: ['You will take this medicine', 'You have never taken this medicine', 'You have taken this medicine before'],
          right: 2,
          why: '-(으)ㄴ 적이 있어요 is “have done before.” It tells the pharmacist you have used this medicine at some time.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words the difference between 아파요 and 아팠어요 after -부터, and why a pharmacist cares.',
          look: ['still', 'present', 'past', 'stopped', 'since'],
          model: '아파요 means it still hurts now. 아팠어요 says it hurt, and it can sound as if it has stopped, so add 지금도 아파요 if it has not. The pharmacist needs to know whether the problem is ongoing.',
        },
      },
      tr('My head has hurt since this morning (it still hurts)', ['오늘 아침부터 머리가 아파요', '아침부터 머리가 아파요', 'oneul achimbuteo meoriga apayo', 'achimbuteo meoriga apayo'], 'achimbuteo + meoriga + apayo'),
      tr('I had a fever', ['열이 났어요', '열이 있었어요', 'yeori nasseoyo', 'yeori isseosseoyo'], 'yeori + nasseoyo'),
      {
        listen: {
          text: '어제부터 목이 아파요',
          ask: 'Where does it hurt?',
          replies: ['Her head', 'Her throat', 'Her stomach'],
          right: 1,
          why: '목 is “throat” or “neck,” and 아파요 is “hurts.” She has had a sore throat since yesterday.',
        },
      },
      { say: '잘했어요! You can now describe what happened in order and say the safety sentences clearly. Next you put these skills into a job interview.' },
    ],
    recap: [
      'Tell what happened in order: what came before (-(으)ㄴ 후에), what happened (past), what you did, what you took.',
      '-부터 means “since”; use the present (아파요) for something still hurting, and add 지금도 아파요 or 지금은 괜찮아요 when you say it in the past.',
      'Always say 알레르기가 있어요 or 없어요, and name other medicine you take.',
      'A pharmacy is for mild problems; for severe ones go to 병원 or call the local emergency number (119 in Korea).',
    ],
    words: [
      { term: '약국 (yakguk)', means: 'pharmacy', say: 'yahk-gook' },
      { term: '약 (yak)', means: 'medicine', say: 'yahk' },
      { term: '열이 나다 (yeori nada)', means: 'to have a fever', say: 'yuh-ree nah-dah' },
      { term: '기침 (gichim)', means: 'cough', say: 'gee-cheem' },
      { term: '알레르기 (allereugi)', means: 'allergy', say: 'ahl-leh-reu-gee' },
      { term: '병원 (byeongwon)', means: 'hospital, clinic', say: 'byuhng-wuhn' },
      { term: '-부터 (-buteo)', means: 'from, since', say: 'boo-tuh' },
      { term: '목 (mok)', means: 'throat, neck', say: 'mohk' },
      { term: '머리 (meori)', means: 'head', say: 'muh-ree' },
      { term: '약사님 (yaksanim)', means: 'pharmacist (respectful)', say: 'yahk-sah-neem' },
    ],
    homework: {
      deed: 'Make a Korean pharmacy card about yourself and keep it in your wallet',
      how: '1. On a card or in your phone notes, write in Korean: your name, 알레르기가 있어요 (and what) or 알레르기가 없어요, and any medicine you take regularly. 2. Write a four-sentence story of a mild illness you had (since when, what came before, what you did). 3. Add the local emergency number. 4. Read it aloud twice.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'kor201-11',
    title: 'On the Job: The Interview and the Self-Introduction',
    minutes: 14,
    goals: [
      'Give a thirty-second self-introduction with the past, experience and a length of time',
      'Say how long you did something with 동안 and what you have worked at with 적이 있어요',
      'Give a reason for applying with -아서/어서',
    ],
    steps: [
      {
        say: 'Your case: you applied for a part-time job at a café in Seoul. The manager has invited you for a short interview. She will start with 자기소개 해 주세요.',
        board: {
          title: 'KOR 201 · On the Job · The interview',
          lines: [
            '자기소개   self-introduction',
            '면접   job interview',
            '경험   experience',
            '이력서   résumé',
          ],
        },
      },
      { say: 'A thirty-second introduction has four parts: who you are, what you studied or did, what experience you have, and why you want this job.' },
      {
        say: 'Part one is who you are. You can use the plain past for what you studied or finished. Keep each sentence short and clear.',
        board: {
          title: 'Part 1 · Who you are',
          lines: [
            '안녕하세요. 저는 ○○이에요.',
            '미국에서 왔어요.   I came from the U.S.',
            '작년에 대학교를 졸업했어요.   I graduated last year.',
            '한국어를 일 년 동안 공부했어요.',
          ],
        },
      },
      { say: '동안 means “for” a length of time: 일 년 동안 is “for a year,” 한 시간 동안 “for an hour,” 삼 개월 동안 “for three months.” Numbers are from KOR 102.' },
      {
        say: 'Part two is experience. Your unit-one pattern does real work here: 일한 적이 있어요 is “I have worked,” and 가르친 적이 있어요 is “I have taught.”',
        board: {
          title: 'Part 2 · Experience',
          lines: [
            '카페에서 일한 적이 있어요.',
            '아르바이트를 해 본 적이 있어요.',
            '영어를 가르친 적이 있어요.',
            '경험이 있어요.   I have experience.',
          ],
        },
      },
      { say: '카페에서 일했어요 says where you worked. 카페에서 일한 적이 있어요 says that you have that experience. Add 동안 for how long: 카페에서 일 년 동안 일했어요.' },
      { say: 'Be honest. Say what you really did and for how long. Claiming fluency you lack is a mistake an interviewer finds in two minutes.' },
      { say: 'Part three is why you want the job. 일하고 싶어요 is “I want to work.” With -아서/어서 you give the reason: 손님을 좋아해서 지원했어요. 지원하다 means “apply.”' },
      { say: 'A word about style. Interviews are formal, with -ㅂ니다 endings like 일했습니다, taught in KOR 302. Today you build the content.' },
      {
        say: 'Put it together: a thirty-second introduction of five short sentences, one idea each. Practice it until it flows, because you will use it often.',
        board: {
          title: 'A thirty-second introduction',
          lines: [
            '안녕하세요. 저는 ○○이에요.',
            '작년에 대학교를 졸업했어요.',
            '카페에서 일 년 동안 일한 적이 있어요.',
            '한국어를 일 년 동안 공부했어요.',
            '손님을 좋아해서 지원했어요.',
          ],
        },
      },
      { say: 'Expect these questions: 자기소개 해 주세요, 일해 본 적이 있어요?, 왜 지원했어요? Prepare one answer for each, and say the answers aloud.' },
      { say: 'Your résumé, 이력서, usually lists education, work and any certificates. The exact format varies by company, so read the job posting and follow it.' },
      { say: 'Your result is the introduction itself. Record it on your phone, listen, and fix whatever sounds stiff. Three recordings are enough.' },
      { say: 'Let us practice with a mock interview at the demonstration table. Professor Hwangbo plays the café manager.' },
      ph('자기소개 해 주세요', 'jagisogae hae juseyo', 'jah-gee-soh-geh heh joo-seh-yoh', 'Please introduce yourself'),
      ph('작년에 대학교를 졸업했어요', 'jangnyeone daehakgyoreul joreopaesseoyo', 'jahng-nyuh-neh deh-hahk-kkyoh-reul joh-ruh-peh-ssuh-yoh', 'I graduated from university last year'),
      ph('한국어를 일 년 동안 공부했어요', '', 'hahn-goo-guh-reul eel nyuhn dohng-ahn gohng-boo-heh-sseo-yo', 'I studied Korean for a year'),
      ph('카페에서 일한 적이 있어요', 'kapeeseo ilhan jeogi isseoyo', 'kah-peh-eh-suh eel-hahn juh-gee iss-uh-yoh', 'I have worked at a café'),
      sp('손님을 좋아해서 지원했어요', 'sonnimeul joahaeseo jiwonhaesseoyo', 'sohn-nee-meul joh-ah-heh-suh jee-wuhn-heh-ssuh-yoh', 'I like customers, so I applied'),
      sp('영어를 가르친 적이 있어요', 'yeongeoreul gareuchin jeogi isseoyo', 'yuhng-uh-reul gah-reu-cheen juh-gee iss-uh-yoh', 'I have taught English'),
      sp('저는 일하고 싶어요', 'jeoneun ilhago sipeoyo', 'juh-neun eel-hah-goh shee-puh-yoh', 'I want to work'),
      {
        lab: {
          title: 'A mock interview',
          at: 0,
          intro: 'Come to the demonstration table. Professor Hwangbo plays the café manager, with your résumé in front of her. Answer her three questions.',
          steps: [
            {
              do: 'She asks 일해 본 적이 있어요? You worked at a café for a year',
              ask: 'Which answer is best?',
              replies: ['아니요, 카페에서 일했어요', '네, 카페에서 일 년 동안 일했어요', '네, 카페에서 일 년 일하고 싶어요'],
              right: 1,
              why: '네 answers the question, 카페에서 gives the place, and 일 년 동안 gives the length. The first answer starts with no, and the third says “I want to.”',
            },
            {
              do: 'She asks 왜 지원했어요? You like meeting people',
              ask: 'Which answer gives a correct reason?',
              replies: ['사람들을 좋아하세요서 지원했어요', '사람들을 좋아했어서 지원했어요', '사람들을 좋아해서 지원했어요'],
              right: 2,
              why: 'The reason takes the bare stem plus 아서/어서: 좋아해서. A tense never goes inside it.',
            },
            {
              do: 'How long have you studied Korean? Six months',
              ask: 'Which answer is right?',
              replies: ['육 개월 동안 공부했어요', '여섯 개월 동안 공부했어요', '육 개월 때 공부했어요'],
              right: 0,
              why: '개월 takes the Sino-Korean numbers: 육 개월. 여섯 goes with 달 (여섯 달). 동안 says “for,” and 때 would say “when.”',
            },
            { do: 'Finish with a thank you', see: 'The manager nods and writes a note. 감사합니다 is the right close. She says you will hear back by the end of the week. You did the whole interview in Korean.' },
          ],
          record: 'Write your own five-sentence self-introduction in Korean, with one 동안 and one 적이 있어요.',
          after: 'Who you are, what you did, how long, why you want the job. That is a complete interview answer.',
        },
      },
      {
        check: {
          ask: 'How do you say “I studied Korean for a year”?',
          replies: ['한국어를 일 년 때 공부했어요', '한국어를 일 년 전에 공부했어요', '한국어를 일 년 동안 공부했어요'],
          right: 2,
          why: '동안 means “for a length of time.” 때 is “when,” and 전에 is “before” or “ago,” so neither says how long.',
        },
      },
      {
        check: {
          ask: 'Which sentence says “I have taught English”?',
          replies: ['영어를 가르친 적이 있어요', '영어를 가르치는 적이 있어요', '영어를 가르치기 전에 있어요'],
          right: 0,
          why: '가르치다 ends in a vowel, so -(으)ㄴ is ㄴ: 가르친 적이 있어요. The others are not forms of this pattern.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own thirty-second introduction in Korean, five lines: who you are, what you did, how long, experience, why.',
          example: '저는 ○○이에요. 작년에 졸업했어요. 한국어를 일 년 동안 공부했어요. 카페에서 일한 적이 있어요. 손님을 좋아해서 지원했어요.',
        },
      },
      tr('I have worked at a café', ['카페에서 일한 적이 있어요', '저는 카페에서 일한 적이 있어요', 'kapeeseo ilhan jeogi isseoyo', 'jeoneun kapeeseo ilhan jeogi isseoyo'], 'kapeeseo + ilhan jeogi + isseoyo'),
      tr('I studied Korean for a year', ['한국어를 일 년 동안 공부했어요', '일 년 동안 한국어를 공부했어요', 'hangugeoreul il nyeon dongan gongbuhaesseoyo', 'il nyeon dongan hangugeoreul gongbuhaesseoyo'], 'hangugeo + il nyeon dongan + gongbuhaesseoyo'),
      {
        listen: {
          text: '영어를 가르친 적이 있어요',
          ask: 'What experience does she have?',
          replies: ['She has studied English', 'She has taught English', 'She wants to teach English'],
          right: 1,
          why: '가르친 적이 있어요 is “have taught.” She has experience as a teacher, not a student.',
        },
      },
      { say: '잘했어요! You have a real introduction now, and it is true. Next: a return at a shop, where the story is a small complaint.' },
    ],
    recap: [
      'A thirty-second introduction has four parts: who you are, what you did, what experience you have and why you applied.',
      '동안 gives a length of time (일 년 동안), and 적이 있어요 gives experience (일한 적이 있어요).',
      'The reason takes -아서/어서 with no tense inside: 좋아해서 지원했어요.',
      'Be honest about your experience and level; the formal -습니다 style comes in KOR 302.',
    ],
    words: [
      { term: '자기소개 (jagisogae)', means: 'self-introduction', say: 'jah-gee-soh-geh' },
      { term: '면접 (myeonjeop)', means: 'job interview', say: 'myuhn-juhp' },
      { term: '이력서 (iryeokseo)', means: 'résumé', say: 'ee-ryuhk-suh' },
      { term: '경험 (gyeongheom)', means: 'experience', say: 'gyuhng-huhm' },
      { term: '졸업하다 (joreophada)', means: 'to graduate', say: 'joh-ruh-pah-dah' },
      { term: '아르바이트 (areubaiteu)', means: 'part-time job', say: 'ah-reu-bah-ee-teu' },
      { term: '가르치다 (gareuchida)', means: 'to teach', say: 'gah-reu-chee-dah' },
      { term: '지원하다 (jiwonhada)', means: 'to apply', say: 'jee-wuhn-hah-dah' },
      { term: '-동안 (-dongan)', means: 'for (a length of time)', say: 'dohng-ahn' },
      { term: '손님 (sonnim)', means: 'customer, guest', say: 'sohn-neem' },
    ],
    homework: {
      deed: 'Write and record a 30-second Korean self-introduction for a job',
      how: '1. Write five lines: who you are, what you studied or did, how long (동안), one experience (적이 있어요) and why you want a job (-아서/어서). 2. Check each ending against the rules. 3. Record it on your phone three times and keep the best. 4. Write three lines of your experience as a Korean résumé draft.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'kor201-12',
    title: 'On the Job: Returning a Purchase at a Shop',
    minutes: 14,
    goals: [
      'Tell a clerk what you bought, what is wrong and what you want, in that order',
      'Use 입어 봤어요, 작았어요 and 안 맞았어요 to say what you found',
      'Ask for an exchange or a refund politely with 바꿔 주세요 and 환불해 주세요',
    ],
    steps: [
      {
        say: 'Your case: you bought shoes in a Seoul shop yesterday, and they are too small. You are going back with the receipt and telling what happened.',
        board: {
          title: 'KOR 201 · On the Job · A return',
          lines: [
            '영수증   receipt',
            '교환   exchange',
            '환불   refund',
            '바꿔 주세요   please exchange it',
          ],
        },
      },
      { say: 'The clerk needs three facts: what you bought and when, what is wrong, and what you want. Say them in that order, and most returns take two minutes.' },
      {
        say: 'Fact one is what and when. The past tense does the work, and the receipt backs you up.',
        board: {
          title: 'Fact 1 · What and when',
          lines: [
            '어제 이 신발을 샀어요.   I bought these shoes yesterday.',
            '지난주에 샀어요.   I bought them last week.',
            '여기에서 샀어요.   I bought them here.',
            '영수증 여기 있어요.   Here is the receipt.',
          ],
        },
      },
      { say: 'Fact two is what is wrong. Use the past: 작았어요 (it was small), 컸어요 (it was big), 안 맞았어요 (it did not fit). Lesson five’s families are here.' },
      {
        say: '입어 봤어요 is “I tried it on.” That is your experience pattern from unit one, working in a shop. For shoes, use 신다: 신어 봤어요.',
        board: {
          title: 'Fact 2 · What is wrong',
          lines: [
            '집에서 신어 봤어요. 작았어요.',
            '사이즈가 안 맞았어요.   The size did not fit.',
            '색깔이 달랐어요.   The color was different.',
            '한 번도 안 신었어요.   I never wore them.',
          ],
        },
      },
      { say: 'Honesty matters here. Never return something you wore or used and call it unused. If you only tried it on at home, say so with 신어 봤어요.' },
      { say: 'Fact three is what you want. 바꿔 주세요 is “please exchange it.” 환불해 주세요 is “please give me a refund.” Add 다른 사이즈 for a different size.' },
      {
        say: 'Here is how a full request sounds. The size word comes first, then 걸로, “as one,” and then the polite request.',
        board: {
          title: 'Fact 3 · What you want',
          lines: [
            '한 사이즈 큰 걸로 바꿔 주세요.',
            '다른 색깔로 바꿔 주세요.',
            '환불해 주세요.',
            '카드로 샀어요.   I paid by card.',
          ],
        },
      },
      { say: 'If you do not know the shop’s rules, ask: 교환돼요? or 환불돼요? Those mean “can I exchange it?” and “can I get a refund?” Learn them as chunks.' },
      { say: 'Return rules differ by store, by country, and for online buying. Ask for the policy and do not argue. A clerk helps more when you are calm.' },
      { say: 'Bring three things: the receipt, the item with its tag if you can, and the card you paid with. Start with 저기요 or 안녕하세요, and end with 감사합니다.' },
      { say: 'You can also give the reason with a link: 작아서 바꾸고 싶어요. “It was too small, so I want to change it.” That is -아서 plus your -고 싶어요.' },
      { say: 'Order of a real return: greet, show the receipt, say what and when, say what is wrong, say what you want, thank. Say it once, clearly, and wait.' },
      { say: 'Let us practice at the dinner table, which tonight is the shop counter. Grandmother Bok plays the clerk, and she is sharp but fair.' },
      ph('어제 이 신발을 샀어요', 'eoje i sinbareul sasseoyo', 'uh-jeh ee sheen-bah-reul sah-ssuh-yoh', 'I bought these shoes yesterday'),
      ph('집에서 신어 봤어요', 'jibeseo sineo bwasseoyo', 'jee-beh-suh shee-nuh bwah-ssuh-yoh', 'I tried them on at home'),
      ph('한 사이즈 큰 걸로 바꿔 주세요', 'han saijeu keun geollo bakkwo juseyo', 'hahn sah-ee-jeu keun guhl-loh bah-kkwuh joo-seh-yoh', 'Please change to one size bigger'),
      ph('환불해 주세요', 'hwanbulhae juseyo', 'hwahn-bool-heh joo-seh-yoh', 'Please give me a refund'),
      sp('사이즈가 안 맞았어요', 'saijeuga an majasseoyo', 'sah-ee-jeu-gah ahn mah-jah-ssuh-yoh', 'The size did not fit'),
      sp('색깔이 달랐어요', 'saekkkari dallasseoyo', 'sehk-kkah-ree dahl-lah-ssuh-yoh', 'The color was different'),
      sp('카드로 샀어요', 'kadeuro sasseoyo', 'kah-deu-roh sah-ssuh-yoh', 'I paid by card'),
      {
        lab: {
          title: 'At the shop counter',
          at: 1,
          intro: 'Come to the dinner table, which is the shop counter for this lesson. Grandmother Bok is the clerk. Say your three facts to her.',
          steps: [
            {
              do: 'Bok asks 무슨 일이에요? Shoes, too small',
              ask: 'Which pair of sentences tells her what and what is wrong?',
              replies: ['어제 샀어요. 컸어요', '어제 샀어요. 작았어요', '내일 살 거예요. 작았어요'],
              right: 1,
              why: '샀어요 is past (bought), and 작았어요 is the past of 작다 (small). 컸어요 means big, and the third answer uses a future you have not learned.',
            },
            {
              do: 'She asks 입어 봤어요? You only tried them on',
              ask: 'Which answer is honest and correct?',
              replies: ['한 번도 안 신었어요', '신어 봤어요. 밖에서는 안 신었어요', '네, 많이 신었어요'],
              right: 1,
              why: '신어 봤어요 says you tried them on, and 밖에서는 안 신었어요 says not outside. “Never wore them even once” would be untrue, and “wore them a lot” would hurt your return.',
            },
            {
              do: 'She asks what you want',
              ask: 'Which sentence asks politely for one size bigger?',
              replies: ['한 사이즈 큰 걸로 바꿔 주세요', '한 사이즈 큰 걸로 바꿨어요', '한 사이즈 큰 걸로 바꿔요'],
              right: 0,
              why: '-아/어 주세요 is the polite “please do it for me.” 바꿨어요 says that you already changed it, and 바꿔요 is a plain statement.',
            },
            { do: 'Hand over the receipt and the shoes', see: 'Bok checks the receipt and the tag, nods, and brings the next size. “여기 있어요.” You say 감사합니다. Three facts, one calm voice, two minutes.' },
          ],
          record: 'Write a short return script for a real item you bought, in three sentences: what and when, what is wrong, what you want.',
          after: 'Say what you bought, what is wrong and what you want. That order works in any shop.',
        },
      },
      {
        check: {
          ask: 'Which sentence is the right way to say “It did not fit” in the past?',
          replies: ['안 맞아요', '안 맞았어요', '안 맞았고서'],
          right: 1,
          why: '안 맞았어요 is the plain past of “does not fit.” The first is present, and the third is not a sentence.',
        },
      },
      {
        check: {
          ask: 'You are not sure the store accepts returns. What can you ask?',
          replies: ['환불했어요?', '교환돼요?', '바꿨어요?'],
          right: 1,
          why: '교환돼요? means “can it be exchanged?” The other two are past tenses (“did you refund?” and “did you change?”), which do not ask about the rule.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three facts of a return in your own words, with one Korean sentence for each.',
          example: '무엇과 언제: 어제 샀어요. 문제: 작았어요. 원하는 것: 바꿔 주세요.',
        },
      },
      tr('I bought this yesterday', ['어제 이거 샀어요', '어제 이걸 샀어요', '어제 이것을 샀어요', 'eoje igeo sasseoyo', 'eoje igeol sasseoyo', 'eoje igeoseul sasseoyo'], 'eoje + igeo + sasseoyo'),
      tr('Please exchange it', ['바꿔 주세요', '교환해 주세요', 'bakkwo juseyo', 'gyohwanhae juseyo'], 'bakkwo + juseyo'),
      {
        listen: {
          text: '사이즈가 안 맞았어요',
          ask: 'What is wrong?',
          replies: ['The color is wrong', 'The size did not fit', 'It was broken'],
          right: 1,
          why: '사이즈 is “size,” and 안 맞았어요 is “did not fit.” The problem is the size.',
        },
      },
      { say: '정말 잘했어요! Unit three is done: you have now told a report, a symptom, an introduction and a complaint. Next you start your own project.' },
    ],
    recap: [
      'A return has three facts, in order: what you bought and when (샀어요), what is wrong (작았어요, 안 맞았어요), what you want (바꿔 주세요).',
      '입어 봤어요 or 신어 봤어요 says you tried it on; be honest about it.',
      '바꿔 주세요 asks for an exchange, 환불해 주세요 for a refund, and 교환돼요? asks if it is allowed.',
      'Stay calm and polite, bring the receipt, and ask the shop’s own rules instead of arguing.',
    ],
    words: [
      { term: '영수증 (yeongsujeung)', means: 'receipt', say: 'yuhng-soo-jeung' },
      { term: '교환 (gyohwan)', means: 'exchange', say: 'gyoh-hwahn' },
      { term: '환불 (hwanbul)', means: 'refund', say: 'hwahn-bool' },
      { term: '사이즈 (saijeu)', means: 'size', say: 'sah-ee-jeu' },
      { term: '신발 (sinbal)', means: 'shoes', say: 'sheen-bahl' },
      { term: '신다 (sinda)', means: 'to wear on the feet', say: 'sheen-dah' },
      { term: '색깔 (saekkkal)', means: 'color', say: 'sehk-kkahl' },
      { term: '바꾸다 (bakkuda)', means: 'to change, to swap', say: 'bah-kkoo-dah' },
      { term: '맞다 (matda)', means: 'to fit; to be right', say: 'maht-dah' },
      { term: '카드 (kadeu)', means: 'card', say: 'kah-deu' },
    ],
    homework: {
      deed: 'Write and record a Korean return script, and read a real return policy',
      how: '1. Choose a real thing you bought (or could buy). Write three Korean sentences: what and when, what is wrong, what you want, with 주세요. 2. Read the real return policy of any shop or website you use and note the time limit and what you must bring. 3. Record yourself saying the script calmly. 4. Put the policy facts and your script on one page.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'kor201-13',
    title: 'Your Project: Plan Your Korean Story',
    minutes: 14,
    goals: [
      'Choose one true, small story from your own life to tell in Korean',
      'Plan twelve lines, each with the pattern that will carry it',
      'Collect the ten words you need and check them in a dictionary',
    ],
    steps: [
      {
        say: 'For four lessons you build one thing and keep it: a one-page Korean story about something that really happened to you, and a recording of it.',
        board: {
          title: 'KOR 201 · Your Project · My Korean Story',
          lines: [
            '1 Plan it      2 Write it',
            '3 Check it     4 Show it',
            'One true story, twelve sentences',
            'A page and a recording to keep',
          ],
        },
      },
      { say: 'Why a story? It uses everything in this class: past, links, order words, experience. And people really ask: 무슨 일 있었어요? “What happened?”' },
      { say: 'Step one is choosing. Pick a true story, small and clear: a trip, a first time, a bad day, a meal. If it needs long explaining, pick a smaller one.' },
      { say: 'Check that it is safe to share. Leave out private details, addresses and anything you would not say in front of a class. 친구 is enough for a name.' },
      {
        say: 'Next comes a skeleton. Twelve lines is the right size: long enough to use every tool, and short enough to finish. Each pair of lines has a job.',
        board: {
          title: 'A twelve-line skeleton',
          lines: [
            '1–2   when, where, who · what you did before (전에)',
            '3–5   three events in order (-고, -아서, 후에)',
            '6–8   a problem (그런데) and its result (그래서)',
            '9–10   what happened next, and how it felt (어땠어요)',
            '11–12   an experience line (처음, 적이) and a close',
          ],
        },
      },
      { say: 'Write each line in English first, as one plain fact. Then decide which pattern carries it. Do not worry about the Korean yet. The pattern is the plan.' },
      {
        say: 'Here is part of a plan for a trip to Busan. See how every English line already has a verb in mind and a link to the next line.',
        board: {
          title: 'A sample plan (a trip)',
          lines: [
            '1 Last summer, Busan, with a friend  → 갔어요',
            '2 Before leaving: bought tickets  → 전에',
            '3 Arrived, then the sea  → 후에',
            '4 It rained  → 그런데',
            '5 Went back to the hotel early  → 그래서',
          ],
        },
      },
      { say: 'That is the secret of planning: writing then becomes fitting words into a frame, not staring at an empty page. Make your own frame the same way.' },
      {
        say: 'Step two is the word list. Write the ten words you need and look each up in a learner’s dictionary, like krdict. Check every verb’s ending.',
        board: {
          title: 'Your word list',
          lines: [
            'noun   with its particle: 표를, 바다에',
            'verb   dictionary form + past form',
            'family?   ㅡ, ㅂ, ㄷ, 르 or none',
            'ten words, no more',
          ],
        },
      },
      { say: 'Do not trust a machine translator for your words. It gives a rough meaning, but can get particles and politeness wrong. The dictionary is your check.' },
      { say: 'Set a date for each sitting: plan, draft, check, show. A project without dates fades. Write the four dates on your calendar now.' },
      { say: 'Expect to feel stuck at the draft. That is normal. If a sentence is too hard, make the idea smaller, as you do with a deed on the Quest Board.' },
      { say: 'Let us practice at the demonstration table. Professor Hwangbo has plan lines on cards, and you will match each to the pattern that carries it.' },
      ph('무슨 일 있었어요?', 'museun il isseosseoyo', 'moo-seun eel iss-uh-ssuh-yoh', 'What happened?'),
      ph('작년 여름에 친구랑 갔어요', 'jangnyeon yeoreume chingurang gasseoyo', 'jahng-nyuhn yuh-reu-meh chin-goo-rahng gah-ssuh-yoh', 'Last summer I went with a friend'),
      ph('가기 전에 표를 샀어요', 'gagi jeone pyoreul sasseoyo', 'gah-gee juh-neh pyoh-reul sah-ssuh-yoh', 'Before going I bought a ticket'),
      ph('그런데 비가 많이 왔어요', 'geureonde biga mani wasseoyo', 'geu-ruhn-deh bee-gah mah-nee wah-ssuh-yoh', 'But it rained a lot'),
      sp('생선구이를 처음 먹어 봤어요', 'saengseongu-ireul cheoeum meogeo bwasseoyo', 'sehng-suhn-goo-ee-reul chuh-eum muh-guh bwah-ssuh-yoh', 'I tried grilled fish for the first time'),
      sp('그래서 호텔에 일찍 돌아갔어요', 'geuraeseo hotere iljjik doragasseoyo', 'geu-reh-suh hoh-teh-reh eel-jjeek doh-rah-gah-ssuh-yoh', 'So I went back to the hotel early'),
      sp('정말 재미있었어요', 'jeongmal jaemiisseosseoyo', 'juhng-mahl jeh-mee-iss-uh-ssuh-yoh', 'It was really fun'),
      {
        lab: {
          title: 'Plan lines on cards',
          at: 0,
          intro: 'Come to the demonstration table. Professor Hwangbo has laid out plan lines on cards. Choose the pattern that carries each one.',
          steps: [
            {
              do: 'Card: “Before we left, I bought tickets.”',
              ask: 'Which tool carries “before”?',
              replies: ['-(으)ㄴ 후에', '-기 전에', '-(으)ㄹ 때'],
              right: 1,
              why: '-기 전에 means “before,” and it takes the bare verb: 가기 전에 표를 샀어요. 후에 is “after,” and 때 is “when.”',
            },
            {
              do: 'Card: “I tried grilled fish for the first time.”',
              ask: 'Which pattern says it?',
              replies: ['처음 먹어 봤어요', '처음 먹기 전에', '처음 먹은 후에'],
              right: 0,
              why: '처음 plus -아/어 봤어요 is “I tried it for the first time.” The other two are time words, not experience.',
            },
            {
              do: 'Card: “It rained. But we still went to the beach.”',
              ask: 'Which link starts the second sentence?',
              replies: ['그래서', '그리고', '그런데'],
              right: 2,
              why: 'Going anyway is against what you would expect, so 그런데 is the link. 그래서 would mean the rain caused the trip.',
            },
            { do: 'Lay the three cards in order', see: 'The professor smiles. “A plan with patterns on it is a story half written. Now you only need the words.”' },
          ],
          record: 'Write your twelve-line plan in English with a pattern next to each line.',
          after: 'Each line has a job and a tool. That is a plan you can write from.',
        },
      },
      {
        check: {
          ask: 'Which story is the best size for this project?',
          replies: ['My whole life in Korea', 'A weekend trip that had one surprise', 'Everything I did last year'],
          right: 1,
          why: 'A small, clear story fits twelve lines and uses a turn like 그런데. The other two are too big to finish.',
        },
      },
      {
        check: {
          ask: 'Why write each plan line in English first?',
          replies: ['To avoid learning Korean', 'To save paper', 'So the pattern is chosen before the words'],
          right: 2,
          why: 'Choosing the pattern first turns writing into fitting words into a frame, which is much easier than a blank page.',
        },
      },
      {
        check: {
          ask: 'You meet a word you do not know. What is the best check?',
          replies: ['Look it up in a learner’s dictionary and check the verb form', 'Trust a machine translation completely', 'Skip the word forever'],
          right: 0,
          why: 'A dictionary shows the meaning and the forms. Machine translators are fine for a rough idea but can get particles and politeness wrong.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write which story you chose and the first four lines of your plan, in your own words.',
          example: 'A trip to Busan. 1: went with a friend (갔어요). 2: bought tickets before (전에). 3: arrived, then the sea (후에). 4: it rained (그런데).',
        },
      },
      tr('What happened?', ['무슨 일 있었어요', '무슨 일이 있었어요', 'museun il isseosseoyo', 'museun iri isseosseoyo'], 'museun il + isseosseoyo'),
      tr('Last summer I went to Busan with a friend', ['작년 여름에 친구랑 부산에 갔어요', '작년 여름에 부산에 친구랑 갔어요', '작년 여름에 친구하고 부산에 갔어요', 'jangnyeon yeoreume chingurang busane gasseoyo', 'jangnyeon yeoreume chinguhago busane gasseoyo'], 'jangnyeon yeoreume + chingurang + busane + gasseoyo'),
      {
        listen: {
          text: '가기 전에 표를 샀어요',
          ask: 'What did she do before going?',
          replies: ['She called a friend', 'She ate lunch', 'She bought a ticket'],
          right: 2,
          why: '가기 전에 is “before going,” and 표를 샀어요 is “I bought a ticket.”',
        },
      },
      { say: '잘했어요! You have a story, a plan and a word list. Your homework is that plan, done in real life. Next time you turn it into Korean sentences.' },
    ],
    recap: [
      'The project is one true story in Korean: a one-page text of about twelve sentences and a recording.',
      'Plan twelve lines in English first, and put a pattern beside each one (전에, 후에, 그런데, 그래서, 봤어요).',
      'Collect about ten words, look each up in a learner’s dictionary, and check the verb families.',
      'Set a date for each of the four sittings, and keep the story small and safe to share.',
    ],
    words: [
      { term: '계획 (gyehoek)', means: 'plan', say: 'gyeh-hwehk' },
      { term: '이야기 (iyagi)', means: 'story, talk', say: 'ee-yah-gee' },
      { term: '무슨 일 (museun il)', means: 'what matter, what happened', say: 'moo-seun eel' },
      { term: '단어 (daneo)', means: 'word, vocabulary item', say: 'dah-nuh' },
      { term: '사전 (sajeon)', means: 'dictionary', say: 'sah-juhn' },
      { term: '문장 (munjang)', means: 'sentence', say: 'moon-jahng' },
      { term: '부산 (busan)', means: 'Busan, a port city', say: 'boo-sahn' },
      { term: '표 (pyo)', means: 'ticket', say: 'pyoh' },
      { term: '도착하다 (dochakada)', means: 'to arrive', say: 'doh-chah-kah-dah' },
      { term: '돌아가다 (doragada)', means: 'to go back', say: 'doh-rah-gah-dah' },
    ],
    homework: {
      deed: 'Choose a true story and write a 12-line plan with a pattern per line',
      how: '1. Pick a small true story from your own life (a trip, a first time, a bad day). 2. Write twelve lines in English, one plain fact each, using the skeleton from the lesson. 3. Beside each line write the pattern that will carry it. 4. Look up ten words in a learner’s dictionary and write each with its past form. 5. Write four dates on your calendar for the four sittings.',
      link: 'https://krdict.korean.go.kr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'kor201-14',
    title: 'Your Project: Write the First Draft',
    minutes: 14,
    goals: [
      'Turn your plan into short Korean sentences in one steady style',
      'Check every noun’s particle before its verb',
      'Draft all twelve lines, with gaps marked, not guessed',
    ],
    steps: [
      {
        say: 'Today your plan becomes Korean. Write fast and plainly. A first draft is allowed to be ugly, because the next lesson is for fixing it.',
        board: {
          title: 'KOR 201 · Your Project · The draft',
          lines: [
            'One idea, one sentence',
            'One style: all 요 endings',
            'Check every particle',
            'Mark the pattern you used',
          ],
        },
      },
      { say: 'Rule one: one idea a sentence. Short sentences are easier to get right, and they are how people tell stories out loud in Korean.' },
      { say: 'Rule two: keep one style. Every ending is the polite 요 style. Do not mix in the written -다 style, like 갔다, which is for books and KOR 301.' },
      { say: 'Rule three: the subject is optional. Korean drops 저는 when it is clear. 작년에 부산에 갔어요 needs no 저는, and dropping it makes your story sound natural.' },
      {
        say: 'Rule four: check every noun’s particle before its verb. Ask what the noun is doing in the sentence, then choose the little word that says so.',
        board: {
          title: 'Particle check',
          lines: [
            '은/는   topic: 저는, 오늘은',
            '이/가   new subject: 비가 왔어요',
            '을/를   object: 표를 샀어요',
            '에 · 에서   to, and where an action happens',
          ],
        },
      },
      { say: '에 marks a place you go to or a time: 부산에 갔어요. 에서 marks the place where you do something: 바다에서 먹었어요. This pair causes the most draft mistakes.' },
      {
        say: 'Here is the first half of a sample draft of the Busan trip. Find the pattern in each line as you read, one tool a line.',
        board: {
          title: 'A sample draft · part 1',
          lines: [
            '작년 여름에 친구랑 부산에 갔어요.',
            '가기 전에 기차표를 샀어요.',
            '부산에 도착한 후에 먼저 바다에 갔어요.',
            '바다에서 사진을 찍고 점심을 먹었어요.',
            '생선구이를 처음 먹어 봤어요.',
          ],
        },
      },
      { say: 'Line two has 전에, line three has 후에, line four has -고, and line five has 봤어요. Every line carries a pattern from the plan, and none is long.' },
      {
        say: 'Now the second half. The story turns at 그런데, settles at 그래서, and ends with a feeling and a wish. A story needs a turn, and yours should have one too.',
        board: {
          title: 'A sample draft · part 2',
          lines: [
            '그런데 비가 많이 왔어요.',
            '그래서 호텔에 일찍 돌아갔어요.',
            '호텔에서 한국 드라마를 봤어요.',
            '다음 날은 날씨가 좋았어요.',
            '시장에서 어묵을 먹어 봤어요. 정말 맛있었어요.',
          ],
        },
      },
      { say: 'The last line of the sample is 부산에 또 가고 싶어요. “I want to go to Busan again.” A wish is a good ending: it tells the reader how the story felt.' },
      { say: 'Do not guess a word you do not know. Circle the gap, write the English, and move on. Fill gaps from the dictionary afterward, so you keep your flow.' },
      { say: 'Do not paste a machine translation of your plan. You will not learn from it, and it often gets the style wrong. Write your own Korean.' },
      { say: 'Every three lines, ask whether one needs a link or a time word. A story of only plain past sentences is flat. A link now and then gives it shape.' },
      { say: 'Let us practice at the comics shelf. Minji has a first draft of her own, with problems, and wants your eye on it. You will see how drafts get fixed.' },
      ph('작년 여름에 친구랑 부산에 갔어요', '', 'jahng-nyuhn yuh-reu-meh chin-goo-rahng boo-sah-neh gah-ssuh-yoh', 'Last summer I went to Busan with a friend'),
      ph('부산에 도착한 후에 바다에 갔어요', 'busane dochakan hue badae gasseoyo', 'boo-sah-neh doh-chah-kahn hoo-eh bah-dah-eh gah-ssuh-yoh', 'After arriving in Busan I went to the sea'),
      ph('바다에서 사진을 찍고 점심을 먹었어요', '', 'bah-dah-eh-suh sah-jee-neul jjeek-goh juhm-shee-meul muh-guh-ssuh-yoh', 'At the sea I took photos and ate lunch'),
      ph('생선구이를 처음 먹어 봤어요', 'saengseongu-ireul cheoeum meogeo bwasseoyo', 'sehng-suhn-goo-ee-reul chuh-eum muh-guh bwah-ssuh-yoh', 'I tried grilled fish for the first time'),
      sp('다음 날은 날씨가 좋았어요', 'daeum nareun nalssiga joasseoyo', 'dah-eum nah-reun nahl-ssee-gah joh-ah-ssuh-yoh', 'The next day the weather was good'),
      sp('시장에서 어묵을 먹어 봤어요', 'sijangeseo eomugeul meogeo bwasseoyo', 'shee-jahng-eh-suh uh-moo-geul muh-guh bwah-ssuh-yoh', 'I tried fish cake at the market'),
      sp('부산에 또 가고 싶어요', 'busane tto gago sipeoyo', 'boo-sah-neh ttoh gah-goh shee-puh-yoh', 'I want to go to Busan again'),
      {
        lab: {
          title: 'Minji’s first draft',
          at: 2,
          intro: 'Minji spread her first draft out on the shelf. She says it has three kinds of mistakes. Help her fix them, one line at a time.',
          steps: [
            {
              do: 'Line one: she wrote 바다가 갔어요 for “I went to the sea”',
              ask: 'Which line fixes the particle?',
              replies: ['바다를 갔어요', '바다에 갔어요', '바다에서 갔어요'],
              right: 1,
              why: '에 marks the place you go to. 가 would make the sea the one that went, and 에서 is for where an action happens.',
            },
            {
              do: 'Line two: 맛있었어요. 그리고 비쌌다.',
              ask: 'What is wrong?',
              replies: ['It mixes the 요 style with the -다 style', 'The word 그리고 is wrong', 'The past tense is wrong'],
              right: 0,
              why: '맛있었어요 is polite 요 style and 비쌌다 is the written -다 style. Keep one style: 비쌌어요.',
            },
            {
              do: 'Line three: she wrote 비가 온 전에 호텔에 갔어요',
              ask: 'Which line is built correctly?',
              replies: ['비가 온 전에 호텔에 갔어요', '비가 왔기 전에 호텔에 갔어요', '비가 오기 전에 호텔에 갔어요'],
              right: 2,
              why: '-기 전에 takes the bare verb: 오기 전에. A past form like 온 or 왔기 does not belong in front of 전에.',
            },
            { do: 'Read the repaired draft aloud', see: 'Minji nods. “Particles, style, tense. Those are most of a draft’s mistakes. Now you know where to look in yours.”' },
          ],
          record: 'Write which of the three mistakes you are most likely to make, and why.',
          after: 'Particles, style and tense: check those three and your draft improves a lot.',
        },
      },
      {
        check: {
          ask: 'You do not know a word while drafting. What do you do?',
          replies: ['Guess a Korean-looking word', 'Circle the gap, write the English, and look it up afterward', 'Delete the sentence'],
          right: 1,
          why: 'A marked gap keeps your flow, and a dictionary check later gives the true word. Guessing puts a mistake into your page.',
        },
      },
      {
        check: {
          ask: 'Which sentence marks the place you went to correctly?',
          replies: ['부산에 갔어요', '부산이 갔어요', '부산에서 갔어요'],
          right: 0,
          why: '에 marks a destination. 에서 marks where an action happens, and 이 would make Busan the one who went.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words how you choose between 에 and 에서 in a sentence.',
          look: ['place', 'go', 'action', 'do', 'at'],
          model: '에 goes with the place you go to (부산에 갔어요) or a time. 에서 goes with the place where you do an action (바다에서 먹었어요).',
        },
      },
      tr('I took photos at the sea and ate lunch', ['바다에서 사진을 찍고 점심을 먹었어요', '바다에서 사진 찍고 점심 먹었어요', 'badaeseo sajineul jjikgo jeomsimeul meogeosseoyo'], 'badaeseo + sajineul jjikgo + jeomsimeul meogeosseoyo'),
      tr('The next day the weather was good', ['다음 날은 날씨가 좋았어요', '다음 날 날씨가 좋았어요', 'daeum nareun nalssiga joasseoyo', 'daeum nal nalssiga joasseoyo'], 'daeum nal + nalssiga + joasseoyo'),
      {
        listen: {
          text: '시장에서 어묵을 먹어 봤어요',
          ask: 'What did she try?',
          replies: ['Grilled fish at the sea', 'Fish cake at a market', 'Rice at home'],
          right: 1,
          why: '시장에서 is “at the market” and 어묵을 먹어 봤어요 is “I tried fish cake.”',
        },
      },
      { say: '잘했어요! Your homework is the whole draft. Remember: short sentences, one style, particles checked, gaps marked. Next time we check and improve it.' },
    ],
    recap: [
      'Draft in short sentences, one idea each, all in the polite 요 style (no mixing in the written -다 style).',
      'The subject is optional; check each noun’s particle: 을/를 for the object, 에 for where you go, 에서 for where you act.',
      'Mark unknown words as gaps and fill them from a dictionary afterward instead of guessing.',
      'Give the story a turn (그런데), a result (그래서) and an ending with a feeling or a wish.',
    ],
    words: [
      { term: '초안 (choan)', means: 'first draft', say: 'choh-ahn' },
      { term: '조사 (josa)', means: 'particle (grammar)', say: 'joh-sah' },
      { term: '바다 (bada)', means: 'sea', say: 'bah-dah' },
      { term: '사진을 찍다 (sajineul jjikda)', means: 'to take a photo', say: 'sah-jee-neul jjeek-dah' },
      { term: '생선구이 (saengseonguii)', means: 'grilled fish', say: 'sehng-suhn-goo-ee' },
      { term: '시장 (sijang)', means: 'market', say: 'shee-jahng' },
      { term: '어묵 (eomuk)', means: 'fish cake', say: 'uh-mook' },
      { term: '다음 날 (daeum nal)', means: 'the next day', say: 'dah-eum nahl' },
      { term: '드라마 (deurama)', means: 'TV drama', say: 'deu-rah-mah' },
      { term: '호텔 (hotel)', means: 'hotel', say: 'hoh-tel' },
    ],
    homework: {
      deed: 'Write your full 12-line Korean draft from your plan',
      how: '1. Open your plan from last time. 2. Write twelve Korean sentences, one per plan line, in the polite 요 style. 3. Circle any word you could not write and put the English beside it. 4. Beside each noun check its particle. 5. Fill the gaps from a learner’s dictionary. Keep the page: you will check it next time.',
      link: 'https://krdict.korean.go.kr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'kor201-15',
    title: 'Your Project: Check and Improve It',
    minutes: 14,
    goals: [
      'Check your draft in four passes: endings, links, sound and a reader',
      'Ask a person for a review in Korean',
      'Improve one weak line and write down your top three mistakes',
    ],
    steps: [
      {
        say: 'A draft gets good in passes, one thing at a time. If you look for everything at once you see nothing. Today you make four passes over your page.',
        board: {
          title: 'KOR 201 · Your Project · Check it',
          lines: [
            'Pass 1: the endings',
            'Pass 2: the links and the order words',
            'Pass 3: the sound',
            'Pass 4: a real reader',
          ],
        },
      },
      { say: 'Pass one is endings. Underline every verb. Is it past where it should be? Check the four families from lesson five: 춥었어요 and 듣었어요 hide in many drafts.' },
      {
        say: 'Here is the checklist for pass one. If a form looks odd, name the family and rebuild it from the rule, not from memory.',
        board: {
          title: 'Pass 1 · Tricky endings',
          lines: [
            '아팠어요, 바빴어요   ㅡ verbs: drop the ㅡ',
            '추웠어요, 어려웠어요   ㅂ verbs: 우 + 었',
            '들었어요, 걸었어요   ㄷ verbs: ㄷ becomes ㄹ',
            '몰랐어요, 불렀어요   르 verbs: double the ㄹ',
          ],
        },
      },
      { say: 'Pass two is links. Circle every -고, -아서/어서, 그래서 and 그런데. Is a tense inside one, or a command after it? Does each match how its events relate?' },
      {
        say: 'Check the order words in the same pass. Mark each one with a tick when it is right, and fix it when it is not.',
        board: {
          title: 'Pass 2 · Links and order',
          lines: [
            '-아서/어서   no tense inside, no command after',
            '-기 전에   a bare verb before 전에',
            '-(으)ㄴ 후에   ㄴ or 은; ㄹ stems drop the ㄹ',
            '-(으)ㄹ 때   ㄹ or 을; past: 았/었을 때',
          ],
        },
      },
      { say: 'Pass three is sound. Read the page aloud, slowly, and record it. Where you stumble, the sentence is too long or an ending is wrong. Cut it in two.' },
      { say: 'Pass four is a real person. Ask a Korean speaker, a tutor or a language partner to read it. Be specific, so it is easy to say yes: 틀린 곳을 고쳐 주세요.' },
      {
        say: 'These are the requests that get good help. Short, polite, and each asks for one thing. Learn them as chunks, and add 감사합니다 at the end.',
        board: {
          title: 'Asking for a review',
          lines: [
            '이 글을 봐 주세요.   Please look at this.',
            '틀린 곳을 고쳐 주세요.   Please fix the mistakes.',
            '이 문장이 자연스러워요?   Does this sound natural?',
            '다시 한번 말해 주세요.   Please say it once more.',
          ],
        },
      },
      { say: 'Ask for what you need. “Does this sound natural?” teaches more than “is it good?” And thank the reader, even if the page comes back covered in marks.' },
      { say: 'Machine tools and AI can check a sentence fast. Use them to find what to look at, not to rewrite your story. If a tool changes a line, ask why.' },
      { say: 'Keep an error list. After the review, write your top three mistakes on a card. Most learners repeat the same few, so fixing those helps everything.' },
      { say: 'Improve as well as correct. Add one detail to your weakest line: when, with whom, or how it felt. A detail is what makes a reader see your story.' },
      { say: 'Let us practice at the comics shelf. Minji has a paragraph marked for each pass, and you apply the checklist to it in order, one pass at a time.' },
      ph('틀린 곳을 고쳐 주세요', 'teullin goseul gochyeo juseyo', 'teul-leen goh-seul goh-chyuh joo-seh-yoh', 'Please fix the mistakes'),
      ph('이 글을 봐 주세요', 'i geureul bwa juseyo', 'ee geu-reul bwah joo-seh-yoh', 'Please look at this writing'),
      ph('이 문장이 자연스러워요?', 'i munjangi jayeonseureowoyo', 'ee moon-jahng-ee jah-yuhn-seu-ruh-wuh-yoh', 'Does this sentence sound natural?'),
      ph('다시 한번 말해 주세요', 'dasi hanbeon malhae juseyo', 'dah-shee hahn-buhn mahl-heh joo-seh-yoh', 'Please say it once more'),
      sp('천천히 읽었어요', 'cheoncheonhi ilgeosseoyo', 'chuhn-chuhn-hee eel-guh-ssuh-yoh', 'I read it slowly'),
      sp('녹음했어요', 'nogeumhaesseoyo', 'noh-geum-heh-ssuh-yoh', 'I recorded it'),
      sp('틀린 곳을 고쳤어요', 'teullin goseul gochyeosseoyo', 'teul-leen goh-seul goh-chyuh-ssuh-yoh', 'I fixed the mistakes'),
      {
        lab: {
          title: 'Minji marks a paragraph',
          at: 2,
          intro: 'Minji has a short paragraph with a mistake for each pass. Walk over to the shelf and work through the passes with her, in order.',
          steps: [
            {
              do: 'Pass one: she wrote 어제 정말 춥었어요',
              ask: 'Which line fixes the ending?',
              replies: ['어제 정말 춥았어요', '어제 정말 추었어요', '어제 정말 추웠어요'],
              right: 2,
              why: '춥다 is a ㅂ verb: the ㅂ turns into 우 and the ending is 었, giving 추웠어요.',
            },
            {
              do: 'Pass two: she wrote 피곤했어서 일찍 잤어요',
              ask: 'Which line fixes the link?',
              replies: ['피곤하서 일찍 잤어요', '피곤해서 일찍 잤어요', '피곤했고서 일찍 잤어요'],
              right: 1,
              why: 'No tense goes inside -아서/어서. 피곤하다 becomes 피곤해서, and the tense stays on 잤어요.',
            },
            {
              do: 'Pass three: one sentence with five links in a row',
              ask: 'What should she do?',
              replies: ['Cut it into two or three sentences', 'Read it faster', 'Add another link'],
              right: 0,
              why: 'If you stumble reading aloud, the sentence is too long. Short sentences are easier to say and to get right.',
            },
            { do: 'Pass four: ask her to read yours', see: 'Minji reads your page, marks one particle and says 이 문장이 정말 자연스러워요. She hands it back with a smile. A real reader finds what you could not.' },
          ],
          record: 'Write the one mistake in your own draft you were surprised by.',
          after: 'Four passes, one thing each: that is how a draft becomes a finished page.',
        },
      },
      {
        check: {
          ask: 'In pass one you find 듣었어요. What is the right form?',
          replies: ['듣았어요', '들었어요', '들았어요'],
          right: 1,
          why: '듣다 is a ㄷ verb: the ㄷ turns into ㄹ, and the vowel before it, ㅡ, takes 었: 들었어요.',
        },
      },
      {
        check: {
          ask: 'Which request to a reader is specific and polite?',
          replies: ['다 했어요', '좋아요?', '틀린 곳을 고쳐 주세요'],
          right: 2,
          why: '틀린 곳을 고쳐 주세요 asks for one clear thing, politely. The others are a statement and a vague question.',
        },
      },
      {
        check: {
          ask: 'Why keep an error list of your top three mistakes?',
          replies: ['Most learners repeat the same few mistakes, so fixing them helps most', 'Lists are required by teachers', 'To feel bad about errors'],
          right: 0,
          why: 'A few mistakes cause most errors. Knowing yours lets you check for them first every time you write.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your top three mistakes so far, or the three you are most likely to make, and the rule that fixes each.',
          example: '1) ㅂ verbs: 추웠어요, not 춥었어요. 2) No tense in -아서. 3) 에 for where I go, 에서 for where I act.',
        },
      },
      tr('Please fix the mistakes', ['틀린 곳을 고쳐 주세요', '틀린 데를 고쳐 주세요', '틀린 부분을 고쳐 주세요', 'teullin goseul gochyeo juseyo', 'teullin dereul gochyeo juseyo', 'teullin bubuneul gochyeo juseyo'], 'teullin goseul + gochyeo + juseyo'),
      tr('I recorded it and listened', ['녹음하고 들었어요', '녹음했어요. 들었어요', 'nogeumhago deureosseoyo'], 'nogeumhago + deureosseoyo'),
      {
        listen: {
          text: '틀린 곳을 고쳤어요',
          ask: 'What did he do?',
          replies: ['He made mistakes', 'He found mistakes', 'He fixed the mistakes'],
          right: 2,
          why: '고쳤어요 is the past of 고치다, “to fix.” He corrected what was wrong.',
        },
      },
      { say: '잘했어요! You have checked your page four ways, and you know your own top three mistakes. Next time you finish, record and show it, and put it to work.' },
    ],
    recap: [
      'Check in four passes: endings (the four families), links and order words, the sound read aloud, and a real reader.',
      'Ask a person with chunks like 틀린 곳을 고쳐 주세요 and 이 문장이 자연스러워요?, and thank them.',
      'Use machine tools to find what to look at, not to rewrite your story.',
      'Improve as well as correct: add one detail to the weakest line, and keep a card of your top three mistakes.',
    ],
    words: [
      { term: '고치다 (gochida)', means: 'to fix, to correct', say: 'goh-chee-dah' },
      { term: '틀리다 (teullida)', means: 'to be wrong', say: 'teul-lee-dah' },
      { term: '곳 (got)', means: 'place, spot', say: 'goht' },
      { term: '글 (geul)', means: 'writing, text', say: 'geul' },
      { term: '자연스럽다 (jayeonseureopda)', means: 'to be natural', say: 'jah-yuhn-seu-ruhp-dah' },
      { term: '읽다 (ikda)', means: 'to read', say: 'eek-dah' },
      { term: '녹음하다 (nogeumhada)', means: 'to record (sound)', say: 'noh-geum-hah-dah' },
      { term: '천천히 (cheoncheonhi)', means: 'slowly', say: 'chuhn-chuhn-hee' },
      { term: '다시 (dasi)', means: 'again, once more', say: 'dah-shee' },
      { term: '부탁하다 (butakada)', means: 'to ask a favor', say: 'boo-tah-kah-dah' },
    ],
    homework: {
      deed: 'Check your draft in four passes and fix it into version two',
      how: '1. Pass 1: underline every verb and check each ending against the four families. 2. Pass 2: circle every link and order word and check them against the rules. 3. Pass 3: read it aloud and record it; cut any sentence you stumble on. 4. Pass 4: ask a Korean speaker, tutor or language partner (or check every word in a dictionary if you have none) with 틀린 곳을 고쳐 주세요. 5. Save the corrected version as version two, add one detail, and write your top three mistakes on a card.',
      link: 'https://krdict.korean.go.kr',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'kor201-16',
    title: 'Your Project: Finish, Show and Put It to Work',
    minutes: 14,
    goals: [
      'Finish the page and record a one-minute telling of your story',
      'Show it to a real person and describe it honestly on a résumé',
      'Choose what to learn and practice next',
    ],
    steps: [
      {
        say: 'Today you finish. A project is done when someone else has seen it. You will polish, record, show, and write one honest résumé or portfolio line.',
        board: {
          title: 'KOR 201 · Your Project · Show it',
          lines: [
            'A final, corrected page',
            'A recording of about a minute',
            'One real reader',
            'One honest line for a résumé',
          ],
        },
      },
      { say: 'Polish: read the corrected page once more. Then add a title, the date and your name. A page with a title and a date looks finished, because it is.' },
      { say: 'Record: tell the story in about a minute. First read it, then tell it from your outline with a glance at notes. Telling it is the real skill.' },
      { say: 'Speak in short breaths: one sentence, a pause, the next. Listen back once. You do not need to sound like a native speaker, only clear and in order.' },
      { say: 'Show it. Send the page and recording to one person: a Korean speaker, a fellow learner, a tutor or an exchange partner. One real reader counts.' },
      {
        say: 'This is what you now own. Keep all of it in one folder, with the dates. Together it is a small portfolio, and it proves more than a claim does.',
        board: {
          title: 'Your finished project',
          lines: [
            'A one-page story, twelve sentences or more',
            'A recording of about a minute',
            'Your first draft and your corrected version',
            'Your top-three-mistakes card',
          ],
        },
      },
      {
        say: 'Now name it honestly. A true, small claim with proof beats a big claim with none. These lines say what you did, and you can show the work behind each.',
        board: {
          title: 'Naming it honestly',
          lines: [
            'Korean: elementary (self-study)',
            'Wrote and recorded a one-page story in Korean',
            'Can narrate past events and describe experiences',
            'Proof on request: the page and the recording',
          ],
        },
      },
      { say: 'Keep the claim honest. Do not write “fluent.” Say what you can do and have the page ready. If asked for a sentence, you will be able to give one.' },
      { say: 'The official test is TOPIK, levels 1 to 6. A story project is not a level. If a school or employer wants proof of level, TOPIK is the real one.' },
      { say: 'In an interview, say it in two sentences: what you made and what you learned. Then be ready to read a line or two aloud, as you practiced.' },
      {
        say: 'Here is that answer in Korean: a past tense, a length of time with 동안, and an experience pattern. Make it yours with your real facts.',
        board: {
          title: 'The interview line in Korean',
          lines: [
            '여행 이야기를 한국어로 썼어요.',
            '일 분 동안 녹음했어요.',
            '한국어로 말해 본 적이 있어요.',
            '그런데 처음에는 조금 어려웠어요.',
          ],
        },
      },
      { say: 'What next? KOR 202 gives you plans, opinions and “if”: what you will do and what you think, the other half of every conversation.' },
      { say: 'Keep a small habit: write three Korean sentences a day about something that really happened. A diary page is this project again, one day at a time.' },
      { say: 'Let us practice a showing at the dinner table. Grandmother Bok has read your page and has questions, just as a real reader would. Answer her.' },
      ph('한국어로 이야기를 썼어요', 'hangugeoro iyagireul sseosseoyo', 'hahn-goo-guh-roh ee-yah-gee-reul sseo-ssuh-yoh', 'I wrote a story in Korean'),
      ph('일 분 동안 녹음했어요', 'il bun dongan nogeumhaesseoyo', 'eel boon dohng-ahn noh-geum-heh-ssuh-yoh', 'I recorded for one minute'),
      ph('친구한테 보냈어요', 'chinguhante bonaesseoyo', 'chin-goo-hahn-teh boh-neh-ssuh-yoh', 'I sent it to a friend'),
      ph('또 쓰고 싶어요', 'tto sseugo sipeoyo', 'ttoh sseu-goh shee-puh-yoh', 'I want to write again'),
      sp('한국어로 말해 본 적이 있어요', 'hangugeoro malhae bon jeogi isseoyo', 'hahn-goo-guh-roh mahl-heh bohn juh-gee iss-uh-yoh', 'I have spoken in Korean'),
      sp('조금 어려웠어요', 'jogeum eoryeowosseoyo', 'joh-geum uh-ryuh-wuh-ssuh-yoh', 'It was a little hard'),
      sp('정말 재미있었어요', 'jeongmal jaemiisseosseoyo', 'juhng-mahl jeh-mee-iss-uh-ssuh-yoh', 'It was really fun'),
      {
        lab: {
          title: 'Grandmother Bok reads your page',
          at: 1,
          intro: 'Come to the dinner table. Grandmother Bok has your page in her hands and wants to ask about your story. She asks, and you answer.',
          steps: [
            {
              do: 'Bok asks 누구랑 갔어요? You went with a friend',
              ask: 'Which answer is right?',
              replies: ['친구가 갔어요', '친구랑 갔어요', '친구랑 갈 때'],
              right: 1,
              why: '랑 means “with.” 친구가 would make the friend the one who went, and 갈 때 is “when I go,” not an answer.',
            },
            {
              do: 'Bok asks 어땠어요? You loved the fish cake',
              ask: 'Which answer says “It was really delicious”?',
              replies: ['정말 맛있었어요', '정말 맛있어요서', '정말 맛있었아서'],
              right: 0,
              why: '맛있었어요 is the past of 맛있다, and 정말 is “really.” The other two are not words.',
            },
            {
              do: 'Bok asks whether you have gone back since',
              ask: 'Which answer is right if you have not?',
              replies: ['아직 안 갔어서', '아직 간 적이 있어요', '아직 안 가 봤어요'],
              right: 2,
              why: '아직 안 가 봤어요 is “not yet.” 간 적이 있어요 says you have gone, and the first one puts a tense inside a link.',
            },
            { do: 'Take the page back', see: 'Bok reads one line aloud, slowly, and nods. “잘 썼어요.” Then she folds the page and says to keep it. A page someone has read is a finished page.' },
          ],
          record: 'Write the two-sentence interview line about this project in Korean, with your real facts.',
          after: 'You made something, showed it and can name it honestly. That is a finished project.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest for someone who finished this project?',
          replies: ['Native-level Korean', 'Korean: elementary (self-study); wrote and recorded a one-page story', 'Fluent in Korean'],
          right: 1,
          why: 'It says the real level and names work you can show. “Fluent” and “native-level” would not survive one question from a Korean speaker.',
        },
      },
      {
        check: {
          ask: 'When is a project like this really finished?',
          replies: ['When you plan to share it someday', 'When you stop thinking about it', 'When a real reader has seen the page and heard the recording'],
          right: 2,
          why: 'A real reader turns practice into a finished piece of work, and gives you something to improve next time.',
        },
      },
      {
        check: {
          ask: 'An employer asks for proof of your Korean level. What is the official option?',
          replies: ['The TOPIK exam', 'A single class page', 'A phrasebook'],
          right: 0,
          why: 'TOPIK is the official Korean proficiency test, with levels 1 to 6. A project page shows ability but is not a level.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Say in two sentences how you would describe this project in an interview: what you made and what you learned.',
          look: ['wrote', 'recorded', 'story', 'Korean', 'learned'],
          model: 'I wrote a one-page story in Korean about a real trip and recorded myself telling it. The hardest part was choosing the right links and checking my verb endings.',
        },
      },
      tr('I wrote a story in Korean', ['한국어로 이야기를 썼어요', '한국어로 이야기를 썼어요', 'hangugeoro iyagireul sseosseoyo'], 'hangugeoro + iyagireul + sseosseoyo'),
      tr('I sent it to a friend', ['친구한테 보냈어요', '친구에게 보냈어요', '친구한테 그걸 보냈어요', 'chinguhante bonaesseoyo', 'chinguege bonaesseoyo'], 'chingu + hante + bonaesseoyo'),
      {
        listen: {
          text: '일 분 동안 녹음했어요',
          ask: 'How long did he record?',
          replies: ['One hour', 'One minute', 'One day'],
          right: 1,
          why: '일 분 is “one minute,” and 동안 means “for.” He recorded for one minute.',
        },
      },
      { say: '정말 잘했어요! KOR 201 is done. You can tell what happened, join it into a story, order it in time, and say what you have lived. Next, look ahead.' },
    ],
    recap: [
      'Finish by polishing the page, recording about a minute, and showing both to one real reader.',
      'Name the project honestly on a résumé: your real level, what you wrote and recorded, and proof on request.',
      'TOPIK is the official test of level; a project shows ability but is not a level.',
      'Keep growing with small habits: three true Korean sentences a day, and KOR 202 for plans and opinions.',
    ],
    words: [
      { term: '한국어로 (hangugeoro)', means: 'in Korean', say: 'hahn-goo-guh-roh' },
      { term: '한 장 (han jang)', means: 'one sheet, one page', say: 'hahn jahng' },
      { term: '보여 주다 (boyeo juda)', means: 'to show', say: 'boh-yuh joo-dah' },
      { term: '조금 (jogeum)', means: 'a little', say: 'joh-geum' },
      { term: '포트폴리오 (poteupollio)', means: 'portfolio', say: 'poh-teu-pohl-lee-oh' },
      { term: '시험 (siheom)', means: 'test, exam', say: 'shee-huhm' },
      { term: '다음에 (daeume)', means: 'next time, later', say: 'dah-eu-meh' },
      { term: '친구한테 (chinguhante)', means: 'to a friend', say: 'chin-goo-hahn-teh' },
    ],
    homework: {
      deed: 'Finish your Korean story, record it, show it and write a résumé line',
      how: '1. Make the final page: a title, the date, your name and version two of the story. 2. Record yourself telling it for about a minute, first reading, then from notes. 3. Send the page and the recording to one real person (a Korean speaker, a tutor, a language partner or a friend). 4. Write one honest résumé or portfolio line about it and the two-sentence interview answer. 5. Put everything in one folder with the dates.',
      link: 'https://www.topik.go.kr',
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
  {
    ask: 'Which is the correct past tense of 어렵다 (to be hard)?',
    replies: ['어렵었어요', '어려웠어요', '어렵았어요', '어려었어요'],
    right: 1,
    why: '어렵다 is a ㅂ verb: the ㅂ turns into 우 and the ending is 었, giving 어려웠어요.',
  },
  {
    ask: 'You want to say “I listened to music” with 듣다. Which sentence is right?',
    replies: ['음악을 듣었어요', '음악을 듣았어요', '음악을 들었어요', '음악을 들했어요'],
    right: 2,
    why: '듣다 is a ㄷ verb: the ㄷ turns into ㄹ before the ending, so 들었어요. The ones that keep ㄷ are the common mistake.',
  },
  {
    ask: 'Which sentence follows the rule for -아서/어서?',
    replies: ['비가 왔어서 집에 있었어요', '비가 와서 집에 있으세요', '비가 왔서 집에 있었어요', '비가 와서 집에 있었어요'],
    right: 3,
    why: 'The tense never goes inside -아서/어서, and a command cannot follow it. 와서 집에 있었어요 has neither problem.',
  },
  {
    ask: 'Which means “after I made it” with 만들다?',
    replies: ['만든 후에', '만드은 후에', '만들은 후에', '만들기 후에'],
    right: 0,
    why: 'Stems that end in ㄹ drop it before ㄴ: 만든 후에. The others keep the ㄹ or use 기, which belongs with 전에.',
  },
  {
    ask: 'In a work report you could not finish because the materials were missing. Which line is best?',
    replies: ['자료가 없었어서 못 끝냈어요', '자료가 없어서 끝내세요', '자료가 없어서 못 끝냈어요', '자료가 없고서 안 끝냈어요'],
    right: 2,
    why: '없어서 gives the reason with no tense inside, and 못 끝냈어요 says that something stopped you.',
  },
  {
    ask: 'Your throat has hurt since yesterday and it still hurts. What do you tell the pharmacist?',
    replies: ['어제부터 목이 안 아파요', '어제까지 목이 아파요', '어제 목이 아프세요', '어제부터 목이 아파요'],
    right: 3,
    why: '-부터 means “since,” and the present 아파요 shows it is still hurting. 안 아파요 says it does not hurt, 까지 means “until,” and 아프세요 honors someone else.',
  },
  {
    ask: 'In a job interview you want to say “I studied Korean for a year.” Which is right?',
    replies: ['한국어를 일 년 동안 공부했어요', '한국어를 일 년 때 공부했어요', '한국어를 일 년 전에 공부했어요', '한국어를 일 년 후에 공부했어요'],
    right: 0,
    why: '동안 means “for” a length of time. 때 is “when,” 전에 is “before” or “ago,” and 후에 is “after.”',
  },
  {
    ask: 'At a shop you want to politely ask for an exchange. Which request is right?',
    replies: ['바꿨어요', '바꿀 때', '바꿔 주세요', '바꾸기 전에'],
    right: 2,
    why: '-아/어 주세요 is the polite “please do it for me,” so 바꿔 주세요 asks for an exchange. The others are not requests.',
  },
  {
    ask: 'While drafting your story you do not know a word. What is the best thing to do?',
    replies: ['Guess a Korean-looking word', 'Paste a machine translation of the whole page', 'Delete the sentence', 'Circle the gap, write the English, and look it up afterward'],
    right: 3,
    why: 'A marked gap keeps your flow, and a dictionary check later gives the true word. Guessing or pasting puts mistakes into your page.',
  },
  {
    ask: 'Which résumé line is honest for someone who finished a one-page story project in Korean?',
    replies: ['Native-level Korean', 'Korean: elementary (self-study); wrote and recorded a one-page story', 'Fluent in Korean', 'TOPIK level 6'],
    right: 1,
    why: 'It states a real level and names work that can be shown. The other claims could not survive a few questions from a Korean speaker.',
  },
];
