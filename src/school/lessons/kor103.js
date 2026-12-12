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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'kor103-5',
    title: 'Order drills: thing, number, counter, please',
    minutes: 12,
    goals: [
      'Build a full order in the right word order, with two items',
      'Fix the usual slips: wrong counter, a number that should shorten',
      'Say here or to go, and check your own order aloud',
    ],
    steps: [
      {
        say: '다시 만나서 반가워요! This is practice. You know the parts of an order. Today you build full orders fast and catch your own mistakes.',
        board: {
          title: 'KOR 103 · Order drills',
          lines: [
            '1. The thing: 커피, 케이크, 물',
            '2. How many: number + counter (두 잔)',
            '3. The verb comes last: 주세요',
            '커피 두 잔 주세요.   Two coffees, please.',
            '(하나, 둘, 셋, 넷 shorten: 한, 두, 세, 네)',
          ],
        },
      },
      { say: 'A worked order: two coffees. Coffee is counted in cups, 잔. Two is 둘, and 둘 shortens to 두 before a counter. So: 커피 두 잔.' },
      { say: 'Cake is counted by the piece, 개. One is 하나, and it shortens to 한. So: 케이크 한 개. Now we need one new tool to join the two.' },
      { say: 'The server asks 몇 개 드릴까요? That is “How many would you like?” Answer with only number and counter: 두 개요. The 요 on the end softens it.' },
      {
        say: 'To say “and” between two things, put 하고 right after the first one, with no space: 커피 두 잔하고 케이크 한 개 주세요. One sentence, one 주세요.',
        board: {
          title: 'Two items with 하고',
          lines: [
            '커피 두 잔하고 케이크 한 개 주세요.',
            'Two coffees and one cake, please.',
            '하고 sticks to the first thing: 잔하고',
            '(그리고 usually starts a new sentence; 하고 joins two things)',
          ],
        },
      },
      { say: 'Your turn. A table orders 커피 세 잔, 물 두 병 and 케이크 네 개. Read each number and counter, then count how many things come to the table.' },
      {
        solve: {
          title: 'Count the order',
          prompt: 'A table orders: 커피 세 잔, 물 두 병, 케이크 네 개. Read the shortened native numbers. How many items is that in all?',
          answer: 9,
          hints: [
            'Read each number before its counter: 세, 두, 네.',
            '세 = 3, 두 = 2, 네 = 4.',
            '3 + 2 + 4 is the answer.',
          ],
          solution: '세 잔 = 3 cups, 두 병 = 2 bottles, 네 개 = 4 cakes. 3 + 2 + 4 = 9 items.',
          after: 'Nine. Reading 세, 두 and 네 at a glance is exactly the skill a server needs.',
        },
      },
      {
        say: 'Now the mistakes people really make. Say each wrong form aloud, then the right one. You will hear which one sounds like Korean.',
        board: {
          title: 'Four classic order mistakes',
          lines: [
            '✗ 커피 둘 잔 → ✓ 커피 두 잔   (shorten it)',
            '✗ 케이크 일 개 → ✓ 케이크 한 개   (native number)',
            '✗ 친구 두 개 → ✓ 친구 두 명   (people take 명)',
            '✗ 커피 두 주세요 → ✓ 커피 두 잔 주세요',
            '(never drop the counter)',
          ],
        },
      },
      { say: 'Staff often ask: 여기서 드세요? That means “Will you eat here?” You eat for yourself, so you answer with 먹어요, not 드세요.' },
      {
        say: 'Or you want it to go. You already know that one: 포장해 주세요. So you have two clean answers, and both are short.',
        board: {
          title: 'Here or to go?',
          lines: [
            '여기서 드세요?   Eating here?',
            '네, 여기서 먹어요.   Yes, I’ll eat here.',
            '포장해 주세요.   To go, please.',
            '(staff say 드세요 to you; you say 먹어요 about you)',
          ],
        },
      },
      {
        lab: {
          title: 'A full order at the snack cart',
          at: 2,
          intro: 'Come to the snack cart. Auntie Okja is ready. You are ordering for two people, and she will check every number.',
          steps: [
            {
              do: 'Order two cups of tea and one fish cake skewer',
              ask: 'Which order is right?',
              replies: ['차 두 잔하고 어묵 한 개 주세요', '차 둘 잔하고 어묵 하나 개 주세요', '차 두 개하고 어묵 한 잔 주세요'],
              right: 0,
              why: 'Tea is counted in cups and a skewer by the piece. And both numbers shorten: 두, 한.',
            },
            {
              do: 'Okja asks 여기서 드세요? You want to eat at the cart',
              ask: 'How do you answer?',
              replies: ['네, 여기서 드세요', '네, 여기서 먹어요', '네, 여기서 주세요'],
              right: 1,
              why: '먹어요 is what you say about your own eating. 드세요 is the polite word staff use for you.',
            },
            {
              do: 'Your group is seven. Order seven skewers',
              ask: 'How do you say seven things?',
              replies: ['칠 개', '일곱 개', '일곱 명'],
              right: 1,
              why: 'Only 하나, 둘, 셋 and 넷 shorten. 일곱 stays as it is, and 개 counts things.',
            },
            {
              do: 'Okja repeats your order. You say it is right',
              ask: 'She asks: 차 두 잔, 맞아요? What do you answer?',
              replies: ['네, 맞아요', '네, 주세요', '네, 먹어요'],
              right: 0,
              why: '맞아요 means “that is right.” It is the answer to any “did I get it right?”',
            },
          ],
          record: 'Write an order for you and two friends. Include two items, with numbers and counters.',
          after: 'Clean orders, and a smile from Okja. You can run this with any menu.',
        },
      },
      { say: 'Notice what you did not need: no “I would like,” no little word for “please.” The pattern is short on purpose, and short is polite in a shop.' },
      { phrase: { text: '커피 두 잔 주세요', say: 'keopi du jan juseyo · kuh-pee doo jahn joo-seh-yoh', means: 'Two coffees, please' } },
      { phrase: { text: '물 세 병 주세요', say: 'mul se byeong juseyo · mool seh byuhng joo-seh-yoh', means: 'Three bottles of water, please' } },
      { phrase: { text: '커피 두 잔하고 케이크 한 개 주세요', say: 'keopi du janhago keikeu han gae juseyo · kuh-pee doo jahn-hah-goh keh-ee-keu hahn geh joo-seh-yoh', means: 'Two coffees and one cake, please' } },
      { phrase: { text: '여기서 먹어요', say: 'yeogiseo meogeoyo · yuh-gee-suh muh-guh-yoh', means: 'I’ll eat here' } },
      { speak: { text: '물 세 병 주세요', say: 'mul se byeong juseyo · mool seh byuhng joo-seh-yoh', means: 'Three bottles of water, please' } },
      { speak: { text: '어묵 두 개 주세요', say: 'eomuk du gae juseyo · uh-mook doo geh joo-seh-yoh', means: 'Two fish cake skewers, please' } },
      { speak: { text: '여기서 먹어요', say: 'yeogiseo meogeoyo · yuh-gee-suh muh-guh-yoh', means: 'I’ll eat here' } },
      { say: 'To check your own order, say it as a list in your head: thing, number, counter, 주세요. If one part is missing, you will hear the hole.' },
      {
        check: {
          ask: 'You want three bottles of water. Which is right?',
          replies: ['물 셋 병 주세요', '물 세 병 주세요', '물 삼 병 주세요'],
          right: 1,
          why: 'Before a counter, 셋 shortens to 세. 삼 is the Sino number, which does not count bottles.',
        },
      },
      {
        check: {
          ask: 'Your party is four people. Which do you tell the host?',
          replies: ['넷 명이에요', '사 명이에요', '네 명이에요'],
          right: 2,
          why: '넷 shortens to 네 before 명: 네 명이에요. 넷 명 and 사 명 are both mistakes.',
        },
      },
      {
        check: {
          ask: 'Which joins “coffee” and “cake” into “coffee and cake”?',
          replies: ['커피 하고케이크', '커피하고 케이크', '커피를 케이크'],
          right: 1,
          why: '하고 attaches to the first thing with no space: 커피하고 케이크. The space comes after it.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Two bottles of water, please', accept: ['물 두 병 주세요', '물 두병 주세요', 'mul du byeong juseyo', 'mul dubyeong juseyo'], hint: 'mul + du + byeong + juseyo' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): We are four people', accept: ['네 명이에요', '네 명이요', 'ne myeongieyo', 'ne myeong ieyo', 'ne myeongiyo'], hint: 'ne + the counter for people + ieyo' } },
      {
        listen: {
          text: '커피 한 잔하고 케이크 두 개 주세요',
          ask: 'What is she ordering?',
          replies: ['One coffee and two cakes', 'Two coffees and one cake', 'One coffee and one cake'],
          right: 0,
          why: '한 잔 is one cup of coffee, and 두 개 is two cakes. 하고 joins them.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write an order for you and a friend with two items, each with a number and a counter. Say it aloud.',
          example: '커피 두 잔하고 케이크 한 개 주세요.',
        },
      },
      { say: '잘했어요! Orders are now a pattern you can build. Next, the numbers get bigger: past ten, and new counters.' },
    ],
    recap: [
      'An order is thing, number, counter, 주세요, with 하고 joining two things: 커피 두 잔하고 케이크 한 개 주세요.',
      'Shorten 하나, 둘, 셋, 넷 to 한, 두, 세, 네 before a counter, and never drop the counter.',
      'People take 명 and things take 개. Cups take 잔 and bottles take 병.',
      'For here or to go: 여기서 먹어요, or 포장해 주세요. Check your order by naming each part.',
    ],
    words: [
      { term: '하고 (hago)', means: 'and (joins two things)', say: 'hah-goh' },
      { term: '케이크 (keikeu)', means: 'cake', say: 'keh-ee-keu' },
      { term: '차 (cha)', means: 'tea', say: 'chah' },
      { term: '어묵 (eomuk)', means: 'fish cake', say: 'uh-mook' },
      { term: '여기서 (yeogiseo)', means: 'here, at this place', say: 'yuh-gee-suh' },
      { term: '먹어요 (meogeoyo)', means: 'I eat; I’ll eat', say: 'muh-guh-yoh' },
      { term: '맞아요 (majayo)', means: 'that’s right', say: 'mah-jah-yoh' },
      { term: '몇 개 드릴까요? (myeot gae deurilkkayo)', means: 'how many would you like?', say: 'myuht geh deu-reel-kkah-yoh' },
      { term: '두 잔 (du jan)', means: 'two cups', say: 'doo jahn' },
      { term: '세 병 (se byeong)', means: 'three bottles', say: 'seh byuhng' },
    ],
    homework: {
      deed: 'Write and say five full Korean orders from a real menu',
      how: '1. Find any menu with Korean drinks or food on it: a Korean café’s or restaurant’s menu online, or a photo of one. 2. Write five orders in Korean, each with a thing, a number and a counter. Make two of them use 하고. 3. Say each aloud and record a voice memo. 4. Play it back, mark any 두/한/세/네 slips, and fix them. 5. Keep the page and the recording.',
      link: 'https://en.dict.naver.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'kor103-6',
    title: 'Counting practice: past ten, and more counters',
    minutes: 13,
    goals: [
      'Count from eleven to twenty-one with native numbers and a counter',
      'Pick 권, 장, 마리 or 인분 for books, tickets, chickens and portions',
      'Read and say quantities from a menu or a shop sign',
    ],
    steps: [
      {
        say: '다시 만나서 반가워요! You can count to ten. Real shops need more. Today you go past ten and add counters for books, tickets and dinner.',
        board: {
          title: 'KOR 103 · Past ten',
          lines: [
            '11  열하나 → 열한 개',
            '12  열둘 → 열두 개   13  열셋 → 열세 개',
            '14  열넷 → 열네 개   15  열다섯 개',
            '20  스물 → 스무 개   21  스물한 개',
            '(열 = ten, then the number you already know)',
          ],
        },
      },
      { say: 'Eleven is 열 plus 하나: 열하나. Before a counter it shortens just like before: 열한 개. Twelve is 열두 개, and thirteen is 열세 개.' },
      { say: 'Twenty is the special one. It is 스물 on its own, but exactly twenty before a counter becomes 스무: 스무 개. Then 스물한 개 for twenty-one.' },
      { say: 'Try it. A bakery sells cookies in two flavors. You buy 열두 개 of one and 스물한 개 of the other. Read both, then add.' },
      {
        solve: {
          title: 'Two flavors of cookies',
          prompt: 'You buy 열두 개 of one cookie and 스물한 개 of another. How many cookies in all? Answer in digits.',
          answer: 33,
          hints: [
            '열두 is 10 + 2.',
            '스물한 is 20 + 1.',
            '12 + 21 is the answer.',
          ],
          solution: '열두 = 12 and 스물한 = 21. 12 + 21 = 33 cookies.',
          after: 'Thirty-three. 열 is ten, 스물 is twenty: the rest you already knew.',
        },
      },
      {
        say: 'Now counters beyond the first four. 권 counts bound things like books. 장 counts flat things like tickets. 마리 counts animals, and fried chicken too.',
        board: {
          title: 'More counters',
          lines: [
            '권   books, notebooks: 책 두 권',
            '장   flat things, tickets, paper: 표 세 장',
            '마리   animals, a whole chicken: 치킨 한 마리',
            '개   everything else: 사과 다섯 개',
            '(let the shape of the thing pick the counter)',
          ],
        },
      },
      { say: 'And one famous exception. At a barbecue restaurant, meat is sold in portions, 인분. And 인분 takes the Sino numbers: 삼겹살 이 인분, two portions of pork belly.' },
      { say: 'A half is 반. At a chicken restaurant 반 마리 is half a bird, and many menus sell exactly that. It is a real and common order.' },
      {
        say: 'So the number set follows the counter. People and things use native numbers: 두 명, 두 개. Portions use Sino: 이 인분. Ask yourself which counter it is.',
        board: {
          title: '인분 takes Sino numbers',
          lines: [
            '일 인분   one portion',
            '이 인분   two portions',
            '삼 인분   three portions',
            '삼겹살 이 인분 주세요.   Two portions of pork belly.',
            'Native: 두 명 · Sino: 이 인분',
          ],
        },
      },
      {
        say: 'The mistakes, as usual, are small. Say the wrong one aloud, then the right one.',
        board: {
          title: 'Counting traps',
          lines: [
            '✗ 열하나 개 → ✓ 열한 개',
            '✗ 스물 개 → ✓ 스무 개   (exactly twenty)',
            '✗ 표 세 권 → ✓ 표 세 장   (tickets are flat)',
            '✗ 책 세 장 → ✓ 책 세 권   (books are bound)',
          ],
        },
      },
      {
        lab: {
          title: 'Counting on the letter blocks',
          at: 1,
          intro: 'Come to the letter blocks. Jihoon has stacked number blocks beside a pile of ticket cards. Build the numbers with him.',
          steps: [
            {
              do: 'Jihoon puts the blocks 열 and 하나 together and adds 개',
              ask: 'Which is “eleven things”?',
              replies: ['열하나 개', '열한 개', '일일 개'],
              right: 1,
              why: 'Before a counter, 하나 shortens to 한, so 열하나 becomes 열한 개.',
            },
            {
              do: 'He lays out exactly twenty cubes in two rows',
              ask: 'How does he say “twenty cubes”?',
              replies: ['스물 개', '이십 개', '스무 개'],
              right: 2,
              why: 'Exactly twenty before a counter is 스무. Add one more cube and it becomes 스물한 개.',
            },
            {
              do: 'He adds one more cube',
              see: 'Twenty-one now. Jihoon says “스물한 개” and swaps the 스무 block for 스물 and 한. The shortened block only works for exactly twenty.',
            },
            {
              do: 'Jihoon hands you a stack of ticket cards',
              ask: 'Which counter goes with tickets?',
              replies: ['장', '권', '마리'],
              right: 0,
              why: '장 counts flat things like tickets and sheets of paper. 권 is for bound books.',
            },
          ],
          record: 'Write the number and counter for: 11 apples, 20 cups, 3 tickets and 2 books.',
          after: 'Good. Past ten, the only new thing is that 스물 turns into 스무.',
        },
      },
      { say: 'Menus often print digits: 치킨 1마리, 삼겹살 2인분. Read the digit in the set the counter wants. 1마리 is 한 마리, and 2인분 is 이 인분.' },
      { phrase: { text: '열한 개 주세요', say: 'yeolhan gae juseyo · yuh-lahn geh joo-seh-yoh', means: 'Eleven, please' } },
      { phrase: { text: '스무 개 주세요', say: 'seumu gae juseyo · seu-moo geh joo-seh-yoh', means: 'Twenty, please' } },
      { phrase: { text: '책 두 권 주세요', say: 'chaek du gwon juseyo · chaek doo gwuhn joo-seh-yoh', means: 'Two books, please' } },
      { phrase: { text: '치킨 한 마리 주세요', say: 'chikin han mari juseyo · chee-keen hahn mah-ree joo-seh-yoh', means: 'One whole chicken, please' } },
      { phrase: { text: '삼겹살 이 인분 주세요', say: 'samgyeopsal i inbun juseyo · sahm-gyuhp-sahl ee in-boon joo-seh-yoh', means: 'Two portions of pork belly, please' } },
      { speak: { text: '열두 개 주세요', say: 'yeoldu gae juseyo · yuhl-doo geh joo-seh-yoh', means: 'Twelve, please' } },
      { speak: { text: '표 세 장 주세요', say: 'pyo se jang juseyo · pyoh seh jahng joo-seh-yoh', means: 'Three tickets, please' } },
      { speak: { text: '삼겹살 삼 인분 주세요', say: 'samgyeopsal sam inbun juseyo · sahm-gyuhp-sahl sahm in-boon joo-seh-yoh', means: 'Three portions of pork belly, please' } },
      { say: 'To check yourself, ask three questions for every quantity: is it a person, a cup, a flat thing, a portion? Which number set? Does it shorten?' },
      {
        check: {
          ask: 'How do you say “thirteen cups”?',
          replies: ['십삼 잔', '열세 잔', '열셋 잔'],
          right: 1,
          why: '열 plus 셋, and 셋 shortens to 세 before a counter: 열세 잔. 십삼 is the Sino set.',
        },
      },
      {
        check: {
          ask: 'You want two books. Which is right?',
          replies: ['책 두 장', '책 두 마리', '책 두 권'],
          right: 2,
          why: '권 counts books and notebooks. 장 is for flat sheets and 마리 for animals.',
        },
      },
      {
        check: {
          ask: 'You want three portions of grilled pork belly. Which is right?',
          replies: ['삼겹살 세 인분', '삼겹살 삼 인분', '삼겹살 삼 명'],
          right: 1,
          why: '인분 takes Sino numbers, so 삼 인분. 세 is native, and 명 counts people, not portions.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Two tickets, please', accept: ['표 두 장 주세요', '표 두장 주세요', 'pyo du jang juseyo', 'pyo dujang juseyo'], hint: 'pyo + du + the counter for flat things + juseyo' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): One whole chicken, please', accept: ['치킨 한 마리 주세요', '치킨 한마리 주세요', 'chikin han mari juseyo', 'chikin hanmari juseyo'], hint: 'chikin + han + mari + juseyo' } },
      {
        listen: {
          text: '표 세 장 주세요',
          ask: 'What does she want?',
          replies: ['Three tickets', 'Three books', 'Three chickens'],
          right: 0,
          why: '장 counts tickets and other flat things. Three books would be 세 권, and chickens 세 마리.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write four quantities you could really ask for, each with a different counter. Mark which number set each one uses.',
          example: '책 두 권 (native) · 삼겹살 이 인분 (Sino) · 스무 개 (native)',
        },
      },
      { say: '정말 잘했어요! Next time we do money, which is where the numbers really grow.' },
    ],
    recap: [
      'After ten, add on: 열한 개, 열두 개, 열세 개. Exactly twenty is 스무 개, then 스물한 개.',
      '권 counts books, 장 counts tickets and flat things, and 마리 counts animals and a whole chicken.',
      '인분 counts portions of food and takes the Sino numbers: 일 인분, 이 인분, 삼 인분.',
      'Ask which counter first, then which number set it takes, then whether the number shortens.',
    ],
    words: [
      { term: '열한, 열두, 열세 (yeolhan, yeoldu, yeolse)', means: 'eleven, twelve, thirteen (before a counter)', say: 'yuh-lahn, yuhl-doo, yuhl-seh' },
      { term: '스물 / 스무 (seumul / seumu)', means: 'twenty / twenty before a counter', say: 'seu-mool / seu-moo' },
      { term: '권 (gwon)', means: 'counter for books', say: 'gwuhn' },
      { term: '장 (jang)', means: 'counter for flat things, tickets', say: 'jahng' },
      { term: '마리 (mari)', means: 'counter for animals; a whole chicken', say: 'mah-ree' },
      { term: '인분 (inbun)', means: 'portion (takes Sino numbers)', say: 'in-boon' },
      { term: '책 (chaek)', means: 'book', say: 'chaek' },
      { term: '표 (pyo)', means: 'ticket', say: 'pyoh' },
      { term: '치킨 (chikin)', means: 'fried chicken', say: 'chee-keen' },
      { term: '삼겹살 (samgyeopsal)', means: 'grilled pork belly', say: 'sahm-gyuhp-sahl' },
    ],
    homework: {
      deed: 'Count 20 real things in Korean, with the right counters',
      how: '1. On paper, write four columns: books/notebooks, flat things (cards, tickets, paper), cups or bottles, and people. 2. Look around your home and count what you have in each, then write each quantity in Korean words with its counter. 3. Make at least two numbers above ten, and one exactly twenty. 4. Say each aloud and record it. 5. Fix any 한/두/세/네 or 스무 slips and keep the sheet.',
      link: 'https://en.dict.naver.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'kor103-7',
    title: 'Money drills: reading, adding and paying',
    minutes: 13,
    goals: [
      'Read and say any price up to a hundred thousand won',
      'Add a bill, find the change, and read per-item prices like 세 개에 오천 원',
      'Say a polite word about price at a market',
    ],
    steps: [
      {
        say: '다시 만나서 반가워요! Prices are where the numbers get big. The trick is groups of four digits. Practice until it is automatic.',
        board: {
          title: 'KOR 103 · Say prices in groups',
          lines: [
            '12,500 → 1 | 2,500 → 만 이천오백 원',
            '3,300 → 삼천삼백 원',
            '45,000 → 사만 오천 원',
            '100,000 → 십만 원',
            '(no 일 before 백, 천 or 만: 천 원, 만 원)',
          ],
        },
      },
      { say: 'A worked price: 17,800. Count from the right: 7,800 is the thousands group, and one more 10,000 stands at the front. So it is 만 칠천팔백 원.' },
      { say: 'Careful: the commas on a sign mark groups of three, but Korean counts in groups of four. Ignore the commas, then count four digits from the right.' },
      { say: 'Another: 36,000. It is 3 times 10,000 and then 6,000: 삼만 육천 원. Notice that 10,000 is its own unit, 만. You never say 십천.' },
      { say: 'Your turn. Two Americanos cost 4,500 won each, and one cake costs 6,500. Add it up before you read the total aloud.' },
      {
        solve: {
          title: 'The café bill',
          prompt: 'Two Americanos at 4,500 won each and one cake at 6,500 won. What is the total in won?',
          answer: 15500,
          tolerance: 0.5,
          unit: 'won',
          accept: ['15,500', '15500원'],
          hints: [
            'Two coffees first: 2 × 4,500.',
            '2 × 4,500 = 9,000.',
            '9,000 + 6,500 is the answer.',
          ],
          solution: '2 × 4,500 = 9,000. 9,000 + 6,500 = 15,500 won, said 만 오천오백 원.',
          after: 'Fifteen thousand five hundred. Say it: 만 오천오백 원.',
        },
      },
      { say: 'Next, change. You hand over a 50,000 won note for a 36,000 won bill. Subtract in your head, then say what you get back.' },
      {
        solve: {
          title: 'Change from a note',
          prompt: 'You pay with a 50,000 won note for a 36,000 won bill. How much change do you get back?',
          answer: 14000,
          tolerance: 0.5,
          unit: 'won',
          accept: ['14,000', '14000원'],
          hints: [
            'Subtract the bill from the note.',
            '50,000 − 36,000.',
            'The answer has a 만 and a 사천.',
          ],
          solution: '50,000 − 36,000 = 14,000 won, said 만 사천 원.',
          after: 'Fourteen thousand: 만 사천 원. Now you can check any cashier.',
        },
      },
      {
        say: 'Markets work in groups. 한 개에 천 원 is “1,000 each.” 세 개에 오천 원 is “5,000 for three.” The 에 here means “for.”',
        board: {
          title: 'Price per group',
          lines: [
            '한 개에 천 원   1,000 won each',
            '세 개에 오천 원   5,000 won for three',
            '전부 얼마예요?   How much altogether?',
            '(counter + 에 + price)',
          ],
        },
      },
      {
        say: 'At open-air markets people may bargain, gently. You say that it is expensive, and ask for a little off. These are the only two lines you need.',
        board: {
          title: 'Market talk',
          lines: [
            '너무 비싸요.   It is too expensive.',
            '좀 깎아 주세요.   Please take a little off.',
            '더 주세요.   Please give me more.',
            '(only at open-air markets, never in a store)',
          ],
        },
      },
      {
        say: 'Three money traps catch every beginner. Hear them once and you will not make them.',
        board: {
          title: 'Three money traps',
          lines: [
            '✗ 십천 원 → ✓ 만 원   (10,000)',
            '✗ 이십천 원 → ✓ 이만 원   (20,000)',
            '✗ 사천오백 원 for 45,000 → ✓ 사만 오천 원',
            '(4,500 is ten times less: 사천오백 원)',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the snack cart’s price board',
          at: 2,
          intro: 'Come to the snack cart. Okja has chalked her prices on a board. You will read, add, pay and ask for a discount.',
          steps: [
            {
              do: 'Read the board: gimbap 3,500 won',
              ask: 'How do you say 3,500?',
              replies: ['삼천오백 원', '삼오천 원', '삼만 오백 원'],
              right: 0,
              why: '3,500 is 삼천 (3,000) plus 오백 (500). 삼만 would be 30,000.',
            },
            {
              do: 'Add one gimbap and one tteokbokki (4,000 won)',
              ask: 'What is the total?',
              replies: ['7,000 won', '8,500 won', '7,500 won'],
              right: 2,
              why: '3,500 + 4,000 = 7,500 won: 칠천오백 원.',
            },
            {
              do: 'Pay with a 10,000 won note',
              ask: 'How much change?',
              replies: ['2,500 won', '3,500 won', '1,500 won'],
              right: 0,
              why: '10,000 − 7,500 = 2,500: 이천오백 원.',
            },
            {
              do: 'Order three fish cake skewers at 1,000 won each',
              ask: 'How much for the three?',
              replies: ['300 won', '1,000 won', '3,000 won'],
              right: 2,
              why: 'Three at 1,000 each is 3,000 won: 삼천 원. Okja might say 세 개에 삼천 원.',
            },
          ],
          record: 'Write three prices from your own life in Korean words, from 2,000 won to 50,000 won.',
          after: 'Well done. Okja gives you an extra skewer. At a real market, kindness helps.',
        },
      },
      { say: 'If you miss the words, read the card machine. It shows the digits. Then you only have to say them back: 만 사천 원, 맞아요?' },
      { phrase: { text: '사만 오천 원이에요', say: 'saman ocheon won-ieyo · sah-mahn oh-chuhn wuh-nee-eh-yoh', means: 'It’s 45,000 won' } },
      { phrase: { text: '세 개에 오천 원이에요', say: 'se gae-e ocheon won-ieyo · seh geh-eh oh-chuhn wuh-nee-eh-yoh', means: 'It’s 5,000 won for three' } },
      { phrase: { text: '너무 비싸요', say: 'neomu bissayo · nuh-moo bee-ssah-yoh', means: 'It’s too expensive' } },
      { phrase: { text: '좀 깎아 주세요', say: 'jom kkakka juseyo · johm kkah-kkah joo-seh-yoh', means: 'Please take a little off' } },
      { speak: { text: '너무 비싸요', say: 'neomu bissayo · nuh-moo bee-ssah-yoh', means: 'It’s too expensive' } },
      { speak: { text: '좀 깎아 주세요', say: 'jom kkakka juseyo · johm kkah-kkah joo-seh-yoh', means: 'Please take a little off' } },
      { speak: { text: '전부 얼마예요?', say: 'jeonbu eolmayeyo · juhn-boo uhl-mah-yeh-yoh', means: 'How much altogether?' } },
      { say: 'To check your work, write the price in digits, split it into groups of four from the right, and say the groups. Then say it twice, out loud.' },
      {
        check: {
          ask: 'How do you say 28,000 won?',
          replies: ['이만 팔천 원', '이십팔천 원', '이천팔만 원'],
          right: 0,
          why: '28,000 is 2 × 10,000 plus 8,000: 이만 팔천 원. 십 does not go before 천.',
        },
      },
      {
        check: {
          ask: 'How do you say 10,000 won?',
          replies: ['십천 원', '만 원', '일백 원'],
          right: 1,
          why: '10,000 is its own unit, 만, and you drop the 일: 만 원.',
        },
      },
      {
        check: {
          ask: 'A menu shows a latte as 5.5. What does it cost?',
          replies: ['55,000 won', '550 won', '5,500 won'],
          right: 2,
          why: 'Menus often drop the last three zeros, so 5.5 is 5,500 won: 오천오백 원.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Five thousand won', accept: ['오천 원', '오천원', 'ocheon won', 'ocheonwon'], hint: 'o + the word for a thousand + won' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): Please take a little off', accept: ['좀 깎아 주세요', '깎아 주세요', 'jom kkakka juseyo', 'kkakka juseyo'], hint: 'jom + kkakka + juseyo' } },
      {
        listen: {
          text: '삼만 육천 원이에요',
          ask: 'How much is it?',
          replies: ['36,000 won', '3,600 won', '30,006 won'],
          right: 0,
          why: '삼만 is 30,000 and 육천 is 6,000, so 36,000 won.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick a price from your life. Write it in digits, then in Korean words, and say which groups of four you used.',
          example: '12,500 → 만 이천오백 원',
        },
      },
      { say: '잘했어요! You can read, add and pay. Next, requests again: when to use which form.' },
    ],
    recap: [
      'Say prices in groups: 12,500 is 만 이천오백 원, and 45,000 is 사만 오천 원. Drop 일 before 천 and 만.',
      'Add and subtract in digits first, then say the answer in Korean. Check change before you walk away.',
      'Per-group prices use 에: 세 개에 오천 원 is 5,000 won for three.',
      'At an open-air market, 너무 비싸요 and 좀 깎아 주세요 are polite and normal. Never haggle in a store.',
    ],
    words: [
      { term: '비싸요 (bissayo)', means: 'it’s expensive', say: 'bee-ssah-yoh' },
      { term: '싸요 (ssayo)', means: 'it’s cheap', say: 'ssah-yoh' },
      { term: '너무 (neomu)', means: 'too, very', say: 'nuh-moo' },
      { term: '깎아 주세요 (kkakka juseyo)', means: 'please take a little off', say: 'kkah-kkah joo-seh-yoh' },
      { term: '에 (e) after a counter', means: 'for, per', say: 'eh' },
      { term: '시장 (sijang)', means: 'market', say: 'shee-jahng' },
      { term: '이만 (iman)', means: '20,000', say: 'ee-mahn' },
      { term: '십만 (simman)', means: '100,000', say: 'shim-mahn' },
      { term: '이백, 삼백, 오백 (ibaek, sambaek, obaek)', means: '200, 300, 500', say: 'ee-baek, sahm-baek, oh-baek' },
    ],
    homework: {
      deed: 'Read ten real Korean prices aloud and total a shopping list',
      how: '1. Find ten prices in won: a Korean menu, a grocery flyer or an online store page. 2. Write each one in Korean number words. 3. Pick four items, add their prices, and work out the change from a 50,000 won note. 4. Say all ten prices and the total aloud, and record it. 5. Check each against groups of four digits, and keep the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'kor103-8',
    title: 'Request drills: choosing the right form at the counter',
    minutes: 13,
    goals: [
      'Choose between 주세요, -아/어 주세요, -(으)세요 and -고 싶어요',
      'Build -아/어 주세요 from any verb stem',
      'Understand and answer what staff say to you',
    ],
    steps: [
      {
        say: '다시 만나서 반가워요! You have four request tools. The skill now is picking the right one. Ask who does the action, and who is helped.',
        board: {
          title: 'KOR 103 · Which request?',
          lines: [
            '물 주세요   give me a thing',
            '데워 주세요   do it for me (a favor)',
            '앉으세요   please sit (said to someone)',
            '먹고 싶어요   I want to eat',
            'Who acts? Who is helped?',
          ],
        },
      },
      { say: 'To ask a favor, take the stem and add 아 주세요 or 어 주세요. You choose by the last vowel, exactly as in KOR 102: ㅏ or ㅗ takes 아, anything else takes 어.' },
      {
        say: 'Look at how real stems behave. 데우다 means “to heat up.” Its stem 데우 ends in ㅜ, so 어 joins it, and 우 plus 어 merges into 워: 데워 주세요.',
        board: {
          title: 'Build -아/어 주세요',
          lines: [
            '데우다 → 데워 주세요   heat it up',
            '계산하다 → 계산해 주세요   the check, please',
            '열다 → 열어 주세요   please open it',
            '쓰다 → 써 주세요   please write it',
            '(ㅏ or ㅗ → 아; anything else → 어)',
          ],
        },
      },
      { say: 'Try it. Look at the last vowel of each stem: 닫다, 열다, 찍다, 앉다, 오다. How many of the five take 아, not 어?' },
      {
        solve: {
          title: 'Which take 아?',
          prompt: 'Take these five: 닫다, 열다, 찍다, 앉다, 오다. Cut 다 and look at the last vowel of each stem. How many take 아 주세요 and not 어 주세요?',
          answer: 3,
          hints: [
            'Only ㅏ and ㅗ take 아.',
            'Stems: 닫(ㅏ) 열(ㅕ) 찍(ㅣ) 앉(ㅏ) 오(ㅗ).',
            'Count 닫, 앉 and 오.',
          ],
          solution: '닫 (ㅏ), 앉 (ㅏ) and 오 (ㅗ) take 아: 닫아, 앉아, 와. 열 (ㅕ) and 찍 (ㅣ) take 어: 열어, 찍어. So 3.',
          after: 'Three. And 오 plus 아 merges into 와: 와 주세요, “please come.”',
        },
      },
      {
        say: 'Now what you will hear. Staff use the forms you know: 앉으세요 means please sit, 기다려 주세요 means please wait. Answer 네, or 감사합니다.',
        board: {
          title: 'What staff say to you',
          lines: [
            '어서 오세요.   Welcome.',
            '여기 앉으세요.   Please sit here.',
            '잠깐만 기다려 주세요.   Please wait a moment.',
            '맛있게 드세요.   Enjoy your meal.',
            '네, 감사합니다.   Yes, thank you.',
          ],
        },
      },
      { say: 'One more: 드릴까요? Staff ask 젓가락 드릴까요? That is “Shall I give you chopsticks?” You answer with the word you know: 네, 주세요.' },
      { say: 'Add 좀 to soften any request. It is like “just” or “a bit.” 영수증 좀 주세요 and 좀 기다려 주세요 both sound friendly, and staff like hearing it.' },
      { say: 'You can chain two asks with 도, “also,” from KOR 102: 영수증 주세요, 봉투도 주세요. Receipt, please, and a bag too. No extra sentence is needed.' },
      {
        say: 'Mistakes at the counter are tiny but they change the meaning. Look at what each wrong line actually says.',
        board: {
          title: 'Four request mistakes',
          lines: [
            '✗ 계산하세요 → ✓ 계산해 주세요   (not an order to her)',
            '✗ 물 드세요 for yourself → ✓ 물 마셔요',
            '✗ 데워요 주세요 → ✓ 데워 주세요',
            '✗ 카드 주세요 for 카드 돼요?   (that asks for a card)',
          ],
        },
      },
      {
        lab: {
          title: 'A convenience-store counter',
          at: 0,
          intro: 'Come to the demonstration table. I have set it up like a convenience-store counter, with a lunchbox, a card machine and a clerk.',
          steps: [
            {
              do: 'Hold up a cold lunchbox, 도시락, for the clerk',
              ask: 'You want it heated. Which is right?',
              replies: ['도시락 데워요 주세요', '도시락 데워 주세요', '도시락 데우세요'],
              right: 1,
              why: '데워 주세요 is the favor form. 데우세요 would tell the clerk to heat it, as an instruction.',
            },
            {
              do: 'The clerk asks 젓가락 드릴까요? You want chopsticks',
              ask: 'How do you answer?',
              replies: ['네, 드세요', '네, 주세요', '네, 싶어요'],
              right: 1,
              why: '드릴까요 offers. You reply with 주세요, the word for asking to be given something.',
            },
            {
              do: 'Ask for the receipt',
              ask: 'Which sentence?',
              replies: ['영수증 싶어요', '영수증 가세요', '영수증 주세요'],
              right: 2,
              why: '영수증 is the receipt, and 주세요 asks for it.',
            },
            {
              do: 'You want to know if the card works',
              ask: 'Which sentence?',
              replies: ['카드 돼요?', '카드 주세요', '카드 먹어요'],
              right: 0,
              why: '카드 돼요? asks “does a card work?” 카드 주세요 would ask the clerk to give you a card.',
            },
          ],
          record: 'Write three things you would ask for at a convenience store, with the right request form each.',
          after: 'Right on every form. That counter is the same in every convenience store in Korea.',
        },
      },
      { say: 'Listen for the ending, not every word. -세요 is a polite request. 주세요 means give. 싶어요 means want. Catch those, and you follow most counters.' },
      { phrase: { text: '도시락 데워 주세요', say: 'dosirak dewo juseyo · doh-shee-rahk deh-wuh joo-seh-yoh', means: 'Please heat up the lunchbox' } },
      { phrase: { text: '영수증 주세요', say: 'yeongsujeung juseyo · yuhng-soo-jeung joo-seh-yoh', means: 'The receipt, please' } },
      { phrase: { text: '잠깐만 기다려 주세요', say: 'jamkkanman gidaryeo juseyo · jahm-kkahn-mahn gee-dah-ryuh joo-seh-yoh', means: 'Please wait a moment' } },
      { phrase: { text: '문 열어 주세요', say: 'mun yeoreo juseyo · moon yuh-ruh joo-seh-yoh', means: 'Please open the door' } },
      { speak: { text: '도시락 데워 주세요', say: 'dosirak dewo juseyo · doh-shee-rahk deh-wuh joo-seh-yoh', means: 'Please heat up the lunchbox' } },
      { speak: { text: '영수증 주세요', say: 'yeongsujeung juseyo · yuhng-soo-jeung joo-seh-yoh', means: 'The receipt, please' } },
      { speak: { text: '한국어를 배우고 싶어요', say: 'hangugeoreul baeugo sipeoyo · hahn-goo-guh-reul bae-oo-goh shi-puh-yoh', means: 'I want to learn Korean' } },
      { say: 'To check any request, ask two questions. Who is doing the action? And do I want a favor, a thing, or am I stating my own wish? Then pick the form.' },
      {
        check: {
          ask: 'You want someone to open the window. Which is right for the verb 열다?',
          replies: ['열고 싶어요', '열으세요', '열어 주세요'],
          right: 2,
          why: '열 ends in ㅕ, so it takes 어: 열어 주세요 asks for the favor. 열으세요 is a wrong stem.',
        },
      },
      {
        check: {
          ask: 'A waiter says 앉으세요. What does it mean?',
          replies: ['Please sit', 'I want to sit', 'Please wait'],
          right: 0,
          why: '앉다 is “to sit,” and 앉으세요 is the polite invitation to do it.',
        },
      },
      {
        check: {
          ask: 'You want to say “I want to drink water.”',
          replies: ['물 마셔 주세요', '물 마시세요', '물 마시고 싶어요'],
          right: 2,
          why: '-고 싶어요 states your own wish. 마셔 주세요 asks someone to drink it for you.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Please wait a moment', accept: ['잠깐만 기다려 주세요', '잠시만 기다려 주세요', 'jamkkanman gidaryeo juseyo', 'jamsiman gidaryeo juseyo'], hint: 'jamkkanman + gidaryeo + juseyo' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): Please heat it up', accept: ['데워 주세요', '이거 데워 주세요', 'dewo juseyo', 'igeo dewo juseyo'], hint: 'The stem is de-u, and 우 + 어 merges' } },
      {
        listen: {
          text: '여기 앉으세요',
          ask: 'What does the waiter ask you to do?',
          replies: ['Please sit here', 'Please wait here', 'Please pay here'],
          right: 0,
          why: '앉으세요 is “please sit,” and 여기 is “here.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write one request for each tool: a thing with 주세요, a favor with -아/어 주세요, and a wish with -고 싶어요.',
          example: '영수증 주세요 · 데워 주세요 · 한국어를 배우고 싶어요',
        },
      },
      { say: '정말 잘했어요! That finishes practice. Next unit you take these tools into real places: a café, a market, a restaurant and your phone.' },
    ],
    recap: [
      '-아/어 주세요 asks a favor. The last vowel picks 아 (ㅏ, ㅗ) or 어, and stems merge: 데워, 와, 해.',
      'Staff say -(으)세요 to you: 앉으세요, 기다려 주세요, 맛있게 드세요. 드릴까요? offers, and you answer 주세요.',
      '-고 싶어요 is your own wish. 주세요 is for things. Never use 드세요 for your own eating.',
      'Pick the form by asking who acts, and who is helped.',
    ],
    words: [
      { term: '데워 주세요 (dewo juseyo)', means: 'please heat it up', say: 'deh-wuh joo-seh-yoh' },
      { term: '영수증 (yeongsujeung)', means: 'receipt', say: 'yuhng-soo-jeung' },
      { term: '젓가락 (jeotgarak)', means: 'chopsticks', say: 'juht-kkah-rahk' },
      { term: '숟가락 (sutgarak)', means: 'spoon', say: 'soot-kkah-rahk' },
      { term: '봉투 (bongtu)', means: 'bag, envelope', say: 'bohng-too' },
      { term: '잠깐만 (jamkkanman)', means: 'just a moment', say: 'jahm-kkahn-mahn' },
      { term: '열어 주세요 (yeoreo juseyo)', means: 'please open it', say: 'yuh-ruh joo-seh-yoh' },
      { term: '도시락 (dosirak)', means: 'lunchbox', say: 'doh-shee-rahk' },
      { term: '맛있게 드세요 (masitge deuseyo)', means: 'enjoy your meal', say: 'mah-sit-geh deu-seh-yoh' },
      { term: '드릴까요? (deurilkkayo)', means: 'shall I give you …?', say: 'deu-reel-kkah-yoh' },
    ],
    homework: {
      deed: 'Make a counter card with ten real Korean requests',
      how: '1. Choose three places you might use Korean: a café, a convenience store, a restaurant. 2. Write ten requests on one page: four with 주세요, three with -아/어 주세요 and three with -고 싶어요. 3. For each -아/어 verb, write the stem and say why you chose 아 or 어. 4. Look up any verb you are unsure of in Naver’s dictionary. 5. Say all ten aloud, record them, and keep the card.',
      link: 'https://en.dict.naver.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'kor103-9',
    title: 'Café shift: serving a Korean-speaking customer',
    minutes: 13,
    goals: [
      'Take, confirm and total a café order in Korean',
      'Handle an allergy safely, and give the customer an order number',
      'Read the steps of a counter script and use them in order',
    ],
    steps: [
      {
        say: '다시 만나서 반가워요! Today you stand on the other side of the counter. You work a café shift, and a Korean-speaking customer walks up.',
        board: {
          title: 'KOR 103 · The café counter',
          lines: [
            '1. Greet: 어서 오세요!',
            '2. Ask: 뭐 드릴까요?',
            '3. Confirm: …, 맞아요?',
            '4. Total: 총 … 원이에요',
            '5. Number: 주문 번호는 … 번이에요',
          ],
        },
      },
      { say: 'Real café counters run on a script like this. Staff do it a hundred times a day. Your job is to hear the item, the number and the counter.' },
      { say: 'The customer says what you learned: 아이스 아메리카노 두 잔 주세요. Write it down as you hear it: item, number, counter. Do not try to translate it all.' },
      {
        say: 'Cafés often ask hot or iced: 핫이에요, 아이스예요? Staff may say 핫으로 드릴까요? Listen for 핫 and 아이스. 핫 ends in a consonant, so 이에요; 아이스 ends in a vowel, so 예요.',
        board: {
          title: 'Hot or iced? Here or to go?',
          lines: [
            '핫이에요? 아이스예요?   Hot or iced?',
            '아이스 아메리카노 두 잔 주세요.',
            '여기서 드세요? 포장이에요?   Here or to go?',
            '(consonant → 이에요 · vowel → 예요)',
          ],
        },
      },
      { say: 'Before you ring anything up, say the order back: 아이스 아메리카노 두 잔, 맞아요? The customer says 네, 맞아요. That one habit prevents most mistakes.' },
      {
        say: 'Safety comes first. If a customer says 땅콩 알레르기 있어요, a peanut allergy, you never guess. You ask a coworker or the manager to check the ingredients.',
        board: {
          title: 'Allergy words',
          lines: [
            '알레르기 있어요.   I have an allergy.',
            '땅콩 알레르기   peanut allergy',
            '우유 알레르기   milk allergy',
            '확인해 주세요.   Please check.',
            'Never guess: ask the manager.',
          ],
        },
      },
      { say: 'To say the total, use 총: 총 구천 원이에요, “The total is 9,000 won.” You have drilled these numbers. Now say them to a person, calmly and clearly.' },
      {
        say: 'Last, the receipt and the number. Many cafés give an order number or a buzzer, and call it when the drink is ready. Order numbers use the Sino set.',
        board: {
          title: 'Closing the order',
          lines: [
            '총 구천 원이에요.   The total is 9,000 won.',
            '영수증 드릴까요?   Shall I give you a receipt?',
            '주문 번호는 십이 번이에요.   Your number is 12.',
            '여기 있어요.   Here you are.',
          ],
        },
      },
      { say: 'Cups use native numbers, 두 잔. Order numbers use Sino, 십이 번. The counter decides the number set, so keep the two sets apart in your head.' },
      { say: 'Keep your voice calm and slow. Customers are often in a hurry, and a steady voice helps them. Smile, even over a counter, and say the order back.' },
      { say: 'If you do not catch something, do not guess. Say 다시 말해 주세요, “please say it again,” and smile. Asking twice is better than making the wrong drink.' },
      {
        lab: {
          title: 'Working the café counter',
          at: 2,
          intro: 'Step behind Okja’s cart. It is your café counter today, and the first customer is already at the window.',
          steps: [
            {
              do: 'A customer says 아이스 아메리카노 세 잔 주세요',
              ask: 'How many drinks do you write on the slip?',
              replies: ['2', '3', '4'],
              right: 1,
              why: '세 is the shortened form of 셋, so three drinks. 잔 is the counter for cups.',
            },
            {
              do: 'Read the order back to him',
              ask: 'Which sentence confirms three iced Americanos?',
              replies: ['아이스 아메리카노 삼 잔, 맞아요?', '아이스 아메리카노 세 잔, 맞아요?', '아이스 아메리카노 셋 잔, 맞아요?'],
              right: 1,
              why: 'Cups use the native number shortened before the counter: 세 잔. 삼 and 셋 are the wrong form.',
            },
            {
              do: 'He adds: 우유 알레르기 있어요',
              ask: 'What do you do?',
              replies: ['Say it is fine and carry on', 'Ask a coworker or the manager to check the milk', 'Guess which drinks have no milk'],
              right: 1,
              why: 'An allergy is a safety matter. You never guess. You check, or ask someone who can.',
            },
            {
              do: 'Ring it up: three drinks at 4,500 won each',
              ask: 'What is the total?',
              replies: ['13,500 won', '12,500 won', '14,500 won'],
              right: 0,
              why: '3 × 4,500 = 13,500, said 만 삼천오백 원.',
            },
            {
              do: 'Give him a number: order 14',
              ask: 'How do you say “number 14”?',
              replies: ['십사 번', '열네 번', '십네 번'],
              right: 0,
              why: 'Numbers of this kind use the Sino set: 십사 번. 열네 is for counting things.',
            },
          ],
          record: 'Write the five things you say at the counter, in order, in Korean.',
          after: 'A clean order, a checked allergy and the right number. That is the whole job.',
        },
      },
      { phrase: { text: '핫이에요? 아이스예요?', say: 'hasieyo? aiseuyeyo? · hah-see-eh-yoh? ah-ee-seu-yeh-yoh?', means: 'Hot or iced?' } },
      { phrase: { text: '총 만 삼천오백 원이에요', say: 'chong man samcheon-obaek won-ieyo · chohng mahn sahm-chuhn-oh-baek wuh-nee-eh-yoh', means: 'The total is 13,500 won' } },
      { phrase: { text: '주문 번호는 십이 번이에요', say: 'jumun beonho-neun sibi beon-ieyo · joo-moon buhn-hoh-neun shee-bee buhn-ee-eh-yoh', means: 'Your order number is 12' } },
      { phrase: { text: '알레르기 있어요', say: 'allereugi isseoyo · ahl-leh-reu-gee ee-ssuh-yoh', means: 'I have an allergy' } },
      { speak: { text: '아이스 아메리카노 두 잔, 맞아요?', say: 'aiseu amerikano du jan, majayo · ah-ee-seu ah-meh-ree-kah-noh doo jahn, mah-jah-yoh', means: 'Two iced Americanos, right?' } },
      { speak: { text: '영수증 드릴까요?', say: 'yeongsujeung deurilkkayo · yuhng-soo-jeung deu-reel-kkah-yoh', means: 'Shall I give you a receipt?' } },
      { speak: { text: '여기 있어요', say: 'yeogi isseoyo · yuh-gee ee-ssuh-yoh', means: 'Here you are' } },
      {
        check: {
          ask: 'A customer says 카드 돼요? Your café takes cards. What do you say?',
          replies: ['네, 돼요', '네, 주세요', '네, 싶어요'],
          right: 0,
          why: '돼요 answers 돼요?: yes, it works. 주세요 would ask for something.',
        },
      },
      {
        check: {
          ask: 'Which means “Here or to go?”',
          replies: ['핫이에요? 아이스예요?', '여기서 드세요? 포장이에요?', '몇 개 드릴까요?'],
          right: 1,
          why: '여기서 is “here,” and 포장 is “to go.” The first asks hot or iced. The last asks how many.',
        },
      },
      {
        check: {
          ask: 'How do you say “order number 7”?',
          replies: ['일곱 번', '세븐 번', '칠 번'],
          right: 2,
          why: 'Order numbers use the Sino set: 칠 번. 일곱 is for counting things, like seven cups.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does 두 잔 use 두 but 십이 번 uses 십이?',
          look: ['native', 'Sino', 'counter'],
          model: 'The counter decides the number set. 잔 counts cups, so it takes native numbers, shortened: 두 잔. 번 here marks an order number, so it takes Sino numbers: 십이 번.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Your order number is 12', accept: ['주문 번호는 십이 번이에요', '주문 번호는 십이 번이에요.', '번호는 십이 번이에요', 'jumun beonhoneun sibi beonieyo', 'beonhoneun sibi beonieyo', 'sibi beonieyo'], hint: 'jumun beonho + a topic marker + sibi beon + ieyo' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): Here or to go?', accept: ['여기서 드세요? 포장이에요?', '여기서 드세요, 포장이에요?', '여기서 드세요 포장이에요', 'yeogiseo deuseyo pojangieyo', 'yeogiseo deuseyo? pojangieyo?'], hint: 'yeogiseo deuseyo? then pojang + ieyo' } },
      {
        listen: {
          text: '총 만 이천 원이에요',
          ask: 'What is the total?',
          replies: ['12,000 won', '10,200 won', '2,000 won'],
          right: 0,
          why: '만 is 10,000 and 이천 is 2,000, so 12,000 won.',
        },
      },
      { pause: PAUSE },
      { say: '정말 잘했어요! That was a real shift. Your homework turns the script into a card you can use with a friend or a language partner.' },
    ],
    recap: [
      'A counter has five steps: greet, ask 뭐 드릴까요?, confirm with 맞아요?, give 총 … 원이에요 and the 주문 번호.',
      '핫이에요? 아이스예요? and 여기서 드세요? 포장이에요? are the two questions every café asks.',
      'For an allergy, never guess. Ask a coworker or the manager to check, and never tell the customer a drink is safe unless someone has confirmed it.',
      'Cups take native numbers (두 잔). Order numbers take Sino numbers (십이 번). If you miss a word, ask 다시 말해 주세요.',
    ],
    words: [
      { term: '주문 (jumun)', means: 'order', say: 'joo-moon' },
      { term: '번호 (beonho)', means: 'number', say: 'buhn-hoh' },
      { term: '번 (beon)', means: 'number (of an order); times', say: 'buhn' },
      { term: '총 (chong)', means: 'total, altogether', say: 'chohng' },
      { term: '핫 (hat)', means: 'hot (drink)', say: 'haht' },
      { term: '아이스 (aiseu)', means: 'iced', say: 'ah-ee-seu' },
      { term: '아메리카노 (amerikano)', means: 'Americano', say: 'ah-meh-ree-kah-noh' },
      { term: '알레르기 (allereugi)', means: 'allergy', say: 'ahl-leh-reu-gee' },
      { term: '땅콩 (ttangkong)', means: 'peanut', say: 'ttahng-kohng' },
      { term: '우유 (uyu)', means: 'milk', say: 'oo-yoo' },
      { term: '확인해 주세요 (hwaginhae juseyo)', means: 'please check', say: 'hwah-gin-heh joo-seh-yoh' },
    ],
    homework: {
      deed: 'Write and role-play a Korean café counter script',
      how: '1. Write the five counter steps in Korean on one card: greet, ask, confirm, total, order number. 2. Add three sample orders with items, numbers, counters and totals in won. 3. Run the card with a friend, a family member or a language partner. If you are alone, record both sides yourself. 4. Time yourself and note any step where you stalled. 5. Fix the card and keep it.',
      link: 'https://en.dict.naver.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'kor103-10',
    title: 'Convenience store and market: receipts and change',
    minutes: 13,
    goals: [
      'Read a price tag and a store receipt in Korean',
      'Check a receipt and your change, and ask for a recheck politely',
      'Know where bargaining is polite and where it is not',
    ],
    steps: [
      {
        say: '다시 만나서 반가워요! Today you run errands like a new resident: a convenience store and a market. Read the tags, pay, and check the receipt.',
        board: {
          title: 'KOR 103 · Errands',
          lines: [
            '1. Read the price tag',
            '2. Say what and how many',
            '3. Pay: 카드 돼요? 현금이에요',
            '4. Check the 영수증 before you leave',
          ],
        },
      },
      { say: 'Price tags sometimes show the group price: 3개 5,000원. Read it as 세 개에 오천 원, “5,000 for three.” The 에 means “for.”' },
      {
        say: 'Convenience stores use deals, written as sums. You see 1+1 or 2+1 on the shelf. People read them out as English: 원 플러스 원 and 투 플러스 원.',
        board: {
          title: 'Reading tags and deals',
          lines: [
            '3개 5,000원 → 세 개에 오천 원',
            '1+1   원 플러스 원: buy one, get one free',
            '2+1   투 플러스 원: buy two, get one free',
            '1,200원 → 천이백 원',
          ],
        },
      },
      { say: 'Hundreds use the Sino numbers: 이백 is 200, 삼백 is 300, 오백 is 500. So 1,200 is 천이백, 1,000 plus 200. Say it out loud once or twice.' },
      { say: 'Now the traditional market. Prices there are often for a group, like 사과 다섯 개에 만 원, five apples for 10,000 won. The seller may add a little extra.' },
      {
        say: 'This is where gentle bargaining is polite. Ask once, kindly. You can also ask for a little extra, called 덤. And you say that you understand with 알겠어요.',
        board: {
          title: 'Market talk',
          lines: [
            '사과 다섯 개에 만 원이에요.',
            '좀 깎아 주세요.   A little off, please.',
            '덤 좀 주세요.   A little extra, please.',
            '알겠어요. 이거 주세요.   OK. This one, please.',
          ],
        },
      },
      { say: 'Bargain only at open-air markets and for sets. Never haggle in a chain, a convenience store, or over a posted price. Ask once, and accept “no.”' },
      { say: 'Many stores charge a small fee for a bag, so you may hear 봉투 필요해요? Say 봉투 주세요 or bring your own. And 카드 돼요? is always fair to ask.' },
      {
        say: 'Now the receipt, a real document. Each line has the product name, the price of one, the quantity, and the amount. At the end sits the total.',
        board: {
          title: 'The receipt: 영수증',
          lines: [
            '상품명   product name',
            '단가 × 수량 = 금액   price × quantity = amount',
            '합계   total',
            '거스름돈   change',
          ],
        },
      },
      { say: 'Check the receipt before you leave, in the store. Check each amount, then the total. If it looks wrong, say 이거 다시 확인해 주세요. Clerks expect that.' },
      { say: 'Try one. A receipt shows 우유 2,500원 × 2 and 삼각김밥 1,500원 × 3. Work out each amount first, then the 합계.' },
      {
        solve: {
          title: 'The receipt total',
          prompt: 'A receipt shows 우유 (milk) 2,500원 × 2 and 삼각김밥 (rice triangle) 1,500원 × 3. What is the 합계 in won?',
          answer: 9500,
          tolerance: 0.5,
          unit: 'won',
          accept: ['9,500', '9500원'],
          hints: [
            'Amount one: 2 × 2,500.',
            '2 × 2,500 = 5,000 and 3 × 1,500 = 4,500.',
            '5,000 + 4,500 is the total.',
          ],
          solution: '2 × 2,500 = 5,000. 3 × 1,500 = 4,500. 5,000 + 4,500 = 9,500 won: 구천오백 원.',
          after: 'Nine thousand five hundred. Now you know what the machine should say.',
        },
      },
      { say: 'And the change. If you hand over 20,000 won and the total is 17,400, you get back 2,600. Say it: 이천육백 원. Count it in your hand.' },
      {
        lab: {
          title: 'Checking a receipt',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out a convenience-store receipt for you to check, line by line.',
          steps: [
            {
              do: 'Read the line: 우유 2,500 × 2',
              ask: 'What is the 금액, the amount?',
              replies: ['5,000', '4,500', '2,502'],
              right: 0,
              why: '2 × 2,500 = 5,000: 오천 원.',
            },
            {
              do: 'Read the line: 삼각김밥 1,500 × 3',
              ask: 'What is the amount?',
              replies: ['3,000', '4,500', '5,000'],
              right: 1,
              why: '3 × 1,500 = 4,500: 사천오백 원.',
            },
            {
              do: 'Add the two amounts',
              ask: 'What should the 합계 be?',
              replies: ['9,500', '8,500', '10,500'],
              right: 0,
              why: '5,000 + 4,500 = 9,500: 구천오백 원.',
            },
            {
              do: 'The machine shows 11,000: one rice triangle scanned twice',
              ask: 'What do you say?',
              replies: ['이거 다시 확인해 주세요', '이거 깎아 주세요', '이거 더 주세요'],
              right: 0,
              why: '다시 확인해 주세요 is “please check this again.” It is polite and exactly the right request.',
            },
          ],
          record: 'In your own words: write the steps you take to check a receipt before you leave.',
          after: 'You noticed the error before you paid. That habit saves money in every country.',
        },
      },
      { phrase: { text: '세 개에 오천 원이에요', say: 'se gae-e ocheon won-ieyo · seh geh-eh oh-chuhn wuh-nee-eh-yoh', means: 'It’s 5,000 won for three' } },
      { phrase: { text: '덤 좀 주세요', say: 'deom jom juseyo · duhm johm joo-seh-yoh', means: 'A little extra, please' } },
      { phrase: { text: '다시 확인해 주세요', say: 'dasi hwaginhae juseyo · dah-shee hwah-gin-heh joo-seh-yoh', means: 'Please check again' } },
      { phrase: { text: '알겠어요', say: 'algesseoyo · ahl-geh-ssuh-yoh', means: 'OK, I understand' } },
      { speak: { text: '이거 다시 확인해 주세요', say: 'igeo dasi hwaginhae juseyo · ee-guh dah-shee hwah-gin-heh joo-seh-yoh', means: 'Please check this again' } },
      { speak: { text: '봉투 주세요', say: 'bongtu juseyo · bohng-too joo-seh-yoh', means: 'A bag, please' } },
      { speak: { text: '카드 돼요?', say: 'kadeu dwaeyo · kah-deu dweh-yoh', means: 'Does a card work?' } },
      {
        check: {
          ask: 'A tag says 3개 5,000원. How do you say it?',
          replies: ['삼 개에 오천 원', '세 개에 오천 원', '세 개 오천 원 개'],
          right: 1,
          why: 'Things use native numbers, shortened: 세 개. The 에 means “for,” so 세 개에 오천 원.',
        },
      },
      {
        check: {
          ask: 'Where is it polite to ask 좀 깎아 주세요?',
          replies: ['At a convenience store counter', 'At an open-air market stall', 'At a card machine'],
          right: 1,
          why: 'Gentle bargaining belongs at open-air markets. Convenience stores and chains have posted prices.',
        },
      },
      {
        check: {
          ask: 'What does a 2+1 sticker on a convenience store shelf mean?',
          replies: ['Costs 2,100 won', 'Two people, one item', 'Buy two, get one free'],
          right: 2,
          why: '투 플러스 원: buy two, get one free. 1+1 is buy one, get one.',
        },
      },
      {
        note: {
          prompt: 'Write one rule for bargaining and one rule for checking a receipt, in your own words.',
          example: 'Bargain once, politely, at open-air markets only. Check each amount and the total before leaving.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Please check this again', accept: ['이거 다시 확인해 주세요', '다시 확인해 주세요', 'igeo dasi hwaginhae juseyo', 'dasi hwaginhae juseyo'], hint: 'igeo + dasi + hwaginhae + juseyo' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): A little extra, please', accept: ['덤 좀 주세요', '덤 주세요', 'deom jom juseyo', 'deom juseyo'], hint: 'The word for a freebie, then jom, then juseyo' } },
      {
        listen: {
          text: '세 개에 오천 원이에요',
          ask: 'What does she say?',
          replies: ['Three for 5,000 won', 'Five for 3,000 won', '5,000 won each'],
          right: 0,
          why: '세 개 is three things, and 에 means “for”: 5,000 won for the three.',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! Reading tags and receipts is a real survival skill. Next, a sit-down dinner with a group.' },
    ],
    recap: [
      'Read a group price as counter + 에 + price: 세 개에 오천 원. Deals read 원 플러스 원 and 투 플러스 원.',
      'A receipt has 단가 × 수량 = 금액, then the 합계, then your 거스름돈. Check before you leave.',
      'To ask a recheck, say 이거 다시 확인해 주세요. It is polite, and clerks expect it.',
      'Ask for 좀 깎아 주세요 or 덤 only at open-air markets, once, kindly. Never in a chain or convenience store.',
    ],
    words: [
      { term: '편의점 (pyeonuijeom)', means: 'convenience store', say: 'pyuh-nee-juhm' },
      { term: '시장 (sijang)', means: 'market', say: 'shee-jahng' },
      { term: '단가 (danga)', means: 'unit price', say: 'dahn-kkah' },
      { term: '수량 (suryang)', means: 'quantity', say: 'soo-ryahng' },
      { term: '금액 (geumaek)', means: 'amount', say: 'geu-maek' },
      { term: '합계 (hapgye)', means: 'total', say: 'hahp-kyeh' },
      { term: '거스름돈 (geoseureumdon)', means: 'change (money back)', say: 'guh-seu-reum-dohn' },
      { term: '덤 (deom)', means: 'a little extra, a freebie', say: 'duhm' },
      { term: '봉투 (bongtu)', means: 'bag', say: 'bohng-too' },
      { term: '삼각김밥 (samgakgimbap)', means: 'rice triangle (convenience-store snack)', say: 'sahm-gahk-gim-bahp' },
      { term: '알겠어요 (algesseoyo)', means: 'OK, I understand', say: 'ahl-geh-ssuh-yoh' },
      { term: '다시 확인해 주세요 (dasi hwaginhae juseyo)', means: 'please check again', say: 'dah-shee hwah-gin-heh joo-seh-yoh' },
    ],
    homework: {
      deed: 'Check a real receipt and write five price tags in Korean',
      how: '1. Get any receipt: from a store, a café, or an online order. 2. List each line’s item, price of one, quantity and amount, and recompute the total. 3. Mark any difference. 4. Then write five price tags in Korean number words, such as 3개 5,000원 and 1,200원. 5. Say them aloud and keep the page. If you can, visit a Korean grocery such as H Mart and read three real tags.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'kor103-11',
    title: 'A restaurant table: seats, grilling and the check',
    minutes: 13,
    goals: [
      'Take a group through a Korean restaurant: seat, order, refill, pay',
      'Order grilled meat in portions with 인분, and rice and stew by their counters',
      'Ask for refills, a plate, or separate checks politely',
    ],
    steps: [
      {
        say: '다시 만나서 반가워요! Dinner with friends. Korean restaurants have a rhythm: seat, order, eat, then pay at the front. Today you do all four.',
        board: {
          title: 'KOR 103 · The table',
          lines: [
            '1. 몇 분이세요? → 네 명이에요',
            '2. Order by 인분 or by the dish',
            '3. 반찬 더 주세요 · 물은 셀프예요',
            '4. 계산해 주세요 (pay at the front)',
          ],
        },
      },
      { say: 'At the door the host asks 몇 분이세요? That is a polite way to ask 몇 명이에요? Honorific speech is KOR 302, so treat it as a set phrase. Just answer: 네 명이에요.' },
      { say: 'At a barbecue restaurant the meat comes in portions, 인분, with Sino numbers. Many places sell from two portions up, so one person alone may not fit.' },
      {
        say: 'You order the stew by the pot with 하나, and rice by the bowl with 공기. Put it together with 하고 as before. This is what a table order really looks like.',
        board: {
          title: 'Ordering for the table',
          lines: [
            '삼겹살 삼 인분 주세요.',
            '된장찌개 하나 주세요.   One soybean stew.',
            '밥 세 공기 주세요.   Three bowls of rice.',
            '물 한 병 주세요.   One bottle of water.',
          ],
        },
      },
      { say: 'Side dishes, 반찬, come free with the meal. When they run low, ask 반찬 더 주세요. Water is often 셀프, self-serve, so you may fetch your own.' },
      {
        say: 'To call the server, say 여기요! Many restaurants also have a little call button on the table. Press it and wait. Do not wave or shout across the room.',
        board: {
          title: 'During the meal',
          lines: [
            '여기요! 반찬 더 주세요.',
            '앞접시 주세요.   A small plate, please.',
            '휴지 주세요.   Tissues, please.',
            '물은 셀프예요.   Water is self-serve.',
          ],
        },
      },
      { say: 'Diet matters. If you avoid meat, 고기 빼 주세요 means “please leave out the meat.” Broth may still have meat or fish in it, so ask. That is common in Korea.' },
      { say: 'Watch the grill. Staff often cut the meat for you. Wait until it is cooked through. It is polite to offer the first pieces to the oldest person.' },
      { say: 'If you have an allergy, say 알레르기 있어요 and name it, as at the café. The server will check with the kitchen. Never assume a dish is safe.' },
      { say: 'Tipping is not expected in Korean restaurants. Menu prices usually already include tax. The thanks is a smile and 잘 먹었습니다, “I ate well,” as you leave.' },
      {
        say: 'You usually pay at the front counter. Say 계산해 주세요. 따로 means separate checks, and 같이 means one check. Not every place will split a bill.',
        board: {
          title: 'The check',
          lines: [
            '계산해 주세요.   The check, please.',
            '따로 계산해 주세요.   Separate checks, please.',
            '같이 계산해 주세요.   One check, please.',
            '잘 먹었습니다.   I ate well. (thanks)',
          ],
        },
      },
      {
        lab: {
          title: 'A table for three',
          at: 0,
          intro: 'Come to the demonstration table. It is set for dinner, with a grill in the middle and a host waiting. You are three friends.',
          steps: [
            {
              do: 'The host asks 몇 분이세요? You are three',
              ask: 'What is your answer?',
              replies: ['세 명이에요', '셋 명이에요', '삼 명이에요'],
              right: 0,
              why: 'People take 명, and 셋 shortens to 세: 세 명이에요.',
            },
            {
              do: 'Order pork belly, one portion each',
              ask: 'What do you say?',
              replies: ['삼겹살 세 인분 주세요', '삼겹살 삼 인분 주세요', '삼겹살 삼 명 주세요'],
              right: 1,
              why: '인분 takes Sino numbers: 삼 인분. 명 counts people, not portions.',
            },
            {
              do: 'The side dishes run out',
              ask: 'What do you say?',
              replies: ['반찬 더 가세요', '반찬 더 싶어요', '반찬 더 주세요'],
              right: 2,
              why: '더 is “more,” and 주세요 asks for it: 반찬 더 주세요.',
            },
            {
              do: 'One friend wants the stew without meat',
              ask: 'Which request?',
              replies: ['고기 빼 주세요', '고기 주세요', '고기 빼세요'],
              right: 0,
              why: '빼 주세요 asks the kitchen to leave something out. 고기 주세요 would ask for meat.',
            },
            {
              do: 'Time to pay, all on one card',
              ask: 'Which request?',
              replies: ['따로 계산해 주세요', '같이 계산해 주세요', '따로 먹고 싶어요'],
              right: 1,
              why: '같이 means together: one check. 따로 means separately.',
            },
          ],
          record: 'Write the five things you say, from the door to the front counter.',
          after: 'Seated, served, refilled and paid. A group dinner, from start to finish.',
        },
      },
      { phrase: { text: '삼겹살 삼 인분 주세요', say: 'samgyeopsal sam inbun juseyo · sahm-gyuhp-sahl sahm in-boon joo-seh-yoh', means: 'Three portions of pork belly, please' } },
      { phrase: { text: '반찬 더 주세요', say: 'banchan deo juseyo · bahn-chahn duh joo-seh-yoh', means: 'More side dishes, please' } },
      { phrase: { text: '앞접시 주세요', say: 'apjeopsi juseyo · ahp-juhp-shee joo-seh-yoh', means: 'A small plate, please' } },
      { phrase: { text: '따로 계산해 주세요', say: 'ttaro gyesanhae juseyo · ttah-roh kyeh-sahn-heh joo-seh-yoh', means: 'Separate checks, please' } },
      { speak: { text: '네 명이에요', say: 'ne myeong-ieyo · neh myuhng-ee-eh-yoh', means: 'We are four people' } },
      { speak: { text: '계산해 주세요', say: 'gyesanhae juseyo · kyeh-sahn-heh joo-seh-yoh', means: 'The check, please' } },
      { speak: { text: '잘 먹었습니다', say: 'jal meogeotseumnida · jahl muh-guht-seum-nee-dah', means: 'I ate well (thank you)' } },
      {
        check: {
          ask: 'What does 물은 셀프예요 tell you?',
          replies: ['Water is self-serve', 'Water is extra', 'Water is sold out'],
          right: 0,
          why: '셀프 is borrowed from English “self.” You get the water yourself.',
        },
      },
      {
        check: {
          ask: 'What is normal at a Korean restaurant?',
          replies: ['Leave a 20% tip', 'No tip is expected', 'Pay only in cash at the table'],
          right: 1,
          why: 'Tipping is not expected, and menu prices usually include tax. A thank-you is enough.',
        },
      },
      {
        check: {
          ask: 'You say 따로 계산해 주세요. What do you want?',
          replies: ['One check for everyone', 'Another dish', 'Separate checks'],
          right: 2,
          why: '따로 means “separately.” 같이 would mean together.',
        },
      },
      {
        note: {
          prompt: 'Write a dinner order for your group: portions of meat, a stew, rice and water, with the right counters.',
          example: '삼겹살 삼 인분, 된장찌개 하나, 밥 세 공기, 물 한 병',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): More side dishes, please', accept: ['반찬 더 주세요', 'banchan deo juseyo'], hint: 'banchan + deo + juseyo' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): Separate checks, please', accept: ['따로 계산해 주세요', 'ttaro gyesanhae juseyo', 'ttaro gyesanhaejuseyo'], hint: 'ttaro + gyesanhae + juseyo' } },
      {
        listen: {
          text: '몇 분이세요?',
          ask: 'What is the host asking?',
          replies: ['How many people?', 'What would you like?', 'How much is it?'],
          right: 0,
          why: '분 is the polite counter for people, so 몇 분이세요? asks how many people are in your party.',
        },
      },
      { pause: PAUSE },
      { say: '정말 잘했어요! Next, your phone: orders, addresses and messages.' },
    ],
    recap: [
      'At the door answer 몇 분이세요? with a count: 네 명이에요. Order meat in 인분 and rice by 공기.',
      'Ask for refills with 반찬 더 주세요, for a plate with 앞접시 주세요, and call the server with 여기요!',
      'Pay at the front: 계산해 주세요, or 따로 / 같이 for separate or one check. No tip is expected.',
      'For diets and allergies: 고기 빼 주세요 and 알레르기 있어요. Ask about broth, and never assume.',
    ],
    words: [
      { term: '반찬 (banchan)', means: 'side dishes', say: 'bahn-chahn' },
      { term: '된장찌개 (doenjangjjigae)', means: 'soybean paste stew', say: 'dwen-jahng-jjee-geh' },
      { term: '공기 (gonggi)', means: 'bowl (counter for rice)', say: 'gohng-gee' },
      { term: '앞접시 (apjeopsi)', means: 'small plate', say: 'ahp-juhp-shee' },
      { term: '휴지 (hyuji)', means: 'tissue', say: 'hyoo-jee' },
      { term: '셀프 (selpeu)', means: 'self-serve', say: 'sehl-peu' },
      { term: '계산 (gyesan)', means: 'paying; the bill', say: 'kyeh-sahn' },
      { term: '따로 (ttaro)', means: 'separately', say: 'ttah-roh' },
      { term: '같이 (gachi)', means: 'together', say: 'gah-chee' },
      { term: '빼 주세요 (ppae juseyo)', means: 'please leave out', say: 'ppeh joo-seh-yoh' },
      { term: '잘 먹었습니다 (jal meogeotseumnida)', means: 'I ate well (thanks)', say: 'jahl muh-guht-seum-nee-dah' },
      { term: '몇 분이세요? (myeot bunieseyo)', means: 'how many people? (polite)', say: 'myuht boo-nee-seh-yoh' },
    ],
    homework: {
      deed: 'Plan a group dinner order and a door-to-counter script',
      how: '1. Find a Korean restaurant’s menu near you, or online. 2. Write a table order for a group of three or four: a meat in 인분, a stew, rice in 공기 and water. Give each its counter. 3. Write the five lines you say, from 몇 분이세요? to 계산해 주세요. 4. Rehearse them aloud and record yourself. 5. Optional: if you go to a Korean restaurant, try one line in Korean and say thanks with 잘 먹었습니다.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'kor103-12',
    title: 'Phone, apps and messages: delivery and texts',
    minutes: 13,
    goals: [
      'Order delivery by phone or app note, with a phone number and a request',
      'Say digits one at a time, and ask someone not to do something with -지 마세요',
      'Write a short, polite message and keep your details safe',
    ],
    steps: [
      {
        say: '다시 만나서 반가워요! Last stop in the working world: your phone. You order delivery, give a number, and write a short, polite message.',
        board: {
          title: 'KOR 103 · Phone and apps',
          lines: [
            '1. Say who you are and what you want',
            '2. Give the number or address, digit by digit',
            '3. Add a note: 문 앞에 놓아 주세요',
            '4. Read it back before you send',
          ],
        },
      },
      { say: 'On a call, the shop answers 여보세요 or 네. You greet with 안녕하세요, then order: 치킨 한 마리 배달해 주세요. That is a whole chicken, delivered.' },
      {
        say: 'Delivery shops ask for the address and a phone number. Say them slowly. The address is read as written. The phone number is read digit by digit.',
        board: {
          title: 'Ordering delivery',
          lines: [
            '안녕하세요. 치킨 한 마리 배달해 주세요.',
            '배달하다 → 배달해 주세요   deliver it',
            '주소는 … 이에요.   The address is …',
            '전화번호는 … 이에요.   The phone number is …',
          ],
        },
      },
      { say: 'Phone numbers use the Sino numbers, one digit at a time. Zero is 공. People also say 영. So the start of most Korean mobile numbers, 010, is 공일공.' },
      {
        say: 'Say them in small groups, with a pause. Hurrying is the usual mistake. A shop would rather hear a slow number than ask for it again.',
        board: {
          title: 'Saying digits',
          lines: [
            '0 공 · 1 일 · 2 이 · 3 삼 · 4 사',
            '5 오 · 6 육 · 7 칠 · 8 팔 · 9 구',
            '010 → 공일공',
            '1234 → 일이삼사',
          ],
        },
      },
      { say: 'Delivery apps, such as 배달의민족 and 쿠팡이츠, let you tap your order. They have a box for notes to the rider, called 요청사항. Keep notes short and polite.' },
      {
        say: 'Two useful notes. 문 앞에 놓아 주세요 means “leave it at the door.” And 벨 누르지 마세요 means “please don’t ring the bell.” That one is for a baby asleep.',
        board: {
          title: 'Notes for the rider',
          lines: [
            '문 앞에 놓아 주세요.   Please leave it at the door.',
            '벨 누르지 마세요.   Please do not ring the bell.',
            '감사합니다.   Thank you.',
            '(앞 “front” comes properly in KOR 104)',
          ],
        },
      },
      { say: 'The second one is new: stem plus 지 마세요 means “please do not.” 누르다 becomes 누르지 마세요. It works for any stem, with no vowel rules. Say it kindly.' },
      { say: 'Now messages. In KakaoTalk, Korea’s main chat app, start with 안녕하세요. Say what you want. End with 감사합니다. Read it back once before you send.' },
      {
        say: 'A short message to a seller is easy. Greet, ask your question, and thank. Questions are the statement with a rising tone, and you already know 얼마예요?',
        board: {
          title: 'A short message',
          lines: [
            '안녕하세요.',
            '이 가방 아직 있어요?   Is this bag still here?',
            '얼마예요? 사고 싶어요.',
            '감사합니다.',
          ],
        },
      },
      { say: 'Protect yourself. Share only what the order needs. Never send money to a stranger before you have the item, and use the app’s own payment.' },
      { say: 'A translator app such as Papago is good for checking meaning, but it can miss counters and politeness. Use it to check your writing, not replace it.' },
      {
        lab: {
          title: 'Digits and delivery notes',
          at: 1,
          intro: 'Come to the letter blocks. Jihoon has number blocks and a stack of note cards. You will read digits and write a rider’s note.',
          steps: [
            {
              do: 'Jihoon lines up the blocks 공, 일, 공',
              ask: 'Which phone start is it?',
              replies: ['010', '101', '100'],
              right: 0,
              why: '공 is zero and 일 is one, so 공일공 is 010.',
            },
            {
              do: 'He reads the blocks 이, 삼, 사, 오',
              ask: 'Which digits did he read?',
              replies: ['2345', '1234', '3456'],
              right: 0,
              why: '이 = 2, 삼 = 3, 사 = 4, 오 = 5.',
            },
            {
              do: 'Order a whole chicken by phone',
              ask: 'Which sentence?',
              replies: ['치킨 한 개 배달하세요', '치킨 한 마리 배달해 주세요', '치킨 한 마리 배달하고 싶어요 주세요'],
              right: 1,
              why: '마리 counts a whole chicken, and 배달해 주세요 is the favor form of 배달하다.',
            },
            {
              do: 'Write a note: do not ring the bell',
              ask: 'Which one?',
              replies: ['벨 누르세요', '벨 누르지 마세요', '벨 누르고 싶어요'],
              right: 1,
              why: '지 마세요 means “please do not.” 누르세요 would ask him to ring it.',
            },
          ],
          record: 'Write a two-line rider note in Korean, and say your own number in digits.',
          after: 'Clear digits and a kind note. Riders appreciate both.',
        },
      },
      { phrase: { text: '여보세요', say: 'yeoboseyo · yuh-boh-seh-yoh', means: 'Hello (on the phone)' } },
      { phrase: { text: '치킨 한 마리 배달해 주세요', say: 'chikin han mari baedalhae juseyo · chee-keen hahn mah-ree bae-dahl-heh joo-seh-yoh', means: 'Please deliver one whole chicken' } },
      { phrase: { text: '문 앞에 놓아 주세요', say: 'mun ape noa juseyo · moon ah-peh noh-ah joo-seh-yoh', means: 'Please leave it at the door' } },
      { phrase: { text: '벨 누르지 마세요', say: 'bel nureuji maseyo · behl noo-reu-jee mah-seh-yoh', means: 'Please do not ring the bell' } },
      { speak: { text: '치킨 한 마리 배달해 주세요', say: 'chikin han mari baedalhae juseyo · chee-keen hahn mah-ree bae-dahl-heh joo-seh-yoh', means: 'Please deliver one whole chicken' } },
      { speak: { text: '벨 누르지 마세요', say: 'bel nureuji maseyo · behl noo-reu-jee mah-seh-yoh', means: 'Please do not ring the bell' } },
      { speak: { text: '공일공 일이삼사 오육칠팔', say: 'gongilgong ilisamsa oyukchilpal · gohng-eel-gohng eel-ee-sahm-sah oh-yook-chil-pahl', means: '010 1234 5678' } },
      {
        check: {
          ask: 'You want the rider to leave the food at your door. Which is right?',
          replies: ['문 앞에 놓으세요', '문 앞에 놓아 주세요', '문 앞에 놓고 싶어요'],
          right: 1,
          why: '놓아 주세요 asks for a favor. 놓으세요 tells someone, and 놓고 싶어요 says what you want.',
        },
      },
      {
        check: {
          ask: 'Which means “Please don’t worry”?',
          replies: ['걱정하고 싶어요', '걱정해 주세요', '걱정하지 마세요'],
          right: 2,
          why: '-지 마세요 is “please do not.” 걱정하다 is “to worry,” so 걱정하지 마세요.',
        },
      },
      {
        check: {
          ask: 'What is the safe thing to do when buying from a stranger online?',
          replies: ['Send the money first to hold the item', 'Share your full address in the first message', 'Use the app’s own payment'],
          right: 2,
          why: 'Never send money to a stranger first. The app’s own payment, and sharing only what the order needs, keep you safer.',
        },
      },
      {
        note: {
          prompt: 'Write a three-line message to a shop in Korean: a greeting, a question, and thanks.',
          example: '안녕하세요. 이 가방 아직 있어요? 감사합니다.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Please leave it at the door', accept: ['문 앞에 놓아 주세요', 'mun ape noa juseyo', 'mun ape noajuseyo'], hint: 'mun + ap + e + noa juseyo' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): Please do not ring the bell', accept: ['벨 누르지 마세요', '벨을 누르지 마세요', 'bel nureuji maseyo', 'bereul nureuji maseyo'], hint: 'bel + nureu + ji maseyo' } },
      {
        listen: {
          text: '문 앞에 놓아 주세요',
          ask: 'What does the note ask?',
          replies: ['Leave it at the door', 'Ring the bell', 'Call me'],
          right: 0,
          why: '문 앞에 means “at the door,” and 놓아 주세요 asks you to put it down.',
        },
      },
      { pause: PAUSE },
      { say: '정말 잘했어요! That is the working world. Now it is time for a project that is yours to keep.' },
    ],
    recap: [
      'On a call, greet with 안녕하세요 (you hear 여보세요 when someone picks up), then order: 치킨 한 마리 배달해 주세요. Read digits one at a time: 010 is 공일공.',
      'Notes to a rider: 문 앞에 놓아 주세요. Stem + 지 마세요 means please do not: 벨 누르지 마세요.',
      'A message is greeting, question, thanks: 안녕하세요, 이 가방 아직 있어요?, 감사합니다. Read it back before you send.',
      'Keep your details safe, use an app’s own payment, and use a translator to check, not to replace.',
    ],
    words: [
      { term: '여보세요 (yeoboseyo)', means: 'hello (on the phone)', say: 'yuh-boh-seh-yoh' },
      { term: '배달 (baedal)', means: 'delivery', say: 'bae-dahl' },
      { term: '주소 (juso)', means: 'address', say: 'joo-soh' },
      { term: '전화번호 (jeonhwabeonho)', means: 'phone number', say: 'juhn-hwah-buhn-hoh' },
      { term: '공 (gong)', means: 'zero (in phone numbers)', say: 'gohng' },
      { term: '요청사항 (yocheongsahang)', means: 'request notes', say: 'yoh-chuhng-sah-hahng' },
      { term: '놓아 주세요 (noa juseyo)', means: 'please put it down', say: 'noh-ah joo-seh-yoh' },
      { term: '문 앞 (mun ap)', means: 'in front of the door', say: 'moon ahp' },
      { term: '-지 마세요 (-ji maseyo)', means: 'please do not …', say: 'jee mah-seh-yoh' },
      { term: '걱정하지 마세요 (geokjeonghaji maseyo)', means: 'please don’t worry', say: 'guhk-jyuhng-hah-jee mah-seh-yoh' },
      { term: '카카오톡 (kakaotok)', means: 'KakaoTalk (chat app)', say: 'kah-kah-oh-tohk' },
      { term: '아직 (ajik)', means: 'still, yet', say: 'ah-jeek' },
    ],
    homework: {
      deed: 'Write a delivery order note and a short polite Korean message',
      how: '1. Imagine ordering a whole chicken for delivery. Write the phone script: 안녕하세요, the order, your address in English letters, and a made-up phone number said in digits. 2. Write a rider note with 문 앞에 놓아 주세요 and one with -지 마세요. 3. Write a three-line message to a shop: greeting, question, thanks. 4. Check your sentences in Papago and Naver’s dictionary, noting what it got wrong. 5. If you know a Korean speaker, send them the message. Otherwise record yourself reading it.',
      link: 'https://papago.naver.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'kor103-13',
    title: 'Your project: plan your Korean Order Kit',
    minutes: 12,
    goals: [
      'Choose one real place and the twelve sentences it needs',
      'Draft a five-item practice menu with prices in won',
      'Write a clear test for when your kit is done',
    ],
    steps: [
      {
        say: '다시 만나서 반가워요! For four lessons you build one project of your own: a Korean Order Kit. Today you plan it, and the plan is half the work.',
        board: {
          title: 'KOR 103 · Your Order Kit',
          lines: [
            '1. A pocket card: 12 sentences for one place',
            '2. A mini menu: 5 items with prices in won',
            '3. A recording of one full order',
            '4. One real try, then show it',
          ],
        },
      },
      { say: 'It is small enough to finish and real enough to use. You keep it when the class is over, and you can show it. Each homework is one step.' },
      { say: 'Step one: choose one place. One place done well beats five done thinly. Pick where you will really use Korean, such as a café or a market.' },
      {
        say: 'Each place has its own center of gravity. Look at what a card for each one would lead with. Choose the one you will actually meet in your own life.',
        board: {
          title: 'Choose your place',
          lines: [
            'Café: 아이스 아메리카노 두 잔 주세요',
            'Store: 도시락 데워 주세요',
            'Market: 사과 다섯 개에 만 원',
            'Restaurant: 삼겹살 삼 인분 주세요',
            'Delivery: 치킨 한 마리 배달해 주세요',
          ],
        },
      },
      {
        say: 'Now plan twelve sentences in four groups. Four to order, three about prices, three requests, and two short answers you will use every time.',
        board: {
          title: 'Twelve sentences',
          lines: [
            '4 orders: thing + number + counter + 주세요',
            '3 prices: 얼마예요? 전부 얼마예요? 카드 돼요?',
            '3 requests: -아/어 주세요, -지 마세요',
            '2 answers: 네, 맞아요 · 감사합니다',
          ],
        },
      },
      { say: 'Then a mini menu of five items. Give each a price in won, and make one of them over 10,000. You will write each price in digits and in Korean words.' },
      {
        say: 'Before you start, define what “done” means. A project with no finish line never ends. Choose a test you can pass or fail, not a feeling.',
        board: {
          title: 'Done means …',
          lines: [
            '12 sentences, each one checked',
            '5 prices said correctly, from memory',
            'A recording under two minutes',
            'One real try, or a role-play with a person',
          ],
        },
      },
      { say: 'Why a card? In front of a real clerk, memory shrinks. A card in your pocket or on your phone turns practice into something you can use.' },
      { say: 'Plan your time. Each lesson’s homework is one sitting of 15 to 45 minutes. Plan, build, check, then show: four sittings, and the kit is yours.' },
      { say: 'Keep it safe. Use your own phone and words. For a real try, be polite, ask once, and share no private details. Use made-up numbers on the card.' },
      { say: 'A quick budget exercise for your menu. Say a menu has coffee 4,500, tea 4,000, cake 6,500 and a sandwich 5,500. Work out one practice order.' },
      {
        solve: {
          title: 'A practice order',
          prompt: 'Menu: coffee 4,500, tea 4,000, cake 6,500, sandwich 5,500 won. Practice order: two coffees and one sandwich. What is the total in won?',
          answer: 14500,
          tolerance: 0.5,
          unit: 'won',
          accept: ['14,500', '14500원'],
          hints: [
            'Two coffees: 2 × 4,500.',
            '2 × 4,500 = 9,000.',
            '9,000 + 5,500 is the answer.',
          ],
          solution: '2 × 4,500 = 9,000. 9,000 + 5,500 = 14,500 won, said 만 사천오백 원.',
          after: 'Fourteen thousand five hundred. That is a line you can put on your card.',
        },
      },
      {
        lab: {
          title: 'Shaping the plan',
          at: 2,
          intro: 'Come to the snack cart. Okja’s whole business is a small menu, so she is the right person to help you plan yours.',
          steps: [
            {
              do: 'Okja holds up a café card and a market card',
              ask: 'Which sentence belongs on a café card?',
              replies: ['아이스 아메리카노 두 잔 주세요', '삼겹살 삼 인분 주세요', '사과 다섯 개에 만 원'],
              right: 0,
              why: 'Iced coffee in cups belongs to a café. 인분 is a barbecue restaurant, and a price for a group is a market.',
            },
            {
              do: 'Okja asks how you will know the kit is done',
              ask: 'Which is a clear test?',
              replies: ['I feel ready', 'I can say the whole order three times without looking', 'I studied a lot'],
              right: 1,
              why: 'A test you can pass or fail is clear. A feeling is not.',
            },
            {
              do: 'Write 12,500 won on your menu in Korean',
              ask: 'How is it said?',
              replies: ['십이천오백 원', '일만 이천 오 원', '만 이천오백 원'],
              right: 2,
              why: '12,500 is 1 | 2,500: 만 이천오백 원. Drop the 일 before 만.',
            },
          ],
          record: 'Write the place you choose, and why you will really use it.',
          after: 'Good. A small menu, a clear place and a test: that is a plan.',
        },
      },
      { phrase: { text: '전부 얼마예요?', say: 'jeonbu eolmayeyo · juhn-boo uhl-mah-yeh-yoh', means: 'How much altogether?' } },
      { phrase: { text: '카드 돼요?', say: 'kadeu dwaeyo · kah-deu dweh-yoh', means: 'Does a card work?' } },
      { phrase: { text: '다시 말해 주세요', say: 'dasi malhae juseyo · dah-shee mah-reh joo-seh-yoh', means: 'Please say it again' } },
      { phrase: { text: '커피 두 잔하고 샌드위치 한 개 주세요', say: 'keopi du janhago saendeuwichi han gae juseyo', means: 'Two coffees and one sandwich, please' } },
      { speak: { text: '전부 얼마예요?', say: 'jeonbu eolmayeyo · juhn-boo uhl-mah-yeh-yoh', means: 'How much altogether?' } },
      { speak: { text: '카드 돼요?', say: 'kadeu dwaeyo · kah-deu dweh-yoh', means: 'Does a card work?' } },
      { speak: { text: '다시 말해 주세요', say: 'dasi malhae juseyo · dah-shee mah-reh joo-seh-yoh', means: 'Please say it again' } },
      {
        check: {
          ask: 'What is a good first step for a project like this?',
          replies: ['Learn five hundred new words', 'Choose one place you will really use', 'Wait until you feel fluent'],
          right: 1,
          why: 'One real place gives the project a clear shape. Five hundred words and waiting both put off the work.',
        },
      },
      {
        check: {
          ask: 'Why define what “done” means before you start?',
          replies: ['So you can pass or fail it, and know when you are finished', 'So you can skip the planning', 'So the kit has more pages'],
          right: 0,
          why: 'A clear finish line stops a project from drifting. It is the same in any job.',
        },
      },
      {
        note: {
          prompt: 'Write your chosen place, why you will really use it, and the three sentences you most need.',
          example: 'A café near my campus. 아이스 아메리카노 두 잔 주세요 · 전부 얼마예요? · 감사합니다',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Two coffees and one sandwich, please', accept: ['커피 두 잔하고 샌드위치 한 개 주세요', '커피 두 잔하고 샌드위치 하나 주세요', 'keopi du janhago saendeuwichi han gae juseyo', 'keopi du janhago saendeuwichi hana juseyo'], hint: 'keopi du jan + hago + saendeuwichi han gae' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): How much altogether?', accept: ['전부 얼마예요?', '전부 얼마예요', 'jeonbu eolmayeyo'], hint: 'jeonbu + the question for “how much”' } },
      {
        listen: {
          text: '뭐 드릴까요?',
          ask: 'What is she asking?',
          replies: ['What can I get you?', 'How much is it?', 'Where is it?'],
          right: 0,
          why: '뭐 드릴까요? is what staff say when you step up: “What can I get you?”',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! You have a plan. Next, you build it.' },
    ],
    recap: [
      'The project is a Korean Order Kit: a card of twelve sentences, a five-item menu with prices, a recording and one real try.',
      'Choose one place you will really use, then plan four orders, three price lines, three requests and two short answers.',
      'Define “done” as a test you can pass or fail, and plan four short sittings of homework.',
      'Keep it safe: your own phone, made-up numbers on the card, and polite, short real tries.',
    ],
    words: [
      { term: '계획 (gyehoek)', means: 'plan', say: 'kyeh-hwehk' },
      { term: '연습 (yeonseup)', means: 'practice', say: 'yuhn-seup' },
      { term: '메뉴 (menyu)', means: 'menu', say: 'meh-nyoo' },
      { term: '가격 (gagyeok)', means: 'price', say: 'kah-gyuhk' },
      { term: '샌드위치 (saendeuwichi)', means: 'sandwich', say: 'saen-deu-wee-chee' },
      { term: '주스 (juseu)', means: 'juice', say: 'joo-seu' },
      { term: '녹음 (nogeum)', means: 'recording', say: 'noh-geum' },
      { term: '확인 (hwagin)', means: 'check, confirmation', say: 'hwah-gin' },
    ],
    homework: {
      deed: 'Plan your Korean Order Kit: place, sentences, menu and test',
      how: '1. Choose one place you will really use Korean: a café, store, market, restaurant or delivery. Write why. 2. Write twelve target sentences: four orders, three price lines, three requests and two short answers. Mark any you do not yet know how to say. 3. Draft a five-item menu with prices, in digits and in Korean words. 4. Write your “done” test. 5. Save it all as one page or file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'kor103-14',
    title: 'Your project: build the card and record the order',
    minutes: 13,
    goals: [
      'Write each sentence in big hangul with romanization and English',
      'Check every line against four things before it goes on the card',
      'Record one full order and listen back for stumbles',
    ],
    steps: [
      {
        say: '다시 만나서 반가워요! Today you build the kit. A card to hold, a menu with prices, and a recording of you saying the whole order.',
        board: {
          title: 'KOR 103 · Build the kit',
          lines: [
            '1. Hangul, big and clear',
            '2. Romanization under it, English last',
            '3. Check each line (four checks)',
            '4. Record the whole order',
          ],
        },
      },
      { say: 'For each sentence write the hangul large, the romanization under it and the English last. Large print is easier to read under pressure.' },
      {
        say: 'Before a line goes on the card, check four things. These four catch nearly every beginner mistake, and they are quick once you know them.',
        board: {
          title: 'Four checks per line',
          lines: [
            '1. Does the counter fit the thing?',
            '2. Did the number shorten (한, 두, 세, 네)?',
            '3. Are prices read in groups of four?',
            '4. Is the verb last, in the right request form?',
          ],
        },
      },
      { say: 'A worked line: 커피 두 잔하고 샌드위치 한 개 주세요. Cups take 잔 and a sandwich takes 개. Two and one are 두 and 한. No price. And 주세요 comes last. It passes.' },
      {
        say: 'The mini menu is a card of its own. Write each item, its price in digits, and the price in Korean words. Say each price aloud until it is easy.',
        board: {
          title: 'The menu card',
          lines: [
            '아메리카노   4,500원   사천오백 원',
            '샌드위치   5,500원   오천오백 원',
            '케이크   6,500원   육천오백 원',
            '주스   5,000원   오천 원',
            '(digits and words, side by side)',
          ],
        },
      },
      { say: 'Turn the card over. On the back, write what you will hear back: 뭐 드릴까요? 몇 개 드릴까요? 총 … 원이에요. 영수증 드릴까요? Then you recognize them.' },
      {
        say: 'Then record. Use your phone’s voice memo. Say the whole order, 안녕하세요 to 감사합니다, slowly. Pause where the clerk would speak. Stay under two minutes.',
        board: {
          title: 'The recording',
          lines: [
            '안녕하세요.',
            '아메리카노 두 잔하고 샌드위치 한 개 주세요.',
            '(pause: the clerk speaks)',
            '네, 카드 돼요?   …   감사합니다.',
          ],
        },
      },
      { say: 'Listen to the recording twice: once with the card in front of you, and once without. Mark where you stumbled. A stumble is information, not failure.' },
      { say: 'Linking sounds: in 원이에요 the ㄴ of 원 slides onto the 이, so you hear wo-ni-e-yo. A recording shows you where you forget this.' },
      { say: 'Two things usually trip people: prices over 10,000, and shortening 두, 세, 네. Put those two on a sticky note by your card, and drill them first.' },
      { say: 'Keep the card clean. Use a made-up phone number and no real address. If you ever share the kit online, share the pages, not your private details.' },
      { say: 'A calculation for the card. Say your menu order is three juices at 5,000 won each and one cake at 6,500. What total do you write on the card?' },
      {
        solve: {
          title: 'The card’s total',
          prompt: 'Three juices at 5,000 won each and one cake at 6,500 won. What total goes on the card, in won?',
          answer: 21500,
          tolerance: 0.5,
          unit: 'won',
          accept: ['21,500', '21500원'],
          hints: [
            'Three juices: 3 × 5,000.',
            '3 × 5,000 = 15,000.',
            '15,000 + 6,500 is the answer.',
          ],
          solution: '3 × 5,000 = 15,000. 15,000 + 6,500 = 21,500 won, said 이만 천오백 원.',
          after: 'Twenty-one thousand five hundred: 이만 천오백 원. Write it on the card.',
        },
      },
      {
        lab: {
          title: 'Writing the card with Jihoon',
          at: 1,
          intro: 'Come to the letter blocks. Jihoon is making his own card, so you can check each other line by line.',
          steps: [
            {
              do: 'Write 4,500 won in Korean number words',
              ask: 'Which is right?',
              replies: ['사천오백 원', '사오천 원', '사만 오백 원'],
              right: 0,
              why: '4,500 is 사천 (4,000) plus 오백 (500).',
            },
            {
              do: 'Check the line 샌드위치 for two sandwiches',
              ask: 'Which has the number right?',
              replies: ['샌드위치 둘 개 주세요', '샌드위치 두 개 주세요', '샌드위치 이 개 주세요'],
              right: 1,
              why: '둘 shortens to 두 before a counter. 이 is the Sino number, which does not count things.',
            },
            {
              do: 'Choose a line for the back of the card, what you will hear',
              ask: 'Which belongs there?',
              replies: ['뭐 드릴까요?', '커피 주세요', '물 두 병 주세요'],
              right: 0,
              why: '뭐 드릴까요? is what the clerk says to you. The others are what you say.',
            },
            {
              do: 'Write the romanization of 주세요 under it',
              ask: 'Which is right?',
              replies: ['jusseyo', 'juseyo', 'jooseyo'],
              right: 1,
              why: 'The Revised Romanization of 주세요 is juseyo.',
            },
          ],
          record: 'Write two lines for your own card, and run the four checks on each.',
          after: 'Careful lines and clear prices. That card will work.',
        },
      },
      { phrase: { text: '아메리카노 두 잔 주세요', say: 'amerikano du jan juseyo · ah-meh-ree-kah-noh doo jahn joo-seh-yoh', means: 'Two Americanos, please' } },
      { phrase: { text: '총 만 사천오백 원이에요', say: 'chong man sacheon-obaek won-ieyo · chohng mahn sah-chuhn-oh-baek wuh-nee-eh-yoh', means: 'The total is 14,500 won' } },
      { phrase: { text: '영수증 주세요', say: 'yeongsujeung juseyo · yuhng-soo-jeung joo-seh-yoh', means: 'The receipt, please' } },
      { phrase: { text: '천천히 말해 주세요', say: 'cheoncheonhi malhae juseyo · chuhn-chuhn-hee mah-reh joo-seh-yoh', means: 'Please speak slowly' } },
      { speak: { text: '아메리카노 두 잔하고 샌드위치 한 개 주세요', say: 'amerikano du janhago saendeuwichi han gae juseyo', means: 'Two Americanos and one sandwich, please' } },
      { speak: { text: '얼마예요?', say: 'eolmayeyo · uhl-mah-yeh-yoh', means: 'How much is it?' } },
      { speak: { text: '천천히 말해 주세요', say: 'cheoncheonhi malhae juseyo · chuhn-chuhn-hee mah-reh joo-seh-yoh', means: 'Please speak slowly' } },
      {
        check: {
          ask: 'Which price line for 5,500 won is right?',
          replies: ['오오천 원', '오만 오백 원', '오천오백 원'],
          right: 2,
          why: '5,500 is 오천 (5,000) plus 오백 (500). 오만 would be 50,000.',
        },
      },
      {
        check: {
          ask: 'You stumble on a line in your recording. What does that tell you?',
          replies: ['The card is wrong', 'Which line to practice next', 'You should stop'],
          right: 1,
          why: 'A stumble shows where to drill. That is exactly what the recording is for.',
        },
      },
      {
        check: {
          ask: 'What should NOT go on a card you might share?',
          replies: ['Your real phone number and home address', 'Sentences in big print', 'A made-up phone number'],
          right: 0,
          why: 'Private details stay off anything you share. Use made-up numbers for practice.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why check the counter, the number and the verb in every line?',
          look: ['counter', 'shorten', 'verb'],
          model: 'Those three are where beginners slip. The wrong counter or number sounds wrong or means something else, and a verb in the wrong place breaks the order. Checking each line catches them before they reach a real clerk.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Two juices and one cake, please', accept: ['주스 두 잔하고 케이크 한 개 주세요', '주스 두 잔하고 케이크 하나 주세요', 'juseu du janhago keikeu han gae juseyo', 'juseu du janhago keikeu hana juseyo'], hint: 'juseu du jan + hago + keikeu han gae' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): The total is 14,500 won', accept: ['총 만 사천오백 원이에요', '만 사천오백 원이에요', 'chong man sacheon-obaek won-ieyo', 'chong man sacheonobaek wonieyo', 'man sacheonobaek wonieyo'], hint: 'chong + man + sacheon-obaek + won-ieyo' } },
      {
        listen: {
          text: '총 이만 천오백 원이에요',
          ask: 'What is the total?',
          replies: ['21,500 won', '2,150 won', '20,500 won'],
          right: 0,
          why: '이만 is 20,000 and 천오백 is 1,500, so 21,500 won.',
        },
      },
      { pause: PAUSE },
      { say: '정말 잘했어요! You have a card and a recording. Next, you test and improve them.' },
    ],
    recap: [
      'Write each sentence in big hangul, with romanization under it and English last. Put prices in digits and in words.',
      'Check every line: the counter fits the thing, the number shortens, prices use groups of four, and the verb is last.',
      'On the back of the card, write what you will hear: 뭐 드릴까요? 총 … 원이에요. 영수증 드릴까요?',
      'Record the whole order in under two minutes and listen twice. A stumble tells you what to practice.',
    ],
    words: [
      { term: '앞면 (apmyeon)', means: 'front side', say: 'ahp-myuhn' },
      { term: '뒷면 (dwitmyeon)', means: 'back side', say: 'dwin-myuhn' },
      { term: '가격표 (gagyeokpyo)', means: 'price list', say: 'kah-gyuhk-pyoh' },
      { term: '한 번 (han beon)', means: 'once (“times” takes native numbers)', say: 'hahn buhn' },
      { term: '두 번 (du beon)', means: 'twice', say: 'doo buhn' },
      { term: '읽어요 (ilgeoyo)', means: 'I read', say: 'il-guh-yoh' },
      { term: '말해요 (malhaeyo)', means: 'I say, I speak', say: 'mah-reh-yoh' },
      { term: '천천히 말해 주세요 (cheoncheonhi malhae juseyo)', means: 'please speak slowly', say: 'chuhn-chuhn-hee mah-reh joo-seh-yoh' },
    ],
    homework: {
      deed: 'Build your kit’s card and menu, and record the full order',
      how: '1. Write your twelve sentences on one page: hangul big, romanization under, English last. 2. Run the four checks on every line and fix what fails. 3. Write the menu card with five prices in digits and Korean words. 4. On the back, list four things you will hear. 5. Record yourself saying the whole order in under two minutes, listen twice, and note your stumbles. Keep the page and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'kor103-15',
    title: 'Your project: check and improve the kit',
    minutes: 13,
    goals: [
      'Test your kit with a checklist, a tool and a real person',
      'Spot and fix the errors that change meaning first',
      'Keep a change log of what you fixed',
    ],
    steps: [
      {
        say: '다시 만나서 반가워요! A cook tastes the dish, and a writer rereads the page. Today you test your kit three ways: yourself, a tool and a person.',
        board: {
          title: 'KOR 103 · Check and improve',
          lines: [
            '1. Check yourself with a checklist',
            '2. Check with a tool: translate it back',
            '3. Check with a person who knows',
            '4. Fix, record again, write a change log',
          ],
        },
      },
      {
        say: 'Start with the checklist. Go through every line of your card once, with a pencil. Tick a box when a line passes.',
        board: {
          title: 'The checklist',
          lines: [
            '□ The counter fits the thing',
            '□ 한, 두, 세, 네 shortened',
            '□ Prices read in groups of four',
            '□ 이에요/예요 and 아/어 right',
            '□ The verb is last, in a polite form',
          ],
        },
      },
      { say: 'A bad line to practice on: 커피 둘 잔하고 케이크 한 잔 주세요. Two errors. The number should shorten to 두 잔, and a cake is not a cup: 케이크 한 개.' },
      { say: 'Now you try. Five lines are on the table. Read each one with the checklist, and count how many are right.' },
      {
        solve: {
          title: 'Spot the right lines',
          prompt: 'Check: 1) 커피 둘 잔 주세요 2) 케이크 한 개 주세요 3) 책 세 장 주세요 4) 물 두 병 주세요 5) 표 세 장 주세요. How many are correct?',
          answer: 3,
          hints: [
            'Check the counter and the number for each line.',
            'Line 1 needs 두. Line 3 is a book, which takes a different counter.',
            'Lines 2, 4 and 5 are right.',
          ],
          solution: '1 is wrong (둘 should be 두). 3 is wrong (a book takes 권: 책 세 권). Lines 2, 4 and 5 are right. So 3.',
          after: 'Three. You found both kinds of error: a number that should shorten and a wrong counter.',
        },
      },
      {
        say: 'Next, a tool. Translate your Korean back into English in an app such as Papago. If the English is not what you meant, find the line and fix it.',
        board: {
          title: 'The back-translation test',
          lines: [
            'Your Korean → Papago → English',
            'Does it say what you meant?',
            'No → find the line, fix it',
            'Yes → still ask a person',
            '(tools forgive tone and counters)',
          ],
        },
      },
      { say: 'A tool can accept a line that sounds odd. It forgives mistakes a person would notice. It can show you are wrong, but not prove you are right.' },
      { say: 'Then ask a person: a Korean speaker, a teacher or a language partner. Ask something specific: “Is this natural? Is it polite enough?”' },
      { say: 'You could ask a Korean friend, a classmate, or a partner on an exchange app such as HelloTalk or Tandem. Stay on the app and share no private details.' },
      {
        say: 'Fix in order. First what changes meaning: a wrong counter or price. Then politeness. Then sound. Do not polish sound while a price is wrong.',
        board: {
          title: 'Fix in this order',
          lines: [
            '1. Meaning: counters, numbers, prices',
            '2. Politeness: 주세요, 아/어 주세요',
            '3. Sound: linking, tense letters',
            '4. Spacing and spelling last',
          ],
        },
      },
      { say: 'Keep a change log: the date, the line, what was wrong, and what you fixed. Professionals do it in every field, and an interviewer likes to hear it.' },
      { say: 'Be honest about limits. Your card is good for a visit and a first conversation. It is not perfect, and you will improve it with every class.' },
      {
        lab: {
          title: 'Reviewing a card',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out four lines from a student’s card, and your job is to review them.',
          steps: [
            {
              do: 'Read the line 커피 둘 잔 주세요',
              ask: 'How do you fix it?',
              replies: ['커피 두 잔 주세요', '커피 이 잔 주세요', '커피 둘 개 주세요'],
              right: 0,
              why: '둘 shortens to 두 before a counter. 이 is the Sino number, and 개 is the wrong counter for cups.',
            },
            {
              do: 'Read the line 책 세 장 주세요',
              ask: 'How do you fix it?',
              replies: ['책 삼 권 주세요', '책 세 권 주세요', '책 세 마리 주세요'],
              right: 1,
              why: 'A book takes 권. 세 stays native and shortened.',
            },
            {
              do: 'Read the price line 45,000 → 사천오백 원',
              ask: 'How do you fix it?',
              replies: ['사만 오천 원', '사천 오만 원', '사십오 원'],
              right: 0,
              why: '45,000 is 4 | 5,000: 사만 오천 원. 사천오백 원 is only 4,500.',
            },
            {
              do: 'The translator accepts the line 도시락 데워요 주세요',
              ask: 'Is the line right?',
              replies: ['Yes, tools are always right', 'Not quite: it should be 데워 주세요', 'Yes, it is fine'],
              right: 1,
              why: 'The tool forgave it. The correct favor form drops the 요: 데워 주세요. A person would notice.',
            },
          ],
          record: 'Write one change-log row: the line, what was wrong and how you fixed it.',
          after: 'Four fixes, and each had a different cause. That is what a review looks like.',
        },
      },
      { phrase: { text: '이거 맞아요?', say: 'igeo majayo · ee-guh mah-jah-yoh', means: 'Is this right?' } },
      { phrase: { text: '한 번 더 말해 주세요', say: 'han beon deo malhae juseyo · hahn buhn duh mah-reh joo-seh-yoh', means: 'Please say it once more' } },
      { phrase: { text: '이거 뭐예요?', say: 'igeo mwoyeyo · ee-guh mwuh-yeh-yoh', means: 'What is this?' } },
      { phrase: { text: '고쳐 주세요', say: 'gochyeo juseyo · goh-chyuh joo-seh-yoh', means: 'Please fix it' } },
      { speak: { text: '이거 맞아요?', say: 'igeo majayo · ee-guh mah-jah-yoh', means: 'Is this right?' } },
      { speak: { text: '한 번 더 말해 주세요', say: 'han beon deo malhae juseyo · hahn buhn duh mah-reh joo-seh-yoh', means: 'Please say it once more' } },
      { speak: { text: '고쳐 주세요', say: 'gochyeo juseyo · goh-chyuh joo-seh-yoh', means: 'Please fix it' } },
      {
        check: {
          ask: 'A back-translation does not say what you meant. What do you do?',
          replies: ['Ignore it', 'Delete the card', 'Find the line and fix it'],
          right: 2,
          why: 'A mismatch shows a real problem. Find the line and fix it before you move on.',
        },
      },
      {
        check: {
          ask: 'Which error changes the meaning most?',
          replies: ['Reading 4,500 as 45,000', 'Forgetting a space', 'Writing romanization in lowercase'],
          right: 0,
          why: 'A price off by ten times costs money. Fix what changes meaning before spelling and spacing.',
        },
      },
      {
        check: {
          ask: 'Why ask a person after using a translator app?',
          replies: ['People are cheaper', 'Tools can miss tone and counters', 'Tools are always right'],
          right: 1,
          why: 'Translator tools forgive mistakes a person would notice, so a human check finds what the tool misses.',
        },
      },
      {
        note: {
          prompt: 'Write a three-row change log: the line, what was wrong, and how you fixed it.',
          example: '커피 둘 잔 → wrong number → 커피 두 잔',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Is this right?', accept: ['이거 맞아요?', '이거 맞아요', '맞아요?', 'igeo majayo', 'majayo'], hint: 'igeo + the word for “that’s right”' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): Please say it once more', accept: ['한 번 더 말해 주세요', '한번 더 말해 주세요', 'han beon deo malhae juseyo', 'hanbeon deo malhae juseyo'], hint: 'han beon deo + malhae juseyo' } },
      {
        listen: {
          text: '이거 맞아요',
          ask: 'What does she say?',
          replies: ['This is right', 'This is not right', 'Please wait'],
          right: 0,
          why: '맞아요 means “that’s right.” Without the rising tone, it is a statement.',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! The kit is tested and fixed. Last, you finish it and show it.' },
    ],
    recap: [
      'Check in three ways: a checklist yourself, a back-translation in a tool, and a person who knows Korean.',
      'A tool can say yes to a line that sounds odd, so a human check finds what the tool misses.',
      'Fix what changes meaning first (counters, prices), then politeness, then sound.',
      'Keep a change log: the line, what was wrong, and the fix. Record again after the changes.',
    ],
    words: [
      { term: '틀려요 (teullyeoyo)', means: 'it’s wrong', say: 'teul-lyuh-yoh' },
      { term: '맞아요 (majayo)', means: 'that’s right', say: 'mah-jah-yoh' },
      { term: '고쳐 주세요 (gochyeo juseyo)', means: 'please fix it', say: 'goh-chyuh joo-seh-yoh' },
      { term: '실수 (silsu)', means: 'mistake', say: 'sil-soo' },
      { term: '질문 (jilmun)', means: 'question', say: 'jeel-moon' },
      { term: '한 번 더 (han beon deo)', means: 'once more', say: 'hahn buhn duh' },
      { term: '이거 맞아요? (igeo majayo)', means: 'is this right?', say: 'ee-guh mah-jah-yoh' },
      { term: '발음 (bareum)', means: 'pronunciation', say: 'bah-reum' },
      { term: '번역 (beonyeok)', means: 'translation', say: 'buh-nyuhk' },
    ],
    homework: {
      deed: 'Check your kit three ways and write a change log',
      how: '1. Go through your card with the five-point checklist and tick or fix each line. 2. Put six of your lines into Papago and back-translate them. Note where the English differs from what you meant. 3. Ask a Korean speaker, a classmate or a language partner to read the card and tell you what sounds wrong. Share no private details. 4. Fix the lines, record again, and compare with the first recording. 5. Write a change log of at least four rows.',
      link: 'https://papago.naver.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'kor103-16',
    title: 'Your project: finish, show it and what comes next',
    minutes: 13,
    goals: [
      'Use the kit in real life, or in a role-play, and write what happened',
      'Package the kit and name it honestly on a résumé or in an interview',
      'Choose your next step in Korean',
    ],
    steps: [
      {
        say: '다시 만나서 반가워요! The kit is built and tested. Today it goes out into the world, and you learn how to show it honestly.',
        board: {
          title: 'KOR 103 · Finish and show',
          lines: [
            '1. One real try, or a role-play',
            '2. Package the kit',
            '3. Name it honestly',
            '4. Pick your next step',
          ],
        },
      },
      { say: 'A project is not finished until someone has seen it or you have used it. You have three options. Pick the one that is safe, easy and real for you.' },
      { say: 'One: order in Korean at a real Korean café or restaurant. Two: practice with a language partner on video. Three: a role-play with a friend.' },
      {
        say: 'Keep the real try short. One item, one number, one price question, and a thank-you. Notice what you understood and what you did not.',
        board: {
          title: 'A real try',
          lines: [
            '안녕하세요.',
            'Order: one thing, number, counter',
            '전부 얼마예요?',
            'Pay, then: 감사합니다.',
            'Write down what went right and wrong',
          ],
        },
      },
      { say: 'Good manners count. Never hold up a line to practice. Go at a quiet time. If the clerk answers in English, say thanks and finish. You did your part.' },
      { say: 'Afterward write three lines: what you said, what you understood and what you would fix. That is your project report, and proof that the kit works.' },
      {
        say: 'Package the kit. A one-page card, a menu page, the recording and the report. Give it a plain name. Put it in a folder you can open in a second.',
        board: {
          title: 'Package the kit',
          lines: [
            'Page 1: your card (print or PDF)',
            'Page 2: the menu with prices',
            'The recording (voice memo)',
            'Page 3: change log and try report',
            'Name: “My Korean Order Kit”',
          ],
        },
      },
      { say: 'A portfolio or personal page can hold the PDF and the recording. Share only what you are happy to make public. Leave out names and addresses.' },
      {
        say: 'On a résumé, describe what you can do, not just a level. And be honest. Beginner is a fine word, and a specific line is stronger than a big claim.',
        board: {
          title: 'On a résumé',
          lines: [
            'Korean — beginner: can order, count and pay',
            'Project: Korean Order Kit (card, menu, recording)',
            'LinkedIn: choose “Elementary proficiency”',
            '(never write “fluent”)',
          ],
        },
      },
      { say: 'In an interview, tell the story in four parts: the problem, what you built, how you checked it, and what happened. About thirty seconds is plenty.' },
      { say: 'For example: “I wanted to order in Korean at a café. I built a one-page kit, checked it with a partner, and ordered my coffee.” Short and true.' },
      {
        say: 'What next? KOR 104 teaches places and directions. KOR 201 adds the past tense. TOPIK I is a real, official beginner test of reading and listening.',
        board: {
          title: 'What next?',
          lines: [
            'KOR 104: places and directions',
            'KOR 201: the past tense',
            'TOPIK I: an official beginner test',
            'Daily: say your card aloud for five minutes',
          ],
        },
      },
      {
        lab: {
          title: 'The last order',
          at: 2,
          intro: 'Come to the snack cart one more time. This is your final order, and Auntie Okja is waiting for it.',
          steps: [
            {
              do: 'Greet Okja as you step up',
              ask: 'What do you say?',
              replies: ['안녕하세요', '어서 오세요', '감사합니다'],
              right: 0,
              why: '안녕하세요 is the greeting. 어서 오세요 is what she says to you.',
            },
            {
              do: 'Order two teas and one fish cake skewer',
              ask: 'Which is right?',
              replies: ['차 둘 잔하고 어묵 하나 주세요', '차 두 개하고 어묵 한 잔 주세요', '차 두 잔하고 어묵 한 개 주세요'],
              right: 2,
              why: 'Tea is cups, 두 잔, and a skewer is 한 개. Both numbers shorten.',
            },
            {
              do: 'Okja says 총 육천 원이에요, and you hand over 10,000 won',
              ask: 'How much change should you get?',
              replies: ['4,000 won', '6,000 won', '1,000 won'],
              right: 0,
              why: '10,000 − 6,000 = 4,000 won: 사천 원.',
            },
            {
              do: 'Thank her and turn to leave',
              see: 'You say 감사합니다, and Okja smiles: “안녕히 가세요!” That was a full order, start to finish, and it was all yours.',
            },
          ],
          record: 'Write one thing you did well and one thing you will fix.',
          after: 'That is the whole kit working. You could do this on any street in Korea.',
        },
      },
      { phrase: { text: '안녕하세요', say: 'annyeonghaseyo · ahn-nyuhng-hah-seh-yoh', means: 'Hello' } },
      { phrase: { text: '차 두 잔하고 어묵 한 개 주세요', say: 'cha du janhago eomuk han gae juseyo · chah doo jahn-hah-goh uh-mook hahn geh joo-seh-yoh', means: 'Two teas and one fish cake, please' } },
      { phrase: { text: '총 육천 원이에요', say: 'chong yukcheon won-ieyo · chohng yook-chuhn wuh-nee-eh-yoh', means: 'The total is 6,000 won' } },
      { phrase: { text: '안녕히 가세요', say: 'annyeonghi gaseyo · ahn-nyuhng-hee gah-seh-yoh', means: 'Goodbye (to one leaving)' } },
      { speak: { text: '차 두 잔하고 어묵 한 개 주세요', say: 'cha du janhago eomuk han gae juseyo · chah doo jahn-hah-goh uh-mook hahn geh joo-seh-yoh', means: 'Two teas and one fish cake, please' } },
      { speak: { text: '전부 얼마예요?', say: 'jeonbu eolmayeyo · juhn-boo uhl-mah-yeh-yoh', means: 'How much altogether?' } },
      { speak: { text: '감사합니다', say: 'gamsahamnida · gahm-sah-hahm-nee-dah', means: 'Thank you' } },
      {
        check: {
          ask: 'Which résumé line is honest for a student who finished this class?',
          replies: ['Fluent in Korean', 'Beginner Korean: can order, count and pay in shops and cafés', 'Native-level Korean'],
          right: 1,
          why: 'A specific, true line is stronger than a big claim. Beginner is honest and real.',
        },
      },
      {
        check: {
          ask: 'A clerk answers your Korean in English. What do you do?',
          replies: ['Leave without ordering', 'Argue that they should use Korean', 'Say thanks and finish your order, then note it'],
          right: 2,
          why: 'Be polite and finish. You still practiced, and the note helps the next attempt.',
        },
      },
      {
        check: {
          ask: 'What is TOPIK I?',
          replies: ['An official Korean test for beginners', 'A café in Seoul', 'A kind of rice cake'],
          right: 0,
          why: 'TOPIK is the Test of Proficiency in Korean. TOPIK I covers the beginner levels, with reading and listening.',
        },
      },
      {
        explain: {
          ask: 'Tell your project in your own words, in four parts: the problem, what you built, how you checked it, and what happened.',
          look: ['built', 'checked', 'card'],
          model: 'I wanted to order in Korean at a café. I built a one-page card with twelve sentences and a menu, checked it with a checklist, a translator and a partner, and then ordered a coffee in Korean.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Six thousand won', accept: ['육천 원', '육천원', 'yukcheon won', 'yukcheonwon'], hint: 'The Sino number for six, then thousand, then won' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): I want to learn Korean', accept: ['한국어를 배우고 싶어요', '한국어 배우고 싶어요', 'hangugeoreul baeugo sipeoyo', 'hangugeo baeugo sipeoyo'], hint: 'hangugeo + reul + baeu + the ending for “I want to”' } },
      {
        listen: {
          text: '총 육천 원이에요',
          ask: 'What is the total?',
          replies: ['6,000 won', '600 won', '60,000 won'],
          right: 0,
          why: '육천 is 6,000. 육만 would be 60,000.',
        },
      },
      { pause: PAUSE },
      { say: '정말 잘했어요! You finished KOR 103, and you built something real. In KOR 104 you find your way around Korea.' },
    ],
    recap: [
      'Use the kit in real life, safely, or in a role-play, and write three lines: what you said, understood and would fix.',
      'Package the kit: card, menu, recording and report in one folder, under a plain name.',
      'Name it honestly: Beginner Korean, can order, count and pay. In an interview tell the problem, the build, the check and the result.',
      'Next steps: KOR 104 for places, KOR 201 for the past, TOPIK I as a goal, and five minutes a day saying your card aloud.',
    ],
    words: [
      { term: '프로젝트 (peurojekteu)', means: 'project', say: 'peu-roh-jehk-teu' },
      { term: '포트폴리오 (poteupollio)', means: 'portfolio', say: 'poh-teu-pohl-lee-oh' },
      { term: '이력서 (iryeokseo)', means: 'résumé', say: 'ee-ryuhk-suh' },
      { term: '면접 (myeonjeop)', means: 'interview', say: 'myuhn-juhp' },
      { term: '초급 (chogeup)', means: 'beginner level', say: 'choh-geup' },
      { term: '토픽 (topik)', means: 'TOPIK, the official Korean test', say: 'toh-peek' },
      { term: '다음 (daeum)', means: 'next', say: 'dah-eum' },
      { term: '목표 (mokpyo)', means: 'goal', say: 'mohk-pyoh' },
    ],
    homework: {
      deed: 'Do a real try, finish the kit and write your résumé line',
      how: '1. Do one real try: order in Korean at a Korean café or restaurant, practice with a language partner, or role-play with a friend. Keep it short and polite. 2. Write three lines: what you said, what you understood, what you would fix. 3. Put the card, the menu, the recording and the report in one folder. 4. Write a résumé line and a thirty-second interview story about the project, honestly. 5. Pick one next step and write the date you will start it.',
      link: 'https://www.topik.go.kr',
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
  {
    ask: 'A table orders three coffees and two cakes. Which sentence says it correctly?',
    replies: ['커피 셋 잔하고 케이크 둘 개 주세요', '커피 삼 잔하고 케이크 이 개 주세요', '커피 세 잔하고 케이크 두 개 주세요', '커피 세 개하고 케이크 두 잔 주세요'],
    right: 2,
    why: 'Native numbers shorten before a counter: 세 잔 and 두 개. Cups take 잔 and cakes take 개, joined by 하고.',
  },
  {
    ask: 'How do you say “eleven cookies” when ordering?',
    replies: ['열한 개', '열하나 개', '십일 개', '일일 개'],
    right: 0,
    why: '열 plus 하나, and 하나 shortens to 한 before a counter: 열한 개. 십일 is the Sino set.',
  },
  {
    ask: 'You want exactly twenty cups of tea for a party. How do you say it?',
    replies: ['스물 잔', '이십 잔', '스무 개', '스무 잔'],
    right: 3,
    why: 'Exactly twenty before a counter is 스무, and cups take 잔: 스무 잔. 스물 stands alone.',
  },
  {
    ask: 'Four friends each want one portion of grilled pork belly. What do you order?',
    replies: ['삼겹살 네 인분', '삼겹살 사 인분', '삼겹살 넷 인분', '삼겹살 사 명'],
    right: 1,
    why: '인분 takes the Sino numbers, so four portions is 사 인분. 명 counts people, not portions.',
  },
  {
    ask: 'Which one is 36,000 won?',
    replies: ['삼만 육천 원', '삼천육백 원', '삼십육천 원', '삼만 육백 원'],
    right: 0,
    why: '36,000 is 3 × 10,000 plus 6,000: 삼만 육천 원. 삼천육백 is only 3,600.',
  },
  {
    ask: 'A receipt’s 합계 is 17,400 won and you pay with 20,000. How much change should you get?',
    replies: ['이천사백 원', '삼천육백 원', '이천육백 원', '칠천육백 원'],
    right: 2,
    why: '20,000 − 17,400 = 2,600: 이천육백 원. Always check the change before you leave.',
  },
  {
    ask: 'You want the clerk to heat your lunchbox. Which request is right?',
    replies: ['도시락 데우세요', '도시락 데워요 주세요', '도시락 데우고 싶어요', '도시락 데워 주세요'],
    right: 3,
    why: '-아/어 주세요 asks a favor, and 데우 + 어 merges to 데워: 데워 주세요. Do not add 요 before 주세요.',
  },
  {
    ask: 'At your café a customer says 우유 알레르기 있어요. What should you do?',
    replies: ['Say it is probably fine', 'Check the ingredients with a coworker or the manager', 'Choose a drink at random', 'Tell the customer to go elsewhere'],
    right: 1,
    why: 'An allergy is a safety matter. You never guess. You check with someone who can confirm what is in the drink.',
  },
  {
    ask: 'Which note asks a delivery rider not to ring the bell?',
    replies: ['벨 누르세요', '벨 누르고 싶어요', '벨 누르지 마세요', '벨 누르지 주세요'],
    right: 2,
    why: 'Stem + 지 마세요 means “please do not.” 누르세요 would ask him to ring it.',
  },
  {
    ask: 'You finished your Order Kit and are writing your résumé. Which line is honest?',
    replies: ['Fluent in Korean', 'Native-level Korean', 'Passed the TOPIK II', 'Beginner Korean: can order, count and pay in shops and cafés'],
    right: 3,
    why: 'A specific, true line is stronger than a big claim. Beginner with what you can do is honest.',
  },
];
