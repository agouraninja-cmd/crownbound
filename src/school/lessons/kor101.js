// KOR 101 — First Words & Hangul. Professor Soyeon Namgung, the Hangul Room in
// the Morning Calm Pavilion. The first Korean class: the ten first consonants
// and the vowels (with the y-vowels) and how a syllable block is stacked; the
// aspirated, tense and combined letters; final consonants (batchim) and how a
// sound jumps to the next block; then the polite greetings and “저는 … 이에요/예요”.
// Everything Korean is written in hangul, with the Revised Romanization first
// and a plain-letter respelling after the dot. Respelling uses lower case
// (Korean has no word stress). 합니다-type endings are given as the set phrases
// they are; the -요 polite style waits for KOR 102. The shape of a lesson is
// in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'kor101-1',
    title: 'Hangul vowels and first consonants: building a block',
    minutes: 13,
    goals: [
      'Say ten consonants and the vowels, y-vowels included',
      'Stack a consonant and a vowel into a syllable block',
      'Read your first Korean words aloud',
    ],
    steps: [
      {
        say: '안녕하세요! Welcome to the Hangul Room. I’m Professor Namgung. I taught first graders to read, so I will be gentle with you.',
        board: {
          title: 'KOR 101 · Hangul, first steps',
          lines: [
            'Hangul: 14 basic consonants + 10 vowels = 24 letters',
            'Letters stack into square syllable blocks',
            'Today: 10 consonants, the vowels, and the stacking',
          ],
        },
      },
      { say: 'Hangul was designed on purpose. King Sejong introduced it in 1446 so ordinary people could read. You can learn it in an afternoon.' },
      {
        say: 'First, ten consonants. Say each one with me.',
        board: {
          title: 'Ten first consonants',
          lines: [
            'ㄱ g    ㄴ n    ㄷ d    ㄹ r/l    ㅁ m',
            'ㅂ b    ㅅ s    ㅇ silent    ㅈ j    ㅎ h',
            'ㅅ sounds like “sh” before ㅣ',
            'ㄱ ㄷ ㅂ ㅈ fall between g/k, d/t, b/p and j/ch in English',
          ],
        },
      },
      { say: 'The consonants are drawings of your mouth. ㄱ is the back of the tongue, ㄴ the tip behind the teeth, ㅁ the closed lips, ㅅ a tooth.' },
      {
        say: 'Now the vowels. There are six basic ones, and four more that add a “y” by adding one stroke.',
        board: {
          title: 'The vowels',
          lines: [
            'ㅏ a (ah)    ㅓ eo (uh)    ㅗ o (oh)',
            'ㅜ u (oo)    ㅡ eu (oo, lips flat)    ㅣ i (ee)',
            'One more stroke adds a y:',
            'ㅑ ya    ㅕ yeo    ㅛ yo    ㅠ yu',
          ],
        },
      },
      { say: 'Two trip English speakers. ㅓ: open your mouth, say “uh” like the u in “cup.” ㅡ: smile with flat lips and say “oo.”' },
      { phrase: { text: 'ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ', say: 'a eo o u eu i · ah, uh, oh, oo, eu (lips flat), ee', means: 'the six basic vowels' } },
      {
        say: 'Now build a block. The consonant comes first. A vertical vowel goes to its right. A horizontal vowel goes underneath.',
        board: {
          title: 'Stacking a block',
          lines: [
            '가 = ㄱ + ㅏ   g + a = ga   (vowel on the right)',
            '구 = ㄱ + ㅜ   g + u = gu   (vowel underneath)',
            '아 = ㅇ + ㅏ   silent + a = a',
            'Read left to right, then top to bottom',
          ],
        },
      },
      { say: 'ㅇ at the start of a block is silent. It holds the place, since every block needs a consonant on top. At the end it says “ng,” in lesson three.' },
      { say: 'Let’s read real words. Each block is one beat, and every beat is even, like Japanese or Spanish. No stressed syllables.' },
      { phrase: { text: '아이', say: 'ai · ah-ee', means: 'child' } },
      { phrase: { text: '나무', say: 'namu · nah-moo', means: 'tree' } },
      { phrase: { text: '우유', say: 'uyu · oo-yoo', means: 'milk' } },
      { phrase: { text: '고기', say: 'gogi · goh-gee', means: 'meat' } },
      {
        say: 'Notice ㄱ in 고기. Between two vowels it sounds like a soft g: gogi. It does not sound like the k in “kick.”',
        board: {
          title: 'Your first words',
          lines: [
            '아이   ai   child',
            '나무   namu   tree',
            '우유   uyu   milk',
            '고기   gogi   meat',
            '모자   moja   hat',
          ],
        },
      },
      { speak: { text: '나무', say: 'namu · nah-moo', means: 'tree' } },
      { speak: { text: '우유', say: 'uyu · oo-yoo', means: 'milk' } },
      { speak: { text: '아이', say: 'ai · ah-ee', means: 'child' } },
      {
        lab: {
          title: 'Stacking blocks with Jihoon',
          at: 1,
          intro: 'Come over to the letter blocks. Jihoon has a tray of wooden letters. You will stack them into words together.',
          steps: [
            { do: 'Set ㄴ down, then ㅏ beside it', see: 'You have 나. Jihoon reads it with a smile: “na.” The ㅏ stands tall, so it sits to the right.' },
            {
              do: 'Pick up ㅁ and ㅜ',
              ask: 'ㅜ lies flat, like a floor. Where does it go?',
              replies: ['To the right of ㅁ', 'Underneath ㅁ', 'On top of ㅁ'],
              right: 1,
              why: 'A horizontal vowel (ㅗ ㅜ ㅡ) goes under its consonant. That makes 무, “mu.”',
            },
            { do: 'Push 나 and 무 side by side', see: '나무: namu, “tree.” Jihoon taps each block as he reads it, na, mu, two even beats.' },
            {
              do: 'Jihoon stacks 모 and 자 for you',
              ask: 'How do you read 모자?',
              replies: ['moja (hat)', 'moza', 'maja'],
              right: 0,
              why: 'ㅁ + ㅗ is mo, and ㅈ + ㅏ is ja. Moja means hat. ㅈ is a soft j.',
            },
          ],
          record: 'Write the two rules for where a vowel goes in a block, with one example block for each.',
          after: 'You just wrote Korean. Two blocks, two rules. Every other block is a variation of that.',
        },
      },
      { say: 'One more trick. ㅅ is “s” before most vowels, but before ㅣ it softens to “sh.” So 사 is sa, and 시 is shi, like “she.”' },
      {
        check: {
          ask: 'What does 지도 say? (It means “map.”)',
          replies: ['jodo', 'sido', 'jido'],
          right: 2,
          why: 'ㅈ + ㅣ is ji, and ㄷ + ㅗ is do (ㅗ underneath). Jido: map.',
        },
      },
      {
        check: {
          ask: 'Which block is “gu,” with the vowel written underneath?',
          replies: ['거', '구', '가', '기'],
          right: 1,
          why: 'ㅜ is horizontal, so it goes under ㄱ: 구. 거 is ㄱ + ㅓ (geo), 가 is ga, 기 is gi.',
        },
      },
      { translate: { ask: 'Write the word for “tree” in Korean (hangul or romanization)', accept: ['나무', 'namu'], hint: 'ㄴ+ㅏ, then ㅁ+ㅜ: na + …' } },
      { translate: { ask: 'Write the word for “hat” in Korean (hangul or romanization)', accept: ['모자', 'moja'], hint: 'mo + …' } },
      {
        listen: {
          text: '우유',
          ask: 'What word did you hear?',
          replies: ['Milk', 'Tree', 'Child'],
          right: 0,
          why: 'Uyu: oo-yoo. 우유 is milk. Tree is namu, child is ai.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Draw the ten consonants and six vowels in your notebook, each with its sound, then one block you built.',
          example: 'ㄱ g, ㄴ n, ㄷ d … ㅏ ah … 가 = ㄱ + ㅏ',
        },
      },
      { say: 'Very good. You can already read a hundred blocks, and the next lesson adds the rest. 잘했어요! That means “well done.”' },
    ],
    recap: [
      'Hangul letters stack into square blocks: consonant first, vertical vowels on the right, horizontal vowels underneath.',
      'Ten first consonants: ㄱ ㄴ ㄷ ㄹ ㅁ ㅂ ㅅ ㅇ ㅈ ㅎ. ㅇ is silent at the start of a block.',
      'Six basic vowels ㅏ ㅓ ㅗ ㅜ ㅡ ㅣ, and four y-vowels ㅑ ㅕ ㅛ ㅠ that add one stroke.',
      'Between vowels, ㄱ sounds soft: 고기 is gogi, not “koki.”',
    ],
    words: [
      { term: '아이 (ai)', means: 'child', say: 'ah-ee' },
      { term: '나무 (namu)', means: 'tree', say: 'nah-moo' },
      { term: '우유 (uyu)', means: 'milk', say: 'oo-yoo' },
      { term: '고기 (gogi)', means: 'meat', say: 'goh-gee' },
      { term: '모자 (moja)', means: 'hat', say: 'moh-jah' },
      { term: '바나나 (banana)', means: 'banana', say: 'bah-nah-nah' },
      { term: '지도 (jido)', means: 'map', say: 'jee-doh' },
      { term: '아버지 (abeoji)', means: 'father', say: 'ah-buh-jee' },
      { term: '어머니 (eomeoni)', means: 'mother', say: 'uh-muh-nee' },
      { term: '두부 (dubu)', means: 'tofu', say: 'doo-boo' },
    ],
    homework: {
      deed: 'Write 30 hangul blocks and read ten Korean words aloud',
      how: 'On paper, write each of the ten consonants with ㅏ, ㅗ and ㅣ (30 blocks) and say each one. Then read this lesson’s ten words aloud twice, covering the romanization.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'kor101-2',
    title: 'More hangul: strong, tense and combined letters',
    minutes: 13,
    goals: [
      'Tell plain, aspirated and tense consonants apart',
      'Read the combined vowels such as ㅐ, ㅘ and ㅢ',
      'Read about twenty more everyday words',
    ],
    steps: [
      {
        say: 'Welcome back. 잘 지냈어요? Today’s letters finish the alphabet. There are four breathy consonants, five tight ones and the combined vowels.',
        board: {
          title: 'Plain, breathy, tight',
          lines: [
            'Plain:   ㄱ ㄷ ㅂ ㅈ   soft, a little air',
            'Breathy: ㅋ ㅌ ㅍ ㅊ   a clear puff of air',
            'Tight:   ㄲ ㄸ ㅃ ㅉ ㅆ   throat tight, no air',
          ],
        },
      },
      { say: 'Plain letters also shift a little. ㄱ at the start of a word is close to “k,” and between vowels it is a soft “g.” It is the same letter either way.' },
      { say: 'English makes both the puffed p of “pie” and the soft p of “spy,” but hears one sound. Korean gives them different letters, so you need your ear.' },
      {
        say: 'Breathy letters are the plain letter plus a stroke, and a puff of air. ㄱ becomes ㅋ, ㄷ becomes ㅌ, ㅂ becomes ㅍ, ㅈ becomes ㅊ.',
        board: {
          title: 'Breathy consonants',
          lines: [
            'ㄱ → ㅋ  k      ㄷ → ㅌ  t',
            'ㅂ → ㅍ  p      ㅈ → ㅊ  ch',
            '카 타 파 차   ka ta pa cha',
            'One more stroke, one more puff of air',
          ],
        },
      },
      { say: 'ㅊ is ㅈ plus a puff, like the ch in “chair” said with energy. So 자 is soft ja and 차 is a strong cha.' },
      { phrase: { text: '커피', say: 'keopi · kuh-pee', means: 'coffee' } },
      { phrase: { text: '포도', say: 'podo · poh-doh', means: 'grapes' } },
      { phrase: { text: '치마', say: 'chima · chee-mah', means: 'skirt' } },
      { phrase: { text: '토마토', say: 'tomato · toh-mah-toh', means: 'tomato' } },
      {
        lab: {
          title: 'The paper test',
          at: 0,
          intro: 'Come to the demonstration table. I have a strip of paper. Hold it an inch from your lips, and we will see the air.',
          steps: [
            { do: 'Say 바 with the paper in front of you', see: 'The paper hardly moves. ㅂ is plain: soft, almost no air, a lot like the p in “spy.”' },
            { do: 'Say 파', see: 'The paper flutters. ㅍ is the same shape of mouth with a clear puff of air, like the p in “pie.”' },
            {
              do: 'Now try the tight one, 빠',
              ask: 'What does the paper do?',
              replies: ['Flutters even harder', 'Barely moves; the throat is tight', 'It blows away'],
              right: 1,
              why: 'Tense letters have no puff. The throat is tight and the start is sharp. It is closer to a plain sound than a breathy one.',
            },
            { do: 'Say 가, 카, 까 in a row', see: 'Soft ga, a puff of air in ka, then a tight kka with no air at all. Three letters, three sounds, and Korean ears hear all three.' },
          ],
          record: 'In your own words: how do the plain, breathy and tight sounds differ, and what does the paper show?',
          after: 'A strip of paper is how Korean teachers show a class the difference. Use it any time you doubt your mouth.',
        },
      },
      {
        say: 'Tight consonants are the plain letter written twice: ㄲ ㄸ ㅃ ㅆ ㅉ. Squeeze the throat, add no air, and start the vowel crisply.',
        board: {
          title: 'Tight consonants',
          lines: [
            'ㄲ kk   ㄸ tt   ㅃ pp   ㅆ ss   ㅉ jj',
            '아빠   appa   dad',
            '토끼   tokki   rabbit',
            '오빠   oppa   a woman’s older brother',
            '아저씨   ajeossi   a middle-aged man',
          ],
        },
      },
      { say: 'These differences carry meaning. 불 is fire, 풀 is grass and 뿔 is a horn. The ㄹ floor comes in lesson three. Plain, breathy, tight.' },
      { speak: { text: '아빠', say: 'appa · ah-ppah', means: 'dad' } },
      { speak: { text: '커피', say: 'keopi · kuh-pee', means: 'coffee' } },
      {
        say: 'Now the combined vowels. Two vowels together make a new sound. ㅐ and ㅔ sound the same today, about “eh.” ㅘ is “wa,” and ㅝ is “wo.”',
        board: {
          title: 'Combined vowels',
          lines: [
            'ㅐ ㅔ  e (eh)      개 gae dog   게 ge crab',
            'ㅘ wa      과 gwa   사과 sagwa apple',
            'ㅝ wo      뭐 mwo   what',
            'ㅟ wi   귀 gwi ear      ㅢ ui   의사 uisa doctor',
            'ㅚ ㅙ ㅞ  all “we” today: 외 oe, 왜 wae, 웨 we',
          ],
        },
      },
      { say: 'ㅐ and ㅔ are spelled differently but said the same by most Seoul speakers today. The spelling comes with the word: 개 is dog and 게 is crab.' },
      { say: 'ㅢ is the odd one. At the start of a word it is “ui,” as in 의사. Don’t worry about the rarer vowel pairs; you will meet them one word at a time.' },
      { phrase: { text: '사과', say: 'sagwa · sah-gwah', means: 'apple' } },
      { speak: { text: '사과', say: 'sagwa · sah-gwah', means: 'apple' } },
      {
        check: {
          ask: 'Which of these has the puff of air?',
          replies: ['까', '카', '가'],
          right: 1,
          why: 'ㅋ is the breathy letter, ㄱ plus a stroke. 가 is plain, and 까 is tight with no air.',
        },
      },
      {
        check: {
          ask: 'ㅗ and ㅏ combine in 과. How do you read it?',
          replies: ['go-a, two beats', 'gwa, one beat', 'goa, like “goat”', 'ka'],
          right: 1,
          why: 'ㅘ is one sound, “wa.” With ㄱ in front: gwa, one beat. 사과 is sagwa.',
        },
      },
      { translate: { ask: 'Write the word for “coffee” in Korean (hangul or romanization)', accept: ['커피', 'keopi', 'kopi'], hint: 'ㅋ + ㅓ, then ㅍ + ㅣ' } },
      { translate: { ask: 'Write the word for “dog” in Korean (hangul or romanization)', accept: ['개', 'gae', 'kae'], hint: 'ㄱ with ㅐ' } },
      {
        listen: {
          text: '포도',
          ask: 'What word did you hear?',
          replies: ['Grapes', 'Coffee', 'Skirt'],
          right: 0,
          why: 'Podo: poh-doh, with a puff on the p. 포도 is grapes. 커피 is coffee, and 치마 is a skirt.',
        },
      },
      { say: 'Be patient with the tight ones. English speakers need a lot of listening before the three sounds come apart. That is normal.' },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Make a chart with columns for plain, breathy and tight. Put ㄱ ㅋ ㄲ in the first row, and add your own rows.',
          example: 'ㄱ ㅋ ㄲ — g, k, kk · ㄷ ㅌ ㄸ — d, t, tt · ㅂ ㅍ ㅃ — b, p, pp',
        },
      },
      { say: 'You now know every letter you will need. In lesson three we add the floor under the block. 수고했어요! That means you worked hard.' },
    ],
    recap: [
      'Plain ㄱ ㄷ ㅂ ㅈ are soft. Breathy ㅋ ㅌ ㅍ ㅊ have a puff of air. Tight ㄲ ㄸ ㅃ ㅆ ㅉ have none.',
      'The paper test shows the difference: a breathy sound flutters the paper and the others barely do.',
      'ㅐ and ㅔ sound alike (“eh”). ㅘ is “wa,” ㅝ is “wo,” ㅟ is “wi,” and ㅢ is “ui.”',
      'You can now read about twenty words, such as 커피, 아빠, 사과 and 의사.',
    ],
    words: [
      { term: '커피 (keopi)', means: 'coffee', say: 'kuh-pee' },
      { term: '포도 (podo)', means: 'grapes', say: 'poh-doh' },
      { term: '치마 (chima)', means: 'skirt', say: 'chee-mah' },
      { term: '토마토 (tomato)', means: 'tomato', say: 'toh-mah-toh' },
      { term: '아빠 (appa)', means: 'dad', say: 'ah-ppah' },
      { term: '토끼 (tokki)', means: 'rabbit', say: 'toh-kkee' },
      { term: '오빠 (oppa)', means: 'older brother, said by a woman', say: 'oh-ppah' },
      { term: '아저씨 (ajeossi)', means: 'middle-aged man', say: 'ah-juh-ssee' },
      { term: '개 (gae)', means: 'dog', say: 'geh' },
      { term: '사과 (sagwa)', means: 'apple', say: 'sah-gwah' },
      { term: '의사 (uisa)', means: 'doctor', say: 'ui-sah' },
      { term: '귀 (gwi)', means: 'ear', say: 'gwee' },
      { term: '뭐 (mwo)', means: 'what', say: 'mwuh' },
    ],
    homework: {
      deed: 'Find five Korean words around you and sound them out',
      how: 'Look at a snack package, a Korean menu online, or a song title. Pick five words and sound out each one using the letters you know. Write each with its sound in your notebook.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'kor101-3',
    title: 'Final consonants (batchim) and how sounds link',
    minutes: 14,
    goals: [
      'Read a block with a final consonant, and say its seven end sounds',
      'Link a final consonant to a following vowel',
      'Say set endings like 합니다 the way Koreans do',
    ],
    steps: [
      {
        say: 'Many blocks have a floor: a final consonant under the vowel, called batchim. 밥 is ㅂ, then ㅏ, then ㅂ at the bottom.',
        board: {
          title: 'The floor of a block',
          lines: [
            '밥 = ㅂ + ㅏ + ㅂ   bap   rice',
            '한 = ㅎ + ㅏ + ㄴ   han',
            '강 = ㄱ + ㅏ + ㅇ   gang   river (final ㅇ = ng)',
            'The floor goes at the bottom of the block',
          ],
        },
      },
      { say: 'Here is the surprise. There are many final letters, but they make only seven sounds at the end of a block.' },
      {
        say: 'Final ㅂ and ㅍ both sound like p. Several letters sound like t. The seven sounds are k, n, t, l, m, p and ng.',
        board: {
          title: 'The seven end sounds',
          lines: [
            'k: ㄱ ㅋ ㄲ    책 chaek   밖 bak',
            't: ㄷ ㅅ ㅈ ㅊ ㅌ ㅎ ㅆ    옷 ot   꽃 kkot',
            'n: ㄴ  산 san     l: ㄹ  물 mul',
            'm: ㅁ  밤 bam     p: ㅂ ㅍ  밥 bap  앞 ap',
            'ng: ㅇ  강 gang',
          ],
        },
      },
      { say: 'The k, t and p at the end are held. Your mouth closes and stops, with no puff. Say “bap” and keep your lips shut at the end.' },
      { say: '밥 is “rice,” and also “a meal.” Koreans often ask “Have you eaten?” as a way of asking how you are. Food is the language of care.' },
      { phrase: { text: '밥', say: 'bap · bahp (lips closed)', means: 'rice; a meal' } },
      { phrase: { text: '물', say: 'mul · mool (tongue at the roof)', means: 'water' } },
      { say: 'Final ㄹ is the l of “full,” with the tongue touching the roof of the mouth. Between two vowels, ㄹ is a quick tap, like the tt in “butter.”' },
      { phrase: { text: '한국', say: 'hanguk · hahn-gook', means: 'Korea' } },
      { phrase: { text: '집', say: 'jip · jeep (lips closed)', means: 'house; home' } },
      { say: 'Final ㅇ is “ng,” as in “sing.” It never starts a word, because at the start ㅇ is silent. Same shape, two jobs, and the position tells you which.' },
      {
        say: 'Now the big rule. When a block has a floor and the next block starts with silent ㅇ, the floor moves over to be the next block’s consonant.',
        board: {
          title: 'The floor moves over',
          lines: [
            '한국어  →  한구거   hangugeo   Korean language',
            '집이  →  지비   jibi',
            '밥을  →  바블   babeul',
            '꽃이  →  꼬치   kkochi   the ㅊ sound returns',
          ],
        },
      },
      { say: 'That is why you can’t read Korean by blocks alone. The spelling stays the same. Your mouth moves the sound to the next block.' },
      {
        lab: {
          title: 'Watching the floor move',
          at: 1,
          intro: 'Back to the letter blocks. Jihoon will show you how a floor moves when a vowel follows it.',
          steps: [
            { do: 'Build 집', see: 'You stack ㅈ, ㅣ and ㅂ underneath. Jihoon says “jip,” and his lips close at the end with no puff.' },
            {
              do: 'Add 이 right after it',
              ask: 'Jihoon reads 집이. Where does the ㅂ sound go?',
              replies: ['It stays: jip-i', 'It moves over: ji-bi', 'It vanishes: ji-i'],
              right: 1,
              why: 'The floor moves. 집이 is read ji-bi. The silent ㅇ is just a seat for it.',
            },
            { do: 'Build 꽃 and read it alone', see: 'The final ㅊ sounds like t at the end of a word: kkot. All the t-final letters sound alike on their own.' },
            {
              do: 'Add 이 after 꽃',
              ask: 'How is 꽃이 read?',
              replies: ['kkoti', 'kkochi', 'kkot-i'],
              right: 1,
              why: 'The floor carries its real sound over: ㅊ gives kkochi. Alone it is kkot, but a vowel wakes the true letter up.',
            },
            { do: 'Read 밥을 aloud', see: 'Ba-beul, two smooth beats. The ㅂ has jumped to the next block, and you read what you hear, not block by block.' },
          ],
          record: 'Write down one block with a floor, its end sound, and what it sounds like when 이 follows it.',
          after: 'Keep that rule. In lesson four it explains why “지훈이에요” is said ji-hu-ni-e-yo.',
        },
      },
      {
        say: 'One more shift you need now. A final ㅂ before ㄴ or ㅁ sounds like m. So 합니다 is hamnida, not “hapnida.”',
        board: {
          title: 'ㅂ before ㄴ: m',
          lines: [
            '감사합니다   gamsahamnida   thank you',
            '합니다 = ham-ni-da  (not hap-ni-da)',
            '입니다  imnida',
            'The set phrase you will need in lesson four',
          ],
        },
      },
      { say: 'One more habit: after a held k, t or p, the next ㄱ ㄷ ㅂ ㅅ ㅈ comes out tight. So 학생 is said hak-ssaeng, and 학교 is hak-kkyo.' },
      { say: 'A few blocks have two floors, like 닭, “chicken.” They are rare. Learn them as whole words when you meet them.' },
      { phrase: { text: '감사합니다', say: 'gamsahamnida · gahm-sah-hahm-nee-dah', means: 'Thank you' } },
      { speak: { text: '감사합니다', say: 'gamsahamnida · gahm-sah-hahm-nee-dah', means: 'Thank you' } },
      { speak: { text: '한국', say: 'hanguk · hahn-gook', means: 'Korea' } },
      { speak: { text: '물', say: 'mul · mool', means: 'water' } },
      {
        check: {
          ask: 'How does the final ㅅ in 옷 (“clothes”) sound at the end of a word?',
          replies: ['Like s, ossss', 'Like t, held closed', 'Like sh', 'Silent'],
          right: 1,
          why: 'ㅅ at the end is one of the t sounds: ot. It closes the mouth with no hiss.',
        },
      },
      {
        check: {
          ask: 'The word 한국어 means “Korean language.” How is it read?',
          replies: ['han-guk-eo', 'han-gu-geo', 'han-ku-eo'],
          right: 1,
          why: 'ㄱ moves to the next block and becomes soft: han-gu-geo, hangugeo.',
        },
      },
      { translate: { ask: 'Write the word for “water” in Korean (hangul or romanization)', accept: ['물', 'mul'], hint: 'ㅁ + ㅜ + ㄹ' } },
      { translate: { ask: 'Write the word for “house” in Korean (hangul or romanization)', accept: ['집', 'jip', 'chip'], hint: 'ㅈ + ㅣ + ㅂ' } },
      {
        listen: {
          text: '김치',
          ask: 'What word did you hear?',
          replies: ['Kimchi', 'Rice', 'Water'],
          right: 0,
          why: 'Gimchi, often spelled kimchi in English. The ㅁ final closes your lips, and then ㅊ puffs.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain in your own words what happens to a final consonant when a block with silent ㅇ follows it.',
          look: ['moves', 'ㅇ', 'sound', 'next block'],
          model: 'The final consonant’s sound jumps to the next block, which starts with silent ㅇ. So 집이 is read ji-bi, with the ㅂ sound on the second block.',
        },
      },
      { say: 'Excellent. You can now read almost any Korean block, and say it the way it flows. 잘했어요!' },
    ],
    recap: [
      'A final consonant is the floor of a block. There are many letters but only seven end sounds: k, n, t, l, m, p, ng.',
      'Final k, t and p are held shut. Your mouth stops, with no puff of air.',
      'A floor followed by a block starting with silent ㅇ moves over: 집이 is jibi, and 한국어 is hangugeo.',
      'ㅂ before ㄴ sounds like m: 감사합니다 is gamsahamnida.',
    ],
    words: [
      { term: '밥 (bap)', means: 'rice; a meal', say: 'bahp' },
      { term: '물 (mul)', means: 'water', say: 'mool' },
      { term: '집 (jip)', means: 'house; home', say: 'jeep' },
      { term: '책 (chaek)', means: 'book', say: 'chehk' },
      { term: '한국 (hanguk)', means: 'Korea', say: 'hahn-gook' },
      { term: '한국어 (hangugeo)', means: 'Korean language', say: 'hahn-goo-guh' },
      { term: '산 (san)', means: 'mountain', say: 'sahn' },
      { term: '강 (gang)', means: 'river', say: 'gahng' },
      { term: '옷 (ot)', means: 'clothes', say: 'oht' },
      { term: '꽃 (kkot)', means: 'flower', say: 'kkoht' },
      { term: '김치 (gimchi)', means: 'kimchi', say: 'geem-chee' },
      { term: '감사합니다 (gamsahamnida)', means: 'thank you', say: 'gahm-sah-hahm-nee-dah' },
    ],
    homework: {
      deed: 'Write the seven end sounds from memory and read ten words',
      how: 'Without looking, write the seven end sounds (k, n, t, l, m, p, ng) with one example word each. Then read this lesson’s twelve words aloud, linking sounds where a vowel follows.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'kor101-4',
    title: 'Greetings, and “저는 … 이에요/예요” (I am …)',
    minutes: 14,
    goals: [
      'Say hello, goodbye, thank you and sorry politely',
      'Say who you are with 저는 … 이에요/예요',
      'Choose between 이에요 and 예요',
    ],
    steps: [
      {
        say: 'Today you start talking. Let’s begin with the word you will use all day: 안녕하세요. It’s the polite hello, morning to night.',
        board: {
          title: 'Hello and goodbye',
          lines: [
            '안녕하세요   annyeonghaseyo   hello',
            '안녕히 가세요   to someone who is leaving',
            '안녕히 계세요   to someone who is staying',
            '네  yes      아니요  no',
          ],
        },
      },
      { phrase: { text: '안녕하세요', say: 'annyeonghaseyo · ahn-nyuhng-hah-seh-yoh', means: 'Hello' } },
      { speak: { text: '안녕하세요', say: 'annyeonghaseyo · ahn-nyuhng-hah-seh-yoh', means: 'Hello' } },
      { say: 'Bow your head a little as you say it. The older or more senior the person, the deeper the bow. For a shopkeeper, a small nod is plenty.' },
      { say: 'Goodbye depends on who is leaving. The word means “go in peace” or “stay in peace.” Say 가세요 to the person who goes, 계세요 to the one who stays.' },
      { say: 'Koreans often say hello even to neighbors in the elevator. A quiet 안녕하세요 is how you say “I see you.” Don’t save it for people you know.' },
      { phrase: { text: '안녕히 가세요', say: 'annyeonghi gaseyo · ahn-nyuhng-hee gah-seh-yoh', means: 'Goodbye (to the one leaving)' } },
      { phrase: { text: '안녕히 계세요', say: 'annyeonghi gyeseyo · ahn-nyuhng-hee gyeh-seh-yoh', means: 'Goodbye (to the one staying)' } },
      { speak: { text: '안녕히 계세요', say: 'annyeonghi gyeseyo · ahn-nyuhng-hee gyeh-seh-yoh', means: 'Goodbye (you leave, they stay)' } },
      {
        say: 'Now thanks and sorry. There are two ways to say each. 감사합니다 is formal, and 고마워요 is softer and warm. 죄송합니다 is a formal sorry.',
        board: {
          title: 'Thanks, sorry, it’s okay',
          lines: [
            '감사합니다   gamsahamnida   thank you (formal)',
            '고마워요   gomawoyo   thanks (soft, warm)',
            '죄송합니다   joesonghamnida   I’m sorry (formal)',
            '괜찮아요   gwaenchanayo   it’s okay',
          ],
        },
      },
      { phrase: { text: '고마워요', say: 'gomawoyo · goh-mah-wuh-yoh', means: 'Thank you (soft)' } },
      { phrase: { text: '죄송합니다', say: 'joesonghamnida · jweh-song-hahm-nee-dah', means: 'I’m sorry (formal)' } },
      { phrase: { text: '괜찮아요', say: 'gwaenchanayo · gwehn-chah-nah-yoh', means: 'It’s okay; I’m fine' } },
      { say: '괜찮아요 has two floor letters under 찮: ㄴ and ㅎ. The ㅎ goes silent and the ㄴ jumps to the next block: gwaen-cha-na-yo.' },
      {
        say: 'Now say who you are. The pattern is 저는, then your name, then 이에요 or 예요. 저는 is “as for me,” and 이에요 means “am.”',
        board: {
          title: 'I am … : 저는 … 이에요/예요',
          lines: [
            'Name ends in a consonant → 이에요',
            'Name ends in a vowel → 예요',
            '저는 지훈이에요   I’m Jihoon',
            '저는 민서예요   I’m Minseo',
            '저는 학생이에요   I’m a student',
          ],
        },
      },
      { say: '지훈 ends in the floor ㄴ, so it takes 이에요. And remember the floor moves over: 지훈이에요 is said ji-hu-ni-e-yo.' },
      {
        say: 'You can say more than a name. The same pattern gives you a job, a role or where you are from.',
        board: {
          title: 'More ways to say who you are',
          lines: [
            '학생   haksaeng   student',
            '대학생   daehaksaeng   college student',
            '사람   saram   person',
            '미국 사람   miguk saram   an American',
            '저는 미국 사람이에요   I’m American',
          ],
        },
      },
      { phrase: { text: '저는 지훈이에요', say: 'jeoneun jihunieyo · juh-neun jee-hoo-nee-eh-yoh', means: 'I’m Jihoon' } },
      { speak: { text: '저는 대학생이에요', say: 'jeoneun daehaksaengieyo · juh-neun deh-hahk-ssaeng-ee-eh-yoh', means: 'I’m a college student' } },
      { speak: { text: '저는 민서예요', say: 'jeoneun minseoyeyo · juh-neun meen-suh-yeh-yoh', means: 'I’m Minseo' } },
      { say: 'Meeting someone for the first time? Say 만나서 반가워요, “nice to meet you.” To ask a name: 이름이 뭐예요? Learn it as a set phrase. You met 뭐 last time.' },
      { phrase: { text: '만나서 반가워요', say: 'mannaseo bangawoyo · mahn-nah-suh bahn-gah-wuh-yoh', means: 'Nice to meet you' } },
      { phrase: { text: '이름이 뭐예요?', say: 'ireumi mwoyeyo · ee-reu-mee mwuh-yeh-yoh', means: 'What’s your name?' } },
      {
        check: {
          ask: 'Your name is Mike, written 마이크. It ends in the vowel ㅡ. Which is right?',
          replies: ['마이크이에요', '마이크예요', '마이크에요'],
          right: 1,
          why: 'A name ending in a vowel takes 예요. 마이크예요: “I’m Mike.” 이에요 is for names that end in a floor.',
        },
      },
      {
        check: {
          ask: 'You are leaving a shop. The shopkeeper is staying. What do you say to her?',
          replies: ['안녕히 가세요', '안녕히 계세요', '괜찮아요'],
          right: 1,
          why: 'She is staying, so you say 계세요, “stay in peace.” She will answer with 가세요, since you are the one who goes.',
        },
      },
      {
        lab: {
          title: 'Meeting Auntie Okja',
          at: 2,
          intro: 'Come to the snack cart. Auntie Okja loves new customers, so we will say hello, give our name and say thanks.',
          steps: [
            {
              do: 'Step up to the cart',
              ask: 'Okja calls “어서 오세요!” (welcome). What do you say to her?',
              replies: ['안녕하세요', '안녕히 가세요', '죄송합니다'],
              right: 0,
              why: 'You are arriving, so 안녕하세요, and a little nod. 가세요 is for someone leaving.',
            },
            { do: 'Tell her your name', see: 'You say your own name, as in “저는 마이크예요.” Okja beams and repeats it back to you. She has heard it once and keeps it.' },
            {
              do: 'She hands you a steaming cup',
              ask: 'The cup is warm and she smiles. What do you say?',
              replies: ['죄송합니다', '안녕히 계세요', '감사합니다'],
              right: 2,
              why: 'For a gift or a favor: 감사합니다. 고마워요 would also be fine. 죄송합니다 means sorry.',
            },
            {
              do: 'You bump the man beside you',
              ask: 'You nudge his elbow. What do you say?',
              replies: ['죄송합니다', '감사합니다', '안녕하세요'],
              right: 0,
              why: 'To apologize politely: 죄송합니다. He says 괜찮아요, “it’s okay.”',
            },
            { do: 'Take your cup and leave', see: 'Okja stays, so you say 안녕히 계세요. She waves, answers 안녕히 가세요 and calls “맛있게 드세요!” Enjoy your food!' },
          ],
          record: 'Write a four-line dialogue between you and Okja, using any of today’s phrases.',
          after: '잘했어요! That is a whole Korean conversation, with nods and bows, from hello to goodbye.',
        },
      },
      { say: 'Everything today ends in -요 or -니다. Both are polite. 이에요 is the everyday one, and you will meet 입니다 in news and formal speeches.' },
      { translate: { ask: 'Write in Korean (hangul or romanization): Hello', accept: ['안녕하세요', 'annyeonghaseyo', 'annyeonghasaeyo', 'annyeong haseyo', 'annyonghaseyo', 'annyunghaseyo'], hint: 'an-nyeong-ha-…, the last part is “seyo”' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): I am a student', accept: ['저는 학생이에요', '학생이에요', 'jeoneun haksaengieyo', 'jeoneun hakssaengieyo', 'haksaengieyo', 'hakssaengieyo', 'jeoneun haksaengiyeyo', 'jeonun haksaengieyo'], hint: 'jeoneun haksaeng-… (the floor ㅇ takes 이에요)' } },
      { translate: { ask: 'Write in Korean (hangul or romanization): Thank you (formal)', accept: ['감사합니다', 'gamsahamnida', 'kamsahamnida', 'gamsahabnida', 'gamsahapnida'], hint: 'gam-sa-ham-… the ㅂ sounds like m' } },
      {
        listen: {
          text: '안녕히 가세요',
          ask: 'Who is this said to?',
          replies: ['Someone who is arriving', 'Someone who is leaving', 'Someone who says sorry'],
          right: 1,
          why: '안녕히 가세요 means “go in peace,” said to the person who goes.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write a self-introduction in Korean: your name in hangul with 이에요 or 예요, and one more thing you are, such as a student.',
          example: '저는 마이크예요. 저는 대학생이에요.',
        },
      },
      { say: 'You started this class with no letters, and now you can greet, thank and introduce yourself. 수고했어요. Next class is real conversations.' },
    ],
    recap: [
      '안녕하세요 is hello. To leave, say 안녕히 계세요 to the one staying and 안녕히 가세요 to the one going.',
      '감사합니다 and 고마워요 say thanks. 죄송합니다 says sorry, and 괜찮아요 answers “it’s okay.”',
      '저는 + a name + 이에요 (after a floor) or 예요 (after a vowel) means “I am …”.',
      '네 is yes and 아니요 is no.',
    ],
    words: [
      { term: '안녕하세요 (annyeonghaseyo)', means: 'hello', say: 'ahn-nyuhng-hah-seh-yoh' },
      { term: '안녕히 가세요 (annyeonghi gaseyo)', means: 'goodbye, to the one leaving', say: 'ahn-nyuhng-hee gah-seh-yoh' },
      { term: '안녕히 계세요 (annyeonghi gyeseyo)', means: 'goodbye, to the one staying', say: 'ahn-nyuhng-hee gyeh-seh-yoh' },
      { term: '감사합니다 (gamsahamnida)', means: 'thank you, formal', say: 'gahm-sah-hahm-nee-dah' },
      { term: '고마워요 (gomawoyo)', means: 'thanks, soft', say: 'goh-mah-wuh-yoh' },
      { term: '죄송합니다 (joesonghamnida)', means: 'I’m sorry, formal', say: 'jweh-song-hahm-nee-dah' },
      { term: '괜찮아요 (gwaenchanayo)', means: 'it’s okay', say: 'gwehn-chah-nah-yoh' },
      { term: '네 (ne)', means: 'yes', say: 'neh' },
      { term: '아니요 (aniyo)', means: 'no', say: 'ah-nee-yoh' },
      { term: '저는 (jeoneun)', means: 'as for me; I', say: 'juh-neun' },
      { term: '이에요 / 예요 (ieyo / yeyo)', means: 'am, is (after a floor / after a vowel)', say: 'ee-eh-yoh / yeh-yoh' },
      { term: '학생 (haksaeng)', means: 'student', say: 'hahk-ssaeng' },
      { term: '만나서 반가워요 (mannaseo bangawoyo)', means: 'nice to meet you', say: 'mahn-nah-suh bahn-gah-wuh-yoh' },
    ],
    homework: {
      deed: 'Introduce yourself in Korean aloud, and write your name in hangul',
      how: 'Write your name in hangul by sounding it out (Mike is 마이크, Dan is 댄), and decide whether it takes 이에요 or 예요. Say “안녕하세요. 저는 … 이에요/예요.” aloud five times, bowing a little.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'kor101-5',
    title: 'Reading drill: decode any block, even borrowed words',
    minutes: 12,
    goals: [
      'Decode a block in three questions, then read it in even beats',
      'Read Korean spellings of English words',
      'Catch the vowel mix-ups that trip most beginners',
    ],
    steps: [
      {
        say: 'Welcome to practice. You know every letter, so this unit is repetition. Reading gets fast from lots of short words, not from long study.',
        board: {
          title: 'The three-question routine',
          lines: [
            '1. Top: which consonant? (ㅇ at the top is silent)',
            '2. Middle: which vowel, beside or underneath?',
            '3. Bottom: is there a floor? Say its end sound',
            '4. Say the blocks in even beats, no stress',
          ],
        },
      },
      { say: 'Let’s run the routine on a word you may already know. Korean borrowed it from English, so you will hear it back to front.' },
      {
        say: 'Take 버스. First block: ㅂ on top, ㅓ beside it. That is beo, with the “uh” vowel. Second block: ㅅ and ㅡ. That is seu, with flat lips.',
        board: {
          title: 'Worked case: 버스',
          lines: [
            '버 = ㅂ + ㅓ = beo (uh)',
            '스 = ㅅ + ㅡ = seu (lips flat)',
            '버스 = beoseu, “bus”',
            'No floors, so two even beats',
          ],
        },
      },
      { say: 'Why 스 and not just s? Korean words don’t stack consonants the way English does, so it adds a short ㅡ after the sound that has no vowel of its own.' },
      {
        say: 'That fact opens a hundred words. Most English consonants with no vowel, like “s,” “t,” “d” and “b,” get a ㅡ. A few stay a floor, like the k in 택시.',
        board: {
          title: 'Borrowed words, read aloud',
          lines: [
            '택시   taeksi   taxi',
            '호텔   hotel   hotel',
            '컴퓨터   keompyuteo   computer',
            '아이스크림   aiseukeurim   ice cream',
            '스 seu   크 keu   트 teu   드 deu   브 beu',
          ],
        },
      },
      { phrase: { text: '택시', say: 'taeksi · tehk-ssee', means: 'taxi' } },
      { phrase: { text: '호텔', say: 'hotel · hoh-tel', means: 'hotel' } },
      { phrase: { text: '컴퓨터', say: 'keompyuteo · kuhm-pyoo-tuh', means: 'computer' } },
      { phrase: { text: '아이스크림', say: 'aiseukeurim · ah-ee-seu-keu-reem', means: 'ice cream' } },
      { say: 'Say them as Korean, not as English. 호텔 is ho-tel with an “oh,” and 택시 is two even beats. Don’t lean on one syllable the way English does.' },
      {
        say: 'English sounds that Korean lacks are matched to the nearest letter. “F” becomes ㅍ, “v” becomes ㅂ, and “z” becomes ㅈ.',
        board: {
          title: 'English sounds Korean borrows',
          lines: [
            'f → ㅍ   커피 coffee   파티 pati, party',
            'v → ㅂ   비타민 bitamin, vitamin',
            'z → ㅈ   피자 pija, pizza',
            'r and l → ㄹ   라디오 radio, radio',
          ],
        },
      },
      {
        say: 'Now the mix-ups. These four pairs cause most beginner errors. Look at where the short stroke points, and that tells you the vowel.',
        board: {
          title: 'Four mix-ups to catch',
          lines: [
            'ㅓ eo (uh): stroke points left    ㅗ o: stroke points up',
            'ㅜ u: stroke points down    ㅡ eu: a flat line, no stroke',
            'ㅏ a: one stroke    ㅑ ya: two strokes',
            '서 seo vs 소 so     구 gu vs 그 geu',
          ],
        },
      },
      { say: 'A trick for ㅓ and ㅗ: the stroke points the way the mouth goes. ㅗ points up, so the lips round up into “oh.” ㅓ points back, a lazy open “uh.”' },
      {
        lab: {
          title: 'Stacking borrowed words with Jihoon',
          at: 1,
          intro: 'Come to the letter blocks. Jihoon has a tray of borrowed words. Stack them and run the three-question routine.',
          steps: [
            { do: 'Stack ㅍ, ㅣ, then ㅈ, ㅏ', see: 'You read 피자: pi-ja. Jihoon grins and says “pizza!” The word is borrowed, but the spelling is pure hangul.' },
            {
              do: 'Jihoon holds up 서, then 소',
              ask: 'Which block says “seo,” with the “uh” vowel?',
              replies: ['서, the stroke points left', '소, the stroke points up', 'They say the same thing'],
              right: 0,
              why: 'ㅓ has its stroke pointing left, and the vowel is “uh.” ㅗ points up and says “oh,” so 소 is so.',
            },
            { do: 'Stack 샌, 드, 위, 치', see: 'Four even beats: saen-deu-wi-chi, “sandwich.” Jihoon claps once for each block.' },
            {
              do: 'Point at the borrowed ㅡ',
              ask: 'Which block of 샌드위치 holds the extra ㅡ?',
              replies: ['샌', '드', '위'],
              right: 1,
              why: '드 is ㄷ + ㅡ. English says “d” with no vowel after it, and Korean gives it one.',
            },
          ],
          record: 'Write two borrowed words you built, each broken into its blocks and its beats.',
          after: 'Borrowed words are the cheapest vocabulary in Korean. Every one you decode is a free word.',
        },
      },
      { speak: { text: '택시', say: 'taeksi · tehk-ssee', means: 'taxi' } },
      { speak: { text: '호텔', say: 'hotel · hoh-tel', means: 'hotel' } },
      { speak: { text: '샌드위치', say: 'saendeuwichi · sehn-deu-wee-chee', means: 'sandwich' } },
      { say: 'Speed comes from repeating. Read the same ten words three days in a row, and by the third day you will see words, not letters.' },
      { say: 'Check your own work like this. Cover the romanization, read ten words aloud, then uncover and count your errors. Aim for two or fewer.' },
      {
        check: {
          ask: 'How do you read 샌드위치?',
          replies: ['saendewichi', 'saendeuwichi', 'sandwichi', 'saendeuichi'],
          right: 1,
          why: '샌 = saen, 드 = deu (ㅡ), 위 = wi, 치 = chi. Four blocks, four beats.',
        },
      },
      {
        check: {
          ask: 'In 커피 (“coffee”), which letter stands in for the English “f”?',
          replies: ['ㅂ', 'ㅍ', 'ㅎ'],
          right: 1,
          why: 'Korean has no “f,” so it uses ㅍ, the breathy p. 파티 is “party” and 커피 is “coffee.”',
        },
      },
      { translate: { ask: 'Write the Korean word for “pizza” (hangul or romanization)', accept: ['피자', 'pija'], hint: 'ㅍ+ㅣ, then ㅈ+ㅏ' } },
      { translate: { ask: 'Write the Korean word for “ice cream” (hangul or romanization)', accept: ['아이스크림', 'aiseukeurim', 'aiseukeulim'], hint: 'ai-seu-… the ㅡ after the s' } },
      {
        listen: {
          text: '호텔',
          ask: 'Which place did you hear?',
          replies: ['A taxi stand', 'A hotel', 'A pizza shop'],
          right: 1,
          why: 'Hotel: hoh-tel, with a held l at the end. A taxi is 택시, and pizza is 피자.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'List five borrowed words you can now read, each split into blocks, with the English word beside it.',
          example: '택시 = 택 + 시, taxi',
        },
      },
      { say: 'Good work. 수고했어요! Next time we train your ear on the three kinds of consonant.' },
    ],
    recap: [
      'Read a block in three questions: the consonant on top, the vowel beside or under it, and the floor at the bottom.',
      'Korean adds ㅡ after English sounds with no vowel: 버스 is beoseu, 아이스크림 is aiseukeurim.',
      'English f becomes ㅍ, v becomes ㅂ and z becomes ㅈ: 커피, 비타민, 피자.',
      'Check the stroke: ㅓ points left (uh), ㅗ up (oh), ㅜ down (oo), ㅡ is flat.',
    ],
    words: [
      { term: '버스 (beoseu)', means: 'bus', say: 'buh-seu' },
      { term: '택시 (taeksi)', means: 'taxi', say: 'tehk-ssee' },
      { term: '호텔 (hotel)', means: 'hotel', say: 'hoh-tel' },
      { term: '컴퓨터 (keompyuteo)', means: 'computer', say: 'kuhm-pyoo-tuh' },
      { term: '아이스크림 (aiseukeurim)', means: 'ice cream', say: 'ah-ee-seu-keu-reem' },
      { term: '피자 (pija)', means: 'pizza', say: 'pee-jah' },
      { term: '샌드위치 (saendeuwichi)', means: 'sandwich', say: 'sehn-deu-wee-chee' },
      { term: '파티 (pati)', means: 'party', say: 'pah-tee' },
      { term: '라디오 (radio)', means: 'radio', say: 'rah-dee-oh' },
      { term: '비타민 (bitamin)', means: 'vitamin', say: 'bee-tah-meen' },
    ],
    homework: {
      deed: 'Decode ten borrowed Korean words from a menu or store sign online',
      how: '1. Search for a Korean cafe or convenience-store menu (try “카페 메뉴”) and open a photo. 2. Pick ten words that look like English. 3. Run the three-question routine on each and write the blocks and your guess. 4. Check the meaning and mark which you got right. Keep the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'kor101-6',
    title: 'Ear training: plain, breathy and tight in pairs',
    minutes: 12,
    goals: [
      'Hear and say the three-way contrast in real word pairs',
      'Use a paper strip and a recording to check your own sound',
      'Avoid the two mistakes English speakers make most',
    ],
    steps: [
      {
        say: 'Welcome back. In unit one you met plain, breathy and tight consonants. Today you make them stick, because Korean ears use them to tell words apart.',
        board: {
          title: 'Pairs that change the meaning',
          lines: [
            '달 dal moon   탈 tal mask   딸 ttal daughter',
            '자 ja ruler   차 cha tea; car',
            '개 gae dog   깨 kkae sesame',
            'Same vowel, different start, a new word',
          ],
        },
      },
      { say: 'English hears two groups, like b and p. Korean has three. So an English ear often blurs them, and what you need is practice, not talent.' },
      {
        say: 'Here is the quick test for any consonant. Ask two questions in order. Is there a puff of air? Is the throat tight? If neither, it is plain.',
        board: {
          title: 'The quick test',
          lines: [
            'Puff of air on the paper → breathy: ㅋ ㅌ ㅍ ㅊ',
            'No puff, throat tight and sharp → tight: ㄲ ㄸ ㅃ ㅆ ㅉ',
            'No puff, throat relaxed → plain: ㄱ ㄷ ㅂ ㅈ',
          ],
        },
      },
      { say: 'A worked case: 달, “moon.” Hold the paper to your lips. ㄷ is plain, so the paper barely moves, and the vowel starts low and relaxed. Say it.' },
      { phrase: { text: '달', say: 'dal · dahl', means: 'moon' } },
      { say: 'Now 탈, “mask.” ㅌ is breathy, so the paper flutters. Then 딸, “daughter.” ㄸ is a crisp stop with no puff and a sharp start on the vowel.' },
      { phrase: { text: '탈', say: 'tal · tahl (with a puff)', means: 'mask' } },
      { phrase: { text: '딸', say: 'ttal · ttahl (tight, no puff)', means: 'daughter' } },
      { phrase: { text: '차', say: 'cha · chah (with a puff)', means: 'tea; car' } },
      {
        say: 'Trios and pairs help your ear most. Say each group slowly three times, then fast. Watch the paper on the middle one.',
        board: {
          title: 'More to practice',
          lines: [
            '불 bul fire   풀 pul grass   뿔 ppul horn',
            '발 bal foot   팔 pal arm',
            'Say the group slowly, three times, then fast',
          ],
        },
      },
      { say: 'In Seoul speech there is a second clue. After a breathy or tight start, the vowel often begins a little higher in pitch than after a plain one.' },
      {
        say: 'Two mistakes to catch. One: puffing plain letters, so every ㄷ sounds like ㅌ. Two: dropping the tight ones, so 딸 sounds like 달 and the word changes.',
        board: {
          title: 'Check your own sound',
          lines: [
            'Mistake 1: a puff on a plain letter',
            'Mistake 2: a plain sound where tight is spelled',
            'Fix: paper strip at your lips',
            'Fix: record yourself and listen back',
          ],
        },
      },
      { say: 'Compare yourself with a real voice. A Korean dictionary’s audio gives you a native sample, so play it, say it, record it and listen to both.' },
      { say: 'Note this too. Plain letters between vowels turn soft and voiced, like the b in 아버지. It is the same letter. Your ear just hears it change.' },
      {
        lab: {
          title: 'The three-card game',
          at: 1,
          intro: 'Come to the letter blocks. Jihoon will say a word with the paper at his lips, and you pick the card he said. Watch the paper.',
          steps: [
            {
              do: 'Jihoon says the word; the paper flutters hard',
              ask: 'Which card did he say: 달, 탈 or 딸?',
              replies: ['달', '탈', '딸'],
              right: 1,
              why: 'The paper flutters on a breathy letter. ㅌ is breathy, so he said 탈, “mask.”',
            },
            {
              do: 'Next word: the paper is still, his throat is tight',
              ask: 'Which card did he say this time?',
              replies: ['달', '탈', '딸'],
              right: 2,
              why: 'No puff and a tight throat means a tense letter. 딸, “daughter,” starts crisply with no air.',
            },
            { do: 'Say 달 yourself, relaxed', see: 'The paper hardly moves, and Jihoon nods. Plain ㄷ: soft, no puff, no squeeze. Moon.' },
            {
              do: 'Jihoon says 자, then 차',
              ask: 'You see the paper flutter on the second one. Which one has the puff?',
              replies: ['자', '차'],
              right: 1,
              why: 'ㅊ is the breathy partner of ㅈ. 자 is plain, and 차 has the puff of air.',
            },
          ],
          record: 'Write the quick test in your own words, with the three-word example 달, 탈, 딸.',
          after: 'Three cards, three sounds. If you can see the paper tell them apart, your ears will learn to.',
        },
      },
      { speak: { text: '딸', say: 'ttal · ttahl (tight, no puff)', means: 'daughter' } },
      { speak: { text: '탈', say: 'tal · tahl (with a puff)', means: 'mask' } },
      { speak: { text: '달', say: 'dal · dahl', means: 'moon' } },
      {
        check: {
          ask: 'You say 달 and the paper flutters hard. What went wrong?',
          replies: ['Nothing, that is right', 'You puffed a plain letter, so it sounds like 탈', 'You were too tight', 'You said the wrong vowel'],
          right: 1,
          why: 'Plain ㄷ has almost no puff. A strong flutter means you made it breathy, and the listener hears 탈, “mask.”',
        },
      },
      {
        check: {
          ask: 'Which spelling is “daughter”: tight, no puff of air?',
          replies: ['달', '탈', '딸'],
          right: 2,
          why: 'The doubled letter ㄸ is the tight one. 달 is plain (moon) and 탈 is breathy (mask).',
        },
      },
      {
        check: {
          ask: 'How can you check your own consonants without a teacher?',
          replies: ['Say them louder', 'Use a paper strip and record yourself', 'Only study the spelling', 'Skip the tight ones'],
          right: 1,
          why: 'The paper shows the puff and a recording lets you hear what a Korean listener hears. Volume doesn’t help.',
        },
      },
      { translate: { ask: 'Write the Korean word for “daughter” (hangul or romanization)', accept: ['딸', 'ttal', 'ddal'], hint: 'ㄸ + ㅏ + ㄹ' } },
      { translate: { ask: 'Write the Korean word for “moon” (hangul or romanization)', accept: ['달', 'dal'], hint: 'the plain one: ㄷ + ㅏ + …' } },
      {
        listen: {
          text: '딸',
          ask: 'What word did you hear?',
          replies: ['Moon', 'Mask', 'Daughter'],
          right: 2,
          why: 'Ttal, tight and sharp with no puff. Moon is dal, and mask is tal with a puff.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how you would tell 달, 탈 and 딸 apart with a paper strip and your throat.',
          look: ['puff', 'paper', 'tight', 'plain'],
          model: 'Hold the paper at your lips. 탈 makes it flutter because of the puff. 딸 has no puff but a tight throat. 달 is plain: no puff and a relaxed throat.',
        },
      },
      { say: 'Keep it small. Five minutes a day with a paper strip beats an hour once a week, because the ear learns by short, frequent repeats.' },
      { say: '잘했어요! Next time we go back to the floor of the block, and how sounds change when blocks meet.' },
    ],
    recap: [
      'Plain, breathy and tight starts change the meaning: 달 moon, 탈 mask, 딸 daughter.',
      'Quick test: a puff on the paper is breathy, a tight throat with no puff is tense, and neither is plain.',
      'The common mistakes are puffing plain letters and dropping the tight ones.',
      'Check yourself with a paper strip and a recording, not by volume.',
    ],
    words: [
      { term: '달 (dal)', means: 'moon', say: 'dahl' },
      { term: '탈 (tal)', means: 'mask', say: 'tahl' },
      { term: '딸 (ttal)', means: 'daughter', say: 'ttahl' },
      { term: '자 (ja)', means: 'ruler', say: 'jah' },
      { term: '차 (cha)', means: 'tea; car', say: 'chah' },
      { term: '개 (gae)', means: 'dog', say: 'geh' },
      { term: '깨 (kkae)', means: 'sesame', say: 'kkeh' },
      { term: '아버지 (abeoji)', means: 'father', say: 'ah-buh-jee' },
    ],
    homework: {
      deed: 'Record yourself saying six word pairs and mark which sounds you made',
      how: '1. Open the voice recorder on your phone. 2. Say 달, 탈, 딸, 자, 차 and 개, one after another, with a paper strip at your lips. 3. Play it back and write plain, breathy or tight beside each word. 4. Redo the ones you doubt. Keep the recording and the list.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'kor101-7',
    title: 'Sound changes: nasals, double L and tight starts',
    minutes: 13,
    goals: [
      'Predict how a final consonant changes before ㄴ, ㅁ or ㄹ',
      'Say words like 국물 and 한류 as they sound',
      'Check your own reading against the spelling',
    ],
    steps: [
      {
        say: 'Back to the floor of the block. In unit one you learned that a floor moves onto a silent ㅇ. Today three more things happen where blocks meet.',
        board: {
          title: 'Spell one way, say another',
          lines: [
            '1. Floor + ㅇ moves:   음악 → eu-mak',
            '2. k, t, p before ㄴ or ㅁ → ng, n, m',
            '3. ㄴ beside ㄹ → ㄹㄹ',
            '4. k, t, p, then ㄱ ㄷ ㅂ ㅅ ㅈ → tight',
          ],
        },
      },
      { say: 'Koreans spell by the base form of a word, and say by sound. Your job is to read the spelling, then change the sound in your mouth.' },
      { say: 'Rule one you already have. 음악 is “music.” The floor ㅁ moves onto the silent ㅇ of the next block, so eum-ak is said eu-mak.' },
      {
        say: 'Rule two. A held k, t or p is a stop. Before ㄴ or ㅁ, it turns into the nasal sound made in the same place: k becomes ng, and p becomes m.',
        board: {
          title: 'Rule 2: stops turn nasal',
          lines: [
            '국물   guk + mul → gungmul   soup broth',
            '한국말   hanguk + mal → hangungmal   Korean speech',
            '학년   hak + nyeon → hangnyeon   school year',
            '입니다   ip + ni → imnida   (you know this one)',
          ],
        },
      },
      { phrase: { text: '국물', say: 'gungmul · goong-mool', means: 'broth; the soup in a bowl' } },
      { phrase: { text: '한국말', say: 'hangungmal · hahn-goong-mahl', means: 'the Korean language, spoken' } },
      {
        say: 'Rule three. When ㄴ and ㄹ touch, you say a double l. 한류 is “Korean wave,” the name for Korean pop culture abroad. It is said hal-lyu.',
        board: {
          title: 'Rule 3: ㄴ + ㄹ → ㄹㄹ',
          lines: [
            '한류   hallyu   the Korean wave',
            '설날   seollal   Lunar New Year',
            '연락   yeollak   contact',
            'The tongue stays on the roof of the mouth',
          ],
        },
      },
      { phrase: { text: '한류', say: 'hallyu · hahl-lyoo', means: 'the Korean wave' } },
      { phrase: { text: '설날', say: 'seollal · suhl-lahl', means: 'Lunar New Year' } },
      {
        say: 'Rule four you met in 학교. After a held k, t or p, the next ㄱ ㄷ ㅂ ㅅ ㅈ comes out tight. 식당, “restaurant,” is said sik-ttang.',
        board: {
          title: 'Rule 4: after a stop, go tight',
          lines: [
            '학교   hakgyo → hak-kkyo   school',
            '식당   sikdang → sik-ttang   restaurant',
            '학생   haksaeng → hak-ssaeng   student',
            'The spelling does not show the tight letter',
          ],
        },
      },
      { say: 'These rules also work between words that run together in a phrase, where speech flows. Slow, careful speech may show them less.' },
      { say: 'One extra, small one. ㅎ goes quiet between sounds. 좋아요 means “good” or “I like it,” and it is said jo-a-yo with no h.' },
      { say: 'The routine for any word is four steps. Read the spelling, spot the pair of blocks that meet, predict the change, then say it and check.' },
      { say: 'Why does the spelling not change? Because the root stays visible, which is how a reader finds the word. You read the spelling, say the sound.' },
      {
        lab: {
          title: 'Sound changes at the blocks',
          at: 1,
          intro: 'Come to the letter blocks. Jihoon will line up two blocks at a time. You decide how they sound when they meet.',
          steps: [
            {
              do: 'Jihoon sets 국 next to 물',
              ask: 'How do you say 국물?',
              replies: ['guk-mul', 'gung-mul', 'gu-gmul'],
              right: 1,
              why: 'The held k turns nasal before ㅁ and becomes ng: gungmul.',
            },
            {
              do: 'He sets 한 next to 류',
              ask: 'How do you say 한류?',
              replies: ['han-ryu', 'han-nyu', 'hal-lyu'],
              right: 2,
              why: 'When ㄴ meets ㄹ the two become a double l: hallyu.',
            },
            { do: 'He sets 식 next to 당', see: 'The held k sets up a tight start for ㄷ, so you say sik-ttang. The ㄷ is crisp, with no puff of air.' },
            {
              do: 'He sets 음 next to 악',
              ask: 'Where does ㅁ go?',
              replies: ['It stays and a pause follows', 'It jumps to the 악 block: eu-mak', 'It disappears'],
              right: 1,
              why: 'The floor moves onto the silent ㅇ, as in unit one: eu-mak.',
            },
          ],
          record: 'Write one word for each rule, with its spelling and how it sounds.',
          after: 'Four rules cover most of what you will hear in the first year. The rest you learn one word at a time.',
        },
      },
      { speak: { text: '학교', say: 'hakgyo · hahk-kkyoh', means: 'school' } },
      { speak: { text: '식당', say: 'sikdang · sheek-ttahng', means: 'restaurant' } },
      { speak: { text: '음악', say: 'eumak · eu-mahk', means: 'music' } },
      {
        check: {
          ask: 'How is 한국말 (“Korean speech”) said?',
          replies: ['han-guk-mal', 'han-gung-mal', 'han-gu-mal', 'hang-ukmal'],
          right: 1,
          why: 'The k of 국 turns into ng before ㅁ: hangungmal.',
        },
      },
      {
        check: {
          ask: 'You spell the school year 학년. Why is it written that way when it is said hangnyeon?',
          replies: ['Koreans spell by the root, and say by sound', 'It is a typo', 'The spelling is only for children'],
          right: 0,
          why: 'The spelling keeps the base form of each part. Say it by sound, spell it by the root.',
        },
      },
      {
        check: {
          ask: 'Which of these two blocks, side by side, is said with a double l?',
          replies: ['신 + 라', '국 + 물', '식 + 당', '학 + 교'],
          right: 0,
          why: 'ㄴ followed by ㄹ gives ㄹㄹ: 신라, Silla, is said sil-la. The others are a nasal and two tight starts.',
        },
      },
      { translate: { ask: 'Write the Korean word for “music” (hangul or romanization)', accept: ['음악', 'eumak', 'eumak'], hint: 'eum + a block with ㅇ and ㅏ and a floor' } },
      { translate: { ask: 'Write the Korean word for “restaurant” (hangul or romanization)', accept: ['식당', 'sikdang', 'sikttang'], hint: 'ㅅ+ㅣ+ㄱ, then ㄷ+ㅏ+ㅇ' } },
      {
        listen: {
          text: '설날',
          ask: 'What did you hear?',
          replies: ['Lunar New Year', 'Hangul Day', 'A restaurant'],
          right: 0,
          why: 'Seollal: seol-lal, with the double l. It is Lunar New Year, a big family holiday.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the four rules in your own words, each with one word and how it sounds.',
          example: '국물 = gung-mul (a stop turns nasal)',
        },
      },
      { say: 'If you write what you hear, as in 한궁말, a Korean reader can still follow. But the correct spelling is by the root, so learn it that way.' },
      { say: 'Good. Slow down and check each word against its rule. That is real reading. 수고했어요!' },
    ],
    recap: [
      'Floor plus silent ㅇ moves over: 음악 is eu-mak.',
      'A held k or p before ㄴ or ㅁ turns nasal: 국물 is gungmul, 입니다 is imnida.',
      'ㄴ beside ㄹ is a double l: 한류 is hallyu, 설날 is seollal.',
      'After a held stop, ㄱ ㄷ ㅂ ㅅ ㅈ come out tight: 식당 is sik-ttang.',
    ],
    words: [
      { term: '음악 (eumak)', means: 'music', say: 'eu-mahk' },
      { term: '국물 (gungmul)', means: 'broth', say: 'goong-mool' },
      { term: '한국말 (hangungmal)', means: 'Korean (spoken language)', say: 'hahn-goong-mahl' },
      { term: '학년 (hangnyeon)', means: 'school year; grade', say: 'hahng-nyuhn' },
      { term: '한류 (hallyu)', means: 'the Korean wave', say: 'hahl-lyoo' },
      { term: '설날 (seollal)', means: 'Lunar New Year', say: 'suhl-lahl' },
      { term: '학교 (hakgyo)', means: 'school', say: 'hahk-kkyoh' },
      { term: '식당 (sikdang)', means: 'restaurant', say: 'sheek-ttahng' },
      { term: '좋아요 (joayo)', means: 'good; I like it', say: 'joh-ah-yoh' },
    ],
    homework: {
      deed: 'Read ten Korean words aloud and mark the sound change in each',
      how: '1. Look up a Korean song title list or a Korean menu online. 2. Copy ten words with a floor followed by another block. 3. For each, write what the sound does (moves, nasal, double l, tight, or none) and say it. 4. Compare with a Korean pronunciation shown on a dictionary page. Keep the list.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'kor101-8',
    title: 'Writing your name and giving a full introduction',
    minutes: 13,
    goals: [
      'Write an English name in hangul by sound',
      'Choose 이에요 or 예요 for any name',
      'Give a five-line introduction aloud',
    ],
    steps: [
      {
        say: 'Today you put it all together. You will write your own name in hangul, then say a real introduction from start to finish.',
        board: {
          title: 'English names in hangul',
          lines: [
            'Write the sounds you hear, not the English letters',
            'Sarah → 사라   Jessica → 제시카',
            'Daniel → 다니엘   Emily → 에밀리',
            'Mark → 마크   John → 존',
          ],
        },
      },
      { say: 'In Korean, the family name comes first. Kim, Lee and Park are the three most common. A name like 김지훈 is the family name 김, then Jihoon.' },
      { say: 'The rule is simple. Listen for the sounds, not the spelling. “Sarah” has an s, an “eh” or “ah,” an r and an “ah,” so it is 사라, sa-ra.' },
      { say: 'English sounds Korean lacks get the nearest letter, as in the last lesson. And a final consonant with no vowel gets ㅡ, so Mark is 마크, ma-keu.' },
      {
        say: 'A worked case. Daniel: da, ni, el. 다 니 엘. The last block has the floor ㄹ, so the name ends in a floor and takes 이에요.',
        board: {
          title: 'Worked case: Daniel',
          lines: [
            '다니엘 = da + ni + el',
            'Ends in the floor ㄹ → 이에요',
            '저는 다니엘이에요',
            'Said: jeo-neun da-ni-e-ri-e-yo',
          ],
        },
      },
      { say: 'Hear the floor move: 엘 plus 이 becomes e-ri. You know that rule. Now Sarah: 사라 ends in the vowel ㅏ, so it takes 예요. 저는 사라예요.' },
      { phrase: { text: '제 이름은 사라예요', say: 'je ireumeun sarayeyo · jeh ee-reu-meun sah-rah-yeh-yoh', means: 'My name is Sarah' } },
      { phrase: { text: '저는 다니엘이에요', say: 'jeoneun danieliyeyo · juh-neun dah-nee-eh-ree-eh-yoh', means: 'I’m Daniel' } },
      { say: '제 이름은 means “my name is.” You will see 은/는 properly in KOR 102. For now, learn it as a set phrase, and it works with any name.' },
      {
        say: 'To say where you are from, use the same pattern. A country’s name plus 사람, “person,” and then 이에요.',
        board: {
          title: 'Where you are from',
          lines: [
            '미국 miguk America   캐나다 kaenada Canada',
            '영국 yeongguk UK   호주 hoju Australia',
            '일본 ilbon Japan   중국 jungguk China',
            '저는 캐나다 사람이에요   I’m Canadian',
          ],
        },
      },
      { phrase: { text: '어느 나라 사람이에요?', say: 'eoneu nara saramieyo? · uh-neu nah-rah sah-rah-mee-eh-yoh', means: 'Which country are you from?' } },
      { phrase: { text: '저는 미국 사람이에요', say: 'jeoneun miguk saramieyo · juh-neun mee-gook sah-rah-mee-eh-yoh', means: 'I’m American' } },
      {
        say: 'Now a full introduction in five short lines. Greeting, name, country, what you are, and a closing.',
        board: {
          title: 'Five lines',
          lines: [
            '1. 안녕하세요.',
            '2. 저는 사라예요.',
            '3. 저는 미국 사람이에요.',
            '4. 저는 학생이에요.',
            '5. 만나서 반가워요.',
          ],
        },
      },
      { say: 'Don’t try to translate your name’s meaning. A foreign name is written by its sound, and Koreans expect that.' },
      { say: 'One more phrase for the end, very common in Korea. 잘 부탁드립니다 means “please look after me” or “I look forward to working with you.”' },
      { phrase: { text: '잘 부탁드립니다', say: 'jal butakdeurimnida · jahl boo-tahk-tteu-reem-nee-dah', means: 'Please treat me well; I look forward to it' } },
      {
        lab: {
          title: 'Introducing yourself to Auntie Okja',
          at: 2,
          intro: 'Come to the snack cart. Auntie Okja is curious about every customer. We will give a full introduction, one line at a time.',
          steps: [
            { do: 'Greet her and give your name', see: 'You say 안녕하세요, then 저는 … and your name with the right ending. Okja repeats it slowly, to learn it by heart.' },
            {
              do: 'She says her own name: Okja',
              ask: '옥자 ends in the vowel ㅏ. How does she say “I’m Okja”?',
              replies: ['저는 옥자이에요', '저는 옥자예요', '저는 옥자에요'],
              right: 1,
              why: 'After a vowel, 예요: 저는 옥자예요. 이에요 is for names ending in a floor.',
            },
            {
              do: 'She asks where you are from',
              ask: 'She says “어느 나라 사람이에요?” What is she asking?',
              replies: ['What is your name?', 'Which country are you from?', 'How much is it?'],
              right: 1,
              why: '나라 is “country,” and 어느 means “which.” You answer with 저는 … 사람이에요.',
            },
            { do: 'Answer, then say 잘 부탁드립니다', see: 'Okja laughs and waves a rice cake at you. 잘 부탁드립니다 makes it clear you are glad to be here and want to keep coming back.' },
          ],
          record: 'Write your five lines in hangul, with your own name and country.',
          after: 'Five lines is a complete introduction. Many first Korean conversations are no longer than that.',
        },
      },
      { speak: { text: '제 이름은 사라예요', say: 'je ireumeun sarayeyo · jeh ee-reu-meun sah-rah-yeh-yoh', means: 'My name is Sarah' } },
      { speak: { text: '저는 캐나다 사람이에요', say: 'jeoneun kaenada saramieyo · juh-neun keh-nah-dah sah-rah-mee-eh-yoh', means: 'I’m Canadian' } },
      { speak: { text: '잘 부탁드립니다', say: 'jal butakdeurimnida · jahl boo-tahk-tteu-reem-nee-dah', means: 'Please treat me well' } },
      {
        check: {
          ask: 'Your name is Kevin, written 케빈. It ends in the floor ㄴ. Which is right?',
          replies: ['저는 케빈예요', '저는 케빈이에요', '저는 케빈에요'],
          right: 1,
          why: 'After a floor, 이에요: 저는 케빈이에요. The ㄴ moves over and you say ke-bi-ni-e-yo.',
        },
      },
      {
        check: {
          ask: 'How would you write the name Emily in hangul?',
          replies: ['에밀리', '이밀리', '엠일리', '에밀이'],
          right: 0,
          why: 'The sounds are e-mi-li, so 에 + 밀 + 리: 에밀리. Write sounds, not English letters.',
        },
      },
      { translate: { ask: 'Write in Korean: I’m American (hangul or romanization)', accept: ['저는 미국 사람이에요', '미국 사람이에요', 'jeoneun miguk saramieyo', 'miguk saramieyo', 'jeonun miguk saramieyo'], hint: 'miguk saram + the ending for “am” after a floor' } },
      { translate: { ask: 'Write in Korean: My name is Mark (hangul or romanization)', accept: ['제 이름은 마크예요', '마크예요', 'je ireumeun makeuyeyo', 'makeuyeyo', 'je ireumun makeuyeyo'], hint: 'je ireumeun + makeu + the ending for a name that ends in a vowel' } },
      {
        listen: {
          text: '어느 나라 사람이에요?',
          ask: 'What was asked?',
          replies: ['What is your name?', 'Which country are you from?', 'Are you a student?'],
          right: 1,
          why: 'Eoneu nara saramieyo: “which country person are you?” It asks where you are from.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own name in hangul, and then your five-line introduction, with the right ending after your name.',
          example: '제 이름은 사라예요.',
        },
      },
      { say: '잘했어요! You can now introduce yourself from the first hello to the last bow. Say the five lines once a day.' },
    ],
    recap: [
      'Write an English name by its sounds: Sarah is 사라, Daniel is 다니엘, Mark is 마크.',
      'A name ending in a vowel takes 예요 and one ending in a floor takes 이에요.',
      'Country plus 사람 plus 이에요 says where you are from: 저는 미국 사람이에요.',
      'Close an introduction with 만나서 반가워요 and 잘 부탁드립니다.',
    ],
    words: [
      { term: '제 이름은 (je ireumeun)', means: 'my name is', say: 'jeh ee-reu-meun' },
      { term: '이름 (ireum)', means: 'name', say: 'ee-reum' },
      { term: '나라 (nara)', means: 'country', say: 'nah-rah' },
      { term: '미국 (miguk)', means: 'America; the U.S.', say: 'mee-gook' },
      { term: '캐나다 (kaenada)', means: 'Canada', say: 'keh-nah-dah' },
      { term: '영국 (yeongguk)', means: 'the U.K.; England', say: 'yuhng-gook' },
      { term: '호주 (hoju)', means: 'Australia', say: 'hoh-joo' },
      { term: '일본 (ilbon)', means: 'Japan', say: 'eel-bohn' },
      { term: '중국 (jungguk)', means: 'China', say: 'joong-gook' },
      { term: '잘 부탁드립니다 (jal butakdeurimnida)', means: 'please treat me well', say: 'jahl boo-tahk-tteu-reem-nee-dah' },
    ],
    homework: {
      deed: 'Write your name and a five-line introduction in hangul, and record it',
      how: '1. Write your name in hangul by sounding it out, and check the ending (이에요 or 예요). 2. Write your five lines on paper: greeting, name, country, what you are, closing. 3. Record yourself saying them on your phone. 4. Keep the sheet and the recording.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'kor101-9',
    title: 'A cafe shift: greeting customers, names on cups',
    minutes: 13,
    goals: [
      'Greet, serve and thank a Korean-speaking customer at the counter',
      'Write a customer’s name on a cup in hangul',
      'Say honestly how much Korean you speak',
    ],
    steps: [
      {
        say: 'Now we leave practice and go to work. Picture a cafe counter on a busy morning. A customer comes in and says something in Korean. What do you do?',
        board: {
          title: 'The case: the counter',
          lines: [
            'You work the counter at a cafe',
            'A Korean-speaking customer walks in',
            'You have about a minute with them',
            'Goal: be warm, clear and honest',
          ],
        },
      },
      { say: 'Most real Korean at work is short and set. The same few phrases cover a whole shift, and you have most of them already from unit one.' },
      {
        say: 'Say 어서 오세요 as the customer steps in. It means “welcome,” and shops say it to everyone. Smile and nod. Then the drink and the goodbye.',
        board: {
          title: 'Counter phrases',
          lines: [
            '어서 오세요   eoseo oseyo   welcome',
            '잠시만요   jamsimanyo   just a moment',
            '맛있게 드세요   masitge deuseyo   enjoy',
            '감사합니다   thank you',
          ],
        },
      },
      { phrase: { text: '어서 오세요', say: 'eoseo oseyo · uh-suh oh-seh-yoh', means: 'Welcome (said to a customer)' } },
      { phrase: { text: '잠시만요', say: 'jamsimanyo · jahm-shee-mahn-yoh', means: 'Just a moment' } },
      { say: 'Next, the order. Menus in Korean cafes often use borrowed words you can already decode. Run the three-question routine on each.' },
      {
        say: 'Here is a typical menu board. Every item is a borrowed word, except one.',
        board: {
          title: 'On the menu board',
          lines: [
            '아이스 아메리카노   aiseu amerikano   iced Americano',
            '라떼   ratte   latte',
            '케이크   keikeu   cake',
            '녹차   nokcha   green tea (the one not borrowed)',
          ],
        },
      },
      { say: 'A real task: names on cups. The customer says a name, and you write it. In hangul that is quick, because you write sounds. Listen, then write.' },
      { say: 'A customer says “지훈.” You write 지훈 on the cup. If they say “Sarah” in English, you can still write 사라. Check the name by saying it back.' },
      {
        say: 'Now honesty. If a customer speaks fast and you can’t follow, don’t nod and guess. Say what you can do, and get help.',
        board: {
          title: 'Say what you can do',
          lines: [
            '한국어 조금 해요   hangugeo jogeum haeyo',
            '“I speak a little Korean”',
            'Then: 잠시만요, and ask a coworker',
            'A wrong order wastes the customer’s time',
          ],
        },
      },
      { phrase: { text: '한국어 조금 해요', say: 'hangugeo jogeum haeyo · hahn-goo-guh joh-geum heh-yoh', means: 'I speak a little Korean' } },
      { phrase: { text: '맛있게 드세요', say: 'masitge deuseyo · mah-sit-kkeh deu-seh-yoh', means: 'Enjoy your food or drink' } },
      { say: '한국어 조금 해요 uses the -요 style, which comes in KOR 102. For now, say it as one phrase. People will be glad you tried, and they will help.' },
      { say: 'When they leave, remember the rule from lesson four. The customer is the one going, and you are staying. So you say 안녕히 가세요.' },
      {
        lab: {
          title: 'Working the counter',
          at: 2,
          intro: 'Come to the snack cart. Auntie Okja lets you stand behind her counter for a few minutes. I will play the customers.',
          steps: [
            {
              do: 'A customer walks up to the cart',
              ask: 'What do you say as she arrives?',
              replies: ['안녕히 가세요', '어서 오세요', '죄송합니다'],
              right: 1,
              why: 'A shop welcomes with 어서 오세요. 안녕히 가세요 is for someone leaving, and 죄송합니다 is sorry.',
            },
            { do: 'She says her name is Minseo', see: 'You write 민서 on the cup. Okja leans over and reads it out: min-seo. A name is easy when you write the sounds.' },
            {
              do: 'She asks you something fast',
              ask: 'You don’t understand. What is the best move?',
              replies: ['Nod and guess', '한국어 조금 해요, then 잠시만요 and get help', 'Walk away'],
              right: 1,
              why: 'Be honest: say you speak a little, and ask for a moment. A guessed order can be wrong and costs her time.',
            },
            { do: 'Hand her the drink', see: 'You say 맛있게 드세요 and she smiles. Then 감사합니다 comes back to you. Customers like being spoken to in their language.' },
            {
              do: 'She leaves; you stay at the cart',
              ask: 'What do you say?',
              replies: ['안녕히 가세요', '안녕히 계세요'],
              right: 0,
              why: 'She is going, so 가세요. If you were leaving and she stayed, you would say 계세요.',
            },
          ],
          record: 'Write the whole shift in your notebook: the five things you said, in order.',
          after: 'Five lines and a smile, and the customer was served in Korean. That is a real job skill.',
        },
      },
      { speak: { text: '어서 오세요', say: 'eoseo oseyo · uh-suh oh-seh-yoh', means: 'Welcome' } },
      { speak: { text: '한국어 조금 해요', say: 'hangugeo jogeum haeyo · hahn-goo-guh joh-geum heh-yoh', means: 'I speak a little Korean' } },
      { speak: { text: '안녕히 가세요', say: 'annyeonghi gaseyo · ahn-nyuhng-hee gah-seh-yoh', means: 'Goodbye, to a customer leaving' } },
      { say: 'Last, the handoff. At the end of a shift an employer wants a short note for the next person. Mention what happened and what you used.' },
      {
        say: 'A good handoff note is short and plain. It is in English for your team, with the Korean phrases kept in hangul so the next person can use them.',
        board: {
          title: 'A shift handoff note',
          lines: [
            'A Korean-speaking customer came in at 8:30.',
            'I used 어서 오세요, 맛있게 드세요, 안녕히 가세요.',
            'Name on her cup: 민서. Order: 라떼.',
            'She asked a question I could not follow. I used',
            '한국어 조금 해요 and asked Dana to help.',
          ],
        },
      },
      {
        check: {
          ask: 'A customer finishes and walks out. You stay behind the counter. What do you say?',
          replies: ['안녕히 계세요', '어서 오세요', '안녕히 가세요', '잠시만요'],
          right: 2,
          why: 'The customer is leaving, so 가세요, “go in peace.” 계세요 would be said by the one who is leaving.',
        },
      },
      {
        check: {
          ask: 'A customer says “지훈.” What goes on the cup?',
          replies: ['지훈', '치훈', '지운'],
          right: 0,
          why: 'ㅈ + ㅣ is ji, and ㅎ + ㅜ + ㄴ is hun. Write the sounds you hear: 지훈.',
        },
      },
      { translate: { ask: 'Write the shop phrase for “Welcome” (hangul or romanization)', accept: ['어서 오세요', 'eoseo oseyo', 'eoseooseyo', 'osoo oseyo'], hint: 'eoseo + the word that starts with o' } },
      { translate: { ask: 'Write the Korean for “I speak a little Korean”', accept: ['한국어 조금 해요', 'hangugeo jogeum haeyo', 'hangugeo jogeum haeyo', 'hanguk-eo jogeum haeyo'], hint: 'hangugeo + jogeum + haeyo' } },
      {
        listen: {
          text: '맛있게 드세요',
          ask: 'What did the server say as she gave you the drink?',
          replies: ['Please wait', 'Enjoy it', 'I am sorry'],
          right: 1,
          why: 'Masitge deuseyo means “enjoy,” said when you hand over food or drink.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your own handoff note for one imagined shift, using three Korean phrases from today.',
          example: '1 Korean customer. I used 어서 오세요 and 맛있게 드세요.',
        },
      },
      { say: '잘했어요! You have a working set of customer phrases. Next we read the paperwork people hand across a desk.' },
    ],
    recap: [
      'A cafe shift needs few phrases: 어서 오세요 to greet, 맛있게 드세요 to serve, 감사합니다 to thank, 안녕히 가세요 to see them off.',
      'Menu words like 아메리카노, 라떼 and 케이크 are borrowed, so you can decode them. 녹차 is green tea.',
      'Write a customer’s name by its sounds: 지훈, 민서.',
      'Be honest: say 한국어 조금 해요 and get help, rather than guess.',
    ],
    words: [
      { term: '어서 오세요 (eoseo oseyo)', means: 'welcome', say: 'uh-suh oh-seh-yoh' },
      { term: '잠시만요 (jamsimanyo)', means: 'just a moment', say: 'jahm-shee-mahn-yoh' },
      { term: '맛있게 드세요 (masitge deuseyo)', means: 'enjoy your food or drink', say: 'mah-sit-kkeh deu-seh-yoh' },
      { term: '한국어 조금 해요 (hangugeo jogeum haeyo)', means: 'I speak a little Korean', say: 'hahn-goo-guh joh-geum heh-yoh' },
      { term: '아메리카노 (amerikano)', means: 'Americano', say: 'ah-meh-ree-kah-noh' },
      { term: '라떼 (ratte)', means: 'latte', say: 'rah-tteh' },
      { term: '케이크 (keikeu)', means: 'cake', say: 'keh-ee-keu' },
      { term: '녹차 (nokcha)', means: 'green tea', say: 'nohk-chah' },
      { term: '아이스 (aiseu)', means: 'iced', say: 'ah-ee-seu' },
    ],
    homework: {
      deed: 'Make a one-page counter card of six Korean phrases and practice it',
      how: '1. On one page, write six phrases from this lesson in hangul, with the romanization and the English under each. 2. Write ten names of friends or family in hangul, as you would on a cup. 3. Say each phrase aloud three times, with a small bow or nod. 4. Photograph the page and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'kor101-10',
    title: 'A front-desk form: names, countries and contact fields',
    minutes: 13,
    goals: [
      'Read the common labels on a Korean sign-in form',
      'Write a Korean name in the right order',
      'Handle visitors’ personal details carefully',
    ],
    steps: [
      {
        say: 'Another real task. You staff the front desk of a hostel or an international office. Guests fill in a Korean sign-in sheet, and you read the labels.',
        board: {
          title: 'The case: a sign-in sheet',
          lines: [
            'You staff a front desk',
            'A visitor hands you a Korean form',
            'Each box has a label in hangul',
            'Your job: read, check, enter',
          ],
        },
      },
      { say: 'Forms use a small stock of words. Learn the seven labels below and you can read most of a basic sign-in sheet, as you do with a menu.' },
      {
        say: 'Start with the first four. Sound each one out with the routine. The labels are nouns, so there is no ending to worry about.',
        board: {
          title: 'Form labels, part one',
          lines: [
            '이름   ireum   name',
            '국적   gukjeok   nationality',
            '연락처   yeollakcheo   contact details',
            '주소   juso   address',
          ],
        },
      },
      { phrase: { text: '이름', say: 'ireum · ee-reum', means: 'name' } },
      { phrase: { text: '국적', say: 'gukjeok · gook-jjuk', means: 'nationality' } },
      { say: '연락처 is a practice word for you. ㄴ meets ㄹ, so it is said yeol-lak-cheo with a double l. You learned that rule in the practice unit.' },
      { phrase: { text: '연락처', say: 'yeollakcheo · yuhl-lahk-chuh', means: 'contact details' } },
      { phrase: { text: '주소', say: 'juso · joo-soh', means: 'address' } },
      {
        say: 'Part two: three labels you will see all the time. A phone number, a date and a signature.',
        board: {
          title: 'Form labels, part two',
          lines: [
            '전화번호   jeonhwabeonho   phone number',
            '날짜   naljja   date',
            '서명   seomyeong   signature',
            '성명   seongmyeong   full name (formal)',
          ],
        },
      },
      {
        say: 'Now the name itself. In Korean, the family name comes first. Kim, Lee and Park are the most common, and are 김, 이 and 박. So 김지훈 is Kim Ji-hoon.',
        board: {
          title: 'Korean name order',
          lines: [
            '김 Kim   이 Lee   박 Park',
            '최 Choi   정 Jeong',
            '김지훈 = 김 (family) + 지훈',
            'One block family name, then the given name',
          ],
        },
      },
      { say: 'On a real form, write what the form asks. A name box in hangul takes hangul, with the family name first. Passports use the Latin spelling.' },
      { say: 'Digits are next. Phone numbers use the Chinese-based number set, and you learn those in KOR 102. For now, copy digits exactly as the guest wrote them.' },
      { say: 'Ethics matter here. A sign-in sheet holds personal details. Use them only for the purpose on the form, and never photograph or share them.' },
      { say: 'Korea has a law on personal information, and most businesses everywhere have a privacy policy. Follow your own workplace’s rules, and ask if unsure.' },
      {
        lab: {
          title: 'Filling in a sign-in sheet',
          at: 0,
          intro: 'Come to the demonstration table. I have a sign-in sheet in Korean. We will read the labels and fill it in for a guest.',
          steps: [
            {
              do: 'Read the first label: 성명',
              ask: 'The guest is Ji-hoon Kim. How do you write the name?',
              replies: ['지훈김', '김지훈', '훈지김'],
              right: 1,
              why: 'The family name 김 comes first, then the given name 지훈: 김지훈.',
            },
            { do: 'Read the next label: 국적', see: 'You write 미국 for an American guest, or 캐나다 for a Canadian. The label asks the country, not the language.' },
            {
              do: 'Find the phone line',
              ask: 'Which label asks for the phone number?',
              replies: ['주소', '전화번호', '서명'],
              right: 1,
              why: '전화번호 is “phone number.” 주소 is the address, and 서명 is the signature.',
            },
            { do: 'Ask the guest to sign next to 서명', see: 'The signature box stays blank until the guest signs. You never sign for someone else. It is their name and their word.' },
          ],
          record: 'Write the seven labels with what each one asks for.',
          after: 'Seven words covered the whole form. Every set of forms uses a small, repeating list like that.',
        },
      },
      { say: 'Next the tool. Front desks often enter these details into Excel or Google Sheets: one row per guest, one column per label. Korean text works fine.' },
      {
        say: 'A header row in hangul keeps the sheet matching the form. A short note to your supervisor then says what the labels mean, so nobody guesses.',
        board: {
          title: 'The sheet and the note',
          lines: [
            'Header row: 성명 | 국적 | 연락처 | 날짜',
            'Note: “The form’s fields are name, nationality,',
            'contact, address, phone, date, signature.',
            'I copy digits as written and sign nothing.”',
          ],
        },
      },
      { speak: { text: '전화번호', say: 'jeonhwabeonho · juhn-hwah-buh-noh', means: 'phone number' } },
      { speak: { text: '서명', say: 'seomyeong · suh-myuhng', means: 'signature' } },
      { speak: { text: '날짜', say: 'naljja · nahl-jjah', means: 'date' } },
      {
        check: {
          ask: 'A guest is named Park Mina. How is the name written on a Korean form?',
          replies: ['미나박', '박미나', '미박나', '나미박'],
          right: 1,
          why: 'The family name comes first: 박 (Park), then 미나. So 박미나.',
        },
      },
      {
        check: {
          ask: 'Which rule makes the ㄴ in 연락처 sound like ㄹ?',
          replies: ['A floor moving onto silent ㅇ', 'A tight start after a held stop', 'ㄴ beside ㄹ becomes a double l'],
          right: 2,
          why: 'ㄴ next to ㄹ is said as ㄹㄹ: yeol-lak-cheo. That is the same rule as 한류.',
        },
      },
      {
        check: {
          ask: 'A guest leaves the signature box blank and walks away. What should you do?',
          replies: ['Sign it for them', 'Leave it blank and call them back', 'Copy another guest’s signature'],
          right: 1,
          why: 'A signature is the guest’s own. Never fill it in for them. Ask them to sign.',
        },
      },
      { translate: { ask: 'Write the form label for “name” (hangul or romanization)', accept: ['이름', 'ireum'], hint: 'ㅇ+ㅣ, then ㄹ+ㅡ+ㅁ' } },
      { translate: { ask: 'Write the form label for “address” (hangul or romanization)', accept: ['주소', 'juso'], hint: 'ju + so' } },
      {
        listen: {
          text: '국적',
          ask: 'Which box is the guest being asked about?',
          replies: ['Name', 'Nationality', 'Phone number'],
          right: 1,
          why: 'Gukjeok is “nationality.” The name is 이름, and the phone is 전화번호.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the seven form labels and what each asks for, then one rule about handling guests’ details.',
          example: '국적 = nationality · never photograph a guest’s form',
        },
      },
      { say: '수고했어요! You can read a real form now. Next, a business meeting.' },
    ],
    recap: [
      'Seven labels cover a basic sign-in form: 이름 / 성명, 국적, 연락처, 주소, 전화번호, 날짜, 서명.',
      'In Korean the family name comes first: 김지훈 is Kim Ji-hoon.',
      '연락처 is said yeol-lak-cheo, with the ㄴ-beside-ㄹ rule.',
      'Guests’ details are private: use them only for the form’s purpose, and never sign for someone.',
    ],
    words: [
      { term: '이름 (ireum)', means: 'name', say: 'ee-reum' },
      { term: '성명 (seongmyeong)', means: 'full name (formal)', say: 'suhng-myuhng' },
      { term: '국적 (gukjeok)', means: 'nationality', say: 'gook-jjuk' },
      { term: '연락처 (yeollakcheo)', means: 'contact details', say: 'yuhl-lahk-chuh' },
      { term: '주소 (juso)', means: 'address', say: 'joo-soh' },
      { term: '전화번호 (jeonhwabeonho)', means: 'phone number', say: 'juhn-hwah-buh-noh' },
      { term: '날짜 (naljja)', means: 'date', say: 'nahl-jjah' },
      { term: '서명 (seomyeong)', means: 'signature', say: 'suh-myuhng' },
    ],
    homework: {
      deed: 'Build a Korean sign-in sheet in a spreadsheet with three sample guests',
      how: '1. Open Google Sheets or Excel. 2. Put the labels 성명, 국적, 연락처, 날짜 in row 1 (copy them from this lesson). 3. Add three made-up guests: a Korean name with the family name first, a country in hangul, and a made-up number. 4. Never use a real person’s details. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'kor101-11',
    title: 'Meeting a colleague: formal greetings and business cards',
    minutes: 14,
    goals: [
      'Greet a Korean business visitor with the formal set phrases',
      'Introduce yourself with 저는 … 입니다',
      'Exchange a business card politely',
    ],
    steps: [
      {
        say: 'Here is a bigger moment. Your manager says a supplier from Seoul arrives at ten, and asks you to greet her and exchange cards. Let’s prepare.',
        board: {
          title: 'The case: a visitor from Seoul',
          lines: [
            'A supplier visits your office at ten',
            'You greet her and swap business cards',
            'The setting is formal, not casual',
            'Goal: a warm, correct first meeting',
          ],
        },
      },
      { say: 'Business Korean is more formal than what you used at the cafe. The endings change from -요 to -ㅂ니다. You know one: 감사합니다.' },
      {
        say: 'The order of a first meeting is simple. Bow, say the first-meeting phrase, say your name, hand over your card, and ask for her goodwill.',
        board: {
          title: 'The order of a first meeting',
          lines: [
            '1. A bow, about the depth of a nod',
            '2. 처음 뵙겠습니다',
            '3. 저는 … 입니다',
            '4. Cards: 제 명함입니다',
            '5. 잘 부탁드립니다',
          ],
        },
      },
      { phrase: { text: '처음 뵙겠습니다', say: 'cheoeum boepgetseumnida · chuh-eum bwep-kket-sseum-nee-dah', means: 'How do you do? (first meeting, formal)' } },
      {
        say: '뵙겠습니다 looks hard, but you know every rule in it. Three of today’s sound changes are at work in one word.',
        board: {
          title: 'Why 뵙겠습니다 sounds so',
          lines: [
            '뵙 + 겠: held ㅂ, so ㄱ goes tight → kket',
            '겠 + 습: held t, so ㅅ goes tight → sseum',
            '습 + 니: ㅂ before ㄴ turns to m → mni',
            'Said: boep-kket-sseum-ni-da',
          ],
        },
      },
      { say: 'Then the name. Informal was 이에요. Formal is 입니다, which is the same after a vowel or a floor. 저는 지훈입니다 is said ji-hu-nim-ni-da.' },
      { phrase: { text: '저는 지훈입니다', say: 'jeoneun jihunimnida · juh-neun jee-hoo-nim-nee-dah', means: 'I am Jihoon (formal)' } },
      { phrase: { text: '만나서 반갑습니다', say: 'mannaseo bangapseumnida · mahn-nah-suh bahn-gahp-sseum-nee-dah', means: 'Nice to meet you (formal)' } },
      {
        say: 'Compare the two styles. Both are polite. The formal one is for business, speeches and first meetings with people senior to you.',
        board: {
          title: 'Everyday and formal',
          lines: [
            'Everyday: 저는 지훈이에요',
            'Formal: 저는 지훈입니다',
            'Everyday: 만나서 반가워요',
            'Formal: 만나서 반갑습니다',
          ],
        },
      },
      { say: 'Now the card, called 명함. Hold it with both hands, with the writing facing her so she can read it. Take hers with both hands too.' },
      { phrase: { text: '제 명함입니다', say: 'je myeonghamimnida · jeh myuhng-hah-meem-nee-dah', means: 'This is my business card' } },
      { say: 'Look at her card for a moment before you put it away. Then set it on the table in front of you, or in a card case. Don’t write on it.' },
      { say: 'Don’t tuck her card into a back pocket, either. Treating the card well is how you treat the person. It is a small act that counts.' },
      { say: 'For a title, a respectful word for a teacher or a senior professional is 선생님. How to address someone properly is a topic for KOR 302.' },
      {
        lab: {
          title: 'Exchanging cards',
          at: 0,
          intro: 'Come to the demonstration table. I will play the visitor, and we will walk through the exchange of cards step by step.',
          steps: [
            {
              do: 'Hold your card out to her',
              ask: 'How do you hand it to her?',
              replies: ['With one hand, fast', 'With both hands, writing toward her', 'Slide it across the table'],
              right: 1,
              why: 'Two hands show respect, and the writing faces her so she can read it without turning it.',
            },
            { do: 'Say 제 명함입니다', see: 'She receives it with both hands, reads your name and bows slightly. She answers with 만나서 반갑습니다.' },
            { do: 'Take her card with both hands', see: 'You read it quietly. Her name, her company and her title are all on it. You say her name carefully, or ask how to say it.' },
            {
              do: 'Sit down for the meeting',
              ask: 'Where does her card go?',
              replies: ['In your back pocket', 'On the table in front of you', 'Folded in your hand'],
              right: 1,
              why: 'On the table, or in a card case. A card in a back pocket is a small insult. It is her name.',
            },
          ],
          record: 'Write the five steps of a first meeting in order, in your own words.',
          after: 'Five steps and two sentences. That’s how a first meeting begins in many offices in Korea.',
        },
      },
      { say: 'Last, the follow-up. Korean business messages often close with 감사합니다. A short, polite email that same day is appreciated anywhere.' },
      {
        say: 'Here is a short follow-up email, in English for your colleagues, with a Korean close. Notice that it is brief, specific and kind.',
        board: {
          title: 'A follow-up email',
          lines: [
            'Dear Ms. Kim,',
            'Thank you for visiting our office today.',
            'It was a pleasure to meet you. I will send the',
            'samples by Friday.',
            '감사합니다. Jihoon',
          ],
        },
      },
      { speak: { text: '처음 뵙겠습니다', say: 'cheoeum boepgetseumnida · chuh-eum bwep-kket-sseum-nee-dah', means: 'How do you do? (formal)' } },
      { speak: { text: '만나서 반갑습니다', say: 'mannaseo bangapseumnida · mahn-nah-suh bahn-gahp-sseum-nee-dah', means: 'Nice to meet you (formal)' } },
      { speak: { text: '잘 부탁드립니다', say: 'jal butakdeurimnida · jahl boo-tahk-tteu-reem-nee-dah', means: 'I look forward to working with you' } },
      {
        check: {
          ask: 'Which sentence is the formal “I am Mina” for a business meeting?',
          replies: ['저는 미나입니다', '저는 미나이에요', '저는 미나요'],
          right: 0,
          why: '입니다 is the formal “am,” used in business. 이에요 is the everyday one.',
        },
      },
      {
        check: {
          ask: 'The visitor hands you her card. Where does it go during the meeting?',
          replies: ['In your back pocket', 'Folded small in your hand', 'Written on, to remember', 'On the table in front of you, or in a card case'],
          right: 3,
          why: 'Respect for the card is respect for her. Keep it on the table in view, or in a card case, and never write on it.',
        },
      },
      {
        check: {
          ask: 'How is 반갑습니다 said?',
          replies: ['ban-gap-seup-ni-da', 'ban-gap-sseum-ni-da', 'ban-ga-bseu-bnida'],
          right: 1,
          why: 'The ㅅ after a held ㅂ goes tight, and the ㅂ before ㄴ turns to m: ban-gap-sseum-ni-da.',
        },
      },
      { translate: { ask: 'Write in Korean: Nice to meet you (formal)', accept: ['만나서 반갑습니다', 'mannaseo bangapseumnida', 'mannaseo bangapsumnida', 'mannaseo bangabseumnida', 'mannaseo bangapssumnida'], hint: 'mannaseo bangap-… (the ending sounds like “sseum-ni-da”)' } },
      { translate: { ask: 'Write in Korean: I am Jihoon (formal)', accept: ['저는 지훈입니다', '지훈입니다', 'jeoneun jihunimnida', 'jihunimnida', 'jeonun jihunimnida', 'jeoneun jihunibnida'], hint: 'jeoneun jihun + the formal ending for “am”' } },
      {
        listen: {
          text: '제 명함입니다',
          ask: 'What did she hand you?',
          replies: ['A menu', 'Her business card', 'Her phone number'],
          right: 1,
          why: 'Myeongham is a business card. 제 명함입니다 means “this is my business card.”',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write the first-meeting phrases in order, and note one rule about handling a business card.',
          example: '처음 뵙겠습니다 → 저는 … 입니다 → 제 명함입니다',
        },
      },
      { say: '잘했어요! You can meet a visitor in formal Korean and treat her card well. Next, typing it all on a keyboard.' },
    ],
    recap: [
      'A first formal meeting: a bow, 처음 뵙겠습니다, 저는 … 입니다, the card with 제 명함입니다, then 잘 부탁드립니다.',
      '입니다 is the formal “am,” the same after a vowel or a floor. 반갑습니다 is the formal “glad.”',
      'Give and take a business card with both hands, read it, and keep it on the table, never in a back pocket.',
      'A follow-up email can close with 감사합니다.',
    ],
    words: [
      { term: '처음 뵙겠습니다 (cheoeum boepgetseumnida)', means: 'how do you do (first meeting, formal)', say: 'chuh-eum bwep-kket-sseum-nee-dah' },
      { term: '만나서 반갑습니다 (mannaseo bangapseumnida)', means: 'nice to meet you, formal', say: 'mahn-nah-suh bahn-gahp-sseum-nee-dah' },
      { term: '입니다 (imnida)', means: 'am, is (formal)', say: 'eem-nee-dah' },
      { term: '명함 (myeongham)', means: 'business card', say: 'myuhng-hahm' },
      { term: '제 명함입니다 (je myeonghamimnida)', means: 'this is my business card', say: 'jeh myuhng-hah-meem-nee-dah' },
      { term: '회사 (hoesa)', means: 'company', say: 'hweh-sah' },
      { term: '회사원 (hoesawon)', means: 'office worker', say: 'hweh-sah-wuhn' },
      { term: '선생님 (seonsaengnim)', means: 'teacher; a respectful title', say: 'suhn-saeng-neem' },
    ],
    homework: {
      deed: 'Make a business-card-style card for yourself and rehearse a formal intro',
      how: '1. In a document or on paper, make a card: your name in hangul, your name in English, and a title such as 학생. 2. Write the five steps of a first meeting under it. 3. Say the whole formal introduction aloud three times, bowing, and record it once. 4. Keep the card and the recording.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'kor101-12',
    title: 'Typing hangul and checking a translation tool',
    minutes: 13,
    goals: [
      'Add a Korean keyboard and type simple words',
      'Use a translation tool and check its answer',
      'Know what never to paste into a free tool',
    ],
    steps: [
      {
        say: 'Last case of the unit. Your manager wants a short hello sent to a supplier in Korean, and nobody on staff speaks it. You will do it yourself.',
        board: {
          title: 'The case: a message to send',
          lines: [
            'A short hello to a supplier in Seoul',
            'Nobody on staff speaks Korean',
            'You type it, then check it',
            'Goal: correct, polite and safe to send',
          ],
        },
      },
      { say: 'Step one is a keyboard. Every computer and phone can type hangul. Open the language or keyboard settings and add Korean as an input method.' },
      { say: 'The standard layout puts consonants on the left and vowels on the right, so your two hands alternate like the letters in a block.' },
      {
        say: 'Learn the home keys first. They hold the commonest letters. The rest you look up for a week, then know by hand.',
        board: {
          title: 'The Korean keyboard',
          lines: [
            'Home row left: a ㅁ  s ㄴ  d ㅇ  f ㄹ  g ㅎ',
            'Home row right: h ㅗ  j ㅓ  k ㅏ  l ㅣ',
            'Top row: q ㅂ  w ㅈ  e ㄷ  r ㄱ  t ㅅ',
            'Bottom: z ㅋ  x ㅌ  c ㅊ  v ㅍ',
            'Right: n ㅜ  m ㅡ  y ㅛ  u ㅕ  i ㅑ  b ㅠ',
          ],
        },
      },
      { say: 'You type in reading order: consonant, vowel, then any floor. The computer stacks the block for you. 안 is d, k, s: ㅇ, ㅏ, ㄴ.' },
      {
        say: 'So 안녕 is d-k-s-s-u-d. Then 하세요 is g-k-t-p-d-y. You type the letters, and the blocks assemble themselves.',
        board: {
          title: 'Typing 안녕하세요',
          lines: [
            '안 = d k s (ㅇ ㅏ ㄴ)',
            '녕 = s u d (ㄴ ㅕ ㅇ)',
            '하 = g k   세 = t p   요 = d y',
            'dkssud gktpdy → 안녕하세요',
          ],
        },
      },
      { say: 'Tight consonants take the Shift key. Shift plus the key for ㅂ gives ㅃ, plus ㅈ gives ㅉ, plus ㄷ ㄸ, plus ㄱ ㄲ, and plus ㅅ ㅆ.' },
      { say: 'Typing also shows the linking rule. Type 한 and then a vowel with no space, and the floor jumps to the new block. ㅎㅏㄴ plus ㅏ becomes 하나.' },
      { phrase: { text: '한글', say: 'hangeul · hahn-geul', means: 'the Korean alphabet' } },
      { phrase: { text: '이메일', say: 'imeil · ee-meh-eel', means: 'email' } },
      { phrase: { text: '메시지', say: 'mesiji · meh-shee-jee', means: 'message' } },
      { phrase: { text: '번역', say: 'beonyeok · buh-nyuhk', means: 'translation' } },
      {
        say: 'Step two, a translation tool. Google Translate and Papago both turn English into Korean. They are good for the gist, but they make mistakes.',
        board: {
          title: 'Checking a machine translation',
          lines: [
            '1. Keep the English short and plain',
            '2. Translate it to Korean',
            '3. Translate the Korean back to English',
            '4. If it changed, rewrite and repeat',
            '5. For anything important, ask a person',
          ],
        },
      },
      { say: 'The round trip is a quick check. If the English that comes back means what you meant, the Korean is probably fine. If not, simplify your English.' },
      { say: 'Use a tool for short, plain messages like a greeting. For a contract, a medical note or a legal notice, hire a human translator.' },
      { say: 'Keep private information out of a free tool. Don’t paste client details, secrets or a customer list. Pasted text goes to someone else’s servers.' },
      { say: 'Tell the reader what happened. “We checked this with a translation tool, so please tell us if anything sounds odd” is honest and polite.' },
      {
        say: 'Here is the message, with a note for your manager. It is short because short messages translate well.',
        board: {
          title: 'The message and the note',
          lines: [
            '안녕하세요. 처음 뵙겠습니다. 저는 지훈입니다.',
            '만나서 반갑습니다. 감사합니다.',
            'Note: I typed this myself and checked it with a',
            'round trip. Please have a Korean speaker confirm',
            'before we send anything longer.',
          ],
        },
      },
      { speak: { text: '한글', say: 'hangeul · hahn-geul', means: 'the Korean alphabet' } },
      { speak: { text: '번역', say: 'beonyeok · buh-nyuhk', means: 'translation' } },
      { speak: { text: '메시지', say: 'mesiji · meh-shee-jee', means: 'message' } },
      {
        check: {
          ask: 'Which keys type 안?',
          replies: ['d, k, s', 'd, k, n', 'a, k, s'],
          right: 0,
          why: 'ㅇ is d, ㅏ is k and ㄴ is s. You type the letters in reading order and the block stacks itself.',
        },
      },
      {
        check: {
          ask: 'Which is a safe use of a free translation tool?',
          replies: ['Pasting a client’s contract', 'Sending a legal notice without checking', 'Checking a short greeting by translating it back'],
          right: 2,
          why: 'A round trip on a short greeting is a good check. Contracts and private details do not belong in a free tool.',
        },
      },
      {
        check: {
          ask: 'You type ㅎ ㅏ ㄴ and then ㅏ, with no space. What appears?',
          replies: ['한ㅏ', '하나', '핫아', '한아'],
          right: 1,
          why: 'The floor jumps to the new block, the same rule you read aloud: 하나.',
        },
      },
      { translate: { ask: 'Write the Korean word for “email” (hangul or romanization)', accept: ['이메일', 'imeil', 'imail'], hint: 'i + me + il' } },
      { translate: { ask: 'Write the Korean word for “message” (hangul or romanization)', accept: ['메시지', 'mesiji'], hint: 'me-si-…' } },
      {
        listen: {
          text: '번역',
          ask: 'Which word did you hear?',
          replies: ['Email', 'Translation', 'Keyboard'],
          right: 1,
          why: 'Beonyeok is “translation.” The ㄴ floor jumps to the next block: beo-nyeok.',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how you would check a Korean greeting made with a translation tool, and what you would never paste in.',
          look: ['round trip', 'back', 'private', 'contract'],
          model: 'I translate it back to English and see if it still says what I meant. I keep it short and plain. I never paste private details, a contract or secrets.',
        },
      },
      { say: '수고했어요! That ends the on-the-job unit. Next you will build something that is yours.' },
    ],
    recap: [
      'Add Korean in your keyboard settings. Consonants are on the left, vowels on the right, and you type in reading order: 안 is d, k, s.',
      'Shift gives the tight consonants. A floor jumps to the next block when you type a vowel after it.',
      'Use a translation tool for short, plain messages: translate it, translate it back, and compare.',
      'Never paste private details or contracts into a free tool, and use a person for anything important.',
    ],
    words: [
      { term: '한글 (hangeul)', means: 'the Korean alphabet', say: 'hahn-geul' },
      { term: '이메일 (imeil)', means: 'email', say: 'ee-meh-eel' },
      { term: '메시지 (mesiji)', means: 'message', say: 'meh-shee-jee' },
      { term: '번역 (beonyeok)', means: 'translation', say: 'buh-nyuhk' },
      { term: '문자 (munja)', means: 'text message; letter (character)', say: 'moon-jjah' },
      { term: '키보드 (kibodeu)', means: 'keyboard', say: 'kee-boh-deu' },
      { term: '전화 (jeonhwa)', means: 'phone; a phone call', say: 'juhn-hwah' },
      { term: '컴퓨터 (keompyuteo)', means: 'computer', say: 'kuhm-pyoo-tuh' },
    ],
    homework: {
      deed: 'Add a Korean keyboard, type a greeting and check it with a round trip',
      how: '1. Add Korean to your computer or phone’s keyboard settings. 2. Type 안녕하세요 and your name using the key map from this lesson. 3. Type an English greeting into Google Translate or Papago, translate it to Korean, then translate the Korean back to English. 4. Take a screenshot of your typed Korean and the round trip.',
      link: 'https://papago.naver.com',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'kor101-13',
    title: 'Project plan: your Korean introduction card',
    minutes: 12,
    goals: [
      'Choose a real person who will receive your project',
      'Outline a short script from words you already know',
      'Plan four sittings with a clear finish line',
    ],
    steps: [
      {
        say: 'Now it is your turn to make something. Over four lessons you will build one project, keep it, and show it to a real person.',
        board: {
          title: 'The project',
          lines: [
            'A one-page Korean introduction card',
            'Plus a recording of you saying it, about a minute',
            'Sent to a real person at the end',
            'Four sittings: plan, build, check, finish',
          ],
        },
      },
      { say: 'Why a card and a recording? The card makes you spell correctly, and the recording makes you say it. Together they prove what you can do.' },
      { say: 'Choose your audience first, and make it a real person: a language-exchange partner, a Korean-speaking neighbor or coworker, a tutor, or a friend.' },
      { say: 'A project with a real reader is different. You check the details harder, and you finish, because someone is waiting for it.' },
      {
        say: 'Now decide what done looks like, before you start. That keeps the project small and stops it from growing forever.',
        board: {
          title: 'Done looks like this',
          lines: [
            '1. A card with 6 to 8 lines, in hangul',
            '2. Every word one you can spell and say',
            '3. A recording under 90 seconds',
            '4. Fewer than 3 mistakes in a last read-through',
            '5. Sent to your real person',
          ],
        },
      },
      {
        say: 'The script. Use only what you have learned, because every line should be something you can say with confidence. Here is a plan for it.',
        board: {
          title: 'A script outline',
          lines: [
            '1. Greeting: 안녕하세요',
            '2. Name: 제 이름은 … 예요/이에요',
            '3. Country: 저는 … 사람이에요',
            '4. What you are: 저는 학생이에요',
            '5. 한국어를 공부해요   6. 만나서 반가워요',
          ],
        },
      },
      { say: 'Line five is new. 한국어를 공부해요 means “I study Korean.” The little 를 and the -해요 come properly in KOR 102, so learn it as one phrase.' },
      { phrase: { text: '한국어를 공부해요', say: 'hangugeoreul gongbuhaeyo · hahn-goo-guh-reul gohng-boo-heh-yoh', means: 'I study Korean' } },
      { phrase: { text: '또 만나요', say: 'tto mannayo · tto mahn-nah-yoh', means: 'See you again' } },
      { phrase: { text: '이름이 뭐예요?', say: 'ireumi mwoyeyo · ee-reu-mee mwuh-yeh-yoh', means: 'What is your name?' } },
      { phrase: { text: '자기소개', say: 'jagisogae · jah-gee-soh-geh', means: 'self-introduction' } },
      { say: 'Make a word list too. Write the fifteen words you will need, each one in hangul with its sound. This is what you will practice most.' },
      { say: 'Be careful not to plan too much. A shorter card that is finished and correct beats a long one full of lines you can’t say.' },
      {
        say: 'Then schedule four sittings. Put each one on your calendar with a date. A plan with no date is just a wish.',
        board: {
          title: 'Four sittings',
          lines: [
            'Sitting 1 (today): plan, audience, word list',
            'Sitting 2: write and type the script, make the card',
            'Sitting 3: record, check, get feedback, fix',
            'Sitting 4: final version, send it, write it up',
          ],
        },
      },
      { say: 'You will need three things, and you already have them: a document or paper, the Korean keyboard from last unit, and a voice recorder on your phone.' },
      { speak: { text: '한국어를 공부해요', say: 'hangugeoreul gongbuhaeyo · hahn-goo-guh-reul gohng-boo-heh-yoh', means: 'I study Korean' } },
      { speak: { text: '또 만나요', say: 'tto mannayo · tto mahn-nah-yoh', means: 'See you again' } },
      { speak: { text: '자기소개', say: 'jagisogae · jah-gee-soh-geh', means: 'self-introduction' } },
      {
        check: {
          ask: 'Who should your project card be made for?',
          replies: ['No one; it stays on your drive', 'A real person who can reply, like a language partner or tutor', 'A celebrity you will never meet'],
          right: 1,
          why: 'A real reader makes you check harder and finish. A language partner or tutor can also give feedback.',
        },
      },
      {
        check: {
          ask: 'About how long should the script be?',
          replies: ['One word', 'Fifty lines', 'Six to eight short lines'],
          right: 2,
          why: 'Short and correct wins. Six to eight lines is enough to prove greeting, name, country, role and closing.',
        },
      },
      {
        check: {
          ask: 'Which line can you already write from this class so far?',
          replies: ['저는 미국 사람이에요', '어제 영화를 봤어요', '내일 시험이 있어요'],
          right: 0,
          why: 'You learned that one in lesson 8. The other two use grammar from later classes.',
        },
      },
      { translate: { ask: 'Write in Korean: I study Korean (hangul or romanization)', accept: ['한국어를 공부해요', 'hangugeoreul gongbuhaeyo', 'hangugeoreul gongbuhaeyo', 'hangukeoreul gongbuhaeyo'], hint: 'hangugeoreul + gongbuhaeyo' } },
      { translate: { ask: 'Write in Korean: See you again (hangul or romanization)', accept: ['또 만나요', 'tto mannayo', 'ddo mannayo'], hint: 'tto + manna-…' } },
      {
        listen: {
          text: '한국어를 공부해요',
          ask: 'What did she say?',
          replies: ['I study Korean', 'I like Korean food', 'I am Korean'],
          right: 0,
          why: 'Gongbu is “study,” and 한국어 is “Korean language.” 한국어를 공부해요: I study Korean.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your project plan: your real audience, your six script lines, and the four dates you will work.',
          example: 'Audience: Mina, my language partner · lines: 안녕하세요 … · dates: Mon, Wed, Fri, Sun',
        },
      },
      { say: '잘했어요! The plan is half the project. Next sitting you write the script and make the card.' },
    ],
    recap: [
      'The project is a one-page Korean introduction card plus a recording, made for a real person.',
      'Decide what done looks like first: six to eight lines, every word one you can spell and say, a recording under 90 seconds.',
      'Use only what you have learned. 한국어를 공부해요 is the one new phrase, learned whole.',
      'Put four sittings on a calendar with dates.',
    ],
    words: [
      { term: '한국어를 공부해요 (hangugeoreul gongbuhaeyo)', means: 'I study Korean', say: 'hahn-goo-guh-reul gohng-boo-heh-yoh' },
      { term: '공부 (gongbu)', means: 'study', say: 'gohng-boo' },
      { term: '또 만나요 (tto mannayo)', means: 'see you again', say: 'tto mahn-nah-yoh' },
      { term: '자기소개 (jagisogae)', means: 'self-introduction', say: 'jah-gee-soh-geh' },
      { term: '이름이 뭐예요? (ireumi mwoyeyo)', means: 'what is your name?', say: 'ee-reu-mee mwuh-yeh-yoh' },
      { term: '학생 (haksaeng)', means: 'student', say: 'hahk-ssaeng' },
      { term: '미국 사람 (miguk saram)', means: 'an American', say: 'mee-gook sah-rahm' },
      { term: '한국어 (hangugeo)', means: 'Korean language', say: 'hahn-goo-guh' },
    ],
    homework: {
      deed: 'Write your project plan: audience, six script lines, word list, four dates',
      how: '1. Name your real audience: one person or place that will get your card. 2. Write your six script lines in hangul, using the outline. 3. List the fifteen words you need, each with its sound. 4. Put four sitting dates on your calendar. Keep the plan page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'kor101-14',
    title: 'Build it: write the script and make the card',
    minutes: 13,
    goals: [
      'Write your script in correct hangul and type it',
      'Lay out a clear one-page card',
      'Catch spelling slips by reading each line aloud',
    ],
    steps: [
      {
        say: 'This sitting is the build. You write the script, type it with your Korean keyboard, and lay out the card. We’ll read it together as you go.',
        board: {
          title: 'Sitting two: the build',
          lines: [
            '1. Draft the six lines by hand',
            '2. Type them with the Korean keyboard',
            '3. Read each line aloud and fix slips',
            '4. Lay out the one-page card',
          ],
        },
      },
      { say: 'Draft on paper first. Writing by hand makes you think about each block, and a mistake is easy to cross out. Then type it so it is clean.' },
      {
        say: 'Here is a sample script. Yours will use your own name and country. Notice the ending changes with the name.',
        board: {
          title: 'A sample script',
          lines: [
            '안녕하세요.',
            '제 이름은 사라예요.',
            '저는 미국 사람이에요.',
            '저는 학생이에요.',
            '한국어를 공부해요. 만나서 반가워요.',
          ],
        },
      },
      { say: 'Pick one style and keep it. To a language partner your own age, the everyday style with 이에요 and 예요 is warm and fine. For business, use 입니다.' },
      { say: 'Now check how it sounds. 사람이에요 looks like sa-ram-i-e-yo, but the floor moves, so you say sa-ra-mi-e-yo. Your reading should follow the rules.' },
      {
        say: 'The commonest slip in a first script is spelling by sound. Learners write what they hear, but Korean spells by the root.',
        board: {
          title: 'Common spelling slips',
          lines: [
            '감사함니다 → 감사합니다 (spell the root)',
            '학꾜 → 학교 (tight start isn’t written)',
            '마이크이에요 → 마이크예요 (vowel ending)',
            '소 vs 서: check the stroke',
          ],
        },
      },
      { say: 'Read every line aloud, block by block. If your tongue stumbles, your spelling or your sound has a problem. Mark it and fix it.' },
      { say: 'Two phrases are useful if your card is for a formal reader. One opens a talk, and one closes it. Both sound formal and polite.' },
      { phrase: { text: '자기소개를 하겠습니다', say: 'jagisogaereul hagetseumnida · jah-gee-soh-geh-reul hah-get-sseum-nee-dah', means: 'I will introduce myself' } },
      { phrase: { text: '들어 주셔서 감사합니다', say: 'deureo jusyeoseo gamsahamnida · deu-ruh joo-shyuh-suh gahm-sah-hahm-nee-dah', means: 'Thank you for listening' } },
      { phrase: { text: '제 이름은 사라예요', say: 'je ireumeun sarayeyo · jeh ee-reu-meun sah-rah-yeh-yoh', means: 'My name is Sarah' } },
      { phrase: { text: '저는 학생이에요', say: 'jeoneun haksaengieyo · juh-neun hahk-ssaeng-ee-eh-yoh', means: 'I am a student' } },
      {
        say: 'Now the layout. One page. The Korean goes biggest, because it is the point. Under each line, add the romanization, then the English small.',
        board: {
          title: 'The card, laid out',
          lines: [
            'Top: your name in hangul, large',
            'Each line: Korean, romanization, English small',
            'Plain font, plenty of space, one page',
            'Your name and the date at the bottom',
          ],
        },
      },
      { say: 'Check that your computer shows the hangul. Most fonts do. If boxes appear, choose a font with Korean letters, such as Malgun Gothic or Noto Sans KR.' },
      { say: 'Stay inside what you know. Every word on the card should be one you can say aloud right now. If you can’t say it, take it out.' },
      {
        lab: {
          title: 'Proofreading the script',
          at: 1,
          intro: 'Come to the letter blocks. Jihoon has laid out a draft script in wooden letters. We will proofread it line by line, for spelling and for sound.',
          steps: [
            {
              do: 'Jihoon reads 사람이에요',
              ask: 'How does the end of this line sound?',
              replies: ['sa-ram-i-e-yo', 'sa-ra-mi-e-yo', 'sa-ra-m-i-e-yo'],
              right: 1,
              why: 'The floor ㅁ moves onto the silent ㅇ of 이: sa-ra-mi-e-yo.',
            },
            {
              do: 'He points at a line he spelled by sound',
              ask: 'Which is the right spelling of “thank you” (formal)?',
              replies: ['감사함니다', '감사합니다', '캄사합니다'],
              right: 1,
              why: 'Spell the root: 감사합니다. The ㅂ before ㄴ sounds like m, but it is still written ㅂ.',
            },
            {
              do: 'A name ends in a vowel',
              ask: 'Sarah is 사라. Which ending follows it?',
              replies: ['이에요', '예요'],
              right: 1,
              why: 'A name ending in a vowel takes 예요. 이에요 is for names ending in a floor.',
            },
            {
              do: 'He reads 한국어를 aloud',
              ask: 'How is 한국어를 said?',
              replies: ['han-guk-eo-reul', 'han-gu-geo-reul', 'han-gug-eo-reul'],
              right: 1,
              why: 'The floor ㄱ moves onto the silent ㅇ: han-gu-geo-reul, with the soft g.',
            },
          ],
          record: 'Write the three slips you most expect to make in your own script.',
          after: 'Proofreading is a skill. Catching your own slip before someone else does is what professionals do.',
        },
      },
      { speak: { text: '자기소개를 하겠습니다', say: 'jagisogaereul hagetseumnida · jah-gee-soh-geh-reul hah-get-sseum-nee-dah', means: 'I will introduce myself' } },
      { speak: { text: '만나서 반가워요', say: 'mannaseo bangawoyo · mahn-nah-suh bahn-gah-wuh-yoh', means: 'Nice to meet you' } },
      { speak: { text: '들어 주셔서 감사합니다', say: 'deureo jusyeoseo gamsahamnida · deu-ruh joo-shyuh-suh gahm-sah-hahm-nee-dah', means: 'Thank you for listening' } },
      {
        check: {
          ask: 'A learner writes 감사함니다, because that is how it sounds. What is wrong?',
          replies: ['Nothing, Koreans write by sound', 'It should be spelled by the root: 감사합니다', 'It needs a second ㅎ'],
          right: 1,
          why: 'Korean spells by the root. The ㅂ turns to m in speech, but it is written ㅂ.',
        },
      },
      {
        check: {
          ask: 'On the card, where does the English go?',
          replies: ['Nowhere', 'Large at the top, over the Korean', 'Small, under the Korean and the romanization'],
          right: 2,
          why: 'The Korean is the point, so it is largest. The English is small, as a help for the reader.',
        },
      },
      {
        check: {
          ask: 'Which style suits a note to a language partner your own age?',
          replies: ['Everyday 이에요 / 예요, polite and warm', 'Formal 입니다 everywhere', 'English only'],
          right: 0,
          why: 'The everyday polite style is natural between peers. Formal 입니다 suits business and speeches.',
        },
      },
      { translate: { ask: 'Write the Korean word for “self-introduction” (hangul or romanization)', accept: ['자기소개', 'jagisogae', 'jagi sogae'], hint: 'jagi + sogae' } },
      { translate: { ask: 'Write in Korean: I am a student (hangul or romanization)', accept: ['저는 학생이에요', '학생이에요', 'jeoneun haksaengieyo', 'haksaengieyo', 'jeoneun hakssaengieyo'], hint: 'jeoneun haksaeng + the ending after a floor' } },
      {
        listen: {
          text: '들어 주셔서 감사합니다',
          ask: 'What did the speaker say at the end of her talk?',
          replies: ['Please wait', 'Thank you for listening', 'I am sorry'],
          right: 1,
          why: 'It is the common close for a talk: “thank you for listening.” The ㄹ floor jumps over: deu-reo.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Paste or write your script and underline two lines you want to double-check, with the reason.',
          example: '저는 사라예요 — vowel ending, so 예요',
        },
      },
      { say: '수고했어요! After this sitting you should have a typed script and a first card. Next sitting we check and improve it.' },
    ],
    recap: [
      'Draft by hand, then type with the Korean keyboard. A short script you can say beats a long one you can’t.',
      'Spell by the root, say by sound: 감사합니다, not 감사함니다.',
      'Lay out the card with the Korean largest, the romanization under it, and the English small.',
      'Read each line aloud, block by block, and fix any stumble.',
    ],
    words: [
      { term: '자기소개를 하겠습니다 (jagisogaereul hagetseumnida)', means: 'I will introduce myself', say: 'jah-gee-soh-geh-reul hah-get-sseum-nee-dah' },
      { term: '들어 주셔서 감사합니다 (deureo jusyeoseo gamsahamnida)', means: 'thank you for listening', say: 'deu-ruh joo-shyuh-suh gahm-sah-hahm-nee-dah' },
      { term: '자기소개 (jagisogae)', means: 'self-introduction', say: 'jah-gee-soh-geh' },
      { term: '카드 (kadeu)', means: 'card', say: 'kah-deu' },
      { term: '글 (geul)', means: 'writing; text', say: 'geul' },
      { term: '쓰다 (sseuda)', means: 'to write', say: 'sseu-dah' },
      { term: '읽다 (ikda)', means: 'to read', say: 'eek-ttah' },
      { term: '학생이에요 (haksaengieyo)', means: 'am a student', say: 'hahk-ssaeng-ee-eh-yoh' },
    ],
    homework: {
      deed: 'Type your six-line script and lay out your one-page card',
      how: '1. Draft your six lines by hand and cross out anything you can’t say. 2. Type them with your Korean keyboard into a document. 3. Add the romanization under each line and the English small. 4. Read each line aloud and fix any slip. Save the card as a file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'kor101-15',
    title: 'Check and improve: record, compare, get feedback',
    minutes: 13,
    goals: [
      'Record yourself and check the recording against a checklist',
      'Get feedback from a real person, safely',
      'Fix the most important problems first',
    ],
    steps: [
      {
        say: 'Today is the sitting that makes the difference between a draft and good work. You will record yourself, check the recording, and ask a person.',
        board: {
          title: 'Sitting three: check and improve',
          lines: [
            '1. Record version 1 without stopping',
            '2. Check it against the checklist',
            '3. Get feedback from a real person',
            '4. Fix the top three, then record version 2',
          ],
        },
      },
      { say: 'Record version one straight through. Don’t stop to redo a line. Listening to your first honest try tells you what really needs work.' },
      { say: 'Now listen back with a checklist. Don’t just ask yourself if it sounded fine. Check it one thing at a time.' },
      {
        say: 'Here is the checklist, and every item comes from units one and two. Listen once for each.',
        board: {
          title: 'The listening checklist',
          lines: [
            '1. Spelling on the card follows the root',
            '2. Final stops held shut: k, t, p',
            '3. Floors move before a vowel: sa-ra-mi-e-yo',
            '4. Plain, breathy and tight starts kept apart',
            '5. 이에요 / 예요 matches the name; even beats',
          ],
        },
      },
      { say: 'Then compare with a native voice. A Korean dictionary’s audio gives a clear sample of a word, and a tutor’s voice gives you a sentence.' },
      { say: 'Play a word, say it, and listen to both. Where do they differ? Usually it is a held ending, a tight start or a stress you added.' },
      { say: 'Next, a real person. A language tutor on a lesson platform, a Korean-speaking friend, or a language-exchange partner can tell you what you can’t hear.' },
      {
        say: 'Be safe when you share a recording with someone online. Use a known platform, give a first name only, and share nothing private.',
        board: {
          title: 'Sharing safely',
          lines: [
            'Use a known tutoring or exchange platform',
            'First name only, no address or school',
            'Keep the chat on the platform',
            'Never send money to someone you only met online',
          ],
        },
      },
      { phrase: { text: '다시 한번 부탁드립니다', say: 'dasi hanbeon butakdeurimnida · dah-shee hahn-buhn boo-tahk-tteu-reem-nee-dah', means: 'Once more, please' } },
      { phrase: { text: '맞아요', say: 'majayo · mah-jah-yoh', means: 'That is right' } },
      { phrase: { text: '괜찮아요', say: 'gwaenchanayo · gwehn-chah-nah-yoh', means: 'It is okay' } },
      { phrase: { text: '잘했어요', say: 'jalhaesseoyo · jahl-heh-ssuh-yoh', means: 'Well done' } },
      { say: 'Ask specific questions: “Which line sounded least natural?” and “Did my name sound right?” Vague questions get vague answers.' },
      {
        say: 'Keep a feedback log. Write what each person said, then sort it. Fix what several people say, and don’t chase one person’s taste.',
        board: {
          title: 'A feedback log',
          lines: [
            'Line 3: “country” sounded flat (two people)',
            'Line 5: 공부 was too fast (one person)',
            'Fix first: what repeats',
            'Fix three things, not thirty',
          ],
        },
      },
      { say: 'Then record version two. Put the two recordings side by side. Hearing the difference is the proof that your practice worked.' },
      {
        lab: {
          title: 'The error hunt',
          at: 1,
          intro: 'Come to the letter blocks. Jihoon has made a practice card with some errors in it. Your job is to find and fix them.',
          steps: [
            {
              do: 'Read the first line: 저는 마이크이에요',
              ask: 'What is wrong with it?',
              replies: ['The name ends in a vowel, so it needs 예요', 'Nothing', '저는 is missing'],
              right: 0,
              why: '마이크 ends in the vowel ㅡ, so 마이크예요. 이에요 follows a floor.',
            },
            {
              do: 'Read the second line: 학꾜',
              ask: 'Which is the right spelling for “school”?',
              replies: ['학꾜', '학교'],
              right: 1,
              why: 'The tight kk is a sound change, not spelling. Spell the root: 학교, say hak-kkyo.',
            },
            {
              do: 'Jihoon reads 서울 as “so-ul”',
              ask: 'What should he fix?',
              replies: ['ㅓ is “uh”: seo-ul', 'Nothing', 'ㅜ should be ㅡ'],
              right: 0,
              why: 'ㅓ, with its stroke pointing left, is “uh.” 서울 is seo-ul, which is the city’s name in Korean.',
            },
            { do: 'Fix the card and read it again', see: 'Jihoon reads it end to end with no stumbles, and says 맞아요. Each fix was a rule you already knew.' },
          ],
          record: 'Write the three errors and the rule that fixes each one.',
          after: 'Every error here had a rule behind it. That is why a checklist works better than a feeling.',
        },
      },
      { speak: { text: '다시 한번 부탁드립니다', say: 'dasi hanbeon butakdeurimnida · dah-shee hahn-buhn boo-tahk-tteu-reem-nee-dah', means: 'Once more, please' } },
      { speak: { text: '맞아요', say: 'majayo · mah-jah-yoh', means: 'That is right' } },
      { speak: { text: '서울', say: 'seoul · suh-ool', means: 'Seoul' } },
      {
        check: {
          ask: 'You have just recorded version one. What do you do first?',
          replies: ['Listen back with a checklist', 'Delete it and start again', 'Send it at once'],
          right: 0,
          why: 'Listening back with a checklist shows what really needs work, and your first honest try is the best evidence.',
        },
      },
      {
        check: {
          ask: 'Which is a safe way to get feedback on your Korean?',
          replies: ['Post your address and school', 'Meet a stranger alone', 'Use a known tutoring or exchange platform with a first name only'],
          right: 2,
          why: 'Use a known platform and share only your first name. Keep chats there, and never send money.',
        },
      },
      {
        check: {
          ask: 'Three people say line 4 sounded unnatural. One person dislikes line 2. What do you fix first?',
          replies: ['Line 2', 'Line 4, because it repeats', 'Neither'],
          right: 1,
          why: 'What several people say is probably real. One person’s taste is worth noting, but fix the repeated problem first.',
        },
      },
      { translate: { ask: 'Write in Korean: That is right (hangul or romanization)', accept: ['맞아요', 'majayo', 'mazayo'], hint: 'ma + the block with silent ㅇ and ㅏ, then yo' } },
      { translate: { ask: 'Write the name of the capital in Korean (hangul or romanization)', accept: ['서울', 'seoul', 'seoul'], hint: 'ㅅ + ㅓ, then ㅇ + ㅜ + ㄹ' } },
      {
        listen: {
          text: '맞아요',
          ask: 'Your tutor says this after you read a line. What does it mean?',
          replies: ['That is right', 'Once more', 'I am sorry'],
          right: 0,
          why: 'Majayo, with the floor ㅈ jumping over: ma-ja-yo. “That is right.”',
        },
      },
      { pause: PAUSE },
      {
        explain: {
          ask: 'Explain how you would check and improve a recording of your Korean, and which problem you would fix first.',
          look: ['checklist', 'native', 'feedback', 'repeats'],
          model: 'I listen with a checklist, compare with a native sample, and ask a real person. I fix what several people say first, then record again.',
        },
      },
      { say: '수고했어요! Your project is much better than a draft now. Next sitting you finish it and show it.' },
    ],
    recap: [
      'Record version one straight through, then listen back against a checklist that comes from units one and two.',
      'Compare with a native sample and ask a real person, safely: a known platform and a first name only.',
      'Keep a feedback log and fix what repeats, and fix three things, not thirty.',
      'Record version two and compare: hearing the difference is the proof.',
    ],
    words: [
      { term: '다시 한번 부탁드립니다 (dasi hanbeon butakdeurimnida)', means: 'once more, please', say: 'dah-shee hahn-buhn boo-tahk-tteu-reem-nee-dah' },
      { term: '맞아요 (majayo)', means: 'that is right', say: 'mah-jah-yoh' },
      { term: '서울 (seoul)', means: 'Seoul', say: 'suh-ool' },
      { term: '다시 (dasi)', means: 'again', say: 'dah-shee' },
      { term: '한번 (hanbeon)', means: 'once', say: 'hahn-buhn' },
      { term: '괜찮아요 (gwaenchanayo)', means: 'it is okay', say: 'gwehn-chah-nah-yoh' },
      { term: '잘했어요 (jalhaesseoyo)', means: 'well done', say: 'jahl-heh-ssuh-yoh' },
      { term: '선생님 (seonsaengnim)', means: 'teacher; a respectful title', say: 'suhn-saeng-neem' },
    ],
    homework: {
      deed: 'Record version one, check it, get one person’s feedback and record version two',
      how: '1. Record your script straight through on your phone. 2. Listen back and tick the five checklist items. 3. Play it for one real person, or play a dictionary audio next to yours, and write down what they say. 4. Fix the top three, record version two, and keep both files.',
      link: 'https://en.dict.naver.com',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'kor101-16',
    title: 'Finish and show: send it, and name it on a résumé',
    minutes: 13,
    goals: [
      'Finish the card and recording and send them to a real person',
      'Describe your Korean honestly on a résumé',
      'Tell the project as a short story in an interview',
    ],
    steps: [
      {
        say: 'This is the last sitting. You finish the work, send it, and learn to name it. Then your Korean is something you can show to anyone.',
        board: {
          title: 'Sitting four: finish and show',
          lines: [
            '1. Final recording and a clean card',
            '2. Send them to your real person',
            '3. Write one résumé line',
            '4. Tell the story in thirty seconds',
          ],
        },
      },
      { say: 'Finish cleanly. Record the final version, save the card as a PDF, and name the files plainly, like “korean-intro-card” and “korean-intro-audio.”' },
      { say: 'Now send it. Write a short message to your person, with the card and the recording. It can be in English with a line of Korean at the end.' },
      {
        say: 'Here is a model message. It is short, says what you made, and asks for one thing.',
        board: {
          title: 'A message to send',
          lines: [
            'Hi Mina, here is my first Korean introduction.',
            'I made a card and a one-minute recording.',
            'Could you tell me which line sounds least natural?',
            '감사합니다! 또 만나요.',
          ],
        },
      },
      { say: 'Keep a copy of everything in one folder. If you use an online link, make it private or unlisted unless you want it public.' },
      { say: 'Now the résumé. Put your Korean in a skills or languages line, with an honest level. Employers value honesty more than a big word.' },
      {
        say: 'Say what you can do, in plain terms. Don’t say “fluent,” and don’t claim an exam level you haven’t taken. “Beginner” plus what you can do is honest.',
        board: {
          title: 'Résumé lines',
          lines: [
            'Honest: Korean, beginner: reads and writes hangul,',
            'polite introductions (self-assessed)',
            'Too much: Korean, conversational',
            'Too much: Fluent in Korean',
          ],
        },
      },
      { say: 'Under a project or portfolio heading, add one line about what you made: “Korean introduction card and recording, checked against a native sample.”' },
      {
        say: 'In an interview, tell it as a thirty-second story. What you did, how you checked it, and what you learned. A short story beats a list of skills.',
        board: {
          title: 'The thirty-second story',
          lines: [
            'What: I made a card and a recording in Korean',
            'How: I planned it, built it, checked it with',
            'a checklist, a native sample and a person',
            'Learned: I fix what repeats, and ask for feedback',
          ],
        },
      },
      { say: 'Even beginner Korean helps in hospitality, travel, customer service and international offices. Never claim more than you have.' },
      { say: 'For a goal, the Test of Proficiency in Korean, or TOPIK, is the official exam. TOPIK I is the beginner level. Check dates on the official site.' },
      { say: 'And keep going. KOR 102 gives you everyday verbs and the little markers. Fifteen minutes a day is worth more than a long session once a week.' },
      { phrase: { text: '수고하셨습니다', say: 'sugohasyeotseumnida · soo-goh-hah-shyuht-sseum-nee-dah', means: 'Thank you for your hard work (formal)' } },
      { phrase: { text: '화이팅', say: 'hwaiting · hwah-ee-ting', means: 'You can do it! Go for it!' } },
      { phrase: { text: '다음에 또 만나요', say: 'daeume tto mannayo · deh-eu-meh tto mahn-nah-yoh', means: 'See you next time' } },
      { phrase: { text: '잘 부탁드립니다', say: 'jal butakdeurimnida · jahl boo-tahk-tteu-reem-nee-dah', means: 'I look forward to working with you' } },
      { speak: { text: '수고하셨습니다', say: 'sugohasyeotseumnida · soo-goh-hah-shyuht-sseum-nee-dah', means: 'Thank you for your hard work' } },
      { speak: { text: '화이팅', say: 'hwaiting · hwah-ee-ting', means: 'You can do it!' } },
      { speak: { text: '다음에 또 만나요', say: 'daeume tto mannayo · deh-eu-meh tto mahn-nah-yoh', means: 'See you next time' } },
      {
        check: {
          ask: 'Which résumé line is honest for a student at the end of this class?',
          replies: ['Fluent in Korean', 'Korean, beginner: reads and writes hangul, polite introductions', 'Native-level Korean'],
          right: 1,
          why: 'It names exactly what you can do, and the level is a plain word. Overclaiming costs trust at the first Korean conversation.',
        },
      },
      {
        check: {
          ask: 'What is TOPIK I?',
          replies: ['An app for typing hangul', 'An exam only for native speakers', 'The beginner level of the official Korean proficiency test'],
          right: 2,
          why: 'TOPIK is the Test of Proficiency in Korean. TOPIK I is its beginner exam, for people learning Korean.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks about your Korean. Which answer is best?',
          replies: ['I made a card and recording, checked them with a tutor, and fixed three errors', 'I know a bit', 'Korean is easy'],
          right: 0,
          why: 'A specific story shows skill, process and honesty. “A bit” says nothing and “easy” sounds like boasting.',
        },
      },
      { translate: { ask: 'Write the Korean cheer meaning “You can do it!” (hangul or romanization)', accept: ['화이팅', 'hwaiting', '파이팅', 'paiting', 'fighting'], hint: 'hwa + i + ting' } },
      { translate: { ask: 'Write in Korean: Thank you for your hard work (formal)', accept: ['수고하셨습니다', 'sugohasyeotseumnida', 'sugohasyeossseumnida', 'sugohasyeosseumnida'], hint: 'sugoha + syeot + seumnida' } },
      {
        listen: {
          text: '화이팅',
          ask: 'A friend calls this to you before an exam. What does it mean?',
          replies: ['Goodbye', 'You can do it!', 'I am sorry'],
          right: 1,
          why: 'Hwaiting, from the English “fighting,” is how Koreans cheer someone on.',
        },
      },
      { pause: PAUSE },
      {
        note: {
          prompt: 'Write your résumé line and your thirty-second story, using what you made.',
          example: 'Korean, beginner (self-assessed): reads and writes hangul. I made a card and recording …',
        },
      },
      { say: '수고하셨습니다! You made something real. You can read hangul, say who you are, and show your work. 화이팅!' },
    ],
    recap: [
      'Finish cleanly: a final recording, the card as a PDF, plainly named files, and a short message sent to a real person.',
      'On a résumé say what you can do, in plain level words: “beginner, reads and writes hangul, polite introductions.”',
      'Tell the project as a thirty-second story: what you made, how you checked it, what you learned.',
      'TOPIK I is the official beginner exam. Keep going with KOR 102 and fifteen minutes a day.',
    ],
    words: [
      { term: '수고하셨습니다 (sugohasyeotseumnida)', means: 'thank you for your hard work', say: 'soo-goh-hah-shyuht-sseum-nee-dah' },
      { term: '화이팅 (hwaiting)', means: 'you can do it', say: 'hwah-ee-ting' },
      { term: '다음에 또 만나요 (daeume tto mannayo)', means: 'see you next time', say: 'deh-eu-meh tto mahn-nah-yoh' },
      { term: '다음 (daeum)', means: 'next', say: 'dah-eum' },
      { term: '잘 부탁드립니다 (jal butakdeurimnida)', means: 'I look forward to working with you', say: 'jahl boo-tahk-tteu-reem-nee-dah' },
      { term: '한국어 (hangugeo)', means: 'Korean language', say: 'hahn-goo-guh' },
      { term: '감사합니다 (gamsahamnida)', means: 'thank you', say: 'gahm-sah-hahm-nee-dah' },
      { term: '친구 (chingu)', means: 'friend', say: 'chin-goo' },
    ],
    homework: {
      deed: 'Send your card and recording, and write your résumé line and story',
      how: '1. Make the final recording and save the card as a PDF. 2. Send both to your real person with a short message asking for one piece of feedback. 3. Write one honest résumé line about your Korean and a thirty-second interview story. 4. Look up the TOPIK dates on the official site. Keep the folder.',
      link: 'https://www.topik.go.kr',
    },
  },
];

export const EXAM = [
  {
    ask: 'In the block 모, where does the vowel ㅗ go?',
    replies: ['To the right of ㅁ', 'Underneath ㅁ', 'Above ㅁ', 'Before ㅁ'],
    right: 1,
    why: 'Horizontal vowels (ㅗ ㅜ ㅡ) go underneath their consonant. Vertical vowels go to the right.',
  },
  {
    ask: 'Which of these has a clear puff of air when you say it?',
    replies: ['따', '바', '카', '자'],
    right: 2,
    why: 'ㅋ is the breathy letter. 따 is tight with no air, and 바 and 자 are plain and soft.',
  },
  {
    ask: 'How do you read 모자, the word for “hat”?',
    replies: ['moza', 'maja', 'mojo', 'moja'],
    right: 3,
    why: 'ㅁ + ㅗ gives mo, ㅈ + ㅏ gives ja. Moja.',
  },
  {
    ask: 'The final letters ㅅ, ㅈ and ㅊ all sound the same at the end of a block. Which sound?',
    replies: ['t', 's', 'k', 'ng'],
    right: 0,
    why: 'They all close the mouth in a held t. 옷 and 꽃 end in the same sound, “ot.”',
  },
  {
    ask: 'How is 집이 (“the house,” with a vowel after the floor) read?',
    replies: ['jip-i', 'ji-bi', 'ji-i', 'jib-ee, with a pause'],
    right: 1,
    why: 'The floor ㅂ moves to the silent ㅇ: ji-bi.',
  },
  {
    ask: 'Which sentence is right for someone named Mike (마이크, ending in a vowel)?',
    replies: ['저는 마이크이에요', '저는 마이크에요', '저는 마이크예요', '저는 마이크요'],
    right: 2,
    why: 'After a vowel the ending is 예요. 이에요 follows a name that ends in a floor, such as 지훈이에요.',
  },
  {
    ask: 'You walk out of a café. The barista stays behind the counter. What do you say?',
    replies: ['안녕히 가세요', '죄송합니다', '안녕히 계세요', '안녕하세요'],
    right: 2,
    why: '계세요 is for the one who stays. The barista would answer you with 안녕히 가세요.',
  },
  {
    ask: 'How do Koreans say the ending of 감사합니다?',
    replies: ['ham-ni-da', 'hap-ni-da', 'hang-ni-da', 'ha-bi-da'],
    right: 0,
    why: 'Final ㅂ before ㄴ sounds like m: gam-sa-ham-ni-da.',
  },
  {
    ask: 'What does the tight letter ㅃ in 아빠 do differently from ㅍ in 포도?',
    replies: ['It adds a bigger puff of air', 'It is held with a tight throat and no puff', 'It is silent', 'It sounds like m'],
    right: 1,
    why: 'Tight letters (ㄲ ㄸ ㅃ ㅆ ㅉ) have no puff. Breathy letters have a clear one.',
  },
  {
    ask: 'Someone bumps into you and says 죄송합니다. What does it mean, and how can you answer?',
    replies: ['“Thank you.” Answer 감사합니다.', '“Hello.” Answer 안녕하세요.', '“Goodbye.” Answer 안녕히 가세요.', '“I’m sorry.” Answer 괜찮아요.'],
    right: 3,
    why: '죄송합니다 is a formal sorry. 괜찮아요 means “it’s okay,” the usual answer.',
  },
  {
    ask: 'Korean borrows “coffee” as 커피. Which English sound became the letter ㅍ?',
    replies: ['c', 'f', 'e', 'o'],
    right: 1,
    why: 'Korean has no “f,” so it uses ㅍ, the breathy p. The same goes for 파티 (“party”).',
  },
  {
    ask: 'You mean to say 달 (moon), but a listener hears 딸 (daughter). What most likely happened?',
    replies: ['You puffed the consonant', 'You dropped the vowel', 'You said it too slowly', 'You squeezed it into a tight consonant'],
    right: 3,
    why: 'Plain ㄷ is soft and relaxed. A tight throat and sharp start turns it into ㄸ, and the word changes.',
  },
  {
    ask: 'How is 학년 (“school year”) said?',
    replies: ['hak-nyeon', 'hang-nyeon', 'ha-gnyeon', 'hak-kyeon'],
    right: 1,
    why: 'A held k turns nasal before ㄴ and becomes ng: hang-nyeon.',
  },
  {
    ask: 'A man called Daniel (다니엘) says who he is. Which ending, and how does it sound?',
    replies: ['이에요, said da-ni-e-ri-e-yo', '예요, said da-ni-el-ye-yo', '입니다 only, with no linking', '이에요, said da-ni-el-i-e-yo'],
    right: 0,
    why: '다니엘 ends in the floor ㄹ, so 이에요 follows, and the floor moves over: da-ni-e-ri-e-yo.',
  },
  {
    ask: 'A customer speaks fast Korean you can’t follow. What is the best move at the counter?',
    replies: ['Nod and guess the order', 'Say 안녕히 가세요 and leave', 'Say 한국어 조금 해요 and ask a coworker for help', 'Answer in English only'],
    right: 2,
    why: 'Say honestly what you can do and get help. A guessed order can be wrong and waste the customer’s time.',
  },
  {
    ask: 'A form box labeled 성명 asks for the full name of Park Mina. What do you write?',
    replies: ['박미나', '미나박', '미박나', '나미박'],
    right: 0,
    why: 'In Korean the family name comes first: 박 (Park), then 미나.',
  },
  {
    ask: 'At a formal business meeting, which sentence says “I am Mina”?',
    replies: ['저는 미나요', '저는 미나에요', '저는 미나이에요', '저는 미나입니다'],
    right: 3,
    why: '입니다 is the formal “am,” used in business, and it stays the same after a vowel or a floor.',
  },
  {
    ask: 'Which is a safe use of a free translation tool at work?',
    replies: ['Pasting a signed contract', 'Pasting a customer list with phone numbers', 'Translating a short greeting, then translating it back to check', 'Sending a legal notice without checking'],
    right: 2,
    why: 'A round trip on a short, plain message is a good check. Private details and legal papers don’t belong in a free tool.',
  },
  {
    ask: 'For your Korean introduction project, who should the card be made for?',
    replies: ['No one; it stays on your drive', 'A real person who can reply, such as a language partner or tutor', 'A celebrity', 'A chatbot only'],
    right: 1,
    why: 'A real reader makes you check harder and finish, and a tutor or partner can give you feedback.',
  },
  {
    ask: 'Your recording sounds fine to you. What is the strongest next step?',
    replies: ['Compare it with a native sample and ask a real person for feedback', 'Delete it', 'Post it with your address', 'Skip checking and send it'],
    right: 0,
    why: 'Your own ear misses what a native sample or a real listener hears. Check, then fix what repeats.',
  },
];
