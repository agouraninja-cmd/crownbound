// KOR 104 — Getting Around in Korean. Professor Soyeon Namgung, the Hangul Room
// in the Morning Calm Pavilion. The fourth Korean class: where things are (어디,
// 여기/거기/저기, 위 아래 앞 뒤 옆 안 밖, 에 있어요); directions (쭉 가세요,
// 오른쪽/왼쪽, -(으)로, 신호등, 횡단보도); subway, bus and taxi (타요, 내려요,
// 갈아타요, 호선, 가 주세요, 세워 주세요); and from here to there (에서 … 까지,
// 얼마나 걸려요?, minutes and hours, 출구 and 입구). Everything Korean is in
// hangul with the Revised Romanization first and a plain-letter respelling
// after the dot, as in KOR 101–103, whose particles, numbers, 주세요 and
// -(으)세요 are recycled here. The past tense waits for KOR 201. The shape of a
// lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kor104-1',
    title: 'Where is it? 어디, 여기, 저기; 위, 아래, 앞, 뒤, 옆',
    minutes: 14,
    goals: [
      'Ask where something is with 어디예요? and 어디에 있어요?',
      'Say where it is with 여기, 저기 and a position word',
      'Name the common places you will look for',
    ],
    steps: [
      {
        say: '안녕하세요! This is your last basic Korean class, and it is about finding your way. We start with the question you will ask most: where is it?',
        board: {
          title: 'KOR 104 · Where is it?',
          lines: [
            '어디   where',
            '여기   here (near me)',
            '거기   there (near you)',
            '저기   over there (far from both)',
          ],
        },
      },
      { say: '어디 means “where.” 어디예요? is “Where is it?” It has the same shape as 이거 뭐예요? from KOR 103. 어디 ends in a vowel, so 예요.' },
      { say: 'The first sentence to learn before any trip is 화장실 어디예요? “Where is the restroom?” You can use the topic tag too: 화장실은 어디예요?' },
      { say: 'Here, there and over there are the same triangle as 이거, 그거 and 저거: 여기, 거기 and 저기. You can answer with just 저기예요, “It is over there.”' },
      { say: 'Start a question to a stranger with 저기요, “excuse me.” 저기요, 화장실 어디예요? is polite and natural, and people will stop to help you.' },
      { phrase: { text: '화장실 어디예요?', say: 'hwajangsil eodiyeyo · hwah-jahng-sheel uh-dee-yeh-yoh', means: 'Where is the restroom?' } },
      { phrase: { text: '저기예요', say: 'jeogiyeyo · juh-gee-yeh-yoh', means: 'It is over there' } },
      {
        say: 'To say where something is, use 에 있어요, “is at.” You know 있어요 from KOR 102. 에 marks the place. 화장실은 저기에 있어요.',
        board: {
          title: 'Place + 에 있어요',
          lines: [
            '화장실은 저기에 있어요.   The restroom is over there.',
            '은행은 여기에 있어요.   The bank is here.',
            '여기에 은행 없어요.   There is no bank here.',
            '어디에 있어요?   Where is it?',
          ],
        },
      },
      {
        say: 'To be exact, you use position words. 앞 is front, 뒤 is back, 옆 is beside, 위 is above, 아래 is under, 안 is inside and 밖 is outside.',
        board: {
          title: 'Position words',
          lines: [
            '앞 front   뒤 back   옆 beside',
            '위 above, on top   아래 under (밑 also)',
            '안 inside   밖 outside',
            '이 근처   near here',
          ],
        },
      },
      {
        say: 'The order is the landmark first, then the position word, then 에 있어요. 은행은 편의점 옆에 있어요: “The bank is beside the convenience store.”',
        board: {
          title: 'Landmark + position + 에',
          lines: [
            '편의점 옆에   beside the convenience store',
            '역 앞에   in front of the station',
            '약국 뒤에   behind the pharmacy',
            '가방 안에   in the bag',
          ],
        },
      },
      { say: 'Sounds link here, as you learned in KOR 101. 앞에 is said a-pe, 옆에 is said yeo-pe, 안에 is a-ne, and 밖에 is ba-kke.' },
      {
        say: 'Learn the places you will actually look for. 편의점 is a convenience store, 은행 a bank, 약국 a pharmacy, 병원 a hospital, 식당 a restaurant, 역 a station.',
        board: {
          title: 'Places',
          lines: [
            '편의점 convenience store   은행 bank',
            '약국 pharmacy   병원 hospital',
            '식당 restaurant   카페 café',
            '화장실 restroom   역 station',
          ],
        },
      },
      { say: 'To ask about a nearby place, add 이 근처에, “near here.” 이 근처에 은행 있어요? means “Is there a bank near here?” The answer is 네, 있어요, or 아니요, 없어요.' },
      { phrase: { text: '은행은 편의점 옆에 있어요', say: 'eunhaengeun pyeonuijeom yeope isseoyo · eun-hehng-eun pyuh-nee-juhm yuh-peh iss-uh-yoh', means: 'The bank is beside the convenience store' } },
      { phrase: { text: '이 근처에 은행 있어요?', say: 'i geuncheoe eunhaeng isseoyo · ee geun-chuh-eh eun-hehng iss-uh-yoh', means: 'Is there a bank near here?' } },
      { speak: { text: '화장실 어디예요?', say: 'hwajangsil eodiyeyo · hwah-jahng-sheel uh-dee-yeh-yoh', means: 'Where is the restroom?' } },
      { speak: { text: '저기에 있어요', say: 'jeogie isseoyo · juh-gee-eh iss-uh-yoh', means: 'It is over there' } },
      { speak: { text: '역은 약국 앞에 있어요', say: 'yeogeun yakguk ape isseoyo · yuh-geun yahk-gook ah-peh iss-uh-yoh', means: 'The station is in front of the pharmacy' } },
      {
        lab: {
          title: 'A little street on the table',
          at: 0,
          intro: 'Come to the demonstration table. I have set out a model street with toy buildings. You will tell me where each one stands.',
          steps: [
            {
              do: 'The toy bank has a toy convenience store right beside it',
              ask: 'How do you say “The bank is beside the convenience store”?',
              replies: ['은행은 편의점 옆에 있어요', '은행은 편의점 위에 있어요', '은행은 편의점 뒤에 있어요'],
              right: 0,
              why: '옆 is beside. Landmark first, then the position word, then 에 있어요.',
            },
            {
              do: 'The toy station faces the pharmacy’s door, across the road',
              ask: 'Which sentence says the station is in front of the pharmacy?',
              replies: ['역은 약국 뒤에 있어요', '역은 약국 안에 있어요', '역은 약국 앞에 있어요'],
              right: 2,
              why: '앞 is front: 약국 앞에. It is said a-pe, with the ㅍ moving over to the ㅇ.',
            },
            {
              do: 'A tiny cat sits inside the toy café',
              ask: 'Which word means “inside”?',
              replies: ['밖', '안', '아래'],
              right: 1,
              why: '안 is inside, and 밖 is outside. 카페 안에 있어요 means “It is inside the café.”',
            },
            { do: 'Ask where the toy restroom is', see: 'You say “화장실 어디예요?” and Namgung puts a finger on a small sign that reads 화장실 and says “저기예요.” You just found your way in Korean.' },
          ],
          record: 'Write three sentences saying where things in your room are, using 앞, 옆 or 위.',
          after: 'Landmark, position, 에 있어요. That is the whole skeleton of a location sentence.',
        },
      },
      {
        check: {
          ask: 'The café is behind the pharmacy. Which sentence says so?',
          replies: ['카페는 약국 앞에 있어요', '카페는 약국 안에 있어요', '카페는 약국 뒤에 있어요'],
          right: 2,
          why: '뒤 is behind: 약국 뒤에 있어요. 앞 is in front and 안 is inside.',
        },
      },
      {
        check: {
          ask: 'About your phone, you hear 가방 안에 있어요. Where is it?',
          replies: ['On the bag', 'In the bag', 'Under the bag'],
          right: 1,
          why: '안 means inside, so “in the bag.” On top would be 위, and under would be 아래.',
        },
      },
      {
        check: {
          ask: 'Someone says 여기에 은행 없어요. What does that mean?',
          replies: ['There is no bank here', 'The bank is here', 'Where is the bank?'],
          right: 0,
          why: '없어요 is the opposite of 있어요: “there isn’t one.” So the bank is not here.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Where is the restroom?', accept: ['화장실 어디예요', '화장실이 어디예요', '화장실은 어디예요', 'hwajangsil eodiyeyo', 'hwajangsiri eodiyeyo', 'hwajangsireun eodiyeyo'], hint: 'hwajangsil + eodi + the ending after a vowel' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): The bank is beside the convenience store', accept: ['은행은 편의점 옆에 있어요', '은행이 편의점 옆에 있어요', 'eunhaengeun pyeonuijeom yeope isseoyo', 'eunhaengi pyeonuijeom yeope isseoyo'], hint: 'eunhaeng, pyeonuijeom, yeope, isseoyo' } },
      {
        listen: {
          text: '역 앞에 있어요',
          ask: 'You asked where the café is. What did he say?',
          replies: ['It is in front of the station', 'It is behind the station', 'It is inside the station'],
          right: 0,
          why: '역 is station and 앞에 is in front. The café stands in front of the station.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Pick three places near you and say where each is, with a landmark and a position word.',
          example: '카페는 은행 옆에 있어요 · 약국은 역 앞에 있어요',
        },
      },
      { say: '잘했어요! You can ask where something is and understand the answer. Next lesson, you will follow and give directions.' },
    ],
    recap: [
      '어디예요? asks “Where is it?” 여기, 거기 and 저기 are here, there and over there.',
      'Say where something is with 에 있어요, and 없어요 for “isn’t.”',
      'Position words follow the landmark: 앞, 뒤, 옆, 위, 아래, 안, 밖, then 에 있어요.',
      'Add 이 근처에 to ask about “near here.”',
    ],
    words: [
      { term: '어디 (eodi)', means: 'where', say: 'uh-dee' },
      { term: '여기 / 거기 / 저기 (yeogi / geogi / jeogi)', means: 'here / there / over there', say: 'yuh-gee / guh-gee / juh-gee' },
      { term: '에 있어요 (e isseoyo)', means: 'is at, is in', say: 'eh iss-uh-yoh' },
      { term: '앞 / 뒤 (ap / dwi)', means: 'front / back', say: 'ahp / dwee' },
      { term: '옆 (yeop)', means: 'beside', say: 'yuhp' },
      { term: '위 / 아래 (wi / arae)', means: 'above / under', say: 'wee / ah-reh' },
      { term: '안 / 밖 (an / bak)', means: 'inside / outside', say: 'ahn / bahk' },
      { term: '근처 (geuncheo)', means: 'nearby', say: 'geun-chuh' },
      { term: '화장실 (hwajangsil)', means: 'restroom', say: 'hwah-jahng-sheel' },
      { term: '편의점 (pyeonuijeom)', means: 'convenience store', say: 'pyuh-nee-juhm' },
      { term: '은행 (eunhaeng)', means: 'bank', say: 'eun-hehng' },
      { term: '약국 (yakguk)', means: 'pharmacy', say: 'yahk-gook' },
      { term: '역 (yeok)', means: 'station', say: 'yuhk' },
    ],
    homework: {
      deed: 'Describe ten places on your street in Korean',
      how: 'Walk your block or use a map app. Write ten sentences like “은행은 편의점 옆에 있어요” for places you can see, each with a position word. Say them aloud, and then ask a friend “이 근처에 … 있어요?” for three of them.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kor104-2',
    title: 'Directions: 쭉 가세요, 오른쪽, 왼쪽, -(으)로',
    minutes: 14,
    goals: [
      'Follow directions: straight, right, left, cross',
      'Choose 로 or 으로 for a direction',
      'Ask how to get somewhere with 어떻게 가요?',
    ],
    steps: [
      {
        say: 'Now you can ask where something is. People will answer with directions, so today you learn to follow them, and to give them.',
        board: {
          title: 'KOR 104 · Directions',
          lines: [
            '쭉 가세요   go straight on',
            '오른쪽   right',
            '왼쪽   left',
            '-(으)로   toward, in the direction of',
          ],
        },
      },
      { say: 'Directions are polite requests, so they use the -(으)세요 you learned last class. 가세요 is “please go.” And 쭉 is “straight on, and on.”' },
      { say: '쭉 가세요 means “keep going straight.” You also hear 똑바로 가세요, which is “go straight” too. Both are everyday and polite.' },
      { say: '오른쪽 is right and 왼쪽 is left. 쪽 means “side,” so they are the “right side” and the “left side.”' },
      {
        say: 'To say “toward” a direction, add (으)로. 오른쪽으로 가세요 is “Go to the right,” which means “Turn right.” Look at how it picks its form.',
        board: {
          title: '-(으)로',
          lines: [
            'vowel or ㄹ → 로        other consonant → 으로',
            '오른쪽 → 오른쪽으로   (쪽 ends in ㄱ)',
            '왼쪽 → 왼쪽으로   (쪽 ends in ㄱ)',
            '역 → 역으로    지하철 → 지하철로 (ㄹ → 로)',
          ],
        },
      },
      { say: 'You already know 에 for a destination: 학교에 가요. (으)로 is the direction you go in or the way you take. In directions, it is the natural one.' },
      { phrase: { text: '쭉 가세요', say: 'jjuk gaseyo · jjook gah-seh-yoh', means: 'Go straight on' } },
      { phrase: { text: '오른쪽으로 가세요', say: 'oreunjjogeuro gaseyo · oh-reun-jjoh-geu-roh gah-seh-yoh', means: 'Turn right' } },
      { phrase: { text: '왼쪽으로 가세요', say: 'oenjjogeuro gaseyo · wen-jjoh-geu-roh gah-seh-yoh', means: 'Turn left' } },
      {
        say: 'Landmarks help. 신호등 is a traffic light, 횡단보도 is a crosswalk, and 길 is a road or street. 건너다 is “to cross,” so 길을 건너세요.',
        board: {
          title: 'On the street',
          lines: [
            '신호등   traffic light',
            '횡단보도   crosswalk',
            '길   road, street',
            '건너세요   please cross',
          ],
        },
      },
      {
        say: 'Now put them together. The tag 에서 gives “at”: 신호등에서 means “at the traffic light.” So you get a full set of directions in three sentences.',
        board: {
          title: 'A set of directions',
          lines: [
            '쭉 가세요.   Go straight on.',
            '신호등에서 오른쪽으로 가세요.   At the light, turn right.',
            '횡단보도를 건너세요.   Cross at the crosswalk.',
          ],
        },
      },
      { say: 'Two words for distance: 가까워요 is “it’s close,” and 멀어요 is “it’s far.” Ask 여기서 가까워요? “Is it close from here?” 여기서 is 여기에서, shortened.' },
      { say: 'To check you understood, say what you heard back with 요 on the end, then ask: 오른쪽이에요? And they answer 네, 맞아요, “Yes, that is right.”' },
      { say: 'To ask for directions yourself, start with 저기요, then name the place. 역에 어떻게 가요? is “How do I get to the station?” 어떻게 means “how.”' },
      { phrase: { text: '신호등에서 오른쪽으로 가세요', say: 'sinhodeungeseo oreunjjogeuro gaseyo · sheen-hoh-deung-eh-suh oh-reun-jjoh-geu-roh gah-seh-yoh', means: 'At the light, turn right' } },
      { phrase: { text: '역에 어떻게 가요?', say: 'yeoge eotteoke gayo · yuh-geh uh-ttuh-keh gah-yoh', means: 'How do I get to the station?' } },
      { speak: { text: '쭉 가세요', say: 'jjuk gaseyo · jjook gah-seh-yoh', means: 'Go straight on' } },
      { speak: { text: '왼쪽으로 가세요', say: 'oenjjogeuro gaseyo · wen-jjoh-geu-roh gah-seh-yoh', means: 'Turn left' } },
      { speak: { text: '역에 어떻게 가요?', say: 'yeoge eotteoke gayo · yuh-geh uh-ttuh-keh gah-yoh', means: 'How do I get to the station?' } },
      {
        lab: {
          title: 'Walk Jihoon’s block street',
          at: 1,
          intro: 'Back at the letter blocks. Jihoon has laid them out as a street map, and he will give you directions to the station.',
          steps: [
            { do: 'Jihoon slides one block straight ahead and says “쭉 가세요”', see: 'You move your piece along the road in a straight line, no turn. He nods. 쭉 is just “straight on,” and it keeps going until he says otherwise.' },
            {
              do: 'Jihoon says “왼쪽으로 가세요”',
              ask: 'Which way do you turn?',
              replies: ['Left', 'Right', 'Straight on'],
              right: 0,
              why: '왼쪽 is left. 으로 turns it into “toward the left,” so you turn left.',
            },
            {
              do: 'He asks you to fill a gap: 오른쪽__ 가세요',
              ask: 'Which one belongs in the blank? 쪽 ends in a consonant.',
              replies: ['로', '으로', '에서'],
              right: 1,
              why: '쪽 ends in ㄱ, a consonant other than ㄹ, so it takes 으로: 오른쪽으로 가세요.',
            },
            {
              do: 'He puts a traffic-light block and says “신호등에서 오른쪽으로 가세요”',
              ask: 'What do you do?',
              replies: ['Turn right at the traffic light', 'Cross the street at the light', 'Go straight past the light'],
              right: 0,
              why: '신호등에서 is “at the traffic light,” and 오른쪽으로 가세요 is “turn right.”',
            },
          ],
          record: 'Write directions from your front door to the nearest shop in Korean, in three sentences.',
          after: 'Three steps, and you reached the station. That is how a real set of Korean directions sounds.',
        },
      },
      {
        check: {
          ask: '역 ends in the consonant ㄱ. Which completes 역__ 가세요, “Go toward the station”?',
          replies: ['에서', '로', '으로'],
          right: 2,
          why: 'A consonant other than ㄹ takes 으로. So 역으로 가세요. A vowel or ㄹ takes 로, as in 지하철로.',
        },
      },
      {
        check: {
          ask: 'Which means “Turn left at the traffic light”?',
          replies: ['신호등에서 왼쪽으로 가세요', '신호등에서 오른쪽으로 가세요', '신호등을 왼쪽에서 가세요'],
          right: 0,
          why: '왼쪽 is left. 신호등에서 is “at the traffic light,” and 으로 gives the direction.',
        },
      },
      {
        check: {
          ask: 'You are asking a stranger how to get to the station. Which sentence?',
          replies: ['역은 얼마예요?', '역에 어떻게 가요?', '역에 어디 가요?'],
          right: 1,
          why: '어떻게 is “how,” so 역에 어떻게 가요? is “How do I get to the station?” 얼마예요 asks a price.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): Go straight on', accept: ['쭉 가세요', '똑바로 가세요', 'jjuk gaseyo', 'juk gaseyo', 'ttokbaro gaseyo'], hint: 'jjuk + gaseyo' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): Turn right', accept: ['오른쪽으로 가세요', 'oreunjjogeuro gaseyo', 'oreunjogeuro gaseyo'], hint: 'oreunjjok + the direction ending + gaseyo' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): Turn left', accept: ['왼쪽으로 가세요', 'oenjjogeuro gaseyo', 'oenjogeuro gaseyo', 'waenjjogeuro gaseyo'], hint: 'oenjjok + the direction ending + gaseyo' } },
      {
        listen: {
          text: '왼쪽으로 가세요',
          ask: 'What does she tell you to do?',
          replies: ['Go left', 'Go right', 'Go straight'],
          right: 0,
          why: '왼쪽 is left, and (으)로 gives the direction. 오른쪽 is right.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: when does a direction use 로 and when 으로? Write one example of each.',
          example: '지하철로 (ㄹ) · 역으로 (ㄱ)',
        },
      },
      { say: '아주 좋아요! You can follow a stranger’s directions and ask for your own. Next, the vehicles that carry you there.' },
    ],
    recap: [
      '쭉 가세요 is “go straight on,” 오른쪽 is right and 왼쪽 is left.',
      '(으)로 marks a direction: 로 after a vowel or ㄹ, 으로 after any other consonant. 오른쪽으로 가세요 is “turn right.”',
      '신호등 is a traffic light, 횡단보도 a crosswalk, 길 a road. 에서 gives “at the light.”',
      'Ask 어떻게 가요? for how to get there, and confirm with 맞아요?',
    ],
    words: [
      { term: '쭉 (jjuk)', means: 'straight on', say: 'jjook' },
      { term: '똑바로 (ttokbaro)', means: 'straight', say: 'ttok-bah-roh' },
      { term: '오른쪽 (oreunjjok)', means: 'right', say: 'oh-reun-jjok' },
      { term: '왼쪽 (oenjjok)', means: 'left', say: 'wen-jjok' },
      { term: '-(으)로 (-(eu)ro)', means: 'toward, in the direction of', say: '(eu)-roh' },
      { term: '신호등 (sinhodeung)', means: 'traffic light', say: 'sheen-hoh-deung' },
      { term: '횡단보도 (hoengdanbodo)', means: 'crosswalk', say: 'hweng-dahn-boh-doh' },
      { term: '길 (gil)', means: 'road, street', say: 'gil' },
      { term: '건너다 / 건너세요 (geonneoda / geonneoseyo)', means: 'to cross / please cross', say: 'guhn-nuh-dah / guhn-nuh-seh-yoh' },
      { term: '가까워요 (gakkawoyo)', means: 'it is close', say: 'gah-kkah-wuh-yoh' },
      { term: '멀어요 (meoreoyo)', means: 'it is far', say: 'muh-ruh-yoh' },
      { term: '어떻게 (eotteoke)', means: 'how', say: 'uh-ttuh-keh' },
      { term: '맞아요 (majayo)', means: 'that is right', say: 'mah-jah-yoh' },
    ],
    homework: {
      deed: 'Write and say directions between two places you know',
      how: 'Pick two places you know well, such as your door and a shop. Write the route in Korean in four or five sentences with 쭉 가세요, 오른쪽으로 and 왼쪽으로 가세요, then say it aloud. Ask a friend to follow it on paper.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kor104-3',
    title: 'Subway, bus and taxi: 타요, 내려요, 갈아타요',
    minutes: 14,
    goals: [
      'Say you take, get off and transfer on the subway, bus or taxi',
      'Name a subway line and say where you get off',
      'Tell a taxi driver where to go and where to stop',
    ],
    steps: [
      {
        say: 'Korea’s subways and buses are fast, cheap and clearly signed. Three verbs let you use all of them, and you already know how to build them.',
        board: {
          title: 'KOR 104 · Getting around',
          lines: [
            '타요   ride, take',
            '내려요   get off',
            '갈아타요   transfer',
            '지하철 subway · 버스 bus · 택시 taxi',
          ],
        },
      },
      { say: '타다 means “to ride.” It follows the polite pattern from KOR 102: 타 plus 아요 merges into 타요. The vehicle takes the object tag: 지하철을 타요.' },
      { say: '내리다 is “to get off.” 내리 plus 어요 merges into 내려요, the same ㅣ plus ㅓ change as 마셔요. The place takes 에서: 서울역에서 내려요.' },
      {
        say: '갈아타다 means “to transfer.” It is written 갈아타요 and said ga-ra-ta-yo, with the ㄹ moving over. Subway lines are numbered: 2호선 is “Line 2.”',
        board: {
          title: 'The three verbs',
          lines: [
            '지하철을 타요.   I take the subway.',
            '서울역에서 내려요.   I get off at Seoul Station.',
            '2호선으로 갈아타요.   I transfer to Line 2.',
            '(호선 = line; 2호선 is said i hoseon)',
          ],
        },
      },
      { say: '타요, 내려요 and 갈아타요 are all polite -아요/-어요 verbs. Add a rising voice and they become questions: 어디서 내려요? “Where do I get off?”' },
      { say: 'Notice 2호선으로. 선 ends in ㄴ, so it takes 으로, the direction tag from last lesson. “Transfer toward Line 2.”' },
      { phrase: { text: '지하철을 타요', say: 'jihacheoreul tayo · jee-hah-chuh-reul tah-yoh', means: 'I take the subway' } },
      { phrase: { text: '서울역에서 내려요', say: 'seoullyeogeseo naeryeoyo · suh-ool-lyuh-geh-suh neh-ryuh-yoh', means: 'I get off at Seoul Station' } },
      { phrase: { text: '2호선으로 갈아타요', say: 'i hoseoneuro garatayo · ee hoh-suh-neu-roh gah-rah-tah-yoh', means: 'I transfer to Line 2' } },
      {
        say: 'Buses: 버스 is bus, and 번 is the number counter. 몇 번 버스예요? is “Which number bus is it?” 이 버스 서울역에 가요? is “Does this bus go to Seoul Station?”',
        board: {
          title: 'Asking about a bus',
          lines: [
            '몇 번 버스예요?   Which bus number is it?',
            '이 버스 서울역에 가요?   Does this bus go to Seoul Station?',
            '네, 가요.   Yes, it goes.',
            '아니요, 안 가요.   No, it doesn’t.',
          ],
        },
      },
      { say: 'In Seoul, buses and subways use the same transit card, 교통카드. You tap it when you board and tap it again when you get off.' },
      { say: 'Ask for the stop with 어디서 내려요? “Where do I get off?” 어디서 is 어디에서, shortened. Transfers are 어디서 갈아타요?' },
      {
        say: 'Taxis. Name the place, then use 가 주세요, from last class. And to stop: 세워 주세요, “please stop.” 세우다 means to stop something.',
        board: {
          title: 'In a taxi',
          lines: [
            '서울역으로 가 주세요.   Please go to Seoul Station.',
            '여기서 세워 주세요.   Please stop here.',
            '여기서 내려 주세요.   Please let me out here.',
            '카드 돼요?   Can I pay by card?',
          ],
        },
      },
      { say: 'The subway’s announcer says 다음 역은 서울역입니다. That is “The next station is Seoul Station.” 입니다 is a formal “is”; we will study it in KOR 302.' },
      { phrase: { text: '서울역으로 가 주세요', say: 'seoullyeogeuro ga juseyo · suh-ool-lyuh-geu-roh gah joo-seh-yoh', means: 'Please go to Seoul Station' } },
      { phrase: { text: '여기서 세워 주세요', say: 'yeogiseo sewo juseyo · yuh-gee-suh seh-wuh joo-seh-yoh', means: 'Please stop here' } },
      { speak: { text: '버스를 타요', say: 'beoseureul tayo · buh-seu-reul tah-yoh', means: 'I take the bus' } },
      { speak: { text: '어디서 내려요?', say: 'eodiseo naeryeoyo · uh-dee-suh neh-ryuh-yoh', means: 'Where do I get off?' } },
      { speak: { text: '여기서 세워 주세요', say: 'yeogiseo sewo juseyo · yuh-gee-suh seh-wuh joo-seh-yoh', means: 'Please stop here' } },
      {
        lab: {
          title: 'A subway map and a card',
          at: 0,
          intro: 'Come to the demonstration table. I have a little map of two subway lines and a transit card. You are going to ride.',
          steps: [
            { do: 'Tap the card on the reader', see: 'It gives a short beep. In Seoul you tap in at the gate and tap out at the exit, and the system works out your fare from the two taps.' },
            {
              do: 'Line 1 and Line 2 cross at 시청 (City Hall). You need Line 2',
              ask: 'How do you say “I transfer at City Hall”?',
              replies: ['시청에서 갈아타요', '시청을 갈아타요', '시청에 갈아타요'],
              right: 0,
              why: 'The place where the action happens takes 에서: 시청에서 갈아타요. Then 2호선으로 for where you are headed.',
            },
            {
              do: 'The train announces: 다음 역은 서울역입니다',
              ask: 'What does the announcement tell you?',
              replies: ['The next station is Seoul Station', 'You are at Seoul Station now', 'The train goes to Line 2'],
              right: 0,
              why: '다음 역 is “next station,” so Seoul Station is the next stop. 입니다 is the formal “is.”',
            },
            {
              do: 'Your stop arrives. You tell a friend you are getting off',
              ask: 'Which sentence says “I get off at Seoul Station”?',
              replies: ['서울역에서 타요', '서울역에서 내려요', '서울역을 갈아타요'],
              right: 1,
              why: '내려요 is “get off,” and 서울역에서 says where. 타요 is to ride.',
            },
          ],
          record: 'Write how you would get to a place you know by subway or bus, using 타요, 내려요 or 갈아타요.',
          after: 'Board, transfer, get off. Three verbs and a card, and you can move across a Korean city.',
        },
      },
      {
        check: {
          ask: 'Which verb means “get off”?',
          replies: ['타요', '내려요', '갈아타요'],
          right: 1,
          why: '내려요 is “get off.” 타요 means ride or take, and 갈아타요 means transfer.',
        },
      },
      {
        check: {
          ask: 'Which sentence means “I take the bus”?',
          replies: ['버스를 타요', '버스를 내려요', '버스에서 타요'],
          right: 0,
          why: '타요 is the verb for riding, and the vehicle takes 를: 버스를 타요.',
        },
      },
      {
        check: {
          ask: 'The taxi is passing your stop. What do you say?',
          replies: ['여기 타고 싶어요', '여기에 가세요', '여기서 세워 주세요'],
          right: 2,
          why: '세워 주세요 asks the driver to stop, and 여기서 is “here.” The others do not mean stop.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): I take the subway', accept: ['지하철을 타요', '지하철 타요', 'jihacheoreul tayo', 'jihacheol tayo'], hint: 'jihacheol + the object tag + tayo' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): Please stop here', accept: ['여기서 세워 주세요', '여기에서 세워 주세요', '여기 세워 주세요', 'yeogiseo sewo juseyo', 'yeogieseo sewo juseyo', 'yeogi sewo juseyo'], hint: 'yeogiseo + sewo + juseyo' } },
      {
        listen: {
          text: '다음 역은 서울역입니다',
          ask: 'What did the announcer say?',
          replies: ['The train stops here', 'The next station is Seoul Station', 'Please get off the bus'],
          right: 1,
          why: '다음 역 means “next station.” 서울역입니다 says it is Seoul Station.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three verbs and one sentence for each about a trip you could really take.',
          example: '타요, 내려요, 갈아타요 · 지하철을 타요, 시청에서 갈아타요, 서울역에서 내려요',
        },
      },
      { say: '정말 잘했어요! You can now ride a subway, a bus and a taxi in Korean. Last lesson, how long it all takes.' },
    ],
    recap: [
      '타요 is ride or take (the vehicle takes 을/를), 내려요 is get off (the place takes 에서), and 갈아타요 is transfer.',
      'Lines are numbered: 2호선 is Line 2. 2호선으로 gives the direction.',
      'On a bus ask 몇 번 버스예요? and 이 버스 …에 가요? Tap the card on and off.',
      'To a taxi driver: …으로 가 주세요, 여기서 세워 주세요, 카드 돼요?',
    ],
    words: [
      { term: '지하철 (jihacheol)', means: 'subway', say: 'jee-hah-chuhl' },
      { term: '버스 (beoseu)', means: 'bus', say: 'buh-seu' },
      { term: '택시 (taeksi)', means: 'taxi', say: 'tek-shee' },
      { term: '타요 (tayo)', means: 'ride, take (a vehicle)', say: 'tah-yoh' },
      { term: '내려요 (naeryeoyo)', means: 'get off', say: 'neh-ryuh-yoh' },
      { term: '갈아타요 (garatayo)', means: 'transfer', say: 'gah-rah-tah-yoh' },
      { term: '호선 (hoseon)', means: 'subway line', say: 'hoh-suhn' },
      { term: '교통카드 (gyotongkadeu)', means: 'transit card', say: 'gyoh-tohng-kah-deu' },
      { term: '몇 번 (myeot beon)', means: 'which number', say: 'myuht buhn' },
      { term: '어디서 (eodiseo)', means: 'where (doing something)', say: 'uh-dee-suh' },
      { term: '세워 주세요 (sewo juseyo)', means: 'please stop (the car)', say: 'seh-wuh joo-seh-yoh' },
      { term: '다음 역 (daeum yeok)', means: 'next station', say: 'dah-eum yuhk' },
    ],
    homework: {
      deed: 'Plan a trip in Korean using three transit verbs',
      how: 'Choose a city trip (a real one in Seoul on a map app, or one near you). Write five sentences with 타요, 내려요 and 갈아타요, naming the line and where you get off. Then write the taxi version: ...으로 가 주세요 and 여기서 세워 주세요. Say it all aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kor104-4',
    title: 'From here to there: 에서 … 까지, 얼마나 걸려요?, signs',
    minutes: 14,
    goals: [
      'Say “from A to B” with 에서 … 까지',
      'Ask and say how long a trip takes',
      'Read the signs 출구, 입구 and 환승',
    ],
    steps: [
      {
        say: 'This is the last piece. You can say where you go. Now you will say where from, where to, and how long it takes. And read the signs along the way.',
        board: {
          title: 'KOR 104 · From … to …',
          lines: [
            'A에서 B까지   from A to B',
            '얼마나 걸려요?   How long does it take?',
            '출구 exit · 입구 entrance · 환승 transfer',
          ],
        },
      },
      { say: 'You know 에서 as “at,” for an action at a place. It also means “from,” the starting point. 까지 means “up to,” the end point.' },
      { say: '서울역에서 강남역까지: “from Seoul Station to Gangnam Station.” Start, 에서. End, 까지. Then say what you want to say about the trip.' },
      { say: 'To say how long it takes, use 걸려요, from 걸리다, “to take (time).” It is said geol-lyeo-yo. 얼마나 걸려요? is “How long does it take?”' },
      {
        say: 'Minutes use Sino numbers with 분: 십 분, 삼십 분. Hours of duration use native numbers with 시간: 한 시간, 두 시간. 반 means half.',
        board: {
          title: 'How long?',
          lines: [
            '10 minutes   십 분      30 minutes   삼십 분',
            '1 hour   한 시간      2 hours   두 시간',
            '1½ hours   한 시간 반   (or 한 시간 삼십 분)',
            '집에서 학교까지 삼십 분 걸려요.',
          ],
        },
      },
      { say: 'Do not mix up 시 and 시간. 세 시 is three o’clock, a time on the clock. 세 시간 is three hours, a stretch of time. 간 adds the duration.' },
      {
        say: 'To say how you go, use (으)로 once more, now as “by.” 지하철로 is by subway, 버스로 by bus, 택시로 by taxi. And 걸어서 is “on foot.”',
        board: {
          title: 'By what means',
          lines: [
            '지하철로 삼십 분 걸려요.   30 minutes by subway.',
            '버스로 사십 분 걸려요.   40 minutes by bus.',
            '걸어서 십오 분 걸려요.   15 minutes on foot.',
          ],
        },
      },
      { phrase: { text: '얼마나 걸려요?', say: 'eolmana geollyeoyo · uhl-mah-nah guhl-lyuh-yoh', means: 'How long does it take?' } },
      { phrase: { text: '삼십 분 걸려요', say: 'samsip bun geollyeoyo · sahm-ship boon guhl-lyuh-yoh', means: 'It takes thirty minutes' } },
      { phrase: { text: '3번 출구', say: 'sam beon chulgu · sahm buhn chool-goo', means: 'Exit 3' } },
      { phrase: { text: '서울역에서 강남역까지', say: 'seoullyeogeseo gangnamnyeok-kkaji · suh-ool-lyuh-geh-suh gahng-nahm-nyuhk-kkah-jee', means: 'From Seoul Station to Gangnam Station' } },
      {
        say: 'Now the signs. 출구 is the exit and 입구 is the entrance. 출 means “out” and 입 means “in.” Subway exits are numbered, so 3번 출구 is “Exit 3.”',
        board: {
          title: 'Signs you will see',
          lines: [
            '출구   exit',
            '입구   entrance',
            '환승   transfer',
            '3번 출구   Exit 3',
          ],
        },
      },
      { say: 'You hear the exit all the time: 3번 출구로 나가세요, “Go out through Exit 3.” That is (으)로 and -세요 together, as in your last two classes.' },
      { say: 'Shops and friends give their location by the exit: “3번 출구에서 걸어서 오 분.” That is “five minutes on foot from Exit 3.”' },
      { say: 'Let’s put it all together. You ask 저기요, 강남역에 어떻게 가요? He says 지하철로 가세요. 2호선으로 갈아타세요. Then 3번 출구로 나가세요.' },
      { speak: { text: '얼마나 걸려요?', say: 'eolmana geollyeoyo · uhl-mah-nah guhl-lyuh-yoh', means: 'How long does it take?' } },
      { speak: { text: '걸어서 십 분 걸려요', say: 'georeoseo sip bun geollyeoyo · guh-ruh-suh ship boon guhl-lyuh-yoh', means: 'It takes ten minutes on foot' } },
      { speak: { text: '3번 출구로 나가세요', say: 'sam beon chulguro nagaseyo · sahm buhn chool-goo-roh nah-gah-seh-yoh', means: 'Go out through Exit 3' } },
      { speak: { text: '서울역까지 어떻게 가요?', say: 'seoullyeok-kkaji eotteoke gayo · suh-ool-lyuhk-kkah-jee uh-ttuh-keh gah-yoh', means: 'How do I get to Seoul Station?' } },
      {
        lab: {
          title: 'Station signs and a trip',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out signs from a subway station and a timetable card. Read them, then plan a trip.',
          steps: [
            {
              do: 'Pick up the sign that reads 입구',
              ask: 'What does it tell you?',
              replies: ['Transfer', 'Exit', 'Entrance'],
              right: 2,
              why: '입 is “in,” so 입구 is the entrance. Its partner is 출구, “exit,” where 출 means “out.”',
            },
            {
              do: 'Read the timetable card: 한 시간 삼십 분 걸려요',
              ask: 'How long is the trip?',
              replies: ['30 minutes', '1 hour 30 minutes', '3 hours'],
              right: 1,
              why: '한 시간 is one hour and 삼십 분 is thirty minutes. Together: one and a half hours, which can also be 한 시간 반.',
            },
            {
              do: 'A sign reads 환승 with an arrow to Line 4',
              ask: 'What should you do if you want Line 4?',
              replies: ['Follow it to transfer', 'Leave the station', 'Enter the station'],
              right: 0,
              why: '환승 is the transfer sign. You follow the arrow to the other line.',
            },
            { do: 'Ask Namgung about the trip: “서울역까지 얼마나 걸려요?”', see: 'She answers “지하철로 삼십 분 걸려요,” and she points to the sign: 3번 출구. You read it, you understood it, and you are on your way.' },
          ],
          record: 'Write one trip you could take, with start, end, means and time, in Korean.',
          after: 'From, to, how, how long, and the signs. That is a complete trip in Korean.',
        },
      },
      {
        solve: {
          title: 'How long in all?',
          prompt: 'The trip: 걸어서 십오 분 to the station, then 지하철로 사십 분. How many minutes in all?',
          answer: 55,
          tolerance: 0,
          unit: 'minutes',
          accept: ['55 minutes', '55분'],
          hints: [
            'Read the numbers: 십오 is 15 and 사십 is 40.',
            'Add them: 15 + 40.',
          ],
          solution: '십오 분 = 15 minutes (십 = 10, 오 = 5). 사십 분 = 40 minutes (사 = 4, 십 = 10). 15 + 40 = 55 minutes, which in Korean is 오십오 분.',
          after: 'In Korean that is 오십오 분. Fifty and five, both Sino numbers, because these are minutes.',
        },
      },
      {
        check: {
          ask: 'Which means “from the station to school”?',
          replies: ['학교에서 역까지', '역에서 학교까지', '역까지 학교에서'],
          right: 1,
          why: '에서 marks the start and 까지 marks the end: 역에서 학교까지.',
        },
      },
      {
        check: {
          ask: 'How do you say “It takes two hours”?',
          replies: ['두 시간 걸려요', '이 시간 걸려요', '두 분 걸려요'],
          right: 0,
          why: 'Hours of duration are native numbers with 시간: 두 시간. Minutes are Sino numbers with 분.',
        },
      },
      {
        check: {
          ask: 'Which sign tells you where to leave the station?',
          replies: ['환승', '입구', '출구'],
          right: 2,
          why: '출구 is the exit, and 출 means “out.” 입구 is the entrance and 환승 is the transfer.',
        },
      },
      { translate: { ask: 'Write in Korean (hangul or romanization): How long does it take?', accept: ['얼마나 걸려요', 'eolmana geollyeoyo', 'eolmana geolryeoyo'], hint: 'eolmana + the verb for “take time”' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): It takes thirty minutes', accept: ['삼십 분 걸려요', '삼십분 걸려요', 'samsip bun geollyeoyo', 'samsipbun geollyeoyo', 'samsip bun geolryeoyo'], hint: 'samsip + the minute counter + the verb for “take time”' } },
      {
        listen: {
          text: '3번 출구로 나가세요',
          ask: 'Which way out is she telling you?',
          replies: ['Exit 3', 'Platform 3', 'Line 3'],
          right: 0,
          why: '3번 출구 is “Exit 3,” and (으)로 나가세요 is “go out through.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'In your own words: how do you say where from, where to and how long? Write one full example.',
          example: '집에서 학교까지 지하철로 삼십 분 걸려요',
        },
      },
      { say: '축하해요! You finished KOR 104 and your first four Korean classes. You can read, greet, order, pay and find your way. KOR 201 brings the past tense.' },
    ],
    recap: [
      'A에서 B까지 is “from A to B.” (으)로 gives the means: 지하철로, 버스로, 택시로. 걸어서 is on foot.',
      '얼마나 걸려요? asks how long. Minutes are Sino with 분, hours of duration are native with 시간 (한 시간 반).',
      '세 시 is a clock time and 세 시간 is a duration.',
      '출구 is exit, 입구 is entrance and 환승 is transfer. 3번 출구로 나가세요 means “go out through Exit 3.”',
    ],
    words: [
      { term: '에서 … 까지 (eseo … kkaji)', means: 'from … to …', say: 'eh-suh … kkah-jee' },
      { term: '걸려요 (geollyeoyo)', means: 'it takes (time)', say: 'guhl-lyuh-yoh' },
      { term: '얼마나 (eolmana)', means: 'how long, how much', say: 'uhl-mah-nah' },
      { term: '분 (bun)', means: 'minute', say: 'boon' },
      { term: '시간 (sigan)', means: 'hour, duration', say: 'shee-gahn' },
      { term: '반 (ban)', means: 'half', say: 'bahn' },
      { term: '걸어서 (georeoseo)', means: 'on foot', say: 'guh-ruh-suh' },
      { term: '-(으)로 (-(eu)ro)', means: 'by (a means)', say: '(eu)-roh' },
      { term: '출구 (chulgu)', means: 'exit', say: 'chool-goo' },
      { term: '입구 (ipgu)', means: 'entrance', say: 'ip-goo' },
      { term: '환승 (hwanseung)', means: 'transfer', say: 'hwahn-seung' },
      { term: '번 (beon)', means: 'number (exit, bus)', say: 'buhn' },
    ],
    homework: {
      deed: 'Time three real trips and say each in Korean',
      how: 'Pick three trips you take (home to school, to a shop, to a friend). Check each time on a map app. For each, write a full sentence like 집에서 학교까지 버스로 이십 분 걸려요, then say it aloud. Add which Korean sign (출구, 입구, 환승) you might see on the way.',
    },
  },
];

export const EXAM = [
  {
    ask: 'You ask where the café is, and someone answers 은행 앞에 있어요. Where is the café?',
    replies: ['In front of the bank', 'Behind the bank', 'Inside the bank', 'Beside the bank'],
    right: 0,
    why: '앞 means front. 앞에 있어요 is “it is in front of.”',
  },
  {
    ask: 'Which sentence says the pharmacy is beside the station?',
    replies: ['약국은 역 뒤에 있어요', '약국은 역 옆에 있어요', '약국은 역 안에 있어요', '약국은 역 위에 있어요'],
    right: 1,
    why: '옆 is beside. 뒤 is behind, 안 is inside and 위 is above.',
  },
  {
    ask: 'Which tag completes 왼쪽__ 가세요, “Turn left”?',
    replies: ['로', '에서', '으로', '를'],
    right: 2,
    why: '쪽 ends in the consonant ㄱ, so it takes 으로: 왼쪽으로 가세요. A vowel or ㄹ would take 로.',
  },
  {
    ask: 'You hear 신호등에서 오른쪽으로 가세요. What should you do?',
    replies: ['Cross the street and go straight', 'Turn left at the light', 'Go straight past the light', 'Turn right at the traffic light'],
    right: 3,
    why: '신호등에서 is “at the traffic light,” and 오른쪽으로 가세요 is “turn right.”',
  },
  {
    ask: 'What is the polite verb for getting off the subway?',
    replies: ['내려요', '타요', '갈아타요', '가요'],
    right: 0,
    why: '내리다 becomes 내려요, “get off.” 타요 is ride and 갈아타요 is transfer.',
  },
  {
    ask: 'You are on Line 1 and need to change to Line 2. Which verb do you use?',
    replies: ['타요', '갈아타요', '내려요', '앉아요'],
    right: 1,
    why: '갈아타다 means to transfer: 2호선으로 갈아타요. 타요 is to ride, and 내려요 is to get off.',
  },
  {
    ask: 'How do you ask a taxi driver to stop here?',
    replies: ['여기서 타요', '여기 가고 싶어요', '여기서 세워 주세요', '여기서 갈아타요'],
    right: 2,
    why: '세워 주세요 means “please stop,” and 여기서 means here. The others mean ride, want to go or transfer.',
  },
  {
    ask: 'What does 집에서 학교까지 삼십 분 걸려요 mean?',
    replies: ['It takes three hours from school to home', 'I study at home for 30 minutes', 'The school is 30 won', 'It takes 30 minutes from home to school'],
    right: 3,
    why: '에서 is from, 까지 is to, and 삼십 분 걸려요 is “it takes 30 minutes.”',
  },
  {
    ask: 'Which means “one and a half hours”?',
    replies: ['한 시간 반', '두 시간 일', '한 분 반', '삼십 시간'],
    right: 0,
    why: '한 시간 is one hour, and 반 is half: 한 시간 반. Hours of duration use native numbers and 시간.',
  },
  {
    ask: 'A sign in the subway reads 출구. What is it?',
    replies: ['Entrance', 'Exit', 'Transfer', 'Restroom'],
    right: 1,
    why: '출구 is the exit, and 출 means “out.” The entrance is 입구, and 환승 is the transfer sign.',
  },
];
