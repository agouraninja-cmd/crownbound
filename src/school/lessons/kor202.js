// KOR 202 — Opinions & Plans in Korean. Professor Taesik Hwangbo, the Magpie
// Room in the Morning Calm Pavilion. The sixth Korean class: plans and promises
// (-(으)ㄹ 거예요, -(으)ㄹ게요, -(으)려고 해요); “shall we?” and reasons
// (-(으)ㄹ까요?, -(으)니까); opinions and comparing (-(으)ㄴ/는 것 같아요,
// 보다, 더, 제일); and “if” with two choices (-(으)면, -(으)면 돼요 / 안 돼요,
// (이)나, -거나, 아니면, 중에서). Everything Korean is in hangul; the Revised
// Romanization comes first and a plain-letter respelling after the dot (a long
// line gives only the respelling), as in KOR 101–104 and 201, whose past tense,
// connectors, -(으)ㄴ forms and “try” are recycled here. Reading real texts
// waits for KOR 301, and the speech levels for KOR 302. The shape of a lesson
// is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

const ph = (text, rr, say, means) => ({ phrase: { text, say: rr ? `${rr} · ${say}` : say, means } });
const sp = (text, rr, say, means) => ({ speak: { text, say: rr ? `${rr} · ${say}` : say, means } });
const tr = (ask, accept, hint) => ({
  translate: { ask: `Write in Korean (hangul or romanization): ${ask}`, accept, hint },
});

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kor202-1',
    title: 'Plans and promises: -(으)ㄹ 거예요, -(으)ㄹ게요, -(으)려고 해요',
    minutes: 14,
    goals: [
      'Say what you will do with -(으)ㄹ 거예요',
      'Offer or promise something on the spot with -(으)ㄹ게요',
      'Say what you intend to do with -(으)려고 해요',
    ],
    steps: [
      {
        say: '안녕하세요! In KOR 201 you told stories about the past. Today you look ahead: what you will do, what you promise, and what you are thinking of doing.',
        board: {
          title: 'KOR 202 · Plans and promises',
          lines: [
            '-(으)ㄹ 거예요   will; a plan',
            '-(으)ㄹ게요   I will (a promise or offer)',
            '-(으)려고 해요   I plan to, I intend to',
            '내일 tomorrow   다음 주 next week',
          ],
        },
      },
      {
        say: 'The future is built like 때 from last class. After a vowel add ㄹ 거예요. After a consonant add 을 거예요. 갈 거예요 is “will go,” and 먹을 거예요 is “will eat.”',
        board: {
          title: '-(으)ㄹ 거예요',
          lines: [
            '가다 → 갈 거예요',
            '보다 → 볼 거예요',
            '하다 → 할 거예요',
            '먹다 → 먹을 거예요',
            '읽다 → 읽을 거예요',
          ],
        },
      },
      { say: 'It is said gal-kkeo-ye-yo, the 거 turning tight. 거 means “thing,” so 갈 거예요 is literally “it is a thing that I will go.” The plain future.' },
      {
        say: 'Time words tell you when. 내일 takes no 에, but most others do: 이번 주말에, 다음 주에, 다음 달에. Learn these to talk about the near future.',
        board: {
          title: 'Looking ahead',
          lines: [
            '내일   tomorrow',
            '이번 주말   this weekend',
            '다음 주   next week',
            '다음 달   next month',
            '나중에   later',
          ],
        },
      },
      { say: '뭐 할 거예요? is “What will you do?” 이번 주말에 뭐 할 거예요? The answer repeats the verb: 친구를 만날 거예요. For no, put 안 first: 안 갈 거예요.' },
      { say: 'It also makes a guess about what will happen: 내일 비가 올 거예요, “It will probably rain tomorrow.” The same ending, a guess instead of a plan.' },
      ph('이번 주말에 뭐 할 거예요?', 'ibeon jumare mwo hal geoyeyo', 'ee-buhn joo-mah-reh mwuh hahl kkuh-yeh-yoh', 'What will you do this weekend?'),
      ph('친구를 만날 거예요', 'chingureul mannal geoyeyo', 'chin-goo-reul mahn-nahl kkuh-yeh-yoh', 'I will meet a friend'),
      sp('내일 갈 거예요', 'naeil gal geoyeyo', 'neh-eel gahl kkuh-yeh-yoh', 'I will go tomorrow'),
      {
        say: '-(으)ㄹ게요 looks alike but means “I will,” said as a promise or an offer, decided right now, to the person you are talking to. 제가 할게요: “I’ll do it.”',
        board: {
          title: '-(으)ㄹ게요 · I will',
          lines: [
            '제가 할게요.   I’ll do it.',
            '먼저 갈게요.   I’ll go ahead.',
            '제가 낼게요.   I’ll pay.',
            '전화할게요.   I’ll call you.',
            '기다릴게요.   I’ll wait.',
          ],
        },
      },
      { say: 'Two rules. -(으)ㄹ게요 is only for “I,” and never a question. 제가 is 저 plus 가: “I” as the doer. For a plan about someone else, use 거예요.' },
      { say: 'Compare. 내일 갈 거예요 is a plan you had. 그럼 내일 갈게요 is a decision made now, for the other person: “Then I’ll go.” 그럼 is “in that case.”' },
      ph('제가 낼게요', 'jega naelgeyo', 'jeh-gah nehl-kkeh-yoh', 'I’ll pay'),
      sp('먼저 갈게요', 'meonjeo galgeyo', 'muhn-juh gahl-kkeh-yoh', 'I’ll go ahead'),
      {
        say: '-(으)려고 해요 is “I plan to, I intend to.” After a vowel add 려고 해요. After a consonant add 으려고 해요. It is softer than 거예요: an idea, not a firm plan.',
        board: {
          title: '-(으)려고 해요',
          lines: [
            '가다 → 가려고 해요',
            '하다 → 하려고 해요',
            '쉬다 → 쉬려고 해요   (to rest)',
            '먹다 → 먹으려고 해요',
            '읽다 → 읽으려고 해요',
          ],
        },
      },
      { say: 'It only works with verbs, not adjectives. In the past, -(으)려고 했어요 is “I was going to…” and usually it did not happen. 전화하려고 했어요. 그런데 시간이 없었어요.' },
      {
        say: 'Now use all three. An idea, a plan and an offer can sit in one conversation, and Koreans choose each by how sure they are.',
        board: {
          title: 'Idea, plan, offer',
          lines: [
            '이번 주말에 쉬려고 해요.   an idea',
            '토요일에 친구를 만날 거예요.   a plan',
            '그럼 제가 영화표를 살게요.   an offer',
            '영화표 = movie ticket',
          ],
        },
      },
      ph('한국에 가려고 해요', 'hanguge garyeogo haeyo', 'hahn-goo-geh gah-ryuh-goh heh-yoh', 'I plan to go to Korea'),
      sp('쉬려고 해요', 'swiryeogo haeyo', 'shwee-ryuh-goh heh-yoh', 'I plan to rest'),
      {
        lab: {
          title: 'Weekend plans and a pile of dishes',
          at: 1,
          intro: 'Come to the dinner table. Grandmother Bok wants to hear your plans, and there are a lot of dishes to wash.',
          steps: [
            {
              do: 'Bok asks 이번 주말에 뭐 할 거예요?',
              ask: 'What is she asking?',
              replies: ['What will you do this weekend?', 'What did you do last weekend?', 'Where do you live?'],
              right: 0,
              why: '할 거예요 is the future: “will do.” 이번 주말 is “this weekend.”',
            },
            {
              do: 'Tell her you will meet a friend on Saturday',
              ask: 'Which sentence says it?',
              replies: ['토요일에 친구를 만났어요', '토요일에 친구를 만날 거예요', '토요일에 친구를 만날게요'],
              right: 1,
              why: 'A plan is -(으)ㄹ 거예요. 만났어요 is the past, and 만날게요 is a promise or offer made on the spot, not a plain plan.',
            },
            {
              do: 'The dishes are piled up. Offer to wash them',
              ask: 'Which offer is right? (설거지 means washing the dishes.)',
              replies: ['제가 설거지했어요', '제가 설거지할게요', '제가 설거지하려고 했어요'],
              right: 1,
              why: 'An offer decided on the spot is -(으)ㄹ게요: 설거지할게요, “I’ll wash the dishes.” 했어요 is past, and 하려고 했어요 means you were going to, but did not.',
            },
            { do: 'Pick up a bowl and start', see: 'Bok laughs and waves a hand. 고마워요. 그럼 같이 해요! (Thanks. Then let’s do it together.) She dries and you wash, and she tells you what she plans to cook tomorrow.' },
          ],
          record: 'Write three sentences: a plan with 거예요, an offer with 게요, and an idea with 려고 해요.',
          after: 'Plan, promise, idea: three degrees of sureness. Choose the one that matches how you feel.',
        },
      },
      {
        check: {
          ask: 'You are at a restaurant and the bill comes. You decide to pay. What do you say?',
          replies: ['제가 내려고 했어요', '제가 냈어요', '제가 낼게요'],
          right: 2,
          why: '-(으)ㄹ게요 is for “I will,” decided right now, for the other person. 냈어요 is the past: “I paid.”',
        },
      },
      {
        check: {
          ask: 'What is the form of “I plan to eat” with 먹다?',
          replies: ['먹려고 해요', '먹으려고 해요', '먹을려고 해요'],
          right: 1,
          why: '먹 ends in a consonant, so it takes 으려고: 먹으려고 해요. After a vowel, 려고 alone is enough.',
        },
      },
      {
        check: {
          ask: '전화하려고 했어요. 그런데 시간이 없었어요. What happened?',
          replies: ['I called, but there was no time', 'I was going to call, but I had no time', 'I will call when I have time'],
          right: 1,
          why: '-(으)려고 했어요 means “I was going to,” the plan that did not happen. 그런데 gives the “but.”',
        },
      },
      tr('I will meet a friend tomorrow', ['내일 친구를 만날 거예요', '내일 친구 만날 거예요', '저는 내일 친구를 만날 거예요', 'naeil chingureul mannal geoyeyo', 'naeil chingu mannal geoyeyo', 'jeoneun naeil chingureul mannal geoyeyo'], 'naeil + chingureul + mannal + the future ending'),
      tr('I will call you', ['전화할게요', '제가 전화할게요', '제가 전화 할게요', 'jeonhwahalgeyo', 'jega jeonhwahalgeyo'], 'jeonhwa + hal + the promise ending'),
      tr('I plan to study Korean', ['한국어를 공부하려고 해요', '저는 한국어를 공부하려고 해요', '한국어 공부하려고 해요', 'hangugeoreul gongbuharyeogo haeyo', 'jeoneun hangugeoreul gongbuharyeogo haeyo', 'hangugeo gongbuharyeogo haeyo'], 'hangugeo + reul + gongbuha + ryeogo haeyo'),
      {
        listen: {
          text: '제가 낼게요',
          ask: 'What did he offer?',
          replies: ['To wait', 'To pay', 'To go first'],
          right: 1,
          why: '내다 is “to pay,” and 낼게요 is “I’ll.” He offered to pay.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your weekend in Korean: one plan with 거예요, one offer with 게요, one idea with 려고 해요.',
          example: '토요일에 친구를 만날 거예요. 제가 영화표를 살게요. 일요일에는 쉬려고 해요.',
        },
      },
      { say: '잘했어요! You can talk about tomorrow now. Next we make suggestions and give reasons, so that you can plan with someone.' },
    ],
    recap: [
      '-(으)ㄹ 거예요 is the future or a plan, and also a guess: ㄹ after a vowel, 을 after a consonant.',
      '-(으)ㄹ게요 is “I will,” a promise or offer decided on the spot; only for “I,” and never a question.',
      '-(으)려고 해요 is “I plan to,” a softer, verbs-only idea; -(으)려고 했어요 is “I was going to.”',
      '내일, 이번 주말, 다음 주 and 다음 달 say when.',
    ],
    words: [
      { term: '-(으)ㄹ 거예요 (-(eu)l geoyeyo)', means: 'will; a plan', say: 'l kkuh-yeh-yoh' },
      { term: '-(으)ㄹ게요 (-(eu)lgeyo)', means: 'I will (promise, offer)', say: 'l-kkeh-yoh' },
      { term: '-(으)려고 해요 (-(eu)ryeogo haeyo)', means: 'I plan to', say: 'ryuh-goh heh-yoh' },
      { term: '내일 (naeil)', means: 'tomorrow', say: 'neh-eel' },
      { term: '이번 주말 (ibeon jumal)', means: 'this weekend', say: 'ee-buhn joo-mahl' },
      { term: '다음 주 (daeum ju)', means: 'next week', say: 'dah-eum joo' },
      { term: '나중에 (najunge)', means: 'later', say: 'nah-joong-eh' },
      { term: '제가 (jega)', means: 'I (doing it)', say: 'jeh-gah' },
      { term: '전화하다 (jeonhwahada)', means: 'to phone', say: 'juhn-hwah-hah-dah' },
      { term: '그럼 (geureom)', means: 'then, in that case', say: 'geu-ruhm' },
      { term: '설거지 (seolgeoji)', means: 'washing dishes', say: 'suhl-guh-jee' },
      { term: '영화표 (yeonghwapyo)', means: 'movie ticket', say: 'yuhng-hwah-pyoh' },
    ],
    homework: {
      deed: 'Write and say your plans for the week in Korean',
      how: 'Write seven sentences: three plans with -(으)ㄹ 거예요, two ideas with -(으)려고 해요, and two offers or promises with -(으)ㄹ게요 to a real person (text one to them if you can). Read all seven aloud.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kor202-2',
    title: 'Shall we? -(으)ㄹ까요?, and reasons with -(으)니까',
    minutes: 14,
    goals: [
      'Suggest something and offer help with -(으)ㄹ까요?',
      'Answer a suggestion with 좋아요 or 그래요',
      'Give a reason before a request or suggestion with -(으)니까',
    ],
    steps: [
      {
        say: 'To plan with someone you need two things: a way to suggest, and a way to give a reason. This lesson gives you both.',
        board: {
          title: 'KOR 202 · Shall we? Because',
          lines: [
            '-(으)ㄹ까요?   shall we …? shall I …?',
            '-(으)니까   since, because',
            '같이   together',
            '왜요?   why?',
          ],
        },
      },
      { say: '-(으)ㄹ까요? asks “Shall we?” or “Shall I?” After a vowel add ㄹ까요: 갈까요? After a consonant add 을까요: 먹을까요? It uses the same ㄹ/을 rule as 거예요.' },
      {
        say: 'Add 같이, “together,” and a question word, and you can plan anything. 뭐 먹을까요? is “What shall we eat?” 몇 시에 만날까요? is “What time shall we meet?”',
        board: {
          title: '-(으)ㄹ까요?',
          lines: [
            '같이 갈까요?   Shall we go together?',
            '뭐 먹을까요?   What shall we eat?',
            '몇 시에 만날까요?   What time shall we meet?',
            '어디에서 만날까요?   Where shall we meet?',
          ],
        },
      },
      ph('같이 갈까요?', 'gachi galkkayo', 'gah-chee gahl-kkah-yoh', 'Shall we go together?'),
      ph('뭐 먹을까요?', 'mwo meogeulkkayo', 'mwuh muh-geul-kkah-yoh', 'What shall we eat?'),
      sp('같이 갈까요?', 'gachi galkkayo', 'gah-chee gahl-kkah-yoh', 'Shall we go together?'),
      {
        say: 'To say yes, answer 좋아요! or 그래요. You can also repeat the verb in the polite style: 가요 means “Yes, let’s go.” To suggest something else, try 어때요?',
        board: {
          title: 'Answering a suggestion',
          lines: [
            '좋아요!   Good!',
            '그래요.   Sure, let’s.',
            '가요.   Let’s go.',
            '비빔밥 어때요?   How about bibimbap?',
          ],
        },
      },
      { say: 'With “I” it is an offer: 제가 할까요? “Shall I do it?” Bok’s favorite is 더 줄까요?, “Shall I give you more?” Shops say 도와 드릴까요?, “Shall I help you?”' },
      { say: 'It can also wonder aloud: 내일 비가 올까요? is “Do you think it will rain tomorrow?” You are asking for the other person’s guess.' },
      sp('좋아요', 'joayo', 'joh-ah-yoh', 'Good!'),
      {
        say: '-(으)니까 gives a reason: “since, because.” After a vowel add 니까: 오니까, 피곤하니까. After a consonant add 으니까: 맛있으니까, 없으니까.',
        board: {
          title: '-(으)니까 · since, because',
          lines: [
            '비가 오니까   since it is raining',
            '피곤하니까   since I am tired',
            '맛있으니까   since it is delicious',
            '시간이 없으니까   since there is no time',
          ],
        },
      },
      {
        say: 'It is the sibling of -아서/어서 from KOR 201, with one big difference. After -(으)니까 you may give a command or make a suggestion.',
        board: {
          title: 'A command after the reason',
          lines: [
            '피곤하니까 쉬세요.   You’re tired, so rest.',
            '시간이 없으니까 택시를 타요.   No time, so let’s take a taxi.',
            '맛있으니까 드세요.   It’s tasty, so please eat.',
            '피곤해서 쉬세요 ✗   (아서 cannot take a command)',
          ],
        },
      },
      { say: 'A tense may also go inside: 늦었으니까 빨리 가요, “Since we are late, let’s hurry.” Remember, -아서/어서 never takes a tense inside, but -(으)니까 does.' },
      { say: 'Quick rule: for a plain fact (“it rained, so I stayed”), -아서/어서 is usual. For a request, command or suggestion after the reason, use -(으)니까.' },
      ph('피곤하니까 쉬세요', 'pigonhanikka swiseyo', 'pee-gohn-hah-nee-kkah shwee-seh-yoh', 'You’re tired, so please rest'),
      ph('늦었으니까 빨리 가요', 'neujeosseunikka ppalli gayo', 'neu-juh-sseu-nee-kkah ppahl-lee gah-yoh', 'We’re late, so let’s hurry'),
      sp('시간이 없으니까 택시를 타요', 'sigani eopseunikka taeksireul tayo', 'shee-gah-nee uhp-sseu-nee-kkah taek-shee-reul tah-yoh', 'No time, so let’s take a taxi'),
      {
        say: '왜요? is “Why?” A short answer ends in -아서요 or -니까요 and leaves the rest out. 왜 안 가요? 피곤해서요. Or: 비가 오니까요. Reasons usually sound like this.',
      },
      {
        say: 'Put it together to plan a lunch. One person suggests, the other agrees and gives a reason. Read it as a dialogue, A and B.',
        board: {
          title: 'Planning a lunch',
          lines: [
            'A: 같이 점심 먹을까요?',
            'B: 좋아요. 뭐 먹을까요?',
            'A: 비가 오니까 김치찌개 어때요?',
            'B: 좋아요! 그래요.',
          ],
        },
      },
      {
        lab: {
          title: 'More rice? More soup?',
          at: 1,
          intro: 'Come over to the dinner table. Grandmother Bok is serving, and she has a lot to say with “shall I” and “since.”',
          steps: [
            {
              do: 'Bok holds the rice pot and says 맛있으니까 더 줄까요?',
              ask: 'What is she saying?',
              replies: ['It is tasty, so shall I give you more?', 'Because you ate more, it is tasty', 'I gave you more because it was tasty'],
              right: 0,
              why: '맛있으니까 is “since it is tasty,” and 줄까요 is “shall I give?” 더 is “more.”',
            },
            {
              do: 'Bok has been standing all evening. Tell her to sit down',
              ask: 'Which sentence is right?',
              replies: ['피곤하니까 앉으세요', '피곤해서 앉으세요', '피곤했어서 앉으세요'],
              right: 0,
              why: 'A request after a reason needs -(으)니까. -아서/어서 cannot be followed by a command, and it cannot hold a tense.',
            },
            {
              do: 'You want to suggest eating together tomorrow',
              ask: 'Which sentence says “Shall we eat together?”',
              replies: ['같이 먹을 거예요', '같이 먹을까요?', '같이 먹을게요'],
              right: 1,
              why: '-(으)ㄹ까요? is the “shall we.” 거예요 is a plan, and 게요 is a promise by “I.”',
            },
            { do: 'Say yes when she suggests it back', see: 'Bok says 그럼 내일도 같이 먹어요! 좋아요? You answer 좋아요, and she nods and fills your bowl. Here a suggestion is an invitation, and 좋아요 accepts it.' },
          ],
          record: 'Write a short dialogue with a friend: a “shall we” question, an answer and a reason.',
          after: 'Suggest, agree, give a reason. That is how every plan between friends is made.',
        },
      },
      {
        check: {
          ask: 'Which sentence means “Shall we meet at six?” with 만나다?',
          replies: ['여섯 시에 만날까요?', '여섯 시에 만날 거예요', '여섯 시에 만났어요'],
          right: 0,
          why: '-(으)ㄹ까요? is “shall we.” 만날 거예요 is “I will meet,” and 만났어요 is “I met.”',
        },
      },
      {
        check: {
          ask: 'You want to tell a tired friend to rest. Which is correct?',
          replies: ['피곤해서 쉬세요', '피곤하니까 쉬세요', '피곤했어서 쉬세요'],
          right: 1,
          why: 'After a reason, a command needs -(으)니까. -아서/어서 never goes with 쉬세요.',
        },
      },
      {
        check: {
          ask: 'Which can follow a reason with -(으)니까, but not one with -아서/어서?',
          replies: ['A plain statement', 'A past-tense sentence', 'A suggestion with “let’s”'],
          right: 2,
          why: 'Only -(으)니까 allows a suggestion or a command after it. -아서/어서 is for reasons that are plain facts.',
        },
      },
      tr('Shall we eat together?', ['같이 먹을까요', '우리 같이 먹을까요', 'gachi meogeulkkayo', 'uri gachi meogeulkkayo', 'gati meogeulkkayo'], 'gachi + meogeul + the “shall we” ending'),
      tr('What time shall we meet?', ['몇 시에 만날까요', '우리 몇 시에 만날까요', '몇시에 만날까요', 'myeot sie mannalkkayo', 'myeotsie mannalkkayo', 'myeot si e mannalkkayo'], 'myeot si + e + mannal + kkayo'),
      tr('We are late, so let’s hurry', ['늦었으니까 빨리 가요', '늦었으니까 빨리 갑시다', 'neujeosseunikka ppalli gayo', 'neujeosseunikka palli gayo'], 'neujeosseu + nikka + ppalli + gayo'),
      {
        listen: {
          text: '내일 뭐 먹을까요?',
          ask: 'What did he ask?',
          replies: ['What did you eat yesterday?', 'What shall we eat tomorrow?', 'Where will you eat tomorrow?'],
          right: 1,
          why: '내일 is “tomorrow,” 먹을까요 is “shall we eat,” and 뭐 is “what.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write two sentences with -(으)ㄹ까요? (one suggestion, one offer) and one with -(으)니까 followed by a request.',
          example: '같이 점심 먹을까요? 제가 도와 드릴까요? 비가 오니까 택시를 타세요.',
        },
      },
      { say: '잘했어요! You can plan and persuade now. Next, how to say what you think without sounding too sure.' },
    ],
    recap: [
      '-(으)ㄹ까요? is “shall we?” or “shall I?” and also “I wonder if.” Answer with 좋아요 or 그래요.',
      '-(으)니까 is “since, because,” and it may be followed by a command or a suggestion.',
      'As a reason, -아서/어서 takes no tense inside and no command after; -(으)니까 allows both.',
      'A short answer to 왜요? is -아서요 or -니까요.',
    ],
    words: [
      { term: '-(으)ㄹ까요? (-(eu)lkkayo)', means: 'shall we? shall I?', say: 'l-kkah-yoh' },
      { term: '-(으)니까 (-(eu)nikka)', means: 'since, because', say: 'nee-kkah' },
      { term: '같이 (gachi)', means: 'together', say: 'gah-chee' },
      { term: '왜요? (waeyo)', means: 'why?', say: 'weh-yoh' },
      { term: '좋아요 / 그래요 (joayo / geuraeyo)', means: 'good / sure', say: 'joh-ah-yoh / geu-reh-yoh' },
      { term: '어때요? (eottaeyo)', means: 'how about it? how is it?', say: 'uh-ttae-yoh' },
      { term: '빨리 (ppalli)', means: 'quickly', say: 'ppahl-lee' },
      { term: '늦다 (neutda)', means: 'to be late', say: 'neut-ttah' },
      { term: '더 줄까요? (deo julkkayo)', means: 'shall I give you more?', say: 'duh jool-kkah-yoh' },
      { term: '비빔밥 (bibimbap)', means: 'bibimbap, rice with vegetables', say: 'bee-bim-bahp' },
      { term: '김치찌개 (gimchijjigae)', means: 'kimchi stew', say: 'gim-chee-jjee-geh' },
      { term: '몇 시에 (myeot sie)', means: 'at what time', say: 'myuht shee-eh' },
    ],
    homework: {
      deed: 'Plan something with a real person in Korean using “shall we?”',
      how: 'Write a six-line dialogue to plan a meal or an outing: two -(으)ㄹ까요? questions, two answers (좋아요, 그래요) and two reasons with -(으)니까. If you can, send the first line to a friend learning Korean and answer theirs.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kor202-3',
    title: 'I think, it seems: -(으)ㄴ/는 것 같아요; comparing with 보다',
    minutes: 14,
    goals: [
      'Give an opinion gently with -(으)ㄴ/는/(으)ㄹ 것 같아요',
      'Ask for an opinion and agree or disagree politely',
      'Compare two things with 보다, 더 and 제일',
    ],
    steps: [
      {
        say: 'Koreans soften their opinions. Instead of “This is good,” they say “It seems good.” It is polite, and it leaves room for the other person.',
        board: {
          title: 'KOR 202 · I think; compared with',
          lines: [
            '-(으)ㄴ/는 것 같아요   it seems; I think',
            '보다   than',
            '더, 제일   more, the most',
            '어떻게 생각해요?   What do you think?',
          ],
        },
      },
      { say: 'The pattern is -(으)ㄴ/는 것 같아요, and its form depends on the word before it. 것 means “thing,” and 같아요 means “is like”: “it is like a thing that is good.”' },
      {
        say: 'For an adjective, add ㄴ after a vowel and 은 after a consonant. For 있다 and 없다 words, like 맛있다, add 는.',
        board: {
          title: 'Adjectives',
          lines: [
            '피곤하다 → 피곤한 것 같아요',
            '비싸다 → 비싼 것 같아요',
            '좋다 → 좋은 것 같아요',
            '맛있다 → 맛있는 것 같아요',
            '재미있다 → 재미있는 것 같아요',
          ],
        },
      },
      {
        say: 'For a verb, the time decides. Happening now: 는. Already happened: -(으)ㄴ. Not yet: -(으)ㄹ. So 오는, 온, 올 are three different guesses about rain.',
        board: {
          title: 'Verbs: now, done, next',
          lines: [
            '비가 오는 것 같아요.   It seems to be raining.',
            '비가 온 것 같아요.   It seems it rained.',
            '비가 올 것 같아요.   It looks like rain.',
          ],
        },
      },
      { say: 'With a noun, use 인 것 같아요: 학생인 것 같아요, “They seem to be a student.” In speech it is often shortened to 거 같아요: you hear it as much as 것 같아요.' },
      ph('재미있는 것 같아요', 'jaemiinneun geot gatayo', 'jeh-mee-in-neun guht kkah-tah-yoh', 'I think it is fun'),
      ph('비가 올 것 같아요', 'biga ol geot gatayo', 'bee-gah ohl kkuht kkah-tah-yoh', 'It looks like rain'),
      sp('맛있는 것 같아요', 'masinneun geot gatayo', 'mah-sin-neun guht kkah-tah-yoh', 'It seems delicious'),
      sp('피곤한 것 같아요', 'pigonhan geot gatayo', 'pee-gohn-hahn guht kkah-tah-yoh', 'You seem tired'),
      {
        say: 'Use it for opinions: 이 영화는 재미있는 것 같아요. For guesses about people: 그 사람은 피곤한 것 같아요. To disagree kindly: 저는 이게 더 좋은 것 같아요.',
      },
      {
        say: 'Ask for an opinion with 어떻게 생각해요? “What do you think?” To answer, “I think so” is 그런 것 같아요, and “I don’t think so” is 아닌 것 같아요.',
        board: {
          title: 'What do you think?',
          lines: [
            '어떻게 생각해요?   What do you think?',
            '그런 것 같아요.   I think so.',
            '아닌 것 같아요.   I don’t think so.',
            '잘 모르겠어요.   I’m not sure.',
          ],
        },
      },
      sp('아닌 것 같아요', 'anin geot gatayo', 'ah-nin guht kkah-tah-yoh', 'I don’t think so'),
      {
        say: 'To compare, 보다 means “than.” Put it after the thing you compare to; the adjective does not change. 지하철이 택시보다 싸요: “The subway is cheaper than a taxi.”',
        board: {
          title: '보다 · than',
          lines: [
            'B가 A보다 + adjective',
            '지하철이 택시보다 싸요.',
            'The subway is cheaper than a taxi.',
            'A is whatever comes right before 보다.',
          ],
        },
      },
      { say: 'Add 더, “more,” to make it clear: 택시보다 지하철이 더 싸요. And 제일 is “the most”: 이게 제일 맛있어요, “This is the best.” 제일 comes before the adjective.' },
      { say: 'With verbs, compare what you like: 커피보다 차를 더 좋아해요, “I like tea more than coffee.” 좋아해요 takes 을/를, as you learned in KOR 102.' },
      {
        say: 'Now put opinion and comparison together. Read it carefully: the 것 같아요 hedge keeps the sentence soft, while 더 and 보다 do the comparing.',
        board: {
          title: 'Opinion + comparison',
          lines: [
            '택시보다 지하철이 싼 것 같아요.',
            '그런데 택시가 더 편한 것 같아요.',
            'The subway seems cheaper than a taxi,',
            'but the taxi seems more comfortable.',
          ],
        },
      },
      ph('지하철이 택시보다 싸요', 'jihacheori taeksiboda ssayo', 'jee-hah-chuh-ree taek-shee-boh-dah ssah-yoh', 'The subway is cheaper than a taxi'),
      ph('저는 커피보다 차를 더 좋아해요', null, 'juh-neun kuh-pee-boh-dah chah-reul duh joh-ah-heh-yoh', 'I like tea more than coffee'),
      {
        lab: {
          title: 'A webtoon and its weather',
          at: 2,
          intro: 'Come to the comics shelf. Minji has a webtoon open, and each panel needs the right “it seems.” Choose by what you see.',
          steps: [
            {
              do: 'First panel: people run through a downpour, soaked',
              ask: 'Which sentence fits the panel?',
              replies: ['비가 오는 것 같아요', '비가 올 것 같아요', '비가 온 것 같아요'],
              right: 0,
              why: 'It is raining right now, so the verb takes 는. 올 would be “about to,” and 온 would be “it rained already.”',
            },
            {
              do: 'Second panel: the street is wet and the sun is out',
              ask: 'Which sentence fits?',
              replies: ['비가 올 것 같아요', '비가 온 것 같아요', '비가 오는 것 같아요'],
              right: 1,
              why: 'Wet street, sun out: the rain is over. A done action takes -(으)ㄴ: 온 것 같아요.',
            },
            {
              do: 'Minji asks 이 웹툰 어때요? You think it is fun',
              ask: 'Which polite opinion is right?',
              replies: ['재미있는 것 같아요', '재미있은 것 같아요', '재미있 것 같아요'],
              right: 0,
              why: '있다 and 없다 words take 는, so 재미있는 것 같아요. 재미있은 is not a form.',
            },
            {
              do: 'Compare the webtoon with the TV drama',
              ask: 'Which sentence says “I like the webtoon more than the drama”?',
              replies: ['웹툰보다 드라마를 더 좋아해요', '드라마보다 웹툰을 더 좋아해요', '웹툰하고 드라마를 좋아해요'],
              right: 1,
              why: 'The thing after 보다 is what you compare to, and the more-liked one gets 더. So 드라마보다 웹툰을 더 means the webtoon wins.',
            },
            { do: 'Tell her your opinion', see: 'Minji reads your opinion and says 저도요! (Me too!) She holds up a new volume and says 이 웹툰이 제일 재미있어요. You note the word 제일: “the most.”' },
          ],
          record: 'Write an opinion with 것 같아요 about a movie or a show, and a comparison with 보다 about two things you like.',
          after: 'Soft opinions, clear comparisons. That is how real Korean conversations flow.',
        },
      },
      {
        check: {
          ask: 'You are tasting it right now. Which means “I think the food is delicious”?',
          replies: ['음식이 맛있은 것 같아요', '음식이 맛있는 것 같아요', '음식이 맛있을 것 같아요'],
          right: 1,
          why: '맛있다 is a 있다 word, so it takes 는. The ㄹ form, 맛있을, is a guess before you taste it: “it will probably be delicious.”',
        },
      },
      {
        check: {
          ask: '택시보다 지하철이 싸요. Which one costs less?',
          replies: ['The taxi', 'The subway', 'They cost the same'],
          right: 1,
          why: 'The thing before 보다 is what you compare to. So the subway is cheaper than the taxi.',
        },
      },
      {
        check: {
          ask: 'The sky is dark and heavy. Which sentence says “It looks like rain”?',
          replies: ['비가 온 것 같아요', '비가 오는 것 같아요', '비가 올 것 같아요'],
          right: 2,
          why: 'It has not happened yet, so the ㄹ form: 올 것 같아요. 온 is done, and 오는 is happening now.',
        },
      },
      tr('I think it is fun', ['재미있는 것 같아요', '재미있는 거 같아요', '재밌는 것 같아요', '재밌는 거 같아요', '이거 재미있는 것 같아요', 'jaemiinneun geot gatayo', 'jaemiinneun geo gatayo', 'jaemiitneun geot gatayo', 'jaemitneun geot gatayo', 'jaemitneun geo gatayo'], 'jaemi + inneun + geot gatayo'),
      tr('The subway is cheaper than a taxi', ['지하철이 택시보다 싸요', '택시보다 지하철이 싸요', '지하철이 택시보다 더 싸요', '택시보다 지하철이 더 싸요', '지하철은 택시보다 싸요', 'jihacheori taeksiboda ssayo', 'taeksiboda jihacheori ssayo', 'jihacheori taeksiboda deo ssayo', 'taeksiboda jihacheori deo ssayo'], 'jihacheol + i + taeksi + boda + ssayo'),
      tr('It looks like rain', ['비가 올 것 같아요', '비가 올 거 같아요', '비 올 것 같아요', '비 올 거 같아요', 'biga ol geot gatayo', 'biga ol geo gatayo', 'bi ol geot gatayo'], 'biga + ol + geot gatayo'),
      {
        listen: {
          text: '그 사람은 피곤한 것 같아요',
          ask: 'What did she say?',
          replies: ['That person was tired', 'That person will be tired', 'That person seems tired'],
          right: 2,
          why: '피곤한 것 같아요 is “seems tired.” The present form of the adjective makes it about now.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Give three opinions in Korean: one about food with 것 같아요, one comparing two things with 보다, and one with 제일.',
          example: '이 식당은 맛있는 것 같아요. 버스보다 택시가 더 비싸요. 이게 제일 좋아요.',
        },
      },
      { say: '잘했어요! Now your opinions sound like Korean ones. The last lesson: if and when, and choosing between two things.' },
    ],
    recap: [
      '-(으)ㄴ/는 것 같아요 is “it seems, I think”: adjectives take ㄴ/은 (는 after 있다 words); verbs take 는 (now), -(으)ㄴ (done), -(으)ㄹ (next).',
      'Nouns take 인 것 같아요. 그런 것 같아요 is “I think so,” and 아닌 것 같아요 is “I don’t think so.”',
      '어떻게 생각해요? asks for an opinion.',
      'B가 A보다 means “B is more … than A”; 더 is “more” and 제일 is “the most.”',
    ],
    words: [
      { term: '-(으)ㄴ/는 것 같아요 (-(eu)n/neun geot gatayo)', means: 'it seems; I think', say: 'n/neun guht kkah-tah-yoh' },
      { term: '보다 (boda)', means: 'than', say: 'boh-dah' },
      { term: '더 (deo)', means: 'more', say: 'duh' },
      { term: '제일 (jeil)', means: 'the most; best', say: 'jeh-eel' },
      { term: '어떻게 생각해요? (eotteoke saenggakaeyo)', means: 'what do you think?', say: 'uh-ttuh-keh saeng-gah-keh-yoh' },
      { term: '그런 것 같아요 (geureon geot gatayo)', means: 'I think so', say: 'geu-ruhn guht kkah-tah-yoh' },
      { term: '아닌 것 같아요 (anin geot gatayo)', means: 'I don’t think so', say: 'ah-nin guht kkah-tah-yoh' },
      { term: '잘 모르겠어요 (jal moreugesseoyo)', means: 'I’m not sure; I don’t know', say: 'jahl moh-reu-geh-ssuh-yoh' },
      { term: '편하다 (pyeonhada)', means: 'to be comfortable, convenient', say: 'pyuhn-hah-dah' },
      { term: '지하철 (jihacheol)', means: 'subway', say: 'jee-hah-chuhl' },
      { term: '웹툰 (weptun)', means: 'webtoon', say: 'wep-toon' },
      { term: '드라마 (deurama)', means: 'TV drama', say: 'deu-rah-mah' },
    ],
    homework: {
      deed: 'Share three soft opinions and two comparisons in Korean',
      how: 'Pick a movie, a food and a place you know. Write one -(으)ㄴ/는 것 같아요 opinion about each and two comparisons with 보다 (for example two foods or two ways to travel). Say them aloud, then ask a friend 어떻게 생각해요? and write their answer.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kor202-4',
    title: 'If and when: -(으)면, and weighing two choices',
    minutes: 14,
    goals: [
      'Set a condition with -(으)면, and say “you just need to” and “you must not”',
      'Offer a choice with (이)나, -거나 and 아니면',
      'Weigh two choices with 중에서 and 어느 게 더',
    ],
    steps: [
      {
        say: 'The last piece of a plan is “if.” With -(으)면 you can set conditions, give directions and weigh two choices. Then your Korean can decide things.',
        board: {
          title: 'KOR 202 · If and when',
          lines: [
            '-(으)면   if; whenever',
            '-(으)면 돼요   you just need to …',
            '-(으)면 안 돼요   you must not …',
            '아니면   or    (이)나, -거나   or',
          ],
        },
      },
      {
        say: '-(으)면 means “if.” After a vowel add 면: 오면, 하면. After a consonant add 으면: 있으면, 먹으면. Anything can follow it: a plan, a question, a command.',
        board: {
          title: '-(으)면 · if',
          lines: [
            '시간이 있으면 같이 갈까요?',
            'If you have time, shall we go together?',
            '비가 오면 집에 있어요.',
            'If it rains, I stay home.',
            '피곤하면 쉬세요.   If you’re tired, rest.',
          ],
        },
      },
      { say: 'For “if not,” use 안 before the verb, or 없다: 비가 안 오면 공원에 갈 거예요, “If it does not rain, I will go to the park.” 시간이 없으면 다음 주에 만나요.' },
      { say: '-(으)면 can also mean “whenever.” 기분이 좋으면 노래해요: “When I’m in a good mood, I sing.” Context tells you whether it is “if” or “whenever.”' },
      { say: 'Because anything can follow it, -(으)면 pairs with everything you learned today. 시간이 있으면 전화할게요 is “If I have time, I’ll call you.”' },
      ph('시간이 있으면 같이 갈까요?', 'sigani isseumyeon gachi galkkayo', 'shee-gah-nee ee-sseu-myuhn gah-chee gahl-kkah-yoh', 'If you have time, shall we go together?'),
      ph('비가 오면 집에 있어요', 'biga omyeon jibe isseoyo', 'bee-gah oh-myuhn jee-beh iss-uh-yoh', 'If it rains, I stay home'),
      sp('피곤하면 쉬세요', 'pigonhamyeon swiseyo', 'pee-gohn-hah-myuhn shwee-seh-yoh', 'If you’re tired, rest'),
      sp('비가 안 오면 공원에 갈 거예요', 'biga an omyeon gongwone gal geoyeyo', 'bee-gah ahn oh-myuhn gohng-wuh-neh gahl kkuh-yeh-yoh', 'If it doesn’t rain, I will go to the park'),
      {
        say: '-(으)면 돼요 is “you just need to.” 여기서 타면 돼요: “You just get on here.” (여기서 is short for 여기에서.) 돼요 is from KOR 103: “it works.”',
        board: {
          title: '돼요 and 안 돼요',
          lines: [
            '여기서 타면 돼요.   You just get on here.',
            '이쪽으로 가면 돼요.   Just go this way.',
            '여기서 먹으면 안 돼요.   You can’t eat here.',
            '늦으면 안 돼요.   You must not be late.',
          ],
        },
      },
      { say: 'Learn 돼요 and 안 돼요 as two chunks. They are how people explain a rule or give a simple direction, and you will hear them all the time.' },
      ph('여기서 타면 돼요', 'yeogiseo tamyeon dwaeyo', 'yuh-gee-suh tah-myuhn dweh-yoh', 'You just get on here'),
      ph('여기서 먹으면 안 돼요', 'yeogiseo meogeumyeon an dwaeyo', 'yuh-gee-suh muh-geu-myuhn ahn dweh-yoh', 'You can’t eat here'),
      sp('이쪽으로 가면 돼요', 'ijjogeuro gamyeon dwaeyo', 'ee-jjoh-geu-roh gah-myuhn dweh-yoh', 'Just go this way'),
      {
        say: 'Now two choices. To say “or” between nouns, use 이나 after a consonant and 나 after a vowel: 책이나 잡지, 커피나 차. Between two verbs, use stem + 거나.',
        board: {
          title: 'Or',
          lines: [
            '책이나 잡지   a book or a magazine',
            '커피나 차   coffee or tea',
            '오늘이나 내일   today or tomorrow',
            '영화를 보거나 책을 읽어요.',
            'I watch a movie or read a book.',
          ],
        },
      },
      { say: '거나 never changes, and the tense goes at the end. In a question, use 아니면 for “or”: 영화를 볼까요? 아니면 산책할까요? That offers a choice.' },
      {
        say: 'To weigh two things, 중에서 means “among.” 영화하고 드라마 중에서 뭐가 더 좋아요? is “Between movies and dramas, which is better?” 어느 게 더 싸요? is “Which is cheaper?”',
        board: {
          title: 'Which is better?',
          lines: [
            '영화하고 드라마 중에서 뭐가 더 좋아요?',
            '저는 영화가 더 좋아요.',
            '어느 게 더 싸요?',
            '이게 더 싸요.',
          ],
        },
      },
      {
        say: 'Put the whole class together: a condition, a plan and a choice. The last line is a friend’s offer. Read it as a little conversation about the weekend.',
        board: {
          title: 'Deciding the weekend',
          lines: [
            '주말에 뭐 할 거예요?',
            '비가 오면 영화를 볼 거예요.',
            '안 오면 공원에 갈 거예요.',
            '그럼 비가 안 오면 같이 갈까요?',
          ],
        },
      },
      { say: '어느 게 means “which one” of things in front of you or in mind. 뭐가 means “what.” Use 어느 게 when you are choosing between two things you can name.' },
      ph('영화를 볼까요? 아니면 산책할까요?', null, 'yuhng-hwah-reul bohl-kkah-yoh? ah-nee-myuhn sahn-chaek-hahl-kkah-yoh', 'Shall we see a movie? Or take a walk?'),
      {
        lab: {
          title: 'The weather cards and the coin',
          at: 0,
          intro: 'Come to the demonstration table. I have weather cards, a sign, and a coin. We will decide a Saturday the way real people do.',
          steps: [
            {
              do: 'Hwangbo turns up a card with rain on it',
              ask: 'Which finishes “비가 ___ 영화를 볼 거예요” (If it rains, I will see a movie)?',
              replies: ['오면', '오고', '왔어요'],
              right: 0,
              why: '-(으)면 is “if.” 오 ends in a vowel, so 오면. 오고 is “and,” and 왔어요 is past.',
            },
            {
              do: 'He turns up a sun card',
              ask: 'Which says “If it does not rain, we will go to the park”?',
              replies: ['비가 오면 공원에 갈 거예요', '비가 안 오면 공원에 갈 거예요', '비가 안 오고 공원에 갔어요'],
              right: 1,
              why: '안 오면 is “if it does not come.” The first sentence says the opposite, and the third is a past event.',
            },
            {
              do: 'He puts a sign on the table: 여기서 먹으면 안 돼요',
              ask: 'What does the sign say?',
              replies: ['You just eat here', 'Eat here, it is okay', 'You can’t eat here'],
              right: 2,
              why: '-(으)면 안 돼요 is “must not.” 먹으면 is “if you eat,” and 안 돼요 is “it doesn’t work, not allowed.”',
            },
            {
              do: 'He flips the coin and asks 영화를 볼까요? 아니면 산책할까요?',
              ask: 'What is he doing?',
              replies: ['Telling you he saw a movie', 'Saying it will rain', 'Giving you a choice between two things'],
              right: 2,
              why: '아니면 is “or,” and each part is a -(으)ㄹ까요? “shall we.” He is offering two choices.',
            },
            { do: 'Watch the coin land', see: 'Tails. Hwangbo shrugs: 그럼 산책해요. 비가 오면 어떻게 해요? 우산을 써요. (Then let’s take a walk. What if it rains? We use umbrellas.) The coin decided, and the plan has an if.' },
          ],
          record: 'Write your own Saturday: what you will do if it rains, and what you will do if it does not.',
          after: 'If, or, and which is better: with these, Korean stops being a list and starts being a conversation.',
        },
      },
      {
        check: {
          ask: 'You are giving directions at a station. Which says “You just go this way”?',
          replies: ['이쪽으로 갔어요', '이쪽으로 가면 돼요', '이쪽으로 가면 안 돼요'],
          right: 1,
          why: '-(으)면 돼요 is “you just need to.” 안 돼요 would mean you must not.',
        },
      },
      {
        check: {
          ask: 'How do you say “a book or a magazine”?',
          replies: ['책나 잡지', '책이나 잡지', '책거나 잡지'],
          right: 1,
          why: 'Between nouns, 이나 follows a consonant and 나 follows a vowel. 책 ends in a consonant, so 책이나. 거나 is for verbs.',
        },
      },
      {
        check: {
          ask: 'Which sentence says “Between tea and coffee, which is better?”',
          replies: ['커피를 마시면 어느 게 더 좋아요?', '차하고 커피 중에서 어느 게 더 좋아요?', '차보다 커피를 더 좋아해요'],
          right: 1,
          why: '중에서 is “among,” and 어느 게 더 asks “which is more.” The last one is an answer, not the question.',
        },
      },
      tr('If it rains, I will stay home', ['비가 오면 집에 있을 거예요', '비가 오면 집에 있어요', 'biga omyeon jibe isseul geoyeyo', 'biga omyeon jibe isseoyo'], 'biga + omyeon + jibe + isseul geoyeyo'),
      tr('You can’t eat here', ['여기서 먹으면 안 돼요', '여기에서 먹으면 안 돼요', '여기서 먹으면 안돼요', 'yeogiseo meogeumyeon an dwaeyo', 'yeogieseo meogeumyeon an dwaeyo', 'yeogiseo meogeumyeon andwaeyo'], 'yeogiseo + meogeumyeon + an + dwaeyo'),
      tr('If you have time, let’s go together', ['시간이 있으면 같이 가요', '시간 있으면 같이 가요', 'sigani isseumyeon gachi gayo', 'sigan isseumyeon gachi gayo', 'sigani isseumyeon gachi galkkayo', '시간이 있으면 같이 갈까요'], 'sigani + isseumyeon + gachi + gayo'),
      {
        listen: {
          text: '이쪽으로 가면 돼요',
          ask: 'What did he tell you?',
          replies: ['He went this way', 'Just go this way', 'Do not go this way'],
          right: 1,
          why: '-(으)면 돼요 is “you just need to.” 이쪽으로 is “this way,” so “Just go this way.”',
        },
      },
      sp('어느 게 더 싸요?', 'eoneu ge deo ssayo', 'uh-neu geh duh ssah-yoh', 'Which is cheaper?'),
      { pause: PAUSE },
      {
        note: {
          prompt: 'Plan a day in Korean using all four lesson types: an if, a plan, a “shall we,” and a choice with 아니면.',
          example: '비가 오면 영화를 볼 거예요. 영화를 볼까요? 아니면 산책할까요?',
        },
      },
      { say: '정말 잘했어요! You can now plan, suggest, give reasons, share opinions and decide. That is the center of a real conversation. Next: reading real Korean.' },
    ],
    recap: [
      '-(으)면 is “if” (or “whenever”): 면 after a vowel, 으면 after a consonant; anything can follow it.',
      '-(으)면 돼요 is “you just need to,” and -(으)면 안 돼요 is “you must not.”',
      '“Or” is (이)나 between nouns, -거나 between verbs, and 아니면 between sentences.',
      '중에서 and 어느 게 더 let you weigh two choices.',
    ],
    words: [
      { term: '-(으)면 (-(eu)myeon)', means: 'if; whenever', say: 'myuhn' },
      { term: '-(으)면 돼요 (-(eu)myeon dwaeyo)', means: 'you just need to', say: 'myuhn dweh-yoh' },
      { term: '-(으)면 안 돼요 (-(eu)myeon an dwaeyo)', means: 'you must not', say: 'myuhn ahn dweh-yoh' },
      { term: '아니면 (animyeon)', means: 'or (between sentences)', say: 'ah-nee-myuhn' },
      { term: '(이)나 / -거나 ((i)na / -geona)', means: 'or (nouns / verbs)', say: 'ee-nah / guh-nah' },
      { term: '중에서 (jungeseo)', means: 'among, out of', say: 'joong-eh-suh' },
      { term: '어느 게 (eoneu ge)', means: 'which one', say: 'uh-neu geh' },
      { term: '기분 (gibun)', means: 'mood, feeling', say: 'gee-boon' },
      { term: '이쪽 (ijjok)', means: 'this way', say: 'ee-jjohk' },
      { term: '산책하다 (sanchaekada)', means: 'to take a walk', say: 'sahn-chae-kah-dah' },
      { term: '공원 (gongwon)', means: 'park', say: 'gohng-wuhn' },
      { term: '우산 (usan)', means: 'umbrella', say: 'oo-sahn' },
    ],
    homework: {
      deed: 'Make a real plan with two choices in Korean and decide it',
      how: 'Choose a real decision this week (a restaurant, an outing, a study plan). Write the choices with 아니면 and 중에서, add an “if” plan with -(으)면, and then decide by flipping a coin. Say the whole thing aloud in Korean, and do it.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'kor202-5',
    title: 'Plans in practice: stems that change, and the right ending',
    minutes: 13,
    goals: [
      'Make the future and promise forms with ㄹ, ㅂ and ㄷ verbs',
      'Choose -(으)ㄹ 거예요, -(으)ㄹ게요 or -(으)려고 해요 by how sure you are',
      'Check your own sentences for the three commonest slips',
    ],
    steps: [
      {
        say: '안녕하세요! In unit one you met three ways to look ahead. Today you use them on harder verbs, and you learn to catch your own mistakes.',
        board: {
          title: 'KOR 202 · Plans in practice',
          lines: [
            'ㄹ verbs: 살다 → 살 거예요',
            'ㅂ verbs: 돕다 → 도울 거예요',
            'ㄷ verbs: 듣다 → 들을 거예요',
            'Which ending? It depends how sure you are',
          ],
        },
      },
      { say: 'Most verbs follow the ㄹ/을 rule you know. A few change their stem first. We take them one group at a time, with a worked example each.' },
      {
        say: 'First, stems that already end in ㄹ. They add only 거예요, with no 을. 만들다 becomes 만들 거예요, and 살다 becomes 살 거예요.',
        board: {
          title: 'ㄹ stems: nothing added',
          lines: [
            '만들다 → 만들 거예요   will make',
            '살다 → 살 거예요   will live',
            '놀다 → 놀 거예요   will hang out',
            '만들다 → 만들게요 · 만들려고 해요',
          ],
        },
      },
      {
        say: 'Next, ㅂ verbs. Before a 으 ending the ㅂ turns into 우. So 돕다, “to help,” becomes 도울 거예요. Adjectives like 덥다 do the same: 더울 거예요.',
        board: {
          title: 'ㅂ stems: ㅂ becomes 우',
          lines: [
            '돕다 → 도울 거예요   will help',
            '눕다 → 누울 거예요   will lie down',
            '굽다 → 구울 거예요   will grill',
            '덥다 → 더울 거예요   will be hot',
          ],
        },
      },
      {
        say: 'Last, ㄷ verbs. Before a vowel the ㄷ turns into ㄹ. 듣다 becomes 들을 거예요, and 걷다 becomes 걸을 거예요. Not every ㄷ verb does it: 받다 stays 받을 거예요.',
        board: {
          title: 'ㄷ stems: ㄷ becomes ㄹ',
          lines: [
            '듣다 → 들을 거예요   will listen',
            '걷다 → 걸을 거예요   will walk',
            '묻다 → 물을 거예요   will ask',
            '받다 → 받을 거예요   will get (no change)',
          ],
        },
      },
      ph('저녁을 만들 거예요', 'jeonyeogeul mandeul geoyeyo', 'juh-nyuh-geul mahn-deul kkuh-yeh-yoh', 'I will make dinner'),
      ph('친구를 도울 거예요', 'chingureul doul geoyeyo', 'chin-goo-reul doh-ool kkuh-yeh-yoh', 'I will help a friend'),
      ph('음악을 들을 거예요', 'eumageul deureul geoyeyo', 'eu-mah-geul deu-reul kkuh-yeh-yoh', 'I will listen to music'),
      ph('집까지 걸어서 갈게요', 'jipkkaji georeoseo galgeyo', 'jeep-kkah-jee guh-ruh-suh gahl-kkeh-yoh', 'I will walk to the house'),
      sp('주말에 놀 거예요', 'jumare nol geoyeyo', 'joo-mah-reh nohl kkuh-yeh-yoh', 'I will hang out this weekend'),
      sp('제가 만들게요', 'jega mandeulgeyo', 'jeh-gah mahn-deul-kkeh-yoh', 'I’ll make it'),
      sp('음악을 들으려고 해요', 'eumageul deureuryeogo haeyo', 'eu-mah-geul deu-ruh-ryuh-goh heh-yoh', 'I plan to listen to music'),
      { say: 'Ask the same way back. 주말에 뭐 할 거예요? 어디에서 놀 거예요? The question word takes the verb’s place, and the answer repeats the verb.' },
      { say: '-(으)려고 해요 follows the same stem rules: 만들려고 해요, 살려고 해요, 도우려고 해요, 들으려고 해요. After a ㄹ stem it takes just 려고.' },
      {
        say: 'Now choose the ending. If it is settled, use 거예요. If you decide as you speak, for someone, use 게요. If it is only an idea, use 려고 해요.',
      },
      { say: 'Near plans may also use the plain present. 내일 만나요 can mean “We are meeting tomorrow.” A time word like 내일 makes the future clear.' },
      {
        say: 'Now the mistakes people really make. Learn to spot these three, and you will catch most of your own errors.',
        board: {
          title: 'Three slips',
          lines: [
            '친구가 올게요 ✗   게요 is only for “I”',
            '예쁘려고 해요 ✗   려고 is for verbs only',
            '듣을 거예요 ✗   → 들을 거예요',
            'Fix: 친구가 올 거예요',
          ],
        },
      },
      {
        say: 'So check every sentence four ways: who does it, verb or adjective, does the stem change, and is the time word right.',
        board: {
          title: 'Four checks',
          lines: [
            '1 Who does it? Only “I” can use 게요',
            '2 Verb or adjective? 려고 is verbs only',
            '3 Does the stem end in ㄹ, ㅂ or ㄷ? Check it',
            '4 Time word: 내일 has no 에; 주말에 does',
          ],
        },
      },
      {
        lab: {
          title: 'Dinner plans at Bok’s table',
          at: 1,
          intro: 'Come to the dinner table. Grandmother Bok is planning tomorrow’s dinner, and she tests every verb you use.',
          steps: [
            {
              do: 'Bok asks 내일 저녁에 뭐 만들 거예요?',
              ask: 'What is she asking?',
              replies: ['What will you make tomorrow evening?', 'What did you make last night?', 'Shall I make dinner?'],
              right: 0,
              why: '만들 거예요 is the future of 만들다, and 내일 저녁에 is “tomorrow evening.” 뭐 is “what.”',
            },
            {
              do: 'Tell her you will make kimchi stew',
              ask: 'Which sentence is right?',
              replies: ['김치찌개를 만들을 거예요', '김치찌개를 만들 거예요', '김치찌개를 만드는 거예요'],
              right: 1,
              why: 'A stem ending in ㄹ takes only 거예요: 만들 거예요. 만들을 adds an extra 을, and 만드는 거예요 is not the future.',
            },
            {
              do: 'She needs someone to carry the heavy pot',
              ask: 'Which offer is right? (들다 means to lift or carry.)',
              replies: ['제가 들을게요', '제가 들게요', '제가 들려고 했어요'],
              right: 1,
              why: '들다 ends in ㄹ, so it takes only 게요: 들게요. 들을게요 would come from 듣다, “to listen.”',
            },
            {
              do: 'Her grandson says 동생이 도울게요 about his sister',
              ask: 'What is wrong with it?',
              replies: ['Nothing, it is correct', '-(으)ㄹ게요 is only for “I”', '도울 is the wrong stem'],
              right: 1,
              why: 'A promise is made by the speaker. About his sister he should say 동생이 도울 거예요.',
            },
            { do: 'Write the two fixes on a card', see: 'Bok reads your card, nods and says 잘했어요. 내일 같이 만들어요! (Well done. Let’s make it together tomorrow!) She pins it up by the soup pot.' },
          ],
          record: 'Write one fix for each: a ㄹ stem, a ㅂ stem, a ㄷ stem, and the “only for I” rule.',
          after: 'Check the stem, then check who is doing it. Those two looks catch most slips.',
        },
      },
      {
        check: {
          ask: 'You will make kimchi stew, with 만들다. Which is correct?',
          replies: ['김치찌개를 만들을 거예요', '김치찌개를 만들 거예요', '김치찌개를 만드를 거예요'],
          right: 1,
          why: 'A stem ending in ㄹ takes only 거예요 after it, with no 을: 만들 거예요.',
        },
      },
      {
        check: {
          ask: '“I will listen to music,” with 듣다. Which is correct?',
          replies: ['음악을 들 거예요', '음악을 듣을 거예요', '음악을 들을 거예요'],
          right: 2,
          why: 'The ㄷ turns into ㄹ before a vowel: 들을 거예요. 듣을 is the commonest slip.',
        },
      },
      {
        check: {
          ask: 'Which sentence is a mistake?',
          replies: ['친구가 올게요', '제가 올게요', '제가 오려고 해요'],
          right: 0,
          why: '-(으)ㄹ게요 is only for “I.” About a friend, say 친구가 올 거예요.',
        },
      },
      tr('I will make kimchi stew', ['김치찌개를 만들 거예요', '제가 김치찌개를 만들 거예요', '김치찌개 만들 거예요', 'gimchijjigaereul mandeul geoyeyo', 'jega gimchijjigaereul mandeul geoyeyo', 'gimchijjigae mandeul geoyeyo'], 'gimchijjigae + reul + mandeul + the future ending'),
      tr('I will listen to music this weekend', ['이번 주말에 음악을 들을 거예요', '주말에 음악을 들을 거예요', 'ibeon jumare eumageul deureul geoyeyo', 'jumare eumageul deureul geoyeyo'], 'ibeon jumal + e + eumak + deureul + the future ending'),
      {
        listen: {
          text: '제가 도울게요',
          ask: 'What did she offer?',
          replies: ['To help', 'To cook', 'To wait'],
          right: 0,
          why: '돕다 is “to help,” and 도울게요 is “I’ll help.” It is a promise made on the spot.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write four sentences about next weekend. Use a ㄹ, ㅂ or ㄷ verb in two of them, and one -(으)ㄹ게요.',
          example: '토요일에 친구 집에서 놀 거예요. 거기에서 음악을 들을 거예요. 제가 저녁을 만들게요. 일요일에는 쉬려고 해요.',
        },
      },
      { say: '잘했어요! You can now make a plan with any verb and check it. Next time, suggesting, accepting and politely saying no.' },
    ],
    recap: [
      'A stem ending in ㄹ takes only 거예요 or 게요 (만들 거예요); ㅂ becomes 우 (도울); ㄷ becomes ㄹ (들을).',
      'Settled plan: -(으)ㄹ 거예요. Decided now, by “I”: -(으)ㄹ게요. Only an idea: -(으)려고 해요.',
      'Three slips: 게요 for someone else, 려고 with an adjective, and a stem that did not change.',
      'Four checks: who does it, verb or adjective, which stem, and the time word.',
    ],
    words: [
      { term: '만들다 (mandeulda)', means: 'to make', say: 'mahn-deul-dah' },
      { term: '살다 (salda)', means: 'to live', say: 'sahl-dah' },
      { term: '놀다 (nolda)', means: 'to play, to hang out', say: 'nohl-dah' },
      { term: '돕다 (dopda)', means: 'to help', say: 'dohp-ttah' },
      { term: '듣다 (deutda)', means: 'to listen, to hear', say: 'deut-ttah' },
      { term: '걷다 (geotda)', means: 'to walk', say: 'guht-ttah' },
      { term: '들다 (deulda)', means: 'to lift, to carry', say: 'deul-dah' },
      { term: '음악 (eumak)', means: 'music', say: 'eu-mahk' },
      { term: '저녁 (jeonyeok)', means: 'evening; dinner', say: 'juh-nyuhk' },
      { term: '주말 (jumal)', means: 'weekend', say: 'joo-mahl' },
    ],
    homework: {
      deed: 'Write and say a week of plans with tricky verbs, then fix your slips',
      how: '1. Open next week on your calendar (phone or paper). 2. Write six Korean sentences about it: one ㄹ verb (만들다, 살다, 놀다), one ㅂ or ㄷ verb (돕다, 듣다, 걷다), one -(으)ㄹ게요 to a real person, and one -(으)려고 해요. 3. Run the four checks from today on each sentence and fix what fails. 4. Look up each verb in a dictionary to confirm its stem. 5. Say all six aloud and record them on your phone.',
      link: 'https://en.dict.naver.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'kor202-6',
    title: 'Suggesting, accepting and declining politely',
    minutes: 13,
    goals: [
      'Change stems correctly before -(으)ㄹ까요? and -(으)니까',
      'Accept, decline and counter-suggest in a polite way',
      'Pick -(으)니까 or -아서/어서 and catch the commonest errors',
    ],
    steps: [
      {
        say: '안녕하세요! Real plans meet a person who does not say yes at once. So today you learn the polite no, the reason, and the new idea.',
        board: {
          title: 'KOR 202 · Suggest, accept, decline',
          lines: [
            '-(으)ㄹ까요? with ㄹ, ㅂ and ㄷ stems',
            '미안해요. … 있어서요.   Sorry, because …',
            '그럼 … 어때요?   Then how about …?',
            '-(으)니까 or -아서/어서?',
          ],
        },
      },
      {
        say: 'Stems before -(으)ㄹ까요? change just as before. 만들다 is 만들까요?, 듣다 is 들을까요?, and 돕다 is 도울까요? ㄹ stems add no 을.',
        board: {
          title: 'Stems before -(으)ㄹ까요?',
          lines: [
            '만들까요?   Shall we make it?',
            '도울까요?   Shall I help?',
            '들을까요?   Shall we listen?',
            '걸을까요?   Shall we walk?',
          ],
        },
      },
      {
        say: 'Before -(으)니까 the ㄹ drops, because 니 starts with ㄴ. The ㅂ becomes 우, and the ㄷ becomes ㄹ. So 멀다 is 머니까 and 덥다 is 더우니까.',
        board: {
          title: '-(으)니까 and changing stems',
          lines: [
            '멀다 → 머니까   since it is far',
            '덥다 → 더우니까   since it is hot',
            '춥다 → 추우니까   since it is cold',
            '걷다 → 걸으니까   since we walk',
            '살다 → 사니까   since I live',
          ],
        },
      },
      ph('같이 걸을까요?', 'gachi georeulkkayo', 'gah-chee guh-reul-kkah-yoh', 'Shall we walk together?'),
      sp('더우니까 물을 마셔요', 'deounikka mureul masyeoyo', 'duh-oo-nee-kkah moo-reul mah-shuh-yoh', 'It’s hot, so let’s drink water'),
      { say: 'To say yes warmly: 좋아요, 그래요, or 좋은 생각이에요. “Good idea” is a nice way to answer a suggestion, and 좋은 생각이에요 shows you really mean it.' },
      ph('좋은 생각이에요', 'joeun saenggagieyo', 'joh-eun saeng-gah-gee-eh-yoh', 'That’s a good idea'),
      {
        say: 'A plain 아니요 to a suggestion feels cold. Say sorry first, then the reason, then offer something else. 그날은 약속이 있어서요 means “I have plans that day.”',
        board: {
          title: 'A polite no',
          lines: [
            '미안해요. 그날은 약속이 있어서요.',
            '오늘은 좀 피곤해서요.   Today I’m a bit tired.',
            '다음에 같이 가요.   Let’s go next time.',
            '그럼 내일은 어때요?   Then how about tomorrow?',
          ],
        },
      },
      ph('미안해요. 그날은 약속이 있어서요', null, 'mee-ahn-heh-yoh. geu-nah-reun yahk-ssoh-gee ee-ssuh-suh-yoh', 'Sorry, I have plans that day'),
      { say: 'Use 아서요 for a refusal: the reason is a plain fact, so it sounds soft. -(으)니까 can sound like you are arguing your case.' },
      ph('그럼 토요일은 어때요?', 'geureom toyoireun eottaeyo', 'geu-ruhm toh-yoh-ee-reun uh-ttae-yoh', 'Then how about Saturday?'),
      { say: 'Accept and then offer to do something: 좋아요! 그럼 제가 예약할게요, “Great! Then I’ll book it.” That is how plans really move forward.' },
      { say: '좀 means “a bit,” and it softens a no: 오늘은 좀 힘들 것 같아요, “Today seems a bit hard.” It leaves the door open for another day.' },
      sp('다음에 같이 가요', 'daeume gachi gayo', 'dah-eu-meh gah-chee gah-yoh', 'Let’s go together next time'),
      { say: 'A noun can be a reason too. Put 때문에 after it: 비 때문에 늦었어요, “I was late because of the rain.” For now, use 때문에 with nouns.' },
      { say: 'To counter-suggest, name the problem and offer the new idea: 비가 오니까 영화 어때요? The reason with 니까 leads straight into the suggestion.' },
      {
        say: 'Now choosing between the two reasons. A plain fact, in the past or the present, takes 아서/어서. A request or suggestion after the reason takes 니까.',
        board: {
          title: 'Which reason?',
          lines: [
            '어제 피곤해서 일찍 잤어요.   fact → 아서/어서',
            '피곤하니까 일찍 자요.   suggestion → 니까',
            '피곤해서 쉬세요 ✗   a command needs 니까',
            '비 때문에 늦었어요.   noun → 때문에',
          ],
        },
      },
      sp('만들까요?', 'mandeulkkayo', 'mahn-deul-kkah-yoh', 'Shall we make it?'),
      {
        lab: {
          title: 'Minji’s text messages',
          at: 2,
          intro: 'Come to the comics shelf. Minji’s phone is full of invitations, and each one needs the right answer.',
          steps: [
            {
              do: 'Minji shows 오늘 같이 떡볶이 먹을까요?',
              ask: 'What is she asking?',
              replies: ['Shall we eat tteokbokki together today?', 'Did you eat tteokbokki today?', 'Will you make tteokbokki?'],
              right: 0,
              why: '-(으)ㄹ까요? is “shall we?” and 같이 is “together.” 떡볶이 is a spicy rice-cake dish.',
            },
            {
              do: 'You have a class tonight. Pick your reply',
              ask: 'Which reply declines kindly?',
              replies: ['아니요, 안 먹어요', '미안해요. 오늘은 수업이 있어서요', '수업이 있으니까 안 먹을 거예요'],
              right: 1,
              why: 'Say sorry, then give the reason as a plain fact with 아서/어서요. The first is bare, and the third argues.',
            },
            {
              do: 'She suggests Saturday, and you are free',
              ask: 'Which reply accepts warmly?',
              replies: ['토요일에 만났어요', '미안해요. 토요일은 약속이 있어서요', '좋아요. 토요일에 만나요'],
              right: 2,
              why: '좋아요 accepts, and 만나요 can mean “let’s meet.” 만났어요 is past, and the second sentence declines.',
            },
            {
              do: 'You are tired and she is waiting for you',
              ask: 'Which tells her to go on ahead, with a reason?',
              replies: ['피곤하니까 먼저 가세요', '피곤해서 먼저 가세요', '피곤했어서 먼저 가세요'],
              right: 0,
              why: 'A request after a reason needs -(으)니까. 먼저 가세요 is “please go ahead.”',
            },
            { do: 'Send your replies', see: 'Minji types ㅋㅋ 좋아요! 토요일에 만나요. A magpie hops onto the sill and chatters. The plan is made: a suggestion, a no, a new day, and a yes.' },
          ],
          record: 'Write one polite no and one new suggestion from your own week.',
          after: 'A good no is short: sorry, a reason, and a new idea.',
        },
      },
      {
        check: {
          ask: 'Which means “Shall we make it?” with 만들다?',
          replies: ['만들까요?', '만들을까요?', '만드까요?'],
          right: 0,
          why: 'A stem ending in ㄹ takes only 까요 after it, with no 을: 만들까요?',
        },
      },
      {
        check: {
          ask: 'Your friend invites you, but you have another plan. Which is the softest reply?',
          replies: ['안 가요. 약속이 있으니까요', '미안해요. 그날은 약속이 있어서요', '약속이 있었으니까 안 돼요'],
          right: 1,
          why: 'Sorry first, then a plain-fact reason with 아서/어서요. 니까 can sound like arguing, and 안 돼요 is blunt.',
        },
      },
      {
        check: {
          ask: 'What is the -(으)니까 form of 덥다, “to be hot”?',
          replies: ['덥으니까', '더워니까', '더우니까'],
          right: 2,
          why: 'The ㅂ turns into 우 before 으 endings: 더우니까. 덥으니까 is not a form.',
        },
      },
      tr('Sorry, I’m tired today', ['미안해요. 오늘은 피곤해서요', '미안해요. 오늘은 좀 피곤해서요', '오늘은 피곤해서요', 'mianhaeyo oneureun pigonhaeseoyo', 'mianhaeyo oneureun jom pigonhaeseoyo', 'oneureun pigonhaeseoyo'], 'mianhaeyo, then oneul + eun + pigon + the reason ending'),
      tr('It’s cold, so let’s take a taxi', ['추우니까 택시를 타요', '추우니까 택시 타요', 'chuunikka taeksireul tayo', 'chuunikka taeksi tayo'], 'chuu + nikka + taeksi + reul + tayo'),
      {
        listen: {
          text: '그럼 내일은 어때요?',
          ask: 'What is he doing?',
          replies: ['Asking if tomorrow works', 'Saying he met you yesterday', 'Refusing tomorrow'],
          right: 0,
          why: '어때요? asks “how about it?” and 내일은 is “tomorrow.” 그럼 means “then.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write a three-line chat: a friend suggests, you decline with a reason, and you suggest another time.',
          example: 'A: 토요일에 같이 영화를 볼까요? B: 미안해요. 그날은 약속이 있어서요. 그럼 일요일은 어때요?',
        },
      },
      { say: '잘했어요! Next, opinions and comparisons, with the adjectives that change their shape.' },
    ],
    recap: [
      'Before -(으)ㄹ까요? and -(으)니까, ㄹ, ㅂ and ㄷ stems change: 만들까요, 도울까요, 들을까요; 머니까, 더우니까, 걸으니까.',
      'Decline in three parts: sorry, a reason with -아서/어서요, and a new idea with 그럼 … 어때요?',
      'A fact takes -아서/어서; a request or suggestion after the reason takes -(으)니까; a noun takes 때문에.',
      '좋아요, 그래요 and 좋은 생각이에요 accept a suggestion warmly.',
    ],
    words: [
      { term: '약속 (yaksok)', means: 'appointment; plan; promise', say: 'yahk-ssohk' },
      { term: '미안해요 (mianhaeyo)', means: 'I’m sorry', say: 'mee-ahn-heh-yoh' },
      { term: '다음에 (daeume)', means: 'next time', say: 'dah-eu-meh' },
      { term: '때문에 (ttaemune)', means: 'because of (a noun)', say: 'ttae-moo-neh' },
      { term: '토요일 (toyoil)', means: 'Saturday', say: 'toh-yoh-eel' },
      { term: '일요일 (iryoil)', means: 'Sunday', say: 'ee-ryoh-eel' },
      { term: '물 (mul)', means: 'water', say: 'mool' },
      { term: '마시다 (masida)', means: 'to drink', say: 'mah-shee-dah' },
      { term: '춥다 (chupda)', means: 'to be cold', say: 'choop-ttah' },
      { term: '덥다 (deopda)', means: 'to be hot (weather)', say: 'duhp-ttah' },
      { term: '멀다 (meolda)', means: 'to be far', say: 'muhl-dah' },
    ],
    homework: {
      deed: 'Make, decline and counter a real plan in Korean',
      how: '1. Pick a real friend, classmate or language partner. 2. Write a six-line chat in Korean: you suggest something with -(으)ㄹ까요?, they decline with a reason, you offer another day with 그럼 … 어때요?, and they accept. 3. Check each stem change from today (만들까요, 더우니까, 걸으니까). 4. Send your first line to the real person, or read all six aloud and record them if you have no partner. 5. Keep the chat.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'kor202-7',
    title: 'Opinions and comparisons with changing adjectives',
    minutes: 13,
    goals: [
      'Form 것 같아요 with ㅂ and ㄹ adjectives and with 있다/없다 words',
      'Compare with 보다, 더, 훨씬 and 제일',
      'Agree and disagree politely, and check your own opinions',
    ],
    steps: [
      {
        say: '안녕하세요! Today you give opinions about things you can taste and see. The hard part is adjectives that change their shape before ㄴ.',
        board: {
          title: 'KOR 202 · Opinions in practice',
          lines: [
            '더운 것 같아요   seems hot (ㅂ)',
            '먼 것 같아요   seems far (ㄹ)',
            '맛없는 것 같아요   (없다 → 는)',
            '훨씬 더   much more',
          ],
        },
      },
      {
        say: 'ㅂ adjectives first. The ㅂ turns into 우 before ㄴ. 덥다 is 더운, 춥다 is 추운, 맵다 is 매운, and 쉽다 is 쉬운. Then add 것 같아요.',
        board: {
          title: 'ㅂ adjectives',
          lines: [
            '덥다 → 더운 것 같아요',
            '춥다 → 추운 것 같아요',
            '맵다 → 매운 것 같아요',
            '어렵다 → 어려운 것 같아요',
            '쉽다 → 쉬운 것 같아요',
          ],
        },
      },
      ph('이 국은 매운 것 같아요', 'i gugeun maeun geot gatayo', 'ee goo-geun meh-oon guht kkah-tah-yoh', 'This soup seems spicy'),
      {
        say: 'ㄹ stems lose the ㄹ before ㄴ. 길다 is 긴, 멀다 is 먼, and 달다 is 단. The same goes for ㄹ verbs in the present: 살다 is 사는.',
        board: {
          title: 'ㄹ stems drop the ㄹ',
          lines: [
            '길다 → 긴 것 같아요',
            '멀다 → 먼 것 같아요',
            '달다 → 단 것 같아요',
            '살다 → 사는 것 같아요',
            '만들다 → 만드는 것 같아요',
          ],
        },
      },
      ph('여기는 좀 먼 것 같아요', 'yeogineun jom meon geot gatayo', 'yuh-gee-neun johm muhn guht kkah-tah-yoh', 'It seems a bit far'),
      { say: 'Words with 있다 or 없다 always take 는, even though they act like adjectives: 맛있는, 맛없는, 재미없는, 멋있는. Never 맛있은.' },
      { say: 'A guess about what is not here yet uses the ㄹ form: 내일은 더울 것 같아요, “It will probably be hot tomorrow.” The present form is for what you see now.' },
      {
        say: 'Strength words tune your opinion. 정말 is “really,” 조금 is “a little,” 별로 안 is “not very,” and 훨씬 더 is “much more.”',
        board: {
          title: 'Turning the volume',
          lines: [
            '정말 맛있는 것 같아요.   Really tasty.',
            '조금 비싼 것 같아요.   A little pricey.',
            '별로 안 매운 것 같아요.   Not very spicy.',
            '훨씬 더 싼 것 같아요.   Much cheaper.',
          ],
        },
      },
      { say: 'Asking for an opinion works the same way: 이 식당 어때요? 어떻게 생각해요? A good answer is a short sentence with 것 같아요, and a reason if you have one.' },
      sp('별로 안 매운 것 같아요', 'byeollo an maeun geot gatayo', 'byuhl-loh ahn meh-oon guht kkah-tah-yoh', 'It doesn’t seem very spicy'),
      { say: 'To pick the best of three, use 중에서 and 제일: 세 개 중에서 이게 제일 싸요, “Of the three, this is cheapest.” Use 훨씬 for a big gap.' },
      sp('세 개 중에서 이게 제일 싸요', 'se gae jungeseo ige jeil ssayo', 'seh gae joong-eh-suh ee-geh jeh-eel ssah-yoh', 'Of the three, this one is cheapest'),
      sp('택시보다 지하철이 훨씬 싸요', null, 'taek-shee-boh-dah jee-hah-chuh-ree hwuhl-ssin ssah-yoh', 'The subway is much cheaper than a taxi'),
      { say: 'One 것 같아요 per sentence is enough. If you pile hedges on top of each other, you sound unsure of everything you say.' },
      {
        say: 'Disagreeing kindly matters in Korean. Start by agreeing with the person, then say your own view gently, and avoid a flat “wrong.”',
        board: {
          title: 'Agree or disagree',
          lines: [
            '저도 그렇게 생각해요.   I think so too.',
            '맞아요.   That’s right.',
            '저는 조금 다르게 생각해요.   I think a bit differently.',
            '그래도 이게 더 좋은 것 같아요.   Still, this seems better.',
          ],
        },
      },
      ph('저도 그렇게 생각해요', 'jeodo geureoke saenggakaeyo', 'juh-doh geu-ruh-keh saeng-gah-keh-yoh', 'I think so too'),
      ph('저는 조금 다르게 생각해요', 'jeoneun jogeum dareuge saenggakaeyo', 'juh-neun joh-geum dah-reu-geh saeng-gah-keh-yoh', 'I think a bit differently'),
      {
        say: 'Four slips to catch in your own writing. Check each opinion for them before you say it.',
        board: {
          title: 'Four slips',
          lines: [
            '맛있은 ✗ → 맛있는   있다 words take 는',
            '덥은 ✗ → 더운   ㅂ turns into 우',
            '길은 ✗ → 긴   ㄹ drops before ㄴ',
            'A보다 B가 더 싸요: B is cheaper',
          ],
        },
      },
      {
        lab: {
          title: 'Tasting the dinner table',
          at: 1,
          intro: 'Come to the dinner table. Grandmother Bok has set out small dishes, and you will give an honest opinion on each.',
          steps: [
            {
              do: 'The soup is steaming. Taste it',
              ask: 'Which says “It seems hot”? (A hot dish is 뜨겁다, not 덥다.)',
              replies: ['더운 것 같아요', '뜨거운 것 같아요', '덥은 것 같아요'],
              right: 1,
              why: '뜨겁다 is “hot” for food, and it is a ㅂ adjective, so 뜨거운. 덥다 is for hot weather.',
            },
            {
              do: 'Taste the sweet potato dish',
              ask: 'Which says “It seems sweet”?',
              replies: ['달은 것 같아요', '달는 것 같아요', '단 것 같아요'],
              right: 2,
              why: '달다 ends in ㄹ, and the ㄹ drops before ㄴ: 단. 달은 and 달는 are not forms.',
            },
            {
              do: 'The kimchi is far hotter than the greens',
              ask: 'Which says it? (나물 are seasoned greens.)',
              replies: ['나물보다 김치가 훨씬 더 매워요', '김치보다 나물이 훨씬 더 매워요', '김치하고 나물이 매워요'],
              right: 0,
              why: 'The thing before 보다 is the weaker one. 나물보다 김치가 means the kimchi is spicier.',
            },
            {
              do: 'Bok says this dish is the best. You prefer another',
              ask: 'Which is a polite disagreement?',
              replies: ['아니요, 틀려요', '저는 조금 다르게 생각해요. 저는 이게 더 맛있는 것 같아요', '맛없어요'],
              right: 1,
              why: 'Say you think differently, and say why. 틀려요 means “you are wrong,” which is blunt.',
            },
            { do: 'Tell her why you like it', see: 'Bok laughs. 맞아요, 사람마다 달라요! (True, it differs from person to person.) She pushes your favorite dish toward you, and the spoon waits for her to lift it first.' },
          ],
          record: 'Write one opinion each for a ㅂ adjective, a ㄹ adjective and a 있다/없다 word.',
          after: 'An opinion in Korean is a short sentence with the right ending. Check the ending, then speak.',
        },
      },
      {
        check: {
          ask: 'Which means “It seems spicy”?',
          replies: ['매운 것 같아요', '맵은 것 같아요', '맵는 것 같아요'],
          right: 0,
          why: 'The ㅂ turns into 우 before ㄴ: 맵다 becomes 매운. 맵은 and 맵는 are not forms.',
        },
      },
      {
        check: {
          ask: 'The movie seems long. With 길다, which is right?',
          replies: ['영화가 길은 것 같아요', '영화가 길 것 같아요', '영화가 긴 것 같아요'],
          right: 2,
          why: 'The ㄹ drops before ㄴ: 긴. 길 것 같아요 would be a guess about what is not yet known.',
        },
      },
      {
        check: {
          ask: 'A friend says 저는 조금 다르게 생각해요. What is she doing?',
          replies: ['Agreeing strongly', 'Politely disagreeing', 'Asking a question'],
          right: 1,
          why: '다르게 생각해요 is “I think differently.” 조금 softens it, so it is a polite disagreement.',
        },
      },
      tr('This restaurant seems expensive', ['이 식당은 비싼 것 같아요', '이 식당은 비싼 거 같아요', '식당이 비싼 것 같아요', '이 식당 비싼 것 같아요', 'i sikdangeun bissan geot gatayo', 'i sikdangeun bissan geo gatayo', 'sikdangi bissan geot gatayo', 'i sikdang bissan geot gatayo'], 'i sikdang + eun + bissan + geot gatayo'),
      tr('I think it will be hot tomorrow', ['내일은 더울 것 같아요', '내일 더울 것 같아요', '내일은 더울 거 같아요', '내일 더울 거 같아요', 'naeireun deoul geot gatayo', 'naeil deoul geot gatayo', 'naeireun deoul geo gatayo', 'naeil deoul geo gatayo'], 'naeil + deoul (hot) + the “it seems” ending'),
      {
        listen: {
          text: '이게 저것보다 훨씬 맛있는 것 같아요',
          ask: 'What does she think?',
          replies: ['That one is much tastier than this one', 'They taste the same', 'This one is much tastier than that one'],
          right: 2,
          why: '저것보다 is “than that one,” so 이게 wins. 훨씬 means “much more.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Give three opinions: a ㅂ adjective, a ㄹ adjective and a 있다/없다 word. Add one polite disagreement.',
          example: '이 식당은 좀 비싼 것 같아요. 그런데 맛있는 것 같아요. 저는 조금 다르게 생각해요. 서울이 부산보다 훨씬 큰 것 같아요.',
        },
      },
      { say: '잘했어요! Next, “if,” “or” and “which,” to plan a whole day with choices.' },
    ],
    recap: [
      'Before ㄴ, ㅂ turns into 우 (더운, 매운) and ㄹ drops (긴, 먼, 단); 있다/없다 words always take 는.',
      'The ㄹ form is a guess about the future: 내일은 더울 것 같아요.',
      'Compare with A보다 B가 더/훨씬; the best of several is 제일 with 중에서.',
      'Disagree kindly: 저는 조금 다르게 생각해요, and give your reason.',
    ],
    words: [
      { term: '맵다 (maepda)', means: 'to be spicy', say: 'maep-ttah' },
      { term: '어렵다 (eoryeopda)', means: 'to be difficult', say: 'uh-ryuhp-ttah' },
      { term: '쉽다 (swipda)', means: 'to be easy', say: 'shweep-ttah' },
      { term: '길다 (gilda)', means: 'to be long', say: 'geel-dah' },
      { term: '달다 (dalda)', means: 'to be sweet', say: 'dahl-dah' },
      { term: '뜨겁다 (tteugeopda)', means: 'to be hot (food, drinks)', say: 'tteu-guhp-ttah' },
      { term: '훨씬 (hwolssin)', means: 'much more', say: 'hwuhl-sseen' },
      { term: '별로 (byeollo)', means: 'not very (with a “no” word)', say: 'byuhl-loh' },
      { term: '그렇게 (geureoke)', means: 'like that, so', say: 'geu-ruh-keh' },
      { term: '아주 (aju)', means: 'very', say: 'ah-joo' },
    ],
    homework: {
      deed: 'Review a real Korean restaurant menu with opinions and comparisons',
      how: '1. Search online for the menu of any Korean restaurant (or open one you have at home). 2. Pick four dishes. 3. Write in Korean: one 것 같아요 guess about each dish’s taste, two comparisons with 보다 and 더 or 훨씬, and one 제일. 4. Check each adjective: ㅂ, ㄹ or 있다/없다? 5. Say them aloud and, if you can, ask a friend 어떻게 생각해요? and write down their answer or your polite disagreement.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'kor202-8',
    title: 'Conditions and choices: planning a day trip',
    minutes: 13,
    goals: [
      'Use -(으)면 with ㄹ, ㅂ and ㄷ verbs and keep the tense at the end',
      'Give rules and directions with 돼요 and 안 돼요',
      'Choose between options and check a whole plan',
    ],
    steps: [
      {
        say: '안녕하세요! Today everything comes together. You will plan a day trip, with an “if” for the weather, a choice and a rule.',
        board: {
          title: 'KOR 202 · Conditions and choices',
          lines: [
            '더우면 · 추우면   if hot · if cold',
            '살면 · 만들면 · 들으면',
            '-(으)면 돼요 / 안 돼요',
            '(이)나 · -거나 · 아니면 · 중에서',
          ],
        },
      },
      {
        say: 'Stems before 면 change as before. ㄹ stems add only 면. ㅂ turns into 우, and ㄷ turns into ㄹ with 으면. Check the stem, then add the ending.',
        board: {
          title: 'Stems before -(으)면',
          lines: [
            '살다 → 살면   if I live',
            '만들다 → 만들면   if we make',
            '덥다 → 더우면   if it is hot',
            '춥다 → 추우면   if it is cold',
            '걷다 → 걸으면   if we walk',
          ],
        },
      },
      ph('날씨가 더우면 바다에 가요', 'nalssiga deoumyeon badae gayo', 'nahl-ssee-gah duh-oo-myuhn bah-dah-eh gah-yoh', 'If it’s hot, we go to the sea'),
      ph('걸으면 삼십 분쯤 걸려요', 'georeumyeon samsip bunjjeum geollyeoyo', 'guh-reu-myuhn sahm-sheep boon-jjeum guhl-lyuh-yoh', 'If you walk, it takes about thirty minutes'),
      sp('추우면 집에 있어요', 'chuumyeon jibe isseoyo', 'choo-oo-myuhn jee-beh ee-ssuh-yoh', 'If it’s cold, I stay home'),
      { say: 'Put the tense at the end, not inside the “if.” 내일 비가 오면 집에 있을 거예요: “If it rains tomorrow, I will stay home.” 오면 stays plain.' },
      { say: '-(으)면 can ask a question too: 시간이 없으면 어떻게 할까요? “If there is no time, what shall we do?” 어떻게 asks for a way.' },
      { say: 'For “if not,” put 안 before the verb, or use 없으면: 비가 안 오면 걸어요, “If it doesn’t rain, we walk.” 시간이 없으면 is “if there is no time.”' },
      {
        say: 'Use -(으)면 돼요 for a simple direction, and -(으)면 안 돼요 for a rule. You will hear these at stations, museums and offices.',
        board: {
          title: '돼요 and 안 돼요',
          lines: [
            '세 시까지 오면 돼요.   Just come by three.',
            '택시를 타면 돼요.   Just take a taxi.',
            '여기서 사진을 찍으면 안 돼요.   No photos here.',
            '늦으면 안 돼요.   Don’t be late.',
          ],
        },
      },
      ph('세 시까지 오면 돼요', 'se sikkaji omyeon dwaeyo', 'seh shee-kkah-jee oh-myuhn dweh-yoh', 'You just come by three'),
      ph('여기서 사진을 찍으면 안 돼요', null, 'yuh-gee-suh sah-jee-neul jjee-geu-myuhn ahn dweh-yoh', 'You can’t take photos here'),
      { say: 'Do not use -(으)면 for something that already happened. 비가 와서 안 갔어요 is right. 비가 오면 안 갔어요 would sound as if it rains every time.' },
      {
        say: 'Now choices. Between nouns, use (이)나. Between verbs, use -거나. Between two questions, use 아니면. Pick the “or” that fits what it joins.',
        board: {
          title: 'Which “or”?',
          lines: [
            '버스나 지하철   a bus or the subway',
            '걷거나 택시를 타요   walk or take a taxi',
            '버스를 탈까요? 아니면 걸을까요?',
            '둘 중에서 뭐가 더 좋아요?   of the two',
          ],
        },
      },
      sp('버스나 지하철을 타요', 'beoseuna jihacheoreul tayo', 'buh-seu-nah jee-hah-chuh-reul tah-yoh', 'I take a bus or the subway'),
      { say: 'To decide, compare first, then give the reason with 니까. 지하철이 더 싸니까 지하철로 가요: “The subway is cheaper, so let’s go by subway.”' },
      sp('둘 중에서 뭐가 더 좋아요?', 'dul jungeseo mwoga deo joayo', 'dool joong-eh-suh mwuh-gah duh joh-ah-yoh', 'Which of the two is better?'),
      {
        say: 'A plan that holds has four parts: when and where, an “if,” a choice, and a reason. Check your own plans against these four.',
        board: {
          title: 'A plan that holds',
          lines: [
            '1 When and where: 토요일에 공원에서',
            '2 If: 비가 오면 박물관에 가요',
            '3 Choice: 버스를 탈까요? 아니면 걸을까요?',
            '4 Reason: 더 싸니까 버스를 타요',
          ],
        },
      },
      { say: 'Say the whole plan aloud once, start to end. Any sentence that makes you stop is the one to check for a changed stem.' },
      {
        lab: {
          title: 'The trip board',
          at: 0,
          intro: 'Come to the demonstration table. I have a map, weather cards and a sign. We will plan a day trip with an “if” for each card.',
          steps: [
            {
              do: 'Hwangbo puts down a card: 더우면 바다에 가요',
              ask: 'What does the card say?',
              replies: ['If it is hot, we go to the sea', 'It was hot, so we went to the sea', 'Shall we go to the sea when it is hot?'],
              right: 0,
              why: '더우면 is “if it is hot,” and 바다에 가요 is “we go to the sea.”',
            },
            {
              do: 'He points to a sign: 사진을 찍으면 안 돼요',
              ask: 'What may you not do?',
              replies: ['Eat', 'Take photos', 'Wait'],
              right: 1,
              why: '찍다 is “to take” a photo, and -(으)면 안 돼요 is “must not.”',
            },
            {
              do: 'He asks how you will travel',
              ask: 'Which answer chooses with a reason?',
              replies: ['지하철이 더 싸니까 지하철로 가요', '지하철이 더 싸고 지하철로 갔어요', '지하철보다 더 싸니까 가요'],
              right: 0,
              why: '니까 gives the reason, and 지하철로 is “by subway.” The third one has 보다 with nothing to compare to.',
            },
            {
              do: 'He chalks 추으면 집에 있어요 on the board',
              ask: 'What is the right fix?',
              replies: ['춥면', '추우면', '추워면'],
              right: 1,
              why: 'The ㅂ turns into 우 before 으 endings: 추우면. 춥면 and 추워면 are not forms.',
            },
            { do: 'Flip the coin for the day', see: 'Heads: the sea. Hwangbo smiles. 그럼 더우면 바다에 가고, 추우면 박물관에 가요. (Then if it is hot we go to the sea, and if it is cold we go to the museum.) The plan has an if for each weather.' },
          ],
          record: 'Write your own trip board: two if-plans and one rule.',
          after: 'With conditions, choices and rules, a plan survives the weather. That is real planning.',
        },
      },
      {
        check: {
          ask: '“If we walk,” with 걷다. Which is right?',
          replies: ['걷면', '걸으면', '걸면'],
          right: 1,
          why: 'The ㄷ turns into ㄹ before a vowel, so 걸 + 으면: 걸으면.',
        },
      },
      {
        check: {
          ask: 'Which says “If it rains tomorrow, I will stay home”?',
          replies: ['내일 비가 오면 집에 있을 거예요', '내일 비가 올 거예요면 집에 있어요', '내일 비가 왔으면 집에 있을 거예요'],
          right: 0,
          why: 'Use the plain stem plus 면 for the “if,” and put the tense at the end. 왔으면 looks back, as if it had already rained.',
        },
      },
      {
        check: {
          ask: 'Which means “I walk or take a taxi”?',
          replies: ['걷나 택시를 타요', '걷아니면 택시를 타요', '걷거나 택시를 타요'],
          right: 2,
          why: '거나 joins two verbs. 나 joins nouns, and 아니면 sits between whole sentences.',
        },
      },
      tr('If you have time, shall we walk?', ['시간이 있으면 걸을까요', '시간 있으면 걸을까요', 'sigani isseumyeon georeulkkayo', 'sigan isseumyeon georeulkkayo'], 'sigani + isseumyeon + georeul + the “shall we” ending'),
      tr('If it is cold, please take a taxi', ['추우면 택시를 타세요', '추우면 택시를 타요', '추우면 택시 타세요', 'chuumyeon taeksireul taseyo', 'chuumyeon taeksireul tayo', 'chuumyeon taeksi taseyo'], 'chuumyeon + taeksireul + the polite request'),
      {
        listen: {
          text: '늦으면 안 돼요',
          ask: 'What is the rule?',
          replies: ['You are not late', 'You must not be late', 'You may be late'],
          right: 1,
          why: '-(으)면 안 돼요 is “must not.” 늦다 is “to be late,” so “you must not be late.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Plan a day trip: where, an if-plan for rain, a choice with 아니면, and one rule with 돼요 or 안 돼요.',
          example: '토요일에 공원에 갈 거예요. 비가 오면 박물관에 가요. 버스를 탈까요? 아니면 걸을까요? 여기서 먹으면 안 돼요.',
        },
      },
      { say: '정말 잘했어요! Unit two is done. Next you use all of this at work: a café counter, a schedule, a booking and a language exchange.' },
    ],
    recap: [
      'Before -(으)면, ㄹ stems add only 면, ㅂ turns into 우 (추우면) and ㄷ turns into ㄹ (걸으면).',
      'Keep the plain stem in the “if” and put the tense at the end: 비가 오면 집에 있을 거예요.',
      '-(으)면 돼요 is a direction, and -(으)면 안 돼요 is a rule.',
      'Choose “or” by what it joins: (이)나 for nouns, -거나 for verbs, 아니면 for questions.',
    ],
    words: [
      { term: '날씨 (nalssi)', means: 'weather', say: 'nahl-ssee' },
      { term: '바다 (bada)', means: 'sea', say: 'bah-dah' },
      { term: '박물관 (bangmulgwan)', means: 'museum', say: 'bahng-mool-gwahn' },
      { term: '찍다 (jjikda)', means: 'to take (a photo)', say: 'jjeek-ttah' },
      { term: '사진 (sajin)', means: 'photo', say: 'sah-jeen' },
      { term: '쯤 (jjeum)', means: 'about, around', say: 'jjeum' },
      { term: '둘 (dul)', means: 'two', say: 'dool' },
      { term: '버스 (beoseu)', means: 'bus', say: 'buh-seu' },
    ],
    homework: {
      deed: 'Plan a real day trip with if-plans and choices in Korean',
      how: '1. Choose a real outing for this weekend. 2. Check the forecast for that day on your phone. 3. Write in Korean: where and when (거예요), an if-plan for good weather, an if-plan for bad weather, one choice with 아니면, and one rule with 돼요 or 안 돼요. 4. Check the stem, the tense at the end, and whether it makes sense. 5. Say it aloud, then add the trip to your calendar.',
      link: 'https://calendar.google.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'kor202-9',
    title: 'On the job: a café counter with Korean-speaking customers',
    minutes: 14,
    goals: [
      'Recommend, offer and check an order in plain polite Korean',
      'Handle an allergy question safely and honestly',
      'Hand an order off to a coworker in a short, clear note',
    ],
    steps: [
      {
        say: '안녕하세요! Now we leave practice and go to work. The case: you staff a café counter, and a visitor from Seoul steps up to order.',
        board: {
          title: 'KOR 202 · On the job: café counter',
          lines: [
            'The case: a Korean visitor, a peanut allergy',
            'Tools: menu board, order ticket, allergen list',
            'The rule: never guess about an allergy',
            'The result: a clear ticket for the kitchen',
          ],
        },
      },
      { say: 'Picture it. The visitor reads the menu, looks up and asks 뭐가 맛있어요? Everything you practiced is now a real job: listen, recommend, check, and hand off.' },
      { say: '추천해 드릴까요? means “Shall I recommend something?” 드리다 is the humble form of 주다. Learn it as a chunk now; KOR 302 teaches the grammar behind it.' },
      {
        say: 'Recommend with what you have: 제일, 것 같아요 and a choice. You can name a warm or a cold drink. Remember 차갑다 is a ㅂ adjective, so 차가운.',
        board: {
          title: 'Recommending',
          lines: [
            '이게 제일 인기가 많아요.   Most popular.',
            '조금 단 것 같아요.   Seems a little sweet.',
            '따뜻한 것, 차가운 것 중에서 뭐가 좋아요?',
            'Warm or cold? Which do you prefer?',
          ],
        },
      },
      ph('추천해 드릴까요?', 'chucheonhae deurilkkayo', 'choo-chuhn-heh deu-reel-kkah-yoh', 'Shall I recommend something?'),
      sp('이게 제일 인기가 많아요', 'ige jeil ingiga manayo', 'ee-geh jeh-eel in-gee-gah mah-nah-yoh', 'This is the most popular'),
      { say: 'Next, repeat the order back. This is the habit of every good counter worker in any language: it catches mistakes before the kitchen makes them.' },
      {
        say: 'Say the drink and the number, then 맞아요? “Right?” To ask about takeout, 포장해 드릴까요? is “Shall I pack it to go?” Use the chunks as they are.',
        board: {
          title: 'Check it back',
          lines: [
            '아이스 아메리카노 한 잔, 맞아요?',
            '여기서 드시고 가세요?   Staying here?',
            '포장해 드릴까요?   Shall I pack it to go?',
            '잠깐만 기다려 주세요.   One moment, please.',
          ],
        },
      },
      ph('아이스 아메리카노 한 잔, 맞아요?', null, 'ah-ee-seu ah-meh-ree-kah-noh hahn jahn, mah-jah-yoh', 'Iced Americano, one cup, right?'),
      {
        say: 'Now the part that matters most. The visitor says 땅콩 알레르기가 있어요, “I have a peanut allergy.” Treat every allergy as serious, every single time.',
      },
      ph('땅콩 알레르기가 있어요', 'ttangkong allereugiga isseoyo', 'ttahng-kohng ahl-leh-reu-gee-gah ee-ssuh-yoh', 'I have a peanut allergy'),
      {
        say: 'Here is the rule of the trade. If you are not sure, say so, and check. Look at the allergen list, or ask the kitchen or manager. Never guess.',
        board: {
          title: 'The allergy rule',
          lines: [
            '잠깐만요. 확인해 볼게요.   One moment. I’ll check.',
            'Read the allergen list, or ask the kitchen',
            'Never say 괜찮아요 unless you are sure',
            'Write it on the ticket and tell the next person',
          ],
        },
      },
      ph('잠깐만요. 확인해 볼게요', null, 'jahm-kkahn-mahn-nyoh. hwah-gin-heh bohl-kkeh-yoh', 'One moment. I’ll check'),
      { say: 'Be honest about your Korean, too. 한국어를 아직 배우고 있어요 means “I am still learning Korean.” And 천천히 말해 주세요 asks for a slower pace.' },
      sp('한국어를 아직 배우고 있어요', 'hangugeoreul ajik baeugo isseoyo', 'hahn-goo-guh-reul ah-jeek beh-oo-goh ee-ssuh-yoh', 'I am still learning Korean'),
      sp('천천히 말해 주세요', 'cheoncheonhi malhae juseyo', 'chuhn-chuhn-hee mahl-heh joo-seh-yoh', 'Please speak slowly'),
      { say: 'When you have the answer, say only what you confirmed. 이 쿠키에는 땅콩이 들어 있어요 means “This cookie has peanuts in it.” 들어 있다 is “to be in it.”' },
      {
        say: 'Last, the handoff. The ticket tells the next person what they cannot see. Keep it short and complete, and write the allergy in capital letters.',
        board: {
          title: 'The order ticket (an example)',
          lines: [
            'Name: Jiwoo · 1 iced Americano · to go',
            'ALLERGY: PEANUT (checked with manager)',
            'No cookie ordered: the list says peanuts',
            'Customer told. Next shift: please re-check.',
          ],
        },
      },
      sp('맛있게 드세요', 'masitge deuseyo', 'mah-sit-keh deu-seh-yoh', 'Enjoy your meal'),
      {
        lab: {
          title: 'The practice counter',
          at: 0,
          intro: 'Come to the demonstration table. I have set it up as a café counter, with a menu card, a ticket pad and an allergen list. I play the visitor.',
          steps: [
            {
              do: 'Hwangbo asks 안 단 게 있어요?',
              ask: 'Which reply helps him best? (He asks for something not sweet.)',
              replies: ['이 차는 안 단 것 같아요', '이 차는 달았어요', '이 차를 마시면 안 돼요'],
              right: 0,
              why: '안 단 것 같아요 is “it seems not sweet.” 달았어요 is past, and 안 돼요 means “not allowed.”',
            },
            {
              do: 'He orders: 아이스 아메리카노 한 잔이요',
              ask: 'Which repeats the order back?',
              replies: ['아이스 아메리카노가 맛있어요', '아이스 아메리카노 한 잔, 맞아요?', '아이스 아메리카노는 비싼 것 같아요'],
              right: 1,
              why: 'Say the item and the number, then 맞아요? That catches a mistake before the drink is made.',
            },
            {
              do: 'He taps the sign: 땅콩 알레르기가 있어요',
              ask: 'What do you say?',
              replies: ['괜찮아요. 다 안전해요', '이 케이크가 제일 맛있어요', '잠깐만요. 확인해 볼게요'],
              right: 2,
              why: 'Never promise safety you have not checked. 확인해 볼게요 buys time to read the list or ask the kitchen.',
            },
            {
              do: 'The list says the cookie has peanuts. Tell him',
              ask: 'Which sentence is right?',
              replies: ['이 쿠키에는 땅콩이 들어 있어요', '이 쿠키는 땅콩이 안 들어 있어요', '이 차에는 땅콩이 들어 있어요'],
              right: 0,
              why: '들어 있어요 means “is in it.” The list says the cookie has peanuts. The tea is a different item.',
            },
            { do: 'Fill in the ticket', see: 'You write the name, the drink, “to go” and ALLERGY: PEANUT in capitals. Hwangbo reads it, nods and says 짧고 정확해요. 좋아요. (Short and exact. Good.)' },
          ],
          record: 'In your own words: why is “I’m not sure, I’ll check” better than a guess?',
          after: 'Every job has a rule like this. In food service it is: with an allergy, check and never guess.',
        },
      },
      {
        check: {
          ask: 'A customer says 땅콩 알레르기가 있어요. What do you do first?',
          replies: ['Say 괜찮아요 to be kind', 'Say you will check, then read the allergen list or ask the kitchen', 'Pick the item that looks safest'],
          right: 1,
          why: 'An allergy can be dangerous. Never guess: say 확인해 볼게요, check the list or ask the kitchen, then answer.',
        },
      },
      {
        check: {
          ask: 'Which sentence tells a customer your limit honestly?',
          replies: ['한국어를 아주 잘해요', '저는 한국어 선생님이에요', '한국어를 아직 배우고 있어요'],
          right: 2,
          why: '한국어를 아직 배우고 있어요 is “I am still learning Korean.” Claiming more than you have can lead to mistakes.',
        },
      },
      {
        check: {
          ask: 'Why repeat the order back with 맞아요?',
          replies: ['To catch a mistake before the kitchen makes it', 'To make the line move slower', 'Because Korean customers always expect it'],
          right: 0,
          why: 'Repeating it back is a standard check in any language. It costs two seconds and saves a wrong order.',
        },
      },
      tr('I have a peanut allergy', ['땅콩 알레르기가 있어요', '저는 땅콩 알레르기가 있어요', 'ttangkong allereugiga isseoyo', 'jeoneun ttangkong allereugiga isseoyo', 'ttangkong allergiga isseoyo'], 'ttangkong + allereugi + ga + isseoyo'),
      tr('One moment. I’ll check', ['잠깐만요. 확인해 볼게요', '잠깐만요 확인해 볼게요', '잠깐만요 확인해볼게요', 'jamkkanmanyo hwaginhae bolgeyo', 'jamkkanman hwaginhae bolgeyo'], 'jamkkanmanyo, then hwagin + hae + bol + the “I will” ending'),
      {
        listen: {
          text: '이 쿠키에는 땅콩이 들어 있어요',
          ask: 'What does your coworker say?',
          replies: ['The cookie has no peanuts', 'The cookie has peanuts in it', 'She would like a cookie'],
          right: 1,
          why: '들어 있어요 means “is in it,” and 땅콩 is “peanut.” So the cookie contains peanuts.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the ticket note for the kitchen in English, and the sentence you would say to the customer in Korean.',
          example: 'Ticket: 1 iced Americano, to go. ALLERGY: peanut, checked with the manager. Say: 잠깐만요. 확인해 볼게요.',
        },
      },
      { say: '잘했어요! That is a real shift in miniature: ask, recommend, repeat, check, be honest about what you do not know, and hand off.' },
    ],
    recap: [
      'At a counter: recommend with 제일 and 것 같아요, offer with 드릴까요?, and repeat the order back with 맞아요?',
      'An allergy is serious: say 잠깐만요. 확인해 볼게요, check the list or ask the kitchen, and never guess.',
      'Be honest about your level: 한국어를 아직 배우고 있어요, and ask for 천천히 말해 주세요.',
      'A good ticket is short and complete: name, order, the allergy in capitals, and who was told.',
    ],
    words: [
      { term: '추천 (chucheon)', means: 'recommendation', say: 'choo-chuhn' },
      { term: '인기 (ingi)', means: 'popularity', say: 'in-gee' },
      { term: '알레르기 (allereugi)', means: 'allergy', say: 'ahl-leh-reu-gee' },
      { term: '땅콩 (ttangkong)', means: 'peanut', say: 'ttahng-kohng' },
      { term: '확인하다 (hwaginhada)', means: 'to check, to confirm', say: 'hwah-geen-hah-dah' },
      { term: '잠깐만요 (jamkkanmanyo)', means: 'just a moment', say: 'jahm-kkahn-mahn-nyoh' },
      { term: '포장 (pojang)', means: 'takeout; packing', say: 'poh-jahng' },
      { term: '맞아요 (majayo)', means: 'that’s right', say: 'mah-jah-yoh' },
      { term: '천천히 (cheoncheonhi)', means: 'slowly', say: 'chuhn-chuhn-hee' },
      { term: '들어 있다 (deureo itda)', means: 'to be in it, to contain', say: 'deu-ruh eet-ttah' },
      { term: '따뜻하다 (ttatteutada)', means: 'to be warm', say: 'ttah-tteu-tah-dah' },
      { term: '차갑다 (chagapda)', means: 'to be cold (to the touch)', say: 'chah-gahp-ttah' },
    ],
    homework: {
      deed: 'Role-play a café order with an allergy check and write the ticket',
      how: '1. Write a ten-line Korean script for a counter scene: a greeting, a recommendation, the order repeated back, and a customer with an allergy. 2. In the allergy part use 잠깐만요. 확인해 볼게요. and a line for what you found. 3. Write the ticket note in English: name, order, ALLERGY in capitals, here or to go. 4. Read the script aloud twice, once as each person, and record it on your phone. 5. Skim the major food allergens listed on the site below.',
      link: 'https://www.foodallergy.org',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'kor202-10',
    title: 'On the job: scheduling a call across time zones',
    minutes: 14,
    goals: [
      'Propose, soften and confirm a meeting time in Korean',
      'Say dates, days and the time zone in the Korean order',
      'Convert a time across zones and write a clear confirmation',
    ],
    steps: [
      {
        say: '안녕하세요! The case: your team at home and a teammate in Seoul need one hour together. You set it up in Korean, then confirm it so no one misses it.',
        board: {
          title: 'KOR 202 · On the job: scheduling',
          lines: [
            'The case: a call with a Seoul teammate',
            'Tools: KakaoTalk, a calendar invite, a clock',
            'The rule: date, time and zone, in writing',
            'The result: a confirmation message',
          ],
        },
      },
      { say: 'KakaoTalk is the chat app most people in Korea use, for friends and for work. Messages there are usually in the 해요 style you know: short and warm.' },
      {
        say: 'Dates run from big to small. The month comes first, then the day: 5월 3일. A month is a Sino-Korean number plus 월. The weekday goes after.',
        board: {
          title: 'Dates and days (an example date)',
          lines: [
            '5월 3일 화요일   Tuesday, May 3',
            '월 (month) follows the number: 1월, 2월 …',
            '유월 June · 시월 October (special)',
            '월 화 수 목 금 토 일   Mon to Sun',
          ],
        },
      },
      { say: 'Two months are special. June is 유월, not 육월, and October is 시월, not 십월. The other months are just the number plus 월.' },
      ph('5월 3일 화요일이에요', 'owol samil hwayoirieyo', 'oh-wuhl sah-meel hwah-yoh-ee-ree-eh-yoh', 'It is Tuesday, May 3'),
      {
        say: 'Now propose a time. 다음 주 화요일에 회의할까요? is “Shall we have a meeting next Tuesday?” The answer can suggest another hour.',
        board: {
          title: 'The exchange',
          lines: [
            'A: 다음 주 화요일에 회의할까요?',
            'B: 오후 3시 어때요?',
            'A: 3시는 좀 어려울 것 같아요.',
            'A: 4시는 어때요?',
            'B: 좋아요. 그럼 4시에 만나요.',
          ],
        },
      },
      ph('다음 주 화요일에 회의할까요?', null, 'dah-eum joo hwah-yoh-ee-reh hweh-ee-hahl-kkah-yoh', 'Shall we have a meeting next Tuesday?'),
      { say: 'Notice 좀 어려울 것 같아요. “It may be a bit difficult” is the soft no from before, now at work. A flat 안 돼요 sounds sharp in a written message.' },
      ph('3시는 좀 어려울 것 같아요', 'sesineun jom eoryeoul geot gatayo', 'seh shee-neun johm uh-ryuh-ool guht kkah-tah-yoh', 'Three o’clock may be a bit hard'),
      sp('오후 4시에 만나요', 'ohu nesie mannayo', 'oh-hoo neh-shee-eh mah-nah-yoh', 'Let’s meet at 4 PM'),
      {
        say: 'Korea Standard Time is UTC+9, with no daylight saving. So the gap with the U.S. changes twice a year. The board has the numbers.',
        board: {
          title: 'Time zones',
          lines: [
            'Seoul is UTC+9, with no daylight saving',
            'New York: Seoul is 13 or 14 hours ahead',
            'Los Angeles: Seoul is 16 or 17 hours ahead',
            'Always check the DATE too',
          ],
        },
      },
      { say: 'Do not trust a sum in your head. Use a converter or your calendar, and check the date: Tuesday afternoon in Seoul can be Monday night at home.' },
      {
        solve: {
          title: 'The call in Los Angeles',
          prompt: 'The call is Tuesday 3 PM in Seoul (UTC+9). It is winter in Los Angeles (UTC−8). What hour is it in Los Angeles, on a 24-hour clock?',
          answer: 22,
          unit: 'o’clock',
          accept: ['22:00', '22.00'],
          hints: ['The gap is 9 − (−8) = 17 hours.', '3 PM is 15:00. Subtract 17 hours: 15 − 17 = −2.', 'A negative hour means the day before: −2 is 22:00 on Monday.'],
          solution: 'Gap = 9 − (−8) = 17 hours. 15:00 − 17 hours = −2:00, which is 22:00 the day before. So it is Monday, 10 PM in Los Angeles.',
          after: 'Monday night at home. That is why a confirmation names the day as well as the hour.',
        },
      },
      {
        say: 'Now close the loop. A confirmation has the weekday, the time, the zone, what you will send, and what to do if it changes.',
        board: {
          title: 'The confirmation',
          lines: [
            '그럼 화요일 오후 4시에 만나요.',
            '서울 시간이에요.   It is Seoul time.',
            '달력 초대장을 보낼게요.   I’ll send an invite.',
            '시간이 바뀌면 알려 주세요.   Tell me if it changes.',
          ],
        },
      },
      sp('서울 시간이에요', 'seoul siganieyo', 'suh-ool shee-gah-nee-eh-yoh', 'It is Seoul time'),
      ph('달력 초대장을 보낼게요', 'dallyeok chodaejangeul bonaelgeyo', 'dahl-ryuhk choh-deh-jahng-eul boh-nael-kkeh-yoh', 'I’ll send a calendar invite'),
      ph('시간이 바뀌면 알려 주세요', 'sigani bakkwimyeon allyeo juseyo', 'shee-gah-nee bah-kkwee-myuhn ahl-lyuh joo-seh-yoh', 'If the time changes, please tell me'),
      { say: 'Keep the message short and simple so it cannot be misread. Use a translator such as Papago only to check yourself, never to write for you.' },
      { say: 'One more habit: write the hour with 오전 or 오후, or on a 24-hour clock. A bare “6” could be morning or evening, and in a call across zones that matters.' },
      sp('5월 3일 화요일이에요', 'owol samil hwayoirieyo', 'oh-wuhl sah-meel hwah-yoh-ee-ree-eh-yoh', 'It is Tuesday, May 3'),
      {
        lab: {
          title: 'Minji’s phone',
          at: 2,
          intro: 'Come to the comics shelf. Minji is in Seoul on this phone, and you are setting up a call from New York in winter.',
          steps: [
            {
              do: 'Minji writes 목요일 저녁에 시간 있으면 통화할까요?',
              ask: 'What is she asking? (통화 means phone call.)',
              replies: ['Shall we talk by phone Thursday evening if you have time?', 'Did you call on Thursday evening?', 'Will you be free on Friday?'],
              right: 0,
              why: '시간 있으면 is “if you have time,” and 통화할까요? is “shall we have a call?” 목요일 is Thursday.',
            },
            {
              do: 'She is free at 8 PM Thursday, Seoul time',
              ask: 'What time is that in New York in winter? (Seoul is 14 hours ahead.)',
              replies: ['6 AM Thursday', '6 AM Friday', '10 PM Wednesday'],
              right: 0,
              why: '20:00 minus 14 hours is 06:00, still Thursday. So she proposes 6 AM your time.',
            },
            {
              do: 'Decline 6 AM and suggest her 9 PM',
              ask: 'Which reply is polite and clear?',
              replies: ['오전 6시는 안 돼요', '오전 6시는 좀 어려울 것 같아요. 서울 시간 밤 9시는 어때요?', '오전 6시는 어려웠어요'],
              right: 1,
              why: 'A soft no with 것 같아요, a new time, and the zone named. 안 돼요 is blunt, and 어려웠어요 is past.',
            },
            {
              do: 'She agrees. Write your confirmation',
              ask: 'Which confirmation is complete?',
              replies: ['네, 좋아요', '나중에 봐요', '네. 목요일 서울 시간 밤 9시에 통화해요. 달력에 넣을게요'],
              right: 2,
              why: 'It names the day, the zone and the hour, and says what you will do. The others leave room to miss the call.',
            },
            { do: 'Send it', see: 'Minji sends a thumbs-up and 알겠어요! (Got it!) The magpie on the sill chatters. Thursday 9 PM in Seoul, 7 AM your time, the call is on the calendar.' },
          ],
          record: 'Write the time in both zones for a call you could really have with someone far away.',
          after: 'Four things in every confirmation: day, time, zone, and what to do if it changes.',
        },
      },
      {
        check: {
          ask: 'Which says “June” in a date?',
          replies: ['육월', '유월', '륙월'],
          right: 1,
          why: 'June and October are special: 유월 and 시월. The other months are the number plus 월.',
        },
      },
      {
        check: {
          ask: 'Why include the time zone in a confirmation?',
          replies: ['Seoul has no daylight saving, so the gap changes at home twice a year', 'Korean law requires it', 'It makes the message longer'],
          right: 0,
          why: 'The gap between Seoul and the U.S. is 13 or 14 hours, or 16 or 17, depending on the season. Naming the zone prevents a missed call.',
        },
      },
      {
        check: {
          ask: 'Which is the softest way to say a time does not work?',
          replies: ['3시 싫어요', '3시는 안 돼요', '3시는 좀 어려울 것 같아요'],
          right: 2,
          why: '좀 and 것 같아요 soften it, and it leaves the door open for another time.',
        },
      },
      tr('Shall we have a meeting next Tuesday?', ['다음 주 화요일에 회의할까요', '다음 주 화요일에 회의 할까요', '우리 다음 주 화요일에 회의할까요', 'daeum ju hwayoire hoeuihalkkayo', 'daeum ju hwayoire hoeui halkkayo'], 'daeum ju + hwayoil + e + hoeui + the “shall we” ending'),
      tr('If the time changes, please tell me', ['시간이 바뀌면 알려 주세요', '시간이 바뀌면 알려주세요', '시간 바뀌면 알려 주세요', 'sigani bakkwimyeon allyeo juseyo', 'sigani bakwimyeon allyeo juseyo', 'sigani bakkwimyeon allyeojuseyo'], 'sigan + i + bakkwi + myeon, allyeo + juseyo'),
      {
        listen: {
          text: '3시는 좀 어려울 것 같아요',
          ask: 'What does she mean?',
          replies: ['She was late at three', 'Three o’clock is perfect', 'Three o’clock may be difficult'],
          right: 2,
          why: '좀 어려울 것 같아요 is “it seems a bit difficult,” a soft no to three o’clock.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the confirmation message you would send: day, time, zone, invite, and what to do if it changes.',
          example: '그럼 화요일 오후 4시에 만나요. 서울 시간이에요. 달력 초대장을 보낼게요. 시간이 바뀌면 알려 주세요.',
        },
      },
      { say: '잘했어요! Say thanks, too: 시간 내 주셔서 감사합니다 is a polite thank-you for someone’s time. Learn it as a chunk until KOR 302.' },
    ],
    recap: [
      'Korean dates run month then day (5월 3일 화요일); June is 유월 and October is 시월.',
      'Propose with -(으)ㄹ까요?, soften a no with 좀 … 것 같아요, and counter with an hour: 4시는 어때요?',
      'Korea has no daylight saving, so the gap changes: always check the time and the date for the other zone.',
      'Confirm in writing: day, time, zone, what you will send, and 시간이 바뀌면 알려 주세요.',
    ],
    words: [
      { term: '회의 (hoeui)', means: 'meeting', say: 'hweh-ee' },
      { term: '달력 (dallyeok)', means: 'calendar', say: 'dahl-ryuhk' },
      { term: '초대장 (chodaejang)', means: 'invitation', say: 'choh-deh-jahng' },
      { term: '바뀌다 (bakkwida)', means: 'to change', say: 'bah-kkwee-dah' },
      { term: '오전 (ojeon)', means: 'AM, morning', say: 'oh-juhn' },
      { term: '오후 (ohu)', means: 'PM, afternoon', say: 'oh-hoo' },
      { term: '월 (wol)', means: 'month', say: 'wuhl' },
      { term: '유월 (yuwol)', means: 'June', say: 'yoo-wuhl' },
      { term: '시월 (siwol)', means: 'October', say: 'shee-wuhl' },
      { term: '통화 (tonghwa)', means: 'phone call', say: 'tohng-hwah' },
    ],
    homework: {
      deed: 'Schedule a real call across time zones and confirm it in Korean',
      how: '1. Pick a real person in another time zone (a relative, a friend, a language partner) or imagine one in Seoul. 2. Use a time-zone converter to find an hour that works for both of you. 3. Write a six-line Korean chat that proposes a time, softly declines one, agrees on another and confirms it with the day, the hour and the time zone. 4. Make a calendar event for it and take a screenshot. 5. Send the message if the person is real.',
      link: 'https://www.timeanddate.com/worldclock/converter.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'kor202-11',
    title: 'On the job: booking and hosting a group dinner',
    minutes: 14,
    goals: [
      'Book a table by phone with the day, time, number and needs',
      'Count people with native numbers and 명',
      'Keep a headcount honest and tell a group the plan',
    ],
    steps: [
      {
        say: '안녕하세요! The case: you organize a team dinner for six coworkers at a Korean place. You book it, plan for one guest who eats no meat, and tell them.',
        board: {
          title: 'KOR 202 · On the job: group dinner',
          lines: [
            'The case: six coworkers, one dinner',
            'Tools: a phone call, a sign-up sheet, the receipt',
            'The rule: number, time, name, diet, in writing',
            'The result: a booking and a message to the group',
          ],
        },
      },
      { say: 'On the phone you cannot see lips, so it is the hardest Korean to follow. Open politely with 안녕하세요, then say what you want: 예약하고 싶어요.' },
      ph('예약하고 싶어요', 'yeyakago sipeoyo', 'yeh-yah-kah-goh shee-puh-yoh', 'I’d like to make a reservation'),
      {
        say: 'People are counted with 명 and the native numbers: 한 명, 두 명, 세 명, 네 명, 다섯 명, 여섯 명. The first four numbers shorten before 명.',
        board: {
          title: 'Counting people',
          lines: [
            '한 명 · 두 명 · 세 명 · 네 명',
            '다섯 명 · 여섯 명 · 일곱 명',
            '여덟 명 · 아홉 명 · 열 명',
            'Hours also take native numbers: 일곱 시',
          ],
        },
      },
      {
        say: 'A booking has four facts: when, how many, any food needs, and your name and number. Say all four, in that order.',
        board: {
          title: 'The booking',
          lines: [
            '내일 저녁 일곱 시에 여섯 명 예약하고 싶어요.',
            '자리 있어요?   Do you have a table?',
            '한 명은 고기를 안 먹어요.   One eats no meat.',
            '이름은 … 이에요.   My name is …',
          ],
        },
      },
      ph('내일 저녁 일곱 시에 여섯 명이에요', null, 'neh-eel juh-nyuhk eel-gohp shee-eh yuh-suht myuhng-ee-eh-yoh', 'Tomorrow, seven in the evening, six people'),
      ph('한 명은 고기를 안 먹어요', 'han myeongeun gogireul an meogeoyo', 'hahn myuhng-eun goh-gee-reul ahn muh-guh-yoh', 'One person eats no meat'),
      { say: 'Tell the restaurant about food needs when you book, not when you sit down. A kitchen can only plan for what it knows. An allergy gets said twice.' },
      { say: 'If you did not hear, ask again. 다시 한번 말해 주세요 means “Please say it once more.” It is always better than guessing a number or a time.' },
      ph('다시 한번 말해 주세요', 'dasi hanbeon malhae juseyo', 'dah-shee hahn-buhn mahl-heh joo-seh-yoh', 'Please say it once more'),
      {
        say: 'Then check it back, as at the café. Say the day, the hour and the number, and end with 맞아요? Add what you will do if the group runs late.',
        board: {
          title: 'Confirm and promise',
          lines: [
            '내일 저녁 일곱 시, 여섯 명, 맞아요?',
            '늦으면 미리 전화할게요.',
            'If we’re late, I’ll call ahead.',
            '한 명이 못 와요. 다섯 명이에요.',
          ],
        },
      },
      sp('늦으면 미리 전화할게요', 'neujeumyeon miri jeonhwahalgeyo', 'neu-jeu-myuhn mee-ree juhn-hwah-hahl-kkeh-yoh', 'I’ll call ahead if we’re late'),
      sp('한 명이 못 와요', 'han myeongi mot wayo', 'hahn myuhng-ee moht wah-yoh', 'One person can’t come'),
      { say: 'Now the group. Keep a shared sheet with three columns: name, coming or not, and food needs. It keeps the headcount honest.' },
      {
        say: 'Update the restaurant the day before. A no-show table hurts a small business, so change the number early and call to cancel if the plan falls through.',
        board: {
          title: 'The sign-up sheet (an example)',
          lines: [
            'Name | Coming? | Food needs',
            'Jiwon | yes | no meat',
            'Tom | yes | peanut allergy',
            'Dana | no | —',
            'Count: 2 yes. Update the booking.',
          ],
        },
      },
      { say: 'Tell the group in a short chat message: 내일 저녁 7시에 만나요. 못 오면 오늘까지 알려 주세요. That has the time and a deadline to reply.' },
      { say: 'Say how the bill works before you order. Groups do it differently, so ask: 따로 계산할까요? 아니면 나눠서 낼까요? That means “Pay separately, or split it?”' },
      sp('따로 계산할까요?', 'ttaro gyesanhalkkayo', 'ttah-roh gyeh-sahn-hahl-kkah-yoh', 'Shall we pay separately?'),
      {
        lab: {
          title: 'Bok’s big table',
          at: 1,
          intro: 'Come to the dinner table. Grandmother Bok plays the restaurant owner on the phone. I keep the sign-up sheet.',
          steps: [
            {
              do: 'Bok answers: 어떻게 도와 드릴까요?',
              ask: 'What is she asking?',
              replies: ['How can I help you?', 'Who is calling?', 'Where are you?'],
              right: 0,
              why: '도와 드릴까요? is “shall I help you?” and 어떻게 is “how.” It is the usual way to answer a call.',
            },
            {
              do: 'Book for six, at seven tomorrow evening',
              ask: 'Which sentence says it?',
              replies: ['내일 저녁 칠 시에 육 명 예약하고 싶어요', '내일 저녁 일곱 시에 여섯 개 예약하고 싶어요', '내일 저녁 일곱 시에 여섯 명 예약하고 싶어요'],
              right: 2,
              why: 'Hours and people take native numbers: 일곱 시, 여섯 명. 개 counts things, not people.',
            },
            {
              do: 'Tell her one guest eats no meat',
              ask: 'Which sentence is right?',
              replies: ['한 명을 고기가 안 먹어요', '한 명은 고기를 안 먹어요', '한 개는 고기를 안 먹어요'],
              right: 1,
              why: '한 명은 is “one person (as for),” and 고기를 is the thing not eaten. 개 is for things.',
            },
            {
              do: 'The sheet shows two guests cannot come: six becomes four',
              ask: 'How do you tell her the new number?',
              replies: ['여섯 명이에요', '네 명이에요. 두 명이 못 와요', '네 명 못 와요'],
              right: 1,
              why: 'Give the new number, 네 명이에요, and why: 두 명이 못 와요. The last one says four people cannot come.',
            },
            { do: 'Confirm it back', see: 'Bok reads it aloud: 내일 저녁 일곱 시, 네 명. 맞아요? You say 네, 맞아요! She writes it in her big notebook and says 기다릴게요. (I’ll be waiting for you.)' },
          ],
          record: 'Write the message you would send your team after booking.',
          after: 'Book, ask about needs, and update the count. That is how a dinner goes smoothly.',
        },
      },
      {
        check: {
          ask: 'Which is right for “three people”?',
          replies: ['삼 명', '셋 명', '세 명'],
          right: 2,
          why: 'Native numbers go before 명, and 셋 shortens to 세: 세 명.',
        },
      },
      {
        check: {
          ask: 'When should you tell a restaurant about a guest’s food allergy?',
          replies: ['When the food arrives', 'When you book, and again when you arrive', 'Never; the menu says it all'],
          right: 1,
          why: 'A kitchen can only plan for what it knows. Say it when you book, and again at the table.',
        },
      },
      {
        check: {
          ask: 'Why update the headcount the day before?',
          replies: ['The restaurant plans seats and food by your number', 'To make the booking longer', 'Korean restaurants require ten people'],
          right: 0,
          why: 'A wrong count wastes food and seats. Changing it early is fair to the restaurant.',
        },
      },
      tr('I’d like to make a reservation for six people', ['여섯 명 예약하고 싶어요', '여섯 명으로 예약하고 싶어요', '여섯 명 예약 하고 싶어요', 'yeoseot myeong yeyakago sipeoyo', 'yeoseot myeongeuro yeyakago sipeoyo'], 'yeoseot myeong + yeyakago + sipeoyo'),
      tr('Shall we pay separately?', ['따로 계산할까요', '따로 낼까요', 'ttaro gyesanhalkkayo', 'ttaro naelkkayo'], 'ttaro + gyesan + hal + the “shall we” ending'),
      {
        listen: {
          text: '내일 저녁에 몇 명이에요?',
          ask: 'What is she asking?',
          replies: ['What time tomorrow evening?', 'How many people tomorrow evening?', 'What shall we eat tomorrow evening?'],
          right: 1,
          why: '몇 명 is “how many people.” 내일 저녁에 is “tomorrow evening.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the booking call in Korean: the day, the time, the number, one food need and your name.',
          example: '안녕하세요. 예약하고 싶어요. 내일 저녁 일곱 시에 여섯 명이에요. 한 명은 고기를 안 먹어요. 이름은 지우예요.',
        },
      },
      { say: '잘했어요! You booked, planned for needs, and kept the count honest. That is event planning in any language.' },
    ],
    recap: [
      'People are counted with native numbers plus 명: 한 명, 두 명, 세 명, 네 명, 다섯 명, 여섯 명.',
      'A booking gives the day, the hour, the number, your name, and any food needs, said in order.',
      'Check it back with 맞아요?, and say 다시 한번 말해 주세요 when you did not hear.',
      'Keep a sign-up sheet, update the restaurant early, and ask how the bill will be split before ordering.',
    ],
    words: [
      { term: '예약 (yeyak)', means: 'reservation', say: 'yeh-yahk' },
      { term: '명 (myeong)', means: 'counter for people', say: 'myuhng' },
      { term: '여섯 (yeoseot)', means: 'six (native)', say: 'yuh-suht' },
      { term: '자리 (jari)', means: 'seat, table', say: 'jah-ree' },
      { term: '고기 (gogi)', means: 'meat', say: 'goh-gee' },
      { term: '계산 (gyesan)', means: 'paying the bill', say: 'gyeh-sahn' },
      { term: '따로 (ttaro)', means: 'separately', say: 'ttah-roh' },
      { term: '못 (mot)', means: 'cannot (before a verb)', say: 'moht' },
      { term: '미리 (miri)', means: 'ahead of time', say: 'mee-ree' },
      { term: '다시 (dasi)', means: 'again', say: 'dah-shee' },
    ],
    homework: {
      deed: 'Plan a real group meal: a sign-up sheet, a booking script and a message',
      how: '1. Pick a real group (family, friends, a club) and a restaurant you could really visit this month. 2. Make a shared sign-up sheet in a spreadsheet or on paper: name, coming or not, food needs. 3. Write the booking call in Korean in six lines and read it aloud. 4. Write the group message in Korean: day, time, place, and who to tell if they cannot come. 5. Keep the sheet and the message, and send them if the dinner is real.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'kor202-12',
    title: 'On the job: running a language exchange session',
    minutes: 14,
    goals: [
      'Open a language exchange safely, with a plan and consent',
      'Correct a partner kindly and admit what you do not know',
      'Close a session with a short summary in Korean',
    ],
    steps: [
      {
        say: '안녕하세요! The case: you meet a Korean speaker who is learning English. You spend half an hour in each language. Both of you are learners.',
        board: {
          title: 'KOR 202 · On the job: language exchange',
          lines: [
            'The case: a 30–30 language exchange',
            'Tools: a shared note, a plan, a recorder',
            'The rule: equal time, kind fixes, privacy',
            'The result: a short summary in Korean',
          ],
        },
      },
      { say: 'Language exchange is one of the best ways to get real speaking practice, and teaching is real work too. Both people must feel safe making mistakes.' },
      {
        say: 'Start safely. Use a reputable platform or a school or library group, meet by video or in public, and keep your address and phone number private.',
        board: {
          title: 'Starting well',
          lines: [
            '만나서 반가워요.   Nice to meet you.',
            '30분은 한국어로, 30분은 영어로 해요.',
            '녹음해도 돼요?   May I record?',
            '천천히 말해 주세요.   Please speak slowly.',
          ],
        },
      },
      ph('만나서 반가워요', 'mannaseo bangawoyo', 'mahn-nah-suh bahn-gah-wuh-yoh', 'Nice to meet you'),
      { say: 'Ask before you record. 녹음해도 돼요? means “May I record?” The pattern -아/어도 돼요 means “it is okay to,” and the answer is theirs to give.' },
      ph('녹음해도 돼요?', 'nogeumhaedo dwaeyo', 'noh-geum-heh-doh dweh-yoh', 'May I record?'),
      sp('30분은 한국어로 해요', 'samsip buneun hangugeoro haeyo', 'sahm-sheep boo-neun hahn-goo-guh-roh heh-yoh', 'We do 30 minutes in Korean'),
      { say: 'Plan the session in a few lines: a topic, three sentences you want to use, and a time split. Use a timer: equal time makes it an exchange.' },
      { say: 'A topic from this class works well: 오늘은 주말 계획을 이야기할까요? Plans give you reasons, opinions and if-sentences to practice, and everyone has a weekend.' },
      {
        say: 'Correct kindly. Say how a thing sounds more natural, not that it is wrong. Fix one or two errors that block meaning, and log the rest for the end.',
        board: {
          title: 'Kind corrections',
          lines: [
            '이렇게 말하면 더 자연스러운 것 같아요.',
            '틀려도 괜찮아요.   Mistakes are okay.',
            '많이 연습하면 돼요.   Just practice a lot.',
            '잘 모르겠어요. 같이 찾아봐요.   Not sure.',
          ],
        },
      },
      ph('이렇게 말하면 더 자연스러운 것 같아요', null, 'ee-ruh-keh mahl-hah-myuhn duh jah-yuhn-seu-ruh-oon guht kkah-tah-yoh', 'It seems more natural if you say it this way'),
      sp('틀려도 괜찮아요', 'teullyeodo gwaenchanayo', 'teul-lyuh-doh gwen-chah-nah-yoh', 'Mistakes are okay'),
      { say: 'Say so when you do not know. 잘 모르겠어요. 같이 찾아봐요 is a professional answer. A rule you made up teaches your partner a mistake.' },
      sp('잘 모르겠어요. 같이 찾아봐요', 'jal moreugesseoyo. gachi chajabwayo', 'jahl moh-reu-geh-ssuh-yoh. gah-chee chah-jah-bwah-yoh', 'I’m not sure. Let’s look it up'),
      { say: 'Ask how to say things, too: 한국어로 뭐라고 해요? means “How do you say it in Korean?” Your partner is the expert on their own language.' },
      ph('한국어로 뭐라고 해요?', 'hangugeoro mworago haeyo', 'hahn-goo-guh-roh mwuh-rah-goh heh-yoh', 'How do you say it in Korean?'),
      {
        say: 'Keep an error log in a shared note: what was said, a better way, and why. It turns each session into a lesson you can review.',
        board: {
          title: 'The error log (an example)',
          lines: [
            'Said | Better | Why',
            '듣을 거예요 | 들을 거예요 | ㄷ becomes ㄹ',
            '맛있은 | 맛있는 | 있다 words take 는',
            '피곤해서 쉬세요 | 피곤하니까 | a command',
            'Next time: practice ㅂ and ㄷ verbs',
          ],
        },
      },
      { say: 'Close with a short summary in Korean: 오늘 주말 계획을 이야기했어요. 다음에는 음식 이야기를 할까요? What you did, and what is next.' },
      {
        lab: {
          title: 'A practice exchange with Minji',
          at: 2,
          intro: 'Come to the comics shelf. Minji plays your exchange partner, and we run a short session together, safely and kindly.',
          steps: [
            {
              do: 'Minji says 만나서 반가워요! You want to record',
              ask: 'Which asks politely if you may record?',
              replies: ['녹음해도 돼요?', '녹음하면 안 돼요?', '녹음했어요?'],
              right: 0,
              why: '-아/어도 돼요 asks permission: “may I?” 안 돼요 means “not allowed,” and 했어요 is past.',
            },
            {
              do: 'She reads a partner’s draft: 비가 올 거예요면 집에 있어요',
              ask: 'What is the fix?',
              replies: ['비가 왔어요면 집에 있어요', '비가 오면 집에 있어요', '비가 오니면 집에 있어요'],
              right: 1,
              why: 'Use the plain stem plus 면: 오면. A future ending like 거예요 does not go before 면.',
            },
            {
              do: 'Another draft: 이 웹툰은 재미있은 것 같아요',
              ask: 'Which is the kind way to correct it?',
              replies: ['틀렸어요!', '이렇게 말하면 더 자연스러운 것 같아요: 재미있는 것 같아요', '그건 이상해요'],
              right: 1,
              why: 'Say how it sounds more natural, and give the fix. 틀렸어요 means “wrong,” which is blunt, and 이상해요 means “strange.”',
            },
            {
              do: 'She asks about a rule you are unsure of',
              ask: 'What do you say?',
              replies: ['제 말이 맞아요. 믿으세요', '아무 말도 안 해요', '잘 모르겠어요. 같이 찾아봐요'],
              right: 2,
              why: 'Admit it and look it up together. A rule you invent teaches your partner a mistake.',
            },
            { do: 'Write the session summary', see: 'You write 오늘 주말 계획을 이야기했어요. 다음에는 음식 이야기를 할까요? Minji reads it and says 좋아요! 다음 주에도 만나요. (Let’s meet next week, too.) The magpie hops closer: good news.' },
          ],
          record: 'Write one correction you would give kindly, and why it helps.',
          after: 'Kind, short, one thing at a time. That is how good partners and good teachers work.',
        },
      },
      {
        check: {
          ask: 'Before you record your partner, what must you do?',
          replies: ['Ask permission and say what it is for', 'Nothing; it is your lesson too', 'Send it to friends first'],
          right: 0,
          why: 'Recording someone is their choice. Ask first, say what it is for, and stop if they say no.',
        },
      },
      {
        check: {
          ask: 'Your partner asks a grammar question you are unsure of. What is the honest answer?',
          replies: ['Make up a rule so you sound sure', '잘 모르겠어요. 같이 찾아봐요', 'Change the subject'],
          right: 1,
          why: 'Say you are not sure and look it up together. A made-up rule teaches your partner a mistake.',
        },
      },
      {
        check: {
          ask: 'How many errors should you fix in the flow of a conversation?',
          replies: ['Every one, right away', 'None, ever', 'One or two that block meaning; log the rest for the end'],
          right: 2,
          why: 'If you fix everything, your partner stops talking. Keep the flow, and review the log together at the end.',
        },
      },
      tr('Mistakes are okay', ['틀려도 괜찮아요', 'teullyeodo gwaenchanayo', 'teullyeodo gwaencanayo'], 'teullyeo + do + gwaenchanayo'),
      tr('May I record?', ['녹음해도 돼요', '녹음해도 될까요', 'nogeumhaedo dwaeyo', 'nogeumhaedo doelkkayo'], 'nogeum + hae + do + dwaeyo'),
      {
        listen: {
          text: '많이 연습하면 돼요',
          ask: 'What is the advice?',
          replies: ['You must not practice', 'You practiced a lot', 'You just need to practice a lot'],
          right: 2,
          why: '-(으)면 돼요 is “you just need to.” 많이 연습하면 is “if you practice a lot.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the session plan: the topic, the sentences you want to use, and the time split. Use Korean and English.',
          example: 'Topic: weekend plans. Goal: 거예요 ×2, 까요? ×2, 면 ×1. 30분 한국어 / 30분 영어.',
        },
      },
      { say: '잘했어요! Four jobs done: a counter, a call, a booking and a session. Now you take all of it into one project of your own.' },
    ],
    recap: [
      'Open an exchange safely: a reputable place, private details kept, and 녹음해도 돼요? before any recording.',
      'Plan the session: topic, goal sentences and an equal time split, with a timer.',
      'Correct kindly and sparingly: 더 자연스러운 것 같아요, one or two fixes, the rest in a log.',
      'Say 잘 모르겠어요. 같이 찾아봐요 when you do not know, and close with a short summary in Korean.',
    ],
    words: [
      { term: '반가워요 (bangawoyo)', means: 'glad to meet you', say: 'bahn-gah-wuh-yoh' },
      { term: '녹음 (nogeum)', means: 'recording', say: 'noh-geum' },
      { term: '계획 (gyehoek)', means: 'plan', say: 'gyeh-hwek' },
      { term: '이야기 (iyagi)', means: 'talk; story', say: 'ee-yah-gee' },
      { term: '자연스럽다 (jayeonseureopda)', means: 'to be natural', say: 'jah-yuhn-seu-ruhp-ttah' },
      { term: '틀리다 (teullida)', means: 'to be wrong', say: 'teul-lee-dah' },
      { term: '연습 (yeonseup)', means: 'practice', say: 'yuhn-seup' },
      { term: '찾아보다 (chajaboda)', means: 'to look up', say: 'chah-jah-boh-dah' },
      { term: '괜찮다 (gwaenchanta)', means: 'to be okay', say: 'gwen-chahn-tah' },
      { term: '영어 (yeongeo)', means: 'English (language)', say: 'yuhng-uh' },
    ],
    homework: {
      deed: 'Run one real language exchange (or a solo version) and log your errors',
      how: '1. Find a partner: a classmate, a friend, or a language exchange group at a school or library. Use a reputable platform, meet by video or in a public place, and keep your address and phone number private. 2. Write a session plan: topic, three goal sentences, and a time split. 3. Ask permission before you record. Talk for 10 to 15 minutes in Korean first. 4. Fix only one or two errors out loud, and log the rest as said, better, why. 5. Send a short summary in Korean, and turn your error log into flashcards with a free tool such as Anki (link below). With no partner, do it alone and talk to your phone’s recorder.',
      link: 'https://apps.ankiweb.net',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'kor202-13',
    title: 'Project, step 1: plan your two-minute dialogue',
    minutes: 13,
    goals: [
      'Choose a real situation and a size you can finish',
      'Map the dialogue into eight moves and a pattern for each',
      'Make a checklist, a word list and a listener',
    ],
    steps: [
      {
        say: '안녕하세요! For four lessons you build one thing and keep it: a two-minute Korean dialogue about planning a weekend. Today you plan it.',
        board: {
          title: 'KOR 202 · Your project',
          lines: [
            'The project: a two-minute weekend dialogue',
            '1 plan · 2 write · 3 check · 4 show',
            'You keep: a script, a recording, an error log',
            'The goal: Korean you can really say',
          ],
        },
      },
      { say: 'Pick a real situation: a weekend with a Korean-speaking friend, a host family, a coworker or a language partner. Imagine one in Seoul if you must.' },
      {
        say: 'Choose a size you can finish. Two minutes is about sixteen short lines, eight for each person. A finished small dialogue beats a half-written big one.',
        board: {
          title: 'Sizing it',
          lines: [
            'About 16 short lines, 8 for each person',
            'About 7 seconds a line',
            'About 2 minutes in all',
            'Small and finished beats big and half done',
          ],
        },
      },
      {
        say: 'Map the moves first, in simple English. A weekend plan has eight: suggest, accept, compare, opinion, if-plan, choice, plan and promise.',
        board: {
          title: 'The eight moves',
          lines: [
            '1 Suggest: -(으)ㄹ까요?  2 Accept + reason: -(으)니까',
            '3 Compare two places: 보다, 더, 제일',
            '4 Opinion: 것 같아요  5 If-plan: -(으)면',
            '6 Choice: 아니면, 중에서',
            '7 Plan: 거예요, 려고  8 Promise: -(으)ㄹ게요',
          ],
        },
      },
      { say: 'Next to each move, write the pattern you will use. This is the plan of the whole dialogue. Writing Korean lines from it is then much easier.' },
      ph('주말 계획을 세울까요?', 'jumal gyehoegeul seulkkayo', 'joo-mahl gyeh-hwe-geul seh-ool-kkah-yoh', 'Shall we make weekend plans?'),
      ph('토요일에는 뭐 할 거예요?', 'toyoireneun mwo hal geoyeyo', 'toh-yoh-ee-reh-neun mwuh hahl kkuh-yeh-yoh', 'What will you do on Saturday?'),
      sp('이번 주말에는 쉴 거예요', 'ibeon jumareneun swil geoyeyo', 'ee-buhn joo-mah-reh-neun shweel kkuh-yeh-yoh', 'I will rest this weekend'),
      {
        say: 'Set a checklist of the patterns you want to use. You tick each as you write, so nothing is forgotten and nothing is added at the last minute.',
        board: {
          title: 'The checklist',
          lines: [
            '2 plans (거예요) · 1 promise (게요)',
            '2 suggestions (까요?) · 2 reasons (니까)',
            '2 opinions (것 같아요) · 1 comparison (보다)',
            '2 if-plans (면) · 1 choice (아니면)',
          ],
        },
      },
      { say: 'List fifteen words you want to use, and look up any new one in a real dictionary. The Naver dictionary shows example sentences: the best check.' },
      ph('시간이 있으면 같이 놀까요?', 'sigani isseumyeon gachi nolkkayo', 'shee-gah-nee ee-sseu-myuhn gah-chee nohl-kkah-yoh', 'If you have time, shall we hang out?'),
      ph('비가 오면 어떻게 할까요?', 'biga omyeon eotteoke halkkayo', 'bee-gah oh-myuhn uh-ttuh-keh hahl-kkah-yoh', 'What shall we do if it rains?'),
      { say: 'Name a real listener now, and a date. A tutor, a language partner or a friend can tell you what is unclear. A project with an audience gets done.' },
      { say: 'Plan the time. Four sittings of homework carry the project: plan, write, check, finish. Put each one in your calendar now, with a real date.' },
      { say: 'Make one folder for everything, with plain file names: plan, dialogue-v1, dialogue-v2, recording, log. You will thank yourself in lesson sixteen.' },
      { say: 'Keep it small. No new grammar: use only what you have practiced. If a new pattern tempts you, put it on a “later” list for the next project.' },
      sp('먼저 계획을 쓸게요', 'meonjeo gyehoegeul sseulgeyo', 'muhn-juh gyeh-hwe-geul sseul-kkeh-yoh', 'I’ll write the plan first'),
      sp('저는 집에서 쉬려고 해요', 'jeoneun jibeseo swiryeogo haeyo', 'juh-neun jee-beh-suh shwee-ryuh-goh heh-yoh', 'I plan to rest at home'),
      {
        lab: {
          title: 'The planning table',
          at: 0,
          intro: 'Come to the demonstration table. I have laid out cards, one for each move of the dialogue. Match each card to its pattern.',
          steps: [
            {
              do: 'Pick up the card “Suggest something together”',
              ask: 'Which pattern does it use?',
              replies: ['-(으)ㄹ까요?', '-(으)ㄹ게요', '-(으)면 안 돼요'],
              right: 0,
              why: '-(으)ㄹ까요? is the “shall we?” pattern. 같이 갈까요? is a suggestion.',
            },
            {
              do: 'Pick up the card “Promise something right now”',
              ask: 'Which pattern does it use?',
              replies: ['-(으)려고 해요', '-(으)ㄹ게요', '-(으)니까'],
              right: 1,
              why: '-(으)ㄹ게요 is a promise or offer by “I,” decided on the spot: 제가 낼게요.',
            },
            {
              do: 'Pick up the card “If it rains, we stay in”',
              ask: 'Which pattern does it use?',
              replies: ['-(으)ㄴ/는 것 같아요', '보다', '-(으)면'],
              right: 2,
              why: '-(으)면 is “if”: 비가 오면 집에 있어요.',
            },
            {
              do: 'Pick up the card “It seems to me that…”',
              ask: 'Which pattern gives a soft opinion?',
              replies: ['-(으)ㄴ/는 것 같아요', '-(으)니까', '아니면'],
              right: 0,
              why: '것 같아요 is the soft “it seems, I think.” 니까 gives a reason, and 아니면 offers a choice.',
            },
            { do: 'Lay all eight cards in a line', see: 'Hwangbo reads them aloud: 제안, 대답, 비교, 의견, 조건, 선택, 계획, 약속. (Suggestion, answer, comparison, opinion, condition, choice, plan, promise.) A two-minute dialogue is eight small steps.' },
          ],
          record: 'Copy the eight moves in the order you will use them in your dialogue.',
          after: 'A plan on one card is half of the project. The other half is just writing it.',
        },
      },
      {
        check: {
          ask: 'Why map the moves in English before writing Korean?',
          replies: ['To make the dialogue longer', 'So you know what each line must do, then pick the pattern', 'Because Korean cannot be written first'],
          right: 1,
          why: 'Each line has a job. Once you know the job, you pick the pattern you can say and check.',
        },
      },
      {
        check: {
          ask: 'A new pattern from a video tempts you. What should you do?',
          replies: ['Put it on a later list and keep to what you have practiced', 'Add it without checking it', 'Drop the project'],
          right: 0,
          why: 'A small project that works is better than a big one with sentences you cannot check.',
        },
      },
      {
        check: {
          ask: 'Who should hear your dialogue at the end?',
          replies: ['No one; it is only for you', 'A stranger who will pay you', 'A real listener, such as a tutor, partner or friend'],
          right: 2,
          why: 'A real listener can tell you what is unclear, and a project with an audience is more likely to get finished.',
        },
      },
      tr('I’ll write the plan first', ['먼저 계획을 쓸게요', '제가 먼저 계획을 쓸게요', '먼저 계획을 쓸 거예요', 'meonjeo gyehoegeul sseulgeyo', 'jega meonjeo gyehoegeul sseulgeyo', 'meonjeo gyehoegeul sseul geoyeyo'], 'meonjeo + gyehoeg + eul + sseul + the “I will” ending'),
      tr('What shall we do if it rains?', ['비가 오면 어떻게 할까요', '비 오면 어떻게 할까요', '비가 오면 뭐 할까요', 'biga omyeon eotteoke halkkayo', 'bi omyeon eotteoke halkkayo', 'biga omyeon mwo halkkayo'], 'biga + omyeon + eotteoke + the “shall we” ending'),
      {
        listen: {
          text: '주말 계획을 세울까요?',
          ask: 'What does she suggest?',
          replies: ['Resting at home', 'Making weekend plans', 'Cancelling the weekend'],
          right: 1,
          why: '계획을 세우다 is “to make a plan,” and -(으)ㄹ까요? is “shall we?” 주말 is “weekend.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your project plan: who talks, where and when, the eight moves in short English, and the checklist you will tick.',
          example: 'Two friends plan Saturday. Moves: suggest, accept, reason, compare two places, opinion, if-rain plan, choice, promise. Checklist: 2×거예요, 2×까요, 2×니까, 2×것 같아요, 2×면.',
        },
      },
      { say: '잘했어요! You have a plan. Next lesson you write the dialogue and say it aloud.' },
    ],
    recap: [
      'Choose a real situation and a size you can finish: about sixteen short lines for two minutes.',
      'Map eight moves in English first (suggest, accept, compare, opinion, if, choice, plan, promise), then a pattern for each.',
      'Make a checklist of patterns and a list of fifteen words; look up new words in a real dictionary.',
      'Name a real listener and a date, and keep the project small: no new grammar.',
    ],
    words: [
      { term: '계획 (gyehoek)', means: 'plan', say: 'gyeh-hwek' },
      { term: '세우다 (seuda)', means: 'to set up, to make (a plan)', say: 'seh-oo-dah' },
      { term: '대화 (daehwa)', means: 'conversation, dialogue', say: 'deh-hwah' },
      { term: '제안 (jean)', means: 'suggestion', say: 'jeh-ahn' },
      { term: '대답 (daedap)', means: 'answer, reply', say: 'deh-dahp' },
      { term: '의견 (uigyeon)', means: 'opinion', say: 'eu-gyuhn' },
      { term: '조건 (jogeon)', means: 'condition', say: 'joh-guhn' },
      { term: '선택 (seontaek)', means: 'choice', say: 'suhn-taek' },
      { term: '먼저 (meonjeo)', means: 'first, ahead', say: 'muhn-juh' },
    ],
    homework: {
      deed: 'Plan your Korean dialogue project: situation, eight moves, a checklist',
      how: '1. Choose your situation: who is talking, where and when. 2. On one page write the eight moves in short English. 3. Next to each move write the Korean pattern you will use. 4. Make a checklist (two plans, one promise, two suggestions, two reasons, two opinions, one comparison, two if-plans, one choice) and a list of fifteen words. 5. Look up each new word in the dictionary below and copy its example sentence. 6. Name a real listener and a date.',
      link: 'https://en.dict.naver.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'kor202-14',
    title: 'Project, step 2: write and rehearse your dialogue',
    minutes: 13,
    goals: [
      'Write short, natural lines from your plan in one speech style',
      'Look up and check each word in a dictionary',
      'Rehearse aloud, time it and keep a first version',
    ],
    steps: [
      {
        say: '안녕하세요! You have a plan with eight moves. Today you turn it into sixteen lines you can say, and you say them aloud.',
        board: {
          title: 'KOR 202 · Project step 2: write it',
          lines: [
            'Write short: one idea a line',
            'Build from patterns, look up each word',
            'Drop what Korean drops: 저는, 당신',
            'Rehearse aloud and time it',
          ],
        },
      },
      {
        say: 'Write short lines, with one idea each. Long sentences hide mistakes. Short ones are easier to say, to check, and for a listener to follow.',
        board: {
          title: 'Short is better',
          lines: [
            '✗ 비가 오면 영화를 보고 저녁을 먹고 집에 갈 거예요.',
            '✓ 비가 오면 영화를 볼 거예요.',
            '✓ 그리고 저녁을 먹을 거예요.',
            '✓ 저녁 후에 집에 갈 거예요.',
          ],
        },
      },
      { say: 'Write everything in the 해요 style, so each line ends in 요 or 거예요. Do not mix styles in one dialogue. KOR 302 teaches the other levels.' },
      { say: 'Korean drops what is clear. Say 갈까요? and not 우리 갈까요? Avoid 당신 for “you”: it is rare, heard between spouses or in fights. Use the name, or drop it.' },
      {
        say: 'Here is how a start could read. Two friends open with a suggestion, an answer, and an if-plan with an offer. Your own lines can follow the same shape.',
        board: {
          title: 'Opening lines (an example)',
          lines: [
            'A: 이번 주말에 뭐 할 거예요?',
            'B: 아직 몰라요. 같이 놀까요?',
            'A: 좋아요! 비가 오면 어떻게 할까요?',
            'B: 비가 오면 영화를 볼 거예요.',
            'A: 그럼 제가 영화표를 살게요.',
          ],
        },
      },
      ph('단어를 찾아봐요', 'daneoreul chajabwayo', 'dah-nuh-reul chah-jah-bwah-yoh', 'I look up words'),
      { say: 'Look up each word you are unsure of. Search the dictionary form with 다, like 만들다, and then add the ending yourself, using the checks from unit two.' },
      {
        say: 'Keep the four checks next to your page. They find most of the slips in a first draft, before anyone else has to.',
        board: {
          title: 'The four checks',
          lines: [
            'Stem: does ㄹ, ㅂ or ㄷ change?',
            'Doer: 게요 only for “I”',
            'Reason: a command after it needs 니까',
            'Opinion: 있다 words take 는; ㅂ → 운; ㄹ drops',
          ],
        },
      },
      { say: 'Use a translator for ideas you cannot say yet, not as the writer. A machine sentence you cannot check is a risk. Rebuild it from your own patterns.' },
      sp('짧게 쓸 거예요', 'jjalge sseul geoyeyo', 'jjahl-kkeh sseul kkuh-yeh-yoh', 'I will write short lines'),
      { say: 'Write more lines than you need, then cut. Keep the ones you can say smoothly and fully understand. A line you cannot explain does not belong.' },
      ph('이 대본은 짧은 것 같아요', 'i daeboneun jjalbeun geot gatayo', 'ee deh-boh-neun jjahl-beun guht kkah-tah-yoh', 'This script seems short'),
      ph('세 번 읽어 볼게요', 'se beon ilgeo bolgeyo', 'seh buhn eel-guh bohl-kkeh-yoh', 'I’ll try reading it three times'),
      { say: 'Rehearse aloud three times: slowly, at speed, and once looking at the page as little as you can. Mark the sounds you stumble on, and say those again.' },
      sp('천천히 읽을게요', 'cheoncheonhi ilgeulgeyo', 'chuhn-chuhn-hee eel-geul-kkeh-yoh', 'I’ll read slowly'),
      ph('이 분쯤 걸릴 것 같아요', 'i bunjjeum geollil geot gatayo', 'ee boon-jjeum guhl-leel kkuht kkah-tah-yoh', 'It seems it will take about two minutes'),
      { say: 'Time it with your phone. Two minutes is the target, and up to two and a half is fine. Save each draft as v1, v2 so you can see progress and go back.' },
      sp('다시 한번 읽어요', 'dasi hanbeon ilgeoyo', 'dah-shee hahn-buhn eel-guh-yoh', 'Let’s read it once more'),
      {
        lab: {
          title: 'Fixing Minji’s draft',
          at: 2,
          intro: 'Come to the comics shelf. Minji has a first draft with four slips in it. Find each one, and fix it with the checks.',
          steps: [
            {
              do: 'Line 1: 내일 비가 올게요',
              ask: 'What is wrong? (The speaker guesses the weather.)',
              replies: ['Nothing is wrong', 'A weather guess is 올 거예요, not 올게요', '비 is the wrong word'],
              right: 1,
              why: '-(으)ㄹ게요 is only a promise by “I.” A guess about the weather is 올 거예요.',
            },
            {
              do: 'Line 2: 김치찌개를 만들을까요?',
              ask: 'What is the fix?',
              replies: ['만든까요', '만드을까요', '만들까요'],
              right: 2,
              why: 'A stem ending in ㄹ takes only 까요, with no 을: 만들까요?',
            },
            {
              do: 'Line 3: 이 영화는 재미있은 것 같아요',
              ask: 'What is the fix?',
              replies: ['재미있어 것 같아요', '재미있는 것 같아요', '재미있게 것 같아요'],
              right: 1,
              why: '있다 words take 는 before 것 같아요: 재미있는 것 같아요.',
            },
            {
              do: 'Line 4: 피곤해서 쉬세요',
              ask: 'What is the fix?',
              replies: ['피곤하니까 쉬세요', '피곤해서요 쉬세요', '피곤했어서 쉬세요'],
              right: 0,
              why: 'A command after a reason needs -(으)니까: 피곤하니까 쉬세요.',
            },
            { do: 'Mark the draft with the pen', see: 'Minji grins. ㅋㅋ 일부러 틀렸어요! (I made those mistakes on purpose!) Four slips, four rules, and the same four checks will catch them in your own script.' },
          ],
          record: 'List the four checks in your own words, to keep beside your script.',
          after: 'You write the draft, and then the checks find what is left. That is how careful people work.',
        },
      },
      {
        check: {
          ask: 'Which is better in a two-minute dialogue?',
          replies: ['One long line with four verbs', 'Short lines with one idea each', 'Lines in different speech styles'],
          right: 1,
          why: 'Short lines are easier to say, to check, and to follow. Use one speech style, the 해요 style, for the whole dialogue.',
        },
      },
      {
        check: {
          ask: 'A translator gives you a sentence you cannot check. What is the better move?',
          replies: ['Rebuild it with patterns you know and can check', 'Use it as it is; a machine must be right', 'Add more machine sentences'],
          right: 0,
          why: 'Only use what you understand. Rebuild the idea from your own patterns, and check them with the four checks.',
        },
      },
      {
        check: {
          ask: 'Which dictionary form do you look up for the verb in 만들게요?',
          replies: ['만들게', '만드', '만들다'],
          right: 2,
          why: 'Dictionaries list verbs with 다: 만들다. Then you add the ending yourself.',
        },
      },
      tr('I will write short lines', ['짧게 쓸 거예요', '짧게 쓸게요', '저는 짧게 쓸 거예요', 'jjalge sseul geoyeyo', 'jjalge sseulgeyo', 'jjalbge sseul geoyeyo'], 'jjalge + sseul + the future ending'),
      tr('It will take about two minutes', ['2분쯤 걸릴 거예요', '이 분쯤 걸릴 거예요', '이 분쯤 걸릴 것 같아요', '2분쯤 걸릴 것 같아요', '2분 정도 걸릴 거예요', 'i bunjjeum geollil geoyeyo', 'i bunjjeum geollil geot gatayo'], 'i bun + jjeum + geollil + the future ending'),
      {
        listen: {
          text: '세 번 읽어 볼게요',
          ask: 'What will he do?',
          replies: ['Buy three books', 'Write it three times', 'Read it three times'],
          right: 2,
          why: '읽다 is “to read,” 세 번 is “three times,” and -아/어 볼게요 is “I’ll try.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the first six lines of your dialogue in Korean: short, one idea each, in the 해요 style.',
          example: '이번 주말에 뭐 할 거예요? 아직 몰라요. 같이 놀까요? 좋아요! 비가 오면 어떻게 할까요? 비가 오면 영화를 볼 거예요.',
        },
      },
      { say: '잘했어요! You have a first draft. Next lesson you check it, ask a real listener, and make it better.' },
    ],
    recap: [
      'Write short lines, one idea each, all in the 해요 style, and drop 저는 and 당신 where it is clear.',
      'Look up each word in its 다 form in a dictionary, then add the ending yourself with the four checks.',
      'Use a translator only for ideas you cannot say yet; rebuild any sentence from patterns you can check.',
      'Rehearse aloud three times, time it (about two minutes) and save each version: v1, v2.',
    ],
    words: [
      { term: '대본 (daebon)', means: 'script', say: 'deh-bohn' },
      { term: '단어 (daneo)', means: 'word, vocabulary', say: 'dah-nuh' },
      { term: '짧다 (jjalda)', means: 'to be short', say: 'jjahl-ttah' },
      { term: '읽다 (ikda)', means: 'to read', say: 'eek-ttah' },
      { term: '끝내다 (kkeunnaeda)', means: 'to finish', say: 'kkeun-neh-dah' },
      { term: '번 (beon)', means: 'time(s), occasion', say: 'buhn' },
      { term: '초안 (choan)', means: 'draft', say: 'choh-ahn' },
      { term: '고치다 (gochida)', means: 'to fix', say: 'goh-chee-dah' },
      { term: '쓰다 (sseuda)', means: 'to write; to use', say: 'sseu-dah' },
    ],
    homework: {
      deed: 'Write your two-minute Korean dialogue and rehearse it aloud',
      how: '1. Open your plan from lesson 13. 2. Write the dialogue: about sixteen short lines, two speakers, 해요 style, ticking your checklist as you go. 3. Look up each word you are unsure of, in its 다 form. 4. Read it aloud three times: slowly, at speed, and once looking at the page as little as you can. Time it. 5. Save it as dialogue-v1 in a file or a notebook.',
      link: 'https://en.dict.naver.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'kor202-15',
    title: 'Project, step 3: check it and make it better',
    minutes: 13,
    goals: [
      'Check a draft in three rounds: checklist, rules, then ears',
      'Ask a real listener for feedback and sort what comes back',
      'Keep an error log and make a second version',
    ],
    steps: [
      {
        say: '안녕하세요! You have a first draft. Checking is a skill of its own. Today you check it in rounds, ask a real person to listen, and make version two.',
        board: {
          title: 'KOR 202 · Project step 3: check it',
          lines: [
            'Round 1: your checklist',
            'Round 2: each pattern against its rule',
            'Round 3: a real listener’s ears',
            'Then fix, log it, and improve',
          ],
        },
      },
      { say: 'Each round finds a different mistake. A checklist finds missing patterns, the rules find wrong forms, and a listener finds what sounds odd.' },
      { say: 'Round one: count. Look at your checklist from lesson thirteen. Which patterns did you reach, and which are missing? Add what is missing.' },
      {
        say: 'Round two: go line by line and check each ending against its rule. This is where 듣을 거예요 turns into 들을 거예요.',
        board: {
          title: 'The rules, at a glance',
          lines: [
            '거예요 / 게요: only “I” promises with 게요',
            '까요?: ㄹ stems add no 을: 만들까요?',
            '니까: ㄹ drops, ㅂ → 우; then a command is fine',
            '것 같아요: 있/없 → 는, ㅂ → 운, ㄹ drops',
            '면: ㄷ → ㄹ, then 으면; tense at the end',
          ],
        },
      },
      { say: 'Round three is about sound. Read it as if two friends were talking. If you would never say a line in English, it may sound odd in Korean too.' },
      {
        say: 'Now ask a real person. Send the script and a recording, with one clear question. The three request lines on the board are polite and short.',
        board: {
          title: 'Asking for feedback',
          lines: [
            '이 대본을 봐 주세요.   Please look at this script.',
            '어색한 부분을 알려 주세요.   Tell me what sounds odd.',
            '틀린 부분도 알려 주세요.   Tell me what is wrong, too.',
            '시간 내 주셔서 감사합니다.   Thank you for your time.',
          ],
        },
      },
      ph('이 대본을 봐 주세요', 'i daeboneul bwa juseyo', 'ee deh-boh-neul bwah joo-seh-yoh', 'Please look at this script'),
      ph('어색한 부분을 알려 주세요', 'eosaekan bubuneul allyeo juseyo', 'uh-seh-kahn boo-boo-neul ahl-lyuh joo-seh-yoh', 'Please tell me what sounds odd'),
      ph('틀린 부분이 있어요?', 'teullin bubuni isseoyo', 'teul-leen boo-boo-nee ee-ssuh-yoh', 'Is there a part that is wrong?'),
      { say: 'Ask only people who agree to help. Share only your script and recording, nothing private. Thank them. A stranger online owes you nothing.' },
      { say: 'Sort feedback into three piles. A real error: fix and log it. Taste: decide. A doubt: ask a second source. One person’s habits are not law.' },
      {
        say: 'Keep an error log. For each fix write the line, what you wrote, the fix and the rule. Your own mistakes are the best textbook you will own.',
        board: {
          title: 'The error log (an example)',
          lines: [
            'Line | I wrote | Fix | Rule',
            '3 | 듣을 거예요 | 들을 거예요 | ㄷ → ㄹ',
            '7 | 맛있은 것 같아요 | 맛있는 | 있다 words',
            '11 | 피곤해서 쉬세요 | 피곤하니까 | command',
            'Watch: ㅂ and ㄷ verbs',
          ],
        },
      },
      sp('고쳐서 다시 읽어요', 'gochyeoseo dasi ilgeoyo', 'goh-chuh-suh dah-shee eel-guh-yoh', 'I fix it and read it again'),
      { say: 'Now improve. Shorten a line, swap a stiff line for one you would say, and add a reaction word: 아, 그래요? 음… 정말요? Reactions make it sound alive.' },
      ph('아, 그래요? 몰랐어요', 'a, geuraeyo? mollasseoyo', 'ah, geu-reh-yoh? mohl-lah-ssuh-yoh', 'Oh, really? I didn’t know'),
      sp('다시 녹음할게요', 'dasi nogeumhalgeyo', 'dah-shee noh-geum-hahl-kkeh-yoh', 'I’ll record it again'),
      { say: 'Re-record after the fixes, and keep both takes: v1 and v2. Listening to both is the clearest proof that you improved.' },
      { say: 'Read the final script once more after a night’s sleep. Many slips show only with fresh eyes. Then you are ready to finish.' },
      sp('시간 내 주셔서 감사합니다', 'sigan nae jusyeoseo gamsahamnida', 'shee-gahn neh joo-shuh-suh gahm-sah-hahm-nee-dah', 'Thank you for your time'),
      {
        lab: {
          title: 'Bok listens to the script',
          at: 1,
          intro: 'Come to the dinner table. Grandmother Bok is the listener. She will tell you what sounds odd, and you log the fixes.',
          steps: [
            {
              do: 'Read Bok the line 비가 오면 영화를 볼 거예요',
              ask: 'She says 어색한 부분이 없어요. What does that mean?',
              replies: ['It sounds fine: no odd part', 'There is an odd part', 'She did not hear it'],
              right: 0,
              why: '어색한 부분이 없어요 means “there is no awkward part.” The line is good as it is.',
            },
            {
              do: 'Next line: 저는 당신과 갈까요?',
              ask: 'She winces slightly. Why?',
              replies: ['갈까요 is the wrong verb', '과 is the wrong particle', '당신 and 저는 sound odd; 같이 갈까요? says it all'],
              right: 2,
              why: 'Korean usually leaves out “I” and “you,” and 당신 is rare in speech. 같이 갈까요? says it all.',
            },
            {
              do: 'She points at 듣을 거예요',
              ask: 'Which fix does the rules round give?',
              replies: ['듣을게요', '들을 거예요', '든을 거예요'],
              right: 1,
              why: 'The ㄷ turns into ㄹ before a vowel: 들을 거예요. 듣을게요 keeps the same wrong stem.',
            },
            {
              do: 'Log the fix in your error log',
              ask: 'Which log line has the wrong form, the fix and the rule?',
              replies: ['듣을 거예요 is wrong', 'Fix verbs', '듣을 거예요 → 들을 거예요: ㄷ becomes ㄹ before a vowel'],
              right: 2,
              why: 'A useful log line names what you wrote, the fix, and the rule, so you can spot the same slip again.',
            },
            { do: 'Read it again with the fix', see: 'Bok chalks 들을 거예요 above the table and says 좋아요. 다시 읽어 봐요. (Good. Let’s read it again.) You read once more, and this time every line runs smoothly.' },
          ],
          record: 'Write an error log with three real lines of your own.',
          after: 'A log of your own mistakes is the best textbook you will ever own.',
        },
      },
      {
        check: {
          ask: 'Which round finds that 듣을 거예요 is a mistake?',
          replies: ['The checklist count', 'The speed test', 'The rules round'],
          right: 2,
          why: 'The rules round checks each ending against its rule: ㄷ turns into ㄹ, so 들을 거예요.',
        },
      },
      {
        check: {
          ask: 'A listener says a line sounds odd, but you cannot tell why. What do you do?',
          replies: ['Ignore it', 'Look up example sentences or ask a second source, then decide', 'Delete the whole dialogue'],
          right: 1,
          why: 'One person’s ear is useful but not law. Check examples or a second source, then decide yourself.',
        },
      },
      {
        check: {
          ask: 'Why keep both recordings, v1 and v2?',
          replies: ['To show progress and hear what you fixed', 'To make the file bigger', 'Only the last counts, so delete v1'],
          right: 0,
          why: 'Listening to both takes shows your improvement, and it is something real you can show to someone.',
        },
      },
      tr('Please tell me what sounds odd', ['어색한 부분을 알려 주세요', '어색한 부분을 알려주세요', '어색한 곳을 알려 주세요', 'eosaekan bubuneul allyeo juseyo', 'eosaekan bubuneul allyeojuseyo', 'eosaekan goseul allyeo juseyo'], 'eosaek + han, bubun + eul, allyeo + juseyo'),
      tr('I’ll record it again', ['다시 녹음할게요', '제가 다시 녹음할게요', '다시 녹음할 거예요', 'dasi nogeumhalgeyo', 'jega dasi nogeumhalgeyo', 'dasi nogeumhal geoyeyo'], 'dasi + nogeum + hal + the “I will” ending'),
      {
        listen: {
          text: '틀린 부분이 있어요?',
          ask: 'What is he asking?',
          replies: ['Where is the part?', 'Is there a part that is wrong?', 'Who did the wrong part?'],
          right: 1,
          why: '틀린 부분 is “a wrong part,” and 있어요? asks if there is one.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your feedback request in Korean, and the one question you most want answered.',
          example: '이 대본을 봐 주세요. 어색한 부분을 알려 주세요. 시간 내 주셔서 감사합니다.',
        },
      },
      { say: '잘했어요! Version two is better than version one. Next you finish, show it, and learn to talk about it.' },
    ],
    recap: [
      'Check in three rounds: your checklist, each ending against its rule, then a real listener’s ears.',
      'Ask willing people only, share only the project, and thank them: 시간 내 주셔서 감사합니다.',
      'Sort feedback into real errors (fix and log), taste (decide) and doubts (ask a second source).',
      'Keep an error log (line, what you wrote, the fix, the rule) and both recordings, v1 and v2.',
    ],
    words: [
      { term: '어색하다 (eosaekada)', means: 'to be awkward, odd', say: 'uh-seh-kah-dah' },
      { term: '부분 (bubun)', means: 'part, section', say: 'boo-boon' },
      { term: '틀리다 (teullida)', means: 'to be wrong', say: 'teul-lee-dah' },
      { term: '고치다 (gochida)', means: 'to fix', say: 'goh-chee-dah' },
      { term: '녹음 (nogeum)', means: 'recording', say: 'noh-geum' },
      { term: '정말요? (jeongmallyo)', means: 'really?', say: 'juhng-mahl-lyoh' },
      { term: '몰랐어요 (mollasseoyo)', means: 'I didn’t know', say: 'mohl-lah-ssuh-yoh' },
      { term: '감사합니다 (gamsahamnida)', means: 'thank you', say: 'gahm-sah-hahm-nee-dah' },
      { term: '피드백 (pideubaek)', means: 'feedback', say: 'pee-deu-baek' },
    ],
    homework: {
      deed: 'Check your dialogue in three rounds, ask a real listener, and re-record',
      how: '1. Round 1: count your checklist and add anything missing. 2. Round 2: check every verb ending against the rules from lessons 5 to 8 and fix each slip. 3. Round 3: read it aloud as a friend would say it, shorten stiff lines and add one reaction like 아, 그래요? 4. Send the script and a recording to one willing listener with the request lines from today, and note what they say. Best is a Korean speaker or a tutor; a classmate who is learning can still catch what sounds odd. 5. Write an error log with at least three lines, save version two and record it again.',
      link: 'https://en.dict.naver.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'kor202-16',
    title: 'Project, step 4: finish it, show it, say it in an interview',
    minutes: 13,
    goals: [
      'Finish the project and put it on a one-page project sheet',
      'Name it honestly on a résumé and in a portfolio',
      'Say it in an interview, and choose what to learn next',
    ],
    steps: [
      {
        say: '안녕하세요! Your dialogue is written and checked. Today you finish it, put it on one page, and learn to talk about it honestly at work.',
        board: {
          title: 'KOR 202 · Project step 4: finish and show',
          lines: [
            'A final take and a clean script',
            'A one-page project sheet',
            'A résumé line, a portfolio, an interview answer',
            'What to learn next',
          ],
        },
      },
      { say: 'Finished means done to a standard: a clean script with no known errors, a clear recording, and files named and saved in two places.' },
      { say: 'For the final recording use a quiet room, with the phone about a hand’s length from your mouth. One take is fine. Do two or three and keep the best.' },
      {
        say: 'Then the project sheet, one page that tells the whole story at a glance. Anyone who opens the folder knows what it is in ten seconds.',
        board: {
          title: 'The project sheet',
          lines: [
            'Title: A Weekend Plan in Korean',
            'Shows: plans, suggestions, reasons, opinions, if',
            'Files: script v2, recording v2, error log',
            'Feedback from: (a real listener), date',
            'Three things I fixed and learned',
          ],
        },
      },
      ph('한국어로 대화를 만들었어요', 'hangugeoro daehwareul mandeureosseoyo', 'hahn-goo-guh-roh deh-hwah-reul mahn-deu-ruh-ssuh-yoh', 'I made a dialogue in Korean'),
      ph('한번 들어 보세요', 'hanbeon deureo boseyo', 'hahn-buhn deu-ruh boh-seh-yoh', 'Please listen to it once'),
      { say: 'Show it: send it to your listener, or keep it in a folder for your portfolio. Never post anyone’s voice or private details without permission.' },
      sp('제 대화를 들어 주세요', 'je daehwareul deureo juseyo', 'jeh deh-hwah-reul deu-ruh joo-seh-yoh', 'Please listen to my dialogue'),
      { say: 'On a résumé, say what you can do, briefly and honestly: elementary conversational Korean, not fluent. The TOPIK exam can prove more later.' },
      {
        say: 'Here is how the lines might look. Notice they name something real that you made, and they say nothing bigger than the work shows.',
        board: {
          title: 'Résumé and portfolio lines',
          lines: [
            'Languages: English (native); Korean (elementary conversational)',
            'Project: wrote and recorded a two-minute Korean dialogue',
            'Used: plans, suggestions, opinions, conditions',
            'Proof: script, recording, feedback from a listener',
          ],
        },
      },
      { say: 'A simple portfolio is a folder or one page with three items: the script, the audio, and the error log with a note on what changed.' },
      {
        say: 'In an interview use situation, action, result. Keep it true and short, and keep it about the work you did, not about how good you are.',
        board: {
          title: 'Say it in an interview',
          lines: [
            'Situation: I wanted to plan with Korean speakers.',
            'Action: I wrote, checked and re-recorded a dialogue.',
            'Result: a clean script, a log of fixes, a recording.',
            'Close: next I will read real Korean.',
          ],
        },
      },
      sp('주말 계획을 말해 볼게요', 'jumal gyehoegeul malhae bolgeyo', 'joo-mahl gyeh-hwe-geul mahl-heh bohl-kkeh-yoh', 'I’ll try telling my weekend plans'),
      { say: 'Never claim a score, a certificate or fluency you do not have. An interviewer who speaks Korean can test it in a minute.' },
      {
        say: 'What next? KOR 301 teaches you to read real Korean: menus, signs, news and messages. KOR 302 teaches the speech levels and how to honor people.',
        board: {
          title: 'What to learn next',
          lines: [
            'KOR 301: reading real Korean',
            'KOR 302: speech levels and culture',
            'Every day: 15 minutes with flashcards',
            'A partner, and later the TOPIK exam',
          ],
        },
      },
      ph('한국어를 매일 십오 분 공부해요', null, 'hahn-goo-guh-reul meh-eel shee-boh boon gohng-boo-heh-yoh', 'I study Korean 15 minutes every day'),
      sp('다음에는 더 잘할 거예요', 'daeumeneun deo jalhal geoyeyo', 'dah-eu-meh-neun duh jahl-hahl kkuh-yeh-yoh', 'I’ll do better next time'),
      ph('다음에는 더 길게 쓸 거예요', 'daeumeneun deo gilge sseul geoyeyo', 'dah-eu-meh-neun duh geel-geh sseul kkuh-yeh-yoh', 'Next time I’ll write a longer one'),
      { say: 'Keep your project. In a year, record the same dialogue again and listen to both. That gap is your progress, and it is yours to keep.' },
      {
        lab: {
          title: 'The portfolio shelf',
          at: 0,
          intro: 'Come to the demonstration table. I have three sample portfolios and a mock interview. You judge them, and then you answer.',
          steps: [
            {
              do: 'Hwangbo shows portfolio A: just the words “I speak Korean”',
              ask: 'What is missing?',
              replies: ['Something a person can see or hear', 'A longer title', 'A photo of the author'],
              right: 0,
              why: 'A claim alone proves nothing. A script, a recording and feedback are things a person can check.',
            },
            {
              do: 'Portfolio B: a script, a recording and an error log',
              ask: 'Why is this stronger?',
              replies: ['It is longer', 'It shows the work and the improvement', 'It uses bigger words'],
              right: 1,
              why: 'It shows what you made and how you improved it. That is what an employer or tutor wants to see.',
            },
            {
              do: 'A résumé line says “Fluent in Korean”',
              ask: 'Which honest line would you write instead?',
              replies: ['Korean: native', 'Fluent in Korean, verified by me', 'Korean: elementary conversational (plans, opinions, requests)'],
              right: 2,
              why: 'Say what you can do, briefly and truthfully. A native or fluent claim is easy to test and easy to lose trust over.',
            },
            {
              do: 'He asks: “Tell me about this project.”',
              ask: 'Which answer follows situation, action, result?',
              replies: ['I wanted to plan with Korean speakers, so I wrote, checked and re-recorded a dialogue', 'It was fun', 'I am very good at Korean'],
              right: 0,
              why: 'It names why, what you did and what came of it, in three short parts. The other answers say nothing checkable.',
            },
            { do: 'Hand him your project sheet', see: 'Hwangbo reads the sheet slowly, then plays your recording. 잘했어요. 정말 잘했어요. (Well done. Really well done.) He pins it to the wall beside the magpie painting.' },
          ],
          record: 'Write the one sentence you would say first in an interview about this project.',
          after: 'You made something real: a dialogue, a record of fixes, and a way to talk about it.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is honest after one class of Korean at this level?',
          replies: ['Korean: fluent', 'Korean: elementary conversational; wrote and recorded a two-minute dialogue', 'Korean: native-level speaking'],
          right: 1,
          why: 'It says what you can do and names something real you made. Fluent and native claims are easy to test.',
        },
      },
      {
        check: {
          ask: 'What proves your Korean most clearly to a new employer?',
          replies: ['A claim in capital letters', 'A long résumé', 'Something you made, like a recording and script with feedback'],
          right: 2,
          why: 'A checkable piece of work, with a log of what you fixed, beats any claim.',
        },
      },
      {
        check: {
          ask: 'In an interview answer, what follows the situation?',
          replies: ['What you did, and then the result', 'Only the result, with no detail', 'Nothing; stop there'],
          right: 0,
          why: 'Situation, action, result. The action shows what you did yourself, and the result shows what came of it.',
        },
      },
      tr('Please listen once', ['한번 들어 보세요', '한 번 들어 보세요', '한번 들어 주세요', '한 번 들어 주세요', 'hanbeon deureo boseyo', 'han beon deureo boseyo', 'hanbeon deureo juseyo', 'han beon deureo juseyo'], 'hanbeon + deureo + boseyo'),
      tr('I study Korean every day', ['한국어를 매일 공부해요', '저는 한국어를 매일 공부해요', '한국어 매일 공부해요', 'hangugeoreul maeil gongbuhaeyo', 'jeoneun hangugeoreul maeil gongbuhaeyo', 'hangugeo maeil gongbuhaeyo'], 'hangugeo + reul + maeil + gongbuhaeyo'),
      {
        listen: {
          text: '다음에는 더 잘할 거예요',
          ask: 'What does she promise?',
          replies: ['She did better last time', 'She will do better next time', 'She will go next time'],
          right: 1,
          why: '다음에는 is “next time,” 더 잘할 거예요 is “will do better.” It is a plan, in the future.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your résumé line and a three-sentence interview answer for the project.',
          example: 'Wrote and recorded a two-minute Korean dialogue about weekend plans. I wanted to talk with Korean speakers. I checked it with an error log, got feedback and made a second recording.',
        },
      },
      { say: '정말 잘했어요! You planned, wrote, checked and finished a real project in Korean. That is real work, and it is yours.' },
    ],
    recap: [
      'Finish to a standard: a clean script, a clear recording, named files saved in two places, and a one-page project sheet.',
      'On a résumé, say what you can do honestly (elementary conversational) and name what you made; the TOPIK has levels 1 to 6.',
      'In an interview use situation, action, result, and never claim fluency or a score you do not have.',
      'Next: KOR 301 for reading, KOR 302 for speech levels, fifteen minutes a day, a partner, and later TOPIK.',
    ],
    words: [
      { term: '대화 (daehwa)', means: 'conversation, dialogue', say: 'deh-hwah' },
      { term: '매일 (maeil)', means: 'every day', say: 'meh-eel' },
      { term: '한번 (hanbeon)', means: 'once, one try', say: 'hahn-buhn' },
      { term: '들어 보세요 (deureo boseyo)', means: 'please listen (try it)', say: 'deu-ruh boh-seh-yoh' },
      { term: '포트폴리오 (poteupollio)', means: 'portfolio', say: 'poh-teu-pohl-lee-oh' },
      { term: '이력서 (iryeokseo)', means: 'résumé', say: 'ee-ryuhk-ssuh' },
      { term: '면접 (myeonjeop)', means: 'interview', say: 'myuhn-juhp' },
      { term: '다음에는 (daeumeneun)', means: 'next time', say: 'dah-eu-meh-neun' },
      { term: '잘하다 (jalhada)', means: 'to do well', say: 'jahl-hah-dah' },
    ],
    homework: {
      deed: 'Finish your Korean dialogue and show it with a project sheet',
      how: '1. Make your final recording of script v2 in a quiet room, with the phone near your mouth. Keep the best take. 2. Fill in a one-page project sheet: title, date, what it shows, checklist ticked, three things you fixed. 3. Write your résumé line and a three-sentence interview answer (situation, action, result). 4. Put the script, recording, error log and sheet in one folder with clear file names. 5. Show it to one real person and thank them in Korean. Optional: browse the TOPIK site below to see what the first level asks.',
      link: 'https://www.topik.go.kr',
    },
  },
];

export const EXAM = [
  {
    ask: 'You already have a plan to meet a friend tomorrow. Which sentence says so?',
    replies: ['내일 친구를 만났어요', '내일 친구를 만날게요', '내일 친구를 만날 거예요', '내일 친구를 만날까요?'],
    right: 2,
    why: '-(으)ㄹ 거예요 states a plan. 만났어요 is the past, 만날게요 is a promise, and 만날까요? is a question.',
  },
  {
    ask: 'The bill arrives and you decide on the spot to pay. What do you say?',
    replies: ['제가 낼게요', '제가 냈어요', '제가 내려고 했어요', '제가 내면 안 돼요'],
    right: 0,
    why: '-(으)ㄹ게요 is a promise or offer decided right now. 내려고 했어요 means you were going to but did not.',
  },
  {
    ask: 'Which is the right form of “I plan to eat”?',
    replies: ['먹려고 해요', '먹을려고 해요', '먹으려고 해요', '먹는려고 해요'],
    right: 2,
    why: '먹 ends in a consonant, so it takes 으려고: 먹으려고 해요.',
  },
  {
    ask: 'Which sentence means “Shall we go together?”',
    replies: ['같이 갔어요', '같이 갈 거예요', '같이 갈게요', '같이 갈까요?'],
    right: 3,
    why: '-(으)ㄹ까요? is “shall we?” 같이 means together.',
  },
  {
    ask: 'You want to tell a tired friend to rest. Which is correct?',
    replies: ['피곤해서 쉬세요', '피곤했어서 쉬세요', '피곤하니까 쉬세요', '피곤하고서 쉬세요'],
    right: 2,
    why: 'A command after a reason needs -(으)니까. -아서/어서 cannot be followed by one.',
  },
  {
    ask: 'You are tasting it right now. Which sentence says “I think the food is delicious”?',
    replies: ['음식이 맛있은 것 같아요', '음식이 맛있는 것 같아요', '음식이 맛있을 것 같아요', '음식이 맛있다 같아요'],
    right: 1,
    why: '맛있다 is a 있다 word, so the present form is 맛있는 것 같아요. 맛있을 would be a guess before you taste.',
  },
  {
    ask: '택시보다 지하철이 싸요. Which is cheaper?',
    replies: ['The subway', 'The taxi', 'They are the same', 'It does not say'],
    right: 0,
    why: 'The thing before 보다 is what you compare to. The subway is cheaper than the taxi.',
  },
  {
    ask: 'The sky is dark and rain has not started. Which sentence fits?',
    replies: ['비가 온 것 같아요', '비가 오는 것 같아요', '비가 왔어요', '비가 올 것 같아요'],
    right: 3,
    why: 'It has not happened yet, so the ㄹ form: 올 것 같아요, “it looks like rain.”',
  },
  {
    ask: 'Which means “If you have time, let’s go together”?',
    replies: ['시간이 있어서 같이 가요', '시간이 있으면 같이 가요', '시간이 있고 같이 가요', '시간이 있은 후에 같이 가요'],
    right: 1,
    why: '-(으)면 is “if.” 있으면 is the consonant form of 있다 with 으면.',
  },
  {
    ask: 'At a station someone says 이쪽으로 가면 돼요. What are they telling you?',
    replies: ['Just go this way', 'You must not go this way', 'They went this way', 'Shall we go this way?'],
    right: 0,
    why: '-(으)면 돼요 means “you just need to.” 안 돼요 would be “must not.”',
  },
  {
    ask: '“I will listen to music,” with 듣다. Which is correct?',
    replies: ['음악을 듣을 거예요', '음악을 들을 거예요', '음악을 들 거예요', '음악을 듣는 거예요'],
    right: 1,
    why: 'The ㄷ turns into ㄹ before a vowel: 들을 거예요. 듣을 is the commonest slip.',
  },
  {
    ask: 'Which sentence is a mistake?',
    replies: ['제가 낼게요', '제가 만들게요', '친구가 올게요', '제가 도울게요'],
    right: 2,
    why: '-(으)ㄹ게요 is only for “I.” About a friend you say 친구가 올 거예요.',
  },
  {
    ask: 'What is the -(으)니까 form of 덥다, “to be hot”?',
    replies: ['덥으니까', '더워니까', '덥니까', '더우니까'],
    right: 3,
    why: 'The ㅂ turns into 우 before 으 endings: 더우니까. 덥으니까 is not a form.',
  },
  {
    ask: 'A friend invites you, but you have another plan. Which is the softest reply?',
    replies: ['안 가요', '미안해요. 그날은 약속이 있어서요', '약속이 있으니까 안 가요', '토요일은 싫어요'],
    right: 1,
    why: 'Sorry first, then a plain-fact reason with 아서/어서요. The others are bare, arguing or blunt.',
  },
  {
    ask: 'The movie seems long. With 길다, which is right?',
    replies: ['영화가 길은 것 같아요', '영화가 길는 것 같아요', '영화가 긴 것 같아요', '영화가 길 것 같아요'],
    right: 2,
    why: 'The ㄹ drops before ㄴ: 긴. 길 것 같아요 would be a guess about what is not yet known.',
  },
  {
    ask: 'Which says “If we walk, it takes thirty minutes”?',
    replies: ['걸으면 삼십 분 걸려요', '걷으면 삼십 분 걸려요', '걸면 삼십 분 걸려요', '걷면 삼십 분 걸려요'],
    right: 0,
    why: 'The ㄷ turns into ㄹ before a vowel, so 걸 + 으면: 걸으면. The other stems are not forms.',
  },
  {
    ask: 'A café customer says 땅콩 알레르기가 있어요, and you do not know if a cookie has peanuts. What do you do?',
    replies: ['Say it is fine to be kind', 'Pick the cookie that looks safest', 'Let her decide without telling her you are unsure', 'Say 잠깐만요. 확인해 볼게요, then check the list or ask the kitchen'],
    right: 3,
    why: 'An allergy can be dangerous. Say you will check, then read the allergen list or ask the kitchen. Never guess.',
  },
  {
    ask: 'It is 3 PM Tuesday in Seoul (UTC+9). In New York in winter (UTC−5), what time is it?',
    replies: ['5 AM Tuesday', '1 AM Tuesday', '5 PM Monday', '1 AM Wednesday'],
    right: 1,
    why: 'The gap is 9 − (−5) = 14 hours. 15:00 − 14 hours = 01:00, still Tuesday.',
  },
  {
    ask: 'You are booking a table for six people. Which is correct?',
    replies: ['여섯 명 예약하고 싶어요', '육 명 예약하고 싶어요', '여섯 개 예약하고 싶어요', '여섯 사람이 예약하고 싶어요'],
    right: 0,
    why: 'People are counted with a native number plus 명: 여섯 명. 육 is the wrong number set, and 개 is for things.',
  },
  {
    ask: 'Which résumé line is honest for a student after this class?',
    replies: ['Korean: fluent', 'Korean: native-level speaking', 'Korean: elementary conversational; recorded a two-minute dialogue', 'Korean: translator-ready'],
    right: 2,
    why: 'It says what you can do and names something real you made. Fluent, native and translator claims are easy to test.',
  },
];
