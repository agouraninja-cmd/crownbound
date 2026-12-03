// JPN 104 — Getting Around in Japanese. Professor Ayumi Mizushima, the Kana
// Room in the Sakura Pavilion. The fourth Japanese class: where things and
// people are (arimasu and imasu, ここ そこ あそこ どこ, the position words with
// の … に), asking the way and following directions (まっすぐ, みぎ, ひだり,
// かど, and the te-form with ください, taught from the dictionary form: ru-verbs,
// the u-verb endings, する, くる, and the exception いく), trains and buses
// (tickets, platforms, announcements, transfers, manners), and the station
// kanji 駅 入 出 口 北 南 東 西 plus 右 左 上 下 中 (13 in all), with 東京駅,
// 新宿駅 and 〜行き glimpsed as whole words. Recycles 102's verbs, times and
// adjectives and 103's numbers, prices and ください. A `say` line gives the
// Hepburn romanization, then a plain-letter respelling with no capitals. The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'jpn104-1',
    title: 'Where things are: “arimasu”, “imasu” and position words',
    minutes: 14,
    goals: [
      'Say what is somewhere with あります for things and います for people and animals',
      'Place something with うえ, した, なか, まえ, うしろ, となり and ちかく',
      'Ask where something is: “トイレは どこ ですか”',
    ],
    steps: [
      {
        say: 'Welcome to the last class of the basic series. Today we start finding our way. First step: saying what is where, and asking where something is.',
        board: {
          title: 'JPN 104 · Where things are',
          lines: [
            'あります arimasu — there is (a thing)',
            'います imasu — there is (a person or animal)',
            'トイレは どこ ですか。 — Where is the restroom?',
          ],
        },
      },
      { say: 'Japanese has two verbs for “there is”. One is for things and one is for living things that move. The choice is the whole lesson.' },
      {
        say: 'あります is for things, and います is for people and animals. Pick by whether the subject can walk off on its own.',
        board: {
          title: 'あります and います',
          lines: [
            'コンビニが あります — There is a convenience store.',
            'ほんが あります — There is a book.',
            'ねこが います — There is a cat.',
            'ひとが います — There is a person.',
            'きが あります — There is a tree. (plants: あります)',
          ],
        },
      },
      { phrase: { text: 'コンビニが あります', say: 'konbini ga arimasu · kohn-bee-nee gah ah-ree-mahss', means: 'There is a convenience store' } },
      { speak: { text: 'ねこが います', say: 'neko ga imasu · neh-koh gah ee-mahss', means: 'There is a cat' } },
      {
        check: {
          ask: 'Which sentence is right for “There is a tree in the park”?',
          replies: ['こうえんに きが います', 'こうえんに きが あります', 'こうえんで きが あります'],
          right: 1,
          why: 'Plants don’t move on their own, so あります: kōen ni ki ga arimasu. Place takes に here, not で, since this is about where something exists.',
        },
      },
      {
        say: 'To say exactly where, you need position words. They are nouns, so they follow の, and then に, ni, marks the place.',
        board: {
          title: 'Position words',
          lines: [
            'うえ ue — on, above     した shita — under',
            'なか naka — inside     そと soto — outside',
            'まえ mae — in front     うしろ ushiro — behind',
            'となり tonari — next to     よこ yoko — beside',
            'ちかく chikaku — near     あいだ aida — between',
          ],
        },
      },
      { say: 'The pattern is: thing の position に thing が あります. Say it like a camera zooming in: desk, then top of the desk, then there is a book.' },
      { phrase: { text: 'つくえの うえに ほんが あります', say: 'tsukue no ue ni hon ga arimasu · tsoo-koo-eh noh oo-eh nee hohn gah ah-ree-mahss', means: 'There is a book on the desk' } },
      { speak: { text: 'ベンチの うえに ねこが います', say: 'benchi no ue ni neko ga imasu · ben-chee noh oo-eh nee neh-koh gah ee-mahss', means: 'There is a cat on the bench' } },
      { phrase: { text: 'えきの まえに コンビニが あります', say: 'eki no mae ni konbini ga arimasu · eh-kee noh mah-eh nee kohn-bee-nee gah ah-ree-mahss', means: 'There is a convenience store in front of the station' } },
      {
        say: 'Now to ask where something is. You need four place words, and they work just like これ, それ, あれ, どれ from last class.',
        board: {
          title: 'Here, there, over there, where',
          lines: [
            'ここ koko — here',
            'そこ soko — there (near you)',
            'あそこ asoko — over there',
            'どこ doko — where?',
            'トイレは どこ ですか。 — あそこ です。',
          ],
        },
      },
      { say: 'Notice the pattern: ここ, そこ, あそこ, どこ follow the same ko-so-a-do set as これ, それ, あれ, どれ and この, その, あの, どの. Learn it once and it repeats.' },
      { phrase: { text: 'トイレは どこ ですか', say: 'toire wa doko desu ka · toh-ee-reh wah doh-koh dess kah', means: 'Where is the restroom?' } },
      {
        say: 'When you already know the thing and want its place, put the thing first with は: トイレは あそこに あります. When you introduce something new, use が.',
      },
      { speak: { text: 'トイレは あそこに あります', say: 'toire wa asoko ni arimasu · toh-ee-reh wah ah-soh-koh nee ah-ree-mahss', means: 'The restroom is over there' } },
      { say: 'For no, say ありません or いません. And note that the が often becomes は: このちかくに コンビニは ありません, “There is no convenience store near here.”' },
      { say: 'To ask whether something exists, add か: コンビニが ありますか. Answer はい、あります or いいえ、ありません. For a person or animal, います and いません.' },
      { say: 'Don’t mix ちかく and ちかい. Chikaku is a noun, the area nearby: えきの ちかくに. Chikai is the adjective: えきは ちかい です, the station is close.' },
      {
        check: {
          ask: 'You want to know if there is a bank near here. Which question works?',
          replies: ['このちかくに ぎんこうが ありますか', 'このちかくで ぎんこうが ありますか', 'このちかくに ぎんこうが いますか'],
          right: 0,
          why: 'Kono chikaku ni ginkō ga arimasu ka. Place takes に with ある, and a bank is a thing, so あります, not います.',
        },
      },
      // lab: the noodle counter
      {
        lab: {
          title: 'Where is everything in Daigo’s shop?',
          at: 2,
          intro: 'Go to the noodle counter. Daigo will tell you what is where in his shop. Listen for the position words and the verb.',
          steps: [
            { do: 'Look around the shop', see: 'Daigo points with his ladle: “カウンターの うえに メニューが あります。” The menu is on the counter.' },
            {
              do: 'You need the restroom. Ask him',
              ask: 'How do you ask where the restroom is?',
              replies: ['トイレは どこ ですか。', 'トイレが いますか。', 'どこが トイレ ですか ね。'],
              right: 0,
              why: 'Toire wa doko desu ka: the thing, は, どこ, です, か. It is the standard way to ask where anything is.',
            },
            {
              do: 'He answers “あの カーテンの うしろ です”',
              ask: 'Where is the restroom?',
              replies: ['In front of the curtain', 'Behind the curtain', 'Inside the curtain'],
              right: 1,
              why: 'うしろ is behind. So the restroom is behind that curtain. Mae would be in front and naka inside.',
            },
            {
              do: 'A cat is sitting outside the shop',
              ask: 'Daigo says “みせの そとに ねこが ___。” (mise: the shop.) Which verb fills the gap?',
              replies: ['あります', 'います', 'です'],
              right: 1,
              why: 'A cat is an animal, so います: mise no soto ni neko ga imasu. Arimasu is for things.',
            },
            {
              do: 'You ask if there is a convenience store near here',
              ask: 'He says “このちかくに コンビニは ありません。” What does he mean?',
              replies: ['There is one right here', 'There is no convenience store near here', 'The store is closed'],
              right: 1,
              why: 'Arimasen is the negative of arimasu, and chikaku ni is “near here”. There isn’t one. A short walk is probably needed.',
            },
          ],
          record: 'Describe your own room in Japanese: four things, with position words and あります or います.',
          after: 'You can now say where anything is, and ask the question. Next time, we use those words to ask the way to places far away.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): There is a cat', accept: ['ねこが います', 'ねこがいます', 'neko ga imasu'], hint: 'neko ga …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Where is the station?', accept: ['えきは どこ ですか', 'えきはどこですか', 'eki wa doko desu ka'], hint: 'eki wa … desu ka' } },
      {
        listen: {
          text: 'ぎんこうは えきの となりに あります',
          ask: 'Where is the bank?',
          replies: ['In front of the station', 'Next to the station', 'Behind the station'],
          right: 1,
          why: 'となり tonari is next to: the bank is next to the station. Mae would be in front, and ushiro behind.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write five sentences about where things are in your room or your street, with あります or います.',
          example: 'つくえの うえに ほんが あります。 ベッドの よこに ギターが あります。 ちかくに コンビニが あります。',
        },
      },
      { say: 'Now you can place things, people and animals, and ask where a place is. With that, you are ready to ask the way.' },
    ],
    recap: [
      'あります is for things and plants, います is for people and animals. A place takes に.',
      'Position words follow の: つくえの うえに. うえ, した, なか, そと, まえ, うしろ, となり, よこ, ちかく.',
      'ここ, そこ, あそこ, どこ are here, there, over there and where. Ask “… は どこ ですか”.',
      'Say no with ありません or いません. Ask whether something is near with “このちかくに … が ありますか”.',
    ],
    words: [
      { term: 'あります (arimasu)', means: 'there is (a thing); to exist', say: 'ah-ree-mahss' },
      { term: 'います (imasu)', means: 'there is (a person or animal)', say: 'ee-mahss' },
      { term: 'うえ (ue)', means: 'on; above', say: 'oo-eh' },
      { term: 'した (shita)', means: 'under; below', say: 'shee-tah' },
      { term: 'なか (naka)', means: 'inside', say: 'nah-kah' },
      { term: 'まえ (mae)', means: 'in front of', say: 'mah-eh' },
      { term: 'うしろ (ushiro)', means: 'behind', say: 'oo-shee-roh' },
      { term: 'となり (tonari)', means: 'next to', say: 'toh-nah-ree' },
      { term: 'ちかく (chikaku)', means: 'near', say: 'chee-kah-koo' },
      { term: 'ここ／そこ／あそこ (koko, soko, asoko)', means: 'here / there / over there', say: 'koh-koh, soh-koh, ah-soh-koh' },
      { term: 'どこ (doko)', means: 'where', say: 'doh-koh' },
      { term: 'トイレ (toire)', means: 'restroom; toilet', say: 'toh-ee-reh' },
      { term: 'えき (eki)', means: 'station', say: 'eh-kee' },
      { term: 'ぎんこう (ginkō)', means: 'bank', say: 'geen-koh' },
    ],
    homework: {
      deed: 'Describe a room or a street in Japanese, ten sentences',
      how: 'Write ten sentences about where things are in your room, using five different position words and both あります and います. Then stand in one spot and say each sentence aloud while pointing at the thing.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'jpn104-2',
    title: 'Asking the way: “massugu”, “migi”, “hidari”, “-te kudasai”',
    minutes: 14,
    goals: [
      'Ask the way politely, and understand まっすぐ, みぎ and ひだり',
      'Make the te-form of common verbs and ask with “… てください”',
      'Follow a short set of directions to a place a few minutes’ walk away',
    ],
    steps: [
      {
        say: 'Today you ask the way, and understand the answer. That is the moment travel gets real, so learn the three little words everyone will say to you.',
        board: {
          title: 'JPN 104 · Asking the way',
          lines: [
            'まっすぐ massugu — straight ahead',
            'みぎ migi — right      ひだり hidari — left',
            'つぎの かど tsugi no kado — the next corner',
          ],
        },
      },
      { say: 'Start by getting someone’s attention. すみません, sumimasen, then your question: すみません、えきは どこ ですか.' },
      { phrase: { text: 'すみません、えきは どこ ですか', say: 'sumimasen, eki wa doko desu ka · soo-mee-mah-sen, eh-kee wah doh-koh dess kah', means: 'Excuse me, where is the station?' } },
      { speak: { text: 'すみません、えきは どこ ですか', say: 'sumimasen, eki wa doko desu ka · soo-mee-mah-sen, eh-kee wah doh-koh dess kah', means: 'Excuse me, where is the station?' } },
      {
        say: 'The simplest answers use words you know. “It’s straight ahead”, “it’s on the right”, “it’s on the left”. Say them out loud.',
        board: {
          title: 'The simple answers',
          lines: [
            'まっすぐ です。 — It is straight ahead.',
            'みぎに あります。 — It is on the right.',
            'ひだりに あります。 — It is on the left.',
            'あそこ です。 — It is over there.',
            'ちかい です / とおい です — near / far',
          ],
        },
      },
      { phrase: { text: 'えきは みぎに あります', say: 'eki wa migi ni arimasu · eh-kee wah mee-gee nee ah-ree-mahss', means: 'The station is on the right' } },
      { speak: { text: 'ゆうびんきょくは ひだりに あります', say: 'yūbinkyoku wa hidari ni arimasu · yoo-been-kyoh-koo wah hee-dah-ree nee ah-ree-mahss', means: 'The post office is on the left' } },
      {
        check: {
          ask: 'Someone says “ぎんこうは ひだりに あります”. Where do you look?',
          replies: ['To your right', 'To your left', 'Straight ahead'],
          right: 1,
          why: 'Hidari is left. Migi is right, and massugu is straight. The bank is on your left.',
        },
      },
      { say: 'Real directions have a few steps, though: go straight, turn at the corner. For that we need a new tool: the te-form, which makes a polite request.' },
      {
        say: 'Add て to a verb, then ください: “please do it”. For the verbs that end in -iru or -eru, drop る and add て. Two verbs are irregular.',
        board: {
          title: 'The te-form, part 1',
          lines: [
            'Verb + てください = please do it',
            'みる → みて    たべる → たべて    おりる → おりて',
            'する → して    くる → きて    (irregular)',
            'Verbs in -iru / -eru: drop る, add て',
            'But かえる and はいる: かえって, はいって',
          ],
        },
      },
      {
        say: 'The rest of the verbs depend on the last letter of the dictionary form. That is the form listed in a dictionary, like まがる, “to turn”.',
        board: {
          title: 'The te-form, part 2',
          lines: [
            'る う つ → って:  まがる → まがって   まつ → まって',
            'む ぶ → んで:  のむ → のんで   よぶ → よんで',
            'く → いて:  かく → かいて   あるく → あるいて',
            'す → して:  はなす → はなして',
            'Exception: いく → いって (not いいて)',
          ],
        },
      },
      {
        check: {
          ask: 'What is the te-form of まがる, “to turn”?',
          replies: ['まがて', 'まがんで', 'まがって', 'まがいて'],
          right: 2,
          why: 'Verbs ending in る that are not -iru or -eru change る to って: magaru becomes magatte.',
        },
      },
      { phrase: { text: 'まっすぐ いって ください', say: 'massugu itte kudasai · mahs-soo-goo eet-teh koo-dah-sigh', means: 'Please go straight' } },
      { speak: { text: 'まっすぐ いって ください', say: 'massugu itte kudasai · mahs-soo-goo eet-teh koo-dah-sigh', means: 'Please go straight' } },
      { phrase: { text: 'つぎの かどを みぎに まがって ください', say: 'tsugi no kado o migi ni magatte kudasai', means: 'Please turn right at the next corner' } },
      { say: 'Notice the を: the corner is what you pass along or around, so it takes を. You will also hear しんごうを ひだりに まがって ください, “turn left at the light”.' },
      { speak: { text: 'つぎの かどを みぎに まがって ください', say: 'tsugi no kado o migi ni magatte kudasai', means: 'Please turn right at the next corner' } },
      { say: 'The te-form also links steps in a row: まっすぐ いって、みぎに まがって ください, “go straight, then turn right.” Each step but the last takes て.' },
      { say: 'Most Japanese streets have no names, so people give directions by landmarks: a convenience store, a corner, a traffic light, the koban police box.' },
      { say: 'To say how far, use あるいて, aruite, “on foot”, the te-form of あるく. Add ぐらい after a time for “about”: あるいて ごふんぐらい.' },
      { phrase: { text: 'ここから えきまで あるいて ごふん です', say: 'koko kara eki made aruite gofun desu', means: 'It is five minutes on foot from here to the station' } },
      { say: 'And if you cannot follow, the te-form helps again: ゆっくり はなして ください, “speak slowly, please”, or もう いちど おねがいします, “once more, please”.' },
      { phrase: { text: 'ゆっくり はなして ください', say: 'yukkuri hanashite kudasai · yook-koo-ree hah-nah-shee-teh koo-dah-sigh', means: 'Please speak slowly' } },
      // lab: the calligraphy desk, a map on the practice grid
      {
        lab: {
          title: 'Following a map at the calligraphy desk',
          at: 1,
          intro: 'Come to the calligraphy desk. Haruka has drawn a little street map on the grid, and she will give you directions. Follow along with your finger.',
          steps: [
            { do: 'Put your finger on the station', see: 'Haruka paints a square and says: “ここが えきです。 ゆうびんきょくは ちかい です。” Here is the station. The post office is close.' },
            {
              do: 'She says “まっすぐ いって ください”',
              ask: 'What do you do?',
              replies: ['Go straight', 'Turn right', 'Wait here'],
              right: 0,
              why: 'Massugu itte kudasai: please go straight. Itte is the te-form of いく, an exception to the usual pattern.',
            },
            {
              do: 'She says “つぎの かどを みぎに まがって ください”',
              ask: 'At the next corner, which way do you turn?',
              replies: ['Left', 'Right', 'Back'],
              right: 1,
              why: 'Migi is right: tsugi no kado o migi ni magatte kudasai. She traces the corner in ink.',
            },
            {
              do: 'She adds “ゆうびんきょくは ひだりに あります”',
              ask: 'Where is the post office?',
              replies: ['On the left', 'On the right', 'Straight ahead'],
              right: 0,
              why: 'Hidari is left. So after turning right, the post office is on your left side.',
            },
            { do: 'Ask her to say it again', see: 'You say “もう いちど おねがいします。” Haruka laughs and repeats it slowly, tracing the route with her brush. “ここから あるいて ごふん です。” Five minutes on foot.' },
          ],
          record: 'Write the route Haruka gave you, step by step, in romaji or kana.',
          after: 'Three little words and one verb form: that is almost every set of directions you will ever hear. Say them out loud on every walk.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please go straight', accept: ['まっすぐ いって ください', 'まっすぐいってください', 'massugu itte kudasai'], hint: 'massugu … kudasai' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Excuse me, where is the station?', accept: ['すみません、えきは どこ ですか', 'すみません えきは どこ ですか', 'すみませんえきはどこですか', 'sumimasen eki wa doko desu ka', 'sumimasen, eki wa doko desu ka'], hint: 'sumimasen, eki wa …' } },
      {
        listen: {
          text: 'つぎの かどを ひだりに まがって ください',
          ask: 'What are you asked to do?',
          replies: ['Turn left at the next corner', 'Turn right at the light', 'Go straight to the corner'],
          right: 0,
          why: 'Tsugi no kado o hidari ni magatte kudasai: turn left at the next corner. Hidari, left, is the key word.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the directions from your home to a nearby place, three steps, using まっすぐ, みぎ or ひだり and a te-form.',
          example: 'まっすぐ いって ください。 つぎの かどを みぎに まがって ください。 コンビニは ひだりに あります。',
        },
      },
      { say: 'You can now ask the way and follow it. Next, we use those same patterns to ride trains and buses.' },
    ],
    recap: [
      'まっすぐ is straight, みぎ is right, ひだり is left. Ask “すみません、… は どこ ですか”.',
      'The te-form plus ください makes a polite request: -iru / -eru verbs drop る (みて); others change by ending (って, んで, いて, して).',
      'いく is the exception: いって. かえる and はいる follow the って pattern.',
      'Turn at a corner with “かどを みぎに まがって ください”. Ask for help: ゆっくり はなして ください, もう いちど おねがいします.',
    ],
    words: [
      { term: 'まっすぐ (massugu)', means: 'straight ahead', say: 'mahs-soo-goo' },
      { term: 'みぎ (migi)', means: 'right', say: 'mee-gee' },
      { term: 'ひだり (hidari)', means: 'left', say: 'hee-dah-ree' },
      { term: 'かど (kado)', means: 'corner', say: 'kah-doh' },
      { term: 'つぎの (tsugi no)', means: 'next', say: 'tsoo-gee noh' },
      { term: 'しんごう (shingō)', means: 'traffic light', say: 'sheen-goh' },
      { term: 'まがる／まがって (magaru, magatte)', means: 'to turn; turn (te-form)', say: 'mah-gah-roo, mah-gaht-teh' },
      { term: 'いって (itte)', means: 'go (te-form of いく)', say: 'eet-teh' },
      { term: 'あるいて (aruite)', means: 'on foot; walking', say: 'ah-roo-ee-teh' },
      { term: 'ゆっくり (yukkuri)', means: 'slowly', say: 'yook-koo-ree' },
      { term: 'もう いちど (mō ichido)', means: 'once more', say: 'moh ee-chee-doh' },
      { term: 'ゆうびんきょく (yūbinkyoku)', means: 'post office', say: 'yoo-been-kyoh-koo' },
    ],
    homework: {
      deed: 'Give directions in Japanese from your door to a nearby place',
      how: 'Choose a place within ten minutes’ walk of home. Write the directions in Japanese with まっすぐ, みぎ or ひだり, かど and at least two te-forms. Say them aloud as if to a visitor, then walk it once and check them. Does anything need fixing?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'jpn104-3',
    title: 'Trains and buses: tickets, platforms and transfers',
    minutes: 14,
    goals: [
      'Buy a ticket and ask which platform a train leaves from',
      'Ask whether a train goes to or stops at your station',
      'Ride with a transfer, and follow the announcements and manners of a train',
    ],
    steps: [
      {
        say: 'Today we ride. Japan’s trains are on time, frequent and everywhere, so even a beginner can use them. Learn a dozen sentences and you can go anywhere.',
        board: {
          title: 'JPN 104 · Trains and buses',
          lines: [
            'しんじゅくまで おとな ひとり おねがいします。',
            'しぶやで のりかえて ください。',
            'この でんしゃは しぶやに いきますか。',
          ],
        },
      },
      {
        say: 'Here are the words of a station. Take a look at the board, and say each one aloud.',
        board: {
          title: 'At the station',
          lines: [
            'えき eki — station     ホーム hōmu — platform',
            'でんしゃ densha — train     バス basu — bus',
            'きっぷ kippu — ticket     かいさつ kaisatsu — ticket gate',
            'のりば noriba — boarding place (bus stop)',
            '～ばんせん ～bansen — platform number ～',
          ],
        },
      },
      { phrase: { text: 'でんしゃに のります', say: 'densha ni norimasu · den-shah nee noh-ree-mahss', means: 'I ride (take) the train' } },
      { speak: { text: 'バスに のります', say: 'basu ni norimasu · bah-soo nee noh-ree-mahss', means: 'I ride (take) the bus' } },
      { say: 'In big cities most people tap an IC card, like Suica or PASMO, at the gate. You can also buy a paper ticket from the machine or at the window.' },
      {
        say: 'At the window, say where you are going, who it is for, and how many. The word for adult is おとな, and for child こども. Ticket is きっぷ.',
        board: {
          title: 'Buying a ticket',
          lines: [
            'しんじゅくまで おとな ひとり おねがいします。',
            'きっぷを にまい ください。 — Two tickets, please.',
            'かたみち ですか、おうふく ですか。',
            '(one way or round trip?)',
            'いくら ですか。 — ひゃく ごじゅう えん です。',
          ],
        },
      },
      { phrase: { text: 'しんじゅくまで おとな ひとり おねがいします', say: 'shinjuku made otona hitori onegaishimasu', means: 'To Shinjuku, one adult, please' } },
      { speak: { text: 'きっぷを にまい ください', say: 'kippu o nimai kudasai · keep-poo oh nee-migh koo-dah-sigh', means: 'Two tickets, please' } },
      {
        say: 'Now the questions you will ask on the platform. Does this train go to my station? Does it stop there? Which platform? When is the next one?',
        board: {
          title: 'Questions at the platform',
          lines: [
            'この でんしゃは しぶやに いきますか。',
            'しぶやに とまりますか。 — Does it stop at Shibuya?',
            'なんばんせん ですか。 — Which platform?',
            'つぎの でんしゃは なんじ ですか。',
            'はい、いきます。 / いいえ、いきません。',
          ],
        },
      },
      { phrase: { text: 'この でんしゃは しぶやに いきますか', say: 'kono densha wa shibuya ni ikimasu ka · koh-noh den-shah wah shee-boo-yah nee ee-kee-mahss kah', means: 'Does this train go to Shibuya?' } },
      { speak: { text: 'なんばんせん ですか', say: 'nanbansen desu ka · nahm-bahn-sen dess kah', means: 'Which platform is it?' } },
      { say: 'Buses differ by city. On some you board at the back and pay at the front when you get off. On others you pay as you board. Check the sign.' },
      { say: 'Trains come in kinds: ふつう futsū, the local that stops everywhere, きゅうこう kyūkō, express, and とっきゅう tokkyū, limited express.' },
      {
        say: 'To change trains, say のりかえます, norikaemasu. To get off, おります, orimasu. And the te-form gets you the instructions you will hear.',
        board: {
          title: 'Transfer and get off',
          lines: [
            'しんじゅくで のりかえて ください。',
            '— Please change trains at Shinjuku.',
            'つぎの えきで おりて ください。',
            '— Please get off at the next station.',
            'さんばんせんで まって ください。',
          ],
        },
      },
      {
        check: {
          ask: 'What is the te-form of のりかえる, “to change trains”?',
          replies: ['のりかえって', 'のりかえて', 'のりかんで', 'のりかいて'],
          right: 1,
          why: 'Norikaeru ends in -eru, so drop る and add て: norikaete. Kaeru alone (to return) is the exception that uses って.',
        },
      },
      {
        check: {
          ask: 'Which question asks which platform the train leaves from?',
          replies: ['なんばんせん ですか', 'なんじ ですか', 'いくら ですか'],
          right: 0,
          why: 'Nan is what and bansen is platform number: nanbansen desu ka. Nanji asks the time and ikura the price.',
        },
      },
      { phrase: { text: 'しんじゅくで のりかえて ください', say: 'shinjuku de norikaete kudasai · sheen-joo-koo deh noh-ree-kah-eh-teh koo-dah-sigh', means: 'Please change trains at Shinjuku' } },
      {
        say: 'On the train itself you will hear announcements. They follow a pattern. The next stop is called out twice, and warnings follow.',
        board: {
          title: 'Announcements',
          lines: [
            'つぎは しんじゅく、しんじゅく です。',
            '— The next stop is Shinjuku.',
            'ドアが しまります。ごちゅうい ください。',
            '— The doors are closing. Please be careful.',
          ],
        },
      },
      { say: 'And the manners that make a train ride smooth. Set your phone to silent, マナーモード, mana mōdo. Keep your voice low, and do not take calls.' },
      { say: 'Let people get off first, and line up at the marks painted on the platform. Most riders are quiet, and that quiet is part of the trip.' },
      {
        check: {
          ask: 'Your phone rings on a crowded train in Tokyo. What is the polite thing to do?',
          replies: ['Answer loudly so the caller hears', 'Step out and talk in the aisle', 'Silence it and call back later, off the train', 'Hand it to the person next to you'],
          right: 2,
          why: 'Calls on trains are considered rude. Keep the phone on マナーモード, silent, and call back from the platform or a quiet place.',
        },
      },
      // lab: the demonstration table, a model station
      {
        lab: {
          title: 'A trip through the model station',
          at: 0,
          intro: 'Come to the demonstration table. I have a brass model station here, with a ticket machine, a gate and two platforms. Let’s take a trip.',
          steps: [
            { do: 'Walk up to the ticket machine', see: 'The route map shows a price beside every station. The machine has an English button, but you will read the prices yourself.' },
            {
              do: 'The price next to Shibuya reads ひゃく ごじゅう えん',
              ask: 'How much is the fare?',
              replies: ['¥150', '¥1,500', '¥115'],
              right: 0,
              why: 'Hyaku is 100 and gojū is 50: ¥150. Sen would make it 1,000 and more.',
            },
            {
              do: 'Ask the station staff which platform',
              ask: 'They say “さんばんせん です。” Which platform?',
              replies: ['Platform 1', 'Platform 3', 'Platform 5'],
              right: 1,
              why: 'San is three, so sanbansen: platform 3. Pick the one that the signs above you show.',
            },
            { do: 'Listen to the announcement', see: 'A calm voice says: “つぎは しぶや、しぶや です。” The next stop is Shibuya, repeated twice. Your station.' },
            {
              do: 'Staff tell you “しんじゅくで のりかえて ください”',
              ask: 'What should you do at Shinjuku?',
              replies: ['Get off and change trains', 'Stay on the train', 'Buy another ticket'],
              right: 0,
              why: 'Norikaemasu is to change trains. Norikaete kudasai is the polite request: please change trains at Shinjuku.',
            },
          ],
          record: 'Write the trip you took in order: the ticket, the platform, the stops, the transfer.',
          after: 'That is a real trip, with a real transfer. Every train and bus line in Japan runs on the same few phrases.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Does this train go to Shibuya?', accept: ['この でんしゃは しぶやに いきますか', 'このでんしゃはしぶやにいきますか', 'kono densha wa shibuya ni ikimasu ka'], hint: 'kono densha wa … ikimasu ka' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please change trains at Shinjuku', accept: ['しんじゅくで のりかえて ください', 'しんじゅくでのりかえてください', 'shinjuku de norikaete kudasai'], hint: 'shinjuku de … kudasai' } },
      {
        listen: {
          text: 'つぎは しんじゅく、しんじゅく です',
          ask: 'What does the announcement say?',
          replies: ['The doors are closing', 'The next stop is Shinjuku', 'This train goes to Shibuya'],
          right: 1,
          why: 'Tsugi wa Shinjuku, Shinjuku desu: the next stop is Shinjuku. The name is repeated so you can catch it.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the sentences you would need for a trip: buying a ticket, asking the platform, transferring.',
          example: 'しぶやまで おとな ひとり おねがいします。 なんばんせん ですか。 しんじゅくで のりかえます。',
        },
      },
      { say: 'Tickets, platforms, announcements and a transfer. You can ride a train in Japan. Next time, the signs you will see along the way.' },
    ],
    recap: [
      'At the window: place まで, who and how many, おねがいします. Counters: おとな, こども, ひとり, にまい.',
      'On the platform ask この でんしゃは … に いきますか, … に とまりますか, なんばんせん ですか.',
      'のります is ride, おります is get off, のりかえます is change trains. Requests use the te-form: のりかえて ください.',
      'On the train: silent phone, low voice, let people off first. Listen for つぎは … です.',
    ],
    words: [
      { term: 'でんしゃ (densha)', means: 'train', say: 'den-shah' },
      { term: 'バス (basu)', means: 'bus', say: 'bah-soo' },
      { term: 'きっぷ (kippu)', means: 'ticket', say: 'keep-poo' },
      { term: 'ホーム (hōmu)', means: 'platform', say: 'hoh-moo' },
      { term: 'ばんせん (bansen)', means: 'platform number', say: 'bahn-sen' },
      { term: 'のります (norimasu)', means: 'ride; board', say: 'noh-ree-mahss' },
      { term: 'おります (orimasu)', means: 'get off', say: 'oh-ree-mahss' },
      { term: 'のりかえます (norikaemasu)', means: 'change trains; transfer', say: 'noh-ree-kah-eh-mahss' },
      { term: 'おとな (otona)', means: 'adult', say: 'oh-toh-nah' },
      { term: 'かたみち／おうふく (katamichi, ōfuku)', means: 'one way / round trip', say: 'kah-tah-mee-chee, oh-foo-koo' },
      { term: 'つぎ (tsugi)', means: 'next', say: 'tsoo-gee' },
      { term: 'とまります (tomarimasu)', means: 'stop', say: 'toh-mah-ree-mahss' },
    ],
    homework: {
      deed: 'Plan a Japanese train trip with a transfer, in Japanese',
      how: 'Pick two stations in Japan that need a transfer (use Google Maps or a train app). Write, in Japanese, what you would say at the ticket window, at the platform and at the transfer, in at least six sentences. Say them aloud as a role-play, both parts.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'jpn104-4',
    title: 'Station kanji: 駅, 入口, 出口, 北 南 東 西',
    minutes: 14,
    goals: [
      'Read 駅, 入口, 出口 and the four compass kanji on a station sign',
      'Read 右, 左, 上, 下 and 中 where they appear on signs',
      'Read a station name and an exit sign such as 東京駅 and 東口',
    ],
    steps: [
      {
        say: 'You can now ride a train. This last lesson is about reading what you see. Station signs are full of kanji, and a few dozen cover nearly all of them.',
        board: {
          title: 'JPN 104 · Station kanji',
          lines: [
            '駅 えき station',
            '入口 いりぐち entrance    出口 でぐち exit',
            '北 南 東 西 — north, south, east, west',
          ],
        },
      },
      { say: 'Big stations also show hiragana, romaji and English, often Chinese and Korean too. Small ones may show only kanji, and then the kanji is all you have.' },
      {
        say: 'The most common sign of all is 駅, eki. It has 14 strokes, so just recognize it. It ends nearly every station name, like 東京駅.',
        board: {
          title: '駅 and the doors',
          lines: [
            '駅 えき — station',
            '入 いる／はいる — enter',
            '出 でる／だす — go out',
            '口 くち — mouth; an opening',
            '入口 いりぐち   出口 でぐち',
          ],
        },
      },
      { phrase: { text: '駅', say: 'eki · eh-kee', means: 'station' } },
      { say: '口 is a box. Write the left side first, then the top and right side in one stroke, and close the bottom last, so the box is sealed.' },
      { say: 'To make 入口 and 出口, put 口 after 入 or 出. The 口 changes from kuchi to guchi in the middle of a word. Iriguchi and deguchi.' },
      { phrase: { text: '出口', say: 'deguchi · deh-goo-chee', means: 'exit' } },
      { speak: { text: '入口', say: 'iriguchi · ee-ree-goo-chee', means: 'entrance' } },
      {
        check: {
          ask: 'You see an arrow pointing to 出口. What is it?',
          replies: ['The entrance', 'The exit', 'The ticket gate'],
          right: 1,
          why: '出 means to go out, so 出口 is the exit, deguchi. 入口 is the entrance, iriguchi. Large stations have many of both.',
        },
      },
      {
        say: 'Now the four directions. In Japanese they come in the order east, west, south, north: 東西南北, tōzai nanboku. Each one also names an exit.',
        board: {
          title: '東 西 南 北',
          lines: [
            '東 ひがし east    西 にし west',
            '南 みなみ south    北 きた north',
            '東口 ひがしぐち    西口 にしぐち',
            '南口 みなみぐち    北口 きたぐち',
            '東京 とうきょう — Tokyo (the eastern capital)',
          ],
        },
      },
      { say: 'A trick for 東: it is the sun 日 caught behind a tree 木. The sun rises behind the trees: east. And 北 began as two people back to back.' },
      { phrase: { text: '東口', say: 'higashiguchi · hee-gah-shee-goo-chee', means: 'east exit' } },
      { speak: { text: '北口', say: 'kitaguchi · kee-tah-goo-chee', means: 'north exit' } },
      {
        check: {
          ask: 'A friend says “meet me at the 西口.” Which exit is that?',
          replies: ['East exit', 'West exit', 'North exit', 'South exit'],
          right: 1,
          why: '西 is nishi, west: nishiguchi, the west exit. East is 東口 and the sign for south is 南口.',
        },
      },
      {
        say: 'A few more kanji appear on directional signs, so learn them now. Left and right, up and down, and the middle.',
        board: {
          title: '右 左 上 下 中',
          lines: [
            '右 みぎ right    左 ひだり left',
            '上 うえ up; above    下 した down; below',
            '中 なか middle; inside',
            '右 has a mouth 口 — the hand you eat with',
            'Strokes: 上 下 3   中 4   右 左 5',
          ],
        },
      },
      { say: '右 and 左 look alike. Right starts with the sweeping stroke, left starts with the flat one. And the mouth in 右 is a good way to remember it.' },
      { phrase: { text: '右', say: 'migi · mee-gee', means: 'right' } },
      {
        say: 'Now put them together the way a real sign does. Station names end in 駅. Train destinations end in 行き, said ゆき, yuki: “bound for”.',
        board: {
          title: 'Real signs',
          lines: [
            '東京駅 とうきょうえき — Tokyo Station',
            '新宿駅 しんじゅくえき — Shinjuku Station',
            '東口 ひがしぐち — east exit',
            '渋谷行き しぶやゆき — bound for Shibuya',
            '(行き: yuki, sometimes iki)',
          ],
        },
      },
      { say: 'You do not know 京, 新, 宿, 渋 or 行 yet, but you can already read 駅 on the end. And now every station sign has at least one thing you recognize.' },
      { speak: { text: '東京駅', say: 'tōkyō eki · toh-kyoh eh-kee', means: 'Tokyo Station' } },
      // lab: the calligraphy desk, painting a station sign
      {
        lab: {
          title: 'Painting a station sign',
          at: 1,
          intro: 'Come to the calligraphy desk. Haruka paints signs for the Sakura Pavilion’s little train, and she wants you to check her spelling.',
          steps: [
            { do: 'Watch her write 口', see: 'Three strokes: the left side down, then the top and right side in one stroke, and the bottom closes the box last. “ちいさい はこ ですね。” — a small box, isn’t it?' },
            {
              do: 'She paints a sign with an arrow: 北口',
              ask: 'Which exit is the sign pointing to?',
              replies: ['North exit', 'South exit', 'East exit'],
              right: 0,
              why: '北 is kita, north: kitaguchi, the north exit. 南 is south, with a longer shape and nine strokes.',
            },
            {
              do: 'She asks you about 入',
              ask: 'How many strokes does 入 have?',
              replies: ['2', '3', '5'],
              right: 0,
              why: 'Two strokes, left sweep first, then the right sweep. It looks like 人 (person), but 入 enters.',
            },
            {
              do: 'She holds up a card: 東京駅',
              ask: 'How do you read it?',
              replies: ['とうきょうえき', 'にしぐち', 'いりぐち'],
              right: 0,
              why: '東 is east, 京 is capital, 駅 is station: Tōkyō-eki, Tokyo Station. You can read it by now.',
            },
            { do: 'Write 出口 yourself', see: 'You paint 出 with five strokes and 口 with three. Haruka checks each stroke, nods and marks it with a little circle: “じょうず ですね！” Very good.' },
          ],
          record: 'Write the kanji of today with their readings, and one sign you could read in Japan.',
          after: 'You now read the signs on any Japanese station. Next time you see a station photo online, try reading its kanji.',
        },
      },
      { translate: { ask: 'Write the reading of 出口 in romaji', accept: ['でぐち', 'deguchi'], hint: 'de…' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): east exit', accept: ['東口', 'ひがしぐち', 'higashiguchi', 'higashi guchi'], hint: 'higashi…' } },
      {
        listen: {
          text: 'みなみぐち',
          ask: 'Which exit did you hear?',
          replies: ['North exit', 'South exit', 'West exit'],
          right: 1,
          why: 'Minami is south, 南: minamiguchi, the south exit. Kita would be north and nishi west.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the station kanji of today with their readings, and a way you will remember each of the four compass kanji.',
          example: '駅 えき · 入口 いりぐち · 出口 でぐち · 東 ひがし (sun behind a tree) · 西 にし · 南 みなみ · 北 きた (two people back to back)',
        },
      },
      { say: 'You started with “konnichiwa”. You can now read, shop, order, ask the way and ride a train in Japanese. That is a real foundation. Well done.' },
    ],
    recap: [
      '駅 is station. 入口 is the entrance (iriguchi) and 出口 the exit (deguchi); 口 becomes ぐち inside a word.',
      'The directions are 東 ひがし, 西 にし, 南 みなみ and 北 きた, and each one makes an exit: 東口, 西口, 南口, 北口.',
      '右 is right, 左 is left, 上 is up, 下 is down and 中 is middle or inside.',
      'Names end in 駅 (東京駅), and trains show 行き (yuki): bound for.',
    ],
    words: [
      { term: '駅 (eki)', means: 'station', say: 'eh-kee' },
      { term: '入口 (iriguchi)', means: 'entrance', say: 'ee-ree-goo-chee' },
      { term: '出口 (deguchi)', means: 'exit', say: 'deh-goo-chee' },
      { term: '東 (higashi)', means: 'east', say: 'hee-gah-shee' },
      { term: '西 (nishi)', means: 'west', say: 'nee-shee' },
      { term: '南 (minami)', means: 'south', say: 'mee-nah-mee' },
      { term: '北 (kita)', means: 'north', say: 'kee-tah' },
      { term: '右 (migi)', means: 'right', say: 'mee-gee' },
      { term: '左 (hidari)', means: 'left', say: 'hee-dah-ree' },
      { term: '上 (ue)', means: 'up; above', say: 'oo-eh' },
      { term: '下 (shita)', means: 'down; below', say: 'shee-tah' },
      { term: '中 (naka)', means: 'middle; inside', say: 'nah-kah' },
      { term: '東京駅 (Tōkyō eki)', means: 'Tokyo Station', say: 'toh-kyoh eh-kee' },
    ],
    homework: {
      deed: 'Read ten Japanese station signs and write each kanji by hand',
      how: 'Find photos of Japanese station signs online (search a station name plus its kanji, such as 東京駅). Read ten signs aloud using the kanji from today. Then write the 13 kanji by hand in the right stroke order, five times each.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which sentence is right for “There is a dog in the yard”?',
    replies: ['にわに いぬが あります', 'にわで いぬが います', 'にわに いぬが います', 'にわを いぬが います'],
    right: 2,
    why: 'A dog is an animal, so います, and the place takes に: niwa ni inu ga imasu.',
  },
  {
    ask: 'You want to ask where the restroom is. What do you say?',
    replies: ['トイレが いますか', 'トイレは どこ ですか', 'どこの トイレ ですか', 'トイレを どこ ですか'],
    right: 1,
    why: 'Toire wa doko desu ka: thing, は, どこ, です, か. It is the standard question for any place.',
  },
  {
    ask: 'ほんは つくえの したに あります. Where is the book?',
    replies: ['On the desk', 'Under the desk', 'Behind the desk', 'Next to the desk'],
    right: 1,
    why: 'した shita is under. Ue would be on, ushiro behind and tonari next to.',
  },
  {
    ask: 'Someone tells you “みぎに まがって ください”. What do you do?',
    replies: ['Go straight', 'Turn left', 'Wait', 'Turn right'],
    right: 3,
    why: 'Migi is right, and magatte kudasai is “please turn”. Hidari would be left.',
  },
  {
    ask: 'What is the te-form of みる, “to look”?',
    replies: ['みって', 'みいて', 'みて', 'みんで'],
    right: 2,
    why: 'Miru ends in -iru, so drop る and add て: mite. Other endings don’t apply.',
  },
  {
    ask: 'What is the te-form of いく, “to go”, the exception?',
    replies: ['いいて', 'いって', 'いきて', 'いんで'],
    right: 1,
    why: 'Verbs ending in く normally become いて, but いく is the one exception: itte.',
  },
  {
    ask: 'At the ticket window you want one adult ticket to Shibuya. Which sentence works?',
    replies: ['しぶやに おとな ひとり です', 'おとなが しぶやを ひとり ください', 'しぶやまで おとな ひとり おねがいします', 'おとなの しぶやで ひとり'],
    right: 2,
    why: 'Destination まで, adult, one person, おねがいします: shibuya made otona hitori onegaishimasu.',
  },
  {
    ask: 'You hear “しんじゅくで のりかえて ください.” What should you do?',
    replies: ['Get off and take the next train from there', 'Buy a ticket to Shinjuku', 'Stay on the train past Shinjuku', 'Wait at Shinjuku for a friend'],
    right: 0,
    why: 'Norikaemasu is to change trains. The te-form with kudasai makes it a request: please change trains at Shinjuku.',
  },
  {
    ask: 'A sign shows 出口 with an arrow. What does it mean?',
    replies: ['Entrance', 'Exit', 'Ticket gate', 'Platform'],
    right: 1,
    why: '出 is to go out and 口 is an opening: 出口, deguchi, exit.',
  },
  {
    ask: 'Your friend says to meet at the 東口. Which exit is that?',
    replies: ['West exit', 'North exit', 'South exit', 'East exit'],
    right: 3,
    why: '東 is higashi, east: higashiguchi, the east exit. West is 西口, north 北口, south 南口.',
  },
];
