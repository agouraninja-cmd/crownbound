// KOR 302 — Korean Conversation & Culture. Professor Taesik Hwangbo, the Magpie
// Room in the Morning Calm Pavilion. The eighth Korean class: the three speech
// levels (-ㅂ니다/-습니다, -아요/어요 and 반말, with who gets which and how
// 말을 놓다 is offered); honoring the person you speak of (-(으)시-, 께서, the
// special verbs 드시다, 계시다, 주무시다, 말씀하시다, the special nouns 성함,
// 연세, 댁, and the humble 드리다 and 뵙다); what to call people (씨, 님, titles,
// 선배, 언니, 오빠, 형, 누나, name + 아/야, why Korean avoids “you”); and age
// and the table (몇 살, 몇 년생, 동갑, 잘 먹겠습니다, who eats first, pouring
// drinks, 눈치). Everything Korean is in hangul; the Revised Romanization comes
// first and a plain-letter respelling after the dot, as in KOR 101–104 and
// 201–202 and 301, whose forms (-(으)세요, -(으)ㄹ게요, the past, noun clauses)
// are recycled here. Customs are described as general habit (“often”,
// “traditionally”), never as law. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

const ph = (text, rr, say, means) => ({ phrase: { text, say: rr ? `${rr} · ${say}` : say, means } });
const sp = (text, rr, say, means) => ({ speak: { text, say: rr ? `${rr} · ${say}` : say, means } });
const tr = (ask, accept, hint) => ({
  translate: { ask: `Write in Korean (hangul or romanization): ${ask}`, accept, hint },
});

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kor302-1',
    title: 'Three speech levels: -ㅂ니다, -아요/어요 and 반말',
    minutes: 14,
    goals: [
      'Tell the formal, polite and casual levels apart',
      'Form -ㅂ니다/-습니다 and drop -요 to make 반말',
      'Know who you may use each level with',
    ],
    steps: [
      {
        say: '안녕하세요! In Korean, who you talk to decides the ending of every sentence. Today: the three levels you will really use.',
        board: {
          title: 'KOR 302 · Three speech levels',
          lines: [
            'Formal:   -ㅂ니다 / -습니다',
            'Polite:   -아요 / -어요',
            'Casual:   반말, drop the -요',
            'Same meaning, different closeness',
          ],
        },
      },
      { say: 'The polite style, -아요/어요, is the one you have used all along. It is the safe everyday choice for strangers, shopkeepers and anyone older: 먹어요, 가요, 해요.' },
      {
        say: 'The formal style is the second level. After a vowel add ㅂ니다, and after a consonant add 습니다. 가다 becomes 갑니다, and 먹다 becomes 먹습니다.',
        board: {
          title: '-ㅂ니다 / -습니다',
          lines: [
            '가다 → 갑니다',
            '하다 → 합니다',
            '먹다 → 먹습니다',
            '있다 → 있습니다',
            '이다 → 입니다   ·   아니다 → 아닙니다',
          ],
        },
      },
      { say: 'For a question, swap 다 for 까: 갑니까? 먹습니까? 입니까? You hear formal Korean in news broadcasts, speeches, business meetings and station announcements.' },
      { say: 'ㄹ-stem verbs lose the ㄹ: 살다 becomes 삽니다, and 만들다 becomes 만듭니다. And listen to the sound: ㅂ before ㄴ turns into m, so 합니다 sounds like “hamnida.”' },
      { say: 'Formal Korean has set phrases. 처음 뵙겠습니다 and 반갑습니다 both mean “nice to meet you.” 감사합니다 is the formal “thank you” you will hear at every counter.' },
      ph('처음 뵙겠습니다', 'cheoeum boepgesseumnida', 'chuh-eum bwep-kkeh-sseum-nee-dah', 'Nice to meet you (formal)'),
      ph('반갑습니다', 'bangapseumnida', 'bahn-gahp-sseum-nee-dah', 'Nice to meet you'),
      ph('감사합니다', 'gamsahamnida', 'gahm-sah-hahm-nee-dah', 'Thank you (formal)'),
      sp('반갑습니다', 'bangapseumnida', 'bahn-gahp-sseum-nee-dah', 'Nice to meet you'),
      sp('감사합니다', 'gamsahamnida', 'gahm-sah-hahm-nee-dah', 'Thank you (formal)'),
      {
        say: 'The third level, 반말, is what you get by dropping the -요. 먹어요 becomes 먹어, 가요 becomes 가, and 고마워요 becomes 고마워. It is for people you are close to.',
        board: {
          title: '반말 · drop the 요',
          lines: [
            '먹어요 → 먹어',
            '가요 → 가',
            '고마워요 → 고마워',
            '학생이에요 → 학생이야',
            '친구예요 → 친구야',
          ],
        },
      },
      { say: 'For “let’s,” 반말 adds -자: 가자, 먹자. And “I” is 나, not 저: 내가 갈게 is “I’ll go.” 저 and 제가 are polite. 너 is a casual “you” for close friends only.' },
      { say: 'With 이에요/예요 the change is bigger: 학생이에요 becomes 학생이야, and 친구예요 becomes 친구야. Everything else just loses the -요.' },
      ph('고마워요', 'gomawoyo', 'goh-mah-wuh-yoh', 'Thanks (polite)'),
      ph('고마워', 'gomawo', 'goh-mah-wuh', 'Thanks (casual)'),
      sp('고마워', 'gomawo', 'goh-mah-wuh', 'Thanks (casual)'),
      { say: 'Who gets 반말? Close friends your age, a younger person you know well, children, siblings. Never start it with a stranger or an elder. They offer it.' },
      { say: 'The offer sounds like 우리 말 놓을까요? or 말 편하게 하세요. Literally, “shall we put down our speech?” The older person usually offers. Say 네, 좋아요!' },
      {
        say: 'Compare the three levels: same meaning, different closeness. When you are unsure, use polite. It is almost never a mistake.',
        board: {
          title: 'One idea, three levels',
          lines: [
            '먹습니까?   먹어요?   먹어?   Do you eat?',
            '감사합니다   고마워요   고마워   Thanks',
            '학생입니다   학생이에요   학생이야   I am a student',
            '죄송합니다   죄송해요   미안해   Sorry',
            '어디 갑니까?   어디 가요?   어디 가?   Where to?',
          ],
        },
      },
      {
        check: {
          ask: 'You finish a talk at a company event and thank the audience. Which is the best choice?',
          replies: ['고마워', '고마워요', '감사합니다'],
          right: 2,
          why: 'A talk to an audience at work is formal: 감사합니다. 고마워요 is fine in everyday talk, and 고마워 is only for close friends.',
        },
      },
      {
        check: {
          ask: 'What is the formal -ㅂ니다 form of 먹다?',
          replies: ['먹ㅂ니다', '먹습니다', '먹읍니다'],
          right: 1,
          why: '먹 ends in a consonant, so it takes 습니다: 먹습니다. Only vowel stems and ㄹ-stems use ㅂ니다 directly.',
        },
      },
      {
        check: {
          ask: 'How is 감사합니다 really pronounced?',
          replies: ['gam-sa-ham-ni-da', 'gam-sa-hap-ni-da', 'ga-sa-ha-ni-da'],
          right: 0,
          why: 'ㅂ before ㄴ turns into m: 합니다 sounds like “ham-ni-da.” The ㅂ is written but sounded as ㅁ.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words when you would use polite, formal or casual speech.',
          look: ['polite', 'formal', 'casual', 'older', 'friend', 'stranger'],
          model: 'Polite -아요/어요 is the everyday safe choice, with strangers and elders. Formal -ㅂ니다 is for speeches, news, business and customers. Casual 반말 is for close friends, younger people and family, and only after someone offers.',
        },
      },
      {
        lab: {
          title: 'Minji changes levels',
          at: 2,
          intro: 'Come to the comics shelf. Minji is here, and she is about to change how she talks to you. Listen for the endings.',
          steps: [
            {
              do: 'Minji greets you: 안녕하세요! 이 웹툰 봤어요?',
              ask: 'Which level is 이 웹툰 봤어요?',
              replies: ['Casual 반말', 'Formal -ㅂ니다', 'Polite -아요/어요'],
              right: 2,
              why: '봤어요 ends in 요: the polite style. People meeting for the first time begin here.',
            },
            {
              do: 'She smiles: 우리 말 놓을까요?',
              ask: 'What is she suggesting?',
              replies: ['Putting the book down', 'Switching to casual speech', 'Speaking more loudly'],
              right: 1,
              why: '말 놓다 means “put down speech”: drop the polite level. 놓다 also means “put down,” which is where the phrase comes from.',
            },
            {
              do: 'You say 네, 좋아요! She tries it: 이 웹툰 봤어?',
              ask: 'What changed in her sentence?',
              replies: ['She dropped the -요', 'She added -ㅂ니다', 'She changed the question word'],
              right: 0,
              why: '봤어요 became 봤어. Dropping -요 is all 반말 needs in most sentences.',
            },
            {
              do: 'Thank her for the tip, now casually',
              ask: 'Which is the casual “Thanks”?',
              replies: ['감사합니다', '고마워요', '고마워'],
              right: 2,
              why: '고마워 is the casual form, with no 요. 고마워요 is polite and 감사합니다 is formal.',
            },
            {
              do: 'An older gentleman comes to the shelf',
              ask: 'You greet him. Which level do you choose?',
              replies: ['Casual, to be friendly', 'Polite or formal', 'Whatever Minji used'],
              right: 1,
              why: 'Minji offered 반말 to you, but that offer was only between the two of you. A stranger who is older gets polite or formal speech.',
            },
          ],
          record: 'Write one sentence about your day three ways: formal, polite and casual.',
          after: 'The offer was Minji’s to make, and the level stays between the two of you. Everyone else still gets polite.',
        },
      },
      tr('Thank you (casual, to a friend)', ['고마워', 'gomawo'], 'go + ma + wo'),
      tr('I am a student (formal)', ['학생입니다', '저는 학생입니다', '제가 학생입니다', 'haksaengimnida', 'jeoneun haksaengimnida', 'jega haksaengimnida'], 'haksaeng + imnida'),
      tr('Let’s eat (to a friend)', ['먹자', '밥 먹자', '우리 먹자', 'meokja', 'bap meokja', 'uri meokja'], 'meok + ja'),
      {
        listen: {
          text: '밥 먹었어?',
          ask: 'Who is she probably talking to?',
          replies: ['A stranger on the bus', 'A close friend', 'A customer at work'],
          right: 1,
          why: '먹었어 has no 요: it is 반말. “Did you eat?” in that form goes to a close friend, a younger person or family.',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! Next time we make a sentence respectful toward the person you are talking about: the honorific, 드세요 and 주무세요.' },
    ],
    recap: [
      'Three levels: formal -ㅂ니다/-습니다, polite -아요/어요 and casual 반말, which drops the -요.',
      'Formal is for speeches, news, business and customers. Polite is the safe everyday choice. Casual is for close friends, younger people and family.',
      'You never start 반말 with a stranger or someone older. The offer is 우리 말 놓을까요?',
      'Casual changes words too: 저 becomes 나, 저는 becomes 나는, and “let’s” is -자. 합니다 sounds like “hamnida.”',
    ],
    words: [
      { term: '-ㅂ니다 / -습니다 (-mnida / -seumnida)', means: 'formal ending', say: 'm-nee-dah / seum-nee-dah' },
      { term: '-아요 / -어요 (-ayo / -eoyo)', means: 'polite everyday ending', say: 'ah-yoh / uh-yoh' },
      { term: '반말 (banmal)', means: 'casual speech, without -요', say: 'bahn-mahl' },
      { term: '말을 놓다 (mareul nota)', means: 'to switch to casual speech', say: 'mah-reul noh-tah' },
      { term: '처음 뵙겠습니다 (cheoeum boepgesseumnida)', means: 'nice to meet you (formal)', say: 'chuh-eum bwep-kkeh-sseum-nee-dah' },
      { term: '반갑습니다 (bangapseumnida)', means: 'nice to meet you', say: 'bahn-gahp-sseum-nee-dah' },
      { term: '감사합니다 (gamsahamnida)', means: 'thank you (formal)', say: 'gahm-sah-hahm-nee-dah' },
      { term: '고마워요 (gomawoyo)', means: 'thank you (polite)', say: 'goh-mah-wuh-yoh' },
      { term: '고마워 (gomawo)', means: 'thanks (casual)', say: 'goh-mah-wuh' },
      { term: '죄송합니다 (joesonghamnida)', means: 'I am sorry (formal)', say: 'jweh-sohng-hahm-nee-dah' },
      { term: '미안해 (mianhae)', means: 'sorry (casual)', say: 'mee-ahn-heh' },
      { term: '나 (na)', means: 'I (casual)', say: 'nah' },
      { term: '-자 (-ja)', means: 'let’s (casual)', say: 'jah' },
    ],
    homework: {
      deed: 'Say ten sentences in all three levels, then watch one scene',
      how: 'Write five sentences you know (I am a student, thank you, sorry, where is it, do you eat?) in three columns: formal, polite, casual. Say each row aloud. Then watch one scene of a Korean show and write down the moment two people switch levels, and why.',
      link: 'https://talktomeinkorean.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kor302-2',
    title: 'Honoring people: -(으)시-, 드세요, 계세요, 주무세요',
    minutes: 14,
    goals: [
      'Honor the person you talk about with -(으)시-',
      'Use the special verbs 드시다, 계시다 and 주무시다',
      'Offer help humbly with 드리다 and 도와 드릴게요',
    ],
    steps: [
      {
        say: '안녕하세요! Last time you picked a level for the person you speak TO. Now you honor the one who does the action, with one small piece of grammar: -(으)시-.',
        board: {
          title: 'KOR 302 · Honoring people',
          lines: [
            '선생님이 가요 → 선생님께서 가세요',
            '-(으)시- honors the one who does the action',
            '드세요 · 계세요 · 주무세요',
            'Honor others, never yourself',
          ],
        },
      },
      {
        say: 'Put 시 after a vowel stem, and 으시 after a consonant stem. With 어요 it contracts into -(으)세요. You know it from requests: 앉으세요, “please sit.”',
        board: {
          title: '-(으)세요 · honoring the doer',
          lines: [
            '가다 → 가세요',
            '하다 → 하세요',
            '읽다 → 읽으세요',
            '앉다 → 앉으세요',
            '만들다 → 만드세요   (ㄹ drops)',
          ],
        },
      },
      { say: 'But 가세요 is not only a request. 할머니는 책을 읽으세요 is a statement: “Grandmother is reading.” You honor her by choosing the ending.' },
      { say: 'The subject can be honored too. 께서 replaces 이/가: 할머니께서 오셨어요. “Grandmother has come.” The past is -(으)셨어요, and the formal is -(으)십니다: 가십니다.' },
      {
        say: 'A few verbs have their own honorific words. 먹다 becomes 드시다, 자다 becomes 주무시다, and 있다 (to be somewhere) becomes 계시다.',
        board: {
          title: 'Special honorific verbs',
          lines: [
            '먹다, 마시다 → 드세요   eats, drinks',
            '자다 → 주무세요   sleeps',
            '있다 (be somewhere) → 계세요',
            '말하다 → 말씀하세요   speaks',
            '아프다 → 편찮으세요   is unwell',
          ],
        },
      },
      { say: 'You honor whoever does the action, to their face or behind their back. Telling a friend about your grandmother, you still say 할머니께서 주무세요.' },
      ph('많이 드세요', 'mani deuseyo', 'mah-nee deu-seh-yoh', 'Please eat plenty'),
      ph('선생님은 지금 계세요?', 'seonsaengnimeun jigeum gyeseyo', 'suhn-saeng-nee-meun jee-geum gyeh-seh-yoh', 'Is the teacher here now?'),
      sp('많이 드세요', 'mani deuseyo', 'mah-nee deu-seh-yoh', 'Please eat plenty'),
      sp('선생님은 지금 계세요?', 'seonsaengnimeun jigeum gyeseyo', 'suhn-saeng-nee-meun jee-geum gyeh-seh-yoh', 'Is the teacher here now?'),
      sp('안녕히 주무세요', 'annyeonghi jumuseyo', 'ahn-nyuhng-hee joo-moo-seh-yoh', 'Good night (to an elder)'),
      { say: 'You may know two goodbyes. 안녕히 가세요 is said to the person who is leaving. 안녕히 계세요 is said to the person who stays. Both are honorific.' },
      { say: 'One catch: 있다 means two things. For a person being in a place, use 계세요: 집에 계세요? For “have,” use 있으세요: 시간 있으세요? “Do you have time?”' },
      {
        say: 'Some nouns change too. Your own name is 이름, but someone else’s is 성함. Age is 나이, and an elder’s is 연세. A home is 집, but an elder’s is 댁.',
        board: {
          title: 'Special honorific nouns',
          lines: [
            '이름 → 성함   name',
            '나이 → 연세   age',
            '집 → 댁   home',
            '생일 → 생신   birthday',
            '사람 → 분   person',
          ],
        },
      },
      ph('성함이 어떻게 되세요?', 'seonghami eotteoke doeseyo', 'suhng-hah-mee uh-ttuh-keh dweh-seh-yoh', 'May I ask your name?'),
      {
        say: 'There is a flip side: the humble forms. When YOU do something for a respected person, you lower yourself. 주다 becomes 드리다, and 만나다 becomes 뵙다.',
        board: {
          title: 'Humble: what I do for them',
          lines: [
            '주다 → 드리다   제가 드릴게요',
            '도와 주다 → 도와 드리다',
            '만나다 → 뵙다   내일 뵙겠습니다',
            '제가 도와 드릴게요   I’ll help you',
            'Never honor yourself: ✗ 제가 가세요',
          ],
        },
      },
      ph('제가 도와 드릴게요', 'jega dowa deurilgeyo', 'jeh-gah doh-wah deu-reel-geh-yoh', 'I will help you'),
      { say: 'Do not honor things. You hear “커피 나오셨습니다” in shops, but it honors the coffee, and careful speakers say 나왔습니다. Only people get -(으)시-.' },
      {
        check: {
          ask: 'Which says “The teacher is reading a book” and honors the teacher?',
          replies: ['선생님이 책을 읽어요', '선생님께서 책을 읽으세요', '선생님께서 책을 읽세요'],
          right: 1,
          why: '읽다 ends in a consonant, so it takes 으세요, and 께서 honors the teacher. 읽세요 skips the 으.',
        },
      },
      {
        check: {
          ask: 'Which sentence honors something it should not?',
          replies: ['할아버지께서 오셨어요', '커피 나오셨습니다', '선생님은 책을 읽으세요', '사장님이 가세요'],
          right: 1,
          why: 'Coffee is a thing, not a person. -(으)시- honors the person who does the action, so 나오셨습니다 for coffee is a mistake.',
        },
      },
      {
        check: {
          ask: 'You ask your boss if she has time. Which is right?',
          replies: ['시간 있으세요?', '시간 계세요?', '시간 있어?'],
          right: 0,
          why: 'For “have,” use 있으세요. 계세요 is for being somewhere, and 있어? is casual speech: wrong for a boss.',
        },
      },
      {
        explain: {
          ask: 'Explain who -(으)시- honors, and who it never honors.',
          look: ['subject', 'elder', 'respect', 'yourself', 'things'],
          model: '-(으)시- honors the person who does the action, someone I respect, like an elder or a teacher. It is never used for myself, and not for things. When I do something for them, I use humble verbs like 드리다.',
        },
      },
      {
        lab: {
          title: 'Honoring Grandmother Bok',
          at: 1,
          intro: 'Come to the dinner table. Grandmother Bok is the oldest person here, and tonight everything you say to her is honorific.',
          steps: [
            {
              do: 'Invite her to start eating',
              ask: 'How do you tell her “Please eat”?',
              replies: ['먹어요', '드세요', '먹었어요'],
              right: 1,
              why: '드세요 is the honorific of 먹다. 먹어요 is polite but does not honor her.',
            },
            {
              do: 'Ask whether she slept well last night',
              ask: 'Which sentence asks “Did you sleep well?”',
              replies: ['잘 잤어요?', '잘 주무셨어요?', '잘 자세요?'],
              right: 1,
              why: '주무시다 is the honorific of 자다, and -(으)셨어요 is the past: 잘 주무셨어요? 잘 자세요 would mean “sleep well.”',
            },
            {
              do: 'Ask whether Grandfather is at home',
              ask: '할아버지는 집에 ___? Which is right?',
              replies: ['있어요?', '있으세요?', '계세요?'],
              right: 2,
              why: 'A respected person being somewhere takes 계세요. 있으세요 is for “have,” and 있어요 does not honor him.',
            },
            {
              do: 'You hand her the cup',
              ask: 'How do you say “I’ll give it to you”?',
              replies: ['제가 줄게요', '제가 드릴게요', '제가 주세요'],
              right: 1,
              why: '드리다 is the humble “give.” 제가 드릴게요 lowers you and raises her. 주세요 means “please give me.”',
            },
            { do: 'Say goodnight as she goes up to bed', see: 'You say 안녕히 주무세요. Bok smiles and pats your hand: 그래요, 잘 자요. She uses no honorific for you, since you are younger. You used one for her. Both of you did it right.' },
          ],
          record: 'Write three sentences to an elder you know: one with 드세요, one with 계세요, and one with 드릴게요.',
          after: 'Honoring is a habit of the ending. After a few weeks it feels like the natural way to talk to elders.',
        },
      },
      tr('Please eat (to an elder)', ['드세요', '많이 드세요', '맛있게 드세요', '드십시오', 'deuseyo', 'mani deuseyo', 'masitge deuseyo'], 'deu + seyo'),
      tr('Good night (to an elder)', ['안녕히 주무세요', '안녕히 주무십시오', 'annyeonghi jumuseyo', 'annyeonghi jumusipsio'], 'annyeonghi + ju + museyo'),
      tr('Is the teacher here? (honoring)', ['선생님 계세요?', '선생님 계세요', '선생님은 계세요', '선생님 지금 계세요', '선생님은 지금 계세요', '선생님 계십니까', 'seonsaengnim gyeseyo', 'seonsaengnimeun gyeseyo', 'seonsaengnim jigeum gyeseyo'], 'seonsaengnim + gye + seyo'),
      {
        listen: {
          text: '할아버지께서 주무세요',
          ask: 'What is happening?',
          replies: ['Grandfather is eating', 'Grandfather is sleeping', 'Grandfather is leaving'],
          right: 1,
          why: '주무세요 is the honorific of 자다, to sleep. 께서 honors the subject: Grandfather is sleeping.',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! You can now honor the person you speak about. Next lesson: what to call people in the first place.' },
    ],
    recap: [
      '-(으)시- honors the person who does the action: 가세요, 읽으세요, 가셨어요, 가십니다. 께서 honors the subject.',
      'Special verbs: 드세요 (eat), 주무세요 (sleep), 계세요 (be somewhere), 말씀하세요 (speak). For “have,” use 있으세요.',
      'Special nouns: 성함 (name), 연세 (age), 댁 (home), 분 (person). When you give or meet, use 드리다 and 뵙다.',
      'Honor others, never yourself and never things: 커피 나오셨습니다 is a mistake.',
    ],
    words: [
      { term: '-(으)세요 (-(eu)seyo)', means: 'honorific polite ending', say: 'seh-yoh' },
      { term: '-(으)시- (-(eu)si-)', means: 'honorific marker', say: 'shee' },
      { term: '께서 (kkeseo)', means: 'honorific subject marker', say: 'kkeh-suh' },
      { term: '드세요 (deuseyo)', means: 'please eat; eats (honorific)', say: 'deu-seh-yoh' },
      { term: '계세요 (gyeseyo)', means: 'is there (honorific)', say: 'gyeh-seh-yoh' },
      { term: '주무세요 (jumuseyo)', means: 'sleeps (honorific)', say: 'joo-moo-seh-yoh' },
      { term: '말씀하세요 (malsseumhaseyo)', means: 'speaks (honorific)', say: 'mahl-sseum-hah-seh-yoh' },
      { term: '편찮으세요 (pyeonchaneuseyo)', means: 'is unwell (honorific)', say: 'pyuhn-chahn-eu-seh-yoh' },
      { term: '성함 (seongham)', means: 'name (honorific)', say: 'suhng-hahm' },
      { term: '연세 (yeonse)', means: 'age (honorific)', say: 'yuhn-seh' },
      { term: '댁 (daek)', means: 'home (honorific)', say: 'dehk' },
      { term: '드리다 (deurida)', means: 'to give (humble)', say: 'deu-ree-dah' },
      { term: '뵙다 (boepda)', means: 'to meet (humble)', say: 'bwep-ttah' },
    ],
    homework: {
      deed: 'Use honorific Korean with an elder, or write the scene',
      how: 'If you know a Korean speaker, say five honorific lines to them (드세요, 계세요, 주무세요, 도와 드릴게요, 성함이 어떻게 되세요?). If not, write a short dinner scene with a grandparent using all five, and read it aloud. Then underline each honorific in it.',
      link: 'https://talktomeinkorean.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kor302-3',
    title: 'What to call people: 씨, 님, 선배, 언니, 오빠, 형, 누나',
    minutes: 13,
    goals: [
      'Use 씨 and 님 with the right people',
      'Choose 선배, 언니, 오빠, 형 or 누나 by who you are and who they are',
      'Know why Korean avoids “you”',
    ],
    steps: [
      {
        say: '안녕하세요! Korean avoids the word “you.” Address must show rank, and a bare “you” shows none. So people use a name and title, or a family word.',
        board: {
          title: 'KOR 302 · What to call people',
          lines: [
            'Avoid “you”: use names and titles',
            'Name + 씨   peers and younger, politely',
            'Title + 님   teachers, bosses, customers',
            'Family words   close seniors',
          ],
        },
      },
      { say: '당신 means “you,” but it is for spouses, songs and arguments. 너 is a casual “you” for close friends. Otherwise: a name, a title, or nothing.' },
      {
        say: '씨 follows a name: 민지 씨. It is polite and is used among peers, or to someone younger. Avoid 씨 after a surname alone: 김 씨 can sound rude.',
        board: {
          title: '씨 · a polite name tag',
          lines: [
            '민지 씨   Minji (polite)',
            '김민지 씨   Kim Minji (full name, polite)',
            '✗ 김 씨   surname alone can sound rude',
            'Not for people clearly above you',
          ],
        },
      },
      {
        say: '님 is more respectful. It follows a title: 선생님, teacher; 사장님, boss or owner; 팀장님, team leader; 교수님, professor. Customers are 손님 or 고객님.',
        board: {
          title: '님 · for titles',
          lines: [
            '선생님   teacher',
            '교수님   professor',
            '사장님   boss, owner',
            '김 팀장님   Team Leader Kim',
            '손님 · 고객님   guest, customer',
          ],
        },
      },
      { say: 'With a superior, use title plus 님, not the name. Never add 씨 to a title: it is 사장님, not 사장씨. A shop owner is 사장님, and you will say it often.' },
      ph('민지 씨, 안녕하세요?', 'minji ssi, annyeonghaseyo?', 'min-jee ssee, ahn-nyuhng-hah-seh-yoh', 'Minji, hello'),
      ph('선생님, 감사합니다', 'seonsaengnim, gamsahamnida', 'suhn-saeng-neem, gahm-sah-hahm-nee-dah', 'Thank you, teacher'),
      sp('민지 씨, 안녕하세요?', 'minji ssi, annyeonghaseyo?', 'min-jee ssee, ahn-nyuhng-hah-seh-yoh', 'Minji, hello'),
      sp('선생님, 감사합니다', 'seonsaengnim, gamsahamnida', 'suhn-saeng-neem, gahm-sah-hahm-nee-dah', 'Thank you, teacher'),
      {
        say: 'At school, work and clubs, people who joined earlier are your 선배, seniors. Those who joined later are 후배, juniors. Call a senior 선배 or 선배님.',
        board: {
          title: '선배 · 후배',
          lines: [
            '선배   a senior (school, club, work)',
            '민수 선배   senior Minsu',
            '선배님   more respectful',
            '후배   a junior (not said to their face)',
            'To a junior: name + 씨, or the bare name',
          ],
        },
      },
      {
        say: 'Close seniors get family words. A man says 형 to an older man and 누나 to an older woman. A woman says 오빠 to an older man and 언니 to an older woman.',
        board: {
          title: 'Family words for close seniors',
          lines: [
            'Man says:   older male 형   older female 누나',
            'Woman says:   older male 오빠   older female 언니',
            '동생   a younger sibling (either)',
            'Used once you are close, not on first meeting',
          ],
        },
      },
      { say: 'Friends who are not relatives use these too. You start with 씨. Once you are close, and the older person is happy with it, you move to 형, 누나, 오빠 or 언니.' },
      { say: 'A simple rule when you are unsure: choose the more respectful word. Too much respect is a small slip, and too little is a big one.' },
      ph('언니, 이거 예뻐요', 'eonni, igeo yeppeoyo', 'uhn-nee, ee-guh yeh-ppuh-yoh', 'Unnie, this is pretty'),
      ph('형, 밥 먹었어요?', 'hyeong, bap meogeosseoyo?', 'hyuhng, bahp muh-guh-sseo-yoh', 'Hyung, have you eaten?'),
      sp('언니, 이거 예뻐요', 'eonni, igeo yeppeoyo', 'uhn-nee, ee-guh yeh-ppuh-yoh', 'Unnie, this is pretty'),
      {
        say: 'To call a friend or a younger person, add 아 after a consonant and 야 after a vowel: 지훈아, 민지야. 형, 누나, 오빠 and 언니 take no 아/야.',
        board: {
          title: 'Calling someone',
          lines: [
            '지훈아!   (name ends in a consonant)',
            '민지야!   (name ends in a vowel)',
            '형! 누나! 오빠! 언니!   (no 아/야)',
            '저기요!   excuse me (to a stranger)',
          ],
        },
      },
      { say: 'Get attention with 저기요, “excuse me.” Elderly strangers are 할머니 or 할아버지. Middle-aged ones are 아주머니 or 아저씨, which can sound blunt.' },
      {
        check: {
          ask: 'You work with a new colleague named 김민수 who is about your age. How do you call him politely?',
          replies: ['김 씨', '민수 씨', '당신'],
          right: 1,
          why: 'First name + 씨 is polite for a peer. Surname alone with 씨 can sound rude, and 당신 is not used to a colleague.',
        },
      },
      {
        check: {
          ask: 'Your team leader is Mr. Park. At work, what do you call him?',
          replies: ['박 씨', '박 팀장', '박 팀장님', '박 선배'],
          right: 2,
          why: 'Title + 님 shows respect to a superior: 박 팀장님. 씨 is not used with titles, and a bare title is not respectful enough to say to him.',
        },
      },
      {
        check: {
          ask: 'Who says 형, and to whom?',
          replies: ['A man to an older man', 'A woman to an older man', 'A man to an older woman'],
          right: 0,
          why: '형 is what a man calls an older man. A woman says 오빠, and a man says 누나 to an older woman.',
        },
      },
      {
        lab: {
          title: 'Name cards at the demonstration table',
          at: 0,
          intro: 'Come to the demonstration table. I have a stack of cards: each one a person you meet, and you choose what to call them.',
          steps: [
            {
              do: 'Turn over the first card: Jihoon, a classmate your age',
              ask: 'How do you call him politely?',
              replies: ['지훈 씨', '지훈 선생님', '당신'],
              right: 0,
              why: 'A peer gets the name with 씨: 지훈 씨. Once you are close friends, you may drop it and say 지훈아.',
            },
            {
              do: 'Second card: the owner of the café where you work',
              ask: 'What do you call her?',
              replies: ['사장씨', '너', '사장님'],
              right: 2,
              why: 'A boss or owner gets the title plus 님: 사장님. 씨 is never added to a title.',
            },
            {
              do: 'Third card: a close older friend. You are a woman',
              ask: 'What do you call her?',
              replies: ['누나', '오빠', '언니'],
              right: 2,
              why: 'A woman calls an older woman 언니. 누나 is what a man says, and 오빠 is for an older man.',
            },
            {
              do: 'Fourth card: the same older friend. You are a man',
              ask: 'Now what do you call her?',
              replies: ['누나', '언니', '형'],
              right: 0,
              why: 'A man calls an older woman 누나. 언니 is what a woman says, and 형 is for an older man.',
            },
            {
              do: 'Fifth card: someone who joined your club a year before you',
              ask: 'What do you call him?',
              replies: ['후배', '선배 or 선배님', '씨 alone'],
              right: 1,
              why: 'Someone who joined earlier is your 선배. 후배 is what he calls you, and 씨 alone is not a name tag.',
            },
          ],
          record: 'Write five real people in your life and what you would call each in Korean.',
          after: 'Names and titles say who stands where. Choose them carefully, and people will notice and warm to you.',
        },
      },
      tr('boss (calling the owner)', ['사장님', 'sajangnim'], 'sajang + nim'),
      tr('older sister (a woman says it)', ['언니', 'eonni'], 'eon + ni'),
      tr('Thank you, teacher', ['선생님, 감사합니다', '선생님 감사합니다', 'seonsaengnim, gamsahamnida', 'seonsaengnim gamsahamnida'], 'seonsaengnim + gamsahamnida'),
      {
        listen: {
          text: '사장님, 계산할게요',
          ask: 'Who is she probably talking to?',
          replies: ['A restaurant owner', 'Her younger brother', 'A close friend'],
          right: 0,
          why: '사장님 is the title for an owner, and 계산할게요 is “I will pay the bill.” She is paying at a restaurant.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write five real people in your life, and what you would call each in Korean (name, title or family word).',
          example: '민지 씨 (a coworker my age), 교수님 (my professor), 사장님 (the café owner), 선배 (a club senior), 언니 (a friend, if I were a woman).',
        },
      },
      { say: '잘했어요! You know who to call what. Next, the last piece: age, shared meals, pouring drinks, and the skill of 눈치.' },
    ],
    recap: [
      'Korean avoids “you.” Use a name, a title, or a family word. 당신 and 너 are not for everyday use with people you do not know well.',
      'Name + 씨 is polite for peers. Title + 님 is for teachers, bosses and customers: 선생님, 사장님. Never 김 씨 or 사장씨.',
      '선배 is a senior, and 후배 is a junior. Family words: a man says 형 and 누나, a woman says 오빠 and 언니.',
      'To call a friend or younger person, add 아 after a consonant and 야 after a vowel: 지훈아, 민지야.',
    ],
    words: [
      { term: '씨 (ssi)', means: 'Mr./Ms. after a name', say: 'ssee' },
      { term: '님 (nim)', means: 'respectful title ending', say: 'neem' },
      { term: '사장님 (sajangnim)', means: 'boss, owner', say: 'sah-jahng-neem' },
      { term: '교수님 (gyosunim)', means: 'professor', say: 'gyoh-soo-neem' },
      { term: '손님 (sonnim)', means: 'guest, customer', say: 'sohn-neem' },
      { term: '선배 (seonbae)', means: 'senior at school or work', say: 'suhn-beh' },
      { term: '후배 (hubae)', means: 'junior at school or work', say: 'hoo-beh' },
      { term: '언니 (eonni)', means: 'older sister (said by a woman)', say: 'uhn-nee' },
      { term: '오빠 (oppa)', means: 'older brother (said by a woman)', say: 'oh-ppah' },
      { term: '형 (hyeong)', means: 'older brother (said by a man)', say: 'hyuhng' },
      { term: '누나 (nuna)', means: 'older sister (said by a man)', say: 'noo-nah' },
      { term: '동생 (dongsaeng)', means: 'younger sibling', say: 'dohng-saeng' },
      { term: '저기요 (jeogiyo)', means: 'excuse me', say: 'juh-gee-yoh' },
    ],
    homework: {
      deed: 'Watch ten minutes of a Korean show and log every name',
      how: 'Watch ten minutes of a Korean drama or variety show with subtitles. Write down every name or title one person uses for another (씨, 님, 선배, 언니, 오빠, 형, 누나, a title) and guess who is older or higher. Check by watching a bit more.',
      link: 'https://talktomeinkorean.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kor302-4',
    title: 'Age and the table: who eats first, pouring drinks, 눈치',
    minutes: 14,
    goals: [
      'Ask and answer about age the Korean way, and say why it matters',
      'Follow the customs of a shared meal and of pouring drinks',
      'Explain 눈치 and use it',
    ],
    steps: [
      {
        say: '안녕하세요! Today ties the class together. Age sets your speech level, and the table is where respect is practiced. Here is how age and the meal work.',
        board: {
          title: 'KOR 302 · Age and the table',
          lines: [
            'Age: who speaks to whom, and how',
            'The meal: who starts, how to receive',
            'Drinks: pouring and receiving',
            '눈치: reading the room',
          ],
        },
      },
      {
        say: 'Koreans often ask your age soon after meeting, to choose the right level. 몇 살이에요? is “How old are you?” To someone older, 나이가 어떻게 되세요?',
        board: {
          title: 'Asking about age',
          lines: [
            '몇 살이에요?   How old are you?',
            '나이가 어떻게 되세요?   (to an elder)',
            '몇 년생이에요?   What year were you born?',
            '저는 95년생이에요.   I was born in 1995.',
            '동갑이에요   We are the same age',
          ],
        },
      },
      { say: 'Tradition made a baby one at birth, plus a year each New Year’s Day. Since 2023 the law counts age the usual way, but birth years still matter.' },
      ph('몇 살이에요?', 'myeot sarieyo', 'myuht ssah-ree-eh-yoh', 'How old are you?'),
      ph('몇 년생이에요?', 'myeot nyeonsaengieyo', 'myuhn nyuhn-saeng-ee-eh-yoh', 'What year were you born?'),
      sp('몇 년생이에요?', 'myeot nyeonsaengieyo', 'myuhn nyuhn-saeng-ee-eh-yoh', 'What year were you born?'),
      {
        say: 'Now the table. The eldest person lifts the spoon first, and everyone else waits. As the meal begins, say 잘 먹겠습니다, and when you finish, 잘 먹었습니다.',
        board: {
          title: 'Meal phrases',
          lines: [
            '잘 먹겠습니다   before eating (thank you)',
            '잘 먹었습니다   after eating (thank you)',
            '맛있게 드세요   enjoy your meal',
            '많이 드세요   please eat plenty',
            '수저   spoon and chopsticks',
          ],
        },
      },
      ph('잘 먹겠습니다', 'jal meokgesseumnida', 'jahl muhk-kkeh-sseum-nee-dah', 'I will eat well (thank you for the meal)'),
      ph('잘 먹었습니다', 'jal meogeosseumnida', 'jahl muh-guh-sseum-nee-dah', 'I ate well (thank you for the meal)'),
      ph('맛있게 드세요', 'masitge deuseyo', 'mah-sit-kkeh deu-seh-yoh', 'Enjoy your meal'),
      sp('잘 먹겠습니다', 'jal meokgesseumnida', 'jahl muhk-kkeh-sseum-nee-dah', 'Thank you for the meal'),
      sp('맛있게 드세요', 'masitge deuseyo', 'mah-sit-kkeh deu-seh-yoh', 'Enjoy your meal'),
      {
        say: 'The spoon is for rice and soup, and chopsticks are for side dishes. The rice bowl stays down. Chopsticks stood in rice look like funeral incense.',
        board: {
          title: 'At the table',
          lines: [
            'Wait for the eldest to lift the spoon',
            'Spoon: rice and soup · chopsticks: side dishes',
            'Rice bowl stays on the table',
            'No upright chopsticks in the rice',
            'Take a dish with both hands from an elder',
          ],
        },
      },
      { say: 'Meals are shared. Side dishes sit in the middle, and everyone eats from them. Take small amounts, and offer a good piece to an elder.' },
      { say: 'Paying has manners too. The older or higher-ranked person often pays, and you say thank you and offer next time: 다음에는 제가 살게요, “Next time I’ll treat.”' },
      {
        say: 'Drinks. To pour for an elder, hold the bottle in your right hand, your left hand at your right forearm, or use both hands. Receive a cup with two.',
        board: {
          title: 'Pouring and receiving',
          lines: [
            '제가 따라 드릴게요   I’ll pour for you',
            '한 잔 받으세요   please take a cup',
            'Pour with both hands, receive with both',
            'Elders: turn your head slightly to drink',
            '건배!   cheers',
          ],
        },
      },
      { say: 'Do not fill your own glass. Others pour yours. And you are free to say 저는 술을 안 마셔요, “I don’t drink.” Water or soda works.' },
      sp('건배!', 'geonbae', 'guhn-beh', 'Cheers!'),
      {
        say: '눈치 is the last piece. Literally “eye measure,” it is the skill of reading a room. 눈치가 빠르다 is quick at reading; 눈치가 없다 is missing the signals.',
        board: {
          title: '눈치 · reading the room',
          lines: [
            '눈치가 빠르다   quick to notice',
            '눈치가 없다   misses the signals',
            '눈치를 보다   watch how others react',
            'Notice: an empty glass, a waiting spoon',
          ],
        },
      },
      { say: 'An example: the eldest person’s glass is almost empty, so you offer to pour before being asked. Nobody told you. You saw it, and you acted.' },
      {
        check: {
          ask: 'Why do Koreans often ask your age soon after meeting?',
          replies: ['To check if you can drive', 'To choose the right speech level and words', 'To set a price'],
          right: 1,
          why: 'Age helps decide which level and which words to use. Asking early is how people settle it.',
        },
      },
      {
        check: {
          ask: '눈치가 없다 describes someone who…',
          replies: ['Has bad eyesight', 'Is very generous', 'Misses the signals in the room'],
          right: 2,
          why: '눈치 is the skill of reading a room, so 눈치가 없다 means the person misses the unspoken signals.',
        },
      },
      {
        check: {
          ask: 'A friend pours you a drink, but you do not drink alcohol. What is a polite way to handle it?',
          replies: ['Say you don’t drink, like 저는 술을 안 마셔요, and ask for water or soda', 'Take the glass and hide it', 'Refuse loudly'],
          right: 0,
          why: 'People can say politely that they do not drink and take water or soda instead. Pouring and cheers are about respect, not alcohol.',
        },
      },
      {
        lab: {
          title: 'Dinner with Grandmother Bok',
          at: 1,
          intro: 'Come to the dinner table. Grandmother Bok presides, the food is steaming, and every habit you have learned is about to count.',
          steps: [
            {
              do: 'Sit down; the soup is steaming',
              ask: 'What do you do first?',
              replies: ['Start with the soup', 'Wait for the eldest to lift the spoon', 'Pick up the rice bowl'],
              right: 1,
              why: 'The eldest lifts the spoon first. Everyone else waits, even when the food is hot.',
            },
            {
              do: 'Bok lifts her spoon: 먹어요!',
              ask: 'What do you say?',
              replies: ['잘 먹겠습니다', '잘 먹었습니다', '건배'],
              right: 0,
              why: '잘 먹겠습니다 is said before eating. 잘 먹었습니다 is for when the meal is over.',
            },
            {
              do: 'Reach for the rice and the soup',
              ask: 'What do you use?',
              replies: ['Chopsticks for both', 'Your fingers', 'The spoon'],
              right: 2,
              why: 'The spoon is for rice and soup, and chopsticks for the side dishes. The rice bowl stays on the table.',
            },
            {
              do: 'You put your chopsticks down for a moment',
              ask: 'Which is a mistake?',
              replies: ['Resting them on the table', 'Standing them upright in the rice', 'Taking a side dish with them'],
              right: 1,
              why: 'Chopsticks upright in rice look like incense at a funeral. Rest them on the table instead.',
            },
            {
              do: 'Bok’s cup is almost empty',
              ask: 'What do you do? (눈치)',
              replies: ['Wait until she asks', 'Pour your own cup first', 'Offer: 제가 따라 드릴게요, with both hands'],
              right: 2,
              why: 'Noticing her cup and offering is 눈치. Pour with both hands and let her receive it. Someone else will pour yours.',
            },
            {
              do: 'The meal is over',
              ask: 'What do you say?',
              replies: ['잘 먹었습니다', '잘 먹겠습니다', '반갑습니다'],
              right: 0,
              why: '잘 먹었습니다 thanks the cook at the end of the meal. Bok beams: 많이 먹었어요?',
            },
          ],
          record: 'Write the meal customs you will remember and which ones differ from your own table.',
          after: 'Wait, thank, pour, notice. Do these four, and your hosts will feel your respect even when your Korean is simple.',
        },
      },
      tr('Thank you for the meal (before eating)', ['잘 먹겠습니다', '잘 먹겠어요', 'jal meokgesseumnida', 'jal meokgetseumnida'], 'jal + meok + gesseumnida'),
      tr('Enjoy your meal', ['맛있게 드세요', '맛있게 드십시오', 'masitge deuseyo', 'masitge deusipsio'], 'masitge + deu + seyo'),
      tr('How old are you?', ['몇 살이에요', '몇 살이에요?', '몇 살이세요', '나이가 어떻게 되세요', 'myeot sarieyo', 'myeot saliseyo', 'naiga eotteoke doeseyo'], 'myeot + sal + ieyo'),
      {
        listen: {
          text: '몇 년생이에요?',
          ask: 'What is she asking?',
          replies: ['What time it is', 'How many people are there', 'What year you were born'],
          right: 2,
          why: '몇 년생 is “born in what year.” Koreans often compare birth years to find who is older.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Imagine a Korean family dinner. Write what you would do in order: sit, wait, say, eat, pour, finish.',
          example: 'Wait for the eldest to lift the spoon. Say 잘 먹겠습니다. Use the spoon for rice. Pour for the eldest with two hands. Say 잘 먹었습니다.',
        },
      },
      { say: '정말 잘했어요! You can now speak, honor, address and dine with respect. That is real Korean conversation and culture.' },
    ],
    recap: [
      'Koreans ask age to pick the right level: 몇 살이에요? 몇 년생이에요? 동갑 means the same age.',
      'At the table: the eldest lifts the spoon first. Say 잘 먹겠습니다 before eating and 잘 먹었습니다 after.',
      'Pour for elders with both hands and receive with both. Do not fill your own cup. 건배 is cheers.',
      '눈치 is reading the room. 눈치가 빠르다 is quick at it, 눈치가 없다 misses the signals.',
    ],
    words: [
      { term: '몇 살 (myeot sal)', means: 'how old', say: 'myuht ssahl' },
      { term: '나이 (nai)', means: 'age', say: 'nah-ee' },
      { term: '몇 년생 (myeot nyeonsaeng)', means: 'born in what year', say: 'myuhn nyuhn-saeng' },
      { term: '동갑 (donggap)', means: 'the same age', say: 'dohng-gahp' },
      { term: '잘 먹겠습니다 (jal meokgesseumnida)', means: 'thank you for the meal (before)', say: 'jahl muhk-kkeh-sseum-nee-dah' },
      { term: '잘 먹었습니다 (jal meogeosseumnida)', means: 'thank you for the meal (after)', say: 'jahl muh-guh-sseum-nee-dah' },
      { term: '맛있게 드세요 (masitge deuseyo)', means: 'enjoy your meal', say: 'mah-sit-kkeh deu-seh-yoh' },
      { term: '수저 (sujeo)', means: 'spoon and chopsticks', say: 'soo-juh' },
      { term: '따라 드릴게요 (ttara deurilgeyo)', means: 'I’ll pour for you', say: 'ttah-rah deu-reel-geh-yoh' },
      { term: '한 잔 (han jan)', means: 'a cup, a glass', say: 'hahn jahn' },
      { term: '건배 (geonbae)', means: 'cheers', say: 'guhn-beh' },
      { term: '두 손으로 (du soneuro)', means: 'with both hands', say: 'doo soh-neu-roh' },
      { term: '눈치 (nunchi)', means: 'reading the room, tact', say: 'noon-chee' },
    ],
    homework: {
      deed: 'Share a meal the Korean way, or rehearse it with someone',
      how: 'At your next meal with family or friends, play the Korean way for ten minutes: let the oldest person start, say 잘 먹겠습니다 and 잘 먹었습니다, pour a drink for someone older with both hands, and notice one thing you would not have noticed before (눈치). Afterwards, write what felt different.',
      link: 'https://talktomeinkorean.com/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which sentence is in the formal style (-ㅂ니다)?',
    replies: ['학생이야', '학생이에요', '학생입니다', '학생이었어'],
    right: 2,
    why: '입니다 is the formal form of 이다. 이에요 is polite and 이야 is casual.',
  },
  {
    ask: 'With a close friend your own age, which is natural for “Did you eat?”',
    replies: ['식사하셨습니까?', '진지 잡수셨어요?', '밥 드셨어요?', '밥 먹었어?'],
    right: 3,
    why: '밥 먹었어? drops the 요 and is 반말, natural between close friends. The others are formal or honorific.',
  },
  {
    ask: 'Your grandmother is sleeping. Which uses the special honorific verb for sleeping?',
    replies: ['자요', '자세요', '잡니다', '주무세요'],
    right: 3,
    why: '주무시다 is the special honorific verb for sleeping: 주무세요. 자세요 only adds -(으)세요 to 자다, and 자요 and 잡니다 do not honor her.',
  },
  {
    ask: 'You ask if the teacher is in his office. Which is right? 선생님 ___?',
    replies: ['계세요', '있어요', '있으세요', '주무세요'],
    right: 0,
    why: 'A respected person being somewhere takes 계세요. 있으세요 is for “have,” and 있어요 does not honor him.',
  },
  {
    ask: 'You hand a gift to your professor. Which is right? 제가 ___.',
    replies: ['줄게요', '드세요', '드릴게요', '주세요'],
    right: 2,
    why: '드리다 is the humble “give,” used when you give to a respected person: 제가 드릴게요.',
  },
  {
    ask: 'Which sentence wrongly honors an object?',
    replies: ['할아버지께서 오셨어요', '커피 나오셨습니다', '선생님은 책을 읽으세요', '사장님이 가세요'],
    right: 1,
    why: 'Coffee is a thing, not a person. -(으)시- is only for people you respect.',
  },
  {
    ask: 'You are a man. What do you call your close friend’s older sister?',
    replies: ['형', '언니', '누나', '오빠'],
    right: 2,
    why: 'A man calls an older woman 누나. 언니 is for women, and 형 and 오빠 are for older men.',
  },
  {
    ask: 'Your team leader is Mr. Park. At work, how do you address him?',
    replies: ['박 팀장님', '박 씨', '박 팀장', '박 선배'],
    right: 0,
    why: 'Title + 님 shows respect to a superior: 박 팀장님. 씨 is not used with titles, and a bare title is not respectful enough to say to him.',
  },
  {
    ask: 'The oldest person at dinner has lifted her spoon. What do you say before you eat?',
    replies: ['잘 먹었습니다', '잘 먹겠습니다', '건배', '안녕히 계세요'],
    right: 1,
    why: '잘 먹겠습니다 is said before eating, and 잘 먹었습니다 after the meal.',
  },
  {
    ask: 'Someone’s glass is almost empty and nobody has said anything. What does 눈치 tell you to do?',
    replies: ['Notice it and offer to pour, with both hands', 'Wait until they ask', 'Pour your own glass first', 'Stay silent so you do not embarrass them'],
    right: 0,
    why: '눈치 is the skill of noticing unspoken signals. Offering to pour before being asked shows it.',
  },
];
