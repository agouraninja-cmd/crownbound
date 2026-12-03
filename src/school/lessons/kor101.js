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
];
