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
  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'eng203-6',
    title: 'Fixing a Broken Plot',
    minutes: 12,
    goals: [
      'Diagnose why a draft falls flat, using five questions',
      'Make trouble rise, with a real cost at each step',
      'Repair an ending that fizzles, explains or cheats',
    ],
    steps: [
      {
        say: "Welcome to unit two: practice. In unit one you learned the parts of a story. Now you'll use them on drafts that don't work yet.",
        board: {
          title: 'ENG 203 · Lesson 6: Fixing a Broken Plot',
          lines: [
            'Diagnose first, then fix',
            'Make the obstacle real',
            'Make trouble rise, and cost something',
            'A climax that is a choice',
            'Endings that fizzle, explain or cheat',
          ],
        },
      },
      { say: 'Every working writer has a drawer of broken drafts. The skill is not avoiding them. The skill is knowing what is broken and how to fix it.' },
      {
        say: 'Start with a diagnosis. Read the draft cold and ask five questions, in this order. The first no is where you begin repairing.',
        board: {
          title: 'Five questions for a draft',
          lines: [
            '1. Is the want clear by the end of the first paragraph?',
            '2. Is the obstacle specific, and strong enough to matter?',
            '3. Does the trouble get worse, not just longer?',
            '4. Does the climax force a choice?',
            '5. Is something different at the end?',
          ],
        },
      },
      {
        say: "Here's a sick draft. Read it with the five questions in mind.",
        board: {
          title: 'Draft A',
          lines: [
            'Leila wanted the lead in the school play.',
            'She auditioned. She got the part.',
            'Everyone clapped.',
            'The end.',
          ],
        },
      },
      { say: 'The want is clear. But there is no obstacle at all. Nothing stands in her way, so nothing is at stake, and we feel nothing.' },
      {
        check: {
          ask: 'What is the main thing missing from Draft A?',
          replies: [
            'A longer description of the school',
            'Something standing in Leila’s way',
            'A bigger vocabulary',
          ],
          right: 1,
          why: 'She wants something, but nothing blocks her. An obstacle is what turns a list of events into a story.',
        },
      },
      { say: 'To find an obstacle, ask: what is the worst thing that could stand between this person and this want? Then pick one that is specific and personal.' },
      { say: 'A best friend wants the same part. Her voice gives out the night before. Each is a person or a fact, not a vague "it was hard".' },
      {
        say: 'Next, rising trouble. A story is not three obstacles of the same size. Each attempt should cost more than the last.',
        board: {
          title: 'Trouble that rises',
          lines: [
            'Try 1: a small cost. It fails.',
            'Try 2: a bigger cost. It nearly works.',
            'Try 3: a cost she cannot take back.',
            'Stakes = what she loses if she fails or if she wins',
          ],
        },
      },
      {
        check: {
          ask: 'Which sequence of attempts raises the trouble?',
          replies: [
            'Dev knocks, knocks again, then knocks one more time.',
            'Dev asks a neighbor, then begs his boss, then sells his father’s watch.',
            'Dev waits, waits longer, and waits until morning.',
          ],
          right: 1,
          why: 'Each try costs him more and gets more personal. In the other two, the size of the problem never changes. It just repeats.',
        },
      },
      { say: 'Now the climax. The strongest turning points are choices between two things the character wants, or two things she values. Both cost her.' },
      { say: 'A choice also shows who she is. Do not have luck, a rescue or a speech solve the problem. Let her choose, and pay for it.' },
      {
        say: 'Finally, endings. Three bad endings account for most broken ones. Learn to spot them in your own draft.',
        board: {
          title: 'Three broken endings',
          lines: [
            'The fizzle: it just stops, and nothing changed',
            'The explainer: a last paragraph telling us the lesson',
            'The cheat: it was a dream, or luck fixes it',
            'The fix: end on an action or image that shows the change',
          ],
        },
      },
      {
        check: {
          ask: 'Which ending is a cheat?',
          replies: [
            'Theo locks the old bakery and walks away without looking back.',
            'Theo realized that family is more important than money.',
            'Theo woke up. It had all been a dream.',
          ],
          right: 2,
          why: 'A dream erases the story the reader just lived. The second is an explainer, the first is a fine ending that shows the change.',
        },
      },
      { say: 'To fix an ending, go back to the want. Ask what the opening promised, and give the reader that answer, even if the answer is no.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Repair Draft A',
          kind: 'write',
          prompt: para(
            'Repair Draft A. Write five to eight sentences about Leila and the part in the play.',
            'Give her a specific obstacle, trouble that costs her something, a choice, and an ending that shows a change. No dreams, no "everyone clapped".',
          ),
          starter: 'Leila wanted the lead in the school play. She auditioned. She got the part and everyone clapped.',
          tests: [
            { name: 'five to eight sentences', sentences: [5, 8] },
            { name: 'between 50 and 130 words', words: [50, 130] },
            { name: 'Leila is in it', uses: 'Leila' },
            { name: 'something stands in her way', uses: '\\b(but|until|except|refus\\w*|won.t|can.t|cannot|blocks?|blocked|stands? in)\\b', flags: 'i' },
            { name: 'something is at stake', uses: '\\b(lose|lost|risk\\w*|cost\\w*|only chance|last chance|or else|give up|gives up|trade[sd]?)\\b', flags: 'i' },
            { name: 'she makes a choice', uses: '\\b(chooses?|chose|decides?|decided|picks?|picked|instead|rather than)\\b', flags: 'i' },
            { name: 'no dream or applause ending', lacks: '\\b(it was all a dream|woke up|happily ever after|everyone clapped)\\b', flags: 'i' },
          ],
          hints: [
            'Give her a rival with a face: a best friend who wants the same part.',
            'Raise the cost: she loses her voice the night before, and a trick would guarantee the part but cost her friend.',
            'End on an action that shows what changed, such as what she does with the script.',
          ],
          solution: 'Leila wanted the lead in the school play more than anything. But Priya, her best friend, wanted it too, and the director could only choose one. Leila rehearsed for a week, then lost her voice the night before auditions. She could skip the audition and lose the part for good, or she could croak through it and risk being laughed at. She chose to sing in a whisper, and her voice cracked on the high note. The director gave Priya the lead, and Leila carried the understudy script home, still grinning.',
          review: 'A strong repair gives Leila a specific obstacle (a person or a fact), trouble that costs her something, a real choice, and an ending that shows a change through action or image, without explaining the moral or using a dream.',
          after: 'Now I care whether she gets it. That is the difference between a list and a story.',
        },
      },
      {
        code: {
          title: 'Write the Choice',
          kind: 'write',
          prompt: para(
            'Marcus works the night shift on a loading dock. His daughter has a recital at 7:00. A coworker calls in sick, a truck is due at 6:30, and his boss says nobody leaves.',
            'Write the turning point in three to six sentences: the moment Marcus chooses. Show it through what he does. Do not explain the lesson.',
          ),
          starter: 'Marcus thought about it for a while and realized that family matters more than work.',
          tests: [
            { name: 'three to six sentences', sentences: [3, 6] },
            { name: 'between 40 and 110 words', words: [40, 110] },
            { name: 'Marcus is in it', uses: 'Marcus' },
            { name: 'both wants are in play: the recital and the job', uses: 'recital', flags: 'i' },
            { name: 'the job side is in play too', uses: '\\b(truck|dock|boss|shift|forklift|pallets?)\\b', flags: 'i' },
            { name: 'no explaining the lesson', lacks: '\\b(realized that|learned that|the lesson|moral|more important than)\\b', flags: 'i' },
          ],
          hints: [
            'Put both pulls in one moment: the truck backing in while he looks at the clock.',
            'Show the choice with an action: he hangs up the vest, or he texts his daughter.',
            'End on what it costs him. Then stop.',
          ],
          solution: 'The truck was backing toward the dock at 6:31, and the clock over the door said he would miss the first song. Marcus held his vest in both hands. His boss watched from the office window. He thought of the recital program folded in his glove box, with Maya’s name on page two. He hung the vest on its hook and said, "Write me up." Then he ran for the lot, not knowing if he would have a job in the morning.',
          review: 'A strong turning point puts the recital and the job in the same moment, shows Marcus choosing through action and detail (not by thinking about values), lets the choice cost him something, and does not state the lesson.',
          after: 'He chose, it cost him, and you never needed to be told what it meant. That is a climax.',
        },
      },
      {
        note: {
          prompt: 'Think of a movie or story whose ending let you down. Which of the five questions did it fail? How would you fix it?',
          example: 'A thriller where the hero was saved by a random rescue at the end. It failed question four: no choice. I would make him choose between saving the girl and the evidence.',
        },
      },
      { say: 'Diagnose, then repair, one question at a time. Next time we work on the people in the story.' },
    ],
    recap: [
      'Diagnose with five questions: want, obstacle, rising trouble, a choice, a change.',
      'An obstacle should be specific and personal, a person or a fact, not “it was hard”.',
      'Trouble rises when each attempt costs more than the last.',
      'A climax is a choice that costs, and ends fix by showing the change, not explaining it.',
    ],
    words: [
      { term: 'stakes', means: 'What a character stands to lose, or gain, in the story.' },
      { term: 'rising action', means: 'Trouble that gets steadily harder, building toward the turning point.' },
      { term: 'climax', means: 'The turning point: the biggest choice or clash in the story.' },
      { term: 'diagnosis', means: 'Finding what is wrong with a draft before fixing it.' },
      { term: 'cheat ending', means: 'A way out that does not come from the character, like a dream or luck.' },
    ],
    homework: {
      deed: 'Diagnose one weak draft or story with the five questions, then repair it',
      how: lines(
        '1. Pick a draft of your own, or one of your story sketches from unit one.',
        '2. Answer the five questions about it, yes or no, and write one sentence for each no.',
        '3. Fix the first no: sharpen the want, add a specific obstacle, or raise the cost.',
        '4. Rewrite the ending so it shows a change through an action or an image.',
        '5. Save the old and new versions together, so you can see what changed.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'eng203-7',
    title: 'Character Under Pressure',
    minutes: 12,
    goals: [
      'Reveal a character through a costly choice, not a description',
      'Give two characters voices a reader could tell apart',
      'Test a character with a contradiction and a "would never say" list',
    ],
    steps: [
      {
        say: 'Last time we repaired plots. Today, characters. You know the telling detail from unit one. Now we put people under pressure and see what they do.',
        board: {
          title: 'ENG 203 · Lesson 7: Character Under Pressure',
          lines: [
            'Pressure shows character',
            'Choices that cost something',
            'Contradictions make people real',
            'Voice: could we tell them apart?',
          ],
        },
      },
      { say: 'Here is a truth writers learn the hard way: you do not know a person until you see what they do when it costs them. Characters are the same.' },
      {
        say: 'A character who is kind when it is easy has told us nothing. Make the kind choice expensive and see if they still make it.',
        board: {
          title: 'The pressure test',
          lines: [
            '1. Give her something she wants badly',
            '2. Make the easy choice and the right choice different',
            '3. Make the right one cost her',
            '4. Let her choose, in action, on the page',
          ],
        },
      },
      { say: 'Say Imani works a cash register. At closing, the drawer is twenty dollars over. Her manager says, "Leave it. Nobody will know."' },
      { say: 'What does she do? She might tuck the bill into her pocket, or into the tip jar, or call the customer back. Each answer is a different person.' },
      {
        check: {
          ask: 'Why is the extra twenty dollars good for revealing character?',
          replies: [
            'It is a lot of money',
            'The easy choice and the right choice differ, and the choice costs her',
            'It makes the scene longer',
          ],
          right: 1,
          why: 'Pressure is a conflict between what is easy and what is right, with a price. How she handles it tells us who she is. The size of the sum hardly matters.',
        },
      },
      {
        say: 'Next, contradiction. Real people do not match their labels. Give your character one trait that cuts against another.',
        board: {
          title: 'Contradictions',
          lines: [
            'A generous man who never lets anyone pay for dinner',
            'A shy woman who sings loudly in the car',
            'A tough coach who keeps every thank-you note',
            'Pick one thing that cuts against the main trait',
          ],
        },
      },
      { say: 'The contradiction is where the surprise lives. It is often what the reader remembers about a person long after the plot is gone.' },
      {
        check: {
          ask: 'Which character has a contradiction?',
          replies: [
            'A brave firefighter who rushes into every blaze',
            'A cheerful waiter who is always smiling',
            'A strict teacher who hides a jar of candy for kids who need it',
          ],
          right: 2,
          why: 'Strict and secretly soft pull against each other, so we want to know more. The other two are one trait repeated.',
        },
      },
      { say: 'Now voice. Two people in a story should not sound the same. Voice comes from word choice, sentence length, and what a person will not say.' },
      {
        say: 'Imagine the same request from three people. Each one asks for a ride, and each is clearly different.',
        board: {
          title: 'Same request, three voices',
          lines: [
            'Teen: "Can you drive me? Like, now?"',
            'Grandmother: "If it is no trouble, dear."',
            'Lawyer: "I would appreciate a lift."',
            'Length, word choice and manners tell us who is talking',
          ],
        },
      },
      { say: 'A quick test: cover the tags. Remove every "she said" from a page. Can you still tell who is speaking? If not, the voices are too alike.' },
      { say: 'A trick for voice: make a list of things your character would never say. A tough sergeant never says "pretty please". That list teaches you the voice.' },
      { pause: PAUSE },
      {
        code: {
          title: 'One Request, Three Voices',
          kind: 'write',
          prompt: para(
            'Write the same request three times, as three different people asking to borrow a car: a teenager, a grandmother and a lawyer.',
            'Put each in quotation marks, one paragraph each. Say what you want in each line, but do not use the same words twice.',
          ),
          starter: lines('"Can I borrow the car?"', '', '"Can I borrow the car?"', '', '"Can I borrow the car?"'),
          tests: [
            { name: 'three paragraphs', paragraphs: [3, 3] },
            { name: 'three quoted lines', count: QUOTED, min: 3 },
            { name: 'the word car in each', count: '\\bcar\\b', min: 3, flags: 'i' },
            { name: 'between 30 and 110 words', words: [30, 110] },
            { name: 'punctuation inside the quotation marks', lacks: PUNCT_OUTSIDE },
            { name: 'not the same words three times', lacks: '^(.{12,})$[\\s\\S]*^\\1$', flags: 'm' },
          ],
          hints: [
            'The teenager is quick and casual: short, with slang or a rush.',
            'The grandmother is polite and roundabout. The lawyer is careful and formal.',
            'Make each line a different length, and give each a different way to say please.',
          ],
          solution: lines(
            '"Yo, can I take the car tonight? I will fill it up, I swear."',
            '',
            '"If it is not too much trouble, dear, might I use the car for an hour? I would be ever so grateful."',
            '',
            '"I would like to borrow the car this evening. I will return it by ten, with a full tank."',
          ),
          review: 'A strong answer gives three clearly different voices through word choice, length and manners (casual, roundabout and polite, formal and exact), each asking for the car, each in quotation marks with the punctuation inside.',
          after: 'Cover the names and I still know who is who. That is voice.',
        },
      },
      {
        code: {
          title: 'Imani and the Twenty',
          kind: 'write',
          prompt: para(
            'Imani is closing the register. The drawer is twenty dollars over. Her manager says, "Leave it. Nobody will know."',
            'Write four to seven sentences showing what Imani does, through action and detail. Do not use trait words like honest, greedy or nervous.',
          ),
          starter: 'Imani was an honest person, so she did the right thing.',
          tests: [
            { name: 'four to seven sentences', sentences: [4, 7] },
            { name: 'between 45 and 120 words', words: [45, 120] },
            { name: 'Imani is in it', uses: 'Imani' },
            { name: 'the money is in it', uses: '\\b(twenty|\\$20|bill|drawer|register|cash)\\b', flags: 'i' },
            { name: 'no trait words', lacks: '\\b(honest|honesty|dishonest|greedy|nervous|brave|selfish|kind|good person)\\b', flags: 'i' },
            { name: 'she does something', uses: '\\b(folds?|folded|slides?|slid|picks?|picked|calls?|called|puts?|put|counts?|counted|locks?|locked|pockets?|pocketed|reaches?|reached|holds?|held)\\b', flags: 'i' },
          ],
          hints: [
            'Show her hands first: she counts the drawer twice.',
            'Give her a small physical detail that tells us what she is thinking.',
            'Let the reader decide what the choice says. End on an action.',
          ],
          solution: 'Imani counted the drawer twice, and both times it came to twenty dollars over. Her manager was already holding the door, jingling his keys. "Leave it," he said. "Nobody will know." She slid the bill out, smoothed it flat, and clipped it to the day’s receipt with a note: Over by $20, till 2. Then she locked the drawer and turned off the lights.',
          review: 'A strong answer shows Imani’s choice through concrete action and detail (counting, handling the bill, a note) and uses no trait words; the reader infers the character, and the choice has a visible cost or tension.',
          after: 'No one told me what kind of person she is, and I know. That is the whole trick.',
        },
      },
      {
        explain: {
          ask: 'Explain how you reveal a character through a choice, instead of describing them.',
          look: ['pressure', 'choice', 'cost', 'action', 'show'],
          model: 'Put the character in a spot where the easy choice and the right choice differ, and make the right one cost something. Then show what they do, in action. We learn who they are from the choice, not from being told.',
        },
      },
      { say: 'Good. Next time we sharpen dialogue, where voice and pressure meet.' },
    ],
    recap: [
      'People are revealed by what they choose when the choice costs them.',
      'Set the easy choice against the right one, and make the right one expensive.',
      'A contradiction makes a character real and memorable.',
      'Cover the tags: if you cannot tell who speaks, the voices are too alike.',
    ],
    words: [
      { term: 'pressure', means: 'A situation that forces a character to choose, with something to lose.' },
      { term: 'contradiction', means: 'Two traits in one person that pull against each other.' },
      { term: 'voice', means: 'How a character sounds: word choice, sentence length, manners.' },
      { term: 'trait word', means: 'A label like honest or shy. Show the trait through action instead.' },
    ],
    homework: {
      deed: 'Write a one-page scene of a character under pressure, in action only',
      how: lines(
        '1. Pick a character from your own stories, or invent one: a want, plus one contradiction.',
        '2. Choose a moment where the easy choice and the right one differ, and the right one costs.',
        '3. Write one page showing what they do. No trait words, no explaining.',
        '4. Cover every tag and read the dialogue aloud. Can a friend tell who speaks?',
        '5. Fix any two voices that sound alike. Keep the page.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'eng203-8',
    title: 'Dialogue Drills: Subtext and Beats',
    minutes: 13,
    goals: [
      'Cut dialogue that says exactly what the character feels',
      'Use action beats and plain "said" tags, punctuated correctly',
      'Fix the usual dialogue mistakes in a draft',
    ],
    steps: [
      {
        say: 'You know the rules of dialogue from unit one: subtext, short lines, American punctuation. Today you drill them on drafts that go wrong.',
        board: {
          title: 'ENG 203 · Lesson 8: Dialogue Drills',
          lines: [
            'On-the-nose dialogue and subtext',
            'Beats and tags',
            'Talking heads and info dumps',
            'Punctuation checks',
          ],
        },
      },
      { say: 'The commonest dialogue mistake is the on-the-nose line, where a character says exactly what they feel. Real people almost never do.' },
      {
        say: 'Compare these two. The first is the draft. The second is the repair.',
        board: {
          title: 'On the nose, and fixed',
          lines: [
            'Draft: "I am angry that you forgot my birthday."',
            'Fixed: "Nice of you to stop by." She kept washing a plate.',
            'The anger is in what she does and does not say',
            'Subtext: the meaning under the words',
          ],
        },
      },
      { say: 'The repair works because the reader does the work. We hear the chill and see the plate. We feel the anger without a label on it.' },
      {
        check: {
          ask: 'Which line has subtext?',
          replies: [
            '"I am so jealous of your promotion."',
            '"Congratulations. I am sure the extra hours will be worth it."',
            '"I feel sad because you are leaving."',
          ],
          right: 1,
          why: 'The words are polite, and the meaning is something else. The other two just announce the feeling, which leaves nothing to read between the lines.',
        },
      },
      {
        say: 'Next, beats. A beat is a small action between lines. It tells us who is talking and what the body is doing, and it can carry the subtext.',
        board: {
          title: 'Tags and beats',
          lines: [
            'Tag: "Fine," she said.',
            'Beat: "Fine." She shut the drawer.',
            'Use said. It disappears; shouted, hissed and sighed distract',
            'A beat is its own sentence, so it starts with a capital',
          ],
        },
      },
      { say: 'Watch the punctuation. A tag joins the line with a comma: "Fine," she said. A beat is a separate sentence, so the quote ends with a period.' },
      {
        check: {
          ask: 'Which is punctuated correctly?',
          replies: [
            '"I am done", she said.',
            '"I am done." she said.',
            '"I am done," she said.',
          ],
          right: 2,
          why: 'The comma goes inside the quotation marks, and the tag stays lowercase because it is part of the same sentence. The first puts the comma outside. The second ends the sentence early.',
        },
      },
      {
        say: 'Two more mistakes to hunt. The first is the talking head: pages of lines with no place, no body, nothing but voices in white space.',
        board: {
          title: 'Two more mistakes',
          lines: [
            'Talking heads: add a beat, a place, an object in the hand',
            'Info dump: "As you know, Bob, our company was founded..."',
            'People do not tell each other what both already know',
            'Let the facts leak out in conflict instead',
          ],
        },
      },
      { say: 'The second is the info dump. If both already know something, they would not say it. Find a reason, and a fight, for the fact to come out.' },
      {
        check: {
          ask: 'Which line is an info dump?',
          replies: [
            '"As you know, we have been married for twelve years and have two children."',
            '"Twelve years, and you still leave the milk out."',
            '"Where are the kids?"',
          ],
          right: 0,
          why: 'Nobody tells their spouse how long they have been married. The second slips the same fact into an argument, which is how a real person would say it.',
        },
      },
      { say: 'Say a mother and son argue about a phone. The fight is never about the phone, and the best dialogue lets us hear what it is really about.' },
      { say: 'Also watch for dialogue that is too polite and too complete. Real people interrupt, trail off and answer a different question than the one asked.' },
      { say: 'When you edit dialogue, read it aloud with a friend, one voice each. Wherever you trip, or the line sounds like an essay, it needs a rewrite.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Fix the Fight',
          kind: 'write',
          prompt: para(
            'Here is a scene with every mistake. Rewrite it in 50 to 120 words. Keep the quarrel but move the feeling into subtext and action.',
            'Use plain "said" tags or action beats. Punctuate the dialogue correctly, and let the facts come out in the argument.',
          ),
          starter: lines(
            '"I am so angry that you forgot our anniversary," Dana exclaimed furiously.',
            '',
            '"I am sorry, but I was very busy at work and I feel guilty," Ray declared sadly.',
          ),
          tests: [
            { name: 'between 50 and 120 words', words: [50, 120] },
            { name: 'at least three quoted lines', count: QUOTED, min: 3 },
            { name: 'punctuation inside the quotation marks', lacks: PUNCT_OUTSIDE },
            { name: 'no fancy tags', lacks: '\\b(exclaimed|declared|hissed|snarled|retorted|furiously|sadly|angrily)\\b', flags: 'i' },
            { name: 'no named feelings in speech', lacks: '"[^"]*\\b(I am|I feel|I\'m) (so |very )?(angry|sad|guilty|upset|jealous|hurt)\\b', flags: 'i' },
            { name: 'at least one action beat', uses: '\\b(set|put|picked|turned|shut|slid|stirred|wiped|kept|dropped|reached|stared|folded|washed)\\b', flags: 'i' },
          ],
          hints: [
            'Give Dana something to do with her hands: a plate, a candle, a coat.',
            'Make Ray dodge: he answers a different question.',
            'Let the anniversary come out in one clipped line, not an announcement.',
          ],
          solution: lines(
            'Dana set two plates on the table, then took one back. The candle between them had burned down to a stub.',
            '',
            '"Traffic?" she said.',
            '',
            '"The Henderson file." Ray loosened his tie. "You know how it gets."',
            '',
            '"I do." She scraped his plate into the trash, candle and all. "Twelve years, and I know exactly how it gets."',
          ),
          review: 'A strong rewrite keeps the quarrel but puts the anger and guilt into action and what is left unsaid (a plate taken back, a dodged answer), uses plain said tags or beats, lets the anniversary surface naturally, and punctuates the dialogue correctly.',
          after: 'Not one feeling named, and I felt all of them. That is subtext.',
        },
      },
      {
        code: {
          title: 'Punctuation Drill',
          kind: 'write',
          prompt: para(
            'Fix the punctuation. Rewrite the lines so every quotation mark closes correctly, the commas and periods go inside, and tags stay lowercase.',
            'Keep all four lines and the same words.',
          ),
          starter: lines(
            '"Where were you", Mia asked.',
            '"At the bus stop". Sam picked up his bag.',
            '"For three hours"? she said.',
            '"I lost track of time." he said.',
          ),
          tests: [
            { name: 'punctuation inside the quotation marks', lacks: PUNCT_OUTSIDE },
            { name: 'a comma before each tag (Mia asked, he said)', count: '[,][”"]\\s(Mia asked|he said)', min: 1, flags: 'i' },
            { name: 'tags that follow a comma start lowercase', lacks: '[,][”"]\\s(She|He) (said|asked)' },
            { name: 'the question mark is inside the quotation marks', uses: '\\?[”"]', flags: '' },
            { name: 'all four lines are still there', count: QUOTED, min: 4 },
            { name: 'the words are kept: bus stop and three hours', uses: 'bus stop[\\s\\S]*three hours', flags: 'i' },
          ],
          hints: [
            'Move each comma inside the quote, before the closing mark: "Where were you," Mia asked.',
            'A period after a closing quote belongs inside it too: "At the bus stop." Sam picked up his bag.',
            'A question mark belongs inside when the quoted words are the question: "For three hours?" she said.',
          ],
          solution: lines(
            '"Where were you?" Mia asked.',
            '"At the bus stop." Sam picked up his bag.',
            '"For three hours?" she said.',
            '"I lost track of time," he said.',
          ),
          review: 'A strong answer puts every comma, period and question mark inside the closing quotation marks and keeps tags lowercase when a comma or question mark joins them to the line.',
          after: 'Clean. Careful punctuation is what makes dialogue easy to read, and it is what editors look for first.',
        },
      },
      {
        note: {
          prompt: 'Listen to a real conversation today, or recall one. Write down one thing a person said that meant something else. What was the subtext?',
          example: 'My manager said, "Interesting plan," and moved on. The subtext was that she hated it and would not argue.',
        },
      },
      { say: 'That is dialogue practice. Real people say less than they mean, and your characters should too.' },
    ],
    recap: [
      'Cut on-the-nose lines. Let feelings leak out through what is not said and what hands do.',
      'Use plain said tags or action beats. A beat is its own sentence.',
      'Commas and periods go inside the closing quotation marks, and a tag after a comma stays lowercase.',
      'Hunt for talking heads and info dumps by reading the scene aloud.',
    ],
    words: [
      { term: 'subtext', means: 'The meaning under the words: what a character means but does not say.' },
      { term: 'action beat', means: 'A small action between lines of dialogue, written as its own sentence.' },
      { term: 'dialogue tag', means: 'Words like “she said” that tell us who is speaking.' },
      { term: 'on the nose', means: 'Dialogue that states the feeling outright, leaving nothing to read.' },
      { term: 'info dump', means: 'Dialogue where characters tell each other what both already know.' },
    ],
    homework: {
      deed: 'Take one page of dialogue from my own writing and run the five dialogue checks',
      how: lines(
        '1. Take a page of your own dialogue, or write a 150-word argument between two people.',
        '2. Underline every line that names a feeling outright. Rewrite each as action or subtext.',
        '3. Replace fancy tags with said or an action beat. Check the punctuation line by line.',
        '4. Read it aloud with a friend, one voice each, and mark where either of you trips.',
        '5. Keep both the old and the new page.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'eng203-9',
    title: 'Revising in Passes',
    minutes: 13,
    goals: [
      'Make a reverse outline to see what each scene really does',
      'Cut a tenth of a draft without losing the story',
      'Check your own work by reading aloud and resting the draft',
    ],
    steps: [
      {
        say: 'You revised a flash story in unit one. Now the harder case: a longer draft you have lived with, where you cannot see the problems any more.',
        board: {
          title: 'ENG 203 · Lesson 9: Revising in Passes',
          lines: [
            'The reverse outline',
            'Cut a tenth',
            'Read aloud, rest, version',
            'One pass, one job',
          ],
        },
      },
      { say: 'The trouble with your own draft is that your head fills in what is missing. You remember what you meant, not what is on the page.' },
      {
        say: 'A reverse outline fixes that. After the draft, you outline what is actually there, one line per scene.',
        board: {
          title: 'The reverse outline',
          lines: [
            'One line per scene: what happens',
            'Next to it: what changes (want, trouble, or knowledge)',
            'No change? Cut it, merge it, or give it one',
            'Look at the line of lines: does trouble rise?',
          ],
        },
      },
      { say: 'It is a map of the real draft. Scenes that change nothing show up fast, and so do three scenes in a row that do the same job.' },
      {
        check: {
          ask: 'A scene in your reverse outline changes nothing. What do you do?',
          replies: [
            'Leave it because you worked hard on it',
            'Cut it, merge it with another scene, or give it a change',
            'Make it longer so it matters',
          ],
          right: 1,
          why: 'A scene earns its place by changing something: the want, the trouble or what we know. If it does not, cut it, fold its best part into another scene, or make it change something.',
        },
      },
      {
        say: 'Then cut a tenth. Many first drafts carry about that much padding. Do the math first so the goal is real.',
        board: {
          title: 'Where the padding hides',
          lines: [
            'The warm-up: the first paragraph before the trouble',
            'Repeated beats: the same point made twice',
            'Filter words: felt, saw, noticed, began to',
            'The explaining ending',
          ],
        },
      },
      { say: 'Padding is not a sin. It is what first drafts are made of. You cannot cut what you have not written, so write long, and then trim.' },
      { say: 'Use the search tool in your word processor. Search for "began to", "started to", "very", "just", "suddenly", "that", and "felt". Judge each hit.' },
      {
        check: {
          ask: 'Which cut loses nothing?',
          replies: [
            '"She began to run" becomes "She ran."',
            '"She ran to the door" becomes "She ran."',
            '"The key broke" becomes "Something happened."',
          ],
          right: 0,
          why: 'Began to adds nothing, so the shorter line is stronger. The second loses where she ran, and the third loses the fact.',
        },
      },
      {
        say: 'Revise in passes, one job at a time. Never fix a comma in a scene you may cut.',
        board: {
          title: 'Passes, in order',
          lines: [
            '1. Structure: want, trouble, change',
            '2. Scenes: the reverse outline',
            '3. Sentences: verbs, cuts, rhythm',
            '4. Proofread last: spelling, punctuation, dialogue marks',
          ],
        },
      },
      { say: 'Then rest the draft. A day is best, an hour is better than nothing. Rested, you read as a stranger and see the gaps your memory was covering.' },
      { say: 'Read it aloud, slowly, from paper if you can. Mark each place you stumble, and each place you got bored. Those are your repair list.' },
      { say: 'Save versions as you go: story_v1, story_v2, story_v3. A cuts file holds what you remove. You will not feel afraid to cut when you can get it back.' },
      { pause: PAUSE },
      {
        solve: {
          title: 'The Tenth',
          prompt: 'Your draft is 950 words. You cut one tenth of it. How many words are left?',
          answer: 855,
          unit: 'words',
          hints: [
            'A tenth of 950 is 95.',
            'Subtract: 950 − 95.',
            'The draft ends at 855 words.',
          ],
          solution: 'One tenth of 950 is 95. 950 − 95 = 855 words.',
          after: 'A tenth is a small cut that makes a big difference.',
        },
      },
      {
        code: {
          title: 'Reverse Outline',
          kind: 'write',
          prompt: para(
            'Here is a story, in brief. A diner waitress, Ruth, is told the diner will close. She polishes the counter. She argues with the owner about the lease. She finds a note from her late husband in the till drawer. She argues with the owner again, about the same lease. She signs the closing papers.',
            'Write a reverse outline of four to six lines. Begin each line with "Scene 1:", "Scene 2:" and so on, say what happens, and say what changes. Then add one last line starting "Cut:" naming the scene that changes nothing.',
          ),
          starter: 'Ruth polishes the counter and the diner closes.',
          tests: [
            { name: 'at least four lines that start with Scene and a number', count: '^Scene [0-9]+:', min: 4, flags: 'm' },
            { name: 'no more than six scene lines', count: '^Scene [0-9]+:', max: 6, flags: 'm' },
            { name: 'says what changes', count: '\\b(changes?|learns?|decides?|now|shifts?|realizes?|loses?|accepts?)\\b', min: 3, flags: 'i' },
            { name: 'a Cut: line', uses: '^Cut:', flags: 'm' },
            { name: 'between 50 and 150 words', words: [50, 150] },
          ],
          hints: [
            'One line each: Scene 1: Ruth polishes the counter. Change: she stays quiet about what she knows.',
            'Notice the scene where Ruth argues again about the same lease: nothing is different afterward.',
            'End with: Cut: the second lease argument, because it repeats the first.',
          ],
          solution: lines(
            'Scene 1: Ruth polishes the counter after hearing the news. Change: she learns the diner will close.',
            'Scene 2: She argues with the owner about the lease. Change: she learns there is no way to save it.',
            'Scene 3: She finds a note from her late husband in the till. Change: she now has a reason to stay or to let go.',
            'Scene 4: She argues with the owner again about the same lease. Change: none, it repeats scene 2.',
            'Scene 5: She signs the closing papers. Change: she decides to let go.',
            'Cut: scene 4, the second lease argument, because nothing changes in it.',
          ),
          review: 'A strong reverse outline has one line per scene with what happens and what changes, notices that the second lease argument repeats the first and changes nothing, and names it as the cut.',
          after: 'The map shows the flat spot at once. That is why writers outline backward.',
        },
      },
      {
        code: {
          title: 'Cut a Tenth',
          kind: 'write',
          prompt: para(
            'Cut the padding. Rewrite the paragraph to 85 words or fewer without losing the facts: the rain, the lost key, the landlord and the locked door.',
            'No "very", "really", "just", "suddenly", "began to", "started to".',
          ),
          starter: 'It was a very rainy evening when Omar really started to feel that he had probably lost his key. He began to search through all of his pockets, and then he suddenly realized that it was just not there at all. He started to walk across the street to ask the landlord, who was unfortunately not home, and so Omar just stood in the rain at the locked door of his building for a very long time, feeling cold and wet.',
          tests: [
            { name: 'between 40 and 85 words', words: [40, 85] },
            { name: 'no padding words', lacks: '\\b(very|really|just|suddenly|began to|started to|begins to|starts to)\\b', flags: 'i' },
            { name: 'the rain is still there', uses: '\\brain', flags: 'i' },
            { name: 'the key is still there', uses: '\\bkey\\b', flags: 'i' },
            { name: 'the landlord is still there', uses: 'landlord', flags: 'i' },
            { name: 'the locked door is still there', uses: '\\b(locked|door)\\b', flags: 'i' },
          ],
          hints: [
            'Search the paragraph for began to, started to, very, really, just and suddenly. Cut each, or use a stronger verb.',
            'Fix filter words: replace “felt that he had probably lost his key” with what he does.',
            'Cut “for a very long time”. Show the time with a detail instead.',
          ],
          solution: 'Rain fell steadily. Omar patted his pockets twice, then a third time, but the key was gone. He crossed the street to the landlord’s door and knocked. No answer. He stood back under the awning of his own locked building, water running down his collar, watching the porch light across the street go off.',
          review: 'A strong answer keeps every fact (the rain, the lost key, the landlord, the locked door) while cutting padding words and filter phrases, in 85 words or fewer, with stronger verbs and a concrete detail instead of the vague closing.',
          after: 'Much shorter and nothing lost. That is what revision is for.',
        },
      },
      {
        note: {
          prompt: 'Which of your own habits do you most need to watch when you revise: padding, repeating yourself, an explaining ending? What will you search for?',
          example: 'I repeat myself. I will do a reverse outline and search for scenes with the same job.',
        },
      },
      { say: 'Revision is a skill you can practice like any other. Next unit, we use these skills on the job.' },
    ],
    recap: [
      'A reverse outline shows what each scene really does. Cut, merge or fix any scene that changes nothing.',
      'Cut a tenth: padding hides in warm-ups, repeats and filter words.',
      'Revise in passes: structure, scenes, sentences, then proofreading last.',
      'Rest the draft, read it aloud, and save versions and a cuts file.',
    ],
    words: [
      { term: 'reverse outline', means: 'An outline made after drafting: one line per scene, saying what happens and what changes.' },
      { term: 'padding', means: 'Words that add length but nothing else: very, just, began to, repeats.' },
      { term: 'pass', means: 'One read-through of a draft with one job, like checking structure.' },
      { term: 'cuts file', means: 'A file where you keep what you remove, so cutting never feels final.' },
      { term: 'version', means: 'A saved copy of a draft at one stage, like story_v2.' },
    ],
    homework: {
      deed: 'Make a reverse outline of a draft of mine, then cut a tenth of it',
      how: lines(
        '1. Take a draft of at least 500 words: a story from this class, or a long email or essay.',
        '2. Write one line per scene or paragraph: what happens and what changes.',
        '3. Mark any line where nothing changes. Cut it, merge it, or give it a change.',
        '4. Work out a tenth of the word count and cut that much. Search for began to, very, just, felt.',
        '5. Read it aloud, and save both versions plus a cuts file.',
      ),
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'eng203-10',
    title: 'The Brand Story: An About Page That Works',
    minutes: 13,
    goals: [
      'Interview a client and gather the true facts of their story',
      'Write a short About page with the customer as the hero',
      'Send a draft the way a working writer does, with questions',
    ],
    steps: [
      {
        say: "Welcome to unit three: on the job. Stories sell things. Today you'll do what a freelance writer or a small marketing team does every week.",
        board: {
          title: 'ENG 203 · Lesson 10: The Brand Story',
          lines: [
            'The client brief: ask before you write',
            'The customer is the hero, the business is the guide',
            'Concrete beats adjectives',
            'Never invent a fact',
            'Send the draft with questions',
          ],
        },
      },
      { say: 'Your client is Marisol Reyes. She runs Third Gear Bikes, a small repair shop, and she needs an About page for her new website. She hates writing.' },
      { say: 'A beginner starts typing. A professional starts with a brief: a short interview, so the facts in the piece are Marisol’s and not yours.' },
      {
        say: 'Here are the questions. They take twenty minutes in person or on a call, and they save hours of rewriting.',
        board: {
          title: 'The client brief',
          lines: [
            'Who comes in, and what do they need?',
            'Why did you start? What was the first day like?',
            'What are you proud of? Give me a number or a fact',
            'What do you want people to do after reading?',
            'What should this never sound like?',
          ],
        },
      },
      { say: 'Take notes in the client’s own words. The best lines in an About page are usually things the client said out loud, and never would have written down.' },
      {
        say: 'Now the shape. Most small-business stories fail by making the business the hero. Customers care about their own problem first.',
        board: {
          title: 'Customer as hero',
          lines: [
            'Hero: the customer, with a problem',
            'Guide: the business, who has been there before',
            'Open with the customer’s moment, not “Founded in…”',
            'End with a plain invitation: what to do next',
          ],
        },
      },
      {
        check: {
          ask: 'Which opening puts the customer first?',
          replies: [
            'Third Gear Bikes was founded in 2019 by Marisol Reyes.',
            'Our team is dedicated to excellence in bicycle repair.',
            'You rode it once, then it sat in the shed for three years.',
          ],
          right: 2,
          why: 'It starts in the customer’s own moment. The other two start with the business, which is about us, not about the reader.',
        },
      },
      { say: 'Now the shape of the page. A good About page is about a hundred to a hundred and fifty words, because people skim.' },
      {
        say: 'Four moves: the customer’s moment, the turn where the business begins, a proof, and an invitation. Each can be a sentence or two.',
        board: {
          title: 'An About page, in four moves',
          lines: [
            '1. The customer’s moment',
            '2. The turn: why the shop exists',
            '3. The proof: one real fact or number',
            '4. The invitation: come in, call, book',
          ],
        },
      },
      {
        say: 'Concrete details sell. Adjectives like passionate, world-class and cutting-edge are what everyone writes, so they mean nothing.',
        board: {
          title: 'Details, not adjectives',
          lines: [
            'Weak: “passionate, world-class service”',
            'Strong: “A flat costs $15. We quote before we start.”',
            'A number, a place, a name, a thing you can check',
            'If a competitor could say it, cut it',
          ],
        },
      },
      {
        check: {
          ask: 'Which line would a reader trust most?',
          replies: [
            'We offer the best prices and top-quality repairs.',
            'We are the number one bike shop in the region.',
            'A flat repair is $15, and we tell you the price before we touch the bike.',
          ],
          right: 2,
          why: 'It gives a number and a promise a customer can check. The first two are claims anyone can make, and “number one” would need proof.',
        },
      },
      { say: 'And here is the rule that protects you and the client: never invent a fact. If Marisol did not tell you something, ask, or leave it out.' },
      { say: 'Words like “fastest” and “award-winning” are claims. Unless the client can prove one, do not print it. False advertising claims cause real trouble.' },
      { say: 'Write in the client’s voice. Read the draft aloud as her. If she would never say a line, she will not sign it, and she will be right.' },
      {
        say: 'Finally, how you hand it in. Professionals do not just send a file. They send a draft with a short note and a question or two.',
        board: {
          title: 'Sending the draft',
          lines: [
            'Share in Google Docs, or Word with Track Changes on',
            'A short note: what is attached, and what you need',
            'Ask one or two specific questions, not “thoughts?”',
            'Say when you will finish: a day, not “soon”',
          ],
        },
      },
      {
        check: {
          ask: 'Which request gets the most useful reply from a client?',
          replies: [
            'Let me know what you think!',
            'Is the $15 flat price right, and should I mention the Saturday safety checks?',
            'Please advise at your earliest convenience.',
          ],
          right: 1,
          why: 'Two specific questions are easy to answer and settle real facts. “Thoughts?” asks the client to do your job.',
        },
      },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the About Page',
          kind: 'write',
          prompt: para(
            'Marisol’s notes: She opened Third Gear Bikes in 2019 on Elm Street, after fixing a neighbor’s daughter’s bike in her garage. A flat repair is $15. She quotes the price before she starts. On Saturdays, every child under 12 gets a free safety check.',
            'Write the About page in 80 to 150 words. Put the customer first, include the facts above, and use no empty adjectives.',
          ),
          starter: 'Third Gear Bikes is a passionate, world-class bike shop providing cutting-edge solutions.',
          tests: [
            { name: 'between 80 and 150 words', words: [80, 150] },
            { name: 'speaks to the reader as you or your', count: '\\b(you|your)\\b', min: 2, flags: 'i' },
            { name: 'names Marisol', uses: 'Marisol' },
            { name: 'uses the garage story', uses: 'garage', flags: 'i' },
            { name: 'gives the $15 flat repair price', uses: '\\$15' },
            { name: 'mentions the Saturday safety check', uses: 'Saturday', flags: 'i' },
            { name: 'no empty adjectives', lacks: '\\b(passionate|world-class|cutting-edge|state-of-the-art|second to none|best in (town|class)|number one|synerg\\w*)\\b', flags: 'i' },
          ],
          hints: [
            'Open on the customer: the bike that has sat in the shed.',
            'Then the turn: Marisol opened the shop in 2019, after fixing a neighbor’s daughter’s bike in her garage.',
            'Add the proof ($15 flat, price quoted first, free Saturday checks for kids under 12) and end with an invitation.',
          ],
          solution: 'You rode it once, then it sat in the shed for three years. Bring it in. Marisol Reyes opened Third Gear Bikes on Elm Street in 2019, after she fixed a neighbor’s daughter’s bike in her garage. Now she fixes yours. A flat repair is $15, and she quotes the price before she starts, so there are no surprises at the counter. On Saturdays, every child under 12 gets a free safety check. You do not have to know anything about bikes to walk in. You only have to bring one.',
          review: 'A strong About page opens with the customer’s moment, tells the garage origin briefly, uses the real facts ($15, price quoted first, free Saturday checks for children under 12) as proof, avoids empty adjectives, sounds like a person, and ends with an invitation. It invents no facts beyond the notes.',
          after: 'That page sounds like a person and promises only what Marisol can keep. That is what clients pay for.',
        },
      },
      {
        code: {
          title: 'Send the Draft',
          kind: 'write',
          prompt: para(
            'Write the email to Marisol that goes with the draft. Give it a Subject line, say the draft is attached, and ask two specific questions: whether the $15 price is right, and whether to mention the Saturday checks.',
            'Say when you can finish revisions. Keep it between 40 and 110 words.',
          ),
          starter: 'Subject: Update\n\nHi, just wanted to send this over. Let me know your thoughts!',
          tests: [
            { name: 'a Subject: line with substance', uses: '^\\s*Subject:[ \\t]*\\S[^\\n]{9,}', flags: 'm' },
            { name: 'between 40 and 110 words', words: [40, 110] },
            { name: 'says the draft is attached or below', uses: '\\b(attached|below|linked|link)\\b', flags: 'i' },
            { name: 'asks at least two questions', count: '\\?', min: 2 },
            { name: 'names the price and the Saturday checks', uses: '\\$15[\\s\\S]*Saturday|Saturday[\\s\\S]*\\$15', flags: 'i' },
            { name: 'gives a day for the revision', uses: '\\b(by|on|before)\\s+(mon|tue|wed|thu|fri|sat|sun|tomorrow|tonight|noon|end of)', flags: 'i' },
            { name: 'no warm-up filler', lacks: 'hope this (email )?finds you|just wanted to|let me know your thoughts', flags: 'i' },
          ],
          hints: [
            'Subject: Draft About page for Third Gear: two quick questions',
            'Open with what is attached. Then two questions, one about the $15 price and one about the Saturday checks.',
            'Close with a day: I can send the revised page by Friday.',
          ],
          solution: lines(
            'Subject: Draft About page for Third Gear: two quick questions',
            '',
            'Hi Marisol,',
            '',
            'The draft About page is attached. It runs about 120 words.',
            '',
            'Two quick questions. Is the $15 flat repair price still right? And should I mention the free Saturday safety checks for children under 12?',
            '',
            'Send me your changes by Thursday, and I will deliver the final page by Friday.',
            '',
            'Thank you,',
            'Sam',
          ),
          review: 'A strong cover email states what is attached, asks two specific answerable questions (the $15 price, the Saturday checks), gives a day for the revision, and uses no filler like "just wanted to".',
          after: 'Clear, short and easy to answer. Clients love a writer who makes their job easy.',
        },
      },
      {
        note: {
          prompt: 'Pick a business you know, such as a shop or a café. What would you ask the owner? Write three interview questions to find its real story.',
          example: 'What did your first customer buy? What do you do that a chain store cannot? What is a number you are proud of?',
        },
      },
      { say: 'That is the working method: interview, shape, check the facts, send with questions. Next, the customer story that proves it.' },
    ],
    recap: [
      'Start with a client brief: ask for real people, real moments and real numbers.',
      'The customer is the hero and the business is the guide.',
      'Concrete details beat adjectives, and a claim you cannot prove is cut.',
      'Send a draft with a short note and one or two specific questions.',
    ],
    words: [
      { term: 'client brief', means: 'A short interview or document that gathers the facts a piece must use.' },
      { term: 'About page', means: 'The page of a website that tells who the business is and why it exists.' },
      { term: 'brand story', means: 'The true story of why a business exists, told from the customer’s side.' },
      { term: 'call to action', means: 'The plain next step you ask the reader to take: call, book, come in.' },
      { term: 'claim', means: 'A statement like “the fastest” that needs proof before you print it.' },
    ],
    homework: {
      deed: 'Interview a real small business owner and write their 120-word About page',
      how: lines(
        '1. Pick a small business you like: a café, a barber, a repair shop. Ask the owner for ten minutes, or find a friend or relative who runs one.',
        '2. Ask the five brief questions and take notes in their words. Ask for one real number.',
        '3. Write a 100–150 word About page: the customer’s moment, the turn, a proof, an invitation.',
        '4. Cut every adjective a competitor could say. Check every fact with the owner.',
        '5. Send it as a draft with two specific questions. Keep their reply.',
      ),
      link: 'https://www.plainlanguage.gov/guidelines/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'eng203-11',
    title: 'The Customer Story That Sells',
    minutes: 13,
    goals: [
      'Run a customer interview and turn it into a case study',
      'Structure it as challenge, approach and result, with a real quote',
      'Keep it honest: facts checked, quotes approved',
    ],
    steps: [
      {
        say: 'Last time you wrote a business’s own story. Today you write about a customer. A case study is the most trusted kind of story a company tells.',
        board: {
          title: 'ENG 203 · Lesson 11: The Customer Story',
          lines: [
            'The case study: challenge, approach, result',
            'The interview, and the quote',
            'Numbers that are true',
            'Permission and honesty',
          ],
        },
      },
      { say: 'Companies publish case studies because people believe other customers more than the company. Your job is to make that story clear and true.' },
      { say: 'Our client is Pioneer Print Shop. The customer is Hannah Ortiz, who runs a bakery. She needed 500 new menus in a hurry, and the shop got them to her.' },
      {
        say: 'A case study is three short parts and one voice. Each part answers a question a buyer is asking.',
        board: {
          title: 'The case study',
          lines: [
            'Challenge: what was the problem, and why did it matter?',
            'Approach: what did we do, in plain steps?',
            'Result: what changed, with a number if there is one',
            'A short quote from the customer, in her own words',
          ],
        },
      },
      { say: 'The structure is a story. The challenge is the want and the obstacle. The approach is the effort. The result is the change.' },
      {
        say: 'Now the interview. You will get the best material by asking about moments, not opinions.',
        board: {
          title: 'Interview questions',
          lines: [
            'What was going on before you called us?',
            'What was at stake if it did not get fixed?',
            'What happened, step by step?',
            'What changed afterward? Can you give me a number?',
            'Would you say that again, so I can quote you?',
          ],
        },
      },
      { say: 'Ask permission before you record, and know that some states require everyone on a call to agree. Notes are fine, and the customer’s words matter most.' },
      {
        check: {
          ask: 'Which interview question gets a usable story?',
          replies: [
            'Did you like our service?',
            'What happened the morning you realized the menus were wrong?',
            'Would you recommend us?',
          ],
          right: 1,
          why: 'It asks for a moment, which brings details and feeling. “Did you like it?” gets a yes, and a yes is not a story.',
        },
      },
      { say: 'Hannah’s notes: she raised prices on a Monday, but the menus had old prices. She called Friday morning. The shop reprinted 500 menus in 48 hours.' },
      {
        say: 'Results are the part buyers read first. If you have a number, use it exactly. If you do not, say what happened and nothing more.',
        board: {
          title: 'Results that are true',
          lines: [
            'Exact: “500 menus in 48 hours”, not “hundreds, super fast”',
            'No rounding up. “Nearly a third” is not “a third”',
            'No number? Say what the customer saw, plainly',
            'Never invent a result, a quote or a customer',
          ],
        },
      },
      {
        check: {
          ask: 'The customer says sales “felt higher”. What can the case study say?',
          replies: [
            'Sales rose 30%.',
            'Hannah said sales felt higher after the new menus.',
            'Sales doubled.',
          ],
          right: 1,
          why: 'It reports what she said and nothing more. Inventing a percent or saying doubled would be a made-up result.',
        },
      },
      { say: 'In the U.S., the Federal Trade Commission expects testimonials in marketing to be real and not misleading. Honesty is also just good practice.' },
      { say: 'So before anything is published: check every fact with the customer, and get her written approval for her quote. A one-line email is enough.' },
      { say: 'A good quote is short and specific, and it sounds like a person. Do not rewrite it into marketing talk. Cut it only with her approval.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Write the Case Study',
          kind: 'write',
          prompt: para(
            'Write a case study of 100 to 170 words with three labeled parts: Challenge:, Approach: and Result:, each on its own line or paragraph.',
            'Use these facts only. Hannah Ortiz owns Sweet Hannah’s Bakery. She raised prices on a Monday, and her 500 menus were out of date. She called Pioneer Print Shop on Friday morning. The shop re-checked her file that day, printed Saturday, and delivered Sunday, 48 hours after her call. Her quote, approved by her: "I called Friday morning and had boxes by Sunday noon."',
          ),
          starter: 'Pioneer Print Shop did an amazing job for a bakery and the results were incredible.',
          tests: [
            { name: 'a Challenge: part', uses: '^\\s*Challenge:', flags: 'm' },
            { name: 'an Approach: part', uses: '^\\s*Approach:', flags: 'm' },
            { name: 'a Result: part', uses: '^\\s*Result:', flags: 'm' },
            { name: 'between 100 and 170 words', words: [100, 170] },
            { name: 'gives the exact numbers, 500 and 48', uses: '500[\\s\\S]*48|48[\\s\\S]*500' },
            { name: 'includes the approved quote in quotation marks', uses: '["“]I called Friday morning and had boxes by Sunday noon\\.?["”]' },
            { name: 'no hype words', lacks: '\\b(amazing|incredible|game-changer|best ever|revolutionary|unbelievable)\\b', flags: 'i' },
          ],
          hints: [
            'Challenge: she raised prices on a Monday, and 500 menus still showed the old ones.',
            'Approach, in plain steps: Friday morning call, file checked that day, printed Saturday, delivered Sunday.',
            'Result: new menus 48 hours after her call. Then her quote, exactly as she approved it.',
          ],
          solution: lines(
            'Challenge: Hannah Ortiz owns Sweet Hannah’s Bakery. She raised her prices on a Monday, but her 500 menus still showed the old ones. Every printed menu was wrong, so she could not hand a single one to a customer, and she needed new ones fast.',
            '',
            'Approach: She called Pioneer Print Shop on Friday morning. The shop checked her file that day, printed the menus on Saturday, and delivered them on Sunday. In plain steps: one phone call, one file check, one print run and one delivery.',
            '',
            'Result: Hannah had 500 new menus with the right prices 48 hours after her call. Pioneer Print Shop turned out-of-date menus into correct ones in two days. Her own summary: “I called Friday morning and had boxes by Sunday noon.”',
          ),
          review: 'A strong case study has the three labeled parts, uses only the supplied facts with the exact numbers (500 menus, 48 hours), includes her approved quote word for word, reads as a clear story (problem, steps, result), and avoids hype and invented results.',
          after: 'Every line is true and checkable. That is why a buyer believes it.',
        },
      },
      {
        code: {
          title: 'Ask for Approval',
          kind: 'write',
          prompt: para(
            'Write the short email to Hannah asking her to approve the draft case study. Include a Subject line, quote her line back to her, and ask her to confirm the numbers (500 menus, 48 hours).',
            'Say when you need her answer. Keep it to 40 to 100 words.',
          ),
          starter: 'Subject: Hi\n\nHere it is. I hope it is fine.',
          tests: [
            { name: 'a Subject: line', uses: '^\\s*Subject:[ \\t]*\\S[^\\n]{7,}', flags: 'm' },
            { name: 'between 40 and 100 words', words: [40, 100] },
            { name: 'quotes her line back', uses: '["“][^"”]*boxes by Sunday noon[^"”]*["”]', flags: 'i' },
            { name: 'asks her to confirm 500 and 48', uses: '500[\\s\\S]*48|48[\\s\\S]*500' },
            { name: 'asks for approval', uses: '\\b(approve|approval|confirm|okay|OK)\\b', flags: 'i' },
            { name: 'gives a deadline', uses: '\\b(by|before)\\s+(mon|tue|wed|thu|fri|sat|sun|tomorrow|noon|end of)', flags: 'i' },
          ],
          hints: [
            'Subject: Please approve your quote and numbers',
            'Quote her exactly: "I called Friday morning and had boxes by Sunday noon."',
            'Ask her to reply with an OK, or her changes, by Thursday.',
          ],
          solution: lines(
            'Subject: Please approve your quote and numbers',
            '',
            'Hi Hannah,',
            '',
            'Thank you again for talking with me. The draft case study is attached.',
            '',
            'Could you confirm two things? First, that this quote is yours: "I called Friday morning and had boxes by Sunday noon." Second, that the figures are right: 500 menus, delivered 48 hours after your call.',
            '',
            'A reply saying OK, or your changes, by Thursday would be perfect.',
          ),
          review: 'A strong approval email has a clear Subject, quotes the customer’s words exactly, asks her to confirm the specific numbers (500 menus, 48 hours), asks for approval and gives a deadline, briefly.',
          after: 'Short, specific, and respectful of her words. This email protects her, the shop, and you.',
        },
      },
      {
        explain: {
          ask: 'Explain how a case study stays honest, from the interview to publishing.',
          look: ['exact', 'number', 'quote', 'approve', 'permission', 'invent'],
          model: 'Ask for moments and real numbers, and use them exactly. Never round up or invent a result. Keep the customer’s quote in her own words, check every fact with her, and get her written approval before anything is published.',
        },
      },
      { say: 'That is a case study. Next, the stories you tell about yourself: in an interview, and in a pitch.' },
    ],
    recap: [
      'A case study has a challenge, an approach and a result, with a real quote.',
      'Interview for moments and numbers, not opinions.',
      'Use numbers exactly, with no rounding up and no invented results.',
      'Check the facts and get written approval for the quote before it is published.',
    ],
    words: [
      { term: 'case study', means: 'A short story of how a customer solved a problem with a product or service.' },
      { term: 'testimonial', means: 'A customer’s own words praising a product or service.' },
      { term: 'approach', means: 'The steps a business took to solve the customer’s problem.' },
      { term: 'result', means: 'What changed for the customer, told with exact numbers where there are any.' },
      { term: 'approval', means: 'A customer’s okay, in writing, that the story and quote are accurate.' },
    ],
    homework: {
      deed: 'Interview someone about a problem solved and write it as a 150-word case study',
      how: lines(
        '1. Find a real story: a friend whose phone was repaired, a family member whose roof was fixed, a coworker who found a better tool.',
        '2. Ask the interview questions. Ask for one number, and for one sentence you may quote.',
        '3. Write Challenge, Approach and Result in about 150 words, using only what they told you.',
        '4. Check every fact with them and get a reply saying the quote is okay.',
        '5. Save the draft, their reply and your notes in one folder.',
      ),
      link: 'https://www.ftc.gov/business-guidance/advertising-marketing',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'eng203-12',
    title: 'Your Story in an Interview or a Pitch',
    minutes: 13,
    goals: [
      'Answer "Tell me about a time…" with a true story in four parts',
      'Fit a spoken story to a time limit',
      'Open with a hook and end on the result',
    ],
    steps: [
      {
        say: 'Now the most personal story at work: your own. Hiring managers ask for stories on purpose. A good one shows what a résumé line cannot.',
        board: {
          title: 'ENG 203 · Lesson 12: Interview and Pitch',
          lines: [
            '“Tell me about a time…”',
            'Situation, Task, Action, Result',
            'Telling it in 90 seconds',
            'The hook and the ending',
          ],
        },
      },
      { say: 'Many employers ask a behavioral question: “Tell me about a time you solved a problem.” They want one real story, not a speech about strengths.' },
      {
        say: 'There is a standard shape for the answer, with a name you will hear in career centers and training. It is a story with four beats.',
        board: {
          title: 'The STAR shape',
          lines: [
            'Situation: where and when, in a sentence or two',
            'Task: what you were responsible for, or what was at stake',
            'Action: what YOU did, in steps, using “I”',
            'Result: what changed, with a number if you have one',
          ],
        },
      },
      { say: 'Notice it is the shape of every story in this class: a want, an obstacle and a change. The interviewer is listening for a character to hire.' },
      {
        check: {
          ask: 'Which part of the answer should be the longest?',
          replies: [
            'The situation, so they understand the setting',
            'The action: what you personally did',
            'The task, in careful detail',
          ],
          right: 1,
          why: 'Employers hire what you did, not what happened to you. Keep the situation short and spend most words on your actions.',
        },
      },
      { say: 'Use “I”, not “we”, for your actions. You can credit the team in one clause. But the interviewer is deciding about you, and “we” hides your part.' },
      {
        say: 'Here is a real-sounding example from a student who worked at a campus bookstore.',
        board: {
          title: 'A STAR answer',
          lines: [
            'S: First week of term, a line of 30 for two registers',
            'T: I was on the floor, not the register, but it was my shift',
            'A: I opened a third register and sorted by payment type',
            'R: The line cleared in 20 minutes; my manager kept me on',
          ],
        },
      },
      { say: 'Notice how few words the situation takes. The action is the heart. The result has a number, and a small human detail: the manager kept him on.' },
      {
        check: {
          ask: 'Which action line is strongest in a STAR answer?',
          replies: [
            'We all worked really hard to fix it.',
            'I opened a third register and split the line by payment type.',
            'The problem got solved eventually.',
          ],
          right: 1,
          why: 'It says what I personally did, in concrete steps. The first hides your part, and the third has no doer at all.',
        },
      },
      { say: 'Be honest. Use a real story, even a small one: a class project, a job, a chore. Never invent one. Interviewers follow up, and honest details hold.' },
      {
        say: 'Now time. A spoken answer should be about a minute and a half. Plan the words, because people speak slower than they write.',
        board: {
          title: 'Talking time',
          lines: [
            'A comfortable pace is about 130 words a minute',
            '60 seconds is about 130 words',
            '90 seconds is about 195 words',
            'Record yourself on your phone and time it',
          ],
        },
      },
      { say: 'A pitch uses the same tools. A pitch is a short story told to win a yes: a customer, a problem, your answer, and the next step you want.' },
      { say: 'Open with a hook: a specific moment, a surprising fact, or a question. Skip “Thank you for having me.” End on the result, and then stop talking.' },
      { pause: PAUSE },
      {
        solve: {
          title: 'How Many Words?',
          prompt: 'You speak at about 130 words a minute. You have 90 seconds for an interview answer. About how many words should it be?',
          answer: 195,
          unit: 'words',
          hints: [
            '90 seconds is a minute and a half.',
            '130 × 1.5',
            '130 + 65 = 195.',
          ],
          solution: '90 seconds is 1.5 minutes. 130 words a minute × 1.5 = 195 words.',
          after: 'About 195 words. Write that, then trim, because nerves speed you up.',
        },
      },
      {
        code: {
          title: 'Write a STAR Answer',
          kind: 'write',
          prompt: para(
            'Interview question: “Tell me about a time you solved a problem.” Use these true notes from a campus bookstore job: first week of term, a line of 30 people, two registers open. You were on the floor. You opened a third register and sorted the line by payment type. It cleared in 20 minutes, and your manager asked you to work more shifts.',
            'Write the answer to say aloud, 110 to 190 words, in the first person, with a number in it and no empty self-praise.',
          ),
          starter: 'I am a hard worker and a team player who solves problems well.',
          tests: [
            { name: 'between 110 and 190 words', words: [110, 190] },
            { name: 'first person, at least five times', count: '\\bI\\b', min: 5 },
            { name: 'includes a number', uses: '\\d' },
            { name: 'mentions the third register', uses: 'third register|new register|another register', flags: 'i' },
            { name: 'states a result', uses: '\\b(result|ended up|afterward|cleared|as a result|in the end|kept me|asked me)\\b', flags: 'i' },
            { name: 'no empty self-praise', lacks: '\\b(team player|hard worker|hard-working|detail.oriented|go.getter|self.starter|people person)\\b', flags: 'i' },
          ],
          hints: [
            'Start with a hook: In the first week of fall term, the bookstore line had thirty people in it.',
            'Make the action the longest part: what I opened, what I sorted, what I said to customers.',
            'Finish on the result with the number: the line cleared in twenty minutes, and my manager asked me to take more shifts.',
          ],
          solution: 'In the first week of fall term, our bookstore had a line of 30 people, and only two registers were open. I was working the floor, not a register, but it was my shift and I could see the line growing. I decided not to wait for someone to tell me what to do. I opened a third register myself. Then I sorted the line by payment type, so everyone paying by card went to one register and everyone paying cash went to another. I kept sorting as new people joined the line. The line cleared in 20 minutes. Afterward my manager asked me to work more shifts, and I said yes.',
          review: 'A strong STAR answer is true and specific: a short situation, a clear task, the longest part being what I personally did in steps, and a result with a number. It uses I, includes a small human detail, and avoids empty self-praise like "team player".',
          after: 'That is a story an interviewer remembers, and every line is true. Say it out loud twice before you trust it.',
        },
      },
      {
        note: {
          prompt: 'Think of one real story from school, work or home where you solved something. Jot the four STAR beats in one line each.',
          example: 'S: Group project, one teammate missing. T: I owned the slides. A: I split his part, sent a clear list, checked in twice. R: We finished early and got an A.',
        },
      },
      { say: 'You now have a story shape for any interview. Practice it out loud, because a story lives in the telling.' },
    ],
    recap: [
      'STAR: Situation, Task, Action and Result. The action is the longest part.',
      'Use I for your actions, be honest, and use real details and numbers.',
      'A comfortable speaking pace is about 130 words a minute: 90 seconds is about 195 words.',
      'Open with a hook, end on the result, and stop.',
    ],
    words: [
      { term: 'behavioral question', means: 'An interview question like “Tell me about a time…” that asks for a real story.' },
      { term: 'STAR', means: 'A shape for an answer: Situation, Task, Action, Result.' },
      { term: 'hook', means: 'An opening line that makes a listener want to hear the rest.' },
      { term: 'pitch', means: 'A short story told to win a yes: a customer, a problem, your answer, an ask.' },
      { term: 'result', means: 'What changed because of what you did, ideally with a number.' },
    ],
    homework: {
      deed: 'Write and record a 90-second STAR answer from a real experience of mine',
      how: lines(
        '1. Pick one real experience from work, school or home where you solved a problem.',
        '2. Write the four STAR beats, one line each. Check you have a number in the result.',
        '3. Write the answer in 150 to 190 words with a hook, using I for your actions.',
        '4. Record yourself on your phone and time it. Trim until it fits 90 seconds.',
        '5. Listen once. Note one thing to fix, and fix it. Keep the recording.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'eng203-13',
    title: 'Submitting Your Work: Guidelines and Cover Letters',
    minutes: 13,
    goals: [
      'Read a magazine’s guidelines and prepare a story to match them',
      'Write a short cover letter and a third-person bio',
      'Track submissions, and handle rejection like a working writer',
    ],
    steps: [
      {
        say: 'Fiction is also a job: writers sell stories to magazines and websites. Today is the business side, the paper that goes with your story.',
        board: {
          title: 'ENG 203 · Lesson 13: Submitting Your Work',
          lines: [
            'Read the guidelines first',
            'Rights and simultaneous submissions',
            'The cover letter and the bio',
            'Track everything; rejection is normal',
          ],
        },
      },
      { say: 'Our writer today is Priya Nair. She has a 612-word flash story called “Last Bus”, and she wants to send it to a literary magazine.' },
      {
        say: 'Step one is always the guidelines. Every magazine posts them, and editors reject stories that ignore them without reading a word.',
        board: {
          title: 'Reading the guidelines',
          lines: [
            'Word limit and what they publish: flash, stories, poems',
            'Reading periods: when they accept new work',
            'File type and format: how to send it',
            'Simultaneous submissions: allowed or not?',
            'Response time: how long before you hear',
          ],
        },
      },
      { say: 'Priya’s target takes flash up to 1,000 words, through an online form, with a response in eight to twelve weeks. Her story fits.' },
      {
        check: {
          ask: 'A magazine takes stories up to 1,000 words. Priya’s is 1,180. What does she do?',
          replies: [
            'Send it anyway; the story is great',
            'Cut it under 1,000, or find a magazine that takes longer stories',
            'Email the editor to ask for an exception',
          ],
          right: 1,
          why: 'Editors reject over-length work unread. Cutting is part of revision, and every magazine has a different limit.',
        },
      },
      {
        say: 'Next, format. If the guidelines say nothing, use the standard that editors expect, and keep the story easy to read.',
        board: {
          title: 'Plain manuscript format',
          lines: [
            'A readable 12-point font, like Times New Roman',
            'Double-spaced, with your title and name at the top',
            'No decoration: no color, no clip art, no fancy fonts',
            'A file name an editor can use: Nair_LastBus.docx',
          ],
        },
      },
      { say: 'Follow any specific rules first. Some magazines want no name on the story at all, so the editors read blind. Always do what the guidelines say.' },
      {
        say: 'Now rights. A magazine that publishes you usually buys “first serial rights”: the right to publish your story first. Afterward it is yours again.',
        board: {
          title: 'Rights, simply',
          lines: [
            'First serial rights: they publish it first, once',
            'After that, rights return to you; check the contract',
            'You keep your copyright unless you sign it away',
            'Read any contract before signing; ask a pro if unsure',
          ],
        },
      },
      { say: 'Never pay a publisher to print you. Some contests charge small reading fees, which can be fine. But a “publisher” wanting your money is a red flag.' },
      { say: 'A simultaneous submission sends one story to several magazines at once. Many allow it, some do not. If one accepts, tell the others at once.' },
      {
        check: {
          ask: 'A magazine accepts your story, and it is also under review elsewhere. What do you do?',
          replies: [
            'Say nothing and hope',
            'Withdraw it from the other magazines right away and tell them why',
            'Wait to see which offer is better',
          ],
          right: 1,
          why: 'Once a story is accepted, the other magazines must be told at once. Professional courtesy is how editors remember you.',
        },
      },
      {
        say: 'The cover letter is short: three or four sentences. It is not a sales pitch for the story. The story does the selling.',
        board: {
          title: 'A cover letter',
          lines: [
            'Dear [editor’s name, or the magazine’s fiction editors],',
            'I am submitting “Title”, a story of 612 words.',
            'A short bio, in two sentences, with any real credits',
            'Thank you for your time.',
          ],
        },
      },
      { say: 'Skip “this is the best story you will ever read” and the plot summary. If you have no publications, say nothing, and never invent any.' },
      { say: 'Keep a record. Use a spreadsheet with the title, the magazine, the date sent, the reply, and any notes. You will lose track otherwise.' },
      { say: 'And rejection: nearly every writer collects many. A form rejection says nothing about your talent. The reply to a rejection is the next submission.' },
      { pause: PAUSE },
      {
        solve: {
          title: 'The Word Limit',
          prompt: 'A magazine accepts flash fiction up to 1,000 words. Your story is 1,180 words. How many words must you cut?',
          answer: 180,
          unit: 'words',
          hints: [
            'Subtract the limit from your length.',
            '1,180 − 1,000',
            'You need to cut at least 180 words.',
          ],
          solution: '1,180 − 1,000 = 180 words. Cut at least that many, and a few more for a safe margin.',
          after: 'About 15 percent. That is a normal edit, and the story is usually better for it.',
        },
      },
      {
        code: {
          title: 'The Cover Letter',
          kind: 'write',
          prompt: para(
            'Write Priya’s cover letter in 45 to 110 words. Address it “Dear Editors,”, name the story “Last Bus” in quotation marks, give its length (612 words), include a two-sentence bio, and thank them.',
            'Priya’s facts: she lives in Tucson, works as a library assistant, and “Last Bus” is her first submission. Do not claim credits she does not have.',
          ),
          starter: 'Hi! I know you will love this, it is the best story you will ever read.',
          tests: [
            { name: 'starts with Dear', uses: '^\\s*Dear\\b', flags: 'm' },
            { name: 'between 45 and 110 words', words: [45, 110] },
            { name: 'names the story in quotation marks', uses: '["“]Last Bus["”]' },
            { name: 'gives the length, 612 words', uses: '612(\\s|-)words?', flags: 'i' },
            { name: 'a short bio mentioning Tucson or the library', uses: 'Tucson|library', flags: 'i' },
            { name: 'thanks the editors', uses: 'thank', flags: 'i' },
            { name: 'no hype or invented credits', lacks: 'best story|you will love|I know you|award|prize|published in|bestsell', flags: 'i' },
          ],
          hints: [
            'Dear Editors, then one sentence: I am submitting “Last Bus”, a story of 612 words.',
            'Bio: Priya Nair lives in Tucson and works as a library assistant. This is her first submission.',
            'End with: Thank you for your time and consideration.',
          ],
          solution: lines(
            'Dear Editors,',
            '',
            'I am submitting “Last Bus”, a flash story of 612 words, for your fiction reading period.',
            '',
            'I live in Tucson and work as a library assistant. This is my first submission to a magazine.',
            '',
            'Thank you for your time and consideration.',
            '',
            'Priya Nair',
          ),
          review: 'A strong cover letter is short and plain: addresses the editors, names the story and its length, gives a brief honest bio without claiming credits, and thanks them. No hype, no plot summary, no apology.',
          after: 'Short, honest and professional. Editors read hundreds of these, and this one is easy to like.',
        },
      },
      {
        code: {
          title: 'The Third-Person Bio',
          kind: 'write',
          prompt: para(
            'Many magazines print a short bio if they accept your work. Write Priya’s in the third person, 25 to 55 words. Use only her real facts: she lives in Tucson, works as a library assistant, and writes flash fiction. Her story “Last Bus” is her first.',
            'Do not use I, my, or me.',
          ),
          starter: 'I am an aspiring writer and I love stories.',
          tests: [
            { name: 'between 25 and 55 words', words: [25, 55] },
            { name: 'names Priya Nair', uses: 'Priya Nair' },
            { name: 'third person: no I, my or me', lacks: '\\b(I|my|me|I’m|I am)\\b' },
            { name: 'mentions Tucson', uses: 'Tucson' },
            { name: 'mentions the library', uses: 'library', flags: 'i' },
            { name: 'no empty labels', lacks: '\\b(aspiring|budding|up-and-coming|passionate)\\b', flags: 'i' },
          ],
          hints: [
            'Start with her full name and what she does: Priya Nair works as a library assistant in Tucson.',
            'Then what she writes, with a real fact: flash fiction. “Last Bus” is her first published story, if it is accepted.',
            'Keep it plain. Cut every label like aspiring.',
          ],
          solution: 'Priya Nair lives in Tucson, where she works as a library assistant. She writes flash fiction, and her story “Last Bus” is her first published work.',
          review: 'A strong bio is in the third person, factual and short: her name, where she lives and works, what she writes, and nothing invented. It avoids labels like aspiring and does not exaggerate.',
          after: 'Plain facts, in the third person. That is what editors print.',
        },
      },
      {
        note: {
          prompt: 'Find one magazine or website that takes flash fiction. Write down its word limit, its response time and whether it takes simultaneous submissions.',
          example: 'Word limit 1,000, response in 10 weeks, simultaneous submissions allowed if we tell them at once.',
        },
      },
      { say: 'That is the business side. Now you are ready for the project that ties the whole course together.' },
    ],
    recap: [
      'Read the guidelines first: word limit, format, reading period and response time.',
      'Standard manuscript format, readable and plain, unless the guidelines say otherwise.',
      'Write a short, honest cover letter and a third-person bio, with no invented credits.',
      'Withdraw a story at once if it is accepted elsewhere, and expect rejections.',
    ],
    words: [
      { term: 'guidelines', means: 'A publication’s rules for submissions: length, format, timing.' },
      { term: 'simultaneous submission', means: 'Sending the same piece to several publications at once.' },
      { term: 'first serial rights', means: 'The right to publish a story first. After that, the writer owns it again.' },
      { term: 'cover letter', means: 'A short note that goes with a submission: title, length and a brief bio.' },
      { term: 'reading fee', means: 'A charge some contests or magazines make to read a submission.' },
      { term: 'rejection', means: 'An editor’s no. Every working writer collects many.' },
    ],
    homework: {
      deed: 'Prepare a submission packet for one of my stories: letter, bio, tracker',
      how: lines(
        '1. Find one real magazine or website that takes flash fiction. Read its guidelines.',
        '2. Check your story against its word limit and format. Fix anything that does not fit.',
        '3. Write a four-sentence cover letter and a third-person bio of 25 to 55 words, with real facts only.',
        '4. Make a simple spreadsheet: title, magazine, date, reply, notes.',
        '5. You do not have to send it yet. Save the packet, ready to go.',
      ),
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'eng203-14',
    title: 'Your Project: Plan the Story',
    minutes: 12,
    goals: [
      'Choose a real reader and a story premise worth four sittings',
      'Plan a story of about 900 words in beats and a word budget',
      'Put four sittings and a finish date on your calendar',
    ],
    steps: [
      {
        say: 'Welcome to unit four: your project. Over four lessons you will write a complete short story, for a real reader, and finish it. Today you plan it.',
        board: {
          title: 'ENG 203 · Lesson 14: Plan the Story',
          lines: [
            'The project: a story of 800 to 1,000 words',
            'For one real reader',
            'Four stages: plan, draft, improve, finish',
            'Today: reader, premise, beats, budget, calendar',
          ],
        },
      },
      { say: 'This is the last piece of the course, and the one you keep. Each stage takes one or more sittings of 30 to 45 minutes. Small enough to finish.' },
      { say: 'Why a real reader? Because writing for “everyone” produces writing for no one. A story for your sister, or your class, has a face behind it.' },
      {
        say: 'Pick the reader first: a friend, a family member, a writing group, or a magazine you have in mind. It must be someone who will actually read it.',
        board: {
          title: 'Choosing a reader',
          lines: [
            'A real person, or a real publication',
            'Someone who will read it and tell you the truth',
            'What do they like? What would make them smile or think?',
            'Tell them the date you will deliver it',
          ],
        },
      },
      { say: 'Telling the reader a date is the most useful trick in the plan. A promise to another person works better than a promise to yourself.' },
      {
        check: {
          ask: 'Why choose a real reader before writing?',
          replies: [
            'So the story is shorter',
            'A real reader gives the story a face, and a date to finish by',
            'So you can skip revising',
          ],
          right: 1,
          why: 'A specific reader helps you choose what to include, and a promised date helps you finish. Neither shortens the story or skips the work.',
        },
      },
      { say: 'Next, the premise. Mine your own materials: your unit-one sketches, your cuts file, an overheard line, a real memory with the details changed.' },
      {
        say: 'Then test it with the sentence from lesson one. If you can fill in every blank, the premise is ready.',
        board: {
          title: 'The one-sentence plan',
          lines: [
            'This is a story about ___ who wants ___,',
            'but ___.',
            'In the end, ___ changes: ___.',
            'If a blank is empty, keep thinking',
          ],
        },
      },
      {
        say: 'Now beats. A beat plan is five to seven lines, one per scene or turn. It is a map, not a cage. You can change it when you draft.',
        board: {
          title: 'A beat plan',
          lines: [
            '1. Open in the middle: the character, the want, trouble',
            '2. First obstacle, small cost',
            '3. Bigger obstacle, bigger cost',
            '4. The choice: the climax',
            '5. The change: end on an action or image',
          ],
        },
      },
      {
        check: {
          ask: 'Which belongs in a beat plan?',
          replies: [
            'Every sentence of the finished story',
            'Five to seven lines: the opening, the rising trouble, the choice and the change',
            'A list of the best words to use',
          ],
          right: 1,
          why: 'A beat plan is a short map of the turns of the story. It guides the drafting without writing it for you.',
        },
      },
      { say: 'Then a word budget. Divide the length among the beats so the middle does not sag and the ending does not rush. Do the arithmetic once, now.' },
      { say: 'And calendar. Put every sitting in your real calendar, with days and times. A sitting you did not schedule is a sitting that probably will not happen.' },
      { say: 'Keep the plan loose. If a better idea shows up while you draft, follow it, and then update the plan. The plan serves the story.' },
      { pause: PAUSE },
      {
        solve: {
          title: 'The Word Budget',
          prompt: 'Your story is 900 words. The opening gets 120 words, and each of three middle scenes gets 220. How many words are left for the ending?',
          answer: 120,
          unit: 'words',
          hints: [
            'Three middle scenes at 220 words is 660 words.',
            'Add the opening: 120 + 660 = 780.',
            '900 − 780 = 120.',
          ],
          solution: '3 × 220 = 660. 120 + 660 = 780. 900 − 780 = 120 words for the ending.',
          after: 'An ending of 120 words is a good size: enough to land, not enough to explain.',
        },
      },
      {
        code: {
          title: 'The One-Sentence Plan',
          kind: 'write',
          prompt: para(
            'Write the one-sentence plan for a story of your own, in one or two sentences: someone who wants something, what is in the way, and how they change.',
            'Use a named character with a specific want and a real obstacle.',
          ),
          starter: 'This is a story about a person who has a problem.',
          tests: [
            { name: 'one or two sentences', sentences: [1, 2] },
            { name: 'between 25 and 70 words', words: [25, 70] },
            { name: 'a want', uses: '\\b(wants?|wanted|needs?|needed|hopes?|hoped|longs?|has to|must|trying to|tries to)\\b', flags: 'i' },
            { name: 'an obstacle', uses: '\\b(but|until|except|however|although|though|stands? in|blocks?)\\b', flags: 'i' },
            { name: 'a change', uses: '\\b(in the end|finally|instead|by the end|learns?|chooses?|gives up|lets go|decides?|becomes?|leaves?|stays?)\\b', flags: 'i' },
          ],
          hints: [
            'Name the character and the want: Nia wants to ...',
            'Add the obstacle after “but”: but her brother ...',
            'End with the change: in the end, she ...',
          ],
          solution: 'Nia wants to pay off her late father’s boat before the bank takes it, but the only buyer is the rival fisherman her father swore never to sell to. In the end she sells, and keeps the old compass.',
          review: 'A strong plan sentence names a specific character with a specific want, gives a real obstacle, and states a change at the end, in one or two sentences, with nothing vague.',
          after: 'Want, obstacle, change, in a breath. If it fits in a breath, it fits in 900 words.',
        },
      },
      {
        code: {
          title: 'The Project Plan',
          kind: 'write',
          prompt: para(
            'Write the plan for your project as four labeled lines, then five numbered beats. Label the lines Reader:, Premise:, Ending: and Dates:.',
            'Number the beats 1 to 5. Keep the whole plan between 70 and 260 words.',
          ),
          starter: 'Reader: someone\nPremise: something',
          tests: [
            { name: 'a Reader: line', uses: '^\\s*Reader:[ \\t]*\\S', flags: 'm' },
            { name: 'a Premise: line', uses: '^\\s*Premise:[ \\t]*\\S', flags: 'm' },
            { name: 'an Ending: line', uses: '^\\s*Ending:[ \\t]*\\S', flags: 'm' },
            { name: 'a Dates: line', uses: '^\\s*Dates:[ \\t]*\\S', flags: 'm' },
            { name: 'five numbered beats', count: '^\\s*[1-9][.)]\\s+\\S', min: 5, flags: 'm' },
            { name: 'between 70 and 260 words', words: [70, 260] },
          ],
          hints: [
            'Reader: a real person, and why they will like it.',
            'Dates: put the three sitting days and the delivery date, such as Sat, Sun, next Sat, Dec 20.',
            'Beats: 1 the opening in the middle, 2 and 3 rising trouble, 4 the choice, 5 the change.',
          ],
          solution: lines(
            'Reader: my sister Elena, who loves stories about fishing towns.',
            'Premise: Nia wants to keep her late father’s boat, but the only buyer is his old rival. In the end she sells, and keeps the compass.',
            'Ending: Nia on the dock at dawn, holding the compass, the boat gone.',
            'Dates: sittings Sat 10am, Sun 4pm, next Sat 10am, Sun 4pm. Delivered Dec 22.',
            '',
            '1. Nia finds the bank’s letter on the boat’s seat.',
            '2. She tries to rent the boat out, and no one will take it.',
            '3. The rival, Mr. Hale, offers cash, and she throws him off the dock.',
            '4. The bank gives her a day. She has to choose the boat or the debt.',
            '5. She sells, and keeps only the compass.',
          ),
          review: 'A strong plan names a real reader, gives a one-sentence premise with want, obstacle and change, states the ending image, puts dates on the sittings and delivery, and lays out five beats where trouble rises to a choice and a change.',
          after: 'A story with a reader, a map and a date. You have done the hardest part: you have started.',
        },
      },
      {
        note: {
          prompt: 'Who is your reader, and what is one thing you hope they feel at the end of your story?',
          example: 'My sister Elena. I hope she feels a little sad, and then glad that Nia kept the compass.',
        },
      },
      { say: 'Good. Take your plan into the real world as your homework. Next time we start drafting.' },
    ],
    recap: [
      'Choose a real reader and a date; a promise to a person gets a story finished.',
      'Test the premise with: a story about someone who wants, but, and changes.',
      'A beat plan is five to seven lines of turns, a map and not a cage.',
      'Divide the word count among the beats, and put four sittings on your calendar.',
    ],
    words: [
      { term: 'premise', means: 'The core idea of a story: who wants what, what is in the way, what changes.' },
      { term: 'beat', means: 'One turn of a story, a scene or event that moves it forward.' },
      { term: 'beat plan', means: 'A short list of the story’s turns, used as a map for drafting.' },
      { term: 'word budget', means: 'A plan for how many words each part of a piece should get.' },
      { term: 'sitting', means: 'One scheduled block of work, such as 40 minutes of drafting.' },
    ],
    homework: {
      deed: 'Plan my 900-word story: reader, premise, five beats, budget and four sittings',
      how: lines(
        '1. Choose your reader, a real person, and tell them the date you will give them the story.',
        '2. Write the one-sentence plan: who wants what, but what, and how they change.',
        '3. List five beats, and give each a word budget that adds up to about 900.',
        '4. Put your sittings in your real calendar: planning (done today), two or three for drafting, one for improving and one for finishing.',
        '5. Save the plan in a folder with your story’s title. Open the same folder every sitting.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'eng203-15',
    title: 'Your Project: Draft the Story',
    minutes: 12,
    goals: [
      'Draft a story fast, scene by scene, without editing as you go',
      'Get unstuck with a few reliable moves',
      'Track words so the draft lands near its length',
    ],
    steps: [
      {
        say: 'Today you draft. Your plan is in the folder. The job of this sitting is not to write well. It is to get a complete first draft onto the page.',
        board: {
          title: 'ENG 203 · Lesson 15: Draft the Story',
          lines: [
            'Draft fast, edit later',
            'One beat at a time',
            'When you are stuck',
            'Count words, and finish the draft',
          ],
        },
      },
      { say: 'Here is the secret professionals share: drafting and editing are different jobs, and they hate being done at the same time. Do one at a time.' },
      {
        say: 'While you draft, the editor in your head must wait. If you fix commas in scene one, you will run out of time before scene five.',
        board: {
          title: 'Drafting rules',
          lines: [
            'Follow the beat plan, one beat at a time',
            'Do not stop to fix. Keep moving',
            'Leave a bracket for a gap: [her last name?]',
            'Put cuts in your cuts file; never delete in anger',
          ],
        },
      },
      { say: 'Brackets are the trick. When you cannot find a name, a fact or a word, write it in brackets and keep going. You can search for the brackets later.' },
      {
        check: {
          ask: 'You cannot think of the right word mid-scene. What do you do?',
          replies: [
            'Stop and look for it until you find it',
            'Write [word?] and keep going',
            'Delete the scene and start again',
          ],
          right: 1,
          why: 'Momentum is what finishes drafts. A bracket marks the hole so you can fill it during revision.',
        },
      },
      { say: 'Start each sitting by rereading the last paragraph you wrote, and the next beat in your plan. Then write. Do not reread the whole thing.' },
      { say: 'End each sitting in the middle of a scene or sentence, when you still know what comes next. Tomorrow’s start will be easy.' },
      {
        say: 'Sooner or later you will get stuck. It is normal, and there are reliable moves.',
        board: {
          title: 'When you are stuck',
          lines: [
            'Ask: what does the character want right now?',
            'Ask: what is the worst thing that could happen next?',
            'Skip to a scene you can see; write that one',
            'Write the next line of dialogue, even a bad one',
            'Set a ten-minute timer and write badly on purpose',
          ],
        },
      },
      {
        check: {
          ask: 'Your middle scenes are flat. Which move helps most?',
          replies: [
            'Add more description of the setting',
            'Ask what is the worst thing that could happen next, and let it happen',
            'Make the characters talk more politely',
          ],
          right: 1,
          why: 'Flat middles lack rising trouble. Raising the cost gives the scene a reason to exist.',
        },
      },
      { say: 'Keep a rhythm of scene, then a little summary, then scene. Summary moves you across time cheaply. Scenes are for the moments that matter.' },
      { say: 'Do not be discouraged if the draft is ugly. A rough draft is supposed to be. You are making clay, which you will shape later.' },
      {
        say: 'Track your words. A word count is a simple measure, and watching it climb keeps you going. Aim for the length in your budget, and a little over.',
        board: {
          title: 'Words and sittings',
          lines: [
            'Target: about 900 words; 800 to 1,000 is fine',
            'Three sittings of about 300 words each is plenty',
            'A first draft a little long is better than short',
            'Stop at the end: write The End only after the ending',
          ],
        },
      },
      { say: 'Resist the urge to rewrite scene one before you reach the ending. A finished ugly draft is worth ten perfect openings.' },
      { pause: PAUSE },
      {
        solve: {
          title: 'The Count',
          prompt: 'Your target is 900 words. In three sittings you wrote 310, 275 and 340 words. How many words over the target are you?',
          answer: 25,
          unit: 'words',
          hints: [
            'Add the three sittings: 310 + 275 + 340.',
            'The total is 925.',
            '925 − 900 = 25.',
          ],
          solution: '310 + 275 + 340 = 925 words. 925 − 900 = 25 words over, which is easy to trim.',
          after: 'Twenty-five over is a good place to be. Cutting is easier than padding.',
        },
      },
      {
        code: {
          title: 'Draft One Scene',
          kind: 'write',
          prompt: para(
            'Draft one scene from a story of your own, or from this setup. Nia finds a bank’s letter on her late father’s boat, and Mr. Hale, his old rival, is watching from the dock.',
            'Write 150 to 260 words, with at least two lines of dialogue punctuated correctly, one sense detail besides sight, and no filter words: felt, saw, noticed or realized.',
          ),
          starter: 'Nia felt sad when she saw the letter and realized the boat was in trouble.',
          tests: [
            { name: 'between 150 and 260 words', words: [150, 260] },
            { name: 'at least two lines of dialogue', count: QUOTED, min: 2 },
            { name: 'dialogue punctuated inside the quotation marks', lacks: PUNCT_OUTSIDE },
            { name: 'no filter words', lacks: '\\b(felt|saw|noticed|realized|realised)\\b', flags: 'i' },
            { name: 'a sound, smell, touch or taste', uses: '\\b(smell|smelled|smelt|scent|salt|tar|diesel|creak|creaked|hum|hummed|cold|warm|rough|damp|bitter|sweet|sound|hiss|hissed|clink|clinked|rattle|rattled)\\b', flags: 'i' },
            { name: 'three paragraphs or more', paragraphs: [3, null] },
          ],
          hints: [
            'Open on an action: Nia slid the letter out from under the seat cushion.',
            'Give Mr. Hale one short line that is not what he means. Let her answer with her hands.',
            'Add one smell or sound: diesel, wet rope, the creak of the dock.',
          ],
          solution: lines(
            'The letter had been folded in thirds and weighted with a wrench, as if the bank thought the wind might read it first. Nia pulled it out from under the seat of her father’s boat and stood very still in the diesel smell of the cabin.',
            '',
            'Boards creaked behind her.',
            '',
            '"Bad news travels," said Mr. Hale. He stood on the dock with his hands in his jacket pockets, looking at the hull, not at her.',
            '',
            '"Not here it doesn’t."',
            '',
            'She read the amount twice. Then she folded the letter in thirds again, the way it had come, and set the wrench back on top.',
            '',
            '"I could take the boat off your hands," he said. "Today, if you like. Cash."',
            '',
            'Nia ran her thumb along the rail where her father’s hand had worn the paint down to wood. It was rough and warm from the sun. She did not look up.',
            '',
            '"Come back tomorrow," she said.',
          ),
          review: 'A strong scene opens in action, has two or more lines of properly punctuated dialogue with subtext (Mr. Hale is not saying what he means), uses a non-visual sense detail, avoids filter words, and ends on a beat that keeps the tension.',
          after: 'A real scene, drafted in one go. That is your draft in miniature.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why you should not edit while you draft.',
          look: ['draft', 'edit', 'finish', 'momentum', 'later'],
          model: 'Drafting and editing are different jobs, and editing in the middle of a draft kills momentum. If I fix scene one, I may never reach scene five. A finished rough draft can be improved. A perfect first page cannot.',
        },
      },
      { say: 'Go and draft. Three sittings, one beat at a time, and a finished story at the end of it.' },
    ],
    recap: [
      'Draft and edit are different jobs. Draft first, fast, one beat at a time.',
      'Use brackets for gaps, a cuts file for cuts, and end each sitting mid-scene.',
      'When stuck, ask what the character wants now, or what is the worst thing that could happen.',
      'Track your words. A slightly long, finished draft is better than a perfect opening.',
    ],
    words: [
      { term: 'first draft', means: 'The rough, complete version, written fast to find out what the story is.' },
      { term: 'bracket', means: 'A mark like [name?] that holds a gap so you can keep drafting.' },
      { term: 'momentum', means: 'The forward motion that carries you to the end of a draft.' },
      { term: 'sitting', means: 'A scheduled block of work, such as 40 minutes of drafting.' },
    ],
    homework: {
      deed: 'Write the complete first draft of my 900-word story in two or three sittings',
      how: lines(
        '1. Open your plan and your folder. Start the first sitting by reading the beat you are writing.',
        '2. Write 30 to 45 minutes without stopping to fix. Use [brackets] for any gap.',
        '3. End the sitting mid-scene and note the word count. Do the same for the next sitting.',
        '4. Finish the whole draft, ending included, even if it is ugly. Aim for 800 to 1,000 words.',
        '5. Save it as story_v1 and rest it for a day before you touch it.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'eng203-16',
    title: 'Your Project: Check and Improve It',
    minutes: 13,
    goals: [
      'Get useful feedback by asking readers specific questions',
      'Find patterns in feedback and decide what to change',
      'Revise from big to small and cut a tenth',
    ],
    steps: [
      {
        say: 'You have a rough draft. Today it becomes a good one. This sitting is for checking: your own eye first, and then a reader’s.',
        board: {
          title: 'ENG 203 · Lesson 16: Check and Improve It',
          lines: [
            'Rest, then read it cold',
            'Ask readers specific questions',
            'Look for patterns, and keep what works',
            'Revise big to small',
          ],
        },
      },
      { say: 'If you can, rest the draft for a day. Then read it on paper, aloud, as if a stranger wrote it. Mark where you stumble or get bored.' },
      { say: 'Make a reverse outline too: one line per scene, saying what changes. Any scene that changes nothing is a candidate to cut or fix.' },
      {
        say: 'Then show it to a reader. The way you ask decides what you get. “What did you think?” gets “It was good!” and tells you nothing.',
        board: {
          title: 'Questions that get answers',
          lines: [
            'Where were you bored, or lost, or confused?',
            'What do you think the main character wanted?',
            'What did the ending make you feel?',
            'Was there a line you wanted to read again?',
          ],
        },
      },
      {
        check: {
          ask: 'Which question will get the most useful answer from a reader?',
          replies: [
            'Did you like it?',
            'Where did you get bored or lose track?',
            'Is it good?',
          ],
          right: 1,
          why: 'It asks about a specific experience a reader can remember. “Did you like it” gets a polite yes.',
        },
      },
      { say: 'Give them the story with a date: “Could you read it by Sunday?” And ask them to mark the page, not explain: a note in the margin where they stumble.' },
      {
        say: 'When feedback comes, the hard part is listening. Do not defend, explain or argue. Say thank you, and take notes.',
        board: {
          title: 'Receiving feedback',
          lines: [
            'Say thank you. Do not explain what you meant',
            'Ask for an example: where did that happen?',
            'Readers are right about where it hurts',
            'They are often wrong about how to fix it',
          ],
        },
      },
      { say: 'That matters. A reader who says “it is slow in the middle” is almost always right that something is wrong. Their fix may not be yours.' },
      {
        check: {
          ask: 'Two readers both get lost at the same paragraph. What does that tell you?',
          replies: [
            'They were not paying attention',
            'That paragraph probably has a real problem worth fixing',
            'Nothing; readers disagree',
          ],
          right: 1,
          why: 'When more than one reader trips in the same place, the problem is on the page. Patterns matter more than any single comment.',
        },
      },
      { say: 'Also keep what works. When a reader loves a line, an image or a character, protect it. Revision should not sand away what is already good.' },
      {
        say: 'Then revise big to small, as before. Proofreading comes last, in lesson seventeen.',
        board: {
          title: 'Revise big to small',
          lines: [
            '1. Story: want, trouble, choice, change',
            '2. Scenes: cut or fix any that change nothing',
            '3. Sentences: strong verbs, filter words, rhythm',
            '4. Cut a tenth',
          ],
        },
      },
      { say: 'Many first drafts carry a tenth of padding. Search for began to, very, just, suddenly and filter words. Cut what does not earn its place.' },
      { say: 'Save each stage: story_v2 after the big changes, story_v3 after the line edit. Your cuts file keeps the lines you loved but removed.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Ask a Reader',
          kind: 'write',
          prompt: para(
            'Write the short message you will send to your reader with the story, 45 to 100 words. Thank them, name a day you would like feedback by, and ask three specific questions.',
            'Do not ask “what did you think” or “is it good”.',
          ),
          starter: 'Hi! Here is my story. Let me know what you think!',
          tests: [
            { name: 'between 45 and 100 words', words: [45, 100] },
            { name: 'at least three questions', count: '\\?', min: 3 },
            { name: 'thanks the reader', uses: 'thank', flags: 'i' },
            { name: 'names a day', uses: '\\b(by|before)\\s+(mon|tue|wed|thu|fri|sat|sun|tomorrow|tonight|next|the weekend)', flags: 'i' },
            { name: 'asks where they were bored, lost or confused', uses: '\\b(bored|lost|confused|stumbled|skimmed|slow|dragged)\\b', flags: 'i' },
            { name: 'no vague questions', lacks: 'what did you think|is it good|let me know what you think|thoughts\\?', flags: 'i' },
          ],
          hints: [
            'Start with thanks, and say the story is about 900 words.',
            'Ask: Where did you get bored or lost? What did you think Nia wanted? What did the ending make you feel?',
            'Close with a date: by Sunday would be great.',
          ],
          solution: lines(
            'Hi Elena,',
            '',
            'Thank you for reading this. It is about 900 words and it should take five minutes. Could you mark the page and answer three things?',
            '',
            'Where did you get bored or lose track? What do you believe Nia wanted most? What did the ending make you feel?',
            '',
            'Feedback by Sunday would be perfect. Honest answers help most.',
          ),
          review: 'A strong message thanks the reader, says the story’s length, asks three specific answerable questions (where bored or lost, what the character wanted, what the ending made them feel), names a day, and avoids vague asks like "what did you think".',
          after: 'Specific questions get honest, useful answers. You just made your reader’s job easy.',
        },
      },
      {
        code: {
          title: 'Plan the Revision',
          kind: 'write',
          prompt: para(
            'Three readers said: A, “I got lost in the middle.” B, “The ending came out of nowhere, but I loved the dog.” C, “The middle dragged, and I wanted to know more about the dog.”',
            'Write a revision plan: one line beginning Keep: and two or three lines beginning Fix:. Say what pattern you see, and mention the dog, the middle and the ending.',
          ),
          starter: 'Fix: everything.',
          tests: [
            { name: 'a Keep: line', uses: '^\\s*Keep:[ \\t]*\\S', flags: 'm' },
            { name: 'two or three Fix: lines', count: '^\\s*Fix:[ \\t]*\\S', min: 2, max: 3, flags: 'm' },
            { name: 'mentions the dog', uses: '\\bdog\\b', flags: 'i' },
            { name: 'mentions the middle', uses: '\\bmiddle\\b', flags: 'i' },
            { name: 'mentions the ending', uses: '\\bending\\b', flags: 'i' },
            { name: 'between 40 and 120 words', words: [40, 120] },
          ],
          hints: [
            'Keep what two readers praised: the dog is the one thing to protect.',
            'A and C both stumble in the middle, so that is a pattern. Fix: raise the trouble there, or cut a scene that changes nothing.',
            'B says the ending is sudden. Fix: plant a clue earlier, so the ending feels earned.',
          ],
          solution: lines(
            'Keep: the dog. Two readers loved it, so I will protect it and give it one more moment.',
            'Fix: the middle. A and C both got lost or bored there, so I will make a reverse outline and cut or rework the scene that changes nothing.',
            'Fix: the ending. B found it sudden, so I will plant a clue in the first half that makes it feel earned.',
          ),
          review: 'A strong plan notices that two readers (A and C) struggle with the middle, treats that as a real pattern, keeps what was loved (the dog), and turns the ending complaint into a concrete fix (planting a clue earlier) rather than copying a reader’s suggestion.',
          after: 'A pattern, a keeper, and a concrete fix for each problem. That is how professionals use feedback.',
        },
      },
      {
        note: {
          prompt: 'What is the part of your draft you are most afraid a reader will not like? Name it and write one question to ask about it.',
          example: 'I fear the ending is rushed. I will ask: did the last paragraph feel earned or sudden?',
        },
      },
      { say: 'Revise, then rest, then revise again. Next time, the finish, and how to show it to the world.' },
    ],
    recap: [
      'Rest the draft, read it aloud, and make a reverse outline.',
      'Ask readers specific questions: where bored or lost, what the character wanted, how the ending felt.',
      'Listen without defending. Readers are right about where it hurts, not always about the fix.',
      'Look for patterns, keep what works, revise big to small, and cut a tenth.',
    ],
    words: [
      { term: 'feedback', means: 'A reader’s honest response, used to see what is working in a draft.' },
      { term: 'pattern', means: 'A problem several readers find in the same place.' },
      { term: 'revision plan', means: 'A short list of what to keep and what to fix, from feedback and your own read.' },
      { term: 'cold read', means: 'Reading your draft after a rest, as a stranger would.' },
    ],
    homework: {
      deed: 'Get feedback on my story from a real reader and revise it',
      how: lines(
        '1. Rest your first draft for a day, then read it aloud on paper and mark where you stumble.',
        '2. Send it to one reader with a thank-you, a date, and three specific questions.',
        '3. When their answers come, say thank you and do not defend. Mark any pattern: the same spot twice.',
        '4. Write a revision plan: one thing to keep, two things to fix. Revise big to small and cut a tenth.',
        '5. Save the result as story_v3 and keep your reader’s notes.',
      ),
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 17
  {
    id: 'eng203-17',
    title: 'Your Project: Finish and Show It',
    minutes: 13,
    goals: [
      'Proofread a finished story and prepare it to share',
      'Name the project on a résumé or portfolio and in an interview',
      'Choose a way to put your story in front of readers, and what to learn next',
    ],
    steps: [
      {
        say: 'This is the last sitting. You finish the story, send it to your reader, and learn how to show it to the world.',
        board: {
          title: 'ENG 203 · Lesson 17: Finish and Show It',
          lines: [
            'Proofread last',
            'Title, format and a backup',
            'Share it: reader, room, or magazine',
            'Name it on a résumé; say it in an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Proofreading is the last pass, and it is different from revising. You are not changing the story any more. You are removing small errors.' },
      {
        say: 'Spellcheck is not enough. It misses real words used wrongly, which are the commonest errors in finished stories.',
        board: {
          title: 'Errors spellcheck misses',
          lines: [
            'their / there / they’re',
            'its / it’s',
            'your / you’re',
            'a lot (two words), definitely, passed or past',
          ],
        },
      },
      {
        say: 'Four proofreading tricks catch what your eyes skip. Use at least two.',
        board: {
          title: 'Proofreading tricks',
          lines: [
            'Read aloud, slowly',
            'Print it, or change the font and size',
            'Read the last sentence first, then backward',
            'Search for your own habit errors',
          ],
        },
      },
      {
        check: {
          ask: 'Which sentence has an error spellcheck would miss?',
          replies: [
            'The dog wagged it’s tail.',
            'The dog wagged its tail.',
            'The dog wagged its tial.',
          ],
          right: 0,
          why: '“It’s” means “it is”, so the first is wrong, yet every word is a real word, so spellcheck passes it. The third has a typo, which spellcheck flags.',
        },
      },
      { say: 'Then the title. A good title is short, specific, and often an image or an object from the story. Try three, and pick the one that makes you curious.' },
      { say: 'Format it plainly: title, your name, readable type, dialogue by the rules. Save a copy as a PDF, and keep a backup in a second place.' },
      {
        say: 'Now show it. There are three honest ways, and they are not exclusive.',
        board: {
          title: 'Three ways to share',
          lines: [
            'A reader: send it to the person you wrote it for',
            'A room: read it aloud at an open mic or a writing group',
            'A magazine: submit it, using the packet from lesson 13',
          ],
        },
      },
      { say: 'Your real reader gets it first, with the date you promised. A story meets its reader even if nobody else ever sees it. That alone makes it finished.' },
      { say: 'Libraries and community colleges often run writing groups and open mics. Reading aloud to strangers is nerve-wracking, and worth it.' },
      {
        say: 'Now your career. A story is a writing sample, and it shows skills employers want: clear writing, structure, finishing, and taking feedback.',
        board: {
          title: 'Naming the project',
          lines: [
            'Résumé: “Wrote and revised a 900-word short story...”',
            'Portfolio: the story, plus one line on your process',
            'Interview: use STAR; the finished, shared story is your result',
            'Never claim a publication you do not have',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest and honest?',
          replies: [
            'Passionate writer with amazing storytelling skills',
            'Wrote a 900-word short story; revised it after feedback from three readers',
            'Published author',
          ],
          right: 1,
          why: 'It names what you did, with a number, and is true. The first is empty labels. The third is false unless it has been published.',
        },
      },
      { say: 'In an interview, the project is a STAR story: you wanted to finish a story, you planned, drafted and revised, and now it is done and read.' },
      { say: 'What to learn next: read short stories every week and notice how others do it. Take a workshop, join a group, try a longer piece.' },
      { pause: PAUSE },
      {
        code: {
          title: 'Proofread It',
          kind: 'write',
          prompt: para(
            'Proofread this passage. Fix every error that spellcheck would miss, and keep the same words otherwise.',
          ),
          starter: 'Their going to miss the last bus. Its a long walk, and you’re feet will hurt. She said she’d definately come, but alot of time has past.',
          tests: [
            { name: 'fixed “Their going”', lacks: '\\bTheir going\\b' },
            { name: 'fixed “Its a”', lacks: '\\bIts a\\b' },
            { name: 'fixed “you’re feet”', lacks: 'you.re feet', flags: 'i' },
            { name: 'fixed “definately”', lacks: 'definately', flags: 'i' },
            { name: 'fixed “alot”', lacks: '\\balot\\b', flags: 'i' },
            { name: 'fixed “has past”', lacks: 'has past\\b', flags: 'i' },
            { name: 'wrote They’re, it’s, your, definitely and a lot', uses: 'They.re going[\\s\\S]*It.s a[\\s\\S]*your feet[\\s\\S]*definitely[\\s\\S]*a lot[\\s\\S]*has passed', flags: '' },
          ],
          hints: [
            'Their means belonging to them. “They are going” is They’re.',
            'It’s a long walk means “It is a long walk”. And “you are feet” makes no sense, so use your.',
            'Fix definitely, a lot (two words), and has passed.',
          ],
          solution: 'They’re going to miss the last bus. It’s a long walk, and your feet will hurt. She said she’d definitely come, but a lot of time has passed.',
          review: 'A strong answer fixes all six errors: They’re going, It’s a, your feet, definitely, a lot, and has passed, while keeping the sentences otherwise as written.',
          after: 'Six small fixes. Editors notice these errors first, so proofreading earns its time.',
        },
      },
      {
        code: {
          title: 'Name the Project',
          kind: 'write',
          prompt: para(
            'Write two things for your finished project: one résumé bullet beginning with a dash, then a two-sentence answer for an interview (“Tell me about a project you finished”).',
            'The bullet starts with a past-tense verb and has a number. Use only true things: a story of about 900 words, revised after feedback from readers.',
          ),
          starter: 'Passionate storyteller with a love of writing.',
          tests: [
            { name: 'a résumé bullet beginning with a dash', uses: '^\\s*[-•*]\\s+\\S', flags: 'm' },
            { name: 'starts with a past-tense verb', uses: '^\\s*[-•*]\\s+(Wrote|Drafted|Revised|Edited|Completed|Planned|Finished|Shared|Workshopped|Created)\\b', flags: 'm' },
            { name: 'includes a number', uses: '\\d' },
            { name: 'mentions feedback or readers', uses: '\\b(feedback|readers?|reviewers?)\\b', flags: 'i' },
            { name: 'a bullet plus a two-sentence answer', sentences: [3, 6] },
            { name: 'between 40 and 110 words', words: [40, 110] },
            { name: 'no empty labels', lacks: '\\b(passionate|storyteller|amazing|talented|award|published)\\b', flags: 'i' },
          ],
          hints: [
            'Bullet: - Wrote and revised a 900-word short story, ...',
            'Add the proof: after feedback from three readers, or a deadline you met.',
            'Interview answer: say what you planned, what you did with feedback, and what you finished.',
          ],
          solution: lines(
            '- Wrote and revised a 900-word short story in four sessions, using feedback from three readers to cut and rework the middle.',
            '',
            'I wanted to finish a complete story, so I planned it, set a delivery date, and wrote it in four sittings. After three readers got lost in the middle, I reworked it and cut about a tenth, and my sister read the final version.',
          ),
          review: 'A strong answer has a résumé bullet starting with a past-tense verb and a number, and a short honest interview answer (situation, actions, result: it was finished and shared). It claims no publication and uses no empty labels.',
          after: 'True, specific, and short. Those lines sound like a person who finishes things.',
        },
      },
      {
        explain: {
          ask: 'Explain how you would show your finished story to a real reader, a room, or a magazine, and which you will do first.',
          look: ['reader', 'aloud', 'submit', 'first', 'share'],
          model: 'First I give it to the reader I wrote it for, by the date I promised. Then I can read it aloud at a writing group or open mic, and later submit it to a magazine whose guidelines it fits. Sharing it with a real reader is what makes it finished.',
        },
      },
      { say: 'You wrote a story, from plan to finished page. That is a real piece of work, and nobody can take it from you. Keep writing.' },
    ],
    recap: [
      'Proofread last: spellcheck misses real words used wrongly, so read aloud and change the view.',
      'Choose a short, specific title, format it plainly, and keep a backup.',
      'Share it with a real reader, a room, or a magazine. Sharing is part of finishing.',
      'Name it truthfully on a résumé and in an interview, with a number, and keep writing.',
    ],
    words: [
      { term: 'proofread', means: 'The last pass for small errors, after the story is revised.' },
      { term: 'writing sample', means: 'A piece of your writing shown to an employer or editor.' },
      { term: 'portfolio', means: 'A collection of your best work, shown to others.' },
      { term: 'open mic', means: 'An event where anyone may read or perform for a few minutes.' },
      { term: 'workshop', means: 'A class or group where writers give each other feedback.' },
    ],
    homework: {
      deed: 'Proofread and finish my story, send it to my reader, and add it to my résumé',
      how: lines(
        '1. Proofread story_v3 aloud, then on paper or in a different font. Fix the errors spellcheck misses.',
        '2. Choose a title from three tries. Format it plainly, and save it as a PDF and in a second backup.',
        '3. Send it to your reader on the date you promised, with a short thank-you note.',
        '4. Write one true résumé bullet and a two-sentence interview answer about the project.',
        '5. Pick one next step: a writing group, an open mic, or a magazine whose guidelines it fits. Put it on your calendar.',
      ),
    },
  },
];

export const EXAM = [
  {
    ask: 'A draft reads: "Ana walked to the market, bought apples and went home." What does it need to become a story?',
    replies: [
      'More description of the market and the apples',
      'A want, something in its way, and a change',
      'A twist ending that surprises the reader',
      'A longer, more detailed list of what she did',
    ],
    right: 1,
    why: 'A list of events is not a story. A story is a want, an obstacle and a change: someone wants something, trouble stands in the way, and something ends up different.',
  },
  {
    ask: 'What does it mean to open a story in medias res?',
    replies: [
      'To begin with the character\'s birth and childhood',
      'To begin with a description of the setting',
      'To begin partway into the action, with trouble already underway',
      'To begin with the ending, then go back to the start',
    ],
    right: 2,
    why: 'In medias res is Latin for "in the middle of things." The reader is dropped into the trouble and told only what they need, when they need it.',
  },
  {
    ask: 'In a short story, which characters may be flat, built around a single trait?',
    replies: [
      'Only the main character',
      'No character should ever be flat',
      'Only the villain',
      'Minor characters, such as a cashier seen once',
    ],
    right: 3,
    why: 'Main characters should be round, able to surprise us. Minor characters can be flat, and that is fine: not everyone needs a full life.',
  },
  {
    ask: 'Why reveal a character\'s kindness through what she does, rather than writing "She was kind"?',
    replies: [
      'Readers believe what they work out for themselves',
      'The word "kind" is too short for fiction',
      'Action scenes are always longer, so they feel richer',
      'Editors forbid adjectives in creative writing',
    ],
    right: 0,
    why: 'Action reveals character best. When readers see the kind act and draw the conclusion themselves, they believe it far more than a label.',
  },
  {
    ask: 'Your character spends three uneventful months commuting before her big day at work. How should you handle those months?',
    replies: [
      'Write each commute as a full scene with dialogue',
      'Cover them in a line or two of summary',
      'Cut the big day and focus on the commutes',
      'Describe every stop on the route in detail',
    ],
    right: 1,
    why: 'Summary covers time; a scene plays the moments that matter. Months where nothing changes get a line of summary, and the big day gets the scene.',
  },
  {
    ask: 'What does the screenwriters\' rule "enter late, leave early" tell you about a scene?',
    replies: [
      'Write scenes set late at night or early in the morning',
      'Introduce your main character late in the story',
      'Skip the hellos and goodbyes; start just before the trouble and cut just after it turns',
      'Put the most important scene at the end of the story',
    ],
    right: 2,
    why: 'Enter late, leave early: start as close to the trouble as you can, and end the scene soon after it turns, without the small talk on either side.',
  },
  {
    ask: 'What is wrong with this line: "We\'re closed" She said.',
    replies: [
      'Nothing; it is punctuated correctly.',
      'It needs a period after "closed" and a capital "She."',
      'The quotation marks should be single, not double.',
      'It needs a comma inside the quotes, and "she" in lowercase.',
    ],
    right: 3,
    why: 'With a dialogue tag, the line ends in a comma inside the quotation marks, and the tag stays lowercase: "We\'re closed," she said.',
  },
  {
    ask: 'Why do the lessons recommend "said" over tags like "hissed," "exclaimed" or "retorted"?',
    replies: [
      '"Said" is nearly invisible, so the reader stays in the words',
      '"Said" is more formal and sounds more literary',
      'Fancy tags are always grammatically wrong',
      '"Said" makes dialogue lines longer and fuller',
    ],
    right: 0,
    why: 'Readers barely notice "said," so attention stays on what is said. Showy tags distract. Use said, an action beat, or nothing.',
  },
  {
    ask: '"She felt the cold wind sting her face." Which word is the filter word that puts the reader a step back?',
    replies: ['cold', 'sting', 'felt', 'face'],
    right: 2,
    why: 'Filter words such as saw, heard, felt and noticed put glass between the reader and the moment. Better: "The cold wind stung her face."',
  },
  {
    ask: 'In what order do the lessons say to revise a story?',
    replies: [
      'Proofread first, then sentences, scenes and the story',
      'The story first, then scenes, then sentences, then proofreading',
      'Sentences first, then the story, then proofreading, then scenes',
      'Only proofread; big changes ruin a first draft',
    ],
    right: 1,
    why: 'Revise big to small. There is no point polishing a sentence in a scene you may cut, so proofreading comes last.',
  },
  {
    ask: 'Which obstacle will give a story the strongest trouble?',
    replies: [
      'Things were difficult for her that year.',
      'She had a lot on her mind lately.',
      'Life kept getting in her way.',
      'Her landlord will evict her unless she pays $600 by Monday.',
    ],
    right: 3,
    why: 'An obstacle should be specific and personal: a person or a fact with a deadline, not a vague "it was hard."',
  },
  {
    ask: 'What makes a strong climax, by the lessons?',
    replies: [
      'A choice that costs the character something real',
      'A lucky event that solves the problem for her',
      'The narrator explaining what the story meant',
      'The character waking up to find it was a dream',
    ],
    right: 0,
    why: 'A climax is a choice that costs. Luck, explanation and dreams take the choice away from the character, and the story fizzles.',
  },
  {
    ask: 'You cover every dialogue tag on a page and cannot tell who is speaking. What does that tell you?',
    replies: [
      'You need more dialogue tags',
      'The scene has too much subtext',
      'The characters\' voices are too alike',
      'The scene should become a summary',
    ],
    right: 2,
    why: 'Cover the tags: if you cannot tell who speaks, the voices are too alike. Each character should sound like no one else.',
  },
  {
    ask: 'Which line uses an action beat correctly?',
    replies: [
      '"I\'m done," she dropped her keys on the table.',
      '"I\'m done." She dropped her keys on the table.',
      '"I\'m done!" she dropped her keys on the table.',
      '"I\'m done" she dropped her keys on the table.',
    ],
    right: 1,
    why: 'A beat is not a tag; it is its own sentence. So the quote ends with a period, and the beat starts with a capital letter.',
  },
  {
    ask: 'What is a reverse outline, and what is it for?',
    replies: [
      'A plan written before drafting, so you never get stuck',
      'The story told backward, from ending to opening',
      'A list of the words you plan to cut later',
      'A list, made after drafting, of what each scene really does',
    ],
    right: 3,
    why: 'A reverse outline is made from the draft: a line per scene saying what it actually does. Any scene that changes nothing is cut, merged or fixed.',
  },
  {
    ask: 'On a small business\'s About page, who should be the hero of the story?',
    replies: [
      'The customer, with the business as the guide',
      'The founder, from the day the shop opened',
      'The business itself and its awards',
      'The writer who was hired to tell it',
    ],
    right: 0,
    why: 'Customers care about their own problem first. Make the customer the hero and the business the guide who has been there before.',
  },
  {
    ask: 'A customer says the new system "saved us about 30%." Her records show 27%. What should the case study say?',
    replies: [
      'A third, since it reads better',
      '30%, since that is what she said',
      '27%, the exact number from her records',
      'Huge savings, with no number at all',
    ],
    right: 2,
    why: 'Use numbers exactly, with no rounding up and no invented results. Check the facts, and use the true figure.',
  },
  {
    ask: 'At a comfortable pace of about 130 words a minute, about how long does a 260-word STAR answer take to say?',
    replies: ['About 1 minute', 'About 2 minutes', 'About 3 minutes', 'About 4 minutes'],
    right: 1,
    why: '260 words ÷ 130 words a minute = 2 minutes.',
  },
  {
    ask: 'What does the lesson say belongs in the bio you send with a story to a magazine?',
    replies: [
      'A full page about your life, in the first person',
      'Any credits that sound impressive, true or not',
      'Your favorite authors and why you write',
      'Two short sentences in the third person, with only real credits',
    ],
    right: 3,
    why: 'A submission bio is short, written in the third person, and honest. Never invent a credit.',
  },
  {
    ask: 'A reader says your ending "should be a twist." Others found it fine, but she got lost there. What do the lessons say?',
    replies: [
      'She is right about where it hurts, but the fix is yours to choose',
      'Add the twist exactly as she suggested',
      'Ignore her, since only one reader said it',
      'Defend the ending until she agrees with you',
    ],
    right: 0,
    why: 'Listen without defending. Readers are right about where a story hurts, but not always about the fix. Look at that spot and solve it your own way.',
  },
];
