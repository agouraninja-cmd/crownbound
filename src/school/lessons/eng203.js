// ENG 203 — Creative Writing. Professor Iris Vale, the Rose Room (upstairs).
// After ENG 101: the shape of a story (want, obstacle, change), character,
// scene and dialogue (punctuated the American way), show don't tell, and
// revision — ending with a finished piece of flash fiction of his own.
//
// Quoted literature is public domain and quoted exactly (Austen, 1813;
// Dickens, 1859; Quiller-Couch's lectures, 1914). Advice from later writers
// is paraphrased and credited, never quoted. Every example story, character
// and line of dialogue was written for this class.
//
// Writing exercises are `code` steps of kind 'write': judged on the text he
// writes (words, sentences, paragraphs, uses, lacks, count), with a `review`
// for the AI professor's reading. Shape: see ./index.js.

const lines = (...rows) => rows.join('\n');
const para = (...rows) => rows.join('\n\n');

const PAUSE = 'Questions so far? Ask me anything — hold V to talk, or type it.';

// Dialogue: a closing quotation mark with punctuation after it ("today".) is
// the commonest mistake; American style puts it inside ("today.").
const PUNCT_OUTSIDE = '["”][?!.,]';
// A line of dialogue in quotation marks, straight or curly.
const QUOTED = '["“][^"”\\n]+["”]';

