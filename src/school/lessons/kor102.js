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
];
