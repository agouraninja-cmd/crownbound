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

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'kor302-5',
    title: 'One story, three levels: switching cleanly',
    minutes: 14,
    goals: [
      'Retell a short story in formal, polite and casual speech',
      'Catch a message that mixes levels',
      'Check every ending with a three-point test',
    ],
    steps: [
      {
        say: '안녕하세요! Unit 2 is practice. You know the three levels. Now you use them on real sentences until switching is quick and clean.',
        board: {
          title: 'KOR 302 · Practice: switching levels',
          lines: [
            'A worked example: one story, three levels',
            'Then you convert one, then one alone',
            'The slips people really make',
            'A three-point check for your own work',
          ],
        },
      },
      {
        say: 'Here is a short story in the polite style you use every day. Three sentences, all in the past: 만났어요, 먹었어요, 맛있었어요.',
        board: {
          title: 'Worked example · polite',
          lines: [
            '어제 친구를 만났어요.',
            '같이 밥을 먹었어요.',
            '정말 맛있었어요.',
            'I met a friend yesterday. We ate. It was great.',
          ],
        },
      },
      { say: 'For a formal report, change only the ending: -았어요 becomes -았습니다. 만났습니다, 먹었습니다, 맛있었습니다. Nothing else moves.' },
      { say: 'For a close friend, drop the 요: 만났어, 먹었어, 맛있었어. Casual speech also drops particles often, and 정말 often becomes 진짜.' },
      {
        say: 'Side by side, the pattern is plain. The past marker 았/었 stays the same at every level. Only the last piece changes.',
        board: {
          title: 'The past at three levels',
          lines: [
            '만났습니다   만났어요   만났어',
            '먹었습니다   먹었어요   먹었어',
            '했습니다   했어요   했어',
            '학생이었습니다   학생이었어요   학생이었어',
            '갔습니까?   갔어요?   갔어?',
          ],
        },
      },
      ph('어제 친구를 만났습니다', 'eoje chingureul mannasseumnida', 'uh-jeh cheen-goo-reul mahn-nah-sseum-nee-dah', 'I met a friend yesterday (formal)'),
      ph('어제 친구 만났어', 'eoje chingu mannasseo', 'uh-jeh cheen-goo mahn-nah-ssuh', 'I met a friend yesterday (casual)'),
      ph('진짜 맛있었어', 'jinjja masisseosseo', 'jeen-jjah mah-shee-ssuh-ssuh', 'It was really good (casual)'),
      ph('주말에 뭐 했어요?', 'jumare mwo haesseoyo', 'joo-mah-reh mwuh heh-ssuh-yoh', 'What did you do on the weekend?'),
      sp('어제 친구를 만났습니다', 'eoje chingureul mannasseumnida', 'uh-jeh cheen-goo-reul mahn-nah-sseum-nee-dah', 'I met a friend yesterday (formal)'),
      sp('진짜 맛있었어', 'jinjja masisseosseo', 'jeen-jjah mah-shee-ssuh-ssuh', 'It was really good (casual)'),
      sp('주말에 뭐 했어요?', 'jumare mwo haesseoyo', 'joo-mah-reh mwuh heh-ssuh-yoh', 'What did you do on the weekend?'),
      {
        say: 'Now the slips. The most common one is mixing levels in one message: polite in the first line, casual in the second. Koreans notice it at once.',
        board: {
          title: 'Slips people really make',
          lines: [
            '✗ 내일 갈게요. 자료 보낼게.   (polite, then casual)',
            '✗ 저 지금 가.   (저 is polite; 반말 uses 나)',
            '✗ 갑니다?   (the formal question is 갑니까?)',
            '✗ 친구이야   (after a vowel it is 친구야)',
          ],
        },
      },
      { say: 'The second slip is the pronoun. 저 and 제가 go with polite and formal endings. 나 and 내가 go with 반말. Match them, or the sentence sounds odd.' },
      { say: 'A third: a formal question ends in -ㅂ니까 or -습니까, not in -ㅂ니다 with a rising voice. 시간 있습니까? is right in a formal setting.' },
      { say: 'Levels can switch back, too. Two coworkers who are close friends often speak polite Korean to each other in a meeting, and 반말 at lunch.' },
      {
        say: 'Before you send or say anything that matters, run a three-point check. It takes ten seconds and catches nearly every slip.',
        board: {
          title: 'Your three-point check',
          lines: [
            '1. Who is listening? Pick ONE level',
            '2. Read every ending: do they all match?',
            '3. Does the pronoun match? 저/제가 or 나/내가',
          ],
        },
      },
      {
        check: {
          ask: 'A new coworker texts: 내일 회의 있어요. 자료 가져와. What is wrong?',
          replies: ['Nothing, it is fine', 'It mixes polite and casual in one message', 'It is all too formal'],
          right: 1,
          why: '있어요 is polite, but 가져와 has no 요: it is 반말. A message to a new coworker should keep one level: 가져와요 or 가져오세요.',
        },
      },
      {
        check: {
          ask: 'Which casual sentence is right?',
          replies: ['저 학생이야', '나 학생이야', '나 학생이에요'],
          right: 1,
          why: '반말 pairs with 나: 나 학생이야. 저 belongs with polite endings, and 학생이에요 is polite, not casual.',
        },
      },
      {
        lab: {
          title: 'Fix the speech bubbles',
          at: 2,
          intro: 'Come to the comics shelf. A fan has written her own webtoon page, and some of the speech bubbles slip. Help her fix them.',
          steps: [
            {
              do: 'Panel one: a junior says to his senior, 선배, 밥 먹었어?',
              ask: 'What is the problem?',
              replies: ['Nothing: juniors use 반말', 'He uses 반말 to a senior who has not offered it', 'He should say 후배'],
              right: 1,
              why: 'A junior speaks politely to a 선배 unless the senior has offered 반말. The fix: 선배, 밥 먹었어요?',
            },
            {
              do: 'Panel two: a manager reports to the board, 매출이 올랐어',
              ask: 'Which ending fits a report to a board?',
              replies: ['올랐습니다', '올랐어', '올라'],
              right: 0,
              why: 'A report to a board is formal: 매출이 올랐습니다, “Sales went up.” 올랐어 is casual.',
            },
            {
              do: 'Panel three: two old friends, 오랜만이에요. 잘 지냈어?',
              ask: 'How would you fix it?',
              replies: ['Make both formal', 'Make both casual: 오랜만이야. 잘 지냈어?', 'Leave it as it is'],
              right: 1,
              why: 'Old friends use 반말, and the first line slipped into polite. Keep one level: 오랜만이야. 잘 지냈어?',
            },
            { do: 'Read the fixed page aloud', see: 'Each speaker now keeps one level. The junior is polite, the manager formal, the friends casual. The page reads smoothly, and the fan grins: 고마워!' },
          ],
          record: 'Write one bubble that mixed levels, and your fixed version.',
          after: 'You fixed three bubbles by asking one question each time: who is listening?',
        },
      },
      { say: 'Now one on your own. Turn 주말에 뭐 했어요? into formal and casual in your head: 주말에 무엇을 하셨습니까? and 주말에 뭐 했어?' },
      { say: 'Notice that the formal question to an elder also took 시. The levels and the honorific work together, and that is next lesson.' },
      tr('I met a friend yesterday. (formal)', ['어제 친구를 만났습니다', '어제 친구를 만났습니다.', '저는 어제 친구를 만났습니다', 'eoje chingureul mannasseumnida', 'eoje chingureul mannatseumnida', 'jeoneun eoje chingureul mannasseumnida'], 'eoje + chingureul + mannat + seumnida'),
      tr('It was really good. (casual)', ['진짜 맛있었어', '정말 맛있었어', '진짜 좋았어', '정말 좋았어', 'jinjja masisseosseo', 'jeongmal masisseosseo', 'jinjja joasseo', 'jeongmal joasseo'], 'jinjja + … + sseo, with no yo'),
      {
        listen: {
          text: '주말에 뭐 했어?',
          ask: 'What is she asking, and at which level?',
          replies: ['What did you do on the weekend? (casual)', 'What will you do this weekend? (polite)', 'What did you eat? (formal)'],
          right: 0,
          why: '했어 is the past of 하다 with no 요, so it is 반말. 주말에 is “on the weekend.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write three sentences about your own yesterday in all three levels, then circle each ending.',
          example: '어제 공원에 갔습니다 / 갔어요 / 갔어. 커피를 마셨습니다 / 마셨어요 / 마셨어.',
        },
      },
      { say: '잘했어요! Next time, honorific sentences in the past and the future, and the slips even Koreans make with them.' },
    ],
    recap: [
      'To change level, change only the final ending: 만났습니다, 만났어요, 만났어. The past marker 았/었 stays.',
      'Keep one level per person in one message. Mixing 갈게요 and 보낼게 is the slip Koreans notice first.',
      'Match the pronoun: 저/제가 with polite and formal, 나/내가 with 반말. A formal question ends in -ㅂ니까/-습니까.',
      'The three-point check: who is listening, do all endings match, does the pronoun match.',
    ],
    words: [
      { term: '만났습니다 (mannasseumnida)', means: 'met (formal)', say: 'mahn-nah-sseum-nee-dah' },
      { term: '만났어 (mannasseo)', means: 'met (casual)', say: 'mahn-nah-ssuh' },
      { term: '진짜 (jinjja)', means: 'really (casual)', say: 'jeen-jjah' },
      { term: '정말 (jeongmal)', means: 'really, truly', say: 'juhng-mahl' },
      { term: '주말 (jumal)', means: 'weekend', say: 'joo-mahl' },
      { term: '오랜만이에요 (oraenmanieyo)', means: 'long time no see', say: 'oh-rehn-mah-nee-eh-yoh' },
      { term: '잘 지냈어요? (jal jinaesseoyo)', means: 'have you been well?', say: 'jahl jee-neh-ssuh-yoh' },
      { term: '매출 (maechul)', means: 'sales, revenue', say: 'meh-chool' },
      { term: '회의 (hoeui)', means: 'meeting', say: 'hweh-ee' },
    ],
    homework: {
      deed: 'Retell your weekend in three levels and record all three',
      how: '1. Write five sentences about your last weekend in polite Korean. 2. Rewrite them formal (-았습니다) and casual (drop 요, 저 → 나). 3. Run the three-point check on each version and fix any slip. 4. Record yourself reading all three on your phone, about one minute. 5. Keep the page and the recording in a folder named kor-levels.',
      link: 'https://korean.dict.naver.com/koendict/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'kor302-6',
    title: 'Honorific sentences: past, future and the usual slips',
    minutes: 14,
    goals: [
      'Put -(으)시- into the past, the future and formal commands',
      'Use the humble verbs 여쭤보다, 말씀드리다 and 모시다',
      'Catch the four honorific slips learners make most',
    ],
    steps: [
      {
        say: '안녕하세요! Today the honorific grows. You will use -(으)시- in the past and the future, and learn to catch the slips before anyone hears them.',
        board: {
          title: 'KOR 302 · Practice: honorific sentences',
          lines: [
            'Past: -(으)셨어요   ·   Future: -(으)실 거예요',
            'Formal: -(으)십니다, -(으)십시오',
            'Humble: 여쭤보다, 말씀드리다, 모시다',
            'Four slips to catch',
          ],
        },
      },
      {
        say: 'Worked example. Your teacher went home early yesterday. Put 시 inside the past: 가 + 시 + 었어요 becomes 가셨어요. 선생님께서 일찍 가셨어요.',
        board: {
          title: '-(으)시- in every tense',
          lines: [
            'Now:   가세요   ·   읽으세요',
            'Past:   가셨어요   ·   읽으셨어요',
            'Future:   가실 거예요   ·   읽으실 거예요',
            'Formal:   가십니다   ·   가십니까?',
            'Formal request:   앉으십시오   ·   들어오십시오',
          ],
        },
      },
      { say: 'Special verbs keep their own shape in every tense: 드셨어요, 주무셨어요, 계셨어요, 말씀하셨어요. Never 먹으셨어요 for an elder: use 드셨어요.' },
      { say: 'Your turn in your head: Grandfather will come tomorrow. 오다 → 오실 거예요. 할아버지께서 내일 오실 거예요. Say it once aloud.' },
      {
        say: 'Now the humble side. When you ask, speak to or take a respected person, the verb lowers you. These are common at work and with elders.',
        board: {
          title: 'Humble verbs: what I do for them',
          lines: [
            '묻다 → 여쭤보다   제가 여쭤볼게요   (ask)',
            '말하다 → 말씀드리다   말씀드릴게요   (tell)',
            '데려가다 → 모시고 가다   (take someone)',
            '주다 → 드리다   ·   만나다 → 뵙다',
            '에게 → 께   할머니께 드렸어요',
          ],
        },
      },
      { say: '께 is the honorific “to.” 친구에게 줬어요, but 할머니께 드렸어요. Honor the receiver with 께, and lower yourself with 드리다.' },
      ph('할아버지께서 내일 오실 거예요', 'harabeojikkeseo naeil osil geoyeyo', 'hah-rah-buh-jee-kkeh-suh neh-eel oh-sheel guh-yeh-yoh', 'Grandfather will come tomorrow'),
      ph('식사하셨어요?', 'siksahasyeosseoyo', 'sheek-sah-hah-shuh-ssuh-yoh', 'Have you eaten? (to an elder)'),
      ph('하나 여쭤봐도 될까요?', 'hana yeojjwobwado doelkkayo', 'hah-nah yuh-jjwuh-bwah-doh dwel-kkah-yoh', 'May I ask you something?'),
      ph('제가 말씀드릴게요', 'jega malsseumdeurilgeyo', 'jeh-gah mahl-sseum-deu-reel-geh-yoh', 'I will tell you (humble)'),
      sp('식사하셨어요?', 'siksahasyeosseoyo', 'sheek-sah-hah-shuh-ssuh-yoh', 'Have you eaten? (to an elder)'),
      sp('하나 여쭤봐도 될까요?', 'hana yeojjwobwado doelkkayo', 'hah-nah yuh-jjwuh-bwah-doh dwel-kkah-yoh', 'May I ask you something?'),
      sp('할아버지께서 내일 오실 거예요', 'harabeojikkeseo naeil osil geoyeyo', 'hah-rah-buh-jee-kkeh-suh neh-eel oh-sheel guh-yeh-yoh', 'Grandfather will come tomorrow'),
      {
        say: 'Now the four slips. Learn to see them on a page, and you will stop saying them out loud.',
        board: {
          title: 'Four honorific slips',
          lines: [
            '✗ 제가 가실게요   → 제가 갈게요   (never honor yourself)',
            '✗ 시간 계세요?   → 시간 있으세요?   (have = 있으세요)',
            '✗ 할머니가 먹으셨어요   → 드셨어요',
            '✗ 할머니에게 줬어요   → 할머니께 드렸어요',
          ],
        },
      },
      { say: 'A fifth slip is honoring the listener but not the subject. Telling your boss about your little brother, you say 동생이 왔어요, with no 시.' },
      { say: 'Self-check: for each verb, ask who does it. Someone you respect gets 시. You and people below you do not. When you act for them, go humble.' },
      { say: 'One more on your own: your boss asked about the report. 묻다 becomes 물으셨어요, and 물어보셨어요 is just as common. Both honor her.' },
      { say: 'Watch the polite word for a meal, too. 밥 becomes 식사 with elders: 식사하셨어요? is how you ask a respected person if they have eaten.' },
      { say: 'Commands get softer as they rise. 앉아 to a friend, 앉으세요 to most people, and 앉으십시오 in a formal hall or a written sign.' },
      {
        check: {
          ask: 'Your grandmother ate breakfast. Which sentence is right?',
          replies: ['할머니께서 아침을 드셨어요', '할머니께서 아침을 먹으셨어요', '할머니가 아침을 먹었어'],
          right: 0,
          why: '먹다 has its own honorific, 드시다, and the past is 드셨어요. 먹으셨어요 is a learner’s slip, and 먹었어 does not honor her.',
        },
      },
      {
        check: {
          ask: 'You want to ask your professor a question. Which is best?',
          replies: ['하나 물어볼게', '하나 여쭤봐도 될까요?', '하나 물어보세요'],
          right: 1,
          why: '여쭤보다 is the humble “ask,” used when you ask someone you respect. 물어볼게 is casual, and 물어보세요 tells HIM to ask.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between -(으)시- and a humble verb like 드리다, with one example of each.',
          look: ['honor', 'respect', 'humble', 'myself', 'action'],
          model: '-(으)시- honors the respected person who does the action: 할머니께서 드셨어요. A humble verb lowers me when I act for them: 제가 드릴게요. I never put 시 on my own actions.',
        },
      },
      tr('Grandfather will come tomorrow. (honoring him)', ['할아버지께서 내일 오실 거예요', '할아버지가 내일 오실 거예요', '할아버지께서 내일 오세요', 'harabeojikkeseo naeil osil geoyeyo', 'harabeojiga naeil osil geoyeyo', 'harabeojikkeseo naeil oseyo'], 'harabeojikkeseo + naeil + o-sil …'),
      tr('May I ask you something? (humble)', ['하나 여쭤봐도 될까요?', '하나 여쭤봐도 돼요?', '여쭤봐도 될까요?', '하나 여쭤볼게요', 'hana yeojjwobwado doelkkayo', 'yeojjwobwado doelkkayo', 'hana yeojjwobwado dwaeyo'], 'hana + yeojjwo + bwado …'),
      {
        listen: {
          text: '선생님께서 벌써 가셨어요',
          ask: 'What happened?',
          replies: ['The teacher is coming soon', 'The teacher has already left', 'The teacher is asleep'],
          right: 1,
          why: '가셨어요 is 가다 with 시 in the past: he left. 벌써 means “already.”',
        },
      },
      { pause: PAUSE },
      { say: '잘했어요! Next lesson takes names and titles out into real places: a restaurant, an office and a chat app.' },
    ],
    recap: [
      '-(으)시- works in every tense: 가셨어요, 가실 거예요, 가십니다. Special verbs keep their shape: 드셨어요, 주무셨어요.',
      'Humble verbs lower you when you act for someone: 여쭤보다, 말씀드리다, 모시다, 드리다, 뵙다. 께 is the honorific “to.”',
      'Never honor yourself or things. For “have,” say 있으세요, not 계세요.',
      'Self-check each verb: who does it? Respected person, add 시. Me acting for them, go humble.',
    ],
    words: [
      { term: '-(으)셨어요 (-(eu)syeosseoyo)', means: 'honorific past ending', say: 'shuh-ssuh-yoh' },
      { term: '-(으)실 거예요 (-(eu)sil geoyeyo)', means: 'honorific future ending', say: 'sheel guh-yeh-yoh' },
      { term: '-(으)십시오 (-(eu)sipsio)', means: 'formal polite request', say: 'sheep-shee-oh' },
      { term: '여쭤보다 (yeojjwoboda)', means: 'to ask (humble)', say: 'yuh-jjwuh-boh-dah' },
      { term: '말씀드리다 (malsseumdeurida)', means: 'to tell (humble)', say: 'mahl-sseum-deu-ree-dah' },
      { term: '모시다 (mosida)', means: 'to take, to accompany (humble)', say: 'moh-shee-dah' },
      { term: '께 (kke)', means: 'to (honorific of 에게)', say: 'kkeh' },
      { term: '식사 (siksa)', means: 'a meal (polite word)', say: 'sheek-sah' },
      { term: '벌써 (beolsseo)', means: 'already', say: 'buhl-ssuh' },
    ],
    homework: {
      deed: 'Write and record ten honorific sentences about a respected person',
      how: '1. Pick a real person you respect: a grandparent, a teacher, a boss. 2. Write ten Korean sentences about what they did, do and will do, using -(으)셨어요, -(으)세요 and -(으)실 거예요, and at least two special verbs. 3. Add three sentences of what YOU do for them with 드리다, 여쭤보다 or 말씀드리다. 4. Mark each verb: who does it? 5. Record all thirteen on your phone.',
      link: 'https://korean.dict.naver.com/koendict/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'kor302-7',
    title: 'Calling people in real places: shops, offices, chat',
    minutes: 14,
    goals: [
      'Call staff, owners and strangers the right thing in a restaurant or shop',
      'Use office ranks with 님, and introduce yourself without one',
      'Address people online and in group chats',
    ],
    steps: [
      {
        say: '안녕하세요! You know 씨, 님 and the family words. Today you take them out of the classroom: into a restaurant, an office and a group chat.',
        board: {
          title: 'KOR 302 · Practice: names in real places',
          lines: [
            'The restaurant: 저기요, 사장님, 이모',
            'The office: rank + 님',
            'Yourself: no 님, no 씨',
            'Online: nickname + 님',
          ],
        },
      },
      {
        say: 'Worked example: a busy Korean restaurant. You want the server. 저기요! or 여기요! is the normal way to call over. Nobody finds it rude.',
        board: {
          title: 'At a restaurant',
          lines: [
            '저기요! / 여기요!   excuse me (to call staff)',
            '사장님   the owner (or the person in charge)',
            '이모   a warm, casual call to an older server',
            '손님   what the staff call you',
          ],
        },
      },
      { say: 'Many diners call an older woman serving them 이모, literally “aunt.” It is warm and common, but casual. 저기요 is safe with anyone.' },
      { say: 'Your turn: you are paying. 사장님, 계산해 주세요. And for a friend’s mother at her home: 어머님. A friend’s father is 아버님.' },
      {
        say: 'The office has ranks, and the rank is the name. Add 님 and use it instead of “you.” Here is a common ladder, lowest first.',
        board: {
          title: 'A common office ladder',
          lines: [
            '사원   staff   ·   대리   assistant manager',
            '과장   manager   ·   차장   deputy head',
            '부장   department head',
            '김 과장님   ·   박 부장님   ·   팀장님',
            'Rank + 님 to them; never 씨',
          ],
        },
      },
      { say: 'Titles vary by company. Many newer firms drop ranks and use a name with 님 for everyone: 민지님. Follow what your coworkers do.' },
      {
        say: 'Now the slip almost every learner makes: putting 님 on yourself. You never honor your own name or title.',
        board: {
          title: 'Introducing yourself',
          lines: [
            '✓ 마케팅팀 김민지입니다',
            '✓ 저는 김 과장입니다',
            '✗ 저는 김 과장님입니다',
            '✗ 저는 민지 씨예요',
          ],
        },
      },
      { say: 'On the phone at work, you say your team and name first: 네, 영업팀 김민지입니다. That is how most Korean offices answer.' },
      { say: 'Online, people often add 님 to a nickname or user name: 별빛님. In a group chat with strangers, it is the polite default.' },
      { say: 'Customers are 고객님 on a phone line or in a shop. Clerks may say 손님 too. You may hear 고객님 even in a text from your bank.' },
      ph('저기요, 물 좀 주세요', 'jeogiyo, mul jom juseyo', 'juh-gee-yoh, mool johm joo-seh-yoh', 'Excuse me, some water please'),
      ph('사장님, 계산해 주세요', 'sajangnim, gyesanhae juseyo', 'sah-jahng-neem, gyeh-sahn-heh joo-seh-yoh', 'Boss, the bill please'),
      ph('네, 영업팀 김민지입니다', 'ne, yeongeoptim gimminjiimnida', 'neh, yuhng-uhp-teem geem-meen-jee-eem-nee-dah', 'Hello, sales team, Kim Minji speaking'),
      ph('어머님, 안녕하세요', 'eomeonim, annyeonghaseyo', 'uh-muh-neem, ahn-nyuhng-hah-seh-yoh', 'Hello (to a friend’s mother)'),
      sp('저기요, 물 좀 주세요', 'jeogiyo, mul jom juseyo', 'juh-gee-yoh, mool johm joo-seh-yoh', 'Excuse me, some water please'),
      sp('사장님, 계산해 주세요', 'sajangnim, gyesanhae juseyo', 'sah-jahng-neem, gyeh-sahn-heh joo-seh-yoh', 'Boss, the bill please'),
      sp('네, 영업팀 김민지입니다', 'ne, yeongeoptim gimminjiimnida', 'neh, yuhng-uhp-teem geem-meen-jee-eem-nee-dah', 'Hello, sales team, Kim Minji speaking'),
      {
        check: {
          ask: 'You introduce yourself at a new job. Which is right?',
          replies: ['저는 이 대리님입니다', '저는 이 대리입니다', '저는 이 대리 씨입니다'],
          right: 1,
          why: 'You never add 님 or 씨 to yourself. Others will call you 이 대리님, but you say 이 대리입니다.',
        },
      },
      {
        check: {
          ask: 'You join a Korean hobby group chat. A member’s nickname is 하늘. How do you address her?',
          replies: ['하늘님', '하늘아', '하늘 사장님'],
          right: 0,
          why: 'Nickname + 님 is the polite default online. 하늘아 is for a close friend, and 사장님 is for an owner.',
        },
      },
      {
        lab: {
          title: 'Who is who at the table?',
          at: 1,
          intro: 'Come to the dinner table. Tonight it is a team dinner at a restaurant, and Grandmother Bok is playing the owner. Call each person right.',
          steps: [
            {
              do: 'You need more water',
              ask: 'How do you call the server?',
              replies: ['저기요!', '너!', '당신!'],
              right: 0,
              why: '저기요 or 여기요 is the normal way to call staff. 너 and 당신 would be rude.',
            },
            {
              do: 'Your department head, 박 부장, raises a glass',
              ask: 'What do you call him?',
              replies: ['박 씨', '부장님', '박 부장'],
              right: 1,
              why: 'Rank + 님: 부장님 or 박 부장님. A bare rank or 씨 is not respectful enough for your boss.',
            },
            {
              do: 'A new colleague asks your name',
              ask: 'How do you answer?',
              replies: ['저는 민지 씨예요', '저는 민지님이에요', '저는 김민지예요'],
              right: 2,
              why: 'No 씨 or 님 on yourself: 저는 김민지예요, or 김민지입니다 to be formal.',
            },
            {
              do: 'Time to pay. Bok is behind the counter',
              ask: 'What do you say?',
              replies: ['이모, 계산해', '사장님, 계산해 주세요', '고객님, 계산해 주세요'],
              right: 1,
              why: '사장님 for the owner, and 해 주세요 to ask politely. 고객님 is what SHE would call you.',
            },
          ],
          record: 'Draw your own workplace or school as a ladder, and write what you would call each person in Korean.',
          after: 'Four people, four right names. That alone makes a team dinner go smoothly.',
        },
      },
      { say: 'One more on your own: your friend’s grandmother opens the door. 할머니, 안녕하세요! Not 씨, not her name. The family word honors her.' },
      tr('Excuse me, the bill please.', ['저기요, 계산해 주세요', '사장님, 계산해 주세요', '계산해 주세요', '여기요, 계산해 주세요', 'jeogiyo, gyesanhae juseyo', 'sajangnim, gyesanhae juseyo', 'gyesanhae juseyo', 'yeogiyo, gyesanhae juseyo'], 'jeogiyo + gyesan + hae juseyo'),
      tr('I am Kim Minji from the sales team. (formal, on the phone)', ['영업팀 김민지입니다', '네, 영업팀 김민지입니다', '저는 영업팀 김민지입니다', 'yeongeoptim gimminjiimnida', 'ne, yeongeoptim gimminjiimnida', 'jeoneun yeongeoptim gimminjiimnida'], 'yeongeoptim + name + imnida'),
      {
        listen: {
          text: '고객님, 잠시만 기다려 주세요',
          ask: 'Who is speaking to whom?',
          replies: ['A boss to an employee', 'A clerk to a customer', 'A friend to a friend'],
          right: 1,
          why: '고객님 is “dear customer.” A clerk is asking the customer to wait a moment: 잠시만 기다려 주세요.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List five real places you go, and how you would call the person there in Korean.',
          example: 'Café: 사장님. Restaurant: 저기요. Work: 팀장님. A club chat: nickname + 님. A friend’s house: 어머님.',
        },
      },
      { say: '잘했어요! Next lesson, the hardest skill in this class: saying no softly, and hearing a no that is never said.' },
    ],
    recap: [
      'At a restaurant, call staff with 저기요 or 여기요, and the owner 사장님. 이모 is warm but casual.',
      'At work, rank + 님 replaces “you”: 과장님, 부장님, 팀장님. Some firms use name + 님 for everyone.',
      'Never put 님 or 씨 on yourself: 마케팅팀 김민지입니다, 저는 이 대리입니다.',
      'Online, nickname + 님 is the polite default. Customers are 고객님.',
    ],
    words: [
      { term: '여기요 (yeogiyo)', means: 'excuse me, over here (to call staff)', say: 'yuh-gee-yoh' },
      { term: '이모 (imo)', means: 'aunt; a warm call to an older server', say: 'ee-moh' },
      { term: '계산 (gyesan)', means: 'the bill, paying', say: 'gyeh-sahn' },
      { term: '어머님 (eomeonim)', means: 'mother (respectful; a friend’s mother)', say: 'uh-muh-neem' },
      { term: '대리 (daeri)', means: 'assistant manager', say: 'deh-ree' },
      { term: '과장 (gwajang)', means: 'manager', say: 'gwah-jahng' },
      { term: '부장 (bujang)', means: 'department head', say: 'boo-jahng' },
      { term: '팀장 (timjang)', means: 'team leader', say: 'teem-jahng' },
      { term: '고객님 (gogaengnim)', means: 'dear customer', say: 'goh-gehng-neem' },
      { term: '영업팀 (yeongeoptim)', means: 'sales team', say: 'yuhng-uhp-teem' },
    ],
    homework: {
      deed: 'Map ten real people in your life to the Korean names you would use',
      how: '1. List ten real people: coworkers, teachers, shop owners, friends’ parents, online contacts. 2. Next to each, write their role, whether they are older or higher, and the Korean you would call them (name + 씨, rank + 님, 사장님, 어머님, nickname + 님, a family word). 3. Write how you would introduce yourself to each, with no 님 on yourself. 4. Read the list aloud and keep it as a page in your notebook.',
      link: 'https://www.howtostudykorean.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'kor302-8',
    title: 'Saying no softly, and hearing the no that is not said',
    minutes: 14,
    goals: [
      'Turn down an offer or a request politely in Korean',
      'Read a soft refusal when you hear one',
      'Take a compliment and a gift the Korean way',
    ],
    steps: [
      {
        say: '안녕하세요! Korean often says no without the word 아니요. Today you practice soft refusals, and the 눈치 to hear them from others.',
        board: {
          title: 'KOR 302 · Practice: the soft no',
          lines: [
            '괜찮아요   no, thank you',
            '좀 어려울 것 같아요   it seems a bit hard',
            '생각해 볼게요   I’ll think about it',
            '다음에 같이 해요   let’s do it next time',
          ],
        },
      },
      { say: 'A bare 아니요 or 싫어요, “I don’t want to,” can sound blunt to someone older. Most people soften a no with a reason and a thank-you.' },
      {
        say: 'Worked example. A senior offers more food, and you are full. Thank, give the reason, and decline: 감사합니다. 많이 먹었어요. 괜찮아요.',
        board: {
          title: 'A soft no in three parts',
          lines: [
            '1. Thanks:   감사해요 / 마음은 감사하지만',
            '2. Reason:   벌써 많이 먹었어요',
            '3. Decline:   괜찮아요',
            '(+ an offer:   다음에 꼭 같이 해요)',
          ],
        },
      },
      { say: '마음은 감사하지만 means “I appreciate the thought, but.” It is a kind way to open any refusal, at work or at home.' },
      { say: 'Your turn in your head: a coworker invites you out tonight, and you cannot go. 오늘은 좀 어려울 것 같아요. 다음에 같이 가요!' },
      { say: '-(으)ㄹ 것 같아요 from your earlier classes does the softening. 어려워요 is “it’s hard.” 어려울 것 같아요 is “it seems like it would be hard.”' },
      {
        say: 'Now listen the other way. When a Korean speaker says these, they often mean no. Do not push for a yes.',
        board: {
          title: 'Hearing a soft no',
          lines: [
            '생각해 볼게요   often: probably not',
            '좀 어려울 것 같아요   usually: no',
            '나중에 연락할게요   maybe; do not count on it',
            'A long pause, then 음…   take the hint',
          ],
        },
      },
      { say: '괜찮아요 is tricky. It can mean “I’m fine,” “no thanks” or “it’s okay.” Tone and context decide. That is 눈치 in action.' },
      { say: 'A traditional host may offer twice, since guests often decline once out of modesty. If you do want it, the second offer is a fine time to say yes.' },
      {
        say: 'Compliments are the other half. A modest reply is common. Gifts are given and received with both hands, and often opened later.',
        board: {
          title: 'Compliments and gifts',
          lines: [
            '한국어 잘하시네요!   →   아니에요, 아직 멀었어요',
            '감사합니다, 덕분이에요   thanks to you',
            'Give and receive with both hands',
            'A gift is often opened later, not on the spot',
          ],
        },
      },
      { say: '아직 멀었어요 means “I still have a long way to go.” It is the most common reply to “Your Korean is good!” and it always earns a smile.' },
      ph('마음은 감사하지만 괜찮아요', 'maeumeun gamsahajiman gwaenchanayo', 'mah-eu-meun gahm-sah-hah-jee-mahn gwen-chah-nah-yoh', 'Thanks for the thought, but I’m fine'),
      ph('오늘은 좀 어려울 것 같아요', 'oneureun jom eoryeoul geot gatayo', 'oh-neu-reun johm uh-ryuh-ool guht gah-tah-yoh', 'Today seems a bit hard'),
      ph('다음에 꼭 같이 가요', 'daeume kkok gachi gayo', 'dah-eu-meh kkohk gah-chee gah-yoh', 'Let’s surely go together next time'),
      ph('아니에요, 아직 멀었어요', 'anieyo, ajik meoreosseoyo', 'ah-nee-eh-yoh, ah-jeek muh-ruh-ssuh-yoh', 'No, I still have a long way to go'),
      sp('오늘은 좀 어려울 것 같아요', 'oneureun jom eoryeoul geot gatayo', 'oh-neu-reun johm uh-ryuh-ool guht gah-tah-yoh', 'Today seems a bit hard'),
      sp('아니에요, 아직 멀었어요', 'anieyo, ajik meoreosseoyo', 'ah-nee-eh-yoh, ah-jeek muh-ruh-ssuh-yoh', 'No, I still have a long way to go'),
      sp('다음에 꼭 같이 가요', 'daeume kkok gachi gayo', 'dah-eu-meh kkohk gah-chee gah-yoh', 'Let’s surely go together next time'),
      {
        check: {
          ask: 'Your team leader asks if you can finish a big report by tonight. You cannot. Which reply is best?',
          replies: ['싫어요', '아니요, 못 해요', '죄송하지만 오늘은 좀 어려울 것 같아요. 내일 오전까지 드릴게요'],
          right: 2,
          why: 'An apology, a soft “it seems hard” and a new offer keep it respectful and useful. 싫어요 and a flat 못 해요 sound blunt to a boss.',
        },
      },
      {
        check: {
          ask: 'You invite a coworker to a concert, and she says 생각해 볼게요 with a pause. What is wise?',
          replies: ['Ask her again every day', 'Take it as a likely no, and leave the door open', 'Buy her a ticket anyway'],
          right: 1,
          why: '생각해 볼게요 is often a gentle no. Let it rest, and if she wants to go, she will say so.',
        },
      },
      {
        lab: {
          title: 'Grandmother Bok keeps offering',
          at: 1,
          intro: 'Come to the dinner table. Grandmother Bok loves to feed her guests. You have eaten plenty. Let us see how you say no.',
          steps: [
            {
              do: 'Bok: 더 드세요! You are full',
              ask: 'What do you say?',
              replies: ['싫어요', '감사합니다. 벌써 많이 먹었어요', '아니요'],
              right: 1,
              why: 'Thank her, then give the reason. A bare 아니요 or 싫어요 sounds cold at her table.',
            },
            {
              do: 'Bok: 에이, 조금만 더!',
              ask: 'She offers again. You really cannot eat more. Now what?',
              replies: ['정말 맛있었는데, 진짜 배불러요', 'Take a huge helping', 'Say nothing and push the bowl away'],
              right: 0,
              why: 'Praise the food, then the reason, with a smile: “It was really good, but I am truly full.” Pushing the bowl away is rude.',
            },
            {
              do: 'She says: 한국어 정말 잘하네!',
              ask: 'How do you take the compliment?',
              replies: ['네, 저는 잘해요', '아니에요, 아직 멀었어요', '알아요'],
              right: 1,
              why: 'A modest reply is the custom: 아직 멀었어요, “I still have far to go.” Agreeing outright can sound proud.',
            },
            { do: 'You hand her a small gift as you leave', see: 'You hold it out with both hands and say 별거 아니지만, “It’s nothing much.” Bok takes it in both hands, sets it aside to open later, and pats your arm.' },
          ],
          record: 'Write a soft refusal you could use this week, in three parts: thanks, reason, decline.',
          after: 'You said no three times and nobody felt refused. That is the real skill.',
        },
      },
      tr('Today seems a bit hard.', ['오늘은 좀 어려울 것 같아요', '오늘은 좀 어려울 것 같아요.', '오늘은 어려울 것 같아요', '오늘 좀 어려울 것 같아요', 'oneureun jom eoryeoul geot gatayo', 'oneureun eoryeoul geot gatayo', 'oneul jom eoryeoul geot gatayo'], 'oneureun + jom + eoryeoul + geot gatayo'),
      tr('No, I still have a long way to go. (to a compliment)', ['아니에요, 아직 멀었어요', '아니에요 아직 멀었어요', '아직 멀었어요', 'anieyo, ajik meoreosseoyo', 'anieyo ajik meoreosseoyo', 'ajik meoreosseoyo'], 'anieyo + ajik + meoreosseoyo'),
      {
        listen: {
          text: '음… 생각해 볼게요',
          ask: 'What does the speaker most likely mean?',
          replies: ['Yes, definitely', 'Probably not, said kindly', 'Tell me again louder'],
          right: 1,
          why: 'With a pause and 음, 생각해 볼게요 is usually a soft no. Hearing it is 눈치.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how you would turn down an invitation from an older coworker in Korean, and why it is built that way.',
          look: ['thanks', 'reason', 'soft', 'next time', 'blunt'],
          model: 'I thank her first, give a short reason, and soften the no with 좀 어려울 것 같아요, then offer next time: 다음에 꼭 같이 가요. A bare 아니요 would sound blunt to someone older.',
        },
      },
      { say: '정말 잘했어요! Unit 2 is done. Next, unit 3: the working world, starting with a message to your team leader.' },
    ],
    recap: [
      'A soft no has three parts: thanks, a reason, a decline. 마음은 감사하지만… 오늘은 좀 어려울 것 같아요.',
      '-(으)ㄹ 것 같아요 softens a refusal. 싫어요 and a bare 아니요 can sound blunt to someone older.',
      '생각해 볼게요 and 좀 어려울 것 같아요 often mean no. Do not push; leave the door open.',
      'Answer a compliment modestly (아직 멀었어요), and give and receive gifts with both hands.',
    ],
    words: [
      { term: '괜찮아요 (gwaenchanayo)', means: 'it’s fine; no thanks', say: 'gwen-chah-nah-yoh' },
      { term: '어렵다 (eoryeopda)', means: 'to be hard, difficult', say: 'uh-ryuhp-ttah' },
      { term: '생각해 볼게요 (saenggakhae bolgeyo)', means: 'I’ll think about it', say: 'saeng-gah-keh bohl-geh-yoh' },
      { term: '마음 (maeum)', means: 'heart, the thought', say: 'mah-eum' },
      { term: '아직 멀었어요 (ajik meoreosseoyo)', means: 'I still have a long way to go', say: 'ah-jeek muh-ruh-ssuh-yoh' },
      { term: '덕분에 (deokbune)', means: 'thanks to you', say: 'duhk-boo-neh' },
      { term: '배부르다 (baebureuda)', means: 'to be full (from eating)', say: 'beh-boo-reu-dah' },
      { term: '별거 아니지만 (byeolgeo anijiman)', means: 'it’s nothing much, but (with a gift)', say: 'byuhl-guh ah-nee-jee-mahn' },
      { term: '싫어요 (sireoyo)', means: 'I don’t want to (blunt)', say: 'shee-ruh-yoh' },
      { term: '꼭 (kkok)', means: 'surely, without fail', say: 'kkohk' },
    ],
    homework: {
      deed: 'Write and say five soft refusals for real situations in your life',
      how: '1. List five real offers or requests you might turn down: more food, a late meeting, a weekend plan, a favor, a sale. 2. Write a Korean soft no for each in three parts: thanks, reason, decline, and add “next time” where it fits. 3. Write two modest replies to compliments. 4. Record all seven on your phone, and play them back once to check every ending is polite.',
      link: 'https://www.howtostudykorean.com/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'kor302-9',
    title: 'On the job: a message to your team leader',
    minutes: 14,
    goals: [
      'Write a short work message in Korean with the right level and titles',
      'Build a work email with its greeting, request and sign-off',
      'Reply to a manager quickly and correctly on a chat app',
    ],
    steps: [
      {
        say: '안녕하세요! Unit 3 is the working world. Today’s case: your team leader in Seoul needs a file from you, and you must answer in Korean.',
        board: {
          title: 'KOR 302 · On the Job: the work message',
          lines: [
            'The case: a request from 박 팀장님 in Seoul',
            'The tools: KakaoTalk and email',
            'The standard: one level, the right titles',
            'The result: a clear, short reply',
          ],
        },
      },
      { say: 'You work in the U.S. office of a Korean company. Your team leader, 박 팀장님, messages you on KakaoTalk, the chat app most Koreans use for work and life.' },
      { say: 'Mind the clock. Seoul is 13 or 14 hours ahead of New York, depending on U.S. daylight saving time. Your afternoon is her early morning.' },
      {
        say: 'Her message: 내일까지 이번 달 매출 자료 보내 주세요. She wants this month’s sales file by tomorrow. Notice she is polite to you too.',
        board: {
          title: 'The request',
          lines: [
            '박 팀장님: 내일까지 이번 달 매출 자료 보내 주세요.',
            '내일까지   by tomorrow',
            '이번 달   this month',
            '자료   materials, the file',
          ],
        },
      },
      { say: 'First, acknowledge at once. In a work chat, 네, 알겠습니다 is the standard reply: “Yes, understood.” Many people also type 넵, a bright, quick yes.' },
      { say: 'Avoid 알았어요 or 알았어 with a manager. 알겠습니다 is the form for a boss, and it is what your coworkers will use.' },
      {
        say: 'Then the file itself, by email. A Korean work email has a fixed frame. Learn the frame once, and every email gets easier.',
        board: {
          title: 'A work email, top to bottom',
          lines: [
            '박 팀장님, 안녕하세요.',
            '미국 지사 영업팀 김민지입니다.',
            '요청하신 이번 달 매출 자료 보내 드립니다.',
            '확인 부탁드립니다. 감사합니다.',
            '김민지 드림',
          ],
        },
      },
      { say: 'Line two says who you are, team first, with no 님 on yourself. 지사 is a branch office. Line three uses 요청하신, her request, honored with 시.' },
      { say: '보내 드립니다 is humble: you send it FOR her. 확인 부탁드립니다, “please check it,” is the most common closing request in Korean offices.' },
      { say: '드림 after your name is a humble sign-off, like “sincerely yours.” 올림 is humbler still, for someone far above you. 드림 is the everyday choice.' },
      {
        say: 'A few standards for any work message, in Korea and in Korean offices abroad. These are what managers notice.',
        board: {
          title: 'Standards for a work message',
          lines: [
            'One level: formal or polite, never 반말',
            'Title + 님, never a bare name',
            'Answer fast, even just 네, 알겠습니다',
            'Few emoji with a manager',
            'If late, say so early, with a new time',
          ],
        },
      },
      { say: 'At the end of a workday, people often message 수고하셨습니다, “you worked hard.” It is a thank-you for the day’s work, said to anyone on the team.' },
      { say: 'Ethics: send company files only through the channels your company allows. A personal chat or email is not the place for sales data.' },
      ph('네, 알겠습니다', 'ne, algesseumnida', 'neh, ahl-geh-sseum-nee-dah', 'Yes, understood'),
      ph('요청하신 자료 보내 드립니다', 'yocheonghasin jaryo bonae deurimnida', 'yoh-chuhng-hah-sheen jah-ryoh boh-neh deu-reem-nee-dah', 'I am sending the file you asked for'),
      ph('확인 부탁드립니다', 'hwagin butakdeurimnida', 'hwah-geen boo-tahk-deu-reem-nee-dah', 'Please check it'),
      ph('수고하셨습니다', 'sugohasyeosseumnida', 'soo-goh-hah-shuh-sseum-nee-dah', 'Thank you for your hard work'),
      sp('네, 알겠습니다', 'ne, algesseumnida', 'neh, ahl-geh-sseum-nee-dah', 'Yes, understood'),
      sp('확인 부탁드립니다', 'hwagin butakdeurimnida', 'hwah-geen boo-tahk-deu-reem-nee-dah', 'Please check it'),
      sp('수고하셨습니다', 'sugohasyeosseumnida', 'soo-goh-hah-shuh-sseum-nee-dah', 'Thank you for your hard work'),
      {
        check: {
          ask: '박 팀장님 asks for a file by tomorrow. What is the best first reply on KakaoTalk?',
          replies: ['알았어', '네, 알겠습니다', 'ㅇㅋ'],
          right: 1,
          why: '네, 알겠습니다 is the standard way to acknowledge a manager. 알았어 is casual, and ㅇㅋ is texting slang for “OK” among friends.',
        },
      },
      {
        check: {
          ask: 'How do you sign off a work email in Korean?',
          replies: ['김민지님', '김민지 드림', '민지 씨가'],
          right: 1,
          why: '드림 after your name is the usual humble sign-off. Never 님 or 씨 on your own name.',
        },
      },
      {
        lab: {
          title: 'Build the email to 박 팀장님',
          at: 0,
          intro: 'Come to the demonstration table. The pieces of an email are on cards. Put them in order and fix any slip before you send.',
          steps: [
            {
              do: 'Pick the opening line',
              ask: 'Which opening fits?',
              replies: ['팀장님, 안녕하세요.', '박 씨, 안녕?', '야, 팀장!'],
              right: 0,
              why: 'Title + 님 and the polite greeting: 팀장님, 안녕하세요. The other two use 반말 and are rude to a boss.',
            },
            {
              do: 'Pick the line that says who you are',
              ask: 'Which is right?',
              replies: ['영업팀 김민지님입니다', '영업팀 김민지입니다', '저는 민지야'],
              right: 1,
              why: 'Team, then name, with nothing added to yourself: 영업팀 김민지입니다.',
            },
            {
              do: 'Pick the main line',
              ask: 'Which says you are sending the file she asked for?',
              replies: ['자료 줄게', '요청하신 자료 보내 드립니다', '요청한 자료 보내세요'],
              right: 1,
              why: '요청하신 honors her request, and 보내 드립니다 is humble. 보내세요 would tell HER to send it.',
            },
            {
              do: 'The file will be two hours late',
              ask: 'What do you add?',
              replies: ['Nothing; send it when it is ready', '죄송하지만 오후 3시까지 보내 드리겠습니다', 'An excuse about traffic'],
              right: 1,
              why: 'Say so early, apologize, and give a new time: “I’m sorry, but I’ll send it by 3 PM.” Managers plan around that.',
            },
            { do: 'Read the finished email aloud', see: '박 팀장님, 안녕하세요. 미국 지사 영업팀 김민지입니다. 요청하신 이번 달 매출 자료 보내 드립니다. 확인 부탁드립니다. 감사합니다. 김민지 드림.' },
          ],
          record: 'Copy the finished email into your notebook and underline every honorific and humble form.',
          after: 'Five lines, one level, the right titles. That email would pass in any Korean office.',
        },
      },
      tr('Yes, understood. (to a manager)', ['네, 알겠습니다', '네 알겠습니다', '알겠습니다', 'ne, algesseumnida', 'ne algesseumnida', 'algesseumnida', 'ne algetseumnida'], 'ne + al + gesseumnida'),
      tr('Please check it. (work email)', ['확인 부탁드립니다', '확인 부탁드립니다.', '확인해 주세요', '확인 부탁드려요', 'hwagin butakdeurimnida', 'hwagin butakdeuryeoyo', 'hwaginhae juseyo'], 'hwagin + butak + deurimnida'),
      {
        listen: {
          text: '오늘 하루 수고하셨습니다',
          ask: 'When would a coworker say this?',
          replies: ['At the end of the workday', 'Before a meal', 'When meeting someone for the first time'],
          right: 0,
          why: '수고하셨습니다 thanks people for the day’s work. 오늘 하루 is “today, all day.” It is a normal goodbye in an office.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the five-line frame of a Korean work email from memory, with one line in English beside each.',
          example: '팀장님, 안녕하세요 (greeting) / 영업팀 김민지입니다 (who I am) / 요청하신 자료 보내 드립니다 (the point) / 확인 부탁드립니다 (request) / 김민지 드림 (sign-off)',
        },
      },
      { say: '잘했어요! Next, the other side of the counter: serving Korean-speaking customers, and fixing a mistake with them.' },
    ],
    recap: [
      'Acknowledge a manager at once: 네, 알겠습니다. Not 알았어, not ㅇㅋ.',
      'A work email: greeting with title + 님, team and name, the point, 확인 부탁드립니다, and 이름 드림.',
      'Honor her actions (요청하신) and lower your own (보내 드립니다). Never 님 on yourself.',
      'If you will be late, say so early with a new time. Send company files only through approved channels.',
    ],
    words: [
      { term: '자료 (jaryo)', means: 'materials, a file', say: 'jah-ryoh' },
      { term: '요청하다 (yocheonghada)', means: 'to request', say: 'yoh-chuhng-hah-dah' },
      { term: '확인 (hwagin)', means: 'checking, confirmation', say: 'hwah-geen' },
      { term: '부탁드립니다 (butakdeurimnida)', means: 'I ask of you (humble)', say: 'boo-tahk-deu-reem-nee-dah' },
      { term: '알겠습니다 (algesseumnida)', means: 'understood (formal)', say: 'ahl-geh-sseum-nee-dah' },
      { term: '드림 (deurim)', means: 'humble sign-off after your name', say: 'deu-reem' },
      { term: '지사 (jisa)', means: 'branch office', say: 'jee-sah' },
      { term: '수고하셨습니다 (sugohasyeosseumnida)', means: 'thank you for your hard work', say: 'soo-goh-hah-shuh-sseum-nee-dah' },
      { term: '내일까지 (naeilkkaji)', means: 'by tomorrow', say: 'neh-eel-kkah-jee' },
    ],
    homework: {
      deed: 'Write a Korean work chat reply and a five-line work email',
      how: '1. Imagine a manager, 이 팀장님, who asks you for a weekly report by Friday. 2. Write your chat reply (one line). 3. Write the five-line email that sends the report: greeting, who you are, the point, 확인 부탁드립니다, sign-off. 4. Write one more line in case it is late, with an apology and a new time. 5. Run the three-point check and the honorific check, then save it as a document.',
      link: 'https://korean.dict.naver.com/koendict/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'kor302-10',
    title: 'At the counter: serving Korean-speaking customers',
    minutes: 14,
    goals: [
      'Take an order in polite, honorific Korean',
      'Apologize for a mistake and fix it the professional way',
      'Handle an allergy question safely and hand the case to a manager',
    ],
    steps: [
      {
        say: '안녕하세요! Today’s case: a weekend shift at a bakery café in a Koreatown in the U.S. Many customers are older Korean speakers.',
        board: {
          title: 'KOR 302 · On the Job: the counter',
          lines: [
            'The case: a Saturday shift at a bakery café',
            'Taking an order, honorifics on',
            'A mistake, an apology, a fix',
            'An allergy question: never guess',
            'The result: a handoff note to the manager',
          ],
        },
      },
      { say: 'At a counter, everything you say to a customer is honorific. The customer does every action, so every verb gets 시. 고객님 or 손님 replaces “you.”' },
      {
        say: 'Here is the order, start to finish. Learn these five lines and you can run a Korean counter.',
        board: {
          title: 'Taking an order',
          lines: [
            '어서 오세요!   welcome',
            '주문하시겠어요?   are you ready to order?',
            '드시고 가세요? 가져가세요?   for here or to go?',
            '잠시만 기다려 주세요   one moment, please',
            '맛있게 드세요!   enjoy',
          ],
        },
      },
      { say: '주문하시겠어요 is 주문하다, “to order,” with 시 and the soft -겠-. It is far more polite than 뭐 줄까요, which you would say to a friend.' },
      { say: 'Now the mix-up. A grandmother ordered a hot 유자차, citron tea, and got an iced one. She looks unhappy. What do you do?' },
      {
        say: 'Korean service apologies follow a clear order: apologize, say what you will do, do it fast. No excuses, no blame on a coworker.',
        board: {
          title: 'The service apology',
          lines: [
            '불편을 드려서 죄송합니다   sorry for the trouble',
            '바로 다시 만들어 드릴게요   I’ll remake it right away',
            '잠시만 기다려 주시겠어요?   could you wait a moment?',
            'Then: do it, and thank her',
          ],
        },
      },
      { say: '불편을 드려서 죄송합니다 is literally “I am sorry for giving you inconvenience.” It is what Korean staff say, and it calms people.' },
      { say: '만들어 드릴게요 is humble: you make it FOR her. And 주시겠어요? turns a request into a gentle question. Both show respect without sounding stiff.' },
      { say: 'Next customer: 이거 견과류 들어 있어요? “Does this have nuts in it?” This is a safety question. Do not guess, and do not say 아마 없어요, “probably not.”' },
      {
        say: 'Allergies are serious. In the U.S., nine foods cause most severe reactions, sesame among them. Check the label or ask the manager, every time.',
        board: {
          title: 'An allergy question: the standard',
          lines: [
            'Never guess: 확인해 드릴게요   I’ll check for you',
            'Read the label or the allergen chart',
            'Ask the manager if there is any doubt',
            'Tell the customer exactly what you found',
          ],
        },
      },
      { say: '확인해 드릴게요, 잠시만요. Then you come back: 견과류가 들어 있어요. 죄송합니다. Or, if the chart says none, tell her what the chart says.' },
      { say: 'Customers also notice the small things: two hands to give the receipt and the change, and 감사합니다, 안녕히 가세요 as they leave.' },
      { say: 'The result of the shift is a short handoff note to your manager, in English: what happened, what you did, and anything still open.' },
      ph('어서 오세요! 주문하시겠어요?', 'eoseo oseyo! jumunhasigesseoyo', 'uh-suh oh-seh-yoh! joo-moon-hah-shee-geh-ssuh-yoh', 'Welcome! Are you ready to order?'),
      ph('드시고 가세요? 가져가세요?', 'deusigo gaseyo? gajyeogaseyo', 'deu-shee-goh gah-seh-yoh? gah-juh-gah-seh-yoh', 'For here or to go?'),
      ph('불편을 드려서 죄송합니다', 'bulpyeoneul deuryeoseo joesonghamnida', 'bool-pyuh-neul deu-ryuh-suh jweh-sohng-hahm-nee-dah', 'I am sorry for the trouble'),
      ph('바로 다시 만들어 드릴게요', 'baro dasi mandeureo deurilgeyo', 'bah-roh dah-shee mahn-deu-ruh deu-reel-geh-yoh', 'I will remake it right away'),
      ph('확인해 드릴게요', 'hwaginhae deurilgeyo', 'hwah-geen-heh deu-reel-geh-yoh', 'I will check for you'),
      sp('어서 오세요! 주문하시겠어요?', 'eoseo oseyo! jumunhasigesseoyo', 'uh-suh oh-seh-yoh! joo-moon-hah-shee-geh-ssuh-yoh', 'Welcome! Are you ready to order?'),
      sp('불편을 드려서 죄송합니다', 'bulpyeoneul deuryeoseo joesonghamnida', 'bool-pyuh-neul deu-ryuh-suh jweh-sohng-hahm-nee-dah', 'I am sorry for the trouble'),
      sp('확인해 드릴게요', 'hwaginhae deurilgeyo', 'hwah-geen-heh deu-reel-geh-yoh', 'I will check for you'),
      {
        check: {
          ask: 'A customer got the wrong drink. Which reply is best?',
          replies: ['그거 제 잘못 아니에요', '불편을 드려서 죄송합니다. 바로 다시 만들어 드릴게요', '그냥 드세요'],
          right: 1,
          why: 'Apologize, then say what you will do. Blaming someone (“not my fault”) or telling her to drink it anyway makes it worse.',
        },
      },
      {
        check: {
          ask: 'A customer asks if a cake has nuts, and you are not sure. What do you do?',
          replies: ['Say 아마 없어요, “probably not”', 'Check the label or ask the manager, then tell her exactly what you found', 'Tell her to try a small bite'],
          right: 1,
          why: 'An allergy can be dangerous. Never guess: say 확인해 드릴게요, check, and report what the label or the manager says.',
        },
      },
      {
        check: {
          ask: 'Why is 주문하시겠어요? better at a counter than 뭐 줄까요?',
          replies: ['It honors the customer with 시 and a soft -겠-', 'It is shorter', 'It is casual and friendly'],
          right: 0,
          why: 'At a counter the customer is honored in every verb. 뭐 줄까요 is fine with a friend, but too plain for a customer.',
        },
      },
      tr('I am sorry for the trouble. (to a customer)', ['불편을 드려서 죄송합니다', '불편을 드려 죄송합니다', '불편을 드려서 죄송해요', 'bulpyeoneul deuryeoseo joesonghamnida', 'bulpyeoneul deuryeo joesonghamnida', 'bulpyeoneul deuryeoseo joesonghaeyo'], 'bulpyeoneul + deuryeoseo + joesong…'),
      tr('I will check for you.', ['확인해 드릴게요', '확인해 드리겠습니다', '제가 확인해 드릴게요', 'hwaginhae deurilgeyo', 'hwaginhae deurigesseumnida', 'jega hwaginhae deurilgeyo'], 'hwagin + hae + deurilgeyo'),
      {
        listen: {
          text: '이거 견과류 들어 있어요?',
          ask: 'What is the customer asking?',
          replies: ['Is this on sale?', 'Does this have nuts in it?', 'Is this fresh today?'],
          right: 1,
          why: '견과류 is nuts, and 들어 있어요 is “is it in there.” It is an allergy question, so you check before you answer.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how you would handle the wrong-drink mix-up, step by step, and what you would write in the handoff note.',
          look: ['apologize', 'remake', 'fast', 'note', 'manager'],
          model: 'I say 불편을 드려서 죄송합니다, tell her I will remake it right away, do it fast and thank her. The note says what went wrong, what I did, and that she left happy or what is still open.',
        },
      },
      { say: '잘했어요! Next lesson you stand between two people: a bilingual volunteer at a school front office.' },
    ],
    recap: [
      'At a counter every customer verb takes 시: 주문하시겠어요?, 드시고 가세요?, 기다려 주시겠어요?',
      'A service apology: 불편을 드려서 죄송합니다, say the fix (다시 만들어 드릴게요), then do it fast. No excuses.',
      'Never guess about allergies. Say 확인해 드릴게요, check the label or the manager, and report exactly.',
      'Close the shift with a short handoff note: what happened, what you did, what is open.',
    ],
    words: [
      { term: '어서 오세요 (eoseo oseyo)', means: 'welcome (to a shop)', say: 'uh-suh oh-seh-yoh' },
      { term: '주문 (jumun)', means: 'an order', say: 'joo-moon' },
      { term: '가져가다 (gajyeogada)', means: 'to take away, to go', say: 'gah-juh-gah-dah' },
      { term: '불편 (bulpyeon)', means: 'inconvenience, trouble', say: 'bool-pyuhn' },
      { term: '바로 (baro)', means: 'right away', say: 'bah-roh' },
      { term: '견과류 (gyeongwaryu)', means: 'nuts', say: 'gyuhn-gwah-ryoo' },
      { term: '알레르기 (allereugi)', means: 'allergy', say: 'ahl-leh-reu-gee' },
      { term: '영수증 (yeongsujeung)', means: 'receipt', say: 'yuhng-soo-jeung' },
      { term: '유자차 (yujacha)', means: 'citron tea', say: 'yoo-jah-chah' },
    ],
    homework: {
      deed: 'Script a Korean counter shift and record it as a role-play',
      how: '1. Write a short script, 12 to 16 lines: welcome, the order, for here or to go, a wrong order and your apology and fix, an allergy question you answer by checking. 2. Read it aloud, playing both parts, and record it on your phone. 3. Write a three-line handoff note in English to an imaginary manager. 4. Save the script, the recording and the note together.',
      link: 'https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/food-allergies',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'kor302-11',
    title: 'Between two sides: a bilingual volunteer at school',
    minutes: 14,
    goals: [
      'Help a Korean-speaking grandparent with a simple school errand',
      'Follow the basic ethics of anyone who speaks for two sides',
      'Know when to stop and ask for a trained interpreter',
    ],
    steps: [
      {
        say: '안녕하세요! Today’s case: you volunteer at the front office of a U.S. elementary school. A Korean-speaking grandmother walks in.',
        board: {
          title: 'KOR 302 · On the Job: between two sides',
          lines: [
            'The case: a grandmother at the school office',
            'The task: a simple early pickup',
            'The ethics: accurate, neutral, private',
            'The limit: when a trained interpreter is needed',
            'The result: a short request to the office manager',
          ],
        },
      },
      { say: 'She has come to pick up her grandson early. The office needs three things: her name, a look at her ID, and her signature on the sign-out sheet.' },
      {
        say: 'Everything you say to her is honorific, and the forms you know do the work. Ask, do not command: -(으)시겠어요? and -아/어 주세요.',
        board: {
          title: 'The front-office lines',
          lines: [
            '어떻게 오셨어요?   how can I help you?',
            '성함이 어떻게 되세요?   may I have your name?',
            '신분증 좀 보여 주시겠어요?   may I see your ID?',
            '여기에 서명해 주세요   please sign here',
            '잠깐만 앉아 계세요   please have a seat a moment',
          ],
        },
      },
      { say: '어떻게 오셨어요? literally asks “How did you come?” In an office it means “What brings you here?” It is the polite opener at any front desk.' },
      { say: 'She answers: 손자 데리러 왔어요. “I came to pick up my grandson.” 데리러 is “to fetch,” from 데리다 plus the purpose ending -(으)러.' },
      { say: 'The clerk speaks to her through you. When you pass on what the clerk says, say exactly that, no more and no less. Do not add your own advice.' },
      {
        say: 'People who interpret for a living follow a code. You are a volunteer, but the same four rules keep everyone safe.',
        board: {
          title: 'Four rules for speaking between two sides',
          lines: [
            'Accurate: everything, nothing added or cut',
            'Neutral: you take neither side',
            'Private: what you hear stays here',
            'Know your limit: say so when it is too much',
          ],
        },
      },
      { say: 'Trained interpreters speak in the first person: “I need to see your ID,” not “She says she needs your ID.” It keeps the two people talking directly.' },
      { say: 'Now the turn. The grandmother asks: 선생님하고 손자 성적 이야기를 하고 싶어요. She wants to talk with the teacher about her grandson’s grades.' },
      {
        say: 'That is a different job. A meeting about a child’s learning needs a trained interpreter, not a front-office volunteer.',
        board: {
          title: 'When to call for a trained interpreter',
          lines: [
            'A parent-teacher meeting, grades, special help',
            'Anything medical: the school nurse, an injury',
            'Anything legal, discipline or custody',
            'Whenever you are unsure of the words',
          ],
        },
      },
      { say: 'In the U.S., public schools must give parents language help so they can take part. Federal guidance says not to use students as interpreters.' },
      { say: 'So you tell her kindly: 통역사를 불러 드릴게요. “I will arrange an interpreter for you.” Then you tell the office manager, in English.' },
      { say: 'The result: a short email asking for a Korean interpreter: the purpose, a time that suits her, and nothing private that is not needed.' },
      ph('어떻게 오셨어요?', 'eotteoke osyeosseoyo', 'uh-ttuh-keh oh-shuh-ssuh-yoh', 'How can I help you? (at a desk)'),
      ph('신분증 좀 보여 주시겠어요?', 'sinbunjeung jom boyeo jusigesseoyo', 'sheen-boon-jeung johm boh-yuh joo-shee-geh-ssuh-yoh', 'May I see your ID, please?'),
      ph('여기에 서명해 주세요', 'yeogie seomyeonghae juseyo', 'yuh-gee-eh suh-myuhng-heh joo-seh-yoh', 'Please sign here'),
      ph('통역사를 불러 드릴게요', 'tongyeoksareul bulleo deurilgeyo', 'tohng-yuhk-sah-reul bool-luh deu-reel-geh-yoh', 'I will arrange an interpreter for you'),
      sp('어떻게 오셨어요?', 'eotteoke osyeosseoyo', 'uh-ttuh-keh oh-shuh-ssuh-yoh', 'How can I help you? (at a desk)'),
      sp('여기에 서명해 주세요', 'yeogie seomyeonghae juseyo', 'yuh-gee-eh suh-myuhng-heh joo-seh-yoh', 'Please sign here'),
      sp('통역사를 불러 드릴게요', 'tongyeoksareul bulleo deurilgeyo', 'tohng-yuhk-sah-reul bool-luh deu-reel-geh-yoh', 'I will arrange an interpreter for you'),
      {
        check: {
          ask: 'The clerk says, “Please sign here.” What do you say to the grandmother?',
          replies: ['여기에 서명해 주세요', 'Sign here, and also you should talk to the principal', '서명해'],
          right: 0,
          why: 'Pass on exactly what was said, politely: 여기에 서명해 주세요. Adding your own advice breaks the first rule, and 서명해 is 반말.',
        },
      },
      {
        check: {
          ask: 'The grandmother wants to discuss her grandson’s grades with the teacher. What do you do?',
          replies: ['Interpret the whole meeting yourself', 'Ask her grandson to interpret', 'Tell her an interpreter will be arranged, and tell the office'],
          right: 2,
          why: 'A meeting about a child’s learning needs a trained interpreter. Schools should not use students, so you ask the office to arrange one.',
        },
      },
      tr('Please sign here.', ['여기에 서명해 주세요', '여기 서명해 주세요', '여기에 서명해 주시겠어요?', '여기에 사인해 주세요', 'yeogie seomyeonghae juseyo', 'yeogi seomyeonghae juseyo', 'yeogie sainhae juseyo'], 'yeogie + seomyeong + hae juseyo'),
      tr('I will arrange an interpreter for you.', ['통역사를 불러 드릴게요', '통역사를 불러 드리겠습니다', '통역사 불러 드릴게요', 'tongyeoksareul bulleo deurilgeyo', 'tongyeoksa bulleo deurilgeyo', 'tongyeoksareul bulleo deurigesseumnida'], 'tongyeoksa + reul + bulleo deurilgeyo'),
      {
        listen: {
          text: '손자 데리러 왔어요',
          ask: 'Why has she come?',
          replies: ['To drop off lunch', 'To pick up her grandson', 'To meet the principal'],
          right: 1,
          why: '손자 is grandson, and 데리러 왔어요 is “I came to fetch.” She is picking him up.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four rules for speaking between two sides, and one situation where you would stop and ask for a trained interpreter.',
          example: 'Accurate, neutral, private, know my limit. I would stop if the talk turned to a child’s health, grades or discipline.',
        },
      },
      { say: '잘했어요! Next, the last case of the unit: a first business meeting with a team from Seoul, and the dinner after it.' },
    ],
    recap: [
      'At a front desk: 어떻게 오셨어요?, 성함이 어떻게 되세요?, 신분증 좀 보여 주시겠어요?, 여기에 서명해 주세요.',
      'Speaking for two sides: be accurate, neutral and private, and know your limit. Add no advice of your own.',
      'Grades, health, legal or discipline talks need a trained interpreter. U.S. schools should not use students to interpret.',
      'Say 통역사를 불러 드릴게요, then ask the office in a short email with only the details needed.',
    ],
    words: [
      { term: '신분증 (sinbunjeung)', means: 'ID card', say: 'sheen-boon-jeung' },
      { term: '서명 (seomyeong)', means: 'signature', say: 'suh-myuhng' },
      { term: '손자 (sonja)', means: 'grandson', say: 'sohn-jah' },
      { term: '데리러 가다 (derireo gada)', means: 'to go to pick someone up', say: 'deh-ree-ruh gah-dah' },
      { term: '통역 (tongyeok)', means: 'interpreting (spoken)', say: 'tohng-yuhk' },
      { term: '통역사 (tongyeoksa)', means: 'interpreter', say: 'tohng-yuhk-sah' },
      { term: '성적 (seongjeok)', means: 'grades', say: 'suhng-juhk' },
      { term: '학부모 (hakbumo)', means: 'a student’s parent', say: 'hahk-boo-moh' },
      { term: '앉아 계세요 (anja gyeseyo)', means: 'please stay seated (honorific)', say: 'ahn-jah gyeh-seh-yoh' },
    ],
    homework: {
      deed: 'Write a bilingual front-desk phrase card and an interpreter request email',
      how: '1. Make a one-page phrase card for a school or clinic front desk: eight Korean lines (greeting, name, ID, sign here, please wait, an interpreter will come, thank you, goodbye), each with English and a sounds-like spelling. 2. Write a four-line email in English asking an office manager to book a Korean interpreter for a parent meeting: purpose, two times, no private details. 3. Read the card aloud once. You are practicing, not interpreting for anyone.',
      link: 'https://www.lep.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'kor302-12',
    title: 'The first meeting and the team dinner (회식)',
    minutes: 14,
    goals: [
      'Exchange business cards and open a first meeting properly',
      'Take part in a 회식 with respect, drinking or not',
      'Send the thank-you message the next morning',
    ],
    steps: [
      {
        say: '안녕하세요! The last case of unit 3. A team from your company’s Seoul office visits. Today: the meeting, the 회식 and the morning after.',
        board: {
          title: 'KOR 302 · On the Job: meeting and 회식',
          lines: [
            'Business cards: 명함',
            'Seats: the senior farthest from the door',
            '회식: the team dinner',
            'The next morning: a thank-you message',
          ],
        },
      },
      {
        say: 'Cards first. A 명함 is given and taken with both hands, the text facing the other person. Read it for a moment before you put it down.',
        board: {
          title: '명함 · the business card',
          lines: [
            'Give and take with both hands',
            'Text facing them; say your name as you give it',
            'Read it, then keep it on the table',
            'Never write on it or stuff it in a back pocket',
          ],
        },
      },
      { say: 'As you hand it over: 명함 한 장 드리겠습니다. And if you have heard of them: 말씀 많이 들었습니다, “I have heard a lot about you.”' },
      { say: 'Seats often follow rank. The most senior person usually sits farthest from the door, facing it. If unsure, wait to be shown a seat.' },
      { say: 'Open the meeting with thanks: 멀리서 와 주셔서 감사합니다, “Thank you for coming so far.” 와 주셔서 honors them for coming.' },
      {
        say: 'After work comes the 회식, the team dinner. It builds the team, and it has its own customs. You already know most of them from the dinner table.',
        board: {
          title: '회식 · the team dinner',
          lines: [
            'Pour for seniors with both hands',
            'Seniors present: turn your head a little to drink',
            'Toasts: 건배! or 위하여!   (“for us!”)',
            'Not drinking is fine: 저는 술을 안 마셔요',
            '2차 (a second round) is optional',
          ],
        },
      },
      { say: '위하여 means “for” or “to the sake of.” A senior often makes a short speech, then shouts 위하여! and everyone answers it.' },
      { say: 'Not drinking is fine. Say so simply and keep soda or water to raise. Pressing a colleague to drink is now widely seen as workplace harassment.' },
      { say: 'Never drive after drinking. Korea’s limit is 0.03% blood alcohol, stricter than most U.S. states’ 0.08%. A taxi or 대리운전, a hired driver, is normal.' },
      { say: 'Leaving before the seniors? Say 먼저 들어가 보겠습니다, “I’ll head home first,” with a small bow. It is polite, and nobody minds.' },
      {
        say: 'The next morning, send a short message. Thank them by name for the dinner. It is a small habit that people remember.',
        board: {
          title: 'The morning-after message',
          lines: [
            '부장님, 어제 잘 먹었습니다.',
            '덕분에 즐거운 시간이었습니다.',
            '오늘도 좋은 하루 보내세요.',
            '김민지 드림',
          ],
        },
      },
      { say: '덕분에 즐거운 시간이었습니다 means “Thanks to you, it was a fun time.” 덕분에 gives the credit to them, which is the whole point.' },
      ph('명함 한 장 드리겠습니다', 'myeongham han jang deurigesseumnida', 'myuhng-hahm hahn jahng deu-ree-geh-sseum-nee-dah', 'Let me give you my card'),
      ph('말씀 많이 들었습니다', 'malsseum mani deureosseumnida', 'mahl-sseum mah-nee deu-ruh-sseum-nee-dah', 'I have heard a lot about you'),
      ph('멀리서 와 주셔서 감사합니다', 'meolliseo wa jusyeoseo gamsahamnida', 'muhl-lee-suh wah joo-shuh-suh gahm-sah-hahm-nee-dah', 'Thank you for coming so far'),
      ph('먼저 들어가 보겠습니다', 'meonjeo deureoga bogesseumnida', 'muhn-juh deu-ruh-gah boh-geh-sseum-nee-dah', 'I’ll head home first'),
      ph('위하여!', 'wihayeo', 'wee-hah-yuh', 'To us! (a toast)'),
      sp('말씀 많이 들었습니다', 'malsseum mani deureosseumnida', 'mahl-sseum mah-nee deu-ruh-sseum-nee-dah', 'I have heard a lot about you'),
      sp('먼저 들어가 보겠습니다', 'meonjeo deureoga bogesseumnida', 'muhn-juh deu-ruh-gah boh-geh-sseum-nee-dah', 'I’ll head home first'),
      sp('어제 잘 먹었습니다', 'eoje jal meogeosseumnida', 'uh-jeh jahl muh-guh-sseum-nee-dah', 'Thank you for yesterday’s meal'),
      {
        check: {
          ask: 'A visiting manager hands you her card. What do you do?',
          replies: ['Take it with one hand and pocket it', 'Take it with both hands, read it, and set it on the table', 'Write a note on it'],
          right: 1,
          why: 'A card stands for the person. Both hands, a moment to read it, and a place on the table show respect.',
        },
      },
      {
        check: {
          ask: 'You need to leave the 회식 while seniors stay. What do you say?',
          replies: ['먼저 들어가 보겠습니다', '나 간다', '잘 먹겠습니다'],
          right: 0,
          why: '먼저 들어가 보겠습니다 is the polite “I’ll head off first.” 나 간다 is 반말, and 잘 먹겠습니다 is said before eating.',
        },
      },
      {
        lab: {
          title: 'The 회식 at the dinner table',
          at: 1,
          intro: 'Come to the dinner table. Grandmother Bok is playing 최 부장님 from Seoul tonight. The 회식 begins.',
          steps: [
            {
              do: '최 부장님 is shown in first',
              ask: 'Where does she sit?',
              replies: ['Nearest the door', 'Farthest from the door, facing it', 'Wherever is free'],
              right: 1,
              why: 'The most senior person usually takes the seat farthest from the door. You wait to be shown your seat.',
            },
            {
              do: 'Her glass is empty',
              ask: 'What do you do?',
              replies: ['Pour for her with both hands', 'Pour your own first', 'Wait for her to ask'],
              right: 0,
              why: 'Notice and pour for the senior with both hands. That is 눈치 at a 회식.',
            },
            {
              do: 'She pours for you, but you do not drink alcohol',
              ask: 'What is a good way to handle it?',
              replies: ['Drink it anyway', 'Hold out your glass of soda: 저는 술을 안 마셔요. 사이다로 할게요', 'Leave the table'],
              right: 1,
              why: 'Say it kindly and offer your soda glass instead. Respect is in receiving with both hands, not in the alcohol.',
            },
            {
              do: 'She stands and gives a toast',
              see: 'She thanks the team, raises her glass and calls 위하여! Everyone answers 위하여! together. You raise your soda with both hands and turn your head a little to drink.',
            },
            {
              do: 'Next morning: draft your message to her',
              ask: 'Which first line fits?',
              replies: ['부장님, 어제 잘 먹었습니다', '최 씨, 어제 고마웠어', '어제 재밌었지?'],
              right: 0,
              why: 'Title + 님 and the formal 잘 먹었습니다. The others use 씨 or 반말 with a senior.',
            },
          ],
          record: 'Write your own morning-after message to a senior, four lines, ending in your name and 드림.',
          after: 'You met, you dined, you thanked. That is a real business visit handled well, in Korean.',
        },
      },
      tr('I have heard a lot about you.', ['말씀 많이 들었습니다', '말씀 많이 들었어요', '얘기 많이 들었어요', 'malsseum mani deureosseumnida', 'malsseum mani deureosseoyo', 'yaegi mani deureosseoyo'], 'malsseum + mani + deureosseumnida'),
      tr('I’ll head home first. (to seniors)', ['먼저 들어가 보겠습니다', '먼저 가 보겠습니다', '먼저 들어가겠습니다', 'meonjeo deureoga bogesseumnida', 'meonjeo ga bogesseumnida', 'meonjeo deureogagesseumnida'], 'meonjeo + deureoga + bogesseumnida'),
      {
        listen: {
          text: '멀리서 와 주셔서 감사합니다',
          ask: 'What is the speaker thanking the guests for?',
          replies: ['For the gift', 'For coming from far away', 'For the dinner'],
          right: 1,
          why: '멀리서 is “from far away,” and 와 주셔서 is “for coming (for us),” with 시 to honor them.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how you would show respect at a 회식 if you do not drink alcohol.',
          look: ['both hands', 'pour', 'soda', 'senior', 'toast'],
          model: 'I pour for seniors with both hands, receive with both hands, and raise a glass of soda for the toast. I say 저는 술을 안 마셔요 kindly. Respect is in the gestures, not the alcohol.',
        },
      },
      { say: '정말 잘했어요! Unit 3 is done. In unit 4 you build one real project of your own, from plan to finish.' },
    ],
    recap: [
      'Cards: both hands, text facing them, read it, keep it on the table. 명함 한 장 드리겠습니다.',
      'Seniors often sit farthest from the door. Open with thanks: 멀리서 와 주셔서 감사합니다.',
      'At a 회식: pour with both hands, answer 위하여!, and decline alcohol kindly if you wish. Never drive after drinking.',
      'Leave with 먼저 들어가 보겠습니다, and next morning send 어제 잘 먹었습니다 with 덕분에.',
    ],
    words: [
      { term: '명함 (myeongham)', means: 'business card', say: 'myuhng-hahm' },
      { term: '회식 (hoesik)', means: 'team dinner', say: 'hweh-sheek' },
      { term: '위하여 (wihayeo)', means: 'to us! (a toast)', say: 'wee-hah-yuh' },
      { term: '말씀 (malsseum)', means: 'words, speech (honorific)', say: 'mahl-sseum' },
      { term: '멀리서 (meolliseo)', means: 'from far away', say: 'muhl-lee-suh' },
      { term: '먼저 (meonjeo)', means: 'first, ahead', say: 'muhn-juh' },
      { term: '2차 (icha)', means: 'a second round (another place)', say: 'ee-chah' },
      { term: '대리운전 (daeriunjeon)', means: 'a hired driver for your car', say: 'deh-ree-oon-juhn' },
      { term: '사이다 (saida)', means: 'lemon-lime soda', say: 'sah-ee-dah' },
      { term: '즐겁다 (jeulgeopda)', means: 'to be fun, enjoyable', say: 'jeul-guhp-ttah' },
    ],
    homework: {
      deed: 'Make a Korean business card and write a morning-after message',
      how: '1. Make a simple business card in a document or on an index card: your name in Korean and English, a role, a team. 2. Practice giving it with both hands while saying 명함 한 장 드리겠습니다 and 말씀 많이 들었습니다, and record it on your phone. 3. Write a four-line thank-you message to an imaginary senior after a team dinner, ending in 드림. 4. Keep the card, recording and message together.',
      link: 'https://korean.dict.naver.com/koendict/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'kor302-13',
    title: 'Plan it: choose your scene and map its people',
    minutes: 13,
    goals: [
      'Choose a real conversation scene from your own life for your project',
      'Map each person in it to a level, a name and honorifics',
      'Write a one-page plan with a goal, a length and four dates',
    ],
    steps: [
      {
        say: '안녕하세요! Unit 4 is your project. Over four lessons you make one real thing: a recorded Korean conversation scene from your own life.',
        board: {
          title: 'KOR 302 · Your Project: plan it',
          lines: [
            'The project: a two-minute scene, in Korean',
            'A script, marked for levels and honorifics',
            'A recording in your own voice',
            'A one-page phrase card to keep',
          ],
        },
      },
      { say: 'Four sittings: plan it today, write and record it next, check and improve it third, and finish and show it last. Each homework is that step, for real.' },
      {
        say: 'Pick a scene you may really face. Real beats clever: you will use it, and you will remember it far better.',
        board: {
          title: 'Good scenes',
          lines: [
            'Dinner with a Korean friend’s parents',
            'Your first day at a Korean-owned workplace',
            'A first video call with a language partner',
            'Ordering for your family at a Korean restaurant',
          ],
        },
      },
      { say: 'A good scene has at least two people at different levels. That is what this class is about: one person gets 시 and 님, another gets plain polite or 반말.' },
      { say: 'Worked example: dinner at your friend 민수’s home. His mother and father are there, and so is his younger sister. Three people, three levels.' },
      {
        say: 'Now map the people. For each one, decide four things before you write a word. This map is the heart of the plan.',
        board: {
          title: 'The people map (worked example)',
          lines: [
            'Mother: elder · polite + 시 · 어머님',
            'Father: elder · polite + 시 · 아버님',
            '민수: friend, same age · 반말 · 민수야',
            'Sister: younger, just met · polite · name + 씨',
          ],
        },
      },
      { say: 'Note the sister. She is younger, but you have just met, so you start polite. 반말 comes only if someone offers it, as you learned in lesson one.' },
      { say: 'Next, the length. Aim for 12 to 16 lines, about two minutes spoken. Longer than that and you will not polish it. Shorter and it will not show much.' },
      { say: 'Then the goal, in one sentence: who it is for and what it shows. For example: “A scene for my tutor, showing I can switch levels at a family dinner.”' },
      {
        say: 'Write the whole plan on one page. Here is what goes on it.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Scene and goal (one sentence)',
            'The people map: level, name, 시 or not',
            '12–16 lines, about two minutes',
            'Tools: a document, your phone’s recorder, a dictionary',
            'Four dates: plan, write and record, check, finish',
          ],
        },
      },
      { say: 'Tools are free: a document on your computer, the voice recorder on your phone, and Naver’s Korean-English dictionary for any word you need.' },
      { say: 'A word on privacy: if you base it on real people, change their names. The scene is yours to share, and theirs should stay private.' },
      ph('초대해 주셔서 감사합니다', 'chodaehae jusyeoseo gamsahamnida', 'choh-deh-heh joo-shuh-suh gahm-sah-hahm-nee-dah', 'Thank you for inviting me'),
      ph('별거 아니지만 받으세요', 'byeolgeo anijiman badeuseyo', 'byuhl-guh ah-nee-jee-mahn bah-deu-seh-yoh', 'It’s nothing much, but please take it'),
      ph('집이 정말 예쁘네요', 'jibi jeongmal yeppeuneyo', 'jee-bee juhng-mahl yeh-ppeu-neh-yoh', 'Your home is really lovely'),
      ph('민수야, 오랜만이야!', 'minsuya, oraenmaniya', 'meen-soo-yah, oh-rehn-mah-nee-yah', 'Minsu, long time no see!'),
      sp('초대해 주셔서 감사합니다', 'chodaehae jusyeoseo gamsahamnida', 'choh-deh-heh joo-shuh-suh gahm-sah-hahm-nee-dah', 'Thank you for inviting me'),
      sp('별거 아니지만 받으세요', 'byeolgeo anijiman badeuseyo', 'byuhl-guh ah-nee-jee-mahn bah-deu-seh-yoh', 'It’s nothing much, but please take it'),
      sp('민수야, 오랜만이야!', 'minsuya, oraenmaniya', 'meen-soo-yah, oh-rehn-mah-nee-yah', 'Minsu, long time no see!'),
      {
        check: {
          ask: 'In the dinner scene, what do you call 민수’s mother?',
          replies: ['어머님', '민수 엄마 씨', '아줌마'],
          right: 0,
          why: '어머님 is the respectful word for a friend’s mother. 씨 is never added to a family word, and 아줌마 is too blunt for her.',
        },
      },
      {
        check: {
          ask: 'Your scene has 민수’s younger sister, whom you just met. Which level do you plan for her?',
          replies: ['반말, because she is younger', 'Polite, until someone offers 반말', 'Formal -ㅂ니다 only'],
          right: 1,
          why: 'Even a younger person you have just met gets polite speech. 반말 waits for an offer.',
        },
      },
      tr('Thank you for inviting me.', ['초대해 주셔서 감사합니다', '초대해 주셔서 감사해요', '초대해 줘서 고마워', 'chodaehae jusyeoseo gamsahamnida', 'chodaehae jusyeoseo gamsahaeyo', 'chodaehae jwoseo gomawo'], 'chodae + hae jusyeoseo + gamsahamnida'),
      tr('Your home is really lovely.', ['집이 정말 예쁘네요', '집이 진짜 예쁘네요', '집이 정말 예뻐요', '댁이 정말 예쁘네요', 'jibi jeongmal yeppeuneyo', 'jibi jinjja yeppeuneyo', 'jibi jeongmal yeppeoyo', 'daegi jeongmal yeppeuneyo'], 'jibi + jeongmal + yeppeu…'),
      {
        listen: {
          text: '별거 아니지만 받으세요',
          ask: 'When would you say this?',
          replies: ['When handing over a small gift', 'When refusing food', 'When leaving work'],
          right: 0,
          why: '별거 아니지만 is “it’s nothing much, but,” and 받으세요 is “please take it.” Guests say it as they give a gift.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your scene in one sentence, then list each person in it with their level, what you will call them, and whether they get 시.',
          example: 'Dinner at 민수’s home. Mother: polite + 시, 어머님. Father: polite + 시, 아버님. 민수: 반말, 민수야. Sister: polite, 지연 씨.',
        },
      },
      { say: '잘했어요! Your plan is the map for everything that follows. Next time you write the script and record it.' },
    ],
    recap: [
      'Your project: a two-minute recorded scene from your own life, with a marked script and a phrase card.',
      'Pick a real scene with at least two people at different levels.',
      'Map each person first: their level, what you call them, and whether they get 시. Start polite with anyone new.',
      'One page: goal, people map, 12–16 lines, free tools, four dates. Change real people’s names.',
    ],
    words: [
      { term: '초대하다 (chodaehada)', means: 'to invite', say: 'choh-deh-hah-dah' },
      { term: '아버님 (abeonim)', means: 'father (respectful; a friend’s father)', say: 'ah-buh-neem' },
      { term: '여동생 (yeodongsaeng)', means: 'younger sister', say: 'yuh-dohng-saeng' },
      { term: '받다 (batda)', means: 'to receive, take', say: 'baht-ttah' },
      { term: '예쁘다 (yeppeuda)', means: 'to be pretty, lovely', say: 'yeh-ppeu-dah' },
      { term: '대본 (daebon)', means: 'script', say: 'deh-bohn' },
      { term: '장면 (jangmyeon)', means: 'scene', say: 'jahng-myuhn' },
      { term: '계획 (gyehoek)', means: 'plan', say: 'gyeh-hwek' },
      { term: '녹음 (nogeum)', means: 'recording (audio)', say: 'noh-geum' },
    ],
    homework: {
      deed: 'Choose your scene and write the one-page project plan',
      how: '1. Pick a real scene you may face, with two or more people at different levels. 2. Write your goal in one sentence. 3. Make the people map: for each person, their level, what you will call them, and whether they get 시. 4. Set a length of 12 to 16 lines. 5. Write four dates for the next four steps. 6. Save the page in a folder named kor-scene.',
      link: 'https://korean.dict.naver.com/koendict/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'kor302-14',
    title: 'Do it: write the script and record it',
    minutes: 14,
    goals: [
      'Write your scene line by line, keeping each person’s level',
      'Mark every line for its level and its honorifics',
      'Record the scene clearly in your own voice',
    ],
    steps: [
      {
        say: '안녕하세요! Today you build the project. First the script, line by line, then the recording. Have your people map open beside you.',
        board: {
          title: 'KOR 302 · Your Project: do it',
          lines: [
            'Write the lines from your people map',
            'Mark each line: level and 시',
            'Practice by shadowing',
            'Record two takes, keep the better one',
          ],
        },
      },
      {
        say: 'Worked example: the first four lines of the dinner scene. Watch how each line follows the map.',
        board: {
          title: 'The dinner scene, lines 1–4',
          lines: [
            'Me → 어머님: 안녕하세요, 초대해 주셔서 감사합니다.',
            '어머님 → me: 어서 와요. 들어오세요.',
            'Me → 민수: 민수야, 오랜만이야!',
            'Me → 어머님: 이거 별거 아니지만 받으세요.',
          ],
        },
      },
      { say: 'Line two is the mother. She is older, so she may speak plainer to you. That is fine. Only YOUR lines must honor her.' },
      { say: 'Your turn: line five. The mother serves food. What do you say? 잘 먹겠습니다. Line six, to 민수: 와, 진짜 맛있겠다! Casual to him.' },
      {
        say: 'Now mark every line. A short code in the margin lets you check the whole script at a glance.',
        board: {
          title: 'Mark each line',
          lines: [
            'F = formal   P = polite   C = casual (반말)',
            '시 = honors the doer   H = humble (드리다, 여쭤보다)',
            'Line 1: P, 시 (주셔서)',
            'Line 3: C',
            'Line 4: P, 시 (받으세요)',
          ],
        },
      },
      { say: 'Use at least one of each: a formal line, a polite line, a casual line, one 시 verb and one humble verb. That shows the whole class in two minutes.' },
      { say: 'A good spot for formal: the first greeting to the father, 처음 뵙겠습니다. A good spot for humble: offering to help clear the table, 제가 도와 드릴게요.' },
      { say: 'Keep lines short: one idea each, under about 12 words. Short lines are easier to say well, and that is what the recording needs.' },
      { say: 'Next, practice. Shadowing works: play a native speaker saying a similar line, then say it right after, copying the rhythm and the melody.' },
      { say: 'Good free sources for shadowing: the audio in Naver’s dictionary, the sample sentences there, and scenes from Korean shows with Korean subtitles.' },
      {
        say: 'Then record. Your phone’s voice recorder is all you need. A few habits make a big difference.',
        board: {
          title: 'Recording tips',
          lines: [
            'A quiet room with soft things around (a closet works)',
            'Phone about 8–12 inches (20–30 cm) from your mouth',
            'Say who speaks before each line, or change your voice',
            'Two full takes; keep the better one',
          ],
        },
      },
      { say: 'Do not chase perfect. A clear, honest recording with a few small slips is a real result. You will improve it next lesson.' },
      { say: 'Save it all in your kor-scene folder: the script with marks, and the recording named with the date. Version 1 is done.' },
      ph('잘 먹겠습니다', 'jal meokgesseumnida', 'jahl muhk-kkeh-sseum-nee-dah', 'Thank you for the meal (before eating)'),
      ph('와, 진짜 맛있겠다!', 'wa, jinjja masitgetda', 'wah, jeen-jjah mah-sheet-kkeht-ttah', 'Wow, this looks so good! (casual)'),
      ph('어머님, 어떻게 만드셨어요?', 'eomeonim, eotteoke mandeusyeosseoyo', 'uh-muh-neem, uh-ttuh-keh mahn-deu-shuh-ssuh-yoh', 'How did you make this? (to a friend’s mother)'),
      ph('제가 도와 드릴게요', 'jega dowa deurilgeyo', 'jeh-gah doh-wah deu-reel-geh-yoh', 'Let me help you'),
      sp('어머님, 어떻게 만드셨어요?', 'eomeonim, eotteoke mandeusyeosseoyo', 'uh-muh-neem, uh-ttuh-keh mahn-deu-shuh-ssuh-yoh', 'How did you make this? (to a friend’s mother)'),
      sp('와, 진짜 맛있겠다!', 'wa, jinjja masitgetda', 'wah, jeen-jjah mah-sheet-kkeht-ttah', 'Wow, this looks so good! (casual)'),
      sp('제가 도와 드릴게요', 'jega dowa deurilgeyo', 'jeh-gah doh-wah deu-reel-geh-yoh', 'Let me help you'),
      {
        check: {
          ask: 'In your script, you ask 민수’s mother how she made the dish. Which line fits your map?',
          replies: ['어떻게 만들었어?', '어머님, 어떻게 만드셨어요?', '어떻게 만들었습니까, 어머님님?'],
          right: 1,
          why: 'She gets polite + 시: 만드셨어요 (ㄹ drops before 시). 만들었어 is 반말, and 님 is never doubled.',
        },
      },
      {
        check: {
          ask: 'What is the best way to practice a line before recording?',
          replies: ['Read it silently ten times', 'Shadow it: hear a native line, then copy its rhythm right after', 'Only record, never practice'],
          right: 1,
          why: 'Shadowing trains your mouth and ear together. Silent reading does not train the sound.',
        },
      },
      tr('How did you make this? (to a friend’s mother)', ['어머님, 어떻게 만드셨어요?', '어떻게 만드셨어요?', '어머님, 이거 어떻게 만드셨어요?', 'eomeonim, eotteoke mandeusyeosseoyo', 'eotteoke mandeusyeosseoyo', 'eomeonim, igeo eotteoke mandeusyeosseoyo'], 'eotteoke + mandeu + syeosseoyo'),
      tr('Let me help you. (humble)', ['제가 도와 드릴게요', '제가 도와 드리겠습니다', '도와 드릴게요', 'jega dowa deurilgeyo', 'jega dowa deurigesseumnida', 'dowa deurilgeyo'], 'jega + dowa + deurilgeyo'),
      {
        listen: {
          text: '어서 와요. 들어오세요',
          ask: 'What is the host saying?',
          replies: ['Please leave now', 'Welcome, come on in', 'Please wait outside'],
          right: 1,
          why: '어서 와요 is “welcome,” and 들어오세요 is “please come in.” A host says it at the door.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the first four lines of your own scene, each with its speaker and its mark (F, P, C, 시, H).',
          example: 'Me → 아버님: 처음 뵙겠습니다 (F, H). Me → 민수: 민수야, 오랜만이야 (C). Me → 어머님: 초대해 주셔서 감사합니다 (P, 시).',
        },
      },
      { say: '잘했어요! You have a script and a recording. Next lesson you check them, ask a real listener, and make version 2.' },
    ],
    recap: [
      'Write each line from your people map. Only your lines must honor the elders; they may speak plainer to you.',
      'Mark every line: F, P or C for the level, 시 for honoring, H for humble. Use each at least once.',
      'Keep lines short, practice by shadowing, and record two takes on your phone in a quiet room.',
      'Save the marked script and the dated recording as version 1.',
    ],
    words: [
      { term: '쉐도잉 (swedoing)', means: 'shadowing (repeating right after audio)', say: 'shweh-doh-eeng' },
      { term: '들어오세요 (deureooseyo)', means: 'please come in', say: 'deu-ruh-oh-seh-yoh' },
      { term: '만드셨어요 (mandeusyeosseoyo)', means: 'made (honorific)', say: 'mahn-deu-shuh-ssuh-yoh' },
      { term: '맛있겠다 (masitgetda)', means: 'it looks delicious (casual)', say: 'mah-sheet-kkeht-ttah' },
      { term: '도와 드리다 (dowa deurida)', means: 'to help (humble)', say: 'doh-wah deu-ree-dah' },
      { term: '줄 (jul)', means: 'a line (of text)', say: 'jool' },
      { term: '목소리 (moksori)', means: 'voice', say: 'mohk-soh-ree' },
      { term: '연습 (yeonseup)', means: 'practice', say: 'yuhn-seup' },
    ],
    homework: {
      deed: 'Write your marked 12–16 line script and record version 1',
      how: '1. Write your scene, 12 to 16 short lines, following your people map. 2. Mark each line F, P or C, plus 시 or H where they apply. Check you have at least one of each. 3. Shadow five of the hardest lines with dictionary audio. 4. Record the whole scene twice on your phone in a quiet room. 5. Save the script and the better take, named with the date, in your kor-scene folder.',
      link: 'https://korean.dict.naver.com/koendict/',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'kor302-15',
    title: 'Check and improve: test your scene and ask a listener',
    minutes: 14,
    goals: [
      'Check your script line by line with a five-point checklist',
      'Ask a real Korean speaker for specific, useful feedback',
      'Keep a change log and record an improved version 2',
    ],
    steps: [
      {
        say: '안녕하세요! Version 1 exists. Today you find what is wrong with it, before anyone else does, and then ask a real listener to find the rest.',
        board: {
          title: 'KOR 302 · Your Project: check it',
          lines: [
            'Check the script: the five-point list',
            'Listen to the recording, script in hand',
            'Ask one real listener three questions',
            'Log every change; record version 2',
          ],
        },
      },
      {
        say: 'Here is the checklist. Go through your script once for each point. One pass per point catches far more than one pass for everything.',
        board: {
          title: 'The five-point checklist',
          lines: [
            '1. Each pair keeps one level all through',
            '2. Pronouns match: 저/제가 or 나/내가',
            '3. 시 on elders’ actions, never on mine',
            '4. Humble verbs when I act for them',
            '5. Titles right; no 님 or 씨 on myself',
          ],
        },
      },
      { say: 'Worked example. A learner’s line to the father: 아버님, 저 내일 또 올게. Point 1 fails: 올게 is 반말. Point 2 fails: 저 does not go with 반말.' },
      { say: 'The fix: 아버님, 내일 또 올게요. Better still, honor him as the receiver: 내일 또 찾아뵐게요, “I will come to see you again.”' },
      { say: 'Your turn: 민수’s mother says 많이 먹어요, and you answer 네, 많이 드실게요. Which point fails? Point 3: you put 시 on yourself. Say 많이 먹을게요.' },
      {
        say: 'Next, listen to your recording with the script in hand. Mark each place where the sound is off, where you hesitate, or where it is too fast.',
        board: {
          title: 'Listening back',
          lines: [
            'Mark: wrong sound, hesitation, too fast',
            'Common: ㅂ before ㄴ → m (감사합니다)',
            'Common: 어 vs 오 (어머님, 오세요)',
            'Common: ㅆ is tense (있어요, 맛있어요)',
          ],
        },
      },
      { say: 'Then one real listener who has agreed to help: a Korean-speaking friend, a tutor, or a partner on a free exchange app like HelloTalk or Tandem.' },
      { say: 'Ask specific questions. “Is it good?” gets a polite “yes.” “Does line 4 sound natural to a friend’s mother?” gets a real answer.' },
      {
        say: 'Three good questions to send with your recording. Keep the message short and thank them, whatever they say.',
        board: {
          title: 'Three questions for your listener',
          lines: [
            'Which line sounds least natural?',
            'Is any line too casual or too stiff for that person?',
            'Which sound should I fix first?',
          ],
        },
      },
      { say: 'A machine translator can catch a wrong word, but it will not tell you if a line is too casual for an elder. For levels, trust a person.' },
      { say: 'Keep a change log: the line number, what you changed, why, and who suggested it. It shows how you improved, and it is great to talk about later.' },
      { say: 'Then record version 2 with every fix. Keep version 1, too. Hearing the two side by side is the best proof of progress you will ever get.' },
      ph('이 문장이 자연스러워요?', 'i munjangi jayeonseureowoyo', 'ee moon-jahng-ee jah-yuhn-seu-ruh-wuh-yoh', 'Does this sentence sound natural?'),
      ph('어색한 부분이 있으면 말해 주세요', 'eosaekan bubuni isseumyeon malhae juseyo', 'uh-seh-kan boo-boo-nee ee-sseu-myuhn mahl-heh joo-seh-yoh', 'Please tell me if any part is awkward'),
      ph('한번 들어 주시겠어요?', 'hanbeon deureo jusigesseoyo', 'hahn-buhn deu-ruh joo-shee-geh-ssuh-yoh', 'Could you listen to it once?'),
      ph('고쳐 주셔서 감사합니다', 'gochyeo jusyeoseo gamsahamnida', 'goh-chuh joo-shuh-suh gahm-sah-hahm-nee-dah', 'Thank you for correcting me'),
      sp('이 문장이 자연스러워요?', 'i munjangi jayeonseureowoyo', 'ee moon-jahng-ee jah-yuhn-seu-ruh-wuh-yoh', 'Does this sentence sound natural?'),
      sp('한번 들어 주시겠어요?', 'hanbeon deureo jusigesseoyo', 'hahn-buhn deu-ruh joo-shee-geh-ssuh-yoh', 'Could you listen to it once?'),
      sp('고쳐 주셔서 감사합니다', 'gochyeo jusyeoseo gamsahamnida', 'goh-chuh joo-shuh-suh gahm-sah-hahm-nee-dah', 'Thank you for correcting me'),
      {
        check: {
          ask: 'Your line to an elder reads 네, 많이 드실게요. What is wrong?',
          replies: ['Nothing; it is very polite', 'You put 시 on your own action; say 많이 먹을게요', 'It should be 반말'],
          right: 1,
          why: '드시다 and -(으)시- honor the doer. You are the one eating, so you never honor yourself: 많이 먹을게요.',
        },
      },
      {
        check: {
          ask: 'Which question will get the most useful feedback?',
          replies: ['Is my Korean good?', 'Does line 4 sound too casual for a friend’s mother?', 'Do you like it?'],
          right: 1,
          why: 'A specific question gets a specific answer. General questions often get a polite “yes” and nothing to fix.',
        },
      },
      {
        lab: {
          title: 'Minji reviews your scene',
          at: 0,
          intro: 'Come to the demonstration table. Minji has agreed to listen to your scene. Let us use her time well.',
          steps: [
            {
              do: 'Send her the recording',
              ask: 'Which message do you send with it?',
              replies: ['이거 들어 봐', '바쁘신데 죄송해요. 한번 들어 주시겠어요?', 'Check this'],
              right: 1,
              why: '“Sorry, I know you are busy. Could you listen to it once?” is polite and clear. 이거 들어 봐 is 반말 to someone you have not agreed it with.',
            },
            {
              do: 'Minji: 4번 줄이 좀 어색해요',
              ask: 'What is she telling you?',
              replies: ['Line 4 is a bit awkward', 'Line 4 is perfect', 'Line 4 is too short'],
              right: 0,
              why: '4번 줄 is line 4, and 어색해요 is “it is awkward.” Ask her why, and write it in your change log.',
            },
            {
              do: 'She suggests 찾아뵐게요 for 올게요',
              ask: 'Why is it better with the father?',
              replies: ['It is shorter', 'It is humble: you come to see a respected person', 'It is casual'],
              right: 1,
              why: '찾아뵙다 is the humble “come to see.” It lowers you and honors him, which fits your people map.',
            },
            { do: 'Thank her and log the changes', see: 'You say 고쳐 주셔서 감사합니다. In your log: line 4, 올게요 → 찾아뵐게요, more humble for an elder, suggested by Minji. Two more lines follow the same way.' },
          ],
          record: 'Write the first three rows of your change log: line, change, why, who suggested it.',
          after: 'Clear questions, a grateful thank-you, and a written log. That is how professionals take feedback too.',
        },
      },
      tr('Does this sentence sound natural?', ['이 문장이 자연스러워요?', '이 문장 자연스러워요?', '이 문장이 자연스럽습니까?', 'i munjangi jayeonseureowoyo', 'i munjang jayeonseureowoyo', 'i munjangi jayeonseureopseumnikka'], 'i munjangi + jayeonseu + reowoyo'),
      tr('Thank you for correcting me.', ['고쳐 주셔서 감사합니다', '고쳐 주셔서 감사해요', '고쳐 줘서 고마워', 'gochyeo jusyeoseo gamsahamnida', 'gochyeo jusyeoseo gamsahaeyo', 'gochyeo jwoseo gomawo'], 'gochyeo + jusyeoseo + gamsa…'),
      {
        listen: {
          text: '이 부분은 좀 딱딱해요',
          ask: 'What is the feedback?',
          replies: ['This part is a bit stiff', 'This part is too fast', 'This part is perfect'],
          right: 0,
          why: '딱딱하다 means “hard” or “stiff.” Said of speech, the line sounds too formal for the person, so loosen it a level.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how you checked and improved your scene, and why you kept version 1.',
          look: ['checklist', 'listener', 'change log', 'version'],
          model: 'I checked the script once per point on the checklist, listened back with the script, and asked one listener three specific questions. I logged each change and recorded version 2. Version 1 shows how far I came.',
        },
      },
      { say: '잘했어요! Version 2 is better, and you can show why. Next lesson: finish it, and learn to talk about it.' },
    ],
    recap: [
      'Check one point per pass: one level per pair, matching pronouns, 시 on elders only, humble verbs, titles.',
      'Listen back with the script in hand, marking wrong sounds, hesitations and rushing.',
      'Ask one willing listener three specific questions. For speech levels, trust a person over a machine.',
      'Keep a change log, record version 2, and keep version 1 to show your progress.',
    ],
    words: [
      { term: '자연스럽다 (jayeonseureopda)', means: 'to sound natural', say: 'jah-yuhn-seu-ruhp-ttah' },
      { term: '어색하다 (eosaekada)', means: 'to be awkward', say: 'uh-seh-kah-dah' },
      { term: '딱딱하다 (ttakttakada)', means: 'to be stiff, too formal', say: 'ttahk-ttah-kah-dah' },
      { term: '고치다 (gochida)', means: 'to fix, correct', say: 'goh-chee-dah' },
      { term: '부분 (bubun)', means: 'part, section', say: 'boo-boon' },
      { term: '찾아뵙다 (chajaboepda)', means: 'to come to see (humble)', say: 'chah-jah-bwep-ttah' },
      { term: '발음 (bareum)', means: 'pronunciation', say: 'bah-reum' },
      { term: '언어 교환 (eoneo gyohwan)', means: 'language exchange', say: 'uh-nuh gyoh-hwahn' },
    ],
    homework: {
      deed: 'Check your scene, get one listener’s feedback, and record version 2',
      how: '1. Go through your script five times, once per checklist point, and fix what you find. 2. Listen to version 1 with the script and mark sounds, pauses and rushing. 3. Send the recording to one Korean speaker who has agreed to help, with three specific questions. Use only apps and people you trust, and share no private details. 4. Keep a change log. 5. Record version 2 and save both versions.',
      link: 'https://www.hellotalk.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'kor302-16',
    title: 'Finish and show it: phrase card, résumé line, next steps',
    minutes: 13,
    goals: [
      'Finish your scene as a package: script, recording and phrase card',
      'Describe your Korean honestly on a résumé and in an interview',
      'Choose your next steps, such as the TOPIK test',
    ],
    steps: [
      {
        say: '안녕하세요! The last sitting. Your scene is checked and improved. Today you finish it, learn to talk about it, and plan what comes next.',
        board: {
          title: 'KOR 302 · Your Project: show it',
          lines: [
            'The package: script, recording, phrase card',
            'A résumé line that is true',
            'A 30-second story for interviews',
            'What to learn next',
          ],
        },
      },
      {
        say: 'First, the phrase card: one page you can carry. Pull the ten most useful lines from your scene, grouped by who you say them to.',
        board: {
          title: 'The phrase card',
          lines: [
            'To elders: polite + 시 (드세요, 초대해 주셔서…)',
            'To peers: polite (name + 씨)',
            'To close friends: 반말 (민수야, 고마워)',
            'Each line: Korean, sounds-like, English',
          ],
        },
      },
      { say: 'Then the package: one folder with the script in Korean and English, the marked version, both recordings, the change log, and the phrase card as a PDF.' },
      { say: 'Open the PDF on a second device to make sure the hangul shows. A missing font turns Korean into empty boxes, the first thing a reader would see.' },
      {
        say: 'Now, how to name it. A résumé line must be true and specific. Say what you can do, not a vague level you cannot prove.',
        board: {
          title: 'A true résumé line',
          lines: [
            '✓ Korean: conversational; uses formal, polite and',
            '   casual speech and honorifics in work and family settings',
            '✓ Project: scripted and recorded a two-minute scene',
            '✗ “Fluent in Korean”   (unless it is true)',
          ],
        },
      },
      { say: 'If you take a test, name it and the level. Until then, describe what you can do. An interviewer may switch to Korean, so be ready.' },
      {
        say: 'For interviews, a 30-second story. Use four parts: the situation, the task, what you did, and the result.',
        board: {
          title: 'The 30-second story',
          lines: [
            'Situation: I wanted to speak well at a Korean family dinner',
            'Task: handle three speech levels in one scene',
            'Action: planned, scripted, recorded, got feedback',
            'Result: version 2, with a log of every fix',
          ],
        },
      },
      { say: 'If they ask in Korean, a short answer works: 한국어로 간단한 대화를 할 수 있어요. “I can hold a simple conversation in Korean.”' },
      { say: 'Next steps. Many learners take TOPIK, the official Test of Proficiency in Korean. TOPIK I covers levels 1 and 2, and TOPIK II levels 3 to 6.' },
      { say: 'TOPIK is held several times a year, including at sites in the U.S. Dates and places change, so check the official site before you plan.' },
      { say: 'Keep the habit too: one language exchange a week, one drama scene a week where you log who uses which level, and one new honorific verb.' },
      { say: 'And share it. Send the finished scene to the listener who helped you, with thanks. Ask one more question: what should I work on next?' },
      ph('한국어로 간단한 대화를 할 수 있어요', '', 'hahn-gu-guh-roh gahn-dahn-hahn deh-hwah-reul hahl ssoo ee-ssuh-yoh', 'I can hold a simple conversation in Korean'),
      ph('한국어를 이 년 동안 공부했어요', '', 'hahn-gu-guh-reul ee nyuhn dohng-ahn gohng-boo-heh-ssuh-yoh', 'I have studied Korean for two years'),
      ph('시간 내 주셔서 감사합니다', 'sigan nae jusyeoseo gamsahamnida', 'shee-gahn neh joo-shuh-suh gahm-sah-hahm-nee-dah', 'Thank you for your time'),
      ph('앞으로도 열심히 공부하겠습니다', '', 'ah-peu-roh-doh yuhl-sheem-hee gohng-boo-hah-geh-sseum-nee-dah', 'I will keep studying hard'),
      sp('한국어로 간단한 대화를 할 수 있어요', '', 'hahn-gu-guh-roh gahn-dahn-hahn deh-hwah-reul hahl ssoo ee-ssuh-yoh', 'I can hold a simple conversation in Korean'),
      sp('시간 내 주셔서 감사합니다', 'sigan nae jusyeoseo gamsahamnida', 'shee-gahn neh joo-shuh-suh gahm-sah-hahm-nee-dah', 'Thank you for your time'),
      sp('앞으로도 열심히 공부하겠습니다', '', 'ah-peu-roh-doh yuhl-sheem-hee gohng-boo-hah-geh-sseum-nee-dah', 'I will keep studying hard'),
      {
        check: {
          ask: 'You have never taken a Korean test, and you can hold simple conversations. Which résumé line is best?',
          replies: ['Fluent in Korean', 'Korean: conversational; uses formal, polite and casual levels and honorifics', 'Native-level Korean'],
          right: 1,
          why: 'Say what you can really do. “Fluent” or “native” invites a test you may not pass, and an honest, specific line is more convincing.',
        },
      },
      {
        check: {
          ask: 'Which TOPIK covers the higher levels, 3 to 6?',
          replies: ['TOPIK I', 'TOPIK II', 'Neither; there are only two levels'],
          right: 1,
          why: 'TOPIK I gives levels 1 and 2, and TOPIK II gives levels 3 to 6. Check the official site for dates and places.',
        },
      },
      tr('I can hold a simple conversation in Korean.', ['한국어로 간단한 대화를 할 수 있어요', '한국어로 간단한 대화를 할 수 있습니다', '한국어로 간단한 대화 할 수 있어요', 'hangugeoro gandanhan daehwareul hal su isseoyo', 'hangugeoro gandanhan daehwareul hal su itseumnida', 'hangugeoro gandanhan daehwa hal su isseoyo'], 'hangugeoro + gandanhan daehwa + … hal su isseoyo'),
      tr('Thank you for your time.', ['시간 내 주셔서 감사합니다', '시간 내 주셔서 감사해요', '시간 내주셔서 감사합니다', 'sigan nae jusyeoseo gamsahamnida', 'sigan nae jusyeoseo gamsahaeyo', 'sigan naejusyeoseo gamsahamnida'], 'sigan + nae jusyeoseo + gamsahamnida'),
      {
        listen: {
          text: '한국어를 얼마나 오래 공부했어요?',
          ask: 'What does the interviewer want to know?',
          replies: ['Where you studied Korean', 'How long you have studied Korean', 'Why you study Korean'],
          right: 1,
          why: '얼마나 오래 is “how long.” Answer with a time: 이 년 동안 공부했어요, “I studied for two years.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your résumé line and your 30-second story, then one next step you will take this month.',
          example: 'Korean: conversational; uses all three speech levels and honorifics. Story: situation, task, action, result. Next: book a weekly language exchange.',
        },
      },
      { say: '정말 수고하셨습니다! You can speak, honor, address and dine with respect, and you have a scene to prove it. 다음에 또 만나요!' },
    ],
    recap: [
      'Finish with one folder: script, marked version, both recordings, change log and a phrase card PDF. Check the hangul shows.',
      'A résumé line says what you can really do. Do not claim “fluent” unless it is true.',
      'Tell a 30-second story: situation, task, action, result. Be ready for a question in Korean.',
      'Next: TOPIK (I for levels 1–2, II for 3–6), a weekly language exchange, and a level log from dramas.',
    ],
    words: [
      { term: '간단하다 (gandanhada)', means: 'to be simple', say: 'gahn-dahn-hah-dah' },
      { term: '대화 (daehwa)', means: 'conversation', say: 'deh-hwah' },
      { term: '-(으)ㄹ 수 있다 (-(eu)l su itda)', means: 'can, be able to', say: 'l ssoo eet-ttah' },
      { term: '동안 (dongan)', means: 'for (a length of time)', say: 'dohng-ahn' },
      { term: '이력서 (iryeokseo)', means: 'résumé', say: 'ee-ryuhk-ssuh' },
      { term: '면접 (myeonjeop)', means: 'job interview', say: 'myuhn-juhp' },
      { term: '시험 (siheom)', means: 'test, exam', say: 'shee-huhm' },
      { term: '앞으로 (apeuro)', means: 'from now on', say: 'ah-peu-roh' },
      { term: '열심히 (yeolsimhi)', means: 'hard, diligently', say: 'yuhl-sheem-hee' },
    ],
    homework: {
      deed: 'Finish your scene package with a phrase card, résumé line and 30-second story',
      how: '1. Make a one-page phrase card of your ten best lines, grouped by level, each with sounds-like spelling and English. 2. Export it as a PDF and open it on a second device to check the hangul. 3. Put the script, both recordings, the change log and the card in one folder. 4. Write one true résumé line and a 30-second story; say the story aloud twice with a timer. 5. Send the finished scene to your listener with thanks.',
      link: 'https://www.topik.go.kr/',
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
  {
    ask: 'A new coworker texts: 내일 회의 있어요. 자료 가져와. What is the problem?',
    replies: ['It is too formal for a coworker', 'It mixes polite and casual in one message', 'It uses the wrong word for meeting', 'It honors the coworker too much'],
    right: 1,
    why: '있어요 is polite, but 가져와 drops the 요 and is 반말. Keep one level with one person: 가져와요 or 가져오세요.',
  },
  {
    ask: 'Your grandmother ate dinner. Which sentence honors her correctly?',
    replies: ['할머니가 저녁을 먹었어', '할머니께서 저녁을 먹으셨어요', '할머니께서 저녁을 드실게요', '할머니께서 저녁을 드셨어요'],
    right: 3,
    why: '먹다 has its own honorific, 드시다, and the past is 드셨어요. 먹으셨어요 is a learner’s slip, and 드실게요 is a promise form, wrong here.',
  },
  {
    ask: 'You start a new job as an assistant manager (대리). How do you introduce yourself?',
    replies: ['저는 이 대리입니다', '저는 이 대리님입니다', '저는 이 대리 씨입니다', '이 대리님이에요'],
    right: 0,
    why: 'You never put 님 or 씨 on yourself. Others will call you 이 대리님, but you say 이 대리입니다.',
  },
  {
    ask: 'A coworker says 생각해 볼게요 after a long pause when you invite her out. What does it most likely mean?',
    replies: ['Yes, she will definitely come', 'She wants you to ask again tomorrow', 'Probably no, said kindly', 'She did not hear you'],
    right: 2,
    why: 'With a pause, 생각해 볼게요 is often a gentle no. Leave the door open and do not press her.',
  },
  {
    ask: 'Your team leader asks for a file by tomorrow on KakaoTalk. What is the best first reply?',
    replies: ['알았어', 'ㅇㅋ', '그래', '네, 알겠습니다'],
    right: 3,
    why: '네, 알겠습니다 is the standard way to acknowledge a manager. The others are casual.',
  },
  {
    ask: 'At a café counter, a customer asks if a cake contains nuts, and you are not sure. What do you do?',
    replies: ['Say 아마 없어요, “probably not”', 'Say 확인해 드릴게요, check the label or ask the manager, then report exactly', 'Tell her to taste a little first', 'Change the subject'],
    right: 1,
    why: 'An allergy can be dangerous. Never guess: check the label or the manager, and tell her exactly what you found.',
  },
  {
    ask: 'At a U.S. school office, a Korean-speaking grandmother wants to discuss her grandson’s grades with the teacher. What should the volunteer do?',
    replies: ['Ask the office to arrange a trained interpreter for the meeting', 'Ask the grandson to interpret', 'Interpret the whole meeting alone', 'Tell her the school cannot help'],
    right: 0,
    why: 'A talk about a child’s learning needs a trained interpreter, and U.S. guidance says schools should not use students to interpret.',
  },
  {
    ask: 'You must leave a 회식 while your seniors stay. What do you say?',
    replies: ['잘 먹겠습니다', '나 간다', '먼저 들어가 보겠습니다', '어서 오세요'],
    right: 2,
    why: '먼저 들어가 보겠습니다 is the polite “I’ll head home first.” 나 간다 is 반말, and 잘 먹겠습니다 is said before a meal.',
  },
  {
    ask: 'Your project script has this line to a friend’s father: 아버님, 저 내일 또 올게. What is the best fix?',
    replies: ['아버님, 나 내일 또 올게', '아버님, 내일 또 오실게요', '아버님, 내일 또 올래', '아버님, 내일 또 찾아뵐게요'],
    right: 3,
    why: '올게 is 반말, and 저 does not go with it. 찾아뵐게요 is polite and humble: you come to see a respected person. Never put 시 on your own action.',
  },
  {
    ask: 'You can hold simple conversations in Korean and have taken no test. Which résumé line is best?',
    replies: ['Fluent in Korean', 'Korean: conversational; uses formal, polite and casual speech and honorifics', 'Native-level Korean', 'TOPIK level 6'],
    right: 1,
    why: 'Say what you can really do, specifically. Claiming fluency or a test level you do not have invites a check you may not pass.',
  },
];