export const ENG203 = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'eng203-1',
    title: 'The Shape of a Story',
    minutes: 13,
    goals: [
      'Name the three things every story needs: a want, an obstacle and a change',
      'See how trouble rises to a turning point',
      'Sketch a story in three sentences, and open it in the middle',
    ],
    steps: [
      {
        say: "Welcome to the Rose Room, and to ENG 203. I'm Professor Vale. I wrote for magazines and businesses for years, but stories were my first love.",
        board: {
          title: 'ENG 203 · Lesson 1: The Shape of a Story',
          lines: [
            'A story = a want, an obstacle and a change',
            'Trouble that rises to a turning point',
            'Starting in the middle',
            'A story in three sentences',
          ],
        },
      },
      { say: 'This class ends with a story of your own: a short piece of flash fiction. Every lesson builds one part of it.' },
      { say: 'And story pays off far beyond fiction. A pitch, a speech, a case study, a sales talk — they all work better as stories.' },
      {
        say: "So, what is a story? Not just events. 'He woke up, ate breakfast, went to class' is a list. A story needs three things.",
        board: {
          title: 'Want, obstacle, change',
          lines: [
            'Want: a character wants something, badly',
            'Obstacle: something stands in the way',
            'Change: by the end, something is different — outside or inside',
            'No want, no story. No obstacle, no tension. No change, no point.',
          ],
        },
      },
      { say: 'Want: a character wants something. It can be small, even a glass of water — Kurt Vonnegut gave writers that advice — as long as they want it badly.' },
      { say: 'Obstacle: something stands in the way. A person, the weather, a rule, their own fear. Trouble is what keeps us reading.' },
      { say: 'Change: by the end, something is different. They win, they lose, or they learn the want was wrong. The change is what the story means.' },
      { say: "A quick test for any idea: finish the sentence 'This is about someone who wants ___, but ___.' If you can't yet, keep thinking." },
      {
        check: {
          ask: 'Which of these is a story, not just a list of events?',
          replies: [
            'A girl walks to school, sits in class, and walks home.',
            "A boy needs $40 for his mom's gift by Friday; every plan fails, so he makes one himself.",
            'The sky was blue and the trees were green.',
          ],
          right: 1,
          why: 'It has a want ($40 for a gift, by Friday), obstacles (every plan fails) and a change (he makes the gift himself). The others have no want and no trouble.',
        },
      },
      {
        say: "Here's the structure at its tiniest: a six-word story, often credited to Hemingway, though nobody has ever proved he wrote it.",
        board: {
          title: 'Six words',
          lines: [
            '"For sale: baby shoes, never worn."',
            'Often credited to Ernest Hemingway — the source is unproven',
            'A want, a loss and a change — all left unsaid',
            'The reader writes the rest',
          ],
        },
      },
      { say: 'Six words, and you feel a whole story: someone wanted a child, something went wrong, and their life changed. The reader fills it in.' },
      {
        say: 'Now the shape. Trouble should rise: each obstacle a little harder, until the turning point.',
        board: {
          title: 'The shape of a plot',
          lines: [
            'Setup: who, where, and what they want',
            'Rising action: obstacles, each harder than the last',
            'Climax: the turning point — the biggest choice or clash',
            'Resolution: what has changed',
            "Gustav Freytag drew it as a pyramid in 1863",
          ],
        },
      },
      { say: 'Setup, rising action, climax, resolution. A German writer, Gustav Freytag, drew it as a pyramid. Most stories you love follow some version of it.' },
      { say: 'Short stories squeeze that shape. Flash fiction — a whole story, often under a thousand words — can skip the setup and start in the middle.' },
      { say: 'Starting in the middle has a Latin name: in medias res. Drop the reader into the trouble, and explain only what they need, when they need it.' },
      { say: "The past can come later, a line at a time, once the reader cares. That's backstory, and in a short piece, less is more." },
      {
        check: {
          ask: 'Which opening starts in the middle of things?',
          replies: [
            'Maria was born in a small town in 2003.',
            "The lights went out halfway through Maria's first open house.",
            'This is a story about a girl named Maria.',
          ],
          right: 1,
          why: 'It drops us into trouble at once: a want (a good open house) and an obstacle (the dark). The others make us wait for anything to happen.',
        },
      },
      { pause: PAUSE },
      {
        say: "Here's a classic opening that does a lot in one sentence. It's from 1813, so it's free for anyone to quote.",
        board: {
          title: 'One sentence, a whole world',
          lines: [
            '"It is a truth universally acknowledged, that a single man in',
            'possession of a good fortune, must be in want of a wife."',
            '— Jane Austen, Pride and Prejudice (1813)',
            'A want, a world of money and gossip — and a joke',
          ],
        },
      },
      { say: 'In one line, Austen gives us the want that drives the whole novel, the world it happens in, and her own sly smile. She even uses the word want.' },
      {
        note: {
          prompt: 'In your own words: what three things does every story need? Name a book or movie you love, and find its want, obstacle and change.',
          example: 'A want, an obstacle and a change. In a heist movie: the crew wants the money, the guards and their own mistrust get in the way, and in the end the hero chooses his friends over the money.',
        },
      },
      {
        code: {
          title: 'A Story in Three Sentences',
          kind: 'write',
          prompt: para(
            'Sketch a story in exactly three sentences. The first says who wants what. The second says what stands in the way. The third says what changes.',
            'Use a character of your own, with a name.',
          ),
          starter: 'There is a man.',
          tests: [
            { name: 'three sentences (four at most)', sentences: [3, 4] },
            { name: 'a character wants or needs something', uses: '\\b(wants?|wanted|needs?|needed|hopes?|hoped|dreams? of|longs? to|longed to|is desperate|has to|must)\\b', flags: 'i' },
            { name: 'between 25 and 90 words', words: [25, 90] },
          ],
          hints: [
            'Sentence one: a name, and a want. Theo wants to ...',
            'Sentence two: what is in the way? Another person, a rule, money, time, his own fear.',
            'Sentence three: how does it end, and what is different now — outside, or inside him?',
          ],
          solution: 'Theo wants to win back the corner bakery his grandfather lost to a chain store. But the chain owns the lease, and its new manager has never missed a payment. In the end Theo opens across the street and finds that the neighborhood followed him, not the building.',
          review: 'A strong sketch has a specific, named character with a specific want in sentence one, a real obstacle (a person, a rule, a fear) in sentence two, and a change in sentence three — a win, a loss, or a new understanding — that means something. Concrete names and details beat general ones.',
          after: 'Want, obstacle, change — a whole story in three lines. Keep it; it might be the seed of your flash fiction.',
        },
      },
      {
        code: {
          title: 'Open in the Middle',
          kind: 'write',
          prompt: para(
            'Write the first two or three sentences of a story that starts in the middle of the trouble.',
            'No waking up, no weather, no backstory. Put a character who wants something into a moment where it is already going wrong.',
          ),
          starter: 'Once upon a time, a girl woke up on a sunny morning.',
          tests: [
            { name: 'two or three sentences', sentences: [2, 3] },
            { name: 'no slow openings: waking up, the weather, "was born"', lacks: '\\b(woke up|wakes up|alarm (clock )?(rang|went off)|once upon a time|was born|it was a (dark|sunny|beautiful|bright|cold|rainy)|my name is)\\b', flags: 'i' },
            { name: 'between 20 and 80 words', words: [20, 80] },
          ],
          hints: [
            'Think of a moment where something is already going wrong for someone who wants something.',
            'Start with the action: The buyer was already in the lobby when ...',
            'Add one sharp detail, and make clear what she wants — then stop.',
          ],
          solution: 'The buyer was already in the lobby when Dana saw the water stain spreading across the ceiling. She had eleven minutes to make a burst pipe look like charm.',
          review: 'A strong opening drops the reader straight into a problem already under way, with a character who clearly wants something (here, the sale), a vivid, concrete detail, and no throat-clearing: no waking up, weather or backstory.',
          after: 'Now I have to know what happens. That is exactly what an opening is for.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why a list of events is not yet a story.',
          look: ['want', 'obstacle', 'change', 'trouble', 'character'],
          model: 'A list just says what happened. A story needs a character who wants something, something in the way, and a change by the end. That trouble is why we care, and why we keep reading.',
        },
      },
      { say: 'Lovely. Next time we make your character someone a reader can’t forget.' },
    ],
    recap: [
      'A story is a want, an obstacle and a change.',
      'Trouble rises to a turning point; then something is different.',
      'Flash fiction can start in the middle — in medias res.',
      'A small want is fine, as long as it is wanted badly.',
    ],
    words: [
      { term: 'plot', means: 'What happens in a story, and in what order.' },
      { term: 'want', means: 'What a character is trying to get. It drives the plot.' },
      { term: 'obstacle', means: 'What stands in the way of the want. It creates the trouble, or conflict.' },
      { term: 'climax', means: 'The turning point: the biggest choice or clash.' },
      { term: 'resolution', means: 'The end, where we see what has changed.' },
      { term: "Freytag's pyramid", means: 'Setup, rising action, climax, falling action, resolution — drawn by Gustav Freytag in 1863.' },
      { term: 'in medias res', means: 'Latin for "in the middle of things": starting a story partway into the action.' },
      { term: 'flash fiction', means: 'A complete story told very briefly, often under 1,000 words.' },
    ],
    homework: {
      deed: 'Find the want, obstacle and change in three stories I love',
      how: lines(
        '1. Pick three stories: a book, a movie, an episode of a show — anything you love.',
        '2. For each, write three sentences: the want, the obstacle, the change.',
        '3. Mark where the turning point comes.',
        '4. Read one short story online. Project Gutenberg has thousands of classics, free.',
        '5. Write three more three-sentence sketches of your own, and star your favorite. You will build on it all term.',
      ),
      link: 'https://www.gutenberg.org/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'eng203-2',
    title: 'Character',
    minutes: 14,
    goals: [
      'Build a character with a want, a fear and a contradiction',
      'Reveal character through action, not description',
      'Choose a telling detail only this person would have',
    ],
    steps: [
      {
        say: 'Welcome back. Last time, the shape of a story. Today, the person at its center.',
        board: {
          title: 'ENG 203 · Lesson 2: Character',
          lines: [
            'Readers follow people, not plots',
            'A want, a fear, a contradiction',
            'Show who they are by what they do',
            'The telling detail',
          ],
        },
      },
      { say: 'Readers will forgive a thin plot for a character they care about. They rarely forgive the reverse.' },
      {
        say: 'Start with three questions.',
        board: {
          title: 'Three questions',
          lines: [
            'What do they want? (that drives the plot)',
            'What do they fear? (the obstacle inside them)',
            'What contradiction do they carry? (that makes them real)',
            'e.g. a tough landlord who quietly forgives late rent',
          ],
        },
      },
      { say: 'The want drives the plot. The fear is the obstacle inside them. And the contradiction is what makes them feel like a real person.' },
      { say: "Real people are full of contradictions. A careful accountant who gambles. A loud salesman who's shy on the phone. Find your character's." },
      {
        check: {
          ask: 'Which character sounds most like a real person?',
          replies: [
            'A kind, nice girl who is good at everything',
            "A strict landlord who keeps a jar of dog treats for his tenants' dogs",
            'An evil villain who wants to be evil',
            'A normal guy',
          ],
          right: 1,
          why: 'The contradiction — strict, but secretly soft — makes us curious and makes him real. The others are one note.',
        },
      },
      { say: 'The novelist E. M. Forster gave us two words for this. Flat characters are built around a single trait. Round characters can surprise us.' },
      { say: "Your main character should be round. Minor characters can be flat, and that's fine. Not everyone in a story needs a full life." },
      { say: 'A test: can your character surprise you? If they only ever do what you planned, give them a want of their own that fights yours.' },
      {
        say: 'Now: how do we show who someone is? Five ways — and description is the weakest.',
        board: {
          title: 'Five ways to reveal character',
          lines: [
            'What they do — the strongest',
            'What they say, and how they say it',
            'What they think',
            'How they look — pick one telling detail',
            'What others say or do around them',
          ],
        },
      },
      { say: "Action is strongest. Telling us 'Sam was generous' is weak. Showing Sam quietly paying for the table behind him is strong." },
      { say: 'Then speech. People reveal themselves in how they talk: short or rambling, polite or blunt — and in what they avoid saying.' },
      { say: "Thought lets us hear what they would never say out loud. And others count too: a room that goes quiet when he walks in tells us plenty." },
      {
        say: 'Appearance: skip the hair-color, eye-color list. Choose one telling detail only this person would have.',
        board: {
          title: 'The telling detail',
          lines: [
            'Weak: She had brown hair and was tall.',
            "Telling: She wore her late husband's watch, two sizes too big.",
            'Telling: His truck was always clean; his boots never were.',
            'One detail that hints at a whole story',
          ],
        },
      },
      {
        check: {
          ask: 'Which detail tells us the most about a person?',
          replies: [
            'He had blue eyes.',
            'He was average height.',
            'He still kept his first paycheck stub folded in his wallet.',
            'He wore a shirt.',
          ],
          right: 2,
          why: 'It hints at a history and a value — pride, maybe money worries — in one image. The others could describe anyone.',
        },
      },
      { pause: PAUSE },
      { say: "Names matter too. A name hints at age, place and family. A 'Gertrude' and a 'Kaylee' arrive with different stories already." },
      { say: 'Watch out for the mirror trick, where a character studies her own face so the writer can describe it. Readers have seen it a thousand times.' },
      { say: 'And give them something to do with their hands. A character peeling the label off a bottle while she talks is nervous — and you never had to say so.' },
      {
        note: {
          prompt: 'Invent a character: write their want, their fear and one contradiction. Then one telling detail.',
          example: "Rosa, 63, property manager. Wants: to retire to the coast. Fears: being forgotten. Contradiction: hard as nails with contractors, cries at weddings. Detail: keeps every tenant's holiday card in a shoebox.",
        },
      },
      {
        code: {
          title: 'Show It With Action',
          kind: 'write',
          prompt: para(
            'Each line below tells us a trait. Rewrite each one as one or two sentences of action that SHOW the trait instead, with a blank line between them.',
            "Don't use the trait's word, or one like it.",
          ),
          starter: lines('Marcus was cheap.', '', 'Lena was nervous about the interview.', '', 'The old landlord was kind.'),
          tests: [
            { name: 'three parts, one for each trait', paragraphs: [3, 4] },
            { name: 'never names the trait (cheap, nervous, kind...)', lacks: '\\b(cheap|stingy|nervous|anxious|worried|kind|kindly|kindness|generous)\\b', flags: 'i' },
            { name: 'three to eight sentences', sentences: [3, 8] },
            { name: 'between 30 and 140 words', words: [30, 140] },
          ],
          hints: [
            'For each, ask: what would this person DO that only someone like this would do?',
            'Cheap: how does Marcus behave when the check comes? Nervous: what does Lena do with her hands, her phone, her résumé?',
            'Kind: the landlord hears the rent will be late. What does he do?',
          ],
          solution: lines(
            'Marcus split the check down to the penny, then pocketed the mint that came with it.',
            '',
            'Lena read her own résumé four times in the lobby, checked that her phone was off, and then checked again.',
            '',
            "The old landlord heard the rent would be late, nodded, and left a bag of groceries on the tenant's step.",
          ),
          review: 'Each trait should come through action and detail alone — what the character does, holds or says — with no trait word (cheap, nervous, kind) or synonym. Specific, physical actions (pocketing the mint, checking a phone twice) are stronger than general ones.',
          after: 'You never said cheap, nervous or kind — and I knew all three. Readers believe what they work out for themselves.',
        },
      },
      { say: 'Notice what happened. You never named the trait. The reader worked it out — and readers believe what they work out for themselves.' },
      {
        code: {
          title: 'A Character in a Moment',
          kind: 'write',
          prompt: para(
            'Write one paragraph, 60 to 150 words, that introduces a named character in a moment of action. Make their want clear, hint at a fear, and include one telling detail.',
            'Show, don\'t label: no "was nice", "was shy" and the like.',
          ),
          starter: 'Ben was nice and smart.',
          tests: [
            { name: 'between 60 and 150 words', words: [60, 150] },
            { name: 'three sentences or more', sentences: [3, null] },
            { name: 'the want is clear', uses: '\\b(wants?|wanted|needs?|needed|hopes?|hoped|had to|has to|must|longed|dreamed|counting on)\\b', flags: 'i' },
            { name: 'shows traits instead of labeling them (no "was nice")', lacks: '\\b(was|is) (very |really )?(nice|kind|mean|smart|funny|shy|brave|good|bad|happy|sad|nervous)\\b', flags: 'i' },
          ],
          hints: [
            'Start with your character doing something — straightening a sign, counting change, rehearsing a speech.',
            'Let us see why it matters: what do they need from this moment?',
            'Add one detail only they would have: a mended cuff, a lucky pen, a phone with a cracked screen they won’t replace.',
          ],
          solution: "Ruth Okafor straightened the open-house sign for the third time, though nobody had driven past in an hour. She needed this sale. The commission would cover her daughter's last tuition payment, and lately the office had been handing her the listings nobody else wanted. She smoothed her navy blazer, the same one she had worn to every closing for eleven years, its left cuff mended twice in thread that didn't quite match. A car slowed. Ruth was smiling before it stopped.",
          review: 'A strong paragraph shows a named character doing something, makes the want clear (here, the sale), hints at a fear (being sidelined, money), and includes one telling detail that suggests a history (the mended blazer) — without labeling traits outright.',
          after: 'I know her already, and I want her to make that sale. That is what a character is for.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why showing a character through action works better than describing their personality.',
          look: ['action', 'show', 'reader', 'believe', 'detail'],
          model: "When you tell readers 'she was kind', they have to take your word for it. When you show her doing something kind, they see it and decide for themselves — and people believe what they work out on their own.",
        },
      },
      { say: 'Next time: two characters in a room, talking. Scene and dialogue.' },
    ],
    recap: [
      'Give a character a want, a fear and a contradiction.',
      'Main characters are round; minor ones can be flat.',
      'Action reveals character best, and one telling detail beats a description.',
      'Readers believe what they work out for themselves.',
    ],
    words: [
      { term: 'character', means: 'A person (or creature) in a story, built from what they want, fear, do and say.' },
      { term: 'protagonist', means: 'The main character: the one whose want drives the story.' },
      { term: 'round character', means: 'A full, complex character who can surprise us (E. M. Forster’s term).' },
      { term: 'flat character', means: 'A character built around one trait. Fine for minor parts.' },
      { term: 'contradiction', means: 'Two traits that pull against each other — what makes a character feel real.' },
      { term: 'telling detail', means: 'One specific detail that hints at who someone is and where they have been.' },
      { term: 'characterization', means: 'How a writer reveals character: action, speech, thought, appearance, others.' },
    ],
    homework: {
      deed: 'People-watch for 15 minutes and write down five telling details',
      how: lines(
        '1. Sit somewhere busy: a café, a library, a lobby, a bus.',
        '2. For fifteen minutes, write down details that hint at a story: what people carry, how they move, what they fuss with.',
        '3. Pick the best one and invent a person around it: a want, a fear, a contradiction.',
        '4. Write one paragraph of them doing something. No trait words.',
        '5. Be kind and discreet: change names and anything that could identify a real person.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'eng203-3',
    title: 'Scene and Dialogue',
    minutes: 15,
    goals: [
      'Tell a scene from a summary, and know when to use each',
      'Write dialogue that sounds real and does work',
      'Punctuate dialogue correctly',
    ],
    steps: [
      {
        say: 'Welcome back. Today: two characters in a room. Scene, dialogue — and the punctuation almost everyone gets wrong.',
        board: {
          title: 'ENG 203 · Lesson 3: Scene and Dialogue',
          lines: [
            'Scene or summary?',
            'Every scene changes something',
            'Dialogue that sounds real',
            'Punctuating dialogue',
          ],
        },
      },
      {
        say: 'There are two ways to move a story. Summary covers time fast: "For three years, she saved every penny." A scene slows down and plays it live.',
        board: {
          title: 'Scene and summary',
          lines: [
            'Summary: covers time quickly — weeks in a sentence',
            'Scene: plays one moment live — action, dialogue, detail',
            'Use scenes for the moments that matter',
            'Use summary to get between them',
          ],
        },
      },
      { say: 'Scenes are for the moments that matter: the argument, the decision, the confession. Summary carries us between them.' },
      { say: 'And every scene must change something. A character walks in wanting one thing and walks out with something different.' },
      { say: 'Screenwriters have a saying: enter late, leave early. Skip the hellos and goodbyes. Start just before the trouble, and cut just after it turns.' },
      {
        check: {
          ask: 'Which moment most deserves a full scene?',
          replies: [
            'A character drives to work, as she does every day',
            "A character tells her business partner she's leaving the company",
            'A character eats lunch alone, as usual',
          ],
          right: 1,
          why: 'It is a turning point, with conflict — something changes. Routine moments get a line of summary, or nothing.',
        },
      },
      {
        say: 'Now dialogue. Real speech is full of ums, small talk and repeats. Good dialogue sounds real, but it is much tighter.',
        board: {
          title: 'Dialogue that works',
          lines: [
            'Sounds real — but cut the ums and the hellos',
            'People rarely say exactly what they mean',
            'Each line should reveal character or raise tension',
            'Let each person sound like themselves',
            'Read it aloud',
          ],
        },
      },
      { say: "People rarely say exactly what they mean. What a character won't say is often the most interesting thing in the scene. Writers call it subtext." },
      {
        say: "Here's a little of it.",
        board: {
          title: 'Subtext',
          lines: ['She never answers the question — and we know the answer'],
          code: lines(
            '"Did you sign the lease?"',
            '"The light in this kitchen is nice."',
            '"Dana. Did you sign it?"',
            '"I said I liked the kitchen."',
          ),
        },
      },
      { say: "She never answers the question. And we know exactly what the answer is. That's subtext, and readers love working it out." },
      {
        check: {
          ask: 'Which line carries the most subtext?',
          replies: [
            '"I am angry at you because you forgot my birthday."',
            '"No, it\'s fine. I didn\'t want a party anyway."',
            '"Hello. How are you today?"',
          ],
          right: 1,
          why: "She says it's fine, and we hear that it isn't. The first states the feeling outright, and the last does no work at all.",
        },
      },
      { pause: PAUSE },
      {
        say: "Now punctuation. It's a small set of rules, and getting them right marks you as someone who knows the craft.",
        board: {
          title: 'Punctuating dialogue (American)',
          code: lines(
            `"We're late," she said.`,
            '"Are you coming?" he asked.',
            `She said, "We're late."`,
            `"If you go," she said, "don't come back."`,
            `"We're late." She grabbed her keys.`,
            '',
            'New speaker? New paragraph.',
          ),
        },
      },
      { say: 'Rule one: in American English, a comma or a period always goes inside the closing quotation mark.' },
      { say: `Rule two: before a tag like "she said", use a comma, and keep the tag lowercase: "We're late," she said — not "We're late." She said.` },
      { say: 'Rule three: a question mark or an exclamation point stays, and the tag is still lowercase: "Are you coming?" he asked.' },
      { say: 'Rule four: an action is not a tag. If she grabs her keys, that is its own sentence, so a period ends the quote.' },
      { say: "Rule five: each new speaker gets a new paragraph. That's how readers keep track of who's talking, without a tag on every line." },
      {
        check: {
          ask: 'Which is punctuated correctly?',
          replies: [
            `"I'll call you tomorrow." She said.`,
            `"I'll call you tomorrow," she said.`,
            `"I'll call you tomorrow", she said.`,
            `"I'll call you tomorrow," She said.`,
          ],
          right: 1,
          why: 'A comma inside the quotation mark, then a lowercase tag. A comma outside the quote, a period, or a capital S all break the rules.',
        },
      },
      { say: 'One more thing: "said" is your friend. Readers barely see it. Fancy tags like exclaimed, retorted and chortled pull attention off the words.' },
      { say: 'Often you need no tag at all. With two speakers and new paragraphs, readers keep track. Or use an action beat instead of a tag.' },
      {
        code: {
          title: 'Fix the Punctuation',
          kind: 'write',
          prompt: para(
            'This dialogue has six mistakes. Fix them all: punctuation inside the quotation marks, a comma (not a period) before a tag, lowercase tags, and a new paragraph each time the speaker changes.',
            'There are three speeches: Maya, the broker, then Maya again.',
          ),
          starter: `"Is the space still available"? Maya asked. "It is." Said the broker. "But two other people toured it today". "Then I'll make an offer tonight", Maya said.`,
          tests: [
            { name: 'no punctuation outside a closing quotation mark', lacks: PUNCT_OUTSIDE },
            { name: 'the question mark sits inside the quote', uses: '\\?["”]\\s+(Maya asked|asked Maya)' },
            { name: 'tags stay lowercase: said, not Said', lacks: '["”]\\s+(Said|Asked|Replied)\\b' },
            { name: 'a comma, not a period, before a tag', lacks: '\\.["”]\\s+(said|asked)\\b' },
            { name: 'a new paragraph for each speaker (three)', paragraphs: [3, 3] },
          ],
          hints: [
            'Start with the question: the question mark goes inside — "Is the space still available?" Maya asked.',
            '"It is." Said the broker → "It is," said the broker. Then the broker goes on: "But two other people toured it today."',
            'Put a blank line before each new speaker, and move the last comma inside: "Then I\'ll make an offer tonight," Maya said.',
          ],
          solution: lines(
            '"Is the space still available?" Maya asked.',
            '',
            `"It is," said the broker. "But two other people toured it today."`,
            '',
            `"Then I'll make an offer tonight," Maya said.`,
          ),
          review: 'The fixed passage should read, in three paragraphs: "Is the space still available?" Maya asked. / "It is," said the broker. "But two other people toured it today." / "Then I\'ll make an offer tonight," Maya said. — every comma, period and question mark inside the quotation marks, the tags lowercase, a new paragraph for each speaker.',
          after: 'Six for six. Most published first novels have more dialogue mistakes than that.',
        },
      },
      {
        note: {
          prompt: 'Write the five rules of dialogue punctuation in your own words, each with a tiny example.',
          example: '1. Commas and periods go inside the quotes. 2. A comma before a lowercase tag: "Hi," she said. 3. ? and ! stay: "Hi?" she asked. 4. An action is its own sentence: "Hi." She waved. 5. New speaker, new paragraph.',
        },
      },
      {
        code: {
          title: 'Write a Scene',
          kind: 'write',
          prompt: para(
            "Write a short scene, 100 to 250 words, between two characters. One wants something from the other and doesn't get it straight away.",
            'Use dialogue, punctuated correctly, with a new paragraph for each speaker, and let at least one line say more than it says.',
          ),
          starter: '"Can I borrow the car" asked Jo "No" said Dad',
          tests: [
            { name: 'between 100 and 250 words', words: [100, 250] },
            { name: 'at least four lines of dialogue in quotation marks', count: QUOTED, min: 4 },
            { name: 'a new paragraph as the speakers change', paragraphs: [4, null] },
            { name: 'punctuation inside the quotation marks', lacks: PUNCT_OUTSIDE },
            { name: 'tags stay lowercase', lacks: '["”]\\s+(Said|Asked|Replied)\\b' },
          ],
          hints: [
            'Two people, one want. A raise, a loan, the car, a yes. Start just before the question is asked.',
            'Let the other person dodge: change the subject, answer a different question, stall.',
            'Check every quote: the comma or period inside, the tag lowercase, a new paragraph for each speaker.',
          ],
          solution: lines(
            `"You're here early," said Mr. Brandt, without looking up from his desk.`,
            '',
            'Nia set the folder down between them. "I finished the market report. All forty comps."',
            '',
            '"Forty." He turned a page of something else. "The Ellis account needs those numbers by Friday."',
            '',
            '"I know. I put a summary on page one." She waited. "I was hoping we could talk about the analyst opening."',
            '',
            '"Is it Thursday already?" He finally looked up. "Thursdays are hard for me."',
            '',
            `"It's Tuesday."`,
            '',
            `He closed the folder without opening it. "Then we have plenty of time, don't we?"`,
            '',
            'Nia picked up her coffee, which had gone cold. "Plenty," she said.',
          ),
          review: 'A strong scene starts late, gives one character a clear want (here, a talk about the job) and has the other block or dodge it; the dialogue is tight, each line revealing character or raising tension, with at least one line that means more than it says. Every line is punctuated correctly, and each speaker starts a new paragraph.',
          after: 'Two people, one want, and everything important happening under the words. That is a scene.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend what subtext is, and why it makes dialogue better.',
          look: ['say', 'mean', 'reader', 'tension', 'work out'],
          model: "Subtext is what a character means but doesn't say. When someone answers a hard question by talking about the kitchen, the reader hears the real answer. It makes the reader lean in and work it out, and that creates tension.",
        },
      },
      { say: "Next time: the most famous rule in writing — show, don't tell. And when to break it." },
    ],
    recap: [
      'Summary covers time; a scene plays the moments that matter, and each scene changes something.',
      'Enter late, leave early.',
      'Good dialogue is tighter than real speech, and the best lines carry subtext.',
      'Punctuation goes inside the quotes; tags are lowercase after a comma; a new speaker gets a new paragraph.',
      '"Said" is nearly invisible. Use it, an action beat, or nothing.',
    ],
    words: [
      { term: 'scene', means: 'A moment played out live, with action and dialogue. Each one should change something.' },
      { term: 'summary', means: 'Telling that covers time quickly: "For three years, she saved."' },
      { term: 'dialogue', means: 'What characters say, in quotation marks.' },
      { term: 'dialogue tag', means: 'The words that say who spoke: she said, he asked.' },
      { term: 'action beat', means: 'An action set beside dialogue instead of a tag: "We\'re late." She grabbed her keys.' },
      { term: 'subtext', means: 'What a character means but does not say.' },
    ],
    homework: {
      deed: 'Write down a real conversation, then rewrite it as a tight scene',
      how: lines(
        '1. Listen to — or remember — a short real conversation: at work, at home, on a bus.',
        '2. Write it down, as close to word for word as you can.',
        '3. Now cut it: lose the hellos, the ums and the repeats.',
        '4. Find what someone wanted and did not say. Make one line carry it as subtext.',
        '5. Punctuate it with the five rules: a new speaker, a new paragraph.',
        '6. Change the names, and read it aloud.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'eng203-4',
    title: "Show, Don't Tell",
    minutes: 14,
    goals: [
      'Turn a told feeling into a shown moment, with the senses',
      'Choose strong verbs and specific nouns over adverbs and adjectives',
      'Know when telling is the better choice',
    ],
    steps: [
      {
        say: "Welcome back. Today, the rule you've heard a hundred times — show, don't tell. Let's make it actually useful.",
        board: {
          title: "ENG 203 · Lesson 4: Show, Don't Tell",
          lines: [
            'Telling names a feeling. Showing creates it.',
            'The five senses',
            'Strong verbs, specific nouns',
            'Filter words',
            'When telling is right',
          ],
        },
      },
      { say: "Telling names it: 'He was furious.' Showing gives the evidence and lets you feel it: 'He set his cup down so hard the coffee jumped.'" },
      {
        say: 'Why does it work? A named feeling is an idea. A shown moment is an experience, and readers feel experiences.',
        board: {
          title: 'Tell or show',
          lines: [
            'Tell: She was nervous.',
            'Show: She read the same email three times without taking it in.',
            'Tell: The office was old.',
            'Show: The carpet had a path worn from the door to the coffee pot.',
          ],
        },
      },
      { say: "A famous piece of advice, often pinned on Chekhov: don't say the moon is shining — show its glint on broken glass." },
      { say: "He never wrote it in quite those words. But it's good advice, whoever gave it." },
      {
        say: 'Use all five senses. Most writers use only sight. Sound, smell, touch and taste are where a scene comes alive.',
        board: {
          title: 'The five senses',
          lines: [
            'Sight: a coffee ring on the signed lease',
            'Sound: the radiator knocking like someone wants in',
            'Smell: fresh paint over old cigarette smoke',
            'Touch: a banister sticky with years of hands',
            'Taste: the copper of a bitten lip',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence shows rather than tells?',
          replies: [
            'The apartment was dirty.',
            "Last week's dishes crusted in the sink, and the trash smelled sweet and wrong.",
            'It was a very messy place.',
          ],
          right: 1,
          why: 'Specific images, and a smell, let us experience the mess. The others only name it.',
        },
      },
      { say: 'You need not use all five senses at once. One sound and one smell will do more for a moment than a list of everything in it.' },
      {
        say: 'Next: strong verbs. A weak verb leans on an adverb. A strong verb does the job alone.',
        board: {
          title: 'Strong verbs, specific nouns',
          lines: [
            'walked slowly → shuffled, trudged, wandered',
            'said angrily → snapped',
            'a big dog → a mastiff',
            'a nice car → a dented green Volvo',
            'An -ly adverb often marks a weak verb (not always)',
          ],
        },
      },
      { say: "'Walked slowly' could be shuffled, trudged or wandered — each one a different person. The right verb carries the feeling in a single word." },
      { say: 'Specific nouns too. Not a flower: a dandelion. Not a car: a dented green Volvo. Specific things make a world feel real.' },
      {
        check: {
          ask: "Which verb best replaces 'ran quickly'?",
          replies: ['sprinted', 'moved', 'went fast', 'did running'],
          right: 0,
          why: 'One strong verb says it all, and it sounds like a person in a hurry. The others are weaker, or vaguer, than the original.',
        },
      },
      {
        say: 'Watch for filter words: saw, heard, felt, noticed. They put a pane of glass between the reader and the moment.',
        board: {
          title: 'Filter words',
          lines: [
            'She saw the rain start. → The rain started.',
            'He felt the floor shake. → The floor shook.',
            'I noticed the smell of smoke. → Smoke.',
            'Cut saw, heard, felt, noticed, realized — when you can',
          ],
        },
      },
      { say: "'She heard the door slam' keeps us outside, watching her hear it. 'The door slammed' puts us in the room." },
      {
        check: {
          ask: 'Which revision cuts the filter word?',
          replies: [
            'She noticed that the hallway smelled of bleach.',
            'The hallway smelled of bleach.',
            'She could tell the hallway smelled of bleach.',
          ],
          right: 1,
          why: "Without 'noticed' we are in the hallway ourselves. The others keep reporting her noticing it.",
        },
      },
      { say: "A fresh comparison can show in a flash: the radiator knocked like someone wanted in. Skip the tired ones, like 'cold as ice'." },
      { pause: PAUSE },
      {
        say: "Now the honest part. Show, don't tell is not a law. Sometimes telling is the right choice.",
        board: {
          title: 'When to tell',
          lines: [
            'To move fast through time: "Three winters passed."',
            "For small things that don't deserve a scene",
            'To give needed facts quickly',
            'Show the moments that matter; tell the rest',
            'A story that shows everything is exhausting',
          ],
        },
      },
      { say: 'Show what matters most; tell what just gets us there. A story that shows every coffee cup is exhausting to read.' },
      {
        say: "Here's a famous opening that tells, boldly, and works — because the telling is so sharp. It's from 1859.",
        board: {
          title: 'Telling, done well',
          lines: [
            '"It was the best of times, it was the worst of times, ..."',
            '— Charles Dickens, A Tale of Two Cities (1859)',
            "Pure telling, in a pattern you can't forget",
            'Rules serve the reader. Break them on purpose.',
          ],
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between showing and telling, and when is telling the better choice?',
          example: 'Telling names a feeling ("she was sad"). Showing gives the details that make the reader feel it. Tell to move fast or to get past small things; show the moments that matter.',
        },
      },
      {
        code: {
          title: 'Show It',
          kind: 'write',
          prompt: para(
            "Rewrite each told sentence as one to three sentences that show it, with a blank line between them. Use at least one sense besides sight, and don't use the feeling's word or one like it.",
          ),
          starter: lines('Jake was tired.', '', 'The restaurant was busy.', '', 'Amira was happy about the offer.'),
          tests: [
            { name: 'three parts, one for each sentence', paragraphs: [3, 4] },
            { name: 'never names the quality (tired, busy, happy...)', lacks: '\\b(tired|exhausted|sleepy|busy|crowded|packed|happy|glad|excited|thrilled|joyful)\\b', flags: 'i' },
            { name: 'uses a sense besides sight', uses: '\\b(smell\\w*|scent\\w*|sound\\w*|loud\\w*|hum\\w*|clatter\\w*|rang|ring\\w*|tast\\w*|bitter|sweet|sour|salt\\w*|warm\\w*|cool\\w*|cold|hot|rough|smooth|sticky|ache\\w*|buzz\\w*|hiss\\w*|creak\\w*|whisper\\w*|shout\\w*|roar\\w*|clink\\w*|squeal\\w*|laugh\\w*|yawn\\w*|noise\\w*|quiet|silen\\w*|heav\\w*)\\b', flags: 'i' },
            { name: 'between 30 and 150 words', words: [30, 150] },
          ],
          hints: [
            'For each one, picture a moment. What would a camera — and a microphone — pick up?',
            'Tired: what does Jake do with the contract, with his head? Busy: what do you hear in the restaurant?',
            'Happy: what does Amira do, alone in her car, with the letter in her hand?',
          ],
          solution: lines(
            'Jake read the same line of the contract four times, then rested his forehead on the cool edge of the desk.',
            '',
            'Plates clattered, the espresso machine hissed without a break, and the host kept saying "twenty minutes" to people who had already waited twenty.',
            '',
            'Amira read the offer letter in the parking lot, then read it again, and laughed out loud, alone in her car.',
          ),
          review: 'Each rewrite should make the reader feel the quality without naming it: concrete action and detail, at least one sound, smell, touch or taste, and strong verbs — with no "tired", "busy" or "happy", or their synonyms.',
          after: 'I felt all three, and you never named one. That is the whole trick.',
        },
      },
      {
        code: {
          title: 'Strong Verbs',
          kind: 'write',
          prompt: para(
            'This paragraph leans on weak verbs, adverbs and filter words. Rewrite it with strong verbs and specific nouns: no very, really or quickly-style adverbs, no saw or felt, and show the fear without naming it.',
          ),
          starter: 'She walked slowly into the old building and saw that it was really dark. She felt very scared. A big dog ran quickly toward her and barked loudly, and she quickly went back outside.',
          tests: [
            { name: 'no weak adverbs (slowly, quickly, really, very...)', lacks: '\\b(slowly|quickly|loudly|really|very|suddenly|quietly|angrily|sadly|happily)\\b', flags: 'i' },
            { name: 'no filter words (saw, felt, heard, noticed)', lacks: '\\b(saw|felt|heard|noticed|realized)\\b', flags: 'i' },
            { name: 'shows the fear without naming it', lacks: '\\b(scared|afraid|frightened|terrified|fear|fearful)\\b', flags: 'i' },
            { name: 'two to eight sentences', sentences: [2, 8] },
            { name: 'between 25 and 100 words', words: [25, 100] },
          ],
          hints: [
            'Swap each verb-plus-adverb for one strong verb: walked slowly → edged, ran quickly → charged.',
            'Name things: what kind of building? What kind of dog?',
            'Show the fear in her body — her breath, her hands, how fast she is back outside.',
          ],
          solution: 'She edged into the boarded-up mill, where the dark swallowed the light from the doorway after two steps. Her breath came short and shallow. Something heavy scrabbled across the floorboards — a mastiff, all teeth and chain — and its bark cracked off the brick. She was back on the sidewalk before she knew she had turned.',
          review: 'A strong revision swaps each verb-plus-adverb for one precise verb (edged, scrabbled, cracked), names specific things (a mill, a mastiff), drops saw, felt and very, and lets the fear show through her body and her actions instead of the word "scared".',
          after: 'Same events, half the flab, twice the fear. Strong verbs do that.',
        },
      },
      {
        explain: {
          ask: "Explain to a friend why \"show, don't tell\" works — and when telling is better.",
          look: ['feel', 'detail', 'reader', 'tell', 'fast'],
          model: 'Showing gives readers the details and lets them feel the moment themselves, which hits harder than being told the feeling. But telling is better for moving quickly through time or past small things. Show the moments that matter; tell the rest.',
        },
      },
      { say: 'Next time is the last lesson: revision, and your finished piece of flash fiction.' },
    ],
    recap: [
      'Telling names a feeling; showing gives the details that create it.',
      'Use all five senses, not just sight.',
      'Strong verbs and specific nouns beat adverbs and adjectives.',
      'Cut the filter words: saw, heard, felt, noticed.',
      'Show the moments that matter; tell the rest.',
    ],
    words: [
      { term: 'showing', means: 'Giving the details and actions that let the reader feel something for themselves.' },
      { term: 'telling', means: 'Naming a feeling or summing up: "She was nervous." Right for moving fast.' },
      { term: 'sensory detail', means: 'A detail of sight, sound, smell, touch or taste.' },
      { term: 'strong verb', means: 'A precise verb that needs no adverb: trudged, snapped, scrabbled.' },
      { term: 'filter word', means: 'Saw, heard, felt, noticed: words that put the reader one step back from the moment.' },
      { term: 'adverb', means: 'A word that changes a verb, often ending in -ly: slowly, angrily.' },
      { term: 'cliché', means: 'A phrase so worn out readers no longer see it: cold as ice.' },
    ],
    homework: {
      deed: 'Rewrite one page of my writing: show the key moment, cut filter words',
      how: lines(
        '1. Take a page you have written: a story, an essay, even a long message.',
        '2. Circle every adverb ending in -ly, and every saw, heard, felt and noticed.',
        '3. Replace each with a stronger verb, or cut it.',
        '4. Find one named feeling (sad, angry, nervous) and show it instead, with action and a sense besides sight.',
        '5. Read both versions aloud. Keep whichever sounds more alive.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'eng203-5',
    title: 'Revision and Your Flash Fiction',
    minutes: 15,
    goals: [
      'Revise from big to small: story, scenes, sentences, then proofreading',
      'Cut what is not working, read aloud, and use feedback well',
      'Write and revise a complete piece of flash fiction',
    ],
    steps: [
      {
        say: 'Welcome to the last lesson of ENG 203. Today you finish a story. A whole one, short enough to finish today.',
        board: {
          title: 'ENG 203 · Lesson 5: Revision and Your Flash Fiction',
          lines: [
            'Writing is rewriting',
            'Revise big to small',
            'Cut, then read aloud',
            'Feedback',
            'Your flash fiction',
          ],
        },
      },
      { say: 'Here is what every writer knows: the first draft is for you. Revision is for the reader. Most of the real writing happens in revision.' },
      {
        say: "Revise from big to small. Never polish a sentence you might cut tomorrow.",
        board: {
          title: 'Revise big to small',
          lines: [
            '1. The story: is there a want, an obstacle and a change?',
            "2. The scenes: does each one change something? Cut any that don't",
            '3. The sentences: clear? Strong verbs? Shown, not told?',
            '4. Proofread last: spelling, punctuation, the dialogue rules',
          ],
        },
      },
      { say: "First the story. Is the want clear? Does the trouble rise? Does something change at the end? If not, no sentence polishing will save it." },
      { say: "Then the scenes. If a scene changes nothing, cut it, even if you love it. Writers call that killing your darlings." },
      { say: "An English professor, Arthur Quiller-Couch, said it more than a century ago, in a lecture on style: 'Murder your darlings.'" },
      {
        check: {
          ask: 'You wrote a beautiful paragraph about the weather, but the story works without it. What do you do?',
          replies: [
            'Cut it — and save it in another file, if that helps',
            'Keep it, because it is beautiful',
            'Make it longer',
          ],
          right: 0,
          why: "If it doesn't serve the story, it goes. Keep a 'cuts' file. You may use it somewhere else someday.",
        },
      },
      { say: 'Then the sentences. This is where you use everything from last time: strong verbs, specific nouns, no filter words.' },
      {
        say: 'Cut, cut, cut. Many writers aim to lose a tenth of the words between drafts. Flash fiction has no room for a wasted one.',
        board: {
          title: 'Cutting',
          lines: [
            'Cut the warm-up: start where the trouble starts',
            'Cut repeats: say it once, best',
            'Cut very, really, just, suddenly',
            'Cut the ending that explains the story',
            'Trust the reader',
          ],
        },
      },
      { say: "Watch your ending especially. Don't explain what the story meant. If the change is there, the reader feels it. Stop a line early." },
      { say: 'Then read it aloud. Your ear catches what your eye skips: a clunky rhythm, a repeated word, a line no person would say.' },
      {
        check: {
          ask: 'Why read a draft aloud?',
          replies: [
            'Your ear catches clunky rhythm and repeats that your eye skips',
            'It makes the story longer',
            'It only matters for poems',
          ],
          right: 0,
          why: 'Reading aloud slows you down and makes you hear every sentence. Where you stumble, the sentence needs work.',
        },
      },
      { say: 'And let it rest. A day away, even an hour, lets you read it like a stranger would. Strangers are your readers.' },
      {
        code: {
          title: 'Revise It',
          kind: 'write',
          prompt: para(
            'Here is a flabby draft. Revise it to 120 words or fewer. Start at the title office, not with waking up. Cut very, really, just and suddenly, and the filter words felt, saw and realized. And end without explaining the lesson.',
          ),
          starter: `It was a really cold morning in January when Sam suddenly woke up and realized that today was the day of the big closing. He felt very nervous. He got dressed really quickly and drove very fast to the title office, where he saw that the buyer was already sitting at the long table, looking just a little bit annoyed. "Sorry I am late," Sam said nervously. The buyer just looked at him. Sam felt his face get very hot. They signed forty-two pages. When it was over, the buyer suddenly smiled and shook his hand and said, "My dad was late to his own closing too." Sam felt so relieved. In that moment, Sam realized that everyone makes mistakes and that it is important to forgive yourself.`,
          tests: [
            { name: '120 words or fewer (and at least 50)', words: [50, 120] },
            { name: 'starts in the middle — no waking up', lacks: '\\b(woke up|wakes up|got dressed)\\b', flags: 'i' },
            { name: 'no very, really, just or suddenly', lacks: '\\b(very|really|just|suddenly)\\b', flags: 'i' },
            { name: 'no filter words: felt, saw, realized, noticed', lacks: '\\b(felt|saw|realized|noticed)\\b', flags: 'i' },
            { name: 'an ending that does not explain the lesson', lacks: '(important to|the lesson|learned that|the moral|everyone makes mistakes)', flags: 'i' },
            { name: 'dialogue punctuated inside the quotation marks', lacks: PUNCT_OUTSIDE },
          ],
          hints: [
            'Start at the long table: The buyer was already at the long table when Sam ...',
            'Show the nerves and the heat in his face instead of "felt": what does his body do?',
            'End on the handshake, or one image after it — and stop. The reader will understand.',
          ],
          solution: lines(
            'The buyer was already at the long table when Sam pushed into the title office, eleven minutes late, his tie still in his pocket.',
            '',
            `"Sorry I'm late," Sam said.`,
            '',
            "The buyer looked at him and said nothing. Heat climbed Sam's neck. They signed forty-two pages without a word.",
            '',
            'At the last page the buyer capped his pen, smiled, and put out his hand. "My dad was late to his own closing too."',
            '',
            'Sam laughed, too loud and for too long, and shook it.',
          ),
          review: 'A strong revision starts at the title office, not with waking up; cuts very, really, just and suddenly; replaces felt and realized with action (heat climbing his neck); keeps the dialogue tight and correctly punctuated; and ends on an action or image instead of a stated lesson. It should be much shorter and sharper than the draft.',
          after: 'Half the words, twice the story. And you trusted the reader with the ending.',
        },
      },
      { pause: PAUSE },
      {
        say: 'Feedback: ask readers specific questions. Where did you get bored? Where were you confused? What did she want?',
        board: {
          title: 'Getting feedback',
          lines: [
            'Ask: Where did you get bored? Where were you lost?',
            'Ask: What did the character want? What changed?',
            "Listen. Don't defend.",
            'Readers know where it hurts; the cure is yours to find',
            'You decide what to change',
          ],
        },
      },
      { say: 'Readers are usually right that something is wrong, and often wrong about how to fix it. Listen for where it hurts. The fix is yours.' },
      {
        say: 'Now, flash fiction. A complete story, often under a thousand words. Yours will be under four hundred.',
        board: {
          title: 'Flash fiction',
          lines: [
            'A complete story: a want, an obstacle, a change',
            'Start in the middle; one or two scenes',
            'One telling detail per character',
            'An ending that lands without explaining',
            'Every word earns its place',
          ],
        },
      },
      { say: 'Choose a seed from this term — your three-sentence sketch, your character, your scene — and grow it into a whole story.' },
      { say: 'Keep it small: one or two scenes, two or three characters at most. A small story told whole beats a big one told in pieces.' },
      {
        note: {
          prompt: 'Before you write: who is your character, what do they want, what stands in the way, and what changes? One line each.',
          example: 'Rosa, a property manager. Wants: to retire to the coast. In the way: her pension is two years off, and the new owners want her to stay. Change: she leaves now, and takes only one thing with her.',
        },
      },
      {
        code: {
          title: 'Your Flash Fiction',
          kind: 'write',
          prompt: para(
            'Write a complete piece of flash fiction, 150 to 400 words: a character who wants something, an obstacle, and a change by the end. Put its title on the first line.',
            'Start in the middle, use a few lines of dialogue punctuated correctly, and end without explaining. Take your time — your draft is kept, and you can come back to it.',
          ),
          starter: 'Title\n\n',
          tests: [
            { name: 'a title on its own first line', uses: '^\\s*[^\\n]{1,60}\\n' },
            { name: 'between 150 and 420 words (title included)', words: [150, 420] },
            { name: 'four paragraphs or more', paragraphs: [4, null] },
            { name: 'some dialogue in quotation marks', count: QUOTED, min: 2 },
            { name: 'dialogue punctuated inside the quotation marks', lacks: PUNCT_OUTSIDE },
            { name: 'starts in the middle — no waking up', lacks: '\\b(woke up|wakes up|once upon a time)\\b', flags: 'i' },
          ],
          hints: [
            'Write the one-line plan first: who, wants what, what is in the way, what changes.',
            'Open in the middle of the trouble. Then one or two scenes — with a little dialogue — that push toward a choice.',
            'End on an action or an image that shows the change. Then stop. Read it aloud, and cut a tenth.',
          ],
          solution: lines(
            'The Shoebox',
            '',
            "The new owners wanted the manager's office empty by Friday, so Rosa started with the bottom drawer.",
            '',
            'Thirty-one years of holiday cards. Mrs. Abebe from 2C, who sent one every December even after she moved to Phoenix. The Lindqvist twins, who had drawn the building in crayon, all six floors, with Rosa waving from the lobby window.',
            '',
            `"You're keeping all that?" Derek stood in the doorway in a vest with the new company's logo on it. He was twenty-six and called her ma'am.`,
            '',
            `"I'm sorting it."`,
            '',
            `"We'd love you to stay on, you know. Regional manager. Three buildings." He said it the way people offer a mint. "And your pension vests in two more years."`,
            '',
            'She knew exactly when her pension vested. For five years she had kept the date circled in her head, and beyond it a small rented house on the coast with a porch that faced the wrong way for sunsets. She had decided she did not mind.',
            '',
            '"Two years," she said.',
            '',
            '"Two years." He smiled. "Think about it?"',
            '',
            'When he had gone, Rosa sat with the shoebox on her knees. Two more years of boilers and leases and Derek. Two more Decembers. She was sixty-three.',
            '',
            'She typed her letter. It was short. She had been writing short letters to tenants for three decades, and she knew the trick of it: say the thing first.',
            '',
            'Then she left the box for the shredder and took only the drawing, the one where she was waving.',
          ),
          review: 'A strong piece has a title, starts in the middle, gives one character a clear want and a real obstacle, turns at a moment of choice, and ends on a change the reader feels without being told what it means. It shows through action and telling details, keeps the dialogue tight and correctly punctuated, and wastes no words. Comment on the story first (want, obstacle, change), then the scenes, then the sentences — and say what is working before what to fix.',
          after: 'You wrote a story. A whole one, start to finish. Now let it rest a night, read it aloud, and revise it once more.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why you revise from big to small, instead of fixing sentences first.',
          look: ['story', 'scene', 'sentence', 'cut', 'proofread'],
          model: "If the story or a scene doesn't work, you'll cut it — so polishing its sentences first is wasted time. Fix the big things first (the want, the obstacle, the change; scenes that change something), then the sentences, and proofread last.",
        },
      },
      { say: "That's ENG 203. You can shape a story, build a character, write a scene, show what matters, and revise until it sings." },
      { say: 'And you have written a story — a whole one. Most people who say they will write one someday never do. You did. Keep going.' },
    ],
    recap: [
      'The first draft is for you; revision is for the reader.',
      'Revise big to small: the story, the scenes, the sentences, then proofreading.',
      "Cut whatever doesn't serve the story, and save it in a cuts file.",
      'Read it aloud, let it rest, and ask readers where it hurt.',
      'Flash fiction: a whole story, started in the middle, ended without explaining.',
    ],
    words: [
      { term: 'revision', means: 'Re-seeing a draft and changing it, from the story down to the sentences.' },
      { term: 'draft', means: 'One version of a piece of writing. The first is for you.' },
      { term: 'killing your darlings', means: 'Cutting writing you love because the story is better without it.' },
      { term: 'proofreading', means: 'The last pass: spelling, punctuation, typos. Done after everything else.' },
      { term: 'feedback', means: "A reader's response. Trust where it hurts; choose the fix yourself." },
      { term: 'flash fiction', means: 'A complete story told very briefly, often under 1,000 words.' },
    ],
    homework: {
      deed: 'Revise my flash fiction, read it aloud, and share it with one reader',
      how: lines(
        '1. Let your story rest overnight.',
        '2. Read it aloud. Mark every place you stumble.',
        '3. Revise big to small: the want, the obstacle, the change; then the scenes; then the sentences.',
        '4. Cut at least a tenth of the words.',
        '5. Give it to one reader and ask: Where were you bored? Where were you lost? What changed?',
        '6. Revise once more, and save it somewhere safe. It is yours. (Many literary magazines publish flash fiction, if you ever want to send it out.)',
      ),
    },
  },
];
