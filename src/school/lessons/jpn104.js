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
              replies: ['トイレは どこ ですか。', 'トイレが いますか。', 'トイレを どこ ですか。'],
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
            'む ぶ ぬ → んで:  のむ → のんで   よぶ → よんで',
            'く → いて (ぐ → いで):  かく → かいて   あるく → あるいて',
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
              why: 'San is three, so sanbansen: platform 3.',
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
        say: 'You can now ride a train. This last lesson is about reading what you see. Station signs are full of kanji, and a handful will take you far.',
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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'jpn104-5',
    title: 'Longer directions: corners, crossings and distances',
    minutes: 14,
    goals: [
      'Count corners with ひとつめ, ふたつめ and みっつめ, and follow a chain of steps',
      'Understand “cross the street”, “cross the bridge” and “turn at the light”',
      'Say how far a place is, in minutes on foot and in meters',
    ],
    steps: [
      {
        say: 'Welcome to Practice. In the first unit you learned the pieces. Now we put them together until real directions feel easy. Today: longer routes.',
        board: {
          title: 'JPN 104 · Longer directions',
          lines: [
            'ふたつめの かどを ひだりに まがって ください。',
            'しんごうを わたって、まっすぐ いって ください。',
            'ここから ひゃくメートル です。',
          ],
        },
      },
      { say: 'A real answer to “Where is the station?” is rarely one step. It is more like: go straight, cross the road, turn at the second corner. So we count.' },
      {
        say: 'You counted hitotsu, futatsu, mittsu in JPN 103. Add め, me, and you have first, second and third. Say the corner after it, with の.',
        board: {
          title: 'First, second, third',
          lines: [
            'ひとつめ hitotsume — the first',
            'ふたつめ futatsume — the second',
            'みっつめ mittsume — the third',
            'みっつめの かどを みぎに まがって ください。',
            '— Turn right at the third corner.',
          ],
        },
      },
      { phrase: { text: 'ふたつめの かどを ひだりに まがって ください', say: 'futatsume no kado o hidari ni magatte kudasai', means: 'Please turn left at the second corner' } },
      { speak: { text: 'みっつめの かどを みぎに まがって ください', say: 'mittsume no kado o migi ni magatte kudasai', means: 'Please turn right at the third corner' } },
      {
        say: 'Next, crossing. わたります, watarimasu, is to cross. The を marks the thing you cross, just as it marked the corner you turn at.',
        board: {
          title: 'Crossing',
          lines: [
            'みちを わたって ください。 — Please cross the street.',
            'はしを わたって ください。 — Please cross the bridge.',
            'しんごうを みぎに まがって ください。',
            '— Turn right at the traffic light.',
            'わたる → わたって (る → って)',
          ],
        },
      },
      { say: 'One fun trap: はし means bridge, and はし also means chopsticks. The pitch of your voice differs a little, but the situation tells you which one it is.' },
      { phrase: { text: 'はしを わたって ください', say: 'hashi o watatte kudasai · hah-shee oh wah-taht-teh koo-dah-sigh', means: 'Please cross the bridge' } },
      { speak: { text: 'みちを わたって ください', say: 'michi o watatte kudasai · mee-chee oh wah-taht-teh koo-dah-sigh', means: 'Please cross the street' } },
      {
        check: {
          ask: 'Which one means “Please turn left at the traffic light”?',
          replies: ['しんごうを ひだりに まがって ください', 'しんごうを ひだりに わたって ください', 'しんごうが ひだりに まがって ください'],
          right: 0,
          why: 'Shingō o hidari ni magatte kudasai. You turn (まがる) at the light and cross (わたる) a street or bridge. The を marks the place you turn at.',
        },
      },
      {
        say: 'Now distance. People say how long it takes on foot, or how many meters. Notice すぐ, sugu, which means right away: すぐ そこ です, “it is right there”.',
        board: {
          title: 'How far?',
          lines: [
            'あるいて ごふん です。 — Five minutes on foot.',
            'あるいて じゅっぷん です。 — Ten minutes on foot.',
            'ここから ひゃくメートル です。 — 100 meters.',
            'すぐ そこ です。 — It is right there.',
            'すこし とおい です。 — It is a little far.',
          ],
        },
      },
      { phrase: { text: 'すぐ そこ です', say: 'sugu soko desu · soo-goo soh-koh dess', means: 'It is right there' } },
      { speak: { text: 'ここから ひゃくメートル です', say: 'koko kara hyaku mētoru desu · koh-koh kah-rah hyah-koo meh-toh-roo dess', means: 'It is 100 meters from here' } },
      { phrase: { text: 'ここから えきまで あるいて じゅっぷん です', say: 'koko kara eki made aruite juppun desu · koh-koh kah-rah eh-kee mah-deh ah-roo-ee-teh joop-poon dess', means: 'From here to the station is ten minutes on foot' } },
      { say: 'When you give directions yourself, point with your whole open hand, palm up. In Japan that looks polite, and a single pointing finger can look rude.' },
      { say: 'A real fact that helps you read listings and maps in Japan: they count 80 meters as one minute on foot, and round up. So 450 meters is “6 minutes”.' },
      {
        say: 'Last piece: chaining. In a chain, only the last verb says ください. Every verb before it wears the te-form, like beads on a string.',
        board: {
          title: 'A chain of steps',
          lines: [
            'まっすぐ いって、',
            'しんごうを わたって、',
            'ふたつめの かどを ひだりに まがって ください。',
            '1 go straight · 2 cross · 3 turn left at the second corner',
          ],
        },
      },
      {
        check: {
          ask: 'You hear “まっすぐ いって、ふたつめの かどを みぎに まがって ください”. What is the route?',
          replies: ['Go straight, then turn right at the second corner', 'Turn right at the first corner, then go straight', 'Go straight, then turn left at the second corner'],
          right: 0,
          why: 'Massugu itte, then futatsume no kado o migi ni magatte kudasai. Straight first, then right at the second corner. Only the last verb carries ください.',
        },
      },
      { say: 'A mistake to catch: the corner you are standing on does not count. Count the corners ahead of you, starting with the first one you reach.' },
      { say: 'To check yourself, draw the route as a small map with arrows. If the drawing reaches the place, your Japanese worked. If not, find the broken step.' },
      {
        solve: {
          title: 'How many minutes on a listing?',
          prompt: 'A rental listing says the station is 450 meters from the apartment. Listings in Japan count 80 meters as 1 minute and round any leftover up. How many minutes does the listing say?',
          answer: 6,
          unit: 'minutes',
          hints: ['Divide the distance by 80.', '450 ÷ 80 = 5.625. Fractions are rounded up, not down.'],
          solution: '450 ÷ 80 = 5.625. Listings round up to the next whole minute, so the listing says 6 minutes (あるいて ろっぷん).',
          after: 'Good. Now when you see a walking time on a listing, you can check it with a calculator.',
        },
      },
      {
        lab: {
          title: 'The map with a river and a bridge',
          at: 1,
          intro: 'Come to the calligraphy desk. Haruka has painted a map with a river, a bridge and two traffic lights. Follow her directions with your finger.',
          steps: [
            { do: 'Put your finger on the station', see: 'Haruka paints a square and a long street: “ここが えきです。まっすぐ いって ください。” The street runs to a river.' },
            {
              do: 'She says “はしを わたって ください”',
              ask: 'What do you do at the river?',
              replies: ['Cross the bridge', 'Turn left along the river', 'Wait at the bridge'],
              right: 0,
              why: 'Hashi o watatte kudasai: please cross the bridge. Your finger crosses the painted river.',
            },
            {
              do: 'She adds “ふたつめの しんごうを ひだりに まがって ください”',
              ask: 'Where do you turn?',
              replies: ['Left at the second light', 'Left at the first light', 'Right at the second light'],
              right: 0,
              why: 'Futatsume is second, shingō is the light, hidari is left. Count two lights, then turn left.',
            },
            {
              do: 'She says “ここから あるいて ななふん です”',
              ask: 'How far is the bank from here?',
              replies: ['Seven minutes on foot', 'Seventy minutes on foot', 'Seventeen minutes on foot'],
              right: 0,
              why: 'Nana is seven, and fun is minutes: nanafun, seven minutes. Seventeen would be じゅうななふん.',
            },
            { do: 'Say the whole route back to her', see: 'You say it slowly, chaining the steps. Haruka circles the bank in red ink: “そうです！じょうず です！” Yes, that’s right! Well done!' },
          ],
          record: 'Write the whole route Haruka gave you in order, with the words for first, second and third.',
          after: 'That is a real set of directions. Now you can follow a route with several steps.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please turn left at the second corner', accept: ['ふたつめの かどを ひだりに まがって ください', 'ふたつめのかどをひだりにまがってください', 'futatsume no kado o hidari ni magatte kudasai'], hint: 'futatsume no … kudasai' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please cross the bridge', accept: ['はしを わたって ください', 'はしをわたってください', 'hashi o watatte kudasai'], hint: 'hashi o … kudasai' } },
      {
        listen: {
          text: 'しんごうを わたって、まっすぐ いって ください',
          ask: 'What are you asked to do first?',
          replies: ['Cross at the light', 'Go straight', 'Turn left'],
          right: 0,
          why: 'Shingō o watatte, massugu itte kudasai. Crossing comes first in the chain, then going straight.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write directions from your front door to a nearby place in three steps: one crossing or turn, one counted corner and one distance.',
          example: 'みちを わたって、ふたつめの かどを みぎに まがって ください。あるいて ごふん です。',
        },
      },
      { say: 'You can now follow and give a chain of steps. Next, we drill the te-form until it comes out without thinking.' },
    ],
    recap: [
      'Add め to count corners: ひとつめ, ふたつめ, みっつめ. “ふたつめの かどを ひだりに まがって ください”.',
      'わたります is to cross: みちを わたって, はしを わたって. Turn at a light with しんごうを みぎに まがって.',
      'Distance: あるいて ごふん です, ひゃくメートル です, すぐ そこ です. Japanese listings count 80 meters as a minute and round up.',
      'In a chain, every verb but the last takes the te-form, and only the last one says ください.',
    ],
    words: [
      { term: 'ひとつめ／ふたつめ／みっつめ (hitotsume, futatsume, mittsume)', means: 'the first / second / third', say: 'hee-toh-tsoo-meh, foo-tah-tsoo-meh, meet-tsoo-meh' },
      { term: 'かど (kado)', means: 'corner', say: 'kah-doh' },
      { term: 'わたります／わたって (watarimasu, watatte)', means: 'to cross; cross (te-form)', say: 'wah-tah-ree-mahss, wah-taht-teh' },
      { term: 'みち (michi)', means: 'road; street', say: 'mee-chee' },
      { term: 'はし (hashi)', means: 'bridge', say: 'hah-shee' },
      { term: 'しんごう (shingō)', means: 'traffic light', say: 'sheen-goh' },
      { term: 'メートル (mētoru)', means: 'meter', say: 'meh-toh-roo' },
      { term: 'すぐ (sugu)', means: 'right away; very close', say: 'soo-goo' },
      { term: 'じゅっぷん (juppun)', means: 'ten minutes', say: 'joop-poon' },
      { term: 'ななふん (nanafun)', means: 'seven minutes', say: 'nah-nah-foon' },
    ],
    homework: {
      deed: 'Write and say directions for two real routes you walk, in Japanese',
      how: '1. Pick two short routes you really walk (home to a shop, a bus stop to a school).\n2. For each, write a chain of at least three steps in Japanese: a crossing or a turn, a counted corner, and a distance in minutes on foot.\n3. Say each route aloud while pointing the way, then keep the two written routes as a photo or a file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'jpn104-6',
    title: 'Te-form practice: the requests you will really use',
    minutes: 14,
    goals: [
      'Make the te-form of twelve common verbs without looking at a chart',
      'Catch the usual mistakes: wrong ending group, the exceptions and a bare dictionary form',
      'Ask politely for help at a counter, in a restaurant and in a taxi',
    ],
    steps: [
      {
        say: 'The te-form is the most useful tool you have, and it is a drill skill. Today we practice until you can do it fast, then use it in real situations.',
        board: {
          title: 'JPN 104 · Te-form practice',
          lines: [
            'ちょっと まって ください。 — One moment, please.',
            'これを みせて ください。 — Please show me this.',
            'ここで おろして ください。 — Let me out here.',
          ],
        },
      },
      {
        say: 'Here is the whole system on one board. Find the ending of the dictionary form, then change it. Practice saying each example out loud.',
        board: {
          title: 'The te-form by ending',
          lines: [
            'る う つ → って: かう → かって  まつ → まって',
            'む ぶ ぬ → んで: のむ → のんで  よぶ → よんで',
            'く → いて, ぐ → いで: かく → かいて  いそぐ → いそいで',
            'す → して: はなす → はなして  おろす → おろして',
            '-iru / -eru verbs: drop る: みる → みて  みせる → みせて',
          ],
        },
      },
      { phrase: { text: 'ちょっと まって ください', say: 'chotto matte kudasai · chot-toh maht-teh koo-dah-sigh', means: 'Please wait a moment' } },
      { speak: { text: 'ここに かいて ください', say: 'koko ni kaite kudasai · koh-koh nee kah-ee-teh koo-dah-sigh', means: 'Please write it here' } },
      {
        say: 'Now the mistakes people really make. First: one letter decides the group, so look at the last syllable. のむ ends in む, so it is のんで, never のみて.',
      },
      {
        say: 'Second: some look like -iru or -eru verbs but are not: かえる (return), はいる, はしる, きる (cut), しる. They use って. (きる, wear, is 着る and regular: きて.)',
        board: {
          title: 'Look-alikes that use って',
          lines: [
            'かえる → かえって (to return)',
            'はいる → はいって (to enter)',
            'はしる → はしって (to run)',
            'きる → きって (to cut)',
            'But かえる (to change) is a normal verb: かえて',
          ],
        },
      },
      { say: 'There are two verbs spelled かえる: return and change. Return uses って; change drops る. Check the meaning before you form the te-form.' },
      {
        check: {
          ask: 'What is the te-form of はいる, “to enter”?',
          replies: ['はいて', 'はいって', 'はいんで', 'はいりて'],
          right: 1,
          why: 'Hairu looks like an -iru verb, but it is one of the look-alikes: hairu becomes haitte. Memorize the five, and you can form the rest by ending.',
        },
      },
      {
        check: {
          ask: 'Which one is right for “Please write it here”?',
          replies: ['ここに かく ください', 'ここに かいて ください', 'ここに かきて ください', 'ここに かんで ください'],
          right: 1,
          why: 'かく ends in く, so it becomes かいて: koko ni kaite kudasai. かんで would be from a verb ending in む, and the dictionary form never goes before ください.',
        },
      },
      {
        say: 'Third mistake: saying みる ください. Never put the dictionary form before ください. A noun takes を ください; a verb takes the te-form.',
        board: {
          title: 'ください with a noun or a verb',
          lines: [
            'みずを ください。 — Water, please.',
            'みずを みせて ください。 — Please show me the water.',
            '✗ みる ください',
            '✓ みて ください — Please look.',
          ],
        },
      },
      {
        say: 'Now the taxi requests. Taxi doors in Japan open and close automatically from the driver’s seat, so don’t touch the door.',
        board: {
          title: 'In a taxi',
          lines: [
            'えきまで おねがいします。 — To the station, please.',
            'ここで おろして ください。 — Let me out here.',
            'いそいで ください。 — Please hurry.',
            'ここで とまって ください。 — Please stop here.',
          ],
        },
      },
      { phrase: { text: 'ここで おろして ください', say: 'koko de oroshite kudasai · koh-koh deh oh-roh-shee-teh koo-dah-sigh', means: 'Please let me out here' } },
      { phrase: { text: 'いそいで ください', say: 'isoide kudasai · ee-soh-ee-deh koo-dah-sigh', means: 'Please hurry' } },
      { phrase: { text: 'おしえて ください', say: 'oshiete kudasai · oh-shee-eh-teh koo-dah-sigh', means: 'Please tell me' } },
      { speak: { text: 'ここで とまって ください', say: 'koko de tomatte kudasai · koh-koh deh toh-maht-teh koo-dah-sigh', means: 'Please stop here' } },
      { speak: { text: 'これを みせて ください', say: 'kore o misete kudasai · koh-reh oh mee-seh-teh koo-dah-sigh', means: 'Please show me this' } },
      { say: 'To check yourself on any te-form, say the dictionary form, name its last syllable, and only then change it. Slow and right beats fast and wrong.' },
      { say: 'Mistake number four is speed. Learners rush, slip on the ending and pick the wrong group. A one-second pause to name the ending fixes most errors.' },
      { say: 'Here is a good habit: when you meet a new verb, learn its te-form with it. Then a new word always comes ready to use in a request.' },
      { say: 'To ask for information, use おしえて ください, oshiete kudasai, “please tell me”. It is the te-form of おしえる, to teach or tell, an -eru verb: drop the る.' },
      {
        solve: {
          title: 'Make the te-form',
          prompt: 'What is the te-form of よぶ (yobu), “to call”? Type it in kana or romaji.',
          answer: 'よんで',
          accept: ['yonde'],
          hints: ['Look at the last syllable: ぶ.', 'ぶ, む and ぬ all become んで.'],
          solution: 'よぶ ends in ぶ, so it becomes よんで (yonde). With ください: よんで ください, “please call (a taxi or a person)”.',
          after: 'Right. ぶ, む and ぬ always give んで.',
        },
      },
      {
        solve: {
          title: 'Make another te-form',
          prompt: 'What is the te-form of いそぐ (isogu), “to hurry”? Type it in kana or romaji.',
          answer: 'いそいで',
          accept: ['isoide'],
          hints: ['The last syllable is ぐ.', 'く becomes いて, and ぐ becomes いで.'],
          solution: 'いそぐ ends in ぐ. The ending ぐ becomes いで: いそいで (isoide). “いそいで ください” is “please hurry”.',
          after: 'Good. The ぐ group is small, so it is easy to forget it. You didn’t.',
        },
      },
      {
        lab: {
          title: 'Requests at the noodle counter',
          at: 2,
          intro: 'Come to the noodle counter. Daigo is busy at lunch, and he will give you three requests. Use the te-form in your answers.',
          steps: [
            {
              do: 'Daigo says “ここに なまえを かいて ください”',
              ask: 'What does he want?',
              replies: ['You to write your name here', 'You to read the menu', 'You to wait outside'],
              right: 0,
              why: 'Kaite is the te-form of かく, to write. A restaurant often asks you to write your name on a waiting list.',
            },
            { do: 'He adds “ちょっと まって ください”', see: 'He points to the stools by the curtain. You sit and wait a few minutes. The steam from the pots smells of soy and ginger.' },
            {
              do: 'You want to look at the menu',
              ask: 'How do you ask him to show you the menu?',
              replies: ['メニューを みせて ください', 'メニューを みて ください', 'メニューを みせる ください'],
              right: 0,
              why: 'Show is みせる, an -eru verb, so みせて. “みて ください” would mean “please look at the menu”, which asks him to look. And the dictionary form never goes with ください.',
            },
            {
              do: 'Daigo says “ゆっくり たべて ください”',
              ask: 'What is he telling you?',
              replies: ['Please eat slowly (take your time)', 'Please pay at the door', 'Please come again tomorrow'],
              right: 0,
              why: 'Yukkuri is slowly and tabete is the te-form of たべる. It is a friendly thing to say to a guest.',
            },
          ],
          record: 'Write three requests you could make in a restaurant, each with a te-form verb.',
          after: 'Well done. The te-form is polite, short and works everywhere.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please wait a moment', accept: ['ちょっと まって ください', 'ちょっとまってください', 'chotto matte kudasai'], hint: 'chotto … kudasai' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please tell me', accept: ['おしえて ください', 'おしえてください', 'oshiete kudasai'], hint: 'oshiete …' } },
      {
        listen: {
          text: 'ここで おろして ください',
          ask: 'Where might you hear this?',
          replies: ['In a taxi, asking to get out', 'At a ticket gate', 'In a shop, asking for a bag'],
          right: 0,
          why: 'Oroshite is the te-form of おろす, to let down or let out. A passenger says it to a taxi driver.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write four verbs you use a lot, then their te-forms with ください, and sort them by ending group.',
          example: 'のむ → のんで (む) · まつ → まって (つ) · かく → かいて (く) · みる → みて (-iru)',
        },
      },
      { say: 'The te-form is no longer a table to read; it is a skill. Next unit, we use it at work. First, a few more practice lessons in the places you will go.' },
    ],
    recap: [
      'Find the last syllable first: う つ る → って, む ぶ ぬ → んで, く → いて, ぐ → いで, す → して; -iru and -eru verbs drop る.',
      'かえる (return), はいる, はしる, きる (cut) and しる take って. かえる (change) is a normal verb: かえて.',
      'A noun takes を ください; a verb needs the te-form first. Never みる ください.',
      'Taxi and counter requests: ここで おろして ください, いそいで ください, これを みせて ください, おしえて ください.',
    ],
    words: [
      { term: 'ちょっと (chotto)', means: 'a little; a moment', say: 'chot-toh' },
      { term: 'まつ／まって (matsu, matte)', means: 'to wait; wait (te-form)', say: 'mah-tsoo, maht-teh' },
      { term: 'かく／かいて (kaku, kaite)', means: 'to write; write (te-form)', say: 'kah-koo, kah-ee-teh' },
      { term: 'よぶ／よんで (yobu, yonde)', means: 'to call; call (te-form)', say: 'yoh-boo, yohn-deh' },
      { term: 'みせる／みせて (miseru, misete)', means: 'to show; show (te-form)', say: 'mee-seh-roo, mee-seh-teh' },
      { term: 'おしえる／おしえて (oshieru, oshiete)', means: 'to tell; to teach; tell (te-form)', say: 'oh-shee-eh-roo, oh-shee-eh-teh' },
      { term: 'いそぐ／いそいで (isogu, isoide)', means: 'to hurry; hurry (te-form)', say: 'ee-soh-goo, ee-soh-ee-deh' },
      { term: 'おろす／おろして (orosu, oroshite)', means: 'to let out; let out (te-form)', say: 'oh-roh-soo, oh-roh-shee-teh' },
      { term: 'タクシー (takushī)', means: 'taxi', say: 'tah-koo-shee' },
      { term: 'なまえ (namae)', means: 'name', say: 'nah-mah-eh' },
    ],
    homework: {
      deed: 'Make a te-form card deck of 12 verbs and test yourself aloud',
      how: '1. On 12 index cards or a notes app, write twelve verbs in the dictionary form, such as のむ, まつ, かく, はなす, いそぐ, みる, たべる, かえる (return).\n2. On the back write the te-form and its ending group.\n3. Shuffle, say each te-form aloud with ください, and check the back. Put the verbs you missed in a pile and try them again the next day.\n4. Take a photo of your cards.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'jpn104-7',
    title: 'Floors, elevators and finding places inside buildings',
    minutes: 13,
    goals: [
      'Count floors with the changing endings: いっかい, にかい, さんがい',
      'Ask which floor something is on and understand the answer',
      'Read a simple floor guide and name elevators, escalators and stairs',
    ],
    steps: [
      {
        say: 'Cities in Japan are full of tall buildings: department stores, station buildings, hospitals. Getting around means getting around inside them too.',
        board: {
          title: 'JPN 104 · Inside buildings',
          lines: [
            'トイレは なんがいに ありますか。',
            'さんがいに あります。',
            'エレベーターは あそこ です。',
          ],
        },
      },
      { say: 'One helpful thing: Japan numbers floors like the U.S. The ground floor is the first floor, いっかい, not the zero floor. The basement is ちか, chika.' },
      {
        say: 'Floors take the counter かい, and the sound changes with the number. Say each of them out loud. Notice the odd ones: 3 is がい, 6 is ろっかい, 8 is はっかい.',
        board: {
          title: 'Counting floors',
          lines: [
            '1 いっかい   2 にかい   3 さんがい',
            '4 よんかい   5 ごかい   6 ろっかい',
            '7 ななかい   8 はっかい   9 きゅうかい',
            '10 じゅっかい   ちか いっかい — B1 (basement)',
            'なんがい — which floor?',
          ],
        },
      },
      { phrase: { text: 'さんがい', say: 'sangai · sahn-guy', means: 'third floor' } },
      { speak: { text: 'ろっかい', say: 'rokkai · roke-kigh', means: 'sixth floor' } },
      { say: 'Say each floor number out loud once or twice. The sound changes are the whole difficulty here, so your mouth has to learn them, not just your eyes.' },
      { say: 'To ask which floor, use なんがい, “what floor”. “トイレは なんがいに ありますか”. The answer is a number and に あります.' },
      { phrase: { text: 'トイレは なんがいに ありますか', say: 'toire wa nangai ni arimasu ka · toh-ee-reh wah nahn-guy nee ah-ree-mahss kah', means: 'Which floor is the restroom on?' } },
      {
        check: {
          ask: 'Which one is “the fourth floor”?',
          replies: ['よんがい', 'よんかい', 'しかい', 'よかい'],
          right: 1,
          why: 'Four is よん before かい: yonkai. Only three (さんがい) switches to がい. Don’t say しかい or よかい for floors.',
        },
      },
      {
        say: 'The things you want inside a building have simple names. Most are katakana, which you read well already. Say them to yourself.',
        board: {
          title: 'In a building',
          lines: [
            'エレベーター — elevator     エスカレーター — escalator',
            'かいだん — stairs     ちか — basement',
            'レストラン — restaurant     コインロッカー — coin locker',
            'ほんや — bookstore     おみやげ — souvenirs',
            'トイレは あそこ です。 — The restroom is over there.',
          ],
        },
      },
      { phrase: { text: 'かいだんは あそこ です', say: 'kaidan wa asoko desu · kigh-dahn wah ah-soh-koh dess', means: 'The stairs are over there' } },
      { speak: { text: 'レストランは なんがいに ありますか', say: 'resutoran wa nangai ni arimasu ka · reh-soo-toh-rahn wah nahn-guy nee ah-ree-mahss kah', means: 'Which floor is the restaurant on?' } },
      { phrase: { text: 'エレベーターは どこ ですか', say: 'erebētā wa doko desu ka · eh-reh-beh-tah wah doh-koh dess kah', means: 'Where is the elevator?' } },
      { say: 'A floor guide in a store is a list of floors and what is on them. Read it from the top down, find the thing you want and then the number beside it.' },
      {
        say: 'Here is a short guide. Notice that you can read every word. “レストランは よんかい、ほんやは ごかい、トイレは さんがい に あります.”',
        board: {
          title: 'A floor guide',
          lines: [
            'ごかい — ほんや',
            'よんかい — レストラン',
            'さんがい — トイレ、コインロッカー',
            'にかい — おみやげ',
            'いっかい — いりぐち   ちか いっかい — フード',
          ],
        },
      },
      { speak: { text: 'おみやげは にかいに あります', say: 'omiyage wa nikai ni arimasu · oh-mee-yah-geh wah nee-kigh nee ah-ree-mahss', means: 'The souvenirs are on the second floor' } },
      {
        solve: {
          title: 'Read the floor guide',
          prompt: 'A store says: レストランは よんかい、ほんやは ごかい、トイレは さんがい に あります. The bookstore (ほんや) is on which floor? Type the number.',
          answer: 5,
          unit: 'floor',
          hints: ['Find ほんや in the sentence.', 'ほんやは ごかい: ご is five.'],
          solution: 'ほんや is the bookstore, and ほんやは ごかい says it is on the fifth floor. The restaurant is on four and the restrooms on three.',
          after: 'Yes. Read the thing, then the number beside it.',
        },
      },
      { say: 'If you cannot read the guide, you can still point to a word and ask: これは なんがい ですか. Pointing and asking is always allowed.' },
      { say: 'Notice that the answer can also use position words from the first unit: エレベーターの となり, かいだんの うしろ. That is how you say where it is on the floor.' },
      {
        check: {
          ask: 'Someone says “トイレは ちか いっかい に あります”. Where do you go?',
          replies: ['Down to the basement floor', 'Up to the first floor', 'Up to the second floor'],
          right: 0,
          why: 'ちか is the basement, and ちか いっかい is the first floor below ground, B1. Ground level is いっかい, without ちか.',
        },
      },
      {
        say: 'If you hear “この かいに あります”, it means “It is on this floor”. And “うえ” and “した”, from the first unit, tell you to go up or down.',
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Where is the elevator?', accept: ['エレベーターは どこ ですか', 'エレベーターはどこですか', 'erebētā wa doko desu ka', 'erebeta wa doko desu ka'], hint: 'erebētā wa … desu ka' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Which floor is the restaurant on?', accept: ['レストランは なんがいに ありますか', 'レストランはなんがいにありますか', 'resutoran wa nangai ni arimasu ka'], hint: 'resutoran wa nangai …' } },
      {
        listen: {
          text: 'トイレは にかいに あります',
          ask: 'Which floor is the restroom on?',
          replies: ['Second floor', 'Third floor', 'First floor'],
          right: 0,
          why: 'Nikai is the second floor. Sangai would be three and ikkai one. Listen for the number before かい.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: how does the ending of かい change with the floor number, and which ones are tricky?',
          look: ['さんがい', 'ろっかい', 'はっかい', 'いっかい'],
          model: 'Most numbers go before かい as they are: にかい, よんかい, ごかい. But 1 is いっかい, 3 is さんがい, 6 is ろっかい, 8 is はっかい and 10 is じゅっかい. Those change their sound, and so learn those first.',
        },
      },
      { say: 'Now you can find your way inside a building as well. Next, one more skill for the platform: reading a timetable.' },
    ],
    recap: [
      'Floors: いっかい, にかい, さんがい, よんかい, ごかい, ろっかい, ななかい, はっかい, きゅうかい, じゅっかい. ちか is the basement.',
      'Ask “… は なんがいに ありますか”. The answer is “さんがいに あります”.',
      'Read a floor guide thing first, then the number: レストランは よんかい.',
      'Elevator, escalator and stairs are エレベーター, エスカレーター and かいだん; the ground floor is the first floor.',
    ],
    words: [
      { term: 'かい／がい (kai, gai)', means: 'floor (counter)', say: 'kigh, guy' },
      { term: 'いっかい (ikkai)', means: 'first floor', say: 'eek-kigh' },
      { term: 'にかい (nikai)', means: 'second floor', say: 'nee-kigh' },
      { term: 'さんがい (sangai)', means: 'third floor', say: 'sahn-guy' },
      { term: 'ろっかい (rokkai)', means: 'sixth floor', say: 'roke-kigh' },
      { term: 'なんがい (nangai)', means: 'which floor', say: 'nahn-guy' },
      { term: 'ちか (chika)', means: 'basement', say: 'chee-kah' },
      { term: 'エレベーター (erebētā)', means: 'elevator', say: 'eh-reh-beh-tah' },
      { term: 'エスカレーター (esukarētā)', means: 'escalator', say: 'eh-soo-kah-reh-tah' },
      { term: 'かいだん (kaidan)', means: 'stairs', say: 'kigh-dahn' },
      { term: 'コインロッカー (koin rokkā)', means: 'coin locker', say: 'koh-een roke-kah' },
    ],
    homework: {
      deed: 'Read a real floor guide in Japanese and quiz yourself on it',
      how: '1. Search online for the floor guide (フロアガイド) of a Japanese department store or station building, such as one in Tokyo or Osaka.\n2. Find five things on it that you can read, and write each one with its floor in Japanese, like おみやげは にかい.\n3. Cover the answers and quiz yourself aloud, then save the page or a screenshot with your list.',
      link: 'https://www.japan-guide.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'jpn104-8',
    title: 'Reading a timetable and a departure board',
    minutes: 14,
    goals: [
      'Read times, departure and arrival, and train types on a board',
      'Work out how long to wait and how long a ride takes',
      'Ask when the next train or the last train leaves',
    ],
    steps: [
      {
        say: 'A train in Japan leaves at the minute on the board. So learn to read the board, and you always know when to be there.',
        board: {
          title: 'JPN 104 · Timetables and boards',
          lines: [
            'つぎの でんしゃは なんじに でますか。',
            'しゅうでんは なんじ ですか。',
            '9じ 40ぷんに でます。 10じ 25ふんに つきます。',
          ],
        },
      },
      {
        say: 'Many boards use a 24-hour clock. Afternoon hours go on past twelve: 15:30 is 3:30 PM, さんじ はん. Subtract twelve to find the afternoon hour.',
        board: {
          title: 'The 24-hour clock',
          lines: [
            '9:05 → くじ ごふん',
            '13:10 → ごご いちじ じゅっぷん (1:10 PM)',
            '15:30 → ごご さんじ はん (3:30 PM)',
            '23:45 → ごご じゅういちじ よんじゅうごふん',
            'ごぜん — AM     ごご — PM',
          ],
        },
      },
      {
        say: 'A printed board may use kanji, like 8時05分. 時 is hour and 分 is minute. Just recognize them; the digits are the numbers.',
      },
      { say: 'Why the 24-hour clock? Because trains run from early morning past midnight, and a board must never leave a doubt. Say the PM times with ごご to be safe.' },
      { phrase: { text: 'でんしゃは 9じ 40ぷんに でます', say: 'densha wa kuji yonjuppun ni demasu · den-shah wah koo-jee yon-joop-poon nee deh-mahss', means: 'The train leaves at 9:40' } },
      { speak: { text: '10じ 25ふんに つきます', say: 'jūji nijūgofun ni tsukimasu · joo-jee nee-joo-goh-foon nee tsoo-kee-mahss', means: 'It arrives at 10:25' } },
      { say: 'でます, demasu, is leaves, and つきます, tsukimasu, is arrives. Boards also show 発, hatsu, “departs”, and 着, chaku, “arrives”. Just recognize them.' },
      {
        say: 'Here is a made-up board. Read across: time, type of train, destination, platform. ふつう is local, きゅうこう express, とっきゅう limited express.',
        board: {
          title: 'A departure board',
          lines: [
            '8:18  きゅうこう  東京 行き  2ばんせん',
            '8:33  ふつう      東京 行き  1ばんせん',
            '8:40  とっきゅう  新宿 行き  3ばんせん',
            '8:48  ふつう      東京 行き  1ばんせん',
            '行き — bound for     ふつう — stops at every station',
          ],
        },
      },
      {
        check: {
          ask: 'It is 8:20. Which train on the board is the next one to Tokyo, 東京 行き?',
          replies: ['8:18 express', '8:33 local', '8:40 limited express', '8:48 local'],
          right: 1,
          why: '8:18 has already gone. The next Tokyo train after 8:20 is the 8:33 local, ふつう, from platform 1. The 8:40 goes to Shinjuku.',
        },
      },
      { say: 'Now check your own reading with numbers. Subtract the times and compare with what the board says. If the two disagree, read the board again.' },
      {
        check: {
          ask: 'A board shows 15:30. Which time is that?',
          replies: ['3:30 AM', '5:30 PM', '3:30 PM', '1:30 PM'],
          right: 2,
          why: '15 − 12 = 3, so 15:30 is 3:30 in the afternoon: ごご さんじ はん.',
        },
      },
      {
        solve: {
          title: 'How long until the train?',
          prompt: 'It is 8:20 and you stand on platform 1. The next train to Tokyo, a local, leaves at 8:33. How many minutes do you wait?',
          answer: 13,
          unit: 'minutes',
          hints: ['Count from 8:20 up to 8:30, then 3 more.', '10 + 3 = 13.'],
          solution: 'From 8:20 to 8:33 is 13 minutes. You can say それまで じゅうさんぷん, “thirteen minutes until then”.',
          after: 'Good. Reading the board and the clock together is the real skill.',
        },
      },
      {
        solve: {
          title: 'How long is the ride?',
          prompt: 'The train leaves at 9:40 and arrives at 10:25. How many minutes is the ride?',
          answer: 45,
          unit: 'minutes',
          hints: ['From 9:40 to 10:00 is 20 minutes.', 'Then add the 25 minutes from 10:00 to 10:25.'],
          solution: '9:40 to 10:00 is 20 minutes, and 10:00 to 10:25 is 25 more. 20 + 25 = 45 minutes, よんじゅうごふん.',
        },
      },
      {
        say: 'Two questions to keep in your pocket. “Next train” is つぎの でんしゃ, and “last train” is しゅうでん, shūden. Missing the last train happens, so ask early.',
        board: {
          title: 'Two useful questions',
          lines: [
            'つぎの でんしゃは なんじに でますか。',
            '— When does the next train leave?',
            'しゅうでんは なんじ ですか。',
            '— What time is the last train?',
          ],
        },
      },
      { say: 'Mistake to catch: ふん and ぷん. After 1, 3, 4, 6, 8 and 10 it is ぷん: いっぷん, さんぷん, よんぷん, ろっぷん, はっぷん, じゅっぷん. Say them aloud.' },
      { say: 'To check your own reading, say the time aloud before you look away. If you can say it, you can hear it too, and then the announcement will make sense.' },
      { phrase: { text: 'つぎの でんしゃは なんじに でますか', say: 'tsugi no densha wa nanji ni demasu ka · tsoo-gee noh den-shah wah nahn-jee nee deh-mahss kah', means: 'What time does the next train leave?' } },
      { phrase: { text: 'しゅうでんは なんじ ですか', say: 'shūden wa nanji desu ka · shoo-den wah nahn-jee dess kah', means: 'What time is the last train?' } },
      { phrase: { text: 'きゅうこうは 8じ 18ぷんに でます', say: 'kyūkō wa hachiji jūhappun ni demasu · kyoo-koh wah hah-chee-jee joo-hahp-poon nee deh-mahss', means: 'The express leaves at 8:18' } },
      { speak: { text: 'ふつうは 8じ 33ぷんに でます', say: 'futsū wa hachiji sanjūsanpun ni demasu · foo-tsoo wah hah-chee-jee sahn-joo-sahn-poon nee deh-mahss', means: 'The local leaves at 8:33' } },
      { speak: { text: 'でんしゃが おくれて います', say: 'densha ga okurete imasu · den-shah gah oh-koo-reh-teh ee-mahss', means: 'The train is delayed' } },
      { say: 'That last one you will hear in announcements. Treat おくれて います as a set phrase for now: it is “is running late”. The grammar behind it comes in JPN 201.' },
      {
        lab: {
          title: 'Reading the model timetable',
          at: 0,
          intro: 'Come to the demonstration table. The brass model station has a timetable board with little brass tiles. Read it with me.',
          steps: [
            { do: 'Read the first line of the board', see: 'The tile says 8:33 ふつう 東京 行き 1ばんせん. A local train to Tokyo at 8:33, from platform 1.' },
            {
              do: 'Ask the staff model “つぎの とっきゅうは なんじ ですか”',
              ask: 'The board shows 8:40 for the limited express. How do you say it?',
              replies: ['はちじ よんじゅっぷん', 'はちじ よんふん', 'よじ はちじゅっぷん'],
              right: 0,
              why: 'Hachiji is eight o’clock and yonjuppun is forty minutes. Forty is よんじゅっぷん with a small っ.',
            },
            {
              do: 'A tile turns to show おくれて います',
              ask: 'What does it mean?',
              replies: ['The train is running late', 'The train has left', 'The train is full'],
              right: 0,
              why: 'Okurete imasu is the set phrase for “running late”. It is worth knowing when you have a transfer.',
            },
            { do: 'Check the last tile of the day', see: 'The tile says しゅうでん 23:58. The last train leaves at 23:58, two minutes before midnight. Don’t plan to catch it at the last second.' },
          ],
          record: 'Write the time of the next train to Tokyo in Japanese, and how many minutes you would wait.',
          after: 'You read a real board. In Unit 3, we will do this for real trips.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): What time is the last train?', accept: ['しゅうでんは なんじ ですか', 'しゅうでんはなんじですか', 'shūden wa nanji desu ka', 'shuuden wa nanji desu ka', 'shuden wa nanji desu ka'], hint: 'shūden wa … desu ka' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): The train arrives at 10:25', accept: ['でんしゃは 10じ 25ふんに つきます', 'でんしゃはじゅうじにじゅうごふんにつきます', 'densha wa juuji nijuugofun ni tsukimasu', 'densha wa jūji nijūgofun ni tsukimasu'], hint: 'densha wa … ni tsukimasu' } },
      {
        listen: {
          text: 'ごご さんじ はんに でます',
          ask: 'When does it leave?',
          replies: ['3:30 PM', '3:30 AM', '5:30 PM'],
          right: 0,
          why: 'ごご is PM, さんじ is three o’clock and はん is half past: 3:30 PM.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three sentences about a real train trip you could take: when it leaves, when it arrives and how long it takes.',
          example: 'でんしゃは 9じ 40ぷんに でます。10じ 25ふんに つきます。よんじゅうごふん です。',
        },
      },
      { say: 'That finishes Practice. You can follow a route, form the te-form, find a floor and read a board. Next, we go to work, with real cases.' },
    ],
    recap: [
      'Boards use the 24-hour clock: 15:30 is ごご さんじ はん. 時 is hour and 分 is minute; 発 departs and 着 arrives.',
      'でます is leaves and つきます is arrives. Types: ふつう local, きゅうこう express, とっきゅう limited express; 行き is bound for.',
      'To find a wait or a ride, subtract the times. 8:20 to 8:33 is 13 minutes; 9:40 to 10:25 is 45.',
      'Useful questions: つぎの でんしゃは なんじに でますか, しゅうでんは なんじ ですか. おくれて います means running late.',
    ],
    words: [
      { term: 'でます (demasu)', means: 'leaves; goes out', say: 'deh-mahss' },
      { term: 'つきます (tsukimasu)', means: 'arrives', say: 'tsoo-kee-mahss' },
      { term: 'ふつう (futsū)', means: 'local train', say: 'foo-tsoo' },
      { term: 'きゅうこう (kyūkō)', means: 'express train', say: 'kyoo-koh' },
      { term: 'とっきゅう (tokkyū)', means: 'limited express train', say: 'toke-kyoo' },
      { term: 'しゅうでん (shūden)', means: 'last train', say: 'shoo-den' },
      { term: 'ごぜん／ごご (gozen, gogo)', means: 'AM / PM', say: 'goh-zen, goh-goh' },
      { term: 'はん (han)', means: 'half past', say: 'hahn' },
      { term: 'おくれて います (okurete imasu)', means: 'is running late', say: 'oh-koo-reh-teh ee-mahss' },
      { term: '行き (yuki)', means: 'bound for', say: 'yoo-kee' },
    ],
    homework: {
      deed: 'Plan a day trip from a real timetable and write it in Japanese',
      how: '1. Open a route search (Google Maps works in many cities) and pick two stations in Japan, such as Tokyo to Yokohama.\n2. Choose a morning departure and write in Japanese when the train leaves and arrives, and how many minutes the ride takes.\n3. Write one more line for the last train home.\n4. Say your three lines aloud, then save the screenshot and your lines.',
      link: 'https://maps.google.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'jpn104-9',
    title: 'On the job: giving directions to a Japanese visitor',
    minutes: 14,
    goals: [
      'Greet a visitor and ask where they are going, politely',
      'Answer with あちら, a short route and a map you draw',
      'Say honestly that you need to check, instead of guessing',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. Each lesson is now a real case. Today you work at a hotel desk, an info table or a shop, and a Japanese visitor needs the way.',
        board: {
          title: 'JPN 104 · A visitor asks the way',
          lines: [
            'いらっしゃいませ。どちらへ いきますか。',
            'えきは あちら です。',
            'ちずを かきます。',
          ],
        },
      },
      { say: 'This happens in many American cities. The visitor speaks Japanese to you because they hope you can help. Even a little makes them feel welcome.' },
      {
        say: 'Start with a greeting, then ask where they are going. どちら is a more polite どこ, and へ marks the direction you go, much as に did.',
        board: {
          title: 'Welcome and ask',
          lines: [
            'いらっしゃいませ。 — Welcome.',
            'どちらへ いきますか。 — Where are you going?',
            'どうぞ。 — Please; here you are.',
            'おてつだい します。 — I will help you.',
          ],
        },
      },
      { phrase: { text: 'いらっしゃいませ。どちらへ いきますか', say: 'irasshaimase. dochira e ikimasu ka', means: 'Welcome. Where are you going?' } },
      {
        say: 'There is a polite set to match ここ, そこ, あそこ and どこ. こちら, そちら, あちら and どちら mean this way, that way, that way over there and which way.',
        board: {
          title: 'The polite set',
          lines: [
            'こちら — this way (or this person)',
            'そちら — that way (near you)',
            'あちら — that way, over there',
            'どちら — which way? (polite どこ)',
            'えきは あちら です。 — The station is that way.',
          ],
        },
      },
      { phrase: { text: 'えきは あちら です', say: 'eki wa achira desu', means: 'The station is that way' } },
      { say: 'Point with your whole open hand, palm up, as you say あちら. A word and a gesture together are easier to follow than either alone.' },
      { speak: { text: 'トイレは こちら です', say: 'toire wa kochira desu', means: 'The restroom is this way' } },
      { phrase: { text: 'ここが えき です', say: 'koko ga eki desu', means: 'Here is the station' } },
      { say: 'Next, a short route. Give at most three steps, and use what you practiced: まっすぐ, a counted corner, a turn and the minutes on foot.' },
      {
        say: 'If the route is longer than three steps, don’t say it all. Draw it. A small map with your hotel, the station and arrows is easier than any words.',
        board: {
          title: 'Draw a map',
          lines: [
            'ちずを かきます。 — I will draw a map.',
            'ここが ホテル です。 — Here is the hotel.',
            'ここが えき です。 — Here is the station.',
            'ちずを みて ください。 — Please look at the map.',
            'きを つけて ください。 — Please take care.',
          ],
        },
      },
      { say: 'You can also show your phone. Open the map in walking mode, turn the screen to the guest and point. The guest reads the map, and you add the words.' },
      { phrase: { text: 'ちずを かきます', say: 'chizu o kakimasu', means: 'I will draw a map' } },
      { speak: { text: 'ちずを みて ください', say: 'chizu o mite kudasai', means: 'Please look at the map' } },
      {
        check: {
          ask: 'A guest asks for a pharmacy. Your route has five steps. What do you do?',
          replies: ['Say all five steps very fast', 'Say “あちら です” and walk away', 'Draw a small map and say the main steps'],
          right: 2,
          why: 'Draw the map: ちずを かきます. A drawing with two or three spoken steps works better than five steps in a language the guest hears fast.',
        },
      },
      {
        say: 'Now the hardest honest moment. If you are not sure, say so. すみません、わかりません, then ちょっと しらべます, “let me check”. And check on your phone.',
        board: {
          title: 'If you are not sure',
          lines: [
            'すみません、わかりません。 — Sorry, I don’t know.',
            'ちょっと しらべます。 — Let me check.',
            'ちょっと まって ください。 — One moment, please.',
          ],
        },
      },
      { speak: { text: 'すみません、ちょっと しらべます', say: 'sumimasen, chotto shirabemasu', means: 'Sorry, let me check' } },
      { say: 'A wrong direction can cost a stranger twenty minutes. An honest “let me check” costs ten seconds. Use a map app’s walking mode and show the screen.' },
      {
        check: {
          ask: 'A guest asks for the museum and you are not sure of the way. What is the best answer?',
          replies: ['あちら です', 'すみません、ちょっと しらべます', 'わかりません、さようなら'],
          right: 1,
          why: 'Say you will check: sumimasen, chotto shirabemasu. A guess may send them the wrong way, and a plain “I don’t know” leaves them with nothing.',
        },
      },
      { say: 'Numbers help the guest decide. “Five minutes on foot” says walk, while “forty minutes” says take a taxi or a train. Give the time as well as the way.' },
      {
        solve: {
          title: 'How long to tell the guest',
          prompt: 'The museum is 640 meters from the hotel. A map app counts about 80 meters a minute on foot. How many minutes do you tell the guest?',
          answer: 8,
          unit: 'minutes',
          hints: ['Divide the distance by 80.', '640 ÷ 80 = 8.'],
          solution: '640 ÷ 80 = 8. You tell the guest あるいて はっぷん です, “eight minutes on foot”.',
          after: 'Good. A number the guest can trust is half of good service.',
        },
      },
      {
        lab: {
          title: 'The hotel desk, with a guest',
          at: 1,
          intro: 'Come to the calligraphy desk. Haruka plays a guest at your hotel desk, with a phone in her hand. You are the helper. Answer her in Japanese.',
          steps: [
            { do: 'Greet her', see: 'You say “いらっしゃいませ。どちらへ いきますか。” Haruka smiles and answers: “えきへ いきます。” She is going to the station.' },
            {
              do: 'She asks “えきは どこ ですか”',
              ask: 'Which answer points her the right way, if the station is left of the door?',
              replies: ['えきは ひだり です', 'えきは うしろ です', 'えきは ここ です'],
              right: 0,
              why: 'Hidari is left. Say it and point with your whole hand, palm up. Ushiro is behind and koko is here.',
            },
            {
              do: 'She asks how far it is. It is 400 meters',
              ask: 'About how many minutes on foot is that?',
              replies: ['Five minutes (ごふん)', 'Fifty minutes (ごじゅっぷん)', 'Fifteen minutes (じゅうごふん)'],
              right: 0,
              why: '400 ÷ 80 = 5. Say あるいて ごふん です. The other times are ten times and three times too long.',
            },
            { do: 'Draw her a map on the practice grid', see: 'You paint a hotel square, a station square and an arrow. Haruka writes えき beside one square and nods. “ありがとう ございます！” You say “きを つけて ください。”' },
          ],
          record: 'Write the whole conversation from “いらっしゃいませ” to “きを つけて ください” in order.',
          after: 'That is a real guest and a real answer. You have greeted, asked, answered and drawn.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Where are you going?', accept: ['どちらへ いきますか', 'どちらへいきますか', 'dochira e ikimasu ka'], hint: 'dochira e …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please look at the map', accept: ['ちずを みて ください', 'ちずをみてください', 'chizu o mite kudasai'], hint: 'chizu o … kudasai' } },
      {
        listen: {
          text: 'まっすぐ いって、あるいて ごふん です',
          ask: 'What did the helper say?',
          replies: ['Go straight; it is five minutes on foot', 'Turn left; it is fifteen minutes by train', 'Cross the bridge; it is ten minutes away'],
          right: 0,
          why: 'Massugu itte, aruite gofun desu: go straight; five minutes on foot.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the three lines you would put on a hotel map for a guest going to the nearest station.',
          example: 'ここが ホテル です。まっすぐ いって、ふたつめの しんごうを みぎに まがって ください。あるいて ごふん です。',
        },
      },
      { say: 'A greeting, a question, a short route and a map: that is real work in Japanese. Next, a trip planned with an app.' },
    ],
    recap: [
      'Greet with いらっしゃいませ and ask どちらへ いきますか. Answer with こちら, そちら, あちら.',
      'Give three steps at most, use minutes on foot (about 80 meters a minute), and draw a map for anything longer.',
      'If you are not sure, say すみません、ちょっと しらべます and check on your phone. Never guess.',
      'Hand the map over with ちずを みて ください and finish with きを つけて ください.',
    ],
    words: [
      { term: 'いらっしゃいませ (irasshaimase)', means: 'welcome (said to a guest)', say: 'ee-rahs-shigh-mah-seh' },
      { term: 'どちら (dochira)', means: 'which way; where (polite)', say: 'doh-chee-rah' },
      { term: 'こちら／そちら／あちら (kochira, sochira, achira)', means: 'this way / that way / that way over there', say: 'koh-chee-rah, soh-chee-rah, ah-chee-rah' },
      { term: 'ちず (chizu)', means: 'map', say: 'chee-zoo' },
      { term: 'かきます (kakimasu)', means: 'write; draw', say: 'kah-kee-mahss' },
      { term: 'しらべます (shirabemasu)', means: 'check; look up', say: 'shee-rah-beh-mahss' },
      { term: 'わかりません (wakarimasen)', means: 'I don’t know; I don’t understand', say: 'wah-kah-ree-mah-sen' },
      { term: 'きを つけて ください (ki o tsukete kudasai)', means: 'please take care', say: 'kee oh tsoo-keh-teh koo-dah-sigh' },
      { term: 'どうぞ (dōzo)', means: 'please; here you are', say: 'doh-zoh' },
      { term: 'ホテル (hoteru)', means: 'hotel', say: 'hoh-teh-roo' },
    ],
    homework: {
      deed: 'Record a 30-second route in Japanese and draw its map',
      how: '1. Pick a route you know well, such as your front door to the nearest bus stop.\n2. Draw it as a small map and label two places in Japanese, like ここが うち です.\n3. Record a 30-second voice memo on your phone, in Japanese, saying どちらへ いきますか, then a route of up to three steps with minutes on foot, then きを つけて ください.\n4. Keep the map photo and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'jpn104-10',
    title: 'On the job: planning a trip with a route app and an IC card',
    minutes: 14,
    goals: [
      'Read the basic results of a route search: time, fare and transfers',
      'Compare two routes and tell a colleague which one and why',
      'Use an IC card and ask staff to charge it',
    ],
    steps: [
      {
        say: 'Today’s case. Your manager asks you to plan a colleague’s trip from Shinjuku to Yokohama. The fares here are made up; your app shows real ones.',
        board: {
          title: 'JPN 104 · Planning a trip',
          lines: [
            'ぜんぶで 35ふん かかります。',
            'りょうきんは 480えん です。',
            'のりかえは いっかい です。',
          ],
        },
      },
      {
        say: 'A route app such as Google Maps shows a few things on each route. You see them in Japanese on apps made in Japan, usually in kanji. Recognize them.',
        board: {
          title: 'What the app shows',
          lines: [
            '出発 しゅっぱつ — departure',
            '到着 とうちゃく — arrival',
            '乗換 のりかえ — transfer',
            '料金 りょうきん — fare',
            'のりかえ なし — no transfers',
          ],
        },
      },
      { say: 'You only need to recognize those kanji. Check the date and time the app is set to, because it starts with right now, not the day you travel.' },
      {
        say: 'To say how long it takes or what it costs, use かかります, kakarimasu: it takes. And ぜんぶで means in total.',
        board: {
          title: 'Saying the result',
          lines: [
            'ぜんぶで 35ふん かかります。 — 35 minutes in all.',
            'りょうきんは 480えん です。 — The fare is ¥480.',
            'のりかえは いっかい です。 — One transfer.',
            'のりかえは ありません。 — No transfers.',
          ],
        },
      },
      { phrase: { text: 'ぜんぶで 35ふん かかります', say: 'zenbu de sanjūgofun kakarimasu', means: 'It takes 35 minutes in all' } },
      { phrase: { text: 'りょうきんは 480えん です', say: 'ryōkin wa yonhyaku hachijū en desu', means: 'The fare is 480 yen' } },
      { phrase: { text: 'のりかえは ありません', say: 'norikae wa arimasen', means: 'There are no transfers' } },
      { speak: { text: 'のりかえは いっかい です', say: 'norikae wa ikkai desu', means: 'There is one transfer' } },
      { say: 'Here かい means times, as in one time. It is the same sound as floors, いっかい. Context tells you which: のりかえは いっかい is one transfer.' },
      {
        check: {
          ask: 'The app shows “乗換 2かい”. What does it mean?',
          replies: ['Two transfers', 'Two floors', 'Two tickets'],
          right: 0,
          why: '乗換 is norikae, transfer. Nikai after it means two times: two transfers. The same sound is “second floor” in a building, but here it is a count.',
        },
      },
      {
        say: 'Now compare two routes. Time, cost and transfers pull against each other. The faster one often costs more, and fewer transfers help with bags.',
        board: {
          title: 'Two routes (made-up numbers)',
          lines: [
            'A: 35ふん · 480えん · のりかえ いっかい',
            'B: 30ぷん · 580えん · のりかえ なし',
            'B is faster, costs ¥100 more, no transfers.',
            'Choose by the trip: bags? hurry? budget?',
          ],
        },
      },
      { say: 'Also leave room. In a big station the walk between platforms can be five to ten minutes. Never plan a two-minute transfer, and say the time you leave.' },
      {
        solve: {
          title: 'The cost for the team',
          prompt: 'Route A costs ¥480 a person. Route B costs ¥580 a person. Three colleagues travel. How many yen more does Route B cost the three of them together? (Made-up fares.)',
          answer: 300,
          unit: 'yen',
          hints: ['First find the difference for one person: 580 − 480.', '¥100 more each, times 3 people.'],
          solution: '580 − 480 = 100 yen more for one person. For three people it is 3 × 100 = 300 yen more.',
          after: 'Yes. Say it plainly in the message: Route B costs ¥300 more for the three of you.',
        },
      },
      {
        say: 'Most people in Japanese cities use an IC card, such as Suica or PASMO. Tap it at the gate. The big cards work across most cities, and you add money.',
        board: {
          title: 'IC cards',
          lines: [
            'ICカードを タッチします。 — Tap the IC card.',
            'スイカ · パスモ — two well-known cards',
            'ICカードに チャージします。 — Add money.',
            'せんえん チャージして ください。',
            '— Please charge ¥1,000.',
          ],
        },
      },
      { phrase: { text: 'ICカードに チャージします', say: 'IC kādo ni chājī shimasu', means: 'I add money to my IC card' } },
      { speak: { text: 'りょうきんは ぜんぶで 580えん です', say: 'ryōkin wa zenbu de gohyaku hachijū en desu', means: 'The fare is 580 yen in all' } },
      { speak: { text: 'せんえん チャージして ください', say: 'sen’en chāji shite kudasai', means: 'Please charge 1,000 yen' } },
      { say: 'Why say all this when the app has it? Because your colleague will ask you, and a clear sentence with the number in it is what a good planner gives.' },
      { say: 'チャージ is a する verb: チャージする, and the te-form is チャージして. Cards, apps and rules change, so check the current ones before you travel.' },
      {
        check: {
          ask: 'You want the staff to charge ¥3,000 on your card. Which is right?',
          replies: ['さんびゃくえん チャージして ください', 'さんまんえん チャージして ください', 'さんぜんえん チャージして ください'],
          right: 2,
          why: '3,000 is さんぜん: sanzen en. さんびゃく is 300 and さんまん is 30,000. Check the number before you say it, as money goes on the card.',
        },
      },
      {
        say: 'Last, tell it to your colleague. A plan someone else can follow has four things: when you leave, when you arrive, the transfers and the fare.',
        board: {
          title: 'The plan, as a message',
          lines: [
            'あした 9じ 40ぷんに しんじゅくえきを でます。',
            'ヨコハマえきに 10じ 15ふんに つきます。',
            'のりかえは いっかい です。',
            'りょうきんは 480えん です。',
          ],
        },
      },
      {
        lab: {
          title: 'Two routes on the brass tablet',
          at: 0,
          intro: 'Come to the demonstration table. The brass tablet shows two routes, A and B. Your colleague has two big suitcases. Choose well.',
          steps: [
            { do: 'Read the two routes', see: 'Route A shows 35ふん, 480えん, のりかえ いっかい. Route B shows 30ぷん, 580えん, のりかえ なし.' },
            {
              do: 'Check Route B’s transfers',
              ask: 'The tablet says のりかえ なし. What does that mean?',
              replies: ['There are no transfers', 'There is one transfer', 'The fare is free'],
              right: 0,
              why: 'Nashi means none. No transfers means one train the whole way, a gift when you carry bags.',
            },
            {
              do: 'Decide for your colleague with two big suitcases',
              ask: 'Which route do you recommend?',
              replies: ['Route A, because it is cheaper', 'Route B, because it has no transfers and is faster'],
              right: 1,
              why: 'With two big suitcases a train that goes straight through saves stairs and stress. ¥100 is a small price. Say why in the message.',
            },
            { do: 'Tap the card on the gate', see: 'The gate beeps and a low balance shows. You go to the machine and charge it with a round amount, せんえん, before you leave the station.' },
          ],
          record: 'Write the message for your colleague in Japanese: leave, arrive, transfers, fare.',
          after: 'That is the real job: read the app, choose, and tell it clearly.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please charge ¥1,000', accept: ['せんえん チャージして ください', 'せんえんチャージしてください', 'sen’en chāji shite kudasai', 'sen en chaji shite kudasai', 'sen’en chaji shite kudasai', 'sen-en chaji shite kudasai'], hint: 'sen’en … kudasai' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): There are no transfers', accept: ['のりかえは ありません', 'のりかえはありません', 'norikae wa arimasen'], hint: 'norikae wa …' } },
      {
        listen: {
          text: 'ぜんぶで よんじゅっぷん かかります',
          ask: 'How long does the trip take in all?',
          replies: ['Forty minutes', 'Fourteen minutes', 'Four minutes'],
          right: 0,
          why: 'よんじゅっぷん is forty minutes. The sound よん is four and じゅっぷん is ten minutes: four tens.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four-line trip message for a route you could really take: leaving, arriving, transfers and fare.',
          example: 'あした 9じに えきを でます。10じ 20ぷんに つきます。のりかえは いっかい です。りょうきんは 580えん です。',
        },
      },
      { say: 'You can now plan a trip, compare routes and say it in a few lines. Next, what to say when things go wrong.' },
    ],
    recap: [
      'Route apps show 出発 (leave), 到着 (arrive), 乗換 (transfer) and 料金 (fare). Check that the date and the time are the ones you mean.',
      'Say the result: ぜんぶで 35ふん かかります, りょうきんは 480えん です, のりかえは いっかい です.',
      'Compare routes by time, cost and transfers, and leave room for a long walk between platforms.',
      'IC cards such as Suica and PASMO are tapped at the gate. Ask staff: せんえん チャージして ください.',
    ],
    words: [
      { term: 'しゅっぱつ (shuppatsu)', means: 'departure', say: 'shoop-pah-tsoo' },
      { term: 'とうちゃく (tōchaku)', means: 'arrival', say: 'toh-chah-koo' },
      { term: 'りょうきん (ryōkin)', means: 'fare; fee', say: 'ryoh-keen' },
      { term: 'かかります (kakarimasu)', means: 'it takes (time or money)', say: 'kah-kah-ree-mahss' },
      { term: 'ぜんぶで (zenbu de)', means: 'in all; in total', say: 'zen-boo deh' },
      { term: 'のりかえ なし (norikae nashi)', means: 'no transfers', say: 'noh-ree-kah-eh nah-shee' },
      { term: 'ICカード (IC kādo)', means: 'IC card (Suica, PASMO …)', say: 'ee-shee kah-doh' },
      { term: 'チャージ (chājī)', means: 'charge (add money)', say: 'chah-jee' },
      { term: 'タッチ (tacchi)', means: 'touch; tap', say: 'tahch-chee' },
      { term: 'せん (sen)', means: 'thousand', say: 'sen' },
    ],
    homework: {
      deed: 'Plan a real route in Japan and write the four-line plan in Japanese',
      how: '1. Open Google Maps and search for transit directions between two stations in a Japanese city, for tomorrow at 9:00.\n2. Look at two route options and note time, fare and transfers for each.\n3. Write a four-line plan in Japanese for the route you would choose: when you leave, when you arrive, the transfers and the fare. Add one line in English saying why.\n4. Say your four lines aloud and save the screenshot and your plan.',
      link: 'https://maps.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'jpn104-11',
    title: 'On the job: the koban, the station office and 119',
    minutes: 14,
    goals: [
      'Ask for help when you are lost, at a koban or from a stranger',
      'Report a lost item to station staff in a few plain sentences',
      'Say the key emergency phrases and know the numbers 110 and 119',
    ],
    steps: [
      {
        say: 'Last case, and the one that matters most. You are in Japan and something goes wrong: you are lost, you lose a bag or someone needs help.',
        board: {
          title: 'JPN 104 · When things go wrong',
          lines: [
            'こうばんは どこ ですか。',
            'さいふが ありません。 さがして ください。',
            'たすけて ください。',
          ],
        },
      },
      {
        say: 'First, lost. Japan has small police boxes called こうばん, kōban. Officers give directions with a map, since addresses are by block, not by street.',
        board: {
          title: 'Lost in the street',
          lines: [
            'こうばんは どこ ですか。 — Where is the koban?',
            'みちが わかりません。 — I don’t know the way.',
            'ここは どこ ですか。 — Where is this?',
            'ちずを みせて ください。 — Please show me a map.',
          ],
        },
      },
      { say: 'When you are lost, stay calm and keep your sentences short. Say みちが わかりません first. Then show the officer your phone or a card with the address.' },
      { phrase: { text: 'こうばんは どこ ですか', say: 'kōban wa doko desu ka', means: 'Where is the koban?' } },
      { speak: { text: 'みちが わかりません', say: 'michi ga wakarimasen', means: 'I don’t know the way' } },
      {
        say: 'Second, a lost item. Go to the station staff, えきいん. First say what you lack. さいふが ありません, “I don’t have my wallet”, uses ありません from Unit 1.',
        board: {
          title: 'A lost item',
          lines: [
            'さいふが ありません。 — My wallet is gone.',
            'かばんを わすれました。 — I left my bag behind.',
            'さがして ください。 — Please look for it.',
            'あおい かばん です。 — It is a blue bag.',
          ],
        },
      },
      { say: 'わすれました, wasuremashita, is the polite past: “left behind”. The past comes in JPN 201, so memorize it as one piece. さがす becomes さがして.' },
      { say: 'Say what is lost, where and when, in that order. Staff fill a form from your answers, and the more exact they are, the better the chance of a return.' },
      { phrase: { text: 'かばんを わすれました', say: 'kaban o wasuremashita', means: 'I left my bag behind' } },
      { speak: { text: 'さがして ください', say: 'sagashite kudasai', means: 'Please look for it' } },
      { say: 'Describe the item with a color first: あおい blue, くろい black, あかい red. These adjectives go before the noun, as in JPN 102: くろい さいふ, a black wallet.' },
      { say: 'You will not need all of this on most trips. But a traveler who can say these few lines is calm in the moment, and calm is what solves things.' },
      {
        check: {
          ask: 'What does “さいふが ありません” tell the station staff?',
          replies: ['My wallet is missing', 'There are many wallets', 'The wallet is on the train'],
          right: 0,
          why: 'Ga arimasen is the negative of there is: the wallet is not here, so it is missing. You then add where and what it looks like.',
        },
      },
      {
        say: 'Third, emergencies. In Japan the police are 110, and fire and ambulance 119. The call is free. Expect Japanese, though some centers have interpreters.',
        board: {
          title: 'Emergency phrases',
          lines: [
            '110 ひゃくとおばん — police',
            '119 ひゃくじゅうきゅうばん — fire, ambulance',
            'たすけて ください。 — Help me, please.',
            'きゅうきゅうしゃを よんで ください。',
            'びょういんは どこ ですか。 — Where is a hospital?',
          ],
        },
      },
      { phrase: { text: 'たすけて ください', say: 'tasukete kudasai', means: 'Please help me' } },
      { phrase: { text: 'きゅうきゅうしゃを よんで ください', say: 'kyūkyūsha o yonde kudasai', means: 'Please call an ambulance' } },
      { speak: { text: 'びょういんは どこ ですか', say: 'byōin wa doko desu ka', means: 'Where is a hospital?' } },
      { say: 'On 119 the operator asks かじ ですか、きゅうきゅう ですか: fire or ambulance? Say きゅうきゅう です. Then they ask for the address, so keep it written in Japanese.' },
      { say: 'Keep your hotel’s or school’s address in Japanese on a card, and a photo of it. Never call 110 or 119 to practice. In the U.S. it is 911.' },
      {
        check: {
          ask: 'Which number do you call in Japan for an ambulance?',
          replies: ['110', '911', '119', '117'],
          right: 2,
          why: '119 reaches fire and ambulance. 110 is the police. 911 is the U.S. number, and 117 in Japan is the time signal.',
        },
      },
      {
        lab: {
          title: 'The lost-property window',
          at: 0,
          intro: 'Come to the demonstration table. The model station has a lost-property window with a staff figure. You left a bag on a train. Report it.',
          steps: [
            { do: 'Step up to the window', see: 'The staff figure bows and asks: “どう しましたか。” What is the matter?' },
            {
              do: 'Tell the staff',
              ask: 'Which sentence tells them you left your bag?',
              replies: ['かばんを わすれました', 'かばんを たべました', 'かばんは どこ ですか'],
              right: 0,
              why: 'Kaban o wasuremashita: I left my bag behind. The last one asks where a bag is, which is not what you want to say.',
            },
            {
              do: 'The staff ask “どんな かばん ですか”',
              ask: 'Which answer describes a black bag?',
              replies: ['くろい かばん です', 'あかい かばん です', 'くろい さいふ です'],
              right: 0,
              why: 'Kuroi is black and kaban is bag. Akai is red, and saifu is a wallet. Color first, then the item.',
            },
            { do: 'Fill in the form', see: 'The staff slide a form across. “ここに なまえを かいて ください。” You write your name and a phone number in your hotel, and they promise to call you.' },
          ],
          record: 'Write the three sentences you would say at a lost-property window.',
          after: 'Calm, short sentences are enough. Staff in Japan are used to helping travelers.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please help me', accept: ['たすけて ください', 'たすけてください', 'tasukete kudasai'], hint: 'tasukete …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): I left my bag behind', accept: ['かばんを わすれました', 'かばんをわすれました', 'kaban o wasuremashita'], hint: 'kaban o …' } },
      {
        listen: {
          text: 'きゅうきゅうしゃを よんで ください',
          ask: 'What is the speaker asking for?',
          replies: ['An ambulance to be called', 'A taxi to be called', 'A map to be shown'],
          right: 0,
          why: 'Kyūkyūsha is an ambulance and yonde is the te-form of よぶ, to call. You practiced that te-form in Unit 2.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: what do you say and where do you go if you lose your way, lose a bag, or need an ambulance in Japan?',
          look: ['こうばん', 'さがして', '119', 'たすけて'],
          model: 'If I am lost, I go to a koban and ask みちが わかりません, ちずを みせて ください. If I lose a bag, I go to the station staff and say かばんを わすれました, さがして ください. In an emergency I call 119 and say きゅうきゅう です, or ask someone to call: きゅうきゅうしゃを よんで ください.',
        },
      },
      { say: 'You now have words for the worst day of a trip. I hope you never need them, and if you do, you are ready. Next, one last case: meeting someone.' },
    ],
    recap: [
      'Lost: こうばんは どこ ですか, みちが わかりません, ちずを みせて ください. A koban gives directions with a map.',
      'A lost item: さいふが ありません, かばんを わすれました, さがして ください, and the color first: あおい かばん.',
      'Emergencies: 110 police, 119 fire and ambulance. たすけて ください, きゅうきゅうしゃを よんで ください.',
      'Keep your address in Japanese on a card or in your phone. Practice with cards, never by calling a real number.',
    ],
    words: [
      { term: 'こうばん (kōban)', means: 'police box', say: 'koh-bahn' },
      { term: 'えきいん (ekiin)', means: 'station staff', say: 'eh-kee-een' },
      { term: 'わすれました (wasuremashita)', means: 'I left it behind; I forgot', say: 'wah-soo-reh-mah-shtah' },
      { term: 'さがして (sagashite)', means: 'look for (te-form)', say: 'sah-gah-shee-teh' },
      { term: 'さいふ (saifu)', means: 'wallet', say: 'sigh-foo' },
      { term: 'かばん (kaban)', means: 'bag', say: 'kah-bahn' },
      { term: 'あおい／くろい／あかい (aoi, kuroi, akai)', means: 'blue / black / red', say: 'ah-oh-ee, koo-roh-ee, ah-kigh' },
      { term: 'たすけて (tasukete)', means: 'help (te-form)', say: 'tah-soo-keh-teh' },
      { term: 'きゅうきゅうしゃ (kyūkyūsha)', means: 'ambulance', say: 'kyoo-kyoo-shah' },
      { term: 'びょういん (byōin)', means: 'hospital', say: 'byoh-een' },
      { term: 'どう しましたか (dō shimashita ka)', means: 'what is the matter?', say: 'doh shee-mah-shtah kah' },
    ],
    homework: {
      deed: 'Make an emergency phrase card for your phone, in Japanese',
      how: '1. In your notes app or on one index card, write these in Japanese: たすけて ください · きゅうきゅうしゃを よんで ください · びょういんは どこ ですか · こうばんは どこ ですか · みちが わかりません · かばんを わすれました.\n2. Under each, write what it means in English.\n3. Add the numbers 110 (police) and 119 (fire and ambulance) with the note “Japan”.\n4. Read each line aloud twice. Do not call any emergency number to practice. Keep the card and a screenshot.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'jpn104-12',
    title: 'On the job: arranging to meet at a station',
    minutes: 13,
    goals: [
      'Name the exit, the time and a landmark for a meeting',
      'Choose で for where you meet and に for where you are',
      'Send a polite message when you will be late',
    ],
    steps: [
      {
        say: 'Last case. A colleague, a client or a host family is meeting you at a big station. The work is the message: where, when and how to find you.',
        board: {
          title: 'JPN 104 · Meeting at a station',
          lines: [
            '10じに ひがしぐちで あいます。',
            'かいさつの まえに います。',
            'すみません、ごふん おくれます。',
          ],
        },
      },
      { say: 'Big stations like Shinjuku have dozens of exits and many levels. “At the station” is not enough. Name the exit, the time and something people can see.' },
      {
        say: 'You know the exit kanji from unit 1: 東口, 西口, 南口, 北口. Add a landmark, such as the ticket gate or a famous statue. で marks where you meet.',
        board: {
          title: 'Where to meet',
          lines: [
            'ひがしぐちで あいます。 — We meet at the east exit.',
            'かいさつの まえで あいます。',
            '— We meet in front of the ticket gate.',
            'ハチこうぐちで あいます。 — At the Hachikō Exit.',
          ],
        },
      },
      { phrase: { text: 'ひがしぐちで あいます', say: 'higashiguchi de aimasu', means: 'We meet at the east exit' } },
      { speak: { text: 'かいさつの まえで あいます', say: 'kaisatsu no mae de aimasu', means: 'We meet in front of the ticket gate' } },
      { say: 'Hachikō is a famous dog statue at Shibuya, and people really meet there. Signs write it ハチ公口. Landmarks save phone calls.' },
      {
        say: 'Mistake to catch: で and に. で marks where an action happens: ひがしぐちで あいます. に marks where someone is: ひがしぐちに います, “I am at the east exit”.',
        board: {
          title: 'で or に?',
          lines: [
            'ひがしぐちで あいます。 — We meet there (an action).',
            'ひがしぐちに います。 — I am there (being).',
            'いきます、きます → に (going)',
            'あいます、まちます → で',
          ],
        },
      },
      {
        check: {
          ask: 'You are standing at the north exit and want to say so. Which is right?',
          replies: ['きたぐちで います', 'きたぐちに います', 'きたぐちを います'],
          right: 1,
          why: 'Imasu is about being, so the place takes に: kitaguchi ni imasu. で is for a place where you do something, like meeting.',
        },
      },
      {
        say: 'Add the time, and the message is nearly complete. Put the time first: 10じに. Then a short second line that tells how to find you.',
        board: {
          title: 'A full message',
          lines: [
            'あした 10じに しぶやえきの ハチこうぐちで あいます。',
            'かいさつの まえに います。',
            'よろしく おねがいします。',
          ],
        },
      },
      { say: 'At work use the polite です and ます endings in every message, not the casual forms. End with よろしく おねがいします, which means roughly, “thank you in advance”.' },
      {
        say: 'Being on time matters in Japan. If you will be late, say so as soon as you know, not after. Give the minutes, and be short and honest.',
        board: {
          title: 'If you will be late',
          lines: [
            'すみません、ごふん おくれます。',
            '— Sorry, I will be five minutes late.',
            'もうすぐ つきます。 — I will arrive soon.',
            'ここで まって います。 — I am waiting here.',
          ],
        },
      },
      { phrase: { text: 'すみません、ごふん おくれます', say: 'sumimasen, gofun okuremasu', means: 'Sorry, I will be five minutes late' } },
      { speak: { text: 'もうすぐ つきます', say: 'mō sugu tsukimasu', means: 'I will arrive soon' } },
      { phrase: { text: 'かいさつの まえに います', say: 'kaisatsu no mae ni imasu', means: 'I am in front of the ticket gate' } },
      { phrase: { text: 'ここで まって います', say: 'koko de matte imasu', means: 'I am waiting here' } },
      { speak: { text: 'ひがしぐちで まって ください', say: 'higashiguchi de matte kudasai', means: 'Please wait at the east exit' } },
      { say: 'Read your message as if you were the person receiving it. Are the time, exit and landmark all there? If one is missing, add it before you send.' },
      { say: 'まって います is a set phrase for now, like おくれて います: it means “I am waiting”. The grammar behind it comes in JPN 201.' },
      {
        say: 'Subway exits in cities are often numbered, like A3. Send the exit number as well as the direction, and a screenshot of the map pin when you can.',
      },
      {
        check: {
          ask: 'You will be ten minutes late. Which message do you send?',
          replies: ['じゅっぷん おくれます', 'すみません、じゅっぷん おくれます', 'すみません、じゅっぷん いきます'],
          right: 1,
          why: 'Begin with すみません and give the minutes: sumimasen, juppun okuremasu. The first is blunt, and いきます means go, not be late.',
        },
      },
      {
        solve: {
          title: 'How many minutes to spare?',
          prompt: 'Your train arrives at Shibuya at 9:42. Walking to the Hachikō Exit takes 6 minutes. You meet at 10:00. How many minutes do you have to spare?',
          answer: 12,
          unit: 'minutes',
          hints: ['You are at the meeting place at 9:42 + 6 minutes.', 'That is 9:48. From 9:48 to 10:00 is 12 minutes.'],
          solution: '9:42 + 6 minutes = 9:48 at the exit. From 9:48 to 10:00 is 12 minutes to spare. A real plan leaves a spare like that.',
          after: 'Good. People who plan a buffer are almost never late.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): We meet at the east exit at 10:00', accept: ['10じに ひがしぐちで あいます', 'じゅうじに ひがしぐちで あいます', 'ひがしぐちで 10じに あいます', 'ひがしぐちで じゅうじに あいます', 'juuji ni higashiguchi de aimasu', 'jūji ni higashiguchi de aimasu', 'higashiguchi de juuji ni aimasu', 'higashiguchi de jūji ni aimasu'], hint: '… higashiguchi de aimasu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Sorry, I will be five minutes late', accept: ['すみません、ごふん おくれます', 'すみません ごふん おくれます', 'すみませんごふんおくれます', 'sumimasen gofun okuremasu'], hint: 'sumimasen, gofun …' } },
      {
        listen: {
          text: 'かいさつの まえで まって います',
          ask: 'Where is the speaker waiting?',
          replies: ['In front of the ticket gate', 'At the east exit', 'On the platform'],
          right: 0,
          why: 'Kaisatsu no mae is in front of the ticket gate. The speaker says they are waiting there: matte imasu.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write a three-line message in Japanese to meet someone at a real station: day and time, exit and landmark, and where you will stand.',
          example: 'あした 10じに しぶやえきの ハチこうぐちで あいます。かいさつの まえに います。よろしく おねがいします。',
        },
      },
      { say: 'That is Unit 3: the real work of a traveler in Japanese. Now you make something of your own in Unit 4.' },
    ],
    recap: [
      'Name the exit, the time and a landmark: ひがしぐちで あいます, かいさつの まえで あいます, 10じに.',
      'で is where you do something (あいます, まちます), and に is where you are (います): ひがしぐちに います.',
      'If you will be late, say so early: すみません、ごふん おくれます. もうすぐ つきます. End messages with よろしく おねがいします.',
      'Plan a buffer: arrival plus the walk, then subtract from the meeting time.',
    ],
    words: [
      { term: 'あいます (aimasu)', means: 'meet', say: 'ah-ee-mahss' },
      { term: 'かいさつ (kaisatsu)', means: 'ticket gate', say: 'kigh-sah-tsoo' },
      { term: 'まえ (mae)', means: 'in front of', say: 'mah-eh' },
      { term: 'ひがしぐち (higashiguchi)', means: 'east exit', say: 'hee-gah-shee-goo-chee' },
      { term: 'おくれます (okuremasu)', means: 'be late', say: 'oh-koo-reh-mahss' },
      { term: 'もうすぐ (mō sugu)', means: 'very soon', say: 'moh soo-goo' },
      { term: 'まって います (matte imasu)', means: 'I am waiting', say: 'maht-teh ee-mahss' },
      { term: 'よろしく おねがいします (yoroshiku onegaishimasu)', means: 'please; thank you in advance', say: 'yoh-roh-shee-koo oh-neh-gigh-shee-mahss' },
      { term: 'ハチこうぐち (Hachikō-guchi)', means: 'the Hachikō Exit (Shibuya)', say: 'hah-chee-koh-goo-chee' },
    ],
    homework: {
      deed: 'Write a 3-line meeting message in Japanese and send it to yourself',
      how: '1. Choose a real or imagined meeting at a Japanese station, with a time and one exit and landmark you can find on a map.\n2. Write three lines in Japanese: the day and time, where you meet, and where you will stand. Add よろしく おねがいします.\n3. Write a second short message saying you will be five minutes late.\n4. Send both to yourself by text or email, with a screenshot of the map pin, so you have proof.',
      link: 'https://maps.google.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'jpn104-13',
    title: 'Project: plan your pocket guide to a place in Japan',
    minutes: 14,
    goals: [
      'Choose a real place and describe the project in one sentence',
      'Write a route as short legs with how you go, from where to where, and how long',
      'Pick ten phrases for the back of the card and plan four sittings',
    ],
    steps: [
      {
        say: 'Welcome to your project. Unit 4 builds one thing you keep: a pocket guide to a place in Japan. Four sittings: plan it, build it, check it, show it.',
        board: {
          title: 'JPN 104 · Your project',
          lines: [
            'くうこうから ホテルまで でんしゃで いきます。',
            'ぜんぶで 50ぷん かかります。',
            'ここまで おねがいします。',
          ],
        },
      },
      {
        say: 'The guide is one page, two sides. The front is the route from the airport to your hotel. The back is ten phrases for when you will need them.',
        board: {
          title: 'The project',
          lines: [
            'Front: the route, airport to hotel, in Japanese',
            'Back: ten phrases (way, trains, help, meeting)',
            'Four sittings: plan · build · check · show',
            'One page you can really carry and use',
          ],
        },
      },
      { say: 'Choose a real place: a trip you will take, a dream trip, or a Japanese neighborhood in your own city. Pick a hotel with a website in Japanese.' },
      {
        say: 'To write the route you need one new little word. で after a vehicle says how you go: でんしゃで by train, バスで by bus. On foot has no で.',
        board: {
          title: 'How you go',
          lines: [
            'でんしゃで いきます。 — I go by train.',
            'バスで いきます。 — I go by bus.',
            'あるいて いきます。 — I go on foot.',
            'くうこうから ホテルまで — from the airport to the hotel',
          ],
        },
      },
      { phrase: { text: 'くうこうから ホテルまで でんしゃで いきます', say: 'kūkō kara hoteru made densha de ikimasu', means: 'I go from the airport to the hotel by train' } },
      { phrase: { text: 'あるいて いきます', say: 'aruite ikimasu', means: 'I go on foot' } },
      { speak: { text: 'バスで いきます', say: 'basu de ikimasu', means: 'I go by bus' } },
      {
        say: 'Now the route. Each leg is one short line: how you go, from where to where, and how long. A reader should follow it at a glance.',
        board: {
          title: 'The front of the card (a sample)',
          lines: [
            '1 くうこうから しんじゅくえきまで でんしゃで 50ぷん',
            '2 みなみぐちを でます',
            '3 ホテルまで あるいて 10ぷん',
            'ぜんぶで 1じかん です。',
          ],
        },
      },
      { say: 'Say each leg out loud as you write it. Writing a line you cannot say is how errors hide, and saying it catches them early.' },
      { phrase: { text: 'ホテルは えきの ちかくに あります', say: 'hoteru wa eki no chikaku ni arimasu', means: 'The hotel is near the station' } },
      { speak: { text: 'ここまで おねがいします', say: 'koko made onegaishimasu', means: 'To here, please (to a taxi driver)' } },
      { speak: { text: 'ぜんぶで いちじかん かかります', say: 'zenbu de ichijikan kakarimasu', means: 'It takes one hour in all' } },
      { phrase: { text: 'えきから あるいて ごふん です', say: 'eki kara aruite gofun desu', means: 'It is five minutes on foot from the station' } },
      {
        say: 'The back of the card has ten phrases, picked from everything you learned. Take two or three from each kind of moment, not all of them.',
        board: {
          title: 'Ten phrases for the back',
          lines: [
            'みち: えきは どこ ですか · ちずを みせて ください',
            'でんしゃ: なんばんせん ですか · のりかえます',
            'たすけて: たすけて ください · みちが わかりません',
            'あう: ひがしぐちで あいます · ごふん おくれます',
          ],
        },
      },
      { say: 'Write the ten phrases big enough to read at arm’s length. You will read them standing up, in a crowd, with a bag in your other hand.' },
      { say: 'The real work of a project is choosing. Anyone can copy a phrase book. Deciding what you will need, and why, is what makes the card yours.' },
      { say: 'Choose phrases you would truly say. Ten good ones beat thirty you will never use. If you would not say a phrase out loud, take it off the list.' },
      {
        check: {
          ask: 'Which line belongs on the FRONT of the card, the route?',
          replies: ['たすけて ください', 'くうこうから しんじゅくえきまで でんしゃで 50ぷん', 'ごふん おくれます'],
          right: 1,
          why: 'The front holds route steps: how you go, from where to where and how long. The other two lines are phrases for the back.',
        },
      },
      {
        solve: {
          title: 'From landing to the hotel door',
          prompt: 'Your flight lands at 14:10. You reach the train at 15:30. The train ride takes 50 minutes, and then you walk 10 minutes to the hotel. How many minutes from landing to the hotel door?',
          answer: 140,
          unit: 'minutes',
          hints: ['First find the time you reach the hotel: 15:30 + 50 + 10.', '16:30. From 14:10 to 16:30 is two hours and twenty minutes.'],
          solution: '15:30 + 50 minutes = 16:20, and 10 more minutes is 16:30. From 14:10 to 16:30 is 2 hours 20 minutes, which is 140 minutes.',
          after: 'Good. A plan with real numbers is a plan you can trust, and it tells you what time to tell your hotel.',
        },
      },
      { say: 'Be small. A one-page card you finish beats a ten-page guide you never finish. Set your four sittings now: plan, build, check, show.' },
      {
        check: {
          ask: 'What does “でんしゃで いきます” tell you?',
          replies: ['I go to the train', 'I wait for the train', 'I go by train'],
          right: 2,
          why: 'で after a vehicle says how: densha de ikimasu, I go by train. Walking has no で: あるいて いきます.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I go to the hotel by train', accept: ['ホテルへ でんしゃで いきます', 'でんしゃで ホテルへ いきます', 'ホテルに でんしゃで いきます', 'でんしゃで ホテルに いきます', 'hoteru e densha de ikimasu', 'densha de hoteru e ikimasu', 'hoteru ni densha de ikimasu', 'densha de hoteru ni ikimasu'], hint: 'hoteru e … ikimasu' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): The hotel is near the station', accept: ['ホテルは えきの ちかくに あります', 'ホテルはえきのちかくにあります', 'hoteru wa eki no chikaku ni arimasu'], hint: 'hoteru wa eki no …' } },
      {
        listen: {
          text: 'くうこうから でんしゃで ごじゅっぷん かかります',
          ask: 'How long is the ride from the airport?',
          replies: ['Fifty minutes', 'Fifteen minutes', 'Five minutes'],
          right: 0,
          why: 'Gojuppun is fifty minutes. Kūkō kara densha de gojuppun kakarimasu: from the airport it takes fifty minutes by train.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your plan: the place, the route in three short legs, and the ten phrases you will put on the back.',
          example: 'Place: Shinjuku. 1 くうこうから しんじゅくえきまで でんしゃで 50ぷん 2 みなみぐちを でます 3 ホテルまで あるいて 10ぷん',
        },
      },
      { say: 'You have a plan. Your homework is that plan, done in real life. Next time, we build the card.' },
    ],
    recap: [
      'The project is a one-page, two-sided pocket guide: the route on the front, ten phrases on the back.',
      'で after a vehicle says how you go: でんしゃで, バスで. On foot is あるいて. A route has legs: how, from where to where, how long.',
      'Pick ten phrases you would truly say, two or three for each kind of moment: the way, trains, help, meeting.',
      'Plan with real numbers, keep it small, and set four sittings: plan, build, check, show.',
    ],
    words: [
      { term: 'けいかく (keikaku)', means: 'plan', say: 'keh-kah-koo' },
      { term: 'くうこう (kūkō)', means: 'airport', say: 'koo-koh' },
      { term: 'ホテル (hoteru)', means: 'hotel', say: 'hoh-teh-roo' },
      { term: 'でんしゃで／バスで／あるいて (densha de, basu de, aruite)', means: 'by train / by bus / on foot', say: 'den-shah deh, bah-soo deh, ah-roo-ee-teh' },
      { term: 'ここまで (koko made)', means: 'as far as here; to here', say: 'koh-koh mah-deh' },
      { term: 'いちじかん (ichijikan)', means: 'one hour', say: 'ee-chee-jee-kahn' },
      { term: 'ちかく (chikaku)', means: 'near; nearby', say: 'chee-kah-koo' },
      { term: 'ぜんぶで (zenbu de)', means: 'in all; in total', say: 'zen-boo deh' },
      { term: 'じゅうしょ (jūsho)', means: 'address', say: 'joo-shoh' },
    ],
    homework: {
      deed: 'Plan the project: choose a place, find its route, list ten phrases',
      how: '1. Choose a place in Japan with a hotel that has a website in Japanese (a real trip or a dream trip).\n2. In Google Maps, find the transit route from the nearest airport to the hotel. Note the legs, times, fare and transfers.\n3. On one page write: the place; the route as three to five short legs (in Japanese if you can, English if not yet); and your ten phrases for the back.\n4. Write the dates of your four sittings. Keep the page.',
      link: 'https://maps.google.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'jpn104-14',
    title: 'Project: build the pocket card',
    minutes: 14,
    goals: [
      'Write the route legs and the exit names in Japanese, clearly and in order',
      'Copy the hotel’s address exactly and ask for it with ここまで おねがいします',
      'Lay out a card that a tired traveler can read at a glance',
    ],
    steps: [
      {
        say: 'Today you build the card. It must work for a tired, jet-lagged traveler in a hurry, so every line is short, in order and easy to read.',
        board: {
          title: 'JPN 104 · Build the card',
          lines: [
            'みなみぐちを でて、まっすぐ いって ください。',
            'ホテルは えきから あるいて ごふん です。',
            'でぐちは どこ ですか。',
          ],
        },
      },
      {
        say: 'Number each leg of the route. Write how you go, from where to where, and how long. Name the exit, since a big station has many.',
        board: {
          title: 'Writing the legs',
          lines: [
            '1 でんしゃで くうこうから えきまで 50ぷん',
            '2 みなみぐちを でます',
            '3 ひだりへ あるいて ごふん',
            'ホテル: the name and the address, copied exactly',
          ],
        },
      },
      {
        say: 'Leaving the station is the moment people get lost. To say leave the exit, use を でる. The te-form is でて, an -eru verb, so drop る.',
        board: {
          title: 'Leaving the station',
          lines: [
            'でぐちは どこ ですか。 — Where is the exit?',
            'みなみぐちを でて、まっすぐ いって ください。',
            '— Leave by the south exit and go straight.',
            'でる → でて (drop る)',
          ],
        },
      },
      { phrase: { text: 'でぐちは どこ ですか', say: 'deguchi wa doko desu ka', means: 'Where is the exit?' } },
      { phrase: { text: 'みなみぐちを でて、まっすぐ いって ください', say: 'minamiguchi o dete, massugu itte kudasai', means: 'Leave by the south exit and go straight' } },
      { speak: { text: 'ここは ひがしぐち です', say: 'koko wa higashiguchi desu', means: 'This is the east exit' } },
      { say: 'Keep the card in a clear sleeve or the front pocket of your bag. Take it out at the exit, not on the platform, where you stand in other people’s way.' },
      {
        say: 'The hotel’s address is the most important line. Copy it exactly from the hotel’s own website in Japanese. Never retype it from memory.',
        board: {
          title: 'The address line',
          lines: [
            'じゅうしょ — address',
            'ホテルの なまえと じゅうしょ — copy both exactly',
            'ここまで おねがいします。 — To here, please.',
            'Show the address to a taxi driver; say the sentence.',
          ],
        },
      },
      { say: 'Add one more line to the front: how you pay. A note about charging your IC card keeps you out of a long queue at the ticket machine.' },
      { say: 'One wrong character can send you to a different street. A taxi driver will read the address from your card faster than you could ever say it.' },
      { say: 'Mark the exit you want on the station’s own map before you travel. Big stations post maps of their exits; a photo of the right one is worth a page.' },
      { phrase: { text: 'ホテルは どちら ですか', say: 'hoteru wa dochira desu ka', means: 'Which way is the hotel?' } },
      { speak: { text: 'ここまで おねがいします', say: 'koko made onegaishimasu', means: 'To here, please' } },
      { phrase: { text: 'ここは ひがしぐち です', say: 'koko wa higashiguchi desu', means: 'This is the east exit' } },
      { speak: { text: 'でぐちは どこ ですか', say: 'deguchi wa doko desu ka', means: 'Where is the exit?' } },
      { say: 'Say the line that asks for help, too. If the sign confuses you, a staff member can answer that one question faster than any map can.' },
      { say: 'Read each line as a stranger would. Does it say how, from where, how long? If a line needs an explanation from you, the card is not finished yet.' },
      {
        say: 'Now the layout. Write big, one idea a line, with white space. Add romaji under a phrase if you need it, and keep a photo on your phone as a backup.',
        board: {
          title: 'Layout rules',
          lines: [
            'Big letters: easy to read when you are tired',
            'One short line for each step, numbered',
            'Kana with romaji under it, if you need it',
            'Front: route · Back: ten phrases · Keep a phone copy',
          ],
        },
      },
      {
        check: {
          ask: 'What is the best way to write the route on the card?',
          replies: ['One long paragraph in small letters', 'Only the station names', 'Numbered short lines, one step each', 'A copy of the whole map'],
          right: 2,
          why: 'Numbered short lines are easy to follow when you are tired, and you can tick them off as you go. A long paragraph is hard to read on the move.',
        },
      },
      {
        check: {
          ask: 'Where do you get the hotel’s address for the card?',
          replies: ['From the hotel’s own website, copied exactly', 'From memory, as best you remember it', 'From a translation app guessing the Japanese'],
          right: 0,
          why: 'Copy it from the hotel’s own page in Japanese. A guess or a half-memory can send a taxi to the wrong street.',
        },
      },
      {
        solve: {
          title: 'The money for the legs',
          prompt: 'Your card’s route uses an airport train that costs ¥1,300 and a subway ride that costs ¥180. You charge ¥2,000 onto your IC card. How many yen are left after both rides? (Made-up fares.)',
          answer: 520,
          unit: 'yen',
          hints: ['Add the two fares first: 1,300 + 180.', '¥1,480 spent. Subtract it from 2,000.'],
          solution: '1,300 + 180 = 1,480 yen. 2,000 − 1,480 = 520 yen left.',
          after: 'Good. Put a line on the card about charging: せんえん チャージして ください.',
        },
      },
      {
        lab: {
          title: 'Laying out the card on the practice grid',
          at: 1,
          intro: 'Come to the calligraphy desk. Haruka has a sheet of practice grid, the size of a card. Let’s lay out yours and write the exit names by hand.',
          steps: [
            { do: 'Look at her two sample cards', see: 'One is a crowded paragraph in tiny letters. The other has big, numbered lines with space between them. Haruka says: “こちらが いい です ね。” This one is better.' },
            {
              do: 'Write the south exit by hand',
              ask: 'Which kanji do you paint for “south exit”?',
              replies: ['南口', '北口', '東口'],
              right: 0,
              why: '南 is minami, south, and 口 is the opening: 南口, minamiguchi. 北口 is north and 東口 is east. Haruka checks each stroke.',
            },
            {
              do: 'Number your first three legs',
              ask: 'Where does the exit line (みなみぐちを でます) go in the order?',
              replies: ['After the train ride, before the walk', 'Before the train ride', 'At the very end'],
              right: 0,
              why: 'You leave the station after the ride and before the walk to the hotel, so it is leg 2. Order is what makes a route work.',
            },
            { do: 'Paint the address box', see: 'You leave a clear box for the address and write じゅうしょ above it. Haruka nods: “ここに ホテルの じゅうしょを かいて ください。”' },
          ],
          record: 'Sketch your card’s front: the numbered legs, the exit, and the address box.',
          after: 'That is a card a tired traveler can read. Write it at home, big and clear.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Where is the exit?', accept: ['でぐちは どこ ですか', 'でぐちはどこですか', 'deguchi wa doko desu ka'], hint: 'deguchi wa …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): To here, please', accept: ['ここまで おねがいします', 'ここまでおねがいします', 'koko made onegaishimasu'], hint: 'koko made …' } },
      {
        listen: {
          text: 'みなみぐちを でて、まっすぐ いって ください',
          ask: 'Which exit does the speaker say to leave by?',
          replies: ['The south exit', 'The north exit', 'The east exit'],
          right: 0,
          why: 'Minamiguchi is the south exit, and dete is the te-form of でる, to leave. Then go straight: massugu itte.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the first three lines of your card in Japanese: the train, the exit and the walk, with the minutes.',
          example: '1 でんしゃで くうこうから しんじゅくえきまで 50ぷん 2 みなみぐちを でます 3 ホテルまで あるいて じゅっぷん',
        },
      },
      { say: 'Build the first draft this week. It does not need to be perfect, because next time we check it three ways.' },
    ],
    recap: [
      'Number the legs of the route: how you go, from where to where, how long. Name the exit you leave by: みなみぐちを でて.',
      'Copy the hotel’s name and address exactly from its own website. Show it to a taxi driver and say ここまで おねがいします.',
      'Write big and short, one idea a line, with white space, and keep a phone copy.',
      'A first draft is allowed to be rough. The checking comes next.',
    ],
    words: [
      { term: 'でぐち (deguchi)', means: 'exit', say: 'deh-goo-chee' },
      { term: 'みなみぐち (minamiguchi)', means: 'south exit', say: 'mee-nah-mee-goo-chee' },
      { term: 'でる／でて (deru, dete)', means: 'to leave; leave (te-form)', say: 'deh-roo, deh-teh' },
      { term: 'ひがしぐち (higashiguchi)', means: 'east exit', say: 'hee-gah-shee-goo-chee' },
      { term: 'じゅうしょ (jūsho)', means: 'address', say: 'joo-shoh' },
      { term: 'なまえ (namae)', means: 'name', say: 'nah-mah-eh' },
      { term: 'ホテルは どちら (hoteru wa dochira)', means: 'which way is the hotel', say: 'hoh-teh-roo wah doh-chee-rah' },
      { term: 'まっすぐ (massugu)', means: 'straight ahead', say: 'mahs-soo-goo' },
      { term: 'ここまで おねがいします (koko made onegaishimasu)', means: 'to here, please', say: 'koh-koh mah-deh oh-neh-gigh-shee-mahss' },
    ],
    homework: {
      deed: 'Build a first draft of your pocket card: route front, ten phrases back',
      how: '1. On a sheet of paper or in a document, write the FRONT: the route in numbered legs (how, from where to where, how long), the exit you leave by, and a box for the hotel’s name and address.\n2. Copy the hotel’s address exactly from its own website into the box.\n3. On the BACK write your ten phrases, big, with romaji under any you need.\n4. Take a photo of both sides as version 1.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'jpn104-15',
    title: 'Project: check and improve your card',
    minutes: 14,
    goals: [
      'Check the card against an app, out loud and with another person',
      'Proofread the particles, the te-forms, the numbers and the exits',
      'Ask someone to check your Japanese politely, and make three real changes',
    ],
    steps: [
      {
        say: 'A good card is checked, not only written. Today you test the draft three ways: against a route app, against your own mouth and against another person.',
        board: {
          title: 'JPN 104 · Check it',
          lines: [
            'これで いい ですか。',
            'ちょっと みて ください。',
            'ちがいます。 / そうです。',
          ],
        },
      },
      {
        say: 'Check one: the app. Search the same route again at a different time of day. Then compare the time, the transfers, the exit and the fare line by line.',
        board: {
          title: 'Check one: the route app',
          lines: [
            'Search the route again, at another hour',
            'Compare: time · transfers · exit · fare',
            'If they differ, trust the app; fix the card',
            'Write the date you checked on the card',
          ],
        },
      },
      { say: 'Why another hour? Schedules change with the time and the day, and the first and last trains differ. Your card should say when the route works.' },
      {
        solve: {
          title: 'Is the card’s time right?',
          prompt: 'Your card says you leave at 9:40 and arrive at 10:15. The app says the ride takes 45 minutes. By how many minutes is the card’s arrival time wrong?',
          answer: 10,
          unit: 'minutes',
          hints: ['Work out the real arrival: 9:40 + 45 minutes.', '10:25. The card says 10:15. What is the difference?'],
          solution: '9:40 + 45 minutes = 10:25, but the card says 10:15. The card is 10 minutes too early. Fix it to 10:25.',
          after: 'Good. Small time errors on a card cause missed trains.',
        },
      },
      {
        say: 'Check two: your own mouth. Read the whole card aloud and listen for places you stumble. Record yourself. Fix or drop a phrase you cannot say.',
        board: {
          title: 'Check two: out loud',
          lines: [
            'Read every line aloud, slowly, then once at speed',
            'Mark each place you stumble',
            'Record yourself; listen back',
            'Fix or drop what you cannot say',
          ],
        },
      },
      { say: 'Do these checks in order. If you change the route, read aloud again, and let a person see the last version, not the first.' },
      { phrase: { text: 'これで いい ですか', say: 'kore de ii desu ka', means: 'Is this all right?' } },
      { speak: { text: 'もう いちど おねがいします', say: 'mō ichido onegaishimasu', means: 'Once more, please' } },
      {
        say: 'Check three: another person. A teacher, a friend who speaks Japanese or a language-exchange partner can look at your card. Ask in Japanese first.',
        board: {
          title: 'Check three: a person',
          lines: [
            'ちょっと みて ください。 — Please take a look.',
            'これで いい ですか。 — Is this all right?',
            'ちがいます。 — That’s not right.',
            'そうです。 — That’s right.',
          ],
        },
      },
      { phrase: { text: 'ちょっと みて ください', say: 'chotto mite kudasai', means: 'Please take a look' } },
      { phrase: { text: 'ちがいます', say: 'chigaimasu', means: 'That is not right' } },
      { phrase: { text: 'そうです', say: 'sō desu', means: 'That is right' } },
      { speak: { text: 'これで いい ですか', say: 'kore de ii desu ka', means: 'Is this all right?' } },
      { speak: { text: 'ありがとう ございます', say: 'arigatō gozaimasu', means: 'Thank you very much' } },
      { say: 'When a person finds an error, say thanks and fix it at once. Mistakes found now cost you nothing. The same mistakes found on a trip can cost an hour.' },
      { say: 'If you ask someone online, share only the card. Never give a stranger your name, address, school or travel dates. Use a well-known site.' },
      { say: 'Use jisho.org to check words. A translation app can be wrong, so turn its Japanese back into English and see if it still says what you meant.' },
      {
        say: 'Now proofread. Most mistakes at this level are the same few. Go down the list and put a tick beside each line you have checked.',
        board: {
          title: 'The proofreading list',
          lines: [
            'を · で · に · へ — the right particle?',
            'て-form before ください? (みて ください)',
            'みぎ · ひだり · まっすぐ the right way round?',
            'Do the minutes and the fares add up?',
            '東 西 南 北 — the right exit kanji?',
          ],
        },
      },
      {
        check: {
          ask: 'A card line says “ホテルで いきます”. What is wrong with it?',
          replies: ['いきます should be あいます', 'で should be へ or に, because it is where you go', 'ホテル should be えき'],
          right: 1,
          why: 'Going to a place takes へ or に: hoteru e ikimasu. で is for where you do something, like meeting: ひがしぐちで あいます.',
        },
      },
      {
        check: {
          ask: 'A friend reads a line of your card and says “ここは ちがいます”. What does that mean?',
          replies: ['This part is right', 'Please say it again', 'This part is not right', 'Thank you'],
          right: 2,
          why: 'Chigaimasu means it is wrong or different. Ask what to change: これで いい ですか. Then fix it and thank them.',
        },
      },
      {
        lab: {
          title: 'Daigo reads your card',
          at: 2,
          intro: 'Come to the noodle counter. Daigo has read many travelers’ cards. He will check yours line by line, and you will fix what he finds.',
          steps: [
            { do: 'Hand him the card', see: 'Daigo wipes his hands and reads each line aloud, with his finger under the words. “なるほど。” Good, I see.' },
            {
              do: 'He says “ここは ちがいます。にしぐち です”',
              ask: 'Your card says east exit. What do you change it to?',
              replies: ['西口, the west exit', '北口, the north exit', '東口, the east exit'],
              right: 0,
              why: 'Nishi is west: 西口, nishiguchi. He says the exit is west, so you write 西口 in place of 東口.',
            },
            {
              do: 'The app and your card disagree on the time',
              ask: 'What do you do?',
              replies: ['Search again at the same hour and fix the card', 'Keep the card as it is, since it is yours', 'Delete the time'],
              right: 0,
              why: 'Trust the app, once you have checked it is set to the right day and hour. Then fix the card and write the date you checked.',
            },
            { do: 'Ask “これで いい ですか”', see: 'Daigo reads the corrected card one last time and nods. “そうです。いい ですよ。” He slides a bowl of ramen across: “どうぞ。”' },
          ],
          record: 'List three changes you will make to your card after today’s checks.',
          after: 'Three checks, three changes. That is how a draft becomes a good card.',
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): Please take a look', accept: ['ちょっと みて ください', 'ちょっとみてください', 'chotto mite kudasai'], hint: 'chotto … kudasai' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Is this all right?', accept: ['これで いい ですか', 'これでいいですか', 'kore de ii desu ka'], hint: 'kore de … desu ka' } },
      {
        listen: {
          text: 'ここは ちがいます。ひだり です',
          ask: 'What does the speaker say?',
          replies: ['This part is wrong; it is on the left', 'This part is right; go left', 'This part is wrong; go straight'],
          right: 0,
          why: 'Koko wa chigaimasu: this part is wrong. Hidari desu: it is on the left. Fix the line and say thank you.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'In your own words: name the three ways you will check your card and what each one can catch.',
          look: ['app', 'aloud', 'person', 'time', 'particle'],
          model: 'First I check the card against a route app at another time of day, which catches wrong times, exits and fares. Second I read it aloud and record it, which catches phrases I cannot say. Third I ask a person to look at it, which catches wrong particles and grammar.',
        },
      },
      { say: 'Keep a short list of what you changed and why. It shows the work, and it makes a good answer if someone asks how you improved the project.' },
      { say: 'Make three real changes this week, and write the date on version 2. Next time, you finish the card and show it.' },
    ],
    recap: [
      'Check one is the app: search the route again at another hour and compare time, transfers, exit and fare. If they differ, fix the card.',
      'Check two is your mouth: read aloud, record, and fix or drop what you cannot say.',
      'Check three is a person: ちょっと みて ください, これで いい ですか. Share only the card, never personal details.',
      'Proofread particles (を で に へ), te-forms, directions, numbers and exit kanji, and make three real changes.',
    ],
    words: [
      { term: 'これで いい ですか (kore de ii desu ka)', means: 'is this all right?', say: 'koh-reh deh ee dess kah' },
      { term: 'ちょっと みて ください (chotto mite kudasai)', means: 'please take a look', say: 'chot-toh mee-teh koo-dah-sigh' },
      { term: 'ちがいます (chigaimasu)', means: 'it is not right; it is different', say: 'chee-guy-mahss' },
      { term: 'そうです (sō desu)', means: 'that is right', say: 'soh dess' },
      { term: 'もう いちど (mō ichido)', means: 'once more', say: 'moh ee-chee-doh' },
      { term: 'ありがとう ございます (arigatō gozaimasu)', means: 'thank you very much', say: 'ah-ree-gah-toh goh-zigh-mahss' },
      { term: 'なるほど (naruhodo)', means: 'I see; that makes sense', say: 'nah-roo-hoh-doh' },
      { term: 'にしぐち (nishiguchi)', means: 'west exit', say: 'nee-shee-goo-chee' },
    ],
    homework: {
      deed: 'Check your card three ways and make three real changes',
      how: '1. Check the route in Google Maps again, at a different day and hour from last time. Compare time, transfers, exit and fare, and correct the card.\n2. Read the whole card aloud and record it on your phone. Mark where you stumble and fix or drop those lines.\n3. Ask one person to look at it: a teacher, a friend, or a partner on a language-exchange site (share only the card). Use ちょっと みて ください.\n4. List three changes you made, write the date, and photograph version 2.',
      link: 'https://jisho.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'jpn104-16',
    title: 'Project: finish it, show it, and what to learn next',
    minutes: 14,
    goals: [
      'Finish the card and show it in a way that can be tried out',
      'Describe the project honestly on a résumé and in an interview',
      'Introduce yourself in Japanese and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson of the class. A project nobody sees is only half done. Today you finish the card, show it, and say what it proves, truthfully.',
        board: {
          title: 'JPN 104 · Show it',
          lines: [
            'はじめまして。にほんごを べんきょうします。',
            'どうぞ よろしく おねがいします。',
            'ありがとう ございます。',
          ],
        },
      },
      {
        say: 'To finish, read the card one last time: spelling, numbers, exits. Then make it something you can carry. Keep both your draft and the checked version.',
        board: {
          title: 'Finishing',
          lines: [
            'A last read: spelling · numbers · exit names',
            'Print it, or save it as a PDF; keep a phone copy',
            'Write the date and “version 1” on it',
            'Keep the drafts. They show how you worked.',
          ],
        },
      },
      { say: 'Show it where someone can try it: a real trip, a role-play with a friend, or a walk-through with a teacher. Two minutes aloud beats a page alone.' },
      { say: 'A friend need not know Japanese. Say a line, show its English, and ask them to find the exit on the card. If they can follow it, the card works.' },
      {
        say: 'Now describe it for a résumé. Say what you did and what you can do, plainly, with no big claims. These are lines you could honestly write.',
        board: {
          title: 'A résumé line, honestly',
          lines: [
            'Beginner Japanese (JPN 101–104): kana and first kanji',
            'Wrote a Japanese pocket guide for a trip to Tokyo',
            'Can ask directions, ride trains and read station signs',
          ],
        },
      },
      { say: 'Keep the card even after the trip. In a portfolio, a photo of both sides and a short note on how you checked it is a clear sample of your work.' },
      { say: 'Be honest about the level. “Beginner” is fine. An employer who asks you to speak Japanese will find out, and a true line is stronger.' },
      {
        check: {
          ask: 'Which résumé line is honest for someone who has finished this class?',
          replies: ['Fluent in Japanese', 'Beginner Japanese: can ask directions, ride trains and read station signs', 'Business-level Japanese', 'Passed the JLPT N5 exam'],
          right: 1,
          why: 'A beginner line with specific things you can do is true and useful. “Passed the JLPT” would be false unless you really took and passed the test.',
        },
      },
      {
        say: 'An interviewer may ask you to say something in Japanese. Prepare a short introduction. These four lines take ten seconds, and you can say them well.',
        board: {
          title: 'A ten-second introduction',
          lines: [
            'はじめまして。 — How do you do? (first meeting)',
            'わたしの なまえは ___ です。 — My name is ___.',
            'にほんごを べんきょうします。 — I study Japanese.',
            'どうぞ よろしく おねがいします。',
          ],
        },
      },
      { say: 'Try the introduction in a mirror or on your phone camera. Slow, clear Japanese with a small bow is better than fast Japanese with mistakes.' },
      { phrase: { text: 'はじめまして', say: 'hajimemashite', means: 'How do you do? (said at a first meeting)' } },
      { phrase: { text: 'にほんごを べんきょうします', say: 'nihongo o benkyō shimasu', means: 'I study Japanese' } },
      { phrase: { text: 'どうぞ よろしく おねがいします', say: 'dōzo yoroshiku onegaishimasu', means: 'Pleased to meet you; please treat me well' } },
      { phrase: { text: 'ありがとう ございます', say: 'arigatō gozaimasu', means: 'Thank you very much' } },
      { speak: { text: 'はじめまして', say: 'hajimemashite', means: 'How do you do?' } },
      { speak: { text: 'にほんごを べんきょうします', say: 'nihongo o benkyō shimasu', means: 'I study Japanese' } },
      { speak: { text: 'どうぞ よろしく おねがいします', say: 'dōzo yoroshiku onegaishimasu', means: 'Pleased to meet you' } },
      {
        say: 'In English, tell the project as a short story: the aim, what you did, the result. “I built a route card, checked it three ways, fixed three errors.”',
      },
      {
        check: {
          ask: 'Which is the strongest interview answer about the project?',
          replies: ['I studied Japanese a lot', 'I am fluent in Japanese', 'Japanese is easy for me', 'I built a route card, checked it against an app and a person, and fixed three errors'],
          right: 3,
          why: 'A short story with what you made, how you checked it and the result shows the work. The others claim things without showing them.',
        },
      },
      {
        say: 'Last, what next. You have finished the basic series. Here are good next steps, and none of them costs much.',
        board: {
          title: 'What to learn next',
          lines: [
            'JPN 201: the past tense and telling stories',
            'JPN 202: wishes, opinions and plans',
            'The JLPT N5: the beginner level of the official test',
            'Books: Genki I, and Tae Kim’s guide (free online)',
            'NHK WORLD’s Easy Japanese; a language exchange',
          ],
        },
      },
      { translate: { ask: 'Write in Japanese (romaji is fine): I study Japanese', accept: ['にほんごを べんきょうします', 'にほんごをべんきょうします', 'nihongo o benkyō shimasu', 'nihongo o benkyou shimasu', 'nihongo o benkyo shimasu'], hint: 'nihongo o …' } },
      { translate: { ask: 'Write in Japanese (romaji is fine): Thank you very much', accept: ['ありがとう ございます', 'ありがとうございます', 'arigatō gozaimasu', 'arigatou gozaimasu', 'arigato gozaimasu'], hint: 'arigatō …' } },
      {
        listen: {
          text: 'はじめまして。どうぞ よろしく おねがいします',
          ask: 'What is happening here?',
          replies: ['Someone is greeting you at a first meeting', 'Someone is saying goodbye', 'Someone is asking the way'],
          right: 0,
          why: 'Hajimemashite is said when you first meet, and dōzo yoroshiku onegaishimasu follows it. It is the standard first greeting.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your résumé line for this project, a three-sentence interview answer in English, and your three-line self-introduction in Japanese.',
          example: 'Resume: Beginner Japanese; wrote a pocket guide for a trip. Japanese: はじめまして。にほんごを べんきょうします。どうぞ よろしく おねがいします。',
        },
      },
      { say: 'You began with letters in JPN 101. Now you can plan a trip, ask the way, ride the trains and show your work. Well done. See you in the next class.' },
    ],
    recap: [
      'Finish the card: a last read, print or PDF, a phone copy, the date and a version number. Keep your drafts.',
      'Show it where it can be tried: a real trip, a role-play with a friend, or a walk-through with a teacher.',
      'Describe it honestly: Beginner Japanese plus specific things you can do. Tell it as a short story in an interview.',
      'Introduce yourself: はじめまして, にほんごを べんきょうします, どうぞ よろしく おねがいします. Then choose JPN 201, the JLPT N5 or a language exchange.',
    ],
    words: [
      { term: 'はじめまして (hajimemashite)', means: 'how do you do? (first meeting)', say: 'hah-jee-meh-mah-shteh' },
      { term: 'にほんご (nihongo)', means: 'Japanese language', say: 'nee-hohn-goh' },
      { term: 'べんきょうします (benkyō shimasu)', means: 'I study', say: 'ben-kyoh shee-mahss' },
      { term: 'どうぞ よろしく おねがいします (dōzo yoroshiku onegaishimasu)', means: 'pleased to meet you', say: 'doh-zoh yoh-roh-shee-koo oh-neh-gigh-shee-mahss' },
      { term: 'ありがとう ございます (arigatō gozaimasu)', means: 'thank you very much', say: 'ah-ree-gah-toh goh-zigh-mahss' },
      { term: 'わたしの なまえは (watashi no namae wa)', means: 'my name is', say: 'wah-tah-shee noh nah-mah-eh wah' },
      { term: 'すこし (sukoshi)', means: 'a little', say: 'soo-koh-shee' },
      { term: 'ひとつ (hitotsu)', means: 'one; one thing', say: 'hee-toh-tsoo' },
    ],
    homework: {
      deed: 'Finish your card, show it to a real person, and write your résumé line',
      how: '1. Do a last read of your card, fix any last errors, and save it as a PDF or print it. Write the date and “version 1”.\n2. Show it to one real person for two minutes: say two lines in Japanese, tell them what each means, and ask them to find the exit on your card.\n3. Write your résumé line and a three-sentence interview answer (what you made, how you checked it, what you changed).\n4. Write your three-line self-introduction in Japanese and say it aloud once. Keep the PDF and the lines.',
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
    replies: ['Under the desk', 'On the desk', 'Behind the desk', 'Next to the desk'],
    right: 0,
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
    replies: ['しぶやを おとな ひとり です', 'おとなが しぶやを ひとり ください', 'しぶやまで おとな ひとり おねがいします', 'おとなの しぶやで ひとり'],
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
  {
    ask: 'A rental listing in Japan says the station is 450 meters away. At 80 meters a minute, rounded up, how many minutes on foot does it list?',
    replies: ['5 minutes', '6 minutes', '7 minutes', '8 minutes'],
    right: 1,
    why: '450 ÷ 80 = 5.625. Listings round up, so the listing says 6 minutes.',
  },
  {
    ask: 'You hear “ふたつめの かどを ひだりに まがって ください”. What should you do?',
    replies: ['Turn right at the second corner', 'Turn left at the first corner', 'Go straight past two corners', 'Turn left at the second corner'],
    right: 3,
    why: 'Futatsume is second, kado is corner and hidari ni magatte kudasai is turn left. Only the last verb carries ください.',
  },
  {
    ask: 'What is the te-form of いそぐ (isogu), “to hurry”?',
    replies: ['いそいで', 'いそんで', 'いそきて', 'いそって'],
    right: 0,
    why: 'Verbs ending in ぐ take いで: isoide. “いそいで ください” means “please hurry”.',
  },
  {
    ask: 'A sign says トイレは さんがい に あります. Which floor is the restroom on?',
    replies: ['The first floor', 'The second floor', 'The third floor', 'The sixth floor'],
    right: 2,
    why: 'Sangai is the third floor. Three is the number that turns かい into がい. Ikkai would be one and rokkai six.',
  },
  {
    ask: 'A departure board shows 15:30. What time is that?',
    replies: ['3:30 in the morning', '3:30 in the afternoon (ごご さんじ はん)', '5:30 in the afternoon', '1:30 in the afternoon'],
    right: 1,
    why: 'Boards use the 24-hour clock. 15 − 12 = 3, so 15:30 is 3:30 PM, ごご さんじ はん.',
  },
  {
    ask: 'A hotel guest asks the way to a museum and you are not sure. Which is the best answer?',
    replies: ['あちら です, pointing anywhere', 'すぐ そこ です, to sound helpful', 'わかりません, and walk away', 'すみません、ちょっと しらべます, then check a map'],
    right: 3,
    why: 'Say you will check, then look it up on your phone. A guess can send a stranger the wrong way, and “I don’t know” alone leaves them with nothing.',
  },
  {
    ask: 'A route result shows “乗換 なし”. What does it tell you?',
    replies: ['There is one transfer', 'The fare is free', 'There are no transfers', 'There are no seats'],
    right: 2,
    why: '乗換 is norikae, transfer, and なし means none. The trip is one train all the way.',
  },
  {
    ask: 'Which number do you call in Japan for an ambulance?',
    replies: ['119', '110', '911', '117'],
    right: 0,
    why: '119 reaches fire and ambulance (きゅうきゅう です). 110 is the police, 911 is the U.S. number, and 117 in Japan is the time signal.',
  },
  {
    ask: 'You are meeting a colleague at a huge station. Which message is the most useful?',
    replies: ['えきで あいます', 'あした あいます', '10じに ひがしぐちの かいさつの まえで あいます', '10じに います'],
    right: 2,
    why: 'It names the time, the exit and a landmark: the three things people need in a big station. The others leave out where or when.',
  },
  {
    ask: 'For your project card, you checked the draft against an app, aloud and with a person. Which résumé line about it is honest?',
    replies: ['Fluent in Japanese', 'Beginner Japanese: wrote and checked a route card for a trip', 'Business-level Japanese', 'Passed the JLPT N5 (without taking it)'],
    right: 1,
    why: 'A beginner line with the real project behind it is true and shows the work. The other lines claim a level or an exam you have not earned.',
  },
];
