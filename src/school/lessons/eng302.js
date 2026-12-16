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

  // ═══════════════════════════════════════════════ Unit 2 · Practice
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'eng302-6',
    title: 'The Sonnet and Its Turn',
    minutes: 13,
    goals: [
      'Name the parts of a Shakespearean sonnet: three quatrains and a couplet',
      'Find the turn (the volta) and say what changes there',
      'Write an analysis paragraph about a sonnet’s closing couplet',
    ],
    steps: [
      {
        say: `Unit two: practice. In unit one you learned to read a poem in three passes. Now we use them on harder material, starting with the sonnet.`,
        board: {
          title: 'ENG 302 · Lesson 6: The Sonnet and Its Turn',
          lines: [
            '14 lines, usually in iambic pentameter',
            'Shakespearean: three quatrains + a couplet',
            'Rhyme: ABAB CDCD EFEF GG',
            'The turn (volta): where the poem changes its mind',
          ],
        },
      },
      { say: `A sonnet is fourteen lines. Shakespeare's kind is built as three groups of four lines, called quatrains, and a final rhyming pair, the couplet.` },
      { say: `The meter is the iambic pentameter you tapped out in lesson 2: five da-DUM beats a line. Today the meter is not the point. The turn is.` },
      {
        say: `Here is a sonnet that seems to insult the woman it's about. Sonnet 130, published in 1609. Read the opening with me.`,
        board: {
          title: 'Sonnet 130 — the opening',
          lines: [
            '"My mistress\' eyes are nothing like the sun;',
            'Coral is far more red than her lips\' red;"',
            'Twelve lines of what she is NOT',
            'Then the couplet turns',
          ],
        },
      },
      { say: `In Shakespeare's day love poets compared women to suns, roses and snow. This poem lists those comparisons and refuses every one of them.` },
      {
        say: `Then comes the couplet, and the turn. Read it twice, once out loud.`,
        board: {
          title: 'The couplet',
          lines: [
            '"And yet, by heaven, I think my love as rare',
            'As any she belied with false compare."',
            '"belied" = misrepresented · "compare" = comparison',
            'The turn hinges on two words: "And yet"',
          ],
        },
      },
      { say: `"Belied with false compare" means lied about with false comparisons. So: my love is as rare as any woman flattered with those lies.` },
      {
        check: {
          ask: 'Where does the turn in Sonnet 130 come?',
          replies: [
            'In the first line, with "nothing like the sun"',
            'At the couplet, with "And yet"',
            'There is no turn; it insults her to the end',
          ],
          right: 1,
          why: 'Twelve lines say what she is not. "And yet" turns the poem: the honest description becomes the real compliment, and the flattering poems become the lies.',
        },
      },
      { say: `So the poem isn't mocking her. It mocks the other poets. Honest love, it argues, needs no false comparisons. That's the claim the turn makes.` },
      {
        say: `Practice the method. To find any sonnet's turn, look for these signals.`,
        board: {
          title: 'Finding the turn',
          lines: [
            'Signal words: but, yet, so, then, and yet',
            'A change of tone: complaint becomes praise',
            'A change of time: then becomes now',
            'Ask: what did the poem think before? After?',
          ],
        },
      },
      {
        check: {
          ask: 'A strong claim about a sonnet usually depends on what?',
          replies: [
            'Counting every syllable in every line',
            'What changes at the turn, and why',
            'Facts about the poet’s love life',
          ],
          right: 1,
          why: 'The turn is where the poem makes its argument. Meter matters when it changes the effect, and biography is a guess. The text is your evidence.',
        },
      },
      { pause: PAUSE },
      { say: `Your turn at the writing desk. One paragraph on the couplet: a claim, the quotation woven in, a close look at one or two words, and the so what.` },
      {
        code: {
          kind: 'write',
          title: 'The Couplet, Analyzed',
          prompt: 'Write one analysis paragraph (4 to 7 sentences) arguing what the couplet of Sonnet 130 does to the twelve lines before it. Quote "And yet" and at least one other phrase from the couplet. Use the present tense, and do not write "this quote shows."',
          starter: 'In this poem Shakespeare said his girlfriend was ugly. This quote shows he did not love her.',
          tests: [
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'quotes "And yet"', uses: '"And yet', flags: 'i' },
            { name: 'quotes another phrase of the couplet', uses: '"(by heaven|I think my love|as rare|any she belied|belied|false compare)', flags: 'i' },
            { name: 'no "this quote shows"', lacks: 'this quote shows', flags: 'i' },
            { name: 'present tense, not "Shakespeare said"', lacks: '\\b(said|wrote that)\\b', flags: 'i' },
            { name: 'names the turn or the couplet', uses: '\\b(turn|turns|volta|couplet)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a claim a classmate could argue with: what does the couplet change about everything before it?',
            'Weave in "And yet" and one more phrase, like "false compare." Then zoom in on one word: what does "false" accuse the other poets of?',
            'End with the so what: what does the poem say honest love needs, or doesn’t need?',
          ],
          solution: lines(
            'The couplet of Sonnet 130 turns a list of insults into the poem’s real compliment.',
            'For twelve lines the speaker refuses every flattering comparison, but "And yet" reverses the direction of the whole poem.',
            'He calls his love "as rare / As any she belied with false compare," and the word "false" moves the blame from his mistress to the other poets.',
            'Their suns and roses are now the lies, while his plain description becomes the truth.',
            'The poem argues that real love sees a person clearly and needs no exaggeration to be sincere.',
          ),
          review: 'A strong paragraph makes an arguable claim about what the couplet does, quotes "And yet" and part of the couplet inside its own sentences, zooms in on a word such as "false" or "belied," stays in the present tense, and ends by saying what the poem suggests about love or honesty.',
          after: 'That is a real reading of a hard poem. You found the hinge and showed what swings on it.',
        },
      },
      {
        note: {
          prompt: 'In your own words, how do you find the turn in a sonnet? Write the signals you will look for.',
          example: 'Look for "but" or "yet" near line 9 or line 13. Ask what the poem believed before and after.',
        },
      },
      { say: `Homework is a second sonnet, on your own. Find its turn and write one sentence about what changes there.` },
      { say: `Keep that page. In lesson 9 you'll turn it into a full paragraph and grade it yourself.` },
    ],
    recap: [
      'A Shakespearean sonnet is three quatrains and a couplet, rhymed ABAB CDCD EFEF GG.',
      'The turn, or volta, is where the poem changes its mind. Look for "but," "yet" and a shift in tone.',
      'Sonnet 130 mocks false comparisons, not the woman: its couplet turns honesty into praise.',
      'Build your claim around what changes at the turn, and prove it with the poem’s own words.',
    ],
    words: [
      { term: 'sonnet', means: 'A fourteen-line poem with a set rhyme scheme, usually in iambic pentameter.' },
      { term: 'quatrain', means: 'A group of four lines in a poem.' },
      { term: 'couplet', means: 'Two lines that rhyme; a Shakespearean sonnet ends with one.' },
      { term: 'volta', means: 'The turn in a sonnet, where its thought or feeling shifts.' },
      { term: 'iambic pentameter', means: 'Lines of five beats, each an unstressed then a stressed syllable: da-DUM.' },
    ],
    homework: {
      deed: 'Read a second Shakespeare sonnet, mark its turn, write what changes',
      how: lines(
        '1. Open the Folger Shakespeare Library’s free Sonnets (link below) and pick one: 18, 29, 73 or 116 are good.',
        '2. Read it twice, once aloud. Mark the quatrains and the couplet.',
        '3. Circle the turn. Look for "but," "yet," "then" or a change of feeling.',
        '4. Write two sentences: what the poem believes before the turn, and what it believes after.',
        '5. Keep the page; you will use it in lesson 9.',
      ),
      link: 'https://www.folger.edu/explore/shakespeares-works/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'eng302-7',
    title: 'A Soliloquy, Line by Line',
    minutes: 13,
    goals: [
      'Paraphrase a Shakespeare soliloquy sentence by sentence',
      'Follow an extended metaphor through a passage',
      'Explain how a speech reveals a character at a turning point',
    ],
    steps: [
      {
        say: `In unit one you followed a scene between two lovers. Today one man alone on a stage, talking to himself. That's a soliloquy.`,
        board: {
          title: 'ENG 302 · Lesson 7: A Soliloquy, Line by Line',
          lines: [
            'Soliloquy: a character alone, thinking aloud',
            'We hear what no one else on stage hears',
            'Today: Macbeth, Act 5, Scene 5',
            'Method: paraphrase by SENTENCE, not by line',
          ],
        },
      },
      { say: `Context first, because a speech always answers a moment. Macbeth has murdered his way to the crown. Armies are coming. Then he hears his wife is dead.` },
      { say: `Here's the most useful trick for Shakespeare: read to the punctuation, not to the end of the line. A sentence often runs across three lines.` },
      {
        say: `Here is how it opens.`,
        board: {
          title: 'The opening',
          lines: [
            '"Tomorrow, and tomorrow, and tomorrow,',
            'Creeps in this petty pace from day to day',
            'To the last syllable of recorded time;"',
            'Paraphrase: day after day crawls on, to the end of time',
          ],
        },
      },
      { say: `Listen to the sound before the sense. Three "tomorrows," each one slower. The line drags, the way the days drag for him.` },
      {
        check: {
          ask: 'Why does the first line repeat "tomorrow" three times?',
          replies: [
            'To fill out the meter, with no other purpose',
            'To make time itself sound slow and endless',
            'Because Macbeth is excited about the future',
          ],
          right: 1,
          why: 'The repetition makes the line crawl, which is exactly what he says the days do: "creeps in this petty pace." Sound and meaning work together.',
        },
      },
      {
        say: `Then the speech becomes a single picture, carried for several lines. That's an extended metaphor: life as a bad actor.`,
        board: {
          title: 'The extended metaphor',
          lines: [
            '"Life\'s but a walking shadow, a poor player',
            'That struts and frets his hour upon the stage',
            'And then is heard no more."',
            'player = actor · struts and frets = shows off, worries',
          ],
        },
      },
      { say: `A player in Shakespeare's time is an actor. And Macbeth says this on a stage, to people watching actors. The image points back at the audience.` },
      {
        say: `And the end.`,
        board: {
          title: 'The close',
          lines: [
            '"It is a tale',
            'Told by an idiot, full of sound and fury,',
            'Signifying nothing."',
            'The last line is two words, and it is short on purpose',
          ],
        },
      },
      { say: `Notice the shape. The speech's last line stops after two words. The meter collapses, just as his sense of meaning does.` },
      {
        check: {
          ask: 'What is the best way to paraphrase Shakespeare?',
          replies: [
            'Line by line, stopping at the end of each line',
            'Sentence by sentence, reading to the punctuation',
            'Skip it and read a summary online instead',
          ],
          right: 1,
          why: 'His sentences run across lines. Stopping at each line break chops a thought in half. Read to the period or semicolon, then put that whole thought in your own words.',
        },
      },
      { pause: PAUSE },
      { say: `Practice. Paraphrase the whole speech into plain modern English. Keep his order of ideas and lose none of them.` },
      {
        code: {
          kind: 'write',
          title: 'Macbeth in Plain English',
          prompt: 'Paraphrase the three parts of the speech on the board (tomorrow, the walking shadow, the idiot’s tale) in 3 to 6 sentences of plain modern English. Keep the order of ideas. Do not quote him: your own words only.',
          starter: 'Tomorrow, and tomorrow, and tomorrow, creeps in this petty pace from day to day.',
          tests: [
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'your own words: no "tomorrow, and tomorrow"', lacks: 'tomorrow, and tomorrow', flags: 'i' },
            { name: 'no quoting "petty pace" or "signifying"', lacks: 'petty pace|signifying', flags: 'i' },
            { name: 'covers the actor', uses: '\\b(actor|performer|stage|play)\\b', flags: 'i' },
            { name: 'covers the meaningless story', uses: '\\b(meaning|meaningless|means nothing|pointless|no point|nothing)\\b', flags: 'i' },
          ],
          hints: [
            'Sentence one: the days crawl past, one after another, until the end of time.',
            'Sentence two: life is like an actor who shows off and worries for an hour on stage and is then forgotten.',
            'Sentence three: life is a story told by a fool, loud and angry, and it means nothing.',
          ],
          solution: lines(
            'Day after day crawls slowly on until the very end of time.',
            'Life is only a passing shadow, like a bad actor who shows off and frets for his hour on stage and then is never heard from again.',
            'It is a story told by a fool, full of noise and rage, and in the end it means nothing at all.',
          ),
          review: 'A good paraphrase keeps all three ideas in order, puts each in plain modern words rather than his, and keeps the force of the ending: life as a performance that is forgotten and a story without meaning.',
          after: 'Now you can follow him anywhere. Every Shakespeare speech opens up to that same patient method.',
        },
      },
      {
        explain: {
          ask: 'What does this speech show about Macbeth at this point in the play? Explain using one image from it.',
          look: ['meaning', 'actor', 'wife', 'crown', 'despair'],
          model: 'It shows a man who has won everything he killed for and finds it empty. When he hears his wife has died, he sees life as a bad actor who struts for an hour and is forgotten. The crown has not given his life meaning, so he decides life has none.',
        },
      },
      { say: `Homework: the same method on another famous speech. Paraphrase it, and read the original aloud once you understand it. You'll hear it differently.` },
      { say: `Paraphrase is a work skill too. Contracts, policies and old letters all open to the same patience: one sentence at a time.` },
    ],
    recap: [
      'A soliloquy is a character alone, thinking aloud: we hear what no one else on stage hears.',
      'Paraphrase Shakespeare sentence by sentence, reading to the punctuation, not to the line break.',
      'An extended metaphor carries one picture through several lines, like life as a poor actor.',
      'Always place a speech in its moment: Macbeth speaks just after hearing his wife is dead.',
    ],
    words: [
      { term: 'soliloquy', means: 'A speech a character gives alone on stage, voicing private thoughts.' },
      { term: 'paraphrase', means: 'Restating a passage in your own words, keeping all its ideas.' },
      { term: 'extended metaphor', means: 'A comparison carried on through several lines or a whole passage.' },
      { term: 'player', means: 'Shakespeare’s word for an actor.' },
    ],
    homework: {
      deed: 'Paraphrase a Shakespeare speech and read the original aloud',
      how: lines(
        '1. Choose one: Hamlet’s "To be, or not to be" (3.1), Juliet’s "Gallop apace" (3.2) or Portia’s "The quality of mercy" (Merchant of Venice, 4.1).',
        '2. Read it free at the Folger (link below). Note who is speaking and what has just happened.',
        '3. Paraphrase it sentence by sentence, reading to the punctuation.',
        '4. Then read the original aloud. Record yourself on your phone if you like.',
        '5. Write one line: which image in it is strongest, and why.',
      ),
      link: 'https://www.folger.edu/explore/shakespeares-works/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'eng302-8',
    title: 'The Narrator You Cannot Trust',
    minutes: 13,
    goals: [
      'Tell a first-person narrator from the author',
      'Spot the clues that a narrator is unreliable',
      'Write a paragraph showing how a story undercuts its own narrator',
    ],
    steps: [
      {
        say: `Every story has a teller. In unit one Chopin's narrator saw into Mrs. Mallard's mind. Today a narrator who lies to you, and to himself.`,
        board: {
          title: 'ENG 302 · Lesson 8: The Narrator You Cannot Trust',
          lines: [
            'First person: "I" tells the story',
            'Third person: "she," from outside',
            'The narrator is NOT the author',
            'Unreliable: we learn not to believe the teller',
          ],
        },
      },
      { say: `Rule one: never confuse the narrator with the author. Poe did not kill an old man. He invented a man who did, and let him talk.` },
      {
        say: `The story is Poe's "The Tell-Tale Heart," from 1843. It opens mid-argument.`,
        board: {
          title: 'The opening',
          lines: [
            '"True!—nervous—very, very dreadfully nervous',
            'I had been and am; but why will you say that I am mad?"',
            'He answers a charge no one has made in the story',
            'Dashes, repetition: listen to how he talks',
          ],
        },
      },
      { say: `He insists he is sane, and then proves it by telling you how calmly he planned a murder. The more he argues, the less we believe him.` },
      {
        check: {
          ask: 'What makes this narrator unreliable?',
          replies: [
            'He uses the word "I"',
            'His own words contradict what he claims about himself',
            'The story is set long ago',
          ],
          right: 1,
          why: 'First person alone is not unreliable. He is unreliable because the evidence he gives, the panic and the murder, works against his claim to be sane.',
        },
      },
      {
        say: `Here are the clues to look for in any story. A detective's list.`,
        board: {
          title: 'Clues of an unreliable narrator',
          lines: [
            'Protests too much: "I am NOT mad"',
            'Actions contradict words',
            'Other characters react strangely to him',
            'Odd, obsessive detail; gaps in time',
          ],
        },
      },
      { say: `He fixates on the old man's eye: pale blue, "with a film over it." He has no other motive. A sane reason would be money or revenge. He has neither.` },
      { say: `And the ending: he hears the buried heart beating louder and louder and confesses. The sound is inside his own head. The title says so.` },
      {
        say: `This idea goes far beyond Poe. Unreliable narrators run through great books.`,
        board: {
          title: 'Other narrators to question',
          lines: [
            'Nick Carraway, The Great Gatsby (1925)',
            'Huck Finn: honest, but a boy who misreads adults',
            'Stevens, The Remains of the Day (1989)',
            'Ask: what does he not see, or not say?',
          ],
        },
      },
      { say: `An unreliable narrator isn't always a liar. Huck is honest but young, and Stevens hides his feelings from himself.` },
      { say: `The gap between what the teller says and what we can see is where the art lives. Your job is to measure that gap.` },
      {
        check: {
          ask: 'In analysis, who should you say "argues" or "shows" something?',
          replies: [
            'The narrator, always, since he tells the story',
            'Poe the author, through how he builds the narrator',
            'Neither; just retell the plot',
          ],
          right: 1,
          why: 'The narrator claims; the author shows. "The narrator insists he is sane, but Poe lets his own words prove otherwise" keeps the two apart.',
        },
      },
      { pause: PAUSE },
      { say: `Now write it. One paragraph on how Poe makes us doubt this man. Keep narrator and author apart, by name, in your sentences.` },
      {
        code: {
          kind: 'write',
          title: 'How Poe Undercuts Him',
          prompt: 'Write one analysis paragraph (4 to 7 sentences) on how "The Tell-Tale Heart" makes the reader doubt its narrator. Quote at least one short phrase. Name Poe as the one who shows it, and call the speaker "the narrator."',
          starter: 'Poe was crazy and killed an old man. He tells us he is not mad.',
          tests: [
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'names "the narrator"', uses: 'the narrator', flags: 'i' },
            { name: 'names Poe as the one who shows', uses: 'Poe\\b' },
            { name: 'quotes a phrase', uses: '"[^"]{3,}"' },
            { name: 'does not call Poe the killer', lacks: 'Poe (was|is) (crazy|mad|insane)|Poe kill', flags: 'i' },
            { name: 'present tense, not "said"', lacks: '\\bsaid\\b', flags: 'i' },
          ],
          hints: [
            'Claim: the narrator wants us to think he is sane, and Poe turns his own words against him.',
            'Quote the question "why will you say that I am mad?" or the eye "with a film over it," then say what it reveals.',
            'So what: why tell a murder from inside the murderer’s head? What does it let us feel?',
          ],
          solution: lines(
            'In "The Tell-Tale Heart," Poe lets the narrator argue for his own sanity and lose the argument with every sentence.',
            'The narrator opens by asking "why will you say that I am mad?" before anyone has accused him, which shows a mind already on trial.',
            'He offers his calm planning as proof, yet his only motive is an eye "with a film over it," a reason no sane person would accept.',
            'Poe makes the dashes and repetitions of his speech sound more frantic as he claims to be calm.',
            'By telling the story from inside this mind, Poe makes the reader feel how guilt can grow louder than reason.',
          ),
          review: 'A strong paragraph keeps narrator and author apart (the narrator claims, Poe shows), quotes at least one short exact phrase and explains what it reveals, points to a contradiction between his words and his actions, and ends with why the inside view matters.',
          after: 'Narrator and author, kept apart in every sentence. That one habit lifts an essay a full grade.',
        },
      },
      {
        note: {
          prompt: 'List the clues that a narrator cannot be trusted, in your own words, and one narrator from your own reading or viewing who fits.',
          example: 'Clues: protests too much, actions don’t match words. Example: the narrator of a movie who hides a twist.',
        },
      },
      { say: `This is a life skill, too. Every review, every testimonial, every account of an argument has a narrator. Ask what the teller doesn't see.` },
    ],
    recap: [
      'The narrator is not the author: the narrator claims, the author shows.',
      'An unreliable narrator’s own words and actions contradict what he says about himself.',
      'Look for protesting too much, strange detail, gaps and how others react to the teller.',
      'Unreliable is not always lying: a narrator may be young, blind to himself or hiding feelings.',
    ],
    words: [
      { term: 'narrator', means: 'The voice that tells a story; not the same as the author.' },
      { term: 'first-person narration', means: 'A story told by a character who says "I."' },
      { term: 'unreliable narrator', means: 'A narrator whose account the reader learns not to fully trust.' },
      { term: 'point of view', means: 'The position from which a story is told, and what that teller can know.' },
    ],
    homework: {
      deed: 'Read "The Tell-Tale Heart" whole and list five clues against its narrator',
      how: lines(
        '1. Read the whole story free at Project Gutenberg (link below; search “Tell-Tale Heart”) or in any library collection. It takes about fifteen minutes.',
        '2. As you read, mark every place where his words and his actions disagree.',
        '3. List five clues, each with a short exact quotation and the page or paragraph.',
        '4. Write one sentence: what is the narrator hiding from himself?',
      ),
      link: 'https://www.gutenberg.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'eng302-9',
    title: 'Grading Your Own Analysis',
    minutes: 14,
    goals: [
      'Spot the six mistakes that sink a literary analysis',
      'Check a paragraph against a short rubric before handing it in',
      'Revise a weak paragraph into a strong one',
    ],
    steps: [
      {
        say: `Last lesson of practice. You can write an analysis paragraph now. Today you learn to grade one, starting with your own.`,
        board: {
          title: 'ENG 302 · Lesson 9: Grading Your Own Analysis',
          lines: [
            'Six mistakes graders see every week',
            'A five-line rubric you can carry anywhere',
            'Revise: one weak paragraph made strong',
            'Read it aloud before anyone else does',
          ],
        },
      },
      {
        say: `First the mistakes. I've graded thousands of essays, and nearly every weak one makes at least one of these.`,
        board: {
          title: 'Six mistakes',
          lines: [
            '1. Plot summary in place of analysis',
            '2. A claim no one could disagree with',
            '3. A dropped quotation: no lead-in, no comment',
            '4. "This quote shows" · 5. Past tense for the book',
            '6. Reading in what is not there',
          ],
        },
      },
      { say: `Number six needs a word. You may read boldly, but every claim has to point to words on the page. "Maybe the poet was sad that day" points to nothing.` },
      {
        check: {
          ask: '"In the poem, the speaker talks about death coming in a carriage." What is wrong with this as a claim?',
          replies: [
            'It is summary; no one could disagree with it',
            'It is too long',
            'It quotes too much',
          ],
          right: 0,
          why: 'It only reports what happens. A claim argues what it means: "Dickinson makes death a polite gentleman, so dying feels like being courted, not taken."',
        },
      },
      {
        say: `Our practice poem is Emily Dickinson's. It begins with death as a courteous driver.`,
        board: {
          title: 'Dickinson, about 1863',
          lines: [
            '"Because I could not stop for Death –',
            'He kindly stopped for me –"',
            'Death has manners: "kindly"',
            'The dashes: pauses, hesitation, breath',
          ],
        },
      },
      { say: `"Kindly" is the word to zoom in on. Death is usually the thief or the reaper. Here he is a gentleman caller who offers her a ride.` },
      {
        say: `Now the rubric. Five questions. Ask them of every paragraph before it leaves your hands.`,
        board: {
          title: 'The five-question rubric',
          lines: [
            'Claim: could a reasonable reader disagree?',
            'Evidence: is a short quote woven into my sentence?',
            'Analysis: did I zoom in on a word, and say why?',
            'Voice: present tense? no "this quote shows"?',
            'So what: does the last line say why it matters?',
          ],
        },
      },
      { say: `Here's a weak paragraph. "Dickinson wrote about death. She said 'He kindly stopped for me.' This quote shows death is nice. It is a good poem."` },
      { say: `Run the rubric. The claim is a fact. The quote is dropped in. "This quote shows." Past tense. No so what. It fails all five, and it can be fixed.` },
      {
        check: {
          ask: 'Which sentence best weaves in a quotation?',
          replies: [
            'He kindly stopped for me. This shows death is polite.',
            'Dickinson’s Death "kindly stopped," arriving like a suitor rather than a thief.',
            'Here is a quote: "He kindly stopped for me."',
          ],
          right: 1,
          why: 'The quotation sits inside the writer’s own sentence and is commented on at once. The others drop it in alone or announce it.',
        },
      },
      { say: `Last habit: read it aloud. Your ear catches what your eye skips, a clumsy sentence, a missing word, a claim that sounds unsure.` },
      { pause: PAUSE },
      { say: `Now revise the weak paragraph. Pass all five questions of the rubric.` },
      {
        code: {
          kind: 'write',
          title: 'Revise the Dickinson Paragraph',
          prompt: 'Rewrite the weak paragraph in the starter as a strong one of 4 to 6 sentences. Make an arguable claim, weave in "kindly," zoom in on what that word does, stay in the present tense, and end with a so what.',
          starter: 'Dickinson wrote about death. She said "He kindly stopped for me." This quote shows death is nice. It is a good poem.',
          tests: [
            { name: '4 to 6 sentences', sentences: [4, 6] },
            { name: 'weaves in "kindly"', uses: '"kindly', flags: 'i' },
            { name: 'no "this quote shows"', lacks: 'this quote shows', flags: 'i' },
            { name: 'present tense: no "wrote" or "said"', lacks: '\\b(wrote|said)\\b', flags: 'i' },
            { name: 'no empty praise like "a good poem"', lacks: 'good poem|great poem|nice poem', flags: 'i' },
            { name: 'ends with why it matters', uses: '\\b(suggests|reveals|asks us|makes (us|the reader)|so that|which means)\\b', flags: 'i' },
          ],
          hints: [
            'Claim: what does Dickinson do to our usual picture of death? Someone could disagree with that.',
            'Weave "kindly" into a sentence of your own, then say what a kind, polite Death changes about dying.',
            'Finish with a so what: what does the poem suggest about how we might face death?',
          ],
          solution: lines(
            'Dickinson turns Death from a thief into a gentleman caller.',
            'The speaker could not stop, so Death "kindly stopped" for her, as if he were offering a ride rather than taking a life.',
            'The word "kindly" gives Death manners, and the dashes slow the lines down like a calm carriage ride.',
            'This politeness is unsettling, because the speaker climbs in without fear.',
            'The poem suggests that death may come not as violence but as a quiet invitation we hardly notice accepting.',
          ),
          review: 'A strong revision replaces the fact with an arguable claim, weaves "kindly" into the writer’s own sentence and explains what the word does, stays in the present tense, drops the empty praise, and ends by saying what the poem suggests.',
          after: 'Same poem, same quote, a different grade. That is what revision is: the rubric, applied honestly.',
        },
      },
      {
        explain: {
          ask: 'Explain the difference between summary and analysis, using the Dickinson poem as your example.',
          look: ['summary', 'analysis', 'claim', 'kindly', 'means'],
          model: 'Summary says what happens: Death stops in a carriage and picks the speaker up. Analysis argues what it means and why: by calling Death "kindly," Dickinson makes dying feel like a polite invitation instead of a theft, which changes how we feel about it.',
        },
      },
      { say: `Homework: take your sonnet page from lesson 6, write it up as a paragraph, and grade it with the rubric. Then fix what fails.` },
      { say: `That ends practice. Next unit, we leave the classroom and see who gets paid to read this closely, and what they write.` },
    ],
    recap: [
      'The six mistakes: summary, an obvious claim, a dropped quote, "this quote shows," past tense, reading in.',
      'Run the five-question rubric: claim, evidence, analysis, voice, so what.',
      'Weave every quotation into your own sentence and comment on it at once.',
      'Read your paragraph aloud before anyone else reads it.',
    ],
    words: [
      { term: 'rubric', means: 'A short list of standards a piece of work is judged against.' },
      { term: 'dropped quotation', means: 'A quote set in alone, with no lead-in and no comment.' },
      { term: 'revision', means: 'Re-seeing and rebuilding a draft, not only fixing its typos.' },
      { term: 'over-reading', means: 'Claiming a meaning the words on the page cannot support.' },
    ],
    homework: {
      deed: 'Write up my sonnet paragraph, grade it with the rubric, revise it',
      how: lines(
        '1. Take the sonnet you marked for lesson 6.',
        '2. Write one analysis paragraph about its turn: claim, woven quotation, close look at a word, so what.',
        '3. Grade it against the five questions. Write yes or no beside each.',
        '4. Revise every "no." Then read the new version aloud.',
        '5. Keep both versions; the difference is your proof of progress.',
      ),
    },
  },

  // ═══════════════════════════════════════════════ Unit 3 · On the Job
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'eng302-10',
    title: 'Leading a Book Discussion',
    minutes: 13,
    goals: [
      'Write open discussion questions anchored in the text',
      'Plan a one-hour book club in three movements',
      'Send a clear email to the person who asked you to lead it',
    ],
    steps: [
      {
        say: `Unit three: on the job. Who is paid, or asked, to read the way you now read? Librarians, teachers, editors, booksellers, critics. Today, a librarian.`,
        board: {
          title: 'ENG 302 · Lesson 10: Leading a Book Discussion',
          lines: [
            'The case: a library book club needs a leader',
            'The book: Frankenstein, by Mary Shelley (1818)',
            'Open questions, anchored in the text',
            'The deliverable: an email with your plan',
          ],
        },
      },
      { say: `Here's the request. The adult services librarian at your branch writes: "Our October group reads Frankenstein.` },
      { say: `Could you lead it? Send me your questions by Friday."` },
      { say: `Libraries in the U.S. run thousands of these groups, and many are led by volunteers. Doing it well is a real skill, and it looks good on a résumé.` },
      {
        say: `The heart of it is the question. A closed question has one answer. An open question has many good ones, and the group needs the book to answer it.`,
        board: {
          title: 'Closed vs open questions',
          lines: [
            'Closed: "Where does Victor build the creature?"',
            'Open: "Who is the real monster: Victor or the creature?"',
            'Too vague: "Did you like it?"',
            'Best: open AND sends readers back to the page',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best question for a book club?',
          replies: [
            'What year was Frankenstein published?',
            'The creature says "misery made me a fiend." Do you believe him? Why?',
            'Did everyone finish the book?',
          ],
          right: 1,
          why: 'It quotes the text, invites disagreement, and asks for reasons. The first has one answer and ends the talk; the third is housekeeping.',
        },
      },
      { say: `That quote is real. The creature tells Victor: "I was benevolent and good; misery made me a fiend." It's the novel's great argument in ten words.` },
      {
        say: `Plan the hour in three movements, the way a good teacher plans a class.`,
        board: {
          title: 'One hour, three movements',
          lines: [
            '1. Warm-up (10 min): first reactions, easy entry',
            '2. Close look (30 min): one passage, read aloud',
            '3. Big question (15 min): what it says about us',
            'Close (5 min): one line each to take home',
          ],
        },
      },
      { say: `For the close look, choose a passage short enough to read aloud in two minutes. Give the page or chapter number. Editions differ, so name yours too.` },
      { say: `Your job in the room is not to lecture. Ask, then wait. Count to seven in your head before you rescue a silence. Someone always speaks.` },
      {
        check: {
          ask: 'Two members start arguing about whether Victor deserves blame. What should a good leader do?',
          replies: [
            'Stop the argument and give the correct answer',
            'Ask each to point to a passage, then invite others in',
            'Change the subject to keep the peace',
          ],
          right: 1,
          why: 'Disagreement is the sign of a good question. Sending both back to the text keeps it fair and brings the quieter people in.',
        },
      },
      {
        say: `Then write it up. A librarian has a dozen programs to run. Make her job easy.`,
        board: {
          title: 'The email',
          lines: [
            'Subject line that says what it is',
            'Yes, I\'ll lead it, and the date',
            'Three questions, numbered, with chapters',
            'One thing you need from her (copies? a room?)',
          ],
        },
      },
      { pause: PAUSE },
      { say: `Write that email now. Three open questions, each anchored in the book, and one thing you need from the library.` },
      {
        code: {
          kind: 'write',
          title: 'The Book Club Email',
          prompt: 'Write the email to the librarian (80 to 180 words). Start with "Subject:" on its own line. Say yes and name October. Give three numbered open questions about Frankenstein, at least one quoting the book and at least one naming a chapter. End with one thing you need from her.',
          starter: 'hey, sure I can do it. Did you like it? What happens at the end?',
          tests: [
            { name: '80 to 180 words', words: [80, 180] },
            { name: 'starts with a subject line', uses: '^Subject:', flags: 'i' },
            { name: 'names October', uses: 'October' },
            { name: 'three numbered questions', count: '^\\s*[1-3][.)]', min: 3, flags: 'm' },
            { name: 'at least three questions asked', count: '\\?', min: 3 },
            { name: 'quotes the book', uses: '"[^"]{4,}"' },
            { name: 'names a chapter', uses: '\\bchapters? \\d+|\\bch\\. ?\\d+', flags: 'i' },
            { name: 'no "did you like it"', lacks: 'did you like it', flags: 'i' },
          ],
          hints: [
            'Open: "Subject: October book club, Frankenstein questions." Then say yes in one sentence.',
            'Number three questions. Make each open: "Who is the real monster?" Quote "misery made me a fiend" in one.',
            'Give a chapter for the close-look passage, then ask for what you need: large-print copies, a whiteboard, the room at 6.',
          ],
          solution: lines(
            'Subject: October book club, Frankenstein questions',
            '',
            'Hi Dana,',
            '',
            'Yes, I would be glad to lead the October meeting. Here are my three questions:',
            '1. The creature tells Victor, "I was benevolent and good; misery made me a fiend." Do you believe him, and why?',
            '2. In chapter 5, Victor runs from what he has made. Was that the moment things went wrong?',
            '3. Who is the real monster in this book, and has your answer changed since you started reading?',
            '',
            'For the close look, we will read the opening of chapter 5 aloud. Could you have the whiteboard in the room that evening?',
            '',
            'Thanks,',
            'Sam',
          ),
          review: 'A strong email has a clear subject, says yes and names the month, lists three numbered open questions that send readers back to the book (one quoting it, one naming a chapter), and makes one specific request. It is short and easy to act on.',
          after: 'That is an email a librarian would forward to her whole team as the model. Clear, kind, done.',
        },
      },
      {
        note: {
          prompt: 'Write the difference between a closed and an open question, and one open question you would ask about a book you love.',
          example: 'Closed has one answer. Open has many and needs the book. Mine: "Is Gatsby’s dream brave or foolish?"',
        },
      },
      { say: `Homework is real: find your local library's book clubs, and write three open questions about a book on their list, or a book you're reading.` },
    ],
    recap: [
      'An open question has many good answers and sends readers back to the page.',
      'Plan a discussion in movements: warm-up, a close look at one passage, a big question, a close.',
      'Lead by asking and waiting, not lecturing. Send a disagreement back to the text.',
      'Make the organizer’s job easy: a clear subject, the date, numbered questions, one request.',
    ],
    words: [
      { term: 'open question', means: 'A question with more than one good answer, which needs reasons from the text.' },
      { term: 'closed question', means: 'A question with one correct, factual answer.' },
      { term: 'facilitator', means: 'The person who guides a discussion without dominating it.' },
      { term: 'edition', means: 'One particular printing of a book; page numbers differ between editions.' },
    ],
    homework: {
      deed: 'Write three open discussion questions for a real book club',
      how: lines(
        '1. Look up your public library’s book clubs on its website or ask at the desk. Many list the next book.',
        '2. Pick that book, or one you are reading now.',
        '3. Write three open questions: one quoting the book, one naming a chapter, one big question about people.',
        '4. Test each: could two smart readers answer it differently, with reasons from the text?',
        '5. If you like, go to the meeting and offer one question. Write down how the room answered.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'eng302-11',
    title: 'Explaining a Classic to a Student',
    minutes: 13,
    goals: [
      'Explain a difficult passage in words a ninth grader understands',
      'Guide a student to their own claim without writing it for them',
      'Know the reading standard schools grade against',
    ],
    steps: [
      {
        say: `Today's case: tutoring. A learning center hires you after school. Your first student is fourteen, and her essay on a Shakespeare sonnet is due Monday.`,
        board: {
          title: 'ENG 302 · Lesson 11: Explaining a Classic',
          lines: [
            'The case: a 9th grader, Sonnet 18, an essay due',
            'Plain words first, terms second',
            'Questions, not answers: her claim, not yours',
            'The standard: cite strong textual evidence',
          ],
        },
      },
      { say: `Tutoring and teaching are real paid work for English majors.` },
      { say: `So is writing study guides and training materials. The skill is the same: make hard things clear.` },
      {
        say: `Her sonnet is 18, the most famous of them all. Here's how it opens.`,
        board: {
          title: 'Sonnet 18',
          lines: [
            '"Shall I compare thee to a summer\'s day?',
            'Thou art more lovely and more temperate:"',
            'temperate = mild, calm, never too much',
            'Couplet: "So long as men can breathe or eyes can see,',
            'So long lives this, and this gives life to thee."',
          ],
        },
      },
      { say: `To you, after lesson 6, this is easy. To her it's a wall.` },
      { say: `"Thou art" and "temperate" stop her cold. So start with plain words, and add the terms later.` },
      { say: `Plain words: "Should I say you're like a summer day? You're nicer than that.` },
      { say: `Summer is sometimes too hot, and it ends. You won't, because this poem keeps you alive."` },
      {
        check: {
          ask: 'Your student asks, "What does the ending mean?" What is the best first reply?',
          replies: [
            'It means the poem makes her immortal. Write that down.',
            'What is "this" in "this gives life to thee"? Look at the line again.',
            'It is a heroic couplet in iambic pentameter.',
          ],
          right: 1,
          why: 'A question that points at one word lets her find it: "this" is the poem. Telling her takes the discovery away, and terms without meaning don’t help.',
        },
      },
      {
        say: `That's the core method of good tutoring. Ask, point, wait. Here are the moves.`,
        board: {
          title: 'Tutoring moves',
          lines: [
            'Read it aloud together, slowly',
            'Paraphrase one sentence at a time (lesson 7)',
            'Point at a word: "What does this one do?"',
            'Her claim, in her words, then her evidence',
          ],
        },
      },
      { say: `Now the ethics, and they are firm. You never write her essay, or a paragraph of it.` },
      { say: `That's academic dishonesty, for her and for you, and most centers will fire you for it.` },
      {
        check: {
          ask: 'The night before it is due, she asks you to "just write the intro, I\'ll change some words." What do you do?',
          replies: [
            'Write it this once, since she is stressed',
            'Say no kindly, and help her write the first sentence herself',
            'Send her a paragraph from the internet',
          ],
          right: 1,
          why: 'Writing it for her is cheating, and so is passing off someone else’s words. You can still help: ask what she wants to argue, and let her say it aloud, then write it.',
        },
      },
      {
        say: `Schools grade against standards. Most U.S. states use or adapt the Common Core, whose first reading standard asks students to cite textual evidence.`,
        board: {
          title: 'What her teacher is grading',
          lines: [
            'Cite strong, thorough textual evidence',
            'Support what the text says AND what it implies',
            'Grades 9–10, Reading Literature, standard 1',
            'In plain words: a claim, proved with quotes',
          ],
        },
      },
      { say: `Check your state's standards; many have renamed or revised them.` },
      { say: `But the core is the same everywhere: a claim, and quotes that prove it. You already know how.` },
      { pause: PAUSE },
      { say: `Practice. Write what you'd say to her about the couplet: plain words, one guiding question, and no essay sentences of your own for her to copy.` },
      {
        code: {
          kind: 'write',
          title: 'The Couplet for a Ninth Grader',
          prompt: 'Write what you would say to a 14-year-old about the couplet of Sonnet 18 (60 to 140 words). Explain it in plain everyday words, define "thee," and end with one open question that helps her form her own claim. Avoid jargon: no "iambic," "pentameter" or "volta."',
          starter: 'The heroic couplet in iambic pentameter resolves the volta by asserting the immortality of art.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'no jargon', lacks: '\\b(iambic|pentameter|volta|heroic couplet)\\b', flags: 'i' },
            { name: 'defines "thee"', uses: 'thee[^.]{0,40}\\byou\\b|\\byou\\b[^.]{0,40}thee', flags: 'i' },
            { name: 'says "this" is the poem', uses: '\\bthis\\b[^.]{0,60}\\bpoem\\b|\\bpoem\\b[^.]{0,60}\\bthis\\b', flags: 'i' },
            { name: 'ends with a question', uses: '\\?\\s*$' },
          ],
          hints: [
            'Start with what "thee" means (you), and read the two lines in everyday words.',
            'Point out what "this" refers to: the poem itself. As long as people read it, the person stays alive in it.',
            'End with a question she can answer in her essay: is that a loving promise, or a boast about the poet’s own skill?',
          ],
          solution: lines(
            '"Thee" just means "you." So the last two lines say: as long as people are alive to breathe and read, this poem will live, and the poem keeps you alive too.',
            'The tricky word is "this." It is the poem itself. Summer days end, but a poem can be read again in four hundred years, and here we are, reading it.',
            'So here is your question to answer in your essay: is the ending mostly a loving promise to the person, or is the poet bragging about his own writing?',
          ),
          review: 'A strong explanation uses everyday words a ninth grader understands, defines "thee," makes clear that "this" is the poem, avoids jargon, and ends with an open question that helps the student build her own claim rather than handing her one.',
          after: 'She can answer that question in her own words, and her claim will be hers. That is good teaching.',
        },
      },
      {
        explain: {
          ask: 'Explain why a tutor should ask questions instead of giving the answer, and where the line is that a tutor must not cross.',
          look: ['question', 'her own', 'claim', 'write', 'cheating'],
          model: 'Questions let the student find the meaning herself, so she understands it and can defend her own claim in the essay. A tutor may explain words, ask questions and react to her ideas, but must never write any of her essay for her. That would be cheating, for both of them.',
        },
      },
      { say: `Homework: explain a poem or a passage you love to one real person, in plain words, and ask them one open question about it. Write down what they said.` },
    ],
    recap: [
      'Explain in plain words first; add the technical terms only once the meaning is clear.',
      'Tutor by asking, pointing at a word and waiting, so the claim is the student’s own.',
      'Never write any part of a student’s essay: it is academic dishonesty for both of you.',
      'Schools grade reading by evidence: a claim proved with quotes. Check your state’s standards.',
    ],
    words: [
      { term: 'temperate', means: 'Mild and moderate, never too much; Sonnet 18 says the beloved is more so than summer.' },
      { term: 'academic integrity', means: 'Honesty in schoolwork: your own words and ideas, and credit for anyone else’s.' },
      { term: 'textual evidence', means: 'Words from the text itself, quoted or pointed to, that support a claim.' },
      { term: 'scaffolding', means: 'Support a teacher gives step by step, then takes away as the learner grows.' },
    ],
    homework: {
      deed: 'Explain a poem in plain words to one real person, and note their answer',
      how: lines(
        '1. Pick a short poem or passage you love: Sonnet 18, the Frost or the Dickinson from this class work well.',
        '2. Find a willing friend, sibling or parent. Read it aloud together.',
        '3. Explain it in plain words, one sentence at a time, and define any old words.',
        '4. Ask one open question about it, then wait. Do not answer it for them.',
        '5. Write down what they said, and one thing you would explain differently next time.',
      ),
      link: 'https://www.poetryfoundation.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'eng302-12',
    title: 'The Staff Pick: Selling a Classic',
    minutes: 12,
    goals: [
      'Write a short recommendation that makes a stranger pick up a classic',
      'Hook a reader without giving away the ending',
      'Tell honest enthusiasm from empty hype',
    ],
    steps: [
      {
        say: `Today you work in a bookstore. The manager is building a "Classics for Right Now" table and wants a card on the shelf under each book.`,
        board: {
          title: 'ENG 302 · Lesson 12: The Staff Pick',
          lines: [
            'The case: an independent bookstore\'s classics table',
            'The deliverable: a shelf-talker, 40 to 70 words',
            'Hook, no spoilers, a reason to care today',
            'The same craft: blurbs, reviews, newsletters',
          ],
        },
      },
      { say: `A shelf-talker is the little handwritten card that says why a bookseller loved a book.` },
      { say: `Booksellers say a good one moves real copies. It's literary criticism in fifty words.` },
      { say: `The same skill writes a newsletter review, a library display sign, a book's back-cover copy and, for that matter, a product description.` },
      { say: `Short, honest, specific.` },
      {
        say: `Your book is The Great Gatsby, published in 1925, now in the public domain in the U.S. Most customers think they know it. They read it at fifteen.`,
        board: {
          title: 'What makes a good shelf-talker',
          lines: [
            'A hook in the first five words',
            'One specific detail, not "a timeless classic"',
            'Why it matters NOW',
            'No spoilers · your name at the bottom',
          ],
        },
      },
      { say: `"A timeless classic about the American Dream" sells nothing. Everyone says it. One specific detail, the green light across the bay, sells it.` },
      {
        check: {
          ask: 'Which opening makes the best shelf-talker for Gatsby?',
          replies: [
            'A timeless masterpiece everyone should read.',
            'A man throws parties for hundreds of strangers, hoping one person will come.',
            'Gatsby is shot at the end by a grieving husband.',
          ],
          right: 1,
          why: 'It is specific, strange and makes you ask why. The first is empty praise, and the third gives away the ending to a customer who has not read it.',
        },
      },
      {
        say: `Spoilers are the cardinal sin. A classic still has first-time readers. Never give away a death, a twist or the last chapter.`,
        board: {
          title: 'No spoilers',
          lines: [
            'Set up the situation, not the outcome',
            'Ask the question the book answers',
            'Never: who dies, who ends with whom, the twist',
            'Test: would a first-time reader feel robbed?',
          ],
        },
      },
      { say: `Then honesty. If a book is slow at first, say so, and say why it's worth it.` },
      { say: `"The first chapter is quiet. By chapter three you won't sleep." That earns trust.` },
      {
        check: {
          ask: 'Why is "the best book ever written" a weak line?',
          replies: [
            'It is too long',
            'It is hype: unprovable, and every card says something like it',
            'It names the author',
          ],
          right: 1,
          why: 'Hype tells the reader nothing about the book. A specific detail and an honest reason to care persuade, because the reader can picture them.',
        },
      },
      {
        say: `The "why now" can be simple. Gatsby is about reinventing yourself, wealth on display, and wanting what you can't have. Sound familiar on your phone?`,
        board: {
          title: 'Why Gatsby now?',
          lines: [
            'Reinventing yourself: a new name, a new past',
            'Wealth on display, for an audience',
            'Wanting what you can\'t have',
            'One line on the card is enough',
          ],
        },
      },
      { say: `Sign it. "Recommended by Sam." People trust a person, not a store.` },
      { pause: PAUSE },
      { say: `Write the card. Gatsby, forty to seventy words, a hook, one specific detail, a reason to read it now, no spoilers, and your name.` },
      {
        code: {
          kind: 'write',
          title: 'A Shelf-Talker for Gatsby',
          prompt: 'Write a shelf-talker for The Great Gatsby: 40 to 70 words, with one specific detail from the book, a reason it matters now, and your name on the last line after a dash. No spoilers and no empty hype.',
          starter: 'A timeless classic! The best book ever written. Gatsby gets shot at the end, but it is still a masterpiece.',
          tests: [
            { name: '40 to 70 words', words: [40, 70] },
            { name: 'no spoilers', lacks: '\\b(shot|shoots|dies|died|death|killed|kills|murder|funeral|ending is)\\b', flags: 'i' },
            { name: 'no empty hype', lacks: 'timeless|masterpiece|best book|must[- ]read|classic!', flags: 'i' },
            { name: 'one specific detail', uses: 'green light|parties|party|West Egg|East Egg|Long Island|Daisy|Nick', flags: 'i' },
            { name: 'why it matters now', uses: '\\b(now|today|your phone|feed|still)\\b', flags: 'i' },
            { name: 'signed with your name', uses: '\n\\s*[—–-]\\s*\\w+' },
          ],
          hints: [
            'Open with a hook: a strange, specific situation from the first half of the book.',
            'Add why it matters now: wealth on show, reinventing yourself, wanting what you can’t have.',
            'Check every word for spoilers, then sign it on its own line: "— Sam."',
          ],
          solution: lines(
            'A man throws enormous parties for hundreds of strangers, hoping one woman across the bay will walk in. Fitzgerald’s short novel is about reinventing yourself and showing off a life you want people to believe, which still sounds like every feed on your phone. Read it again; it is not the book you remember.',
            '— Sam',
          ),
          review: 'A strong shelf-talker opens with a specific, intriguing situation, gives one real detail from the book, says honestly why it matters to a reader today, avoids hype and spoilers entirely, and is signed by a person.',
          after: 'I would buy that copy. Specific, honest, and nothing ruined. That is the whole craft of a recommendation.',
        },
      },
      {
        note: {
          prompt: 'Write the four rules of a good shelf-talker in your own words, and one book you would write one for.',
          example: 'Hook, one specific detail, why now, no spoilers. I would write one for Frankenstein.',
        },
      },
      { say: `Homework is a real card: write a shelf-talker for a classic you've read, and post it or show it to someone who hasn't read the book.` },
    ],
    recap: [
      'A shelf-talker is literary criticism in fifty words: a hook, one detail, a reason to read it now.',
      'Never spoil a classic: set up the situation, not the outcome.',
      'Specific detail persuades; hype like "timeless masterpiece" tells the reader nothing.',
      'Be honest about a slow start and sign it: readers trust a person.',
    ],
    words: [
      { term: 'shelf-talker', means: 'A short card on a bookstore shelf that recommends a book in a bookseller’s own words.' },
      { term: 'spoiler', means: 'A detail that gives away a plot’s twist or ending to someone who has not read it.' },
      { term: 'blurb', means: 'A short promotional description or quotation on a book’s cover.' },
      { term: 'public domain', means: 'Works whose copyright has expired, free for anyone to copy and share.' },
    ],
    homework: {
      deed: 'Write a real shelf-talker for a classic and share it with a non-reader',
      how: lines(
        '1. Pick a classic you have read: from this class, or any book over fifty years old.',
        '2. Write 40 to 70 words: a hook, one specific detail, why it matters now, your name.',
        '3. Check every word for spoilers.',
        '4. Show it to someone who has not read the book, or post it on a reading site like your library’s or StoryGraph.',
        '5. Ask them: would you pick it up? Write down their answer.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'eng302-13',
    title: 'Getting the Words Right: The Program Note',
    minutes: 13,
    goals: [
      'Check a famous quotation against a reliable edition',
      'Cite a play by act, scene and line, and say which edition',
      'Write a short program note for a theater audience',
    ],
    steps: [
      {
        say: `Last case of the unit. A community theater is staging Romeo and Juliet. The director wants a short program note: what should the audience listen for?`,
        board: {
          title: 'ENG 302 · Lesson 13: The Program Note',
          lines: [
            'The case: a theater program, 100 to 170 words',
            'The job: help an audience hear the play',
            'The standard: every quote checked, every cite right',
            'Theaters call this person a dramaturg',
          ],
        },
      },
      { say: `A dramaturg is the theater's literary expert: researching the play, advising the director, writing for the program.` },
      { say: `Publishers and newsrooms have the same job: the fact-checker.` },
      { say: `Rule one of any professional writing about literature: check every quotation against a reliable edition.` },
      { say: `Memory is not a source, and neither is a poster.` },
      {
        say: `Here's why. The most famous line in the play is the most misunderstood.`,
        board: {
          title: '"Wherefore art thou Romeo?"',
          lines: [
            'wherefore = WHY, not where',
            'Juliet asks: why must you be a Montague?',
            'She is not looking for him at all',
            'Check the meaning, not only the spelling',
          ],
        },
      },
      {
        check: {
          ask: 'In "O Romeo, Romeo, wherefore art thou Romeo?" what is Juliet asking?',
          replies: [
            'Where Romeo is hiding',
            'Why he has to be Romeo, a Montague, her family’s enemy',
            'When he will return',
          ],
          right: 1,
          why: '"Wherefore" means "why." The next lines make it plain: she wishes he would deny his father and refuse his name. It is about the feud, not his location.',
        },
      },
      { say: `Then there are lines Shakespeare never wrote, quoted on mugs as his.` },
      { say: `Search any quote you plan to print in a reliable edition. If you can't find it, don't use it.` },
      {
        say: `Reliable free sources exist. Use them, and name your edition, because line numbers differ from one edition to the next.`,
        board: {
          title: 'Where to check',
          lines: [
            'Folger Shakespeare Library: free, searchable texts',
            'Project Gutenberg: free public-domain books',
            'Your library: print editions, databases',
            'Cite a play: (2.2.33) = act 2, scene 2, line 33',
          ],
        },
      },
      { say: `In MLA style you cite a play by act, scene and line, with periods: 2.2 is act two, scene two.` },
      { say: `Name the edition in your works cited, or in a program, in a line at the end.` },
      {
        check: {
          ask: 'Why should a citation of a Shakespeare line name its edition?',
          replies: [
            'Because line numbers can differ between editions',
            'Because Shakespeare’s words changed every year',
            'It doesn’t matter; any website is fine',
          ],
          right: 0,
          why: 'Editors divide and number lines differently, and a few words differ between early printings. Naming the edition lets anyone find your exact line.',
        },
      },
      {
        say: `Now the note itself. An audience reads it in the minute before the lights go down. Give them one thing to listen for.`,
        board: {
          title: 'The program note',
          lines: [
            'One idea to listen for, not a plot summary',
            'One short, checked quotation, cited',
            'Plain words: most of the audience isn\'t a scholar',
            'No spoilers for the few who don\'t know the ending',
          ],
        },
      },
      { say: `One idea, for example: listen for how fast it all happens. Romeo and Juliet meet, marry and die in a matter of days. Speed is the play's tragedy.` },
      { say: `Did that last sentence break my own rule?` },
      { say: `Not here. The Prologue calls them "star-crossed lovers" in line six and tells of their death two lines later. Shakespeare spoils it himself.` },
      { pause: PAUSE },
      { say: `Write the note. One idea, one checked quote with its act and scene, plain words, and no plot summary.` },
      {
        code: {
          kind: 'write',
          title: 'A Program Note for Romeo and Juliet',
          prompt: 'Write a program note of 100 to 170 words for a community production of Romeo and Juliet. Give the audience one thing to listen for, explain "wherefore" correctly, quote one short line with its act and scene in parentheses like (2.2), and end with a line naming the edition you checked it in.',
          starter: 'Romeo and Juliet is a famous love story by Shakespeare. Juliet asks where Romeo is. It has a sad ending. Enjoy the show!',
          tests: [
            { name: '100 to 170 words', words: [100, 170] },
            { name: 'explains "wherefore" as "why"', uses: 'wherefore[^.]{0,60}\\bwhy\\b', flags: 'i' },
            { name: 'does not say she asks where he is', lacks: 'asks where|where (Romeo|he) is', flags: 'i' },
            { name: 'a cite by act and scene', uses: '\\(\\d\\.\\d+(\\.\\d+)?\\)' },
            { name: 'one idea to listen for', uses: '\\blisten\\b', flags: 'i' },
            { name: 'names the edition', uses: '(Folger|edition|Gutenberg|Arden|Signet|Penguin|Oxford)', flags: 'i' },
          ],
          hints: [
            'Choose your one idea: how fast it all happens, or how names and the feud trap the lovers.',
            'Quote "wherefore art thou Romeo?" with (2.2), and say plainly that "wherefore" means "why."',
            'Tell them what to listen for, then add a last line: "Quotations checked in the Folger Shakespeare Library edition."',
          ],
          solution: lines(
            'Tonight, listen for names. Everyone knows the balcony line, "wherefore art thou Romeo?" (2.2), but "wherefore" means "why," not "where." Juliet is not looking for Romeo. She is asking why the boy she loves has to carry the name of her family’s enemy.',
            '',
            'Names are the trap of this play. The lovers can change their hearts in a single night, but they cannot change the feud their names belong to. Listen for how often the characters say a name like a weapon, and how often Juliet tries to set one down for good.',
            '',
            'Quotations checked in the Folger Shakespeare Library edition.',
          ),
          review: 'A strong program note gives one clear idea to listen for, corrects the common misreading of "wherefore," quotes a short line with its act and scene, speaks in plain words to a general audience rather than summarizing the plot, and names the edition its quotation was checked in.',
          after: 'The audience will hear that line differently tonight because of you. That is what a dramaturg is for.',
        },
      },
      {
        explain: {
          ask: 'Explain why a professional checks every quotation in a reliable edition before printing it. Use "wherefore" as your example.',
          look: ['edition', 'check', 'meaning', 'why', 'trust'],
          model: 'Memory and posters get quotes wrong, and some famous lines were never written by the author at all. Checking the edition makes sure the words are exact and the meaning is right: "wherefore" means why, not where, so a note that said Juliet was looking for Romeo would lose the audience’s trust.',
        },
      },
      { say: `Homework: fact-check one quotation you've seen credited to a famous writer. Find it in a reliable edition, or prove it isn't there.` },
    ],
    recap: [
      'Check every quotation against a reliable edition before you print it. Memory is not a source.',
      '"Wherefore" means "why": Juliet asks why Romeo must be a Montague, not where he is.',
      'Cite a play by act, scene and line (2.2.33), and name the edition, since line numbers differ.',
      'A program note gives an audience one thing to listen for, in plain words.',
    ],
    words: [
      { term: 'dramaturg', means: 'A theater’s literary adviser, who researches a play and writes for its program.' },
      { term: 'program note', means: 'A short essay in a theater program that helps an audience understand the show.' },
      { term: 'misattribution', means: 'Crediting a quotation to someone who never said or wrote it.' },
      { term: 'wherefore', means: 'An old word for "why."' },
    ],
    homework: {
      deed: 'Fact-check one famous literary quotation in a reliable edition',
      how: lines(
        '1. Find a quotation credited to Shakespeare, Austen, Twain or another classic writer: on a poster, a mug, or a social post.',
        '2. Search for it in a reliable free text: the Folger for Shakespeare (link below), Project Gutenberg for most others.',
        '3. If you find it, write it down exactly, with the work and the act, scene and line or the chapter.',
        '4. If you cannot, write down where you looked. It may be a misattribution.',
        '5. Write two sentences: was the quote right, and was its usual meaning right?',
      ),
      link: 'https://www.folger.edu/explore/shakespeares-works/',
    },
  },

  // ═══════════════════════════════════════════════ Unit 4 · Your Project
  // One project, four lessons: a short critical essay on one great work of his
  // choosing — planned, drafted, checked and improved, then finished and shown.
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'eng302-14',
    title: 'Your Project: Choose a Work, Find a Claim',
    minutes: 13,
    goals: [
      'Choose one great work you can read closely in two weeks',
      'Gather three passages and a working claim from a reading log',
      'Write a one-paragraph project proposal with a schedule',
    ],
    steps: [
      {
        say: `Unit four: your project. Over four lessons you'll write one short critical essay, about 800 words, on a great work you choose. And you'll publish it.`,
        board: {
          title: 'ENG 302 · Lesson 14: Your Project',
          lines: [
            'One essay, about 800 words, on one great work',
            '14 plan · 15 draft · 16 check and improve · 17 show',
            'Today: choose the work, keep a log, find a claim',
            'It ends in your portfolio, with your name on it',
          ],
        },
      },
      { say: `This is the piece of writing that proves what this class taught. A teacher, an editor, a grad school or an employer can read it and see how you think.` },
      {
        say: `First, choose well. A good choice meets four tests.`,
        board: {
          title: 'Choosing your work',
          lines: [
            'You can get it: library, or free in the public domain',
            'You can reread it: a poem, story, play or short novel',
            'It puzzles you: something you want to figure out',
            'It is not the one you already wrote about',
          ],
        },
      },
      { say: `Short is not shallow. A great essay on one sonnet beats a thin one on War and Peace. If it's a novel, plan to focus on two or three scenes.` },
      { say: `Use free and legal sources: Project Gutenberg, the Folger for Shakespeare, and the Poetry Foundation for poems.` },
      { say: `And your library card. Many libraries lend e-books free through apps like Libby. Ask at the desk.` },
      {
        check: {
          ask: 'Which is the strongest choice for a two-week, 800-word essay?',
          replies: [
            'All seven Harry Potter books',
            '"The Story of an Hour," which surprised you and that you can reread in ten minutes',
            'A book you have never opened, chosen because it is famous',
          ],
          right: 1,
          why: 'It is short enough to reread closely, it already puzzled you, and you can get it free. Seven books cannot be read closely in two weeks, and fame is not a reason.',
        },
      },
      {
        say: `Then read with a pencil. Keep a reading log: three columns, every time something catches you.`,
        board: {
          title: 'The reading log',
          lines: [
            'Where: page, chapter, line or act.scene.line',
            'The words: copied exactly',
            'Why it caught me: a question, not an answer',
            'Aim for ten entries; keep the best three',
          ],
        },
      },
      { say: `Look for patterns in your log. Three entries about the same image, the same word, the same silence? That pattern is where your claim is hiding.` },
      { say: `A working claim is a first guess you will test, not a vow. You may change it as you draft. That's not failure; that's how real critics work.` },
      {
        check: {
          ask: 'Which working claim is strongest?',
          replies: [
            'Frankenstein is a novel about a scientist.',
            'Frankenstein is a great book with many themes.',
            'Shelley makes Victor, not the creature, the one who refuses to take responsibility.',
          ],
          right: 2,
          why: 'It is arguable, specific and testable against passages. The first is a fact and the second is empty praise; neither could organize an essay.',
        },
      },
      {
        say: `Last, a proposal. Editors, teachers and grant committees all ask for one. Yours is a paragraph.`,
        board: {
          title: 'The proposal',
          lines: [
            'The work, its author, and where you got it',
            'Your working claim, in one sentence',
            'Your three passages, by location',
            'Your schedule: draft by ___, revise by ___, share by ___',
          ],
        },
      },
      { pause: PAUSE },
      { say: `Write your proposal now, at the writing desk. Use the work you'll really write about. If you haven't chosen yet, pick from this class's reading.` },
      {
        code: {
          kind: 'write',
          title: 'Your Project Proposal',
          prompt: 'Write a project proposal of 70 to 160 words: the work and its author, where you will read it, your working claim in one sentence, three passages by location (page, chapter, line or act and scene), and a schedule with three dates or days.',
          starter: 'I will write about a book. It is good and has themes.',
          tests: [
            { name: '70 to 160 words', words: [70, 160] },
            { name: 'states a working claim', uses: '\\b(claim|argue|argues|I will show)\\b', flags: 'i' },
            { name: 'three locations', count: '\\b(page|pages|chapter|chapters|line|lines|act|stanza|paragraph)\\b|\\b\\d\\.\\d', min: 3, flags: 'i' },
            { name: 'a source to read it in', uses: 'Gutenberg|Folger|library|Poetry Foundation|edition|copy', flags: 'i' },
            { name: 'a schedule with three dates or days', count: '\\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December|day \\d+|week \\d+)\\b', min: 3, flags: 'i' },
            { name: 'no empty "has themes"', lacks: 'has (many )?themes|is good', flags: 'i' },
          ],
          hints: [
            'Name the work and author, then where you will read it: "the Project Gutenberg edition" or "my library’s copy."',
            'Write the claim as "I will argue that..." Make it something a reader could dispute.',
            'List three passages with locations, then three dates: draft by, revise by, share by.',
          ],
          solution: lines(
            'I will write about Kate Chopin’s "The Story of an Hour," which I will read in my library’s anthology.',
            'I will argue that Chopin uses the open window to show that Louise Mallard’s joy is real, not a symptom of shock.',
            'My three passages are the armchair facing the window in paragraph 4, the "Free! Body and soul free!" line in paragraph 16, and the last line about the "joy that kills" in paragraph 23.',
            'I will finish my draft by Monday, revise it by Thursday, and share it with my book club on Saturday.',
          ),
          review: 'A strong proposal names the work, the author and a real way to read it, states an arguable working claim in one sentence, lists three specific passages by location, and commits to a schedule with real dates.',
          after: 'That is a plan someone could hold you to. Now hold yourself to it.',
        },
      },
      {
        note: {
          prompt: 'Copy your working claim into your notebook, and under it the one passage you think proves it best.',
          example: 'Claim: Chopin’s open window shows Louise’s joy is real. Best passage: "Free! Body and soul free!"',
        },
      },
      { say: `Homework is the real first step. Get the work, read it with a pencil, and fill your log. Ten entries, three chosen.` },
    ],
    recap: [
      'Choose a work you can get, reread and are puzzled by; short is not shallow.',
      'Keep a reading log: where, the exact words, and the question it raised.',
      'A working claim is a testable first guess, arguable and specific.',
      'A proposal names the work, the claim, three passages and a schedule.',
    ],
    words: [
      { term: 'reading log', means: 'A running record of passages that caught you: where, the words, and why.' },
      { term: 'working claim', means: 'A first, testable version of an essay’s main argument.' },
      { term: 'proposal', means: 'A short plan that says what you will make, why, and by when.' },
      { term: 'critical essay', means: 'An essay that argues a claim about how a work makes its meaning.' },
    ],
    homework: {
      deed: 'Project step 1: get my work, log ten passages, write my proposal',
      how: lines(
        '1. Get your chosen work: Project Gutenberg (link below), the Folger, the Poetry Foundation or your library.',
        '2. Read it once straight through for pleasure.',
        '3. Read it again with a pencil, and log ten passages: where, the exact words, the question it raises.',
        '4. Circle the three that fit together. Write your working claim.',
        '5. Write your proposal with three real dates, and put them in your calendar.',
      ),
      link: 'https://www.gutenberg.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'eng302-15',
    title: 'Your Project: The Draft',
    minutes: 14,
    goals: [
      'Lay out a short critical essay: introduction, three body paragraphs, conclusion',
      'Write an introduction with a hook, context and a thesis',
      'Cite quotations correctly in MLA style',
    ],
    steps: [
      {
        say: `Today you draft. A draft's only job is to exist. You'll make it good in lesson 16. Give yourself permission to write a rough one.`,
        board: {
          title: 'ENG 302 · Lesson 15: The Draft',
          lines: [
            'A draft only has to exist',
            'The shape: intro · three body paragraphs · conclusion',
            'Each body paragraph: the lesson 5 paragraph',
            'Quotes cited, MLA style',
          ],
        },
      },
      { say: `You already know the hardest part. Every body paragraph is the analysis paragraph from lesson 5: claim, woven quote, close look, so what.` },
      {
        say: `Here is the whole shape of an 800-word essay.`,
        board: {
          title: 'The shape of the essay',
          lines: [
            'Intro (100–150): hook, context, thesis',
            'Body 1–3 (150–200 each): one passage each',
            'Order: build, from clearest proof to most surprising',
            'Conclusion (80–120): so what, bigger than the text',
          ],
        },
      },
      { say: `The thesis is your working claim, sharpened. It goes at the end of the introduction, and every body paragraph proves one part of it.` },
      {
        say: `The introduction moves from wide to narrow, in three parts.`,
        board: {
          title: 'The introduction',
          lines: [
            'Hook: a striking detail or question from the work',
            'Context: author, title, year, one line of situation',
            'Thesis: your claim, last sentence',
            'Never: "Since the dawn of time..." or a dictionary',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best hook for an essay on "The Story of an Hour"?',
          replies: [
            'Since the beginning of time, people have died.',
            'Webster’s Dictionary defines "joy" as a feeling of great pleasure.',
            'A woman learns her husband is dead, and within the hour she is whispering "free."',
          ],
          right: 2,
          why: 'It is specific to the story and raises a question the essay will answer. The first two are the oldest clichés in school writing; graders groan at both.',
        },
      },
      { say: `Spend the most time on the thesis. If you can't say it in one sentence, the essay doesn't know what it argues yet.` },
      { say: `Context is brief. Author, title, year, and only the situation the reader needs. Your reader may not know the story, so give one clean sentence of it.` },
      {
        say: `Now citing. In MLA style, the most common in English classes, you cite inside your sentence and list sources at the end.`,
        board: {
          title: 'MLA in-text citations',
          lines: [
            'Prose: (Shelley 97) = author and page',
            'Poetry: (lines 13–14), slash between lines: rare / As',
            'Plays: (2.2.33) = act, scene, line',
            'No page numbers? Cite the paragraph: (par. 16)',
          ],
        },
      },
      { say: `If you name the author in your sentence, leave the name out of the parentheses: "Shelley's creature says..." then just the page.` },
      {
        check: {
          ask: 'You quote two lines of a poem in your sentence. How do you show the line break?',
          replies: [
            'With a slash and a space on each side: rare / As',
            'You start a new paragraph',
            'You leave it out; it doesn’t matter',
          ],
          right: 0,
          why: 'In MLA a slash with spaces marks a line break in a short poetry quotation. The break can matter to the meaning, so the reader should see it.',
        },
      },
      { say: `If you use a critic's idea or a website's background, cite it too. Their ideas get credit just like their words. That's the integrity from lesson 11.` },
      { pause: PAUSE },
      { say: `Write your introduction now. Your real work, if you can, or the Chopin story if you haven't chosen yet.` },
      {
        code: {
          kind: 'write',
          title: 'Your Introduction',
          prompt: 'Write the introduction to your essay: 80 to 160 words, 3 to 6 sentences. Open with a specific hook from the work, give the author, the title and the year, and end with your thesis as the last sentence. No "since the dawn of time" and no dictionary.',
          starter: 'Since the dawn of time, people have read stories. Webster’s Dictionary defines a story as an account. This essay is about a story.',
          tests: [
            { name: '80 to 160 words', words: [80, 160] },
            { name: '3 to 6 sentences', sentences: [3, 6] },
            { name: 'no clichéd opening', lacks: 'dawn of time|beginning of time|since time|Webster|dictionary defines', flags: 'i' },
            { name: 'gives a year', uses: '\\b1[5-9]\\d\\d\\b|\\b20\\d\\d\\b' },
            { name: 'a title in quotation marks or named', uses: '"[A-Z][^"]+"|\\b[A-Z][a-z]+ and [A-Z][a-z]+\\b|Frankenstein|Gatsby|Pride and Prejudice|Macbeth|Sonnet \\d+' },
            { name: 'ends with a thesis', uses: '\\b(argue|shows?|reveals?|makes|uses|suggests?|turns?)\\b[^.]*\\.\\s*$', flags: 'i' },
            { name: 'no "this essay is about"', lacks: 'this essay (is about|will talk)', flags: 'i' },
          ],
          hints: [
            'Hook: begin inside the work, with one strange or striking moment.',
            'Context: "In Kate Chopin’s 1894 story "The Story of an Hour," ..." and one sentence of situation.',
            'Thesis last: what does the author do, and what does it reveal? Make it arguable.',
          ],
          solution: lines(
            'A woman learns that her husband has been killed, and within the hour she is alone in her room whispering the word "free."',
            'Kate Chopin published "The Story of an Hour" in 1894, and its readers have argued ever since about what Louise Mallard feels.',
            'Some read her joy as shock or grief turned strange.',
            'But the story places her before an open window full of spring, and that window tells us how to read her.',
            'Chopin uses the window to show that Louise’s joy is real, and that the marriage, not the news, is what has been killing her.',
          ),
          review: 'A strong introduction opens with a specific moment from the work, gives author, title and year briefly, acknowledges what is at stake, and ends with an arguable thesis that the body paragraphs can prove. It avoids clichés and announcements.',
          after: 'That introduction makes a promise. The next three paragraphs keep it, one passage at a time.',
        },
      },
      {
        explain: {
          ask: 'Explain how the thesis and the three body paragraphs of an essay fit together.',
          look: ['thesis', 'claim', 'passage', 'prove', 'order'],
          model: 'The thesis is the essay’s main claim, at the end of the introduction. Each body paragraph proves one part of it with one passage, using claim, quote, close reading and a so what. They are ordered to build, from the clearest proof to the most surprising, so the conclusion can say why it all matters.',
        },
      },
      { say: `Homework: the whole rough draft, all five paragraphs. Use your log's three passages, one to a body paragraph. Rough is fine. Done beats perfect today.` },
    ],
    recap: [
      'An 800-word critical essay: introduction, three body paragraphs, conclusion.',
      'The introduction goes wide to narrow: a specific hook, brief context, the thesis last.',
      'Each body paragraph proves one part of the thesis with one passage.',
      'MLA in-text: (Author page), poems (lines) with a slash, plays (act.scene.line).',
    ],
    words: [
      { term: 'thesis', means: 'The main claim of an essay, usually the last sentence of the introduction.' },
      { term: 'hook', means: 'An opening that makes a reader want to keep reading.' },
      { term: 'MLA style', means: 'The Modern Language Association’s rules for citing sources, common in English classes.' },
      { term: 'in-text citation', means: 'A short reference in parentheses that points to where a quotation comes from.' },
      { term: 'rough draft', means: 'A first complete version, written to exist rather than to be perfect.' },
    ],
    homework: {
      deed: 'Project step 2: write the full rough draft of my essay',
      how: lines(
        '1. Open a document and paste in your introduction from class.',
        '2. Write three body paragraphs, one passage from your log in each: claim, woven quote, close look, so what.',
        '3. Cite each quotation MLA style (the Purdue OWL, link below, has every case).',
        '4. Write a rough conclusion: why does your claim matter beyond this work?',
        '5. Don’t revise yet. Save it with today’s date in the file name.',
      ),
      link: 'https://owl.purdue.edu/owl/research_and_citation/mla_style/mla_formatting_and_style_guide/mla_formatting_and_style_guide.html',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'eng302-16',
    title: 'Your Project: Check and Improve',
    minutes: 13,
    goals: [
      'Test a draft’s structure with a reverse outline',
      'Cut summary and wordiness from a body paragraph',
      'Get useful feedback from a real reader and use it',
    ],
    steps: [
      {
        say: `Your draft exists. Today we make it good. Revision happens in three passes: big, middle, small. Always in that order.`,
        board: {
          title: 'ENG 302 · Lesson 16: Check and Improve',
          lines: [
            'Big: does the argument hold? (reverse outline)',
            'Middle: does each paragraph work? (the rubric)',
            'Small: every word and every quote (aloud)',
            'Then: one real reader',
          ],
        },
      },
      { say: `Why that order? Polishing a sentence you later cut is wasted work. Fix the building before you paint it.` },
      {
        say: `Big pass: the reverse outline. Write one line for each paragraph saying what it argues, not what it's about.`,
        board: {
          title: 'The reverse outline',
          lines: [
            'One line per paragraph: what it ARGUES',
            'Does each line prove part of the thesis?',
            'Two lines saying the same thing? Merge them',
            'A line that is only plot? Rewrite it',
          ],
        },
      },
      { say: `Often the reverse outline shows your real claim is in your conclusion. That's normal: you found it by writing. Move it up and rewrite the thesis.` },
      {
        check: {
          ask: 'Your reverse outline reads: "1. Plot of the story. 2. Louise in her room. 3. The ending." What does it tell you?',
          replies: [
            'The essay is fine; it covers the whole story',
            'The paragraphs summarize instead of argue, so each needs a claim',
            'You need more paragraphs',
          ],
          right: 1,
          why: 'Each line names a topic, not an argument. Rewrite each paragraph’s first sentence as a claim that proves part of the thesis, like "The window turns her grief into hope."',
        },
      },
      {
        say: `Middle pass: run the five-question rubric from lesson 9 on every body paragraph. Claim, evidence, analysis, voice, so what.`,
        board: {
          title: 'Cutting summary and wordiness',
          lines: [
            'Cut plot the reader doesn\'t need for YOUR point',
            'Cut throat-clearing: "It is interesting to note that"',
            'Cut "very," "really," "in order to"',
            'A paragraph is often better at two-thirds the length',
          ],
        },
      },
      { say: `Small pass: read it aloud, slowly. Then check every quotation against your edition, word for word, and every citation. That's lesson 13's habit.` },
      {
        say: `Then one real reader. Don't ask "Is it good?" They'll say yes. Ask specific questions.`,
        board: {
          title: 'Asking for feedback',
          lines: [
            '"What do you think my main claim is?"',
            '"Where did you get lost or bored?"',
            '"Which paragraph convinced you least?"',
            'Listen, thank them, decide later',
          ],
        },
      },
      { say: `When they answer, don't argue or explain. Just write it down. You won't be in the room when the next reader reads it.` },
      { say: `If what they name as your claim isn't your claim, your thesis needs work. That single question is the best test of an essay I know.` },
      { say: `A word on AI tools. Check your school's policy first. A spell-checker is fine almost everywhere. But the ideas and the sentences must be yours.` },
      {
        check: {
          ask: 'Which feedback question will help you most?',
          replies: [
            'Is it good?',
            'In one sentence, what do you think I am arguing?',
            'Can you fix my grammar?',
          ],
          right: 1,
          why: 'If your reader can say your claim back to you, the essay works. If not, you know exactly what to fix. "Is it good?" gets a polite yes and nothing else.',
        },
      },
      { pause: PAUSE },
      { say: `Practice the middle pass on a typical draft paragraph: too much plot, too many words. Cut it to the bone and keep the argument.` },
      {
        code: {
          kind: 'write',
          title: 'Cut It to the Argument',
          prompt: 'The starter is a wordy, summary-heavy body paragraph about "The Story of an Hour." Rewrite it in 50 to 100 words: open with a claim, keep one short quotation woven in with its citation (par. 16), cut the plot summary and the filler phrases, and end with a so what.',
          starter: 'It is interesting to note that in the story, which is very short, Louise finds out that her husband Brently has died in a railroad disaster, and her sister Josephine tells her, and Richards is there too, and then she goes up to her room alone. In order to understand the story it is really important to see that she says "Free! Body and soul free!" This quote shows that she is very happy.',
          tests: [
            { name: '50 to 100 words', words: [50, 100] },
            { name: 'no filler phrases', lacks: 'interesting to note|in order to|\\breally\\b|\\bvery\\b|this quote shows', flags: 'i' },
            { name: 'keeps the quotation', uses: '"Free! Body and soul free!"' },
            { name: 'cites the paragraph', uses: '\\(par\\. 16\\)' },
            { name: 'cuts the cast list', lacks: 'Josephine|Richards', flags: 'i' },
            { name: 'ends with a so what', uses: '\\b(suggests|reveals|shows how|means|so that)\\b[^.]*\\.\\s*$', flags: 'i' },
          ],
          hints: [
            'Start with a claim, not the plot: what does her cry reveal about her marriage or her life?',
            'Weave in "Free! Body and soul free!" (par. 16) and look closely at one word: "body," or "soul."',
            'Cut every name the point doesn’t need and every "very," then end with what this suggests.',
          ],
          solution: lines(
            'Louise’s joy is not confusion but discovery.',
            'Alone at the window, she cries, "Free! Body and soul free!" (par. 16), and the doubling matters: she is freed not only in her daily life but in her inner self.',
            'Chopin chooses words of release, not grief.',
            'The cry suggests that the marriage had confined all of her, which is why the news feels like a door opening.',
          ),
          review: 'A strong revision opens with a claim, keeps the quotation woven into its own sentence with the paragraph citation, zooms in on a word, cuts the plot summary, names and filler, and ends by saying what the passage suggests.',
          after: 'About sixty-five words that argue, against seventy-five that only retold. That is what cutting is for.',
        },
      },
      {
        note: {
          prompt: 'Write your essay’s reverse outline: one line per paragraph saying what it argues. Mark any line that only summarizes.',
          example: '1. Thesis: the window shows Louise’s joy is real. 2. The spring outside mirrors her new life. 3. (only plot: rewrite)',
        },
      },
      { say: `Homework: all three passes on your own draft, and one real reader with the three questions. Write down their answers before you change a word.` },
    ],
    recap: [
      'Revise big to small: the argument, then each paragraph, then each word and quote.',
      'A reverse outline says what each paragraph argues; plot-only lines need a claim.',
      'Cut summary and filler; a paragraph is often better at two-thirds the length.',
      'Ask a reader specific questions, starting with "What do you think I’m arguing?"',
    ],
    words: [
      { term: 'reverse outline', means: 'An outline made from a finished draft, one line per paragraph, to test its structure.' },
      { term: 'throat-clearing', means: 'Filler phrases at the start of a sentence that delay the point.' },
      { term: 'feedback', means: 'A reader’s honest response to a draft, used to improve it.' },
      { term: 'concision', means: 'Saying a thing in as few words as it needs, and no fewer.' },
    ],
    homework: {
      deed: 'Project step 3: revise my draft in three passes and get one reader',
      how: lines(
        '1. Write a reverse outline of your draft. Fix any paragraph that only summarizes.',
        '2. Run lesson 9’s five-question rubric on each body paragraph, and cut filler.',
        '3. Read the whole essay aloud. Check every quote and citation against your edition.',
        '4. Give it to one reader (friend, family, classmate, a writing center) with the three questions.',
        '5. Write their answers down, then revise. Save it as a new file; keep the old one.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 17
  {
    id: 'eng302-17',
    title: 'Your Project: Finish and Show It',
    minutes: 13,
    goals: [
      'Finish the essay with a strong conclusion, a title and a works cited',
      'Publish or share it where real readers can find it',
      'Describe the project on a résumé and in an interview',
    ],
    steps: [
      {
        say: `Last lesson. Today the essay gets its ending, its title and its sources, and then it leaves your desk for the world.`,
        board: {
          title: 'ENG 302 · Lesson 17: Finish and Show It',
          lines: [
            'The conclusion: so what, bigger than the text',
            'A title that makes a promise',
            'Works cited, MLA',
            'Publish it · name it · what next',
          ],
        },
      },
      {
        say: `The conclusion is the so what at full size. Don't just repeat the thesis. Say why it matters beyond the work.`,
        board: {
          title: 'The conclusion',
          lines: [
            'Restate the claim in new words, briefly',
            'Widen: what does it show about people, or now?',
            'End on an image or phrase from the work',
            'Never: "In conclusion," or a new argument',
          ],
        },
      },
      { say: `Ending on the work's own words is a professional trick. It brings the reader back to the page one last time, and lets the author have the last word.` },
      { say: `Titles: a good critical title often has two parts. A phrase from the work, a colon, then what you argue.` },
      { say: `For example: "'Body and Soul Free': The Window in Chopin's Story." A promise, and a reason to read.` },
      {
        check: {
          ask: 'Which is the best title for an essay on Sonnet 130?',
          replies: [
            'English Essay',
            'Sonnet 130 Essay Final Draft',
            '"False Compare": How Shakespeare Turns an Insult into Praise',
          ],
          right: 2,
          why: 'It quotes the poem and promises an argument. The other two are file names, not titles: they tell a reader nothing about why to read on.',
        },
      },
      {
        say: `Then the works cited, on its own page. MLA 9 for a book looks like this.`,
        board: {
          title: 'Works cited (MLA 9)',
          lines: [
            'Last, First. Title. Publisher, Year.',
            'A story: Last, First. "Title." Book, Publisher, Year, pp. 1-4.',
            'Online: add the site name and the URL',
            'Alphabetical by last name; hanging indent',
          ],
        },
      },
      { say: `The Purdue OWL has every kind of source, free. Your library's citation help is good too. Get it exact: it's the first thing an editor checks.` },
      {
        say: `Then share it. An essay no one reads is a diary. Pick at least one real reader.`,
        board: {
          title: 'Where to show it',
          lines: [
            'A school or college literary magazine',
            'Your own blog or a free writing site',
            'Your book club or a teacher who would enjoy it',
            'Your portfolio: the piece you send when asked',
          ],
        },
      },
      { say: `Many campus magazines and some writing contests take critical essays. Read their guidelines first, and only submit work you have rights to: your own.` },
      { say: `Now name it. On a résumé, a project is an action and a result.` },
      { say: `For example: "Wrote and published an 850-word critical essay on Kate Chopin, revised from reader feedback."` },
      { say: `Say "published" only if it was. "Shared" is honest too.` },
      {
        check: {
          ask: 'In an interview someone asks, "Tell me about a piece of writing you are proud of." What is the strongest answer?',
          replies: [
            'I wrote an essay for my English class. It was good.',
            'I argued Chopin’s window shows real joy, revised after feedback, and published it.',
            'I don’t really write.',
          ],
          right: 1,
          why: 'It names the claim, a problem solved and a result, in two breaths. Employers listen for exactly that: you can think, take feedback and finish.',
        },
      },
      { say: `What next? ENG 303, the capstone, builds a full portfolio. And keep reading: a classic a month is twelve a year, and a life of reading people closely.` },
      { pause: PAUSE },
      { say: `Last time at the writing desk. Write your portfolio entry: your title, then a short description of the essay, then the résumé line.` },
      {
        code: {
          kind: 'write',
          title: 'Your Portfolio Entry',
          prompt: 'Write the portfolio entry for your essay (60 to 140 words). First line: the title, with a colon. Then 2 to 4 sentences on what the essay argues and how you revised it. Last line: a résumé line that begins with a past-tense verb and includes a word count.',
          starter: 'Essay. It is about a story. I worked hard on it.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'a title with a colon on the first line', uses: '^[^\\n]*:[^\\n]*\\n' },
            { name: 'says what it argues', uses: '\\b(argue|argues|argued|claim|shows)\\b', flags: 'i' },
            { name: 'says how you revised', uses: '\\b(revised|revision|feedback|reader)\\b', flags: 'i' },
            { name: 'a résumé line with a word count', uses: '\\n\\s*(Wrote|Published|Researched|Revised|Drafted|Authored)\\b[^\\n]*\\b\\d{3,4}[- ]word', flags: 'i' },
            { name: 'no "worked hard"', lacks: 'worked hard', flags: 'i' },
          ],
          hints: [
            'Title line: a phrase from the work, a colon, then your argument.',
            'Two to four sentences: the claim, one passage it reads, and what changed after your reader’s feedback.',
            'Résumé line: "Wrote and published an 850-word critical essay on ..., revised from reader feedback."',
          ],
          solution: lines(
            '"Body and Soul Free": The Window in Chopin’s "The Story of an Hour"',
            '',
            'This essay argues that Kate Chopin uses an open window to show that Louise Mallard’s joy at her husband’s death is real, not shock. It reads three passages closely, from the armchair to the story’s final line. After a reader summarized my claim as "she is in shock," I rewrote my thesis and cut most of my plot summary.',
            '',
            'Wrote and published an 850-word critical essay on Kate Chopin, revised from reader feedback.',
          ),
          review: 'A strong entry has a two-part title, says in a few sentences what the essay argues and how it was revised after feedback, and ends with a résumé line that starts with a past-tense verb and gives a concrete measure such as a word count.',
          after: 'That is a finished, shown piece of work. Put it in your portfolio, and keep the drafts: they prove the process.',
        },
      },
      {
        explain: {
          ask: 'Explain what this project shows about you that an employer or a teacher would value.',
          look: ['claim', 'evidence', 'feedback', 'revise', 'finish'],
          model: 'It shows I can read something difficult closely, make an arguable claim and prove it with evidence, take honest feedback and revise, and finish and publish a real piece of work on a schedule. Those skills carry into any job that involves reading, writing or persuading.',
        },
      },
      { say: `Homework: finish it and share it with at least one real reader, and add it to your portfolio.` },
      { say: `Then pick your next great book. Thank you. It's been a joy.` },
    ],
    recap: [
      'The conclusion restates the claim briefly and widens to why it matters; end on the work’s words.',
      'A strong title quotes the work and promises an argument; list sources in MLA works cited.',
      'Share it with real readers: a magazine, a blog, a book club, your portfolio.',
      'Name it as an action and a result: "Wrote and published an 850-word critical essay..."',
    ],
    words: [
      { term: 'conclusion', means: 'The last paragraph of an essay, which says why its claim matters.' },
      { term: 'works cited', means: 'The MLA list of every source quoted or used, in alphabetical order.' },
      { term: 'hanging indent', means: 'A layout where each entry’s first line is flush left and the rest are indented.' },
      { term: 'portfolio', means: 'A collection of your best finished work, kept to show teachers or employers.' },
    ],
    homework: {
      deed: 'Project step 4: finish my essay, share it, and add it to my portfolio',
      how: lines(
        '1. Write the conclusion: the claim restated, why it matters, and a last phrase from the work.',
        '2. Give it a two-part title and add an MLA works cited page (the Purdue OWL, link below).',
        '3. Proofread it aloud one last time and save it as a PDF.',
        '4. Share it with at least one real reader: a teacher, a book club, a literary magazine, or your own blog.',
        '5. Add it to your portfolio folder with its résumé line, and write down the next great book you will read.',
      ),
      link: 'https://owl.purdue.edu/owl/research_and_citation/mla_style/mla_formatting_and_style_guide/mla_works_cited_page_basic_format.html',
    },
  },
];

export const EXAM = [
  {
    ask: 'In Poe\'s line "the silken, sad, uncertain rustling of each purple curtain," you hear the soft s sounds. What is the reading method\'s next question?',
    replies: [
      'What does that sound do to the feeling of the line?',
      'How many syllables does the line have in all?',
      'What rhyme scheme does the whole poem use?',
      'Which year was the poem first published?',
    ],
    right: 0,
    why: 'Naming a sound device is only the start. The real question is what it does: here the soft s sounds are like cloth moving in the dark.',
  },
  {
    ask: 'Emily Dickinson calls hope "the thing with feathers." What is she doing?',
    replies: [
      'Using alliteration to make the line sing',
      'Using a simile, since she compares with "like"',
      'Using a metaphor: an idea becomes a small bird',
      'Using a rhyme to close the stanza',
    ],
    right: 2,
    why: 'A metaphor says one thing is another, with no "like" or "as." Hope, an idea, becomes a bird you can picture, which is how a poem shows instead of tells.',
  },
  {
    ask: 'Where is the turn in "The Road Not Taken"?',
    replies: [
      'In the first line, when the roads split in the wood',
      'In the second stanza, when he compares the paths',
      'There is none; the poem never changes direction',
      'In the last stanza, when he jumps ahead to telling it "with a sigh"',
    ],
    right: 3,
    why: 'The poem turns when the speaker leaps into the future and imagines telling the story "ages and ages hence," saying he took the road less traveled.',
  },
  {
    ask: 'Romeo says, "But soft, what light through yonder window breaks?" What does "soft" mean here?',
    replies: [
      'Wait, or hush',
      'Gentle and quiet light',
      'Weak and foolish',
      'Slowly, little by little',
    ],
    right: 0,
    why: 'In Shakespeare, "soft" often means wait or hush. Romeo is stopping himself because he has just seen Juliet at her window.',
  },
  {
    ask: 'Why is the balcony scene full of dramatic irony?',
    replies: [
      'Juliet secretly knows Romeo is listening below',
      'We know Romeo is hiding and listening; Juliet thinks she is alone',
      'Romeo misunderstands every word Juliet says',
      'The scene is a joke that ends badly for both of them',
    ],
    right: 1,
    why: 'Dramatic irony is a gap between what the audience knows and what a character knows. Juliet speaks her heart, unaware that Romeo hears every word.',
  },
  {
    ask: 'A Shakespeare character who has spoken in verse all play suddenly switches to prose. What should a careful reader ask?',
    replies: [
      'Whether the printer made an error in that scene',
      'Whether Shakespeare ran out of time to write verse',
      'Why, since a switch often means something in the character has changed',
      'Nothing; the choice of verse or prose is random',
    ],
    right: 2,
    why: 'Lovers and lords usually speak verse, servants and clowns often prose. When a character switches, stop and ask why: something in them has just changed.',
  },
  {
    ask: 'Why does Kate Chopin mention Mrs. Mallard\'s heart trouble in the very first sentence of "The Story of an Hour"?',
    replies: [
      'To explain why the story is only an hour long',
      'To make readers dislike Mr. Mallard',
      'To show she is too weak to leave her room',
      'To set up the ending, like the gun on the wall that must go off',
    ],
    right: 3,
    why: 'Chekhov\'s advice: a gun shown in the first act must go off by the last. Chopin loads her ending in the first line, and the heart trouble returns at the end.',
  },
  {
    ask: 'How does the novel lesson suggest you read Pride and Prejudice, with its 61 short chapters?',
    replies: [
      'Two chapters a day, at the same time and place, for about a month',
      'The whole book in one weekend, so you do not lose the thread',
      'Only the first and last chapters, then a summary online',
      'One chapter a week, whenever you happen to have time',
    ],
    right: 0,
    why: 'Read a long book in small daily sittings to a plan. Two chapters a day finishes it in about a month, at fifteen or twenty minutes a sitting.',
  },
  {
    ask: 'In Pride and Prejudice, why is marrying well more than romance for the Bennet daughters?',
    replies: [
      'Their father has forbidden them to work',
      'Their family house will pass to a male cousin',
      'Mr. Darcy has promised to ruin them otherwise',
      'They must marry before Elizabeth turns twenty',
    ],
    right: 1,
    why: 'The Bennets have five daughters and no son, and their house will pass to a male cousin, Mr. Collins. For the daughters, a good marriage is survival.',
  },
  {
    ask: 'Which sentence follows the lessons\' rules for writing about literature?',
    replies: [
      'This quote shows that Juliet asked why he was Romeo.',
      'In the play, Juliet asked where Romeo was hiding.',
      'Juliet asks why Romeo must be a Montague, blaming a name.',
      'Juliet said "wherefore art thou Romeo," which was sad.',
    ],
    right: 2,
    why: 'Write about literature in the present tense, skip "This quote shows," and say what the words mean. "Wherefore" means why, not where.',
  },
  {
    ask: 'What is the rhyme scheme of a Shakespearean sonnet?',
    replies: ['ABAAB, repeated in every stanza', 'AABB CCDD EEFF GG', 'ABBA ABBA CDE CDE', 'ABAB CDCD EFEF GG'],
    right: 3,
    why: 'A Shakespearean sonnet is three quatrains and a closing couplet: ABAB CDCD EFEF GG, fourteen lines in all.',
  },
  {
    ask: 'Sonnet 130 opens, "My mistress\' eyes are nothing like the sun." What is the poem really mocking?',
    replies: [
      'The false comparisons other love poets make',
      'The woman herself, for being plain',
      'Shakespeare\'s own earlier sonnets about the sun',
      'Love itself, as a foolish waste of time',
    ],
    right: 0,
    why: 'The poem mocks overblown comparisons, not the woman. Its couplet turns that honesty into praise: his love is real without false compare.',
  },
  {
    ask: 'Macbeth calls life "a walking shadow, a poor player / That struts and frets his hour upon the stage." Carried for several lines, this is what?',
    replies: ['A dramatic irony', 'An extended metaphor', 'A rhyming couplet', 'An unreliable narrator'],
    right: 1,
    why: 'An extended metaphor carries one picture through several lines. Here life is a bad actor who shows off, worries, and is then heard no more.',
  },
  {
    ask: 'A narrator is a twelve-year-old who honestly misreads why the adults around her are upset. By the lessons, is she unreliable?',
    replies: [
      'No, because an unreliable narrator must be lying',
      'No, because children cannot narrate a novel',
      'Yes, since unreliable can mean young or unaware, not only lying',
      'Yes, but only if the author tells us so directly',
    ],
    right: 2,
    why: 'Unreliable is not always lying. A narrator may be young, blind to himself or hiding feelings, as Huck is honest but young.',
  },
  {
    ask: 'Which question for a Frankenstein book club is open, by the lessons?',
    replies: [
      'Where does Victor build the creature?',
      'Did you like the book?',
      'What year was the novel published?',
      'Who is the real monster: Victor or the creature?',
    ],
    right: 3,
    why: 'An open question has many good answers and sends readers back to the page. A closed one has one fact for an answer, and "Did you like it?" is too vague.',
  },
  {
    ask: 'Tutoring a student on Sonnet 18, when do you bring in a technical term such as "volta"?',
    replies: [
      'Only once she understands the meaning in plain words',
      'Before anything else, so she learns the vocabulary first',
      'Never; technical terms only confuse students',
      'Only if she writes it into her essay herself',
    ],
    right: 0,
    why: 'Explain in plain words first, and add the technical terms only once the meaning is clear. Then the term names something she already sees.',
  },
  {
    ask: 'Which line breaks a rule of writing a bookstore staff pick for a classic?',
    replies: [
      'A woman hears her husband is dead, and an hour later something new rises in her.',
      'Read it in five minutes, then think about it for a week.',
      'Her husband walks in alive at the end, and the shock kills her.',
      'It slows a little at first, but stay with it.',
    ],
    right: 2,
    why: 'A shelf-talker sets up the situation but never spoils the outcome. Giving away the ending breaks the rule; an honest word about a slow start is fine.',
  },
  {
    ask: 'In MLA style, what does the citation (2.2.33) after a quotation from a play mean?',
    replies: [
      'Page 2, paragraph 2, line 33',
      'The second edition, page 233',
      'Lines 2 to 33 of the second scene',
      'Act 2, scene 2, line 33',
    ],
    right: 3,
    why: 'A play is cited by act, scene and line, with periods between. Name the edition too, since line numbers differ between editions.',
  },
  {
    ask: 'In the introduction of a short critical essay, where does the thesis go?',
    replies: [
      'At the very start, before any hook',
      'Last, after a specific hook and brief context',
      'In the conclusion only, as a surprise',
      'Spread across the first two body paragraphs',
    ],
    right: 1,
    why: 'An introduction goes wide to narrow: a specific hook, a line of context, and then the thesis as its last sentence.',
  },
  {
    ask: 'How do the lessons say a critical essay\'s conclusion should end?',
    replies: [
      'With a list of every quotation used in the essay',
      'Restating the claim briefly, widening to why it matters, and ending on the work\'s words',
      'With "In conclusion," and the thesis repeated word for word',
      'With a new claim that the body did not prove',
    ],
    right: 1,
    why: 'A conclusion restates the claim in brief, steps back to say why it matters beyond the text, and ends on the work\'s own words.',
  },
];
