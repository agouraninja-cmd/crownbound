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
];
