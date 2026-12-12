// KOR 102 — Everyday Life in Korean. Professor Soyeon Namgung, the Hangul Room
// in the Morning Calm Pavilion. The second Korean class: the polite -아요/-어요
// style and its contractions; the particles 은/는, 이/가, 을/를, 에, 에서 (and
// 도); the two number systems with the clock; family, 있어요/없어요, 좋아해요
// and the two nots, 안 and 아니에요. Everything Korean is in hangul, with the
// Revised Romanization first and a plain-letter respelling after the dot, as in
// KOR 101, whose letters, sound-linking and 이에요/예요 are recycled here.
// Native numbers and Sino-Korean numbers are called "native" and "Sino" here;
// counters (개, 명, 잔) and prices in 만 wait for KOR 103. The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kor102-1',
    title: 'Everyday verbs in the polite style: -아요 / -어요',
    minutes: 14,
    goals: [
      'Build a polite present-tense verb from its dictionary form',
      'Choose -아요 or -어요, and contract the common ones',
      'Ask and answer “what are you doing?”',
    ],
    steps: [
      {
        say: '다시 만나서 반가워요! Welcome back. Today you get verbs. The ending you learn is the polite style, safe with almost anyone.',
        board: {
          title: 'KOR 102 · The polite style',
          lines: [
            'Dictionary form ends in 다:  가다 = to go',
            'Take off 다 → the stem:  가',
            'Stem + 아요 / 어요 = the polite verb:  가요',
          ],
        },
      },
      { say: 'A dictionary will list 먹다, “to eat.” But nobody says 먹다 in conversation. Cut off 다, and you have the stem, 먹.' },
      {
        say: 'Now look at the last vowel of the stem. If it is ㅏ or ㅗ, add 아요. Any other vowel, add 어요. For 하다 the answer is 해요.',
        board: {
          title: 'Which ending?',
          lines: [
            'Last vowel ㅏ or ㅗ → 아요',
            'Any other vowel → 어요',
            '좋다 → 좋 + 아요 = 좋아요   (is good)',
            '먹다 → 먹 + 어요 = 먹어요   (eat)',
            '하다 → 해요   (do)',
          ],
        },
      },
      { say: 'Recycle your lesson three. 먹어요 is written 먹, then 어요, but said meo-geo-yo. The floor ㄱ jumps to the empty ㅇ.' },
      {
        say: 'When a stem ends in a vowel, the vowels often merge. That is why 가 plus 아요 is just 가요, not “가아요.”',
        board: {
          title: 'Vowels that merge',
          lines: [
            '가다 → 가요   go          자다 → 자요   sleep',
            '오다 → 와요   come   (오 + 아 = 와)',
            '보다 → 봐요   see, watch   (보 + 아 = 봐)',
            '마시다 → 마셔요   drink   (시 + 어 = 셔)',
          ],
        },
      },
      {
        say: 'Many verbs are a noun plus 하다, which means “do.” Study is 공부하다. The 하다 turns into 해요, and the noun stays in front.',
        board: {
          title: 'Noun + 하다 → 해요',
          lines: [
            '공부하다 → 공부해요   study',
            '일하다 → 일해요   work',
            '운동하다 → 운동해요   exercise',
            '뭐 해요?   What are you doing?',
          ],
        },
      },
      { say: 'There is no separate question form. The same words, with your voice rising at the end, ask. 가요 is “I go.” 가요? is “Do you go?”' },
      { say: 'Koreans drop “I” and “you” when it is clear. 뭐 해요? means “What are you doing?” And 공부해요 answers: “I’m studying.”' },
      { phrase: { text: '가요', say: 'gayo · gah-yoh', means: 'goes; I go' } },
      { phrase: { text: '먹어요', say: 'meogeoyo · muh-guh-yoh', means: 'eats; I eat' } },
      { phrase: { text: '마셔요', say: 'masyeoyo · mah-shuh-yoh', means: 'drinks; I drink' } },
      { phrase: { text: '공부해요', say: 'gongbuhaeyo · gohng-boo-heh-yoh', means: 'studies; I study' } },
      { speak: { text: '뭐 해요?', say: 'mwo haeyo · mwuh heh-yoh', means: 'What are you doing?' } },
      { speak: { text: '공부해요', say: 'gongbuhaeyo · gohng-boo-heh-yoh', means: 'I’m studying' } },
      { speak: { text: '마셔요', say: 'masyeoyo · mah-shuh-yoh', means: 'I drink' } },
      { say: 'Careful: 일해요 (works) and 읽어요 (reads) both start with “il.” 읽 hides a ㄱ that moves over, so 읽어요 is said il-geo-yo.' },
      { say: 'This -요 style is the safe default. Dropping 요 gives casual speech, for close friends only. We meet it in KOR 302, so keep the 요 on.' },
      {
        say: 'This one form covers present and near future. 가요 can mean “I’m going” or “I’ll go,” and the situation tells you which.',
        board: {
          title: 'More everyday verbs',
          lines: [
            '자다 → 자요   sleep      사다 → 사요   buy',
            '만나다 → 만나요   meet      읽다 → 읽어요   read',
            '오다 → 와요   come      보다 → 봐요   see, watch',
            '일하다 → 일해요   work',
          ],
        },
      },
      {
        lab: {
          title: 'What is everybody doing?',
          at: 2,
          intro: 'Come to the snack cart. The lunch crowd is busy, and you can practice the polite verbs on what you see.',
          steps: [
            {
              do: 'A boy eats a rice cake. 먹다 is the verb',
              ask: 'How do you say “he eats”?',
              replies: ['먹아요', '먹어요', '먹해요'],
              right: 1,
              why: 'The stem 먹 ends in ㅓ, so it takes 어요: 먹어요. Only ㅏ and ㅗ take 아요.',
            },
            {
              do: 'A woman walks away with her bag. 가다',
              ask: 'How do you say “she goes”?',
              replies: ['가어요', '가아요', '가요'],
              right: 2,
              why: 'The stem 가 ends in ㅏ, so 아요 merges with it and one 아 disappears: 가요.',
            },
            {
              do: 'Her friend comes to meet her. 오다',
              ask: 'How do you say “he comes”?',
              replies: ['와요', '오아요', '오어요'],
              right: 0,
              why: 'The vowels ㅗ + ㅏ merge into ㅘ: 와요. You met ㅘ in KOR 101, lesson two.',
            },
            { do: 'Okja points at you: “뭐 해요?”', see: 'She is asking what you are doing. You answer “공부해요” and she nods. The short answer is the natural one.' },
          ],
          record: 'Write five sentences about what people around you are doing right now, using the polite verbs.',
          after: 'Short, polite, complete. Real Korean speakers talk in forms just like these, every day.',
        },
      },
      {
        check: {
          ask: 'Which stem takes 아요, not 어요?',
          replies: ['먹 (먹다)', '좋 (좋다)', '읽 (읽다)'],
          right: 1,
          why: '좋 ends in ㅗ, so it takes 아요: 좋아요. 먹 and 읽 end in ㅓ and ㅣ, so they take 어요.',
        },
      },
      {
        check: {
          ask: 'What is the polite form of 공부하다 (“to study”)?',
          replies: ['공부해요', '공부하요', '공부하어요'],
          right: 0,
          why: 'Every 하다 verb becomes 해요. 공부해요 is “study.”',
        },
      },
      {
        check: {
          ask: 'The stem of 마시다 is 마시. Which is the usual spoken polite form?',
          replies: ['마시아요', '마서요', '마셔요'],
          right: 2,
          why: 'The ㅣ + ㅓ merge into ㅕ: 마셔요, said ma-syeo-yo.',
        },
      },
      { translate: { ask: 'Write the polite verb for “eat” in Korean (hangul or romanization)', accept: ['먹어요', 'meogeoyo', 'meokeoyo', 'mogeoyo'], hint: 'The stem is 먹, and its last vowel ㅓ takes …' } },
      { translate: { ask: 'Write “I’m studying” in Korean (hangul or romanization)', accept: ['공부해요', '저는 공부해요', 'gongbuhaeyo', 'gongbu haeyo', 'jeoneun gongbuhaeyo'], hint: 'the noun 공부 + the 하다 verb in polite form' } },
      {
        listen: {
          text: '와요',
          ask: 'What does this verb mean?',
          replies: ['Goes', 'Comes', 'Eats'],
          right: 1,
          why: '오다 means come, and 와요 is its polite form. 가요 is go, and 먹어요 is eat.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three verbs in dictionary form, then add 아요 or 어요 and say why you chose it.',
          example: '좋다 → 좋아요 (ㅗ → 아요) · 먹다 → 먹어요 (ㅓ → 어요) · 하다 → 해요',
        },
      },
      { say: 'Good work today. With this one ending you can say most of what people do in a day. 수고했어요!' },
    ],
    recap: [
      'Take 다 off the dictionary form to get the stem. Then add 아요 after ㅏ or ㅗ, and 어요 after anything else.',
      'Vowels merge: 가+아요 = 가요, 오+아요 = 와요, 보+아요 = 봐요, 마시+어요 = 마셔요.',
      '하다 verbs become 해요: 공부해요, 일해요, 운동해요.',
      'The same form is a statement or a question. Voice rises for a question, and “I” and “you” are usually dropped.',
    ],
    words: [
      { term: '가다 / 가요 (gada / gayo)', means: 'to go / goes', say: 'gah-dah / gah-yoh' },
      { term: '오다 / 와요 (oda / wayo)', means: 'to come / comes', say: 'oh-dah / wah-yoh' },
      { term: '먹다 / 먹어요 (meokda / meogeoyo)', means: 'to eat / eats', say: 'muk-ttah / muh-guh-yoh' },
      { term: '마시다 / 마셔요 (masida / masyeoyo)', means: 'to drink / drinks', say: 'mah-shee-dah / mah-shuh-yoh' },
      { term: '보다 / 봐요 (boda / bwayo)', means: 'to see, watch / sees', say: 'boh-dah / bwah-yoh' },
      { term: '자다 / 자요 (jada / jayo)', means: 'to sleep / sleeps', say: 'jah-dah / jah-yoh' },
      { term: '만나다 / 만나요 (mannada / mannayo)', means: 'to meet / meets', say: 'mahn-nah-dah / mahn-nah-yoh' },
      { term: '사다 / 사요 (sada / sayo)', means: 'to buy / buys', say: 'sah-dah / sah-yoh' },
      { term: '읽다 / 읽어요 (ikda / ilgeoyo)', means: 'to read / reads', say: 'ik-ttah / il-guh-yoh' },
      { term: '하다 / 해요 (hada / haeyo)', means: 'to do / does', say: 'hah-dah / heh-yoh' },
      { term: '공부하다 / 공부해요 (gongbuhada / gongbuhaeyo)', means: 'to study / studies', say: 'gohng-boo-hah-dah / gohng-boo-heh-yoh' },
      { term: '일하다 / 일해요 (ilhada / ilhaeyo)', means: 'to work / works', say: 'il-hah-dah / il-heh-yoh' },
      { term: '뭐 해요? (mwo haeyo)', means: 'what are you doing?', say: 'mwuh heh-yoh' },
    ],
    homework: {
      deed: 'Narrate your day in five polite Korean verbs',
      how: 'Pick five things you do today (eat, drink, study, work, sleep). Write each with the dictionary form, the stem and the polite form (먹다 → 먹 → 먹어요). Say the five polite forms aloud, with the last one as a question.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kor102-2',
    title: 'Little markers with big jobs: 은/는, 이/가, 을/를, 에, 에서',
    minutes: 14,
    goals: [
      'Mark the topic, subject and object of a sentence',
      'Choose between 에 and 에서',
      'Pick the right form after a vowel or a consonant',
    ],
    steps: [
      {
        say: 'Korean puts the verb last. And it tags each word with a small marker that tells you its job. Those markers are today’s lesson.',
        board: {
          title: 'KOR 102 · Particles',
          lines: [
            'Word order: who / where / what / VERB',
            'Each word wears a small tag after it',
            'The tag changes after a vowel or a consonant',
          ],
        },
      },
      {
        say: 'First the three that mark a word’s role. 은 or 는 marks the topic: “as for …”. 이 or 가 marks the subject. 을 or 를 marks the object.',
        board: {
          title: 'The role markers',
          lines: [
            '                 after a vowel   after a floor',
            'topic              는                 은',
            'subject            가                 이',
            'object             를                 을',
          ],
        },
      },
      { say: 'The form follows the last sound of the word before it. 커피 ends in a vowel, so 커피를. 밥 ends in a floor, so 밥을.' },
      { phrase: { text: '커피를 마셔요', say: 'keopireul masyeoyo · kuh-pee-reul mah-shuh-yoh', means: 'I drink coffee' } },
      { phrase: { text: '밥을 먹어요', say: 'babeul meogeoyo · bah-beul muh-guh-yoh', means: 'I eat rice' } },
      {
        say: '는 and 은 set the topic, and often hint at a contrast. 저는 is “as for me.” That is the 저는 you used in lesson four last class.',
        board: {
          title: 'Topic: 은/는',
          lines: [
            '저는 학생이에요.   As for me, I’m a student.',
            '지훈은 학생이에요.   Jihoon is a student.',
            '저도 학생이에요.   I’m a student too.',
            '도 = “also”; it replaces 은/는/이/가/을/를',
          ],
        },
      },
      { say: '이 and 가 mark what the sentence is about when it is new, or a thing that does something. 친구가 와요: “A friend is coming.” 비가 와요: “It’s raining.”' },
      { say: 'In casual talk the tags are often dropped: “커피 마셔요” and “밥 먹어요” are natural. But you should know them and keep them in writing.' },
      { say: 'One quirk: 저 plus 가 becomes 제가, “I” as the subject. 저는 stays 저는. And 나 plus 가 is 내가, in casual speech.' },
      { say: 'A beginner’s rule: use 는 when you talk about yourself, and 가 with weather and news. Native speakers have finer rules, which you will pick up.' },
      {
        say: 'Next, two place markers. 에 marks where you are going to, and a clock time. 에서 marks where an action happens.',
        board: {
          title: 'Places: 에 and 에서',
          lines: [
            '학교에 가요.   I go to school.   (destination)',
            '학교에서 공부해요.   I study at school.   (action)',
            '카페에서 친구를 만나요.   I meet a friend at the café.',
            '도서관에서 책을 읽어요.   I read a book at the library.',
          ],
        },
      },
      { say: 'Use 에 after verbs of going and coming: 가요, 와요. Use 에서 when someone does something somewhere: eating, studying, working.' },
      { phrase: { text: '학교에 가요', say: 'hakgyoe gayo · hahk-kkyo-eh gah-yoh', means: 'I go to school' } },
      { phrase: { text: '카페에서 공부해요', say: 'kapeeseo gongbuhaeyo · kah-peh-eh-suh gohng-boo-heh-yoh', means: 'I study at a café' } },
      { speak: { text: '학교에서 공부해요', say: 'hakgyoeseo gongbuhaeyo · hahk-kkyo-eh-suh gohng-boo-heh-yoh', means: 'I study at school' } },
      { speak: { text: '밥을 먹어요', say: 'babeul meogeoyo · bah-beul muh-guh-yoh', means: 'I eat rice' } },
      { speak: { text: '친구를 만나요', say: 'chingureul mannayo · chin-goo-reul mahn-nah-yoh', means: 'I meet a friend' } },
      { say: 'Recycle your sound rule. 책을 is written chaek, eul, but said chae-geul, because the floor moves over. And 밥을 is ba-beul.' },
      {
        lab: {
          title: 'Sentences with Jihoon’s blocks',
          at: 1,
          intro: 'Back to the letter blocks. Jihoon has cards with whole words and some small tag cards. You will choose the right tag for each.',
          steps: [
            {
              do: 'Jihoon lays down 커피 ___ 마셔요',
              ask: 'Which tag goes after 커피, a word that ends in a vowel?',
              replies: ['를', '을', '가'],
              right: 0,
              why: '커피 ends in a vowel, and it is the thing being drunk, so the object tag after a vowel: 를.',
            },
            {
              do: 'Next: 밥 ___ 먹어요',
              ask: 'Which tag goes after 밥, a word that ends in a floor?',
              replies: ['를', '을', '에서'],
              right: 1,
              why: '밥 ends in ㅂ, a floor, and it is the object, so 을. It is said ba-beul.',
            },
            {
              do: 'Next: 카페 ___ 공부해요',
              ask: 'You study at the café. Which tag?',
              replies: ['에', '를', '에서'],
              right: 2,
              why: 'The action happens at the café, so 에서. 에 is for a destination or a clock time.',
            },
            {
              do: 'Last: 학교 ___ 가요',
              ask: 'You are going to school. Which tag?',
              replies: ['에서', '에', '을'],
              right: 1,
              why: 'A destination after 가요: 에. Jihoon reads it out: 학교에 가요.',
            },
          ],
          record: 'Write one sentence with 는, one with 를 or 을, and one with 에서, about your own day.',
          after: 'Look at how short they are. Four small tags, and a whole sentence has a shape.',
        },
      },
      {
        check: {
          ask: 'Fill in the tag: 영화___ 봐요 (“I watch a movie”). 영화 ends in a vowel.',
          replies: ['을', '를', '이', '에서'],
          right: 1,
          why: '영화 ends in the vowel ㅘ, and it is the thing watched, so 를: 영화를 봐요.',
        },
      },
      {
        check: {
          ask: 'You read a book at the library. Which sentence is right?',
          replies: ['도서관에 책을 읽어요', '도서관에서 책을 읽어요', '도서관을 책에서 읽어요'],
          right: 1,
          why: 'Reading is an action that happens at the library, so 에서. 책을 marks the book as the object.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): I drink coffee', accept: ['커피를 마셔요', '저는 커피를 마셔요', '커피 마셔요', 'keopireul masyeoyo', 'jeoneun keopireul masyeoyo', 'keopi masyeoyo', 'kopireul masyeoyo'], hint: 'keopi + the object tag after a vowel + masyeoyo' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): I go to school', accept: ['학교에 가요', '저는 학교에 가요', 'hakgyoe gayo', 'hakkyoe gayo', 'jeoneun hakgyoe gayo'], hint: 'hakgyo + the destination tag + gayo' } },
      {
        listen: {
          text: '카페에서 친구를 만나요',
          ask: 'Where does the meeting happen?',
          replies: ['At home', 'At the café', 'At school'],
          right: 1,
          why: '카페에서 means “at the café,” where the action takes place. 친구를 is the friend, and 만나요 is “meet.”',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words how 에 and 에서 differ, with one example of each.',
          look: ['에', '에서', 'destination', 'action'],
          model: '에 marks a destination (학교에 가요, I go to school). 에서 marks where an action takes place (학교에서 공부해요, I study at school).',
        },
      },
      { say: 'You can now build real sentences. Next time we attach times and numbers to them. 잘했어요!' },
    ],
    recap: [
      'Korean puts the verb last, and a small tag after each word shows its job.',
      '은/는 marks the topic, 이/가 the subject and 을/를 the object. The first of each pair follows a floor, the second follows a vowel.',
      '에 marks a destination (학교에 가요). 에서 marks where an action happens (학교에서 공부해요).',
      '도 means “also” and replaces 은/는/이/가/을/를: 저도 학생이에요.',
    ],
    words: [
      { term: '학교 (hakgyo)', means: 'school', say: 'hahk-kkyoh' },
      { term: '카페 (kape)', means: 'café', say: 'kah-peh' },
      { term: '회사 (hoesa)', means: 'company; office', say: 'hweh-sah' },
      { term: '도서관 (doseogwan)', means: 'library', say: 'doh-suh-gwahn' },
      { term: '친구 (chingu)', means: 'friend', say: 'chin-goo' },
      { term: '영화 (yeonghwa)', means: 'movie', say: 'yuhng-hwah' },
      { term: '은 / 는 (eun / neun)', means: 'topic tag', say: 'eun / neun' },
      { term: '이 / 가 (i / ga)', means: 'subject tag', say: 'ee / gah' },
      { term: '을 / 를 (eul / reul)', means: 'object tag', say: 'eul / reul' },
      { term: '에 (e)', means: 'to; at (a time)', say: 'eh' },
      { term: '에서 (eseo)', means: 'at (where an action happens)', say: 'eh-suh' },
      { term: '도 (do)', means: 'also; too', say: 'doh' },
    ],
    homework: {
      deed: 'Write ten Korean sentences with the particles',
      how: 'Write ten short sentences about your week, each with a tag (는, 를/을, 에, 에서), using the verbs from last lesson. Underline the tags and say each sentence aloud once.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kor102-3',
    title: 'Two sets of numbers, and telling time with both',
    minutes: 14,
    goals: [
      'Count with the native and the Sino-Korean numbers',
      'Choose the right set for hours, minutes and other uses',
      'Say the time and make a plan for an hour',
    ],
    steps: [
      {
        say: 'Korean has two sets of numbers, and both are alive. This surprises everyone. Today you learn them, and use both to tell time.',
        board: {
          title: 'KOR 102 · Two number lines',
          lines: [
            'Native: 하나 (hana), 둘 (dul), 셋 (set) …',
            'Sino: 일 (il), 이 (i), 삼 (sam) …',
            'You use the one the situation asks for',
          ],
        },
      },
      {
        say: 'Sino-Korean numbers came with Chinese, long ago. They are easy and regular. Learn these ten first.',
        board: {
          title: 'Sino-Korean 1–10',
          lines: [
            '일 il 1     이 i 2     삼 sam 3     사 sa 4     오 o 5',
            '육 yuk 6     칠 chil 7     팔 pal 8     구 gu 9     십 sip 10',
            '11 십일, 12 십이 … 20 이십, 30 삼십 …',
            '100 백, 1000 천   (no 일 before 백 or 천)',
          ],
        },
      },
      { say: 'To build bigger ones, you just say the parts. 23 is 이십삼, which is two tens, then three. 250 is 이백오십: two hundreds, then five tens.' },
      { say: 'Use Sino numbers for minutes, dates, money, phone numbers and floors. A phone number is read digit by digit, and 0 is 공. 010 is 공일공.' },
      {
        say: 'Native numbers are older. Here are one to ten. Before a counter or 시 (o’clock), the first four shorten, as you see on the right.',
        board: {
          title: 'Native 1–10',
          lines: [
            '하나 hana 1     둘 dul 2     셋 set 3     넷 net 4',
            '다섯 daseot 5     여섯 yeoseot 6     일곱 ilgop 7',
            '여덟 yeodeol 8     아홉 ahop 9     열 yeol 10',
            'Before 시: 한 (1) 두 (2) 세 (3) 네 (4); 열한 (11) 열두 (12)',
          ],
        },
      },
      { say: 'Use native numbers for hours, for your age, and for counting things, which is next class. Twenty is 스물, but before 살 (years old) it is 스무: 스무 살.' },
      { say: 'Don’t confuse 시 and 시간. 한 시 is “one o’clock.” 한 시간 is “one hour long.” The extra 간 makes it a stretch of time.' },
      { say: 'Many buildings skip floor 4 and label it F. 사 sounds like the word for death, so people avoid it. You’ll see it in Korean elevators.' },
      { phrase: { text: '지금 몇 시예요?', say: 'jigeum myeot siyeyo · jee-geum myuht shee-yeh-yoh', means: 'What time is it now?' } },
      {
        say: 'To tell the time, the hour is native plus 시. Minutes are Sino plus 분. And 반 means “half.” 시 ends in a vowel, so it takes 예요.',
        board: {
          title: 'Telling time',
          lines: [
            '3:00   세 시예요',
            '3:30   세 시 반이에요   (세 시 삼십 분)',
            '7:15   일곱 시 십오 분이에요',
            '12:45   열두 시 사십오 분이에요',
            '오전 = a.m.     오후 = p.m.     지금 = now',
          ],
        },
      },
      { phrase: { text: '몇 시에 만나요?', say: 'myeot sie mannayo · myuht shee-eh mahn-nah-yoh', means: 'What time shall we meet?' } },
      { phrase: { text: '세 시예요', say: 'se siyeyo · seh shee-yeh-yoh', means: 'It’s three o’clock' } },
      { phrase: { text: '두 시 반이에요', say: 'du si banieyo · doo shee bah-nee-eh-yoh', means: 'It’s two thirty' } },
      { speak: { text: '지금 열두 시예요', say: 'jigeum yeoldu siyeyo · jee-geum yuhl-doo shee-yeh-yoh', means: 'It’s twelve o’clock now' } },
      { speak: { text: '일곱 시 십오 분이에요', say: 'ilgop si sibo bunieyo · il-gop shee shee-bo boo-nee-eh-yoh', means: 'It’s 7:15' } },
      { say: 'Practice with me: 일, 이, 삼, 사, 오, 육, 칠, 팔, 구, 십. Then 십, 이십, 삼십. Say them aloud before the next step.' },
      { say: 'To say “at” a time, add 에: 세 시에 만나요, “We meet at three.” This is the same 에 as in 학교에 가요.' },
      { speak: { text: '세 시에 만나요', say: 'se sie mannayo · seh shee-eh mahn-nah-yoh', means: 'We’ll meet at three' } },
      {
        lab: {
          title: 'The clock at the table',
          at: 0,
          intro: 'Come to the demonstration table. I keep a big wooden clock here, and I will move its hands. You say the time.',
          steps: [
            { do: 'Set the clock to three o’clock', see: 'The short hand points at 3 and the long hand at 12. In Korean it is “세 시예요.” The hour is native, so 3 is 세, not 삼.' },
            {
              do: 'Which hour word is it?',
              ask: 'How do you say “three o’clock”?',
              replies: ['삼 시', '세 시', '세 분'],
              right: 1,
              why: 'Hours use native numbers, and 3 before 시 is 세. 삼 시 mixes the two sets, and 분 means minutes.',
            },
            {
              do: 'Move the long hand to the 6',
              ask: 'The clock now shows 3:30. Which is right?',
              replies: ['삼 시 삼십 분', '세 시 삼십 분', '세 시 서른 분'],
              right: 1,
              why: 'Native hour (세 시), Sino minutes (삼십 분). You can also say 세 시 반.',
            },
            {
              do: 'Set it to 7:15',
              ask: 'How do you say “7:15”?',
              replies: ['일곱 시 십오 분', '칠 시 십오 분', '일곱 시 열다섯 분'],
              right: 0,
              why: 'Hour 7 is native 일곱, and 15 minutes is Sino 십오. 칠 시 and 열다섯 분 each mix the sets the wrong way.',
            },
          ],
          record: 'In your own words: when do you use native numbers, and when Sino-Korean numbers?',
          after: 'Native for the hour, Sino for the minutes. Keep that, and the clock will never trip you up.',
        },
      },
      {
        solve: {
          title: 'Reading a price board',
          prompt: 'The board at the snack cart says 이천오백 원. 천 means 1,000 and 백 means 100. How many won is that?',
          answer: 2500,
          unit: 'won',
          accept: ['2,500', '2500원'],
          hints: [
            'Break it into parts: 이천, then 오백.',
            '이천 is two thousands, and 오백 is five hundreds.',
            '2 × 1,000 = 2,000, and 5 × 100 = 500.',
          ],
          solution: '이천 = 2 × 1,000 = 2,000. 오백 = 5 × 100 = 500. 2,000 + 500 = 2,500 won.',
          after: 'Good. Every price in Korea reads like that, and you will see it on every sign.',
        },
      },
      {
        solve: {
          title: 'The plan, in a 24-hour clock',
          prompt: 'You agree to meet “오후 세 시 십오 분에.” Write that time on a 24-hour clock as hh:mm.',
          answer: '15:15',
          accept: ['1515'],
          hints: [
            '오후 means p.m., so add 12 hours to the clock hour.',
            '세 시 is 3 o’clock, and 십오 분 is 15 minutes.',
            '3 + 12 = 15.',
          ],
          solution: '세 시 = 3, and 오후 means p.m., so 3 + 12 = 15. 십오 분 = 15 minutes. The time is 15:15.',
          after: 'Both number sets in one time. That is what the clock asks of you every day.',
        },
      },
      {
        check: {
          ask: 'How do you say 5 minutes?',
          replies: ['다섯 분', '오 분', '오 시'],
          right: 1,
          why: 'Minutes use Sino numbers: 오 분. 다섯 is native and goes with 시, and 오 시 would be 5 o’clock, which is 다섯 시.',
        },
      },
      {
        check: {
          ask: 'Which would you use for a phone number or a price?',
          replies: ['Native numbers', 'Sino-Korean numbers', 'Either one, no difference', 'A third set'],
          right: 1,
          why: 'Phone numbers, prices, dates and minutes use Sino-Korean numbers. Native numbers are for hours, age and counting things.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): It’s two o’clock', accept: ['두 시예요', '두시예요', '두 시', 'du siyeyo', 'dusiyeyo', 'du si yeyo', 'du si'], hint: 'native 2 before 시 is 두, then 시예요' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): five minutes', accept: ['오 분', '오분', 'o bun', 'obun'], hint: 'Sino 5 + the minute word' } },
      {
        listen: {
          text: '세 시 반',
          ask: 'What time did you hear?',
          replies: ['4:30', '3:30', '3:15'],
          right: 1,
          why: '세 시 is three o’clock, and 반 is half, so it is 3:30.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words which numbers tell the hour and which tell the minutes, with an example.',
          look: ['native', 'Sino', '시', '분'],
          model: 'The hour uses a native number plus 시, and the minutes use a Sino-Korean number plus 분. 3:15 is 세 시 십오 분.',
        },
      },
      { say: 'The two sets seem odd at first. By the end of the week you will switch without thinking. 수고했어요!' },
    ],
    recap: [
      'Sino-Korean 일 이 삼 사 오 육 칠 팔 구 십 are for minutes, dates, money, phone numbers and floors.',
      'Native 하나 둘 셋 넷 다섯 … 열 are for hours, age and counting things. 한 두 세 네 before 시.',
      'The time is a native hour plus 시, then Sino minutes plus 분: 세 시 십오 분. 반 is half.',
      'Add 에 to say “at” a time: 세 시에 만나요. 오전 is a.m. and 오후 is p.m.',
    ],
    words: [
      { term: '지금 (jigeum)', means: 'now', say: 'jee-geum' },
      { term: '몇 시 (myeot si)', means: 'what time; which hour', say: 'myuht shee' },
      { term: '시 (si)', means: 'o’clock; hour', say: 'shee' },
      { term: '분 (bun)', means: 'minute', say: 'boon' },
      { term: '반 (ban)', means: 'half', say: 'bahn' },
      { term: '오전 (ojeon)', means: 'a.m.; morning', say: 'oh-juhn' },
      { term: '오후 (ohu)', means: 'p.m.; afternoon', say: 'oh-hoo' },
      { term: '하나, 둘, 셋 (hana, dul, set)', means: 'one, two, three (native)', say: 'hah-nah, dool, set' },
      { term: '열 (yeol)', means: 'ten (native)', say: 'yuhl' },
      { term: '일, 이, 삼 (il, i, sam)', means: 'one, two, three (Sino)', say: 'il, ee, sahm' },
      { term: '십 (sip)', means: 'ten (Sino)', say: 'ship' },
      { term: '백, 천 (baek, cheon)', means: 'hundred, thousand', say: 'baek, chuhn' },
      { term: '스물 (seumul)', means: 'twenty (native)', say: 'seu-mool' },
      { term: '살 (sal)', means: 'years of age', say: 'sahl' },
    ],
    homework: {
      deed: 'Say the time in Korean five times today',
      how: 'Five times today, look at a clock and say the time in Korean (“지금 세 시 십오 분이에요”). Then write your own phone number in Sino-Korean, with 공 for zero, and say it aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kor102-4',
    title: 'Family, likes and “not”: 있어요, 없어요, 좋아해요, 안',
    minutes: 14,
    goals: [
      'Say who is in your family and whether you have something',
      'Say what you like and dislike',
      'Make a sentence negative with 안 or 아니에요',
    ],
    steps: [
      {
        say: 'Today you talk about the people and things in your life. First, family, which Koreans care about a great deal.',
        board: {
          title: 'KOR 102 · Family and likes',
          lines: [
            '가족   family          엄마   mom      아빠   dad',
            '동생   younger brother or sister',
            '할머니   grandmother     할아버지   grandfather',
            '언니 / 오빠   a woman’s older sister / brother',
            '누나 / 형   a man’s older sister / brother',
          ],
        },
      },
      { say: 'Older siblings get their own words, and the word depends on who is speaking. A woman says 언니 and 오빠. A man says 누나 and 형.' },
      {
        say: 'Now to have, or not. 있어요 means “there is” or “I have,” and 없어요 means “there isn’t.” The thing had takes 이 or 가.',
        board: {
          title: '있어요 / 없어요',
          lines: [
            '동생이 있어요.   I have a younger sibling.',
            '돈이 없어요.   I have no money.',
            '집에 고양이가 있어요.   There’s a cat at home.',
            '시간이 없어요.   I have no time.',
          ],
        },
      },
      { say: 'Recycle your sound rules. 있어요 is written with a floor ㅆ, but said i-sseo-yo. And 없어요 is said eop-sseo-yo, with the ㅂ held shut.' },
      { say: 'Korean answers a yes-or-no question by repeating the verb. 동생이 있어요? “네, 있어요.” There is no word like “I do.”' },
      { phrase: { text: '동생이 있어요', say: 'dongsaengi isseoyo · dohng-saeng-ee ee-ssuh-yoh', means: 'I have a younger sibling' } },
      { phrase: { text: '시간이 없어요', say: 'sigani eopseoyo · shee-gah-nee uhp-ssuh-yoh', means: 'I have no time' } },
      { say: '있어요 also means “be at a place.” 집에 있어요 is “I’m at home.” The place takes 에, not 에서, because nothing is being done there.' },
      { speak: { text: '집에 있어요', say: 'jibe isseoyo · jee-beh ee-ssuh-yoh', means: 'I’m at home' } },
      {
        say: 'To say you like something, use 좋아해요. The thing liked takes 을 or 를. 좋아요 is different. It says something is good.',
        board: {
          title: 'Likes: 좋아해요',
          lines: [
            '저는 커피를 좋아해요.   I like coffee.',
            '저는 고양이를 좋아해요.   I like cats.',
            '커피가 좋아요.   Coffee is good.',
            '싫어해요   dislike (said si-reo-hae-yo)',
          ],
        },
      },
      { phrase: { text: '커피를 좋아해요', say: 'keopireul joahaeyo · kuh-pee-reul joh-ah-heh-yoh', means: 'I like coffee' } },
      { say: '좋 has a ㅎ floor. Before a vowel it goes silent, so 좋아해요 is said jo-a-hae-yo. 싫어해요 hides its ㅎ the same way.' },
      { speak: { text: '저는 한국어를 좋아해요', say: 'jeoneun hangugeoreul joahaeyo · juh-neun hahn-goo-guh-reul joh-ah-heh-yoh', means: 'I like Korean' } },
      {
        say: 'Now “not.” For verbs, put 안 in front: 안 가요, “I don’t go.” For a 하다 verb, 안 goes between the noun and 하다: 공부 안 해요.',
        board: {
          title: 'Saying “not”',
          lines: [
            '가요 → 안 가요   I don’t go',
            '먹어요 → 안 먹어요   I don’t eat',
            '공부해요 → 공부 안 해요   I don’t study',
            '좋아해요 → 안 좋아해요   I don’t like it',
            '학생이에요 → 학생이 아니에요   I’m not a student',
          ],
        },
      },
      { say: 'For “am” and “is,” the not is 이/가 아니에요. A noun gets 아니에요, and a verb gets 안. You are not a student: 학생이 아니에요.' },
      { phrase: { text: '학생이 아니에요', say: 'haksaengi anieyo · hahk-ssaeng-ee ah-nee-eh-yoh', means: 'I’m not a student' } },
      { speak: { text: '안 먹어요', say: 'an meogeoyo · ahn muh-guh-yoh', means: 'I don’t eat' } },
      { say: 'Be careful with 좋아요 and 좋아해요. 커피가 좋아요 says the coffee is good. 커피를 좋아해요 says you like coffee. Alone, 좋아요 also means “sounds good.”' },
      { say: '좋아하다 is one whole verb, so 안 goes right before it: 안 좋아해요. Only 공부하다-type verbs, noun + 하다, split around 안.' },
      {
        lab: {
          title: 'Okja asks about you',
          at: 2,
          intro: 'Come to the snack cart. Auntie Okja is chatty today, and she has some questions for you. Answer in short polite Korean.',
          steps: [
            {
              do: 'Okja asks: “떡볶이 좋아해요?”',
              ask: 'You love spicy rice cakes. What do you say?',
              replies: ['네, 좋아해요', '아니요, 안 좋아해요', '네, 안 좋아해요'],
              right: 0,
              why: 'Yes, and the verb as is: 좋아해요. 아니요 would say no, and “네, 안” gives both answers at once.',
            },
            {
              do: 'She offers 어묵 (fish cake), but you’d rather not',
              ask: 'How do you say “No, I won’t eat it”?',
              replies: ['네, 안 먹어요', '아니요, 안 먹어요', '아니요, 먹어요'],
              right: 1,
              why: 'The answer is no, and the verb is negative: 아니요, 안 먹어요. “아니요, 먹어요” would contradict itself.',
            },
            {
              do: 'She asks: “동생이 있어요?” You have a younger sister',
              ask: 'Which answer is right?',
              replies: ['아니요, 동생이 없어요', '네, 동생이 없어요', '네, 동생이 있어요'],
              right: 2,
              why: 'You do have a sibling, so yes, with 있어요: 네, 동생이 있어요.',
            },
            {
              do: 'She asks what you do on Sundays. You rest',
              ask: 'How do you say “I don’t study”?',
              replies: ['안 공부해요', '공부 안 해요', '공부해요 안'],
              right: 1,
              why: 'With a noun + 하다 verb, 안 goes between: 공부 안 해요. “안 공부해요” is not the standard form.',
            },
          ],
          record: 'Write four sentences about your own family and likes, using 있어요 / 없어요, 좋아해요 and 안.',
          after: '잘했어요! Okja now knows you have a sister, love rice cakes and pass on fish cakes. That is a real friendship.',
        },
      },
      {
        check: {
          ask: 'How do you say “I have no money”?',
          replies: ['돈이 있어요', '돈이 안 있어요', '돈이 없어요'],
          right: 2,
          why: '“Have no” is 없어요, the opposite of 있어요, not 안 있어요. So: 돈이 없어요.',
        },
      },
      {
        check: {
          ask: 'You are not a student. Which sentence is right?',
          replies: ['저는 학생이 아니에요', '저는 안 학생이에요', '저는 학생이 안 해요'],
          right: 0,
          why: 'A noun uses 이/가 아니에요: 학생이 아니에요. 안 is for verbs.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): I like dogs', accept: ['개를 좋아해요', '저는 개를 좋아해요', '강아지를 좋아해요', 'gaereul joahaeyo', 'jeoneun gaereul joahaeyo', 'gangajireul joahaeyo'], hint: 'gae + the object tag after a vowel + joahaeyo' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): I have a friend', accept: ['친구가 있어요', '저는 친구가 있어요', '친구 있어요', 'chinguga isseoyo', 'jeoneun chinguga isseoyo', 'chingu isseoyo'], hint: 'chingu + the subject tag after a vowel + isseoyo' } },
      {
        listen: {
          text: '고양이를 안 좋아해요',
          ask: 'What did she say?',
          replies: ['She likes cats', 'She doesn’t like cats', 'She has no cat'],
          right: 1,
          why: '고양이를 is “cats,” 안 makes it negative, and 좋아해요 is “like”: she doesn’t like cats.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write a short introduction of yourself in Korean: your name, whether you have siblings, and one thing you like and one you don’t.',
          example: '저는 마이크예요. 동생이 있어요. 커피를 좋아해요. 비를 안 좋아해요.',
        },
      },
      { say: 'You can now say who you are, what you have, what you like and what you don’t. Next class takes you out to order and shop.' },
    ],
    recap: [
      '있어요 means have, there is. 없어요 means have none, there isn’t. The thing had takes 이/가.',
      '좋아해요 means like, and the thing liked takes 을/를. 좋아요 says something is good.',
      '안 goes before a verb: 안 가요. For a 하다 verb it goes between: 공부 안 해요.',
      'For nouns, “not” is 이/가 아니에요: 학생이 아니에요.',
    ],
    words: [
      { term: '가족 (gajok)', means: 'family', say: 'gah-johk' },
      { term: '엄마 (eomma)', means: 'mom', say: 'uhm-mah' },
      { term: '동생 (dongsaeng)', means: 'younger sibling', say: 'dohng-saeng' },
      { term: '할머니 (halmeoni)', means: 'grandmother', say: 'hahl-muh-nee' },
      { term: '할아버지 (harabeoji)', means: 'grandfather', say: 'hah-rah-buh-jee' },
      { term: '있어요 (isseoyo)', means: 'have; there is; be at', say: 'ee-ssuh-yoh' },
      { term: '없어요 (eopseoyo)', means: 'have none; there isn’t', say: 'uhp-ssuh-yoh' },
      { term: '좋아해요 (joahaeyo)', means: 'like', say: 'joh-ah-heh-yoh' },
      { term: '싫어해요 (sireohaeyo)', means: 'dislike', say: 'shee-ruh-heh-yoh' },
      { term: '안 (an)', means: 'not (before a verb)', say: 'ahn' },
      { term: '아니에요 (anieyo)', means: 'is not; am not', say: 'ah-nee-eh-yoh' },
      { term: '고양이 (goyangi)', means: 'cat', say: 'goh-yahng-ee' },
      { term: '돈 (don)', means: 'money', say: 'dohn' },
      { term: '시간 (sigan)', means: 'time', say: 'shee-gahn' },
    ],
    homework: {
      deed: 'Tell a real person about your family in Korean, or write it',
      how: 'Write six sentences about your family and what you like (있어요 / 없어요, 좋아해요, 안). Read them aloud, then, if you can, say two to a classmate or language partner, or record yourself and listen back.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'kor102-5',
    title: 'Verb drills: picking the ending, and the ㅡ stems',
    minutes: 12,
    goals: [
      'Pick 아요 or 어요 from the last vowel of any stem, fast',
      'Handle stems that end in ㅡ: 아프다, 바쁘다, 쓰다, 크다',
      'Check your own verbs with a three-step test',
    ],
    steps: [
      {
        say: '다시 만나서 반가워요! This is practice. In lesson one you got the rule. Today you run it until it is automatic, then meet verbs that bend it.',
        board: {
          title: 'KOR 102 · Verb drills',
          lines: [
            'The three-step test:',
            '1. Cut 다 off the dictionary form: the stem',
            '2. LAST vowel ㅏ or ㅗ → 아요.  Any other → 어요',
            '3. Merge if the stem ends in a vowel; say it aloud',
          ],
        },
      },
      { say: 'A worked case. 살다 means “to live.” The stem is 살, and its vowel is ㅏ, so we add 아요. The ㄹ floor jumps over: 살아요, said sa-ra-yo.' },
      { say: 'Another. 배우다 means “to learn.” The stem is 배우, and its last vowel is ㅜ. That is not ㅏ or ㅗ, so 어요. And 우 plus 어 merges into 워: 배워요.' },
      { say: 'Now you try. Here are eight verbs. Cut the 다, look at the last vowel, and count how many take 아요.' },
      {
        solve: {
          title: 'Count the 아요 verbs',
          prompt: 'Take these eight: 가다, 먹다, 좋다, 읽다, 살다, 오다, 마시다, 앉다. Cut 다 and look at the last vowel of each stem. How many take 아요, not 어요?',
          answer: 5,
          hints: [
            'Only ㅏ and ㅗ take 아요. Look at the vowel of each stem.',
            'Stems: 가(ㅏ) 먹(ㅓ) 좋(ㅗ) 읽(ㅣ) 살(ㅏ) 오(ㅗ) 마시(ㅣ) 앉(ㅏ).',
            'The ㅏ or ㅗ ones are 가, 좋, 살, 오 and 앉.',
          ],
          solution: 'ㅏ or ㅗ: 가, 좋, 살, 오, 앉 = 5. The other three, 먹 (ㅓ), 읽 (ㅣ) and 마시 (ㅣ), take 어요.',
          after: 'Five. If you got it by looking at vowels and not by memory, the rule is working for you.',
        },
      },
      {
        say: 'Now verbs that seem to break the rule. Some stems end in ㅡ: 아프다 (hurt), 바쁘다 (busy), 쓰다 (write), 크다 (big). The ㅡ drops out.',
        board: {
          title: 'Stems that end in ㅡ',
          lines: [
            '1. Drop the ㅡ from the last block',
            '2. Look at the vowel BEFORE it',
            '3. ㅏ or ㅗ → 아요.  Anything else → 어요',
            '4. One-syllable stem (쓰, 크): no vowel before → 어요',
          ],
        },
      },
      {
        say: 'Watch. 아프다: stem 아프. Drop the ㅡ and the vowel before it is ㅏ, so we add 아요. The ㅍ joins the 아 and you get 아파요: “it hurts.”',
        board: {
          title: 'The ㅡ stems, worked',
          lines: [
            '아프다 → 아ㅍ + 아요 → 아파요   hurts, is sick',
            '바쁘다 → 바ㅃ + 아요 → 바빠요   is busy',
            '쓰다 → ㅆ + 어요 → 써요   writes',
            '크다 → ㅋ + 어요 → 커요   is big',
            '예쁘다 → 예ㅃ + 어요 → 예뻐요   is pretty',
          ],
        },
      },
      { say: '쓰 and 크 are one block each. With the ㅡ gone there is no vowel before it, so they always take 어요. 써요 and 커요 are the ones to memorize.' },
      { say: '예쁘다 shows the other side. The vowel before the ㅡ is ㅖ, which is not ㅏ or ㅗ, so it takes 어요: 예뻐요. The vowel before the ㅡ decides.' },
      {
        say: 'Now the mistakes people really make. Say each wrong form aloud and you will hear that no Korean speaker would.',
        board: {
          title: 'Four classic mistakes',
          lines: [
            '✗ 먹아요 → ✓ 먹어요   (ㅓ never takes 아요)',
            '✗ 가아요 → ✓ 가요   (the vowels merge)',
            '✗ 쓰어요 → ✓ 써요   (drop the ㅡ)',
            '✗ 하어요 → ✓ 해요   (every 하다 verb)',
          ],
        },
      },
      { say: 'Say 바빠요 with the tense ㅃ from KOR 101, with the lips tight and no puff of air. And 앉아요 is said an-ja-yo: the ㅈ in the floor jumps over, like 살아요.' },
      {
        lab: {
          title: 'Stems on the letter blocks',
          at: 1,
          intro: 'Come to the letter blocks. Jihoon has verb stems on blocks, with the endings 아요 and 어요 in a tray. Build the verbs.',
          steps: [
            {
              do: 'Jihoon picks the stem 아프 and drops its ㅡ',
              ask: 'The vowel left before the ending is ㅏ. Which ending now?',
              replies: ['아요, because the vowel before is ㅏ', '어요, because ㅡ is not ㅏ or ㅗ', '아요, because the ㅡ stays'],
              right: 0,
              why: 'The ㅡ drops out and ㅏ is what is left before the ending, so 아요. The ㅍ lands on the 아 and makes 파.',
            },
            { do: 'Add 아요 to 아ㅍ', see: 'The blocks click together as 아파요, “it hurts.” Jihoon rubs his head and nods. Only the ㅡ was in the way.' },
            {
              do: 'Jihoon holds up the single block 쓰',
              ask: 'How do you say “writes”?',
              replies: ['써요', '쓰어요', '쓰아요'],
              right: 0,
              why: 'A one-block ㅡ stem has no vowel before the ㅡ, so it takes 어요 after the ㅡ drops: ㅆ + 어 = 써.',
            },
            {
              do: 'Jihoon builds 바빠요 and takes the blocks apart',
              ask: 'Which stem made 바빠요?',
              replies: ['바쁘다, “to be busy”', '바프다', '바빠다'],
              right: 0,
              why: 'The stem is 바쁘. The ㅡ drops, the vowel before is ㅏ, and the ㅃ lands on the 아: 바빠요.',
            },
          ],
          record: 'Write three ㅡ-stem verbs and show, step by step, how you got each polite form.',
          after: 'Good. Every ㅡ stem works this way, so one rule covers a whole family of verbs.',
        },
      },
      { phrase: { text: '아파요', say: 'apayo · ah-pah-yoh', means: 'it hurts; I’m sick' } },
      { phrase: { text: '바빠요', say: 'bappayo · bah-ppah-yoh', means: 'is busy; I’m busy' } },
      { phrase: { text: '써요', say: 'sseoyo · ssuh-yoh', means: 'writes; I write' } },
      { phrase: { text: '배워요', say: 'baewoyo · bae-wuh-yoh', means: 'learns; I learn' } },
      { speak: { text: '지금 바빠요?', say: 'jigeum bappayo · jee-geum bah-ppah-yoh', means: 'Are you busy now?' } },
      { speak: { text: '한국어를 배워요', say: 'hangugeoreul baewoyo · hahn-goo-guh-reul bae-wuh-yoh', means: 'I’m learning Korean' } },
      { speak: { text: '일기를 써요', say: 'ilgireul sseoyo · il-gee-reul ssuh-yoh', means: 'I write a diary' } },
      { say: 'To check your own work, write ten dictionary forms, turn them into polite forms in sixty seconds, then mark them. Misses go on a trouble list.' },
      {
        check: {
          ask: 'What is the polite form of 바쁘다, “to be busy”?',
          replies: ['바빠요', '바쁘어요', '바뻐요'],
          right: 0,
          why: 'Drop the ㅡ. The vowel before it is ㅏ, so 아요: 바빠요. 바쁘어요 keeps the ㅡ, and 바뻐요 uses the wrong ending.',
        },
      },
      {
        check: {
          ask: 'What is the polite form of 크다, “to be big”?',
          replies: ['크아요', '크어요', '커요'],
          right: 2,
          why: 'One-block ㅡ stems drop the ㅡ and take 어요: ㅋ + 어 = 커. So 커요.',
        },
      },
      {
        check: {
          ask: 'One of these polite forms is wrong. Which one?',
          replies: ['앉아요', '살아요', '먹아요'],
          right: 2,
          why: '먹 ends in ㅓ, so it takes 어요: 먹어요. 앉 and 살 end in ㅏ, so 앉아요 and 살아요 are right.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): I’m busy', accept: ['바빠요', '저는 바빠요', '지금 바빠요', 'bappayo', 'jeoneun bappayo', 'jigeum bappayo'], hint: 'The stem is 바쁘 and the ㅡ drops' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): I’m learning Korean', accept: ['한국어를 배워요', '저는 한국어를 배워요', '한국어 배워요', 'hangugeoreul baewoyo', 'jeoneun hangugeoreul baewoyo', 'hangugeo baewoyo'], hint: 'Korean language + 를, then 배우다 in polite form' } },
      {
        listen: {
          text: '아파요',
          ask: 'What does this verb mean?',
          replies: ['It hurts', 'Is busy', 'Writes'],
          right: 0,
          why: '아프다 is “to hurt, to be sick,” and 아파요 is its polite form. 바빠요 is busy, and 써요 is writes.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write five verbs you use in a normal day. For each, show the stem and the ending you chose. Include one ㅡ stem.',
          example: '쓰다 → 쓰 → ㅡ drops → 써요 · 살다 → 살 → ㅏ → 살아요',
        },
      },
      { say: '잘했어요! With these drills the polite style stops being a rule and starts being a habit. Next, the little tags again, this time to catch errors.' },
    ],
    recap: [
      'The last vowel of the stem decides: ㅏ or ㅗ takes 아요, anything else takes 어요, and vowels merge when they meet.',
      'For stems ending in ㅡ, drop the ㅡ and look at the vowel before it: 아프다 → 아파요, 바쁘다 → 바빠요.',
      'One-block ㅡ stems always take 어요: 쓰다 → 써요, 크다 → 커요.',
      'Check yourself by saying each form aloud and keeping a trouble list of the ones you miss.',
    ],
    words: [
      { term: '아프다 / 아파요 (apeuda / apayo)', means: 'to hurt, be sick / is sick', say: 'ah-peu-dah / ah-pah-yoh' },
      { term: '바쁘다 / 바빠요 (bappeuda / bappayo)', means: 'to be busy / is busy', say: 'bah-ppeu-dah / bah-ppah-yoh' },
      { term: '쓰다 / 써요 (sseuda / sseoyo)', means: 'to write, use / writes', say: 'sseu-dah / ssuh-yoh' },
      { term: '크다 / 커요 (keuda / keoyo)', means: 'to be big / is big', say: 'keu-dah / kuh-yoh' },
      { term: '예쁘다 / 예뻐요 (yeppeuda / yeppeoyo)', means: 'to be pretty / is pretty', say: 'yeh-ppeu-dah / yeh-ppuh-yoh' },
      { term: '배우다 / 배워요 (baeuda / baewoyo)', means: 'to learn / learns', say: 'bae-oo-dah / bae-wuh-yoh' },
      { term: '살다 / 살아요 (salda / sarayo)', means: 'to live / lives', say: 'sahl-dah / sah-rah-yoh' },
      { term: '앉다 / 앉아요 (anda / anjayo)', means: 'to sit / sits', say: 'ahn-dah / ahn-jah-yoh' },
    ],
    homework: {
      deed: 'Make and time a 10-verb Korean drill sheet',
      how: '1. On paper, write ten dictionary-form verbs: five from lesson one and five from today, including two ㅡ stems. 2. On the back, write each polite form. 3. Cover the back and, with a timer, give all ten polite forms aloud in sixty seconds. 4. Check them, circle the misses and write a trouble list. 5. Keep the sheet and do it again tomorrow.',
      link: 'https://en.dict.naver.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'kor102-6',
    title: 'Particle drills: catching the wrong tag',
    minutes: 13,
    goals: [
      'Fix a sentence that has the wrong tag',
      'Choose 에 or 에서 by asking what the verb is doing',
      'Use 도, 제가 and time words without the usual slips',
    ],
    steps: [
      {
        say: 'Last unit you met the tags. Now we sharpen them. The trick is a routine: for every word, ask what its job is, then listen to its last sound.',
        board: {
          title: 'The three-question routine',
          lines: [
            '1. What is its job? Topic, doer, thing acted on, place?',
            '2. Does the word end in a vowel or a floor?',
            '3. Pick: 는/은 · 가/이 · 를/을 · 에 · 에서 · 도',
            'Then say the whole sentence aloud',
          ],
        },
      },
      {
        say: 'A worked case. “My friend reads a book at the library.” 친구 is the topic and ends in a vowel, so 는. 도서관 is where it happens: 에서. 책 ends in a floor: 을.',
        board: {
          title: 'Worked case',
          lines: [
            '친구 + 는   topic, vowel before',
            '도서관 + 에서   place of an action',
            '책 + 을   thing acted on, floor before',
            '친구는 도서관에서 책을 읽어요.',
          ],
        },
      },
      { say: 'Mistake one is 에 against 에서. Ask what the verb is doing. Going, coming and being somewhere take 에. Doing an action somewhere takes 에서.' },
      {
        say: 'Compare the two pairs. In each pair the place is the same, and only the verb changes the tag.',
        board: {
          title: '에 or 에서?',
          lines: [
            '학교에 가요.   I go to school.   (movement)',
            '학교에서 공부해요.   I study at school.   (action)',
            '집에 있어요.   I’m at home.   (being)',
            '집에서 먹어요.   I eat at home.   (action)',
          ],
        },
      },
      { say: 'Mistake two is 좋아해요. It takes 을 or 를 for the thing you like. 커피를 좋아해요. Only 좋아요, “is good,” takes 이 or 가: 커피가 좋아요.' },
      { say: 'Likewise 있어요 and 없어요 want 이 or 가 for the thing had: 동생이 있어요, 시간이 없어요. And 도 can replace the tag when you mean “also.”' },
      { say: 'Why it matters: a wrong tag changes who does what. 커피가 마셔요 says the coffee is doing the drinking. A listener stops to puzzle it out.' },
      {
        say: 'Mistake three is stacking tags. 도 means “also” and it takes the place of 은/는, 이/가 or 을/를. It never sits beside them.',
        board: {
          title: '도 takes the tag’s place',
          lines: [
            '✗ 저는도 → ✓ 저도   me too',
            '✗ 커피를도 마셔요 → ✓ 커피도 마셔요   coffee too',
            '✗ 저가 → ✓ 제가   I (as the doer)',
            '저도 학교에서 공부해요.   I study at school too.',
          ],
        },
      },
      { say: 'Mistake four is putting 에 on every time word. 세 시에, 오후에 and 아침에 take 에. But 오늘, 내일 and 지금 usually go bare: 오늘 가요, 내일 와요.' },
      {
        lab: {
          title: 'Tags on the sentence blocks',
          at: 1,
          intro: 'Come to the letter blocks. Jihoon has made sentences and left out the tags. You choose each one from his tray.',
          steps: [
            {
              do: 'Jihoon reads: 지훈은 카페__ 친구를 만나요',
              ask: 'Jihoon meets a friend at a café. Which tag fills the blank?',
              replies: ['에', '에서', '를'],
              right: 1,
              why: 'Meeting is an action done at a place, so 에서. 에 is for going to a place or being at it.',
            },
            {
              do: 'He reads: 저는 커피__ 좋아해요',
              ask: 'Which tag goes after 커피, the thing liked?',
              replies: ['를', '가', '에서'],
              right: 0,
              why: '좋아해요 takes the thing liked with 을/를, and 커피 ends in a vowel, so 를. 가 would belong with 좋아요.',
            },
            {
              do: 'He reads: 내일__ 도서관에 가요',
              ask: 'Does 내일, “tomorrow,” need 에?',
              replies: ['Yes, always', 'No, leave it bare', 'No, it needs 에서'],
              right: 1,
              why: '내일, 오늘 and 지금 go bare. We say 내일 도서관에 가요, with 에 only on the library, the place he is going to.',
            },
            { do: 'He reads: 저__ 학생이에요 and means “me too”', see: 'You pick 도, and he laughs: 저도 학생이에요. The 도 took the place of 는, so you never write 저는도.' },
          ],
          record: 'Write three sentences about your day, and circle every tag in them.',
          after: 'Good. Notice that you never memorized a sentence. You asked three questions each time.',
        },
      },
      { phrase: { text: '도서관에서 책을 읽어요', say: 'doseogwaneseo chaegeul ilgeoyo · doh-suh-gwah-neh-suh chae-geul il-guh-yoh', means: 'I read a book at the library' } },
      { phrase: { text: '저도 커피를 마셔요', say: 'jeodo keopireul masyeoyo · juh-doh kuh-pee-reul mah-shuh-yoh', means: 'I drink coffee too' } },
      { phrase: { text: '집에서 먹어요', say: 'jibeseo meogeoyo · jee-beh-suh muh-guh-yoh', means: 'I eat at home' } },
      { phrase: { text: '오늘 학교에 가요', say: 'oneul hakgyoe gayo · oh-neul hahk-kkyoh-eh gah-yoh', means: 'I go to school today' } },
      { speak: { text: '친구는 카페에 있어요', say: 'chinguneun kape-e isseoyo · chin-goo-neun kah-peh-eh ee-ssuh-yoh', means: 'My friend is at the café' } },
      { speak: { text: '제가 가요', say: 'jega gayo · jeh-gah gah-yoh', means: 'I’ll go; I’m the one going' } },
      { speak: { text: '저도 학생이에요', say: 'jeodo haksaengieyo · juh-doh hahk-ssaeng-ee-eh-yoh', means: 'I’m a student too' } },
      { say: 'To check your own work, read a sentence aloud with the tags and then without. If you can name each tag’s job, it is right. If you cannot, circle it.' },
      { say: 'In chat, people drop tags all the time: 커피 마셔요, 밥 먹어요. That is natural in speech. But you should be able to put the tag back whenever you are asked.' },
      {
        check: {
          ask: 'I study at the library. Which sentence is right?',
          replies: ['도서관에서 공부해요', '도서관에 공부해요', '도서관을 공부해요'],
          right: 0,
          why: 'Studying is an action done at a place: 에서. 에 would mean going to the library, and 을 marks a thing acted on.',
        },
      },
      {
        check: {
          ask: 'Which says “I drink coffee too”?',
          replies: ['커피를도 마셔요', '커피는도 마셔요', '커피도 마셔요'],
          right: 2,
          why: '도 takes the place of the tag and never joins it: 커피도 마셔요.',
        },
      },
      {
        check: {
          ask: 'Which sentence is right for “I go tomorrow”?',
          replies: ['내일에서 가요', '내일에 가요', '내일 가요'],
          right: 2,
          why: '내일, 오늘 and 지금 go without 에: 내일 가요. 에서 is never used with a time word.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): I study at school too', accept: ['저도 학교에서 공부해요', '저도 공부해요', 'jeodo hakgyoeseo gongbuhaeyo', 'jeodo gongbuhaeyo'], hint: '저도 …, the place of the action takes 에서' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): I go to the library', accept: ['도서관에 가요', '저는 도서관에 가요', 'doseogwane gayo', 'jeoneun doseogwane gayo'], hint: 'going to a place takes 에' } },
      {
        listen: {
          text: '도서관에서 친구를 만나요',
          ask: 'What did she say?',
          replies: ['She meets a friend at the library', 'She goes to the library to rest', 'Her friend is at the library'],
          right: 0,
          why: '에서 shows the action happens at the library, and 친구를 is the person she meets: 만나요, “meet.”',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words, how do you decide between 에 and 에서? Give an example of each.',
          look: ['에', '에서', 'action', 'go'],
          model: 'Use 에 for going or coming to a place and for being at it: 학교에 가요, 집에 있어요. Use 에서 when an action happens at a place: 도서관에서 공부해요.',
        },
      },
      { say: '수고했어요! A wrong tag is easy to fix once you ask what its job is. Next we put the numbers under the same kind of pressure.' },
    ],
    recap: [
      'Ask three questions of each word: its job, its last sound, then its tag.',
      'Going, coming and being take 에: 학교에 가요, 집에 있어요. An action somewhere takes 에서: 학교에서 공부해요.',
      '좋아해요 takes 를/을. 좋아요, 있어요 and 없어요 take 가/이. 도 takes the tag’s place: 저도, 커피도.',
      '제가 is “I” as the doer. 오늘, 내일 and 지금 go without 에, but 세 시에 and 오후에 take it.',
    ],
    words: [
      { term: '오늘 (oneul)', means: 'today', say: 'oh-neul' },
      { term: '내일 (naeil)', means: 'tomorrow', say: 'nae-il' },
      { term: '아침 (achim)', means: 'morning', say: 'ah-chim' },
      { term: '집 (jip)', means: 'home; house', say: 'jeep' },
      { term: '책 (chaek)', means: 'book', say: 'chaek' },
      { term: '제가 (jega)', means: 'I (as the doer)', say: 'jeh-gah' },
      { term: '저도 (jeodo)', means: 'me too; I also', say: 'juh-doh' },
      { term: '선생님 (seonsaengnim)', means: 'teacher', say: 'suhn-saeng-nim' },
    ],
    homework: {
      deed: 'Tag detective: mark every tag in ten Korean sentences',
      how: '1. Gather ten Korean sentences from your notes and the lesson boards. 2. Under each, mark every tag and write its job (topic, doer, thing acted on, place, also). 3. Check that each tag matches the vowel or floor before it. 4. Write five new sentences about your own day and mark their tags too. 5. Keep the page. Mark any tag you are unsure of for the next lesson.',
      link: 'https://www.howtostudykorean.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'kor102-7',
    title: 'Number drills: time, age, phone numbers and prices',
    minutes: 13,
    goals: [
      'Choose the native or Sino-Korean set correctly every time',
      'Read a phone number and say an age',
      'Work with times and prices, not just read them',
    ],
    steps: [
      {
        say: 'Numbers are about speed and the right set. Today you drill both. First, a table you can check against every time you hesitate.',
        board: {
          title: 'Which set?',
          lines: [
            'Hour (시), age (살)   →   native: 세 시, 스무 살',
            'Minute (분), price (원)   →   Sino: 오 분, 삼천 원',
            'Phone number, floor (층)   →   Sino: 공일공, 삼 층',
            'The clock uses BOTH: 세 시 십오 분',
          ],
        },
      },
      {
        say: 'A phone number is read digit by digit, in Sino numbers, with 0 said as 공. A Korean mobile number starts with 010: 공일공. Then one digit at a time.',
        board: {
          title: 'Reading a phone number',
          lines: [
            '010-2468-1357',
            '공일공   이사육팔   일삼오칠',
            '0 is 공 in a phone number',
            '0 is 영 in math and scores',
          ],
        },
      },
      {
        say: 'Now age. 살 is the counter for years of age, so it takes native numbers. Before 살, 하나 shortens to 한, and 스물 shortens to 스무. Twenty-one is 스물한 살.',
        board: {
          title: 'Age with 살',
          lines: [
            '스무 살   20     스물한 살   21     스물두 살   22',
            '열여덟 살   18     서른 살   30     마흔 살   40',
            '몇 살이에요?   How old are you?',
            '스물한 살이에요.   I’m twenty-one.',
          ],
        },
      },
      { say: 'Floors use Sino numbers plus 층: 삼 층 is the third floor. The ground floor is 일 층, and the basement is 지하: 지하 일 층 is B1.' },
      { say: 'People do ask age early in Korea, but it can sound blunt to an older person you have just met. For now, be careful who you ask. KOR 302 explains why.' },
      {
        say: 'Prices use Sino numbers plus 원, and 일 is dropped before 백 and 천. 1,000 is 천 원, not 일천 원. So 4,500 is 사천오백 원.',
        board: {
          title: 'Prices in 원',
          lines: [
            '1,000 → 천 원        2,500 → 이천오백 원',
            '4,500 → 사천오백 원        9,000 → 구천 원',
            'No 일 before 백 or 천',
          ],
        },
      },
      {
        say: 'Mistakes. Mixing the sets is the big one, and it shows in only a few places. Look at the right-hand side each time and say it aloud.',
        board: {
          title: 'Mixing the sets',
          lines: [
            '✗ 삼 시 → ✓ 세 시   hours are native',
            '✗ 열다섯 분 → ✓ 십오 분   minutes are Sino',
            '✗ 이십 살 → ✓ 스무 살   age is native',
            '✗ 하나 시 → ✓ 한 시   one o’clock',
          ],
        },
      },
      { say: 'In everyday speech a half hour is nearly always 반: 세 시 반, not 세 시 삼십 분. Both are right, but 반 is what you will hear.' },
      { say: 'Your turn. A snack costs 삼천 원, and a fish cake costs 이천오백 원. How much is that altogether, in won?' },
      {
        solve: {
          title: 'Add the snack cart prices',
          prompt: 'At the snack cart, 떡볶이 is 삼천 원 and 어묵 is 이천오백 원. What do the two cost together, in won? Type the number.',
          answer: 5500,
          unit: 'won',
          accept: ['5,500', '5500원'],
          hints: [
            '삼천 is 3,000 and 이천오백 is 2,500.',
            '3,000 + 2,500: add the thousands, then the hundreds.',
            '5,000 + 500 = 5,500.',
          ],
          solution: '삼천 = 3,000. 이천오백 = 2,000 + 500 = 2,500. Together, 3,000 + 2,500 = 5,500 won. In Korean, 오천오백 원.',
          after: 'Good. In a shop you do this sum in your head, in Korean.',
        },
      },
      { say: 'Now time that moves. You meet a friend at 오전 열한 시 오십 분, and the movie starts 십오 분 later. What is the clock time, in 12-hour style?' },
      {
        solve: {
          title: 'Fifteen minutes later',
          prompt: 'You meet at 오전 열한 시 오십 분. The movie starts 십오 분 later. Write that time as h:mm, like 12:05.',
          answer: '12:05',
          accept: ['1205'],
          hints: [
            '열한 시 오십 분 is 11:50.',
            'Ten minutes get you to 12:00. Five are left.',
            '12:00 + 5 minutes is 12:05.',
          ],
          solution: '열한 시 오십 분 = 11:50. Add 15 minutes: 12:00 after 10, and 5 more gives 12:05. In Korean, 열두 시 오 분.',
          after: 'Crossing the hour is where numbers slip. You handled it.',
        },
      },
      { say: 'To check yourself, do a dictation. Write six numbers, say them aloud, then write down what you said and compare. Mixed-up sets show up fast.' },
      {
        lab: {
          title: 'The price board and the clock',
          at: 0,
          intro: 'Come to the demonstration table. I have a price board and a wooden clock. Read what I put up.',
          steps: [
            {
              do: 'The board says 4,500 won',
              ask: 'How is 4,500 said?',
              replies: ['사천오백', '사천 다섯 백', '넷천오백'],
              right: 0,
              why: 'Prices use Sino numbers: 사 (4) 천 (thousand) 오 (5) 백 (hundred). Native numbers never go with 백 or 천.',
            },
            {
              do: 'The clock is set to 10:40',
              ask: 'Which is right?',
              replies: ['십 시 사십 분', '열 시 사십 분', '열 시 마흔 분'],
              right: 1,
              why: 'Hours are native: 열 시. Minutes are Sino: 사십 분. Mixing the sets, as in the other two, breaks it.',
            },
            { do: 'A card says 1,000 won', see: 'It reads 천 원. There is no 일 in front, so a Korean ear would find 일천 원 odd. Just 천.' },
            {
              do: 'A student says she is 21',
              ask: 'How does she say it?',
              replies: ['이십일 살', '스물한 살', '스물하나 살'],
              right: 1,
              why: 'Age uses native numbers, and 하나 shortens to 한 before 살: 스물한 살.',
            },
          ],
          record: 'Write your own age, a price you saw today and the time now, each in Korean words.',
          after: 'The sets stop feeling odd when each one has a job. Hour, age and counting are native. Minutes, money and numbers are Sino.',
        },
      },
      { phrase: { text: '몇 살이에요?', say: 'myeot sarieyo · myuht sah-ree-eh-yoh', means: 'How old are you?' } },
      { phrase: { text: '스물한 살이에요', say: 'seumulhan sarieyo · seu-mool-hahn sah-ree-eh-yoh', means: 'I’m twenty-one' } },
      { phrase: { text: '전화번호가 뭐예요?', say: 'jeonhwabeonhoga mwoyeyo · juhn-hwah-buhn-hoh-gah mwuh-yeh-yoh', means: 'What is your phone number?' } },
      { phrase: { text: '이천오백 원이에요', say: 'icheonobaek wonieyo · ee-chuhn-oh-baek wo-nee-eh-yoh', means: 'It’s 2,500 won' } },
      { speak: { text: '공일공 이사육팔 일삼오칠', say: 'gongilgong isayukpal ilsamochil · gohng-il-gohng ee-sah-yook-pahl il-sahm-oh-chil', means: 'Zero-one-zero, two-four-six-eight, one-three-five-seven' } },
      { speak: { text: '한 시 오십 분이에요', say: 'han si osip bunieyo · hahn shee oh-ship boo-nee-eh-yoh', means: 'It’s 1:50' } },
      { speak: { text: '스무 살이에요', say: 'seumu sarieyo · seu-moo sah-ree-eh-yoh', means: 'I’m twenty years old' } },
      {
        check: {
          ask: 'How do you say “21 years old”?',
          replies: ['스물한 살', '이십일 살', '스물하나 살'],
          right: 0,
          why: 'Age takes native numbers, and 하나 becomes 한 before the counter: 스물한 살.',
        },
      },
      {
        check: {
          ask: 'In a phone number, how do you say the digit 0?',
          replies: ['영', '열', '공'],
          right: 2,
          why: 'In phone numbers 0 is 공: 010 is 공일공. 영 is zero in math and scores, and 열 is native ten.',
        },
      },
      {
        check: {
          ask: 'A price tag says 1,000 won. How do you say it?',
          replies: ['일천 원', '하나천 원', '천 원'],
          right: 2,
          why: 'No 일 before 천 or 백, and Sino numbers go with prices: 천 원.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): I’m twenty years old', accept: ['스무 살이에요', '저는 스무 살이에요', '스무 살', 'seumu sarieyo', 'jeoneun seumu sarieyo', 'seumu sal'], hint: 'native 20 shortens before 살' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): It’s 2,500 won', accept: ['이천오백 원이에요', '이천오백원이에요', '이천오백 원', 'icheonobaek wonieyo', 'icheonobaek won', 'icheonobaekwonieyo'], hint: 'Sino numbers and 원: two thousand, five hundred' } },
      {
        listen: {
          text: '열한 시 오십 분',
          ask: 'What time did you hear?',
          replies: ['11:50', '10:50', '11:15'],
          right: 0,
          why: '열한 is native 11 before 시, and 오십 분 is fifty minutes: 11:50. 10:50 would be 열 시, and 15 minutes is 십오 분.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Make a card with your age, your phone number’s first group, the time now and one price, each written in Korean words.',
          example: '스물한 살 · 공일공 · 세 시 십오 분 · 삼천 원',
        },
      },
      { say: '수고했어요! Numbers are one place where practice pays back at once. Say a few on every walk or bus ride.' },
    ],
    recap: [
      'Hours and age use native numbers, while minutes, prices, phone numbers and floors use Sino-Korean numbers.',
      'Before 시 or 살: 한, 두, 세, 네, and 스무 for twenty. Say 스물한 살 for twenty-one.',
      'A phone number is read digit by digit in Sino numbers, with 0 said as 공.',
      'Do not say 일 before 백 or 천: 천 원, 이천오백 원. Check a time by saying the hour native and the minutes Sino.',
    ],
    words: [
      { term: '몇 살 (myeot sal)', means: 'how old', say: 'myuht sahl' },
      { term: '살 (sal)', means: 'years of age', say: 'sahl' },
      { term: '전화번호 (jeonhwabeonho)', means: 'phone number', say: 'juhn-hwah-buhn-hoh' },
      { term: '번호 (beonho)', means: 'number (a code)', say: 'buhn-hoh' },
      { term: '공 (gong)', means: 'zero (in phone numbers)', say: 'gohng' },
      { term: '영 (yeong)', means: 'zero (in math, scores)', say: 'yuhng' },
      { term: '층 (cheung)', means: 'floor of a building', say: 'cheung' },
      { term: '원 (won)', means: 'won (Korean money)', say: 'wohn' },
      { term: '서른 / 마흔 (seoreun / maheun)', means: 'thirty / forty (native)', say: 'suh-reun / mah-heun' },
    ],
    homework: {
      deed: 'Make a Korean numbers card and read it aloud',
      how: '1. Write your age with 살, your phone number’s first group (공일공 …), and three real times from your day (wake-up, lunch, bedtime) in Korean words. 2. Find the menu of any Korean restaurant online and write three of its prices in Korean words. 3. Say the whole card aloud and record a voice memo. 4. Play it back and fix any number you mixed up. Do not share your whole phone number with anyone.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'kor102-8',
    title: 'Talking about yourself: family, likes and “not” drills',
    minutes: 12,
    goals: [
      'Pick the right “not”: 안, 없어요 or 아니에요',
      'Answer yes-or-no questions the way Koreans do',
      'Hand the question back with 은/는요?',
    ],
    steps: [
      {
        say: 'In lesson four you learned family, likes and “not.” The skill today is to pick the right one under pressure. Listen to the question, and it tells you.',
        board: {
          title: 'The question tells you the answer',
          lines: [
            'Do you have…?   →   있어요 / 없어요',
            'Do you like…?   →   좋아해요 / 안 좋아해요',
            'Are you a…?   →   이에요 / 이 아니에요',
            'Do you (verb)?   →   verb요 / 안 verb',
          ],
        },
      },
      {
        say: 'Korean answers a yes-or-no question by repeating its verb. 네 means yes and 아니요 means no. The verb then says what is true.',
        board: {
          title: 'Answer with the verb',
          lines: [
            '동생이 있어요?   Do you have a younger sibling?',
            '네, 있어요.   Yes, I do.',
            '아니요, 없어요.   No, I don’t.',
            '아니요, 안 먹어요.   No, I don’t eat it.',
          ],
        },
      },
      { say: 'Family words depend on who is speaking, so choose by your own sex, not theirs. A woman says 언니 and 오빠, and a man says 누나 and 형.' },
      { say: 'Short answers are normal. 있어요. 없어요. 좋아해요. You do not need the whole sentence, because Koreans drop whatever is already clear.' },
      { say: 'Mistakes come in pairs. “Have no” is 없어요, never 안 있어요. And a noun is 아니에요, never 안 plus the noun.' },
      {
        say: 'Here are the four mistakes you will meet most. Say the right side aloud.',
        board: {
          title: 'Four classic slips',
          lines: [
            '✗ 돈이 안 있어요 → ✓ 돈이 없어요',
            '✗ 학생 안이에요 → ✓ 학생이 아니에요',
            '✗ 커피가 좋아해요 → ✓ 커피를 좋아해요',
            '✗ 먹어요? 네, 안 먹어요 → ✓ 아니요, 안 먹어요',
          ],
        },
      },
      { say: 'The last one is a trap. To a plain question, 네 means yes, so do not follow it with a negative. A negative answer starts with 아니요.' },
      {
        say: 'A natural conversation hands the question back. Add 은 or 는 and 요 to a word to ask “and how about…?” Use it like this.',
        board: {
          title: 'And you? 은/는요?',
          lines: [
            '저는 고양이를 좋아해요. 지훈은요?',
            '저는 동생이 없어요. 저는요?',
            '그리고 저는 학생이에요.   And I am a student.',
            '그리고 = and (begins a new sentence)',
          ],
        },
      },
      { say: '은 and 는 can also add contrast. 동생은 없어요 means “a younger sibling, no,” as if there may be someone else. That is a hint of the topic tag’s real job.' },
      { say: 'Say 저는요 as jeo-neun-nyo. The ㄴ at the end of 는 slides into the 요. And 그리고 is just “and” that starts a new sentence.' },
      {
        lab: {
          title: 'Okja interviews you again',
          at: 2,
          intro: 'Come to the snack cart. Auntie Okja has a longer list of questions today. Answer each one quickly.',
          steps: [
            {
              do: 'Okja asks: “할머니가 있어요?” You do not have a grandmother now',
              ask: 'How do you say “No, I have none”?',
              replies: ['아니요, 안 있어요', '아니요, 없어요', '네, 없어요'],
              right: 1,
              why: '“Have none” is 없어요, and the answer is no: 아니요, 없어요. 안 있어요 is the classic slip.',
            },
            {
              do: 'She asks: “학생이에요?” You are a teacher',
              ask: 'Which answer is right?',
              replies: ['아니요, 학생이 아니에요', '네, 학생이 아니에요', '아니요, 학생 안이에요'],
              right: 0,
              why: 'A noun is made negative with 이/가 아니에요, and the answer to “no” is 아니요. 안 is for verbs.',
            },
            {
              do: 'She asks: “저는 떡볶이를 좋아해요. 지훈은요?”',
              ask: 'What is she asking?',
              replies: ['How about Jihoon?', 'Where is Jihoon?', 'Does Jihoon have rice cakes?'],
              right: 0,
              why: 'The name plus 은/는요 hands the question over: “and Jihoon?” She is asking whether Jihoon likes rice cakes too.',
            },
            { do: 'She asks you the same thing', see: 'You say “저도 좋아해요. 그리고 어묵도 좋아해요.” She laughs and gives you an extra stick. 도 did two jobs there.' },
          ],
          record: 'Write four questions you might be asked and your answers, using each kind of “not” once.',
          after: 'You are now having an actual conversation. The four answers you used cover most small talk.',
        },
      },
      { phrase: { text: '저는요?', say: 'jeoneunyo · juh-neun-nyoh', means: 'And me? How about me?' } },
      { phrase: { text: '언니가 있어요', say: 'eonniga isseoyo · uhn-nee-ga ee-ssuh-yoh', means: 'I have an older sister (a woman speaking)' } },
      { phrase: { text: '그리고 할머니도 있어요', say: 'geurigo halmeonido isseoyo · geu-ree-goh hahl-muh-nee-doh ee-ssuh-yoh', means: 'And I have a grandmother too' } },
      { phrase: { text: '고양이를 안 좋아해요', say: 'goyangireul an joahaeyo · goh-yahng-ee-reul ahn joh-ah-heh-yoh', means: 'I don’t like cats' } },
      { speak: { text: '저는 동생이 없어요', say: 'jeoneun dongsaengi eopseoyo · juh-neun dohng-saeng-ee uhp-ssuh-yoh', means: 'I don’t have a younger sibling' } },
      { speak: { text: '커피를 안 좋아해요', say: 'keopireul an joahaeyo · kuh-pee-reul ahn joh-ah-heh-yoh', means: 'I don’t like coffee' } },
      { speak: { text: '그리고 지훈은요?', say: 'geurigo jihuneunyo · geu-ree-goh jee-hoo-neu-nyoh', means: 'And how about Jihoon?' } },
      { say: 'To check yourself, ask your own question out loud, answer it yes and then no, and listen. If you catch a 네 followed by 안, you fixed your own mistake.' },
      {
        check: {
          ask: 'Someone asks if you have a younger sibling. You have none. What do you say?',
          replies: ['네, 동생이 안 있어요', '아니요, 동생이 없어요', '네, 동생이 없어요'],
          right: 1,
          why: 'The answer is no, and “have none” is 없어요: 아니요, 동생이 없어요. “안 있어요” is not used.',
        },
      },
      {
        check: {
          ask: 'You are not a teacher. Which sentence is right?',
          replies: ['선생님 안이에요', '선생님을 안 해요', '선생님이 아니에요'],
          right: 2,
          why: 'A noun becomes negative with 이/가 아니에요: 선생님이 아니에요.',
        },
      },
      {
        check: {
          ask: 'What does 저는 고양이를 좋아해요. 지훈은요? ask Jihoon?',
          replies: ['Where he is', 'How about him?', 'Whether he has a cat'],
          right: 1,
          why: 'A name plus 은/는요 asks “and you?” or “and how about Jihoon?” She wants to know if he likes cats too.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): I don’t have a younger sibling', accept: ['동생이 없어요', '저는 동생이 없어요', 'dongsaengi eopseoyo', 'jeoneun dongsaengi eopseoyo'], hint: '“have none” is one word, not 안 + 있어요' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): I’m not a teacher', accept: ['선생님이 아니에요', '저는 선생님이 아니에요', 'seonsaengnimi anieyo', 'jeoneun seonsaengnimi anieyo'], hint: 'noun + 이/가 + the “is not” word' } },
      {
        listen: {
          text: '저는 고양이를 좋아해요. 지훈은요?',
          ask: 'What is she asking?',
          replies: ['Whether Jihoon likes cats too', 'Where the cat is', 'Who has a cat'],
          right: 0,
          why: 'She says she likes cats, and then 지훈은요? hands the question to Jihoon: “and how about you, Jihoon?”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write six sentences about yourself: two with 있어요 or 없어요, two with 좋아해요, one with 안, one with 아니에요.',
          example: '동생이 있어요. 돈이 없어요. 커피를 좋아해요. 저는 학생이 아니에요.',
        },
      },
      { say: '잘했어요! Keep those six sentences. In Unit 4 they become part of something you build in real life.' },
    ],
    recap: [
      'The question tells the answer: have → 있어요/없어요, like → 좋아해요, noun → 이/가 아니에요, verb → 안.',
      'Answer with the verb. To a plain question, 네 is yes and 아니요 is no, so a negative answer starts with 아니요: 아니요, 안 먹어요.',
      '“Have none” is 없어요, never 안 있어요. A noun is 아니에요, never 안 plus the noun.',
      'Hand the question back with 은/는요: 지훈은요? 저는요? And 그리고 starts a new sentence with “and.”',
    ],
    words: [
      { term: '그리고 (geurigo)', means: 'and (starts a sentence)', say: 'geu-ree-goh' },
      { term: '은/는요? (eun/neunyo)', means: 'and how about …?', say: 'eun / neu-nyoh' },
      { term: '아니요 (aniyo)', means: 'no', say: 'ah-nee-yoh' },
      { term: '아빠 (appa)', means: 'dad', say: 'ah-ppah' },
      { term: '언니 (eonni)', means: 'a woman’s older sister', say: 'uhn-nee' },
      { term: '오빠 (oppa)', means: 'a woman’s older brother', say: 'oh-ppah' },
      { term: '형 (hyeong)', means: 'a man’s older brother', say: 'hyuhng' },
      { term: '누나 (nuna)', means: 'a man’s older sister', say: 'noo-nah' },
    ],
    homework: {
      deed: 'Record yourself asking and answering five Korean questions',
      how: '1. Write five yes-or-no questions: one with 있어요, one with 좋아해요, one with a noun and one with a verb, and one that hands the question back with 은/는요. 2. Write your honest answers in Korean, using a correct “not” where it is true. 3. Record a voice memo of yourself asking and answering them. 4. Play it back, tick off the four classic slips and fix any you hear. Keep the page and the recording.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'kor102-9',
    title: 'At the front desk: confirming a time and a number',
    minutes: 13,
    goals: [
      'Take a day, a time and a phone number in simple Korean',
      'Read them back so nothing is guessed',
      'Hand off cleanly when a call goes past your level',
    ],
    steps: [
      {
        say: '새 단원이에요! This unit is the job. Picture a small language school or office with Korean-speaking families. You work the front desk, and the phone rings.',
        board: {
          title: 'On the job · The front desk',
          lines: [
            'A caller wants an appointment: day, time, number',
            'You ask, write it down, and READ IT BACK',
            'You send a short confirmation message',
            'If it goes past your level, you hand it to a colleague',
          ],
        },
      },
      {
        say: 'The real tool is not Korean. It is the appointment sheet: a paper book, a Google Sheet or a calendar, with the same columns every time.',
        board: {
          title: 'The appointment sheet',
          lines: [
            'name | day | time | phone | note',
            'Park | 내일 | 오후 3:00 | 010-… | first visit',
            'Korean for the call, English for the sheet',
            'One row per person. Never loose scraps of paper.',
          ],
        },
      },
      { say: 'New words. 예약 is a booking or appointment. 전화 is the phone. 내일 is tomorrow. 맞아요 is “that’s right,” and with a rising voice, “is that right?”' },
      { say: 'A worked call. The caller says: 내일 오후 세 시에 와요. That is “I’m coming tomorrow at 3 p.m.” You know every piece: 내일, 오후, 세 시 with 에, and 와요.' },
      {
        say: 'Never trust what you think you heard. Say it back as a question. It takes five seconds and saves a missed appointment, in any language.',
        board: {
          title: 'Read it back',
          lines: [
            'Caller:  내일 오후 세 시에 와요.',
            'You:  내일 오후 세 시, 맞아요?',
            'Caller:  네, 맞아요.',
            'Now write it in the sheet.',
          ],
        },
      },
      {
        say: 'Next, the phone number. Ask 전화번호가 뭐예요? Write the digits as you hear them, then read them back in groups, one digit at a time.',
        board: {
          title: 'The phone number',
          lines: [
            '전화번호가 뭐예요?   What is your number?',
            '공일공 이사육팔 일삼오칠   010-2468-1357',
            'Read it back in groups: 맞아요?',
            'Wrong digit? Ask again at once.',
          ],
        },
      },
      {
        say: 'Two fixed phrases will carry you when you lose the thread. 잠깐만요 means “just a moment.” 죄송해요 means “I’m sorry.” Learn them as whole chunks.',
        board: {
          title: 'When you lose the thread',
          lines: [
            '잠깐만요.   Just a moment.',
            '죄송해요.   I’m sorry.',
            '한국어를 공부해요.   I’m studying Korean.',
            '감사합니다.   Thank you.',
          ],
        },
      },
      { say: '감사합니다 is the formal “thank you,” used constantly in offices. It is a different speech style from -요, and KOR 302 explains the levels.' },
      { say: 'Staying polite is part of the job. Use -요 with every caller, and never switch to casual speech to sound friendly.' },
      { say: 'Privacy is part of the job too. A phone number on the sheet belongs to the office. Do not post it, photograph it for yourself or give it to a friend.' },
      { say: 'Know where your Korean stops. If a call turns to health, money or law, say 잠깐만요 and bring a colleague or a qualified interpreter.' },
      { say: 'Many offices have a language-access policy, and you should ask for yours. Being honest about your level is a professional skill, not a weakness.' },
      {
        say: 'Last, the result. Send a short confirmation message, so there is something in writing. Then tell your manager, in English, what you booked.',
        board: {
          title: 'The confirmation message',
          lines: [
            '안녕하세요.',
            '내일 오후 세 시예요.',
            '감사합니다.',
            'Manager note: “Park, tomorrow 3 PM, confirmed by read-back.”',
          ],
        },
      },
      {
        lab: {
          title: 'A call at the front desk',
          at: 0,
          intro: 'Come to the demonstration table. I will play the caller, and you take the booking. Say what you would say, then write it.',
          steps: [
            {
              do: 'The caller says: “내일 오후 두 시에 와요”',
              ask: 'Which sentence reads it back as a question?',
              replies: ['내일 오후 두 시, 맞아요?', '내일 오후 두 시에 와요, 안 맞아요', '내일 오후 두 시예요, 감사합니다'],
              right: 0,
              why: 'You repeat the day and time and ask 맞아요? so the caller can confirm or correct. The others do not check anything.',
            },
            { do: 'The caller answers, “아니요, 세 시예요.”', see: 'The read-back caught a mistake. You cross out the 2 and write 3. This is exactly what the habit is for.' },
            {
              do: 'You ask for the phone number. She says: “공일공 이이이이 삼삼삼삼”',
              ask: 'Which number did you write?',
              replies: ['010-4444-3333', '010-2222-3333', '010-2222-4444'],
              right: 1,
              why: '이 is 2 and 삼 is 3, so 이이이이 is 2222 and 삼삼삼삼 is 3333. 사 would be the 4.',
            },
            {
              do: 'She starts talking quickly about her medicine',
              ask: 'What is the right move?',
              replies: ['Say 잠깐만요 and get a colleague', 'Write down what you think she said', 'Say 맞아요 and move on'],
              right: 0,
              why: 'Health matters need an accurate, qualified person. Say 잠깐만요 and bring someone, because a guess could do harm.',
            },
          ],
          record: 'Write the booking row you made, in English, and the read-back sentence you said, in Korean.',
          after: 'That is a real front-desk call from start to finish: ask, write, read back, send, hand off.',
        },
      },
      {
        solve: {
          title: 'Gaps in the afternoon',
          prompt: 'Your sheet shows 한 시 반 and 두 시 십오 분 as two appointments. How many minutes are there between the start of the first and the start of the second?',
          answer: 45,
          unit: 'minutes',
          hints: [
            '한 시 반 is 1:30, and 두 시 십오 분 is 2:15.',
            'From 1:30 to 2:00 is 30 minutes, and from 2:00 to 2:15 is 15 more.',
            '30 + 15 = 45.',
          ],
          solution: '한 시 반 = 1:30. 두 시 십오 분 = 2:15. From 1:30 to 2:15 is 30 + 15 = 45 minutes.',
          after: 'Working out gaps is how a front desk avoids double-booking someone.',
        },
      },
      { phrase: { text: '내일 오후 세 시에 와요', say: 'naeil ohu se sie wayo · nae-il oh-hoo seh shee-eh wah-yoh', means: 'I’ll come tomorrow at 3 p.m.' } },
      { phrase: { text: '맞아요?', say: 'majayo · mah-jah-yoh', means: 'Is that right?' } },
      { phrase: { text: '잠깐만요', say: 'jamkkanmanyo · jahm-kkahn-mahn-nyoh', means: 'Just a moment' } },
      { phrase: { text: '감사합니다', say: 'gamsahamnida · gahm-sah-hahm-nee-dah', means: 'Thank you (formal)' } },
      { speak: { text: '전화번호가 뭐예요?', say: 'jeonhwabeonhoga mwoyeyo · juhn-hwah-buhn-hoh-gah mwuh-yeh-yoh', means: 'What is your phone number?' } },
      { speak: { text: '내일 오후 세 시, 맞아요?', say: 'naeil ohu se si, majayo · nae-il oh-hoo seh shee, mah-jah-yoh', means: 'Tomorrow at 3 p.m., is that right?' } },
      { speak: { text: '죄송해요. 잠깐만요', say: 'joesonghaeyo. jamkkanmanyo · jweh-sohng-heh-yoh. jahm-kkahn-mahn-nyoh', means: 'I’m sorry. Just a moment' } },
      {
        check: {
          ask: 'Why do you read a time or number back to the caller?',
          replies: ['It sounds more polite', 'It catches a mistake before it costs something', 'It makes the call shorter'],
          right: 1,
          why: 'A read-back lets the caller correct you right away. Polite or not, it also makes the call a little longer, and that is worth it.',
        },
      },
      {
        check: {
          ask: 'Which tag fits: 내일 세 시__ 와요?',
          replies: ['에서', '를', '에'],
          right: 2,
          why: 'A clock time takes 에: 세 시에. (내일 itself goes bare.) 에서 is for the place of an action.',
        },
      },
      {
        check: {
          ask: 'A caller starts describing a rash and a prescription. What do you do?',
          replies: ['Translate it with a phone app and write it down', 'Say 잠깐만요 and bring a colleague or a qualified interpreter', 'Say 맞아요 and send the confirmation'],
          right: 1,
          why: 'Health details need an accurate, qualified person. Your beginner Korean and a phone app can both get them wrong.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Is that right?', accept: ['맞아요', '맞아요?', 'majayo', 'maja yo'], hint: 'the verb 맞다 in the polite style, with a rising voice' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): I’m sorry', accept: ['죄송해요', '죄송합니다', 'joesonghaeyo', 'joesonghamnida', 'jwesonghaeyo'], hint: 'a 하다 verb ending in 해요' } },
      {
        listen: {
          text: '내일 오후 두 시예요',
          ask: 'When is the appointment?',
          replies: ['Tomorrow at 2 p.m.', 'Today at 2 p.m.', 'Tomorrow at 12 noon'],
          right: 0,
          why: '내일 is tomorrow, 오후 is p.m. and 두 시 is two o’clock.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the confirmation message you would send a caller who booked for tomorrow at 4 p.m., in Korean.',
          example: '안녕하세요. 내일 오후 네 시예요. 감사합니다.',
        },
      },
      { say: '수고했어요! You just ran a real front-desk call. Next, the first day with the team.' },
    ],
    recap: [
      'The sheet is the real tool: name, day, time, phone, note. Korean for the call and English for the record.',
      'Read back every time and number as a question: 내일 오후 세 시, 맞아요? Fix any mistake at once.',
      'Keep chunks ready for trouble: 잠깐만요, 죄송해요, 한국어를 공부해요, 감사합니다. Stay in the polite -요 style.',
      'Keep callers’ numbers private, and hand health, money and legal matters to a qualified person.',
    ],
    words: [
      { term: '예약 (yeyak)', means: 'booking; appointment', say: 'yeh-yahk' },
      { term: '약속 (yaksok)', means: 'a plan to meet; promise', say: 'yahk-ssohk' },
      { term: '전화 (jeonhwa)', means: 'phone; phone call', say: 'juhn-hwah' },
      { term: '맞아요 (majayo)', means: 'is right; that’s right', say: 'mah-jah-yoh' },
      { term: '죄송해요 (joesonghaeyo)', means: 'I’m sorry', say: 'jweh-sohng-heh-yoh' },
      { term: '잠깐만요 (jamkkanmanyo)', means: 'just a moment', say: 'jahm-kkahn-mahn-nyoh' },
      { term: '감사합니다 (gamsahamnida)', means: 'thank you (formal)', say: 'gahm-sah-hahm-nee-dah' },
      { term: '확인 (hwagin)', means: 'checking; confirmation', say: 'hwah-gin' },
    ],
    homework: {
      deed: 'Make a front-desk sheet and read three bookings back',
      how: '1. In Google Sheets or on paper, make five columns: name, day, time, phone, note. 2. Invent three bookings, using fake numbers like 010-0000-1111 and never a real person’s. 3. Write each day and time in Korean words. 4. For each, write the read-back sentence (내일 오후 세 시, 맞아요?). 5. Record a 30-second voice memo reading all three read-backs. Keep the sheet and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'kor102-10',
    title: 'Meeting the team: introductions, cards and small talk',
    minutes: 13,
    goals: [
      'Give a 30-second introduction in polite Korean',
      'Handle a business card and a first conversation',
      'Know which questions to leave alone',
    ],
    steps: [
      {
        say: '이번에는 첫 출근이에요. Today is your first day at a company with Korean coworkers. The first thirty seconds matter, and you already have everything for them.',
        board: {
          title: 'On the job · The first day',
          lines: [
            '1. Introduce yourself briefly',
            '2. Exchange business cards (명함)',
            '3. Ask one light question',
            '4. Write down how to say each name',
          ],
        },
      },
      {
        say: 'Here is a complete introduction. It is four short lines, all from your first two classes. 잘 부탁드립니다 is a set phrase for the end: please treat me well.',
        board: {
          title: 'Your 30-second introduction',
          lines: [
            '안녕하세요. 저는 마이크예요.',
            '저는 회사에서 일해요.',
            '한국어를 공부해요.',
            '잘 부탁드립니다.',
          ],
        },
      },
      { say: 'Watch the name. 마이크 ends in a vowel, so it takes 예요: 마이크예요. A name that ends in a floor, like 존, takes 이에요: 존이에요. You practiced this in KOR 101.' },
      { say: '잘 부탁드립니다 is formal, which suits a first meeting at work. KOR 302 explains why. For now, learn it as one chunk, with a small nod.' },
      {
        say: 'Now the card. A 명함 is a business card, and in Korean offices it is exchanged at the start. The custom is to give and receive with both hands.',
        board: {
          title: 'The card, step by step',
          lines: [
            'Offer yours with both hands, name facing them',
            'Take theirs with both hands',
            'Read it, then say the name aloud',
            'Set it on the table; do not stuff it in a pocket',
          ],
        },
      },
      { say: 'This is a common custom, not a law. Watch your coworkers and follow them. With no card, say so politely and say your name aloud.' },
      {
        say: 'Then one light question. Likes and food are easy and safe: 뭐 좋아해요? asks what someone likes. 한국 음식을 좋아해요? asks about Korean food.',
        board: {
          title: 'Light small talk',
          lines: [
            '뭐 좋아해요?   What do you like?',
            '한국 음식을 좋아해요?   Do you like Korean food?',
            '네, 좋아해요. 지훈은요?   Yes. And Jihoon?',
            '괜찮아요.   It’s all right.',
          ],
        },
      },
      { say: 'Know what to leave alone. Koreans may ask your age or if you are married. You need not answer, and you should not press anyone else.' },
      { say: 'If someone does not want to answer, say 괜찮아요 and ask about food or the weekend. Never ask about salary or about someone’s family problems.' },
      {
        say: 'Keep a contact sheet, so you can say each name correctly next time. A spreadsheet with a few columns is enough, and it stays between you and the work.',
        board: {
          title: 'The contact sheet',
          lines: [
            'name (English) | name (한글) | how it is said',
            'role | one thing they like',
            'Only what people told you for work',
            'Never post it or share it',
          ],
        },
      },
      { say: 'Ask people how they like to be called. In Korea people may add 씨 after a name or use a job title. We will learn how in KOR 302, so ask for now.' },
      {
        say: 'The result is a short message to the team, in the team chat on Slack or KakaoTalk. It is your introduction in writing, and it takes one minute.',
        board: {
          title: 'The message to the team',
          lines: [
            '안녕하세요. 저는 마이크예요.',
            '한국어를 공부해요.',
            '한국 음식을 좋아해요.',
            '잘 부탁드립니다.',
          ],
        },
      },
      { say: 'Check it before you send. Is every verb polite? Does every noun have its tag? Does the name end in the right 예요 or 이에요? Read it aloud once.' },
      {
        lab: {
          title: 'Lunch with the team at the snack cart',
          at: 2,
          intro: 'Come to the snack cart. It is lunch on your first day, and your new coworkers are in line. Say what you would say.',
          steps: [
            {
              do: 'Your name is 존 (John). You introduce yourself',
              ask: 'Which is right?',
              replies: ['저는 존예요', '저는 존이에요', '저는 존가에요'],
              right: 1,
              why: '존 ends in a floor, ㄴ, so it takes 이에요. 예요 is for names that end in a vowel.',
            },
            { do: 'A coworker hands you a business card', see: 'You take it with both hands, read the name and say it aloud. She smiles. You set it on the table, not in your back pocket.' },
            {
              do: 'You want to ask about food',
              ask: 'Which question fits?',
              replies: ['한국 음식을 좋아해요?', '몇 살이에요?', '월급이 얼마예요?'],
              right: 0,
              why: 'Food is a light, safe topic. Age can sound blunt, and salary is private. 월급 means salary, which you should not ask.',
            },
            {
              do: 'A coworker will not say how old he is',
              ask: 'What do you do?',
              replies: ['Ask him again until he answers', 'Say 괜찮아요 and change the topic', 'Ask his manager instead'],
              right: 1,
              why: '괜찮아요 lets him off the hook gracefully. Pressing, or going around him, would be rude.',
            },
          ],
          record: 'Write your own 4-line introduction in Korean, with your own name and how it ends.',
          after: 'That is a good first day. You are polite, you listened, and you asked something light.',
        },
      },
      { phrase: { text: '잘 부탁드립니다', say: 'jal butakdeurimnida · jahl boo-tahk-deu-reem-nee-dah', means: 'Please treat me well (said when meeting)' } },
      { phrase: { text: '뭐 좋아해요?', say: 'mwo joahaeyo · mwuh joh-ah-heh-yoh', means: 'What do you like?' } },
      { phrase: { text: '한국 음식을 좋아해요?', say: 'hanguk eumsigeul joahaeyo · hahn-gook eum-shi-geul joh-ah-heh-yoh', means: 'Do you like Korean food?' } },
      { phrase: { text: '괜찮아요', say: 'gwaenchanayo · gwaen-chah-nah-yoh', means: 'It’s all right; no problem' } },
      { speak: { text: '저는 마이크예요', say: 'jeoneun maikeuyeyo · juh-neun mah-ee-keu-yeh-yoh', means: 'I am Mike' } },
      { speak: { text: '한국어를 공부해요', say: 'hangugeoreul gongbuhaeyo · hahn-goo-guh-reul gohng-boo-heh-yoh', means: 'I’m studying Korean' } },
      { speak: { text: '잘 부탁드립니다', say: 'jal butakdeurimnida · jahl boo-tahk-deu-reem-nee-dah', means: 'Please treat me well' } },
      {
        check: {
          ask: 'How do you handle a coworker’s business card?',
          replies: ['Take it with both hands, read it, set it on the table', 'Put it straight into your back pocket', 'Write notes on it right away'],
          right: 0,
          why: 'Using both hands and reading it shows respect. A back pocket and scribbling on it are the usual mistakes.',
        },
      },
      {
        check: {
          ask: 'Your name is 마이크, which ends in a vowel. Which is right?',
          replies: ['저는 마이크이에요', '저는 마이크가에요', '저는 마이크예요'],
          right: 2,
          why: 'After a vowel, 이에요 becomes 예요: 마이크예요. After a floor, as in 존, it is 이에요.',
        },
      },
      {
        check: {
          ask: 'You have asked a coworker something personal and he goes quiet. What now?',
          replies: ['Ask again more firmly', 'Say 괜찮아요 and move to a lighter topic', 'Ask someone else about him'],
          right: 1,
          why: 'Let him decline without fuss. Ask about food, the weekend or work instead.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): I like Korean food', accept: ['한국 음식을 좋아해요', '저는 한국 음식을 좋아해요', '한국음식을 좋아해요', 'hanguk eumsigeul joahaeyo', 'jeoneun hanguk eumsigeul joahaeyo', 'hangukeumsigeul joahaeyo'], hint: 'Korean + food + 을 + like' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): What do you like?', accept: ['뭐 좋아해요', '뭘 좋아해요', '뭐를 좋아해요', 'mwo joahaeyo', 'mwol joahaeyo', 'mworeul joahaeyo'], hint: 'the question word 뭐 + 좋아해요' } },
      {
        listen: {
          text: '저는 존이에요. 한국어를 공부해요',
          ask: 'What did he say about himself?',
          replies: ['His name is John and he studies Korean', 'He is a Korean teacher named John', 'He lives in Korea'],
          right: 0,
          why: '저는 존이에요 is “I’m John,” and 한국어를 공부해요 is “I study Korean.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own 4-line team introduction in Korean and mark which name ending you used and why.',
          example: '안녕하세요. 저는 마이크예요. 한국어를 공부해요. 잘 부탁드립니다. (마이크 + 예요)',
        },
      },
      { say: '잘했어요! A good introduction is short, polite and yours. You will build a longer one in Unit 4.' },
    ],
    recap: [
      'A 30-second introduction: 안녕하세요. 저는 ○○예요/이에요. 한국어를 공부해요. 잘 부탁드립니다.',
      'After a vowel the name takes 예요, and after a floor 이에요. Give and take a 명함 with both hands, and read it.',
      'Keep small talk light: 뭐 좋아해요? 한국 음식을 좋아해요? If someone will not answer, say 괜찮아요.',
      'A contact sheet holds only what people told you for work. Never post or share it.',
    ],
    words: [
      { term: '명함 (myeongham)', means: 'business card', say: 'myuhng-hahm' },
      { term: '음식 (eumsik)', means: 'food', say: 'eum-shik' },
      { term: '잘 부탁드립니다 (jal butakdeurimnida)', means: 'please treat me well', say: 'jahl boo-tahk-deu-reem-nee-dah' },
      { term: '괜찮아요 (gwaenchanayo)', means: 'it’s all right', say: 'gwaen-chah-nah-yoh' },
      { term: '동료 (dongnyo)', means: 'coworker', say: 'dohng-nyoh' },
      { term: '팀 (tim)', means: 'team', say: 'teem' },
      { term: '소개 (sogae)', means: 'introduction', say: 'soh-gae' },
      { term: '이름 (ireum)', means: 'name', say: 'ee-reum' },
    ],
    homework: {
      deed: 'Write, rehearse and record your 4-line team introduction',
      how: '1. Write your 4-line introduction in Korean, with the right 예요 or 이에요 for your own name. 2. Read it aloud three times, slowly, with even beats. 3. Record a voice memo of the best take. 4. Make a pocket card with your intro, the question 뭐 좋아해요? and the phrase 괜찮아요. 5. If you have a language partner, a tutor or a friend who knows Korean, send them the recording. Keep the card and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'kor102-11',
    title: 'Reading a schedule: days, shifts and weekly plans',
    minutes: 13,
    goals: [
      'Read the seven days and a shift row in Korean',
      'Turn a 24-hour time into Korean words',
      'Confirm your hours in writing',
    ],
    steps: [
      {
        say: '이번 주 일정이에요. You have been hired part time at a café. The manager sends the week’s shifts in Korean, and your first job is to read them correctly.',
        board: {
          title: 'On the job · The shift sheet',
          lines: [
            '월요일   9:00~14:00   일해요',
            '화요일   쉬어요',
            '수요일   11:00~17:00   일해요',
            '~ means “from … to …”',
          ],
        },
      },
      {
        say: 'First the days. Each name is an element, plus 요일, which means “day of the week.” Moon, fire, water, wood, metal, earth and sun.',
        board: {
          title: 'The seven days',
          lines: [
            '월요일 Mon (moon)   화요일 Tue (fire)',
            '수요일 Wed (water)   목요일 Thu (wood)',
            '금요일 Fri (metal)   토요일 Sat (earth)',
            '일요일 Sun (sun)   주말 weekend',
          ],
        },
      },
      { say: 'Use the one-syllable name to remember each day. 월 is moon, so Monday. 목 is wood, so Thursday. 금 is metal, so Friday. Say all seven twice.' },
      { say: 'A day takes 에, like a clock time: 월요일에 일해요. So does 주말에, “on the weekend.” But 매일, “every day,” goes bare: 매일 일해요.' },
      { say: '쉬어요 means “rest,” and on a schedule it means a day off. 쉬다 is a regular verb: stem 쉬, plus 어요. 화요일에 쉬어요: “I rest on Tuesday.”' },
      {
        say: 'Schedules are often written in the 24-hour clock. To turn 14:00 into words, subtract 12 and add 오후. 14 is two o’clock in the afternoon: 오후 두 시.',
        board: {
          title: '24-hour → Korean',
          lines: [
            '9:00 → 오전 아홉 시',
            '14:00 → 오후 두 시   (14 − 12 = 2)',
            '17:00 → 오후 다섯 시',
            '12:00 → 정오 (noon);  0:00 → 자정 (midnight)',
          ],
        },
      },
      { say: 'Watch twelve. On a 12-hour sheet, “12” can be noon or midnight. Say 정오 for noon and 자정 for midnight, or ask. One wrong guess can cost you a shift.' },
      {
        say: 'Now read a full row: 수요일, 11:00~17:00, 일해요. “On Wednesday, from 11 a.m. to 5 p.m., I work.” Here is how I would say it.',
        board: {
          title: 'One row, read aloud',
          lines: [
            '수요일 11:00~17:00 일해요',
            '수요일에 일해요.',
            '오전 열한 시에 시작해요.   (starts)',
            '오후 다섯 시에 끝나요.   (ends)',
          ],
        },
      },
      { say: 'You do not need 시작해요 and 끝나요 yet. Just know they mean “starts” and “ends.” Your sheet already shows the times, so use the numbers.' },
      { say: 'Tools help. Put the week into Google Sheets, one row a day. Add each shift to Google Calendar with an alert, so a missed shift is rare.' },
      { say: 'Hours matter. Read your schedule, confirm it in writing and keep a copy. If hours or pay are unclear, ask in English, with a bilingual person.' },
      {
        say: 'The result is a reply to your manager. It is short, polite and specific, and it proves you read the sheet instead of nodding.',
        board: {
          title: 'The reply to the manager',
          lines: [
            '월요일 오전 아홉 시에 일해요.',
            '화요일에 쉬어요.',
            '맞아요?   감사합니다.',
            'English line: “Confirming Mon 9–2, Tue off.”',
          ],
        },
      },
      {
        lab: {
          title: 'The shift board',
          at: 0,
          intro: 'Come to the demonstration table. I have pinned a week of shifts to the board. Read each one to me.',
          steps: [
            {
              do: 'The board shows 목요일 at the top',
              ask: 'Which day is 목요일?',
              replies: ['Tuesday', 'Thursday', 'Friday'],
              right: 1,
              why: '목 means wood, and 목요일 is Thursday. 금요일 is Friday (metal), and 화요일 is Tuesday (fire).',
            },
            {
              do: 'Saturday’s row says 10:00~16:00',
              ask: 'How do you say 16:00?',
              replies: ['오후 네 시', '오후 사 시', '오전 열여섯 시'],
              right: 0,
              why: '16 − 12 = 4, so 오후 네 시. Hours use the native 네, never 사, and 오전 열여섯 시 does not exist.',
            },
            {
              do: 'A line says 주말',
              ask: 'Which sentence says “I rest on weekends”?',
              replies: ['주말을 쉬어요', '주말에 쉬어요', '주말에서 쉬어요'],
              right: 1,
              why: 'A day takes 에, and 주말 is a time word: 주말에 쉬어요.',
            },
            { do: 'A card says just “12,” with no 오전 or 오후', see: 'It could be noon or midnight. You ask the manager, “정오예요?” and she nods: noon. You asked instead of guessing.' },
          ],
          record: 'Write the week’s shifts as you would read them aloud, in Korean words.',
          after: 'You can now read the sheet a Korean manager sends. That is half the job done before you start.',
        },
      },
      {
        solve: {
          title: 'The week’s hours',
          prompt: 'Your shifts are 월요일 9:00~14:00, 수요일 11:00~17:00 and 토요일 10:00~16:00. How many hours do you work in the week?',
          answer: 17,
          unit: 'hours',
          hints: [
            'Work out each shift: end time minus start time.',
            'Monday 14 − 9 = 5. Wednesday 17 − 11 = 6. Saturday 16 − 10 = 6.',
            '5 + 6 + 6 = 17.',
          ],
          solution: 'Monday 14 − 9 = 5. Wednesday 17 − 11 = 6. Saturday 16 − 10 = 6. Total 5 + 6 + 6 = 17 hours.',
          after: 'Add up your hours every week. It is how you check your pay later.',
        },
      },
      { phrase: { text: '월요일에 일해요', say: 'woryoire ilhaeyo · wuh-ryoh-ee-reh il-heh-yoh', means: 'I work on Monday' } },
      { phrase: { text: '화요일에 쉬어요', say: 'hwayoire swieoyo · hwah-yoh-ee-reh shwee-uh-yoh', means: 'I rest on Tuesday; Tuesday is my day off' } },
      { phrase: { text: '주말에 쉬어요', say: 'jumare swieoyo · joo-mah-reh shwee-uh-yoh', means: 'I rest on the weekend' } },
      { phrase: { text: '매일 일해요', say: 'maeil ilhaeyo · mae-il il-heh-yoh', means: 'I work every day' } },
      { speak: { text: '수요일 오후 두 시에 일해요', say: 'suyoil ohu du sie ilhaeyo · soo-yoh-il oh-hoo doo shee-eh il-heh-yoh', means: 'I work on Wednesday at 2 p.m.' } },
      { speak: { text: '목요일에 쉬어요', say: 'mogyoire swieoyo · moh-gyoh-ee-reh shwee-uh-yoh', means: 'I rest on Thursday' } },
      { speak: { text: '맞아요? 감사합니다', say: 'majayo? gamsahamnida · mah-jah-yoh? gahm-sah-hahm-nee-dah', means: 'Is that right? Thank you' } },
      {
        check: {
          ask: 'Which day is 금요일?',
          replies: ['Thursday', 'Saturday', 'Friday'],
          right: 2,
          why: '금 means metal or gold, so 금요일 is Friday. 목 (wood) is Thursday and 토 (earth) is Saturday.',
        },
      },
      {
        check: {
          ask: 'A schedule says 14:00. How is it said in words?',
          replies: ['오후 두 시', '오후 십사 시', '오전 두 시'],
          right: 0,
          why: '14 − 12 = 2, so 오후 두 시. 오전 두 시 would be 2:00 a.m., and 십사 시 mixes the sets.',
        },
      },
      {
        check: {
          ask: 'Which sentence says “I work every day”?',
          replies: ['매일에 일해요', '매일을 일해요', '매일 일해요'],
          right: 2,
          why: '매일, “every day,” is a bare time word like 오늘 and 내일: 매일 일해요.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): I work on Monday', accept: ['월요일에 일해요', '저는 월요일에 일해요', 'woryoire ilhaeyo', 'wollyoire ilhaeyo', 'jeoneun woryoire ilhaeyo'], hint: 'day + 에, then 일해요' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): I rest on weekends', accept: ['주말에 쉬어요', '저는 주말에 쉬어요', 'jumare swieoyo', 'jumare swioyo', 'jeoneun jumare swieoyo'], hint: 'weekend + 에, then 쉬다 in polite style' } },
      {
        listen: {
          text: '금요일 오후 네 시에 일해요',
          ask: 'When does she work?',
          replies: ['Friday at 4 p.m.', 'Thursday at 4 p.m.', 'Friday at 4 a.m.'],
          right: 0,
          why: '금요일 is Friday, 오후 is p.m. and 네 시 is four o’clock. 목요일 would be Thursday.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do you turn 15:00 on a schedule into Korean words?',
          look: ['12', '오후', '세 시', 'subtract'],
          model: 'Subtract 12 to get 3, add 오후 for p.m., and say the hour with a native number: 오후 세 시. For 12:00, ask or say 정오 for noon.',
        },
      },
      { say: '수고했어요! Whenever a Korean sheet lands in your inbox, you now have a way in. Next, the tools that fill the gaps.' },
    ],
    recap: [
      'The days are an element plus 요일: 월 화 수 목 금 토 일. 주말 is the weekend, and a day takes 에: 월요일에 일해요.',
      'Turn a 24-hour time into words by subtracting 12 and adding 오후: 14:00 is 오후 두 시. Noon is 정오 and midnight is 자정.',
      '쉬어요 means rest or a day off. 매일, “every day,” goes bare, without 에.',
      'Confirm your schedule in writing with a short reply, add shifts to a calendar, and add up your hours each week.',
    ],
    words: [
      { term: '월요일 (woryoil)', means: 'Monday', say: 'wuh-ryoh-il' },
      { term: '화요일 (hwayoil)', means: 'Tuesday', say: 'hwah-yoh-il' },
      { term: '수요일 (suyoil)', means: 'Wednesday', say: 'soo-yoh-il' },
      { term: '목요일 (mogyoil)', means: 'Thursday', say: 'moh-gyoh-il' },
      { term: '금요일 (geumyoil)', means: 'Friday', say: 'geu-myoh-il' },
      { term: '토요일 (toyoil)', means: 'Saturday', say: 'toh-yoh-il' },
      { term: '일요일 (iryoil)', means: 'Sunday', say: 'ee-ryoh-il' },
      { term: '주말 (jumal)', means: 'weekend', say: 'joo-mahl' },
      { term: '쉬어요 (swieoyo)', means: 'rests; has a day off', say: 'shwee-uh-yoh' },
      { term: '매일 (maeil)', means: 'every day', say: 'mae-il' },
      { term: '정오 / 자정 (jeongo / jajeong)', means: 'noon / midnight', say: 'juhng-oh / jah-juhng' },
    ],
    homework: {
      deed: 'Build your own weekly schedule in Korean and add two shifts',
      how: '1. In Google Sheets or on paper, make seven rows with the days in Korean and columns for start, end and what you do (일해요, 공부해요, 쉬어요). 2. Fill in your real week, writing the times as Korean words. 3. Add the first two items to Google Calendar with an alert. 4. Take a screenshot or a photo of the sheet. 5. Say three rows aloud and record it. Keep the sheet and the recording.',
      link: 'https://calendar.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'kor102-12',
    title: 'Checking Korean you cannot yet read: tools and limits',
    minutes: 13,
    goals: [
      'Use a dictionary and a translator without over-trusting either',
      'Check the small words that flip a meaning',
      'Know when a person, not a tool, must answer',
    ],
    steps: [
      {
        say: '이번에는 문자 메시지예요. A customer leaves a Korean text for your manager, and you can half-read it. How do you report it honestly?',
        board: {
          title: 'On the job · The customer’s text',
          lines: [
            '안녕하세요.',
            '내일 오후 두 시에 와요.',
            '동생도 와요. 감사합니다.',
            'What does it say, and how sure are you?',
          ],
        },
      },
      {
        say: 'Read it yourself first. 내일 오후 두 시에 와요 is “comes tomorrow at 2 p.m.” 동생도 와요 is “my younger sibling comes too.” You know almost all of it.',
      },
      {
        say: 'Then use tools for the gaps. A dictionary, like Naver’s, gives words. A translator, like Papago or Google Translate, gives a sentence. It is a guess.',
        board: {
          title: 'A four-step check',
          lines: [
            '1. Read it yourself first',
            '2. Look up words; try a translator',
            '3. Check the small words and the numbers',
            '4. Confirm with the sender or a person',
          ],
        },
      },
      {
        say: 'Why only a guess? Korean drops “I” and “you” all the time. Our text never says who comes, so a translator picks someone, and it may pick wrong.',
        board: {
          title: 'The dropped subject',
          lines: [
            '내일 와요.',
            'Who comes? I? He? They?',
            'Tool: “He comes tomorrow.”',
            'Ask: 누가 와요?   Who is coming?',
          ],
        },
      },
      { say: 'Check the small words that flip meaning: 안 (not), 없어요 (none) and 도 (also). A tool can drop them, and one syllable turns “comes” into “doesn’t come.”' },
      {
        say: 'Always check numbers, times and names against the original. Say them aloud in Korean the way you drilled, and compare them to what the tool said.',
        board: {
          title: 'Check these every time',
          lines: [
            'Numbers, times and dates',
            'Negatives: 안, 없어요, 아니에요',
            'Names and places',
            'Who does what (the dropped subject)',
          ],
        },
      },
      { say: 'A second trick: translate the English back into Korean. If it looks very different from where you started, something got lost.' },
      { say: 'Writing is different. Do not paste a whole message into a translator and send the result. You cannot judge its politeness, and it may sound odd.' },
      { say: 'Instead, write short sentences from patterns you know, and use the tool to check words. Your simple Korean is easier to trust.' },
      { say: 'Privacy matters. A free translator may store what you paste. Keep a customer’s name, number, health or money details out. Use your workplace’s tool.' },
      { say: 'Some jobs are not for tools. For medical, legal, immigration or financial matters, you need a qualified interpreter, not a beginner with an app.' },
      {
        say: 'The result is a three-line report to your manager: what the text says, what you checked, and what you are unsure of. That earns trust.',
        board: {
          title: 'The report to the manager',
          lines: [
            'Says: comes tomorrow 2 PM; younger sibling too',
            'Checked: time and “too” read directly',
            'Unsure: who “comes.” I will ask 누가 와요?',
            'Do not guess; show your confidence',
          ],
        },
      },
      {
        lab: {
          title: 'Checking a note at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I have a note, and a tool that I have set to give a rough translation. Check it with me.',
          steps: [
            {
              do: 'The note says: 내일 안 와요. The tool says: “He comes tomorrow.”',
              ask: 'What did the tool drop?',
              replies: ['The word 안, the negative', 'The word 내일', 'The verb 와요'],
              right: 0,
              why: '안 means “not,” so the note says “doesn’t come tomorrow.” A tool that skips 안 reverses the meaning.',
            },
            { do: 'The note says: 세 시 오십 분. The tool says: “3:15”', see: 'You read 세 시 오십 분 as 3:50 yourself. The tool is wrong, and without checking numbers you would have been off by 35 minutes.' },
            {
              do: 'The note says: 내일 와요, with no subject',
              ask: 'What is the best move?',
              replies: ['Assume it is the customer', 'Ask 누가 와요?', 'Ignore the message'],
              right: 1,
              why: 'The subject is dropped, so you cannot know. Asking 누가 와요? is simple, polite and certain.',
            },
            {
              do: 'A customer’s health form arrives in Korean',
              ask: 'What is the right way to read it?',
              replies: ['Paste it into a free translator', 'Ask a qualified interpreter', 'Guess from the numbers'],
              right: 1,
              why: 'Health forms hold private details and need accuracy. A qualified interpreter keeps both safe.',
            },
          ],
          record: 'Write the three-line report you would send your manager about the note on this page.',
          after: 'You used the tools and kept your own judgment. That is exactly how professionals do it.',
        },
      },
      {
        solve: {
          title: 'How far off was the tool?',
          prompt: 'The note says 오후 세 시 오십 분. A translator says “3:15 p.m.” How many minutes apart are the two times?',
          answer: 35,
          unit: 'minutes',
          hints: [
            '세 시 오십 분 is 3:50.',
            'The tool gave 3:15. Count from 3:15 up to 3:50.',
            '50 − 15 = 35.',
          ],
          solution: '세 시 오십 분 = 3:50. The tool said 3:15. The difference is 50 − 15 = 35 minutes.',
          after: 'Thirty-five minutes is a missed appointment. It is why you check every number.',
        },
      },
      { phrase: { text: '누가 와요?', say: 'nuga wayo · noo-gah wah-yoh', means: 'Who is coming?' } },
      { phrase: { text: '안 와요', say: 'an wayo · ahn wah-yoh', means: 'doesn’t come; isn’t coming' } },
      { phrase: { text: '동생도 와요', say: 'dongsaengdo wayo · dohng-saeng-doh wah-yoh', means: 'My younger sibling is coming too' } },
      { phrase: { text: '다시 확인해요', say: 'dasi hwaginhaeyo · dah-shee hwah-gin-heh-yoh', means: 'I’ll check again' } },
      { speak: { text: '누가 와요?', say: 'nuga wayo · noo-gah wah-yoh', means: 'Who is coming?' } },
      { speak: { text: '내일 두 시, 맞아요?', say: 'naeil du si, majayo · nae-il doo shee, mah-jah-yoh', means: 'Tomorrow at two, is that right?' } },
      { speak: { text: '동생도 와요', say: 'dongsaengdo wayo · dohng-saeng-doh wah-yoh', means: 'My younger sibling is coming too' } },
      {
        check: {
          ask: 'Which parts of a translation should you check first?',
          replies: ['Numbers, times, names and negatives', 'Greetings and endings', 'How long the sentences are'],
          right: 0,
          why: 'Small words and numbers change meaning without changing the feel of the sentence. A wrong time or a lost 안 causes real trouble.',
        },
      },
      {
        check: {
          ask: 'A message says 내일 와요, with no subject. What do you do?',
          replies: ['Trust the tool’s “he”', 'Ask 누가 와요?', 'Guess it is the customer'],
          right: 1,
          why: 'Korean drops subjects, so neither you nor a tool can know. Ask. 누가 와요? takes seconds.',
        },
      },
      {
        check: {
          ask: 'Can you paste a customer’s health details into a free translator?',
          replies: ['Yes, it is free', 'No, keep private details out and use a qualified interpreter', 'Yes, if you delete the name'],
          right: 1,
          why: 'Free tools may store what you paste. Health matters need a qualified interpreter, and details can identify someone even without a name.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Who is coming?', accept: ['누가 와요', '누가 와요?', 'nuga wayo'], hint: 'the word for “who” as a doer, then 와요' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): My younger sibling is coming too', accept: ['동생도 와요', '제 동생도 와요', '저는 동생도 와요', 'dongsaengdo wayo', 'je dongsaengdo wayo', 'jeoneun dongsaengdo wayo'], hint: '도 takes the place of the tag' } },
      {
        listen: {
          text: '내일은 안 와요',
          ask: 'What did he say?',
          replies: ['He isn’t coming tomorrow', 'He is coming tomorrow', 'He has no tomorrow'],
          right: 0,
          why: '안 와요 means “doesn’t come.” The 은 after 내일 adds a contrast, “tomorrow, though, no.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own checking routine in four steps that you could follow with any Korean message, and say which step you would never skip.',
          example: '1 read it; 2 look up words; 3 check numbers and 안; 4 ask. Never skip step 3.',
        },
      },
      { say: '수고했어요! The point of every tool is to help you look carefully, not to look for you.' },
    ],
    recap: [
      'Read first, then use a dictionary and a translator, and treat the result as a guess to be checked.',
      'Check numbers, times, names, and the small words 안, 없어요, 아니에요 and 도. Korean drops subjects, so ask 누가 와요?',
      'Do not paste private details into a free tool. For medical, legal and financial matters, use a qualified interpreter.',
      'Report honestly in three lines: what it says, what you checked and what you are unsure of.',
    ],
    words: [
      { term: '번역 (beonyeok)', means: 'translation', say: 'buhn-yuhk' },
      { term: '사전 (sajeon)', means: 'dictionary', say: 'sah-juhn' },
      { term: '누가 (nuga)', means: 'who (as the doer)', say: 'noo-gah' },
      { term: '문자 (munja)', means: 'text message', say: 'moon-jah' },
      { term: '확인 (hwagin)', means: 'checking', say: 'hwah-gin' },
      { term: '통역 (tongyeok)', means: 'interpreting', say: 'tohng-yuhk' },
      { term: '다시 (dasi)', means: 'again', say: 'dah-shee' },
      { term: '메모 (memo)', means: 'note; memo', say: 'meh-moh' },
    ],
    homework: {
      deed: 'Test a translator on your own Korean and log what it gets wrong',
      how: '1. Write six simple Korean sentences using today’s patterns: two with 안 or 없어요, two with times, and two with 도. 2. Put them into a free translator, Papago or Google Translate, one at a time. These are your own sentences, with no private details in them. 3. For each, note whether it is right and what it got wrong (time, a negative, the subject). 4. Write three rules in your notebook about when to trust it and when to check. Keep the log.',
      link: 'https://papago.naver.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'kor102-13',
    title: 'Project 1 · Plan it: “My Korean Day”',
    minutes: 13,
    goals: [
      'Choose an audience and a goal for a real project',
      'Plan fourteen sentences from your own life',
      'Write a checklist that says when you are done',
    ],
    steps: [
      {
        say: '마지막 단원이에요! For four lessons you will build one real thing to keep: a Korean page about your day, and a recording of you saying it.',
        board: {
          title: 'Your project: My Korean Day',
          lines: [
            'One page: fourteen true sentences about you',
            'One recording: 60 to 90 seconds, in your voice',
            'Checked by you, then by a real person',
            'Four sittings: plan, do, check, show',
          ],
        },
      },
      { say: 'Why this one? It uses everything in this class: polite verbs, tags, numbers and times, family and likes, “not.” And you can really show it.' },
      {
        say: 'Start with an audience. A project with a reader is easier to write than one for nobody. Pick one real person or group who could hear this.',
        board: {
          title: 'Pick one audience',
          lines: [
            'A language partner or tutor',
            'Future Korean coworkers or classmates',
            'A host family or a pen pal you might have',
            'Yourself in six months (a time capsule)',
          ],
        },
      },
      { say: 'Then keep it small. Fourteen sentences is about a minute and a half of Korean. Small things get finished, and finished things get shown.' },
      {
        say: 'Here are the five sections. Each holds two or three sentences. You will fill them from your own life, so the facts are true and you remember them.',
        board: {
          title: 'The five sections',
          lines: [
            '1. Hello: name, work or school (3)',
            '2. Family and likes: have, like, don’t like (4)',
            '3. My day: three times and what you do (4)',
            '4. My week: a workday and the weekend (2)',
            '5. Closing: please treat me well (1)',
          ],
        },
      },
      { say: 'Write the facts in English first, plain and true: “I get up at seven.” Korean comes second, built from patterns you already own.' },
      { say: 'New words for the day. 일어나요 is “get up.” 아침 is morning, 점심 is lunch or midday, 저녁 is evening and 밤 is night. You will use all four.' },
      {
        say: 'Now the part most people skip: write down what “done” means before you start. Otherwise “done” is a feeling, and feelings are not checkable.',
        board: {
          title: 'The “done” checklist',
          lines: [
            '14 sentences, all about me and all true',
            'Every verb in the polite -요 style',
            'Every noun has its tag, and 에 / 에서 are right',
            'Hours native, minutes Sino; two kinds of “not”',
            'Recorded, 60–90 seconds; read by a real person',
          ],
        },
      },
      { say: 'A checklist also tells you when to stop. When every box is ticked, you are finished, and you can stop polishing. That is a professional habit.' },
      {
        say: 'Plan the four sittings now. Put them on your calendar, because a plan that is not scheduled is just a wish. Here are sensible lengths.',
        board: {
          title: 'The four sittings',
          lines: [
            '1 Plan: 25 minutes (this lesson)',
            '2 Do: 40 minutes (write and record)',
            '3 Check: 40 minutes (you, then a person)',
            '4 Show: 30 minutes (finish, share, name it)',
          ],
        },
      },
      { say: 'Tools are simple: a document or notebook, your phone’s voice memo app, and a dictionary like Naver’s. Make one folder called “My Korean Day.”' },
      { say: 'Mind your privacy. This page may be shared, so use your first name only. Leave out your address, phone number, school’s name and anything private.' },
      { say: 'If a sentence needs grammar you have not learned, say it simpler. “I wish I could…” can wait. “I like…” is enough. Say what you can say well.' },
      {
        solve: {
          title: 'Will it fit?',
          prompt: 'You will say fourteen sentences slowly, about 5 seconds each. How many seconds is that? The recording should be between 60 and 90 seconds.',
          answer: 70,
          unit: 'seconds',
          hints: [
            'Multiply the number of sentences by the seconds each.',
            '14 × 5.',
            '14 × 5 = 70.',
          ],
          solution: '14 sentences × 5 seconds = 70 seconds. That sits inside 60 to 90, so fourteen sentences is the right size.',
          after: 'Seventy seconds. The size is right, so let’s plan the words.',
        },
      },
      { phrase: { text: '일곱 시에 일어나요', say: 'ilgop sie ireonayo · il-gop shee-eh ee-ruh-nah-yoh', means: 'I get up at seven' } },
      { phrase: { text: '아침에 커피를 마셔요', say: 'achime keopireul masyeoyo · ah-chee-meh kuh-pee-reul mah-shuh-yoh', means: 'I drink coffee in the morning' } },
      { phrase: { text: '열한 시에 자요', say: 'yeolhan sie jayo · yuhl-hahn shee-eh jah-yoh', means: 'I go to sleep at eleven' } },
      { phrase: { text: '한국어를 공부해요', say: 'hangugeoreul gongbuhaeyo · hahn-goo-guh-reul gohng-boo-heh-yoh', means: 'I study Korean' } },
      { speak: { text: '일곱 시에 일어나요', say: 'ilgop sie ireonayo · il-gop shee-eh ee-ruh-nah-yoh', means: 'I get up at seven' } },
      { speak: { text: '열한 시에 자요', say: 'yeolhan sie jayo · yuhl-hahn shee-eh jah-yoh', means: 'I go to sleep at eleven' } },
      { speak: { text: '한국어를 공부해요', say: 'hangugeoreul gongbuhaeyo · hahn-goo-guh-reul gohng-boo-heh-yoh', means: 'I study Korean' } },
      {
        check: {
          ask: 'Which is a good audience for your project?',
          replies: ['Everyone in the world', 'A language partner or tutor you could actually send it to', 'No one in particular'],
          right: 1,
          why: 'A real, specific reader keeps the writing clear and gives you someone to check it with. “Everyone” and “no one” give you nobody.',
        },
      },
      {
        check: {
          ask: 'Which is a checkable item for a “done” list?',
          replies: ['It feels good', 'Every verb is in the polite -요 style', 'It is long enough'],
          right: 1,
          why: 'You can look at each verb and tick it. “Feels good” and “long enough” are not measurable.',
        },
      },
      {
        check: {
          ask: 'You want a sentence that needs grammar you have not learned. What do you do?',
          replies: ['Say it more simply with patterns you know', 'Paste it into a translator and use the result', 'Leave it out and add nothing'],
          right: 0,
          why: 'Your project should hold what you can say well. A translated sentence you cannot check is a risk, and a simpler sentence is yours.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): I get up at seven', accept: ['일곱 시에 일어나요', '저는 일곱 시에 일어나요', 'ilgop sie ireonayo', 'jeoneun ilgop sie ireonayo'], hint: 'native 7 + 시 + 에, then 일어나요' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): I drink coffee in the morning', accept: ['아침에 커피를 마셔요', '저는 아침에 커피를 마셔요', 'achime keopireul masyeoyo', 'jeoneun achime keopireul masyeoyo'], hint: '아침 takes 에, then coffee + 를 + drink' } },
      {
        listen: {
          text: '저는 아침에 학교에 가요',
          ask: 'Where does she go in the morning?',
          replies: ['To the library', 'To school', 'To a café'],
          right: 1,
          why: '아침에 is “in the morning,” and 학교에 가요 is “go to school.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your audience in one sentence, then list the five sections with two or three true facts for each, in English.',
          example: 'Audience: my language partner. Day: I get up at 7, drink coffee, study at 8 …',
        },
      },
      { say: '잘했어요! A good plan is half the project. Next time you turn the plan into Korean.' },
    ],
    recap: [
      'A real project starts with a real audience and a small size: fourteen true sentences and a recording of about 70 seconds.',
      'Five sections: hello, family and likes, my day, my week, closing. Write the facts in English first, then build Korean from patterns.',
      'Write the “done” checklist before you start, so finishing is something you can check and not a feeling.',
      'Schedule four sittings, keep one folder, and keep private details out.',
    ],
    words: [
      { term: '일어나요 (ireonayo)', means: 'gets up', say: 'ee-ruh-nah-yoh' },
      { term: '점심 (jeomsim)', means: 'lunch; midday', say: 'juhm-sheem' },
      { term: '저녁 (jeonyeok)', means: 'evening; dinner', say: 'juh-nyuhk' },
      { term: '밤 (bam)', means: 'night', say: 'bahm' },
      { term: '계획 (gyehoek)', means: 'plan', say: 'gyeh-hwehk' },
      { term: '목표 (mokpyo)', means: 'goal', say: 'mohk-pyoh' },
      { term: '문장 (munjang)', means: 'sentence', say: 'moon-jahng' },
      { term: '연습 (yeonseup)', means: 'practice', say: 'yuhn-seup' },
    ],
    homework: {
      deed: 'Write the one-page plan for “My Korean Day”',
      how: '1. In one sentence in English, write who your project is for and why. 2. List the five sections and write two or three true facts in English under each. 3. Copy the “done” checklist from this lesson and add one item of your own. 4. Put your next three sittings on your calendar, with dates. 5. Make a folder called “My Korean Day” and save the plan in it as page one.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'kor102-14',
    title: 'Project 2 · Do it: write the page and record take one',
    minutes: 13,
    goals: [
      'Turn your facts into Korean with a pattern box',
      'Look up only the words you need, and check them',
      'Record a first take you can improve',
    ],
    steps: [
      {
        say: '이제 만들어요! Today you write the page and record a first take. It will not be perfect, and it is not meant to be. The next lesson is for fixing it.',
        board: {
          title: 'How the writing goes',
          lines: [
            '1. Take one English fact',
            '2. Find its pattern in the pattern box',
            '3. Fill the blanks from your own life',
            '4. Read it aloud once',
          ],
        },
      },
      {
        say: 'Here is your pattern box. Almost every sentence in the project comes from one of these. Keep it beside you as you write.',
        board: {
          title: 'The pattern box',
          lines: [
            '저는 ___예요 / ___이에요.   제 이름은 ___예요.',
            '___에서 일해요 / 공부해요.   ___이/가 있어요 / 없어요.',
            '___을/를 좋아해요.   안 ___ .   ___ 아니에요.',
            '___ 시에 ___ .   ___요일에 ___ .   주말에 ___ .',
          ],
        },
      },
      {
        say: 'A worked case from Mike’s page. First the plain English facts, then each Korean sentence beside its pattern. Notice how short each one is.',
        board: {
          title: 'Mike’s sections 1 and 2',
          lines: [
            '제 이름은 마이크예요.   (name pattern)',
            '저는 학생이에요.   (noun + 이에요)',
            '동생이 있어요.   (있어요)',
            '커피를 좋아해요. 비를 안 좋아해요.   (likes, not)',
          ],
        },
      },
      { say: '제 이름은 마이크예요 means “my name is Mike.” 제 is “my” and 이름 is “name,” and the 은 marks the topic. It is the natural way to start.' },
      {
        say: 'Section three is your day. Use a time with 에, or a part of the day with 에, then a verb. Here is the pattern with real examples.',
        board: {
          title: 'Mike’s section 3: my day',
          lines: [
            '일곱 시에 일어나요.',
            '아침에 커피를 마셔요.',
            '오전 아홉 시에 학교에 가요.',
            '열한 시에 자요.',
          ],
        },
      },
      { say: 'Look up only the nouns you need, like a hobby or a job. In a dictionary like Naver’s, copy a verb’s dictionary form and run the three-step test.' },
      { say: 'One idea in each sentence. If you want to say two things, say two sentences. Short sentences are easier to say, to hear and to check.' },
      { say: 'Do not paste your whole page into a translator. Lesson twelve showed why: it hides who does what and can get politeness wrong.' },
      {
        say: 'Lay out the page so you can read it aloud and check it later. Korean on top, English underneath, and a number on each sentence.',
        board: {
          title: 'The page layout',
          lines: [
            '1. 제 이름은 마이크예요.',
            '   My name is Mike.',
            '2. 저는 학생이에요.',
            '   I am a student.   (one pair per sentence)',
          ],
        },
      },
      { say: 'Recording tips: a quiet room, your phone’s voice memo, the phone a hand from your mouth. Read slowly, with even beats, pausing at each period.' },
      { say: 'Watch the sounds you drilled. 일어나요 is said i-reo-na-yo, because the ㄹ jumps to the next vowel. And 있어요 is i-sseo-yo. Listen for linking, not letters.' },
      { say: 'If you stumble, record that sentence again, not the whole thing. Make a note of the one that tripped you. It goes on your error log tomorrow.' },
      { say: 'Save two files today: the page and take one, with the date in each name. You will want the first take later, to hear how far you came.' },
      {
        lab: {
          title: 'Building sentences from the blocks',
          at: 1,
          intro: 'Come to the letter blocks. Jihoon has laid out pieces of sentences. Choose the ones that complete each sentence correctly.',
          steps: [
            {
              do: 'Jihoon starts: 제 이름은 마이크___',
              ask: 'Which ending finishes it?',
              replies: ['이에요', '예요', '가에요'],
              right: 1,
              why: '마이크 ends in the vowel ㅡ, so 예요. 이에요 is for names ending in a floor.',
            },
            {
              do: 'He lays out: 열한 ___에 자요',
              ask: 'Which word is missing before 에?',
              replies: ['시', '분', '살'],
              right: 0,
              why: '열한 is the native 11 before 시, the hour word. 분 is minutes and 살 is years of age.',
            },
            { do: 'He puts down 커피 and asks for the tag', see: 'You pick 를, because 커피 ends in a vowel and is the thing liked. He stacks it: 커피를 좋아해요.' },
            {
              do: 'He lays out: 아침__ 커피를 마셔요',
              ask: 'Does 아침 take 에?',
              replies: ['Yes: 아침에', 'No, it stays bare', 'No, it takes 에서'],
              right: 0,
              why: '아침 is a part of the day, a time word like 오후, and it takes 에. (오늘 and 내일 are the bare ones.)',
            },
          ],
          record: 'Write your section 3 in Korean, three or four sentences, using only the pattern box.',
          after: 'Look at that. You never needed a long grammar rule, only the patterns and a short check each time.',
        },
      },
      { phrase: { text: '제 이름은 마이크예요', say: 'je ireumeun maikeuyeyo · jeh ee-reu-meun mah-ee-keu-yeh-yoh', means: 'My name is Mike' } },
      { phrase: { text: '주말에 친구를 만나요', say: 'jumare chingureul mannayo · joo-mah-reh chin-goo-reul mahn-nah-yoh', means: 'I meet friends on the weekend' } },
      { phrase: { text: '저녁에 집에서 먹어요', say: 'jeonyeoge jibeseo meogeoyo · juh-nyuh-geh jee-beh-suh muh-guh-yoh', means: 'I eat at home in the evening' } },
      { phrase: { text: '아침에 학교에 가요', say: 'achime hakgyoe gayo · ah-chee-meh hahk-kkyoh-eh gah-yoh', means: 'I go to school in the morning' } },
      { speak: { text: '제 이름은 마이크예요', say: 'je ireumeun maikeuyeyo · jeh ee-reu-meun mah-ee-keu-yeh-yoh', means: 'My name is Mike' } },
      { speak: { text: '저녁에 집에서 먹어요', say: 'jeonyeoge jibeseo meogeoyo · juh-nyuh-geh jee-beh-suh muh-guh-yoh', means: 'I eat at home in the evening' } },
      { speak: { text: '주말에 친구를 만나요', say: 'jumare chingureul mannayo · joo-mah-reh chin-goo-reul mahn-nah-yoh', means: 'I meet friends on the weekend' } },
      {
        check: {
          ask: 'What is the best way to turn a fact into a Korean sentence?',
          replies: ['Translate the English word for word with an app', 'Find the pattern and fill its blanks from your life', 'Copy a sentence you cannot check'],
          right: 1,
          why: 'Patterns you own are easy to check. Word-for-word translation of English gives odd Korean, and a sentence you cannot check is a gamble.',
        },
      },
      {
        check: {
          ask: 'Why do you record just the sentence you stumbled on?',
          replies: ['It saves time and shows you the one weak spot', 'It makes the recording sound perfect', 'It lets you skip the page'],
          right: 0,
          why: 'Re-recording only the weak sentence is quick, and it points you at what to practice. The weak spot goes on your error log.',
        },
      },
      {
        check: {
          ask: 'Which should NOT be on a page you may share?',
          replies: ['Your first name', 'Your home address', 'Your favorite food'],
          right: 1,
          why: 'An address, a phone number and your school’s name are private. A first name and a favorite food are fine to share.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): My name is Mike', accept: ['제 이름은 마이크예요', '마이크예요', '저는 마이크예요', 'je ireumeun maikeuyeyo', 'jeoneun maikeuyeyo', 'maikeuyeyo'], hint: 'my + name + 은, then the name + 예요' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): I eat at home in the evening', accept: ['저녁에 집에서 먹어요', '저는 저녁에 집에서 먹어요', 'jeonyeoge jibeseo meogeoyo', 'jeoneun jeonyeoge jibeseo meogeoyo'], hint: 'evening + 에, home + 에서, then 먹어요' } },
      {
        listen: {
          text: '주말에 친구를 만나요',
          ask: 'What does she do on the weekend?',
          replies: ['She meets friends', 'She rests at home', 'She studies Korean'],
          right: 0,
          why: '주말에 is “on the weekend,” and 친구를 만나요 is “meet a friend.”',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how do you build a Korean sentence from an English fact when you meet a verb you have not used before?',
          look: ['stem', '아요', '어요', 'pattern'],
          model: 'Find the dictionary form, cut 다 to get the stem, look at its last vowel to choose 아요 or 어요, then place it in a pattern with the right tags.',
        },
      },
      { say: '수고했어요! You now have a page and a take. In the next lesson you check them and make them better.' },
    ],
    recap: [
      'Work in four moves: take an English fact, find its pattern, fill the blanks from your life, read it aloud.',
      'The pattern box covers almost everything: names, 있어요 / 없어요, 좋아해요, 안, times with 에, days and weekends.',
      'Look up only the words you need, keep one idea in each sentence, and do not translate a whole page with an app.',
      'Record slowly, in a quiet room, re-record only a sentence you stumble on, and save the page and take one with dates.',
    ],
    words: [
      { term: '제 (je)', means: 'my', say: 'jeh' },
      { term: '초안 (choan)', means: 'draft', say: 'choh-ahn' },
      { term: '녹음 (nogeum)', means: 'recording', say: 'noh-geum' },
      { term: '파일 (pail)', means: 'file', say: 'pah-il' },
      { term: '천천히 (cheoncheonhi)', means: 'slowly', say: 'chuhn-chuhn-hee' },
      { term: '소리 (sori)', means: 'sound; voice', say: 'soh-ree' },
      { term: '휴대폰 (hyudaepon)', means: 'mobile phone', say: 'hyoo-dae-pohn' },
      { term: '노트 (noteu)', means: 'notebook', say: 'noh-teu' },
    ],
    homework: {
      deed: 'Write the full 14-sentence page and record take one',
      how: '1. Open your plan. Using the pattern box, write fourteen Korean sentences, with the English under each. 2. Look up only the nouns you need. Run the three-step test on any new verb. 3. Read the page aloud once, slowly. 4. In a quiet room, record take one in your phone’s voice memo, aiming for 60 to 90 seconds. 5. Save the page and the recording in your “My Korean Day” folder with today’s date in the names.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'kor102-15',
    title: 'Project 3 · Check and improve: self-check, reader, take two',
    minutes: 13,
    goals: [
      'Check your page in four passes and keep an error log',
      'Ask a real person for feedback safely and well',
      'Record a second take and hear the difference',
    ],
    steps: [
      {
        say: '이제 고칠 시간이에요. Everyone’s first draft has mistakes. Professionals do not skip checking, because checking is where most of the improvement comes from.',
        board: {
          title: 'The improvement loop',
          lines: [
            '1. Check it yourself, in four passes',
            '2. Keep an error log',
            '3. Ask a real person to read it',
            '4. Fix, then record take two',
          ],
        },
      },
      {
        say: 'Check yourself in four passes, one thing at a time. A single pass for everything misses things, and one thing per pass is quick.',
        board: {
          title: 'The four passes',
          lines: [
            'Pass 1: every verb. Stem plus 아요 or 어요?',
            'Pass 2: every noun. Its tag, 에 or 에서?',
            'Pass 3: numbers and times. Native or Sino?',
            'Pass 4: “not” and 있어요 / 없어요',
          ],
        },
      },
      {
        say: 'A worked case: four mistakes from a real draft. Find the rule behind each one and you will recognize it in your own page.',
        board: {
          title: 'Four draft errors',
          lines: [
            '✗ 저는 커피가 좋아해요 → ✓ 커피를 (좋아해요 takes 를)',
            '✗ 도서관에 공부해요 → ✓ 도서관에서 (an action)',
            '✗ 열다섯 분 → ✓ 십오 분 (minutes are Sino)',
            '✗ 저가 가요 → ✓ 제가 가요',
          ],
        },
      },
      { say: 'Keep an error log. A table with three columns: the sentence, what was wrong, and the rule. It is the most personal textbook you will ever own.' },
      { say: 'Now ask a real person. A language-exchange partner on an app like HelloTalk or Tandem is free. A tutor on a site like italki costs money.' },
      {
        say: 'Make it easy for them. Send the page, say how long it is, and ask three specific questions. Vague questions get vague answers.',
        board: {
          title: 'The message to your reader',
          lines: [
            'Hi! I’m learning Korean. Could you read this?',
            '1. Is anything wrong?',
            '2. Is anything awkward, even if correct?',
            '3. Could you say it slowly so I can compare?',
          ],
        },
      },
      { say: 'Natural and correct differ. Koreans drop tags and subjects in speech. If a reader says “we usually say…,” ask if yours is wrong or just less common.' },
      {
        say: 'Stay safe. Use your first name only. Keep your address, phone, school and money details out of any chat, and stop if anyone makes you uncomfortable.',
        board: {
          title: 'Safe feedback',
          lines: [
            'First name only; no address, phone or school',
            'Stay inside the app at first',
            'Never pay anyone outside the platform',
            'If it feels wrong, stop',
          ],
        },
      },
      { say: 'Take feedback calmly. Pick two or three fixes that matter most, not all of them. Add each one to your error log, and say 감사합니다 to your reader.' },
      { say: 'If you cannot tell whether a correction is right, look up the rule or ask a tutor. One reader’s habit is not always a rule.' },
      { say: 'Then record take two. Listen to take one first: are the beats even, do sounds link, do you pause at each period? Fix those, keep the better one.' },
      { say: 'Count your progress. Number of errors in take one, number now. Seeing the number fall is the best motivation a learner has.' },
      {
        lab: {
          title: 'Spot the errors at the snack cart',
          at: 2,
          intro: 'Come to the snack cart. Jihoon has written a draft on the price board, with mistakes. Find each one.',
          steps: [
            {
              do: 'He wrote: 학교를 가요',
              ask: 'Which tag goes with 가요?',
              replies: ['에', '에서', '가'],
              right: 0,
              why: 'Going to a place takes 에: 학교에 가요. 를 would make the school the thing acted on.',
            },
            {
              do: 'He wrote: 삼 시에 자요',
              ask: 'What is wrong?',
              replies: ['Nothing is wrong', 'The hour must be native: 세 시', '자요 is the wrong verb'],
              right: 1,
              why: 'Hours use native numbers, and 3 before 시 is 세. 삼 시 mixes the sets.',
            },
            {
              do: 'He wrote: 동생이 안 있어요',
              ask: 'How should it read?',
              replies: ['동생이 없어요', '동생이 안 있어요 is fine', '동생을 안 있어요'],
              right: 0,
              why: '“Have none” is 없어요, never 안 있어요.',
            },
            {
              do: 'He wrote: 저는 학생 안이에요',
              ask: 'How do you say “I am not a student”?',
              replies: ['저는 안 학생이에요', '저는 학생이 아니에요', '저는 학생 안 해요'],
              right: 1,
              why: 'A noun uses 이/가 아니에요, and 안 is for verbs.',
            },
          ],
          record: 'Add these four to your error log, each with its rule, then do your own four-pass check.',
          after: 'Four mistakes, four rules. Your own page will have the same kinds, and now you know where to look.',
        },
      },
      {
        solve: {
          title: 'How good was take one?',
          prompt: 'Your page has 14 sentences. In take one, 4 of them had an error. What percent of the sentences were correct? Give a number to one decimal place.',
          answer: 71.4,
          tolerance: 0.5,
          unit: 'percent',
          hints: [
            'Correct sentences = 14 − 4.',
            'That is 10 correct sentences out of 14.',
            '10 ÷ 14 ≈ 0.714, which is 71.4%.',
          ],
          solution: '14 − 4 = 10 correct. 10 ÷ 14 ≈ 0.714, so about 71.4% were correct.',
          after: 'A number gives you something to beat. Aim to raise it with take two.',
        },
      },
      { phrase: { text: '질문 있어요', say: 'jilmun isseoyo · jil-moon ee-ssuh-yoh', means: 'I have a question' } },
      { phrase: { text: '어색해요?', say: 'eosaekhaeyo · uh-sehk-keh-yoh', means: 'Does it sound awkward?' } },
      { phrase: { text: '틀려요', say: 'teullyeoyo · teul-lyuh-yoh', means: 'It’s wrong' } },
      { phrase: { text: '고쳐요', say: 'gochyeoyo · goh-chyuh-yoh', means: 'I fix it; I’ll correct it' } },
      { speak: { text: '질문 있어요', say: 'jilmun isseoyo · jil-moon ee-ssuh-yoh', means: 'I have a question' } },
      { speak: { text: '다시 해요', say: 'dasi haeyo · dah-shee heh-yoh', means: 'I’ll do it again' } },
      { speak: { text: '맞아요? 감사합니다', say: 'majayo? gamsahamnida · mah-jah-yoh? gahm-sah-hahm-nee-dah', means: 'Is that right? Thank you' } },
      {
        check: {
          ask: 'Why check in four passes, one thing each?',
          replies: ['It is quicker than any other way', 'One thing at a time catches what an all-at-once read misses', 'It means you need no reader'],
          right: 1,
          why: 'Your eye can only watch one kind of mistake well at a time. Four short passes catch more than one long glance.',
        },
      },
      {
        check: {
          ask: 'A reader says a sentence is correct but “not what we’d say.” What do you do?',
          replies: ['Delete it', 'Ask whether it is wrong or just less common', 'Argue that it is correct'],
          right: 1,
          why: 'Correct and natural differ. Ask, and decide whether to change it. Often a short, simple version is the best.',
        },
      },
      {
        check: {
          ask: 'A new language partner asks for your address and phone number. What do you do?',
          replies: ['Send them, since you are friends now', 'Keep them private and stay inside the app', 'Send only the address'],
          right: 1,
          why: 'Keep private details out of a new chat. You can share as much as you like later, once you really know someone.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): I have a question', accept: ['질문 있어요', '질문이 있어요', 'jilmun isseoyo', 'jilmuni isseoyo'], hint: 'question + 있어요' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): It’s wrong', accept: ['틀려요', '틀렸어요', 'teullyeoyo', 'teulryeoyo', 'teullyeosseoyo'], hint: 'the verb 틀리다 in the polite style' } },
      {
        listen: {
          text: '질문이 있어요',
          ask: 'What does he say?',
          replies: ['He has a question', 'He has no question', 'He wants to know the price'],
          right: 0,
          why: '질문 is “question,” and 이 있어요 says he has one.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Start your error log: write three mistakes you found in your own draft, each with the rule that fixes it.',
          example: '학교를 가요 → 학교에 가요 · going takes 에',
        },
      },
      { say: '잘했어요! Your page is clearer and your voice is steadier. Next is the last step: finish, show and name it.' },
    ],
    recap: [
      'Check in four passes, one at a time: verbs, tags, numbers and times, then “not” and 있어요 / 없어요.',
      'Keep an error log: the sentence, what was wrong and the rule. It becomes your own study sheet.',
      'Ask a real reader three specific questions, keep your details private, and take two or three fixes at a time.',
      'Record take two, compare it with take one, and keep a number that shows your progress.',
    ],
    words: [
      { term: '어색해요 (eosaekhaeyo)', means: 'sounds awkward', say: 'uh-sehk-keh-yoh' },
      { term: '틀려요 (teullyeoyo)', means: 'is wrong', say: 'teul-lyuh-yoh' },
      { term: '고쳐요 (gochyeoyo)', means: 'fixes; corrects', say: 'goh-chyuh-yoh' },
      { term: '피드백 (pideubaek)', means: 'feedback', say: 'pee-deu-baek' },
      { term: '질문 (jilmun)', means: 'question', say: 'jil-moon' },
      { term: '발음 (bareum)', means: 'pronunciation', say: 'bah-reum' },
      { term: '비교 (bigyo)', means: 'comparison', say: 'bee-gyoh' },
      { term: '수정 (sujeong)', means: 'revision; correction', say: 'soo-juhng' },
    ],
    homework: {
      deed: 'Check your page, log errors, get a reader and record take two',
      how: '1. Do the four passes on your page, one at a time, and mark each error. 2. Start an error log with the sentence, the mistake and the rule, for at least five items. 3. Send the page to one real reader, such as a language partner, tutor or Korean-speaking friend, with your three questions. Keep private details out. 4. Fix the two or three most important items. 5. Record take two and compare it with take one. Count the errors in each.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'kor102-16',
    title: 'Project 4 · Finish and show it: résumé, interview, next',
    minutes: 13,
    goals: [
      'Finish the project and share it with a real person',
      'Name it honestly on a résumé and in an interview',
      'Choose your next steps in Korean',
    ],
    steps: [
      {
        say: '거의 다 왔어요! The last step has three jobs: finish it, show it, and say what it is. A project nobody sees is only half a project.',
        board: {
          title: 'The finish line',
          lines: [
            'Every checklist box ticked, so stop polishing',
            'The final page and the final recording',
            'Shown to at least one real person',
            'Named honestly, in a line you can say',
          ],
        },
      },
      { say: 'Finish means finish. Check the list from lesson thirteen. If every box is ticked, you are done, because two good takes beat ten tired ones.' },
      {
        say: 'Put the final things together in your folder. Three files are enough, and they are easy to open for anyone you share them with.',
        board: {
          title: 'The final package',
          lines: [
            'my-korean-day-page.pdf   (Korean + English)',
            'my-korean-day-take2.m4a   (your best take)',
            'error-log.pdf   (what you learned)',
            'Keep all three in one folder, with dates',
          ],
        },
      },
      { say: 'Now show it. Send it to your reader, tutor or a friend with one line: “Here is what I made in my Korean class.” Showing it makes it real.' },
      { say: 'Keep it private if you wish; a shared folder link is plenty. If you post anything public, make sure it holds only your first name.' },
      {
        say: 'On a résumé, be exact. State the level, then one or two things you can truly do. Employers can test claims, and a modest, true line is trusted.',
        board: {
          title: 'A résumé line',
          lines: [
            'Languages: Korean (beginner)',
            '— can introduce myself, talk about family, likes and my day,',
            '   tell time and read a weekly schedule',
            'Project: “My Korean Day” (page + recording)',
          ],
        },
      },
      { say: 'Do not write “fluent,” “conversational” or “proficient.” After one class and a project, “beginner” with real examples is true, and honest lasts.' },
      {
        say: 'In an interview, tell the project in four beats: what you made, why, how you checked it, and what you learned. Thirty seconds is enough.',
        board: {
          title: 'The 30-second answer',
          lines: [
            'WHAT: a page and a recording about my day, in Korean',
            'WHY: to use what I learned in a real situation',
            'HOW: I checked it myself, then a reader read it',
            'LEARNED: I keep an error log, and my beginner Korean improved',
          ],
        },
      },
      { say: 'Add one line of Korean to show, not claim: 한국어를 공부해요. 아직 초급이에요. “I study Korean. I’m still a beginner.” 아직 means “still.”' },
      {
        say: 'What comes next? KOR 103 and 104. Beyond the game there is a real test and there are real classes. Pick one step and put a date on it.',
        board: {
          title: 'Your next steps',
          lines: [
            'KOR 103 and 104, here at Manytongues',
            'TOPIK I, the official beginner test (check dates)',
            'A King Sejong Institute class, if one is near you',
            'A weekly language-exchange chat',
          ],
        },
      },
      { say: 'Habit beats intensity. Fifteen minutes a day, five days a week, adds up. Say something aloud every day, even to yourself.' },
      { say: 'Keep your error log. It is the one document that shows exactly what you in particular get wrong, and a tutor will love it.' },
      {
        lab: {
          title: 'Interview rehearsal at the table',
          at: 0,
          intro: 'Come to the demonstration table. I will play the interviewer. Answer honestly, the way you would in a real interview.',
          steps: [
            {
              do: 'The interviewer asks: “It says you know Korean. How well?”',
              ask: 'Which answer is best?',
              replies: ['“I’m fluent.”', '“I’m a beginner. I can introduce myself and talk about my day.”', '“A little. I’d rather not say.”'],
              right: 1,
              why: 'A true level with two real examples is trusted. “Fluent” invites a test you would fail, and hiding the level sounds evasive.',
            },
            { do: 'She asks: “Can you show me something you made?”', see: 'You open your folder and show the one-page “My Korean Day” and play ten seconds of the recording. She nods and asks one question about it.' },
            {
              do: 'She asks: “How did you know it was right?”',
              ask: 'What do you say?',
              replies: ['“I checked in four passes, and a reader read it.”', '“It sounded right.”', '“I used a translator.”'],
              right: 0,
              why: 'A process you can describe shows you are reliable. “It sounded right” and “a translator” are not checks.',
            },
            {
              do: 'She asks: “What would you like to learn next?”',
              ask: 'Which answer is best?',
              replies: ['“Nothing, I’m done.”', '“I plan to study KOR 103 and take the beginner TOPIK.”', '“Whatever you tell me.”'],
              right: 1,
              why: 'A specific next step shows direction. A real plan is what employers like to hear.',
            },
          ],
          record: 'Write your own 30-second answer, in English, in four beats: what, why, how and what you learned.',
          after: 'That went well. Honest, specific and short is the best answer to nearly any interview question.',
        },
      },
      {
        solve: {
          title: 'How much study is that?',
          prompt: 'You plan to study 15 minutes a day, 5 days a week, for 4 weeks. How many hours is that in all?',
          answer: 5,
          unit: 'hours',
          hints: [
            'First, minutes a week: 15 × 5.',
            '75 minutes a week, for 4 weeks, is 300 minutes.',
            '300 ÷ 60 = 5.',
          ],
          solution: '15 × 5 = 75 minutes a week. 75 × 4 = 300 minutes. 300 ÷ 60 = 5 hours.',
          after: 'Five hours in a month, hardly noticed. That is how a language is learned.',
        },
      },
      { phrase: { text: '매일 연습해요', say: 'maeil yeonseupaeyo · mae-il yuhn-seu-peh-yoh', means: 'I practice every day' } },
      { phrase: { text: '계속 공부해요', say: 'gyesok gongbuhaeyo · gyeh-sohk gohng-boo-heh-yoh', means: 'I keep studying' } },
      { phrase: { text: '열심히 해요', say: 'yeolsimhi haeyo · yuhl-shim-hee heh-yoh', means: 'I work hard' } },
      { phrase: { text: '아직 초급이에요', say: 'ajik chogeubieyo · ah-jik choh-geu-bee-eh-yoh', means: 'I’m still a beginner' } },
      { speak: { text: '한국어를 공부해요', say: 'hangugeoreul gongbuhaeyo · hahn-goo-guh-reul gohng-boo-heh-yoh', means: 'I study Korean' } },
      { speak: { text: '아직 초급이에요', say: 'ajik chogeubieyo · ah-jik choh-geu-bee-eh-yoh', means: 'I’m still a beginner' } },
      { speak: { text: '매일 연습해요', say: 'maeil yeonseupaeyo · mae-il yuhn-seu-peh-yoh', means: 'I practice every day' } },
      {
        check: {
          ask: 'Which résumé line is honest after one class and one project?',
          replies: ['Korean: fluent', 'Korean: conversational, ready to interpret', 'Korean: beginner (can introduce myself and talk about my day)'],
          right: 2,
          why: 'A true level with real examples can be tested and trusted. “Fluent” and “ready to interpret” overstate what a beginner can do.',
        },
      },
      {
        check: {
          ask: 'What are the four beats of a 30-second project answer?',
          replies: ['Name, age, school, job', 'What I made, why, how I checked it, what I learned', 'Hello, thanks, goodbye, questions'],
          right: 1,
          why: 'What, why, how and what you learned. That covers the project and shows your process in half a minute.',
        },
      },
      {
        check: {
          ask: 'Which next step is specific enough to act on?',
          replies: ['Study more someday', 'Book the beginner TOPIK for next spring and finish KOR 103 first', 'Become fluent'],
          right: 1,
          why: 'A dated, concrete step is something you can do. “Someday” and “fluent” are wishes.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): I practice every day', accept: ['매일 연습해요', '저는 매일 연습해요', 'maeil yeonseupaeyo', 'maeil yeonseuphaeyo', 'jeoneun maeil yeonseupaeyo'], hint: 'every day goes bare, then 연습해요' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): I keep studying', accept: ['계속 공부해요', '저는 계속 공부해요', 'gyesok gongbuhaeyo', 'jeoneun gyesok gongbuhaeyo'], hint: 'the word for “keep on,” then 공부해요' } },
      {
        listen: {
          text: '열심히 해요',
          ask: 'What does he say?',
          replies: ['I work hard', 'I’m busy', 'I’m resting'],
          right: 0,
          why: '열심히 means “diligently,” and 해요 is “do.” He is working hard. 바빠요 is busy, and 쉬어요 is rest.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words how you would describe your Korean level and project in an interview, honestly and in about thirty seconds.',
          look: ['beginner', 'project', 'checked', 'learned'],
          model: 'I’m a beginner in Korean. I made a page and a recording about my day, checked it myself and with a reader, and kept an error log. I can introduce myself, talk about my day and tell time.',
        },
      },
      { say: '정말 수고했어요! You started this class reading hangul. Now you have made something real in Korean and you can say honestly what you can do. 잘했어요!' },
    ],
    recap: [
      'Finish means every checklist box ticked. Gather the page, your best take and the error log in one folder.',
      'Show it to at least one real person, and keep private details out of anything you share.',
      'On a résumé, name the level honestly with real examples: “Korean (beginner) — can introduce myself and talk about my day.”',
      'In an interview, give the four beats: what, why, how you checked, what you learned. Then pick a dated next step.',
    ],
    words: [
      { term: '계속 (gyesok)', means: 'continuing; keep on', say: 'gyeh-sohk' },
      { term: '열심히 (yeolsimhi)', means: 'diligently; hard', say: 'yuhl-shim-hee' },
      { term: '아직 (ajik)', means: 'still; yet', say: 'ah-jik' },
      { term: '초급 (chogeup)', means: 'beginner level', say: 'choh-geup' },
      { term: '이력서 (iryeokseo)', means: 'résumé', say: 'ee-ryuhk-ssuh' },
      { term: '면접 (myeonjeop)', means: 'interview', say: 'myuhn-juhp' },
      { term: '시험 (siheom)', means: 'test; exam', say: 'shee-hum' },
      { term: '다음 (daeum)', means: 'next', say: 'dah-eum' },
    ],
    homework: {
      deed: 'Finish “My Korean Day,” share it, and write your résumé line',
      how: '1. Check your done list and finish any last item. Save the final page, your best take and your error log in your folder. 2. Share the folder or the files with at least one real person, with one line about what it is. 3. Write your résumé line for Korean, with the level and two true examples. 4. Write your 30-second interview answer, in four beats. 5. Write a four-week plan with one dated next step, such as KOR 103 or the beginner TOPIK. Look up dates on the official site.',
      link: 'https://www.topik.go.kr',
    },
  },
];

export const EXAM = [
  {
    ask: 'What is the polite present form of 먹다 (“to eat”)?',
    replies: ['먹아요', '먹어요', '먹해요', '먹요'],
    right: 1,
    why: 'The stem 먹 ends in ㅓ, which takes 어요: 먹어요. Only stems ending in ㅏ or ㅗ take 아요.',
  },
  {
    ask: 'What is the polite form of 오다 (“to come”)?',
    replies: ['오아요', '오어요', '오요', '와요'],
    right: 3,
    why: 'ㅗ and ㅏ merge into ㅘ: 와요. Written out as 오아요, it is never said.',
  },
  {
    ask: 'Which tag goes in 커피___ 마셔요 (“I drink coffee”)?',
    replies: ['를', '을', '가', '에서'],
    right: 0,
    why: '커피 ends in a vowel, and the coffee is the object: 를. 을 follows a word that ends in a floor.',
  },
  {
    ask: 'You study at a library. Which sentence is correct?',
    replies: ['도서관에 공부해요', '도서관을 공부해요', '도서관에서 공부해요', '도서관가 공부해요'],
    right: 2,
    why: 'An action at a place takes 에서. 에 is for a destination (도서관에 가요).',
  },
  {
    ask: 'The clock shows 3:05. How is it said?',
    replies: ['삼 시 오 분', '세 시 다섯 분', '세 시 오 분', '세 분 오 시'],
    right: 2,
    why: 'A native hour (세 시) and Sino minutes (오 분): 세 시 오 분.',
  },
  {
    ask: 'Which set of numbers would you use to read a phone number or a price?',
    replies: ['Sino-Korean: 일, 이, 삼', 'Native: 하나, 둘, 셋', 'Whichever sounds nicer', 'Hours only'],
    right: 0,
    why: 'Phone numbers, prices, dates and minutes use Sino-Korean numbers. Native numbers are for hours, age and counting.',
  },
  {
    ask: 'What does 동생이 없어요 mean?',
    replies: ['I have a younger sibling', 'My sibling is at home', 'I have no younger sibling', 'I like my sibling'],
    right: 2,
    why: '없어요 is the opposite of 있어요: have none. So: I have no younger sibling.',
  },
  {
    ask: 'Which is the correct way to say “I don’t study”?',
    replies: ['안 공부해요', '공부 안 해요', '공부해요 안', '공부 아니에요'],
    right: 1,
    why: 'In a noun + 하다 verb, 안 goes between the noun and 하다: 공부 안 해요.',
  },
  {
    ask: 'Which sentence means “I like cats”?',
    replies: ['고양이가 있어요', '고양이를 좋아해요', '고양이에서 좋아해요', '고양이를 안 해요'],
    right: 1,
    why: '좋아해요 is “like,” and the thing liked takes 을/를. 고양이 ends in a vowel, so 를.',
  },
  {
    ask: 'You are not a teacher. Which sentence says so?',
    replies: ['저는 선생님이에요', '저는 안 선생님이에요', '저는 선생님 안 해요', '저는 선생님이 아니에요'],
    right: 3,
    why: 'A noun takes 이/가 아니에요: 선생님이 아니에요. 안 is for verbs.',
  },
  {
    ask: 'What is the polite form of 아프다, “to hurt”?',
    replies: ['아프아요', '아프어요', '아파요', '아퍼요'],
    right: 2,
    why: 'The ㅡ drops, and the vowel before it is ㅏ, so 아요 follows: 아파요.',
  },
  {
    ask: 'Which sentence says “My friend is at the café,” just being there?',
    replies: ['친구가 카페에서 있어요', '친구가 카페에 있어요', '친구가 카페를 있어요', '친구가 카페에서 가요'],
    right: 1,
    why: 'Being at a place takes 에 with 있어요. 에서 is for an action done at a place, and 를 marks a thing acted on.',
  },
  {
    ask: 'How is the time 11:50 said in Korean?',
    replies: ['십일 시 오십 분', '열한 시 쉰 분', '열한 시 오 분', '열한 시 오십 분'],
    right: 3,
    why: 'The hour is native, 열한 시, and the minutes are Sino, 오십 분. 십일 시 and 쉰 분 mix the sets, and 오 분 is only five minutes.',
  },
  {
    ask: 'How do you say “I’m twenty-one years old”?',
    replies: ['스물한 살이에요', '이십일 살이에요', '스무일 살이에요', '스물하나 살이에요'],
    right: 0,
    why: 'Age takes native numbers, and 하나 shortens to 한 before 살: 스물한 살.',
  },
  {
    ask: 'At a front desk, a caller gives you a phone number. What is the best habit?',
    replies: ['Write it and say nothing', 'Read it back digit by digit and ask 맞아요?', 'Skip any digit you did not catch', 'Ask them to type it in English'],
    right: 1,
    why: 'A read-back lets the caller correct a wrong digit right away. Silence and guessing leave mistakes in place.',
  },
  {
    ask: 'A shift sheet says 목요일 13:00~17:00 일해요. Which is true?',
    replies: ['You work Friday from 1 to 5 p.m.', 'You work Thursday from 1 to 5 a.m.', 'You work Thursday from 1 to 5 p.m.', 'You rest on Thursday'],
    right: 2,
    why: '목요일 is Thursday, and 13:00 and 17:00 are 1 p.m. and 5 p.m. 일해요 means work, not rest.',
  },
  {
    ask: 'A translation app turns 내일 안 와요 into “He comes tomorrow.” What did it lose?',
    replies: ['The word for tomorrow', 'The verb for come', 'The polite ending', 'The negative 안'],
    right: 3,
    why: '안 makes the verb negative, so the note says “doesn’t come tomorrow.” Dropping it reverses the meaning.',
  },
  {
    ask: 'A customer starts describing a prescription at your desk. What is the best response?',
    replies: ['Say 잠깐만요 and bring a colleague or a qualified interpreter', 'Paste it into a free translator', 'Guess from the numbers', 'Say 맞아요 and send a confirmation'],
    right: 0,
    why: 'Health details need accuracy and privacy. A beginner’s guess or a free tool can get either wrong.',
  },
  {
    ask: 'Your fourteen-sentence page is drafted. What should you do before sending it to a reader?',
    replies: ['Paste it all into a translator and keep its version', 'Delete every tag so it sounds casual', 'Check it yourself against the list: verbs, tags, numbers, negatives', 'Send it with no check'],
    right: 2,
    why: 'A short self-check catches the common errors, so the reader’s time goes to the harder ones. A translator’s version is one you cannot judge.',
  },
  {
    ask: 'After this class and one project, how should your résumé describe your Korean?',
    replies: ['Korean: beginner (can introduce myself and talk about my day)', 'Korean: fluent', 'Korean: conversational, ready to interpret', 'Korean: advanced reader'],
    right: 0,
    why: 'A true level with real examples can be tested and trusted. The other lines overstate what a beginner can do.',
  },
];
