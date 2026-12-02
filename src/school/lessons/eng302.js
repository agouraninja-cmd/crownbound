// ENG 302 — Great Works. Professor Julian Thorne, the Bell Room (upstairs, in
// the bell tower). Five lessons in reading the great works and writing about
// them: a poem (Frost's "The Road Not Taken"), a Shakespeare scene (the
// balcony scene), a short story (Kate Chopin's "The Story of an Hour"), a
// novel (Austen's Pride and Prejudice) and, last, the literary analysis
// paragraph every English class grades. Every work quoted here is in the
// public domain, and every quotation is short and exact; where a wording was
// not certain, the lesson describes instead of quoting. Shape: see ./index.js.

// Text is written as rows joined with newlines, so quotes need no escaping.
const lines = (...rows) => rows.join('\n');

const PAUSE = 'Questions? Ask me anything — hold V to talk, or type it. There are no foolish questions in the Bell Room.';

export const ENG302 = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'eng302-1',
    title: 'How to Read a Poem',
    minutes: 14,
    goals: [
      'Read a poem in three passes: sound, image and turn',
      'Spot rhyme, rhythm and alliteration, and say what they do',
      'Read "The Road Not Taken" closely, and see why most people misread it',
    ],
    steps: [
      {
        say: "Welcome to Great Works. If we haven't met, I'm Professor Thorne. This room is about to get noisy, because poems are meant to be heard.",
        board: {
          title: 'ENG 302 · Lesson 1: How to Read a Poem',
          lines: [
            'Read it twice. Read it aloud.',
            'Pass 1: Sound — what do you hear?',
            'Pass 2: Image — what do you see?',
            'Pass 3: Turn — where does it change?',
          ],
        },
      },
      { say: 'Many of us were taught that a poem is a locked box with one secret meaning inside. Forget that. A poem is a machine for making you notice.' },
      { say: 'My method has three passes: sound, image, turn. And one rule before all of them: read it twice, at least once out loud.' },
      {
        say: 'Sound first. Poets choose words for how they ring, not only for what they mean.',
        board: {
          title: 'Sound',
          lines: [
            'Rhyme: matching endings — wood, stood, could',
            'Rhythm: the beat — da-DUM, da-DUM',
            'Alliteration: matching first sounds — "silken, sad"',
            'Ask: what does this sound DO to the feeling?',
          ],
        },
      },
      { say: 'Listen to Poe, in "The Raven": "And the silken, sad, uncertain rustling of each purple curtain." All those soft s sounds. Cloth moving in the dark.' },
      { say: "That's the question for every sound: not \"What is it called?\" but \"What does it do?\" Naming it is the start, never the finish." },
      {
        check: {
          ask: 'In "Peter Piper picked a peck of pickled peppers," which sound device is at work?',
          replies: [
            'Rhyme — the words end the same way',
            'Alliteration — the repeated p sounds at the starts of words',
            'A turn — the line changes direction',
          ],
          right: 1,
          why: 'Alliteration repeats the first sounds of nearby words. Rhyme matches their endings. Here every word but two starts with p.',
        },
      },
      {
        say: 'Pass two: image. Poets show rather than tell. They hand you a picture and let the feeling come from it.',
        board: {
          title: 'Image',
          lines: [
            'Show, don\'t tell: a picture, not a label',
            'Not "I was sad" but "two roads diverged in a yellow wood"',
            'Metaphor: "Hope is the thing with feathers" (Dickinson)',
            'Ask: what do I see, hear, touch? Why this picture?',
          ],
        },
      },
      { say: "Emily Dickinson calls hope \"the thing with feathers.\" An idea becomes a small bird in your chest. That's a metaphor doing its work." },
      {
        say: 'Pass three: the turn. Most good poems change direction somewhere: a new thought, a twist, a shift in feeling. Find it.',
        board: {
          title: 'The turn',
          lines: [
            'A shift in thought or feeling',
            'Watch for: but, yet, then, still, though',
            'Watch for a jump in time: then... now... someday',
            'The turn is often where the meaning lives',
          ],
        },
      },
      { say: 'Now all three on one of the most famous poems in America: Robert Frost\'s "The Road Not Taken," over a century old and free for anyone to read.' },
      {
        say: 'A traveler stands where a path splits in an autumn wood, and must choose. Here is how it opens.',
        board: {
          title: 'The Road Not Taken — Robert Frost',
          lines: [
            'Two roads diverged in a yellow wood,',
            'And sorry I could not travel both',
            'And be one traveler, long I stood',
            'And looked down one as far as I could',
            'To where it bent in the undergrowth;',
          ],
        },
      },
      { say: 'Sound: wood, stood, could; both, undergrowth. Every stanza rhymes in the same pattern, A-B-A-A-B. Four beats a line, like steady walking.' },
      { say: "Image: a yellow wood. Autumn. And he stares down one path as far as he can, trying to see his future. Haven't we all?" },
      {
        say: 'Now the part almost everyone skips. In the second stanza he admits the two paths were worn "really about the same."',
        board: {
          title: 'Look closely',
          lines: [
            'Stanza 2: "Had worn them really about the same,"',
            'Stanza 3: "And both that morning equally lay"',
            'Stanza 4: "I shall be telling this with a sigh"',
            '... "I took the one less traveled by,"',
          ],
        },
      },
      { say: 'Then the turn, in the last stanza. He jumps into the future: "I shall be telling this with a sigh / Somewhere ages and ages hence."' },
      { say: 'And in that future story, he will say he took the road "less traveled by." But we just read it: the roads were the same.' },
      {
        check: {
          ask: 'According to the poem itself, how different were the two roads?',
          replies: [
            'Very different — one was clearly less traveled',
            'We cannot know; the poem never describes them',
            'About the same — the speaker says so, twice',
          ],
          right: 2,
          why: '"Really about the same" and "equally lay." The less-traveled road is the story he expects to tell later, with a sigh. That jump is the turn.',
        },
      },
      { say: "So is it a poem about bold choices, or about the stories we make up about our choices afterward? Readers still argue. That's what keeps it alive." },
      { say: 'Frost said he wrote it partly to tease his friend, the poet Edward Thomas, who on their walks always fretted over the path they had not taken.' },
      { say: "And that sigh. Regret? Pride? A wink? The poem won't say. The best poems leave you with a question worth carrying around." },
      { pause: PAUSE },
      { say: 'Your turn. Write about the turn in Frost\'s poem, using his own words as your evidence.' },
      {
        code: {
          kind: 'write',
          title: 'Find the Turn',
          prompt: lines(
            'In 3 to 6 sentences, explain where "The Road Not Taken" turns and what changes there.',
            '',
            'Quote at least one phrase from the poem in quotation marks, and say what it shows.',
          ),
          starter: 'The Road Not Taken is about a man who takes the road less traveled. It is about being brave and different. That made all the difference.',
          tests: [
            { name: 'quotes the poem in quotation marks', uses: '["“][^"”]{4,}["”]' },
            { name: 'names the turn: a shift or a change', uses: '\\b(turns?|turning|shifts?|shifting|changes?|changed|changing|jumps?|pivots?|switch(es)?|twists?)\\b', flags: 'i' },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: '40 to 150 words', words: [40, 150] },
          ],
          hints: [
            'Look for the moment the poem changes time: from that morning in the wood to the future.',
            'Quote the words that show the roads were alike, then the words of the story he will tell later.',
            'Finish by saying what that change means: what is the poem really about?',
          ],
          solution: lines(
            'The poem turns in its last stanza, when the speaker jumps from that morning in the wood to a day "ages and ages hence."',
            'Until then, he admits the two roads were worn "really about the same."',
            'But in the future he imagines telling the story "with a sigh" and claiming he took "the one less traveled by."',
            'The turn shows that the difference between the roads is something he will invent later, not something that was there.',
            'So the poem is less about bold choices than about the stories we tell ourselves about them.',
          ),
          review: 'A strong answer locates the turn (the last stanza, where the speaker jumps to the future), quotes evidence that the roads were alike ("really about the same", "equally lay") and the later claim ("less traveled by"), and explains what the shift reveals: the meaning of the choice is a story told afterward. It analyzes rather than summarizes.',
          after: "You just used the poem's own words to prove a reading most people miss. That is close reading, and you did it.",
        },
      },
      { say: "One more, and this time you're the poet. Images are easier to understand once you've made one." },
      {
        code: {
          kind: 'write',
          title: "Show, Don't Tell",
          prompt: lines(
            'Write 4 to 6 short lines about a place you know well: a kitchen, a gym, a job site, a street. Use only images: what you see, hear, smell or touch.',
            '',
            'Do not name the feeling. No sad, happy, beautiful, nice, amazing or peaceful — let the pictures carry it. Put each line on its own line.',
          ),
          starter: lines(
            "My grandmother's kitchen was a happy place.",
            'It was beautiful and peaceful.',
            'I loved it there.',
          ),
          tests: [
            { name: '4 to 6 lines', count: '^\\s*\\S.*$', min: 4, max: 6, flags: 'm' },
            { name: 'no feeling labels (sad, happy, beautiful, nice, amazing, peaceful)', lacks: '\\b(sad|happy|beautiful|nice|amazing|peaceful)\\b', flags: 'i' },
          ],
          hints: [
            'Close your eyes and stand in that place. Name five things you could touch.',
            'Add a sound and a smell. Specific beats general: not "food" but "onions".',
            'Read it back. If a line names a feeling, swap it for the thing that made you feel it.',
          ],
          solution: lines(
            'Flour on the radio knob.',
            'A pot lid ticking over the rice.',
            'Her slippers, heels flattened, by the back door.',
            'The window fogged to the height of a child.',
            'Onions, and the sharp blue smell of the gas.',
          ),
          review: 'A strong answer uses concrete, specific details of sight, sound, smell and touch, and never names the feeling directly. The details are chosen so that a mood comes through anyway: a reader should be able to guess how the place feels without being told.',
          after: 'Read it to someone and ask how that place feels. If they guess right, your images did the telling for you.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the three passes for reading a poem, and one thing you noticed in Frost that you had not noticed before.',
          example: 'Sound, image, turn. I always thought the poem said "be different," but the roads were the same. He only says later that he took the less traveled one.',
        },
      },
      {
        explain: {
          ask: 'Explain why "The Road Not Taken" is so often misread, using what the poem actually says.',
          look: ['same', 'turn', 'sigh', 'story', 'later'],
          model: 'People remember the last lines, "I took the one less traveled by," and read it as praise for bold choices. But in the middle the speaker says the roads were worn "really about the same." The turn is that he imagines telling the story later, with a sigh — so the poem is about how we give our choices meaning afterward.',
        },
      },
      { say: 'Wonderful. Homework: choose any poem you like, read it aloud twice, and mark its sound, its images and its turn.' },
      { say: "Next time, Shakespeare. Don't groan. By the end of the hour, you'll be reading him like a script, not a riddle." },
    ],
    recap: [
      'Read a poem twice, at least once out loud.',
      'Pass 1, sound: rhyme, rhythm and alliteration — and what they do to the feeling.',
      'Pass 2, image: poets show a picture instead of naming a feeling.',
      'Pass 3, the turn: where the thought or feeling shifts. The meaning often lives there.',
      'In "The Road Not Taken" the roads were "really about the same"; the difference is a story told later.',
    ],
    words: [
      { term: 'stanza', means: 'A group of lines in a poem, like a paragraph in prose.' },
      { term: 'rhyme scheme', means: 'The pattern of rhymes at the line ends, written with letters: ABAAB.' },
      { term: 'rhythm', means: 'The beat of a line: its pattern of strong and soft syllables.' },
      { term: 'alliteration', means: 'Repeating the first sound of nearby words: "silken, sad."' },
      { term: 'image', means: 'A detail a reader can see, hear, smell, taste or touch.' },
      { term: 'metaphor', means: 'Saying one thing is another, to show it in a new light: hope is "the thing with feathers."' },
      { term: 'turn', means: 'The point where a poem shifts in thought, feeling or time.' },
    ],
    homework: {
      deed: 'Read one poem aloud twice and mark its sound, images and turn',
      how: lines(
        '1. Pick a poem — any you like. The Poetry Foundation has thousands, free, including "The Road Not Taken."',
        '2. Read it aloud twice. Slowly. Let the line breaks breathe.',
        '3. Pass 1: underline the sounds — rhymes, repeated letters, the beat.',
        '4. Pass 2: circle the images. What can you see, hear or touch?',
        '5. Pass 3: put a star where it turns. Write one sentence on what changes there.',
      ),
      link: 'https://www.poetryfoundation.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'eng302-2',
    title: 'A Shakespeare Scene',
    minutes: 14,
    goals: [
      'Read Shakespeare aloud, following the sentences, not the line ends',
      'Understand what happens in the balcony scene, and why it works on a stage',
      'Translate old words like "wherefore" and "thou" without tripping',
    ],
    steps: [
      {
        say: 'Welcome back. Today: the balcony scene from Romeo and Juliet, perhaps the most famous love scene in English. Written around 1595.',
        board: {
          title: 'Lesson 2: A Shakespeare Scene',
          lines: [
            'Romeo and Juliet, Act 2, Scene 2',
            'Shakespeare wrote scripts, not books',
            'Read it aloud; read to the punctuation',
            'Ask: who wants what, right now?',
          ],
        },
      },
      { say: "First secret: Shakespeare wrote scripts. They were meant to be heard in a theater, not studied silently at a desk. So we'll read aloud." },
      { say: "Second secret: you understand more than you think. Most of his words are still our words. A few old ones trip people up. Let's clear those first." },
      {
        say: 'Thou is the warm, close way to say you: between lovers, friends, family. You was more formal, or for more than one person.',
        board: {
          title: 'Old words, quickly',
          lines: [
            'thou, thee, thy = you, you, your (close, familiar)',
            "art = are · wilt = will · 'tis = it is",
            'wherefore = WHY (not where!)',
            'soft = wait, hush · yonder = over there',
          ],
        },
      },
      { say: 'And wherefore means why. When Juliet says "wherefore art thou Romeo," she is not asking where he is. She is asking why he has to be Romeo.' },
      {
        check: {
          ask: 'Juliet says, "O Romeo, Romeo, wherefore art thou Romeo?" What is she asking?',
          replies: [
            'Where are you, Romeo?',
            "Why do you have to be Romeo, a son of my family's enemies?",
            'How are you, Romeo?',
          ],
          right: 1,
          why: '"Wherefore" means why. His family, the Montagues, are her family\'s enemies. She wishes he were anyone else.',
        },
      },
      { say: "Now the scene. They met at a party only hours ago. Their families are at war. And Romeo has climbed into the Capulets' orchard, at night." },
      { say: "Juliet comes out above, thinking she's alone. Romeo is hiding below, listening. We know he's there. She doesn't." },
      { say: 'That gap between what we know and what a character knows is called dramatic irony. It makes every word she says dangerous, and delicious.' },
      {
        say: 'Romeo sees her first. Listen to how big his words are.',
        board: {
          title: 'Romeo, below',
          lines: [
            'But soft, what light through yonder window breaks?',
            'It is the east, and Juliet is the sun.',
          ],
        },
      },
      { say: "He doesn't say she's LIKE the sun. He says she IS the sun. That's a metaphor, and it tells you how enormous this feels to him." },
      {
        say: 'Now hear the beat. Ten syllables, five beats: but SOFT, what LIGHT through YON-der WIN-dow BREAKS. That is iambic pentameter.',
        board: {
          title: 'Iambic pentameter',
          lines: [
            'An iamb: da-DUM (one soft beat, one strong)',
            'Pentameter: five of them in a line',
            'but SOFT / what LIGHT / through YON / der WIN / dow BREAKS',
            'Unrhymed, it is called blank verse',
          ],
        },
      },
      { say: "It's close to the natural rhythm of English speech, like a heartbeat. That's why good actors can make it sound like talking." },
      {
        check: {
          ask: 'How many syllables does a regular line of iambic pentameter have?',
          replies: [
            'Five — one for each beat',
            'Fourteen — like a sonnet',
            'Ten — five pairs of soft and strong beats',
          ],
          right: 2,
          why: 'An iamb is two syllables, da-DUM, and "penta" means five. Five iambs make ten syllables. (A sonnet has fourteen LINES.)',
        },
      },
      { say: "Here's the best reading tip I know. Don't stop at the end of each line. Stop at the punctuation. Read in sentences, and the sense appears." },
      { say: 'And notice who speaks verse and who speaks prose. Lovers and lords usually speak verse; servants and clowns often speak prose.' },
      { say: 'So when a character switches from one to the other, stop and ask why. Something in them has just changed.' },
      { pause: PAUSE },
      {
        say: "Now Juliet, still believing she's alone. In plain words: why must you be Romeo? Give up your name — or just swear you love me, and I'll give up mine.",
        board: {
          title: 'Juliet, above',
          lines: [
            'O Romeo, Romeo, wherefore art thou Romeo?',
            'Deny thy father and refuse thy name,',
            'Or, if thou wilt not, be but sworn my love,',
            "And I'll no longer be a Capulet.",
          ],
        },
      },
      { say: 'Below, Romeo whispers to himself: "Shall I hear more, or shall I speak at this?" Every audience for four hundred years has wanted to shout: speak!' },
      { say: 'She goes on: "What\'s in a name? That which we call a rose" would smell as sweet whatever we called it. The name is the only enemy.' },
      { say: "Then he speaks up, and she's mortified, and thrilled. Before the scene is over, they've agreed to marry. It's fast, reckless and completely young." },
      { say: 'Why does it last? Because everyone knows that feeling: a love, or a dream, that the world around you says you cannot have.' },
      { say: "And because the language is alive. Actors find something new in it every year. A script, remember. It's waiting for a voice. Yours, for instance." },
      { say: "Your turn to translate. Put Juliet's four lines into the way you would say them today." },
      {
        code: {
          kind: 'write',
          title: 'Juliet, in Plain English',
          prompt: lines(
            "Rewrite Juliet's four lines in today's English, as if she were saying it out loud to herself — or texting a friend. Keep every idea; lose the old words (thou, thy, art, wilt, wherefore).",
            '',
            'O Romeo, Romeo, wherefore art thou Romeo?',
            'Deny thy father and refuse thy name,',
            'Or, if thou wilt not, be but sworn my love,',
            "And I'll no longer be a Capulet.",
          ),
          starter: lines(
            'O Romeo, Romeo, wherefore art thou Romeo?',
            'Deny thy father and refuse thy name,',
            'Or, if thou wilt not, be but sworn my love,',
            "And I'll no longer be a Capulet.",
          ),
          tests: [
            { name: 'no old words (thou, thy, art, wilt, wherefore)', lacks: '\\b(thou|thee|thy|thine|art|wilt|wherefore)\\b', flags: 'i' },
            { name: 'reads wherefore as why, not where', lacks: '\\bwhere are you\\b', flags: 'i' },
            { name: 'keeps the family or the name in it', uses: '\\b(name|family|father|dad|Montague|Capulet)\\b', flags: 'i' },
            { name: '2 to 6 sentences', sentences: [2, 6] },
          ],
          hints: [
            'Remember: wherefore means why. She is asking why he must be who he is.',
            '"Deny thy father and refuse thy name" means: turn your back on your family, give up your last name.',
            '"Be but sworn my love" means: just swear you love me. Then she offers to give up her own name.',
          ],
          solution: lines(
            'Romeo, why do you have to be Romeo — a Montague?',
            'Turn your back on your father and give up your name.',
            "Or if you won't, just swear you love me, and I'll stop being a Capulet.",
          ),
          review: 'A strong translation reads "wherefore" as why, keeps all three ideas — why must you be Romeo; give up your family name; or else just swear your love and I will give up mine — and sounds natural today. It keeps her urgency and the trade she offers.',
          after: 'Now read the original aloud again. Notice how much faster you understand it. That is the whole trick: once you know what she means, the poetry is free.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is dramatic irony, and where is it in the balcony scene?',
          example: 'It is when the audience knows something a character does not. Juliet thinks she is alone, but we know Romeo is below, hearing every word.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend who hates Shakespeare how to read one of his scenes without getting lost.',
          look: ['aloud', 'punctuation', 'wherefore', 'who', 'wants'],
          model: 'Read it out loud, because it is a script. Stop at the punctuation, not at the end of each line, so you hear whole sentences. Learn the few old words: thou is you, wherefore is why. And keep asking who is on stage and what each person wants right now.',
        },
      },
      { say: 'Excellent. Homework: read the balcony scene aloud — yes, both parts — and then watch it performed.' },
      { say: 'Next time, the short story. Kate Chopin wrote one you can read twice before your coffee cools. And it ends like a slammed door.' },
    ],
    recap: [
      'Shakespeare wrote scripts: read them aloud.',
      'Thou is a close "you"; wherefore means why, not where.',
      'Iambic pentameter is ten syllables, five da-DUM beats; unrhymed, it is blank verse.',
      'Stop at the punctuation, not the line end, and the sentences make sense.',
      'Dramatic irony: we know Romeo is listening; Juliet does not.',
    ],
    words: [
      { term: 'iamb', means: 'A pair of syllables, soft then strong: da-DUM.' },
      { term: 'iambic pentameter', means: 'A line of five iambs: ten syllables, five beats.' },
      { term: 'blank verse', means: 'Unrhymed iambic pentameter — most of Shakespeare’s lines.' },
      { term: 'wherefore', means: 'An old word for why.' },
      { term: 'thou', means: 'An old, familiar form of "you", used between people who are close.' },
      { term: 'dramatic irony', means: 'When the audience knows something a character does not.' },
    ],
    homework: {
      deed: 'Read the balcony scene aloud, then watch it performed',
      how: lines(
        '1. Find Romeo and Juliet, Act 2, Scene 2. The Folger Shakespeare Library has the full text free online.',
        '2. Read it aloud, both parts. Stop at the punctuation, not at the end of each line.',
        '3. Each time a speech ends, say in one plain sentence what that person wants.',
        '4. Watch the scene performed: a film or a recorded stage production.',
        '5. Write two sentences: what did the actors show you that the page did not?',
      ),
      link: 'https://www.folger.edu/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'eng302-3',
    title: 'The Short Story',
    minutes: 14,
    goals: [
      'Read a short story twice: once for what happens, once for how',
      'Read Kate Chopin\'s "The Story of an Hour" closely and explain its irony',
      'Tell summary from analysis, and turn one into the other',
    ],
    steps: [
      {
        say: 'Welcome back. Today: the short story, a whole world in a few pages. Ours is about a thousand words. Five minutes to read.',
        board: {
          title: 'Lesson 3: The Short Story',
          lines: [
            'Character: who wants what?',
            'Conflict: what stands in the way?',
            'Point of view: whose eyes are we behind?',
            'The ending: what does it change?',
          ],
        },
      },
      { say: 'Edgar Allan Poe argued that a short story should be read in one sitting, and that every word in it should build toward one single effect.' },
      { say: "That's the craft. A novel can wander. A short story has no room to. Every detail is there for a reason." },
      { say: 'Anton Chekhov said much the same, in a famous piece of advice: if you show a gun on the wall in the first act, it had better go off by the last.' },
      {
        say: 'So read every story twice. Once for what happens. Once for how. On the second read, mark anything odd. Odd usually means important.',
        board: {
          title: 'Reading a short story',
          lines: [
            'Read it once for WHAT happens',
            'Read it again for HOW it happens',
            'Mark details that seem odd: they usually matter',
            'Ask: what does the ending change?',
          ],
        },
      },
      {
        say: 'Our story: "The Story of an Hour," by Kate Chopin, first printed in 1894. Here is its first sentence.',
        board: {
          title: 'The Story of an Hour — Kate Chopin (1894)',
          lines: [
            '"Knowing that Mrs. Mallard was afflicted with a heart trouble,',
            'great care was taken to break to her as gently as possible',
            'the news of her husband\'s death."',
          ],
        },
      },
      { say: "Notice the gun on the wall, right there in the first line: her heart trouble. Chopin is loading it. Remember it." },
      { say: 'Her sister and her husband\'s friend tell her: Brently Mallard has been killed in a railroad disaster. She weeps, then goes up to her room alone.' },
      { say: 'She sits facing an open window. Chopin fills it with spring: trees alive with new life, sparrows, patches of blue sky breaking through the clouds.' },
      {
        check: {
          ask: 'Why might Chopin fill that window with spring and blue sky, right after news of a death?',
          replies: [
            'To show it is a sunny day in town',
            'To fill space before the ending',
            'To hint that something new is opening up for her, not only grief',
          ],
          right: 2,
          why: 'In a short story every detail works. Spring is new life. Chopin is preparing us for a feeling Mrs. Mallard has not named yet.',
        },
      },
      {
        say: 'Then a feeling comes over her that she tries to fight. She whispers it, over and over: "free, free, free!"',
        board: {
          title: 'What she feels',
          lines: [
            'She grieves — and then something rises in her',
            '"free, free, free!"',
            'She knows he was kind, and that she will weep again',
            'But the years ahead will belong to her',
          ],
        },
      },
      { say: "Chopin is careful. Her husband was kind to her. She knows she'll weep at his funeral. This isn't a story about a cruel man." },
      { say: "It's about a life bent to someone else's will, even a loving someone's." },
      { say: "Remember the year: 1894. Women couldn't even vote in most states. Readers then felt how daring this story was." },
      { pause: PAUSE },
      { say: 'She comes downstairs carrying herself, Chopin writes, "like a goddess of Victory." Then someone unlocks the front door. It is Brently. Alive.' },
      {
        say: "He was nowhere near the accident. He didn't even know there had been one. And Mrs. Mallard dies.",
        board: {
          title: 'The last line',
          lines: [
            '"When the doctors came they said she had died of heart disease—',
            'of joy that kills."',
          ],
        },
      },
      { say: 'Read that again. The doctors think the joy of seeing him alive killed her. We know better. We were in the room with her.' },
      { say: 'That gap is irony. Situational irony: the opposite of what we expect happens. Dramatic irony: we know what the doctors do not.' },
      {
        check: {
          ask: 'The doctors say she died "of joy that kills." Why is that ironic?',
          replies: [
            'We know it was the shock of losing her new freedom, not joy at seeing him',
            'Because joy cannot really kill anyone',
            'Because the doctors arrive too late to help',
          ],
          right: 0,
          why: 'The reader knows what the doctors do not: she had just tasted freedom, and seeing him alive took it away. The "joy" they name is the opposite of the truth.',
        },
      },
      {
        say: 'Now the most useful skill in this whole class: the difference between summary and analysis.',
        board: {
          title: 'Summary vs. analysis',
          lines: [
            'Summary: WHAT happens ("Her husband comes home.")',
            'Analysis: HOW and WHY it matters',
            '"Chopin lets the doctors misread her death, so we see',
            'how little anyone understood what she wanted."',
          ],
        },
      },
      { say: 'Summary retells. Analysis explains. "Sales fell" is summary. "Sales fell because the new price scared off renters" is analysis.' },
      { say: 'Professors grade analysis. So do bosses, investors and clients. Anyone can tell you what happened. Few can tell you why it matters.' },
      { say: "Let's practice. Here's a summary. Turn it into analysis." },
      {
        code: {
          kind: 'write',
          title: 'From Summary to Analysis',
          prompt: lines(
            'This paragraph only retells the story. Rewrite it as analysis: explain the irony of the ending.',
            '',
            'Quote the phrase "joy that kills" and at least one other detail from the story, name the irony, and say what it reveals. Aim for 3 to 6 sentences.',
          ),
          starter: 'In The Story of an Hour, a woman hears her husband is dead. She goes to her room and looks out the window. Then he comes home and she dies. It is a very sad story.',
          tests: [
            { name: 'quotes "joy that kills"', uses: '["“][^"”]*joy that kills[^"”]*["”]', flags: 'i' },
            { name: 'quotes at least two phrases', count: '["“][^"”]{3,}["”]', min: 2 },
            { name: 'names the irony', uses: '\\biron(y|ic|ically)\\b', flags: 'i' },
            { name: '60 to 170 words', words: [60, 170] },
          ],
          hints: [
            'Start with a claim: what does the ending DO, not just what happens?',
            'Quote the doctors, "of joy that kills". Then quote what she whispered upstairs.',
            'Explain the gap: what the doctors think, and what we know. Then say what that gap reveals.',
          ],
          solution: lines(
            'The ending of "The Story of an Hour" turns on irony.',
            'When Mrs. Mallard dies, the doctors say it was "of joy that kills," as if seeing her husband alive was too much happiness for her weak heart.',
            'But we have just watched her whisper "free, free, free!" alone in her room, so we know the shock was losing that freedom, not joy.',
            'Chopin lets everyone around her misread her completely.',
            'The last line shows how little the people who loved her understood what she wanted.',
          ),
          review: 'A strong answer makes a claim about the ending rather than retelling it; quotes "joy that kills" and at least one other detail (such as "free, free, free!"); names the irony — the doctors believe it was joy, the reader knows it was the loss of her freedom — and explains what that reveals about her life or the people around her.',
          after: 'Compare the two versions. The first tells me the plot. The second tells me something about people. That second kind of writing is what earns the A.',
        },
      },
      { say: "One last idea: point of view. Chopin's narrator stays close to Mrs. Mallard's thoughts, but speaks of her as \"she.\" Third person, limited." },
      { say: 'Poe often does the opposite. In "The Tell-Tale Heart," the narrator swears he is not mad while describing a murder. That is an unreliable narrator.' },
      {
        check: {
          ask: 'A narrator insists he is perfectly calm and sane while describing a crime. What should a careful reader do?',
          replies: [
            'Believe him: narrators always tell the truth',
            'Doubt him, and look for what his own words give away',
            'Skip the narrator and read only the dialogue',
          ],
          right: 1,
          why: 'An unreliable narrator tells the story in a way we cannot fully trust. The fun is reading past him, noticing what he reveals without meaning to.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between summary and analysis? Write one example of each about something you read or watched this week.',
          example: 'Summary says what happened. Analysis says how and why it matters. Summary: the team lost in overtime. Analysis: the coach played it safe in the last minute, and it cost them.',
        },
      },
      {
        explain: {
          ask: 'Explain the irony at the end of "The Story of an Hour" to someone who has not read it.',
          look: ['doctors', 'joy', 'freedom', 'irony', 'know'],
          model: 'A woman with a weak heart hears that her husband has died. Alone, she grieves, then realizes she feels free. When he walks in alive, she dies, and the doctors say it was from joy. The irony is that we know the truth: it was the shock of losing her freedom, not joy at seeing him.',
        },
      },
      { say: "Marvelous. Homework: read the whole story twice — it's free online — then write three sentences of analysis on its ending." },
      { say: 'Next time, the long haul: a novel. Jane Austen, and how to read a long book without losing the thread. Or your mind.' },
    ],
    recap: [
      'A short story aims every detail at one effect: read it once for what, once for how.',
      'Chopin loads the ending in the first line: Mrs. Mallard\'s heart trouble.',
      'The doctors blame "joy that kills"; we know it was the loss of her freedom. That is irony.',
      'Summary says what happens; analysis says how and why it matters.',
      'An unreliable narrator cannot be fully trusted: read past him.',
    ],
    words: [
      { term: 'short story', means: 'Fiction short enough to read in one sitting, aimed at a single effect.' },
      { term: 'situational irony', means: 'When the opposite of what is expected happens.' },
      { term: 'dramatic irony', means: 'When the reader knows something the characters do not.' },
      { term: 'point of view', means: 'Whose eyes the story is told through: first person (I) or third person (she, he).' },
      { term: 'unreliable narrator', means: 'A narrator whose account the reader cannot fully trust.' },
      { term: 'summary', means: 'A retelling of what happens.' },
      { term: 'analysis', means: 'An explanation of how a text works and why it matters.' },
    ],
    homework: {
      deed: 'Read The Story of an Hour twice and write three sentences on its ending',
      how: lines(
        '1. Search for "Kate Chopin The Story of an Hour". The story is in the public domain and free online.',
        '2. Read it once straight through. It takes about five minutes.',
        '3. Read it again with a pencil. Mark the heart trouble, the open window, "free", the key in the door and the last line.',
        '4. Write three sentences of analysis: a claim, a quotation, and what it reveals.',
        '5. Bonus: read Poe\'s "The Tell-Tale Heart". Do you trust its narrator? Why not?',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'eng302-4',
    title: 'The Novel: Reading a Long Book',
    minutes: 14,
    goals: [
      'Plan a long book in small daily sittings you will actually keep',
      'Keep a cast list and a three-line chapter log so you never lose the thread',
      "Hear the irony in Austen's famous first sentence",
    ],
    steps: [
      {
        say: "Welcome back. Today, the marathon: a novel. Our runner is Jane Austen's Pride and Prejudice, published in 1813 and still read everywhere.",
        board: {
          title: 'Lesson 4: The Novel',
          lines: [
            'Pride and Prejudice — Jane Austen, 1813',
            'Read it in small daily pieces',
            'Keep a cast list and a chapter log',
            'Watch who changes, and why',
          ],
        },
      },
      { say: 'Long books scare people, and I understand why. Hundreds of pages, dozens of names, and life keeps interrupting.' },
      { say: "So we don't read a novel in one heroic push. We read it the way you'd raise a building: a little every day, to a plan." },
      {
        say: 'Pride and Prejudice has 61 short chapters. Two a day and you finish in about a month: fifteen or twenty minutes a sitting.',
        board: {
          title: 'A plan you will keep',
          lines: [
            'Pride and Prejudice has 61 short chapters',
            'Two chapters a day = about a month',
            'Same time, same place: after dinner, on the bus',
            'Stuck? Listen to the next chapter instead',
          ],
        },
      },
      { say: 'Pick the same time and place each day. After dinner. On the bus. Habits beat willpower, especially for a busy mind like mine.' },
      { say: 'And mix it up. Listen to a chapter on a walk, then read the next one. Free recordings of old books exist, read aloud by volunteers.' },
      {
        say: 'Now, the first sentence. One of the most famous in English. Listen for the wink.',
        board: {
          title: 'Chapter 1',
          lines: [
            '"It is a truth universally acknowledged, that a single man',
            'in possession of a good fortune, must be in want of a wife."',
          ],
        },
      },
      { say: "It sounds like a grand law of life. Then you meet the neighbors, and you realize: it's the families with daughters who want the rich young men." },
      { say: "That's Austen's irony: saying one thing while meaning another, with a perfectly straight face. Read every \"truth\" she announces with one eyebrow up." },
      {
        check: {
          ask: 'Austen writes that a rich single man "must be in want of a wife." What does she really suggest?',
          replies: [
            'Rich men always want to get married',
            'Marriage is a truth that everyone agrees on',
            'Families with daughters are hunting for rich husbands',
          ],
          right: 2,
          why: 'The irony flips it. The "truth" is less about what rich men want and more about what the neighbors want from them.',
        },
      },
      { say: "The story: the Bennets have five daughters and no son, and their house will pass to a male cousin. So marrying well isn't romance. It's survival." },
      { say: 'Elizabeth Bennet, the second daughter, is sharp and funny. Mr. Darcy is rich, proud and rude.' },
      { say: 'At the first ball, she overhears him call her merely "tolerable." She makes a funny story of it, and everyone decides he is proud.' },
      { say: 'So, the title: who has the pride, and who has the prejudice? Hold that question for the whole book. The answer is more interesting than you think.' },
      {
        say: 'Tool one: a cast list. One line a person, one detail each. Old novels are crowded. A list tucked in your book saves you.',
        board: {
          title: 'Keep a cast list',
          lines: [
            'Elizabeth Bennet: second daughter, sharp, our hero',
            'Jane: the oldest sister, kind · Mr. and Mrs. Bennet',
            'Mr. Darcy: rich, proud · Mr. Bingley: his cheerful friend',
            'Mr. Collins: the cousin who will inherit the house',
            'Add each new name with one detail',
          ],
        },
      },
      { say: 'Tool two: a chapter log. After each chapter, three short lines: what happened, who changed, and one question. Thirty seconds.' },
      {
        say: "Here's what a log looks like. It isn't homework for a teacher. It's a map for future you.",
        board: {
          title: 'A chapter log',
          lines: [
            'Ch. 3 — Happened: the ball. Darcy calls Lizzy "tolerable."',
            'Changed: she laughs it off; the town decides he is proud.',
            'Question: is he really that bad, or just shy?',
          ],
        },
      },
      {
        check: {
          ask: 'What is the main job of a chapter log?',
          replies: [
            'To keep track of what happened and who changed, so you never lose the thread',
            'To prove to your teacher that you read',
            'To copy out the best sentences word for word',
          ],
          right: 0,
          why: 'It is a map for you. When you come back after three days away, one glance tells you where you are.',
        },
      },
      { pause: PAUSE },
      { say: 'Tool three: watch who changes. A novel is a long experiment in what a person becomes. Halfway through this one, a letter changes everything.' },
      { say: 'I won\'t spoil it. But at one point Elizabeth says, "Till this moment I never knew myself." When you reach it, stop and ask what she has learned.' },
      { say: 'Big novels hold ideas too. Here: money and marriage, first impressions, and how hard it is to admit you were wrong.' },
      { say: 'In fact, Austen\'s first title for the book was First Impressions. Keep that in mind every time someone judges someone else.' },
      { say: 'Your turn. Write a log entry, the way you would after tonight\'s reading.' },
      {
        code: {
          kind: 'write',
          title: 'Your Chapter Log',
          prompt: lines(
            'Write a chapter log entry for a chapter of any book you are reading — or for Chapter 1 of Pride and Prejudice, where Mrs. Bennet begs her husband to call on the rich new neighbor, Mr. Bingley.',
            '',
            'Three short lines, each starting with its label: Happened: (one line of plot), Changed: (what you learned about someone) and Question: (one thing you want answered).',
          ),
          starter: lines('Happened:', 'Changed:', 'Question:'),
          tests: [
            { name: 'all three labels', uses: '(?=[\\s\\S]*Happened:)(?=[\\s\\S]*Changed:)(?=[\\s\\S]*Question:)', flags: 'i' },
            { name: 'three or four lines', count: '^\\s*\\S.*$', min: 3, max: 4, flags: 'm' },
            { name: 'asks a real question (with a ?)', uses: '\\?' },
            { name: '20 to 80 words', words: [20, 80] },
          ],
          hints: [
            'Happened: one sentence of plot. No more.',
            'Changed: what did you learn about a person — a habit, a want, a surprise?',
            'Question: something you truly want to know. It pulls you into the next chapter.',
          ],
          solution: lines(
            'Happened: Mrs. Bennet begs her husband to call on Mr. Bingley, the rich newcomer, so he can meet their daughters.',
            'Changed: I learned Mr. Bennet loves to tease his wife, and she never gets the joke.',
            'Question: Has he already secretly planned to visit?',
          ),
          review: 'A good log entry is short and specific: one line of what happened, one line of insight into a character (not just more plot), and a genuine question that looks ahead. It is written for the reader’s own future use, so plain words are best.',
          after: 'Thirty seconds of writing, and the chapter is yours. Do that sixty-one times and you will know this book better than many people who say they have read it.',
        },
      },
      {
        note: {
          prompt: 'Make your reading plan: which long book, when and where each day, and how many pages or chapters a sitting.',
          example: 'Pride and Prejudice. Every night after dinner, at my desk, phone in the other room. Two chapters. The audiobook on Saturdays when I walk.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would read a 300-page novel without losing track or giving up.',
          look: ['daily', 'chapter', 'log', 'cast', 'plan'],
          model: 'Break it into small daily pieces, like two chapters at the same time each day. Keep a cast list so the names never confuse me, and write three short lines after each chapter: what happened, who changed, and one question. If I fall behind, the log tells me where I am, and an audiobook can carry me through a slow stretch.',
        },
      },
      { say: "Lovely. Homework: start Pride and Prejudice — it's free online — and read the first three chapters with your log beside you." },
      { say: 'Next time, our last: how to write about what you read. A claim, a quotation and analysis: the skill every English class grades.' },
    ],
    recap: [
      'Read a long book in small daily sittings, at the same time and place.',
      'Keep a cast list: one line per person, one detail each.',
      'Keep a chapter log: what happened, who changed, one question.',
      'Austen\'s first sentence is ironic: it is the families who want the rich young men.',
      'Watch who changes, and why. That is what a novel is for.',
    ],
    words: [
      { term: 'novel', means: 'A long work of fiction, usually telling how characters change over time.' },
      { term: 'irony', means: 'Saying one thing while meaning another, or a gap between what is expected and what is true.' },
      { term: 'cast list', means: 'A running list of a book’s characters, one line each.' },
      { term: 'chapter log', means: 'Three short lines after each chapter: what happened, who changed, one question.' },
      { term: 'theme', means: 'A big idea a work keeps returning to, like money and marriage, or first impressions.' },
    ],
    homework: {
      deed: 'Read chapters 1 to 3 of Pride and Prejudice and log each one',
      how: lines(
        '1. Pride and Prejudice is free on Project Gutenberg (the link below), and free as an audiobook on LibriVox.',
        '2. Choose your time and place, and put your phone in another room.',
        '3. Start a cast list on a card or in your notes. Add each name with one detail.',
        '4. After each chapter, write your log: Happened, Changed, Question.',
        '5. After chapter 3, read your three logs back. Who do you like so far, and why?',
      ),
      link: 'https://www.gutenberg.org/ebooks/1342',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'eng302-5',
    title: 'Writing a Literary Analysis',
    minutes: 15,
    goals: [
      'Write an arguable claim about a text, not a summary',
      'Weave in a quotation and analyze its exact words',
      'Build a full paragraph: claim, quotation, analysis, so what',
    ],
    steps: [
      {
        say: 'Welcome to our last class. Today you become a critic. Not a complainer: someone who explains how a work works.',
        board: {
          title: 'Lesson 5: Literary Analysis',
          lines: [
            'Claim: what you argue about the text',
            "Quotation: the text's own words as evidence",
            'Analysis: what those exact words do',
            'So what: why it matters',
          ],
        },
      },
      { say: "Every analysis paragraph you'll ever write, in any English class, has the same four bones. Learn them once, and they'll carry you." },
      {
        say: "Bone one: the claim. It must be arguable: a reasonable person could disagree. If no one could, it's a fact, not a claim.",
        board: {
          title: 'Is it a claim?',
          lines: [
            'Fact: "The poem has four stanzas of five lines."',
            'Summary: "The speaker picks one of two roads."',
            'Claim: "Frost suggests we invent the meaning',
            '  of our choices only after we make them."',
            'A claim makes someone say, "Prove it."',
          ],
        },
      },
      { say: 'Good claims say how or why. "Chopin uses the doctors\' mistake to show..." "Austen\'s irony suggests..." Verbs like those are your friends.' },
      { say: 'And keep it narrow enough to prove in one paragraph. "Shakespeare is about love" is too big. "Juliet blames a name, not a person" can be proved.' },
      {
        check: {
          ask: 'Which of these is an arguable claim?',
          replies: [
            '"In The Story of an Hour, Mrs. Mallard\'s husband comes home alive."',
            '"Kate Chopin was an American writer."',
            '"Chopin suggests that even a loving marriage can feel like a cage."',
          ],
          right: 2,
          why: 'Someone could disagree with it, so it needs proof from the story. The others are plot and biography: true, but nothing to argue about.',
        },
      },
      {
        say: 'Bone two: the quotation. Short is best — a phrase, not a paragraph. And never let a quotation stand alone. Bring it in.',
        board: {
          title: 'Bringing in a quotation',
          lines: [
            'Weak: dropped in alone, with no setup',
            'Strong: woven into your own sentence',
            'Chopin\'s doctors blame "joy that kills."',
            'For a poem, give the line: "less traveled by" (line 19)',
          ],
        },
      },
      { say: 'Weave it into your own sentence so it reads smoothly. Frost\'s speaker admits the paths were worn "really about the same." One smooth sentence.' },
      { say: 'And write about literature in the present tense. The speaker admits. Juliet asks. Elizabeth laughs. In a book, it is always happening now.' },
      { say: 'A rule of thumb: quote only what you will talk about. If you quote four lines and discuss three words, cut the quotation down to those words.' },
      {
        say: 'Bone three, the heart of it: analysis. Zoom in on the exact words. Why THIS word and not another? What does it suggest? What does it hide?',
        board: {
          title: 'Analysis: zoom in',
          lines: [
            'Pick one or two words from the quotation',
            'Ask: why this word? What does it suggest?',
            'Connect it back to your claim',
            'Never "This quote shows..." Just say what it shows.',
          ],
        },
      },
      { say: 'Take Frost\'s "with a sigh." Why a sigh? It could be regret, or relief, or a man who knows he is telling a tall tale. The doubt is the point.' },
      { say: 'Banned in the Bell Room: "This quote shows." It wastes half a sentence. Just say what it shows. "The sigh hints at regret."' },
      {
        check: {
          ask: 'Which sentence is analysis, not summary?',
          replies: [
            '"Juliet asks why Romeo has to be a Montague."',
            '"Juliet\'s wish to throw away a name shows how small the feud looks beside her feeling."',
            '"Then Romeo answers her from below."',
          ],
          right: 1,
          why: 'It explains what the words reveal and why it matters. The others tell us what happens: useful, but that is summary.',
        },
      },
      { say: 'Bone four: so what. End the paragraph by stepping back. Why does this matter — to the work, or to us? One sentence.' },
      {
        say: "Here's one built bone by bone, on Chopin. Notice how little summary there is: just enough to set up the evidence.",
        board: {
          title: 'A paragraph, bone by bone',
          lines: [
            'Claim: Chopin suggests a kind marriage can still be a cage.',
            'Quote: alone, she whispers "free, free, free!"',
            'Analysis: three times, as if testing a word she was never allowed',
            'So what: freedom can matter even when life looks fine.',
          ],
        },
      },
      { pause: PAUSE },
      { say: "Let's warm up with the hardest bone first: turning a summary into a claim." },
      {
        code: {
          kind: 'write',
          title: 'Make It a Claim',
          prompt: lines(
            'This sentence only says what a story is about. Rewrite it as an arguable claim: one or two sentences saying what the work does or means — a point someone could disagree with.',
            '',
            'Name the author or the title. Pick any work we read: Frost, Shakespeare, Chopin or Austen.',
          ),
          starter: '"The Story of an Hour" is about a woman whose husband dies.',
          tests: [
            { name: 'more than "is about"', lacks: '\\b(is|was) about\\b', flags: 'i' },
            { name: 'names the author or the work', uses: 'Frost|Shakespeare|Chopin|Austen|Road Not Taken|Romeo|Juliet|Story of an Hour|Pride and Prejudice|Mallard|Elizabeth|Darcy', flags: 'i' },
            { name: 'no more than three sentences', sentences: [1, 3] },
            { name: '8 to 60 words', words: [8, 60] },
          ],
          hints: [
            'Ask what the author is SAYING through the story, not what happens in it.',
            'Use a verb like suggests, shows, reveals, questions or warns.',
            'Test it: could a smart classmate disagree? If not, push it further.',
          ],
          solution: 'In "The Story of an Hour," Chopin suggests that even a kind marriage can feel like a cage, because Mrs. Mallard discovers her own wishes only when she believes she is free.',
          review: 'A strong claim is arguable, specific and about meaning or method — what the author suggests, questions or reveals — not plot. It names the work or author and is narrow enough to prove in one paragraph with a quotation or two.',
          after: 'Now it needs proof. Which means a quotation, and analysis. Which means: the next exercise.',
        },
      },
      { say: 'Now the whole paragraph: claim, quotation, analysis, so what. This is exactly what your professors grade.' },
      {
        code: {
          kind: 'write',
          title: 'One Full Analysis Paragraph',
          prompt: lines(
            'This paragraph on Romeo and Juliet is thin: it summarizes and leans on "This quote shows." Rewrite it, or write a new one on any work from this class, as one strong analysis paragraph of about 100 to 200 words.',
            '',
            'Start with your claim. Bring in at least one short quotation, woven into your own sentence. Analyze its exact words: why this word? Close with a "so what" sentence.',
          ),
          starter: 'In Romeo and Juliet, Juliet talks about names. She says "What\'s in a name?" This quote shows that she likes Romeo. Then Romeo talks to her.',
          tests: [
            { name: '100 to 200 words', words: [100, 200] },
            { name: 'one paragraph', paragraphs: [1, 1] },
            { name: 'at least one quotation', uses: '["“][^"”]{4,}["”]' },
            { name: 'no "This quote shows"', lacks: '\\bthis (quote|quotation) (shows|proves|means)\\b', flags: 'i' },
          ],
          hints: [
            'First sentence: your claim, naming the author and the work.',
            'Next: set up a short quotation inside your own sentence, then zoom in on one or two of its words.',
            'Last sentence: so what? Why does this matter beyond the text?',
          ],
          solution: 'In "The Road Not Taken," Frost suggests that we invent the meaning of our choices after we make them. In the middle of the poem, the speaker admits that the two paths were worn "really about the same," and that both "equally lay" in fresh leaves. Yet in the last stanza he predicts that one day he will say he "took the one less traveled by." The word "sigh" is the key: a sigh can carry regret, relief or a storyteller\'s pleasure, and Frost refuses to say which. By leaving it open, he shows the speaker turning a coin toss into a legend. The poem matters because we all do this, telling our lives as a string of bold choices when many were closer to chance.',
          review: 'A strong paragraph opens with an arguable claim, weaves at least one short quotation smoothly into its own sentences, analyzes specific words rather than restating them, stays in the present tense, and ends with a "so what" that widens the point. Summary is kept to the minimum needed to set up the evidence.',
          after: 'That is a real literary analysis paragraph. Put four of them together, with an introduction and a conclusion, and you have the essay your professors are waiting for.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the four bones of an analysis paragraph, and one habit you will drop from your writing.',
          example: 'Claim, quotation, analysis, so what. I will stop writing "this quote shows" and just say what it shows.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between a fact, a summary and a claim, with an example of each.',
          look: ['fact', 'summary', 'claim', 'arguable', 'disagree'],
          model: 'A fact is simply true, like "Austen published Pride and Prejudice in 1813." A summary retells what happens, like "Elizabeth meets Darcy at a ball." A claim argues what it means and could be disputed, like "Austen shows that pride and prejudice belong to both of them." Only the claim needs proving, so only the claim makes an essay.',
        },
      },
      { say: "These skills don't stay in this room. A market report, a legal memo, a pitch deck: each one is a claim, evidence, and what it means." },
      { say: "Homework: write one full analysis paragraph on anything you've read this term, and read it aloud before you show it to anyone." },
      { say: "It's been a joy. Keep a book going, always. A good one is the cheapest way there is to live more than one life." },
    ],
    recap: [
      'A claim is arguable: a reasonable reader could disagree, so it needs proof.',
      'Keep quotations short and weave them into your own sentences.',
      'Analysis zooms in on exact words: why this word, and what does it suggest?',
      'Write about literature in the present tense, and never "This quote shows."',
      'End with the "so what": why it matters beyond the text.',
    ],
    words: [
      { term: 'claim', means: 'An arguable statement about what a text means or does, which needs proof.' },
      { term: 'evidence', means: 'Words quoted from the text that support a claim.' },
      { term: 'close reading', means: 'Reading slowly and paying attention to exact words and their effects.' },
      { term: 'literary present', means: 'Writing about events in a book in the present tense: "Juliet asks."' },
      { term: 'so what', means: 'The closing sentence that says why the point matters.' },
    ],
    homework: {
      deed: 'Write one analysis paragraph: claim, quotation, analysis, so what',
      how: lines(
        '1. Pick any work you read this term, in this class or another.',
        '2. Write a claim someone could disagree with. Test it: would a classmate say "prove it"?',
        '3. Find one or two short quotations that support it. Weave them into your own sentences.',
        '4. Zoom in on one or two words. Why those words? What do they suggest?',
        '5. End with a "so what" sentence. Then read the paragraph aloud and cut anything that only retells the plot.',
        '6. The Purdue OWL (link below) has free guides to quoting and citing.',
      ),
      link: 'https://owl.purdue.edu/',
    },
  },
];
