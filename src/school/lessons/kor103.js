// KOR 103 — Getting Things Done in Korean. Professor Soyeon Namgung, the Hangul
// Room in the Morning Calm Pavilion. The third Korean class: pointing and
// ordering (이거/그거/저거, 이/그/저 + noun, 주세요, 뭐예요?, 여기요); counters
// with the native numbers (개, 명, 잔, 병, and 몇, 더); money (the Sino numbers
// again, 십 백 천 만, 원, 얼마예요?, 카드 돼요?); and the polite request forms
// (-(으)세요, -아/어 주세요, -고 싶어요). Everything Korean is in hangul with the
// Revised Romanization first and a plain-letter respelling after the dot, as in
// KOR 101 and 102, whose letters, sound-linking, particles and number sets are
// recycled here. Places and directions wait for KOR 104; the past tense for KOR
// 201. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kor103-1',
    title: 'This, that and “주세요”: ordering and buying',
    minutes: 14,
    goals: [
      'Point with 이거, 그거 and 저거, and ask 뭐예요?',
      'Order anything with “thing + 주세요”',
      'Call a server or a shopkeeper politely with 여기요',
    ],
    steps: [
      {
        say: '또 만나서 반가워요! Today you learn to buy things. By the end you can order a coffee in Korean, and a rice cake from Auntie Okja.',
        board: {
          title: 'KOR 103 · This, that, please',
          lines: [
            '이거   this one (near me)',
            '그거   that one (near you)',
            '저거   that one over there (far from both)',
            '주세요   please give me',
          ],
        },
      },
      { say: 'In a shop you point first and talk second. Korean gives you three pointing words, and they match three distances.' },
      {
        say: '이거 is “this,” the thing near me. 그거 is the thing near you, or something we just mentioned. 저거 is far from both of us.',
        board: {
          title: 'Three distances',
          lines: [
            'me ● this 이거   ·   you ● that 그거',
            '                           ... far away ... 저거',
            '이거 → 이 빵   this bread',
            '그거 → 그 빵   that bread (by you)',
            '저거 → 저 빵   that bread (over there)',
          ],
        },
      },
      { say: 'Before a noun the word is short: 이, 그, 저. “This bread” is 이 빵. On its own it is 이거, which is short for “this thing.”' },
      { say: 'Now the word that gets things done: 주세요. It means “please give me.” It is polite, friendly, and works in every shop in Korea.' },
      {
        say: 'The pattern is simply: thing, then 주세요. The verb comes last, as always. No “I would like,” and no extra word for “please.”',
        board: {
          title: 'Thing + 주세요',
          lines: [
            '이거 주세요.   This one, please.',
            '물 주세요.   Water, please.',
            '커피 주세요.   Coffee, please.',
            '이 빵 주세요.   This bread, please.',
          ],
        },
      },
      { say: 'Remember the object tag 을 or 를 from KOR 102? You can say 물을 주세요. But in real talk people drop the tag, so 물 주세요 is what you hear.' },
      { phrase: { text: '이거 주세요', say: 'igeo juseyo · ee-guh joo-seh-yoh', means: 'This one, please' } },
      { phrase: { text: '물 주세요', say: 'mul juseyo · mool joo-seh-yoh', means: 'Water, please' } },
      { phrase: { text: '이 빵 주세요', say: 'i ppang juseyo · ee ppahng joo-seh-yoh', means: 'This bread, please' } },
      { phrase: { text: '커피 주세요', say: 'keopi juseyo · kuh-pee joo-seh-yoh', means: 'Coffee, please' } },
      {
        say: 'To find out what something is, you already have the tool from KOR 101: 뭐예요? 이거 뭐예요? is “What is this?” 뭐 ends in a vowel, so 예요.',
        board: {
          title: 'What is it?',
          lines: [
            '이거 뭐예요?   What is this?',
            '저거 뭐예요?   What is that over there?',
            '떡볶이예요.   It is tteokbokki.',
            '(a word that ends in a vowel takes 예요)',
          ],
        },
      },
      { phrase: { text: '이거 뭐예요?', say: 'igeo mwoyeyo · ee-guh mwuh-yeh-yoh', means: 'What is this?' } },
      { say: 'To get a server’s attention, call 여기요! It means “over here!” Korean restaurants expect it, and it is not rude. 저기요 works too.' },
      { say: 'When you step up, staff often say 뭐 드릴까요? That is “What can I get you?” You answer with the thing and 주세요.' },
      { say: 'If they check with “이거요?”, they mean “This one?” Attach 요 to a noun and it becomes a soft question. You answer 네, 이거요.' },
      { speak: { text: '이거 주세요', say: 'igeo juseyo · ee-guh joo-seh-yoh', means: 'This one, please' } },
      { speak: { text: '물 주세요', say: 'mul juseyo · mool joo-seh-yoh', means: 'Water, please' } },
      { speak: { text: '저거 뭐예요?', say: 'jeogeo mwoyeyo · juh-guh mwuh-yeh-yoh', means: 'What is that over there?' } },
      { speak: { text: '여기요!', say: 'yeogiyo · yuh-gee-yoh', means: 'Excuse me! (over here)' } },
      {
        lab: {
          title: 'Ordering at the snack cart',
          at: 2,
          intro: 'Come to the snack cart. Auntie Okja is waiting, and the rice cakes are steaming. You will point, ask and order.',
          steps: [
            {
              do: 'Pick up the cup of rice cakes in front of you',
              ask: 'It is in your hand, close to you. Which word do you use?',
              replies: ['저거', '이거', '여기요'],
              right: 1,
              why: 'Anything close to you is 이거. Okja might call the same cup 그거, because it is near the person she is talking to.',
            },
            {
              do: 'Point at the cup on Okja’s side of the counter',
              ask: 'It is near her, far from you. When you ask her about it, which word?',
              replies: ['이거', '그거', '내거'],
              right: 1,
              why: 'The listener’s side is 그. You say 그거 뭐예요? to ask Okja about the thing beside her.',
            },
            {
              do: 'Look at the sign over the street',
              ask: 'It hangs far from both of you. Which word for “that”?',
              replies: ['저거', '그거', '이거'],
              right: 0,
              why: 'Far from both people is 저: 저거. The three words are the same triangle as here, there and over there.',
            },
            {
              do: 'Order water',
              ask: 'Which sentence is a polite order for water?',
              replies: ['주세요 물', '물 주세요', '물 뭐예요'],
              right: 1,
              why: 'The thing first and the verb last: 물 주세요. Okja smiles, and the bottle is cold.',
            },
          ],
          record: 'Write three things you could order in a café or a shop today, each with 주세요.',
          after: 'Short and polite. That one pattern will carry you through almost every counter in Korea.',
        },
      },
      {
        check: {
          ask: 'You point at a tiny shop sign far from you and your friend. Which word is “that”?',
          replies: ['이거', '그거', '저거'],
          right: 2,
          why: 'Far from both of you is 저. 이 is near me and 그 is near you.',
        },
      },
      {
        check: {
          ask: 'You say 커피 주세요 and your friend says 커피를 주세요. Who is wrong?',
          replies: ['You: the tag is required', 'Neither: the tag is often dropped in speech', 'Your friend: 를 is wrong'],
          right: 1,
          why: 'Both are right. In everyday speech, 을 or 를 is often left out, so 커피 주세요 is the natural order.',
        },
      },
      {
        check: {
          ask: 'Okja asks 뭐 드릴까요? You want tteokbokki. What do you say?',
          replies: ['떡볶이 주세요', '떡볶이 뭐예요?', '여기요 떡볶이'],
          right: 0,
          why: 'She is asking what to give you, so name the thing and add 주세요: 떡볶이 주세요.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Water, please', accept: ['물 주세요', '물을 주세요', 'mul juseyo', 'mureul juseyo'], hint: 'the thing, then the verb' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): What is this?', accept: ['이거 뭐예요', '이게 뭐예요', 'igeo mwoyeyo', 'ige mwoyeyo', 'igeo mweoyeyo'], hint: 'igeo + mwo + the ending for a vowel' } },
      {
        listen: {
          text: '이거 주세요',
          ask: 'What did the customer say?',
          replies: ['What is this?', 'This one, please.', 'Where is this?'],
          right: 1,
          why: '이거 is “this one,” and 주세요 is “please give me.” The customer is ordering.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three things in Korean you might order, then say each aloud with 주세요.',
          example: '물 주세요 · 커피 주세요 · 이거 주세요',
        },
      },
      { say: '아주 좋아요! You can now point, ask, and order. Next time we count what we order: two coffees, three people.' },
    ],
    recap: [
      '이거 is this (near me), 그거 is that (near you) and 저거 is that over there. Before a noun they are 이, 그 and 저.',
      'To order, say the thing and then 주세요. The tag 을/를 is optional in speech.',
      '뭐예요? asks what something is, and 여기요 or 저기요 gets a server’s attention.',
      'Add 요 to a noun for a soft question (이거요?), and answer 네.',
    ],
    words: [
      { term: '이거 (igeo)', means: 'this one, this thing', say: 'ee-guh' },
      { term: '그거 (geugeo)', means: 'that one (near you)', say: 'geu-guh' },
      { term: '저거 (jeogeo)', means: 'that one over there', say: 'juh-guh' },
      { term: '이 / 그 / 저 (i / geu / jeo)', means: 'this / that / that over there + noun', say: 'ee / geu / juh' },
      { term: '주세요 (juseyo)', means: 'please give me', say: 'joo-seh-yoh' },
      { term: '뭐예요? (mwoyeyo)', means: 'what is it?', say: 'mwuh-yeh-yoh' },
      { term: '여기요 (yeogiyo)', means: 'excuse me (over here)', say: 'yuh-gee-yoh' },
      { term: '물 (mul)', means: 'water', say: 'mool' },
      { term: '커피 (keopi)', means: 'coffee', say: 'kuh-pee' },
      { term: '빵 (ppang)', means: 'bread', say: 'ppahng' },
      { term: '김밥 (gimbap)', means: 'rice-and-vegetable rolls', say: 'gim-bahp' },
      { term: '떡볶이 (tteokbokki)', means: 'spicy rice cakes', say: 'ttuk-boh-kee' },
    ],
    homework: {
      deed: 'Order five things from a Korean menu using 주세요',
      how: 'Find a Korean café or restaurant menu online or in town. Pick five items and write each as “item + 주세요” in hangul. Say all five aloud. If a Korean restaurant is nearby, order one thing in Korean.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kor103-2',
    title: 'Counting things: 개, 명, 잔, 병 with native numbers',
    minutes: 14,
    goals: [
      'Use the native numbers with a counter word',
      'Pick 개, 명, 잔 or 병 for the thing you are counting',
      'Ask 몇 …? and say 하나 더 주세요',
    ],
    steps: [
      {
        say: 'Last time you ordered one thing. Today you order two coffees for two people. For that Korean uses counter words.',
        board: {
          title: 'KOR 103 · Counters',
          lines: [
            'thing + number + counter',
            '커피 두 잔   coffee, two cups',
            '물 한 병   water, one bottle',
            'English does it too: “two cups of coffee”',
          ],
        },
      },
      { say: 'Korean has no plural ending. You say “coffee two cups.” The number and the counter sit right after the thing you are counting.' },
      {
        say: 'The numbers are the native ones from KOR 102: hana, dul, set. Here they are again, from one to ten.',
        board: {
          title: 'Native numbers, 1–10',
          lines: [
            '1 하나   2 둘   3 셋   4 넷   5 다섯',
            '6 여섯   7 일곱   8 여덟   9 아홉   10 열',
            '20 스물   30 서른   40 마흔',
            '(these run up to 99)',
          ],
        },
      },
      {
        say: 'Here is the trick. Before a counter, four numbers shorten: 하나 becomes 한, 둘 becomes 두, 셋 becomes 세, 넷 becomes 네. Twenty becomes 스무.',
        board: {
          title: 'Short forms before a counter',
          lines: [
            '하나 → 한   한 개   1 thing',
            '둘 → 두   두 개   2 things',
            '셋 → 세   세 개   3 things',
            '넷 → 네   네 개   4 things',
            '다섯 개, 여섯 개, 열 개, 열두 개, 스무 개',
          ],
        },
      },
      { say: 'Funny thing: 네 means “yes,” and 네 also means “four” before a counter. Spelled the same. The counter that follows tells you which.' },
      { say: '개 is the all-purpose counter for things: apples, buns, pens. 사과 세 개 주세요 is “Three apples, please.” 사과 means apple.' },
      {
        say: '명 counts people. A host will ask 몇 명이에요? “How many people?” (A formal host says 몇 분이세요? It means the same.) You answer 두 명이에요.',
        board: {
          title: 'Counters for what you order',
          lines: [
            '개   things        사과 세 개',
            '명   people        두 명이에요',
            '잔   cups, glasses   커피 두 잔',
            '병   bottles       물 한 병',
          ],
        },
      },
      { say: '잔 is for a cup or glass of a drink, and 병 for a bottle. 한 잔 is one cup, 한 병 is one bottle. Same drink, different counter.' },
      { say: 'The question word is 몇, “how many.” Put it where the number goes: 몇 개? 몇 명? 몇 잔? Staff ask it, and so can you.' },
      { phrase: { text: '커피 두 잔 주세요', say: 'keopi du jan juseyo · kuh-pee doo jahn joo-seh-yoh', means: 'Two cups of coffee, please' } },
      { phrase: { text: '물 한 병 주세요', say: 'mul han byeong juseyo · mool hahn byuhng joo-seh-yoh', means: 'One bottle of water, please' } },
      { phrase: { text: '두 명이에요', say: 'du myeong-ieyo · doo myuhng-ee-eh-yoh', means: 'There are two of us' } },
      { phrase: { text: '몇 명이에요?', say: 'myeot myeong-ieyo · myut myuhng-ee-eh-yoh', means: 'How many people?' } },
      { say: 'One word saves you in every café: 더, “more.” 하나 더 주세요 means “One more, please.” 더 is a small word you will use for years.' },
      { say: 'And the counter you already knew: 시, the hours on a clock. 세 시 is three o’clock. The hours of a duration are 시간, as in 한 시간, one hour.' },
      { speak: { text: '커피 두 잔 주세요', say: 'keopi du jan juseyo · kuh-pee doo jahn joo-seh-yoh', means: 'Two cups of coffee, please' } },
      { speak: { text: '하나 더 주세요', say: 'hana deo juseyo · hah-nah duh joo-seh-yoh', means: 'One more, please' } },
      { speak: { text: '세 명이에요', say: 'se myeong-ieyo · seh myuhng-ee-eh-yoh', means: 'There are three of us' } },
      {
        lab: {
          title: 'Counting with the letter blocks',
          at: 1,
          intro: 'Back to the letter blocks. Jihoon has a tray of blocks and some friends. We will count everything out loud.',
          steps: [
            {
              do: 'Jihoon stacks four blocks',
              ask: 'How do you say “four things” in Korean?',
              replies: ['네 개', '넷 개', '사 개'],
              right: 0,
              why: '네 개. 넷 shortens to 네 before a counter, and 사 is the other number set.',
            },
            {
              do: 'Two friends join Jihoon at the table',
              ask: 'How do you say “There are two of us”?',
              replies: ['이 명이에요', '두 명이에요', '둘 명이에요'],
              right: 1,
              why: '두 명이에요. People are counted with native numbers and 명, and 둘 shortens to 두.',
            },
            {
              do: 'Jihoon pours tea into three cups',
              ask: 'Which counter goes with cups of tea?',
              replies: ['병', '개', '잔'],
              right: 2,
              why: '잔 is the counter for cups and glasses: 차 세 잔. 병 is for bottles.',
            },
            { do: 'Ask Jihoon for another block', see: 'You say “하나 더 주세요.” He laughs and hands you one more. One block, one more. Short, polite and exactly what a local would say.' },
          ],
          record: 'Write the Korean for “three cups of tea” and “two bottles of water.”',
          after: 'Number, counter, then the verb. Every order you make now has a quantity.',
        },
      },
      {
        check: {
          ask: 'Which is correct for “Three cups of coffee, please”?',
          replies: ['커피 셋 잔 주세요', '커피 세 명 주세요', '커피 세 잔 주세요'],
          right: 2,
          why: '셋 shortens to 세 before a counter, and 잔 counts cups. 명 is only for people.',
        },
      },
      {
        check: {
          ask: 'The host asks 몇 명이에요? You are with two friends. What do you say?',
          replies: ['세 명이에요', '두 명이에요', '한 명이에요'],
          right: 0,
          why: 'You plus two friends is three people: 세 명이에요.',
        },
      },
      {
        check: {
          ask: 'Why is it 한 병 and not 하나 병?',
          replies: ['병 needs a Sino number', '하나 shortens to 한 before a counter', '병 counts people'],
          right: 1,
          why: 'Before a counter 하나 becomes 한, 둘 becomes 두, 셋 becomes 세, and 넷 becomes 네.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Two cups of coffee, please', accept: ['커피 두 잔 주세요', 'keopi du jan juseyo'], hint: 'keopi + du + jan + juseyo' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): There are three of us', accept: ['세 명이에요', 'se myeongieyo', 'se myeong ieyo'], hint: 'se + the counter for people + ieyo' } },
      {
        listen: {
          text: '물 한 병 주세요',
          ask: 'What did she order?',
          replies: ['Two cups of tea', 'One bottle of water', 'One more bottle'],
          right: 1,
          why: '물 is water, 한 병 is one bottle, and 주세요 asks for it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: why do Korean numbers shrink before a counter? Write the four that do, with an example.',
          example: '한 개, 두 개, 세 개, 네 개',
        },
      },
      { say: '정말 잘했어요! Counting is a skill you will use for the rest of your Korean. Next time, money, where the numbers get big.' },
    ],
    recap: [
      'Order: thing + number + counter, then 주세요. Korean has no plural ending.',
      'Native numbers count things. Before a counter 하나, 둘, 셋 and 넷 shorten to 한, 두, 세 and 네, and 스물 becomes 스무.',
      'Pick the counter by what you count: 개 for things, 명 for people, 잔 for cups and glasses, 병 for bottles.',
      '몇 means how many, and 하나 더 주세요 means “one more, please.”',
    ],
    words: [
      { term: '하나, 둘, 셋, 넷, 다섯 (hana, dul, set, net, daseot)', means: 'one, two, three, four, five', say: 'hah-nah, dool, set, net, dah-sut' },
      { term: '여섯, 일곱, 여덟, 아홉, 열 (yeoseot, ilgop, yeodeol, ahop, yeol)', means: 'six, seven, eight, nine, ten', say: 'yuh-sut, il-gop, yuh-duhl, ah-hop, yuhl' },
      { term: '한, 두, 세, 네 (han, du, se, ne)', means: 'one, two, three, four before a counter', say: 'hahn, doo, seh, neh' },
      { term: '개 (gae)', means: 'counter for things', say: 'geh' },
      { term: '명 (myeong)', means: 'counter for people', say: 'myuhng' },
      { term: '잔 (jan)', means: 'counter for cups and glasses', say: 'jahn' },
      { term: '병 (byeong)', means: 'counter for bottles', say: 'byuhng' },
      { term: '몇 (myeot)', means: 'how many', say: 'myut' },
      { term: '더 (deo)', means: 'more', say: 'duh' },
      { term: '사과 (sagwa)', means: 'apple', say: 'sah-gwah' },
      { term: '시간 (sigan)', means: 'hour (of time)', say: 'shee-gahn' },
    ],
    homework: {
      deed: 'Count ten real things at home in Korean, with counters',
      how: 'Count objects around you in Korean: cups, bottles, people in photos, apples. Write at least ten phrases like 컵 세 개 or 물 두 병 in hangul. Say each aloud, then say the one for “how many people live in your home?” using 명.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kor103-3',
    title: 'Prices in won: 천, 만 and “얼마예요?”',
    minutes: 14,
    goals: [
      'Say and read prices in thousands and ten-thousands of won',
      'Ask 얼마예요? and understand the answer',
      'Convert a Korean price into digits',
    ],
    steps: [
      {
        say: 'Money is where beginners get nervous, because the numbers get big fast. A coffee costs 4,500 won. Do not panic. There is a system.',
        board: {
          title: 'KOR 103 · Won (원)',
          lines: [
            'Money uses the Sino-Korean numbers',
            '1 일   2 이   3 삼   4 사   5 오',
            '6 육   7 칠   8 팔   9 구   10 십',
            '(the same set as phone numbers and minutes)',
          ],
        },
      },
      { say: 'Prices use Sino-Korean numbers, not the native ones. You met them in KOR 102 for minutes and phone numbers. Memorize them well.' },
      {
        say: 'Four place words build every price: 십 is ten, 백 is a hundred, 천 is a thousand and 만 is ten thousand. Stack them from the biggest down.',
        board: {
          title: 'Place words',
          lines: [
            '십 10   백 100   천 1,000   만 10,000',
            '3,000   삼천      4,500   사천오백',
            '12,000   만 이천',
            '100 / 1,000 / 10,000 need no “one”:  백, 천, 만',
          ],
        },
      },
      { say: 'Notice there is no 일 in front of 백, 천 or 만. A thousand won is 천 원, not “one thousand.” And ten thousand won is just 만 원.' },
      { say: 'Here is the big jump. English groups digits by three. Korean groups by four, because 만, ten thousand, is a unit of its own.' },
      {
        say: 'So 100,000 is 십만, which is “ten ten-thousands.” And 1,000,000 is 백만. Do not look for a word for “hundred thousand.”',
        board: {
          title: 'Grouped by four',
          lines: [
            '10,000   만',
            '100,000   십만',
            '1,000,000   백만',
            '10,000,000   천만',
          ],
        },
      },
      {
        say: 'To read a big price, split the digits from the right in groups of four. 125,000 splits as 12 | 5000. That is 십이만 오천, then 원.',
        board: {
          title: 'Reading a price',
          lines: [
            '25,000 → 2 | 5000 → 이만 오천 원',
            '125,000 → 12 | 5000 → 십이만 오천 원',
            '15,000 → 1 | 5000 → 만 오천 원',
            '(원 = won)',
          ],
        },
      },
      { say: 'To ask the price, you use 얼마예요? 얼마 means “how much.” 이거 얼마예요? is “How much is this?” The answer ends in 원이에요.' },
      { phrase: { text: '이거 얼마예요?', say: 'igeo eolmayeyo · ee-guh uhl-mah-yeh-yoh', means: 'How much is this?' } },
      { phrase: { text: '삼천 원이에요', say: 'samcheon won-ieyo · sahm-chuhn wuh-nee-eh-yoh', means: 'It is 3,000 won' } },
      { phrase: { text: '만 원이에요', say: 'man won-ieyo · mahn wuh-nee-eh-yoh', means: 'It is 10,000 won' } },
      { phrase: { text: '전부 얼마예요?', say: 'jeonbu eolmayeyo · juhn-boo uhl-mah-yeh-yoh', means: 'How much altogether?' } },
      { say: 'The answer ends in 원 plus 이에요, because 원 ends in ㄴ. You have used 이에요 and 예요 since KOR 101. This is the same rule.' },
      {
        say: 'Cafés and bakeries often shorten the menu. A price written as 4.5 beside an Americano means 4,500 won, the thousands only.',
        board: {
          title: 'Menus in thousands',
          lines: [
            '아메리카노 4.5   =   4,500 won',
            '떡볶이 3.0   =   3,000 won',
            'Notes: 1,000 / 5,000 / 10,000 / 50,000 won',
            'Coins: 10 / 50 / 100 / 500 won',
          ],
        },
      },
      { say: 'Two more useful phrases. 카드 돼요? is “Can I pay by card?” And you may hear 현금만 돼요, “cash only.” Also, tipping is not expected in Korea.' },
      { phrase: { text: '카드 돼요?', say: 'kadeu dwaeyo · kah-deu dweh-yoh', means: 'Can I pay by card?' } },
      { speak: { text: '이거 얼마예요?', say: 'igeo eolmayeyo · ee-guh uhl-mah-yeh-yoh', means: 'How much is this?' } },
      { speak: { text: '오천 원이에요', say: 'ocheon won-ieyo · oh-chuhn wuh-nee-eh-yoh', means: 'It is 5,000 won' } },
      { speak: { text: '카드 돼요?', say: 'kadeu dwaeyo · kah-deu dweh-yoh', means: 'Can I pay by card?' } },
      {
        lab: {
          title: 'Reading Okja’s price board',
          at: 2,
          intro: 'Come to the snack cart. Auntie Okja has chalked her prices on the board. Let us read them like a local.',
          steps: [
            {
              do: 'Read the first line: 떡볶이 삼천 원',
              ask: 'How much are the rice cakes?',
              replies: ['300 won', '3,000 won', '30,000 won'],
              right: 1,
              why: '삼 is three and 천 is a thousand: 삼천 원 is 3,000 won. Okja’s own line in this room says the same price.',
            },
            {
              do: 'Read the second line: 김밥 이천오백 원',
              ask: 'How much is the gimbap?',
              replies: ['2,500 won', '25,000 won', '2,005 won'],
              right: 0,
              why: '이천 is 2,000 and 오백 is 500, so 이천오백 원 is 2,500 won.',
            },
            {
              do: 'Read the third line: 주스 만 이천 원',
              ask: 'How much is the juice?',
              replies: ['1,200 won', '120,000 won', '12,000 won'],
              right: 2,
              why: '만 is 10,000 and 이천 is 2,000, so 만 이천 원 is 12,000 won. It must be a very big juice.',
            },
            { do: 'Ask Okja the price of the gimbap', see: 'You say “김밥 얼마예요?” She answers “이천오백 원이에요.” You pay 3,000 won, and she smiles and hands you the change.' },
          ],
          record: 'Write three prices you saw today in Korean words, and then in digits.',
          after: 'Place words stacked from big to small. That is how every Korean price is built.',
        },
      },
      {
        solve: {
          title: 'The total at the cart',
          prompt: 'You buy rice cakes at 삼천 원 and gimbap at 이천오백 원. What is the total, in digits?',
          answer: 5500,
          tolerance: 0,
          unit: 'won',
          accept: ['5,500', '5500 won', '5,500원'],
          hints: [
            'Read each price first. 삼천 is 3,000 and 이천오백 is 2,500.',
            'Add them: 3,000 + 2,500.',
          ],
          solution: '삼천 원 = 3,000. 이천오백 원 = 2,000 + 500 = 2,500. 3,000 + 2,500 = 5,500 won. In Korean that is 오천오백 원.',
          after: 'And you can say it: 오천오백 원. Five thousand, five hundred.',
        },
      },
      {
        check: {
          ask: 'Which is 12,000 won?',
          replies: ['십이천 원', '만 이천 원', '일만 이백 원'],
          right: 1,
          why: '12,000 is 1 | 2000, so 만 이천 원: ten thousand plus two thousand. Korean has no 십이천.',
        },
      },
      {
        check: {
          ask: 'A café menu shows a latte as 5.5. What does it cost?',
          replies: ['5.5 won', '55,000 won', '5,500 won'],
          right: 2,
          why: 'Menus often show the price in thousands. 5.5 is 5,500 won, which in words is 오천오백 원.',
        },
      },
      {
        check: {
          ask: 'You hear 이만 오천 원이에요. How much is that?',
          replies: ['25,000 won', '2,500 won', '20,005 won'],
          right: 0,
          why: '이만 is 2 × 10,000 = 20,000, plus 오천 = 5,000. That makes 25,000 won.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): How much is this?', accept: ['이거 얼마예요', '이게 얼마예요', 'igeo eolmayeyo', 'ige eolmayeyo'], hint: 'igeo + eolma + the ending after a vowel' } },
      { translate: { ask: 'Write 5,000 won in Korean (hangul or romanization)', accept: ['오천 원', '오천원', 'ocheon won', 'ocheonwon'], hint: 'five, thousand, won' } },
      {
        listen: {
          text: '이천오백 원이에요',
          ask: 'How much did she say?',
          replies: ['2,500 won', '25,000 won', '2,005 won'],
          right: 0,
          why: '이천 is 2,000 and 오백 is 500. Together: 2,500 won.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four place words with their values, then your own example, such as a price you know.',
          example: '십 10, 백 100, 천 1,000, 만 10,000 · 4,500 = 사천오백',
        },
      },
      { say: '수고했어요! Now you can read a price tag, ask what something costs and understand the answer. Next, the polite forms that get things done.' },
    ],
    recap: [
      'Prices use the Sino numbers 일 이 삼 사 오 육 칠 팔 구 십, and the place words 십, 백, 천 and 만.',
      'Korean groups by four digits: 만 is 10,000, 십만 is 100,000, 백만 is 1,000,000.',
      'Read a price by splitting from the right in groups of four: 125,000 is 십이만 오천 원.',
      '얼마예요? asks the price, and the answer ends in 원이에요. Menus may show thousands only, so 4.5 is 4,500.',
    ],
    words: [
      { term: '일, 이, 삼, 사, 오 (il, i, sam, sa, o)', means: 'one, two, three, four, five (Sino)', say: 'il, ee, sahm, sah, oh' },
      { term: '육, 칠, 팔, 구, 십 (yuk, chil, pal, gu, sip)', means: 'six, seven, eight, nine, ten (Sino)', say: 'yook, chil, pahl, goo, ship' },
      { term: '백 (baek)', means: 'hundred', say: 'behk' },
      { term: '천 (cheon)', means: 'thousand', say: 'chuhn' },
      { term: '만 (man)', means: 'ten thousand', say: 'mahn' },
      { term: '원 (won)', means: 'won (Korean money)', say: 'wuhn' },
      { term: '얼마예요? (eolmayeyo)', means: 'how much is it?', say: 'uhl-mah-yeh-yoh' },
      { term: '전부 (jeonbu)', means: 'altogether', say: 'juhn-boo' },
      { term: '카드 (kadeu)', means: 'card', say: 'kah-deu' },
      { term: '현금 (hyeongeum)', means: 'cash', say: 'hyuhn-geum' },
      { term: '돼요 (dwaeyo)', means: 'it works; it is allowed', say: 'dweh-yoh' },
    ],
    homework: {
      deed: 'Turn ten real prices into Korean words, and back',
      how: 'Write ten prices from a receipt, a menu or a store site (say 3,500 or 18,000 or 125,000). For each, write the Korean words, like 삼천오백 원, then say it aloud. Try one price with 만 and check it by splitting the digits in fours.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kor103-4',
    title: 'Asking politely: -(으)세요, -아/어 주세요, -고 싶어요',
    minutes: 14,
    goals: [
      'Build -(으)세요, and know when to use 세요 or 으세요',
      'Ask for help with -아/어 주세요',
      'Say what you want to do with -고 싶어요',
    ],
    steps: [
      {
        say: 'Today you get three tools for asking politely. With these you can get nearly anything done, from a seat to a favor.',
        board: {
          title: 'KOR 103 · Asking politely',
          lines: [
            '-(으)세요   please do / go ahead',
            '-아/어 주세요   please do it for me',
            '-고 싶어요   I want to …',
          ],
        },
      },
      { say: 'You already use the first one. 주세요 is 주 plus 세요. That 세요 attaches to any verb stem and turns it into a polite request.' },
      {
        say: 'The rule: a stem that ends in a vowel takes 세요. A stem that ends in a consonant takes 으세요. Look at the examples.',
        board: {
          title: '-(으)세요',
          lines: [
            '가다 → 가세요   please go',
            '보다 → 보세요   please look',
            '앉다 → 앉으세요   please sit',
            '읽다 → 읽으세요   please read',
          ],
        },
      },
      { say: 'It is a kind, respectful request. 앉으세요 is “Please sit.” You also hear it as a polite question: 어디 가세요? is “Where are you going?”' },
      { say: 'Shopkeepers say 어서 오세요, “Welcome,” and as you leave, 안녕히 가세요, “Goodbye,” said to the person who is leaving.' },
      { say: 'One special verb: 먹다 and 마시다 become 드세요 in this style. 맛있게 드세요 is “Enjoy your meal,” and Okja says it at her cart.' },
      { phrase: { text: '앉으세요', say: 'anjeuseyo · ahn-jeu-seh-yoh', means: 'Please sit' } },
      { phrase: { text: '어서 오세요', say: 'eoseo oseyo · uh-suh oh-seh-yoh', means: 'Welcome' } },
      {
        say: 'Next: asking someone to do something for you. Take a verb stem, add 아 or 어 as in KOR 102, then 주세요. Literally, “do it and give it to me.”',
        board: {
          title: '-아/어 주세요',
          lines: [
            '말하다 → 말해 주세요   please say / tell',
            '기다리다 → 기다려 주세요   please wait',
            '찍다 → 찍어 주세요   please take (a photo)',
            '가다 → 가 주세요   please go (for me)',
          ],
        },
      },
      { say: 'Very useful in class and on the street: 천천히 말해 주세요, “Please speak slowly,” and 다시 말해 주세요, “Please say it again.”' },
      { say: 'Add 좀, a little softener, and the request gets gentler. 물 좀 주세요 is “Could I have some water?” 좀 means “a bit.”' },
      {
        say: 'Two more you will use abroad: 사진 찍어 주세요, “Please take our photo,” and 도와 주세요, “Please help me.” 도와 is a special form; learn it whole.',
        board: {
          title: 'Requests to keep',
          lines: [
            '천천히 말해 주세요.   Please speak slowly.',
            '다시 말해 주세요.   Please say it again.',
            '사진 찍어 주세요.   Please take a photo.',
            '포장해 주세요.   Please pack it to go.',
            '물 좀 주세요.   Could I have some water?',
          ],
        },
      },
      { phrase: { text: '천천히 말해 주세요', say: 'cheoncheonhi malhae juseyo · chuhn-chuhn-hee mah-reh joo-seh-yoh', means: 'Please speak slowly' } },
      { phrase: { text: '포장해 주세요', say: 'pojanghae juseyo · poh-jahng-heh joo-seh-yoh', means: 'Please pack it to go' } },
      {
        say: 'The third tool is 고 싶어요, “I want to.” Take a stem and add 고 싶어요. It never changes, so there is no vowel rule to remember.',
        board: {
          title: '-고 싶어요',
          lines: [
            '먹다 → 먹고 싶어요   I want to eat',
            '가다 → 가고 싶어요   I want to go',
            '마시다 → 마시고 싶어요   I want to drink',
            '뭐 먹고 싶어요?   What do you want to eat?',
          ],
        },
      },
      { say: 'The thing you want keeps its tag: 커피를 마시고 싶어요 is “I want to drink coffee.” A native speaker may drop 를 in a chat.' },
      { say: 'Use 고 싶어요 for yourself, and to ask a friend, 뭐 먹고 싶어요? To say what someone else wants, the ending changes. We will see that later.' },
      { speak: { text: '천천히 말해 주세요', say: 'cheoncheonhi malhae juseyo · chuhn-chuhn-hee mah-reh joo-seh-yoh', means: 'Please speak slowly' } },
      { speak: { text: '포장해 주세요', say: 'pojanghae juseyo · poh-jahng-heh joo-seh-yoh', means: 'Please pack it to go' } },
      { speak: { text: '커피를 마시고 싶어요', say: 'keopireul masigo sipeoyo · kuh-pee-reul mah-shee-goh shi-puh-yoh', means: 'I want to drink coffee' } },
      {
        lab: {
          title: 'A full order at the cart',
          at: 2,
          intro: 'Come back to the snack cart. Auntie Okja is ready for a full order. Let us put the three tools to work in one go.',
          steps: [
            {
              do: 'Okja says “어서 오세요! 뭐 드릴까요?” You want two cups of tea',
              ask: 'What do you say?',
              replies: ['차 두 잔 주세요', '차 두 병 주세요', '차 두 명 주세요'],
              right: 0,
              why: 'The thing, number, counter, and 주세요: 차 두 잔 주세요. Tea is counted in cups, 잔.',
            },
            {
              do: 'Okja asks: here or to go? You want to take it away',
              ask: 'Which request fits?',
              replies: ['포장하세요', '포장해 주세요', '포장하고 싶어요 주세요'],
              right: 1,
              why: '포장해 주세요 asks her to pack it for you. 포장하세요 is a plain instruction, not a favor, so it sounds like an order.',
            },
            {
              do: 'She says the price too fast: “삼천오백 원이에요”',
              ask: 'How do you ask her to repeat it slowly?',
              replies: ['천천히 말해 주세요', '천천히 말하고 싶어요', '천천히 먹으세요'],
              right: 0,
              why: '천천히 말해 주세요 means “please say it slowly.” Using 말하다 with 아/어 주세요, 말하 + 여 gives 말해.',
            },
            { do: 'Pay and take your tea', see: 'Okja says “맛있게 드세요!” You say “감사합니다.” Three tools, one smooth order, and you were polite the whole way.' },
          ],
          record: 'Write one request with each of the three endings, for something you want in real life.',
          after: 'That was a whole transaction in Korean. Do this once at a real counter and you will never forget it.',
        },
      },
      {
        check: {
          ask: 'How do you say “Please sit,” from 앉다?',
          replies: ['앉으세요', '앉세요', '앉아세요'],
          right: 0,
          why: 'The stem 앉 ends in a consonant, so it takes 으세요: 앉으세요. A vowel stem like 가 takes 세요.',
        },
      },
      {
        check: {
          ask: 'You want a stranger to take your photo. Which sentence?',
          replies: ['사진 찍고 싶어요', '사진 찍어 주세요', '사진 찍으세요'],
          right: 1,
          why: '찍어 주세요 asks someone to do it for you. 찍고 싶어요 says you want to take photos, and 찍으세요 tells someone to.',
        },
      },
      {
        check: {
          ask: 'Which ending completes 집에 가___: “I want to go home”?',
          replies: ['-세요', '-아 주세요', '-고 싶어요'],
          right: 2,
          why: '가고 싶어요 is “I want to go.” 가세요 is a request for someone else to go.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Please say it again', accept: ['다시 말해 주세요', '다시 한 번 말해 주세요', 'dasi malhae juseyo', 'dasi han beon malhae juseyo'], hint: 'dasi + malhae + juseyo' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): I want to drink coffee', accept: ['커피를 마시고 싶어요', '커피 마시고 싶어요', '커피가 마시고 싶어요', 'keopireul masigo sipeoyo', 'keopi masigo sipeoyo', 'keopiga masigo sipeoyo'], hint: 'keopi + masi + the ending for “I want to”' } },
      {
        listen: {
          text: '앉으세요',
          ask: 'What is she asking you to do?',
          replies: ['Wait', 'Sit', 'Eat'],
          right: 1,
          why: '앉다 is to sit, and 앉으세요 is the polite request: “Please sit.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one request for each tool: with -(으)세요, with -아/어 주세요 and with -고 싶어요.',
          example: '앉으세요 · 천천히 말해 주세요 · 커피를 마시고 싶어요',
        },
      },
      { say: '정말 잘했어요! You finished KOR 103. You can order, count, pay and ask. In KOR 104, you find your way around.' },
    ],
    recap: [
      '-(으)세요: a vowel stem takes 세요 (가세요), a consonant stem takes 으세요 (앉으세요). 드세요 is for eating and drinking.',
      '-아/어 주세요 asks someone to do something for you: 말해 주세요, 기다려 주세요, 찍어 주세요. 좀 softens it.',
      '-고 싶어요 says what you want to do and never changes: 먹고 싶어요, 가고 싶어요.',
      'These three, with 주세요, count, and prices, are enough to run a whole order.',
    ],
    words: [
      { term: '-(으)세요 (-(eu)seyo)', means: 'please do; polite request', say: 'seh-yoh / eu-seh-yoh' },
      { term: '앉다 / 앉으세요 (anda / anjeuseyo)', means: 'to sit / please sit', say: 'ahn-dah / ahn-jeu-seh-yoh' },
      { term: '드세요 (deuseyo)', means: 'please eat, please drink', say: 'deu-seh-yoh' },
      { term: '어서 오세요 (eoseo oseyo)', means: 'welcome', say: 'uh-suh oh-seh-yoh' },
      { term: '안녕히 가세요 (annyeonghi gaseyo)', means: 'goodbye (to one leaving)', say: 'ahn-nyuhng-hee gah-seh-yoh' },
      { term: '-아/어 주세요 (-a/eo juseyo)', means: 'please do it for me', say: 'ah/uh joo-seh-yoh' },
      { term: '말해 주세요 (malhae juseyo)', means: 'please say, please tell', say: 'mah-reh joo-seh-yoh' },
      { term: '기다려 주세요 (gidaryeo juseyo)', means: 'please wait', say: 'gee-dah-ryuh joo-seh-yoh' },
      { term: '도와 주세요 (dowa juseyo)', means: 'please help me', say: 'doh-wah joo-seh-yoh' },
      { term: '좀 (jom)', means: 'a bit, softens a request', say: 'johm' },
      { term: '천천히 (cheoncheonhi)', means: 'slowly', say: 'chuhn-chuhn-hee' },
      { term: '다시 (dasi)', means: 'again', say: 'dah-shee' },
      { term: '포장해 주세요 (pojanghae juseyo)', means: 'please pack it to go', say: 'poh-jahng-heh joo-seh-yoh' },
      { term: '-고 싶어요 (-go sipeoyo)', means: 'I want to …', say: 'goh shi-puh-yoh' },
    ],
    homework: {
      deed: 'Write and say six polite requests you could really use',
      how: 'Write six sentences you could use in Korea: two with -(으)세요, two with -아/어 주세요 and two with -고 싶어요. Say each aloud, record a voice memo and listen back. If you know a Korean speaker, try three on them.',
    },
  },
];

export const EXAM = [
  {
    ask: 'You point at the pastry right in front of you and want to buy it. Which sentence does that?',
    replies: ['이거 주세요', '이거 뭐예요?', '여기 있어요', '저거 얼마예요?'],
    right: 0,
    why: '이거 is the thing near you and 주세요 is “please give me.” The others ask what it is, say “here you go,” or ask a price.',
  },
  {
    ask: 'Your friend holds a book beside herself. You ask what it is. Which word means “that,” near her?',
    replies: ['이거', '그거', '저거', '어디'],
    right: 1,
    why: 'Near the listener is 그: 그거 뭐예요? 이거 is near you and 저거 is far from both of you.',
  },
  {
    ask: 'Which means “Two cups of coffee, please”?',
    replies: ['커피 둘 개 주세요', '커피 두 명 주세요', '커피 두 잔 주세요', '커피 이 잔 주세요'],
    right: 2,
    why: '둘 shortens to 두 before a counter, and 잔 counts cups. 명 is for people, and 이 is a Sino number.',
  },
  {
    ask: 'The host asks 몇 명이에요? You are alone. What do you answer?',
    replies: ['두 명이에요', '하나 명이에요', '일 명이에요', '한 명이에요'],
    right: 3,
    why: 'One person is 한 명이에요. 하나 shortens to 한 before a counter, and 일 is the Sino number.',
  },
  {
    ask: 'Why do we say 세 병 (three bottles) and not 셋 병?',
    replies: ['병 takes Sino numbers', '셋 is only for people', '병 is not a counter', 'Before a counter, 셋 shortens to 세'],
    right: 3,
    why: 'Before a counter 하나, 둘, 셋 and 넷 shorten to 한, 두, 세 and 네.',
  },
  {
    ask: 'How is 15,000 won said?',
    replies: ['십오천 원', '만 오천 원', '일만 오 원', '천오백 원'],
    right: 1,
    why: '15,000 is 1 | 5000 in groups of four: 만 오천 원. 천오백 원 would be only 1,500.',
  },
  {
    ask: 'A café menu shows an Americano as 4.5. What does it cost?',
    replies: ['4.5 won', '45,000 won', '4,500 won', '450 won'],
    right: 2,
    why: 'Menus show the thousands only, so 4.5 is 4,500 won: 사천오백 원.',
  },
  {
    ask: 'What does 이만 원 mean?',
    replies: ['2,000 won', '200 won', '12,000 won', '20,000 won'],
    right: 3,
    why: '이만 is 2 × 10,000, so 이만 원 is 20,000 won. 이천 would be 2,000.',
  },
  {
    ask: 'Which asks a stranger to take your photo?',
    replies: ['사진 찍어 주세요', '사진 찍고 싶어요', '사진 찍으세요', '사진 찍는 주세요'],
    right: 0,
    why: '-아/어 주세요 asks someone to do it for you: 찍어 주세요. 찍고 싶어요 is “I want to take photos.”',
  },
  {
    ask: 'Which means “I want to eat tteokbokki”?',
    replies: ['떡볶이를 먹어 주세요', '떡볶이를 먹으세요', '떡볶이를 먹고 싶어요', '떡볶이 먹이 싶어요'],
    right: 2,
    why: 'The stem plus 고 싶어요 means “I want to”: 먹고 싶어요. The other forms ask or tell someone to eat it.',
  },
];
