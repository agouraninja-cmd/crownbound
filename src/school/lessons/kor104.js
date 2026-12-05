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
  {
    id: 'kor104-5',
    title: 'Practice: Floors, Landmarks and “Between”',
    minutes: 13,
    goals: [
      'Say where a place is with 맞은편, 사이 and floor numbers',
      'Check a location sentence for the four usual mistakes',
      'Ask and answer 몇 층이에요? in a building',
    ],
    steps: [
      {
        say: 'Welcome to unit 2: practice. You know the pieces from unit 1. Now you build longer sentences, and learn to check your own work.',
        board: {
          title: 'KOR 104 · Practice: places',
          lines: [
            '맞은편   across from, opposite',
            '사이   between',
            '층   floor of a building',
            '몇 층이에요?   Which floor is it?',
          ],
        },
      },
      {
        say: 'In unit 1 you said 은행은 편의점 옆에 있어요. Real directions use more landmarks. 맞은편 means “on the opposite side,” as across the street.',
      },
      {
        phrase: {
          text: '은행은 역 맞은편에 있어요',
          say: 'eunhaengeun yeok matgeunpyeone isseoyo · eun-hehng-eun yuhk maht-geun-pyuh-neh iss-uh-yoh',
          means: 'The bank is across from the station',
        },
      },
      {
        say: '사이 means “between.” Name the two landmarks joined by 하고, which means “and,” then add 사이에 있어요.',
        board: {
          title: 'Between two places',
          lines: [
            '약국은 은행하고 편의점 사이에 있어요.',
            '→ The pharmacy is between the bank and the store.',
            '하고 = and (the same after any letter)',
            '사이에 = between (에 again)',
          ],
        },
      },
      {
        say: '하고 does not change after a vowel or a consonant, so 은행하고 and 역하고 are both fine. That makes it easier than 와/과, which does change.',
      },
      {
        phrase: {
          text: '약국은 은행하고 편의점 사이에 있어요',
          say: 'yahk-goo-geun eun-hehng-hah-goh pyuh-nee-juhm sah-ee-eh iss-uh-yoh',
          means: 'The pharmacy is between the bank and the store',
        },
      },
      {
        say: 'Now floors. Many Korean shops stack up inside one tall building, so you hear floors all day. 층 means floor, and it takes Sino numbers: 일 층, 이 층, 삼 층.',
        board: {
          title: 'Floors: Sino number + 층',
          lines: [
            '1층 일 층   2층 이 층   3층 삼 층',
            '지하 1층 지하 일 층   first floor below ground',
            '몇 층이에요?   Which floor is it?',
            '삼 층이에요.   It is the third floor.',
          ],
        },
      },
      {
        say: 'To say something is on a floor, use 에 as always: 약국은 이 층에 있어요. And you can ask 몇 층에 있어요? to ask which floor it is on.',
      },
      {
        phrase: {
          text: '화장실은 몇 층에 있어요?',
          say: 'hwajangsireun myeot cheunge isseoyo · hwah-jahng-sheel-eun myuht cheung-eh iss-uh-yoh',
          means: 'Which floor is the restroom on?',
        },
      },
      {
        say: 'Two words for getting up and down: 엘리베이터 is the elevator, and 계단 is the stairs. 건물 means building. 엘리베이터는 저기에 있어요.',
      },
      {
        phrase: {
          text: '엘리베이터는 저기에 있어요',
          say: 'ellibeiteoneun jeogie isseoyo · el-lee-beh-ee-tuh-neun juh-gee-eh iss-uh-yoh',
          means: 'The elevator is over there',
        },
      },
      {
        say: 'Here is a four-point check for any location sentence. Run it before you speak, and run it on anything you write.',
        board: {
          title: 'Check your sentence',
          lines: [
            '1. A landmark first: 역, 은행, 건물',
            '2. A position word: 앞, 옆, 사이, 맞은편',
            '3. 에, not 에서, before 있어요',
            '4. A floor takes a Sino number: 삼 층',
          ],
        },
      },
      {
        say: 'The most common mistake is 에서 with 있어요. 에서 goes with actions, like 여기서 먹어요, “I eat here.” Being somewhere is 있어요, and that takes 에.',
      },
      {
        say: 'Second mistake: a native number for a floor. It is 삼 층, not 세 층. Native numbers count things, as in KOR 103, but a floor is named, not counted.',
      },
      {
        say: 'Short answers are fine too. If a friend asks 어디에 있어요? you can answer 역 앞에요. The 요 alone keeps it polite, so you can skip the verb.',
      },
      {
        lab: {
          title: 'A model shopping building',
          at: 0,
          intro: 'Come to the demonstration table. I built a three-floor model of a shopping building and a street around it. You will place things with words.',
          steps: [
            {
              do: 'Put the toy pharmacy on the model’s third floor',
              ask: 'Which sentence says so?',
              replies: ['약국은 이 층에 있어요', '약국은 삼 층에 있어요', '약국은 사 층에 있어요'],
              right: 1,
              why: '삼 is three, so 삼 층 is the third floor. 이 층 is the second and 사 층 would be the fourth.',
            },
            {
              do: 'Set the toy café between the bank and the store',
              ask: 'Which sentence says that?',
              replies: ['카페는 은행하고 편의점 사이에 있어요', '카페는 은행하고 편의점 맞은편에 있어요', '카페는 은행에서 편의점 사이에 있어요'],
              right: 0,
              why: '하고 joins the two landmarks, and 사이에 means between. The second would put it across the street, and 에서 is for actions.',
            },
            {
              do: 'Namgung writes a sentence for you to check: 약국은 삼 층에서 있어요',
              ask: 'What is wrong with it?',
              replies: ['삼 층 should be 세 층', '에서 should be 에', '약국은 should be 약국이'],
              right: 1,
              why: 'Being somewhere takes 에, so 삼 층에 있어요. 삼 is right for a floor, and 은 and 이 both work as the topic tag.',
            },
            {
              do: 'Slide the toy bank across the street from the station',
              see: 'You place it on the far side of the model road. You say “은행은 역 맞은편에 있어요,” and Namgung nods. Across the street is 맞은편, whatever the building.',
            },
          ],
          record: 'Draw a small street plan and label three places with 맞은편, 사이 or a floor.',
          after: 'Landmark, position word, 에 있어요. Run the four-point check, and your sentences hold up.',
        },
      },
      {
        speak: {
          text: '은행은 역 맞은편에 있어요',
          say: 'eunhaengeun yeok matgeunpyeone isseoyo · eun-hehng-eun yuhk maht-geun-pyuh-neh iss-uh-yoh',
          means: 'The bank is across from the station',
        },
      },
      {
        speak: {
          text: '화장실은 몇 층에 있어요?',
          say: 'hwajangsireun myeot cheunge isseoyo · hwah-jahng-sheel-eun myuht cheung-eh iss-uh-yoh',
          means: 'Which floor is the restroom on?',
        },
      },
      {
        speak: {
          text: '약국은 삼 층에 있어요',
          say: 'yakgugeun sam cheunge isseoyo · yahk-goo-geun sahm cheung-eh iss-uh-yoh',
          means: 'The pharmacy is on the third floor',
        },
      },
      {
        solve: {
          title: 'How many floors up?',
          prompt: 'You stand on 지하 일 층, the first floor below ground. The pharmacy is on 사 층. There is no floor zero, so 일 층 is next above you. How many floors do you go up?',
          answer: 4,
          tolerance: 0,
          unit: 'floors',
          accept: ['4 floors', '네 층'],
          hints: [
            'Count from where you stand: the first step up takes you to 일 층.',
            'Then 이 층, then 삼 층, then 사 층.',
          ],
          solution: 'From 지하 일 층 you go up to 일 층 (1), 이 층 (2), 삼 층 (3) and 사 층 (4). Four floors up, because there is no floor zero.',
          after: 'Four floors up. In Korean: 사 층까지 올라가요.',
        },
      },
      {
        check: {
          ask: 'Which sentence is correct for “The restroom is on the second floor”?',
          replies: ['화장실은 이 층에서 있어요', '화장실은 두 층에 있어요', '화장실은 이 층에 있어요'],
          right: 2,
          why: 'A floor takes a Sino number, 이 층, and being somewhere takes 에. 에서 is for actions, and 두 is a native number.',
        },
      },
      {
        check: {
          ask: 'Someone says 은행은 역하고 편의점 사이에 있어요. Where is the bank?',
          replies: [
            'Between the station and the store',
            'Across from the station',
            'Behind the store',
          ],
          right: 0,
          why: '사이에 means between, and 하고 joins the two landmarks. Across the street would be 맞은편.',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): The pharmacy is on the third floor',
          accept: [
            '약국은 삼 층에 있어요',
            '약국은 3층에 있어요',
            '약국이 삼 층에 있어요',
            '약국이 3층에 있어요',
            'yakgugeun sam cheunge isseoyo',
            'yakgugeun samcheunge isseoyo',
            'yakgugi samcheunge isseoyo',
          ],
          hint: 'yakguk + sam cheung + the place tag + isseoyo',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): The bank is across from the station',
          accept: [
            '은행은 역 맞은편에 있어요',
            '은행이 역 맞은편에 있어요',
            'eunhaengeun yeok matgeunpyeone isseoyo',
            'eunhaengi yeok matgeunpyeone isseoyo',
          ],
          hint: 'eunhaeng + yeok + matgeunpyeon + the place tag + isseoyo',
        },
      },
      {
        listen: {
          text: '은행하고 편의점 사이에 있어요',
          ask: 'You asked where the café is. What did she say?',
          replies: [
            'It is across from the bank',
            'It is between the bank and the store',
            'It is behind the store',
          ],
          right: 1,
          why: '하고 joins the bank and the store, and 사이에 means between. 맞은편 would be across.',
        },
      },
      {
        pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.',
      },
      {
        note: {
          prompt: 'Write three sentences about places near you: one with 맞은편, one with 사이, one with a floor.',
          example: '우리 집은 은행 맞은편에 있어요',
        },
      },
      {
        say: 'Good work. A sentence that passes the four-point check will almost always be understood. Next time we practice whole routes.',
      },
    ],
    recap: [
      '맞은편 is across from, and 은행하고 편의점 사이에 is between the bank and the store.',
      '층 takes Sino numbers: 일 층, 이 층, 삼 층. 지하 일 층 is the first floor below ground, and 몇 층? asks which floor.',
      'Being somewhere is 에 있어요. Never 에서 with 있어요, since 에서 is for actions.',
      'Check any sentence in four steps: landmark, position word, 에, and a Sino number for the floor.',
    ],
    words: [
      {
        term: '맞은편 (matgeunpyeon)',
        means: 'across from, opposite',
        say: 'maht-geun-pyuhn',
      },
      {
        term: '사이 (sai)',
        means: 'between',
        say: 'sah-ee',
      },
      {
        term: '하고 (hago)',
        means: 'and (joins nouns)',
        say: 'hah-goh',
      },
      {
        term: '층 (cheung)',
        means: 'floor of a building',
        say: 'cheung',
      },
      {
        term: '몇 층 (myeot cheung)',
        means: 'which floor',
        say: 'myuht cheung',
      },
      {
        term: '지하 (jiha)',
        means: 'below ground, basement',
        say: 'jee-hah',
      },
      {
        term: '엘리베이터 (ellibeiteo)',
        means: 'elevator',
        say: 'el-lee-beh-ee-tuh',
      },
      {
        term: '계단 (gyedan)',
        means: 'stairs',
        say: 'gyeh-dahn',
      },
      {
        term: '건물 (geonmul)',
        means: 'building',
        say: 'guhn-mool',
      },
    ],
    homework: {
      deed: 'Map your street or building in Korean with floors and landmarks',
      how: '1. Draw a simple map of your street, school or apartment building on paper. 2. Write six Korean sentences about it: two with 맞은편, two with 사이 and two with a floor and 층. 3. Run the four-point check on each one and fix any mistake. 4. Read them aloud, record yourself on your phone, and keep the page and the recording.',
    },
  },
  {
    id: 'kor104-6',
    title: 'Practice: Routes with Turns and Stops',
    minutes: 14,
    goals: [
      'Give a route of three or four steps in the right order',
      'Use 사거리, 골목, 지나가세요 and 번째 in directions',
      'Repeat a route back to check you heard it right',
    ],
    steps: [
      {
        say: 'In unit 1 you gave directions with one turn. Real routes have three or four steps, so today you put them in order and say where to stop.',
        board: {
          title: 'KOR 104 · Practice: routes',
          lines: [
            '사거리   four-way intersection',
            '골목   alley, small side street',
            '건너편   the opposite side',
            '지나가세요   please go past',
          ],
        },
      },
      {
        say: 'Order words keep a long route clear. 먼저 is “first,” 그다음에 is “after that,” and 마지막으로 is “finally.” You do not need them every time, but they help.',
        board: {
          title: 'A route in order',
          lines: [
            '먼저 쭉 가세요.   First, go straight on.',
            '그다음에 사거리에서 오른쪽으로 가세요.',
            '→ Then turn right at the intersection.',
            '마지막으로 골목에서 왼쪽이에요.   Finally, left.',
          ],
        },
      },
      {
        phrase: {
          text: '먼저 쭉 가세요',
          say: 'meonjeo jjuk gaseyo · muhn-juh jjook gah-seh-yoh',
          means: 'First, go straight on',
        },
      },
      {
        say: '사거리 is a four-way intersection: 거리 is street and 사 is four. A three-way T-junction is 삼거리, because 삼 is three. You will hear both all the time.',
      },
      {
        phrase: {
          text: '사거리에서 왼쪽으로 가세요',
          say: 'sageorieseo oenjjogeuro gaseyo · sah-guh-ree-eh-suh wen-jjoh-geu-roh gah-seh-yoh',
          means: 'At the intersection, turn left',
        },
      },
      {
        say: '골목 is a small side street or alley, and many addresses are down one. 번째 makes an order: 첫 번째, 두 번째, 세 번째. So 두 번째 골목 is the second alley.',
        board: {
          title: 'Counting turnings',
          lines: [
            '첫 번째 골목   the first alley',
            '두 번째 골목   the second alley',
            '세 번째 골목   the third alley',
            '두 번째 골목에서 오른쪽으로 가세요.',
          ],
        },
      },
      {
        phrase: {
          text: '두 번째 골목에서 오른쪽으로 가세요',
          say: 'doo buhn-jjeh gohl-moh-geh-suh oh-reun-jjoh-geu-roh gah-seh-yoh',
          means: 'In the second alley, turn right',
        },
      },
      {
        say: 'To say where to stop, use 까지, “until.” 사거리까지 쭉 가세요 means “Go straight until the intersection.” 쭉 with 까지 is a very handy pair.',
      },
      {
        say: '지나가세요 means “go past.” The thing you pass takes 을 or 를: 편의점을 지나가세요, “Go past the convenience store.” It is a good landmark word.',
      },
      {
        phrase: {
          text: '편의점을 지나가세요',
          say: 'pyeonuijeomeul jinagaseyo · pyuh-nee-juh-meul jee-nah-gah-seh-yoh',
          means: 'Go past the convenience store',
        },
      },
      {
        say: '건너편 is “the other side,” used almost like 맞은편. For distance, 미터 is meter, said with a Sino number, and 쯤 means “about.”',
        board: {
          title: 'How far?',
          lines: [
            '백 미터   100 meters',
            '이백 미터   200 meters',
            '백 미터쯤 가세요.   Go about 100 meters.',
            '쯤 = about',
          ],
        },
      },
      {
        phrase: {
          text: '백 미터쯤 가세요',
          say: 'baek miteojjeum gaseyo · behk mee-tuh-jjeum gah-seh-yoh',
          means: 'Go about 100 meters',
        },
      },
      {
        say: 'You can give a distance together with a turn: 백 미터쯤 가세요, 그다음에 왼쪽이에요. Guessing meters is risky, so “about” keeps you honest.',
      },
      {
        say: 'Two mistakes to catch. First, 으로 or 로: 사거리 ends in a vowel, so 사거리로. 오른쪽 ends in a consonant, so 오른쪽으로. A ㄹ ending takes 로 too.',
      },
      {
        say: 'Second, tell them where each step happens with 에서: 사거리에서, 골목에서. Without it a long route sounds like a list of turns with no places to turn.',
      },
      {
        say: 'Last, check what you heard. Say the steps back in order and ask 맞아요? “Is that right?” Every good traveler does this, in any language.',
      },
      {
        lab: {
          title: 'Jihoon’s street of blocks',
          at: 1,
          intro: 'Back at the letter blocks. Jihoon laid them out as a street map with intersections and alleys. He will give you a route, and you follow it.',
          steps: [
            {
              do: 'Jihoon says: 쭉 가세요. 사거리에서 오른쪽으로 가세요. 두 번째 골목에서 왼쪽으로 가세요.',
              ask: 'Where do you turn left?',
              replies: ['At the intersection', 'In the second alley', 'At the station'],
              right: 1,
              why: '두 번째 골목 is the second alley, and 왼쪽으로 가세요 is turn left. The right turn was at the intersection.',
            },
            {
              do: 'He asks you to repeat the route back to him',
              see: 'You say the steps in order and finish with 맞아요? Jihoon grins and says 네, 맞아요! He moves his piece the same way you did, so you both heard the same route.',
            },
            {
              do: 'He holds up a block with three roads meeting',
              ask: 'What do you call that kind of junction?',
              replies: ['사거리', '삼거리', '골목'],
              right: 1,
              why: '삼 is three, so 삼거리 is a three-way junction. 사거리 has four ways, and 골목 is an alley.',
            },
            {
              do: 'He points at the gap in 편의점__ 지나가세요',
              ask: 'Which tag goes there?',
              replies: ['에', '을', '으로'],
              right: 1,
              why: '편의점 ends in a consonant and is the thing you pass, so it takes 을: 편의점을 지나가세요.',
            },
          ],
          record: 'Write one route from your door to a shop in four steps, with at least one order word.',
          after: 'You gave it in order and you checked it. That is what a good guide does.',
        },
      },
      {
        speak: {
          text: '사거리까지 쭉 가세요',
          say: 'sageorikkaji jjuk gaseyo · sah-guh-ree-kkah-jee jjook gah-seh-yoh',
          means: 'Go straight until the intersection',
        },
      },
      {
        speak: {
          text: '편의점을 지나가세요',
          say: 'pyeonuijeomeul jinagaseyo · pyuh-nee-juh-meul jee-nah-gah-seh-yoh',
          means: 'Go past the convenience store',
        },
      },
      {
        speak: {
          text: '그다음에 왼쪽으로 가세요',
          say: 'geudaeume oenjjogeuro gaseyo · geu-dah-eu-meh wen-jjoh-geu-roh gah-seh-yoh',
          means: 'Then turn left',
        },
      },
      {
        solve: {
          title: 'How far in all?',
          prompt: '쭉 백 미터 가세요. 사거리에서 오른쪽으로 이백 미터 가세요. 그다음에 왼쪽으로 오십 미터 가세요. How many meters in all?',
          answer: 350,
          tolerance: 0,
          unit: 'meters',
          accept: ['350m', '350 m', '삼백오십 미터'],
          hints: [
            'Read the numbers: 백 is 100, 이백 is 200 and 오십 is 50.',
            'Add the three legs: 100 + 200 + 50.',
          ],
          solution: '백 = 100, 이백 = 200 and 오십 = 50. 100 + 200 + 50 = 350 meters, which in Korean is 삼백오십 미터.',
          after: 'Three hundred fifty meters. Say it: 삼백오십 미터.',
        },
      },
      {
        check: {
          ask: 'Which tag completes 오른쪽__ 가세요, “Turn right”?',
          replies: ['로', '으로', '에서'],
          right: 1,
          why: '오른쪽 ends in the consonant ㄱ, so it takes 으로. 사거리 ends in a vowel, so it would take 로.',
        },
      },
      {
        check: {
          ask: 'What does 두 번째 골목에서 왼쪽으로 가세요 tell you to do?',
          replies: [
            'Turn left in the second alley',
            'Turn left in the first alley',
            'Turn right in the second alley',
          ],
          right: 0,
          why: '두 번째 is second and 골목 is alley, and 왼쪽으로 가세요 is turn left.',
        },
      },
      {
        check: {
          ask: 'Which means “Go straight until the intersection”?',
          replies: ['사거리를 쭉 가세요', '사거리까지 쭉 가세요', '사거리에서 쭉 가세요'],
          right: 1,
          why: '까지 means until, so it marks where you stop. 에서 would put the walking at the intersection.',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): Go straight until the intersection',
          accept: [
            '사거리까지 쭉 가세요',
            '사거리까지 똑바로 가세요',
            'sageorikkaji jjuk gaseyo',
            'sageorikkaji juk gaseyo',
            'sageorikkaji ttokbaro gaseyo',
          ],
          hint: 'sageori + the word for until + jjuk gaseyo',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): In the second alley, turn left',
          accept: [
            '두 번째 골목에서 왼쪽으로 가세요',
            '두번째 골목에서 왼쪽으로 가세요',
            'du beonjjae golmogeseo oenjjogeuro gaseyo',
            'du beonjae golmogeseo oenjogeuro gaseyo',
            'dubeonjjae golmogeseo oenjjogeuro gaseyo',
          ],
          hint: 'du beonjjae + golmok + the place tag + oenjjok + the direction ending',
        },
      },
      {
        listen: {
          text: '사거리에서 오른쪽으로 가세요',
          ask: 'Where does she tell you to turn right?',
          replies: ['At the intersection', 'At the traffic light', 'At the station'],
          right: 0,
          why: '사거리 is the four-way intersection, and 에서 marks where you are. 신호등 would be the traffic light.',
        },
      },
      {
        pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.',
      },
      {
        note: {
          prompt: 'In your own words: how do you put a route in order, and how do you check you heard it right?',
          example: '먼저, 그다음에, 마지막으로 and then 맞아요?',
        },
      },
      {
        say: 'You can now give and check a real route. In the next lesson we put those routes on a train.',
      },
    ],
    recap: [
      '먼저, 그다음에 and 마지막으로 put a route in order. 에서 says where each step happens, and 까지 says where to stop.',
      '사거리 is a four-way intersection, 삼거리 is a T-junction, 골목 is an alley, and 두 번째 골목 is the second alley.',
      '편의점을 지나가세요 means go past the store, and 백 미터쯤 is about 100 meters.',
      'Say the route back and ask 맞아요? That is how you catch a mistake before you walk.',
    ],
    words: [
      {
        term: '사거리 (sageori)',
        means: 'four-way intersection',
        say: 'sah-guh-ree',
      },
      {
        term: '삼거리 (samgeori)',
        means: 'three-way junction',
        say: 'sahm-guh-ree',
      },
      {
        term: '골목 (golmok)',
        means: 'alley, side street',
        say: 'gohl-mohk',
      },
      {
        term: '건너편 (geonneopyeon)',
        means: 'the other side',
        say: 'guhn-nuh-pyuhn',
      },
      {
        term: '지나가세요 (jinagaseyo)',
        means: 'please go past',
        say: 'jee-nah-gah-seh-yoh',
      },
      {
        term: '먼저 (meonjeo)',
        means: 'first',
        say: 'muhn-juh',
      },
      {
        term: '그다음에 (geudaeume)',
        means: 'after that, then',
        say: 'geu-dah-eu-meh',
      },
      {
        term: '번째 (beonjjae)',
        means: 'order counter (second, third)',
        say: 'buhn-jjeh',
      },
      {
        term: '미터 (miteo)',
        means: 'meter',
        say: 'mee-tuh',
      },
      {
        term: '쯤 (jjeum)',
        means: 'about',
        say: 'jjeum',
      },
    ],
    homework: {
      deed: 'Write and test a four-step Korean route to a real place',
      how: '1. Pick a place near you and a starting point, such as your door. 2. Write the route in Korean in four steps, using at least two order words, one 사거리 or 골목, and one 지나가세요. 3. Measure the distance on a map app and write it as 백 미터쯤 or similar. 4. Hand the page to a friend and see if they can follow it on a map, then fix anything that confused them.',
      link: 'https://map.kakao.com',
    },
  },
  {
    id: 'kor104-7',
    title: 'Practice: Lines, Stops, Cards and Fares',
    minutes: 14,
    goals: [
      'Choose the right train using line number and direction',
      'Count stops and say where you get off',
      'Use the verbs and tags for subway, bus and taxi without mixing them up',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the verbs for transit. Practice is choosing the right train and counting stops, so you step off where you meant to.',
        board: {
          title: 'KOR 104 · Practice: transit',
          lines: [
            '호선   line number (2호선 = Line 2)',
            '방면   direction, heading toward',
            '정거장   a stop, to be counted',
            '교통카드   transit card',
          ],
        },
      },
      {
        say: 'Lines have numbers and Sino numbers go before 호선: 일 호선, 이 호선, 삼 호선. On a map you see 1호선, 2호선, and each line has its own color.',
      },
      {
        say: 'A platform sign says 강남 방면. 방면 means “heading toward,” so that train goes toward Gangnam. Always check which side you are on before you board.',
      },
      {
        say: 'Line 2 in Seoul is a circle. Its two directions are named 내선 and 외선, “inner” and “outer.” They go round the same loop in opposite ways.',
      },
      {
        phrase: {
          text: '이거 강남 가요?',
          say: 'igeo gangnam gayo · ee-guh gahng-nahm gah-yoh',
          means: 'Does this one go to Gangnam?',
        },
      },
      {
        say: 'Notice there is no tag after the place. 강남 가요 is how people really say “goes to Gangnam.” Adding 에 is also right: 강남에 가요.',
        board: {
          title: 'Counting stops',
          lines: [
            '몇 정거장 가요?   How many stops?',
            '다섯 정거장 가요.   Five stops.',
            '다음 역   next station',
            '이번 역   this station',
          ],
        },
      },
      {
        phrase: {
          text: '몇 정거장 가요?',
          say: 'myeot jeonggeojang gayo · myuht juhng-guh-jahng gah-yoh',
          means: 'How many stops is it?',
        },
      },
      {
        say: 'Count stops with native numbers and 정거장: 세 정거장, 다섯 정거장. 다음 역에서 내려요 means “I get off at the next station.”',
      },
      {
        phrase: {
          text: '다음 역에서 내려요',
          say: 'daeum yeogeseo naeryeoyo · dah-eum yuh-geh-suh neh-ryuh-yoh',
          means: 'I get off at the next station',
        },
      },
      {
        say: 'In the train you may hear 이번 역은 강남역입니다, “This station is Gangnam.” That formal -입니다 comes in KOR 302, so for now you only need to recognize it.',
      },
      {
        say: 'For buses, 이 버스 시청 가요? asks if a bus goes to City Hall. Bus numbers are Sino and often said digit by digit, so ask again if unsure.',
      },
      {
        say: 'A transit card, 교통카드, saves coins and time. T-money (티머니) is the best-known one. Tap it when you board, and tap again when you get off a bus.',
        board: {
          title: 'Mixing up verbs and tags',
          lines: [
            '지하철을 타요   I ride the subway',
            '지하철로 가요   I go by subway',
            '강남역에서 내려요   I get off at Gangnam',
            '카드 돼요?   Can I pay by card?',
          ],
        },
      },
      {
        phrase: {
          text: '2호선으로 갈아타요',
          say: 'i hoseoneuro garatayo · ee hoh-suh-neu-roh gah-rah-tah-yoh',
          means: 'I transfer to Line 2',
        },
      },
      {
        say: 'Two mistakes to avoid. Riding takes 을/를 (지하철을 타요). Getting off takes 에서 (강남역에서 내려요); 에 alone is less standard.',
      },
      {
        say: 'In a taxi, 카드 돼요? asks if you can pay by card. 돼요 comes from 되다, “to be OK,” and you can ask 현금 돼요? for cash. Say it before you get in.',
      },
      {
        phrase: {
          text: '카드 돼요?',
          say: 'kadeu dwaeyo · kah-deu dweh-yoh',
          means: 'Can I pay by card?',
        },
      },
      {
        say: 'Before you ride, run four checks in your head: which line, which direction, how many stops, which exit. Four questions, and you will rarely go wrong.',
        board: {
          title: 'Four checks before you ride',
          lines: [
            '1. 몇 호선이에요?   Which line?',
            '2. 어느 방면이에요?   Which direction?',
            '3. 몇 정거장이에요?   How many stops?',
            '4. 몇 번 출구예요?   Which exit?',
          ],
        },
      },
      {
        lab: {
          title: 'A subway map and a platform sign',
          at: 0,
          intro: 'Come to the demonstration table. I have a route map of a small subway and a platform sign. You will read them and choose your train.',
          steps: [
            {
              do: 'Read the platform sign: 강남 방면',
              ask: 'Where is that train heading?',
              replies: ['Toward Gangnam', 'Away from Gangnam', 'It terminates here'],
              right: 0,
              why: '방면 means heading toward, so 강남 방면 is the train toward Gangnam.',
            },
            {
              do: 'You are at stop 2 and want stop 6 on the same line',
              ask: 'How do you ask how many stops?',
              replies: ['몇 정거장 가요?', '몇 층이에요?', '몇 번 출구예요?'],
              right: 0,
              why: '몇 정거장 가요? asks how many stops. 몇 층 is which floor, and 몇 번 출구 is which exit.',
            },
            {
              do: 'Namgung says: 지하철 ___ 타요. Which tag fills the gap?',
              ask: 'Which tag goes in the gap for “I ride the subway”?',
              replies: ['에', '을', '에서'],
              right: 1,
              why: 'Riding takes 을/를: 지하철을 타요. For “by subway” you would use 로 instead.',
            },
            {
              do: 'Tap the toy card on the reader',
              see: 'The little gate opens with a beep. Namgung says “Tap again when you get off a bus, and read the rules for transfers; they change over the years.”',
            },
          ],
          record: 'Write the four checks from the board and answer them for a trip you could take.',
          after: 'Line, direction, stops, exit. A traveler who checks those four seldom ends up in the wrong place.',
        },
      },
      {
        speak: {
          text: '몇 정거장 가요?',
          say: 'myeot jeonggeojang gayo · myuht juhng-guh-jahng gah-yoh',
          means: 'How many stops is it?',
        },
      },
      {
        speak: {
          text: '다음 역에서 내려요',
          say: 'daeum yeogeseo naeryeoyo · dah-eum yuh-geh-suh neh-ryuh-yoh',
          means: 'I get off at the next station',
        },
      },
      {
        speak: {
          text: '카드 돼요?',
          say: 'kadeu dwaeyo · kah-deu dweh-yoh',
          means: 'Can I pay by card?',
        },
      },
      {
        solve: {
          title: 'Count the stops',
          prompt: 'You board at stop 4 on Line 2 and get off at stop 11 on the same line. How many stops do you ride? Answer with a number.',
          answer: 7,
          tolerance: 0,
          unit: 'stops',
          accept: ['7 stops', '일곱', '일곱 정거장'],
          hints: [
            'You do not count the stop you board at, only the ones you arrive at.',
            'Count from 4 to 11: 11 − 4.',
          ],
          solution: 'You ride from stop 4 to stop 11. 11 − 4 = 7, so you ride seven stops. In Korean: 일곱 정거장 가요.',
          after: 'Seven stops: 일곱 정거장.',
        },
      },
      {
        check: {
          ask: 'Which sentence means “I get off at Gangnam Station”?',
          replies: ['강남역을 내려요', '강남역에서 내려요', '강남역으로 타요'],
          right: 1,
          why: 'Getting off takes 에서: 강남역에서 내려요. 을 is for riding the vehicle, not for the place you leave it.',
        },
      },
      {
        check: {
          ask: 'Which question asks how many stops it is?',
          replies: ['몇 정거장 가요?', '몇 호선이에요?', '몇 시예요?'],
          right: 0,
          why: '몇 정거장 asks how many stops. 몇 호선 asks which line and 몇 시 asks what time it is.',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): How many stops is it?',
          accept: ['몇 정거장 가요', '몇 정거장이에요', 'myeot jeonggeojang gayo', 'myeot jeonggeojangieyo'],
          hint: 'myeot + jeonggeojang + the verb for go',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): I get off at the next station',
          accept: ['다음 역에서 내려요', 'daeum yeogeseo naeryeoyo', 'daeumyeogeseo naeryeoyo'],
          hint: 'daeum yeok + the place tag for actions + naeryeoyo',
        },
      },
      {
        listen: {
          text: '2호선으로 갈아타요',
          ask: 'What does she say she will do?',
          replies: ['Get off at Line 2', 'Transfer to Line 2', 'Ride Line 2 to the end'],
          right: 1,
          why: '갈아타요 is transfer, and 2호선으로 is toward Line 2. Getting off would be 내려요.',
        },
      },
      {
        pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.',
      },
      {
        note: {
          prompt: 'Write the four checks you will run before you ride, in your own words.',
          example: '몇 호선, 어느 방면, 몇 정거장, 몇 번 출구',
        },
      },
      {
        say: 'Now you can pick a train and count the stops. Next, time: leaving, arriving, and catching the last train.',
      },
    ],
    recap: [
      '호선 is the line and 방면 is the direction. Check both on the platform sign before you board.',
      '몇 정거장 가요? asks how many stops. 다음 역에서 내려요 means you get off at the next station.',
      'Riding takes 을/를 (지하철을 타요), getting off takes 에서, and 로 gives the means (지하철로).',
      '카드 돼요? and 현금 돼요? ask whether you can pay by card or cash.',
    ],
    words: [
      {
        term: '호선 (hoseon)',
        means: 'line (subway line number)',
        say: 'hoh-suhn',
      },
      {
        term: '방면 (bangmyeon)',
        means: 'heading toward',
        say: 'bahng-myuhn',
      },
      {
        term: '정거장 (jeonggeojang)',
        means: 'stop (counted)',
        say: 'juhng-guh-jahng',
      },
      {
        term: '다음 (daeum)',
        means: 'next',
        say: 'dah-eum',
      },
      {
        term: '이번 (ibeon)',
        means: 'this (one, time)',
        say: 'ee-buhn',
      },
      {
        term: '어느 (eoneu)',
        means: 'which',
        say: 'uh-neu',
      },
      {
        term: '교통카드 (gyotongkadeu)',
        means: 'transit card',
        say: 'gyoh-tohng-kah-deu',
      },
      {
        term: '현금 (hyeongeum)',
        means: 'cash',
        say: 'hyuhn-geum',
      },
      {
        term: '돼요 (dwaeyo)',
        means: 'it is OK, it works',
        say: 'dweh-yoh',
      },
    ],
    homework: {
      deed: 'Plan a Seoul subway trip with line, direction, stops and exit',
      how: '1. Open a Seoul transit map or a map app and choose two stations. 2. Write down the line number, the direction (방면), how many stops and the exit number for your destination. 3. Write five Korean sentences about the trip, with 호선, 정거장, 에서 내려요 and 카드 돼요?. 4. Say them aloud, then keep the page.',
      link: 'https://www.seoulmetro.co.kr',
    },
  },
  {
    id: 'kor104-8',
    title: 'Practice: Times, Departures and Last Trains',
    minutes: 14,
    goals: [
      'Say when you leave and arrive with 시 and 분',
      'Ask about the first and last train',
      'Work out a leaving time from how long a trip takes',
    ],
    steps: [
      {
        say: 'You can say how long a trip takes. Now you say when: when you leave, when you arrive, and when the last train goes. Time is where most travelers slip.',
        board: {
          title: 'KOR 104 · Practice: times',
          lines: [
            '출발   leaving, departure',
            '도착   arriving, arrival',
            '첫차   first train or bus',
            '막차   last train or bus',
          ],
        },
      },
      {
        say: '출발해요 means “I leave” and 도착해요 means “I arrive.” They are 하다 verbs, so they work like 공부해요. 몇 시에 출발해요? is “What time do you leave?”',
      },
      {
        say: 'Clock times take native numbers for the hour and Sino numbers for the minutes. 아홉 시 십 분 is 9:10. Add 에 to say “at”: 아홉 시 십 분에 출발해요.',
        board: {
          title: 'Clock times',
          lines: [
            '9:00   아홉 시',
            '9:10   아홉 시 십 분',
            '아홉 시에 출발해요.   I leave at nine.',
            '열 시 이십 분에 도착해요.   I arrive at 10:20.',
          ],
        },
      },
      {
        phrase: {
          text: '몇 시에 출발해요?',
          say: 'myeot sie chulbalhaeyo · myuht shee-eh chool-bahl-heh-yoh',
          means: 'What time do you leave?',
        },
      },
      {
        phrase: {
          text: '아홉 시에 출발해요',
          say: 'ahop sie chulbalhaeyo · ah-hohp shee-eh chool-bahl-heh-yoh',
          means: 'I leave at nine',
        },
      },
      {
        say: 'You can name am and pm: 오전 is morning and 오후 is afternoon. 오후 세 시 is 3 PM. People say them first, before the hour: 오전 아홉 시.',
      },
      {
        say: 'Remember the difference from unit 1: 세 시 is three o’clock and 세 시간 is three hours. When you say a time, 시 is the clock, and 시간 is the length.',
      },
      {
        say: 'Now the words that matter most when you travel late. 첫차 is the first train and 막차 is the last. 막차는 몇 시예요? is a very useful question.',
        board: {
          title: 'Last and first trains',
          lines: [
            '첫차는 몇 시예요?   When is the first train?',
            '막차는 몇 시예요?   When is the last train?',
            '막차 전에 도착해요.   I arrive before the last train.',
            '십 분 전   ten minutes before',
          ],
        },
      },
      {
        phrase: {
          text: '막차는 몇 시예요?',
          say: 'makchaneun myeot siyeyo · mahk-chah-neun myuht shee-yeh-yoh',
          means: 'What time is the last train?',
        },
      },
      {
        say: '전 means “before” and 후 means “after.” 십 분 전 is ten minutes before, and 십 분 후에 is in ten minutes. Use 후에 for when something will happen.',
      },
      {
        phrase: {
          text: '십 분 후에 출발해요',
          say: 'sip bun hue chulbalhaeyo · ship boon hoo-eh chool-bahl-heh-yoh',
          means: 'It leaves in ten minutes',
        },
      },
      {
        say: 'A train that leaves in a few minutes is worth running for. Say 곧 출발해요, “It leaves soon.” 곧 means soon, and you will hear it on every platform.',
      },
      {
        say: 'Mistake one: no 에 after words like 지금, 오늘 and 내일. You say 내일 아홉 시에 출발해요, not 내일에. The 에 goes on the clock time, not the day.',
      },
      {
        say: 'Mistake two: mixing Sino and native. Hours are native (아홉 시), minutes are Sino (십 분). 구 시 and 아홉 분 are both wrong. Say the numbers aloud to hear it.',
      },
      {
        say: 'To plan, work backward. Take the time you must arrive, subtract the trip, and then subtract your walk to the station. That is when you leave.',
        board: {
          title: 'Working backward',
          lines: [
            'Arrive: 9:00',
            'Trip by subway: 40 minutes',
            'Walk to the station: 20 minutes',
            'Leave: 9:00 − 60 minutes = 8:00',
          ],
        },
      },
      {
        lab: {
          title: 'A timetable card',
          at: 0,
          intro: 'Come to the demonstration table. I have a timetable card and a small brass clock. You will read times and plan a leaving time.',
          steps: [
            {
              do: 'Read the card: 열 시 이십 분에 도착해요',
              ask: 'When does the train arrive?',
              replies: ['10:20', '11:20', '10:02'],
              right: 0,
              why: '열 is ten (the hour, native) and 이십 is twenty (the minutes, Sino), so the time is 10:20.',
            },
            {
              do: 'Another line reads: 막차는 열두 시예요',
              ask: 'What does it tell you?',
              replies: [
                'The first train is at 12',
                'The last train is at 12',
                'The next train is in 12 minutes',
              ],
              right: 1,
              why: '막차 is the last train, and 열두 시 is twelve o’clock. 첫차 would be the first.',
            },
            {
              do: 'Arrive at 열 시. The trip is 삼십 분, the walk 십 분.',
              ask: 'When should you leave?',
              replies: ['9:00', '9:20', '9:30'],
              right: 1,
              why: '30 minutes plus 10 minutes is 40 minutes. 10:00 minus 40 minutes is 9:20, which is 아홉 시 이십 분.',
            },
            {
              do: 'Move the brass hands to 아홉 시 이십 분',
              see: 'The hands click into place. Namgung says “아홉 시 이십 분에 출발해요.” You say it back, and the card has a new line written on it.',
            },
          ],
          record: 'Write a leaving time for a trip you could take tomorrow, and say it in Korean.',
          after: 'Work backward from the time you must arrive. That one habit saves more trips than any phrase.',
        },
      },
      {
        speak: {
          text: '몇 시에 도착해요?',
          say: 'myeot sie dochakhaeyo · myuht shee-eh doh-chahk-heh-yoh',
          means: 'What time do you arrive?',
        },
      },
      {
        speak: {
          text: '막차는 몇 시예요?',
          say: 'makchaneun myeot siyeyo · mahk-chah-neun myuht shee-yeh-yoh',
          means: 'What time is the last train?',
        },
      },
      {
        speak: {
          text: '내일 아홉 시에 출발해요',
          say: 'naeil ahop sie chulbalhaeyo · neh-eel ah-hohp shee-eh chool-bahl-heh-yoh',
          means: 'I leave at nine tomorrow',
        },
      },
      {
        solve: {
          title: 'When do you leave?',
          prompt: 'You want to arrive at 9:00. The walk is 20 minutes and the subway 40 minutes. At what o’clock must you leave? Answer with the hour.',
          answer: 8,
          tolerance: 0,
          unit: 'o’clock',
          accept: ['8:00', '8시', '여덟 시', '8 o’clock'],
          hints: [
            'Add the walk and the ride: 20 + 40.',
            'That is 60 minutes, one hour. Subtract it from 9:00.',
          ],
          solution: '20 + 40 = 60 minutes, which is one hour. 9:00 minus one hour is 8:00, so you leave at 8:00. In Korean: 여덟 시에 출발해요.',
          after: 'Eight o’clock: 여덟 시.',
        },
      },
      {
        check: {
          ask: 'Which sentence is correct for “I arrive tomorrow at ten”?',
          replies: ['내일에 열 시에 도착해요', '내일 열 시에 도착해요', '내일 열 시간에 도착해요'],
          right: 1,
          why: 'No 에 after 내일, but 에 goes on the clock time: 열 시에. 시간 would mean ten hours.',
        },
      },
      {
        check: {
          ask: 'Which means “last train”?',
          replies: ['첫차', '막차', '다음 역'],
          right: 1,
          why: '막차 is the last train, and 첫차 is the first. 다음 역 is the next station.',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): What time is the last train?',
          accept: ['막차는 몇 시예요', '막차가 몇 시예요', 'makchaneun myeot siyeyo', 'makchaga myeot siyeyo'],
          hint: 'makcha + the topic tag + myeot si + the ending after a vowel',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): I leave at nine',
          accept: ['아홉 시에 출발해요', 'ahop sie chulbalhaeyo', 'ahobsie chulbalhaeyo'],
          hint: 'ahop si + the time tag + chulbalhaeyo',
        },
      },
      {
        listen: {
          text: '열 시 이십 분에 도착해요',
          ask: 'When does it arrive?',
          replies: ['At 10:20', 'At 12:10', 'At 10:02'],
          right: 0,
          why: '열 is ten for the hour, and 이십 분 is twenty minutes. So the arrival is 10:20.',
        },
      },
      {
        pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.',
      },
      {
        note: {
          prompt: 'Write the three words you will use most when planning a trip: leave, arrive and last train.',
          example: '출발, 도착, 막차',
        },
      },
      {
        say: 'That ends the practice unit. Next, unit 3: how people who work with this use it on the job.',
      },
    ],
    recap: [
      '출발해요 is I leave and 도착해요 is I arrive. 몇 시에 출발해요? asks what time.',
      'Hours are native numbers with 시, minutes are Sino numbers with 분: 아홉 시 십 분. 시간 is a length.',
      '막차는 몇 시예요? asks for the last train. 전 is before and 후에 is in a while.',
      'To plan a leaving time, work backward: arrival time minus the trip minus the walk. No 에 after 내일 or 오늘.',
    ],
    words: [
      {
        term: '출발 (chulbal)',
        means: 'leaving, departure',
        say: 'chool-bahl',
      },
      {
        term: '도착 (dochak)',
        means: 'arriving, arrival',
        say: 'doh-chahk',
      },
      {
        term: '첫차 (cheotcha)',
        means: 'first train or bus',
        say: 'chuht-chah',
      },
      {
        term: '막차 (makcha)',
        means: 'last train or bus',
        say: 'mahk-chah',
      },
      {
        term: '전 (jeon)',
        means: 'before',
        say: 'juhn',
      },
      {
        term: '후 (hu)',
        means: 'after',
        say: 'hoo',
      },
      {
        term: '오전 (ojeon)',
        means: 'morning, AM',
        say: 'oh-juhn',
      },
      {
        term: '오후 (ohu)',
        means: 'afternoon, PM',
        say: 'oh-hoo',
      },
      {
        term: '지금 (jigeum)',
        means: 'now',
        say: 'jee-geum',
      },
    ],
    homework: {
      deed: 'Write a one-day travel timetable in Korean',
      how: '1. Pick three trips you might take in one day (for example home, class, a shop). 2. For each, check the trip time on a map app. 3. Write each as a line in Korean: when you leave, when you arrive, and how long it takes, working backward from a time you must arrive. 4. Add the time of your last train or bus home, and read the page aloud twice.',
    },
  },
  {
    id: 'kor104-9',
    title: 'On the Job: Helping a Visitor Find Their Way',
    minutes: 14,
    goals: [
      'Greet a visitor and ask where they want to go',
      'Give a short route and check that it was understood',
      'Hand a route to a coworker in writing, and admit what you do not know',
    ],
    steps: [
      {
        say: 'Unit 3 is the job. Picture a hotel front desk or a shop by a station, where someone asks you the way in Korean. Here is how it goes.',
        board: {
          title: 'KOR 104 · On the job: visitor desk',
          lines: [
            '어서 오세요   welcome',
            '도와 드릴까요?   May I help you?',
            '어디 가세요?   Where are you going?',
            '잠시만요   one moment, please',
          ],
        },
      },
      {
        say: 'You greet first: 어서 오세요, “welcome.” Then ask 도와 드릴까요? “May I help you?” That is a set phrase for now; its pattern comes in KOR 202.',
      },
      {
        phrase: {
          text: '도와 드릴까요?',
          say: 'dowa deurilkkayo · doh-wah deu-reel-kkah-yoh',
          means: 'May I help you?',
        },
      },
      {
        say: 'The guest, Ms. Kim, says 지하철역에 어떻게 가요? You know every word. Ask back 어디 가세요? to find out where she is going, since 가세요 is the polite “go.”',
      },
      {
        phrase: {
          text: '어디 가세요?',
          say: 'eodi gaseyo · uh-dee gah-seh-yoh',
          means: 'Where are you going?',
        },
      },
      {
        say: 'Give the route in the order you learned: 먼저, 그다음에, 마지막으로. Keep each sentence short.',
        board: {
          title: 'A short route for a guest',
          lines: ['먼저 쭉 가세요.', '그다음에 사거리에서 오른쪽으로 가세요.', '지하철역은 편의점 맞은편에 있어요.', '여기서 걸어서 오 분이에요.'],
        },
      },
      {
        say: 'A visitor who is tired from a trip needs short steps, not a speech.',
      },
      {
        phrase: {
          text: '여기서 걸어서 오 분이에요',
          say: 'yeogiseo georeoseo o buniyeyo · yuh-gee-suh guh-ruh-suh oh boo-nee-yeh-yoh',
          means: 'It is five minutes on foot from here',
        },
      },
      {
        say: 'To make sure she followed, say 이 지도를 보세요, “please look at this map,” and point as you go. 보세요 is “please look,” the same -(으)세요 as 가세요.',
      },
      {
        phrase: {
          text: '이 지도를 보세요',
          say: 'i jidoreul boseyo · ee jee-doh-reul boh-seh-yoh',
          means: 'Please look at this map',
        },
      },
      {
        say: 'If you are not sure, say 잘 모르겠어요, “I am not sure,” and 잠시만요, “one moment.” Then check. A wrong route costs a guest more than a wait.',
      },
      {
        say: 'If a guest speaks too fast, say 한 번 더 말해 주세요, “Please say it once more.” 말해 주세요 is -아/어 주세요, the pattern from KOR 103.',
      },
      {
        phrase: {
          text: '한 번 더 말해 주세요',
          say: 'han beon deo malhae juseyo · hahn buhn duh mah-reh joo-seh-yoh',
          means: 'Please say it once more',
        },
      },
      {
        say: 'Real desks use real tools: a printed map, a screenshot from Naver Map or KakaoMap, and a card with the hotel’s address in hangul for a taxi driver.',
        board: {
          title: 'Tools at the desk',
          lines: [
            'a paper map you can mark',
            'Naver Map or KakaoMap on your phone',
            'a card with the address in hangul',
            'a pen and a route card to hand over',
          ],
        },
      },
      {
        say: 'Know the standards of the work. Be polite and short, never guess a route or a closing time, and never say a guest’s room number where others can hear.',
        board: {
          title: 'Standards of the desk',
          lines: [
            'Be polite and short',
            'Never guess a route or a time',
            'Repeat what you heard',
            'Keep guests’ details private',
          ],
        },
      },
      {
        say: 'Last, hand over. If a coworker takes the next shift, write three lines: who asked, what route you gave, and what is still open.',
      },
      {
        lab: {
          title: 'A visitor at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I will play Ms. Kim, a guest, and you work the desk. Say the right line at each step.',
          steps: [
            {
              do: 'Ms. Kim walks up to the desk',
              ask: 'What do you say first?',
              replies: ['어서 오세요. 도와 드릴까요?', '지하철을 타요', '막차는 몇 시예요?'],
              right: 0,
              why: '어서 오세요 welcomes her, and 도와 드릴까요? offers help. The other two are lines for a rider, not for staff.',
            },
            {
              do: 'She asks the way, and you are not sure the station is open',
              ask: 'What is the honest line?',
              replies: ['쭉 가세요', '잘 모르겠어요. 잠시만요', '저기예요'],
              right: 1,
              why: '잘 모르겠어요 admits you are not sure, and 잠시만요 buys you a moment to check. Guessing a route would be worse.',
            },
            {
              do: 'She talks too fast for you to follow',
              ask: 'What do you ask?',
              replies: ['어디 가세요?', '한 번 더 말해 주세요', '카드 돼요?'],
              right: 1,
              why: '한 번 더 말해 주세요 means please say it once more. 어디 가세요? asks where she is going.',
            },
            {
              do: 'Hand her a route card you wrote in hangul',
              see: 'She reads it, nods and says 감사합니다. On the card are three short steps and the station’s name in hangul. She can show it to anyone along the way.',
            },
          ],
          record: 'Write the three lines you would pass to a coworker about this guest.',
          after: 'Greet, ask, give a short route, check, and write it down. That is a whole help desk in five moves.',
        },
      },
      {
        speak: {
          text: '어서 오세요',
          say: 'eoseo oseyo · uh-suh oh-seh-yoh',
          means: 'Welcome',
        },
      },
      {
        speak: {
          text: '잠시만요',
          say: 'jamsimanyo · jahm-shee-mahn-yoh',
          means: 'One moment, please',
        },
      },
      {
        speak: {
          text: '이 지도를 보세요',
          say: 'i jidoreul boseyo · ee jee-doh-reul boh-seh-yoh',
          means: 'Please look at this map',
        },
      },
      {
        solve: {
          title: 'Total time to the museum',
          prompt: 'Ms. Kim walks from the hotel to the station (걸어서 십이 분), rides the subway (이십오 분) and walks from the exit to the museum (오 분). How many minutes in all?',
          answer: 42,
          tolerance: 0,
          unit: 'minutes',
          accept: ['42 minutes', '42분', '사십이 분'],
          hints: [
            'Read the numbers: 십이 is 12, 이십오 is 25, and 오 is 5.',
            'Add the three parts: 12 + 25 + 5.',
          ],
          solution: '십이 = 12, 이십오 = 25, 오 = 5. 12 + 25 + 5 = 42 minutes, which is 사십이 분.',
          after: 'Forty-two minutes: 사십이 분. Now you can tell the guest how long.',
        },
      },
      {
        check: {
          ask: 'Which phrase is the polite way to ask a guest where she is going?',
          replies: ['어디 가세요?', '어디 있어요?', '어디예요?'],
          right: 0,
          why: '어디 가세요? uses 가세요, the polite “go.” 어디 있어요? asks where something is, and 어디예요? asks where it is too.',
        },
      },
      {
        check: {
          ask: 'You are not sure of a closing time. What should you say?',
          replies: ['저기예요', '잘 모르겠어요. 잠시만요', '쭉 가세요'],
          right: 1,
          why: 'Admit you are unsure and ask for a moment. Giving a route or a time you are not sure of can send a guest the wrong way.',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): One moment, please',
          accept: ['잠시만요', '잠시만 기다려 주세요', 'jamsimanyo', 'jamsiman gidaryeo juseyo'],
          hint: 'jamsi + the word for only + the ending after a vowel',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): Please say it once more',
          accept: [
            '한 번 더 말해 주세요',
            '한번 더 말해 주세요',
            'han beon deo malhae juseyo',
            'hanbeon deo malhae juseyo',
          ],
          hint: 'han beon + deo + malhae + juseyo',
        },
      },
      {
        listen: {
          text: '이 지도를 보세요',
          ask: 'What does the staff member ask you to do?',
          replies: ['Look at this map', 'Pay with a card', 'Go straight on'],
          right: 0,
          why: '지도 is a map and 보세요 is please look. 쭉 가세요 would be go straight on.',
        },
      },
      {
        pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.',
      },
      {
        note: {
          prompt: 'Write three lines for a coworker about a guest you helped: who, what route, what is still open.',
          example: 'Ms. Kim asked about the station. I gave her the route. She wants a taxi at 8.',
        },
      },
      {
        say: 'Good. You can now work a help desk in simple Korean, and write down what you did. Next, the map apps behind the desk.',
      },
    ],
    recap: [
      '어서 오세요 welcomes a guest, and 도와 드릴까요? offers help. 어디 가세요? finds out where she is going.',
      'Give a short route in order, point at a map and say 이 지도를 보세요. Ask 한 번 더 말해 주세요 if you could not follow.',
      'If you are not sure, say 잘 모르겠어요 and 잠시만요, then check. Never guess a route or a closing time.',
      'Hand over by writing three lines: who asked, what route you gave, and what is still open.',
    ],
    words: [
      {
        term: '어서 오세요 (eoseo oseyo)',
        means: 'welcome',
        say: 'uh-suh oh-seh-yoh',
      },
      {
        term: '도와 드릴까요? (dowa deurilkkayo)',
        means: 'may I help you?',
        say: 'doh-wah deu-reel-kkah-yoh',
      },
      {
        term: '어디 가세요? (eodi gaseyo)',
        means: 'where are you going?',
        say: 'uh-dee gah-seh-yoh',
      },
      {
        term: '잠시만요 (jamsimanyo)',
        means: 'one moment, please',
        say: 'jahm-shee-mahn-yoh',
      },
      {
        term: '잘 모르겠어요 (jal moreugesseoyo)',
        means: 'I am not sure, I do not know',
        say: 'jahl moh-reu-geh-ssuh-yoh',
      },
      {
        term: '한 번 더 (han beon deo)',
        means: 'once more',
        say: 'hahn buhn duh',
      },
      {
        term: '말해 주세요 (malhae juseyo)',
        means: 'please say',
        say: 'mah-reh joo-seh-yoh',
      },
      {
        term: '지도 (jido)',
        means: 'map',
        say: 'jee-doh',
      },
      {
        term: '보세요 (boseyo)',
        means: 'please look',
        say: 'boh-seh-yoh',
      },
    ],
    homework: {
      deed: 'Write a one-page Korean route card for an imagined guest',
      how: '1. Choose a real landmark in your town and a pretend hotel or shop as the starting point. 2. Use a map app to find how long the walk or ride takes. 3. Write the route card in Korean: three or four steps, the time, and the landmark’s name in hangul. 4. Under it, write three English lines as if handing over to a coworker. Save both as one file or one page.',
      link: 'https://map.naver.com',
    },
  },
  {
    id: 'kor104-10',
    title: 'On the Job: Map Apps, Addresses and Taxi Calls',
    minutes: 14,
    goals: [
      'Read the main words in a Korean map app',
      'Read a Korean road-name address from big to small',
      'Hand a taxi driver an address and settle the fare',
    ],
    steps: [
      {
        say: 'Suppose you arrange rides for visitors. Today you use the trade’s tools: map apps, addresses and taxis.',
        board: {
          title: 'KOR 104 · On the job: apps and taxis',
          lines: [
            '현재 위치   current location',
            '출발 / 도착   start / destination',
            '목적지   destination',
            '요금   fare',
          ],
        },
      },
      {
        say: 'Google Maps gives limited walking and transit directions in Korea, so people use Naver Map (네이버 지도) or KakaoMap (카카오맵). Both are free.',
      },
      {
        say: 'On the screen: 현재 위치 is “current location,” 출발 the start, 도착 the end, 목적지 the destination, and 요금 the fare.',
      },
      {
        phrase: {
          text: '현재 위치',
          say: 'hyeonjae wichi · hyuhn-jeh wee-chee',
          means: 'Current location',
        },
      },
      {
        say: 'Korean addresses run big to small, the opposite of English: city, district, road, number. 구 is a district, and a road ends in 로 or 길.',
        board: {
          title: 'Reading an address',
          lines: [
            '서울특별시   Seoul Special City',
            '중구   Jung District',
            '세종대로 110   Sejong-daero, number 110',
            '→ big to small: city, district, road, number',
          ],
        },
      },
      {
        say: 'This is Seoul City Hall’s address. The number is read with Sino numbers: 백십. The road-name system became the standard address in 2014.',
      },
      {
        phrase: {
          text: '이 주소로 가 주세요',
          say: 'i jusoro ga juseyo · ee joo-soh-roh gah joo-seh-yoh',
          means: 'Please go to this address',
        },
      },
      {
        say: 'A driver can read a screen. Show the address in hangul on your phone or a card, and say 이 주소로 가 주세요. 주소 is address.',
      },
      {
        say: 'Copy the hangul from the map app, never from memory: one wrong syllable sends the car to another street. A screenshot of the pin is even better.',
      },
      {
        say: 'Kakao T is the most used taxi app, but it may need a Korean phone number for some features. Visitors often hail on the street or ask the hotel.',
      },
      {
        phrase: {
          text: '목적지가 어디예요?',
          say: 'mokjeokjiga eodiyeyo · mohk-juhk-jee-gah uh-dee-yeh-yoh',
          means: 'Where is the destination?',
        },
      },
      {
        say: 'In the car, the meter shows the fare, 요금. At the end say 카드 돼요? You may ask for a receipt: 영수증 주세요. Tipping is not expected in Korean taxis.',
        board: {
          title: 'In the taxi',
          lines: [
            '이 주소로 가 주세요.   Go to this address.',
            '여기서 세워 주세요.   Please stop here.',
            '카드 돼요?   Can I pay by card?',
            '영수증 주세요.   A receipt, please.',
          ],
        },
      },
      {
        phrase: {
          text: '영수증 주세요',
          say: 'yeongsujeung juseyo · yuhng-soo-jeung joo-seh-yoh',
          means: 'A receipt, please',
        },
      },
      {
        say: 'Standards: check the address twice, confirm the time with the guest, and keep their phone number private.',
        board: {
          title: 'Before you send a driver',
          lines: [
            '1. Address checked twice',
            '2. Time confirmed with the guest',
            '3. Hangul copied from the app',
            '4. Phone number kept private',
          ],
        },
      },
      {
        say: 'Then tell someone. A good message to the driver or a coworker has three parts: where, when and who. 안녕하세요, 오후 세 시에 이 주소로 가 주세요 is all you need.',
      },
      {
        lab: {
          title: 'Blocks that build an address',
          at: 1,
          intro: 'Come to the letter blocks. Jihoon has the parts of an address on separate blocks. Put them in the order a Korean address uses.',
          steps: [
            {
              do: 'Jihoon hands you blocks: 서울특별시, 중구, 세종대로, 110',
              ask: 'Which block comes first in the address?',
              replies: ['110', '서울특별시', '세종대로'],
              right: 1,
              why: 'Korean addresses go from big to small. The city comes first, then the district, the road and the number.',
            },
            {
              do: 'He asks you to put the number last and reads it as 백십',
              ask: 'What kind of number is 백십?',
              replies: ['Native', 'Sino', 'Neither'],
              right: 1,
              why: '백 is 100 and 십 is 10. Address numbers are Sino, like prices and phone numbers.',
            },
            {
              do: 'Jihoon pretends to be the driver and says 어디 가세요?',
              ask: 'What do you answer?',
              replies: ['이 주소로 가 주세요', '막차는 몇 시예요?', '지하철을 타요'],
              right: 0,
              why: '이 주소로 가 주세요 names the address you want. The others are about trains.',
            },
            {
              do: 'Show him the address on a card in hangul',
              see: 'Jihoon reads it aloud, 세종대로 백십, and gives a thumbs up. He did not need to guess a single syllable, because you copied the address from the map.',
            },
          ],
          record: 'Write the address of a place in your own town from big to small, in English.',
          after: 'Big to small, copy it, show it. The address on a card does more than any pronunciation.',
        },
      },
      {
        speak: {
          text: '이 주소로 가 주세요',
          say: 'i jusoro ga juseyo · ee joo-soh-roh gah joo-seh-yoh',
          means: 'Please go to this address',
        },
      },
      {
        speak: {
          text: '영수증 주세요',
          say: 'yeongsujeung juseyo · yuhng-soo-jeung joo-seh-yoh',
          means: 'A receipt, please',
        },
      },
      {
        speak: {
          text: '여기서 세워 주세요',
          say: 'yeogiseo sewo juseyo · yuh-gee-suh seh-wuh joo-seh-yoh',
          means: 'Please stop here',
        },
      },
      {
        solve: {
          title: 'Change from the fare',
          prompt: 'The meter shows 구천오백 원. You hand the driver 만 원. How many won do you get back?',
          answer: 500,
          tolerance: 0,
          unit: 'won',
          accept: ['500 won', '오백 원', '500원'],
          hints: ['구천오백 is 9,500, and 만 is 10,000.', 'Subtract: 10,000 − 9,500.'],
          solution: '구천오백 = 9,500 and 만 = 10,000. 10,000 − 9,500 = 500, so you get back 오백 원.',
          after: 'Five hundred won: 오백 원.',
        },
      },
      {
        check: {
          ask: 'In a Korean address, which part comes first?',
          replies: ['The number', 'The road', 'The city'],
          right: 2,
          why: 'Korean addresses run from big to small: city, district, road, then the number.',
        },
      },
      {
        check: {
          ask: 'A driver cannot read your map pin. What is the safest thing to show?',
          replies: [
            'The address in hangul, copied from the app',
            'The address in English',
            'Just the district',
          ],
          right: 0,
          why: 'The driver reads hangul. Copy it from the app so no syllable is wrong. English may not help, and a district is too wide.',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): Please go to this address',
          accept: ['이 주소로 가 주세요', '이 주소로 가세요', 'i jusoro ga juseyo', 'i jusoro gaseyo'],
          hint: 'i + juso + the means tag + ga juseyo',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): A receipt, please',
          accept: ['영수증 주세요', 'yeongsujeung juseyo', 'yeongsujeungeul juseyo'],
          hint: 'yeongsujeung + juseyo',
        },
      },
      {
        listen: {
          text: '이 주소로 가 주세요',
          ask: 'What does the passenger ask the driver?',
          replies: ['To go to this address', 'To stop here', 'To take the card'],
          right: 0,
          why: '주소 is address and 가 주세요 is please go. 세워 주세요 would be stop.',
        },
      },
      {
        pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.',
      },
      {
        note: {
          prompt: 'Write the three things a driver needs to know from you: where, when and how you pay.',
          example: '이 주소로 가 주세요. 오후 세 시. 카드 돼요?',
        },
      },
      {
        say: 'That is the toolbox. Next, a case where something goes wrong in a station.',
      },
    ],
    recap: [
      'Naver Map and KakaoMap are the apps Koreans use. Learn 현재 위치, 출발, 도착, 목적지 and 요금.',
      'Korean addresses go from big to small: city, district, road, number. The number is Sino.',
      'Show the driver the hangul address, copied from the app, and say 이 주소로 가 주세요.',
      'Ask 카드 돼요?, and say 영수증 주세요 for a receipt. Check the address twice and keep guests’ details private.',
    ],
    words: [
      {
        term: '현재 위치 (hyeonjae wichi)',
        means: 'current location',
        say: 'hyuhn-jeh wee-chee',
      },
      {
        term: '목적지 (mokjeokji)',
        means: 'destination',
        say: 'mohk-juhk-jee',
      },
      {
        term: '요금 (yogeum)',
        means: 'fare, fee',
        say: 'yoh-geum',
      },
      {
        term: '주소 (juso)',
        means: 'address',
        say: 'joo-soh',
      },
      {
        term: '구 (gu)',
        means: 'district',
        say: 'goo',
      },
      {
        term: '로 / 길 (ro / gil)',
        means: 'road, street name',
        say: 'roh / gil',
      },
      {
        term: '영수증 (yeongsujeung)',
        means: 'receipt',
        say: 'yuhng-soo-jeung',
      },
      {
        term: '택시 (taeksi)',
        means: 'taxi',
        say: 'tehk-shee',
      },
      {
        term: '주세요 (juseyo)',
        means: 'please give',
        say: 'joo-seh-yoh',
      },
    ],
    homework: {
      deed: 'Plan a Seoul taxi ride in a map app and make a driver card',
      how: '1. Open Naver Map or KakaoMap in a browser. 2. Search for a Seoul place you would like to visit and note its start, destination, trip time and fare estimate. 3. Copy the destination’s Korean address and put it on a small card or a phone note. 4. Write under it the three sentences: 이 주소로 가 주세요, 카드 돼요? and 여기서 세워 주세요. Keep the card.',
      link: 'https://map.naver.com',
    },
  },
  {
    id: 'kor104-11',
    title: 'On the Job: Station Help, Lost Items and Emergencies',
    minutes: 14,
    goals: [
      'Ask station staff for help and say you do not know the way',
      'Report a lost item with what it is and where you were',
      'Know the numbers for emergencies and help in Korea',
    ],
    steps: [
      {
        say: 'Now a hard day at the work: a traveler is lost, or has lost something.',
        board: {
          title: 'KOR 104 · On the job: when things go wrong',
          lines: [
            '도와주세요   please help me',
            '길을 몰라요   I do not know the way',
            '지갑이 없어요   I do not have my wallet',
            '찾아 주세요   please find it',
          ],
        },
      },
      {
        say: 'You work at a tourist help desk, or you are the traveler, and you need the right words fast.',
      },
      {
        say: '도와주세요 means “Please help me.” It is the line for any trouble, and it is polite. Say it first, and then say what the trouble is, in a short sentence.',
      },
      {
        phrase: {
          text: '도와주세요',
          say: 'dowajuseyo · doh-wah-joo-seh-yoh',
          means: 'Please help me',
        },
      },
      {
        say: 'If you are lost, 길을 몰라요 means “I do not know the way.” 길 is road, 을 marks it, and 몰라요 is the polite “do not know.” Then ask 여기가 어디예요? “Where is this?”',
      },
      {
        phrase: {
          text: '여기가 어디예요?',
          say: 'yeogiga eodiyeyo · yuh-gee-gah uh-dee-yeh-yoh',
          means: 'Where is this?',
        },
      },
      {
        say: 'Station staff are 역무원. You find them at the information window in the station. A lost-property office is 분실물 센터, and police is 경찰.',
        board: {
          title: 'Who to ask',
          lines: [
            '역무원   station staff',
            '안내   information desk',
            '분실물 센터   lost-property office',
            '경찰   police',
          ],
        },
      },
      {
        say: 'A lost wallet is 지갑, and a phone is 휴대폰. You say 지갑이 없어요, “I do not have my wallet,” and then 찾아 주세요, “please find it.” That uses -아/어 주세요 again.',
      },
      {
        phrase: {
          text: '지갑이 없어요',
          say: 'jigabi eopseoyo · jee-gah-bee uhp-suh-yoh',
          means: 'I do not have my wallet',
        },
      },
      {
        say: '“I lost it” is a past-tense phrase you learn in KOR 201. For now 없어요 does the job, since it says the thing is missing, and the staff will understand.',
      },
      {
        phrase: {
          text: '찾아 주세요',
          say: 'chaja juseyo · chah-jah joo-seh-yoh',
          means: 'Please find it',
        },
      },
      {
        say: 'Describe the item the way a lost-property clerk fills out a form: what it is, what color, where and about when. 검은색 is black, and 빨간색 is red.',
        board: {
          title: 'A lost-item report',
          lines: [
            '무엇   what: 지갑, 가방, 휴대폰',
            '색   color: 검은색 black, 빨간색 red',
            '어디   where: 2호선, 3번 출구',
            '언제   when: about what time',
          ],
        },
      },
      {
        say: 'Korea has real help lines. 112 is the police and 119 is fire and ambulance. 1330 is the Korea Travel Helpline, with interpreters in several languages.',
        board: {
          title: 'Help lines in Korea',
          lines: [
            '112   police',
            '119   fire and ambulance',
            '1330   Korea Travel Helpline',
            'Say 도와주세요 first, then the problem',
          ],
        },
      },
      {
        say: 'Check the current details on official pages.',
      },
      {
        phrase: {
          text: '영어 돼요?',
          say: 'yeongeo dwaeyo · yuhng-uh dweh-yoh',
          means: 'Can you do English?',
        },
      },
      {
        say: 'If you work the desk, stay calm and use short sentences. Say 천천히 말해 주세요, “please speak slowly.” Do not give medical advice.',
      },
      {
        say: 'For a hurt person, call 119.',
      },
      {
        say: 'Standards: do not touch a lost item that is not yours.',
      },
      {
        say: 'Ask for help from the staff, write down details, and never take someone’s phone or bag to “look for” the owner.',
      },
      {
        say: 'The report: after an event, write what happened to your supervisor in short, dated lines: time, place, what you did, and what is still open.',
      },
      {
        say: 'Facts first. No guesses.',
      },
      {
        lab: {
          title: 'A lost wallet at the snack cart',
          at: 2,
          intro: 'Come to the snack cart. Auntie Okja has found a wallet on the counter, and a traveler has come to ask. You are the one who helps.',
          steps: [
            {
              do: 'The traveler rushes up and says she cannot find her wallet',
              ask: 'What is the first thing she should say?',
              replies: ['도와주세요. 지갑이 없어요', '막차는 몇 시예요?', '이 주소로 가 주세요'],
              right: 0,
              why: '도와주세요 asks for help and 지갑이 없어요 says the wallet is missing. The others are about trains and taxis.',
            },
            {
              do: 'Okja shows a black wallet and asks you to describe it',
              ask: 'Which word do you use for “black”?',
              replies: ['빨간색', '검은색', '지갑'],
              right: 1,
              why: '검은색 is black. 빨간색 is red, and 지갑 is the wallet itself.',
            },
            {
              do: 'She says she dropped it near the 3번 출구',
              ask: 'What does she mean?',
              replies: ['Near Exit 3', 'Near Line 3', 'At the third floor'],
              right: 0,
              why: '3번 출구 is Exit 3. 호선 would be a line, and 층 would be a floor.',
            },
            {
              do: 'Okja hands over the wallet',
              see: 'The traveler checks it, says 감사합니다 and bows. Okja writes a short note: what was found, where and when, so there is a record for anyone who asks.',
            },
          ],
          record: 'Write a short report of a lost item in your own words: what, where, when and who helped.',
          after: 'Say what is wrong, describe the thing, and write it down. That is the whole job.',
        },
      },
      {
        speak: {
          text: '도와주세요',
          say: 'dowajuseyo · doh-wah-joo-seh-yoh',
          means: 'Please help me',
        },
      },
      {
        speak: {
          text: '길을 몰라요',
          say: 'gireul mollayo · gee-reul mohl-lah-yoh',
          means: 'I do not know the way',
        },
      },
      {
        speak: {
          text: '천천히 말해 주세요',
          say: 'cheoncheonhi malhae juseyo · chuhn-chuhn-hee mah-reh joo-seh-yoh',
          means: 'Please speak slowly',
        },
      },
      {
        check: {
          ask: 'You cannot find your wallet at a station. Which phrase fits best?',
          replies: ['지갑이 없어요. 찾아 주세요', '막차는 몇 시예요?', '몇 정거장 가요?'],
          right: 0,
          why: '지갑이 없어요 says the wallet is missing, and 찾아 주세요 asks the staff to find it. The others are about trains.',
        },
      },
      {
        check: {
          ask: 'Which number do you call in Korea for an ambulance?',
          replies: ['112', '119', '1330'],
          right: 1,
          why: '119 is fire and ambulance. 112 is the police and 1330 is the Korea Travel Helpline.',
        },
      },
      {
        check: {
          ask: 'A guest speaks too fast. What do you ask?',
          replies: ['여기가 어디예요?', '천천히 말해 주세요', '영수증 주세요'],
          right: 1,
          why: '천천히 말해 주세요 means please speak slowly. 여기가 어디예요? asks where this is.',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): Please help me',
          accept: ['도와주세요', '도와 주세요', 'dowajuseyo', 'dowa juseyo'],
          hint: 'dowa + juseyo',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): I do not know the way',
          accept: ['길을 몰라요', '길 몰라요', 'gireul mollayo', 'gil mollayo'],
          hint: 'gil + the object tag + mollayo',
        },
      },
      {
        listen: {
          text: '지갑이 없어요',
          ask: 'What is the traveler telling the staff?',
          replies: ['She does not have her wallet', 'She wants to pay by card', 'She is on Line 2'],
          right: 0,
          why: '지갑 is wallet and 없어요 is do not have, so her wallet is missing. 카드 돼요? would be paying by card.',
        },
      },
      {
        pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.',
      },
      {
        note: {
          prompt: 'Write the numbers of the three help lines and what each one is for, in your own words.',
          example: '112 police, 119 fire and ambulance, 1330 travel help',
        },
      },
      {
        say: 'You can ask for help, describe a lost thing and know who to call. Now one more job: meeting points and deliveries.',
      },
    ],
    recap: [
      '도와주세요 asks for help. 길을 몰라요 and 여기가 어디예요? say you are lost.',
      '지갑이 없어요 and 찾아 주세요 report a missing wallet. The past tense, “I lost it,” comes in KOR 201.',
      'Describe a lost item by what, color, where and when. 검은색 is black and 빨간색 is red.',
      'In Korea 112 is the police, 119 is fire and ambulance and 1330 is the travel helpline. Stay calm and write the facts down.',
    ],
    words: [
      {
        term: '도와주세요 (dowajuseyo)',
        means: 'please help me',
        say: 'doh-wah-joo-seh-yoh',
      },
      {
        term: '몰라요 (mollayo)',
        means: 'I do not know',
        say: 'mohl-lah-yoh',
      },
      {
        term: '역무원 (yeongmuwon)',
        means: 'station staff',
        say: 'yuhng-moo-wuhn',
      },
      {
        term: '분실물 (bunsilmul)',
        means: 'lost property',
        say: 'boon-sheel-mool',
      },
      {
        term: '지갑 (jigap)',
        means: 'wallet',
        say: 'jee-gahp',
      },
      {
        term: '휴대폰 (hyudaepon)',
        means: 'mobile phone',
        say: 'hyoo-deh-pohn',
      },
      {
        term: '찾아 주세요 (chaja juseyo)',
        means: 'please find (it)',
        say: 'chah-jah joo-seh-yoh',
      },
      {
        term: '경찰 (gyeongchal)',
        means: 'police',
        say: 'gyuhng-chahl',
      },
      {
        term: '검은색 (geomeunsaek)',
        means: 'black',
        say: 'guh-meun-sehk',
      },
      {
        term: '빨간색 (ppalgansaek)',
        means: 'red',
        say: 'ppahl-gahn-sehk',
      },
    ],
    homework: {
      deed: 'Make a Korean help card for a trip: phrases and numbers',
      how: '1. On one small card or a phone note, write these in Korean: 도와주세요 / 길을 몰라요 / 여기가 어디예요? / 지갑이 없어요 / 찾아 주세요 / 영어 돼요? 2. Add the numbers 112, 119 and 1330 with what each is for. 3. Look up your own city’s non-emergency police number and write it too. 4. Say each phrase aloud twice and keep the card.',
      link: 'https://www.lost112.go.kr',
    },
  },
  {
    id: 'kor104-12',
    title: 'On the Job: Deliveries, Meeting Points and Schedules',
    minutes: 14,
    goals: [
      'Give a delivery address with building and unit numbers',
      'Set a meeting point and time',
      'Write a one-page schedule for a group',
    ],
    steps: [
      {
        say: 'The last job case is a coordinator’s: a driver, event planner or tour assistant who gets people and parcels to the right place on time.',
        board: {
          title: 'KOR 104 · On the job: meeting and delivery',
          lines: [
            '택배   parcel delivery',
            '경비실   building security office',
            '만나요   let us meet',
            '일정표   schedule',
          ],
        },
      },
      {
        say: '택배 is parcel delivery. Many Koreans order from apps such as Coupang (쿠팡) or Baemin (배민), so a driver needs a very clear address.',
      },
      {
        say: 'An apartment address has a building and a unit: 101동 502호. 동 is the building, 호 the unit. Both use Sino numbers: 502호 is 오백이 호.',
        board: {
          title: 'Apartment address',
          lines: [
            '101동   building 101 (백일 동)',
            '502호   unit 502 (오백이 호)',
            '101동 502호',
            '문 앞   in front of the door',
          ],
        },
      },
      {
        phrase: {
          text: '백일 동 오백이 호예요',
          say: 'baegil dong obaegi hoyeyo · behk-eel dohng oh-behk-ee hoh-yeh-yoh',
          means: 'It is building 101, unit 502',
        },
      },
      {
        say: 'Leave instructions simply. 문 앞에 놓아 주세요 means “Please leave it in front of the door.” 놓아 주세요 comes from 놓다, “to put down,” and it is -아/어 주세요 again.',
      },
      {
        phrase: {
          text: '문 앞에 놓아 주세요',
          say: 'mun ape noha juseyo · moon ah-peh noh-ah joo-seh-yoh',
          means: 'Please leave it in front of the door',
        },
      },
      {
        say: 'Or leave it with security: 경비실에 맡겨 주세요, “Please leave it at the security office.” Many apartment buildings have one, and it takes parcels for tenants.',
      },
      {
        phrase: {
          text: '경비실에 맡겨 주세요',
          say: 'gyeongbisire matgyeo juseyo · gyuhng-bee-shee-reh maht-gyuh joo-seh-yoh',
          means: 'Please leave it at the security office',
        },
      },
      {
        say: 'For a meeting, 만나요 is “let us meet,” and the polite present also works as a suggestion. 3번 출구 앞에서 만나요 means “Let us meet in front of Exit 3.”',
        board: {
          title: 'Setting a meeting',
          lines: [
            '3번 출구 앞에서 만나요.',
            '몇 시에 만나요?   What time shall we meet?',
            '세 시에 만나요.   Let us meet at three.',
            '→ place + 에서, time + 에',
          ],
        },
      },
      {
        phrase: {
          text: '3번 출구 앞에서 만나요',
          say: 'sam beon chulgu apeseo mannayo · sahm buhn chool-goo ah-peh-suh mahn-nah-yoh',
          means: 'Let us meet in front of Exit 3',
        },
      },
      {
        say: 'Say numbers back to check them. One wrong digit in 502호 sends a parcel to a stranger, so repeating digits is a normal habit here.',
      },
      {
        say: 'A parcel has a tracking number, 운송장 번호. Keep it, because it is how a delivery is found if something goes wrong.',
      },
      {
        phrase: {
          text: '몇 시에 만나요?',
          say: 'myeot sie mannayo · myuht shee-eh mahn-nah-yoh',
          means: 'What time shall we meet?',
        },
      },
      {
        say: 'The result is a schedule, 일정표: time, place, the way there and who meets whom. Send it to the group the day before.',
        board: {
          title: 'One-page schedule',
          lines: [
            '시간   time: 오후 세 시',
            '장소   place: 3번 출구 앞',
            '이동   how: 지하철로 이십오 분',
            '연락처   who to call',
          ],
        },
      },
      {
        say: 'Standards: keep personal details, like a unit or phone number, out of group messages strangers can read. Share only what is needed.',
      },
      {
        say: 'If you will be late, say so early: 조금 늦어요, “I am a little late.” 늦어요 means “I am late.” A short message in time beats an apology after.',
      },
      {
        speak: {
          text: '3번 출구 앞에서 만나요',
          say: 'sam beon chulgu apeseo mannayo · sahm buhn chool-goo ah-peh-suh mahn-nah-yoh',
          means: 'Let us meet in front of Exit 3',
        },
      },
      {
        speak: {
          text: '몇 시에 만나요?',
          say: 'myeot sie mannayo · myuht shee-eh mahn-nah-yoh',
          means: 'What time shall we meet?',
        },
      },
      {
        speak: {
          text: '문 앞에 놓아 주세요',
          say: 'mun ape noha juseyo · moon ah-peh noh-ah joo-seh-yoh',
          means: 'Please leave it in front of the door',
        },
      },
      {
        solve: {
          title: 'When do you leave?',
          prompt: 'You meet at 3:30. You need 25 minutes by subway and 10 minutes on foot. You leave at 2:__. What minute?',
          answer: 55,
          tolerance: 0,
          unit: 'minutes past 2',
          accept: ['2:55', '55분', '오십오 분'],
          hints: ['Add the ride and the walk: 25 + 10.', '35 minutes before 3:30 is 2:55.'],
          solution: '25 + 10 = 35 minutes. 3:30 minus 35 minutes is 2:55, so you leave at 2:55, which is 두 시 오십오 분.',
          after: 'Two fifty-five: 두 시 오십오 분.',
        },
      },
      {
        check: {
          ask: 'Which sentence says “Let us meet in front of Exit 3”?',
          replies: ['3번 출구 앞에서 만나요', '3번 출구 앞에 만나요', '3번 출구를 만나요'],
          right: 0,
          why: 'The meeting is an action at a place, so the place takes 에서. 에 would be for being somewhere, and 를 does not fit.',
        },
      },
      {
        check: {
          ask: 'What does 502호 mean in an address?',
          replies: ['Floor 502', 'Unit 502', 'Building 502'],
          right: 1,
          why: '호 is the unit and 동 is the building. 층 is the floor, and 502호 is read 오백이 호.',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): Let us meet in front of Exit 3',
          accept: [
            '3번 출구 앞에서 만나요',
            '삼 번 출구 앞에서 만나요',
            'sam beon chulgu apeseo mannayo',
            'sambeon chulgu apeseo mannayo',
          ],
          hint: 'sam beon chulgu + ape + the action-place tag + mannayo',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): Please leave it in front of the door',
          accept: ['문 앞에 놓아 주세요', 'mun ape noha juseyo', 'mun ape nohajuseyo'],
          hint: 'mun + ape + noha + juseyo',
        },
      },
      {
        listen: {
          text: '경비실에 맡겨 주세요',
          ask: 'Where does she ask you to leave the parcel?',
          replies: ['In front of the door', 'At the security office', 'At the station'],
          right: 1,
          why: '경비실 is the security office, and 맡겨 주세요 is please leave it with. 문 앞 would be the door.',
        },
      },
      {
        pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.',
      },
      {
        note: {
          prompt: 'List the four things a one-page schedule must hold for a group.',
          example: 'time, place, how to get there, who to call',
        },
      },
      {
        say: 'That is the job unit. In unit 4 you make something of your own to keep.',
      },
    ],
    recap: [
      '101동 502호 is building 101, unit 502, read with Sino numbers. 택배 is a parcel delivery.',
      '문 앞에 놓아 주세요 and 경비실에 맡겨 주세요 give leave-it instructions.',
      '3번 출구 앞에서 만나요 sets a meeting point, and 몇 시에 만나요? asks the time. The action takes 에서, the time takes 에.',
      'A 일정표 has time, place, how to get there and who to call. Repeat digits back, and keep private details out of group messages.',
    ],
    words: [
      {
        term: '택배 (taekbae)',
        means: 'parcel delivery',
        say: 'tehk-beh',
      },
      {
        term: '동 (dong)',
        means: 'building (in an address)',
        say: 'dohng',
      },
      {
        term: '호 (ho)',
        means: 'unit, room number',
        say: 'hoh',
      },
      {
        term: '문 앞 (mun ap)',
        means: 'in front of the door',
        say: 'moon ahp',
      },
      {
        term: '놓아 주세요 (noha juseyo)',
        means: 'please put it down',
        say: 'noh-ah joo-seh-yoh',
      },
      {
        term: '경비실 (gyeongbisil)',
        means: 'security office',
        say: 'gyuhng-bee-sheel',
      },
      {
        term: '맡겨 주세요 (matgyeo juseyo)',
        means: 'please leave it with',
        say: 'maht-gyuh joo-seh-yoh',
      },
      {
        term: '만나요 (mannayo)',
        means: 'we meet, let us meet',
        say: 'mahn-nah-yoh',
      },
      {
        term: '일정표 (iljeongpyo)',
        means: 'schedule',
        say: 'eel-juhng-pyoh',
      },
    ],
    homework: {
      deed: 'Write a one-page Korean schedule for a pretend group meeting',
      how: '1. Choose a pretend meeting for four people at a Seoul station exit, such as a lunch or a tour. 2. Use a map app to find how long each person’s trip takes. 3. Write the schedule in Korean and English: time, meeting place (with 앞에서 만나요), how to get there, and one backup plan if someone is late. 4. Add a line that says whom to call, using a pretend name. Save it as one page.',
      link: 'https://map.kakao.com',
    },
  },
  {
    id: 'kor104-13',
    title: 'Project: Plan Your Korean Route Card',
    minutes: 14,
    goals: [
      'Choose a real day and break it into three trips',
      'Collect the facts for each trip from a map app',
      'Decide what your finished route card must hold',
    ],
    steps: [
      {
        say: 'Unit 4 is your project. Over four lessons you make one thing and keep it: a one-page Korean route card for a day of three trips. Today you plan it.',
        board: {
          title: 'KOR 104 · Project: the route card',
          lines: ['계획   plan', '일정   schedule', '출발지 / 도착지   start / end', '하루   one day'],
        },
      },
      {
        say: 'The card is one page, on paper or as a picture on your phone.',
      },
      {
        say: 'It holds three trips, each with start, end, means, minutes and exits, plus a recording of you reading it.',
      },
      {
        phrase: {
          text: '하루 계획을 세워요',
          say: 'haru gyehoegeul sewoyo · hah-roo gyeh-hweh-geul seh-wuh-yoh',
          means: 'I make a plan for the day',
        },
      },
      {
        say: 'Step one: choose the day. It can be a real day you will live, or a day in Seoul that you would like to take.',
      },
      {
        say: 'Real is better, since you will want to use the card.',
      },
      {
        say: 'Step two: write the three trips. For example, home to a station, the station to a café, the café back home.',
        board: {
          title: 'Three trips of a day',
          lines: [
            '1. 집 → 지하철역   home to the station',
            '2. 지하철역 → 카페   station to a café',
            '3. 카페 → 집   café to home',
            'Each: 출발지, 도착지, means, minutes',
          ],
        },
      },
      {
        say: 'Each trip has a 출발지, the start, and a 도착지, the end.',
      },
      {
        phrase: {
          text: '출발지는 집이에요',
          say: 'chulbaljineun jibieyo · chool-bahl-jee-neun jee-bee-eh-yoh',
          means: 'The start is home',
        },
      },
      {
        say: 'Step three: gather the facts. Open Naver Map or KakaoMap, enter each trip, and write down the means, the line number, the exit and the minutes.',
      },
      {
        say: 'Copy place names in hangul.',
      },
      {
        phrase: {
          text: '도착지는 서울역이에요',
          say: 'dochakjineun seoullyeogieyo · doh-chahk-jee-neun suh-ool-lyuh-gee-eh-yoh',
          means: 'The end is Seoul Station',
        },
      },
      {
        say: 'Put the facts in a table with one row a trip: from, to, means, line and exit, minutes, leaving time. A spreadsheet or a sheet of paper works the same.',
        board: {
          title: 'Your fact table',
          lines: [
            'from | to | means',
            'line or bus | exit',
            'minutes | leave at',
            'name every place in hangul',
          ],
        },
      },
      {
        say: 'Step four: say what the card must hold. Five kinds of sentence from this class: where it is, which way, which train, how long, and which exit.',
        board: {
          title: 'Five kinds of sentence',
          lines: [
            '은행은 역 앞에 있어요   where it is',
            '오른쪽으로 가세요   which way',
            '2호선을 타요   which train',
            '삼십 분 걸려요   how long',
            '3번 출구로 나가세요   which exit',
          ],
        },
      },
      {
        say: 'Aim to use each at least once.',
      },
      {
        phrase: {
          text: '일정표를 만들어요',
          say: 'iljeongpyoreul mandeureoyo · eel-juhng-pyoh-reul mahn-deu-ruh-yoh',
          means: 'I make a schedule',
        },
      },
      {
        say: 'Step five: a backup. Write the time of your last train home, so the card still helps if you are late. A good plan names its own limit.',
      },
      {
        say: 'Last, keep it honest. Use real numbers from the app, and write down the day you checked them. Times and exits change, so a card has a date.',
      },
      {
        lab: {
          title: 'A planning table',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out a day’s three trips on cards. Help me plan the route card from them.',
          steps: [
            {
              do: 'Read the first card: 출발지는 집이에요. 도착지는 지하철역이에요',
              ask: 'What does the card say?',
              replies: [
                'The start is home and the end is the station',
                'The start is the station and the end is home',
                'You are lost at the station',
              ],
              right: 0,
              why: '출발지 is the start and 도착지 is the end. Home is the start and the station is the end.',
            },
            {
              do: 'The second card is blank. You must fill it before you travel',
              ask: 'Which fact do you take from the map app first?',
              replies: [
                'The trip time and the line or exit',
                'The color of the train',
                'The price of a coffee',
              ],
              right: 0,
              why: 'A route card needs the facts you will use on the trip: how long, which line and which exit.',
            },
            {
              do: 'The third card shows a last train at 열두 시',
              ask: 'Why write that on the card?',
              replies: [
                'It sets the latest you can start home',
                'It tells you the first train',
                'It is the time you arrive',
              ],
              right: 0,
              why: '막차 is the last train, so it sets the latest you can start home. A backup keeps a plan useful if you run late.',
            },
            {
              do: 'Namgung pins the three cards in a row',
              see: 'The cards make a small timeline: home, station, café, home. She says “That is your card in a sketch. Now you add the facts and the Korean.”',
            },
          ],
          record: 'Write your chosen day and the three trips in your notebook.',
          after: 'Three trips, a fact table and a backup. The plan is the hard part, and you have it.',
        },
      },
      {
        speak: {
          text: '출발지는 집이에요',
          say: 'chulbaljineun jibieyo · chool-bahl-jee-neun jee-bee-eh-yoh',
          means: 'The start is home',
        },
      },
      {
        speak: {
          text: '도착지는 서울역이에요',
          say: 'dochakjineun seoullyeogieyo · doh-chahk-jee-neun suh-ool-lyuh-gee-eh-yoh',
          means: 'The end is Seoul Station',
        },
      },
      {
        speak: {
          text: '일정표를 만들어요',
          say: 'iljeongpyoreul mandeureoyo · eel-juhng-pyoh-reul mahn-deu-ruh-yoh',
          means: 'I make a schedule',
        },
      },
      {
        solve: {
          title: 'Travel time for the day',
          prompt: 'Your three trips take 이십오 분, 사십 분 and 십오 분. How many minutes of travel is that in all?',
          answer: 80,
          tolerance: 0,
          unit: 'minutes',
          accept: ['80 minutes', '80분', '팔십 분'],
          hints: [
            'Read the numbers: 이십오 is 25, 사십 is 40 and 십오 is 15.',
            'Add them: 25 + 40 + 15.',
          ],
          solution: '이십오 = 25, 사십 = 40, 십오 = 15. 25 + 40 + 15 = 80 minutes, which is 팔십 분, or 한 시간 이십 분.',
          after: 'Eighty minutes: 팔십 분, or 한 시간 이십 분.',
        },
      },
      {
        check: {
          ask: 'Which belongs on a route card as a fact from the app?',
          replies: [
            'The exit number and the minutes',
            'The weather in Seoul next month',
            'A story of your last trip',
          ],
          right: 0,
          why: 'The card holds what you will use on the trip: the exit, the line and the minutes. Weather and stories are not route facts.',
        },
      },
      {
        check: {
          ask: 'Why should you copy place names in hangul from the app?',
          replies: [
            'It looks more Korean',
            'A driver or a sign can only match hangul exactly',
            'English names are not allowed',
          ],
          right: 1,
          why: 'Signs, drivers and apps match the hangul. A wrong syllable typed from memory can point to another place.',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): The start is home',
          accept: ['출발지는 집이에요', 'chulbalji-neun jibieyo', 'chulbaljineun jibieyo'],
          hint: 'chulbalji + the topic tag + jip + the ending after a vowel',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): I make a schedule',
          accept: ['일정표를 만들어요', 'iljeongpyoreul mandeureoyo', 'iljeongpyoreul mandeulayo'],
          hint: 'iljeongpyo + the object tag + mandeureoyo',
        },
      },
      {
        listen: {
          text: '도착지는 서울역이에요',
          ask: 'What is the end of the trip?',
          replies: ['Seoul Station', 'Home', 'A café'],
          right: 0,
          why: '도착지 is the end of the trip, and 서울역 is Seoul Station. 출발지 would be the start.',
        },
      },
      {
        pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.',
      },
      {
        note: {
          prompt: 'Name your project day and the three trips, and say why you chose them.',
          example: '집 → 서울역 → 카페 → 집',
        },
      },
      {
        say: 'You have a day, three trips and a fact table. Next time you write the card in Korean.',
      },
    ],
    recap: [
      'The project is a one-page Korean route card for a day of three trips, with a recording of you reading it.',
      'Each trip has a 출발지 and 도착지, a means, line and exit, and minutes, all taken from a map app.',
      'Copy place names in hangul, add the last train home as a backup, and date the card.',
      'Aim to use five kinds of sentence: where it is, which way, which train, how long and which exit.',
    ],
    words: [
      {
        term: '계획 (gyehoek)',
        means: 'plan',
        say: 'gyeh-hwehk',
      },
      {
        term: '일정 (iljeong)',
        means: 'schedule, itinerary',
        say: 'eel-juhng',
      },
      {
        term: '하루 (haru)',
        means: 'one day',
        say: 'hah-roo',
      },
      {
        term: '출발지 (chulbalji)',
        means: 'starting place',
        say: 'chool-bahl-jee',
      },
      {
        term: '도착지 (dochakji)',
        means: 'ending place',
        say: 'doh-chahk-jee',
      },
      {
        term: '세워요 (sewoyo)',
        means: 'I set up, I make (a plan)',
        say: 'seh-wuh-yoh',
      },
      {
        term: '만들어요 (mandeureoyo)',
        means: 'I make',
        say: 'mahn-deu-ruh-yoh',
      },
      {
        term: '정보 (jeongbo)',
        means: 'information',
        say: 'juhng-boh',
      },
    ],
    homework: {
      deed: 'Project step 1: choose a day and fill the fact table',
      how: '1. Choose the day for your route card, real or imagined in Seoul. 2. Write three trips with a start and an end for each. 3. In Naver Map or KakaoMap look up each trip, and make a table with the means, line or bus, exit, minutes and leaving time. Copy place names in hangul. 4. Write the last train home. 5. List the five kinds of sentence you will use. Keep the table: it is your project’s base.',
      link: 'https://map.naver.com',
    },
  },
  {
    id: 'kor104-14',
    title: 'Project: Write Your Route Card in Korean',
    minutes: 14,
    goals: [
      'Turn your fact table into Korean sentences with the class patterns',
      'Use a dictionary and a translator without trusting them blindly',
      'Record yourself reading the card',
    ],
    steps: [
      {
        say: 'You have the facts. Now you turn each row of your table into Korean sentences, using the patterns you learned. Do not invent new grammar. Use the old.',
        board: {
          title: 'KOR 104 · Project: write it',
          lines: ['A에서 B까지 ...로 N분 걸려요', 'N호선을 타요   B에서 내려요', 'N번 출구로 나가세요', 'N시에 출발해요'],
        },
      },
      {
        say: 'Take a trip row and fill the frame: 집에서 지하철역까지 걸어서 십 분 걸려요. That is start, end, means and minutes, all in one sentence.',
      },
      {
        phrase: {
          text: '지하철로 이십 분 걸려요',
          say: 'jihacheollo isip bun geollyeoyo · jee-hah-chuhl-loh ee-ship boon guhl-lyuh-yoh',
          means: 'It takes twenty minutes by subway',
        },
      },
      {
        say: 'Next, the ride: 2호선을 타요. 시청역에서 내려요. Name the line, then the stop where you get off. The tag after the line is 을, and after the stop it is 에서.',
        board: {
          title: 'The ride',
          lines: [
            '2호선을 타요.   I take Line 2.',
            '시청역에서 내려요.   I get off at City Hall.',
            '을 after the line you ride',
            '에서 after the stop you leave',
          ],
        },
      },
      {
        phrase: {
          text: '2호선을 타요',
          say: 'i hoseoneul tayo · ee hoh-suh-neul tah-yoh',
          means: 'I take Line 2',
        },
      },
      {
        phrase: {
          text: '시청역에서 내려요',
          say: 'sicheongyeogeseo naeryeoyo · shee-chuhng-yuh-geh-suh neh-ryuh-yoh',
          means: 'I get off at City Hall Station',
        },
      },
      {
        say: 'Then the exit: 3번 출구로 나가세요 is “go out through Exit 3.” On your own card you write it as a reminder to yourself, so the polite form is fine.',
      },
      {
        phrase: {
          text: '3번 출구로 나가세요',
          say: 'sam beon chulguro nagaseyo · sahm buhn chool-goo-roh nah-gah-seh-yoh',
          means: 'Go out through Exit 3',
        },
      },
      {
        say: 'Use a dictionary for words you do not know.',
        board: {
          title: 'Tools and how to use them',
          lines: [
            'krdict.korean.go.kr   a learner’s dictionary',
            'Naver dictionary   examples from real use',
            'a translator   a first guess only',
            'your patterns   the final word',
          ],
        },
      },
      {
        say: 'The National Institute of Korean Language’s learner’s dictionary (krdict) and Naver’s dictionary both show examples. Read the examples.',
      },
      {
        say: 'A translator such as Papago or Google Translate is a first guess only. It can get a particle wrong, or use a style you have not learned.',
      },
      {
        say: 'Check its answer against your patterns.',
      },
      {
        say: 'When it differs from what you know, trust the pattern you were taught, or ask a person.',
      },
      {
        say: 'A short sentence you are sure of beats a long one you cannot check.',
      },
      {
        say: 'Write the card in two layers: the hangul sentence, and under it the English in small letters.',
        board: {
          title: 'Layout of a trip',
          lines: [
            'Trip 1: 집 → 서울역',
            '지하철로 이십 분 걸려요.',
            'By subway it takes 20 minutes.',
            '2호선, 3번 출구, 아홉 시에 출발',
          ],
        },
      },
      {
        say: 'If you want, add the romanization too, just for your own practice.',
      },
      {
        say: 'Last, record yourself. Use your phone’s voice memo and read the card once, slowly. Listen back, and mark any sentence where you stumbled.',
      },
      {
        say: 'That is what to practice.',
      },
      {
        code: {
          title: 'Write one trip of your card',
          kind: 'write',
          prompt: 'Write the first trip of your card in Korean: walk to a station, ride a line, get off, and take an exit. Use 에서, 까지, 걸려요 and 출구, in three to five sentences.',
          starter: '집에서 지하철역까지 걸어요.',
          tests: [
            {
              name: 'Three to five sentences (each ends in a period)',
              count: '\\.',
              min: 3,
              max: 5,
            },
            {
              name: 'Says from where (에서)',
              uses: '에서',
            },
            {
              name: 'Says to where (까지)',
              uses: '까지',
            },
            {
              name: 'Says how long (걸려요)',
              uses: '걸려요',
            },
            {
              name: 'Names an exit (출구)',
              uses: '출구',
            },
          ],
          hints: [
            'Start with: 집에서 지하철역까지 … 분 걸려요.',
            'Then add the ride: 2호선을 타요, and a stop with 에서 내려요.',
            'End with the exit: 3번 출구로 나가세요.',
          ],
          solution: '집에서 지하철역까지 걸어서 십 분 걸려요. 지하철역에서 2호선을 타요. 시청역에서 내려요. 3번 출구로 나가세요.',
          review: 'Look for the patterns from KOR 104: A에서 B까지, 걸려요 with a number, 을 after the line, 에서 내려요 and 으로 for the exit. Say what works and one thing to fix.',
          after: 'That is one trip of your card in Korean, from patterns you already knew.',
        },
      },
      {
        speak: {
          text: '2호선을 타요',
          say: 'i hoseoneul tayo · ee hoh-suh-neul tah-yoh',
          means: 'I take Line 2',
        },
      },
      {
        speak: {
          text: '시청역에서 내려요',
          say: 'sicheongyeogeseo naeryeoyo · shee-chuhng-yuh-geh-suh neh-ryuh-yoh',
          means: 'I get off at City Hall Station',
        },
      },
      {
        speak: {
          text: '3번 출구로 나가세요',
          say: 'sam beon chulguro nagaseyo · sahm buhn chool-goo-roh nah-gah-seh-yoh',
          means: 'Go out through Exit 3',
        },
      },
      {
        check: {
          ask: 'A translator gives you a sentence you have not seen. What do you do?',
          replies: [
            'Use it as it is',
            'Check it against your patterns, or ask a person',
            'Delete the trip',
          ],
          right: 1,
          why: 'A translator is a first guess. Check its particles and style against what you were taught, and ask a person when unsure.',
        },
      },
      {
        check: {
          ask: 'Which tag goes after the stop where you get off?',
          replies: ['을', '에서', '으로'],
          right: 1,
          why: 'Getting off takes 에서: 시청역에서 내려요. 을 goes after the line you ride.',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): I take Line 2',
          accept: ['2호선을 타요', '이 호선을 타요', 'i hoseoneul tayo', 'ihoseoneul tayo', '2호선 타요'],
          hint: 'i hoseon + the object tag + tayo',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): I get off at City Hall Station',
          accept: ['시청역에서 내려요', 'sicheongyeogeseo naeryeoyo', 'sicheongyeokeseo naeryeoyo'],
          hint: 'sicheongyeok + the action-place tag + naeryeoyo',
        },
      },
      {
        listen: {
          text: '지하철로 이십 분 걸려요',
          ask: 'How long does the trip take?',
          replies: ['20 minutes by subway', '2 hours by subway', '20 minutes on foot'],
          right: 0,
          why: '이십 분 is twenty minutes, and 지하철로 means by subway. 걸어서 would be on foot.',
        },
      },
      {
        pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.',
      },
      {
        note: {
          prompt: 'Write your own checking habit for translated sentences, in your own words.',
          example: 'check the particles against my patterns',
        },
      },
      {
        say: 'You wrote the card and read it aloud. Next, you check it and test it on a real person.',
      },
    ],
    recap: [
      'Fill the frame: A에서 B까지 ...로 N분 걸려요, N호선을 타요, B에서 내려요, N번 출구로 나가세요.',
      'A dictionary shows examples. A translator is only a first guess, so check it against your patterns.',
      'Write each trip in two layers: the Korean, and the English under it.',
      'Record yourself reading the card and mark the sentences where you stumbled.',
    ],
    words: [
      {
        term: '에서 … 까지 (eseo … kkaji)',
        means: 'from … to …',
        say: 'eh-suh … kkah-jee',
      },
      {
        term: '걸려요 (geollyeoyo)',
        means: 'it takes (time)',
        say: 'guhl-lyuh-yoh',
      },
      {
        term: '타요 (tayo)',
        means: 'I ride',
        say: 'tah-yoh',
      },
      {
        term: '내려요 (naeryeoyo)',
        means: 'I get off',
        say: 'neh-ryuh-yoh',
      },
      {
        term: '나가세요 (nagaseyo)',
        means: 'please go out',
        say: 'nah-gah-seh-yoh',
      },
      {
        term: '출구 (chulgu)',
        means: 'exit',
        say: 'chool-goo',
      },
      {
        term: '사전 (sajeon)',
        means: 'dictionary',
        say: 'sah-juhn',
      },
      {
        term: '번역 (beonyeok)',
        means: 'translation',
        say: 'buh-nyuhk',
      },
    ],
    homework: {
      deed: 'Project step 2: write your route card in Korean and record it',
      how: '1. Use your fact table from last time. For each of your three trips write three to four Korean sentences with the patterns from the board. 2. Look up any new word in a learner’s dictionary and read its example. 3. Under each Korean line write the English in small letters. 4. Record yourself reading the whole card once on your phone. Keep the draft, the table and the recording.',
      link: 'https://krdict.korean.go.kr',
    },
  },
  {
    id: 'kor104-15',
    title: 'Project: Check, Test and Improve Your Card',
    minutes: 14,
    goals: [
      'Check your card against a list of the usual mistakes',
      'Test it on a real person and listen to what they say',
      'Fix what the test shows and date the card',
    ],
    steps: [
      {
        say: 'A draft is not a finished card. Today you check it, test it and improve it. People who do this step make cards that really work on the street.',
        board: {
          title: 'KOR 104 · Project: check it',
          lines: ['1. 에 있어요, not 에서', '2. 으로 or 로', '3. 시 and 시간', '4. Sino and native numbers'],
        },
      },
      {
        say: 'First, check it yourself with a list.',
      },
      {
        say: 'The same few mistakes appear in nearly every beginner’s writing, and you can find them by reading with the list beside you.',
      },
      {
        say: 'Mistake one: 에서 with 있어요. Being somewhere is 에 있어요, and 에서 is for actions. Mistake two: 으로 or 로. Vowel or ㄹ takes 로, and other consonants take 으로.',
        board: {
          title: 'Particles to check',
          lines: ['있어요 → 에   being somewhere', '먹어요, 내려요 → 에서   actions', '모음 or ㄹ → 로', '다른 받침 → 으로'],
        },
      },
      {
        say: 'Mistake three: 세 시 is three o’clock and 세 시간 is three hours. Mistake four: mixing the number sets.',
        board: {
          title: 'Time and numbers',
          lines: [
            '세 시   three o’clock',
            '세 시간   three hours',
            '시간 = a length of time',
            '분, 층, 호 → Sino numbers',
          ],
        },
      },
      {
        say: 'Hours are native, minutes are Sino, floors and addresses are Sino.',
      },
      {
        phrase: {
          text: '세 시에 출발해요',
          say: 'se sie chulbalhaeyo · seh shee-eh chool-bahl-heh-yoh',
          means: 'I leave at three',
        },
      },
      {
        phrase: {
          text: '다시 확인해요',
          say: 'dasi hwaginhaeyo · dah-shee hwah-gin-heh-yoh',
          means: 'I check again',
        },
      },
      {
        say: 'Now check the facts. Re-open the map app and look at each trip again. Do the minutes, the line and the exit still match what your card says?',
        board: {
          title: 'Fact check',
          lines: [
            'Same line number?',
            'Same exit number?',
            'Same minutes?',
            'Last train still right?',
          ],
        },
      },
      {
        say: 'Fix anything that changed.',
      },
      {
        phrase: {
          text: '이해돼요?',
          say: 'ihaedwaeyo · ee-heh-dweh-yoh',
          means: 'Is it clear?',
        },
      },
      {
        say: 'Then test it on a person. A friend can read the English and follow your Korean on a map.',
      },
      {
        say: 'A Korean speaker, such as a teacher, tutor or language-exchange partner, can say if it sounds natural.',
      },
      {
        phrase: {
          text: '이 카드를 봐 주세요',
          say: 'i kadeureul bwa juseyo · ee kah-deu-reul bwah joo-seh-yoh',
          means: 'Please look at this card',
        },
      },
      {
        say: 'When you ask a Korean speaker, ask one short question: “Is this clear?” Do not hand over your home address.',
      },
      {
        say: 'Use a landmark or a public place on your card instead.',
      },
      {
        say: 'Be fair to the helper. Ask for a few minutes, say thanks, and do not ask a stranger online for free hours of correction.',
      },
      {
        say: 'A language exchange is a trade, so offer English help in return.',
      },
      {
        say: 'Listen without defending. If the helper stumbles at a sentence, that sentence needs work, even if it is correct. Mark every place they hesitate.',
      },
      {
        say: 'Last, date the card. Write the day you checked the facts. Transit changes, so a card without a date is a guess.',
      },
      {
        say: 'A dated card is something you can trust, and show.',
      },
      {
        lab: {
          title: 'A card with mistakes',
          at: 1,
          intro: 'Back at the letter blocks. Jihoon wrote a sample card full of slips. You are the checker, and you find each one.',
          steps: [
            {
              do: 'Jihoon’s first line: 약국은 삼 층에서 있어요',
              ask: 'What is wrong with it?',
              replies: ['에서 should be 에', '삼 층 should be 세 층', '약국은 should be 약국을'],
              right: 0,
              why: 'Being somewhere takes 에: 삼 층에 있어요. 에서 is for actions, and 삼 is right for a floor.',
            },
            {
              do: 'His second line: 세 시간에 출발해요, meant as “I leave at three”',
              ask: 'What should it be?',
              replies: ['세 시에 출발해요', '세 시간으로 출발해요', '삼 시에 출발해요'],
              right: 0,
              why: '세 시 is the clock time, and 세 시간 is a length of three hours. Hours of the clock are native: 세 시.',
            },
            {
              do: 'His third line: 3번 출구를 나가세요',
              ask: 'Which tag fits “go out by Exit 3”?',
              replies: ['도', '로', '이'],
              right: 1,
              why: '출구 ends in a vowel, so the tag for the way you go is 로: 3번 출구로 나가세요, “go out through Exit 3.” 도 means “also,” and 이 marks a subject.',
            },
            {
              do: 'Jihoon asks you to date the card',
              see: 'You write today’s date in the corner. Jihoon says “Now anyone who reads it knows when you checked the times.”',
            },
          ],
          record: 'Write the list of four mistakes you will check on your own card.',
          after: 'Four mistakes, the facts, a person and a date. That is how a card gets trusted.',
        },
      },
      {
        speak: {
          text: '이 카드를 봐 주세요',
          say: 'i kadeureul bwa juseyo · ee kah-deu-reul bwah joo-seh-yoh',
          means: 'Please look at this card',
        },
      },
      {
        speak: {
          text: '세 시에 출발해요',
          say: 'se sie chulbalhaeyo · seh shee-eh chool-bahl-heh-yoh',
          means: 'I leave at three',
        },
      },
      {
        speak: {
          text: '이해돼요?',
          say: 'ihaedwaeyo · ee-heh-dweh-yoh',
          means: 'Is it clear?',
        },
      },
      {
        solve: {
          title: 'Re-check the timing',
          prompt: 'Your card says you leave at 9:10. The three trips take 25, 40 and 15 minutes with no breaks. At what minute past 10 do you finish? Answer with the minute.',
          answer: 30,
          tolerance: 0,
          unit: 'minutes past 10',
          accept: ['10:30', '30분', '삼십 분'],
          hints: [
            'Add the trips: 25 + 40 + 15 is 80 minutes, which is 1 hour 20 minutes.',
            '9:10 plus 1 hour is 10:10, and 20 more minutes is 10:30.',
          ],
          solution: '25 + 40 + 15 = 80 minutes, which is 1 hour 20 minutes. 9:10 plus 1:20 is 10:30. So you finish at 10:30, which is 열 시 삼십 분.',
          after: 'Half past ten: 열 시 삼십 분. A card that adds up is a card you can trust.',
        },
      },
      {
        check: {
          ask: 'A helper stumbles at one sentence of your card. What does that tell you?',
          replies: [
            'The helper is wrong',
            'That sentence needs work, even if it is correct',
            'You should delete the card',
          ],
          right: 1,
          why: 'If a reader hesitates, a stranger on the street may too. Reword the sentence or make it shorter.',
        },
      },
      {
        check: {
          ask: 'Why do you date your card?',
          replies: [
            'Because transit times and exits change',
            'Because dates look official',
            'Because Korean needs a date',
          ],
          right: 0,
          why: 'Lines, exits and times change over the years. A date tells a reader when you last checked.',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): I leave at three',
          accept: ['세 시에 출발해요', 'se sie chulbalhaeyo', 'sesie chulbalhaeyo'],
          hint: 'se si + the time tag + chulbalhaeyo',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): Please look at this card',
          accept: ['이 카드를 봐 주세요', '이 카드를 보세요', 'i kadeureul bwa juseyo', 'i kadeureul boseyo'],
          hint: 'i kadeu + the object tag + bwa juseyo',
        },
      },
      {
        listen: {
          text: '세 시에 출발해요',
          ask: 'When does she leave?',
          replies: ['At three o’clock', 'After three hours', 'In three minutes'],
          right: 0,
          why: '세 시 is three o’clock, with 에 for “at.” 세 시간 would be three hours.',
        },
      },
      {
        pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.',
      },
      {
        note: {
          prompt: 'Write the three changes you made, or plan to make, to your card after the check.',
          example: 'fix 에서 to 에, change 시간 to 시, add the date',
        },
      },
      {
        say: 'You checked, tested and improved. In the last lesson you finish the card and put it to work.',
      },
    ],
    recap: [
      'Check against four usual mistakes: 에 vs 에서 with 있어요, 으로 vs 로, 시 vs 시간, and Sino vs native numbers.',
      'Re-check the facts in the app, and test the card on a real person. If a reader stumbles, the sentence needs work.',
      'Do not give strangers your home address. Use a public place on the card, and ask kindly.',
      'Date your card. Times, lines and exits change.',
    ],
    words: [
      {
        term: '확인 (hwagin)',
        means: 'checking, confirming',
        say: 'hwah-gin',
      },
      {
        term: '실수 (silsu)',
        means: 'mistake',
        say: 'seel-soo',
      },
      {
        term: '고쳐요 (gochyeoyo)',
        means: 'I fix',
        say: 'goh-chyuh-yoh',
      },
      {
        term: '봐 주세요 (bwa juseyo)',
        means: 'please look',
        say: 'bwah joo-seh-yoh',
      },
      {
        term: '이해돼요 (ihaedwaeyo)',
        means: 'it makes sense, it is understood',
        say: 'ee-heh-dweh-yoh',
      },
      {
        term: '날짜 (naljja)',
        means: 'date (day)',
        say: 'nahl-jjah',
      },
      {
        term: '연습 (yeonseup)',
        means: 'practice',
        say: 'yuhn-seup',
      },
      {
        term: '다시 (dasi)',
        means: 'again',
        say: 'dah-shee',
      },
    ],
    homework: {
      deed: 'Project step 3: check your card, test it, and fix it',
      how: '1. Check every Korean sentence against the four mistakes on the board and fix any you find. 2. Re-open the map app and check each trip’s minutes, line and exit. 3. Test your card: ask a friend to follow it on a map, or ask a Korean speaker, tutor or language-exchange partner “Is this clear?” Do not give a home address. 4. Write down three changes you made and add today’s date to the card.',
      link: 'https://www.seoulmetro.co.kr',
    },
  },
  {
    id: 'kor104-16',
    title: 'Project: Finish, Show and Put It to Work',
    minutes: 14,
    goals: [
      'Finish the card and its recording',
      'Describe the project honestly on a résumé or in an interview',
      'Choose what to learn next in Korean',
    ],
    steps: [
      {
        say: 'This is the finish. You make the card final, show it to someone, and learn to say what it is worth. Then you choose what comes next.',
        board: {
          title: 'KOR 104 · Project: finish and show',
          lines: [
            '완성   finished, complete',
            '일정표   schedule, route card',
            '한국어를 조금 해요',
            'I speak a little Korean',
          ],
        },
      },
      {
        say: 'Finish the card first. Save it as a PDF or a photo, and keep the recording beside it.',
        board: {
          title: 'The finished card',
          lines: [
            'one page, hangul first',
            'English under each line',
            'the date in the corner',
            'the recording kept beside it',
          ],
        },
      },
      {
        phrase: {
          text: '이게 제 일정표예요',
          say: 'ige je iljeongpyoyeyo · ee-geh jeh eel-juhng-pyoh-yeh-yoh',
          means: 'This is my schedule',
        },
      },
      {
        say: 'Show it to one person for 60 seconds. Read one trip aloud, and say 서울에 가고 싶어요, “I want to go to Seoul.” Then ask what is unclear, and write it down.',
      },
      {
        phrase: {
          text: '서울에 가고 싶어요',
          say: 'seoure gago sipeoyo · suh-oo-reh gah-goh ship-uh-yoh',
          means: 'I want to go to Seoul',
        },
      },
      {
        phrase: {
          text: '한국어를 조금 해요',
          say: 'hangugeoreul jogeum haeyo · hahn-goo-guh-reul joh-geum heh-yoh',
          means: 'I speak a little Korean',
        },
      },
      {
        say: 'Now put it to work. On a résumé, one honest line is enough: “Korean: beginner. Can give directions and ride transit in simple Korean.”',
        board: {
          title: 'A résumé line',
          lines: [
            'Korean (beginner)',
            'Built a one-page Korean route card',
            'Planned three trips from map data',
            'Read and recorded it in Korean',
          ],
        },
      },
      {
        say: 'Do not write “fluent.” That word is a promise, and an interviewer may test it on the spot.',
      },
      {
        say: 'A true “beginner” with a real project beats a false “fluent” every time.',
      },
      {
        say: 'In a portfolio, show the card, the recording and a three-line note: what you made, how you checked it, and what you would change.',
      },
      {
        say: 'A short story is enough.',
      },
      {
        say: 'In an interview you can say the story in four moves: the task, what you did, how you checked it, what you learned.',
        board: {
          title: 'Say it in a minute',
          lines: [
            '1. Task: plan a day in Korean',
            '2. What I did: three trips, facts, card',
            '3. How I checked: app and a tester',
            '4. What I learned: dates, particles',
          ],
        },
      },
      {
        say: 'Keep to about a minute, and name one real number.',
      },
      {
        phrase: {
          text: '서울은 처음이에요',
          say: 'seoureun cheoeumieyo · suh-oo-reun chuh-eum-ee-eh-yoh',
          means: 'Seoul is my first time',
        },
      },
      {
        say: 'What next? KOR 201 brings the past tense, so you can tell of a trip you took. Update your card when you go somewhere new.',
      },
      {
        say: 'For an outside goal, the TOPIK I exam tests beginner Korean, levels 1 and 2. Look up its dates and rules on the official site first.',
      },
      {
        say: 'Also find a partner. A language exchange, with an app or a local group, pairs you with someone who wants English.',
      },
      {
        say: 'Keep it safe: use first names and keep your address private.',
      },
      {
        speak: {
          text: '이게 제 일정표예요',
          say: 'ige je iljeongpyoyeyo · ee-geh jeh eel-juhng-pyoh-yeh-yoh',
          means: 'This is my schedule',
        },
      },
      {
        speak: {
          text: '서울에 가고 싶어요',
          say: 'seoure gago sipeoyo · suh-oo-reh gah-goh ship-uh-yoh',
          means: 'I want to go to Seoul',
        },
      },
      {
        speak: {
          text: '한국어를 조금 해요',
          say: 'hangugeoreul jogeum haeyo · hahn-goo-guh-reul joh-geum heh-yoh',
          means: 'I speak a little Korean',
        },
      },
      {
        code: {
          title: 'Write your résumé entry',
          kind: 'write',
          prompt: 'Write two to four sentences for your résumé or portfolio about the route card. Say what level you are, what you made, and what you can do. Keep it honest.',
          starter: 'I speak fluent Korean.',
          tests: [
            {
              name: 'Two to four sentences',
              sentences: [
                2,
                4,
              ],
            },
            {
              name: 'Between 25 and 80 words',
              words: [
                25,
                80,
              ],
            },
            {
              name: 'Names the language (Korean)',
              uses: 'Korean',
            },
            {
              name: 'Says what you can do (route, directions, transit or trip)',
              uses: 'route|direction|transit|subway|trip',
            },
            {
              name: 'No claim of being fluent or native',
              lacks: 'fluent|native speaker|bilingual',
              flags: 'i',
            },
          ],
          hints: [
            'Start with your level: “Korean, beginner level.”',
            'Say what you made: a one-page route card that plans three trips in Seoul.',
            'Say what you can do: give directions, ride public transit and say how long a trip takes.',
          ],
          solution: 'Korean, beginner level. I completed four basic Korean courses and built a one-page route card that plans three trips in Seoul. I can give directions, ride public transit and say how long a trip takes in simple Korean. I am studying the past tense next.',
          review: 'Look for an honest level (beginner), a specific thing built, concrete skills (directions, transit, trip times) and no overclaiming such as fluent. Say what works and one thing to sharpen.',
          after: 'That is an honest line, and it holds up when someone asks a follow-up.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest after KOR 101–104?',
          replies: [
            'Korean: fluent',
            'Korean: beginner. Can give directions and ride transit in simple Korean',
            'Korean: native-level reading and writing',
          ],
          right: 1,
          why: 'Say your real level and what you can do. “Fluent” or “native-level” overclaims, and an interviewer may test it.',
        },
      },
      {
        check: {
          ask: 'What does the TOPIK I exam test?',
          replies: [
            'Beginner Korean, levels 1 and 2',
            'Advanced Korean only',
            'Business Korean for managers',
          ],
          right: 0,
          why: 'TOPIK I covers beginner levels 1 and 2. TOPIK II covers the higher levels, so check which one you want.',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): This is my schedule',
          accept: ['이게 제 일정표예요', '이거 제 일정표예요', 'ige je iljeongpyoyeyo', 'igeo je iljeongpyoyeyo'],
          hint: 'ige + je + iljeongpyo + the ending after a vowel',
        },
      },
      {
        translate: {
          ask: 'Write in Korean (hangul or romanization): I speak a little Korean',
          accept: ['한국어를 조금 해요', '한국어 조금 해요', 'hangugeoreul jogeum haeyo', 'hangugeo jogeum haeyo'],
          hint: 'hangugeo + the object tag + jogeum + haeyo',
        },
      },
      {
        listen: {
          text: '서울에 가고 싶어요',
          ask: 'What does she want?',
          replies: ['To go to Seoul', 'To leave Seoul', 'To ride a taxi'],
          right: 0,
          why: '서울에 가고 싶어요 uses -고 싶어요, “want to,” from KOR 103. So she wants to go to Seoul.',
        },
      },
      {
        pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.',
      },
      {
        note: {
          prompt: 'Write your one-minute interview story about the card in four lines: task, what you did, how you checked it, what you learned.',
          example: 'Task, what I did, how I checked it, what I learned',
        },
      },
      {
        say: 'Congratulations, you finished your project and the whole of KOR 104. You made something real in Korean, and you can show it.',
      },
    ],
    recap: [
      'Finish the card: one page, hangul with English under it, a date, and your recording beside it.',
      'Show it to one person, ask one question, and write down the answer.',
      'Be honest on a résumé: “Korean: beginner,” plus the real project. Never write “fluent” unless it is true.',
      'Next: KOR 201 for the past tense, TOPIK I as an outside goal, and a language-exchange partner, kept safe.',
    ],
    words: [
      {
        term: '완성 (wanseong)',
        means: 'finished, complete',
        say: 'wahn-suhng',
      },
      {
        term: '제 (je)',
        means: 'my (polite)',
        say: 'jeh',
      },
      {
        term: '조금 (jogeum)',
        means: 'a little',
        say: 'joh-geum',
      },
      {
        term: '한국어 (hangugeo)',
        means: 'the Korean language',
        say: 'hahn-goo-guh',
      },
      {
        term: '처음 (cheoeum)',
        means: 'first time, at first',
        say: 'chuh-eum',
      },
      {
        term: '가고 싶어요 (gago sipeoyo)',
        means: 'I want to go',
        say: 'gah-goh ship-uh-yoh',
      },
      {
        term: '감사합니다 (gamsahamnida)',
        means: 'thank you',
        say: 'gahm-sah-hahm-nee-dah',
      },
      {
        term: '다음 (daeum)',
        means: 'next',
        say: 'dah-eum',
      },
    ],
    homework: {
      deed: 'Project step 4: finish the card and show it',
      how: '1. Make the card final: one page with hangul, English below, a date, saved as a PDF or photo. 2. Re-record yourself reading it once. 3. Show it to one person for 60 seconds and ask “What is unclear?” Write the answer. 4. Write a one-line résumé entry and a four-line interview story. 5. Save the card, the recording and the notes in one folder with a clear name.',
      link: 'https://www.topik.go.kr',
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
  {
    ask: 'Which sentence is correct for “The restroom is on the fourth floor”?',
    replies: ['화장실은 네 층에 있어요', '화장실은 사 층에서 있어요', '화장실은 사 층에 있어요', '화장실은 사 층이 있어요'],
    right: 2,
    why: 'A floor takes a Sino number, 사 층, and being somewhere takes 에. 네 is a native number, and 에서 is for actions.',
  },
  {
    ask: 'You hear 카페는 은행하고 편의점 사이에 있어요. Where is the café?',
    replies: [
      'Between the bank and the store',
      'Across from the bank',
      'Behind the store',
      'Beside the station',
    ],
    right: 0,
    why: '하고 joins the two landmarks, and 사이에 means between. 맞은편 would be across.',
  },
  {
    ask: 'What does 두 번째 골목에서 오른쪽으로 가세요 tell you to do?',
    replies: [
      'Turn left in the first alley',
      'Turn right at the second light',
      'Go straight to the alley',
      'Turn right in the second alley',
    ],
    right: 3,
    why: '두 번째 is second, 골목 is alley, and 오른쪽으로 가세요 is turn right.',
  },
  {
    ask: 'Which sentence is correct for “I get off at the next station”?',
    replies: ['다음 역을 내려요', '다음 역에서 내려요', '다음 역으로 타요', '다음 역이 내려요'],
    right: 1,
    why: 'Getting off takes 에서, as in 다음 역에서 내려요. 을/를 goes with the vehicle you ride, not the place you leave it.',
  },
  {
    ask: 'Which sentence is correct for “I leave at nine tomorrow”?',
    replies: ['내일에 아홉 시에 출발해요', '내일 아홉 시간에 출발해요', '내일 아홉 시에 출발해요', '내일 구 시에 출발해요'],
    right: 2,
    why: 'No 에 after 내일, but 에 goes on the clock time. The hour is native, 아홉 시. 시간 would mean nine hours.',
  },
  {
    ask: 'A platform sign reads 강남 방면. What does it tell you?',
    replies: [
      'The train heads toward Gangnam',
      'Gangnam is the last stop',
      'Gangnam has no exit',
      'The train does not stop at Gangnam',
    ],
    right: 0,
    why: '방면 means heading toward. 강남 방면 is the train going toward Gangnam.',
  },
  {
    ask: 'You work a visitor desk and are not sure a station is open. What is the honest line?',
    replies: ['쭉 가세요', '잘 모르겠어요. 잠시만요', '저기예요', '막차는 몇 시예요?'],
    right: 1,
    why: '잘 모르겠어요 admits you are not sure, and 잠시만요 buys a moment to check. A guessed route or time can send a guest wrong.',
  },
  {
    ask: 'Which part of a Korean address comes first?',
    replies: ['The building number', 'The road', 'The unit', 'The city'],
    right: 3,
    why: 'Korean addresses run from big to small: city, district, road, then the number.',
  },
  {
    ask: 'Your wallet is missing at a station. Which line asks staff for help?',
    replies: ['지갑이 없어요. 찾아 주세요', '몇 정거장 가요?', '영수증 주세요', '막차는 몇 시예요?'],
    right: 0,
    why: '지갑이 없어요 says the wallet is missing, and 찾아 주세요 asks them to find it. The others are about trains or a receipt.',
  },
  {
    ask: 'Your route card says 세 시간에 출발해요, meant as “I leave at three.” What should you change?',
    replies: ['세 시간 to 세 시', '출발해요 to 도착해요', 'Add 에서 after 세', '세 to 삼'],
    right: 0,
    why: '세 시 is three o’clock and 세 시간 is three hours. Hours of the clock are native numbers with 시.',
  },
];
